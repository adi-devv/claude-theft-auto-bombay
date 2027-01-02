// The cheapest body of every type, for vehicles beyond about 60 m: a couple of hundred triangles
// that keep the outline, the paint, the dark glass, the lamps and the wheels.
import { Builder, M, PART, mat, withPart, curve, lerp } from './geo.js';
import { BUS } from './others.js';

const HUB = mat(0x9a9da2, 0.4, 0.5), YEL = mat(0xf2b705, 0.6), BLK = mat(0x0d0d10, 0.4), FACE = mat(0x101114, 0.5, 0.2);

function wheels(b, spec, bare) {
  const w = spec.wheelW / 2, R = spec.wheelR;
  for (const [x, z] of spec.wheelPos) {
    const P = (r, dx) => Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return [x + dx, R + Math.cos(a) * r, z + Math.sin(a) * r]; });
    const oct = (o) => b.quad(o[0], o[1], o[2], o[3]).quad(o[0], o[3], o[4], o[7]).quad(o[4], o[5], o[6], o[7]);
    b.use(M.rubber).grid([P(R, -w), P(R, w)], { wrap: true });
    for (const d of Math.abs(x) < 0.05 ? [1, -1] : [x < 0 ? -1 : 1]) { b.use(M.rubber); oct(P(R, d * w)); b.use(bare ? M.steel : HUB); oct(P(R * 0.6, d * (w + 0.004))); }
  }
}
const under = (b, hx, hz) => b.use(M.black).quad([-hx, 0.03, -hz], [hx, 0.03, -hz], [hx, 0.03, hz], [-hx, 0.03, hz]); // stands in for the contact shadow
const plate = (b, mt, x0, y0, x1, y1, z) => b.use(mt).quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);

export function farCar(id, p, spec, lamp, GLASS) {
  const b = new Builder(0), { L, W, sill } = p, HW = W / 2, z0 = -L / 2, z1 = L / 2, deck = curve(p.deck), plan = curve(p.plan), ln = p.cabin.lines, n = ln.length;
  const c0 = ln[0][0], c1 = Math.min(ln[n - 1][0], z1 - 0.04), roofMat = p.roofMat || M.paint, sh = p.shoulder ?? 0.07, crown = p.crown ?? 0.03, bowF = p.bowF ?? 0.16, bowR = p.bowR ?? 0.1;
  const Z = [z0, z0 + 0.35, c0, (c0 + c1) / 2, c1, ...(c1 < z1 - 0.45 ? [z1 - 0.3] : []), z1], cabin = (i) => Z[i] >= c0 - 1e-3 && Z[i + 1] <= c1 + 1e-3;
  const cw = (z) => HW * plan(z) * 0.955 - sh * 0.9, ym = (z) => lerp(sill, deck(z), 0.55), pull = (z) => (z === z0 ? bowF * 0.8 : z === z1 ? -bowR * 0.8 : 0);
  const lean = (z, y) => (z === z0 ? (p.leanF ?? 0.25) : z === z1 ? -(p.leanR ?? 0.2) : 0) * Math.max(0, y - 0.5);
  const side = (z, s) => { const h = HW * plan(z), y = [sill, ym(z), deck(z) - sh, deck(z)], x = [h * 0.94, h, h * 0.985, cw(z)]; return y.map((q, i) => [s * x[i], q, z + pull(z) + lean(z, q)]); };
  for (const s of [1, -1]) b.use(M.paint).grid(Z.map((z) => side(z, s)));
  const row = (z) => [side(z, -1)[3], [0, deck(z) + crown, z + lean(z, deck(z))], side(z, 1)[3]];
  for (let i = 0; i < Z.length - 1; i++) if (!cabin(i) || p.open) b.use(cabin(i) ? M.black : M.paint).grid([row(Z[i]), row(Z[i + 1])]);
  for (const z of [z0, z1]) { const a = side(z, -1); b.use(M.paint).grid([a, a.map(([, y]) => [0, y, z + lean(z, y)]), side(z, 1)]); }
  // Glasshouse, line by line, so pillars and windows fall where they do on the full model.
  const rw = p.cabin.roofHW, ry = p.cabin.roofY, base = (z, s) => [s * cw(z), deck(z), z], top = (z, s) => [s * rw, ry(z), z];
  for (const s of [1, -1]) for (let i = 0; i < n - 1 && !p.open; i++) { const a = ln[i], c = ln[i + 1]; b.use(a[2] === 'w' ? GLASS : a[2] === 'k' ? M.black : roofMat).quad(base(a[0], s), base(c[0], s), top(c[1], s), top(a[1], s)); }
  const screen = (q, d) => b.use(GLASS).grid([[base(q[0], -1), [0, deck(q[0]) + crown, q[0] + d * 0.1], base(q[0], 1)], [top(q[1], -1), [0, ry(q[1]) + p.cabin.crown * 0.8, q[1] + d * 0.06], top(q[1], 1)]]);
  screen(ln[0], -1);
  if (!p.open) { screen(ln[n - 1], 1); const r0 = ln[0][1], r1 = ln[n - 1][1]; b.use(roofMat).grid([r0, (r0 + r1) / 2, r1].map((z, i) => [top(z, -1), [0, ry(z) + p.cabin.crown, z + (i - 1) * 0.06], top(z, 1)])); }
  // Face: grille, lamps, bumpers.
  const zf = z0 - 0.03, zr = z1 + 0.03, ly = lamp.y, lx = lamp.x, off = bowF * 0.8 * (lx / HW) ** 2, bm = p.old ? M.chrome : FACE;
  plate(b, FACE, -lx + 0.13, ly - 0.1, lx - 0.13, ly + 0.07, zf); plate(b, bm, -HW * 0.8, sill, HW * 0.8, sill + 0.16, zf - 0.02); plate(b, bm, -HW * 0.8, sill, HW * 0.8, sill + 0.16, zr + 0.02);
  for (const s of [1, -1]) { plate(b, M.head, s * lx - 0.1, ly - 0.07, s * lx + 0.1, ly + 0.07, zf + off); plate(b, M.tail, s * lamp.tx - 0.08, lamp.ty - 0.08, s * lamp.tx + 0.08, lamp.ty + 0.08, zr); }
  if (id === 'taxi') b.use(mat(0xe2c878, 0.7, 0, 0, PART.INTERIOR)).box(0, ry(0) + 0.14, -0.24, 0.42, 0.13, 0.1);
  if (id === 'police') {
    const y = ry(0) + 0.15; b.use(mat(0xb01018, 0.3, 0, 0, PART.SIREN_A)).box(0.35, y, -0.08, 0.6, 0.12, 0.24).use(mat(0x1030b8, 0.3, 0, 0, PART.SIREN_B)).box(-0.35, y, -0.08, 0.6, 0.12, 0.24);
    for (const s of [1, -1]) b.use(mat(0x103a9e, 0.4)).quad([s * (HW + 0.01), 0.72, -0.9], [s * (HW + 0.01), 0.72, 0.9], [s * (HW + 0.01), 0.92, 0.9], [s * (HW + 0.01), 0.92, -0.9]);
  }
  wheels(b, { ...spec, wheelPos: spec.wheelPos.map(([x, z]) => [Math.sign(x) * (HW * plan(z) - spec.wheelW / 2 + 0.012), z]) }); under(b, HW * 0.93, L * 0.47);
  return b;
}

// Driver as a trunk and a head.
function figure(b, x, y, z, shirt, head) {
  const P = PART.DRIVER; b.use(mat(shirt, 0.85, 0, 0, P)).box(x, y + 0.27, z, 0.4, 0.54, 0.22, { taperTop: 0.85 });
  b.use(mat(head, 0.5, 0, 0, P)).loft([{ x, y: y + 0.56, z, w: 0.07, h: 0.08 }, { x, y: y + 0.7, z, w: 0.12, h: 0.13 }, { x, y: y + 0.84, z, w: 0.07, h: 0.08 }], { axis: 'y', seg: 6 });
}

export function farAuto(spec, GLASS) {
  const b = new Builder(0), hoop = (z, w, y0, y1) => [[-w, y0, z], [-w * 0.95, lerp(y0, y1, 0.8), z], [-w * 0.6, y1, z], [w * 0.6, y1, z], [w * 0.95, lerp(y0, y1, 0.8), z], [w, y0, z]];
  const cowl = (y, w, z) => [[-w, y, -0.58], [-w * 0.6, y, z + 0.08], [0, y, z], [w * 0.6, y, z + 0.08], [w, y, -0.58]];
  b.grid([cowl(0.3, 0.32, -1.02), cowl(0.62, 0.55, -1.2), cowl(0.86, 0.58, -1.14), cowl(1.02, 0.57, -1.03)], { pick: (i) => (i > 1 ? YEL : BLK) });
  b.use(GLASS).grid([cowl(1.02, 0.56, -1.02), cowl(1.6, 0.52, -0.72)]);
  b.use(YEL).grid([hoop(-0.72, 0.52, 1.56, 1.67), hoop(0.42, 0.62, 1.5, 1.74)]).grid([hoop(0.42, 0.63, 0.86, 1.74), hoop(1.08, 0.63, 0.86, 1.66), hoop(1.29, 0.56, 0.86, 1.34)]);
  b.use(YEL).quad([-0.55, 0.86, 1.3], [0.55, 0.86, 1.3], [0.5, 1.3, 1.3], [-0.5, 1.3, 1.3]); b.use(M.black).quad([-0.27, 1.05, 1.32], [0.27, 1.05, 1.32], [0.25, 1.28, 1.31], [-0.25, 1.28, 1.31]);
  for (const s of [1, -1]) {
    for (const [y0, y1, m] of [[0.27, 0.74, BLK], [0.74, 0.88, YEL]]) b.use(m).quad([s * 0.62, y0, 0.1], [s * 0.64, y0, 1.31], [s * 0.64, y1, 1.31], [s * 0.62, y1, 0.1]);
    b.use(M.black).box(s * 0.58, 1.2, 0.02, 0.035, 0.7, 0.035); plate(b, M.tail, s * 0.47 - 0.05, 0.57, s * 0.47 + 0.05, 0.68, 1.335);
  }
  plate(b, BLK, -0.62, 0.27, 0.62, 0.86, 1.31); b.box(0, 0.3, 0.1, 1.06, 0.06, 1.7).use(mat(0x3a1512, 0.7)).box(0, 0.76, 0.9, 1.1, 0.5, 0.4);
  plate(b, M.head, -0.09, 0.63, 0.09, 0.81, -1.27);
  figure(b, 0, 0.66, -0.12, 0x8a7a52, 0x3a261a); wheels(b, spec); under(b, 0.6, 1.15); return b;
}

export function farBus(spec, GLASS) {
  const b = new Builder(0), { L, W } = BUS, z0 = -L / 2, z1 = L / 2, x = W / 2, c = 0.28, CREAM = mat(0xf0e2bd, 0.4);
  const ring = (y, k = 0) => [[-x + k, y, z0 + c], [-x + c, y, z0 + k], [x - c, y, z0 + k], [x - k, y, z0 + c], [x - k, y, z1 - c], [x - c, y, z1 - k], [-x + c, y, z1 - k], [-x + k, y, z1 - c]];
  b.grid([0.32, 1.3, 2.05, 2.12, 2.34, 2.86, 3.62, 3.98, 4.28].map((y, i) => ring(y, i === 8 ? 0.25 : 0)), { wrap: true, pick: (i) => (i === 1 || i === 5 ? GLASS : i === 3 ? CREAM : M.paint) });
  { const t = ring(4.28, 0.25); b.use(mat(0xd8cfb8, 0.55)).quad(t[0], t[1], t[2], t[3]).quad(t[0], t[3], t[4], t[7]).quad(t[4], t[5], t[6], t[7]); }
  for (const s of [1, -1]) for (const z of [-3.75, -1.75, 0.25, 2.25]) for (const y of [1.675, 3.24]) b.use(M.paint).quad([s * (x + 0.005), y - 0.38, z - 0.07], [s * (x + 0.005), y - 0.38, z + 0.07], [s * (x + 0.005), y + 0.38, z + 0.07], [s * (x + 0.005), y + 0.38, z - 0.07]);
  plate(b, FACE, -0.45, 0.6, 0.45, 1.02, z0 - 0.02);
  for (const s of [1, -1]) { plate(b, M.head, s * 0.84 - 0.12, 0.7, s * 0.84 + 0.12, 0.94, z0 - 0.02); plate(b, M.tail, s * 0.9 - 0.08, 0.8, s * 0.9 + 0.08, 1.02, z1 + 0.02); }
  wheels(b, { ...spec, wheelPos: spec.wheelPos.map(([q, z]) => [Math.sign(q) * (x - spec.wheelW / 2 + 0.015), z]) }); under(b, x * 0.95, L * 0.48); return b;
}

export function farTwo(id, spec) {
  const b = new Builder(0), P = M.paint, bike = id === 'bike', y = bike ? 0.84 : 0.8, z = bike ? 0.18 : 0.12, lean = bike ? -0.1 : 0.04;
  if (bike) b.use(P).box(0, 0.86, -0.16, 0.28, 0.2, 0.46).use(M.engine).box(0, 0.48, -0.04, 0.24, 0.42, 0.44).use(P).box(0, 0.76, 0.5, 0.18, 0.12, 0.66);
  else b.use(P).box(0, 0.55, 0.38, 0.33, 0.36, 0.86, { taperTop: 0.85 }).box(0, 0.55, -0.42, 0.38, 0.66, 0.08).box(0, 0.95, -0.48, 0.24, 0.16, 0.22).use(M.trim).box(0, 0.27, -0.22, 0.32, 0.05, 0.42);
  b.use(M.black).box(0, y - 0.03, 0.36, 0.26, 0.08, 0.76).box(0, bike ? 1.05 : 1.0, bike ? -0.4 : -0.36, bike ? 0.7 : 0.6, 0.03, 0.04);
  const hy = bike ? 0.88 : 0.94, hz = bike ? -0.7 : -0.63; plate(b, M.head, -0.08, hy - 0.07, 0.08, hy + 0.07, hz); b.use(M.tail).box(0, bike ? 0.83 : 0.67, 0.93, 0.12, 0.06, 0.04);
  const shirt = bike ? 0x3a2b24 : 0x7f8fa3; figure(b, 0, y - 0.03, z + lean, shirt, bike ? 0x18191c : 0xb32020);
  const T = withPart(mat(bike ? 0x232a3a : 0x2c2f38, 0.85), PART.DRIVER), A = withPart(mat(shirt, 0.85), PART.DRIVER);
  for (const s of [1, -1]) {
    b.use(T).tube([[s * 0.1, y, z], [s * 0.18, y - 0.06, z - 0.38], [s * 0.15, bike ? 0.4 : 0.36, bike ? 0.04 : -0.26]], [0.09, 0.07, 0.05], 4, false);
    b.use(A).tube([[s * 0.19, y + 0.44, z + lean], [s * 0.3, y + 0.24, z - 0.16], [s * 0.3, 1.03, bike ? -0.36 : -0.32]], [0.06, 0.05, 0.04], 4, false);
  }
  wheels(b, spec, true); under(b, 0.12, 0.8); return b;
}

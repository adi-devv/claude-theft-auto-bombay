// Bodies that are not saloon-shaped: autorickshaw, double-decker bus, scooter, motorbike.
// Also the shared wheel geometry.
import * as THREE from 'three';
import { Builder, M, PART, mat, withPart, curve, lerp, sstep, clamp } from './geo.js';
import { person } from './cars.js';

const YEL = mat(0xf2b705, 0.6), CANVAS = mat(0xe9ad08, 0.82), BLK = mat(0x0d0d10, 0.3);
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n));

export function buildAuto() {
  const b = new Builder(), g = new Builder();
  // Front cowl: horizontal slices of a half-ellipse, black below, yellow band above.
  const halfPlan = (w, d, zc, y, n = 12) => range(-Math.PI / 2, Math.PI / 2, n).map((a) => [w * Math.sin(a), y, zc - d * Math.cos(a) ** 0.8]);
  const cowl = [[0.3, 0.3, 0.42, -0.62], [0.36, 0.42, 0.56, -0.6], [0.5, 0.5, 0.63, -0.58], [0.68, 0.55, 0.62, -0.56], [0.86, 0.575, 0.57, -0.56], [0.98, 0.585, 0.5, -0.56], [1.02, 0.575, 0.46, -0.56]];
  b.grid(cowl.map(([y, w, d, zc]) => halfPlan(w, d, zc, y)), { pick: (i) => (i >= 4 ? YEL : BLK) });
  b.use(M.interior).grid(cowl.map(([y, w, d, zc]) => halfPlan(w - 0.03, d - 0.03, zc, y)));
  // Dash shelf and windscreen (glass between a black frame).
  b.use(M.black).grid([halfPlan(0.575, 0.46, -0.56, 1.02), halfPlan(0.5, 0.3, -0.56, 1.0)]);
  const scr = (t) => halfPlan(lerp(0.57, 0.53, t), lerp(0.45, 0.2, t), lerp(-0.56, -0.5, t), lerp(1.02, 1.62, t));
  const s0 = scr(0), s1 = scr(0.06), s2 = scr(0.94), s3 = scr(1);
  b.use(M.black).grid([s0, s1]); b.grid([s2, s3]);
  g.grid([s1.slice(1, 12), scr(0.5).slice(1, 12), s2.slice(1, 12)]);
  for (const i of [0, 11]) b.grid([[s0[i], s0[i + 1]], [scr(0.5)[i], scr(0.5)[i + 1]], [s3[i], s3[i + 1]]]);
  b.tube([scr(0.05)[6], scr(0.95)[6]], 0.01, 4);
  b.tube([scr(0.1)[4], [scr(0.5)[6][0] - 0.05, 1.28, scr(0.5)[6][2] - 0.02]], 0.007, 4);
  // Canopy: arched canvas from the screen header, dropping down the back.
  const canopyRow = (z, top, w, yb) => { // from the left bottom edge, over the top, to the right
    const n = 14, row = [];
    for (let i = 0; i <= n; i++) { const a = Math.PI * (1 - i / n), c = Math.cos(a), s = Math.sin(a); row.push([w * Math.sign(c) * Math.abs(c) ** 0.42, yb + (top - yb) * s ** 0.5, z]); }
    return row;
  };
  const cz = [[-0.78, 1.6, 0.5, 1.56], [-0.68, 1.68, 0.56, 1.56], [-0.3, 1.725, 0.6, 1.53], [0.2, 1.735, 0.62, 1.5], [0.42, 1.735, 0.63, 1.46]];
  b.use(CANVAS).grid(cz.map((q) => canopyRow(...q)));
  // Closed rear quarter of the canopy.
  const back = [[0.42, 1.735, 0.63, 0.86], [0.8, 1.72, 0.635, 0.86], [1.08, 1.66, 0.63, 0.86], [1.21, 1.52, 0.6, 0.86], [1.27, 1.3, 0.56, 0.86]];
  b.use(CANVAS).grid(back.map((q) => canopyRow(...q)));
  { const r = canopyRow(1.27, 1.3, 0.56, 0.86); b.grid([r, r.map(([x]) => [x, 0.86, 1.28])]); }
  // Rear window and hoops.
  g.quad([-0.26, 1.24, 1.293], [0.26, 1.24, 1.293], [0.24, 1.42, 1.262], [-0.24, 1.42, 1.262]);
  b.use(M.black).quad([-0.29, 1.22, 1.289], [0.29, 1.22, 1.289], [0.27, 1.44, 1.252], [-0.27, 1.44, 1.252]);
  for (const s of [1, -1]) {
    b.use(M.black).tube([[s * 0.575, 1.0, -0.6], [s * 0.565, 1.3, -0.55], [s * 0.54, 1.58, -0.56]], 0.018, 5);
    b.tube([[s * 0.61, 0.5, 0.02], [s * 0.62, 1.1, 0.02], [s * 0.6, 1.53, 0.02]], 0.016, 5);
    b.use(M.steel).tube([[s * 0.61, 0.95, 0.03], [s * 0.62, 0.95, 0.44]], 0.012, 5);
  }
  // Rear tub: lofted box with wheel arches.
  const wz = 0.86, R = 0.255, wr = 0.2, tubZ = [0.1, 0.24, 0.42, ...range(0, 10, 10).map((i) => wz - Math.cos((i / 10) * Math.PI) * R), 1.18, 1.27, 1.31];
  const Z = [...new Set(tubZ)].sort((a, c) => a - c);
  const tw = curve([[0.1, 0.6], [0.5, 0.645], [1.05, 0.65], [1.31, 0.56]]);
  for (const s of [1, -1]) {
    const col = (z) => { const d = Math.abs(z - wz), lo = d < R ? Math.max(0.27, wr + Math.sqrt(R * R - d * d)) : 0.27, w = tw(z); return [[s * w * 0.95, lo, z], [s * w, lerp(lo, 0.87, 0.4), z], [s * w, 0.74, z], [s * w, 0.75, z], [s * w * 0.99, 0.87, z]]; };
    b.grid(Z.map(col), { pick: (i, j) => (j >= 2 ? YEL : BLK) });
    const inner = range(0, 10, 10).map((i) => { const a = (i / 10) * Math.PI; return [wz + Math.cos(a) * R, wr + Math.sin(a) * R]; });
    b.use(M.black).grid([inner.map(([z, y]) => [s * 0.64, Math.max(0.27, y), z]), inner.map(([z, y]) => [s * 0.4, Math.max(0.27, y), z])]); b.box(s * 0.4, 0.35, wz, 0.01, 0.3, 0.5);
    // Front edge of the tub and sill board.
    b.use(BLK).quad([s * 0.57, 0.27, 0.1], [s * 0.6, 0.87, 0.1], [s * 0.52, 0.87, 0.1], [s * 0.5, 0.27, 0.1]);
    b.use(M.trim).box(s * 0.54, 0.29, -0.24, 0.1, 0.06, 0.72);
  }
  b.use(BLK).quad([-0.56, 0.27, 1.31], [0.56, 0.27, 1.31], [0.56, 0.75, 1.31], [-0.56, 0.75, 1.31]).use(YEL).quad([-0.56, 0.75, 1.31], [0.56, 0.75, 1.31], [0.55, 0.88, 1.29], [-0.55, 0.88, 1.29]);
  for (let i = 0; i < 6; i++) b.use(M.trim).box(0, 0.42 + i * 0.045, 1.318, 0.6, 0.02, 0.012);
  b.use(M.interior).box(0, 0.3, 0.1, 1.04, 0.04, 1.9).box(0, 0.6, 1.2, 1.1, 0.6, 0.02);
  b.use(M.chrome).box(0, 0.33, 1.35, 1.1, 0.05, 0.03);
  // Seats: driver's perch and passenger bench.
  b.use(mat(0x6d1f1a, 0.6)).box(0, 0.6, -0.14, 0.62, 0.1, 0.32).box(0, 0.62, 0.78, 1.08, 0.14, 0.46).box(0, 0.9, 1.05, 1.08, 0.5, 0.1, { rx: 0.14 });
  b.use(M.trim).box(0, 0.44, -0.12, 0.5, 0.26, 0.26).box(0, 0.82, 0.05, 0.94, 0.4, 0.03);
  b.use(M.steel).tube([[-0.5, 1.08, 0.04], [0.5, 1.08, 0.04]], 0.013, 5);
  // Handlebar and column.
  const hb = withPart(M.black, 0);
  b.use(hb).tube([[0, 0.55, -0.82], [0, 0.96, -0.62]], 0.03, 6).tube([[-0.31, 0.98, -0.5], [-0.12, 1.0, -0.6], [0.12, 1.0, -0.6], [0.31, 0.98, -0.5]], 0.017, 5).box(0, 1.0, -0.63, 0.22, 0.09, 0.12);
  b.use(mat(0xe8e0c8, 0.5, 0, 0, PART.INTERIOR)).box(0.34, 1.07, -0.7, 0.1, 0.12, 0.08); // fare meter
  // Front mudguard, lamp, indicators, mirrors.
  const mg = range(0.15, Math.PI - 0.05, 9).map((a) => { const r = 0.255; return [[-0.1, 0.2 + Math.sin(a) * r * 0.93, -1.02 + Math.cos(a) * r * 0.93], [-0.075, 0.2 + Math.sin(a) * r, -1.02 + Math.cos(a) * r], [0.075, 0.2 + Math.sin(a) * r, -1.02 + Math.cos(a) * r], [0.1, 0.2 + Math.sin(a) * r * 0.93, -1.02 + Math.cos(a) * r * 0.93]]; });
  b.use(YEL).grid(mg);
  b.use(M.steel).tube([[0.09, 0.2, -1.02], [0.09, 0.42, -0.96]], 0.02, 5).tube([[-0.09, 0.2, -1.02], [-0.09, 0.42, -0.96]], 0.02, 5);
  b.use(M.chrome).loft([{ x: 0, y: 0.72, z: -1.24, w: 0.1, h: 0.1 }, { x: 0, y: 0.72, z: -1.1, w: 0.08, h: 0.08 }], { seg: 14 }).ring(0, 0.72, -1.245, 0.095, 0.012, 16); b.use(M.head).lampDisc(0, 0.72, -1.245, 0.088, 0.03, -1, 14);
  for (const s of [1, -1]) {
    b.use(s > 0 ? M.indR : M.indL).sphere(s * 0.42, 0.78, -1.02, 0.035, 0.035, 0.04, 8, 5);
    b.use(M.black).tube([[s * 0.56, 1.1, -0.62], [s * 0.68, 1.18, -0.66]], 0.008, 4).box(s * 0.72, 1.2, -0.66, 0.1, 0.13, 0.02); b.use(M.chrome).box(s * 0.72, 1.2, -0.648, 0.085, 0.115, 0.004);
    b.use(M.tail).box(s * 0.47, 0.62, 1.325, 0.09, 0.1, 0.03); b.use(s > 0 ? M.indR : M.indL).box(s * 0.47, 0.53, 1.325, 0.09, 0.06, 0.03);
  }
  // Marigold garland on the dash: a small splash of life.
  b.use(mat(0xe8641a, 0.9)); for (let i = 0; i < 9; i++) { const t = i / 8, x = lerp(-0.26, 0.26, t); b.sphere(x, 1.5 - Math.sin(t * Math.PI) * 0.09, -0.77 + Math.abs(x) * 0.2, 0.022, 0.022, 0.022, 5, 4); }
  person(b, 0, 0.66, -0.12, PART.DRIVER, 0.9, true, { shirt: 0x8a7a52 });
  // Driver's legs, visible from outside.
  legs(b, 0, 0.68, -0.12, PART.DRIVER, 0x6d6148);
  person(b, 0.25, 0.69, 0.86, PART.PASSENGER, 0.88, false, { shirt: 0x47708a }); legs(b, 0.25, 0.7, 0.86, PART.PASSENGER, 0x2b2d3a);
  return { body: b, glass: g };
}

function legs(b, x, y, z, part, color) {
  const c = mat(color, 0.85, 0, 0, part), sh = mat(0x1b1411, 0.7, 0, 0, part);
  for (const s of [1, -1]) { b.use(c).tube([[x + s * 0.09, y + 0.05, z], [x + s * 0.13, y + 0.06, z - 0.4]], [0.085, 0.065], 7).tube([[x + s * 0.13, y + 0.06, z - 0.38], [x + s * 0.13, y - 0.32, z - 0.44]], [0.062, 0.045], 7); b.use(sh).box(x + s * 0.13, y - 0.35, z - 0.5, 0.09, 0.07, 0.24); }
}

export const BUS = { L: 9.6, W: 2.5, H: 4.38, zF: -2.95, zR: 2.45, wheelR: 0.49 };
export function buildBus() {
  const b = new Builder(), g = new Builder();
  const { L, W, zF, zR, wheelR } = BUS, z0 = -L / 2, z1 = L / 2, HW = W / 2;
  const RED = { ...M.paint, r: 0.34 }, CREAM = mat(0xf0e2bd, 0.4), archR = 0.6, sill = 0.32, rc = 0.32;
  b.warp = g.warp = (x, y, z) => { const u = x / HW, k = 1 - sstep(z0, z0 + 0.8, z); return [x, y, z + k * (0.13 * u * u + 0.05 * Math.max(0, y - 2.3))]; };
  // Side stations: window pitch plus arches.
  const st = new Set([z0 + rc, z1 - rc]);
  for (const a of [zF, zR]) for (let i = 0; i <= 12; i++) st.add(a - Math.cos((i / 12) * Math.PI) * archR);
  const pitch = [-4.15, -3.75, -2.75, -1.75, -0.75, 0.25, 1.25, 2.25, 3.2, 4.05];
  for (const z of pitch) st.add(z);
  const S = [...st].sort((a, c) => a - c).filter((z, i, a) => !i || z - a[i - 1] > 1e-3);
  const arch = (z) => { let y = sill; for (const a of [zF, zR]) { const d = Math.abs(z - a); if (d < archR) y = Math.max(y, wheelR + Math.sqrt(archR * archR - d * d) * 0.95); } return y; };
  const LV = [0, 0.96, 1.25, 1.3, 2.05, 2.12, 2.34, 2.52, 2.8, 2.86, 3.62, 3.7, 3.98]; // levels
  const inset = (y) => (y > 2.3 ? 0.03 * ((y - 2.3) / 1.7) : 0) + (y < 0.6 ? 0.02 : 0);
  const kindOf = (y) => (y > 2.12 && y < 2.34 ? CREAM : y > 1.22 && y < 1.3 ? CREAM : RED);
  const winRow = (j) => j === 3 || j === 9;
  const doorZ = [-4.15, -3.75];
  const wa = (z) => { for (let i = 0; i < pitch.length - 1; i++) if (z > pitch[i] && z < pitch[i + 1]) return [pitch[i] + 0.06, pitch[i + 1] - 0.06]; return null; };
  for (const s of [1, -1]) {
    const X = (y) => s * (HW - inset(y));
    for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < LV.length - 1; j++) {
      const a = S[i], c = S[i + 1];
      const y0a = j === 0 ? arch(a) : Math.max(LV[j], arch(a)), y0c = j === 0 ? arch(c) : Math.max(LV[j], arch(c)), y1a = Math.max(LV[j + 1], y0a), y1c = Math.max(LV[j + 1], y0c);
      const mid = (a + c) / 2, ym = (LV[j] + LV[j + 1]) / 2;
      // Open rear platform on the kerb (left) side.
      if (s < 0 && mid > 3.2 && mid < 4.05 && j < 5) continue;
      if (winRow(j) && wa(mid)) continue; // windows are drawn per bay below
      b.use(kindOf(ym)).quad([X(y0a), y0a, a], [X(y0c), y0c, c], [X(y1c), y1c, c], [X(y1a), y1a, a]);
    }
    for (let i = 0; i < pitch.length - 1; i++) for (const [y0, y1, up] of [[1.3, 2.05, 0], [2.86, 3.62, 1]]) {
      if (s < 0 && i === pitch.length - 2 && !up) continue;
      const a = pitch[i], c = pitch[i + 1], e = 0.055;
      b.use(RED).quad([X(y0), y0, a], [X(y0), y0, a + e], [X(y1), y1, a + e], [X(y1), y1, a]).quad([X(y0), y0, c - e], [X(y0), y0, c], [X(y1), y1, c], [X(y1), y1, c - e]);
      const xi = (y) => X(y) - s * 0.03;
      b.use(M.black).quad([X(y0), y0, a + e], [xi(y0), y0, a + e], [xi(y1), y1, a + e], [X(y1), y1, a + e]).quad([X(y0), y0, c - e], [xi(y0), y0, c - e], [xi(y1), y1, c - e], [X(y1), y1, c - e]).quad([X(y0), y0, a + e], [X(y0), y0, c - e], [xi(y0), y0, c - e], [xi(y0), y0, a + e]);
      // Half-dropped sliding glass with guard rails, as on the city's older buses.
      const ym = lerp(y0, y1, 0.52);
      g.quad([xi(ym), ym, a + e], [xi(ym), ym, c - e], [xi(y1), y1, c - e], [xi(y1), y1, a + e]);
      b.use(M.steel).tube([[xi(ym), ym, a + e], [xi(ym), ym, c - e]], 0.012, 4); for (const t of [0.17, 0.34]) { const y = lerp(y0, y1, t); b.tube([[xi(y), y, a + e], [xi(y), y, c - e]], 0.009, 4); }
    }
    // Wheel wells.
    for (const a of [zF, zR]) { const q = range(0, 12, 12).map((i) => { const t = (i / 12) * Math.PI; return [a + Math.cos(t) * archR, Math.max(sill, wheelR + Math.sin(t) * archR * 0.95)]; }); b.use(M.black).grid([q.map(([z, y]) => [s * (HW - 0.01), y, z]), q.map(([z, y]) => [s * (HW - 0.5), y, z])]); b.box(s * (HW - 0.5), 0.75, a, 0.02, 0.9, 1.2); b.use(M.trim).grid([q.map(([z, y]) => [s * (HW - 0.005), y, z]), q.map(([z, y]) => [s * (HW + 0.02), y + 0.05 * Math.sin(((z - a) / archR + 1) * 1.57), a + (z - a) * 1.08])]); }
    b.use(M.trim).box(s * (HW - 0.02), 0.62, -0.3, 0.03, 0.12, 3.4);
  }
  // Rounded front and rear ends: corner columns then face.
  const plan = (dir) => { const pts = [], n = 6; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; pts.push([HW - rc + Math.cos(a) * rc, (dir < 0 ? z0 + rc : z1 - rc) + dir * Math.sin(a) * rc]); } const f = [...pts]; for (const u of [0.6, 0.2, -0.2, -0.6]) f.push([(HW - rc) * u, dir < 0 ? z0 : z1]); return [...f, ...pts.slice().reverse().map(([x, z]) => [-x, z])]; };
  for (const dir of [-1, 1]) {
    const PL = plan(dir), n = PL.length;
    const at = (k, y) => { const [x, z] = PL[k], i = inset(y); return [x * (1 - i / HW), y, z]; };
    const lvl = [sill, ...LV.slice(1)];
    for (let j = 0; j < lvl.length - 1; j++) for (let k = 0; k < n - 1; k++) {
      const ym = (lvl[j] + lvl[j + 1]) / 2, isWin = winRow(j) && k >= 3 && k <= n - 5 && !(dir > 0 && j === 3 && k > 7);
      const q = [at(k, lvl[j]), at(k + 1, lvl[j]), at(k + 1, lvl[j + 1]), at(k, lvl[j + 1])];
      if (dir > 0 && k > n - 6 && j < 5 && k <= n - 2) { if (k > n - 5) continue; }
      if (isWin) { if (dir > 0 && j === 3) { g.quad(...q); } else g.quad(...q); if (k === 5 + 2) { b.use(M.black).tube([[0, lvl[j], PL[7][1] + dir * 0.005], [0, lvl[j + 1], PL[7][1] + dir * 0.005]], 0.025, 4); } } else b.use(kindOf(ym)).quad(...q);
    }
    // Roof dome closing over each level is built below.
  }
  // Roof: rounded shell.
  const outline = (y, k) => { const f = plan(-1), r = plan(1), i = inset(3.98) + k; const m = ([x, z]) => [x * (1 - i / HW), y, clamp(z, z0 + k, z1 - k)]; return [...f.map(m), ...r.slice().reverse().map(m)]; };
  b.use(RED).grid([outline(3.98, 0), outline(4.12, 0.04), outline(4.22, 0.13), outline(4.29, 0.3)], { wrap: true });
  { const o = outline(4.29, 0.3), n = plan(-1).length; b.use(mat(0xd8cfb8, 0.55)); for (let i = 0; i < n - 1; i++) b.quad(o[i], o[i + 1], [o[i + 1][0] * 0.98, 4.33, -4], [o[i][0] * 0.98, 4.33, -4]), b.quad([o[i][0] * 0.98, 4.33, -4], [o[i + 1][0] * 0.98, 4.33, -4], [o[2 * n - 2 - i][0] * 0.98, 4.33, 4], [o[2 * n - 1 - i][0] * 0.98, 4.33, 4]), b.quad([o[2 * n - 1 - i][0] * 0.98, 4.33, 4], [o[2 * n - 2 - i][0] * 0.98, 4.33, 4], o[2 * n - 2 - i], o[2 * n - 1 - i]); }
  // Interior: two floors, seats, lit ceilings.
  b.use(mat(0x3a3029, 0.9, 0, 0, 15)).box(0, 0.62, 0, W - 0.1, 0.05, L - 0.5).box(0, 2.4, 0, W - 0.1, 0.06, L - 0.4);
  const lit = mat(0xfff0cf, 0.6, 0, 0, PART.INTERIOR); b.use(lit).box(0, 2.33, 0, 0.5, 0.03, L - 1.6).box(0, 4.14, 0, 0.5, 0.03, L - 1.6);
  for (const y of [0.64, 2.43]) for (let z = -2.4; z < 3.1; z += 1.0) for (const x of [-0.8, 0.8]) { b.use(mat(0x7a1c1c, 0.7, 0, 0, 15)).box(x, y + 0.42, z, 0.8, 0.09, 0.4).box(x, y + 0.72, z + 0.2, 0.8, 0.55, 0.06); }
  const rngc = [0xa7b3bd, 0x7c4a3a, 0xc9b27a, 0x4d6f5a, 0x8d5c7c, 0xd4cdbf, 0x3f5878]; let ci = 0;
  for (const y of [0.64, 2.43]) for (const [x, z] of [[-0.8, -1.4], [0.62, -0.4], [-0.6, 0.6], [0.9, 1.6], [-0.9, 2.6], [0.7, -2.4]]) { const c = { shirt: rngc[ci++ % 7] }; person(b, x, y + 0.46, z, PART.PASSENGER, 0.9, false, c); }
  b.use(M.black).box(0.62, 1.05, -3.75, 0.5, 0.12, 0.5).box(0.62, 1.4, -3.48, 0.5, 0.65, 0.1).box(0, 1.1, z0 + 0.42, W - 0.4, 0.3, 0.3);
  { const rows = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI * 2; rows.push([[0.62 + Math.cos(a) * 0.25, 1.36 + Math.sin(a) * 0.12, -4.2 - Math.sin(a) * 0.2], [0.62 + Math.cos(a) * 0.21, 1.355 + Math.sin(a) * 0.1, -4.2 - Math.sin(a) * 0.165]]); } b.grid(rows); }
  person(b, 0.62, 1.1, -3.72, PART.DRIVER, 1, true, { shirt: 0x8c7a4c });
  // Rear platform pole and step.
  b.use(M.chrome).tube([[-1.12, 0.5, 3.95], [-1.12, 2.3, 3.95]], 0.022, 6); b.use(M.trim).box(-HW + 0.3, 0.42, 3.7, 0.6, 0.1, 0.9);
  // Front: grille, lamps, bumper, mirrors, destination box surround.
  b.use(M.trim).box(0, 0.83, z0 - 0.01, 0.9, 0.4, 0.04); for (let i = 0; i < 6; i++) b.use(M.chrome).box(0, 0.68 + i * 0.062, z0 - 0.035, 0.84, 0.018, 0.02);
  for (const [z, d, pt] of [[z0 - 0.07, -1, PART.BUMPER_F], [z1 + 0.06, 1, PART.BUMPER_R]]) b.use(withPart(M.trim, pt)).box(d > 0 ? 0.3 : 0, 0.44, z, d > 0 ? 1.7 : 2.3, 0.2, 0.1, { nx: 8 });
  for (const s of [1, -1]) {
    b.use(M.chrome).ring(s * 0.84, 0.82, z0 - 0.015, 0.125, 0.018, 16); b.use(M.head).lampDisc(s * 0.84, 0.82, z0 - 0.015, 0.115, 0.05, -1, 16);
    b.use(s > 0 ? M.indR : M.indL).lampDisc(s * 0.84, 1.03, z0 - 0.01, 0.05, 0.03, -1, 10);
    if (s > 0) { b.use(M.tail).box(0.98, 0.9, z1 + 0.012, 0.13, 0.2, 0.03); b.use(M.indR).box(0.98, 1.06, z1 + 0.012, 0.13, 0.1, 0.03); }
    else { b.use(M.tail).box(-0.3, 0.9, z1 + 0.012, 0.13, 0.2, 0.03); b.use(M.indL).box(-0.3, 1.06, z1 + 0.012, 0.13, 0.1, 0.03); }
    b.use(M.black).tube([[s * 1.12, 2.12, z0 + 0.12], [s * 1.36, 2.1, z0 - 0.12], [s * 1.38, 1.95, z0 - 0.14]], 0.014, 5).box(s * 1.38, 1.8, z0 - 0.14, 0.17, 0.32, 0.05);
  }
  b.use(M.black).tube([[-0.9, 1.33, z0 - 0.03], [-0.25, 1.5, z0 - 0.03]], 0.01, 4).tube([[0.25, 1.33, z0 - 0.03], [0.9, 1.5, z0 - 0.03]], 0.01, 4);
  return { body: b, glass: g };
}

export function buildScooter() {
  const b = new Builder(), g = new Builder(), P = M.paint;
  // Leg shield: slices from floorboard to bars.
  const arc = (w, d, zc, y) => range(-1, 1, 10).map((u) => [w * u, y, zc + d * u * u]);
  b.use(P).grid([arc(0.1, 0.02, -0.5, 0.24), arc(0.17, 0.07, -0.44, 0.34), arc(0.19, 0.08, -0.42, 0.55), arc(0.2, 0.09, -0.4, 0.74), arc(0.16, 0.09, -0.4, 0.86)]);
  b.use(M.trim).grid([arc(0.09, 0.02, -0.46, 0.25), arc(0.16, 0.06, -0.4, 0.36), arc(0.18, 0.07, -0.385, 0.55), arc(0.19, 0.08, -0.365, 0.74), arc(0.15, 0.08, -0.365, 0.86)]);
  // Nose/head cowl, floorboard.
  b.use(P).loft([{ x: 0, y: 0.93, z: -0.6, w: 0.055, h: 0.06 }, { x: 0, y: 0.95, z: -0.55, w: 0.12, h: 0.09 }, { x: 0, y: 0.97, z: -0.44, w: 0.14, h: 0.085 }, { x: 0, y: 0.99, z: -0.36, w: 0.1, h: 0.06 }], { seg: 12 });
  b.use(M.head).loft([{ x: 0, y: 0.935, z: -0.615, w: 0.045, h: 0.045 }, { x: 0, y: 0.94, z: -0.6, w: 0.085, h: 0.06 }, { x: 0, y: 0.945, z: -0.56, w: 0.1, h: 0.066 }], { seg: 12 });
  b.use(M.trim).box(0, 0.27, -0.22, 0.32, 0.05, 0.42, { nz: 2 });
  // Rear body: lofted teardrop, seat on top.
  b.use(P).loft([{ x: 0, y: 0.44, z: -0.06, w: 0.12, h: 0.2, e: 3 }, { x: 0, y: 0.5, z: 0.12, w: 0.17, h: 0.21, e: 2.6 }, { x: 0, y: 0.55, z: 0.42, w: 0.185, h: 0.18, e: 2.4 }, { x: 0, y: 0.61, z: 0.68, w: 0.15, h: 0.13 }, { x: 0, y: 0.67, z: 0.88, w: 0.07, h: 0.06 }], { seg: 16 });
  b.use(mat(0x181512, 0.6)).loft([{ x: 0, y: 0.73, z: -0.1, w: 0.09, h: 0.03, e: 2.6 }, { x: 0, y: 0.745, z: 0.02, w: 0.14, h: 0.05, e: 3 }, { x: 0, y: 0.75, z: 0.3, w: 0.15, h: 0.055, e: 3 }, { x: 0, y: 0.785, z: 0.5, w: 0.145, h: 0.055, e: 3 }, { x: 0, y: 0.8, z: 0.74, w: 0.09, h: 0.04, e: 2.6 }], { seg: 14 });
  b.use(M.chrome).tube([[0.13, 0.76, 0.58], [0.14, 0.86, 0.82], [0, 0.88, 0.9], [-0.14, 0.86, 0.82], [-0.13, 0.76, 0.58]], 0.012, 6);
  b.use(M.tail).box(0, 0.67, 0.93, 0.13, 0.07, 0.04); for (const s of [1, -1]) b.use(s > 0 ? M.indR : M.indL).sphere(s * 0.12, 0.67, 0.9, 0.028, 0.03, 0.03, 8, 5).sphere(s * 0.15, 0.78, -0.47, 0.03, 0.024, 0.03, 8, 5);
  guard(b, P, -0.68, 0.235, 0.285, 0.075); guard(b, M.trim, 0.62, 0.235, 0.29, 0.08, 0.1, 2.0);
  // Forks, engine, exhaust, stand, bars.
  for (const s of [1, -1]) b.use(M.steel).tube([[s * 0.065, 0.235, -0.68], [s * 0.05, 0.55, -0.53]], 0.017, 6);
  b.use(M.engine).loft([{ x: -0.1, y: 0.25, z: 0.12, w: 0.05, h: 0.08 }, { x: -0.11, y: 0.25, z: 0.3, w: 0.055, h: 0.1 }, { x: -0.1, y: 0.24, z: 0.66, w: 0.045, h: 0.07 }], { seg: 10 });
  b.use(M.steel).tube([[0.1, 0.22, 0.2], [0.14, 0.24, 0.45], [0.15, 0.29, 0.86]], [0.03, 0.05, 0.045], 9);
  bars(b, 0.31, 1.0, -0.36, 0.06); mirrors(b, 0.24, 1.02, -0.38);
  b.use(M.trim).box(0, 0.6, 0.98, 0.15, 0.02, 0.1);
  rider(b, 0, 0.8, 0.12, { shirt: 0x7f8fa3, trousers: 0x2c2f38, helmet: 0xb32020, footY: 0.31, footZ: -0.26, barZ: -0.32, barY: 1.0, barX: 0.28, upright: true, knee: 0.17 });
  return { body: b, glass: g };
}

export function buildBike() {
  const b = new Builder(), g = new Builder(), P = M.paint;
  b.use(P).loft([{ x: 0, y: 0.83, z: -0.4, w: 0.06, h: 0.05 }, { x: 0, y: 0.86, z: -0.32, w: 0.135, h: 0.1, e: 2.4 }, { x: 0, y: 0.88, z: -0.12, w: 0.155, h: 0.11, e: 2.4 }, { x: 0, y: 0.84, z: 0.08, w: 0.1, h: 0.085 }, { x: 0, y: 0.81, z: 0.14, w: 0.06, h: 0.05 }], { seg: 16 });
  b.use(M.chrome).lampDisc(0, 0.985, -0.16, 0.03, 0.0, -1, 8).sphere(0, 0.985, -0.17, 0.035, 0.012, 0.035, 10, 4);
  b.use(mat(0x15120f, 0.65)).loft([{ x: 0, y: 0.8, z: 0.06, w: 0.07, h: 0.03, e: 3 }, { x: 0, y: 0.8, z: 0.2, w: 0.135, h: 0.045, e: 3 }, { x: 0, y: 0.82, z: 0.42, w: 0.14, h: 0.045, e: 3 }, { x: 0, y: 0.87, z: 0.56, w: 0.115, h: 0.045, e: 3 }, { x: 0, y: 0.89, z: 0.8, w: 0.07, h: 0.03, e: 3 }], { seg: 14 });
  b.use(P).loft([{ x: 0, y: 0.72, z: 0.18, w: 0.1, h: 0.06, e: 3 }, { x: 0, y: 0.76, z: 0.45, w: 0.11, h: 0.055, e: 3 }, { x: 0, y: 0.83, z: 0.85, w: 0.05, h: 0.035 }], { seg: 12 });
  for (const s of [1, -1]) b.use(P).box(s * 0.12, 0.66, 0.16, 0.03, 0.18, 0.28, { rx: 0.1, taperTop: 0.8 });
  // Frame, engine with cooling fins, exhaust.
  b.use(M.black).tube([[0, 0.95, -0.5], [0, 0.72, -0.42], [0, 0.32, -0.28], [0, 0.26, 0.2], [0, 0.42, 0.26], [0, 0.74, 0.3]], 0.022, 6).tube([[0, 0.9, -0.48], [0, 0.78, 0.2]], 0.024, 6);
  b.use(M.engine).loft([{ x: 0, y: 0.38, z: -0.22, w: 0.1, h: 0.09, e: 3 }, { x: 0, y: 0.38, z: -0.02, w: 0.15, h: 0.12, e: 3 }, { x: 0, y: 0.4, z: 0.2, w: 0.11, h: 0.1, e: 3 }], { seg: 12 });
  for (let i = 0; i < 7; i++) b.use(i % 2 ? M.black : M.engine).box(0, 0.52 + i * 0.032, -0.14 - i * 0.006, 0.23 - (i % 2) * 0.04, 0.02, 0.2);
  b.use(M.engine).sphere(0.13, 0.38, -0.02, 0.035, 0.085, 0.085, 10, 6).sphere(-0.13, 0.38, 0.04, 0.035, 0.09, 0.09, 10, 6);
  b.use(M.chrome).tube([[0.07, 0.6, -0.24], [0.1, 0.5, -0.36], [0.12, 0.3, -0.26], [0.14, 0.27, 0.1], [0.15, 0.32, 0.4], [0.16, 0.36, 0.82]], [0.02, 0.02, 0.02, 0.022, 0.04, 0.042], 9);
  for (const s of [1, -1]) {
    b.use(M.steel).tube([[s * 0.075, 0.31, -0.78], [s * 0.075, 0.68, -0.62]], 0.022, 7); b.use(M.chrome).tube([[s * 0.075, 0.66, -0.63], [s * 0.075, 0.97, -0.5]], 0.017, 7);
    b.use(M.black).tube([[s * 0.09, 0.31, 0.62], [s * 0.09, 0.34, 0.16]], 0.02, 5); b.use(M.chrome).tube([[s * 0.1, 0.33, 0.56], [s * 0.1, 0.72, 0.44]], 0.026, 7);
    b.use(M.black).tube([[s * 0.08, 0.34, 0.06], [s * 0.2, 0.34, 0.06]], 0.013, 5);
    b.use(s > 0 ? M.indR : M.indL).sphere(s * 0.16, 0.86, -0.56, 0.028, 0.024, 0.035, 8, 5).sphere(s * 0.13, 0.76, 0.86, 0.026, 0.022, 0.032, 8, 5);
  }
  b.use(M.black).loft([{ x: 0, y: 0.88, z: -0.66, w: 0.1, h: 0.1 }, { x: 0, y: 0.89, z: -0.58, w: 0.09, h: 0.09 }, { x: 0, y: 0.9, z: -0.52, w: 0.04, h: 0.04 }], { seg: 14 }).ring(0, 0.88, -0.66, 0.098, 0.01, 16); b.use(M.head).lampDisc(0, 0.88, -0.665, 0.09, 0.03, -1, 14);
  b.use(M.black).box(0, 1.0, -0.52, 0.16, 0.07, 0.06, { rx: -0.5 });
  b.use(M.tail).box(0, 0.83, 0.9, 0.12, 0.05, 0.04);
  guard(b, P, -0.78, 0.31, 0.345, 0.06, 0.5, 2.3); guard(b, M.black, 0.62, 0.31, 0.35, 0.07, 0.25, 1.7);
  b.use(M.trim).box(0, 0.6, 1.0, 0.16, 0.02, 0.08, { rx: 0.6 });
  bars(b, 0.36, 1.05, -0.42, 0.1); mirrors(b, 0.27, 1.07, -0.45);
  rider(b, 0, 0.84, 0.18, { shirt: 0x3a2b24, trousers: 0x232a3a, helmet: 0x18191c, footY: 0.36, footZ: 0.04, barZ: -0.36, barY: 1.05, barX: 0.33, knee: 0.2 });
  return { body: b, glass: g };
}

function guard(b, mt, z, y, r, w, a0 = 0.35, a1 = 2.6) {
  b.use(mt).grid(range(a0, a1, 8).map((a) => [[-w, y + Math.sin(a) * r * 0.93, z + Math.cos(a) * r * 0.93], [-w * 0.7, y + Math.sin(a) * r, z + Math.cos(a) * r], [w * 0.7, y + Math.sin(a) * r, z + Math.cos(a) * r], [w, y + Math.sin(a) * r * 0.93, z + Math.cos(a) * r * 0.93]]));
}
function bars(b, w, y, z, back) {
  b.use(M.chrome).tube([[-w, y - 0.01, z + back], [-w * 0.55, y, z + 0.01], [0, y - 0.02, z - 0.03], [w * 0.55, y, z + 0.01], [w, y - 0.01, z + back]], 0.012, 6);
  for (const s of [1, -1]) b.use(M.rubber).tube([[s * w * 0.72, y - 0.003, z + back * 0.5], [s * w, y - 0.01, z + back]], 0.019, 7);
}
function mirrors(b, x, y, z) { for (const s of [1, -1]) { b.use(M.black).tube([[s * x * 0.8, y, z], [s * (x + 0.05), y + 0.17, z - 0.03]], 0.006, 4); b.sphere(s * (x + 0.06), y + 0.2, z - 0.03, 0.062, 0.042, 0.016, 10, 6); b.use(M.chrome).sphere(s * (x + 0.06), y + 0.2, z - 0.022, 0.052, 0.034, 0.012, 10, 6); } }

// Full seated rider for two-wheelers.
function rider(b, x, y, z, o) {
  const P = PART.DRIVER, sh = mat(o.shirt, 0.85, 0, 0, P), tr = mat(o.trousers, 0.85, 0, 0, P), skin = mat(0x754a30, 0.6, 0, 0, P), hel = mat(o.helmet, 0.22, 0, 0, P), vis = mat(0x0a0b0e, 0.1, 0.2, 0, P), shoe = mat(0x17120f, 0.7, 0, 0, P);
  const lean = o.upright ? 0.06 : -0.12;
  b.use(sh).loft([{ x, y: y - 0.02, z, w: 0.16, h: 0.13 }, { x, y: y + 0.18, z: z + lean * 0.4, w: 0.16, h: 0.11 }, { x, y: y + 0.4, z: z + lean, w: 0.21, h: 0.12 }, { x, y: y + 0.5, z: z + lean * 1.1, w: 0.18, h: 0.09 }, { x, y: y + 0.55, z: z + lean * 1.1, w: 0.06, h: 0.05 }], { axis: 'y', seg: 12 });
  const hz = z + lean * 1.2 - 0.02, hy = y + 0.71;
  b.use(skin).tube([[x, y + 0.52, z + lean], [x, y + 0.64, hz]], 0.05, 7);
  b.use(hel).sphere(x, hy + 0.02, hz + 0.01, 0.125, 0.14, 0.145, 14, 9); b.use(vis).sphere(x, hy + 0.01, hz - 0.035, 0.108, 0.07, 0.115, 12, 6);
  for (const s of [1, -1]) {
    const S = [x + s * 0.19, y + 0.45, z + lean], E = [x + s * (o.barX + 0.03), y + 0.24, z - 0.16], H = [x + s * o.barX, o.barY + 0.02, o.barZ];
    b.use(sh).sphere(S[0] - s * 0.015, S[1] + 0.005, S[2], 0.068, 0.066, 0.075, 9, 6).tube([S, E], [0.062, 0.047], 8).tube([E, H], [0.044, 0.034], 7); b.use(skin).sphere(H[0], H[1], H[2], 0.042, 0.035, 0.05, 7, 5);
    const hip = [x + s * 0.09, y + 0.03, z + 0.02], knee = [x + s * o.knee, y - 0.06, z - 0.38], foot = [x + s * 0.15, o.footY + 0.08, o.footZ];
    b.use(tr).tube([hip, knee], [0.09, 0.066], 8).tube([knee, foot], [0.064, 0.045], 8); b.sphere(...knee, 0.066, 0.066, 0.066, 8, 5); b.use(shoe).box(foot[0], foot[1] - 0.05, foot[2] - 0.05, 0.085, 0.08, 0.25, { taperFront: 0.8 });
  }
}

// ---------------------------------------------------------------------------------------
// One wheel geometry with four variants; the shader collapses all but the instance's own.
// Unit radius 1, unit half-width 0.5, axis X. aVar: 0 steel+hubcap, 1 alloy, 2 heavy, 3 spoked.
export function buildWheel() {
  const parts = [];
  for (let v = 0; v < 4; v++) {
    const b = new Builder();
    const ring = (r, x, n = 22) => range(0, n - 1, n - 1).map((i) => { const a = (i / n) * Math.PI * 2; return [x, Math.cos(a) * r, Math.sin(a) * r]; });
    const rimR = v === 0 ? 0.64 : v === 1 ? 0.72 : v === 2 ? 0.6 : 0.8;
    b.use(M.rubber).grid([ring(rimR, -0.42), ring(0.93, -0.5), ring(1, -0.36), ring(1, 0.36), ring(0.93, 0.5), ring(rimR, 0.42)], { wrap: true });
    if (v === 3) {
      b.use(M.chrome).grid([ring(0.8, -0.4), ring(0.76, -0.2), ring(0.76, 0.2), ring(0.8, 0.4)], { wrap: true });
      for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, s = i % 2 ? 1 : -1; b.use(M.steel).tube([[s * 0.7, Math.cos(a) * 0.1, Math.sin(a) * 0.1], [0, Math.cos(a + 0.25) * 0.78, Math.sin(a + 0.25) * 0.78]], 0.018, 3, false); }
      b.use(M.steel).grid([ring(0.02, -0.9, 10), ring(0.13, -0.8, 10), ring(0.13, 0.8, 10), ring(0.02, 0.9, 10)], { wrap: true });
      b.grid([ring(0.2, 0.62, 16), ring(0.42, 0.62, 16)], { wrap: true });
    } else {
      for (const s of [1, -1]) {
        const face = s * (v === 2 ? 0.12 : 0.36);
        b.use(M.black).grid([ring(0.02, s * 0.1), ring(rimR, s * 0.12)], { wrap: true });
        if (v === 0) {
          b.use(mat(0x9a9da2, 0.35, 0.8)).grid([ring(rimR, s * 0.42), ring(rimR * 0.9, s * 0.3), ring(rimR * 0.6, s * 0.24), ring(rimR * 0.55, s * 0.36)], { wrap: true });
          b.use(M.chrome).grid([ring(rimR * 0.56, s * 0.36), ring(rimR * 0.4, s * 0.5), ring(0.02, s * 0.54)], { wrap: true });
        } else if (v === 1) {
          b.use(mat(0xb9bcc2, 0.28, 0.9)).grid([ring(rimR, s * 0.42), ring(rimR * 0.9, s * 0.38), ring(rimR * 0.88, s * 0.2)], { wrap: true });
          for (let i = 0; i < 5; i++) for (const o of [-0.13, 0.13]) { const a = (i / 5) * Math.PI * 2 + o, c = Math.cos(a), q = Math.sin(a), w = 0.055, p = (r, t, x) => [x, c * r - q * t, q * r + c * t]; b.quad(p(0.1, -w, face), p(0.1, w, face), p(rimR * 0.92, w, face + s * 0.03), p(rimR * 0.92, -w, face + s * 0.03)); b.quad(p(0.1, w, face), p(0.1, w, face - s * 0.14), p(rimR * 0.92, w, face - s * 0.1), p(rimR * 0.92, w, face + s * 0.03)); b.quad(p(0.1, -w, face - s * 0.14), p(0.1, -w, face), p(rimR * 0.92, -w, face + s * 0.03), p(rimR * 0.92, -w, face - s * 0.1)); }
          b.grid([ring(0.17, face - s * 0.02, 12), ring(0.15, face + s * 0.05, 12), ring(0.01, face + s * 0.06, 12)], { wrap: true });
        } else {
          b.use(mat(0xb9b2a4, 0.5, 0.4)).grid([ring(rimR, s * 0.42), ring(rimR * 0.86, s * 0.1), ring(0.34, s * 0.06), ring(0.3, s * 0.3), ring(0.02, s * 0.34)], { wrap: true });
          for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; b.use(M.steel).box(s * 0.12, Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.12, 0.07, 0.07); }
        }
      }
    }
    const geo = b.build(40), n = geo.attributes.position.count;
    geo.setAttribute('aVar', new THREE.Float32BufferAttribute(new Float32Array(n).fill(v), 1));
    parts.push(geo);
  }
  return parts;
}

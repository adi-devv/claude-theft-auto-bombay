// Bodies that are not saloon-shaped: autorickshaw, double-decker bus, scooter, motorbike.
// Also the shared wheel geometry.
import * as THREE from '../../vendor/three/build/three.core.js'; // by path, for the worker has no import map; the page's 'three' is made of this same file
import { Builder, HALF, M, PART, mat, withPart, curve, lerp, sstep, clamp } from './geo.js';
import { person } from './cars.js';

const YEL = mat(0xf2b705, 0.32), CANVAS = mat(0xe9ad08, 0.82), BLK = mat(0x0d0d10, 0.3);
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n));

export function buildAuto(lod = 0) {
  const b = new Builder(lod), g = new Builder(lod); if (lod === HALF) lod = 0;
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
  if (!lod) { // canvas welts, a pressed moulding round the tub, lips on the rear arches
    b.use(mat(0xb98a08, 0.8)); for (const q of [cz[4], back[2]]) b.tube(canopyRow(q[0] - 0.01, q[1] + 0.006, q[2] + 0.006, q[3]), 0.008, 5, false);
    for (const s of [1, -1]) {
      b.use(BLK).tube(range(-0.12, Math.PI + 0.12, 12).map((a) => [s * 0.652, 0.2 + Math.sin(a) * 0.262, 0.86 + Math.cos(a) * 0.262]), 0.013, 6, false);
      b.use(M.rubber).box(s * 0.56, 0.2, 1.17, 0.17, 0.22, 0.01).use(M.steel).tube([[s * 0.52, 0.33, 1.36], [s * 0.52, 0.45, 1.4], [s * 0.3, 0.45, 1.4]], 0.012, 6);
    }
    b.use(M.chrome).tube(halfPlan(0.578, 0.578, -0.56, 0.855).map(([x, y, z]) => [x * 1.005, y, z - 0.004]), 0.008, 5, false);
  }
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
    if (!lod) b.use(M.black).tube(Z.map((z) => [s * (tw(z) + 0.002), 0.75, z]), 0.013, 6); // the moulding lies along the paint line, bend for bend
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
  b.use(mat(0x6d1f1a, 0.6)).loft([{ x: 0, y: 0.605, z: -0.33, w: 0.27, h: 0.025, e: 4 }, { x: 0, y: 0.605, z: -0.3, w: 0.315, h: 0.052, e: 4 }, { x: 0, y: 0.61, z: -0.14, w: 0.325, h: 0.062, e: 4 }, { x: 0, y: 0.615, z: 0.01, w: 0.315, h: 0.055, e: 4 }, { x: 0, y: 0.615, z: 0.035, w: 0.28, h: 0.03, e: 4 }], { seg: 18 })
    .loft([{ x: 0, y: 0.85, z: -0.02, w: 0.25, h: 0.085, e: 4 }, { x: 0, y: 0.85, z: 0.0, w: 0.3, h: 0.115, e: 4 }, { x: 0, y: 0.85, z: 0.04, w: 0.3, h: 0.115, e: 4 }], { seg: 18 }).box(0, 0.62, 0.78, 1.08, 0.14, 0.46).box(0, 0.9, 1.05, 1.08, 0.5, 0.1, { rx: 0.14 });
  b.use(M.trim).box(0, 0.44, -0.13, 0.6, 0.24, 0.33).box(0, 0.82, 0.05, 0.94, 0.4, 0.03);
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
  const c = mat(color, 0.83, 0, 0, part), sh = mat(0x1b1411, 0.7, 0, 0, part);
  for (const s of [1, -1]) { b.use(c).tube([[x + s * 0.09, y + 0.05, z], [x + s * 0.13, y + 0.06, z - 0.4]], [0.085, 0.065], 7).tube([[x + s * 0.13, y + 0.06, z - 0.38], [x + s * 0.13, y - 0.32, z - 0.44]], [0.062, 0.045], 7); b.use(sh).box(x + s * 0.13, y - 0.35, z - 0.5, 0.09, 0.07, 0.24); }
}

export const BUS = { L: 9.6, W: 2.5, H: 4.38, zF: -2.95, zR: 2.45, wheelR: 0.49 };
export function buildBus(lod = 0) {
  const b = new Builder(lod), g = new Builder(lod); if (lod === HALF) lod = 0;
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
  if (lod) { b.hide = (mt) => mt.part === 15 || mt.part === PART.PASSENGER || mt.part === PART.DRIVER; b.use(mat(0x15110e, 0.9)).box(0, 2.35, 0, W - 0.24, 3.3, L - 0.7); }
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

export function buildScooter(lod = 0) {
  const b = new Builder(lod), g = new Builder(lod); if (lod === HALF) lod = 0;
  const P = M.paint, n = lod ? 6 : 14;
  // Apron: a curved shield that wraps the rider's shins, painted outside, black trim inside.
  const arc = (w, d, zc, y, o = 0) => range(-1, 1, n).map((u) => [(w - o) * Math.sin(u * 1.45) / Math.sin(1.45), y, zc + o + d * (1 - Math.cos(u * 1.45)) / (1 - Math.cos(1.45))]);
  const AP = [[0.1, 0.03, -0.4, 0.25], [0.15, 0.09, -0.45, 0.34], [0.185, 0.13, -0.475, 0.48], [0.2, 0.14, -0.475, 0.62], [0.195, 0.13, -0.46, 0.76], [0.16, 0.1, -0.44, 0.87], [0.09, 0.06, -0.42, 0.93]];
  b.use(P).grid(AP.map((q) => arc(...q))); b.use(M.trim).grid(AP.map((q) => arc(...q, 0.022)));
  if (!lod) { b.use(M.trim).grid([arc(...AP[2]).map(([x, y, z]) => [x, y, z - 0.004]).slice(4, 11), arc(0.17, 0.12, -0.482, 0.56).slice(4, 11)]); b.use(M.trim).box(0, 0.66, -0.335, 0.2, 0.13, 0.03).use(M.chrome).box(0, 0.7, -0.318, 0.03, 0.03, 0.01); }
  // Handlebar cowl with the head lamp in it, speedometer on top.
  b.use(P).loft([{ x: 0, y: 0.965, z: -0.565, w: 0.075, h: 0.05, e: 2.6 }, { x: 0, y: 0.975, z: -0.54, w: 0.115, h: 0.075, e: 2.6 }, { x: 0, y: 0.985, z: -0.46, w: 0.15, h: 0.08, e: 2.8 }, { x: 0, y: 1.0, z: -0.39, w: 0.15, h: 0.06, e: 3 }, { x: 0, y: 1.0, z: -0.35, w: 0.11, h: 0.035, e: 3 }], { seg: 18 });
  b.use(M.black).loft([{ x: 0, y: 0.967, z: -0.572, w: 0.082, h: 0.054, e: 2.6 }, { x: 0, y: 0.97, z: -0.55, w: 0.095, h: 0.062, e: 2.6 }], { seg: 18 });
  b.use(M.head).loft([{ x: 0, y: 0.967, z: -0.586, w: 0.04, h: 0.026, e: 2.4 }, { x: 0, y: 0.967, z: -0.58, w: 0.068, h: 0.043, e: 2.5 }, { x: 0, y: 0.967, z: -0.571, w: 0.077, h: 0.05, e: 2.6 }], { seg: 18 });
  b.use(M.black).box(0, 1.05, -0.4, 0.15, 0.012, 0.09, { rx: -0.35 }); if (!lod) b.use(mat(0xe5e2d6, 0.4, 0, 0, PART.INTERIOR)).box(0, 1.058, -0.4, 0.09, 0.004, 0.06, { rx: -0.35 });
  // Floorboard with rubber ribs, on a tunnel frame.
  b.use(P).loft([{ x: 0, y: 0.25, z: -0.44, w: 0.13, h: 0.035, e: 4 }, { x: 0, y: 0.25, z: -0.2, w: 0.165, h: 0.04, e: 4 }, { x: 0, y: 0.26, z: 0.06, w: 0.16, h: 0.045, e: 4 }], { seg: 14 });
  if (!lod) for (let i = -2; i <= 2; i++) b.use(M.rubber).box(i * 0.055, 0.294, -0.2, 0.022, 0.01, 0.38);
  // Rear body: side panels swelling out over the engine and tapering up to the tail lamp.
  b.use(P).loft([{ x: 0, y: 0.47, z: -0.03, w: 0.1, h: 0.19, e: 3.6 }, { x: 0, y: 0.49, z: 0.02, w: 0.14, h: 0.215, e: 3.4 }, { x: 0, y: 0.53, z: 0.18, w: 0.178, h: 0.185, e: 3 }, { x: 0, y: 0.575, z: 0.42, w: 0.195, h: 0.15, e: 2.7 }, { x: 0, y: 0.62, z: 0.66, w: 0.17, h: 0.12, e: 2.6 }, { x: 0, y: 0.66, z: 0.84, w: 0.12, h: 0.085, e: 2.5 }, { x: 0, y: 0.68, z: 0.93, w: 0.07, h: 0.05, e: 2.4 }], { seg: 22 });
  if (!lod) for (const s of [1, -1]) b.use(M.chrome).tube([[s * 0.15, 0.61, 0.06], [s * 0.196, 0.59, 0.3], [s * 0.196, 0.61, 0.5], [s * 0.15, 0.66, 0.76]], 0.007, 5).use(M.black).tube([[s * 0.178, 0.5, 0.16], [s * 0.188, 0.49, 0.42], [s * 0.15, 0.54, 0.72]], 0.004, 4);
  // Seat: a stepped dual saddle with piping.
  b.use(mat(0x1a1613, 0.62)).loft([{ x: 0, y: 0.725, z: -0.08, w: 0.07, h: 0.02, e: 2.8 }, { x: 0, y: 0.738, z: -0.03, w: 0.115, h: 0.042, e: 3 }, { x: 0, y: 0.748, z: 0.12, w: 0.148, h: 0.05, e: 3.2 }, { x: 0, y: 0.757, z: 0.32, w: 0.155, h: 0.052, e: 3.2 }, { x: 0, y: 0.785, z: 0.44, w: 0.152, h: 0.058, e: 3.2 }, { x: 0, y: 0.79, z: 0.64, w: 0.135, h: 0.052, e: 3 }, { x: 0, y: 0.785, z: 0.76, w: 0.08, h: 0.03, e: 2.8 }], { seg: 18 });
  b.use(M.chrome).tube([[0.13, 0.73, 0.56], [0.155, 0.8, 0.72], [0.13, 0.85, 0.88], [0, 0.862, 0.94], [-0.13, 0.85, 0.88], [-0.155, 0.8, 0.72], [-0.13, 0.73, 0.56]], 0.011, 7);
  b.use(M.black).loft([{ x: 0, y: 0.685, z: 0.915, w: 0.085, h: 0.045, e: 3 }, { x: 0, y: 0.685, z: 0.945, w: 0.08, h: 0.04, e: 3 }], { seg: 14 }).use(M.tail).loft([{ x: 0, y: 0.687, z: 0.94, w: 0.072, h: 0.034, e: 3 }, { x: 0, y: 0.687, z: 0.962, w: 0.055, h: 0.024, e: 3 }], { seg: 14 });
  for (const s of [1, -1]) b.use(s > 0 ? M.indR : M.indL).sphere(s * 0.115, 0.665, 0.885, 0.03, 0.022, 0.035, 10, 6).sphere(s * 0.135, 0.975, -0.5, 0.03, 0.02, 0.035, 10, 6);
  guard(b, P, -0.68, 0.235, 0.275, 0.085, 0.25, 2.75); guard(b, M.trim, 0.62, 0.235, 0.29, 0.08, 0.1, 1.7);
  // Fork, engine and transmission case on the left, exhaust on the right, stand, brake.
  b.use(M.black); for (const s of [1, -1]) b.tube([[s * 0.075, 0.235, -0.68], [s * 0.075, 0.36, -0.63], [s * 0.045, 0.5, -0.56]], 0.018, 7);
  b.use(M.engine).loft([{ x: -0.115, y: 0.25, z: 0.14, w: 0.03, h: 0.07, e: 3 }, { x: -0.125, y: 0.255, z: 0.22, w: 0.045, h: 0.1, e: 3 }, { x: -0.125, y: 0.245, z: 0.6, w: 0.04, h: 0.085, e: 3 }, { x: -0.12, y: 0.24, z: 0.7, w: 0.025, h: 0.05, e: 3 }], { seg: 14 });
  b.use(M.black).loft([{ x: 0.13, y: 0.25, z: 0.3, w: 0.03, h: 0.035 }, { x: 0.15, y: 0.27, z: 0.42, w: 0.05, h: 0.062 }, { x: 0.155, y: 0.31, z: 0.86, w: 0.045, h: 0.055 }, { x: 0.155, y: 0.315, z: 0.9, w: 0.025, h: 0.03 }], { seg: 12 }).use(M.chrome).loft([{ x: 0.19, y: 0.285, z: 0.5, w: 0.018, h: 0.05, e: 3 }, { x: 0.192, y: 0.31, z: 0.78, w: 0.016, h: 0.045, e: 3 }], { seg: 10 });
  if (!lod) b.use(M.steel).tube([[-0.12, 0.2, 0.2], [-0.16, 0.06, 0.32]], 0.009, 5).tube([[0.1, 0.36, 0.5], [0.1, 0.55, 0.42]], 0.02, 7);
  bars(b, 0.31, 1.0, -0.36, 0.06); mirrors(b, 0.24, 1.02, -0.38);
  b.use(M.trim).box(0, 0.575, 0.98, 0.17, 0.09, 0.012, { rx: -0.25 });
  rider(b, 0, 0.8, 0.12, { shirt: 0x7f8fa3, trousers: 0x2c2f38, helmet: 0xb32020, lean: 0.04, footY: 0.296, footZ: -0.13, barZ: -0.313, barY: 0.994, barX: 0.268, knee: [0.15, -0.03, -0.39] });
  return { body: b, glass: g };
}

export function buildBike(lod = 0) {
  const b = new Builder(lod), g = new Builder(lod); if (lod === HALF) lod = 0;
  const P = M.paint;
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
  rider(b, 0, 0.84, 0.18, { shirt: 0x3a2b24, trousers: 0x232a3a, helmet: 0x18191c, gloves: 0x1a1714, lean: 0.17, footY: 0.354, footZ: 0.1, barZ: -0.343, barY: 1.043, barX: 0.312, knee: [0.2, -0.05, -0.36] });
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

const M_SOLE = mat(0x2b2723, 0.9, 0, 0, PART.DRIVER);
// Full seated rider for two-wheelers.
function rider(b, x, y, z, o) {
  const P = PART.DRIVER, sh = mat(o.shirt, 0.85, 0, 0, P), tr = mat(o.trousers, 0.83, 0, 0, P), skin = mat(0x754a30, 0.6, 0, 0, P), hel = mat(o.helmet, 0.22, 0, 0, P), vis = mat(0x0a0b0e, 0.1, 0.2, 0, P), shoe = mat(0x17120f, 0.7, 0, 0, P);
  const L = o.lean, hem = mat(o.shirt, 0.95, 0, 0, P); hem.c = hem.c.map((c) => c * 0.55);
  // Jacket: seat, waist, rib cage, shoulders and collar, the back curving as it leans to the bars.
  const T = [[-0.03, 0.155, 0.135, 0.02], [0.03, 0.17, 0.135, 0.015], [0.1, 0.158, 0.118, 0], [0.2, 0.162, 0.112, -0.14], [0.32, 0.182, 0.12, -0.42], [0.41, 0.192, 0.118, -0.7], [0.475, 0.178, 0.1, -0.88], [0.52, 0.125, 0.08, -0.97], [0.55, 0.072, 0.066, -1.03]];
  b.use(sh).loft(T.map(([h, w, d, k]) => ({ x, y: y + h, z: z + (k > 0 ? k : k * L), w, h: d, e: 2.3 })), { axis: 'y', seg: 18 });
  b.use(hem).loft([{ x, y: y + 0.035, z: z + 0.012, w: 0.176, h: 0.139, e: 2.3 }, { x, y: y + 0.065, z: z + 0.008, w: 0.172, h: 0.133, e: 2.3 }], { axis: 'y', seg: 18, cap: false });
  if (!b.lod) b.loft([{ x, y: y + 0.535, z: z - L * 1.0, w: 0.074, h: 0.07 }, { x, y: y + 0.575, z: z - L * 1.05, w: 0.064, h: 0.062 }], { axis: 'y', seg: 14, cap: false }).tube([[x, y + 0.08, z - 0.13], [x, y + 0.2, z - 0.113 - L * 0.14], [x, y + 0.32, z - 0.121 - L * 0.42], [x, y + 0.5, z - 0.094 - L * 0.93]], 0.005, 4);
  const hz = z - L * 1.12 - 0.025, hy = y + 0.695;
  b.use(skin).tube([[x, y + 0.52, z - L], [x, y + 0.63, hz + 0.01]], 0.052, 9);
  b.use(hel).loft([{ x, y: hy - 0.12, z: hz + 0.005, w: 0.085, h: 0.1, e: 2.3 }, { x, y: hy - 0.09, z: hz - 0.004, w: 0.108, h: 0.132, e: 2.3 }, { x, y: hy, z: hz + 0.005, w: 0.124, h: 0.143, e: 2.2 }, { x, y: hy + 0.075, z: hz + 0.012, w: 0.117, h: 0.133, e: 2.1 }, { x, y: hy + 0.13, z: hz + 0.016, w: 0.08, h: 0.09 }, { x, y: hy + 0.152, z: hz + 0.018, w: 0.03, h: 0.035 }], { axis: 'y', seg: 16 });
  if (!b.lod) { const R = (y, k) => range(-1.12, 1.12, 9).map((a) => [x + Math.sin(a) * 0.129 * k, y, hz + 0.004 - Math.cos(a) * 0.15 * k]); b.use(vis).grid([R(hy - 0.045, 0.985), R(hy - 0.035, 1.01), R(hy + 0.045, 1.0), R(hy + 0.055, 0.965)]); b.use(mat(0xe8e6df, 0.4, 0, 0, P)).grid([range(-1, 1, 6).map((a) => [x + a * 0.012, hy + 0.153 - Math.abs(a) * 0.001, hz - 0.01 + 0.0 * a]), range(-1, 1, 6).map((a) => [x + a * 0.014, hy + 0.081, hz - 0.121])]); } else b.use(vis).box(x, hy, hz - 0.1, 0.17, 0.08, 0.1);
  const hand = o.gloves ? mat(o.gloves, 0.7, 0, 0, P) : skin, mid = (A, B, k, dx = 0, dy = 0, dz = 0) => [A[0] + (B[0] - A[0]) * k + dx, A[1] + (B[1] - A[1]) * k + dy, A[2] + (B[2] - A[2]) * k + dz];
  for (const s of [1, -1]) {
    // Arm: deltoid, upper arm, bent elbow, forearm narrowing to the cuff; the wrist sits behind the grip.
    const S = [x + s * 0.178, y + 0.455, z - L * 0.84], H = [x + s * o.barX, o.barY, o.barZ], W = [H[0] + s * 0.004, H[1] + 0.028, H[2] + 0.075], E = mid(S, W, 0.5, s * 0.055, -0.1, 0.035);
    b.use(sh).sphere(S[0] - s * 0.006, S[1] + 0.002, S[2], 0.066, 0.068, 0.07, 12, 8).tube([S, mid(S, E, 0.35, s * 0.006), mid(S, E, 0.8), E], [0.063, 0.06, 0.05, 0.048], 10).sphere(...E, 0.049, 0.049, 0.049, 10, 6).tube([E, mid(E, W, 0.3), W], [0.047, 0.045, 0.032], 10);
    if (b.lod) b.use(hand).sphere(H[0], H[1] + 0.01, H[2] + 0.02, 0.042, 0.035, 0.055, 7, 5);
    else { // palm on the back of the grip, four fingers hooked over it, the thumb underneath
      b.use(hem).tube([mid(E, W, 0.9), W], 0.035, 9);
      b.use(hand).tube([W, [H[0], H[1] + 0.022, H[2] + 0.03]], [0.027, 0.034], 8).sphere(H[0], H[1] + 0.02, H[2] + 0.022, 0.042, 0.02, 0.032, 10, 6);
      for (let i = 0; i < 4; i++) { const X = H[0] + (i - 1.5) * 0.02; b.tube([[X, H[1] + 0.029, H[2] + 0.012], [X, H[1] + 0.024, H[2] - 0.02], [X, H[1] - 0.006, H[2] - 0.03], [X, H[1] - 0.027, H[2] - 0.012]], [0.0115, 0.011, 0.0105, 0.009], 6); }
      b.tube([[H[0] - s * 0.036, H[1] + 0.012, H[2] + 0.03], [H[0] - s * 0.044, H[1] - 0.016, H[2] + 0.018], [H[0] - s * 0.03, H[1] - 0.028, H[2] - 0.006]], [0.012, 0.011, 0.009], 6);
    }
    // Leg: thigh along the tank, knee, calf, then a boot with its sole on the peg or the floorboard.
    const hip = [x + s * 0.085, y + 0.045, z + 0.02], K = [x + s * o.knee[0], y + o.knee[1], z + o.knee[2]], fx = x + s * (o.gloves ? 0.165 : 0.115), A = [fx, o.footY + 0.1, o.footZ];
    b.use(tr).tube([hip, mid(hip, K, 0.4, s * 0.008, 0.008), mid(hip, K, 0.85), K], [0.092, 0.086, 0.066, 0.063], 11).sphere(...K, 0.064, 0.064, 0.064, 11, 7).tube([K, mid(K, A, 0.35, 0, 0, 0.018), mid(K, A, 0.8), A], [0.06, 0.06, 0.047, 0.047], 10);
    const fy = o.footY;
    b.use(shoe).tube([[fx, fy + 0.13, o.footZ - 0.004], [fx, fy + 0.05, o.footZ + 0.006]], [0.044, 0.04], 9).loft([{ x: fx, y: fy + 0.034, z: o.footZ + 0.066, w: 0.026, h: 0.026 }, { x: fx, y: fy + 0.042, z: o.footZ + 0.045, w: 0.037, h: 0.038, e: 2.6 }, { x: fx, y: fy + 0.045, z: o.footZ - 0.03, w: 0.041, h: 0.041, e: 2.6 }, { x: fx + s * 0.004, y: fy + 0.034, z: o.footZ - 0.11, w: 0.047, h: 0.03, e: 2.6 }, { x: fx + s * 0.004, y: fy + 0.028, z: o.footZ - 0.165, w: 0.04, h: 0.024, e: 2.4 }, { x: fx + s * 0.002, y: fy + 0.024, z: o.footZ - 0.192, w: 0.018, h: 0.014 }], { seg: 12 });
    if (!b.lod) b.use(M_SOLE).box(fx, fy + 0.005, o.footZ - 0.06, 0.078, 0.014, 0.235, { taperFront: 0.75 });
  }
}

// ---------------------------------------------------------------------------------------
// Wheel geometries. Unit radius 1, unit half-width 0.5, axis X, outer face towards +X (the renderer
// turns the left-hand ones round): 0 steel with chrome cap, 1 alloy, 2 heavy, 3 spoked, 4 scooter alloy.
export function buildWheel(half = false) {
  const parts = [], TAU = Math.PI * 2, SM = mat(0x111112, 0.92), SW = mat(0x191919, 0.72);
  for (let v = 0; v < 5; v++) {
    const b = new Builder(half ? HALF : 0), N = half ? 12 : v === 3 ? 24 : 26;
    const ring = (r, x, n = N, off = 0) => range(0, (n = Math.min(n, N)) - 1, n - 1).map((i) => { const a = (i / n) * TAU + off; return [x, Math.cos(a) * r, Math.sin(a) * r]; });
    const lathe = (mt, P, n = N) => b.use(mt).grid((half && P.length > 3 ? P.filter((_, i) => i % 2 === 0 || i === P.length - 1) : P).map(([r, x]) => ring(r, x, n)), { wrap: true });
    const rimR = [0.66, 0.7, 0.6, 0.8, 0.6][v];
    // Tyre: bulging sidewalls, rounded shoulders, a tread with two grooves cut into it.
    lathe(SW, [[rimR, 0.4], [rimR + 0.04, 0.46], [0.86, 0.5], [0.95, 0.44], [0.985, 0.37]]); lathe(SW, [[rimR, -0.4], [0.88, -0.49], [0.985, -0.37]]);
    if (half || v === 3 || v === 4) lathe(SM, [[0.985, -0.37], [1.0, -0.2], [1.005, 0], [1.0, 0.2], [0.985, 0.37]]);
    else lathe(SM, [[0.985, -0.37], [1, -0.15], [0.96, -0.13], [1, -0.11], [1, 0.11], [0.96, 0.13], [1, 0.15], [0.985, 0.37]]);
    if (v === 3) {
      lathe(M.chrome, [[0.8, -0.4], [0.76, -0.2], [0.76, 0.2], [0.8, 0.4]]);
      for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU, s = i % 2 ? 1 : -1; b.use(M.steel).tube([[s * 0.7, Math.cos(a) * 0.1, Math.sin(a) * 0.1], [0, Math.cos(a + 0.25) * 0.78, Math.sin(a + 0.25) * 0.78]], 0.018, 3, false); }
      lathe(M.steel, [[0.02, -0.9], [0.13, -0.8], [0.13, 0.8], [0.02, 0.9]], 10); lathe(M.steel, [[0.2, 0.62], [0.42, 0.62]], 16);
    } else if (v === 4) {
      const AL = mat(0x8f9298, 0.35, 0.8);
      lathe(AL, [[0.6, -0.4], [0.55, -0.3], [0.55, 0.3], [0.6, 0.4]], 20);
      for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU, c = Math.cos(a), q = Math.sin(a), pt = (r, t, x) => [x, c * r - q * t, q * r + c * t]; b.use(AL).grid([[0.12, 0.09], [0.56, 0.06]].map(([r, w]) => [pt(r, -w, -0.16), pt(r, -w, 0.16), pt(r, w, 0.16), pt(r, w, -0.16)]), { wrap: true }); }
      lathe(M.black, [[0.02, -0.6], [0.2, -0.55], [0.2, 0.55], [0.02, 0.6]], 14);
    } else {
      if (v === 0) lathe(mat(0x9a9da2, 0.34, 0.75), [[rimR, -0.4], [rimR * 0.8, -0.26], [0.01, -0.3]]);
      const s = 1;
      if (v !== 0) lathe(M.black, [[rimR, -0.38], [0.02, -0.3]]);
      if (v === 0) { // pressed steel, slotted, with a domed chrome cap
        const ST = mat(0x9a9da2, 0.34, 0.75);
        lathe(ST, [[rimR, s * 0.4], [rimR - 0.015, s * 0.44], [rimR * 0.93, s * 0.42], [rimR * 0.88, s * 0.3], [rimR * 0.82, s * 0.24], [rimR * 0.62, s * 0.3], [rimR * 0.55, s * 0.36]]);
        if (s > 0) for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, c = Math.cos(a), q = Math.sin(a), pt = (r, t) => [0.29, c * r - q * t, q * r + c * t]; b.use(M.black).quad(pt(rimR * 0.68, -0.05), pt(rimR * 0.68, 0.05), pt(rimR * 0.78, 0.045), pt(rimR * 0.78, -0.045)); }
        lathe(M.chrome, [[rimR * 0.57, s * 0.35], [rimR * 0.55, s * 0.4], [rimR * 0.44, s * 0.5], [rimR * 0.2, s * 0.56], [0.01, s * 0.57]], s > 0 ? N : 14);
      } else if (v === 1) { // five twin spokes over a ventilated disc and caliper
        const AL = mat(0xb9bcc2, 0.26, 0.9), DK = mat(0x55585d, 0.4, 0.85);
        lathe(AL, [[rimR, 0.41], [rimR + 0.01, 0.45], [rimR * 0.965, 0.45], [rimR * 0.93, 0.4]]); lathe(DK, [[rimR * 0.93, 0.4], [rimR * 0.9, 0.1], [rimR * 0.9, -0.3]]);
        lathe(M.steel, [[0.2, 0.1], [0.55, 0.1], [0.55, 0.02]], 22);
        for (let i = 0; i < 5; i++) for (const o of [-0.17, 0.17]) {
          const a0 = (i / 5) * TAU, pt = (r, t, x, a) => [x, Math.cos(a) * r - Math.sin(a) * t, Math.sin(a) * r + Math.cos(a) * t], S = [[0.13, 0.062, 0.33, 0.35], [0.38, 0.045, 0.37, 0.75], [rimR * 0.94, 0.05, 0.41, 1]];
          const col = S.map(([r, w, x, k]) => { const a = a0 + o * k; return [pt(r, -w, x - 0.13, a), pt(r, -w * 0.8, x, a), pt(r, w * 0.8, x, a), pt(r, w, x - 0.13, a)]; });
          b.use(AL).grid(col);
        }
        lathe(AL, [[0.19, 0.26], [0.175, 0.37], [0.09, 0.39], [0.01, 0.405]], 14);
        for (let i = 0; i < 5; i++) { const a = ((i + 0.5) / 5) * TAU; const y = Math.cos(a) * 0.135, z = Math.sin(a) * 0.135; b.use(M.black).quad([0.386, y - 0.02, z], [0.386, y, z - 0.02], [0.386, y + 0.02, z], [0.386, y, z + 0.02]); }
      } else {
        lathe(mat(0xb9b2a4, 0.5, 0.4), [[rimR, 0.42], [rimR * 0.94, 0.44], [rimR * 0.86, 0.1], [0.36, 0.06], [0.32, 0.3], [0.2, 0.34], [0.02, 0.36]]);
        for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; b.use(M.steel).box(0.12, Math.cos(a) * 0.43, Math.sin(a) * 0.43, 0.12, 0.06, 0.06); }
      }
    }
    parts.push(b.build(38));
  }
  return parts;
}

// Procedural human: one skinned mesh per outfit. Lofted limbs with smoothly blended joint
// weights, a modelled head, and colour *slots* so each person recolours the same geometry.
// Bind pose: standing, arms down, facing −Z, right hand at +X, feet at y = 0, 1.74 m tall.
import * as THREE from 'three';

export const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'];
export const PARENT = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15];
export const B = Object.fromEntries(BONES.map((n, i) => [n, i]));
export const JOINT = [
  [0, 0.96, 0], [0, 1.07, 0.005], [0, 1.25, 0.01], [0, 1.475, 0.015], [0, 1.56, 0],
  [-0.185, 1.425, 0.01], [-0.215, 1.14, 0.015], [-0.225, 0.885, 0.0], [0.185, 1.425, 0.01], [0.215, 1.14, 0.015], [0.225, 0.885, 0.0],
  [-0.092, 0.92, 0], [-0.1, 0.5, -0.004], [-0.102, 0.085, 0.012], [0.092, 0.92, 0], [0.1, 0.5, -0.004], [0.102, 0.085, 0.012],
];
export const THIGH = 0.42, SHIN = 0.415, HIP_Y = 0.96, HIP_DROP = 0.04, ANKLE = 0.085;

// Colour slots.
export const SLOT = { skin: 0, top: 1, bottom: 2, shoe: 3, hair: 4, accent: 5, belt: 6, eye: 7, white: 8, lip: 9, cap: 10 };

class SkinBuilder {
  constructor() { this.p = []; this.s = []; this.i = []; this.w = []; this.idx = []; this.slot = 0; this.sm = []; }
  use(slot) { this.slot = SLOT[slot] ?? slot; return this; }
  vert(x, y, z, w) {
    this.p.push(x, y, z); this.s.push(this.slot);
    const b = [0, 0, 0, 0], v = [0, 0, 0, 0]; let t = 0;
    for (let k = 0; k < Math.min(4, w.length); k++) { b[k] = w[k][0]; v[k] = w[k][1]; t += w[k][1]; }
    for (let k = 0; k < 4; k++) this.w.push(v[k] / t), this.i.push(b[k]);
    return this.p.length / 3 - 1;
  }
  // rings: [{ x,y,z, rx, rz, w | w(a), e, tilt }], cross-sections in XZ.
  loft(rings, seg = 12, { capA = true, capB = true, a0 = 0, a1 = Math.PI * 2 } = {}) {
    const open = a1 - a0 < Math.PI * 2 - 1e-6, n = open ? seg + 1 : seg, rows = [];
    for (const r of rings) {
      const row = [];
      for (let k = 0; k < n; k++) {
        const a = a0 + ((a1 - a0) * k) / seg, c = Math.cos(a), s = Math.sin(a), e = 2 / (r.e || 2);
        const X = Math.sign(c) * Math.abs(c) ** e * r.rx, Z = Math.sign(s) * Math.abs(s) ** e * r.rz * (s > 0 ? r.back ?? 1 : r.front ?? 1);
        row.push(this.vert(r.x + X, r.y + (r.tilt || 0) * Z + (r.roll || 0) * X, r.z + Z, typeof r.w === 'function' ? r.w(X, Z) : r.w));
      }
      rows.push(row);
    }
    for (let i = 0; i < rows.length - 1; i++) for (let k = 0; k < (open ? seg : seg); k++) { const q = (k + 1) % n, A = rows[i], C = rows[i + 1]; this.idx.push(A[k], C[k], A[q], A[q], C[k], C[q]); }
    const cap = (row, r, flip) => { const c = this.vert(r.x, r.y, r.z, typeof r.w === 'function' ? r.w(0, 0) : r.w); for (let k = 0; k < (open ? seg : seg); k++) { const q = (k + 1) % n; flip ? this.idx.push(c, row[q], row[k]) : this.idx.push(c, row[k], row[q]); } };
    if (capA) cap(rows[0], rings[0], true); if (capB) cap(rows[rows.length - 1], rings[rings.length - 1], false);
    return this;
  }
  ball(x, y, z, rx, ry, rz, w, a = 10, b = 7, v0 = 0, v1 = 1, fn = null) {
    const rows = [];
    for (let i = 0; i <= b; i++) { const v = (v0 + ((v1 - v0) * i) / b) * Math.PI, row = []; for (let k = 0; k < a; k++) { const u = (k / a) * Math.PI * 2; let q = [Math.sin(v) * Math.cos(u) * rx, Math.cos(v) * ry, Math.sin(v) * Math.sin(u) * rz]; if (fn) q = fn(...q); row.push(this.vert(x + q[0], y + q[1], z + q[2], w)); } rows.push(row); }
    for (let i = 0; i < b; i++) for (let k = 0; k < a; k++) { const q = (k + 1) % a, A = rows[i], C = rows[i + 1]; this.idx.push(A[k], A[q], C[k], C[k], A[q], C[q]); }
    return this;
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(this.i, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.w, 4));
    g.setIndex(this.idx);
    g.computeVertexNormals();
    g.userData.slots = Uint8Array.from(this.s);
    return g;
  }
}

const mix = (a, b, t) => [[a, 1 - t], [b, t]];

function head(b, { female, hairStyle, cap, beard, moustache }) {
  const H = [[B.head, 1]];
  b.use('skin').loft([{ x: 0, y: 1.44, z: 0.018, rx: 0.062, rz: 0.062, w: mix(B.chest, B.neck, 0.4) }, { x: 0, y: 1.485, z: 0.012, rx: 0.053, rz: 0.055, w: [[B.neck, 1]] }, { x: 0, y: 1.54, z: 0.004, rx: 0.051, rz: 0.054, w: mix(B.neck, B.head, 0.5) }, { x: 0, y: 1.58, z: -0.002, rx: 0.05, rz: 0.056, w: H }], 10, { capA: false, capB: false });
  // Skull and face from horizontal slices: chin, jaw, cheeks, brow, crown.
  const jaw = female ? 0.92 : 1, F = (y, rx, rz, z, front = 1) => ({ x: 0, y, z, rx, rz, front, w: H, e: 2.15 });
  b.loft([F(1.515, 0.022 * jaw, 0.024, -0.062), F(1.522, 0.04 * jaw, 0.045, -0.046), F(1.545, 0.057 * jaw, 0.072, -0.02), F(1.575, 0.068 * jaw, 0.086, -0.006), F(1.61, 0.0745, 0.093, 0.001), F(1.645, 0.0765, 0.0965, 0.003), F(1.68, 0.076, 0.097, 0.005), F(1.71, 0.069, 0.089, 0.007), F(1.732, 0.052, 0.068, 0.009), F(1.744, 0.024, 0.032, 0.01)], 16);
  // Nose, ears, lips, brows, eyes.
  b.loft([{ x: 0, y: 1.648, z: -0.09, rx: 0.008, rz: 0.008, w: H }, { x: 0, y: 1.62, z: -0.1, rx: 0.011, rz: 0.013, w: H }, { x: 0, y: 1.6, z: -0.105, rx: 0.017, rz: 0.017, w: H }, { x: 0, y: 1.59, z: -0.095, rx: 0.014, rz: 0.01, w: H }], 8);
  for (const s of [1, -1]) {
    b.use('skin').ball(s * 0.078, 1.622, 0.008, 0.011, 0.03, 0.019, H, 8, 5);
    b.use('white').ball(s * 0.03, 1.641, -0.0835, 0.0128, 0.0064, 0.0065, H, 8, 5);
    b.use('eye').ball(s * 0.03, 1.641, -0.0885, 0.0064, 0.0062, 0.0035, H, 8, 4);
    b.use('hair').loft([{ x: s * 0.013, y: 1.661, z: -0.094, rx: 0.003, rz: 0.004, w: H }, { x: s * 0.03, y: 1.668, z: -0.092, rx: 0.012, rz: 0.005, w: H }, { x: s * 0.048, y: 1.6655, z: -0.082, rx: 0.004, rz: 0.005, w: H }], 6);
  }
  b.use('lip').ball(0, 1.566, -0.087, 0.022, 0.0065, 0.008, H, 8, 5);
  if (moustache) b.use('hair').ball(0, 1.579, -0.09, 0.03, 0.007, 0.009, H, 10, 5, 0, 1, (x, y, z) => [x, y - Math.abs(x) * 0.25, z + Math.abs(x) * 0.35]);
  if (beard) b.use('hair').loft([{ x: 0, y: 1.51, z: -0.064, rx: 0.022, rz: 0.026, w: H }, { x: 0, y: 1.52, z: -0.046, rx: 0.045, rz: 0.05, w: H }, { x: 0, y: 1.548, z: -0.02, rx: 0.061, rz: 0.0765, w: H }, { x: 0, y: 1.6, z: 0.0, rx: 0.0735, rz: 0.06, w: H }], 14, { capB: false });
  // Hair: a shell lifted at the hairline in front, down to the nape behind.
  const K = 1.07, line = (z, x) => (z < 0 ? 1.70 : 1.70 - Math.min(1, z / 0.07) * (hairStyle === 'short' ? 0.105 : 0.14)) - Math.max(0, Math.abs(x) - 0.055) * (z < 0.0 ? 0.9 : 1);
  if (hairStyle !== 'bald') b.use('hair').ball(0, 1.655, 0.008, 0.082 * K, 0.1 * (hairStyle === 'quiff' ? 1.2 : 1.06), 0.103 * 1.04, H, 16, 8, 0, 0.78, (x, y, z) => { const m = line(z, x) - 1.655; if (y < m) { const k = 0.93; return [x * k, m, z * k]; } return [x, y + (hairStyle === 'quiff' && z < 0 ? 0.012 : 0), z]; });
  if (hairStyle === 'bun') b.ball(0, 1.6, 0.128, 0.045, 0.042, 0.038, H, 10, 6);
  if (hairStyle === 'long') b.loft([{ x: 0, y: 1.67, z: 0.06, rx: 0.08, rz: 0.05, w: H }, { x: 0, y: 1.58, z: 0.072, rx: 0.08, rz: 0.042, w: H }, { x: 0, y: 1.47, z: 0.088, rx: 0.078, rz: 0.034, w: mix(B.neck, B.chest, 0.5) }, { x: 0, y: 1.32, z: 0.118, rx: 0.06, rz: 0.022, w: [[B.chest, 1]] }, { x: 0, y: 1.26, z: 0.122, rx: 0.03, rz: 0.012, w: [[B.chest, 1]] }], 12);
  if (hairStyle === 'braid') b.loft([{ x: 0, y: 1.6, z: 0.1, rx: 0.035, rz: 0.03, w: H }, { x: 0, y: 1.5, z: 0.095, rx: 0.024, rz: 0.022, w: [[B.neck, 1]] }, { x: 0, y: 1.3, z: 0.135, rx: 0.02, rz: 0.018, w: [[B.chest, 1]] }, { x: 0, y: 1.1, z: 0.125, rx: 0.012, rz: 0.012, w: mix(B.spine, B.chest, 0.3) }], 8);
  if (cap === 'police') { // peaked cap
    b.use('cap').loft([{ x: 0, y: 1.695, z: 0.005, rx: 0.09, rz: 0.108, w: H }, { x: 0, y: 1.735, z: 0.003, rx: 0.093, rz: 0.112, w: H }, { x: 0, y: 1.765, z: -0.004, rx: 0.12, rz: 0.138, w: H }, { x: 0, y: 1.785, z: 0.0, rx: 0.1, rz: 0.118, w: H }], 16);
    b.use('shoe').loft([{ x: 0, y: 1.697, z: -0.075, rx: 0.076, rz: 0.075, w: H, tilt: 0.3 }, { x: 0, y: 1.704, z: -0.073, rx: 0.074, rz: 0.073, w: H, tilt: 0.3 }], 14);
    b.use('accent').ball(0, 1.745, -0.118, 0.014, 0.016, 0.006, H, 8, 5);
  } else if (cap === 'cricket') {
    b.use('cap').ball(0, 1.68, 0.006, 0.089, 0.088, 0.109, H, 16, 6, 0, 0.5); b.loft([{ x: 0, y: 1.684, z: -0.085, rx: 0.07, rz: 0.075, w: H, tilt: 0.2 }, { x: 0, y: 1.69, z: -0.083, rx: 0.068, rz: 0.073, w: H, tilt: 0.2 }], 12);
  } else if (cap === 'topi') b.use('cap').loft([{ x: 0, y: 1.69, z: 0.012, rx: 0.081, rz: 0.1, w: H }, { x: 0, y: 1.755, z: 0.012, rx: 0.076, rz: 0.094, w: H }, { x: 0, y: 1.765, z: 0.012, rx: 0.06, rz: 0.078, w: H }], 14);
  else if (cap === 'gamcha') { b.use('accent').loft([{ x: 0, y: 1.68, z: 0.004, rx: 0.088, rz: 0.108, w: H }, { x: 0, y: 1.7, z: 0.004, rx: 0.1, rz: 0.12, w: H }, { x: 0, y: 1.73, z: 0.006, rx: 0.1, rz: 0.12, w: H }, { x: 0, y: 1.762, z: 0.008, rx: 0.07, rz: 0.085, w: H }], 14); }
}

function arm(b, s, sleeve, bulk) {
  const U = s > 0 ? B.armR : B.armL, Fo = s > 0 ? B.foreR : B.foreL, Ha = s > 0 ? B.handR : B.handL, x = (v) => s * v, sk = 'skin';
  const R = [ // y, x, r, weights
    [1.461, 0.146, 0.02, mix(B.chest, U, 0.3)], [1.449, 0.158, 0.039, mix(B.chest, U, 0.5)], [1.42, 0.172, 0.0515, mix(B.chest, U, 0.8)], [1.37, 0.186, 0.053, [[U, 1]]], [1.31, 0.196, 0.05, [[U, 1]]], [1.24, 0.207, 0.0455, [[U, 1]]], [1.18, 0.212, 0.0415, mix(U, Fo, 0.2)], [1.14, 0.215, 0.0405, mix(U, Fo, 0.5)], [1.1, 0.217, 0.041, mix(U, Fo, 0.8)], [1.04, 0.219, 0.0395, [[Fo, 1]]], [0.96, 0.222, 0.032, [[Fo, 1]]], [0.9, 0.2245, 0.0265, [[Fo, 0.8], [Ha, 0.2]]], [0.875, 0.225, 0.0265, mix(Fo, Ha, 0.7)],
  ];
  const cut = { none: 1, cap: 4, half: 6, three: 9, full: 12 }[sleeve] ?? 6;
  const ring = ([y, xx, r, w], k) => ({ x: x(xx), y, z: 0.012 - (y < 1.14 ? (1.14 - y) * 0.05 : 0), rx: r * k * bulk, rz: r * k * bulk * 1.05, w });
  const n = Math.min(R.length, Math.floor(cut) + 1);
  if (cut < R.length - 1) b.use(sk).loft(R.slice(Math.max(0, n - 2)).map((q) => ring(q, 1)), 9, { capA: false, capB: false });
  if (cut > 1) { const S = R.slice(0, n).map((q, i) => ring(q, sleeve === 'full' ? 1.1 + (i > 10 ? 0.12 : 0) : 1.08 + i * 0.03)); b.use('top').loft(S, 10, { capB: false }); }
  // Hand: palm, curled fingers, thumb.
  const H = [[Ha, 1]];
  b.use(sk).loft([{ x: x(0.225), y: 0.885, z: 0.0, rx: 0.024, rz: 0.027, w: H }, { x: x(0.228), y: 0.86, z: -0.004, rx: 0.02, rz: 0.036, w: H, e: 2.6 }, { x: x(0.23), y: 0.815, z: -0.008, rx: 0.018, rz: 0.042, w: H, e: 2.8 }, { x: x(0.226), y: 0.775, z: -0.01, rx: 0.017, rz: 0.04, w: H, e: 2.8 }, { x: x(0.212), y: 0.735, z: -0.012, rx: 0.013, rz: 0.033, w: H, e: 2.6 }, { x: x(0.2), y: 0.715, z: -0.012, rx: 0.008, rz: 0.024, w: H }], 9);
  b.loft([{ x: x(0.222), y: 0.855, z: -0.03, rx: 0.011, rz: 0.012, w: H }, { x: x(0.214), y: 0.815, z: -0.052, rx: 0.011, rz: 0.011, w: H }, { x: x(0.206), y: 0.782, z: -0.056, rx: 0.008, rz: 0.008, w: H }], 7);
}

function leg(b, s, style, slotUp, bulk, from = 0) {
  const T = s > 0 ? B.thighR : B.thighL, S = s > 0 ? B.shinR : B.shinL, Fo = s > 0 ? B.footR : B.footL, x = (v) => s * v;
  const R = [[0.945, 0.074, 0.076, mix(B.hips, T, 0.4)], [0.9, 0.084, 0.084, mix(B.hips, T, 0.6)], [0.82, 0.091, 0.085, mix(B.hips, T, 0.9)], [0.7, 0.096, 0.076, [[T, 1]]], [0.59, 0.098, 0.064, [[T, 1]]], [0.535, 0.099, 0.059, mix(T, S, 0.25)], [0.5, 0.1, 0.058, mix(T, S, 0.5)], [0.465, 0.1, 0.057, mix(T, S, 0.75)], [0.4, 0.1, 0.0575, [[S, 1]]], [0.32, 0.101, 0.055, [[S, 1]]], [0.2, 0.102, 0.043, [[S, 1]]], [0.1, 0.102, 0.036, [[S, 0.8], [Fo, 0.2]]]];
  const ring = ([y, xx, r, w], k, add = 0) => ({ x: x(xx), y, z: y < 0.5 ? 0.008 : 0, rx: r * k * bulk + add, rz: r * k * bulk * 1.06 + add, back: y < 0.45 && y > 0.25 ? 1.12 : 1, w });
  const last = style === 'shorts' ? 6 : style === 'short' ? 2 : 11;
  if (last < 11) b.use('skin').loft(R.slice(last - 1).map((q) => ring(q, 0.95)), 9, { capA: false, capB: false });
  const flare = style === 'loose' ? 0.022 : style === 'slim' ? 0.002 : 0.012;
  b.use(slotUp).loft(R.slice(from, last + 1).map((q, i) => ring(q, from ? 0.9 : 1.04, i > 3 ? flare * (0.6 + i * 0.05) : 0.004)), 11, { capA: false, capB: true });
  // Shoe.
  const F = [[Fo, 1]];
  b.use('shoe').loft([{ x: x(0.102), y: 0.105, z: 0.018, rx: 0.04, rz: 0.044, w: mix(S, Fo, 0.6) }, { x: x(0.102), y: 0.075, z: 0.0, rx: 0.044, rz: 0.075, w: F, front: 1.25 }, { x: x(0.104), y: 0.045, z: -0.025, rx: 0.048, rz: 0.105, w: F, e: 2.5, front: 1.12 }, { x: x(0.104), y: 0.018, z: -0.03, rx: 0.05, rz: 0.115, w: F, e: 2.7, front: 1.1 }, { x: x(0.104), y: 0.0, z: -0.03, rx: 0.049, rz: 0.113, w: F, e: 2.7, front: 1.1 }], 12);
}

function torso(b, { female, fit = 1, tuck, hem = 0.9, belly = 0, slot = 'top' }) {
  const sh = female ? 0.93 : 1, wa = female ? 0.86 : 0.98, hp = female ? 1.07 : 1, bust = female ? 1.22 : 1.04;
  const R = [
    { y: 0.86, rx: 0.125 * hp, rz: 0.1, w: [[B.hips, 1]] }, { y: 0.93, rx: 0.166 * hp, rz: 0.114 * hp, w: [[B.hips, 1]] }, { y: 0.99, rx: 0.155 * hp, rz: 0.108, w: [[B.hips, 1]] },
    { y: 1.05, rx: 0.141 * wa, rz: 0.1, front: 1 + belly, w: mix(B.hips, B.spine, 0.5) }, { y: 1.12, rx: 0.138 * wa, rz: 0.1, front: 1 + belly * 1.2, w: [[B.spine, 1]] }, { y: 1.19, rx: 0.147 * wa, rz: 0.104, front: 1 + belly * 0.6, w: mix(B.spine, B.chest, 0.5) },
    { y: 1.27, rx: 0.16 * sh, rz: 0.111, front: bust, w: [[B.chest, 1]] }, { y: 1.34, rx: 0.17 * sh, rz: 0.114, front: bust * 0.98, w: [[B.chest, 1]] }, { y: 1.4, rx: 0.172 * sh, rz: 0.104, w: [[B.chest, 1]] }, { y: 1.442, rx: 0.152 * sh, rz: 0.085, w: [[B.chest, 1]], e: 2.3 }, { y: 1.474, rx: 0.1, rz: 0.066, w: [[B.chest, 0.8], [B.neck, 0.2]] }, { y: 1.487, rx: 0.064, rz: 0.06, w: mix(B.chest, B.neck, 0.5) },
  ].map((r) => ({ x: 0, z: 0.01, ...r, rx: r.rx * fit, rz: r.rz * fit }));
  const from = tuck ? 2 : 0;
  if (tuck) { b.use('bottom').loft([{ ...R[0], y: 0.82, rx: 0.1, rz: 0.075 }, R[1], R[2], { ...R[3], y: 1.035 }].map((r) => ({ ...r, rx: r.rx * 1.02, rz: r.rz * 1.03 })), 16, { capB: false }); b.use('belt').loft([{ ...R[2], y: 1.02, rx: 0.151 * hp * fit * 0.99, rz: 0.108 * fit }, { ...R[2], y: 1.055, rx: 0.147 * fit * 0.99, rz: 0.106 * fit }], 16, { capA: false, capB: false }); b.use('accent').ball(0, 1.038, -0.1 * fit, 0.02, 0.014, 0.006, [[B.hips, 1]], 6, 4); b.use(slot).loft(R.slice(3).map((r, i) => (i === 0 ? { ...r, y: 1.045 } : r)), 16, { capA: false, capB: false }); }
  else {
    b.use('bottom').loft([{ ...R[0], y: 0.82, rx: 0.1, rz: 0.075 }, R[1], R[2]], 14, { capB: false });
    b.use(slot).loft([{ ...R[1], y: hem, rx: R[1].rx * 1.12, rz: R[1].rz * 1.2 }, { ...R[2], rx: R[2].rx * 1.1, rz: R[2].rz * 1.13 }, ...R.slice(3).map((r) => ({ ...r, rx: r.rx * 1.04, rz: r.rz * 1.04 }))], 16, { capA: false, capB: false });
  }
  // Collar.
  b.use(slot).loft([{ x: 0, y: 1.468, z: 0.014, rx: 0.072, rz: 0.066, w: mix(B.chest, B.neck, 0.4), tilt: 0.25 }, { x: 0, y: 1.503, z: 0.016, rx: 0.062, rz: 0.062, w: mix(B.chest, B.neck, 0.6), tilt: 0.3 }], 12, { capA: false, capB: false });
}

// Long garments hanging from the hips: vertices follow the nearer thigh, then the shin.
function skirt(b, slot, rings, seg = 18) {
  b.use(slot).loft(rings.map(([y, rx, rz, z = 0]) => ({
    x: 0, y, z, rx, rz,
    w: (X) => { const r = Math.min(1, Math.max(0, 0.5 + X / (rx * 1.1))), low = Math.min(1, Math.max(0, (0.93 - y) / 0.16)), k = Math.min(1, Math.max(0, (0.56 - y) / 0.2)) * 0.75; const h = 1 - low * 0.85, q = 1 - h; return [[B.hips, h + 1e-4], [B.thighR, q * r * (1 - k)], [B.thighL, q * (1 - r) * (1 - k)], r > 0.5 ? [B.shinR, q * k] : [B.shinL, q * k]]; },
  })), seg, { capA: false, capB: false });
}

const OUT = {
  shirt: { sleeve: 'half', leg: 'trouser', hair: 'short', moustache: 1 }, shirtQuiff: { sleeve: 'half', leg: 'slim', hair: 'quiff' }, tee: { sleeve: 'cap', leg: 'slim', hair: 'quiff', beard: 1 },
  office: { sleeve: 'full', leg: 'trouser', hair: 'short', tuck: 1, moustache: 0 }, officeB: { sleeve: 'full', leg: 'trouser', hair: 'short', tuck: 1, belly: 0.25, moustache: 1 },
  kurta: { sleeve: 'full', leg: 'loose', hair: 'short', kurta: 1, beard: 1, cap: 'topi' }, kurtaB: { sleeve: 'full', leg: 'loose', hair: 'short', kurta: 1, moustache: 1 },
  sari: { female: 1, sleeve: 'cap', sari: 1, hair: 'bun' }, salwar: { female: 1, sleeve: 'three', leg: 'loose', kurta: 1, hair: 'braid', dupatta: 1 }, jeansW: { female: 1, sleeve: 'cap', leg: 'slim', hair: 'long' }, officeW: { female: 1, sleeve: 'three', leg: 'slim', hair: 'long', tuck: 1 },
  police: { sleeve: 'half', leg: 'trouser', hair: 'short', tuck: 1, moustache: 1, cap: 'police', police: 1 }, vendor: { sleeve: 'cap', leg: 'loose', hair: 'short', moustache: 1, cap: 'gamcha', belly: 0.2 }, vendorB: { sleeve: 'none', lungi: 1, hair: 'short', beard: 1, belly: 0.1 },
  cricket: { sleeve: 'half', leg: 'trouser', hair: 'short', cap: 'cricket' }, thug: { sleeve: 'cap', leg: 'slim', hair: 'quiff', beard: 1 }, hero: { sleeve: 'full', leg: 'slim', hair: 'quiff', beard: 1, jacket: 1 },
};
export const OUTFITS = Object.keys(OUT);
const cache = new Map();

export function outfitGeometry(name) {
  if (cache.has(name)) return cache.get(name);
  const o = OUT[name] || OUT.shirt, b = new SkinBuilder(), female = !!o.female;
  head(b, { female, hairStyle: o.hair, cap: o.cap, beard: o.beard, moustache: o.moustache });
  torso(b, { female, tuck: o.tuck, belly: o.belly || 0, hem: o.kurta ? 0.93 : 0.855, slot: o.sleeve === 'none' ? 'white' : 'top' });
  for (const s of [1, -1]) { arm(b, s, o.sleeve, female ? 0.86 : 1); leg(b, s, o.sari || o.lungi ? 'slim' : o.leg, o.sari || o.lungi ? 'skin' : 'bottom', female ? 0.96 : 1, o.sari || o.lungi ? 4 : 0); }
  if (o.kurta) { skirt(b, 'top', [[0.96, 0.172, 0.13, 0.01], [0.85, 0.19, 0.143, 0.01], [0.72, 0.2, 0.148, 0.01], [0.585, 0.21, 0.152, 0.01]]); b.use('accent').loft([{ x: 0, y: 1.42, z: -0.098, rx: 0.008, rz: 0.006, w: [[B.chest, 1]] }, { x: 0, y: 1.27, z: -0.112, rx: 0.008, rz: 0.006, w: [[B.chest, 1]] }], 6); }
  if (o.lungi) skirt(b, 'bottom', [[1.03, 0.15, 0.112, 0.01], [0.9, 0.176, 0.13, 0.01], [0.7, 0.185, 0.132, 0.01], [0.4, 0.18, 0.13, 0.01], [0.18, 0.176, 0.13, 0.01]]);
  if (o.sari) {
    skirt(b, 'bottom', [[1.035, 0.142, 0.106, 0.01], [0.93, 0.176, 0.125, 0.01], [0.75, 0.182, 0.132, 0.008], [0.5, 0.18, 0.136, 0.004], [0.25, 0.188, 0.15, 0.0], [0.05, 0.2, 0.168, 0.0]], 20);
    skirt(b, 'accent', [[0.075, 0.2015, 0.17, 0.0], [0.035, 0.204, 0.172, 0.0]], 20);
    // Pallu: a band across the chest, over the left shoulder and down the back.
    const path = [[0.15, 1.05, -0.03, B.spine], [0.09, 1.13, -0.112, B.spine], [0.0, 1.25, -0.142, B.chest], [-0.075, 1.36, -0.132, B.chest], [-0.125, 1.452, -0.06, B.chest], [-0.13, 1.482, 0.015, B.chest], [-0.125, 1.44, 0.095, B.chest], [-0.11, 1.28, 0.137, B.chest], [-0.1, 1.08, 0.134, B.spine], [-0.09, 0.84, 0.152, B.hips]];
    const rows = path.map(([x, y, z, bn], i) => { const p = path[Math.max(0, i - 1)], q = path[Math.min(path.length - 1, i + 1)], tx = q[0] - p[0], ty = q[1] - p[1], l = Math.hypot(tx, ty) || 1, w = 0.062; const back = i > 5; return [-1, -0.82, 0, 0.82, 1].map((u, k) => { b.use(k === 0 || k === 4 ? 'accent' : 'bottom'); const ox = back ? u * w : (-ty / l) * u * w * (i === 5 ? -1 : 1), oy = back ? 0 : i === 5 || i === 4 ? 0 : (tx / l) * u * w; return b.vert(x + (i === 4 || i === 5 ? u * w * -1 : back ? -ox : ox), y + oy, z - (1 - u * u) * 0.006 * (back ? -1 : 1), [[bn, 1]]); }); });
    for (let i = 0; i < rows.length - 1; i++) for (let k = 0; k < 4; k++) b.idx.push(rows[i][k], rows[i][k + 1], rows[i + 1][k], rows[i + 1][k], rows[i][k + 1], rows[i + 1][k + 1], rows[i][k], rows[i + 1][k], rows[i][k + 1], rows[i + 1][k], rows[i + 1][k + 1], rows[i][k + 1]);
    // Bindi.
    b.use('accent').ball(0, 1.672, -0.0935, 0.005, 0.005, 0.003, [[B.head, 1]], 6, 4);
  }
  if (o.dupatta) for (const s of [1, -1]) b.use('accent').loft([{ x: s * 0.075, y: 1.485, z: 0.05, rx: 0.03, rz: 0.012, w: [[B.chest, 1]] }, { x: s * 0.085, y: 1.488, z: 0.0, rx: 0.034, rz: 0.014, w: [[B.chest, 1]] }, { x: s * 0.085, y: 1.44, z: -0.09, rx: 0.034, rz: 0.012, w: [[B.chest, 1]] }, { x: s * 0.075, y: 1.28, z: -0.146, rx: 0.036, rz: 0.01, w: [[B.chest, 1]] }, { x: s * 0.075, y: 0.98, z: -0.14, rx: 0.038, rz: 0.01, w: mix(B.hips, B.spine, 0.3) }], 8);
  if (o.police) { for (const s of [1, -1]) b.use('belt').loft([{ x: s * 0.1, y: 1.478, z: 0.012, rx: 0.03, rz: 0.028, w: [[B.chest, 1]] }, { x: s * 0.165, y: 1.473, z: 0.012, rx: 0.025, rz: 0.026, w: mix(B.chest, s > 0 ? B.armR : B.armL, 0.3) }], 8); b.use('accent').ball(0.075, 1.33, -0.118, 0.018, 0.02, 0.006, [[B.chest, 1]], 8, 5); b.use('belt').ball(0.165, 0.96, 0.0, 0.03, 0.075, 0.045, mix(B.hips, B.thighR, 0.3), 8, 6); }
  if (o.jacket) { b.use('white').loft([{ x: 0, y: 1.1, z: -0.102, rx: 0.03, rz: 0.012, w: [[B.spine, 1]] }, { x: 0, y: 1.3, z: -0.112, rx: 0.036, rz: 0.012, w: [[B.chest, 1]] }, { x: 0, y: 1.42, z: -0.095, rx: 0.046, rz: 0.014, w: [[B.chest, 1]] }, { x: 0, y: 1.47, z: -0.055, rx: 0.05, rz: 0.012, w: [[B.chest, 1]] }], 8); for (const s of [1, -1]) b.use('belt').loft([{ x: s * 0.035, y: 0.92, z: -0.118, rx: 0.005, rz: 0.006, w: [[B.hips, 1]] }, { x: s * 0.034, y: 1.12, z: -0.112, rx: 0.005, rz: 0.006, w: [[B.spine, 1]] }, { x: s * 0.04, y: 1.3, z: -0.121, rx: 0.005, rz: 0.006, w: [[B.chest, 1]] }, { x: s * 0.052, y: 1.44, z: -0.092, rx: 0.006, rz: 0.006, w: [[B.chest, 1]] }], 5); }
  const g = b.build();
  g.userData.female = female;
  cache.set(name, g);
  return g;
}

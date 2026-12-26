// Procedural human: one skinned mesh per outfit. The head and torso are smooth-blended signed
// distance fields sampled along rays into regular grids; limbs, hands and shoes are lofted.
// Colour *slots* let each person recolour the same geometry; eyes, brows, lips, cloth folds
// and prints are drawn per pixel from the bind position (characters.js).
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
export const SLOT = { skin: 0, top: 1, bottom: 2, shoe: 3, hair: 4, accent: 5, belt: 6, sole: 7, white: 8, cap: 9 };

const { PI, sin, cos, abs, max, min, sqrt, sign } = Math;
const hypot = (x, y, z = 0) => sqrt(x * x + y * y + z * z); // Math.hypot is an order of magnitude slower
const TAU = PI * 2;
const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);
const ss = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const track = (u, a) => { if (u <= a[0]) return a[1]; for (let i = 2; i < a.length; i += 2) if (u <= a[i]) return lerp(a[i - 1], a[i + 1], ss(a[i - 2], a[i], u)); return a[a.length - 1]; };
const smin = (a, b, k) => { const h = max(0, k - abs(a - b)) / k; return min(a, b) - h * h * k * 0.25; };
const smax = (a, b, k) => -smin(-a, -b, k);
const ell = (x, y, z, rx, ry, rz) => { const k0 = hypot(x / rx, y / ry, z / rz), k1 = hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz)); return k1 < 1e-9 ? -min(rx, ry, rz) : (k0 * (k0 - 1)) / k1; };
const capsule = (x, y, z, ax, ay, az, bx, by, bz, ra, rb) => { const px = x - ax, py = y - ay, pz = z - az, qx = bx - ax, qy = by - ay, qz = bz - az, h = clamp01((px * qx + py * qy + pz * qz) / (qx * qx + qy * qy + qz * qz)); return hypot(px - qx * h, py - qy * h, pz - qz * h) - lerp(ra, rb, h); };

// ---------- distance fields ----------
function headSDF(x, y, z, f) {
  const a = abs(x);
  let d = ell(x, y - 1.664, z - 0.014, 0.0735, 0.0795, 0.0925);
  d = smin(d, ell(x, y - 1.59, z + 0.019, 0.057 - f * 0.0065, 0.074 - f * 0.002, 0.069 - f * 0.002), 0.035);
  d = smin(d, ell(a, y - 1.5285, z + 0.077 - f * 0.003, 0.021 - f * 0.007, 0.014, 0.015), 0.026);
  d = smin(d, ell(a - 0.04, y - 1.614, z + 0.061, 0.021, 0.017, 0.018), 0.026);
  if (!f) d = smin(d, ell(a - 0.045, y - 1.556, z + 0.01, 0.014, 0.02, 0.026), 0.03);
  d = smin(d, capsule(a, y, z, 0.013, 1.659, -0.0865, 0.046, 1.6585, -0.0685, 0.0085 - f * 0.002, 0.007), 0.02);
  d = smax(d, -(hypot(a - 0.031, y - 1.641, z + 0.1075) - 0.0175), 0.014);
  d = smin(d, hypot(a - 0.031, y - 1.6395, z + 0.0765) - 0.0135, 0.004);
  d = smin(d, capsule(x, y, z, 0, 1.655, -0.086, 0, 1.609, -0.105, 0.006, 0.0078), 0.013);
  d = smin(d, ell(x, y - 1.605, z + 0.1065, 0.0098 - f * 0.001, 0.0085, 0.009), 0.007);
  d = smin(d, ell(a - 0.0115, y - 1.6025, z + 0.0965, 0.0062, 0.0062, 0.0085), 0.006);
  d = smin(d, capsule(a, y, z, 0, 1.5765, -0.0915, 0.02, 1.572, -0.0815, 0.0052, 0.003), 0.008);
  d = smin(d, capsule(a, y, z, 0, 1.565, -0.0905, 0.016, 1.568, -0.082, 0.0062 + f * 0.0008, 0.0035), 0.008);
  d = smax(d, -capsule(a, y, z, 0, 1.5707, -0.1, 0.022, 1.5705, -0.0875, 0.0024, 0.002), 0.004);
  return d;
}
function torsoSDF(x, y, z, o) {
  const a = abs(x), f = o.female ? 1 : 0;
  let d = ell(x, y - 1.275, z - 0.014, 0.148 - f * 0.016, 0.21, 0.104 - f * 0.01);
  d = smin(d, ell(x, y - 0.955, z - 0.012, 0.158 + f * 0.01, 0.12, 0.106), 0.05);
  d = smin(d, ell(x, y - 1.1, z - 0.008, 0.135 - f * 0.02, 0.16, 0.094 - f * 0.01), 0.05);
  if (o.belly) d = smin(d, ell(x, y - 1.08, z + 0.03, 0.12 + o.belly * 0.07, 0.13, 0.07 + o.belly * 0.2), 0.06);
  d = f ? smin(d, ell(a - 0.066, y - 1.305, z + 0.078, 0.05, 0.055, 0.05), 0.035) : smin(d, ell(a - 0.065, y - 1.345, z + 0.052, 0.075, 0.06, 0.044), 0.05);
  d = smin(d, ell(a - 0.156 + f * 0.02, y - 1.416, z - 0.012, 0.063 - f * 0.01, 0.052, 0.055 - f * 0.006), 0.06);
  d = smin(d, capsule(a, y, z, 0.02, 1.492, 0.02, 0.145, 1.448, 0.014, 0.034 - f * 0.005, 0.026), 0.045);
  d = smin(d, ell(a - 0.07, y - 0.925, z - 0.07, 0.072, 0.075, 0.055), 0.045);
  return d;
}
// Outermost surface along a ray, marching inwards from `far`.
function shoot(f, ox, oy, oz, dx, dy, dz, far) { let t = far; for (let i = 0; i < 26; i++) { const d = f(ox + dx * t, oy + dy * t, oz + dz * t); if (d < 0.0004) break; t -= d * 0.9; if (t < 0.004) return 0.004; } return t; }

class SkinBuilder {
  constructor() { this.p = []; this.s = []; this.i = []; this.w = []; this.idx = []; this.slot = 0; }
  use(slot) { this.slot = SLOT[slot] ?? slot; return this; }
  vert(x, y, z, w) {
    this.p.push(x, y, z); this.s.push(this.slot);
    const b = [0, 0, 0, 0], v = [0, 0, 0, 0]; let t = 0;
    const s = w.length > 4 ? [...w].sort((m, n) => n[1] - m[1]) : w;
    for (let k = 0; k < min(4, s.length); k++) { b[k] = s[k][0]; v[k] = s[k][1]; t += s[k][1]; }
    for (let k = 0; k < 4; k++) this.w.push(v[k] / t), this.i.push(b[k]);
    return this.p.length / 3 - 1;
  }
  // Joins rows of vertex indices into a surface; `keep` may drop quads.
  sheet(rows, wrap = true, keep = null) {
    for (let i = 0; i < rows.length - 1; i++) { const n = rows[i].length; for (let k = 0; k < (wrap ? n : n - 1); k++) { const q = (k + 1) % n, A = rows[i], C = rows[i + 1]; if (keep && !keep(i, k, q)) continue; this.idx.push(A[k], C[k], A[q], A[q], C[k], C[q]); } }
    return this;
  }
  // rings: [{ x,y,z, rx, rz, w | w(a), e, tilt }], cross-sections in XZ.
  loft(rings, seg = 12, { capA = true, capB = true, a0 = 0, a1 = TAU } = {}) {
    const open = a1 - a0 < TAU - 1e-6, n = open ? seg + 1 : seg, rows = [], W = (r, X, Z) => (typeof r.w === 'function' ? r.w(X, Z) : r.w);
    for (const r of rings) {
      const row = [];
      for (let k = 0; k < n; k++) {
        const a = a0 + ((a1 - a0) * k) / seg, c = cos(a), s = sin(a), e = 2 / (r.e || 2);
        const X = sign(c) * abs(c) ** e * r.rx, Z = sign(s) * abs(s) ** e * r.rz * (s > 0 ? r.back ?? 1 : r.front ?? 1);
        row.push(this.vert(r.x + X, r.y + (r.tilt || 0) * Z + (r.roll || 0) * X, r.z + Z, W(r, X, Z)));
      }
      rows.push(row);
    }
    this.sheet(rows, !open);
    const end = (row, r, flip) => { const c = this.vert(r.x, r.y, r.z, W(r, 0, 0)); for (let k = 0; k < seg; k++) { const q = (k + 1) % n; flip ? this.idx.push(c, row[q], row[k]) : this.idx.push(c, row[k], row[q]); } };
    if (capA) end(rows[0], rings[0], true); if (capB) end(rows[rows.length - 1], rings[rings.length - 1], false);
    return this;
  }
  ball(x, y, z, rx, ry, rz, w, a = 10, b = 7, fn = null) {
    const rows = [];
    for (let i = 0; i <= b; i++) { const v = (i / b) * PI, row = []; for (let k = 0; k < a; k++) { const u = -(k / a) * TAU; let q = [sin(v) * cos(u) * rx, cos(v) * ry, sin(v) * sin(u) * rz]; if (fn) q = fn(...q); row.push(this.vert(x + q[0], y + q[1], z + q[2], w)); } rows.push(row); }
    return this.sheet(rows);
  }
  // A flat ribbon along points [x, y, z, halfWidth, weights], widened along (ux, uy, uz).
  ribbon(pts, edge = null) {
    const base = this.slot, rows = pts.map(([x, y, z, hw, w, ux = 1, uy = 0, uz = 0]) => [-1, -0.8, -0.79, 0, 0.79, 0.8, 1].map((u, k) => { this.slot = edge && (k < 2 || k > 4) ? SLOT[edge] : base; return this.vert(x + ux * u * hw, y + uy * u * hw, z + uz * u * hw, w); }));
    this.slot = base; return this.sheet(rows, false);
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
const HEAD = [[B.head, 1]];

// ---------- head ----------
const HC = [0, 1.63, -0.004], grids = new Map();
function headGrid(f, low) {
  const key = f + (low === 2 ? 'm' : low ? 'l' : ''); if (grids.has(key)) return grids.get(key);
  const cols = low === 2 ? 20 : low ? 9 : 40, th = [];
  if (low === 2) for (let i = 0; i <= 13; i++) th.push((i / 13) * PI);
  else if (low) for (let i = 0; i <= 7; i++) th.push((i / 7) * PI);
  else { for (let i = 0; i < 8; i++) th.push((i / 8) * 1.08); for (let i = 0; i <= 21; i++) th.push(1.08 + (i / 21) * 1.45); th.push(2.72, PI); }
  const g = { cols, dir: [], r: [], phi: [] }, sdf = (x, y, z) => headSDF(x, y, z, f);
  for (let k = 0; k < cols; k++) { const a = (k / cols) * TAU - PI; g.phi.push(low === true ? a : a - 0.6 * sin(a)); }
  for (const t of th) { const D = [], R = []; for (const p of g.phi) { const d = [sin(t) * sin(p), cos(t), -sin(t) * cos(p)]; D.push(d); R.push(shoot(sdf, ...HC, ...d, 0.16)); } g.dir.push(D); g.r.push(R); }
  grids.set(key, g); return g;
}
// The head surface pushed out by thick(x, y, z, |azimuth|); parts with no thickness are dropped.
function shell(b, G, thick, w = () => HEAD, keep = null) {
  const T = [];
  const rows = G.dir.map((D, i) => D.map((d, k) => { const r = G.r[i][k], t = thick ? thick(HC[0] + d[0] * r, HC[1] + d[1] * r, HC[2] + d[2] * r, abs(G.phi[k])) : 0; (T[i] ||= []).push(t); const q = r + (t > 0 || !thick ? t : max(t, -0.004)); const y = HC[1] + d[1] * q; return b.vert(HC[0] + d[0] * q, y, HC[2] + d[2] * q, w(y)); }));
  b.sheet(rows, true, keep || thick && ((i, k, q) => T[i][k] > 0 || T[i][q] > 0 || T[i + 1][k] > 0 || T[i + 1][q] > 0));
}
function head(b, o, low) {
  const f = o.female ? 1 : 0, G = headGrid(f, low), st = o.hair, n = low ? 6 : 14;
  b.use('skin').loft([{ x: 0, y: 1.43, z: 0.02, rx: 0.07, rz: 0.062, w: mix(B.chest, B.neck, 0.3) }, { x: 0, y: 1.475, z: 0.016, rx: 0.056 - f * 0.007, rz: 0.055 - f * 0.006, w: mix(B.chest, B.neck, 0.7) }, { x: 0, y: 1.515, z: 0.01, rx: 0.053 - f * 0.008, rz: 0.054 - f * 0.007, w: [[B.neck, 1]] }, { x: 0, y: 1.555, z: 0.008, rx: 0.053 - f * 0.007, rz: 0.057 - f * 0.005, w: mix(B.neck, B.head, 0.6) }, { x: 0, y: 1.6, z: 0.012, rx: 0.054, rz: 0.062, w: HEAD }], n, { capA: false, capB: false });
  if (low !== true) for (const s of [1, -1]) { // ears: rim, bowl and lobe
    b.use('skin').ball(s * 0.0775, 1.628, 0.012, 0.0085, 0.031, 0.019, HEAD, 10, 7, (x, y, z) => { const e = hypot(y / 0.031, z / 0.019); return [x + s * (0.012 * max(0, z / 0.019) + 0.004 * e) - s * 0.006 * max(0, 1 - e * 1.4), y, z * (y < 0 ? 1 + y * 14 : 1)]; });
  }
  const recede = o.recede || 0;
  // Hairline height by azimuth: forehead, temple, sideburn, over the ear, nape.
  const line = (p) => track(p, f ? [0, 1.7, 0.7, 1.69, 1.1, 1.65, 1.45, 1.612, 2.1, 1.59, PI, 1.555] : [0, 1.706 + recede * 0.03, 0.5, 1.708 + recede * 0.035, 0.95, 1.678 + recede * 0.02, 1.2, 1.655, 1.35, 1.628, 1.62, 1.655, 2.1, 1.6, PI, 1.565]);
  const cover = [], K = { short: [0.011, 0.007], quiff: [0.017, 0.005], crop: [0.006, 0.004], wavy: [0.018, 0.013], bun: [0.009, 0.008], long: [0.013, 0.013], braid: [0.01, 0.009] }[st];
  const hairT = K && ((x, y, z, p) => { const h = y - line(p); if (h <= 0) return -0.004; let t = lerp(K[1], K[0], ss(1.66, 1.72, y)) * ss(0, 0.022, h); if (st === 'quiff') t += 0.02 * ss(1.69, 1.73, y) * ss(0.02, -0.06, z); if (st === 'wavy') t += 0.004 * sin(x * 90) * sin(z * 80 + y * 60) * ss(0, 0.03, h); if (f) t += 0.007 * ss(0.9, 1.5, p) * ss(0, 0.03, h) - 0.006 * Math.exp(-x * x * 9000) * ss(0.05, -0.05, z); return t; });
  G.dir.forEach((D, i) => cover.push(D.map((d, k) => { const r = G.r[i][k]; return !!hairT && hairT(HC[0] + d[0] * r, HC[1] + d[1] * r, HC[2] + d[2] * r, abs(G.phi[k])) > 0.004; })));
  b.use('skin'); shell(b, G, null, undefined, (i, k, q) => !(cover[i][k] && cover[i][q] && cover[i + 1][k] && cover[i + 1][q]));
  if (K) b.use('hair'), shell(b, G, hairT);
  if (o.bigMoustache && !low) b.use('hair'), shell(b, G, (x, y, z) => { const a = abs(x), c = 1.5835 - a * 0.16; return z < -0.06 ? 0.0052 * (1 - ((y - c) / 0.0065) ** 2) * ss(0.033, 0.022, a) - 0.0003 : -1; });
  if (o.beard && low !== true) b.use('hair'), shell(b, G, (x, y, z, p) => { const edge = track(p, [0, 1.556, 0.22, 1.557, 0.34, 1.588, 0.8, 1.592, 1.2, 1.63, 1.4, 1.65, 1.5, 1.4]); const stache = abs(x) < 0.03 && y > 1.5805 && y < 1.5905 && z < -0.06 ? 0.004 : 0; return max(stache, y < edge && p < 1.45 ? o.beard * 0.007 * ss(0, 0.012, edge - y) : -1); }, (y) => (y < 1.53 ? mix(B.neck, B.head, 0.7) : HEAD));
  b.use('hair');
  if (st === 'bun') b.ball(0, 1.618, 0.128, 0.044, 0.041, 0.036, HEAD, low ? 6 : 14, low ? 4 : 9);
  if (st === 'long') b.loft([{ x: 0, y: 1.7, z: 0.05, rx: 0.07, rz: 0.055, w: HEAD }, { x: 0, y: 1.63, z: 0.05, rx: 0.086, rz: 0.062, w: HEAD }, { x: 0, y: 1.55, z: 0.052, rx: 0.088, rz: 0.055, w: HEAD }, { x: 0, y: 1.46, z: 0.075, rx: 0.092, rz: 0.042, w: mix(B.neck, B.chest, 0.5) }, { x: 0, y: 1.36, z: 0.112, rx: 0.084, rz: 0.028, w: [[B.chest, 1]] }, { x: 0, y: 1.27, z: 0.125, rx: 0.06, rz: 0.018, w: [[B.chest, 1]] }, { x: 0, y: 1.24, z: 0.126, rx: 0.03, rz: 0.01, w: [[B.chest, 1]] }], low ? 7 : 16);
  if (st === 'braid') { b.ball(0, 1.6, 0.098, 0.035, 0.035, 0.026, HEAD, 10, 6); const R = []; for (let i = 0; i <= (low ? 4 : 16); i++) { const u = i / (low ? 4 : 16), y = 1.6 - u * 0.5; R.push({ x: 0.004 * sin(i * PI), y, z: track(u, [0, 0.112, 0.2, 0.105, 0.5, 0.142, 1, 0.13]), rx: (0.022 - u * 0.009) * (i % 2 ? 1.12 : 0.88), rz: (0.02 - u * 0.008) * (i % 2 ? 1.1 : 0.9), w: y > 1.53 ? HEAD : y > 1.45 ? [[B.neck, 1]] : y > 1.18 ? [[B.chest, 1]] : mix(B.spine, B.chest, 0.4) }); } b.loft(R, low ? 5 : 9); }
  const H = HEAD, n2 = low ? 8 : 22;
  if (o.cap === 'police') { // peaked cap
    b.use('cap').loft([{ x: 0, y: 1.698, z: 0.012, rx: 0.086, rz: 0.107, w: H }, { x: 0, y: 1.733, z: 0.01, rx: 0.088, rz: 0.11, w: H }, { x: 0, y: 1.768, z: 0.0, rx: 0.115, rz: 0.134, w: H, tilt: -0.12 }, { x: 0, y: 1.785, z: 0.004, rx: 0.106, rz: 0.124, w: H, tilt: -0.12 }, { x: 0, y: 1.79, z: 0.006, rx: 0.06, rz: 0.07, w: H, tilt: -0.12 }], n2, { capA: false });
    b.use('belt').loft([{ x: 0, y: 1.7, z: 0.011, rx: 0.0885, rz: 0.1095, w: H }, { x: 0, y: 1.722, z: 0.01, rx: 0.0895, rz: 0.1115, w: H }], n2, { capA: false, capB: false });
    if (!low) { b.loft([{ x: 0, y: 1.703, z: -0.076, rx: 0.074, rz: 0.076, w: H, tilt: 0.35 }, { x: 0, y: 1.708, z: -0.074, rx: 0.072, rz: 0.074, w: H, tilt: 0.35 }], 16); b.use('accent').ball(0, 1.75, -0.119, 0.013, 0.015, 0.006, H, 8, 5); }
  } else if (o.cap === 'cricket') {
    b.use('cap').loft([{ x: 0, y: 1.69, z: 0.012, rx: 0.086, rz: 0.106, w: H }, { x: 0, y: 1.725, z: 0.012, rx: 0.084, rz: 0.103, w: H }, { x: 0, y: 1.755, z: 0.012, rx: 0.068, rz: 0.084, w: H }, { x: 0, y: 1.77, z: 0.012, rx: 0.036, rz: 0.045, w: H }], n2, { capA: false });
    b.loft([{ x: 0, y: 1.69, z: -0.09, rx: 0.066, rz: 0.078, w: H, tilt: 0.22 }, { x: 0, y: 1.695, z: -0.088, rx: 0.064, rz: 0.076, w: H, tilt: 0.22 }], low ? 8 : 16);
  } else if (o.cap === 'topi') b.use('cap').loft([{ x: 0, y: 1.698, z: 0.014, rx: 0.084, rz: 0.104, w: H, tilt: -0.05 }, { x: 0, y: 1.752, z: 0.014, rx: 0.08, rz: 0.099, w: H, tilt: -0.05 }, { x: 0, y: 1.768, z: 0.014, rx: 0.07, rz: 0.088, w: H }, { x: 0, y: 1.772, z: 0.014, rx: 0.03, rz: 0.04, w: H }], n2, { capA: false });
  else if (o.cap === 'gamcha') b.use('accent').loft([{ x: 0, y: 1.69, z: 0.01, rx: 0.084, rz: 0.104, w: H, tilt: -0.1 }, { x: 0, y: 1.7, z: 0.008, rx: 0.098, rz: 0.118, w: H, tilt: -0.12, roll: 0.05 }, { x: 0, y: 1.724, z: 0.01, rx: 0.103, rz: 0.121, w: H, tilt: -0.1, roll: -0.06 }, { x: 0, y: 1.75, z: 0.012, rx: 0.092, rz: 0.11, w: H, roll: 0.08 }, { x: 0, y: 1.772, z: 0.014, rx: 0.06, rz: 0.07, w: H }], n2, { capA: false });
}

// ---------- limbs ----------
function arm(b, s, o, low) {
  const U = s > 0 ? B.armR : B.armL, Fo = s > 0 ? B.foreR : B.foreL, Ha = s > 0 ? B.handR : B.handL, f = o.female ? 1 : 0, bulk = f ? 0.82 : 1, x = (v) => s * (v - f * 0.013), sl = o.sleeve;
  const R = [ // y, x, rx (across), rz (front to back), weights
    [1.462, 0.158, 0.02, 0.026, mix(B.chest, U, 0.4)], [1.446, 0.166, 0.038, 0.044, mix(B.chest, U, 0.55)], [1.41, 0.178, 0.047, 0.053, mix(B.chest, U, 0.85)], [1.36, 0.19, 0.0475, 0.0545, [[U, 1]]], [1.3, 0.199, 0.0445, 0.053, [[U, 1]]], [1.24, 0.207, 0.0415, 0.049, [[U, 1]]], [1.18, 0.212, 0.0385, 0.0425, mix(U, Fo, 0.2)], [1.14, 0.215, 0.039, 0.0405, mix(U, Fo, 0.5)], [1.1, 0.217, 0.0425, 0.042, mix(U, Fo, 0.8)], [1.05, 0.219, 0.0425, 0.0415, [[Fo, 1]]], [0.98, 0.222, 0.036, 0.034, [[Fo, 1]]], [0.92, 0.224, 0.028, 0.0255, [[Fo, 0.9], [Ha, 0.1]]], [0.88, 0.225, 0.0255, 0.0215, mix(Fo, Ha, 0.7)],
  ];
  const cut = { cap: 4, half: 6, three: 9, full: 12, none: 0 }[sl] ?? 6, Z = (y) => 0.012 - (y < 1.14 ? (1.14 - y) * 0.05 : 0), seg = low === 2 ? 8 : low ? 6 : 12;
  const ring = ([y, xx, rx, rz, w], add) => ({ x: x(xx), y, z: Z(y), rx: rx * bulk + add, rz: rz * bulk + add, w });
  if (cut < 12) b.use('skin').loft((low ? R.filter((_, i) => i % 2 === 0) : R).filter((_, i) => low || i >= max(0, cut - 2)).map((q) => ring(q, 0)), seg, { capA: false, capB: false });
  if (cut) {
    const S = R.slice(0, cut + 1).map((q, i) => ring(q, sl === 'full' ? (i > 10 ? 0.009 : 0.008 + 0.003 * ss(3, 8, i)) : 0.006 + i * (f ? 0.0008 : 0.002)));
    b.use('top');
    if (sl === 'full') { S[12] = { ...S[12], y: 0.892 }; if (!low && o.cuff) { b.loft([{ ...S[12], y: 0.925, rx: 0.036 * bulk, rz: 0.034 * bulk }, { ...S[12], y: 0.888, rx: 0.036 * bulk, rz: 0.034 * bulk }], seg, { capA: false, capB: false }); } }
    if (!low) S.push({ ...S[S.length - 1], y: S[S.length - 1].y + 0.004, rx: S[S.length - 1].rx - 0.006, rz: S[S.length - 1].rz - 0.006 }); // turned-in hem
    b.loft(low ? S.filter((_, i) => i % 2 === 0 || i === S.length - 1) : S, seg, { capB: false });
  }
  // Hand: palm, four curled fingers in three joints, thumb.
  const H = [[Ha, 1]], h = 1 - f * 0.12, P = (dx, y, z) => ({ x: x(0.226 - dx), y: 0.885 - (0.885 - y) * h, z: z * h });
  b.use('skin').loft([{ ...P(0, 0.89, -0.002), rx: 0.0235 * bulk, rz: 0.022, w: mix(Fo, Ha, 0.8) }, { ...P(0.001, 0.865, -0.004), rx: 0.018, rz: 0.029 * h, w: H, e: 2.4 }, { ...P(0.001, 0.83, -0.004), rx: 0.016, rz: 0.038 * h, w: H, e: 2.8 }, { ...P(0.004, 0.795, -0.004), rx: 0.013, rz: 0.038 * h, w: H, e: 2.8 }, { ...P(0.006, 0.782, -0.004), rx: 0.008, rz: 0.034 * h, w: H, e: 2.8 }], low ? 5 : 10);
  if (low) { b.loft([{ ...P(0.006, 0.79, -0.004), rx: 0.011, rz: 0.034, w: H }, { ...P(0.026, 0.72, -0.004), rx: 0.009, rz: 0.028, w: H }], 5); return; }
  for (let i = 0; i < 4; i++) { const z = -0.032 + i * 0.0188, L = [0.072, 0.082, 0.076, 0.06][i], r = i === 3 ? 0.0074 : 0.0085, c = 0.8 + i * 0.12; b.loft([{ ...P(0.004, 0.797, z), rx: r, rz: r, w: H }, { ...P(0.007, 0.785 - L * 0.18, z), rx: r * 1.02, rz: r * 1.02, w: H }, { ...P(0.007 + 0.011 * c, 0.785 - L * 0.55, z), rx: r * 0.94, rz: r * 0.94, w: H }, { ...P(0.007 + 0.027 * c, 0.785 - L * 0.88, z + 0.001), rx: r * 0.86, rz: r * 0.86, w: H }, { ...P(0.007 + 0.034 * c, 0.785 - L, z + 0.001), rx: r * 0.5, rz: r * 0.55, w: H }], 6); }
  b.loft([{ ...P(0.002, 0.868, -0.022), rx: 0.011, rz: 0.012, w: H }, { ...P(0.009, 0.842, -0.037), rx: 0.0115, rz: 0.0118, w: H }, { ...P(0.017, 0.815, -0.049), rx: 0.0098, rz: 0.0098, w: H }, { ...P(0.024, 0.792, -0.055), rx: 0.0085, rz: 0.0088, w: H }, { ...P(0.028, 0.779, -0.057), rx: 0.0045, rz: 0.005, w: H }], 7);
}

function leg(b, s, o, low) {
  const T = s > 0 ? B.thighR : B.thighL, S = s > 0 ? B.shinR : B.shinL, Fo = s > 0 ? B.footR : B.footL, x = (v) => s * v, bulk = o.female ? 0.97 : 1, seg = low === 2 ? 9 : low ? 6 : 14;
  const R = [[0.95, 0.072, 0.072, mix(B.hips, T, 0.35)], [0.9, 0.082, 0.083, mix(B.hips, T, 0.6)], [0.83, 0.088, 0.085, mix(B.hips, T, 0.9)], [0.72, 0.093, 0.077, [[T, 1]]], [0.61, 0.097, 0.065, [[T, 1]]], [0.54, 0.099, 0.058, mix(T, S, 0.25)], [0.5, 0.1, 0.057, mix(T, S, 0.5)], [0.46, 0.1, 0.054, mix(T, S, 0.75)], [0.38, 0.101, 0.056, [[S, 1]]], [0.3, 0.102, 0.052, [[S, 1]]], [0.2, 0.102, 0.041, [[S, 1]]], [0.12, 0.102, 0.034, [[S, 0.9], [Fo, 0.1]]], [0.075, 0.102, 0.034, mix(S, Fo, 0.4)]];
  const cloth = !(o.sari || o.lungi), min_ = { trouser: [0.071, 0.06], slim: [0.055, 0.045], loose: [0.082, 0.05], wide: [0.08, 0.078] }[o.leg] || [0.07, 0.06];
  const ring = ([y, xx, r, w], c) => { const calf = 0.012 * ss(0.5, 0.36, y) * (1 - ss(0.3, 0.12, y)), rr = c ? max(r * bulk + 0.007, lerp(min_[1], min_[0], ss(0.1, 0.55, y))) : r * bulk; return { x: x(xx), y, z: y < 0.5 ? 0.008 : 0.002 * (1 - y), rx: rr * 0.97, rz: rr * 1.05, back: c ? 1 + calf * 6 : 1 + calf * 14, w }; };
  const sandal = o.foot === 'sandal' || !cloth;
  if (!cloth) b.use('skin').loft(R.slice(4).map((q) => ring(q, 0)), seg, { capA: false, capB: false });
  else { if (sandal) b.use('skin').loft(R.slice(10).map((q) => ring(q, 0)), seg, { capA: false, capB: false }); const Q = R.map((q) => ring(q, 1)); if (o.leg === 'slim' || sandal) Q[12].y = 0.095; if (!low) Q.push({ ...Q[12], y: Q[12].y + 0.005, rx: Q[12].rx - 0.006, rz: Q[12].rz - 0.006 }); b.use('bottom').loft(low ? Q.filter((_, i) => [0, 2, 4, 6, 8, 10, 12].includes(i)) : Q, seg, { capA: false, capB: false }); }
  // Foot or shoe: slices from heel to toe over a separate sole.
  const F = [[Fo, 1]], N = low ? 6 : 12, k = o.female ? 0.9 : 1;
  const Zs = [[0.062, 0.02, 0.04], [0.052, 0.031, 0.075], [0.02, 0.035, 0.108], [-0.015, 0.035, 0.1], [-0.05, 0.039, 0.074], [-0.09, 0.0445, 0.054], [-0.125, 0.0435, 0.043], [-0.15, 0.034, 0.035], [-0.165, 0.014, 0.024]].filter((_, i) => !low || i % 2 === 0);
  const slice = (sole) => Zs.map(([z, w, h]) => { const row = []; for (let i = 0; i < N; i++) { const a = (i / N) * TAU, c = cos(a), q = sin(a), W = (w * (sandal ? 0.92 : 1) + (sole ? 0.0035 : 0)) * k, up = sole ? 0.016 + (z > 0.01 ? 0.006 : 0) : h * (sandal ? 0.86 : 1); row.push(b.vert(x(0.103 - z * 0.1) + sign(c) * abs(c) ** 0.8 * W, q > 0 ? 0.013 + (up - 0.013) * q ** 0.85 : sole ? 0 : 0.008, (z + (sole ? sign(z) * 0.003 : 0)) * k, !sole && h > 0.09 && q > 0.7 ? mix(Fo, S, 0.3) : F)); } return row; });
  b.use(sandal ? 'skin' : 'shoe').sheet(slice(false)); b.use('sole').sheet(slice(true));
  if (sandal && !low) b.use('shoe').loft([-0.075, -0.1].map((z, i) => ({ x: x(0.111), y: 0.02, z, rx: 0.045 * k, rz: 0.006, w: F })), 4, { capA: false, capB: false }).ribbon([-1, -0.7, -0.3, 0.3, 0.7, 1].map((u) => [x(0.111) + u * 0.046 * k, 0.014 + 0.05 * (1 - u * u) ** 0.5, -0.082, 0.014, F, 0, -0.45, 1]));
  else if (!low && o.foot !== 'plain') b.use('sole').ribbon([[x(0.105), 0.088, -0.034, 0.012, F], [x(0.107), 0.0735, -0.056, 0.012, F], [x(0.109), 0.0625, -0.078, 0.011, F]]);
}

// ---------- torso and garments ----------
const spineW = (y) => (y < 1.0 ? [[B.hips, 1]] : y < 1.12 ? mix(B.hips, B.spine, ss(1.0, 1.12, y)) : y < 1.28 ? mix(B.spine, B.chest, ss(1.12, 1.28, y)) : y < 1.44 ? [[B.chest, 1]] : mix(B.chest, B.neck, 0.55 * ss(1.44, 1.51, y)));
const torsoW = (y, x) => { const a = 0.6 * ss(0.12, 0.2, abs(x)) * ss(1.3, 1.4, y), l = 0.55 * ss(0.95, 0.84, y) * ss(0.0, 0.06, abs(x)), k = 1 - a - l, w = spineW(y).map(([n, v]) => [n, v * k]); if (a > 0) w.push([x > 0 ? B.armR : B.armL, a]); if (l > 0) w.push([x > 0 ? B.thighR : B.thighL, l]); return w; };
const AX = 0.01;
// Horizontal slices of the body from y0 to y1, `ease` metres outside the skin.
const chestCache = new Map(); // cols → outfit → chest radii, the slow part
function slices(o, ys, cols, ease, drape = 0) {
  const thighs = drape && !o.tuck, sdf = (x, y, z) => { const d = torsoSDF(x, y, z, o); return thighs && y < 1.02 ? smin(d, capsule(abs(x), y, z, 0.088, 0.95, 0.002, 0.096, 0.7, 0.002, 0.089, 0.082), 0.05) : d; }, chest = [], out = [];
  const R = (y, k) => { const a = (k / cols) * TAU; return shoot(sdf, 0, y, AX, cos(a), 0, sin(a), 0.32); };
  const seen = chestCache.get(cols) || chestCache.set(cols, new Map()).get(cols), had = drape && seen.get(o);
  if (had) chest.push(...had); else if (drape) for (let k = 0; k < cols; k++) chest.push(R(1.27, k));
  const taut = (r) => { for (let n = 0; n < 5; n++) r = r.map((v, k) => max(v, (r[(k + 1) % cols] + r[(k + cols - 1) % cols]) * (y1 > 1.44 ? 0.49 : 0.5))); return r; }; let y1 = 0;
  if (drape && !had) { chest.splice(0, cols, ...taut(chest)); seen.set(o, chest); }
  for (const y of ys) { y1 = y; const row = [], body = taut(range(0, cols - 1, cols - 1).map((k) => R(y, k))); for (let k = 0; k < cols; k++) { const a = (k / cols) * TAU; let r = body[k] + ease; if (drape && y < 1.27) { const h = ss(1.27, 1.05, y); r = max(r, (chest[k] + ease) * lerp(1, drape, h)); r += 0.005 * h * sin(a * 7 + 1); } row.push([cos(a) * r, y, AX + sin(a) * r]); } out.push(row); }
  return out;
}
const put = (b, rows, w = torsoW) => b.sheet(rows.map((r) => r.map(([x, y, z]) => b.vert(x, y, z, w(y, x)))));
const range = (a, z, n) => Array.from({ length: n + 1 }, (_, i) => a + ((z - a) * i) / n);
function torso(b, o, low) {
  const cols = low === 2 ? 18 : low ? 10 : 28, sl = o.sleeve === 'none' ? 'white' : 'top', long = o.kurta;
  const upY = low ? [1.2, 1.32, 1.41, 1.45, 1.485] : [1.15, 1.2, 1.25, 1.29, 1.33, 1.37, 1.4, 1.425, 1.445, 1.46, 1.474, 1.486, 1.494];
  if (!o.lungi) b.use('bottom'), put(b, slices(o, (low ? [0.84, 0.92, 1.06] : [0.835, 0.87, 0.91, 0.95, 0.99, 1.03, 1.06]).filter((y) => o.tuck || y < (o.kurta ? 0.9 : o.crop ? 1 : 0.93)), cols, o.tuck ? 0.006 : 0.002));
  b.use(sl);
  if (o.sari) { b.use('skin'); put(b, slices(o, range(1.02, 1.22, low ? 1 : 4), cols, 0)); b.use('top'); put(b, slices(o, [1.17, ...upY.filter((y) => y > 1.19)], cols, 0.005)); }
  else if (o.tuck) {
    put(b, slices(o, [1.035, ...(low ? [] : [1.05, 1.08, 1.115]), ...upY], cols, 0.009, 0.9));
    if (!low) { b.use('belt'); put(b, slices(o, [1.018, 1.022, 1.05, 1.054], cols, 0.0135).map((r, i) => (i === 0 || i === 3 ? r.map(([x, y, z]) => [x * 0.97, y, AX + (z - AX) * 0.97]) : r))); b.use('accent').ball(0, 1.036, frontZ(o, 0, 1.036) - 0.014, 0.019, 0.014, 0.004, [[B.hips, 0.6], [B.spine, 0.4]], 4, 4); }
  } else { const hem = long ? 0.9 : o.crop ? 0.95 : 0.85; put(b, slices(o, [...(low ? [hem, 1.02] : [hem + 0.003, ...range(hem, 1.1, 6)]), ...upY], cols, o.female ? 0.009 : 0.011, o.female ? 0.95 : 1.0).map((r, i) => (!low && i === 0 ? r.map(([x, y, z]) => [x * 0.97, y, AX + (z - AX) * 0.97]) : r)), (y, x) => { const w = torsoW(y, x); return y < 0.95 ? [[B.hips, 0.75], [x > 0 ? B.thighR : B.thighL, 0.25]] : w; }); }
  if (low === true) return;
  // Collars.
  const N = (t) => mix(B.chest, B.neck, t), g = o.female ? 0.9 : 1;
  if (o.collar) b.use(sl).loft([{ x: 0, y: 1.468, z: 0.016, rx: 0.07 * g, rz: 0.064 * g, w: N(0.5), tilt: 0.3 }, { x: 0, y: 1.507, z: 0.016, rx: 0.0615 * g, rz: 0.06 * g, w: N(0.65), tilt: 0.35 }, { x: 0, y: 1.51, z: 0.016, rx: 0.0655 * g, rz: 0.064 * g, w: N(0.65), tilt: 0.35 }, { x: 0, y: 1.476, z: 0.014, rx: 0.081 * g, rz: 0.079 * g, w: N(0.45), tilt: 0.45 }], 24, { capA: false, capB: false, a0: -PI / 2 + 0.16, a1: 1.5 * PI - 0.16 });
  else if (o.mandarin) b.use(sl).loft([{ x: 0, y: 1.466, z: 0.016, rx: 0.07 * g, rz: 0.064 * g, w: N(0.5), tilt: 0.25 }, { x: 0, y: 1.502, z: 0.016, rx: 0.061 * g, rz: 0.06 * g, w: N(0.65), tilt: 0.3 }, { x: 0, y: 1.5, z: 0.016, rx: 0.056 * g, rz: 0.056 * g, w: N(0.65), tilt: 0.3 }], 20, { capA: false, capB: false, a0: -PI / 2 + 0.1, a1: 1.5 * PI - 0.1 });
  else if (!o.sari) b.use(sl).loft([{ x: 0, y: 1.476, z: 0.012, rx: 0.074 * g, rz: 0.066 * g, w: N(0.4), tilt: 0.35 }, { x: 0, y: 1.487, z: 0.012, rx: 0.069 * g, rz: 0.062 * g, w: N(0.5), tilt: 0.35 }, { x: 0, y: 1.483, z: 0.012, rx: 0.062 * g, rz: 0.056 * g, w: N(0.5), tilt: 0.35 }], 20, { capA: false, capB: false });
}
// Front or back surface of the clothed torso at (x, y).
const rowCache = new Map();
function clothZ(o, x, y, back) {
  const key = o, m = rowCache.get(key) || rowCache.set(key, new Map()).get(key);
  let row = m.get(y); if (!row) m.set(y, (row = slices(o, [y], 28, o.sari ? 0.005 : o.tuck ? 0.009 : o.female ? 0.009 : 0.011, o.sari ? 0 : o.tuck ? 0.9 : o.female ? 0.95 : 1.0)[0]));
  let best = AX;
  for (let k = 0; k < 28; k++) { const a = row[k], b = row[(k + 1) % 28]; if ((a[0] - x) * (b[0] - x) > 0 || a[0] === b[0]) continue; const z = lerp(a[2], b[2], (x - a[0]) / (b[0] - a[0])); if (back ? z > best : z < best) best = z; }
  return best;
}
const surf = (o, x, y, back) => { const f = (a, c, d) => torsoSDF(a, c, d, o); let z = back ? 0.3 : -0.3; for (let i = 0; i < 30; i++) { const d = f(x, y, z); if (d < 0.0005) break; z += (back ? -1 : 1) * d * 0.9; if (back ? z < 0 : z > 0.02) break; } return z; };
const frontZ = (o, x, y) => surf(o, x, y, false);

// Long garments hanging from the hips: vertices follow the nearer thigh, then the shin.
function skirt(b, slot, rings, seg = 28, pleat = 0) {
  b.use(slot).loft(rings.map(([y, rx, rz, z = 0]) => ({
    x: 0, y, z, rx, rz,
    w: (X) => { const r = clamp01(0.5 + X / (rx * 1.1)), low = clamp01((0.93 - y) / 0.16), k = clamp01((0.56 - y) / 0.2) * 0.75, h = 1 - low * 0.85, q = 1 - h; return [[B.hips, h + 1e-4], [B.thighR, q * r * (1 - k)], [B.thighL, q * (1 - r) * (1 - k)], r > 0.5 ? [B.shinR, q * k] : [B.shinL, q * k]]; },
  })), seg, { capA: false, capB: false });
}

const OUT = {
  shirt: { sleeve: 'half', leg: 'trouser', hair: 'short', moustache: 1, collar: 1 }, shirtQuiff: { sleeve: 'half', leg: 'slim', hair: 'quiff', collar: 1 }, shirtOld: { sleeve: 'half', leg: 'trouser', hair: 'crop', recede: 1, moustache: 1, collar: 1, belly: 0.35, foot: 'sandal' },
  tee: { sleeve: 'cap', leg: 'slim', hair: 'quiff', beard: 1, foot: 'trainer' }, teeB: { sleeve: 'cap', leg: 'trouser', hair: 'wavy', foot: 'sandal' },
  office: { sleeve: 'full', cuff: 1, leg: 'trouser', hair: 'short', tuck: 1, collar: 1, tie: 1, foot: 'plain' }, officeB: { sleeve: 'full', cuff: 1, leg: 'trouser', hair: 'crop', recede: 0.7, tuck: 1, belly: 0.3, moustache: 1, collar: 1, foot: 'plain' },
  kurta: { sleeve: 'full', leg: 'loose', hair: 'crop', kurta: 1, beard: 1.6, cap: 'topi', mandarin: 1, foot: 'sandal' }, kurtaB: { sleeve: 'full', leg: 'loose', hair: 'short', kurta: 1, moustache: 1, mandarin: 1, foot: 'sandal' },
  sari: { female: 1, sleeve: 'cap', sari: 1, hair: 'bun' }, sariB: { female: 1, sleeve: 'half', sari: 1, hair: 'braid' }, salwar: { female: 1, sleeve: 'three', leg: 'loose', kurta: 1, hair: 'braid', dupatta: 1, foot: 'sandal' }, jeansW: { female: 1, sleeve: 'cap', leg: 'slim', hair: 'long', foot: 'trainer' }, officeW: { female: 1, sleeve: 'three', leg: 'slim', hair: 'long', tuck: 1, collar: 1, foot: 'plain' },
  police: { sleeve: 'half', leg: 'trouser', hair: 'crop', tuck: 1, moustache: 1, cap: 'police', police: 1, collar: 1, foot: 'plain', belly: 0.12 }, vendor: { sleeve: 'cap', leg: 'trouser', hair: 'crop', moustache: 1, cap: 'gamcha', belly: 0.25, foot: 'sandal' }, vendorB: { sleeve: 'none', lungi: 1, hair: 'crop', beard: 0.8, belly: 0.15 },
  cricket: { sleeve: 'half', leg: 'trouser', hair: 'crop', cap: 'cricket', collar: 1, foot: 'trainer' }, thug: { sleeve: 'cap', leg: 'slim', hair: 'crop', beard: 1.2, foot: 'trainer' }, hero: { sleeve: 'full', leg: 'slim', hair: 'quiff', beard: 0.45, jacket: 1, foot: 'trainer' },
};
export const OUTFITS = Object.keys(OUT);
export const outfitInfo = (name) => OUT[name] || OUT.shirt;
const cache = new Map();

// `low`: false for close up, 2 for the middle distance, true for the instanced crowd.
export function outfitGeometry(name, low = false) {
  const key = name + (low ? `:${low}` : '');
  if (cache.has(key)) return cache.get(key);
  const o = typeof name === 'string' ? outfitInfo(name) : name, b = new SkinBuilder(), n = low === 2 ? 16 : low ? 9 : 28;
  head(b, o, low); torso(b, o, low);
  for (const s of [1, -1]) { arm(b, s, o, low); leg(b, s, o, low); }
  const cw = [[B.chest, 1]], fz = (x, y, e) => clothZ(o, x, y, false) - e + 0.009, bz = (x, y, e) => clothZ(o, x, y, true) + e - 0.009;
  if (o.kurta) skirt(b, 'top', [[0.935, 0.176, 0.128, 0.01], [0.9, 0.183, 0.135, 0.01], [0.8, 0.195, 0.144, 0.01], [0.7, 0.204, 0.15, 0.01], [0.6, 0.212, 0.156, 0.01], [0.55, 0.214, 0.158, 0.01]], n);
  if (o.kurta && low !== true && !o.female) b.use('accent').ribbon([1.45, 1.4, 1.34, 1.28, 1.24].map((y) => [0, y, fz(0, y, 0.0165), 0.011, cw]));
  if (o.lungi) skirt(b, 'bottom', [[1.045, 0.142, 0.106, 0.01], [1.03, 0.15, 0.114, 0.01], [0.93, 0.176, 0.13, 0.01], [0.8, 0.183, 0.135, 0.01], [0.6, 0.185, 0.137, 0.01], [0.4, 0.182, 0.135, 0.01], [0.17, 0.178, 0.134, 0.01]], n);
  if (o.sari) {
    skirt(b, 'bottom', [[1.045, 0.127, 0.094, 0.01], [1.03, 0.138, 0.106, 0.01], [0.93, 0.18, 0.13, 0.012], [0.8, 0.186, 0.138, 0.012], [0.65, 0.183, 0.138, 0.01], [0.5, 0.182, 0.14, 0.006], [0.35, 0.187, 0.148, 0.002], [0.2, 0.194, 0.16, -0.003], [0.09, 0.2, 0.168, -0.006]], low === 2 ? 20 : low ? 10 : 36);
    skirt(b, 'accent', [[0.09, 0.2, 0.168, -0.006], [0.035, 0.203, 0.172, -0.006]], low === 2 ? 20 : low ? 10 : 36);
    if (low !== true) { // pallu: from the right hip across the chest, over the left shoulder, down the back
      const F = (x, y, hw, w, ux, uy, e = 0.017) => [x, y, fz(x, y, e), hw, w, ux, uy, 0], K = (x, y, hw, w) => [x, y, bz(x, y, 0.016), hw, w, -1, 0, 0], sp = [[B.spine, 1]];
      b.use('bottom').ribbon([F(0.115, 1.03, 0.07, mix(B.hips, B.spine, 0.5), 0.35, 0.94), F(0.07, 1.12, 0.08, sp, 0.55, 0.83, 0.02), F(0.02, 1.22, 0.085, mix(B.spine, B.chest, 0.6), 0.7, 0.7, 0.022), F(-0.035, 1.32, 0.072, cw, 0.8, 0.55, 0.024), F(-0.08, 1.4, 0.05, cw, 0.95, 0.25, 0.026), [-0.1, 1.47, -0.036, 0.043, cw, 0.96, -0.25, 0], [-0.106, 1.494, 0.014, 0.043, cw, 0.95, -0.3, 0], [-0.108, 1.468, 0.062, 0.048, cw, 0.96, -0.25, 0], [-0.105, 1.41, 0.112, 0.055, cw], K(-0.1, 1.3, 0.062, cw), K(-0.095, 1.18, 0.068, mix(B.chest, B.spine, 0.6)), K(-0.09, 1.06, 0.072, mix(B.spine, B.hips, 0.5)), [-0.09, 0.9, 0.152, 0.075, [[B.hips, 1]]], [-0.09, 0.72, 0.17, 0.078, [[B.hips, 1]]]].map((q) => (q[0] < 0 && q[2] > 0.08 ? [...q.slice(0, 5), 1, 0, 0] : q)), 'accent');
    }
  }
  if (o.dupatta && low !== true) for (const s of [1, -1]) { const F = (x, y, hw, w = cw) => [s * x, y, fz(x, y, 0.017), hw, w]; b.use('accent').ribbon([[s * 0.075, 1.2, bz(0.075, 1.2, 0.014), 0.034, cw], [s * 0.075, 1.36, bz(0.075, 1.36, 0.014), 0.034, cw], [s * 0.08, 1.45, 0.075, 0.034, cw], [s * 0.084, 1.492, 0.02, 0.032, cw], [s * 0.084, 1.475, -0.03, 0.032, cw], F(0.082, 1.41, 0.034), F(0.076, 1.32, 0.036), F(0.072, 1.2, 0.038, mix(B.chest, B.spine, 0.5)), F(0.072, 1.07, 0.04, mix(B.spine, B.hips, 0.5)), F(0.074, 0.94, 0.042, [[B.hips, 1]]), [s * 0.078, 0.8, -0.15, 0.044, mix(B.hips, s > 0 ? B.thighR : B.thighL, 0.7)]]); }
  if (o.tie && low !== true) b.use('accent').ribbon([[1.468, 0.013, 0.004], [1.45, 0.011, 0.014], [1.4, 0.016, 0.013], [1.25, 0.024, 0.013], [1.12, 0.029, 0.013], [1.075, 0.004, 0.013]].map(([y, w, e]) => [0, y, y > 1.46 ? -0.062 : fz(0, y, e), w, spineW(y)]));
  if (o.police && low !== true) {
    for (const s of [1, -1]) { b.use('belt').ribbon([[s * 0.075, 1.489, 0.014, 0.018, cw, 0, 0, 1], [s * 0.12, 1.474, 0.014, 0.018, cw, 0, 0, 1], [s * 0.165, 1.462, 0.014, 0.018, mix(B.chest, s > 0 ? B.armR : B.armL, 0.4), 0, 0, 1]], 'accent'); }
    b.use('accent').ball(0.075, 1.36, fz(0.075, 1.36, 0.012), 0.017, 0.02, 0.004, cw, 8, 5); b.use('white').ribbon([[-0.075, 1.375, fz(-0.075, 1.375, 0.0125), 0.026, cw], [-0.075, 1.362, fz(-0.075, 1.362, 0.0125), 0.026, cw]]);
    b.use('belt').ball(0.178, 0.955, 0.0, 0.022, 0.07, 0.04, mix(B.hips, B.thighR, 0.4), 8, 6);
    b.ribbon([[0.13, 1.45, -0.045, 0.012, cw], [0.09, 1.36, fz(0.09, 1.36, 0.0135), 0.012, cw], [0.0, 1.22, fz(0, 1.22, 0.0135), 0.012, spineW(1.22)], [-0.09, 1.08, fz(-0.09, 1.08, 0.0135), 0.012, spineW(1.08)], [-0.115, 1.04, fz(-0.115, 1.04, 0.0135), 0.012, spineW(1.04)]].map((q) => [...q, 0.8, 0.6, 0]));
  }
  if (o.jacket && low !== true) { // open over a tee, with a zip down each edge
    const ys = [0.88, 0.96, 1.05, 1.14, 1.22, 1.3, 1.37, 1.43, 1.465], w = (y) => track(y, [0.88, 0.03, 1.1, 0.026, 1.3, 0.034, 1.465, 0.055]), Z = (x, y) => fz(x, y, 0);
    b.use('white').ribbon(ys.map((y) => [0, y, Z(0, y) - 0.0175, w(y), spineW(y)]));
    for (const s of [1, -1]) { b.use('belt').ribbon(ys.map((y) => [s * w(y), y, Z(w(y), y) - 0.0205, 0.0035, spineW(y)])); b.use('top').ribbon([[s * 0.075, 1.5, 0.03, 0.02, cw], [s * 0.075, 1.492, -0.02, 0.02, cw], [s * 0.07, 1.455, Z(0.07, 1.455) - 0.022, 0.022, cw], [s * 0.062, 1.38, Z(0.062, 1.38) - 0.022, 0.018, cw], [s * 0.05, 1.32, Z(0.05, 1.32) - 0.022, 0.005, cw]]); }
  }
  const g = b.build();
  g.userData.female = !!o.female;
  if (typeof name === 'string') cache.set(key, g);
  return g;
}

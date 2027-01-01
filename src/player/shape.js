// Procedural human: one skinned mesh per outfit. The head is a signed distance field sampled
// along rays, the upper garment a field meshed with surface nets (garment.js); legs, hands and
// shoes are lofted. Colour *slots* let each person recolour the same geometry; eyes, brows,
// hairline, folds, seams and prints are drawn per pixel from the bind position (detail.js).
// No THREE in here: the near builds are made in a worker (body.js).
// Bind pose: standing, arms down, facing −Z, right hand at +X, feet at y = 0, 1.74 m tall.
import { B, SLOT, headSDF, torsoSDF, shoot, hypot, TAU, clamp01, ss, lerp, track, smin, capsule } from './field.js';
import { garmentField, meshGarment } from './garment.js';

const { PI, sin, cos, abs, max, min, sign } = Math;

class SkinBuilder {
  constructor() { this.p = []; this.s = []; this.i = []; this.w = []; this.idx = []; this.f = []; this.nn = []; this.slot = 0; this.frac = 0; }
  use(slot) { this.slot = SLOT[slot] ?? slot; return this; }
  vert(x, y, z, w, n = null) {
    if (n) this.nn.push([this.p.length, n]);
    this.p.push(x, y, z); this.s.push(this.slot); this.f.push(this.frac);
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
  build() { // smooth normals from the faces, except where a part gave its own
    const position = Float32Array.from(this.p), index = Uint32Array.from(this.idx), normal = new Float32Array(position.length), p = position;
    for (let i = 0; i < index.length; i += 3) {
      const a = index[i] * 3, b = index[i + 1] * 3, c = index[i + 2] * 3, ux = p[c] - p[b], uy = p[c + 1] - p[b + 1], uz = p[c + 2] - p[b + 2], vx = p[a] - p[b], vy = p[a + 1] - p[b + 1], vz = p[a + 2] - p[b + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      for (const q of [a, b, c]) { normal[q] += x; normal[q + 1] += y; normal[q + 2] += z; }
    }
    for (const [i, n] of this.nn) { normal[i] = n[0]; normal[i + 1] = n[1]; normal[i + 2] = n[2]; }
    for (let i = 0; i < normal.length; i += 3) { const l = hypot(normal[i], normal[i + 1], normal[i + 2]) || 1; normal[i] /= l; normal[i + 1] /= l; normal[i + 2] /= l; }
    return { position, normal, index, skinIndex: Uint8Array.from(this.i), skinWeight: Float32Array.from(this.w), slots: Uint8Array.from(this.s), frac: Float32Array.from(this.f) };
  }
}
const mix = (a, b, t) => [[a, 1 - t], [b, t]];
const HEAD = [[B.head, 1]];

// ---------- head ----------
const LIP = 1.5707, HC = [0, 1.63, -0.004], grids = new Map();
function headGrid(f, low) {
  const key = f + (low === 3 ? 'c' : low === 2 ? 'm' : low ? 'l' : ''); if (grids.has(key)) return grids.get(key);
  const cols = low === 3 ? 48 : low === 2 ? 28 : low ? 9 : 92, th = [], span = (a, z, n) => { for (let i = 0; i < n; i++) th.push(a + ((z - a) * i) / n); };
  if (low === 3) { span(0, 0.45, 2); span(0.45, 1.2, 5); span(1.2, 2.35, 27); span(2.35, 2.72, 3); span(2.72, PI, 1); th.push(PI); } // talking distance: every feature, half the grid
  else if (low === 2) { span(0, 1.1, 6); span(1.1, 2.45, 13); span(2.45, PI, 2); th.push(PI); }
  else if (low) for (let i = 0; i <= 7; i++) th.push((i / 7) * PI);
  else { span(0, 0.45, 4); span(0.45, 1.2, 10); span(1.2, 2.35, 46); span(2.35, 2.72, 6); span(2.72, PI, 2); th.push(PI); }
  const g = { cols, dir: [], r: [], phi: [], n: [] }, sdf = (x, y, z) => headSDF(x, y, z, f), e = low === true ? 0.004 : 0.0016;
  for (let k = 0; k < cols; k++) { const a = (k / cols) * TAU - PI; g.phi.push(low === true ? a : a - (low === 3 ? 0.72 : 0.6) * sin(a)); }
  // Near builds: rows of their own along the line between the lips, level across the mouth, so that it can open.
  const rowAt = (p, y, t) => { let a = t - 0.2, z = t + 0.2; for (let i = 0; i < 12; i++) { const m = (a + z) / 2, r = shoot(sdf, ...HC, sin(m) * sin(p), cos(m), -sin(m) * cos(p), 0.16); if (HC[1] + cos(m) * r > y) a = m; else z = m; } return (a + z) / 2; };
  let bend = null, tLip = 0; const bends = new Map(); // the rows near it follow, less and less
  const lipRows = (T) => { if (low === true || low === 2) return T; tLip = rowAt(0, LIP, 2.16); bend = (p) => { const q = abs(p); if (q > 0.8) return tLip; let v = bends.get(q); if (v === undefined) bends.set(q, (v = lerp(tLip, rowAt(q, LIP, tLip), ss(0.8, 0.4, q)))); return v; }; const top = low === 3 ? 1.5752 : 1.5738, bot = low === 3 ? 1.5662 : 1.5676, want = [top, LIP + 0.0007, LIP - 0.0007, bot], at = want.map((y) => rowAt(0, y, 2.16)), gap = low === 3 ? 0.022 : 0.012; return [...T.filter((t) => t < at[0] - gap || t > at[3] + gap), ...at].sort((a, b) => a - b); };
  for (const t0 of lipRows(th)) {
    const D = [], R = [], N = [];
    const t = t0;
    for (const p of g.phi) {
      const t1 = bend && abs(t - tLip) < 0.3 ? t + (bend(p) - tLip) * ss(0.3, 0.05, abs(t - tLip)) : t, d = [sin(t1) * sin(p), cos(t1), -sin(t1) * cos(p)], r = shoot(sdf, ...HC, ...d, 0.16), x = HC[0] + d[0] * r, y = HC[1] + d[1] * r, z = HC[2] + d[2] * r;
      const n = [sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)], l = hypot(...n) || 1;
      D.push(d); R.push(r); N.push(n.map((v) => v / l));
    }
    g.dir.push(D); g.r.push(R); g.n.push(N);
  }
  grids.set(key, g); return g;
}
// The head surface pushed out by thick(x, y, z, |azimuth|); parts with no thickness are dropped.
function shell(b, G, thick, w = () => HEAD, keep = null, frac = null) {
  const T = [];
  const rows = G.dir.map((D, i) => D.map((d, k) => { const r = G.r[i][k], q0 = [HC[0] + d[0] * r, HC[1] + d[1] * r, HC[2] + d[2] * r, abs(G.phi[k])], t = thick ? thick(...q0) : 0; (T[i] ||= []).push(t); if (frac) b.frac = frac(...q0); const q = r + (t > 0 || !thick ? t : max(t, -0.004)); const y = HC[1] + d[1] * q; return b.vert(HC[0] + d[0] * q, y, HC[2] + d[2] * q, w(y), thick ? null : G.n[i][k].map((v) => -v)); }));
  b.frac = 0;
  b.sheet(rows, true, keep || thick && ((i, k, q) => T[i][k] > 0 || T[i][q] > 0 || T[i + 1][k] > 0 || T[i + 1][q] > 0));
}
// Hairline height by azimuth: forehead, temple, sideburn, over the ear, nape. detail.js trims
// the hair to the same line per pixel, so keep the two in step.
export const RECEDE = (o) => Math.round((o.recede || 0) * 3) / 3;
const hairline = (p, f, rec) => track(p, f ? [0, 1.7, 0.7, 1.69, 1.1, 1.65, 1.45, 1.612, 2.1, 1.59, PI, 1.555] : [0, 1.706 + rec * 0.03, 0.5, 1.708 + rec * 0.035, 0.95, 1.678 + rec * 0.02, 1.2, 1.655, 1.35, 1.628, 1.62, 1.655, 2.1, 1.6, PI, 1.565]);
// An ear as a disc in rings from the middle of the bowl out over the rim and round the back:
// bowl, inner ridge, groove, rolled rim, lobe and the flap in front of the ear hole.
function ear(b, s, low) {
  const n = low ? 10 : 30, prof = low ? [[0, -0.006], [0.5, -0.003], [0.88, 0.0042], [1, 0.0005], [0.7, -0.011]] : [[0, -0.0075], [0.2, -0.0072], [0.38, -0.005], [0.5, -0.0008], [0.6, 0.0014], [0.7, 0.0002], [0.79, -0.0008], [0.86, 0.0022], [0.92, 0.0042], [0.98, 0.0034], [1.02, 0.0006], [1, -0.0026], [0.88, -0.0052], [0.6, -0.013]];
  const rows = prof.map(([u, h], i) => { const row = []; for (let k = 0; k < n; k++) {
    const t = (-s * k * TAU) / n, c = cos(t), q = sin(t), low1 = ss(-0.45, -0.95, q), front = ss(-0.3, -0.9, c) * (1 - 0.6 * low1), back = i > prof.length - (low ? 2 : 4);
    const ry = q > 0 ? 0.0305 : 0.0325, rz = (q > 0 ? 0.0185 : 0.0185 - 0.0065 * q * q) * (c < 0 ? 0.82 : 1);
    const z = (1 - u) * -0.003 + u * rz * c, y = (1 - u) * -0.002 + u * ry * q, rim = back ? 1 : 1 - 0.75 * max(low1, front * 0.8);
    const trag = back ? 0 : 0.0062 * Math.exp(-(((z + 0.0125) / 0.0045) ** 2) - ((y + 0.004) / 0.0075) ** 2), soft = back ? h : lerp(h, 0.0012, 0.8 * low1 * ss(0.45, 0.8, u));
    row.push(b.vert(s * (0.0795 + 0.42 * (z + 0.004) + (h > 0 && !back ? h * rim : soft) + trag), 1.628 + y, 0.012 + z - 0.1 * y, HEAD));
  } return row; });
  b.sheet(rows);
}
function head(b, o, low) {
  const f = o.female ? 1 : 0, G = headGrid(f, low), st = o.hair, n = low ? 8 : 20, far = low === true, close = low === 3; if (close) low = false;
  b.use('skin').loft([{ x: 0, y: 1.43, z: 0.02, rx: 0.07, rz: 0.062, w: mix(B.chest, B.neck, 0.3) }, { x: 0, y: 1.475, z: 0.016, rx: 0.056 - f * 0.007, rz: 0.055 - f * 0.006, w: mix(B.chest, B.neck, 0.7) }, { x: 0, y: 1.515, z: 0.01, rx: 0.053 - f * 0.008, rz: 0.054 - f * 0.007, w: [[B.neck, 1]] }, { x: 0, y: 1.555, z: 0.008, rx: 0.053 - f * 0.007, rz: 0.057 - f * 0.005, w: mix(B.neck, B.head, 0.6) }, { x: 0, y: 1.6, z: 0.012, rx: 0.054, rz: 0.062, w: HEAD }], n, { capA: false, capB: false });
  if (!far) for (const s of [1, -1]) ear(b.use('skin'), s, low || close);
  if (!low) for (const s of [1, -1]) b.use('eye').ball(s * 0.031, 1.6395, -0.0706, 0.0156, 0.0134, 0.0127, HEAD, close ? 12 : 18, close ? 8 : 12); // seen through the lids (detail.js)
  const rec = RECEDE(o), line = (p) => hairline(p, f, rec);
  const cover = [], K = { short: [0.012, 0.005], quiff: [0.017, 0.0045], crop: [0.0065, 0.0035], wavy: [0.019, 0.011], bun: [0.009, 0.008], long: [0.013, 0.012], braid: [0.01, 0.009], bob: [0.016, 0.014], curly: [0.024, 0.013] }[st];
  const lap = far ? 0 : 0.014; // the near builds run on past the hairline; the shader feathers them
  const hairT = K && ((x, y, z, p) => {
    const h = y - line(p); if (h <= -lap) return -0.004;
    let t = lerp(K[1], K[0], ss(1.655, 1.72, y)) * (far ? ss(0, 0.022, h) : ss(-0.004, 0.026, h)) + (far ? 0 : 0.0007);
    if (st === 'quiff') t += 0.021 * ss(1.69, 1.73, y) * ss(0.02, -0.06, z) + 0.004 * ss(1.7, 1.73, y) * sin(x * 70 + 1); if (st === 'curly') t += 0.005 * sin(x * 150 + y * 40) * sin(z * 140 + 1) * sin(y * 120) * ss(0, 0.02, h); if (st === 'wavy') t += 0.004 * sin(x * 90) * sin(z * 80 + y * 60) * ss(0, 0.03, h);
    if (st === 'short') t += 0.006 * ss(1.695, 1.725, y) * ss(0.04, -0.03, x) + 0.002 * ss(1.7, 1.72, y) * sin(x * 95 + z * 30);
    if (f) t += 0.007 * ss(0.9, 1.5, p) * ss(0, 0.03, h) - 0.006 * Math.exp(-x * x * 9000) * ss(0.05, -0.05, z); return t;
  });
  G.dir.forEach((D, i) => cover.push(D.map((d, k) => { const r = G.r[i][k]; return !!hairT && hairT(HC[0] + d[0] * r, HC[1] + d[1] * r, HC[2] + d[2] * r, abs(G.phi[k])) > 0.004; })));
  const E = (x, y, z, p) => track(p, [0, 1.556, 0.22, 1.557, 0.34, 1.588, 0.8, 1.592, 1.2, 1.63, 1.4, 1.65, 1.5, 1.4]) - y, S2 = (x, y, z) => (z < -0.06 ? min(1, max(0, 1 - abs(y - (1.5855 - abs(x) * 0.1)) / 0.0075)) * ss(0.036, 0.028, abs(x)) : 0);
  const amt = (x, y, z, p) => max(S2(x, y, z), p < 1.45 ? ss(-0.006, 0.022, E(x, y, z, p)) * ss(1.45, 1.3, p) : 0) * min(1, 0.62 + 0.38 * o.beard);
  // Skin frac: over a half on faces with eyeballs, the rest is how much scalp shadow there is.
  b.use('skin'); shell(b, G, null, undefined, (i, k, q) => !(cover[i][k] && cover[i][q] && cover[i + 1][k] && cover[i + 1][q]), (x, y, z, p) => (low ? 0 : 0.58) + (far ? 0 : 0.42 * max(K ? ss(-0.013, 0.005, y - line(p)) * (p < 2.2 ? ss(1.565, 1.6, y) : 1) : 0, o.beard ? amt(x, y, z, p) : 0)));
  if (K) b.use('hair'), shell(b, G, hairT);
  if (K && !far && !o.cap && !low && !(f && st !== 'curly')) locks(b, G, hairT, st, close, line);
  if (o.glasses && !low) glasses(b, close);
  if (o.scarf) { // a headscarf: over the crown, close round the face, down over the collar
    const edge = (y) => track(y, [1.53, 0.12, 1.545, 0.5, 1.58, 0.93, 1.64, 1.1, 1.69, 0.8, 1.712, 0.1, 1.72, -1]);
    b.use('accent'); shell(b, G, (x, y, z, p) => { const d = p - edge(y); return d <= 0 ? -0.004 : (0.006 + 0.012 * ss(1.66, 1.73, y) + 0.004 * ss(0.3, 0.9, d) + 0.002 * sin(y * 95 + p * 3)) * ss(-0.02, 0.09, d); }, (y) => (y < 1.55 ? mix(B.neck, B.head, 0.6) : HEAD));
    b.loft([{ x: 0, y: 1.565, z: 0.018, rx: 0.075, rz: 0.076, w: mix(B.neck, B.head, 0.6), tilt: 0.35 }, { x: 0, y: 1.515, z: 0.014, rx: 0.071, rz: 0.077, w: [[B.neck, 1]], tilt: 0.2 }, { x: 0, y: 1.475, z: 0.008, rx: 0.1, rz: 0.092, w: mix(B.chest, B.neck, 0.4) }, { x: 0, y: 1.43, z: 0.004, rx: 0.148, rz: 0.118, w: [[B.chest, 1]] }, { x: 0, y: 1.36, z: 0, rx: 0.158, rz: 0.138, w: [[B.chest, 1]] }], far ? 8 : close || low ? 16 : 34, { capA: false, capB: false });
  }
  if (o.bigMoustache && !low) b.use('beard'), shell(b, G, (x, y, z) => { const a = abs(x), c = 1.5835 - a * 0.16; return z < -0.06 ? 0.0052 * (1 - ((y - c) / 0.0065) ** 2) * ss(0.033, 0.022, a) - 0.0003 : -1; }, undefined, null, () => 1);
  if (o.beard && !far) {
    b.use('beard'); shell(b, G, (...q) => { const m = amt(...q); return m <= 0.01 ? -1 : 0.0006 + 0.0065 * o.beard * m; }, (y) => (y < 1.53 ? mix(B.neck, B.head, 0.7) : HEAD), null, amt);
  }
  b.use(far ? 'hair' : 'hair'); b.frac = 1; // frac 1: locks that hang free of the hairline
  if (st === 'bun') b.ball(0, 1.618, 0.128, 0.044, 0.041, 0.036, HEAD, low ? 6 : 18, low ? 4 : 12);
  if (st === 'long') b.loft([{ x: 0, y: 1.7, z: 0.05, rx: 0.07, rz: 0.055, w: HEAD }, { x: 0, y: 1.63, z: 0.05, rx: 0.086, rz: 0.062, w: HEAD }, { x: 0, y: 1.55, z: 0.052, rx: 0.088, rz: 0.055, w: HEAD }, { x: 0, y: 1.46, z: 0.075, rx: 0.092, rz: 0.042, w: mix(B.neck, B.chest, 0.5) }, { x: 0, y: 1.36, z: 0.112, rx: 0.084, rz: 0.028, w: [[B.chest, 1]] }, { x: 0, y: 1.27, z: 0.125, rx: 0.06, rz: 0.018, w: [[B.chest, 1]] }, { x: 0, y: 1.24, z: 0.126, rx: 0.03, rz: 0.01, w: [[B.chest, 1]] }], low ? 7 : 16);
  if (st === 'bob') b.loft([{ x: 0, y: 1.7, z: 0.046, rx: 0.076, rz: 0.06, w: HEAD }, { x: 0, y: 1.63, z: 0.044, rx: 0.093, rz: 0.068, w: HEAD }, { x: 0, y: 1.57, z: 0.042, rx: 0.097, rz: 0.066, w: HEAD }, { x: 0, y: 1.525, z: 0.044, rx: 0.088, rz: 0.058, w: mix(B.neck, B.head, 0.7) }, { x: 0, y: 1.515, z: 0.044, rx: 0.06, rz: 0.04, w: mix(B.neck, B.head, 0.7) }], low ? 7 : 18);
  if (st === 'braid') { b.ball(0, 1.6, 0.098, 0.035, 0.035, 0.026, HEAD, 10, 6); const R = []; for (let i = 0; i <= (low ? 4 : 16); i++) { const u = i / (low ? 4 : 16), y = 1.6 - u * 0.5; R.push({ x: 0.004 * sin(i * PI), y, z: track(u, [0, 0.112, 0.2, 0.105, 0.5, 0.142, 1, 0.13]), rx: (0.022 - u * 0.009) * (i % 2 ? 1.12 : 0.88), rz: (0.02 - u * 0.008) * (i % 2 ? 1.1 : 0.9), w: y > 1.53 ? HEAD : y > 1.45 ? [[B.neck, 1]] : y > 1.18 ? [[B.chest, 1]] : mix(B.spine, B.chest, 0.4) }); } b.loft(R, low ? 5 : 9); }
  b.frac = 0; const H = HEAD, n2 = low ? 8 : 26;
  if (o.cap === 'police') { // peaked cap
    b.use('cap').loft([{ x: 0, y: 1.698, z: 0.012, rx: 0.086, rz: 0.107, w: H }, { x: 0, y: 1.733, z: 0.01, rx: 0.088, rz: 0.11, w: H }, { x: 0, y: 1.768, z: 0.0, rx: 0.115, rz: 0.134, w: H, tilt: -0.12 }, { x: 0, y: 1.785, z: 0.004, rx: 0.106, rz: 0.124, w: H, tilt: -0.12 }, { x: 0, y: 1.79, z: 0.006, rx: 0.06, rz: 0.07, w: H, tilt: -0.12 }], n2, { capA: false });
    b.use('belt').loft([{ x: 0, y: 1.7, z: 0.011, rx: 0.0885, rz: 0.1095, w: H }, { x: 0, y: 1.722, z: 0.01, rx: 0.0895, rz: 0.1115, w: H }], n2, { capA: false, capB: false });
    if (!low) { b.loft([{ x: 0, y: 1.703, z: -0.076, rx: 0.074, rz: 0.076, w: H, tilt: 0.35 }, { x: 0, y: 1.708, z: -0.074, rx: 0.072, rz: 0.074, w: H, tilt: 0.35 }], 16); b.use('accent').ball(0, 1.75, -0.119, 0.013, 0.015, 0.006, H, 8, 5); }
  } else if (o.cap === 'beret') { // pulled down over the right ear, the badge above the left eye
    b.use('belt').loft([{ x: 0, y: 1.697, z: 0.012, rx: 0.0865, rz: 0.1075, w: H }, { x: 0, y: 1.712, z: 0.012, rx: 0.0875, rz: 0.1085, w: H }], n2, { capA: false, capB: false });
    b.use('cap').loft([{ x: 0, y: 1.708, z: 0.012, rx: 0.087, rz: 0.108, w: H }, { x: 0.006, y: 1.735, z: 0.014, rx: 0.102, rz: 0.122, w: H, roll: -0.16 }, { x: 0.012, y: 1.756, z: 0.016, rx: 0.1, rz: 0.12, w: H, roll: -0.26 }, { x: 0.01, y: 1.773, z: 0.016, rx: 0.066, rz: 0.083, w: H, roll: -0.24 }, { x: 0.006, y: 1.779, z: 0.016, rx: 0.02, rz: 0.03, w: H, roll: -0.2 }], n2, { capA: false });
    if (!low) b.use('accent').ball(-0.034, 1.735, -0.099, 0.012, 0.014, 0.006, H, 8, 5);
  } else if (o.cap === 'turban') { // wound cloth: overlapping folds climbing from the ears to a peak over the brow
    const T = [[1.678, 0.083, 0.102], [1.69, 0.099, 0.118], [1.704, 0.094, 0.113], [1.712, 0.106, 0.124], [1.728, 0.1, 0.118], [1.736, 0.108, 0.124], [1.754, 0.098, 0.113], [1.762, 0.1, 0.113], [1.782, 0.078, 0.09], [1.796, 0.045, 0.055], [1.8, 0.012, 0.015]].filter((_, i) => !low || i % 2 === 0);
    b.use('cap').loft(T.map(([y, rx, rz], i) => ({ x: 0, y, z: 0.014, rx, rz, w: H, tilt: -0.13 + 0.012 * i, roll: (i % 4 < 2 ? 0.07 : -0.07) * ss(1.8, 1.72, y) })), n2, { capA: false });
  } else if (o.cap === 'cricket') {
    b.use('cap').loft([{ x: 0, y: 1.69, z: 0.012, rx: 0.086, rz: 0.106, w: H }, { x: 0, y: 1.725, z: 0.012, rx: 0.084, rz: 0.103, w: H }, { x: 0, y: 1.755, z: 0.012, rx: 0.068, rz: 0.084, w: H }, { x: 0, y: 1.77, z: 0.012, rx: 0.036, rz: 0.045, w: H }], n2, { capA: false });
    b.loft([{ x: 0, y: 1.69, z: -0.09, rx: 0.066, rz: 0.078, w: H, tilt: 0.22 }, { x: 0, y: 1.695, z: -0.088, rx: 0.064, rz: 0.076, w: H, tilt: 0.22 }], low ? 8 : 16);
  } else if (o.cap === 'topi') b.use('cap').loft([{ x: 0, y: 1.698, z: 0.014, rx: 0.084, rz: 0.104, w: H, tilt: -0.05 }, { x: 0, y: 1.752, z: 0.014, rx: 0.08, rz: 0.099, w: H, tilt: -0.05 }, { x: 0, y: 1.768, z: 0.014, rx: 0.07, rz: 0.088, w: H }, { x: 0, y: 1.772, z: 0.014, rx: 0.03, rz: 0.04, w: H }], n2, { capA: false });
  else if (o.cap === 'gamcha') b.use('accent').loft([{ x: 0, y: 1.69, z: 0.01, rx: 0.084, rz: 0.104, w: H, tilt: -0.1 }, { x: 0, y: 1.7, z: 0.008, rx: 0.098, rz: 0.118, w: H, tilt: -0.12, roll: 0.05 }, { x: 0, y: 1.724, z: 0.01, rx: 0.103, rz: 0.121, w: H, tilt: -0.1, roll: -0.06 }, { x: 0, y: 1.75, z: 0.012, rx: 0.092, rz: 0.11, w: H, roll: 0.08 }, { x: 0, y: 1.772, z: 0.014, rx: 0.06, rz: 0.07, w: H }], n2, { capA: false });
}

// Tufts that stand off the shell of hair and break its outline: [length, lift, how many].
const TUFTS = { short: [0.026, 0.3, 1], quiff: [0.034, 0.36, 1], crop: [0.013, 0.35, 0.8], wavy: [0.034, 0.42, 1], curly: [0.022, 0.75, 1.3], bun: [0.034, 0.1, 0.5], long: [0.045, 0.12, 0.6], braid: [0.034, 0.1, 0.5], bob: [0.042, 0.14, 0.7] };
function locks(b, G, hairT, st, close, line) {
  const S = TUFTS[st], n = Math.round((close ? 44 : 150) * S[2]), rows = close ? 2 : 3; let h = 7;
  const rnd = () => { h = (h * 16807) % 2147483647; return h / 2147483647; };
  b.use('hair'); b.frac = 1;
  for (let i = 0; i < n; i++) {
    const yy = 1 - (1.25 * (i + 0.5)) / n, az = i * 2.39996, R = Math.sqrt(max(0, 1 - yy * yy)), tx = R * sin(az), tz = -R * cos(az); let bi = 0, bd = 9, bk = 0; // the grid point nearest an even spiral
    G.dir.forEach((D, r) => { const e = abs(D[0][1] - yy); if (e < bd) { bd = e; bi = r; } }); const row = G.dir[bi]; bd = 9;
    for (let k = 0; k < row.length; k++) { const e = (row[k][0] - tx) ** 2 + (row[k][2] - tz) ** 2; if (e < bd) { bd = e; bk = k; } }
    const d = row[bk], r = G.r[bi][bk], x = d[0] * r, y = HC[1] + d[1] * r, z = HC[2] + d[2] * r, t = hairT(x, y, z, abs(G.phi[bk])); if (y - line(abs(G.phi[bk])) < 0.006 || t <= 0.003) continue;
    const N = G.n[bi][bk], back = z < 0.03 ? 1 : 0.25, c = [(rnd() - 0.5) * 0.9 + x * 5, back === 1 ? 0.12 : -1, back], dt = c[0] * N[0] + c[1] * N[1] + c[2] * N[2], q = c.map((v, a) => v - dt * N[a]), l = hypot(...q) || 1, T = q.map((v) => v / l);
    const L = S[0] * (0.7 + 0.6 * rnd()), lift = S[1] * (0.6 + 0.8 * rnd()), W = [N[1] * T[2] - N[2] * T[1], N[2] * T[0] - N[0] * T[2], N[0] * T[1] - N[1] * T[0]], w0 = L * (0.17 + 0.1 * rnd()) + 0.002, sw = (rnd() - 0.5) * 0.35, at = [x, y, z].map((v, a) => v + N[a] * t * 0.8), R2 = [];
    for (let j = 0; j <= rows; j++) { const u = j / rows, off = L * lift * u * (1.25 - 0.6 * u), wd = w0 * (1 - u) ** 0.7 * (j ? 1 : 0.7) + 0.0003; R2.push([-1, 0, 1].map((s) => { const v = [0, 1, 2].map((a) => at[a] + T[a] * L * u + N[a] * (off + (s ? 0 : wd * 0.55)) + W[a] * (s * wd + sw * L * u * u)); return b.vert(...v, HEAD, [0, 1, 2].map((a) => N[a] + W[a] * s * 0.7 + T[a] * 0.25 * u)); })); }
    b.sheet(R2, false);
  }
  b.frac = 0;
}
function glasses(b, close) {
  b.use('belt'); const n = close ? 12 : 22, m = 4;
  for (const s of [1, -1]) {
    const rows = []; for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, row = []; for (let j = 0; j < m; j++) { const q = (j / m) * TAU, r = 1 + (0.0012 * cos(q)) / 0.017; row.push(b.vert(s * (0.0315 + sign(cos(a)) * abs(cos(a)) ** 0.8 * 0.0205 * r), 1.637 + sign(sin(a)) * abs(sin(a)) ** 0.8 * 0.0155 * r, -0.0935 + 0.0012 * sin(q) + max(0, cos(a)) * 0.007, HEAD)); } rows.push(row); } b.sheet(rows);
    b.ribbon([[s * 0.052, 1.641, -0.086, 0.0016, HEAD, 0, 1, 0], [s * 0.074, 1.642, -0.045, 0.0016, HEAD, 0, 1, 0], [s * 0.082, 1.644, 0.008, 0.0016, HEAD, 0, 1, 0]]);
  }
  b.ribbon([[-0.0115, 1.641, -0.0945, 0.0012, HEAD, 0, 1, 0], [0, 1.6425, -0.0975, 0.0012, HEAD, 0, 1, 0], [0.0115, 1.641, -0.0945, 0.0012, HEAD, 0, 1, 0]]);
}

// ---------- limbs ----------
function arm(b, s, o, low, close = false) {
  const U = s > 0 ? B.armR : B.armL, Fo = s > 0 ? B.foreR : B.foreL, Ha = s > 0 ? B.handR : B.handL, f = o.female ? 1 : 0, bulk = f ? 0.86 : 1, x = (v) => s * (v - f * 0.013), sl = o.sleeve;
  const R = [ // y, x, rx (across), rz (front to back), weights
    [1.447, 0.156, 0.02, 0.026, mix(B.chest, U, 0.4)], [1.433, 0.166, 0.036, 0.042, mix(B.chest, U, 0.55)], [1.4, 0.179, 0.045, 0.052, mix(B.chest, U, 0.85)], [1.36, 0.19, 0.0475, 0.0545, [[U, 1]]], [1.3, 0.199, 0.0445, 0.053, [[U, 1]]], [1.24, 0.207, 0.0415, 0.049, [[U, 1]]], [1.18, 0.212, 0.0385, 0.0435, mix(U, Fo, 0.2)], [1.14, 0.215, 0.0405, 0.0425, mix(U, Fo, 0.5)], [1.1, 0.218, 0.0445, 0.0455, mix(U, Fo, 0.8)], [1.05, 0.221, 0.0445, 0.0465, [[Fo, 1]]], [0.98, 0.223, 0.0385, 0.0415, [[Fo, 1]]], [0.92, 0.2245, 0.028, 0.0325, [[Fo, 0.9], [Ha, 0.1]]], [0.88, 0.225, 0.0225, 0.0285, mix(Fo, Ha, 0.7)],
  ];
  const cut = { cap: 4, half: 6, three: 9, full: 12, none: 0 }[sl] ?? 6, Z = (y) => 0.012 - (y < 1.14 ? (1.14 - y) * 0.05 : 0), seg = close ? 10 : low === 2 ? 8 : low ? 6 : 16;
  const ring = ([y, xx, rx, rz, w], add) => ({ x: x(xx), y, z: Z(y), rx: rx * bulk + add, rz: rz * bulk + add, w });
  if (low === true && cut < 12) b.use('skin').loft(R.filter((_, i) => i % 2 === 0).map((q) => ring(q, 0)), seg, { capA: false, capB: false });
  const bare = low === true ? [] : R.filter((_, i) => i >= (cut ? min(11, cut - 1) : 11) && (!low || close || i % 2 === 0 || i > 10)).map((q) => ring(q, 0)); // one skin from the sleeve to the knuckles
  if (cut && low === true) {
    const S = R.slice(0, cut + 1).map((q, i) => ring(q, sl === 'full' ? (i > 10 ? 0.009 : 0.008 + 0.003 * ss(3, 8, i)) : 0.005 + i * (f ? 0.0006 : 0.0011)));
    b.use('top');
    if (sl === 'full') { S[12] = { ...S[12], y: 0.892 }; if (!low && o.cuff) { b.loft([{ ...S[12], y: 0.925, rx: 0.036 * bulk, rz: 0.034 * bulk }, { ...S[12], y: 0.888, rx: 0.036 * bulk, rz: 0.034 * bulk }], seg, { capA: false, capB: false }); } }
    if (!low) S.push({ ...S[S.length - 1], y: S[S.length - 1].y + 0.004, rx: S[S.length - 1].rx - 0.006, rz: S[S.length - 1].rz - 0.006 }); // turned-in hem
    b.loft(low ? S.filter((_, i) => i < 2 || i % 2 === 0 || i === S.length - 1) : S, seg, { capB: false });
  }
  // Hand: palm with the heel of the thumb, four separate fingers on their own hinges, nails.
  const H = [[Ha, 1]], h = 1 - f * 0.12, P = (dx, y, z) => ({ x: x(0.226 - dx), y: 0.885 - (0.885 - y) * h, z: z * h });
  b.use('skin').loft([...(low === true ? [{ ...P(0, 0.9, 0), rx: 0.0245 * bulk, rz: 0.0235 * bulk, w: mix(Fo, Ha, 0.6) }] : bare), { ...P(0.001, 0.865, -0.004), rx: 0.0195 * h, rz: 0.0325 * h, w: H, e: 2.2 }, { ...P(0.003, 0.838, -0.004), rx: 0.0178 * h, rz: 0.0405 * h, w: H, e: 2.5 }, { ...P(0.004, 0.812, -0.003), rx: 0.0145 * h, rz: 0.0425 * h, w: H, e: 2.8 }, ...(low && !close ? [] : [{ ...P(0.0045, 0.8, -0.003), rx: 0.0105, rz: 0.041 * h, w: H, e: 2.8 }]), { ...P(0.005, 0.791, -0.003), rx: 0.0062, rz: 0.0375 * h, w: H, e: 2.8 }], low === true ? 7 : close ? 12 : low ? 8 : 22, { capA: false });
  if (low === true) { b.loft([{ ...P(0.006, 0.79, -0.004), rx: 0.011, rz: 0.034, w: H }, { ...P(0.026, 0.72, -0.004), rx: 0.009, rz: 0.028, w: H }], 5); return; }
  const G1 = s > 0 ? B.fingR : B.fingL, G2 = s > 0 ? B.tipR : B.tipL;
  for (let i = 0; i < 4; i++) {
    const F1 = i || s < 0 ? G1 : B.indR, F2 = i || s < 0 ? G2 : B.indTipR; // the trigger finger has its own hinges
    const z0 = -0.0345 + i * 0.0212, y0 = [0.8, 0.797, 0.799, 0.806][i], len = [0.075, 0.084, 0.078, 0.062][i], r = [0.0089, 0.0092, 0.0088, 0.0077][i], c = 0.3 + i * 0.1, q = (t) => P(0.004 + c * len * 0.5 * t * t, y0 - len * t, z0 + (i - 1.35) * 0.0065 * t);
    const rows = close ? [[-0.14, 0.95], [0.1, 1.06], [0.45, 1.03], [0.55, 1], [0.85, 0.9], [0.97, 0.66], [1.004, 0.2]] : low ? [[-0.1, 1], [0.48, 1], [0.8, 0.9], [1, 0.55]] : [[-0.16, 0.9], [0.02, 1.06], [0.24, 0.97], [0.45, 1.02], [0.52, 1.02], [0.66, 0.93], [0.76, 0.94], [0.9, 0.86], [0.96, 0.7], [0.99, 0.45], [1.004, 0.15]];
    b.use('skin').loft(rows.map(([t, k]) => ({ ...q(t), rx: r * k * 0.97, rz: r * k, w: t < 0 ? H : t < 0.1 ? mix(Ha, F1, 0.6) : t < 0.4 ? [[F1, 1]] : t < 0.5 ? mix(F1, F2, 0.35) : t < 0.6 ? mix(F1, F2, 0.75) : [[F2, 1]] })), close ? 6 : low ? 4 : 12);
    if (!low) { const j = q(0); b.use('skin').ball(j.x - s * 0.0012, j.y + 0.004, j.z, 0.0088, 0.017, r * 1.36, mix(Ha, F1, 0.5), 10, 7); } // knuckle: fills the bend of a closed hand
    if (!low) { const p = q(0.9); b.use('nail').ball(p.x + s * r * 0.66, p.y, p.z, 0.0024, 0.0058, r * 0.62, [[F2, 1]], 8, 5); }
  }
  const T = [[0.0, 0.874, -0.016, 0.012, 0.0135], [0.008, 0.85, -0.033, 0.0135, 0.0142], [0.015, 0.826, -0.047, 0.0112, 0.0112], [0.019, 0.81, -0.053, 0.0102, 0.0105], [0.0235, 0.79, -0.057, 0.0094, 0.0098], [0.0255, 0.78, -0.058, 0.0075, 0.0078], [0.0265, 0.775, -0.0585, 0.004, 0.0042]];
  b.use('skin').loft((low && !close ? [T[0], T[1], T[3], T[5]] : T).map(([dx, y, z, rx, rz]) => ({ ...P(dx, y, z), rx, rz, w: H })), close ? 7 : low ? 5 : 14);
  if (!low) { const p = P(0.0215, 0.788, -0.0655); b.use('nail').ball(p.x, p.y, p.z, 0.0055, 0.0066, 0.0024, H, 8, 5); }
}

function leg(b, s, o, low) {
  const T = s > 0 ? B.thighR : B.thighL, S = s > 0 ? B.shinR : B.shinL, Fo = s > 0 ? B.footR : B.footL, x = (v) => s * v, bulk = o.female ? 0.97 : 1, seg = low === 2 ? 9 : low ? 6 : 14;
  const R = [[0.95, 0.072, 0.072, mix(B.hips, T, 0.35)], [0.9, 0.082, 0.083, mix(B.hips, T, 0.6)], [0.83, 0.088, 0.085, mix(B.hips, T, 0.9)], [0.72, 0.093, 0.077, [[T, 1]]], [0.61, 0.097, 0.065, [[T, 1]]], [0.54, 0.099, 0.058, mix(T, S, 0.25)], [0.5, 0.1, 0.057, mix(T, S, 0.5)], [0.46, 0.1, 0.054, mix(T, S, 0.75)], [0.38, 0.101, 0.056, [[S, 1]]], [0.3, 0.102, 0.052, [[S, 1]]], [0.2, 0.102, 0.041, [[S, 1]]], [0.12, 0.102, 0.034, [[S, 0.9], [Fo, 0.1]]], [0.075, 0.102, 0.034, mix(S, Fo, 0.4)]];
  const cloth = !(o.sari || o.lungi), min_ = { trouser: [0.071, 0.06], slim: [0.055, 0.045], loose: [0.082, 0.05], wide: [0.08, 0.078] }[o.leg] || [0.07, 0.06];
  const ring = ([y, xx, r, w], c) => { const calf = 0.012 * ss(0.5, 0.36, y) * (1 - ss(0.3, 0.12, y)), rr = c ? max(r * bulk + 0.007, lerp(min_[1], min_[0], ss(0.1, 0.55, y))) : r * bulk; return { x: x(xx), y, z: y < 0.5 ? 0.008 : 0.002 * (1 - y), rx: rr * 0.97, rz: rr * 1.05, back: c ? 1 + calf * 6 : 1 + calf * 14, w }; };
  const sandal = o.foot === 'sandal' || !cloth;
  if (!cloth) b.use('skin').loft(R.slice(4).map((q) => ring(q, 0)), seg, { capA: false, capB: false });
  else { if (sandal) b.use('skin').loft(R.slice(10).map((q) => ring(q, 0)), seg, { capA: false, capB: false }); const Q = R.map((q) => ring(q, 1)); if (o.kurta && low !== true) for (let i = 0; i < 3; i++) { Q[i].rx *= 0.8; Q[i].rz *= 0.8; } // out of sight under the kurta
    if (o.leg === 'slim' || sandal) Q[12].y = 0.095; if (!low) Q.push({ ...Q[12], y: Q[12].y + 0.005, rx: Q[12].rx - 0.006, rz: Q[12].rz - 0.006 }); b.use('bottom').loft(low ? Q.filter((_, i) => [0, 2, 4, 6, 8, 10, 12].includes(i)) : Q, seg, { capA: false, capB: false }); }
  // Foot or shoe: slices from heel to toe over a separate sole.
  const F = [[Fo, 1]], N = low ? 6 : 12, k = o.female ? 0.9 : 1;
  const Zs = [[0.062, 0.02, 0.04], [0.052, 0.031, 0.075], [0.02, 0.035, 0.108], [-0.015, 0.035, 0.1], [-0.05, 0.039, 0.074], [-0.09, 0.0445, 0.054], [-0.125, 0.0435, 0.043], [-0.15, 0.034, 0.035], [-0.165, 0.014, 0.024]].filter((_, i) => !low || i % 2 === 0);
  const slice = (sole) => Zs.map(([z, w, h]) => { const row = []; for (let i = 0; i < N; i++) { const a = (i / N) * TAU, c = cos(a), q = sin(a), W = (w * (sandal ? 0.92 : 1) + (sole ? (sandal ? 0.0085 : 0.0045) : 0)) * k, up = sole ? (sandal ? 0.02 : 0.018) + (z > 0.01 ? 0.006 : 0) : h * (sandal ? 0.86 : 1); row.push(b.vert(x(0.103 - z * 0.1) + sign(c) * abs(c) ** 0.8 * W, q > 0 ? 0.013 + (up - 0.013) * q ** 0.85 : sole ? 0 : 0.008, (z + (sole ? sign(z) * 0.003 : 0)) * k, !sole && h > 0.09 && q > 0.7 ? mix(Fo, S, 0.3) : F)); } return row; });
  b.use(sandal ? 'skin' : 'shoe').sheet(slice(false)); b.use('sole').sheet(slice(true));
  // Chappals: a broad band over the foot and a second one behind it.
  if (sandal && low !== true) for (const [z0, h0, hw] of [[-0.088, 0.05, 0.026], [-0.032, 0.082, 0.011]]) b.use('shoe').ribbon([-1, -0.7, -0.3, 0.3, 0.7, 1].map((u) => [x(0.103 - z0 * 0.1) + u * (z0 < -0.05 ? 0.0475 : 0.042) * k, 0.012 + h0 * (1 - u * u) ** 0.5, z0 * k, hw, F, 0, -0.45, 1]));
  if (sandal && !low) b.use('shoe').ribbon([-1, -0.7, -0.3, 0.3, 0.7, 1].map((u) => [x(0.111) + u * 0.046 * k, 0.014 + 0.05 * (1 - u * u) ** 0.5, -0.082, 0.014, F, 0, -0.45, 1]));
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
// The near builds: one surface for torso and sleeves (garment.js).
const fields = new Map();
const field = (o, kind = 'top') => { const m = fields.get(o) || fields.set(o, {}).get(o); return (m[kind] ||= garmentField(o, kind)); };
const meshes = new Map(); // outfits that differ only in hair or trousers share the work
function garment(b, slot, o, kind, h, keep) {
  const key = [kind, h, o.sleeve, o.tuck, o.belly, o.female, o.kurta, o.jacket, o.sari, o.cuff, o.crop, !!(o.collar || o.mandarin)].join();
  let m = meshes.get(key);
  if (!m) { m = { v: [], t: [] }; meshGarment(field(o, kind), h, (...q) => m.v.push(q) - 1, (p, q, r) => m.t.push(p, q, r), keep); meshes.set(key, m); }
  b.use(slot); const at = b.p.length / 3; for (const [x, y, z, nx, ny, nz, w, arm] of m.v) { b.frac = arm; b.vert(x, y, z, w, [nx, ny, nz]); } b.frac = 0; /* frac: how much of a sleeve this is */ for (const i of m.t) b.idx.push(at + i);
}
// Sari end: signed distance inside the band that crosses the chest, goes over the left shoulder
// and falls down the back. detail.js trims to the same band.
const pallu = (x, y, z) => { const t = clamp01((y - 1) / 0.47), a = lerp(0.1, 0.055, t) - abs((x - 0.135) * 0.894 + (y - 1) * 0.447), c = 0.066 - abs(x + 0.098); return lerp(a, c, ss(-0.02, 0.04, z)); };
function torso(b, o, low) {
  const cols = low === 2 ? 18 : low ? 10 : 28, sl = o.sleeve === 'none' ? 'white' : 'top', long = o.kurta;
  const upY = low ? [1.2, 1.32, 1.41, 1.45, 1.485] : [1.15, 1.2, 1.25, 1.29, 1.33, 1.37, 1.4, 1.425, 1.445, 1.46, 1.474, 1.486, 1.494];
  const mid = low === 2, H = mid ? 0.036 : 0.019;
  if (!o.lungi && !(o.kurta && low !== true)) b.use('bottom'), put(b, slices(o, (low ? [0.84, 0.92, 1.06] : [0.835, 0.87, 0.91, 0.95, 0.99, 1.03, 1.06]).filter((y) => o.tuck || y < (o.kurta ? 0.9 : o.crop ? 1 : 0.93)), cols, o.tuck ? 0.006 : 0.002));
  if (low !== true) {
    if (o.sari) b.use('skin'), put(b, slices(o, range(1.02, 1.22, 4), cols, 0));
    if (o.sleeve === 'none') garment(b, 'skin', o, 'skin', H);
    garment(b, sl, o, 'top', H);
    if (o.sari) garment(b, 'pallu', o, 'pallu', H, ([x, y, z]) => pallu(x, y, z) > -0.02 && x > -0.165);
    if (o.tuck && !mid) { b.use('belt'); put(b, slices(o, [1.012, 1.017, 1.045, 1.05], cols, 0.0135).map((r, i) => (i === 0 || i === 3 ? r.map(([x, y, z]) => [x * 0.96, y, AX + (z - AX) * 0.96]) : r))); b.use('accent').ball(0, 1.031, frontZ(o, 0, 1.031) - 0.014, 0.019, 0.014, 0.004, [[B.hips, 0.6], [B.spine, 0.4]], 4, 4); }
  } else {
  b.use(sl);
  if (o.sari) { b.use('skin'); put(b, slices(o, range(1.02, 1.22, low ? 1 : 4), cols, 0)); b.use('top'); put(b, slices(o, [1.17, ...upY.filter((y) => y > 1.19)], cols, 0.005)); }
  else if (o.tuck) {
    put(b, slices(o, [1.035, ...(low ? [] : [1.05, 1.08, 1.115]), ...upY], cols, 0.009, 0.9));
    if (!low) { b.use('belt'); put(b, slices(o, [1.018, 1.022, 1.05, 1.054], cols, 0.0135).map((r, i) => (i === 0 || i === 3 ? r.map(([x, y, z]) => [x * 0.97, y, AX + (z - AX) * 0.97]) : r))); b.use('accent').ball(0, 1.036, frontZ(o, 0, 1.036) - 0.014, 0.019, 0.014, 0.004, [[B.hips, 0.6], [B.spine, 0.4]], 4, 4); }
  } else { const hem = long ? 0.9 : o.crop ? 0.95 : 0.85; put(b, slices(o, [...(low ? [hem, 1.02] : [hem + 0.003, ...range(hem, 1.1, 6)]), ...upY], cols, o.female ? 0.009 : 0.011, o.female ? 0.95 : 1.0).map((r, i) => (!low && i === 0 ? r.map(([x, y, z]) => [x * 0.97, y, AX + (z - AX) * 0.97]) : r)), (y, x) => { const w = torsoW(y, x); return y < 0.95 ? [[B.hips, 0.75], [x > 0 ? B.thighR : B.thighL, 0.25]] : w; }); }
  }
  if (low === true) return;
  // Collars.
  const N = (t) => mix(B.chest, B.neck, t), g = o.female ? 0.9 : 1;
  if (o.collar) b.use(sl).loft([{ x: 0, y: 1.468, z: 0.016, rx: 0.07 * g, rz: 0.064 * g, w: N(0.5), tilt: 0.3 }, { x: 0, y: 1.507, z: 0.016, rx: 0.0615 * g, rz: 0.06 * g, w: N(0.65), tilt: 0.35 }, { x: 0, y: 1.51, z: 0.016, rx: 0.0655 * g, rz: 0.064 * g, w: N(0.65), tilt: 0.35 }, { x: 0, y: 1.476, z: 0.014, rx: 0.081 * g, rz: 0.079 * g, w: N(0.45), tilt: 0.45 }], 24, { capA: false, capB: false, a0: -PI / 2 + 0.16, a1: 1.5 * PI - 0.16 });
  else if (o.mandarin) b.use(sl).loft([{ x: 0, y: 1.466, z: 0.016, rx: 0.07 * g, rz: 0.064 * g, w: N(0.5), tilt: 0.25 }, { x: 0, y: 1.502, z: 0.016, rx: 0.061 * g, rz: 0.06 * g, w: N(0.65), tilt: 0.3 }, { x: 0, y: 1.5, z: 0.016, rx: 0.056 * g, rz: 0.056 * g, w: N(0.65), tilt: 0.3 }], 20, { capA: false, capB: false, a0: -PI / 2 + 0.1, a1: 1.5 * PI - 0.1 });
  else if (!o.sari && !(o.female && low !== true) && !o.jacket) b.use(sl).loft([{ x: 0, y: 1.476, z: 0.012, rx: 0.074 * g, rz: 0.066 * g, w: N(0.4), tilt: 0.35 }, { x: 0, y: 1.487, z: 0.012, rx: 0.069 * g, rz: 0.062 * g, w: N(0.5), tilt: 0.35 }, { x: 0, y: 1.483, z: 0.012, rx: 0.062 * g, rz: 0.056 * g, w: N(0.5), tilt: 0.35 }], 20, { capA: false, capB: false });
}
// Front or back surface of the clothed torso at (x, y).
function clothZ(o, x, y, back) {
  const F = field(o); let z = back ? 0.3 : -0.3;
  for (let i = 0; i < 40; i++) { const d = F.torsoD(x, y, z); if (d < 0.0005) break; z += (back ? -1 : 1) * max(d * 0.8, 0.0004); if (back ? z < 0 : z > 0.02) break; }
  return z;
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
  kurta: { sleeve: 'full', leg: 'loose', hair: 'crop', kurta: 1, beard: 1.6, cap: 'topi', mandarin: 1, foot: 'plain' }, kurtaB: { sleeve: 'full', leg: 'loose', hair: 'short', kurta: 1, moustache: 1, mandarin: 1, foot: 'sandal' },
  sari: { female: 1, sleeve: 'cap', sari: 1, hair: 'bun' }, sariB: { female: 1, sleeve: 'half', sari: 1, hair: 'braid' }, salwar: { female: 1, sleeve: 'three', leg: 'loose', kurta: 1, hair: 'braid', dupatta: 1, foot: 'sandal' }, jeansW: { female: 1, sleeve: 'cap', leg: 'slim', hair: 'long', foot: 'trainer' }, officeW: { female: 1, sleeve: 'three', leg: 'slim', hair: 'long', tuck: 1, collar: 1, foot: 'plain' },
  police: { sleeve: 'half', leg: 'trouser', hair: 'crop', tuck: 1, moustache: 1, cap: 'police', police: 1, collar: 1, foot: 'plain', belly: 0.12 },
  policeB: { sleeve: 'full', cuff: 1, leg: 'trouser', hair: 'short', tuck: 1, cap: 'beret', police: 1, collar: 1, foot: 'plain' }, policeC: { sleeve: 'half', leg: 'trouser', hair: 'crop', tuck: 1, moustache: 1, bigMoustache: 1, cap: 'police', police: 2, collar: 1, foot: 'plain', belly: 0.45 }, policeW: { female: 1, sleeve: 'half', leg: 'trouser', hair: 'bun', tuck: 1, cap: 'beret', police: 1, collar: 1, foot: 'plain' },
  shirtTurban: { sleeve: 'half', leg: 'trouser', hair: 'crop', cap: 'turban', beard: 1.7, collar: 1, belly: 0.2 }, shirtBald: { sleeve: 'half', leg: 'trouser', hair: 'none', moustache: 1, collar: 1, belly: 0.45, glasses: 1, foot: 'sandal' }, teeCurl: { sleeve: 'cap', leg: 'slim', hair: 'curly', beard: 0.35, foot: 'trainer' },
  salwarScarf: { female: 1, sleeve: 'three', leg: 'loose', kurta: 1, hair: 'none', scarf: 1, foot: 'sandal' }, jeansBob: { female: 1, sleeve: 'cap', leg: 'slim', hair: 'bob', glasses: 1, foot: 'trainer' },
  vendor: { sleeve: 'cap', leg: 'trouser', hair: 'crop', moustache: 1, cap: 'gamcha', belly: 0.25, foot: 'sandal' }, vendorB: { sleeve: 'none', lungi: 1, hair: 'crop', beard: 0.8, belly: 0.15 },
  cricket: { sleeve: 'half', leg: 'trouser', hair: 'crop', cap: 'cricket', collar: 1, foot: 'trainer' }, thug: { sleeve: 'cap', leg: 'slim', hair: 'crop', beard: 1.2, foot: 'trainer' }, hero: { sleeve: 'full', leg: 'slim', hair: 'quiff', beard: 0.45, jacket: 1, foot: 'trainer' },
};
export const OUTFITS = Object.keys(OUT);
export const outfitInfo = (name) => OUT[name] || OUT.shirt;

// `low`: false for close up, 3 for talking distance (the full face on the middle body), 2 for the middle distance, true for the instanced crowd.
export function outfitData(name, low = false) {
  const o = typeof name === 'string' ? outfitInfo(name) : name, b = new SkinBuilder(), n = low === 2 || low === 3 ? 16 : low ? 9 : 28;
  head(b, o, low); const close = low === 3; if (close) low = 2; torso(b, o, low);
  for (const s of [1, -1]) { arm(b, s, o, low, close); leg(b, s, o, low); }
  const cw = [[B.chest, 1]], fz = (x, y, e) => clothZ(o, x, y, false) - e + 0.009, bz = (x, y, e) => clothZ(o, x, y, true) + e - 0.009;
  if (o.kurta && low === true) skirt(b, 'top', [[0.935, 0.176, 0.128, 0.01], [0.9, 0.183, 0.135, 0.01], [0.8, 0.195, 0.144, 0.01], [0.7, 0.204, 0.15, 0.01], [0.6, 0.212, 0.156, 0.01], [0.55, 0.214, 0.158, 0.01]], n);
  if (o.kurta && low !== true && !o.female) b.use('accent').ribbon([1.45, 1.4, 1.34, 1.28, 1.24].map((y) => [0, y, fz(0, y, 0.0165), 0.011, cw]));
  if (o.lungi) skirt(b, 'bottom', [[1.045, 0.142, 0.106, 0.01], [1.03, 0.15, 0.114, 0.01], [0.93, 0.176, 0.13, 0.01], [0.8, 0.183, 0.135, 0.01], [0.6, 0.185, 0.137, 0.01], [0.4, 0.182, 0.135, 0.01], [0.17, 0.178, 0.134, 0.01]], n);
  if (o.sari) {
    skirt(b, 'bottom', [[1.045, 0.127, 0.094, 0.01], [1.03, 0.138, 0.106, 0.01], [0.93, 0.18, 0.13, 0.012], [0.8, 0.186, 0.138, 0.012], [0.65, 0.183, 0.138, 0.01], [0.5, 0.182, 0.14, 0.006], [0.35, 0.187, 0.148, 0.002], [0.2, 0.194, 0.16, -0.003], [0.09, 0.2, 0.168, -0.006]], low === 2 ? 20 : low ? 10 : 36);
    skirt(b, 'accent', [[0.09, 0.2, 0.168, -0.006], [0.035, 0.203, 0.172, -0.006]], low === 2 ? 20 : low ? 10 : 36);
    if (low !== true) { b.frac = 1; skirt(b, 'pallu', [[1.06, 0.153, 0.122, 0.01], [1.03, 0.158, 0.126, 0.01], [0.93, 0.196, 0.146, 0.012], [0.8, 0.202, 0.154, 0.012], [0.62, 0.199, 0.154, 0.01]], low ? 24 : 40); b.frac = 0; }
  }
  if (o.dupatta && low !== true) for (const s of [1, -1]) { const F = (x, y, hw, w = cw) => [s * x, y, fz(x, y, 0.017), hw, w]; b.use('accent').ribbon([[s * 0.075, 1.2, bz(0.075, 1.2, 0.014), 0.034, cw], [s * 0.075, 1.36, bz(0.075, 1.36, 0.014), 0.034, cw], [s * 0.08, 1.45, 0.075, 0.034, cw], [s * 0.084, 1.492, 0.02, 0.032, cw], [s * 0.084, 1.475, -0.03, 0.032, cw], F(0.082, 1.41, 0.034), F(0.076, 1.32, 0.036), F(0.072, 1.2, 0.038, mix(B.chest, B.spine, 0.5)), F(0.072, 1.07, 0.04, mix(B.spine, B.hips, 0.5)), F(0.074, 0.94, 0.042, [[B.hips, 1]]), [s * 0.078, 0.8, -0.15, 0.044, mix(B.hips, s > 0 ? B.thighR : B.thighL, 0.7)]]); }
  if (o.tie && low !== true) b.use('accent').ribbon([[1.468, 0.013, 0.004], [1.45, 0.011, 0.014], [1.4, 0.016, 0.013], [1.25, 0.024, 0.013], [1.12, 0.029, 0.013], [1.075, 0.004, 0.013]].map(([y, w, e]) => [0, y, y > 1.46 ? -0.062 : fz(0, y, e), w, spineW(y)]));
  if (o.police && low !== true) {
    for (const s of [1, -1]) { b.use('belt').ribbon([[s * 0.075, 1.489, 0.014, 0.018, cw, 0, 0, 1], [s * 0.12, 1.474, 0.014, 0.018, cw, 0, 0, 1], [s * 0.165, 1.462, 0.014, 0.018, mix(B.chest, s > 0 ? B.armR : B.armL, 0.4), 0, 0, 1]], 'accent'); }
    b.use('accent').ball(0.075, 1.36, fz(0.075, 1.36, 0.012), 0.017, 0.02, 0.004, cw, 8, 5); b.use('white').ribbon([[-0.075, 1.375, fz(-0.075, 1.375, 0.0125), 0.026, cw], [-0.075, 1.362, fz(-0.075, 1.362, 0.0125), 0.026, cw]]);
    if (o.police > 1) { // an officer: stars on the shoulders, medal ribbons, a whistle cord
      for (const s of [1, -1]) for (const [x, y] of [[0.1, 1.487], [0.125, 1.478], [0.15, 1.472]]) b.use('accent').ball(s * x, y, 0.014, 0.0075, 0.003, 0.0075, cw, 5, 3);
      for (const [y, c] of [[1.4, 'accent'], [1.392, 'cap'], [1.384, 'white']]) b.use(c).ribbon([[0.05, y, fz(0.05, y, 0.0125), 0.0038, cw, 0, 1, 0], [0.1, y, fz(0.1, y, 0.0125), 0.0038, cw, 0, 1, 0]]);
      b.use('white').ribbon([[-0.05, 1.46, fz(-0.05, 1.46, 0.013), 0.003, cw], [-0.095, 1.4, fz(-0.095, 1.4, 0.0135), 0.003, cw], [-0.075, 1.365, fz(-0.075, 1.365, 0.0145), 0.003, cw]]);
    }
    b.use('belt').ball(0.178, 0.955, 0.0, 0.022, 0.07, 0.04, mix(B.hips, B.thighR, 0.4), 8, 6);
    b.ribbon([[0.13, 1.45, -0.045, 0.012, cw], [0.09, 1.36, fz(0.09, 1.36, 0.0135), 0.012, cw], [0.0, 1.22, fz(0, 1.22, 0.0135), 0.012, spineW(1.22)], [-0.09, 1.08, fz(-0.09, 1.08, 0.0135), 0.012, spineW(1.08)], [-0.115, 1.04, fz(-0.115, 1.04, 0.0135), 0.012, spineW(1.04)]].map((q) => [...q, 0.8, 0.6, 0]));
  }
  if (o.jacket && low !== true) b.use('top').loft([{ x: 0, y: 1.462, z: 0.012, rx: 0.076, rz: 0.07, w: mix(B.chest, B.neck, 0.4), tilt: 0.3 }, { x: 0, y: 1.512, z: 0.016, rx: 0.067, rz: 0.066, w: mix(B.chest, B.neck, 0.6), tilt: 0.38 }, { x: 0, y: 1.515, z: 0.016, rx: 0.062, rz: 0.061, w: mix(B.chest, B.neck, 0.6), tilt: 0.38 }, { x: 0, y: 1.47, z: 0.014, rx: 0.063, rz: 0.058, w: mix(B.chest, B.neck, 0.5), tilt: 0.3 }], low ? 12 : 28, { capA: false, capB: false, a0: -PI / 2 + 0.42, a1: 1.5 * PI - 0.42 }); // stand-up collar
  const g = b.build();
  g.female = !!o.female;
  return g;
}

// A rider's open-face helmet, on the head bone, as arrays like the bodies'.
export function helmetData() {
  const b = new SkinBuilder(), cut = 0.86, open = { capA: false, capB: false, a0: -PI / 2 + cut, a1: 1.5 * PI - cut }, R = (y, rx, rz, z = 0.012, tilt = 0) => ({ x: 0, y, z, rx, rz, w: HEAD, tilt });
  b.use('cap').loft([R(1.575, 0.1, 0.105, 0.03), R(1.585, 0.112, 0.122, 0.024), R(1.64, 0.1175, 0.133, 0.016), R(1.7, 0.1165, 0.135)], 30, open);
  b.loft([R(1.7, 0.1165, 0.135), R(1.74, 0.11, 0.129), R(1.775, 0.095, 0.113), R(1.802, 0.07, 0.085), R(1.818, 0.038, 0.047), R(1.823, 0.012, 0.015)], 30, { capA: false });
  b.use('belt').loft([R(1.692, 0.119, 0.138), R(1.704, 0.1195, 0.1385), R(1.712, 0.1175, 0.1365)], 30, { capA: false, capB: false }); // edge band
  b.loft([R(1.572, 0.101, 0.106, 0.03), R(1.583, 0.114, 0.124, 0.024), R(1.592, 0.1145, 0.1255, 0.023)], 30, open);
  b.loft([R(1.703, 0.1, 0.092, -0.052, 0.3), R(1.709, 0.099, 0.091, -0.052, 0.3)], 24, { a0: PI + 0.25, a1: TAU - 0.25 }); // peak
  b.loft([R(1.575, 0.092, 0.03, 0.005), R(1.53, 0.06, 0.028, -0.03), R(1.518, 0.03, 0.026, -0.045)].map((q) => ({ ...q })), 14, { capA: false, capB: false, a0: PI + 0.1, a1: TAU - 0.1 }); // strap
  return b.build();
}

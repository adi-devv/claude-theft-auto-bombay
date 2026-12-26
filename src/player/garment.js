// Upper garments (and bare arms) as one seamless surface: a signed distance field of the torso
// and sleeves, meshed with surface nets while the arms are held out, then folded back to the
// bind pose through the inverse of the skinning, so a raised arm shows the shape as modelled.
import { torsoSDF, B, ss, track, smin, smax, hypot } from './field.js';

const SPREAD = 0.5, C = Math.cos(SPREAD), S = Math.sin(SPREAD), JX = 0.185, JY = 1.425;
const { abs, max, min, sin } = Math;
// Arm along the bind pose: height → centre x, radius across, radius front to back.
const AX = [0.86, 0.2255, 0.9, 0.2245, 1.0, 0.221, 1.14, 0.215, 1.3, 0.199, 1.425, 0.18];
const ARX = [0.86, 0.0255, 0.92, 0.0275, 0.98, 0.036, 1.06, 0.0425, 1.14, 0.0395, 1.24, 0.0425, 1.36, 0.0465, 1.425, 0.041];
const ARZ = [0.86, 0.0215, 0.92, 0.0255, 0.98, 0.034, 1.06, 0.0415, 1.14, 0.0405, 1.24, 0.049, 1.36, 0.0545, 1.425, 0.051];
const SLEEVE = { cap: 1.27, half: 1.175, three: 1.02, full: 0.893, none: 9 };

// kind: 'top' the garment, 'skin' bare torso and arms, 'pallu' a sari's end over the blouse.
export function garmentField(o, kind = 'top') {
  const f = o.female ? 1 : 0, skin = kind === 'skin', bulk = f ? 0.82 : 1, jacket = !!o.jacket;
  const ease = skin ? 0 : kind === 'pallu' ? 0.016 : o.sari ? 0.005 : jacket ? 0.015 : f ? 0.009 : 0.011;
  const cut = skin ? 0.88 : SLEEVE[o.sleeve] ?? 1.175, arms = cut < 2;
  const hem = skin ? 1.25 : o.sari ? (kind === 'pallu' ? 1.036 : 1.165) : o.tuck ? 1.032 : o.kurta ? 0.56 : o.crop ? 0.95 : jacket ? 0.9 : 0.862;
  const hang = !skin && !o.sari;
  const cx = hang && (o.tuck ? [1.03, 0.137 - f * 0.012, 1.075, 0.153 - f * 0.018, 1.2, 0.156 - f * 0.014] : o.kurta ? [0.56, 0.206 - f * 0.012, 0.9, 0.188 - f * 0.006, 1.05, 0.166 - f * 0.018, 1.2, 0.158 - f * 0.015] : jacket ? [0.9, 0.156, 0.945, 0.17, 1.2, 0.165] : f ? [0.86, 0.168, 1.05, 0.142, 1.2, 0.142] : [0.86, 0.168, 1.05, 0.163, 1.2, 0.16]);
  const cz = hang && (o.tuck ? [1.03, 0.1, 1.075, 0.113, 1.2, 0.113] : o.kurta ? [0.56, 0.158, 0.9, 0.142, 1.05, 0.12 - f * 0.012, 1.2, 0.116 - f * 0.01] : jacket ? [0.9, 0.114, 0.945, 0.13, 1.2, 0.123] : f ? [0.86, 0.12, 1.05, 0.1, 1.2, 0.106] : [0.86, 0.124, 1.05, 0.118, 1.2, 0.118]);
  const armD = (qx, qy, qz) => { // tube along the bound arm, rounded over the shoulder
    const y = max(cut - 0.03, min(1.425, qy));
    const slack = skin ? 0 : o.sleeve === 'full' ? 0.009 + 0.004 * ss(0.92, 1.0, y) - (o.cuff || jacket ? 0.004 * ss(0.945, 0.925, y) : 0) : 0.006 + 0.011 * ss(1.4, cut, y) * (f ? 0.5 : 1);
    const rx = track(y, ARX) * bulk + slack + (jacket ? 0.004 : 0), rz = track(y, ARZ) * bulk + slack + (jacket ? 0.004 : 0);
    const dx = qx - track(y, AX) + f * 0.013, dz = qz - 0.012 + (y < 1.14 ? (1.14 - y) * 0.05 : 0);
    let d = (hypot(dx / rx, dz / rz, max(0, qy - 1.42) / 0.036) - 1) * min(rx, rz);
    if (!skin && y < 1.3) { const j = Math.exp(-(((y - 1.13) / 0.05) ** 2)); d += 0.0022 * j * sin(y * 150 + qz * 40) + 0.0014 * sin(y * 70 + dz * 45 + 1); }
    return smax(d, cut - qy, 0.007);
  };
  const torsoD = (x, y, z) => {
    let d = torsoSDF(x, y, z, o) - ease;
    if (hang) {
      const rx = track(y, cx), rz = track(y, cz), zc = z - 0.012, fold = y < 1.25 ? (o.tuck ? 0.0025 : 0.004) * ss(1.25, 1.0, y) * sin(Math.atan2(abs(x), zc) * 6 + y * 7 + 1) : 0;
      d = smin(d, smax((hypot(x / rx, zc / rz) - 1) * min(rx, rz) + fold, y - 1.31, 0.09), 0.05);
      if (o.tuck) d += 0.0016 * sin(y * 120 + abs(x) * 25) * ss(1.17, 1.07, y);
    }
    d = smax(d, hem - y, skin ? 0.002 : 0.008);
    if (skin) d = smax(d, y - 1.46, 0.03);
    else if (kind !== 'pallu') { // neck opening
      const v = o.sari ? 0.03 : o.collar || o.mandarin ? 0 : f ? 0.022 : 0.006, w = 0.064 - f * 0.005;
      d = smax(d, -((hypot(x / (w + v * 0.55), (y - 1.51) / (0.05 + v * 1.5), (z - 0.004 + v * 0.4) / (w + 0.004 + v * 0.5)) - 1) * 0.05), 0.006);
      if (!arms) d = smax(d, -(hypot((abs(x) - 0.205) / 0.075, (y - 1.37) / 0.1, (z - 0.01) / 0.12) - 1) * 0.075, 0.008);
    }
    return d;
  };
  const k = skin ? 0.05 : 0.036;
  const spread = (x, y) => { const px = x - JX, py = y - JY; return [JX + px * C + py * S, JY - px * S + py * C]; }; // arms-out point → bound arm
  const at = (x, y, z) => { const t = torsoD(x, y, z); if (!arms) return t; const q = spread(abs(x), y); return smin(t, armD(q[0], q[1], z), k); };
  return { at, torsoD, armD, spread, arms, hem, cut, top: 1.53, long: !!o.kurta && !skin };
}

const spineW = (y) => (y < 1.0 ? [[B.hips, 1]] : y < 1.12 ? [[B.hips, 1 - ss(1.0, 1.12, y)], [B.spine, ss(1.0, 1.12, y)]] : y < 1.28 ? [[B.spine, 1 - ss(1.12, 1.28, y)], [B.chest, ss(1.12, 1.28, y)]] : y < 1.44 ? [[B.chest, 1]] : [[B.chest, 1 - 0.55 * ss(1.44, 1.51, y)], [B.neck, 0.55 * ss(1.44, 1.51, y)]]);

const MIRROR = { [B.armR]: B.armL, [B.foreR]: B.foreL, [B.handR]: B.handL, [B.thighR]: B.thighL };
const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
// Naive surface nets over the field; emit(x, y, z, nx, ny, nz, weights) returns a vertex index.
export function meshGarment(F, h, emit, tri, keep = null) {
  const nx = Math.ceil((F.arms ? 0.66 : 0.26) / h) * 2 + 1, mid = (nx - 1) / 2, x0 = -mid * h, y0 = F.hem - 2.3 * h, ny = Math.ceil((F.top - y0) / h) + 2, z0 = -0.26, nz = Math.ceil(0.5 / h) + 1;
  const val = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k), at = (i, j, k) => F.at(x0 + i * h, y0 + j * h, z0 + k * h);
  const N = 3, far = h * N * 1.9 + 0.02;
  for (let k = 0; k < nz; k += N) for (let j = 0; j < ny; j += N) for (let i = mid; i < nx; i += N) { // blocks near the surface, right half
    const d = at(min(nx - 1, i + 1), j + 1, k + 1), out = abs(d) > far;
    for (let c = k; c < min(nz, k + N); c++) for (let b = j; b < min(ny, j + N); b++) for (let a = i; a < min(nx, i + N); a++) val[id(a, b, c)] = out ? d : at(a, b, c);
  }
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < mid; i++) val[id(i, j, k)] = val[id(nx - 1 - i, j, k)];
  const vid = new Int32Array(nx * ny * nz).fill(-1), c = new Float32Array(8), pos = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = mid; i < nx - 1; i++) {
    let m = 0; for (let q = 0; q < 8; q++) { c[q] = val[id(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]; if (c[q] < 0) m++; }
    if (m === 0 || m === 8) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [p, q] of E) { if (c[p] < 0 === c[q] < 0) continue; const t = c[p] / (c[p] - c[q]); sx += (p & 1) + ((q & 1) - (p & 1)) * t; sy += ((p >> 1) & 1) + (((q >> 1) & 1) - ((p >> 1) & 1)) * t; sz += (p >> 2) + ((q >> 2) - (p >> 2)) * t; n++; }
    let x = x0 + (i + sx / n) * h, y = y0 + (j + sy / n) * h, z = z0 + (k + sz / n) * h;
    // One step on to the surface along the cell's own gradient, then a true gradient there.
    let gx = c[1] + c[3] + c[5] + c[7] - c[0] - c[2] - c[4] - c[6], gy = c[2] + c[3] + c[6] + c[7] - c[0] - c[1] - c[4] - c[5], gz = c[4] + c[5] + c[6] + c[7] - c[0] - c[1] - c[2] - c[3], l = hypot(gx, gy, gz) || 1;
    const e = 0.005, s = max(-h * 0.5, min(h * 0.5, F.at(x, y, z))); x -= (gx / l) * s; y -= (gy / l) * s; z -= (gz / l) * s;
    const d = F.at(x, y, z); gx = F.at(x + e, y, z) - d; gy = F.at(x, y + e, z) - d; gz = F.at(x, y, z + e) - d; l = hypot(gx, gy, gz) || 1;
    const V = place(F, x, y, z, gx / l, gy / l, gz / l), M = V.slice(); M[0] = -M[0]; M[3] = -M[3]; M[6] = V[6].map(([b, w]) => [MIRROR[b] ?? b, w]); // the field is symmetrical
    vid[id(i, j, k)] = pos.length; pos.push(V); vid[id(nx - 2 - i, j, k)] = pos.length; pos.push(M);
  }
  const used = new Int32Array(pos.length).fill(-1), v = (q) => (used[q] >= 0 ? used[q] : (used[q] = emit(...pos[q])));
  const quad = (a, b, p, d, flip) => {
    if (a < 0 || b < 0 || p < 0 || d < 0 || (keep && !keep(pos[a]) && !keep(pos[b]) && !keep(pos[p]) && !keep(pos[d]))) return;
    const A = v(a), Q = v(b), R = v(p), D = v(d);
    if (flip) { tri(A, R, Q); tri(A, D, R); } else { tri(A, Q, R); tri(A, R, D); }
  };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = val[id(i, j, k)] < 0;
    if (s !== val[id(i + 1, j, k)] < 0) quad(vid[id(i, j - 1, k - 1)], vid[id(i, j, k - 1)], vid[id(i, j, k)], vid[id(i, j - 1, k)], !s);
    if (s !== val[id(i, j + 1, k)] < 0) quad(vid[id(i - 1, j, k - 1)], vid[id(i - 1, j, k)], vid[id(i, j, k)], vid[id(i, j, k - 1)], !s);
    if (s !== val[id(i, j, k + 1)] < 0) quad(vid[id(i - 1, j - 1, k)], vid[id(i, j - 1, k)], vid[id(i, j, k)], vid[id(i - 1, j, k)], !s);
  }
}

// Weights at an arms-out point, and that point taken back to the bind pose.
function place(F, x, y, z, nx, ny, nz) {
  const s = x < 0 ? -1 : 1, a = abs(x);
  let w = 0, qy = y;
  if (F.arms) { const q = F.spread(a, y); qy = q[1]; w = ss(-0.032, 0.032, F.torsoD(x, y, z) - F.armD(q[0], q[1], z)) * ss(0.07, 0.13, a); }
  const W = [], hem = F.long ? 0 : y < 0.97 ? 0.3 * ss(0.97, 0.88, y) * ss(0, 0.06, a) * (1 - w) : 0;
  if (F.long && y < 1.0 && w < 0.5) { // a long skirt follows the nearer thigh, then the shin
    const r = min(1, max(0, 0.5 + x / 0.2)), q = 0.85 * ss(0.95, 0.76, y), k = 0.75 * min(1, max(0, (0.56 - y) / 0.2)); w = 0;
    W.push([B.hips, 1 - q + 1e-4], [B.thighR, q * r], [B.thighL, q * (1 - r)]); if (k > 0) W.push([x > 0 ? B.shinR : B.shinL, q * k]);
  } else for (const [b, v] of spineW(y)) W.push([b, max(0, v * (1 - w - hem))]);
  if (hem > 0) W.push([s > 0 ? B.thighR : B.thighL, hem]);
  if (w > 0) {
    const U = s > 0 ? B.armR : B.armL, Fo = s > 0 ? B.foreR : B.foreL, H = s > 0 ? B.handR : B.handL, e = ss(1.2, 1.08, qy), wr = ss(0.92, 0.87, qy) * 0.7;
    W.push([U, w * (1 - e)]); if (e > 0) W.push([Fo, w * e * (1 - wr)]); if (wr > 0) W.push([H, w * e * wr]);
    // Undo the blend of "rotated about the shoulder" and "stayed put" for this weight.
    const m = 1 - w + w * C, n = w * S, px = a - JX, py = y - JY, det = m * m + n * n;
    x = s * (JX + (m * px + n * py) / det); y = JY + (m * py - n * px) / det;
    const tx = m * nx * s + n * ny, ty = m * ny - n * nx * s, l = hypot(tx, ty, nz) || 1; nx = (tx / l) * s; ny = ty / l; nz /= l;
  }
  return [x, y, z, nx, ny, nz, W, w];
}

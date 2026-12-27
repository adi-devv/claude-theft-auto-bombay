// The human rig (bones, joints, colour slots), small maths and the signed distance fields of
// the head and torso. Bones past the 17 posed joints: two finger hinges per hand, and 'aux',
// which moves nothing: its matrix carries per-person values to the shader (characters.js).
export const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR', 'fingL', 'tipL', 'fingR', 'tipR', 'aux', 'indR', 'indTipR'];
export const PARENT = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15, 7, 17, 10, 19, -1, 10, 22];
export const B = Object.fromEntries(BONES.map((n, i) => [n, i]));
export const JOINT = [
  [0, 0.96, 0], [0, 1.07, 0.005], [0, 1.25, 0.01], [0, 1.475, 0.015], [0, 1.56, 0],
  [-0.185, 1.425, 0.01], [-0.215, 1.14, 0.015], [-0.225, 0.885, 0.0], [0.185, 1.425, 0.01], [0.215, 1.14, 0.015], [0.225, 0.885, 0.0],
  [-0.092, 0.92, 0], [-0.1, 0.5, -0.004], [-0.102, 0.085, 0.012], [0.092, 0.92, 0], [0.1, 0.5, -0.004], [0.102, 0.085, 0.012],
  [-0.221, 0.8, -0.004], [-0.2145, 0.763, -0.004], [0.221, 0.8, -0.004], [0.2145, 0.763, -0.004], [0, 0, 0], [0.221, 0.8, -0.034], [0.2145, 0.763, -0.036],
];
export const THIGH = 0.42, SHIN = 0.415, HIP_Y = 0.96, HIP_DROP = 0.04, ANKLE = 0.085;

// Colour slots.
export const SLOT = { skin: 0, top: 1, bottom: 2, shoe: 3, hair: 4, accent: 5, belt: 6, sole: 7, white: 8, cap: 9, beard: 10, eye: 11, pallu: 12, nail: 13 };

const { PI, sin, cos, abs, max, min, sqrt, sign } = Math;
export const hypot = (x, y, z = 0) => sqrt(x * x + y * y + z * z); // Math.hypot is an order of magnitude slower
export const TAU = PI * 2;
export const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);
export const ss = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const track = (u, a) => { if (u <= a[0]) return a[1]; for (let i = 2; i < a.length; i += 2) if (u <= a[i]) return lerp(a[i - 1], a[i + 1], ss(a[i - 2], a[i], u)); return a[a.length - 1]; };
export const smin = (a, b, k) => { const h = max(0, k - abs(a - b)) / k; return min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const ell = (x, y, z, rx, ry, rz) => { const k0 = hypot(x / rx, y / ry, z / rz), k1 = hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz)); return k1 < 1e-9 ? -min(rx, ry, rz) : (k0 * (k0 - 1)) / k1; };
export const capsule = (x, y, z, ax, ay, az, bx, by, bz, ra, rb) => { const px = x - ax, py = y - ay, pz = z - az, qx = bx - ax, qy = by - ay, qz = bz - az, h = clamp01((px * qx + py * qy + pz * qz) / (qx * qx + qy * qy + qz * qz)); return hypot(px - qx * h, py - qy * h, pz - qz * h) - lerp(ra, rb, h); };

// ---------- distance fields ----------
export function headSDF(x, y, z, f) {
  const a = abs(x);
  let d = ell(x, y - 1.664, z - 0.014, 0.0735, 0.0795, 0.0925);
  d = smin(d, ell(x, y - 1.59, z + 0.019, 0.057 - f * 0.0065, 0.074 - f * 0.002, 0.069 - f * 0.002), 0.035);
  d = smin(d, ell(a, y - 1.5285, z + 0.077 - f * 0.003, 0.021 - f * 0.005, 0.0145, 0.0145), 0.026 + f * 0.012);
  d = smin(d, ell(a - 0.04, y - 1.614, z + 0.061, 0.021, 0.017, 0.018), 0.026);
  d = smin(d, ell(a - 0.034, y - 1.584, z + 0.054, 0.022, 0.03, 0.021), 0.03); // cheek
  if (!f) d = smin(d, ell(a - 0.043, y - 1.556, z + 0.01, 0.014, 0.02, 0.026), 0.03);
  d = smin(d, capsule(a, y, z, 0.013, 1.659, -0.0865, 0.046, 1.6585, -0.0685, 0.0096 - f * 0.003, 0.0076), 0.018);
  d = smax(d, -(hypot(a - 0.030, y - 1.641, z + 0.1085) - 0.0175), 0.016);
  d = smin(d, ell(a - 0.031, y - 1.6395, z + 0.0765, 0.0168, 0.0142, 0.0138), 0.005);
  d = smin(d, capsule(x, y, z, 0, 1.655, -0.086, 0, 1.609, -0.105, 0.006, 0.0078), 0.013);
  d = smin(d, ell(x, y - 1.605, z + 0.1065, 0.0098 - f * 0.001, 0.0085, 0.009), 0.007);
  d = smin(d, ell(a - 0.0115, y - 1.6025, z + 0.0965, 0.0062, 0.0062, 0.0085), 0.006);
  d = smax(d, -ell(a - 0.0062, y - 1.5985, z + 0.1035, 0.0033, 0.0034, 0.0062), 0.003); // nostril
  d = smax(d, -capsule(x, y, z, 0, 1.594, -0.0985, 0, 1.583, -0.0975, 0.0022, 0.003), 0.005); // the groove above the lip
  d = smin(d, capsule(a, y, z, 0.003, 1.5768, -0.0925, 0.02, 1.572, -0.0815, 0.0058, 0.003), 0.006);
  d = smin(d, capsule(a, y, z, 0, 1.5645, -0.0915, 0.016, 1.568, -0.082, 0.0068 + f * 0.0008, 0.0035), 0.007);
  d = smax(d, -capsule(a, y, z, 0, 1.5707, -0.1, 0.022, 1.5705, -0.0875, 0.0024, 0.002), 0.004);
  return d;
}
export function torsoSDF(x, y, z, o) {
  const a = abs(x), f = o.female ? 1 : 0;
  let d = ell(x, y - 1.275, z - 0.014, 0.148 - f * 0.016, 0.21, 0.104 - f * 0.01);
  d = smin(d, ell(x, y - 0.955, z - 0.012, 0.158 + f * 0.01, 0.12, 0.106), 0.05);
  d = smin(d, ell(x, y - 1.1, z - 0.008, 0.135 - f * 0.02, 0.16, 0.094 - f * 0.01), 0.05);
  if (o.belly) d = smin(d, ell(x, y - 1.08, z + 0.03, 0.12 + o.belly * 0.07, 0.13, 0.07 + o.belly * 0.2), 0.06);
  d = f ? smin(d, ell(a - 0.066, y - 1.305, z + 0.07, 0.052, 0.056, 0.046), 0.05) : smin(d, ell(a - 0.065, y - 1.345, z + 0.052, 0.075, 0.06, 0.044), 0.05);
  d = smin(d, ell(a - 0.152 + f * 0.02, y - 1.4, z - 0.012, 0.06 - f * 0.01, 0.05, 0.055 - f * 0.006), 0.06);
  d = smin(d, capsule(a, y, z, 0.02, 1.494, 0.02, 0.145, 1.43, 0.014, 0.034 - f * 0.005, 0.026), 0.045);
  d = smin(d, ell(a - 0.07, y - 0.925, z - 0.07, 0.072, 0.075, 0.055), 0.045);
  return d;
}
// Outermost surface along a ray, marching inwards from `far`.
export function shoot(f, ox, oy, oz, dx, dy, dz, far) { let t = far; for (let i = 0; i < 26; i++) { const d = f(ox + dx * t, oy + dy * t, oz + dz * t); if (d < 0.0004) break; t -= d * 0.9; if (t < 0.004) return 0.004; } return t; }

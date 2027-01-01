// The human rig (bones, joints, colour slots), small maths and the signed distance fields of
// the head and torso. Bones past the 17 posed joints: two finger hinges per hand, and 'aux',
// which moves nothing: its matrix carries per-person values to the shader (characters.js); so does
// 'mood', with the expression on the face (mood.js).
export const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR', 'fingL', 'tipL', 'fingR', 'tipR', 'aux', 'indR', 'indTipR', 'mood'];
export const PARENT = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15, 7, 17, 10, 19, -1, 10, 22, -1];
export const B = Object.fromEntries(BONES.map((n, i) => [n, i]));
export const JOINT = [
  [0, 0.96, 0], [0, 1.07, 0.005], [0, 1.25, 0.01], [0, 1.475, 0.015], [0, 1.56, 0],
  [-0.185, 1.425, 0.01], [-0.215, 1.14, 0.015], [-0.225, 0.885, 0.0], [0.185, 1.425, 0.01], [0.215, 1.14, 0.015], [0.225, 0.885, 0.0],
  [-0.092, 0.92, 0], [-0.1, 0.5, -0.004], [-0.102, 0.085, 0.012], [0.092, 0.92, 0], [0.1, 0.5, -0.004], [0.102, 0.085, 0.012],
  [-0.221, 0.8, -0.004], [-0.2145, 0.763, -0.004], [0.221, 0.8, -0.004], [0.2145, 0.763, -0.004], [0, 0, 0], [0.221, 0.8, -0.034], [0.2145, 0.763, -0.036], [0, 0, 0],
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
  const s = hypot(x, 0.009); // |x| without a crease down the middle
  let d = ell(x, y - 1.664, z - 0.014, 0.0742, 0.0795, 0.0925);
  d = smin(d, ell(x, y - 1.67, z + 0.008, 0.06 - f * 0.001, 0.05, 0.0625), 0.045); // forehead
  d = smin(d, ell(x, y - 1.602, z + 0.007, 0.0565 - f * 0.0025, 0.066, 0.0625), 0.045); // middle of the face
  d = smin(d, ell(s - 0.034, y - 1.592, z - 0.004, 0.0275 - f * 0.003, 0.05, 0.04), 0.045); // jaw muscle, in front of the ear
  d = smin(d, ell(x, y - 1.555, z + 0.03, 0.034 - f * 0.005, 0.034, 0.041), 0.038); // round the teeth
  d = smin(d, capsule(s, y, z, 0.041 - f * 0.005, 1.561 + f * 0.003, -0.01, 0.010 - f * 0.003, 1.5325 + f * 0.001, -0.06, 0.0165 - f * 0.002, 0.0155 - f * 0.0015), 0.04); // the jaw, ear to chin
  d = smin(d, ell(x, y - 1.532, z + 0.0705, 0.018 - f * 0.005, 0.0125, 0.0125), 0.026);
  d = smin(d, ell(s - 0.043, y - 1.614, z + 0.041, 0.018, 0.014, 0.022), 0.04); // cheekbone, running into the cheek
  d = smin(d, ell(s - 0.026, y - 1.599, z + 0.052, 0.0185, 0.018, 0.017 + f * 0.001), 0.034);
  d = smin(d, ell(x, y - 1.574, z + 0.0615, 0.022, 0.02, 0.02), 0.03);
  d = smin(d, capsule(s, y, z, 0.014, 1.6585, -0.0765, 0.043, 1.66, -0.0595, 0.0105 - f * 0.003, 0.0085 - f * 0.002), 0.028);
  d = smax(d, -ell(a - 0.0315, y - 1.6405, z + 0.104, 0.0225, 0.0135, 0.0215), 0.02);
  d = smin(d, ell(a - 0.031, y - 1.6395, z + 0.0705, 0.0172, 0.0142, 0.0138), 0.009);
  d = smin(d, capsule(x, y, z, 0, 1.654, -0.0815, 0, 1.612, -0.1005, 0.0052, 0.007 - f * 0.0006), 0.018);
  d = smin(d, ell(x, y - 1.6055, z + 0.1025, 0.0092 - f * 0.0012, 0.008, 0.009), 0.011);
  d = smin(d, ell(a - 0.0114 + f * 0.0012, y - 1.603, z + 0.092, 0.006, 0.0062, 0.0085), 0.008);
  d = smax(d, -ell(a - 0.006, y - 1.5972, z + 0.0985, 0.0028, 0.0028, 0.0052), 0.003); // nostril
  d = smax(d, -capsule(x, y, z, 0, 1.592, -0.0965, 0, 1.583, -0.0965, 0.0018, 0.0025), 0.006); // the groove above the lip
  d = smin(d, capsule(a, y, z, 0.003, 1.5765, -0.0878, 0.0205, 1.5718, -0.0752, 0.0062, 0.0034), 0.008);
  d = smin(d, capsule(a, y, z, 0, 1.5642, -0.0868, 0.0165, 1.568, -0.0765, 0.0072 + f * 0.0008, 0.0036), 0.009);
  d = smax(d, -capsule(a, y, z, 0, 1.5707, -0.0968, 0.0205, 1.5703, -0.0825, 0.0018, 0.0006), 0.004);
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

// Legs. In a gait the ankles follow a path worked out from the speed (heel down, foot flat and
// still on the ground, heel up over the ball, swing) and the thigh and shin are solved to reach
// it, so a foot on the ground stays where it was put. Standing, each foot keeps its place in the
// world while the body turns or settles over it, and steps round when it is left too far behind.
const { sin, cos, sqrt, min, max, acos, atan2, PI, exp } = Math;
const A = 0.42, S = 0.415, REACH = 0.8335, ANK = 0.085, HEEL = 0.055, BALL = 0.13, HIP_Y = 0.96, DROP = 0.04, WIDE = 0.092;
const HX = 51, HY = 52, HZ = 53;
const cl = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const wrap = (a) => a - PI * 2 * Math.floor((a + PI) / (PI * 2));
const smin = (a, b, k) => { const h = max(0, k - Math.abs(a - b)) / k; return min(a, b) - h * h * k * 0.25; };
const LEG = [[33, 36, 39, -1], [42, 45, 48, 1]]; // left, right: thigh, shin, foot offsets in a pose, side

const V = { x: 0, y: 0, z: 0 };
// A joint's turn (XYZ order, at offset o of the pose) applied to V; and the hips' turn undone.
function out(P, o) {
  const a = P[o], b = P[o + 1], c = P[o + 2], x0 = V.x * cos(c) - V.y * sin(c), y0 = V.x * sin(c) + V.y * cos(c), x1 = x0 * cos(b) + V.z * sin(b), z1 = -x0 * sin(b) + V.z * cos(b);
  V.x = x1; V.y = y0 * cos(a) - z1 * sin(a); V.z = y0 * sin(a) + z1 * cos(a);
}
function back(P) {
  const a = P[0], b = P[1], c = P[2], y0 = V.y * cos(a) + V.z * sin(a), z0 = -V.y * sin(a) + V.z * cos(a), x1 = V.x * cos(b) - z0 * sin(b), z1 = V.x * sin(b) + z0 * cos(b);
  V.x = x1 * cos(c) + y0 * sin(c); V.y = -x1 * sin(c) + y0 * cos(c); V.z = z1;
}

// Sets one leg so that the ankle is at (x, y, z) in the person's own frame, the foot pitched and turned.
export function solveLeg(P, i, x, y, z, pitch, yaw) {
  const L = LEG[i], T = L[0], K = L[1], F = L[2];
  V.x = L[3] * WIDE; V.y = -DROP; V.z = 0; out(P, 0);
  V.x = x - P[HX] - V.x; V.y = y - HIP_Y - P[HY] - V.y; V.z = z - P[HZ] - V.z; back(P);
  const d = cl(sqrt(V.x * V.x + V.y * V.y + V.z * V.z), 0.3, REACH + 0.001), kn = acos(cl((d * d - A * A - S * S) / (2 * A * S), -1, 1)), u = A + S * cos(kn), g = Math.asin(cl(V.x / u, -0.7, 0.7));
  const a = wrap(atan2(V.z, V.y) - atan2(S * sin(kn), -cos(g) * u));
  P[T] = a; P[T + 1] = 0; P[T + 2] = g; P[K] = -kn; P[K + 1] = P[K + 2] = 0;
  P[F] = cl(pitch - (P[0] + a - kn), -1.1, 0.8); P[F + 1] = yaw - P[1]; P[F + 2] = -g - P[2];
}
// Where the pose has the ankle: x, y, z, pitch, yaw into o.
function ankle(P, i, o) {
  const L = LEG[i], T = L[0], k = -P[L[1]];
  V.x = 0; V.y = -A - S * cos(k); V.z = S * sin(k); out(P, T); V.x += L[3] * WIDE; V.y -= DROP; out(P, 0);
  o[0] = V.x + P[HX]; o[1] = V.y + HIP_Y + P[HY]; o[2] = V.z + P[HZ]; o[3] = P[0] + P[T] + P[L[1]] + P[L[2]]; o[4] = P[1] + P[T + 1] + P[L[2] + 1];
}

// The foot rocks on its heel or its ball: how far that takes the ankle forward, and how high it is.
const rf = (p) => (p > 0 ? HEEL * (cos(p) - 1) - ANK * sin(p) : BALL * (1 - cos(p)) - ANK * sin(p));
const ru = (p) => (p > 0 ? ANK * cos(p) + HEEL * sin(p) : ANK * cos(p) - BALL * sin(p));
const at = new Float64Array(8);
// stride: metres covered in a cycle (own scale); run and spr 0…1; bend: a stoop at the knee;
// wide: feet apart; dir: the way of travel against the way they face.
export function gaitLegs(P, ph, stride, wk, run, spr, bend, wide, dir) {
  const duty = min(lerp(0.61, 0.34, run), lerp(0.86, 0.7, run) / stride), L = stride * duty, sm = min(1, wk), c = lerp(-0.095 * sm, -0.13, run); // the feet pass a little behind the hips: the body leans from the ankles
  const p0 = lerp(0.36 * sm, 0.08, run), q1 = lerp(0.95 * sm, lerp(0.95, 1.08, spr), run), rise = lerp(0.38, 0.36, run), lift = lerp(0.02 + 0.02 * sm, lerp(0.14, 0.24, spr), run);
  const f0 = L * 0.5 + c + rf(p0), f1 = -L * 0.5 + c + rf(-q1), r1 = ss(rise, 1.12, 1);
  const bob = lerp(min(0.028, 0.0078 * stride * stride), -0.03, run); // walking the hips are highest over the foot, running lowest
  let hip = lerp(0.917 - bend * 0.16 - bob, lerp(0.878, 0.87, spr), run), phR = 0;
  for (let i = 0; i < 2; i++) {
    let u = ph - 0.25 + (i ? 0 : 0.5); u -= Math.floor(u); if (i) phR = u;
    let f, y, p; at[i * 4 + 3] = u < duty ? 0 : run * 0.6 * min(u - duty, 1 - u); // running, a foot in the air does not hold the hips down
    if (u < duty) { const t = u / duty; p = p0 * (1 - ss(0, 0.17, t)) - q1 * ss(rise, 1.12, t) / r1; f = L * (0.5 - t) + c + rf(p); y = ru(p); } else {
      const t = (u - duty) / (1 - duty), t2 = t * t, t3 = t2 * t, m = -stride * (1 - duty), e0 = lerp(-0.3, 0.3, run), e1 = min(1, 0.6 / -m); // how much of the ground's speed the foot has as it leaves and as it lands: at a long stride it only gathers that in the last fifth, or it would be flung out ahead
      p = -q1 * (1 - ss(0.08, 0.62, t)) + p0 * ss(0.5, 0.92, t);
      f = (2 * t3 - 3 * t2 + 1) * f1 + (t3 - 2 * t2 + t) * m * e0 + (3 * t2 - 2 * t3) * f0 + (t3 - t2) * m * e1 + m * (1 - e1) * (t - 1) * ss(0.86, 1, t);
      y = lerp(ru(-q1), ru(p0), t) + lift * Math.pow(max(0, sin(PI * Math.pow(t, 0.78))), 1.3);
    }
    at[i * 4] = f; at[i * 4 + 1] = y; at[i * 4 + 2] = p;
  }
  hip += bob * cos(4 * PI * (phR - duty / 2));
  for (let i = 0; i < 2; i++) hip = smin(hip, at[i * 4 + 1] + sqrt(max(0.05, REACH * REACH - at[i * 4] * at[i * 4])) + at[i * 4 + 3], 0.012);
  P[HY] = hip + DROP - HIP_Y;
  const cd = cos(dir), sd = sin(dir);
  for (let i = 0; i < 2; i++) { const s = i ? 1 : -1; solveLeg(P, i, s * wide + at[i * 4] * sd, at[i * 4 + 1], -at[i * 4] * cd, at[i * 4 + 2], -s * lerp(0.1, 0.03, run)); }
}

// Bends at the knees: the hips go down by `drop` and across by `shift` over feet that stay where the
// pose has them (still = 0) or are set one before the other (still = 1).
const da = new Float64Array(5), db = new Float64Array(5);
export function duckLegs(P, drop, shift, still) {
  ankle(P, 0, da); ankle(P, 1, db); P[HY] -= drop; P[HX] += shift; const w = still * min(1, (drop + Math.abs(shift)) / 0.1);
  solveLeg(P, 0, lerp(da[0], -0.135, w), lerp(da[1], ANK, w), lerp(da[2], -0.1 - drop * 0.3, w), lerp(da[3], 0, w), lerp(da[4], 0.12, w));
  solveLeg(P, 1, lerp(db[0], 0.13, w), lerp(db[1], ANK + drop * 0.1, w), lerp(db[2], 0.13 + drop * 0.55, w), lerp(db[3], -drop * 1.3, w), lerp(db[4], -0.3, w));
}

// Feet that keep their place in the world while somebody stands.
const STANDS = { idle: 1, talk: 1, phone: 1, vend: 1, handsUp: 1, aimPistol: 1, aimLong: 1, firePistol: 1, fireLong: 1, reload: 1, eat: 1, arrest: 1 };
const o = new Float64Array(5);
export class Footing {
  constructor() { this.on = false; this.f = [0, 1].map(() => ({ x: 0, z: 0, w: 0, t: -1, x0: 0, z0: 0, w0: 0, ox: 0, oz: 0, ow: 0, d: 0.3 })); this.steps = 0; }
  // P: the pose to correct; k the person's scale; X, Z, H where they stand in the world.
  apply(P, clip, speed, dt, k, X, Z, H) {
    const on = STANDS[clip] === 1 && speed < 0.3, c = cos(H), s = sin(H), was = this.on; this.on = on;
    if (!on && !was && !this.f[0].ox && !this.f[1].ox && !this.f[0].oz && !this.f[1].oz) return;
    const fade = exp(-11 * dt);
    for (let i = 0; i < 2; i++) {
      const f = this.f[i], g = this.f[1 - i]; ankle(P, i, o);
      const wx = X + (o[0] * c - o[2] * s) * k, wz = Z + (o[0] * s + o[2] * c) * k, ww = wrap(H - o[4]);
      let lift = 0;
      if (on) {
        if (!was) { f.x = wx + f.ox; f.z = wz + f.oz; f.w = ww; f.t = -1; }
        const e = Math.hypot(wx - f.x, wz - f.z), tw = Math.abs(wrap(ww - f.w));
        if (!(e < 0.8)) { f.x = wx; f.z = wz; f.w = ww; f.t = -1; } else if (f.t < 0 && g.t < 0 && (e > 0.1 || tw > 0.42) && e + tw * 0.25 >= Math.hypot(g.ox, g.oz) + Math.abs(g.ow) * 0.25 - 0.02) { f.t = 0; f.x0 = f.x; f.z0 = f.z; f.w0 = f.w; f.d = tw > 0.9 ? 0.2 : 0.3; this.steps++; }
        if (f.t >= 0) { f.t = min(1, f.t + dt / f.d); const u = ss(0, 1, f.t); f.x = lerp(f.x0, wx, u); f.z = lerp(f.z0, wz, u); f.w = f.w0 + wrap(ww - f.w0) * u; lift = 0.06 * sin(PI * f.t); if (f.t >= 1) f.t = -1; }
        f.ox = f.x - wx; f.oz = f.z - wz; f.ow = wrap(f.w - ww);
      } else { f.ox *= fade; f.oz *= fade; f.ow *= fade; f.t = -1; if (Math.abs(f.ox) + Math.abs(f.oz) < 0.004) f.ox = f.oz = f.ow = 0; }
      if (!lift && Math.abs(f.ox) + Math.abs(f.oz) + Math.abs(f.ow) * 0.2 < 0.0015) continue;
      const x = o[0] + (f.ox * c + f.oz * s) / k, z = o[2] + (-f.ox * s + f.oz * c) / k, y = o[1] + lift, pitch = o[3] - lift * 2.5, yaw = o[4] - f.ow;
      const far = Math.hypot(x - P[HX] - LEG[i][3] * WIDE, z - P[HZ]), top = y + sqrt(max(0.1, REACH * REACH - far * far)), hip = HIP_Y + P[HY] - DROP;
      if (hip > top) P[HY] -= hip - top;
      solveLeg(P, i, x, y, z, pitch, yaw);
    }
  }
}

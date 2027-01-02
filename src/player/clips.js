// Procedural animation clips. A pose is a Float32Array: 17 joints × euler xyz, then the hip
// offset (x, y, z). Clip functions write a whole pose; the character cross-fades poses.
//
// Signs (model faces −Z): thigh/arm +x swings forward; shin −x bends the knee; forearm +x
// bends the elbow; spine/chest −x leans forward; foot +x lifts the toes. Right arm +z and
// left arm −z swing outwards. Clips with `ground` have the hips placed so the lower foot
// touches the floor.
import { B, THIGH, SHIN, ANKLE, HIP_Y, HIP_DROP } from './body.js';
import { gaitLegs } from './legs.js';

export const POSE_LEN = 17 * 3 + 3;
const HX = 51, HY = 52, HZ = 53;
const { sin, cos, PI, max, min, abs, pow } = Math;
const TAU = PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
// Keyframe track: k(u, [t0,v0, t1,v1, ...]) with smooth interpolation.
const k = (u, a) => { if (u <= a[0]) return a[1]; for (let i = 2; i < a.length; i += 2) if (u <= a[i]) return lerp(a[i - 1], a[i + 1], ss(a[i - 2], a[i], u)); return a[a.length - 1]; };

// Shares of the punch and jump clips at which the blow lands and the feet leave the ground.
export const PUNCH_AT = 0.3;

let P = null;
const set = (b, x, y = 0, z = 0) => { P[b * 3] = x; P[b * 3 + 1] = y; P[b * 3 + 2] = z; };
const add = (b, x, y = 0, z = 0) => { P[b * 3] += x; P[b * 3 + 1] += y; P[b * 3 + 2] += z; };
const arms = (x, z, e, yaw = 0) => { set(B.armR, x, -yaw, z); set(B.armL, x, yaw, -z); set(B.foreR, e); set(B.foreL, e); };

// Hip height from the leg angles, so the lower foot stands on the ground.
function ground(extra = 0) {
  const hp = P[B.hips * 3], hz = abs(P[B.hips * 3 + 2]);
  let best = -9;
  for (const [t, s, f] of [[B.thighL, B.shinL, B.footL], [B.thighR, B.shinR, B.footR]]) {
    const a = P[t * 3] + hp, c = a + P[s * 3], fo = c + P[f * 3], out = cos(P[t * 3 + 2]);
    const y = (THIGH * cos(a) + SHIN * cos(c)) * out + ANKLE * max(0.2, cos(fo)) + (fo < 0 ? 0.13 * sin(-fo) : 0.07 * sin(fo));
    if (y > best) best = y;
  }
  P[HY] = best + HIP_DROP * cos(hp) * cos(hz) - HIP_Y + extra;
}

// Locomotion from standing to sprint. ph in cycles, v in m/s.
// Metres in a cycle (two steps): 1.8 steps a second at 1.4 m/s, 2.65 at a jog, 3.3 flat out.
export const strideLength = (v) => (v < 1.9 ? 1.556 * pow(max(v, 0.15) / 1.4, 0.5) : v < 3.05 ? 1.813 + (v - 1.9) * 0.424 : v < 5.6 ? 2.3 + (v - 3.05) * 0.549 : 3.7 + (v - 5.6) * 0.37);
// The least speed each clip is drawn at (characters.js turns the cycle at the same one).
export const FLOOR = { walk: 0.5, run: 1.9, sprint: 3.6, flee: 2.6 };
// Per way of walking (looks.js BUILD): step, arm swing, elbow, lean, sway, knee bend, feet apart, arms out.
const STYLE = [[1.0, 1.05, 0.27, 0.03, 0.9, 0, 0.01, -0.05], [0.97, 0.88, 0.2, 0.015, 1.1, 0, 0.01, -0.055], [0.94, 0.75, 0.24, -0.01, 1.45, 0.03, 0.05, 0.0], [0.76, 0.5, 0.42, 0.13, 1.1, 0.12, 0.035, -0.04],
  [1.0, 1.15, 0.38, 0.05, 0.8, 0, 0.0, -0.05], [0.86, 0.5, 0.3, 0.075, 1.25, 0.05, 0.04, 0.02]]; // 4 hurried, 5 loaded
// s: the person (characters.js seedInfo): step length, left against right and posture differ a little.
export const stepOf = (g, v, s) => lerp(STYLE[g || 0][0] * (s?.short || 1), 1, ss(1.7, 2.6, v)) * (s?.step || 1);
function gait(ph, v, s, dir = 0) {
  const Y = STYLE[s.g || 0], sty = 1 - ss(1.7, 2.6, v), g1 = s.arm || 1;
  const run = ss(1.9, 3.2, v), spr = ss(3.9, 5.7, v), wk = min(1.2, max(0.2, v / 1.4)), as = s.asym || 0;
  const w = ph * TAU, sw = sin(w), arm = lerp(0.275 * wk * Y[1], lerp(0.4, 0.62, spr), run) * g1, el = lerp(Y[2], lerp(1.42, 1.52, spr), run);
  const lean = lerp(0.05 + Y[3] + (s.post || 0), lerp(0.16, 0.265, spr) + (s.post || 0) * 0.5, run), mid = lean * 0.8 - lerp(0.055, 0.16, run); // the arms hang from a leaning back
  const out = lerp(s.female || s.wide ? max(Y[7], -0.02) : Y[7], s.female || s.wide ? 0.085 : 0.06, run); // the shoulders are wider than the hips: hanging arms come in a little
  set(B.armR, mid - arm * (1 + as) * sw, 0, out); set(B.armL, mid + arm * (1 - as) * sw, 0, -out);
  const lag = sin(w - 0.6) * lerp(0.12 * min(1, wk), 0.15, run); // the elbow follows the shoulder, the hand the elbow
  set(B.foreR, el * (1 + as * 0.5) - lag, 0, -0.2 * run); set(B.foreL, el * (1 - as * 0.5) + lag, 0, 0.2 * run);
  const loose = 0.06 * sin(w - 1.2) * (1 - 0.6 * run); set(B.handR, 0.07 - loose); set(B.handL, 0.07 + loose);
  const yaw = lerp(0.06 * min(1.1, wk), 0.09, run) * sw, roll = 0.035 * cos(w - 0.35) * lerp(Y[4] * min(1, wk) * (s.female ? 1.25 : 1), 0.6, run);
  set(B.hips, -lean * 0.5, yaw, -roll); // the hip drops on the side of the free leg; the shoulders turn the other way
  set(B.spine, -lean * 0.3, -0.9 * yaw, 0.75 * roll); set(B.chest, -lean * 0.2, -1.0 * yaw, 0.25 * roll);
  set(B.neck, lean * 0.4, 0.4 * yaw); set(B.head, lean * 0.6 - 0.004 * cos(2 * w - 0.6), 0.5 * yaw, 0); // level, and straight ahead
  P[HX] = -0.018 * Y[4] * min(1, wk) * cos(w - 0.35) * (1 - run); P[HZ] = 0;
  gaitLegs(P, ph, strideLength(v) * stepOf(s.g, v), wk, run, spr, Y[5] * sty, lerp(0.075 + Y[6] * 0.6, 0.05, run), dir);
}
// Standing on one hip, breathing, shifting weight now and then. People other than the player
// (seeded variety `s.v`) also fold their arms, put a hand on the hip or clasp them behind.
function stand(t, s, br = 1) {
  const b = sin(t * 1.5 + s.o), sw = s.sw ?? ss(-0.35, 0.35, sin(t * 0.21 + s.o * 2)) * 2 - 1, mid = 1 - abs(sw), l = br > 0 ? 1 : 0;
  set(B.hips, 0, 0.05 * sw * l, 0.055 * sw * l); set(B.spine, 0.012 * b * br - 0.01, 0, -0.05 * sw * l); set(B.chest, 0.02 * b * br - 0.012, 0.04 * sin(t * 0.23 + s.o) * l, -0.012 * sw * l);
  set(B.neck, -0.02); set(B.head, 0.02 * b - 0.02, 0.35 * sin(t * 0.31 + s.o * 3) * sin(t * 0.17) * l, 0.02 * sw * l);
  arms(0.0 + 0.012 * b, l ? (s.wide ? -0.02 : -0.085) : 0.035, l ? 0.16 : 0.26); add(B.armR, 0.04 * sw, -0.12); add(B.armL, -0.04 * sw, 0.12); set(B.handR, 0.1); set(B.handL, 0.1);
  const v = l ? s.v || 0 : 0, w = v ? s.vw ?? ss(-0.2, 0.15, sin(t * 0.16 + s.o * 5)) : 0, g = (bn, x, y, z) => { P[bn * 3] = lerp(P[bn * 3], x, w); P[bn * 3 + 1] = lerp(P[bn * 3 + 1], y, w); P[bn * 3 + 2] = lerp(P[bn * 3 + 2], z, w); };
  if (v === 1) { g(B.armR, 0.42, 0, 0.05); g(B.foreR, 1.55, 0, -1.05); g(B.armL, 0.34, 0, -0.05); g(B.foreL, 1.42, 0, 1.05); }
  else if (v === 2) { g(B.armR, -0.28, 0, 0.62); g(B.foreR, 0.5, 0, -1.25); }
  else if (v === 3) { g(B.armR, -0.42, 0, 0.14); g(B.foreR, 0.35, 0, -0.75); g(B.armL, -0.42, 0, -0.14); g(B.foreL, 0.35, 0, 0.75); }
  // The free leg bends and turns out; both stay planted.
  const fr = 0.03 + 0.2 * max(0, -sw) * l, fl = 0.03 + 0.2 * max(0, sw) * l;
  set(B.thighR, fr, -0.1, 0.055 + 0.02 * mid); set(B.shinR, -fr * 1.9); set(B.footR, fr * 0.9); set(B.thighL, fl, 0.1, -0.055 - 0.02 * mid); set(B.shinL, -fl * 1.9); set(B.footL, fl * 0.9);
  ground();
}
// Standing passes into the first step, and the last step into standing, over a range of speed.
const tS = new Float32Array(POSE_LEN);
function onFeet(t, s, c, br) {
  const w = ss(0.08, 0.6, c.speed); if (w < 1) stand(t, s, br); if (w <= 0) return;
  if (w < 1) { tS.set(P); P.fill(0); } gait(c.phase, max(0.3, c.speed), s, c.dir || 0);
  if (w < 1) for (let i = 0; i < POSE_LEN; i++) P[i] = lerp(tS[i], P[i], w);
}
// Legs for clips that can be played while moving.
const base = (t, s, c) => onFeet(t, s, c, 0.6);

function sit(kind, t, s, c) {
  const b = sin(t * 1.6 + s.o) * 0.012;
  set(B.hips, kind === 'bike' ? -0.12 : 0.16); set(B.spine, kind === 'bike' ? -0.05 : 0.02 + b); set(B.chest, kind === 'bike' ? -0.08 : -0.1 + b); set(B.neck, 0); set(B.head, kind === 'bike' ? 0.2 : -0.06, (c.steer || 0) * -0.28);
  const hp = P[0], st = c.steer || 0;
  if (kind === 'bus') { arms(0.62, 0.02, 0.75); set(B.handR, -0.3); set(B.handL, -0.3); }
  else { arms(kind === 'bike' ? 0.72 : 0.82, kind === 'bike' ? 0.2 : 0.06, kind === 'bike' ? 0.55 : 0.72); P[B.armR * 3] += st * 0.22; P[B.armL * 3] -= st * 0.22; P[B.foreR * 3] -= st * 0.12; P[B.foreL * 3] += st * 0.12; }
  const th = kind === 'bike' ? 1.12 : 1.64, kn = kind === 'bike' ? 1.5 : 0.62;
  set(B.thighR, th - hp, 0, kind === 'bike' ? 0.32 : 0.1); set(B.thighL, th - hp, 0, kind === 'bike' ? -0.32 : -0.12); set(B.shinR, -kn); set(B.shinL, -kn - (kind === 'car' ? 0.06 : 0)); set(B.footR, kind === 'bike' ? 0.3 : -0.3); set(B.footL, kind === 'bike' ? 0.3 : -0.25);
  P[HX] = 0; P[HY] = 0.1 - HIP_Y; P[HZ] = 0; // the root sits on the seat
}
// In a paraglider's harness: sitting back in the straps, knees up, a brake line in each raised fist;
// the body swings out of a turn and the inside hand comes down. The root is where the feet would stand.
function glide(t, s, c) {
  const b = sin(t * 1.3 + s.o), st = c.steer || 0, kick = 0.1 * sin(t * 0.9 + s.o);
  set(B.hips, 0.34 + 0.02 * b, 0, -0.1 * st); set(B.spine, -0.1, 0, -0.06 * st); set(B.chest, -0.12 + 0.015 * b, 0, -0.06 * st); set(B.neck, 0.05); set(B.head, -0.18, -0.22 * st);
  const hp = P[0];
  set(B.thighR, 1.34 - hp + kick * 0.4, 0, 0.12); set(B.thighL, 1.28 - hp - kick * 0.4, 0, -0.14); set(B.shinR, -0.95 + kick); set(B.shinL, -1.08 - kick); set(B.footR, -0.3); set(B.footL, -0.24);
  arms(2.62, 0.16, 0.42); P[B.armR * 3] -= Math.max(0, st) * 0.5; P[B.armL * 3] -= Math.max(0, -st) * 0.5; P[B.foreR * 3] += Math.max(0, st) * 0.6; P[B.foreL * 3] += Math.max(0, -st) * 0.6;
  P[HX] = 0; P[HY] = -0.06; P[HZ] = 0;
}
// Relaxed on a wall or bench; the root is on the seat.
function perch(t, s) {
  const b = sin(t * 1.5 + s.o), q = sin(t * 0.33 + s.o * 2), v = Math.floor(s.o * 3.9) % 4, look = sin(t * 0.27 + s.o * 3) * sin(t * 0.13 + s.o), swing = 0.07 * sin(t * 1.1 + s.o) * ss(0.1, 0.8, q);
  const lean = [-0.1, 0.13, -0.42, -0.06][v];
  set(B.hips, 0.12); set(B.spine, lean * 0.6 - 0.08 + 0.012 * b); set(B.chest, lean * 0.4 - 0.05 + 0.014 * b, 0.05 * q); set(B.neck, -lean * 0.3 + 0.02); set(B.head, -lean * 0.45 + 0.02 * b, 0.45 * look, 0);
  const hp = P[0];
  set(B.thighR, 1.47 - hp, 0.02, 0.09); set(B.thighL, 1.5 - hp, 0, -0.1); set(B.shinR, -1.42 + swing); set(B.shinL, -1.5 - swing); set(B.footR, -0.05); set(B.footL, -0.02);
  arms(0.34, 0.06, 0.92); set(B.foreR, 0.92, 0, -0.22); set(B.foreL, 0.95, 0, 0.22); set(B.handR, -0.35); set(B.handL, -0.35); // hands on the thighs
  if (v === 1) { set(B.armR, -0.42, 0, 0.3); set(B.foreR, 0.05); set(B.handR, 0.5); set(B.armL, -0.4, 0, -0.32); set(B.foreL, 0.05); set(B.handL, 0.5); set(B.shinR, -1.25 + swing); } // leaning back on both hands
  else if (v === 2) { arms(0.68, 0.04, 1.05); set(B.foreR, 1.05, 0, -0.45); set(B.foreL, 1.0, 0, 0.45); set(B.handR, -0.2); set(B.handL, -0.2); } // elbows on knees, hands together
  else if (v === 3) { set(B.armR, -0.2, 0, 0.3); set(B.foreR, 0.12); set(B.handR, 0.4); set(B.shinL, -1.3, 0, 0.16); set(B.shinR, -1.36, 0, -0.14); } // one hand on the wall, ankles crossed
  P[HX] = 0; P[HY] = 0.1 - HIP_Y; P[HZ] = 0;
}
// On the ground: cross-legged, or knees up with the arms round them. The root is on the ground.
function floorSit(t, s) {
  const b = sin(t * 1.5 + s.o), look = sin(t * 0.27 + s.o * 3) * sin(t * 0.13 + s.o), knees = Math.floor(s.o * 5) % 2;
  set(B.hips, 0.1); set(B.spine, -0.2 + 0.012 * b); set(B.chest, -0.12 + 0.014 * b); set(B.neck, 0.06); set(B.head, 0.1 + 0.02 * b, 0.45 * look);
  const hp = P[0];
  if (knees) { set(B.thighR, 2.2 - hp, 0, 0.05); set(B.thighL, 2.28 - hp, 0, -0.07); set(B.shinR, -1.32); set(B.shinL, -1.42); set(B.footR, -0.85); set(B.footL, -0.85); arms(0.98, 0.0, 0.45); set(B.foreR, 0.5, 0, -0.5); set(B.foreL, 0.55, 0, 0.5); }
  else { set(B.thighR, 1.62 - hp, 0, 0.88); set(B.thighL, 1.62 - hp, 0, -0.88); set(B.shinR, -2.3, 0, 0.0); set(B.shinL, -2.2, 0, 0.0); set(B.footR, -0.5); set(B.footL, -0.5); arms(0.42, 0.24, 0.85); set(B.handR, -0.3); set(B.handL, -0.3); }
  P[HX] = 0; P[HY] = 0.115 - HIP_Y; P[HZ] = 0;
}
// Lying on the back (dir 1) or on the front (dir −1); w = 0 standing … 1 down.
function lie(w, dir, s, twist = 0) {
  const m = (b, x, y = 0, z = 0) => { P[b * 3] = lerp(P[b * 3], x, w); P[b * 3 + 1] = lerp(P[b * 3 + 1], y, w); P[b * 3 + 2] = lerp(P[b * 3 + 2], z, w); };
  m(B.hips, dir * 1.53, twist * 0.2, 0); m(B.spine, 0.03 * dir, 0.05); m(B.chest, 0.02); m(B.neck, 0.05 * -dir); m(B.head, dir > 0 ? 0.1 : 0.3, 0.55 * s.sg, 0);
  m(B.armR, 0.1, 0, 0.75); m(B.armL, dir > 0 ? 0.25 : 1.9, 0, -0.4); m(B.foreR, 0.5); m(B.foreL, 0.9); m(B.thighR, 0.18, 0, 0.16); m(B.shinR, -0.5); m(B.thighL, -0.03, 0, -0.18); m(B.shinL, -0.08); m(B.footR, -0.45); m(B.footL, -0.5);
  P[HY] = lerp(P[HY], 0.125 - HIP_Y, w); P[HZ] = lerp(P[HZ], -0.25 * dir, w);
}
const aimP = (c) => clamp(c.aimPitch || 0, -0.9, 0.9);
function aimArms(long, kick, c) {
  const p = aimP(c), lean = P[0] + P[3] + P[6]; // cancel the torso's own pitch so the gun stays level
  add(B.chest, p * 0.25);
  const q = p * 0.75 - lean;
  // Only the stance: the arms are solved onto the gun (characters.js, HOLDS).
  if (long) { add(B.hips, 0, -0.16); add(B.spine, -0.05, -0.14); add(B.chest, -0.05, -0.2 + kick * 0.03); set(B.armR, 0.92 + q, 0, 0.16); set(B.foreR, 0.65); set(B.armL, 1.25 + q, 0, 0.36); set(B.foreL, 0.4); set(B.neck, -0.08, 0.2, -0.06); set(B.head, p * 0.4 - 0.12, 0.3, -0.16); }
  else { add(B.chest, -0.05); set(B.armR, 1.42 + q, 0, -0.2); set(B.foreR, 0.15); set(B.armL, 1.3 + q, 0, 0.38); set(B.foreL, 0.3); set(B.neck, -0.05); set(B.head, p * 0.4, 0, 0); }
  if (c.speed < 0.25) { const h = P[1]; set(B.thighL, 0.24, -h, -0.1); set(B.shinL, -0.2); set(B.footL, -0.04); set(B.thighR, -0.2, -h - 0.25, 0.12); set(B.shinR, -0.1); set(B.footR, 0.3); ground(); } // left foot forward
}
function crouch(t, s, d = 1) {
  set(B.hips, -0.25 * d, 0, 0); set(B.spine, -0.25 * d); set(B.chest, -0.2 * d); set(B.neck, 0.2 * d); set(B.head, 0.35 * d, 0.3 * sin(t * 0.8 + s.o));
  set(B.thighR, 1.75 * d, 0, 0.18); set(B.shinR, -2.05 * d); set(B.footR, 0.55 * d); set(B.thighL, 1.05 * d, 0, -0.14); set(B.shinL, -2.0 * d); set(B.footL, 0.35 * d); arms(0.7 * d, 0.05, 1.5 * d); ground();
}

// name: { dur, loop, fn(u or t) } — u = normalised time for one-shots.
export const CLIPS = {
  idle: { loop: true, f: (t, s, c) => onFeet(t, s, c, 1) },
  walk: { loop: true, f: (t, s, c) => gait(c.phase, max(FLOOR.walk, c.speed), s) },
  run: { loop: true, f: (t, s, c) => gait(c.phase, max(FLOOR.run, c.speed), s) },
  sprint: { loop: true, f: (t, s, c) => gait(c.phase, max(FLOOR.sprint, c.speed), s) },
  // Running for it: hunched a little, hands up nearer the chest, a glance over the shoulder now and then.
  flee: { loop: true, f: (t, s, c) => { gait(c.phase, max(FLOOR.flee, c.speed), s); const q = ss(0.55, 0.95, sin(t * 1.3 + s.o)) * s.sg; add(B.armR, 0.14, 0, 0.03); add(B.armL, 0.14, 0, -0.03); add(B.foreR, 0.15); add(B.foreL, 0.15); add(B.chest, -0.05, 0.12 * q); add(B.neck, 0, 0.3 * q); add(B.head, 0.04, 0.5 * q); } },
  // Down into the knees, off the left foot with the right knee driving up and the arms thrown, then
  // both feet reaching for the ground. The feet leave it at JUMP_OFF; characters.js bends the knees after.
  jump: { dur: 0.8, f: (u, s) => { stand(0, s, 0); const c = k(u, [0, 0, 0.1, 1, 0.17, 0]), d = k(u, [0.11, 0, 0.32, 1, 0.55, 0.85, 0.86, 0.12, 1, 0.05]), t = k(u, [0.11, 0, 0.26, 1, 0.5, 0.75, 0.84, 0, 1, 0]), l = k(u, [0.55, 0, 0.88, 1, 1, 0.8]);
    set(B.thighR, 0.06 + 0.85 * c + 1.45 * d + 0.22 * l, 0, 0.07); set(B.shinR, -0.12 - 1.5 * c - 1.6 * d - 0.35 * l); set(B.footR, 0.06 + 0.65 * c - 0.45 * d);
    set(B.thighL, 0.04 + 0.85 * c - 0.42 * t + 0.3 * l, 0, -0.07); set(B.shinL, -0.1 - 1.5 * c - 0.55 * t - 0.4 * l); set(B.footL, 0.06 + 0.65 * c - 0.85 * t);
    set(B.hips, -0.12 * c - 0.05, 0.12 * d); set(B.spine, -0.28 * c - 0.04 - 0.1 * l); set(B.chest, -0.22 * c + 0.04 * d, -0.2 * d); set(B.head, 0.4 * c + 0.1);
    set(B.armR, 0.05 - 0.95 * c - 0.7 * d + 0.4 * l, 0, 0.12 + 0.3 * d); set(B.armL, 0.05 - 0.95 * c + 2.0 * d + 0.3 * l, 0, -0.12 - 0.22 * d); set(B.foreR, 0.3 + 0.3 * c + 0.9 * d); set(B.foreL, 0.3 + 0.3 * c + 0.8 * d);
    if (u < 0.17) ground(); else P[HY] = -0.015; } },
  // Weight back, then through the hip and shoulder behind a straight arm: full reach at PUNCH_AT, when
  // combat lands the blow. characters.js takes the fist the last of the way to the face.
  punch: { dur: 0.46, f: (u, s, c) => { base(0, s, c); const L = c.count % 2, h = k(u, [0, 0, 0.13, -0.5, PUNCH_AT, 1, 0.55, 0.9, 1, 0]), g = 1 - abs(2 * u - 1) * 0.3, q = L ? -1 : 1, f = max(0, h); set(B.hips, -0.08 - 0.06 * f, q * 0.42 * h, 0); set(B.spine, -0.08 - 0.12 * f, q * 0.3 * h); set(B.chest, -0.08 - 0.1 * f, q * 0.42 * h); set(B.neck, 0.08); set(B.head, 0.12 + 0.16 * f, -q * 0.85 * h);
    const A = L ? B.armL : B.armR, F = L ? B.foreL : B.foreR, A2 = L ? B.armR : B.armL, F2 = L ? B.foreR : B.foreL; set(A, 0.35 * g + 1.25 * f - 0.6 * max(0, -h), 0, q * (0.25 - 0.4 * f)); set(F, 1.9 * g - 1.8 * f); set(A2, 0.65 * g, 0, -q * -0.06); set(F2, 2.05 * g);
    if (c.speed < 0.6) { const lead = L ? [B.thighL, B.shinL, B.footL, B.thighR, B.shinR, B.footR] : [B.thighR, B.shinR, B.footR, B.thighL, B.shinL, B.footL]; set(lead[0], 0.3 + 0.3 * f, 0, q * 0.08); set(lead[1], -0.4 - 0.2 * f); set(lead[2], 0.1); set(lead[3], -0.22 - 0.25 * f, 0, -q * 0.1); set(lead[4], -0.35); set(lead[5], 0.45 + 0.15 * f); ground(); } } },
  // A blow: the head snaps back, the arms fly loose, the knees give and catch.
  // A blow from a stick: the breath goes, they double up round it over giving knees, chin down, one foot back to catch them.
  batHit: { dur: 0.9, f: (u, s, c) => { base(0, s, c); const h = k(u, [0, 0.25, 0.09, 1, 0.42, 0.82, 1, 0]), l = k(u, [0, 0, 0.16, 1, 0.5, 0.8, 1, 0]), n = k(u, [0, 0, 0.06, 1, 0.2, 0.1, 1, 0]), g = s.sg, d = c.fall || 1;
    add(B.hips, -0.34 * h, 0.16 * h * g); add(B.spine, -0.46 * h, 0.2 * h * g, 0.1 * h * g); add(B.chest, -0.34 * l, 0.22 * h * g, 0.1 * l * g); add(B.neck, -0.14 * l + 0.1 * n * d); add(B.head, 0.3 * n * d - 0.3 * l, -0.5 * n * g, 0.16 * l * g);
    const q = (A, F, H, sd, w) => { set(A, 0.62 * l, 0, (0.1 - 0.3 * l) * sd); set(F, 0.3 + 1.35 * l * w, 0, -0.5 * l * sd); set(H, 0.2 * l); }; q(B.armR, B.foreR, B.handR, 1, 1); q(B.armL, B.foreL, B.handL, -1, 0.86);
    if (c.speed < 2.6) { const a = g > 0 ? [B.thighL, B.shinL, B.footL, B.thighR, B.shinR, B.footR] : [B.thighR, B.shinR, B.footR, B.thighL, B.shinL, B.footL], w = g > 0 ? -1 : 1; set(a[0], 0.18 * l, 0, 0.12 * w); set(a[1], -1.0 * l); set(a[2], 0.34 * l); set(a[3], 1.02 * l, 0, -0.1 * w); set(a[4], -1.12 * l); set(a[5], 0.36 * l); ground(); } } },
  hit: { dur: 0.62, f: (u, s, c) => { base(0, s, c); const h = k(u, [0, 0, 0.07, 1, 0.28, 0.75, 1, 0]), l = k(u, [0, 0, 0.2, 1, 0.45, 0.75, 1, 0]), g = s.sg; add(B.hips, 0.06 * h - 0.1 * l, 0.26 * h * g); add(B.spine, 0.1 * h - 0.16 * l, 0.3 * h * g, 0.12 * h * g); add(B.chest, 0.16 * h - 0.12 * l, 0.45 * h * g, 0.14 * l * g); add(B.neck, 0.22 * h); add(B.head, 0.45 * h - 0.3 * l, -0.65 * h * g, 0.28 * l * g);
    set(B.armR, 0.65 * l, 0, 0.12 + 0.5 * l); set(B.foreR, 0.25 + 0.95 * l); set(B.handR, -0.4 * l); set(B.armL, 0.65 * l - 0.35 * h, 0, -0.12 - 0.6 * l); set(B.foreL, 0.3 + 1.2 * l); set(B.handL, -0.4 * l);
    if (c.speed < 1.8) { const back = g > 0 ? [B.thighL, B.shinL, B.footL, B.thighR, B.shinR, B.footR] : [B.thighR, B.shinR, B.footR, B.thighL, B.shinL, B.footL], w = g > 0 ? -1 : 1; set(back[0], -0.55 * l, 0, 0.1 * w); set(back[1], -0.6 * l); set(back[2], 0.6 * l); set(back[3], 0.55 * l, 0, -0.08 * w); set(back[4], -0.75 * l); set(back[5], 0.1 * l); ground(); } } },
  fall: { dur: 0.75, hold: true, f: (u, s) => { stand(0, s, 0); const w = pow(u, 1.7); arms(0.9, 0.7, 0.6); set(B.thighR, 0.5 * sin(u * PI)); lie(min(1, w * 1.02), 1, s, s.sg); P[HY] += 0.1 * sin(u * PI); } },
  // The knees go first, the trunk folds and turns after them, the arms trail; limbs land unevenly.
  dead: { dur: 1.1, hold: true, f: (u, s) => { stand(0, s, 0); const g = s.sg, kn = k(u, [0, 0, 0.36, 1, 0.8, 0.35, 1, 0]), sag = k(u, [0, 0, 0.3, 1, 0.75, 0.3, 1, 0]), q = s.o % 1; set(B.thighR, 0.75 * kn, 0, 0.12); set(B.shinR, -1.75 * kn); set(B.thighL, 0.3 * kn, 0, -0.1); set(B.shinL, -1.5 * kn); set(B.spine, 0.35 * sag * g, 0.4 * sag * g, 0.2 * sag * g); set(B.chest, 0.2 * sag * g, 0.3 * sag, 0.15 * sag); set(B.head, 0.5 * sag * g, 0, 0.3 * sag); set(B.armR, 0.5 * sag, 0, 0.35 * sag); set(B.foreR, 0.7 * sag); set(B.armL, -0.25 * sag, 0, -0.5 * sag); set(B.foreL, 0.5 * sag); ground();
    const w = ss(0.28, 0.92, u) ** 1.5; lie(w, g, s, g); add(B.spine, 0, 0.18 * w * g); add(B.chest, 0, 0.12 * w, 0.14 * w * (0.5 - q)); add(B.armR, 0.5 * w * q, 0, 0.45 * w * q); add(B.foreR, 0.7 * w * (1 - q)); add(B.armL, 0, 0, -0.55 * w * (1 - q)); add(B.thighR, 0.25 * w * q, 0, 0.14 * w); add(B.shinR, -0.7 * w * q); P[HY] += 0.02 * sin(ss(0.84, 1, u) * PI); } },
  getUp: { dur: 1.15, f: (u, s) => { stand(0, s, 0); const w = 1 - ss(0.15, 0.95, u), q = sin(ss(0.15, 1, u) * PI); set(B.thighR, 1.3 * q); set(B.shinR, -1.7 * q); set(B.thighL, 0.5 * q); set(B.shinL, -1.5 * q); set(B.spine, -0.5 * q); arms(0.5 * q, 0.2, 0.4 * q); ground(); lie(w * w * (3 - 2 * w), 1, s); } },
  aimPistol: { loop: true, f: (t, s, c) => { base(t, s, c); aimArms(false, 0, c); } },
  aimLong: { loop: true, f: (t, s, c) => { base(t, s, c); aimArms(true, 0, c); } },
  firePistol: { dur: 0.24, f: (u, s, c) => { base(0, s, c); aimArms(false, k(u, [0, 0.6, 0.12, 1, 1, 0]), c); } },
  fireLong: { dur: 0.28, f: (u, s, c) => { base(0, s, c); const h = k(u, [0, 0.6, 0.12, 1, 1, 0]); add(B.chest, 0.07 * h); aimArms(true, h, c); } },
  reload: { dur: 1.3, f: (u, s, c) => { base(0, s, c); const a = sin(PI * ss(0, 1, u)), g = sin(u * PI * 3); set(B.armR, 0.7, 0, -0.1); set(B.foreR, 1.0); set(B.armL, 0.55 + 0.35 * g, 0, 0.2); set(B.foreL, 1.3 - 0.4 * g); add(B.head, -0.35 * a); } },
  // Behind cover: down on the left knee, back rounded, head level; moving, a deep crouched walk.
  cover: { loop: true, f: (t, s, c) => {
    if (c.speed > 0.25) { crouch(t, s, 0.8); const w = c.phase * TAU, a = 0.42 * sin(w); set(B.thighR, 1.55 + a, 0, 0.14); set(B.shinR, -1.75 - 0.35 * max(0, cos(w))); set(B.thighL, 1.55 - a, 0, -0.14); set(B.shinL, -1.75 - 0.35 * max(0, -cos(w))); set(B.footR, 0.3); set(B.footL, 0.3); set(B.head, 0.42, 0); ground(); return; }
    const b = 0.014 * sin(t * 1.7 + s.o), hp = -0.2; set(B.hips, hp); set(B.spine, -0.3 + b); set(B.chest, -0.22 + b); set(B.neck, 0.22); set(B.head, 0.36, 0.28 * sin(t * 0.8 + s.o)); arms(0.75, 0.06, 1.45);
    set(B.thighR, 1.62 - hp, 0, 0.16); set(B.shinR, -2.08); set(B.footR, 0.46); set(B.thighL, 0.42 - hp, 0, -0.12); set(B.shinL, -1.9); set(B.footL, -0.75); P[HY] = 0.475 - HIP_Y; } },
  // Behind a wall or a pillar: up straight, close in, elbows tucked, looking to the open side.
  coverHigh: { loop: true, f: (t, s, c) => { base(t, s, c); const b = 0.014 * sin(t * 1.7 + s.o), q = c.side || 1; arms(0.45, -0.06, 1.95); add(B.spine, -0.05 + b); add(B.chest, -0.04 + b, -0.1 * q); set(B.head, 0.03, -0.4 * q + 0.12 * sin(t * 0.8 + s.o)); } },
  // Under arrest: fingers laced on the head (the arms are solved in characters.js), head bowed.
  arrest: { loop: true, f: (t, s, c) => { base(t, s, c); const b = 0.012 * sin(t * 1.6 + s.o); arms(1.9, 0.75, 2.1); set(B.spine, -0.03 + b); set(B.chest, -0.02 + b); set(B.neck, -0.08); set(B.head, -0.16, 0.1 * sin(t * 0.4)); } },
  // A constable holding someone by the upper arm.
  escort: { loop: true, f: (t, s) => { stand(t, s, 0); const b = 0.012 * sin(t * 1.6 + s.o); set(B.spine, -0.05 + b); set(B.chest, -0.05, 0.12); set(B.head, 0, 0.12 * sin(t * 0.5)); set(B.armL, 1.12 + b, 0, 0.1); set(B.foreL, 0.42); set(B.armR, 0.95 + b, 0, -0.1); set(B.foreR, 0.75); set(B.thighR, -0.1, 0, 0.1); set(B.shinR, -0.12); set(B.footR, 0.18); set(B.thighL, 0.16, 0, -0.08); set(B.shinL, -0.14); ground(); } },
  cower: { loop: true, f: (t, s) => { crouch(t, s, 1); const j = 0.02 * sin(t * 23 + s.o); set(B.armR, 2.3 + j, 0, -0.2); set(B.armL, 2.3 - j, 0, 0.2); set(B.foreR, 1.9); set(B.foreL, 1.9); set(B.head, -0.45 + j); set(B.spine, -0.5); } },
  handsUp: { loop: true, f: (t, s, c) => { base(t, s, c); const b = 0.03 * sin(t * 2 + s.o); set(B.armR, 2.75 + b, 0, -0.35); set(B.armL, 2.75 - b, 0, 0.35); set(B.foreR, 0.55); set(B.foreL, 0.55); set(B.head, 0.08); } },
  talk: { loop: true, f: (t, s) => { stand(t, s); const g = sin(t * 2.3 + s.o), h = sin(t * 3.7 + s.o * 2); set(B.armR, 0.45 + 0.25 * g, 0, 0.12 + 0.1 * h); set(B.foreR, 1.25 + 0.35 * h, 0, -0.15); if (s.o > 3) { set(B.armL, 0.35 + 0.2 * h, 0, -0.15); set(B.foreL, 1.1 + 0.3 * g); } add(B.head, 0.07 * h, 0.12 * g); add(B.chest, 0, 0.08 * g); } },
  phone: { loop: true, f: (t, s, c) => { base(t, s, c); set(B.armR, 0.75, 0, 0.35); set(B.foreR, 2.35, 0, -0.3); set(B.head, -0.05, -0.12, 0.14); } },
  vend: { loop: true, f: (t, s) => { stand(t, s); const g = sin(t * 3 + s.o), c2 = ss(0.6, 0.9, sin(t * 0.7 + s.o)); set(B.spine, -0.14); set(B.armR, 0.75 + 0.18 * g + 1.0 * c2, 0, 0.1); set(B.foreR, 0.95 - 0.25 * g - 0.4 * c2); set(B.armL, 0.7 - 0.18 * g, 0, -0.05); set(B.foreL, 1.0 + 0.2 * g); set(B.head, -0.22 + 0.3 * c2, 0.2 * sin(t * 0.6)); } },
  bat: { loop: true, period: 3.2, f: (t, s) => { stand(0, s, 0); const u = (t / 3.2) % 1, sw = k(u, [0, 0, 0.45, 0, 0.58, -0.7, 0.72, 1.2, 0.85, 1.0, 1, 0]); set(B.hips, -0.15, 0.9 - 0.5 * max(0, sw)); set(B.spine, -0.35, 0.1); set(B.chest, -0.2, 0.35 * -sw); set(B.head, 0.3, -0.9 + 0.4 * max(0, sw)); set(B.thighR, 0.45, 0, 0.14); set(B.shinR, -0.55); set(B.footR, 0.15); set(B.thighL, 0.45, 0, -0.18); set(B.shinL, -0.55); set(B.footL, 0.15); set(B.armR, 0.55 + sw * 0.95, 0, -0.28); set(B.armL, 0.62 + sw * 0.95, 0, 0.36); set(B.foreR, 0.5 - 0.2 * sw); set(B.foreL, 0.42 - 0.2 * sw); ground(); } },
  bowl: { loop: true, period: 4, f: (t, s) => { const u = (t / 4) % 1; if (u < 0.45) gait(u * 6, 3.5 * ss(0, 0.15, u), s); else stand(t, s, 0); const r = k(u, [0, 0, 0.44, 0, 0.56, -3.1, 0.66, -5.6, 0.8, -6.2, 0.81, -6.283, 1, -6.283]); if (u > 0.44 && u < 0.81) { set(B.armR, -r, 0, 0.12); set(B.foreR, 0.05); set(B.armL, 1.9 * (1 - ss(0.5, 0.64, u)), 0, -0.2); set(B.spine, -0.5 * ss(0.56, 0.68, u) * (1 - ss(0.72, 0.81, u))); set(B.thighL, 0.7 * ss(0.44, 0.55, u) * (1 - ss(0.7, 0.8, u))); set(B.thighR, -0.45 * ss(0.5, 0.6, u) * (1 - ss(0.68, 0.8, u))); ground(); } } },
  field: { loop: true, f: (t, s, c) => { if (c.speed > 0.3) return gait(c.phase, c.speed, s); stand(t, s); const d = 0.5 + 0.5 * sin(t * 0.9 + s.o); set(B.hips, -0.25 * d); set(B.spine, -0.35 * d); set(B.head, 0.45 * d); set(B.thighR, 0.75 * d, 0, 0.2); set(B.shinR, -0.95 * d); set(B.footR, 0.4 * d); set(B.thighL, 0.75 * d, 0, -0.2); set(B.shinL, -0.95 * d); set(B.footL, 0.4 * d); arms(0.75 * d, 0.12, 0.4); ground(); } },
  glide: { loop: true, f: (t, s, c) => glide(t, s, c) },
  sitCar: { loop: true, f: (t, s, c) => sit('car', t, s, c) }, sitBike: { loop: true, f: (t, s, c) => sit('bike', t, s, c) }, sitBus: { loop: true, f: (t, s) => perch(t, s) },
  sit: { loop: true, f: (t, s) => perch(t, s) },
  // Standing in a train, one hand on the rail overhead, giving with the coach.
  hang: { loop: true, f: (t, s, c) => { stand(t, s, 0); const w = 0.05 * sin(t * 2.1 + s.o) + 0.03 * sin(t * 3.3), v = 0.035 * sin(t * 1.3); set(B.hips, 0.02, 0.1, 0.05 + w); set(B.spine, -0.03, -0.05, -0.05 - w * 0.6); set(B.chest, -0.03, -0.12, -w * 0.5); set(B.head, -0.02, 0.3 * sin(t * 0.31 + s.o), -0.03); set(B.armR, 2.62 + v, 0, 0.12 - w); set(B.foreR, 0.5 - v); set(B.handR, -0.1); set(B.armL, -0.04 + w, 0, -0.1); set(B.foreL, 0.3); set(B.thighR, 0.07, -0.12, 0.13); set(B.shinR, -0.16); set(B.footR, 0.09); set(B.thighL, 0.02, 0.1, -0.15); set(B.shinL, -0.07); set(B.footL, 0.05); ground(); } },
  // Back against a wall, arms folded, one foot up on it.
  lean: { loop: true, f: (t, s) => { stand(t, s, 0); const b = 0.012 * sin(t * 1.6 + s.o); set(B.hips, 0.1); set(B.spine, 0.02 + b); set(B.chest, -0.04 + b); set(B.head, -0.04, 0.05 * sin(t * 0.6)); set(B.thighR, 0.75); set(B.shinR, -1.5); set(B.footR, 0.55); set(B.thighL, 0.06); set(B.shinL, -0.02); set(B.armR, 0.55, 0, -0.05); set(B.foreR, 1.55, 0, -1.1); set(B.armL, 0.6, 0, 0.05); set(B.foreL, 1.5, 0, 1.15); } },
  sitGround: { loop: true, f: (t, s) => floorSit(t, s) },
  eat: { dur: 2.8, f: (u, s, c) => { base(u * 2.8, s, c); const m = k(u, [0, 0, 0.14, 1, 0.24, 1, 0.38, 0.25, 0.52, 1, 0.62, 1, 0.78, 0.35, 1, 0]), chew = sin(u * 60) * (1 - m) * ss(0.2, 0.3, u) * (1 - ss(0.9, 1, u)), up = ss(0, 0.1, u) * (1 - ss(0.88, 1, u)); set(B.armR, 0.62 * up + 0.16 * m, 0, 0.1 + 0.16 * m); set(B.foreR, 0.2 + 1.05 * up + 0.92 * m, 0, -0.42 * m); set(B.handR, 0.25 * m); set(B.armL, 0.32 * up, 0, -0.05); set(B.foreL, 0.2 + 1.1 * up, 0, 0.3 * up); add(B.head, -0.16 * m + 0.015 * chew, 0.03 * chew); add(B.chest, -0.04 * m); } },
  openDoor: { dur: 0.45, f: (u, s) => { stand(0, s, 0); const a = k(u, [0, 0.1, 0.35, 1, 0.7, 0.9, 1, 0.3]); set(B.armR, 0.75 * a, 0, 0.05); set(B.foreR, 0.7 * a); set(B.chest, -0.08, -0.35 * a * (u > 0.4 ? -1 : 1)); set(B.spine, -0.08 * a); set(B.thighR, 0.25 * a); set(B.shinR, -0.3 * a); ground(); } },
  // enterCar / exitCar run from beside the seat to seated: the player code moves the root.
  enterCar: { dur: 0.62, f: (u, s, c) => { const w = ss(0.1, 0.95, u); blendTo(() => { stand(0, s, 0); const a = sin(PI * u); set(B.thighL, 1.2 * a, 0, 0.35 * a); set(B.shinL, -1.4 * a); set(B.spine, -0.35 * a); set(B.head, -0.3 * a); set(B.armR, 0.8 * a, 0, 0.3); ground(-0.12 * a); }, () => sit(c.bike ? 'bike' : 'car', 0, s, c), w); } },
  exitCar: { dur: 0.6, f: (u, s, c) => { const w = 1 - ss(0.05, 0.9, u); blendTo(() => { stand(0, s, 0); const a = sin(PI * u); set(B.thighR, 0.8 * a, 0, 0.3 * a); set(B.shinR, -1.0 * a); set(B.spine, -0.4 * a); ground(-0.1 * a); }, () => sit(c.bike ? 'bike' : 'car', 0, s, c), w); } },
  pullOut: { dur: 0.85, f: (u, s) => { stand(0, s, 0); const r = k(u, [0, 0, 0.3, 1, 0.45, 1, 1, 0]), y = k(u, [0, 0, 0.3, 0.1, 0.7, 1, 1, 0.3]); set(B.armR, 1.35 * r, 0, -0.1); set(B.armL, 1.3 * r, 0, 0.1); set(B.foreR, 0.2 + 1.0 * y); set(B.foreL, 0.2 + 1.0 * y); set(B.spine, -0.4 * r + 0.55 * y * r, -0.6 * y); set(B.chest, -0.15 * r, -0.5 * y); set(B.thighR, 0.55 * r); set(B.shinR, -0.5 * r); set(B.thighL, -0.3 * r); set(B.shinL, -0.3 * r); set(B.footL, 0.3 * r); ground(); } },
  // Dragged from the seat by the arm (c.haul: 1 to the right, −1 to the left): holds on to the wheel, comes folded
  // through the door, two stumbling steps, then flat on the face. The root goes from the seat to the ground (haul.js).
  hauledOut: { dur: 1.45, hold: true, f: (u, s, c) => { const t = u * 1.45, g = c.haul || 1, out = ss(0.16, 0.58, t), jerk = k(t, [0, 0, 0.1, 1, 0.22, 0.55, 0.36, 1, 0.66, 0]), run = ss(0.58, 0.76, t) * (1 - ss(0.95, 1.12, t)), q = k(t, [0.2, 1.15, 0.5, 1, 0.74, 0.5, 1, 0.62, 1.3, 0.4]), st = sin((t - 0.56) * 15);
    const near = g > 0 ? [B.armR, B.foreR, B.armL, B.foreL] : [B.armL, B.foreL, B.armR, B.foreR];
    blendTo(() => { stand(0, s, 0); set(B.thighR, 1.2 * q + 0.55 * st * run, 0, 0.14); set(B.shinR, -1.5 * q - 0.35 * max(0, -st) * run); set(B.footR, 0.3 * q); set(B.thighL, 0.95 * q - 0.55 * st * run, 0, -0.14); set(B.shinL, -1.45 * q - 0.35 * max(0, st) * run); set(B.footL, 0.3 * q);
      set(B.hips, -0.35 * q); set(B.spine, -0.5 * q - 0.1 * run); set(B.chest, -0.35 * q); set(B.neck, 0.1); set(B.head, 0.25 * q + 0.15 * run); ground(); }, () => sit('car', 0, s, c), 1 - out);
    add(B.hips, 0, 0, -0.08 * g * jerk); add(B.spine, 0, -0.2 * g * jerk, -0.2 * g * jerk); add(B.chest, 0, -0.2 * g * jerk, -0.16 * g * jerk); add(B.head, 0, -0.5 * g * jerk, 0.2 * g * jerk);
    const h = ss(0, 0.16, t) * (1 - ss(0.86, 1.02, t)), hold = ss(0.3, 0.55, t), m = (b, x, y, z, w) => { P[b * 3] = lerp(P[b * 3], x, w); P[b * 3 + 1] = lerp(P[b * 3 + 1], y, w); P[b * 3 + 2] = lerp(P[b * 3 + 2], z, w); }; // the held arm is drawn out; the other leaves the wheel late and flails
    m(near[0], 0.45, 0, 1.0 * g, h); m(near[1], 0.35, 0, 0, h); m(near[2], 1.0 + 0.5 * st * run, 0, -0.7 * g, hold); m(near[3], 0.7, 0, 0, hold);
    const w = ss(0.94, 1.38, t) ** 1.35; lie(w, -1, s, 0); m(near[0], 2.0, 0, 0.5 * g, w); m(near[1], 1.0, 0, 0, w); P[HY] += 0.05 * sin(ss(1.3, 1.45, t) * PI); } },
  // Shoved off a bike: tips over the far side with a leg trailing, lands on the shoulder, rolls on to the face.
  shovedOff: { dur: 1.45, hold: true, f: (u, s, c) => { const t = u * 1.45, g = c.haul || 1, off = ss(0.1, 0.44, t), tip = k(t, [0, 0, 0.34, 1, 0.6, 0.85, 0.95, 0]), w = ss(0.34, 0.74, t);
    blendTo(() => { stand(0, s, 0); set(B.thighR, 0.9, 0, 0.45); set(B.shinR, -1.0); set(B.thighL, 0.7, 0, -0.45); set(B.shinL, -1.25); set(B.spine, -0.25); arms(1.3, 0.75, 0.5); P[HY] = 0.14 - HIP_Y; }, () => sit('bike', 0, s, c), 1 - off);
    lie(w, -1, s, 0); add(B.hips, 0, 0, -0.75 * g * tip); add(B.spine, 0, 0, -0.3 * g * tip * (1 - w)); add(B.head, 0, 0, 0.35 * g * tip); P[HY] += 0.12 * tip * w; } },
  // Up from lying on the face: pushes off the hands, gets a knee under, stands.
  riseFront: { dur: 1.15, f: (u, s) => { stand(0, s, 0); const w = 1 - ss(0.12, 0.8, u), q = sin(ss(0.1, 1, u) * PI); set(B.thighR, 1.45 * q, 0, 0.1); set(B.shinR, -1.5 * q); set(B.footR, 0.2 * q); set(B.thighL, 0.35 * q, 0, -0.1); set(B.shinL, -1.7 * q); set(B.footL, -0.4 * q); set(B.spine, -0.6 * q); set(B.chest, -0.3 * q); set(B.head, 0.4 * q); arms(0.9 * q, 0.15, 0.35 * q); ground(); lie(w * w * (3 - 2 * w), -1, s, 0); } },
  // The one who drags them out: leans in through the door, throws the weight back, swings them past and away. The hands are
  // solved in characters.js takeHold().
  haul: { dur: 1.5, f: (u, s, c) => { const t = u * 1.5, g = c.haul || 1, L = k(t, [0, 0.2, 0.24, 1, 0.42, 0.95, 0.62, 0.5, 0.82, -0.15, 1.0, 0.5, 1.2, 0.15, 1.5, 0]), y = k(t, [0.24, 0, 0.66, 0.3, 0.98, -0.5, 1.25, 0]) * g, mv = ss(0.3, 0.45, t) * (1 - ss(1.3, 1.5, t)), st = sin((t - 0.3) * 11) * mv, deep = 1 + (c.low || 0) * max(0, L), sq = (c.low || 0) * k(t, [0, 0, 0.24, 1, 0.62, 1, 0.95, 0]); // deeper for a low car, and down on bent knees
    stand(0, s, 0); set(B.hips, -0.3 * L * deep, 0.3 * y); set(B.spine, -0.36 * L * deep, 0.4 * y); set(B.chest, -0.26 * L * deep, 0.5 * y); set(B.neck, 0.1 * L); set(B.head, 0.35 * L, -0.5 * y);
    const a = 0.45 * max(0, L) + 0.3 * st + 0.3 * abs(min(0, L)), b = -0.25 * max(0, L) - 0.3 * st + 0.45 * abs(min(0, L)), F = g > 0 ? [B.thighL, B.shinL, B.footL, B.thighR, B.shinR, B.footR] : [B.thighR, B.shinR, B.footR, B.thighL, B.shinL, B.footL];
    set(F[0], a + 0.3 * abs(L) + 1.1 * sq, 0, -0.12 * g); set(F[1], -1.7 * sq - 0.5 * abs(L) - 0.15 - 0.4 * max(0, st)); set(F[2], 0.1 + 0.5 * sq); set(F[3], b + 0.3 * abs(L) + 1.1 * sq, 0, 0.14 * g); set(F[4], -1.7 * sq - 0.45 * abs(L) - 0.15 - 0.4 * max(0, -st)); set(F[5], 0.1 + 0.5 * sq);
    const r = ss(0, 0.2, t) * (1 - ss(1.1, 1.4, t)); arms(1.15 * r, 0.1 * r, 0.25 + 0.5 * r); ground(); } },
  shove: { dur: 0.9, f: (u, s, c) => { const t = u * 0.9, L = k(t, [0, 0, 0.16, -0.2, 0.36, 1, 0.55, 0.85, 0.9, 0]), r = ss(0, 0.16, t) * (1 - ss(0.55, 0.85, t)), e = k(t, [0.1, 1.5, 0.24, 1.2, 0.4, 0.15, 0.9, 0.3]);
    stand(0, s, 0); set(B.hips, -0.22 * L); set(B.spine, -0.28 * L); set(B.chest, -0.2 * L); set(B.head, 0.35 * L); set(B.thighL, 0.65 * abs(L), 0, -0.1); set(B.shinL, -0.55 * abs(L)); set(B.thighR, -0.3 * max(0, L), 0, 0.1); set(B.shinR, -0.15 * abs(L)); arms(1.35 * r, 0.06, 0.2 + (e - 0.2) * r); ground(); } },
  pulledOut: { dur: 0.9, hold: true, f: (u, s) => { stand(0, s, 0); set(B.spine, -0.5 * (1 - u)); arms(1.2 * (1 - u), 0.6, 0.5); set(B.thighR, 0.8 * sin(u * PI)); set(B.shinR, -1.1 * sin(u * PI)); ground(-0.25 * sin(u * PI)); lie(ss(0.35, 1, u), -1, s); } },
  // Out over the shoulder: the back rounds and the knees come up, but loosely, one leg after the other,
  // the arms round in front, so that the head and limbs can be told apart all the way over.
  bail: { dur: 1.05, f: (u, s) => { stand(0, s, 0); const w = ss(0, 0.16, u) * (1 - ss(0.72, 1, u)), r = sin(u * PI * 2.2); const m = (b, x, z = 0, y = 0) => { P[b * 3] = lerp(P[b * 3], x, w); P[b * 3 + 1] = lerp(P[b * 3 + 1], y, w); P[b * 3 + 2] = lerp(P[b * 3 + 2], z, w); };
    m(B.spine, -0.24, 0.06); m(B.chest, -0.14, 0.08, 0.2); m(B.neck, 0.05, -0.2); m(B.head, 0.05, -0.38, -0.2); m(B.thighR, 1.45 + 0.2 * r, 0.2); m(B.shinR, -1.35 + 0.25 * r); m(B.footR, -0.35); m(B.thighL, 0.75 - 0.25 * r, -0.24); m(B.shinL, -0.95 - 0.3 * r); m(B.footL, -0.45); m(B.armR, 0.75, 0.95); m(B.foreR, 0.7); m(B.armL, 0.7, -0.75); m(B.foreL, 1.0);
    ground(); P[0] = -TAU * ss(0.05, 0.85, u); P[HY] = lerp(P[HY], 0.68 - HIP_Y, w); if (u >= 0.85) P[0] = 0; } },
};

const tA = new Float32Array(POSE_LEN), tB = new Float32Array(POSE_LEN);
function blendTo(fa, fb, w) {
  const out = P;
  tA.fill(0); tB.fill(0);
  P = tA; fa(); P = tB; fb(); P = out;
  for (let i = 0; i < POSE_LEN; i++) out[i] = lerp(tA[i], tB[i], w);
}

// Evaluates a clip into `out`. t = seconds since it started.
export function evalClip(name, t, seed, ctx, out) {
  const c = CLIPS[name] || CLIPS.idle;
  P = out; out.fill(0);
  c.f(c.loop ? t : Math.min(1, t / c.dur), seed, ctx);
}

// ---------- Round 6: blows, a throw, a limp, and different ways to go down (ctx.fall: 1 on the back, −1 on the face) ----------
const plant = (c) => { if (c.speed < 0.4) { set(B.thighR, -0.3, 0, 0.12); set(B.shinR, -0.2); set(B.footR, 0.35); set(B.thighL, 0.42, 0, -0.12); set(B.shinL, -0.5); set(B.footL, 0.08); ground(); } };
const trunk = (yaw, pitch) => { set(B.hips, pitch * 0.3, yaw * 0.4, 0); set(B.spine, pitch * 0.4, yaw * 0.3); set(B.chest, pitch * 0.4, yaw * 0.4); set(B.head, -pitch * 0.6, -yaw * 0.7); };
Object.assign(CLIPS, {
  // Both hands on it, up past the right shoulder, then round and down across the body.
  swing: { dur: 0.66, f: (u, s, c) => { base(0, s, c); const w = k(u, [0, 0, 0.32, 1, 0.5, 0, 1, 0]), h = k(u, [0, 0, 0.32, 0, 0.5, 1, 0.68, 1, 1, 0]); trunk(-0.95 * w + 0.95 * h, 0.12 * w - 0.32 * h);
    set(B.armR, 0.5 + 1.75 * w + 0.65 * h, 0, 0.45 * w - 0.35 * h); set(B.foreR, 0.7 + 1.1 * w - 0.45 * h); set(B.armL, 0.5 + 1.25 * w + 0.6 * h, 0, 0.55 * w + 0.35 * h); set(B.foreL, 0.9 + 0.7 * w - 0.3 * h); plant(c); } },
  // One-handed: drawn back at the hip, then driven or chopped forward with the shoulder behind it.
  stab: { dur: 0.46, f: (u, s, c) => { base(0, s, c); const w = k(u, [0, 0, 0.3, 1, 0.46, 0, 1, 0]), h = k(u, [0, 0, 0.3, 0, 0.46, 1, 0.64, 1, 1, 0]); trunk(-0.6 * w + 0.75 * h, -0.1 - 0.16 * h);
    set(B.armR, 0.3 + 1.5 * w + 1.05 * h, 0, 0.35 * w - 0.15 * h); set(B.foreR, 0.8 + 1.0 * w - 0.6 * h); set(B.armL, 0.55, 0, 0.05); set(B.foreL, 1.6 - 0.4 * h); plant(c); } },
  throwOver: { dur: 0.8, f: (u, s, c) => { base(0, s, c); const w = k(u, [0, 0, 0.34, 1, 0.5, 0, 1, 0]), h = k(u, [0, 0, 0.36, 0, 0.5, 1, 0.66, 0.8, 1, 0]); trunk(-0.8 * w + 0.8 * h, 0.22 * w - 0.4 * h);
    set(B.armR, 2.5 * w + 1.5 * h, 0, 0.5 * w - 0.1 * h); set(B.foreR, 0.3 + 1.5 * w + 0.05 * h); set(B.armL, 1.3 * w + 0.2 * h, 0, -0.15); set(B.foreL, 0.3 + 0.3 * w); plant(c); } },
  // The right leg is hurt: it is swung stiff, the body dips over it and a hand goes to the thigh.
  limp: { loop: true, f: (t, s, c) => { gait(c.phase, Math.min(1.7, Math.max(0.7, c.speed)), s); const q = sin(c.phase * TAU); add(B.hips, -0.08, 0, 0.09 * q); add(B.spine, -0.14, 0, -0.07 * q); P[B.shinR * 3] *= 0.2; P[B.thighR * 3] *= 0.5; add(B.thighR, 0.1, 0, 0.12); set(B.armR, 0.32, 0, 0.02); set(B.foreR, 0.45); set(B.armL, -0.04 + 0.2 * q, 0, -0.16); add(B.head, 0.1); ground(-0.03 * max(0, q)); } },
  // In the sea. Front crawl: one arm pulls down and back while the other comes over, the body rolls with them, the
  // legs flutter. Upright: the arms scull, the legs circle. `plunge` is the dive from a wall; `clamber` the way back up it.
  swim: { loop: true, f: (t, s, c) => { const w = t * 3.9 * (c.stroke || 1), q = sin(w), a = (o) => { const u = ((w + o) / TAU) % 1; return u < 0.55 ? lerp(3.0, 0.15, u / 0.55) : lerp(0.15, -3.28, (u - 0.55) / 0.45); }, e = (o) => { const u = ((w + o) / TAU) % 1; return 0.25 + 1.15 * sin(PI * clamp((u - 0.5) / 0.5, 0, 1)) + 0.35 * sin(PI * clamp(u / 0.55, 0, 1)); };
    set(B.hips, -1.36, 0, 0.16 * q); set(B.spine, 0.06, 0.16 * q); set(B.chest, 0.12, 0.2 * q); set(B.neck, 0.35, -0.12 * q); set(B.head, 0.5, -0.3 * q);
    set(B.armR, a(0), 0, 0.14); set(B.armL, a(PI), 0, -0.14); set(B.foreR, e(0)); set(B.foreL, e(PI)); set(B.handR, 0.1); set(B.handL, 0.1);
    const f = sin(w * 2.6); set(B.thighR, 0.22 * f, 0, 0.04); set(B.thighL, -0.22 * f, 0, -0.04); set(B.shinR, -0.22 - 0.2 * max(0, -f)); set(B.shinL, -0.22 - 0.2 * max(0, f)); set(B.footR, -0.9); set(B.footL, -0.9); P[HY] = 1.1 - HIP_Y; } },
  tread: { loop: true, f: (t, s) => { const q = sin(t * 2.7), r = cos(t * 2.7), p = sin(t * 3.4); set(B.hips, -0.2); set(B.spine, 0.04); set(B.chest, 0.06); set(B.neck, 0.06); set(B.head, 0.1, 0.25 * sin(t * 0.5));
    set(B.armR, 0.75 + 0.14 * r, 0.35 * q, 0.85 + 0.22 * q); set(B.armL, 0.75 + 0.14 * r, -0.35 * q, -0.85 - 0.22 * q); set(B.foreR, 0.55); set(B.foreL, 0.55);
    set(B.thighR, 0.55 + 0.4 * p, 0, 0.2); set(B.thighL, 0.55 - 0.4 * p, 0, -0.2); set(B.shinR, -0.95 + 0.4 * cos(t * 3.4)); set(B.shinL, -0.95 - 0.4 * cos(t * 3.4)); set(B.footR, -0.4); set(B.footL, -0.4); P[HY] = -0.02 + 0.03 * p; } },
  plunge: { dur: 0.9, hold: true, f: (u, s) => { stand(0, s, 0); const w = ss(0.05, 0.5, u), d = ss(0.35, 0.95, u); arms(2.9 * w, 0.05, 0.1); set(B.hips, -0.35 * w - 1.25 * d); set(B.spine, -0.25 * w * (1 - d)); set(B.head, 0.25 * w - 0.3 * d); const q = sin(PI * clamp(u / 0.3, 0, 1)); set(B.thighR, 0.7 * q); set(B.shinR, -1.1 * q); set(B.thighL, 0.35 * q); set(B.shinL, -0.8 * q); set(B.footR, -0.8 * w); set(B.footL, -0.8 * w); } },
  clamber: { loop: true, f: (t, s) => { stand(0, s, 0); const q = sin(t * 7.5); set(B.hips, -0.45); set(B.spine, -0.25, 0.1 * q); set(B.chest, -0.15, 0.12 * q); set(B.head, 0.5); set(B.armR, 1.75 + 0.6 * q, 0, 0.15); set(B.armL, 1.75 - 0.6 * q, 0, -0.15); set(B.foreR, 0.7 - 0.4 * q); set(B.foreL, 0.7 + 0.4 * q); set(B.thighR, 0.95 - 0.65 * q, 0, 0.12); set(B.shinR, -1.2 + 0.4 * q); set(B.thighL, 0.95 + 0.65 * q, 0, -0.12); set(B.shinL, -1.2 - 0.4 * q); } },
  // Lifted off the feet and thrown.
  dieThrown: { dur: 0.9, hold: true, f: (u, s, c) => { stand(0, s, 0); const d = c.fall || 1, w = pow(min(1, u / 0.62), 1.4), a = sin(min(1, u / 0.62) * PI); set(B.spine, -0.5 * a * d); set(B.chest, -0.35 * a * d); set(B.head, -0.5 * a * d); arms(1.3 * a * d, 0.6 * a, 0.5 * a, 0.2); set(B.thighR, 0.8 * a, 0, 0.12); set(B.thighL, 0.45 * a, 0, -0.2); set(B.shinR, -0.7 * a); set(B.shinL, -0.3 * a); lie(w, d, s, s.sg); add(B.armR, 0, 0, 0.55 * w); add(B.armL, -0.2 * w, 0, -0.5 * w); add(B.foreR, -0.4 * w); add(B.foreL, -0.75 * w); P[HY] += 0.2 * a + 0.03 * sin(ss(0.66, 0.9, u) * PI); } },
  // Turned round by the hit, then down on the other side.
  dieSpin: { dur: 1.05, hold: true, f: (u, s, c) => { stand(0, s, 0); const d = c.fall || 1, r = ss(0, 0.75, u), w = pow(ss(0.3, 0.95, u), 1.3), a = sin(r * PI); set(B.chest, -0.1 * a, 0.5 * a * s.sg, 0.2 * a); arms(0.6 * a, 0.9 * a, 0.4 * a); set(B.thighR, 0.5 * a, 0, 0.1); set(B.shinR, -0.9 * a); set(B.shinL, -0.6 * a); ground(); lie(w, d, s, 0); P[1] = 2.7 * s.sg * r; add(B.armR, 0.3 * w, 0, 0.35 * w); add(B.thighL, 0.3 * w); add(B.shinL, -0.7 * w); } },
  // Stiff as a plank: a bat to the head.
  dieFlat: { dur: 0.62, hold: true, f: (u, s, c) => { stand(0, s, 0); const d = c.fall || 1, w = pow(min(1, u / 0.86), 1.9), q = k(u, [0, 0.3, 0.3, 1, 0.9, 0.25, 1, 0.12]); set(B.thighR, 1.15 * q, 0, 0.1); set(B.shinR, -1.3 * q); set(B.thighL, 0.75 * q, 0, -0.12); set(B.shinL, -1.35 * q); set(B.spine, -0.42 * q, 0.15 * q * s.sg); set(B.chest, -0.3 * q); arms(0.15 + 0.7 * q, 0.25, 0.3 + 0.7 * q); ground(); lie(w, d, s, 0); add(B.spine, -0.34 * q); add(B.chest, -0.24 * q); add(B.thighR, 0.9 * q); add(B.shinR, -1.0 * q); add(B.thighL, 0.55 * q); add(B.shinL, -0.9 * q); set(B.head, 0.5 * d * sin(min(1, u * 2) * PI) - 0.35 * q, 0.4 * s.sg); P[HY] += 0.035 * sin(ss(0.84, 1, u) * PI); } },
  // The lights go out: straight down through the knees, then over.
  dieDrop: { dur: 0.8, hold: true, f: (u, s, c) => { stand(0, s, 0); const d = c.fall || 1, q = k(u, [0, 0, 0.45, 1, 1, 0]), w = pow(ss(0.3, 0.95, u), 1.2); set(B.thighR, 1.2 * q, 0, 0.15); set(B.shinR, -2.1 * q); set(B.thighL, 1.0 * q, 0, -0.18); set(B.shinL, -2.0 * q); set(B.head, -0.5 * q, 0, 0.3 * q * s.sg); set(B.spine, -0.3 * q); ground(); lie(w, d, s, s.sg); add(B.thighR, 0.5 * w, 0, 0.12 * w); add(B.shinR, -0.9 * w); } },
  // Down but not gone: curled round the wound on the back, or dragging along on the elbows.
  clutch: { loop: true, f: (t, s) => { stand(0, s, 0); lie(1, 1, s, 0.6 * s.sg); const a = sin(t * 2.6 + s.o), b = sin(t * 1.7); set(B.armR, 0.75, 0, -0.32); set(B.foreR, 1.55 + 0.05 * a); set(B.armL, 0.7, 0, 0.36); set(B.foreL, 1.6 - 0.05 * a); set(B.thighR, 0.8 + 0.25 * a, 0, 0.1); set(B.shinR, -1.3 - 0.2 * a); set(B.thighL, 0.35 + 0.2 * b, 0, -0.12); set(B.shinL, -0.7 - 0.25 * b); set(B.chest, -0.22 - 0.05 * a); set(B.head, -0.3 + 0.12 * b, 0.35 * a); } },
  crawl: { loop: true, f: (t, s) => { stand(0, s, 0); lie(1, -1, s, 0); const a = sin(t * 3.1), b = -a; set(B.spine, 0.18); set(B.chest, 0.28, 0.16 * a); set(B.head, 0.45, 0.15 * a); set(B.armR, 2.2 + 0.45 * a, 0, 0.45); set(B.foreR, 1.0 - 0.45 * a); set(B.armL, 2.2 + 0.45 * b, 0, -0.45); set(B.foreL, 1.0 - 0.45 * b); set(B.thighR, 0.3 + 0.35 * b, 0, 0.35); set(B.shinR, -0.6 - 0.5 * b); set(B.thighL, 0.02, 0, -0.1); set(B.shinL, -0.12); P[HY] += 0.03; } },
  stillBack: { dur: 0.1, hold: true, f: (u, s) => { stand(0, s, 0); lie(1, 1, s, s.sg); set(B.armR, 0.25, 0, -0.12); set(B.foreR, 1.45); set(B.armL, 0.05, 0, -0.75); set(B.foreL, 0.12); set(B.thighL, 0.35, 0, -0.2); set(B.shinL, -0.8); } },
  stillFace: { dur: 0.1, hold: true, f: (u, s) => { stand(0, s, 0); lie(1, -1, s, 0); set(B.armR, 2.3, 0, 0.4); set(B.foreR, 0.6); } },
});

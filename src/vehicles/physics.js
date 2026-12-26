// Vehicle dynamics: a planar bicycle model with load transfer, a friction circle and a
// sprung body on top. Pure maths; no three.js, no allocation in the step.
//
// Body-frame signs: `u` forward speed, `w` lateral speed (+ right), `r` yaw rate (+ clockwise).
// roll > 0 = right side down, pitch > 0 = nose up.
const G9 = 9.81;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };

const SLIP_PEAK = 0.13; // rad: slip angle of peak lateral force
// Normalised lateral force vs slip: rises to 1 at the peak, then falls to `slide`.
function tyre(slip, slide) {
  const x = Math.abs(slip) / SLIP_PEAK, s = slip < 0 ? -1 : 1;
  if (x < 1) return s * x * (1.5 - 0.5 * x * x);
  return s * (1 - (1 - slide) * Math.min(1, (x - 1) / 2.2));
}

const SURF = { road: 1, footpath: 0.97, plaza: 0.97, block: 0.93, grass: 0.72, sand: 0.58, rail: 0.7, water: 0.3 };
const SURF_DRAG = { road: 0, footpath: 0, plaza: 0, block: 0.1, grass: 0.55, sand: 1.5, rail: 0.9, water: 6 };

export function initState(v) {
  Object.assign(v, {
    yawRate: 0, steer: 0, steerAngle: 0, ax: 0, ay: 0, slip: 0, slipF: 0, slipR: 0, spin: 0, rpm: 0.12, gear: 1, shiftT: 0,
    roll: 0, rollV: 0, pitch: 0, pitchV: 0, tip: 0, tipV: 0, tipped: false, tipDir: 0, tipT: 0, y: 0, vy: 0, gPitch: 0, gRoll: 0,
    surf: 'road', wheelAng: 0, wheelAngR: 0, drifting: false, airborne: false, asleep: false, still: 0, gy: [0, 0, 0, 0], gyi: 0,
  });
}

// World callbacks: env = { groundY(x,z), surface(x,z), wet }.
export function stepVehicle(v, dt, env, full) {
  const s = v.spec, c = v.ctrl, h = v.heading;
  const fx = Math.sin(h), fz = -Math.cos(h), rx = Math.cos(h), rz = Math.sin(h);
  let u = v.vel.x * fx + v.vel.z * fz, w = v.vel.x * rx + v.vel.z * rz;
  const a = -s.zF, b = s.zR, L = s.wheelbase, m = s.mass, I = s.inertia;

  groundSamples(v, env, fx, fz, rx, rz, full);
  const alive = !v.destroyed && !v.tipped && !v.sunk;
  const driven = !!v.driver && alive;
  const thr = driven ? clamp(c.throttle || 0, -1, 1) : 0, brk = driven ? clamp(c.brake || 0, 0, 1) : v.driver || v.tipped ? 0 : 0.14;
  const hb = driven ? !!c.handbrake : !v.driver && !v.tipped && Math.abs(u) < 2.5; // an abandoned car rolls on in gear, then stops

  if (v.tipped) return tippedStep(v, dt, fx, fz, rx, rz, u, w);

  // ---- steering ----
  const want = driven ? clamp(c.steer || 0, -1, 1) : 0;
  const rate = s.steerRate * (want === 0 || Math.sign(want) !== Math.sign(v.steer) ? 1.6 : 1) * dt;
  v.steer += clamp(want - v.steer, -rate, rate);
  const mu = s.mu * (SURF[v.surf] ?? 0.95) * (1 - 0.3 * env.wet) * (v.flat ? 0.8 : 1);
  const u2 = Math.max(1, u * u);
  let gripAsk = s.grip;
  if (s.tipG && v.driver !== 'player') gripAsk = Math.min(gripAsk, (0.72 * s.tipG) / mu); // AI autos corner sanely
  const limit = Math.min(s.steer, Math.atan((L * mu * G9 * gripAsk) / u2) + SLIP_PEAK * 0.75 * Math.min(1, Math.abs(u) / 8));
  v.steerLimit = limit;
  let delta = v.steer * limit;
  const beta = Math.abs(u) > 3 ? Math.atan2(w, Math.abs(u)) : 0;
  if (u > 4) delta = clamp(delta + beta * s.assist, -s.steer, s.steer); // the driver's hands catch the slide
  v.steerAngle = delta;
  const cd = Math.cos(delta), sd = Math.sin(delta);

  // ---- loads ----
  const N = m * G9 * (v.airborne ? 0.05 : 1);
  const transfer = clamp((v.ax * s.cg) / (L * G9), -0.32, 0.32);
  const Nf = N * clamp(s.fShare - transfer, 0.08, 0.92), Nr = N - Nf;

  // ---- engine ----
  const speed = Math.abs(u);
  gearbox(v, s, speed, thr, dt);
  let drive = 0;
  if (thr !== 0 && !v.airborne) {
    if (thr > 0) {
      const cut = v.shiftT > 0 ? 0.35 : 1;
      drive = thr * Math.min(s.a0, s.power / Math.max(speed, 1.5)) * m * cut * (0.9 + 0.1 * Math.sin(v.rpm * 3)) * (v.health < 350 ? 0.75 : 1);
      if (u < -0.5) drive = m * s.brake * G9 * 0.8; // rolling backwards: brake first
    } else {
      if (u > 0.8) drive = -m * s.brake * G9 * 0.7 * -thr;
      else if (u > -s.rev) drive = thr * m * s.a0 * 0.62 * (1 + u / s.rev);
    }
  } else if (speed > 0.6) drive = -Math.sign(u) * m * s.engBrake * Math.min(1, speed / 6);

  const capU = (m * speed) / dt; // never let friction reverse the motion within a step
  let fxF = 0, fxR = 0;
  if (thr === 0) { const d = clamp(drive, -capU, capU); fxF = s.drive === 'r' ? 0 : s.drive === 'f' ? d : d * 0.5; fxR = d - fxF; }
  else { fxF = s.drive === 'r' ? 0 : s.drive === 'f' ? drive : drive * 0.45; fxR = drive - fxF; }
  if (brk > 0) { const B = Math.min(brk * s.brake * m * G9 * 1.05, capU) * -Math.sign(u); fxF += B * 0.64; fxR += B * 0.36; }
  let latR = 1;
  if (hb) { fxR = -Math.sign(u) * Math.min(Nr * mu * s.hbrake, capU * 0.5); latR = speed > 3 ? s.hbGrip : 1; }

  // ---- axles ----
  const muF = mu, muR = mu * s.muRear;
  const maxF = muF * Nf, maxR = muR * Nr;
  let wheelspin = 0;
  if (Math.abs(fxF) > maxF * 0.98) { if (thr) wheelspin = Math.max(wheelspin, Math.abs(fxF) / maxF - 0.98); fxF = Math.sign(fxF) * maxF * (thr ? 0.9 : 0.96); }
  if (Math.abs(fxR) > maxR * 0.98) { if (thr) wheelspin = Math.max(wheelspin, Math.abs(fxR) / maxR - 0.98); fxR = Math.sign(fxR) * maxR * (thr ? 0.88 : 0.94); }
  const latF = Math.sqrt(Math.max(0.12, 1 - (fxF / maxF) ** 2)), latRR = Math.sqrt(Math.max(0.12, 1 - (fxR / maxR) ** 2)) * latR;
  const vlF = (w + a * v.yawRate) * cd - u * sd, vgF = u * cd + (w + a * v.yawRate) * sd;
  const vlR = w - b * v.yawRate;
  const eps = 1.2;
  const sF = Math.atan2(vlF, Math.max(eps, Math.abs(vgF))), sR = Math.atan2(vlR, Math.max(eps, speed));
  let fyF = -maxF * latF * tyre(sF, s.slide), fyR = -maxR * latRR * tyre(sR, s.slide);
  // At low speed cap each force to what stops the sideways motion in one step (no jitter).
  const cF = Math.abs(vlF) / (dt * (1 / m + (a * a) / I)) * 0.8, cR = Math.abs(vlR) / (dt * (1 / m + (b * b) / I)) * 0.8;
  fyF = clamp(fyF, -cF, cF); fyR = clamp(fyR, -cR, cR);

  // ---- sum ----
  const surfDrag = (SURF_DRAG[v.surf] || 0) * m * Math.min(1, speed / 3);
  let F = fxR + fxF * cd - fyF * sd - m * s.dragC * u * speed - Math.sign(u) * Math.min(capU, m * s.rollRes * Math.min(1, speed) + surfDrag);
  const Y = fyR + fyF * cd + fxF * sd;
  const T = a * (fyF * cd + fxF * sd) - b * fyR;
  const ax = F / m, ay = Y / m;
  v.vel.x += (fx * ax + rx * ay) * dt; v.vel.z += (fz * ax + rz * ay) * dt;
  v.yawRate += (T / I) * dt;
  v.yawRate *= Math.max(0, 1 - s.yawDamp * dt * (Math.abs(want) < 0.05 ? 1.8 : 1));
  v.yawRate = clamp(v.yawRate, -3.6, 3.6);
  // Settle completely when nothing is asked of the car.
  if (speed < 0.35 && thr === 0) { const k = Math.max(0, 1 - 9 * dt); v.vel.x *= k; v.vel.z *= k; v.yawRate *= k; }
  v.heading = wrap(v.heading + v.yawRate * dt);
  v.pos.x += v.vel.x * dt; v.pos.z += v.vel.z * dt;
  v.ax += (ax - v.ax) * 0.25; v.ay += (ay - v.ay) * 0.25;
  v.speed = v.vel.x * Math.sin(v.heading) - v.vel.z * Math.cos(v.heading);

  // ---- slip telemetry ----
  const moving = Math.min(1, Math.hypot(u, w) / 3);
  v.slipF = Math.max(0, Math.abs(sF) - SLIP_PEAK * 1.1) * moving; v.slipR = Math.max(0, Math.abs(sR) - SLIP_PEAK * 1.1) * moving;
  const lock = (hb && speed > 2 ? 0.55 : 0) + (brk > 0.8 && speed > 5 && s.brake >= mu ? 0.3 : 0);
  const slip = clamp(Math.max(v.slipF, v.slipR) * 2.2 + Math.min(1, wheelspin * 1.2) * (speed < 14 ? 0.9 : 0.4) + lock, 0, 1);
  v.slip += (slip - v.slip) * 0.3;
  v.spin = wheelspin;
  v.drifting = Math.abs(beta) > 0.2 && speed > 5;

  bodyMotion(v, s, dt, ay, ax);
  v.wheelAng = (v.wheelAng + (u / s.wheelR) * dt) % (Math.PI * 2);
  v.wheelAngR = (v.wheelAngR + ((hb ? 0 : u) / s.wheelR + wheelspin * 14 * Math.sign(thr || 1)) * dt) % (Math.PI * 2);
}

function gearbox(v, s, speed, thr, dt) {
  if (v.shiftT > 0) v.shiftT -= dt;
  let g = v.gear;
  if (thr < 0 && v.speed < 0.5) { v.gear = -1; v.rpm += (0.2 + 0.7 * Math.min(1, speed / s.rev) - v.rpm) * 0.2; return; }
  if (g < 1) g = 1;
  const top = s.gearTop;
  if (v.shiftT <= 0) {
    if (g < s.gears && speed > top[g - 1] * (thr > 0.5 ? 0.94 : 0.7)) { g++; v.shiftT = 0.16; }
    else if (g > 1 && speed < top[g - 2] * (thr > 0.5 ? 0.72 : 0.5)) { g--; v.shiftT = thr > 0 ? 0.1 : 0; }
  }
  v.gear = g;
  const on = !!v.driver && !v.destroyed;
  const target = on ? Math.max(0.14 + 0.2 * Math.max(0, thr) * (speed < 3 ? 1 : 0), Math.min(1, speed / top[g - 1])) + Math.min(0.25, v.spin * 0.3) : 0;
  v.rpm += (Math.min(1, target) - v.rpm) * (v.shiftT > 0 ? 0.12 : 0.22);
}

function groundSamples(v, env, fx, fz, rx, rz, full) {
  const s = v.spec, P = v.pos, W = s.wheelPos, n = 4;
  const one = (i) => {
    // Four contact points even for 2–3 wheels: keeps pitch and roll well defined.
    const x = i % 2 ? -s.hx * 0.8 : s.hx * 0.8, z = i < 2 ? s.zF : s.zR;
    const px = P.x + rx * x - fx * z, pz = P.z + rz * x - fz * z;
    const y = env.groundY(px, pz), old = v.gy[i];
    if (y - old > 0.09 && y - old < 0.6 && Math.abs(v.speed) > 1) { // mounting a kerb
      const k = 1 - 0.035 * s.kerb; v.vel.x *= k; v.vel.z *= k;
      v.vy += Math.min(1.1, 0.055 * Math.abs(v.speed)) * s.kerb * 0.8;
      v.pitchV += (i < 2 ? 1 : -1) * 0.02 * Math.min(12, Math.abs(v.speed)) * s.kerb; v.rollV += (i % 2 ? 1 : -1) * 0.02 * Math.min(12, Math.abs(v.speed)) * s.kerb;
      v.kerbHit = Math.min(1, Math.abs(v.speed) / 20);
    }
    v.gy[i] = y;
  };
  if (full || v.freshGround) { for (let i = 0; i < n; i++) one(i); v.freshGround = false; }
  else if (Math.abs(v.speed) > 0.3) { one(v.gyi); v.gyi = (v.gyi + 1) % n; }
  if (full || v.gyi === 0 || v.surfT === undefined) { v.surf = env.surface(P.x, P.z) || 'road'; v.surfT = 0; }
  const g = v.gy, mean = (g[0] + g[1] + g[2] + g[3]) / 4;
  v.gyMean = v.surf === 'water' ? -1.4 : mean;
  v.gPitch = Math.atan2((g[0] + g[1]) / 2 - (g[2] + g[3]) / 2, s.wheelbase);
  v.gRoll = Math.atan2((g[1] + g[3]) / 2 - (g[0] + g[2]) / 2, s.width * 0.8);
}

function bodyMotion(v, s, dt, ay, ax) {
  // Heave on the springs, falling freely when the ground drops away.
  const d = v.gyMean - v.y;
  let acc = 260 * d - 22 * v.vy; if (acc < -G9) acc = -G9; if (acc > 120) acc = 120;
  v.vy += acc * dt; v.y += v.vy * dt;
  v.airborne = d < -0.22;
  v.pos.y = v.y;
  if (s.twoWheeler) {
    // Lean into the corner so that gravity balances the turn.
    const target = clamp(Math.atan(ay / G9) * 1.02, -0.95, 0.95) * Math.min(1, Math.abs(v.speed) / 3);
    v.rollV += (110 * (target - v.roll) - 17 * v.rollV) * dt; v.roll += v.rollV * dt;
  } else {
    const wn = s.rollHz * 6.283, target = clamp(-(ay / G9) * s.roll, -0.3, 0.3);
    v.rollV += (wn * wn * (target - v.roll + v.tip) - 2 * s.rollDamp * wn * (v.rollV - v.tipV)) * dt; v.roll += v.rollV * dt;
  }
  const wp = s.rollHz * 1.15 * 6.283, pt = clamp((ax / G9) * s.pitch, -0.12, 0.12) + v.gPitch;
  v.pitchV += (wp * wp * (pt - v.pitch) - 2 * Math.max(0.3, s.rollDamp) * wp * v.pitchV) * dt; v.pitch += v.pitchV * dt;

  // Rigid tipping about the outer wheels (autorickshaws).
  if (s.tipG) {
    const hgt = s.cg, ht = s.tipHalf, side = v.tip !== 0 ? Math.sign(v.tip) : ay > 0 ? -1 : 1; // lean away from the turn
    const A = -side * ay, T = Math.abs(v.tip), k = hgt * hgt + ht * ht;
    const acc2 = (A * (hgt * Math.cos(T) + ht * Math.sin(T)) - G9 * (ht * Math.cos(T) - hgt * Math.sin(T))) / k;
    let q = v.tipV * side + acc2 * dt, t = T + q * dt;
    if (t <= 0) { t = 0; q = q < -0.6 ? -q * 0.25 : 0; }
    v.tip = t * side; v.tipV = q * side;
    if (t > Math.atan(ht / hgt) + 0.12) { v.tipped = true; v.tipDir = side; v.tipT = 0; }
  }
}

function tippedStep(v, dt, fx, fz, rx, rz, u, w) {
  const s = v.spec, sp = Math.hypot(v.vel.x, v.vel.z), f = Math.max(0, 1 - (5.2 * dt) / Math.max(0.01, sp));
  v.vel.x *= f; v.vel.z *= f; v.yawRate *= Math.max(0, 1 - 1.6 * dt);
  v.pos.x += v.vel.x * dt; v.pos.z += v.vel.z * dt; v.heading = wrap(v.heading + v.yawRate * dt);
  v.speed = v.vel.x * Math.sin(v.heading) - v.vel.z * Math.cos(v.heading);
  v.tipT += dt; v.slip = Math.min(1, sp / 5); v.rpm *= 0.97; v.steer *= 0.95; v.steerAngle = v.steer * 0.4; v.ax *= 0.9; v.ay *= 0.9;
  const rest = s.twoWheeler ? 1.22 : 1.42;
  if (v.righting > 0) { // being heaved back onto its wheels
    v.righting -= dt; const k = clamp(v.righting / 0.9, 0, 1); v.tip = v.tipDir * rest * k * k * (3 - 2 * k); v.tipV = 0;
    if (v.righting <= 0) { v.tipped = false; v.tip = 0; v.tipV = 0; v.tipT = 0; v.righting = 0; v.rollV = v.tipDir * -0.8; v.roll = 0; }
  } else {
    let q = v.tipV * v.tipDir + G9 * Math.sin(Math.abs(v.tip)) * 0.9 * dt, t = Math.abs(v.tip) + q * dt;
    if (t > rest) { t = rest; if (q > 1.2) { v.tipSlam = q; } q = q > 0.6 ? -q * 0.22 : 0; }
    v.tip = t * v.tipDir; v.tipV = q * v.tipDir;
  }
  v.roll = v.tip; v.rollV = 0;
  v.pitch *= 0.95; v.pitchV = 0;
  const d = v.gyMean - v.y; v.vy += clamp(260 * d - 22 * v.vy, -G9, 120) * dt; v.y += v.vy * dt; v.pos.y = v.y;
}

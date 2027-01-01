// Vehicle dynamics: a planar bicycle model with load transfer, a friction circle and a
// sprung body on top. Pure maths; no three.js, no allocation in the step.
//
// Body-frame signs: `u` forward speed, `w` lateral speed (+ right), `r` yaw rate (+ clockwise).
// roll > 0 = right side down, pitch > 0 = nose up.
const G9 = 9.81;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };

// Normalised lateral force vs slip: rises to 1 at `peak` (rad), then falls to `slide`.
function tyre(slip, slide, peak, fall = 2.2) {
  const x = Math.abs(slip) / peak, s = slip < 0 ? -1 : 1;
  if (x < 1) return s * x * (1.5 - 0.5 * x * x);
  return s * (1 - (1 - slide) * Math.min(1, (x - 1) / fall));
}

const SURF = { road: 1, footpath: 0.97, plaza: 0.97, block: 0.93, grass: 0.72, sand: 0.58, rail: 0.7, water: 0.3 };
const SURF_DRAG = { road: 0, footpath: 0, plaza: 0, block: 0.1, grass: 0.55, sand: 1.5, rail: 0.9, water: 6 };

const WADE = -1.2;

export function initState(v) {
  Object.assign(v, {
    yawRate: 0, steer: 0, steerAngle: 0, ax: 0, ay: 0, slip: 0, slipF: 0, slipR: 0, spin: 0, rpm: 0.12, gear: 1, shiftT: 0,
    roll: 0, rollV: 0, pitch: 0, pitchV: 0, tip: 0, tipV: 0, tipped: false, tipDir: 0, tipT: 0, y: 0, vy: 0, gPitch: 0, gRoll: 0,
    surf: 'road', flood: 0, wading: 0, stalled: 0, stallT: 0, pit: 0, holeHit: 0, wheelAng: 0, wheelAngR: 0, drifting: false, airborne: false, asleep: false, still: 0, gy: [0, 0, 0, 0], gyi: 0,
    trip: 0, push: 0, hbT: 0, lockS: 0, lockT: 9, fyF: 0, fyR: 0, xfer: 0, thrL: 0, brk: 0, lift: 0, bob: 0,
  });
}

// Depth of water (m) at which a vehicle is in trouble: a hand over the hubs for a car, far more for a bus.
const wadeH = (s) => (s.twoWheeler ? 0.28 : s.wheels === 3 ? 0.3 : 0.12 + 0.85 * s.wheelR + (s.mass > 4000 ? 0.38 : 0));

// World callbacks: env = { groundY(x,z), surface(x,z), wet }.
export function stepVehicle(v, dt, env, full) {
  if (v.spec.water) return stepBoat(v, dt, env);
  // The player's car has tyres that let go (spec.live); everybody else drives inside the grip limit.
  const live = v.driver === 'player', s = live ? v.spec.live : v.spec, c = v.ctrl, h = v.heading;
  const fx = Math.sin(h), fz = -Math.cos(h), rx = Math.cos(h), rz = Math.sin(h);
  let u = v.vel.x * fx + v.vel.z * fz, w = v.vel.x * rx + v.vel.z * rz;
  const a = -s.zF, b = s.zR, L = s.wheelbase, m = s.mass, I = s.inertia;

  if (v.shoved > 0) v.shoved -= dt;
  groundSamples(v, env, fx, fz, rx, rz, full);
  const alive = !v.destroyed && !v.tipped && !v.sunk;
  const driven = !!v.driver && alive;
  const thr = driven && !(v.stalled > 0) ? clamp(c.throttle || 0, -1, 1) : 0, brkAsk = driven ? clamp(c.brake || 0, 0, 1) : v.driver || v.tipped ? 0 : 0.14;
  const hb = driven ? !!c.handbrake : !v.driver && !v.tipped && Math.abs(u) < 2.5; // an abandoned car rolls on in gear, then stops

  v.brk += clamp(brkAsk - v.brk, -9 * dt, s.brakeRate * dt); // line pressure builds, so the nose dives and does not snap
  const brk = v.brk;

  if (v.tipped) return tippedStep(v, dt, fx, fz, rx, rz, u, w);

  // ---- steering ----
  const want = driven ? clamp(c.steer || v.follow || 0, -1, 1) : 0;
  const SLIP_PEAK = s.peak, rate = (s.steerRate / (1 + Math.abs(u) * s.steerLag)) * (want === 0 || Math.sign(want) !== Math.sign(v.steer) ? 1.6 : 1) * dt;
  v.steer += clamp(want - v.steer, -rate, rate);
  // Short or gentle steering has the everyday grip; only a wheel held hard over (v.push) or a slide meets the limit tyres.
  const base = v.spec, hard = live ? Math.max(v.push, Math.min(1, v.hbT * 2), Math.min(1, Math.abs(v.slip))) : 1, mix = (a, b) => a + (b - a) * hard;
  const sMu = mix(base.mu, s.mu), mu = sMu * (SURF[v.surf] ?? 0.95) * (1 - 0.3 * env.wet) * (v.flat ? 0.8 : 1) * (v.shoved > 0 ? 0.22 : 1);
  const u2 = Math.max(1, u * u);
  let gripAsk = s.grip;
  if (s.tipG && v.driver !== 'player') gripAsk = Math.min(gripAsk, (0.72 * s.tipG) / mu); // AI autos corner sanely
  // Full lock held for more than a moment asks for more slip than the front tyres have: they wash wide.
  v.push = live && Math.abs(want) > 0.9 && Math.abs(v.steer) > 0.85 && u > 7 ? Math.min(1, v.push + dt / 0.4) : Math.max(0, v.push - dt / 0.25);
  const limit = Math.min(s.steer, Math.atan((L * mu * G9 * gripAsk) / u2) + SLIP_PEAK * (0.75 + s.over * v.push) * Math.min(1, Math.abs(u) / 8));
  v.steerLimit = limit;
  let delta = v.steer * limit;
  const beta = Math.abs(u) > 3 ? Math.atan2(w, Math.abs(u)) : 0;
  if (u > 4) delta = clamp(delta + beta * s.assist, -s.steer, s.steer); // the driver's hands catch the slide
  v.steerAngle = delta;
  const cd = Math.cos(delta), sd = Math.sin(delta);

  // ---- loads ----
  const N = m * G9 * (v.airborne ? 0.05 : 1);
  // Weight takes a moment to move: the transfer follows the body, not the pedals.
  v.xfer += (clamp((v.ax * s.cg * s.xferK) / (L * G9), -0.34, 0.34) - v.xfer) * Math.min(1, dt * s.xferRate);
  const transfer = v.xfer;
  // Lifting off (or braking) in a bend unsettles the rear for about half a second.
  v.thrL += (Math.max(0, thr) - v.thrL) * Math.min(1, dt * (thr > v.thrL ? 4 : 1.7));
  v.lift = clamp(v.thrL - Math.max(0, thr), 0, 1) * Math.min(1, Math.abs(v.ay) / (0.5 * mu * G9));
  const Nf = N * clamp(s.fShare - transfer, 0.08, 0.92), Nr = N - Nf;

  // ---- engine ----
  const speed = Math.abs(u);
  gearbox(v, s, speed, thr, dt);
  let drive = 0;
  if (thr !== 0 && !v.airborne) {
    if (thr > 0) {
      const cut = v.shiftT > 0 ? 0.35 : 1;
      drive = thr * Math.min(s.a0, s.power / Math.max(speed, 1.5)) * m * cut * (0.9 + 0.1 * Math.sin(v.rpm * 3)) * (v.health < 220 ? (v.misfire > 0 ? 0.1 : 0.78) : 1);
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
  const muF = mu, muR = mu * mix(base.muRear, s.muRear) * (1 - mix(base.liftOff, s.liftOff) * v.lift);
  const maxF = muF * Nf, maxR = muR * Nr, kx = base.mu / sMu; // kx: tyres pull and stop better than they corner
  let wheelspin = 0;
  if (thr > 0 && !hb) { // cornering first, then power: a sensible right foot, until the wheel is held hard over
    const room = Math.max(0.25, 1 - (s.feather + (s.boot - s.feather) * v.push) * Math.min(1, Math.abs(v.ay) / (mu * G9)));
    fxF = Math.min(fxF, maxF * kx * Math.max(room, 1 - 2 * Math.abs(v.steer))); fxR = Math.min(fxR, maxR * kx * Math.max(room, 1 - 2 * Math.abs(v.steer)));
  }
  const topF = maxF * kx, topR = maxR * kx;
  if (Math.abs(fxF) > topF * 0.98) { if (thr) wheelspin = Math.max(wheelspin, Math.abs(fxF) / topF - 0.98); fxF = Math.sign(fxF) * topF * (thr ? 0.9 : 0.96); }
  if (Math.abs(fxR) > topR * 0.98) { if (thr) wheelspin = Math.max(wheelspin, Math.abs(fxR) / topR - 0.98); fxR = Math.sign(fxR) * topR * (thr ? 0.88 : 0.94); }
  const latF = Math.sqrt(Math.max(0.12, 1 - (fxF / topF) ** 2)), latRR = Math.sqrt(Math.max(0.12, 1 - (fxR / topR) ** 2)) * latR;
  const vlF = (w + a * v.yawRate) * cd - u * sd, vgF = u * cd + (w + a * v.yawRate) * sd;
  const vlR = w - b * v.yawRate;
  const eps = 1.2;
  const sF = Math.atan2(vlF, Math.max(eps, Math.abs(vgF))), sR = Math.atan2(vlR, Math.max(eps, speed));
  let fyF = -maxF * latF * tyre(sF, s.slide, SLIP_PEAK, s.fall), fyR = -maxR * latRR * tyre(sR, s.slide, SLIP_PEAK, s.fall);
  // A lifted wheel carries nothing, so grip falls away as a three-wheeler tips: it balances, warns, then goes.
  if (s.tipG && v.tip) { const k = Math.max(0.2, 1 - (v.trip ? 0.35 : 1) * s.tipEase * Math.abs(v.tip)); fyF *= k; fyR *= k; }
  // At low speed cap each force to what stops the sideways motion in one step (no jitter).
  const cF = Math.abs(vlF) / (dt * (1 / m + (a * a) / I)) * 0.8, cR = Math.abs(vlR) / (dt * (1 / m + (b * b) / I)) * 0.8;
  fyF = clamp(fyF, -cF, cF); fyR = clamp(fyR, -cR, cR);
  // Tyre relaxation: the carcass has to roll about a metre before the side force is all there.
  const rl = speed < 3 ? 1 : Math.min(1, (speed * dt) / s.relax);
  fyF = v.fyF += (fyF - v.fyF) * rl; fyR = v.fyR += (fyR - v.fyR) * rl;

  // ---- sum ----
  // Soft sand holds a car back more the faster it goes, but never so much that a weak engine cannot pull out of it.
  const soft = v.surf === 'sand' ? Math.min(SURF_DRAG.sand, 0.32 * s.a0) + 0.055 * speed : v.wade ? Math.min(2.4, 0.38 * s.a0) + 0.5 * speed : v.surf === 'water' ? SURF_DRAG.water : Math.min(0.42 * s.a0, SURF_DRAG[v.surf] || 0);
  if (v.surf === 'sand' && s.twoWheeler && speed > 2) v.yawRate += Math.sin(v.wheelAng * 2 + (v.id || 0)) * Math.min(1, speed / 9) * 2.6 * dt; // the front wheel hunts about
  // Standing water pushes back the harder the deeper it stands against this vehicle and the faster it goes.
  const wet = v.flood > 0 ? Math.min(1.5, v.flood / wadeH(s)) : 0; v.wading = wet;
  const surfDrag = (soft + (wet ? Math.min(7, s.a0 * (0.28 * wet + 0.10 * wet ** 1.5 * speed)) : 0)) * m * Math.min(1, speed / 3);
  let F = fxR + fxF * cd - fyF * sd - m * s.dragC * u * speed - Math.sign(u) * Math.min(capU, m * s.rollRes * Math.min(1, speed) + surfDrag);
  const Y = fyR + fyF * cd + fxF * sd;
  const T = a * (fyF * cd + fxF * sd) - b * fyR;
  const ax = F / m, ay = Y / m;
  v.vel.x += (fx * ax + rx * ay) * dt; v.vel.z += (fz * ax + rz * ay) * dt;
  v.yawRate += (T / I) * dt;
  v.yawRate *= Math.max(0, 1 - s.yawDamp * dt * (Math.abs(want) < 0.05 ? 1.8 : 1));
  v.yawRate = clamp(v.yawRate, -3.6, 3.6);
  // Handbrake turns slide wide: the tail steps out to 40 degrees or so and hangs there while the car
  // carries its speed round the arc. Only as it slows to a crawl may it swing right round.
  v.hbT = hb && speed > 3 ? 0.5 : Math.max(0, (v.hbT || 0) - dt);
  if (live) liveYaw(v, s, dt, hb, want, u, w);
  else if (v.hbT && speed + Math.abs(w) > 4) {
    const V = Math.hypot(u, w), out = v.yawRate * beta < 0 ? Math.abs(beta) : 0, k = clamp((out - 0.3) / 0.4, 0, 1);
    const lim = (1.25 * (1 - k) + Math.min(0.75, (0.55 * mu * G9) / V) * k) * (1 + clamp((8 - V) / 5, 0, 0.6));
    if (Math.abs(v.yawRate) > lim) v.yawRate += (Math.sign(v.yawRate) * lim - v.yawRate) * Math.min(1, 12 * dt);
  }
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

// The player's car sideways. With the handbrake on and the wheel turned the car pivots round its front
// tyres at a rate the model is known for; opposite lock takes that spin off again. Without the handbrake
// a slide past what the driver could hold is damped, so a power slide hangs there and does not loop.
function liveYaw(v, s, dt, hb, want, u, w) {
  const V = Math.hypot(u, w), slide = V > 3 ? Math.atan2(Math.abs(w), u) : 0;
  if (V < 3.5) return;
  if (hb) {
    if (Math.abs(want) > 0.3) {
      const go = v.steer * s.hbYaw * clamp((V - 2) / 8, 0, 1), same = go * v.yawRate >= 0;
      v.yawRate += (go - v.yawRate) * Math.min(1, (same && Math.abs(v.yawRate) > Math.abs(go) ? 2.5 : s.hbBite) * dt);
    } else v.yawRate *= Math.max(0, 1 - 1.2 * dt);
    return;
  }
  if (slide > 0.2 && v.yawRate * w < 0) { // the tail is still going round
    const caught = want * v.yawRate < 0 ? Math.abs(want) : 0; // steering into it
    const k = clamp((slide - s.hang) / 0.3, 0, 1);
    v.yawRate *= Math.max(0, 1 - (caught * 5 + (v.hbT ? 0.5 : 1) * k * 7) * dt);
  }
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
    const y = env.groundY(px, pz), e = env.hill ? env.hill(px, pz) : 0, E = (v.ge ||= [e, e, e, e]), old = v.gy[i] + e - E[i]; E[i] = e; // a slope is not a kerb
    if (y - old > 0.09 && y - old < 0.6 && Math.abs(v.speed) > 1) { // mounting a kerb
      const k = 1 - 0.035 * s.kerb; v.vel.x *= k; v.vel.z *= k;
      v.vy += Math.min(1.1, 0.055 * Math.abs(v.speed)) * s.kerb * 0.8;
      v.pitchV += (i < 2 ? 1 : -1) * 0.02 * Math.min(12, Math.abs(v.speed)) * s.kerb; v.rollV += (i % 2 ? 1 : -1) * 0.02 * Math.min(12, Math.abs(v.speed)) * s.kerb;
      if (s.tipG && Math.abs(v.vel.x * rx + v.vel.z * rz) > 2.2) v.trip = 0.7; // sideways into a kerb
      v.kerbHit = Math.min(1, Math.abs(v.speed) / 20);
    }
    // A pothole: the wheel drops in, and at speed the jolt goes through the springs and the steering.
    const q = env.hole ? env.hole(px, pz) : 0, bit = 1 << i;
    if (!q) v.pit &= ~bit;
    else if (!(v.pit & bit)) {
      v.pit |= bit;
      const k = clamp((Math.abs(v.speed) - 4) / 11, 0, 1.5) * Math.min(1.3, q / 0.085), two = s.twoWheeler ? 0.35 : 1;
      if (k > 0) { v.vy -= 0.5 * k; v.pitchV += (i < 2 ? -1 : 1) * 0.30 * k; v.rollV += (i % 2 ? -1 : 1) * 0.42 * k * two; v.yawRate += (i % 2 ? -1 : 1) * 0.09 * k * two; v.holeHit = Math.max(v.holeHit || 0, k); }
    }
    v.gy[i] = y - Math.min(q, 0.05);
  };
  if (full || v.freshGround) { for (let i = 0; i < n; i++) one(i); v.freshGround = false; }
  else if (Math.abs(v.speed) > 0.3) { one(v.gyi); v.gyi = (v.gyi + 1) % n; }
  if (full || v.gyi === 0 || v.surfT === undefined) { v.surf = env.surface(P.x, P.z) || 'road'; v.surfT = 0; v.flood = env.flood ? env.flood(P.x, P.z) : 0; }
  const g = v.gy, mean = (g[0] + g[1] + g[2] + g[3]) / 4;
  v.wade = v.surf === 'water' && env.groundY(P.x, P.z) > WADE; // the shallows off the beach: slow, but the engine runs
  v.gyMean = v.wade ? mean : v.surf === 'water' ? -1.4 : v.surf === 'sand' ? mean - Math.min(0.05, 0.02 + s.mass * 0.00002) : mean;
  const gp = Math.atan2((g[0] + g[1]) / 2 - (g[2] + g[3]) / 2, s.wheelbase), gr = Math.atan2((g[1] + g[3]) / 2 - (g[0] + g[2]) / 2, s.width * 0.8);
  const k = Math.abs(v.speed) > 0.5 ? 0.3 : 1; // tyres roll up a kerb, they do not teleport
  v.gPitch += (gp - v.gPitch) * k; v.gRoll += (gr - v.gRoll) * k;
}

function bodyMotion(v, s, dt, ay, ax) {
  // Heave on the springs, falling freely when the ground drops away. On a hill the springs ride the grade.
  const E = v.ge, grade = E && (E[0] || E[2]) ? ((E[0] + E[1] - E[2] - E[3]) / 2 / s.wheelbase) * v.speed : 0;
  const d = v.gyMean - v.y;
  let acc = 260 * d - 22 * (v.vy - grade); if (acc < -G9) acc = -G9; if (acc > 120) acc = 120;
  v.vy += acc * dt; v.y += v.vy * dt;
  v.airborne = d < -0.22;
  v.pos.y = v.y;
  if (s.twoWheeler) {
    // Lean into the corner so that gravity balances the turn.
    const target = clamp(Math.atan(ay / G9) * 1.02, -0.95, 0.95) * Math.min(1, Math.abs(v.speed) / 3);
    v.rollV += (110 * (target - v.roll) - 17 * v.rollV) * dt; v.roll += v.rollV * dt;
  } else {
    const wn = s.rollHz * 6.283, target = clamp(-(v.ay / G9) * s.roll, -0.3, 0.3);
    v.rollV += (wn * wn * (target - v.roll + v.tip) - 2 * s.rollDamp * wn * (v.rollV - v.tipV)) * dt; v.roll += v.rollV * dt;
  }
  const wp = s.pitchHz * 6.283, pt = clamp((v.ax / G9) * s.pitch, -0.17, 0.17) + v.gPitch;
  v.pitchV += (wp * wp * (pt - v.pitch) - 2 * s.pitchDamp * wp * v.pitchV) * dt; v.pitch += v.pitchV * dt;

  // Rigid tipping about the outer wheels (autorickshaws).
  if (s.tipG) {
    const hgt = s.cg, ht = s.tipHalf, side = v.tip !== 0 ? Math.sign(v.tip) : ay > 0 ? -1 : 1; // lean away from the turn
    const A = -side * ay, T = Math.abs(v.tip), k = hgt * hgt + ht * ht;
    let acc2 = (A * (hgt * Math.cos(T) + ht * Math.sin(T)) - G9 * (ht * Math.cos(T) - hgt * Math.sin(T))) / k;
    // On its tyres alone it leans, lifts the inside wheel and hangs there: the driver's weight and the
    // scrubbing front wheel hold it. It takes a trip to go right over: a kerb taken sideways, a ram, or
    // throwing it from one full lock to the other near top speed.
    if (v.driver === 'player' && Math.abs(v.steer) > 0.9 && Math.sign(v.steer) !== v.lockS) { if (v.lockT < 0.55 && Math.abs(v.speed) > 13) v.trip = 1.5; v.lockS = Math.sign(v.steer); }
    v.lockT = Math.abs(v.steer) > 0.9 ? 0 : v.lockT + dt;
    v.trip = Math.max(0, v.trip - dt);
    if (!v.trip && T < 0.75) acc2 -= s.tipHold * Math.max(0, T - 0.07) + (T > 0.07 ? 2.5 * Math.max(0, v.tipV * side) : 0);
    let q = (v.tipV * side + acc2 * dt) * (1 - 1.6 * dt), t = T + q * dt;
    if (t <= 0) { t = 0; q = q < -0.6 ? -q * 0.25 : 0; }
    v.tip = t * side; v.tipV = q * side;
    if (t > Math.atan(ht / hgt) + 0.12) { v.tipped = true; v.tipDir = side; v.tipT = 0; v.trip = 0; }
  }
}

// Boats: thrust against drag, a hull that slides sideways, slow rudder, planing trim and swell.
export const SEA_Y = -1.55;
const RIM = [[0, -1], [0.7, -0.8], [-0.7, -0.8], [1, 0], [-1, 0], [0.9, 1], [-0.9, 1], [0, 1]];
function stepBoat(v, dt, env) {
  const s = v.spec, c = v.ctrl, h = v.heading, fx = Math.sin(h), fz = -Math.cos(h), rx = Math.cos(h), rz = Math.sin(h);
  let u = v.vel.x * fx + v.vel.z * fz, w = v.vel.x * rx + v.vel.z * rz;
  const on = !!v.driver && !v.destroyed, thr = on ? clamp((c.throttle || 0) - (u > 0.5 ? (c.brake || 0) * 0.8 : 0), -1, 1) : 0, want = on ? clamp(c.steer || 0, -1, 1) : 0;
  v.steer += clamp(want - v.steer, -s.steerRate * dt, s.steerRate * dt); v.steerAngle = v.steer * 0.5;
  v.thrL += (thr - v.thrL) * Math.min(1, dt * s.spool); // the propeller takes time to bite
  const top = s.topSpeed, q = u / top;
  let ax = v.thrL * s.a0 * (v.thrL < 0 ? 0.55 : 1) - s.a0 * (0.72 * q * Math.abs(q) + 0.28 * q) - Math.sign(u) * (Math.abs(v.steer * u) / top) * s.a0 * 0.22;
  if (!on && Math.abs(u) < 0.4) ax -= u;
  u += ax * dt; w *= Math.max(0, 1 - s.keel * dt * (0.5 + 0.5 * Math.min(1, Math.abs(u) / 6)));
  const slow = 1 - clamp(Math.abs(u) / 3, 0, 1), bite = clamp(Math.abs(u) / (top * 0.3), 0, 1) * Math.sign(u) + 0.3 * Math.max(0, v.thrL) * slow;
  v.yawRate += (v.steer * s.turn * clamp(bite, -1, 1) * (1 - 0.3 * Math.min(1, Math.abs(q))) - v.yawRate) * Math.min(1, dt * s.turnLag);
  v.vel.x = fx * u + rx * w; v.vel.z = fz * u + rz * w;
  v.heading = wrap(h + v.yawRate * dt); v.pos.x += v.vel.x * dt; v.pos.z += v.vel.z * dt;
  // Land, steps and jetties: feel for them around the rim.
  for (let i = 0; i < RIM.length; i++) {
    const lx = RIM[i][0] * v.hx, lz = RIM[i][1] * v.hz, dx = rx * lx - fx * lz, dz = rz * lx - fz * lz;
    if (env.surface(v.pos.x + dx, v.pos.z + dz) === 'water') continue;
    const l = Math.hypot(dx, dz) || 1, nx = -dx / l, nz = -dz / l, vn = v.vel.x * nx + v.vel.z * nz;
    v.pos.x += nx * 0.05; v.pos.z += nz * 0.05;
    if (vn < 0) {
      v.vel.x -= nx * vn * 1.25; v.vel.z -= nz * vn * 1.25; v.yawRate += clamp((RIM[i][0] * RIM[i][1]) * vn * 0.05, -0.4, 0.4);
      if (-vn > 0.8) v.landHit = Math.max(v.landHit || 0, -vn);
    }
  }
  v.ax += (ax - v.ax) * 0.2; v.ay = v.yawRate * u; v.speed = v.vel.x * Math.sin(v.heading) - v.vel.z * Math.cos(v.heading);
  v.surf = 'water'; v.slip = 0; v.gear = v.thrL < -0.05 ? -1 : 1;
  v.rpm += ((on ? 0.14 + 0.6 * Math.abs(v.thrL) + 0.25 * Math.abs(q) : 0) - v.rpm) * 0.08;
  // Trim: the bow climbs onto the plane, then settles; the hull banks into the turn; swell does the rest.
  v.bob += dt;
  const t = v.bob, id = v.id || 0, sea = s.swell * (1 + 1.6 * (env.wet || 0)), k = Math.abs(q), hump = Math.exp(-(((k - 0.42) / 0.26) ** 2));
  const pt = s.bow * (hump + 0.42 * Math.min(1, k)) * Math.min(1, k * 6) * Math.sign(u || 1) + v.ax * 0.012 + sea * 0.022 * Math.sin(t * 1.25 + v.pos.z * 0.12 + id) + (k > 0.4 ? 0.012 * Math.sin(t * 7.3) * k * s.swell : 0);
  const rt = clamp(v.ay * s.bank, -0.38, 0.38) + sea * 0.035 * Math.sin(t * 0.9 + v.pos.x * 0.15 + id * 2);
  v.pitchV += (14 * (pt - v.pitch) - 4.2 * v.pitchV) * dt; v.pitch += v.pitchV * dt;
  v.rollV += (11 * (rt - v.roll) - 3.4 * v.rollV) * dt; v.roll += v.rollV * dt;
  const yt = SEA_Y + sea * 0.07 * Math.sin(t * 1.1 + v.pos.x * 0.1) + s.rise * Math.min(1, k * 1.4) - (v.destroyed ? Math.min(3, (v.sinkT += dt) * 0.25) : 0);
  v.vy += (20 * (yt - v.y) - 6 * v.vy) * dt; v.y += v.vy * dt; v.pos.y = v.y; v.gyMean = SEA_Y;
}

// ---- bodies never share space ----
// After the impulses: overlapping boxes are moved apart along the shallowest axis, lighter ones further,
// a few rounds so that a push down a row of cars or off a wall is taken up by whoever has room.
const near = [], hitO = { d: 0, x: 0, z: 0 };
export function overlap(a, b, out = hitO, pad = 0) { // penetration depth in metres, 0 if apart; (x, z) points from b to a
  const dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z, rr = a.radius + b.radius + pad;
  if (dx * dx + dz * dz > rr * rr || Math.abs(a.pos.y - b.pos.y) > 2 || !!a.spec.water !== !!b.spec.water) return 0;
  const ca = Math.cos(a.heading), sa = Math.sin(a.heading), cb = Math.cos(b.heading), sb = Math.sin(b.heading), c = Math.abs(ca * cb + sa * sb), s = Math.abs(sa * cb - ca * sb);
  let best = 1e9;
  for (let i = 0; i < 4; i++) {
    const x = i === 0 ? ca : i === 1 ? sa : i === 2 ? cb : sb, z = i === 0 ? sa : i === 1 ? -ca : i === 2 ? sb : -cb, d = dx * x + dz * z;
    const o = pad + (i === 0 ? a.hx + b.hx * c + b.hz * s : i === 1 ? a.hz + b.hx * s + b.hz * c : i === 2 ? b.hx + a.hx * c + a.hz * s : b.hz + a.hx * s + a.hz * c) - Math.abs(d);
    if (o <= 0) return 0;
    if (o < best) { best = o; const g = d < 0 ? -1 : 1; out.x = x * g; out.z = z * g; }
  }
  return (out.d = best);
}
export function separate(list, offWall) {
  near.length = 0;
  for (let i = 0; i < list.length; i++) for (let k = i + 1; k < list.length; k++) {
    const a = list[i], b = list[k], dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z, r = a.radius + b.radius + 0.3;
    if ((a.asleep && b.asleep) || dx * dx + dz * dz > r * r) continue;
    near.push(a, b);
  }
  // Whoever the player leans on with the throttle down slides, brakes or no brakes, and so does the next one along.
  for (let i = 0; i < near.length; i += 2) {
    const a = near[i], b = near[i + 1], p = a.driver === 'player' ? a : b.driver === 'player' ? b : null;
    if (p) {
      if (Math.abs(p.ctrl.throttle || 0) > 0.4 && Math.abs(p.speed) < 9 && overlap(a, b, hitO, 0.12)) { const o = p === a ? b : a; o.shoved = 0.4; o.asleep = false; }
    } else if (a.shoved > 0.25 !== b.shoved > 0.25 && overlap(a, b, hitO, 0.12)) {
      const from = a.shoved > 0.25 ? a : b, o = from === a ? b : a; o.shoved = from.shoved - 0.05; o.asleep = false;
    }
  }
  for (let n = 0; n < 10; n++) {
    let worst = 0;
    for (let i = 0; i < near.length; i += 2) {
      const a = near[i], b = near[i + 1], d = overlap(a, b);
      if (d < 0.015) continue;
      if (d > worst) worst = d;
      const ma = a.spec.mass, mb = b.spec.mass, k = (d - 0.005) / (ma + mb), x = hitO.x, z = hitO.z;
      a.pos.x += x * k * mb; a.pos.z += z * k * mb; b.pos.x -= x * k * ma; b.pos.z -= z * k * ma;
      a.asleep = b.asleep = false; a.still = b.still = 0; // stay awake for the next steps too, or a parked car pushed along goes through the next sleeper
      if (offWall && d > 0.03) { offWall(a); offWall(b); }
    }
    if (worst < 0.03) break;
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

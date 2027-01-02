// G.cameraSys: chase, on-foot orbit, over-shoulder aim, first-person, bonnet, train and cinematic cameras.
// The arm is kept clear of walls and of vehicles; people in the way are faded, not avoided.
// The rig is simulated at the fixed step (so aimRay is deterministic) and interpolated per
// frame. Yaw is a heading (0 = north, clockwise); pitch > 0 looks up.
// The mouse is not interpolated: the part of a step's turn that came from the hand is shown whole,
// and what the hand has done since that step is added at every frame (see frame()).
import * as THREE from 'three';
import { DIM } from '../vehicles/coach.js';
import { B } from '../player/field.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const SENS = 0.0023;
const FIRST = 3, ORDER = [FIRST, 2, 0, 1]; // the views: 0 behind, 1 far behind, 2 close (on foot) or bonnet, 3 first person; C goes 0 → 3 → 1 → 2
// The driver's eye from the seat, by type: [across, up, back].
const EYES = { car: [0, 0.74, -0.1], bike: [0, 0.78, -0.2], taxi: [0, 0.68, -0.12], auto: [0, 0.64, -0.1], bus: [0, 0.6, -0.25], sports: [0, 0.66, -0.05], sports3: [0, 0.58, -0.02], super1: [0, 0.67, -0.06], boat: [0, 0.84, -0.1] };

export default function create(G) {
  const P = G.player, I = G.input;
  let forced = null;              // mode requested through setMode, null = automatic
  let mode = 'foot', cycle = G.params.view ?? 0, ride = 0, fp = false, yaw = P.heading, pitch = -0.12, lookT = 9, offYaw = 0, offPitch = 0;
  let arm = 5, fov = 58, trauma = 0, t = 0, side = 0.4, back = false, orbit = 0, hid = false;
  const piv = new THREE.Vector3().copy(P.pos), rig = () => ({ p: new THREE.Vector3(), c: new THREE.Vector3(), arm: 0, shift: 0, tilt: 0, bob: 0, yaw: 0, pitch: 0, roll: 0, fov: 58, hy: 0, hp: 0 }), now = rig(), was = rig(), scratch = rig();
  const copyRig = (a, b) => { for (const k in b) if (b[k].isVector3) a[k].copy(b[k]); else a[k] = b[k]; };
  // The hand on the mouse, for the step: gain 0 when the mouse does not turn this view; w and v are the angles it moves, each within its limits.
  const hand = { k: 0, w: 0, wlo: 0, whi: 0, v: 0, lo: 0, hi: 0 };
  const grip = (k, w, wlo, whi, v, lo, hi) => { hand.k = k; hand.w = w; hand.wlo = wlo; hand.whi = whi; hand.v = v; hand.lo = lo; hand.hi = hi; };
  const want = new THREE.Vector3(), dir = new THREE.Vector3(), rayO = new THREE.Vector3(), rayD = new THREE.Vector3();
  let sideShift = 0, fresh = true, snapNext = true, ax = 0, slowAy = 0, frameTo = null, frameT = 0, avoid = true, wasTrain = false, offTrain = false; // offTrain: just got off, so look along the platform, clear of the coaches either side

  const forward = (y, p, out) => out.set(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
  const solid = (s) => !(s.type === 'circle' && s.r < 0.6) && s.y1 > 0.9 && !s.breakable; // posts and kerb rails do not push the camera
  // Traffic going the other way does not jerk the camera about; what keeps pace with the car does.
  const passing = (v) => { const p = P.vehicle; return !!p && Math.hypot(v.vel.x - p.vel.x, v.vel.z - p.vel.z) > 7; };
  // Stalls and shelters collide only as high as their counters; what hides a car is the roof above.
  // Tag → [extra half-width, extra half-depth, underside, top], found by looking at the props.
  const ROOF = { stall: [0.45, 0.85, 1.5, 2.85], shelter: [0.6, 0.6, 2.3, 3.15] };
  const room = () => G.world.interiors?.inside?.bounds || null; // the walk-in room the player is in, if any
  // Everything near the player that could stand between them and the lens, as upright boxes. The
  // hard ones stop the arm; the rest (posts, benches, counters) only count as being in the way.
  const near = [], list = [], car = {}, down = () => P.mode === 'dead'; let n = 0, coach = null;
  function put(x, z, cos, sin, hx, hz, y0, y1, hard) { const b = list[n] || (list[n] = {}); n++; b.x = x; b.z = z; b.cos = cos; b.sin = sin; b.hx = hx; b.hz = hz; b.y0 = y0; b.y1 = y1; b.hard = hard; }
  function gather(x, z, r) {
    n = 0; const C = G.world.colliders;
    if (C) for (const s of C.query(x, z, r, near)) {
      if (s.y1 < 0.35 || (P.sitting && s.y1 < P.pos.y + 0.15)) continue; // what one sits on, and whatever is no higher, is never in the way
      if (s.type === 'circle') { if (s.r > 0.09) put(s.x, s.z, 1, 0, s.r * 0.9, s.r * 0.9, s.y0, s.y1, solid(s)); continue; }
      put(s.x, s.z, s.cos, s.sin, s.hx, s.hz, s.y0, s.y1, solid(s));
      const R = ROOF[s.tag]; if (R && avoid) put(s.x, s.z, s.cos, s.sin, s.hx + R[0], s.hz + R[1], R[2], R[3], true);
    }
    if (avoid) for (const v of G.vehicles) {
      if (v === P.vehicle || v.spec.twoWheeler || passing(v)) continue; const dx = v.pos.x - x, dz = v.pos.z - z, far = r + v.radius; if (dx * dx + dz * dz > far * far) continue;
      put(v.pos.x, v.pos.z, Math.cos(v.heading), Math.sin(v.heading), v.hx, v.hz + (down() ? 0.35 : 0), v.pos.y - 0.2, v.pos.y + v.spec.height + (down() ? 0.25 : 0), true); // with the spare wheel and the light bar on, when the picture is of somebody lying beside it
    }
    // A local standing at the platform is as solid as a wall to somebody outside it.
    const T = G.trains; if (T && P.mode !== 'train') for (const tr of T.list) {
      if (Math.abs(tr.x - x) + Math.abs(tr.z - z) > 160) continue;
      for (let c = 0; c < tr.cars; c++) { T.coachAt(tr, c, car); if (Math.abs(car.x - x) + Math.abs(car.z - z) < r + 12) put(car.x, car.z, Math.cos(car.h), Math.sin(car.h), 1.62, 9.6, car.y + 0.3, car.y + 4.1, true); }
    }
  }
  // Where the line o + d·t enters a box grown by m: its distance, 0 from inside, or -1 for a miss.
  function enter(b, ox, oy, oz, dx, dy, dz, len, m) {
    const rx = ox - b.x, rz = oz - b.z, px = rx * b.cos + rz * b.sin, pz = -rx * b.sin + rz * b.cos, qx = dx * b.cos + dz * b.sin, qz = -dx * b.sin + dz * b.cos, hx = b.hx + m, hz = b.hz + m; let t0 = 0, t1 = len, a, c;
    if (Math.abs(qx) < 1e-6) { if (Math.abs(px) > hx) return -1; } else { a = (-hx - px) / qx; c = (hx - px) / qx; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c)); }
    if (Math.abs(qz) < 1e-6) { if (Math.abs(pz) > hz) return -1; } else { a = (-hz - pz) / qz; c = (hz - pz) / qz; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c)); }
    if (Math.abs(dy) < 1e-6) { if (oy < b.y0 - m || oy > b.y1 + m) return -1; } else { a = (b.y0 - m - oy) / dy; c = (b.y1 + m - oy) / dy; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c)); }
    return t0 < t1 ? t0 : -1;
  }
  const SKIN = 0.27; // clear of the near plane's corners at the widest view
  function inside(x, y, z, r = 0.22) {
    const R = room(); if (R && (x < R.minX + r || x > R.maxX - r || z < R.minZ + r || z > R.maxZ - r)) return true;
    for (let i = 0; i < n; i++) { const b = list[i]; if (b.hard && y > b.y0 - 0.1 && y < b.y1 + 0.15) { const dx = x - b.x, dz = z - b.z; if (Math.abs(dx * b.cos + dz * b.sin) < b.hx + r && Math.abs(-dx * b.sin + dz * b.cos) < b.hz + r) return true; } }
    return false;
  }
  // Longest unobstructed arm from the pivot along −dir, over the shapes last gathered.
  function clear(o, d, len) {
    let best = len; const R = room();
    if (R) for (const [p, q, lo, hi] of [[o.x, -d.x, R.minX, R.maxX], [o.y, -d.y, R.floorY, R.ceilY], [o.z, -d.z, R.minZ, R.maxZ]]) if (Math.abs(q) > 1e-6) best = Math.min(best, Math.max(0.3, ((q > 0 ? hi - 0.3 : lo + 0.3) - p) / q)); // never through a wall, the floor or the ceiling
    if (coach) { const rx = o.x - coach.x, rz = o.z - coach.z; for (const [p, q, h] of [[rx * coach.cos + rz * coach.sin, -(d.x * coach.cos + d.z * coach.sin), coach.hx], [-rx * coach.sin + rz * coach.cos, d.x * coach.sin - d.z * coach.cos, coach.hz]]) if (Math.abs(q) > 1e-6) best = Math.min(best, Math.max(0.3, ((q > 0 ? h : -h) - p) / q)); if (d.y < 0) best = Math.min(best, Math.max(0.3, (coach.top - o.y) / -d.y)); }
    for (let i = 0; i < n; i++) {
      const b = list[i]; if (!b.hard) continue; let t = enter(b, o.x, o.y, o.z, -d.x, -d.y, -d.z, best, SKIN);
      if (t === 0) t = enter(b, o.x, o.y, o.z, -d.x, -d.y, -d.z, best, 0.06); // starting within the skin, shoulder to the wall
      if (t > 0 && t < best) best = t;
    }
    return Math.max(0.3, best);
  }
  // How much of the player a lens at c would lose: the share of points on the body, head to
  // foot, with something in front of them.
  const BODY = [[0, 0.2], [0, 0.65], [-0.2, 1.05], [0.2, 1.05], [0, 1.6]];
  function lost(c, cy, low) {
    let k = 0; const rx = Math.cos(cy), rz = Math.sin(cy), v = P.vehicle;
    for (const [u, h] of BODY) {
      const w = v ? v.hx * 4 : 1, x = P.pos.x + rx * u * w, y = P.pos.y + (v ? h * v.spec.height * 0.55 + 0.25 : h * low), z = P.pos.z + rz * u * w, dx = x - c.x, dy = y - c.y, dz = z - c.z, l = Math.hypot(dx, dy, dz) || 1;
      for (let i = 0; i < n; i++) if (enter(list[i], c.x, c.y, c.z, dx / l, dy / l, dz / l, l - (v ? v.hx : 0.25), 0.03) >= 0) { k++; break; }
    }
    return k / BODY.length;
  }
  // Where to put the lens when straight behind will not do: swing aside, rise, or both, by as
  // little as shows the whole of the player from far enough off. Turned to, not jumped to.
  const seat = { yaw: 0, up: 0, wait: 0 }, SWING = [0, 0.3, -0.3, 0.65, -0.65, 0.95, -0.95, 1.3, -1.3, 1.65, -1.65, 2.05, -2.05, 2.5, -2.5, 3.1], RISE = [0, 0.25, 0.5, 0.75], HIGH = [0, 0.25, 0.5, 0.75, 0.95],  eye = new THREE.Vector3(), look2 = new THREE.Vector3();
  let offY = 0, lift = 0, kept = false; // kept: the swung view is to become the chosen one
  function seek(dt, o, cy, cp, len, need, now_, { swing = 11, low = 1, floor = -1.25, rise = RISE, keen = 1, keep = false } = {}) { // keen: how little it minds swinging and rising
    if (!now_ && (seat.wait -= dt) > 0) return; seat.wait = 0.08;
    let bs = Infinity, by = 0, bu = 0;
    for (let i = 0; i < swing; i++) for (const up of rise) {
      const dy = SWING[i]; if (cp - up < floor) continue;
      forward(cy + dy, cp - up, look2); const f = clear(o, look2, len); eye.copy(o).addScaledVector(look2, -f);
      const l = lost(eye, cy + dy, low), short = Math.max(0, need - f); let c = short * 3 + l * 2.4 + (Math.abs(dy) * 0.42 + up * 0.5) / keen + (inside(eye.x, eye.y, eye.z, 0.5) ? 0.4 : 0); // not with a wall filling one side of the picture either
      if (!i && !up && c < 0.01) { // the way is clear again: stay where one is looking if that is clear too, else ease back
        if (keep && !now_ && (Math.abs(offY) > 0.03 || lift > 0.03)) { forward(cy + offY, cp - lift, look2); const g = clear(o, look2, len); eye.copy(o).addScaledVector(look2, -g); kept = g >= need && lost(eye, cy + offY, low) < 0.01; }
        seat.yaw = seat.up = 0; return;
      }
      c += Math.abs(dy - seat.yaw) * 0.12 + Math.abs(up - seat.up) * 0.12; if (c < bs) { bs = c; by = dy; bu = up; }
    }
    seat.yaw = by; seat.up = bu;
  }
  function settle(dt, k = 6) { if (snapNext) { offY = seat.yaw; lift = seat.up; } else { offY = damp(offY, seat.yaw, k, dt); lift = damp(lift, seat.up, k, dt); if (Math.abs(offY) < 1e-3) offY = 0; if (lift < 1e-3) lift = 0; } }
  // A hand on the mouse has the camera to itself: no swinging aside, rising or coming back until it rests.
  const held = (s = 0.12) => lookT < s;
  const rest = () => { offY = lift = seat.yaw = seat.up = 0; seat.wait = 0; };
  // The arm with a little foresight: while the view is being turned, a wall about to be met on either side begins to draw it in.
  function reach(o, cy, cp, len) {
    forward(cy, cp, dir); const mid = clear(o, dir, len); let f = mid;
    if (held()) for (const a of [-0.16, 0.16]) { forward(cy + a, cp, look2); f = Math.min(f, mid - (mid - Math.min(mid, clear(o, look2, len))) * 0.25); }
    return f;
  }
  // Where the lens is for a given direction: on the arm, over the shoulder, off the ground.
  function place(q, y, p, out) {
    forward(y, p - q.tilt, rayD); out.copy(q.c).addScaledVector(rayD, -q.arm); out.x += Math.cos(y) * q.shift; out.z += Math.sin(y) * q.shift; if (q.arm < 0.02) return out;
    const R = mode === 'train' ? null : room(), m = 0.25; if (R) out.set(clamp(out.x, R.minX + m, R.maxX - m), clamp(out.y, R.floorY + m, R.ceilY - m), clamp(out.z, R.minZ + m, R.maxZ - m)); else if (mode === 'train') out.y = Math.max(out.y, P.pos.y - 0.2); else groundClamp(out);
    if (P.sitting) out.y = Math.max(out.y, P.pos.y + 0.3);
    out.y += q.bob; return out;
  }
  // People standing on the line from the player out along −dir.
  function crowdOn(d, len) { let n = 0; for (const p of G.peds) { if (!p?.pos || p.vehicle) continue; const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, t = -(dx * d.x + dz * d.z); if (t > 0.3 && t < len + 0.5 && Math.abs(dx * d.z - dz * d.x) < 0.7) n++; } return n; }
  const groundClamp = (p) => { const g = Math.max((G.world.groundY(p.x, p.z, P.pos.y) ?? 0) + 0.32, P.swimming ? -1.2 : -99); if (p.y < g) p.y = g; };

  function chase(dt, v) {
    avoid = true;
    const s = v.spec, sp = Math.abs(v.speed), look = I.look, big = s.length;
    if (look.dx || look.dy) { const q = offPitch; offYaw = wrap(offYaw + look.dx * SENS); offPitch = clamp(q - look.dy * SENS, -0.5, 0.55); now.hy = look.dx * SENS; now.hp = offPitch - q; lookT = 0; } else lookT += dt;
    if (lookT > 1.3 && sp > 1) { const k = 1.2 + Math.min(3, sp * 0.14); offYaw = damp(offYaw, 0, k, dt); offPitch = damp(offPitch, 0, k, dt); }
    // Follow the travel direction in a slide, the nose otherwise, and lead into the turn.
    let target = v.heading;
    if (v.speed > 4) { const drift = wrap(Math.atan2(v.vel.x, -v.vel.z) - v.heading); target += clamp(drift, -0.9, 0.9) * 0.45; }
    target += clamp(v.yawRate, -1.2, 1.2) * 0.16;
    if (v.tipped) target = yaw;
    const d = wrap(target - yaw);
    yaw = wrap(yaw + d * (1 - Math.exp(-(2.6 + Math.min(4, sp * 0.16)) * dt)));
    ax = damp(ax, v.tipped ? 0 : v.ax, 5, dt); slowAy = damp(slowAy, v.ay, 4, dt);
    const far = cycle === 1 ? 1.45 : 1;
    const len = (big * 0.72 + 3.0 + (big > 7 ? 3 : 0) + Math.min(2.4, sp * 0.05) + clamp(ax * 0.07, -0.5, 0.6)) * far, high = s.height * 0.62 + 0.55 + big * 0.04;
    want.set(v.pos.x, v.pos.y + high, v.pos.z);
    // The pivot trails very slightly: gives weight without lag.
    if (snapNext) piv.copy(want); else { piv.x = v.pos.x + (piv.x + v.vel.x * dt - v.pos.x) * Math.exp(-14 * dt); piv.z = v.pos.z + (piv.z + v.vel.z * dt - v.pos.z) * Math.exp(-14 * dt); piv.y = damp(piv.y, want.y, 9, dt); }
    const cy = yaw + offYaw + (back ? Math.PI : 0), cp = clamp(-0.155 - (big > 7 ? 0.05 : 0) + offPitch - Math.min(0.02, sp * 0.0006), -1.2, 0.35);
    forward(cy, cp, dir);
    // Blocked close behind (a wall, a roadblock): rise and look down over the roof, or lean out to one side; never sit in the bodywork.
    gather(v.pos.x, v.pos.z, len + 2.5); if (!held(0.25) || snapNext) { seek(dt, piv, cy, cp, len, Math.min(len - 0.3, big * 0.5 + 2.2), snapNext, { swing: 7, floor: -1.2 }); settle(dt, 5); }
    forward(cy + offY, cp - lift, dir); let free = clear(piv, dir, len); if (lift > 0.01 || offY) free = Math.max(free, Math.min(1.6, len));
    arm = snapNext ? free : free < arm ? damp(arm, free, 22, dt) : damp(arm, free, 3.2, dt);
    now.c.copy(piv); now.arm = arm; now.tilt = 0.045; grip(SENS, 0, -1e9, 1e9, offPitch, -0.5, 0.55);
    now.yaw = cy + offY; now.pitch = cp + 0.045 - lift; now.roll = clamp(slowAy * 0.0016, -0.02, 0.02);
    const f = 57 + 19 * Math.pow(clamp(sp / 48, 0, 1), 0.8);
    now.fov = snapNext ? f : damp(was.fov, f, 3, dt); place(now, now.yaw, now.pitch, now.p);
  }

  function bonnet(dt, v) {
    const s = v.spec, c = Math.cos(v.heading), sn = Math.sin(v.heading), lz = s.twoWheeler ? -0.35 : s.seat[0][2] - 0.45, y = s.twoWheeler ? 1.5 : s.seat[0][1] + 0.72;
    turn(-2.2, 2.2, -0.6, 0.6, dt); if (lookT > 1.3 && Math.abs(v.speed) > 1) { offYaw = damp(offYaw, 0, 3, dt); offPitch = damp(offPitch, 0, 3, dt); }
    const lx = s.twoWheeler ? 0 : s.seat[0][0] * 0.4;
    // On the bonnet, just ahead of the windscreen, so the car's nose stays in frame.
    const fz = back ? s.hz + 0.15 : s.twoWheeler ? lz : -s.hz * (s.length > 7 ? 1.02 : 0.42), fy = s.twoWheeler ? y : s.length > 7 ? 2.0 : s.height * (back ? 0.75 : 0.86);
    fixed(); now.c.set(v.pos.x + lx * c - fz * sn, v.pos.y + fy + v.pitch * -fz * 0.5, v.pos.z + lx * sn + fz * c);
    yaw = v.heading; now.yaw = v.heading + offYaw + (back ? Math.PI : 0) + v.yawRate * 0.05; now.pitch = -0.05 + v.pitch * 0.6 + offPitch; now.roll = v.roll * (s.twoWheeler ? 0.55 : 0.5); now.fov = 66 + 10 * clamp(Math.abs(v.speed) / 45, 0, 1); piv.copy(now.c); now.p.copy(now.c); arm = 0.5;
  }

  // ---------- first person ----------
  // The head turned by the mouse within limits; now.hy and now.hp: how much of this step's turn was the hand's.
  function turn(lo, hi, plo, phi, dt) {
    const l = I.look; if (l.dx || l.dy) { const a = offYaw, b = offPitch; offYaw = clamp(offYaw + l.dx * SENS, lo, hi); offPitch = clamp(offPitch - l.dy * SENS, plo, phi); now.hy = offYaw - a; now.hp = offPitch - b; lookT = 0; } else lookT += dt;
    hand.k = SENS; hand.wlo = lo; hand.whi = hi; hand.lo = plo; hand.hi = phi;
  }
  const fixed = () => { now.arm = now.shift = now.tilt = now.bob = 0; hand.w = offYaw; hand.v = offPitch; };
  const head = new THREE.Vector3(), skull = new THREE.Vector3(), lean = new THREE.Quaternion(), flat = new THREE.Quaternion(), turned = new THREE.Quaternion(), eul = new THREE.Euler(0, 0, 0, 'YXZ');
  let wasFp = false, sat = 0, drawn = 0, drawnP = 0;
  // Where the eyes are in the figure's own frame: with the pose, without its jitter.
  function eyes(dt) {
    const ch = P.character; if (!ch?.face) { head.set(0, 1.62, -0.1); return; }
    ch.face(skull); ch.root.worldToLocal(skull).multiply(ch.root.scale); skull.z -= 0.03; const r = Math.hypot(skull.x, skull.z), m = 0.24; if (r > m) { skull.x *= m / r; skull.z *= m / r; } // kept within the body's own circle, so never through a wall
    if (!wasFp || snapNext) head.copy(skull); else { head.x = damp(head.x, skull.x, 9, dt); head.y = damp(head.y, skull.y, 12, dt); head.z = damp(head.z, skull.z, 9, dt); }
  }
  const atHead = (roof) => { const c = Math.cos(P.heading), s = Math.sin(P.heading); now.c.set(P.pos.x + head.x * c - head.z * s, Math.min(P.pos.y + Math.max(head.y, 0.25), roof), P.pos.z + head.x * s + head.z * c); now.p.copy(now.c); piv.copy(now.c); arm = 0.1; };
  function fpFoot(dt, aim) {
    if (fresh) { fresh = false; yaw = P.heading + (offTrain ? Math.PI / 2 : 0); pitch = -0.04; offTrain = false; } if (offY || lift) { yaw = wrap(yaw + offY); rest(); }
    const l = I.look, k = (aim ? 0.62 : 1) * SENS, p0 = pitch;
    if (l.dx || l.dy) { yaw = wrap(yaw + l.dx * k); pitch = clamp(pitch - l.dy * k, -1.35, 1.35); now.hy = l.dx * k; now.hp = pitch - p0; lookT = 0; } else lookT += dt;
    sat = P.sitting ? sat + dt : 0; if (P.mode === 'entering' || P.mode === 'exiting' || (sat && sat < 0.8)) yaw = wrap(yaw + wrap(P.heading - yaw) * (1 - Math.exp(-7 * dt))); // turned with the body getting in, out or down on the wall
    fixed(); grip(k, 0, -1e9, 1e9, pitch, -1.35, 1.35); eyes(dt); atHead((room()?.ceilY ?? 1e9) - 0.15);
    now.yaw = yaw + (back && !aim ? Math.PI : 0); now.pitch = pitch; now.roll = 0;
    const f = aim ? (P.weapon === 'rifle' ? 44 : 52) : 70 + 6 * clamp(P.speed / 7, 0, 1); now.fov = snapNext || !wasFp ? f : damp(was.fov, f, aim ? 14 : 5, dt);
  }
  // At the wheel: the eye is fixed in the body of the vehicle and turns with it.
  function seatEye(v, out) { const s = v.spec, q = s.seat[0], e = EYES[v.type] || (s.twoWheeler ? EYES.bike : EYES.car); return out.set(q[0] + e[0], q[1] + e[1], q[2] + e[2]).applyMatrix4(v.mesh.matrix); }
  function gaze(v, y, p) { // the vehicle's own attitude, less of it on two wheels, then the turn of the head
    lean.copy(v.mesh.quaternion); if (v.spec.twoWheeler) lean.slerp(flat.setFromEuler(eul.set(0, -v.heading, 0)), 0.45);
    return eul.setFromQuaternion(lean.multiply(turned.setFromEuler(eul.set(p, -y, 0))), 'YXZ');
  }
  function fpDrive(dt, v) {
    turn(-2.5, 2.5, -1.1, 0.9, dt); rest(); const sp = Math.abs(v.speed), y0 = offYaw, p0 = offPitch; if (lookT > 1.3 && sp > 1) { const k = 1.2 + Math.min(3, sp * 0.14); offYaw = damp(offYaw, 0, k, dt); offPitch = damp(offPitch, 0, k, dt); }
    drawn = offYaw - y0; drawnP = offPitch - p0; // the easing back to straight ahead, shared out over the frames
    G.vehicleSys?.renderer?.poseMesh?.(v, 1); fixed(); seatEye(v, now.c); const e = gaze(v, offYaw + (back ? Math.PI : 0), offPitch - 0.03);
    now.yaw = -e.y; now.pitch = e.x; now.roll = -e.z; now.p.copy(now.c); piv.copy(now.c); arm = 0.1; yaw = v.heading; pitch = -0.04; now.fov = 68 + 8 * clamp(sp / 45, 0, 1);
  }
  // Standing in a coach: free to look all round, turning with the train.
  function fpTrain(dt) {
    const a = G.trains?.aboard, H = P.heading - (a?.h ?? 0); if (!wasFp || !wasTrain) { offYaw = a?.h ?? 0; offPitch = 0; }
    turn(-1e9, 1e9, -1.2, 1.1, dt); rest(); fixed(); eyes(dt); atHead(1e9);
    now.yaw = H + offYaw + (back ? Math.PI : 0); now.pitch = offPitch; now.roll = Math.sin(t * 2.1) * 0.0025 * Math.min(1, Math.hypot(P.vel.x, P.vel.z) / 8); now.fov = 70; yaw = wrap(H + offYaw);
  }
  // The player's own head would fill the lens. It is folded away into the neck for the picture only:
  // the shadow, drawn before this, keeps it.
  let bare = null;
  function behead(on) {
    const r = P.character?.root; if (!r || bare === (on ? r : null)) return; if (bare) { delete bare.onBeforeRender; bare = null; } if (!on) return;
    bare = r; r.onBeforeRender = () => { const S = r.skeleton, m = S.boneMatrices, n = S.bones[B.neck].matrixWorld.elements, i = B.head * 16; m.fill(0, i, i + 16); m[i + 12] = n[12]; m[i + 13] = n[13]; m[i + 14] = n[14]; m[i + 15] = 1; if (S.boneTexture) S.boneTexture.needsUpdate = true; };
  }

  // After a teleport: look the way the player faces if there is room behind, else turn to the
  // nearest heading with a full arm.
  // The nearest constable to an arrested player.
  function constable() { let best = null, bd = 9; for (const p of G.peds) { if (!p?.pos || p.vehicle || !(p.role === 'cop' || p.kind === 'cop' || p.type === 'cop' || p.isCop)) continue; const d = Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z); if (d < bd) { bd = d; best = p; } } return best; }
  function openYaw(len, from = P.heading) {
    let best = from, bs = -9; avoid = true; gather(P.pos.x, P.pos.z, len + 1.5);
    rayO.set(P.pos.x, P.pos.y + 1.5, P.pos.z);
    for (let k = 0; k <= 12; k++) for (const sg of k ? [1, -1] : [1]) { const a = from + sg * k * 0.262; forward(a, -0.12, dir); const f = clear(rayO, dir, len) - k * 0.12 - crowdOn(dir, len) * 0.9; if (f > bs + 0.05) { bs = f; best = a; } if (!k && f >= len - 0.05) return a; }
    return wrap(best);
  }
  function orbitCam(dt, aim) {
    avoid = true; const indoors = room();
    if (fresh) { fresh = false; yaw = openYaw(3.6, P.heading + (offTrain ? Math.PI / 2 : 0)); offTrain = false; frameTo = null; }
    // Down or arrested: swing round to the nearest side with an open view of the player.
    if (P.mode === 'dead' || P.mode === 'busted') {
      if (frameTo === null || (frameT -= dt) <= 0) { const c = P.mode === 'busted' ? constable() : null; frameTo = openYaw(3.4, c ? Math.atan2(c.pos.x - P.pos.x, -(c.pos.z - P.pos.z)) - 0.5 : frameTo ?? yaw); frameT = c ? 1.6 : 0.7; }
      if (!I.look.dx && !I.look.dy) { yaw = wrap(yaw + wrap(frameTo - yaw) * (1 - Math.exp(-3.4 * dt))); pitch = damp(pitch, P.mode === 'dead' ? -0.42 : -0.2, 2.5, dt); }
    } else frameTo = null;
    const look = I.look;
    const k = (aim ? 0.62 : 1) * SENS;
    if (look.dx || look.dy) { yaw = wrap(yaw + look.dx * k); const q = pitch; pitch = clamp(q - look.dy * k, -1.15, 0.85); now.hy = look.dx * k; now.hp = pitch - q; lookT = 0; } else lookT += dt;
    // Walking off or raising a gun: what is on the screen becomes straight ahead.
    const walking = P.speed > 0.7 && !!(I.axis('moveX') || I.axis('moveY')); // not merely carried along by a train
    if (offY && (aim || walking)) { yaw = wrap(yaw + offY); offY = seat.yaw = 0; seat.wait = 0; }
    if (P.sitting && (offY || lift)) { yaw = wrap(yaw + offY); pitch = clamp(pitch - lift, -1.15, 0.85); rest(); } // sitting down keeps the picture as it was
    grip(k, 0, -1e9, 1e9, pitch, -1.15, 0.85);
    // With no pointer lock (or an idle mouse) drift round behind the player as they move.
    if (!aim && walking && !P.sitting && lookT > (I.locked ? 2.5 : 0.7)) { const d = wrap(P.heading - yaw); if (Math.abs(d) < 2.5) yaw = wrap(yaw + d * (1 - Math.exp(-(P.speed > 5 ? 1.5 : 1.0) * dt))); pitch = damp(pitch, -0.14, 1, dt); }
    const crouch = P.inCover && !aim ? 0.45 : 0, snug = !!indoors && indoors.ceilY - indoors.floorY < 2.7, y = P.pos.y + (aim ? 1.66 : snug ? 1.36 : indoors ? 1.62 : 1.5) - crouch, sit = !!P.sitting, low = P.mode === 'dead' ? 0.6 : sit ? 0.72 : 0;
    side = damp(side, aim ? 0.66 : 0.28, 9, dt);
    const cy = yaw + (back && !aim ? Math.PI : 0);
    want.set(P.pos.x, y - low, P.pos.z);
    if (snapNext) piv.copy(want); else { const k = aim ? 24 : 11; piv.x = damp(piv.x, want.x, k, dt); piv.z = damp(piv.z, want.z, k, dt); piv.y = damp(piv.y, want.y, 10, dt); }
    const run = clamp(P.speed / 5.6, 0, 1);
    const tilt = indoors && !aim && !sit ? (snug ? 0.03 : 0.16) : 0, cp = clamp(pitch - tilt, -1.25, 0.85), len = down() && !indoors ? 4.2 : indoors ? (aim ? 1.8 : 2.75) : aim ? 2.35 : (sit ? 4.6 : cycle === 1 ? 5.0 : cycle === 2 ? 2.5 : 3.3) + run * 0.9;
    gather(P.pos.x, P.pos.z, len + 1.2);
    if (sit) rest(); else if (!held() || aim || snapNext) { if (aim) { seat.yaw = seat.up = 0; } else seek(dt, piv, cy, cp, len, Math.min(len, down() ? 3.6 : 2.3), snapNext, P.mode === 'dead' ? { low: 0.25, swing: 16, rise: HIGH, floor: -1.4, keen: 4 } : { keep: true }); settle(dt, lookT < 1 ? 11 : 6); } // seated, the view is the sitter's to choose: it never turns by itself
    const vy = cy + offY, vx = Math.cos(vy), vz = Math.sin(vy); forward(vy, cp - lift, dir);
    // Shoulder offset, pulled in if there is a wall beside the player.
    let so = side; while (so > 0 && inside(piv.x + vx * so, piv.y, piv.z + vz * so)) so = Math.max(0, so - 0.07);
    const over = (q) => rayO.set(piv.x + vx * q, piv.y, piv.z + vz * q);
    if (so > 0.02) { const f = clear(over(so), dir, len); if (f < len - 0.2 && clear(piv, dir, len) > f + 0.3) so = 0; }
    sideShift = snapNext ? so : damp(sideShift, so, so < sideShift ? 18 : 5, dt); over(sideShift);
    const free = reach(rayO, vy, cp - lift, len);
    arm = snapNext ? free : damp(arm, free, free < arm ? 26 : aim ? 12 : lookT < 1 && !sit ? 9 : 3.2, dt); // in quickly, out slowly, a little sooner when turned away from a wall by hand
    now.c.copy(piv); now.arm = arm; now.shift = sideShift;
    now.yaw = vy; now.pitch = cp - lift; now.roll = 0;
    if (kept) { kept = false; yaw = wrap(yaw + offY); pitch = clamp(pitch - lift, -1.15, 0.85); rest(); }
    if (!aim && run > 0.05) { const w = (P.character?.ctx?.phase ?? 0) * Math.PI * 2, b = run * run; now.bob = Math.sin(w * 2) * 0.022 * b; now.roll = Math.sin(w) * 0.0045 * b; }
    const f = aim ? (P.weapon === 'rifle' ? 44 : 50) : sit || indoors ? 62 : 55 + 11 * run * run;
    now.fov = snapNext ? f : damp(was.fov, f, aim ? 14 : 4, dt); place(now, now.yaw, now.pitch, now.p);
  }

  // Riding a local: in the coach behind the player, looking out of the doorway; C sits them down
  // by the window, then shows the doorway from outside. The view leans to whichever side of
  // straight out is open, so that it is the city going by and not a cutting wall.
  let lookOut = 1.05, lookGo = 1.05, backGo = 0.62, scanT = 0;
  function scan(H) {
    const C = G.world.colliders; if (!C) return; let bs = -1;
    for (const a of [1.05, -1.05, 1.3, -1.3]) { forward(H + a, 0, rayD); const h = C.raycast(P.pos.x + rayD.x * 1.2, P.pos.y + 1.7, P.pos.z + rayD.z * 1.2, rayD.x, 0, rayD.z, 60, (q) => q.y1 > P.pos.y + 1.2); const f = (h ? h.dist : 60) + (Math.sign(a) === Math.sign(lookGo) ? 8 : 0) + (Math.abs(a) === 1.05 ? 3 : 0); if (f > bs) { bs = f; lookGo = a; } }
    avoid = false; gather(P.pos.x, P.pos.z, 6); bs = -1; rayO.set(P.pos.x, P.pos.y + 1.3, P.pos.z);
    for (const a of [0.62, -0.62, 1.1, -1.1]) { forward(H + Math.PI + a, -0.05, rayD); const f = clear(rayO, rayD, 4.4) + (a === backGo ? 0.8 : 0) - Math.abs(a) * 0.5; if (f > bs) { bs = f; backGo = a; } }
  }
  const coachBox = { x: 0, z: 0, cos: 1, sin: 0, hx: 0.62, hz: 7.5, top: 2 };
  function trainCam(dt) {
    const look = I.look, H = P.heading, view = ride, side = (G.trains?.aboard?.x ?? 1) < 0 ? -1 : 1, first = snapNext || !wasTrain;
    if (!wasTrain) { offYaw = offPitch = 0; }
    if (look.dx || look.dy) { const q = offPitch; offYaw = wrap(offYaw + look.dx * SENS); offPitch = clamp(q - look.dy * SENS, -0.7, 0.5); now.hy = look.dx * SENS; now.hp = offPitch - q; lookT = 0; } else lookT += dt;
    grip(SENS, 0, -1e9, 1e9, offPitch, -0.7, 0.5);
    if (first || (scanT -= dt) <= 0) { scan(H); scanT = 0.8; } lookOut = first ? lookGo : damp(lookOut, lookGo, 1.4, dt);
    if (view) offY = lift = seat.yaw = seat.up = 0;
    let cy = (view === 0 ? H + lookOut : view === 1 ? H - side * 0.5 : H + Math.PI + backGo) + offYaw, cp = clamp((view === 0 ? -0.2 : view === 1 ? -0.04 : -0.05) + offPitch, -1.2, 0.5);
    forward(cy, cp, dir);
    if (view === 1) { const h = H - side * Math.PI / 2, c = Math.cos(h), s = Math.sin(h), x = side * 0.36, z = 1.25; piv.set(P.pos.x + x * c - z * s, P.pos.y + 1.18, P.pos.z + x * s + z * c); arm = 1.35; } // seated: from the gangway, across the player to the window
    else if (view === 0) { // the coach is a room of its own: stay between its sides and under its roof, looking a little down
      const a = G.trains?.aboard, ch = H - (a?.h ?? 0), c = Math.cos(ch), s = Math.sin(ch), ax = a?.x ?? 0; coach = coachBox; coach.cos = c; coach.sin = s; coach.x = P.pos.x - c * ax; coach.z = P.pos.z - s * ax; coach.top = P.pos.y + 2.12;
      const in_ = ax - clamp(ax, -0.5, 0.5); piv.set(P.pos.x - c * in_, P.pos.y + 1.45, P.pos.z - s * in_); /* the lens keeps to the gangway */ n = 0; const az = a?.z ?? 0, dz = DIM.DOORS.reduce((b, d) => (Math.abs(d - az) < Math.abs(b - az) ? d : b), DIM.DOORS[0]); // the screens either side of the doorway hide whoever stands in it
      for (const u of [-1, 1]) for (const w of [-1, 1]) { const lx = u * 0.98 - ax, lz = dz + w * (DIM.DOOR_W / 2 + 0.06) - az; put(P.pos.x + c * lx - s * lz, P.pos.z + s * lx + c * lz, c, s, 0.42, 0.05, P.pos.y, P.pos.y + 1.9, false); }
      if (first) { seat.yaw = seat.up = 0; }
      if (!held() || first) seek(dt, piv, cy, cp, 2.6, 2.0, first, { floor: -0.8 }); if (first) { offY = seat.yaw; lift = seat.up; } else if (!held()) settle(dt, lookT < 1 ? 11 : 4); cy += offY; cp -= lift; forward(cy, cp, dir); // across the coach there is no room to stand back: look along it
      const free = clear(piv, dir, 2.6); coach = null; arm = first || free < arm ? free : damp(arm, free, lookT < 1 ? 9 : 3, dt); }
    else { piv.set(P.pos.x, P.pos.y + 1.3, P.pos.z); avoid = false; gather(P.pos.x, P.pos.z, 6); const free = clear(piv, dir, 4.4); arm = first || free < arm ? free : damp(arm, free, 2.5, dt); }
    now.c.copy(piv); now.arm = arm;
    now.yaw = cy; now.pitch = cp; now.roll = Math.sin(t * 2.1) * 0.0025 * Math.min(1, Math.hypot(P.vel.x, P.vel.z) / 8); now.fov = view === 2 ? 54 : 68; yaw = wrap(cy); place(now, cy, cp, now.p);
  }

  function cinematic(dt) {
    orbit += dt * 0.12; const v = P.vehicle, r = v ? v.spec.length * 0.9 + 4 : 4.2, y = P.pos.y + (v ? v.spec.height * 0.6 : 1.1);
    piv.set(P.pos.x, y, P.pos.z); gather(P.pos.x, P.pos.z, r + 1); forward(orbit, -0.16, dir); arm = clear(piv, dir, r);
    now.p.copy(piv).addScaledVector(dir, -arm); groundClamp(now.p); now.yaw = orbit; now.pitch = -0.14; now.roll = 0; now.fov = 45; yaw = wrap(orbit); now.c.copy(now.p);
  }

  // Directed by a cutscene (missions/scenes.js): the lens and what it looks at are given; the arm
  // between them is kept clear of walls and vehicles like any other.
  let cine = null; const lk = new THREE.Vector3();
  function survey(o) { avoid = true; lk.set(o.lx, o.ly, o.lz); eye.set(o.ex, o.ey, o.ez); dir.subVectors(lk, eye); const len = dir.length() || 1; dir.divideScalar(len); gather((o.lx + o.ex) / 2, (o.lz + o.ez) / 2, len / 2 + 1.5); return len; }
  function scene(o) {
    const len = survey(o); arm = o.free ? len : clear(lk, dir, len); now.p.copy(lk).addScaledVector(dir, -arm); if (!room() && !o.free) groundClamp(now.p);
    dir.subVectors(lk, now.p).normalize(); now.yaw = Math.atan2(dir.x, -dir.z); now.pitch = Math.asin(clamp(dir.y, -1, 1)); now.roll = 0; now.fov = o.fov; now.c.copy(now.p); if (o.cut) { snapNext = true; o.cut = false; }
  }

  // What the mouse has done since the last step took its share.
  const late = [0, 0];
  function stray() {
    const q = I.pending, k = G.time.paused || G.debugCam ? 0 : hand.k; if (!k || !q || (!q.dx && !q.dy)) { late[0] = late[1] = 0; return late; }
    late[0] = clamp(hand.w + q.dx * k, hand.wlo, hand.whi) - hand.w; late[1] = clamp(hand.v - q.dy * k, hand.lo, hand.hi) - hand.v; return late;
  }

  const S = {
    direct(o) { if (!o && cine) snapNext = true; cine = o; }, // null gives the picture back to the player
    // How well a set-up sees its subject: 1 all clear, less with something in front or a wall behind the lens.
    sight(o) {
      const len = survey(o); let s = clear(lk, dir, len) / len; if (inside(o.ex, o.ey, o.ez, 0.3)) s -= 0.5;
      for (let i = 0; i < n; i++) if (!list[i].hard && enter(list[i], eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, len - 0.3, 0.05) >= 0) s -= 0.3;
      // The faces the picture is about: nothing crosses the line to any of them, posts and awnings of a stall included.
      for (const f of o.faces || []) {
        const dx = f.x - eye.x, dy = f.y - eye.y, dz = f.z - eye.z, l = Math.hypot(dx, dy, dz) || 1; let hit = false;
        for (let i = 0; i < n && !hit; i++) { const b = list[i]; hit = enter(b, eye.x, eye.y, eye.z, dx / l, dy / l, dz / l, l - 0.25, 0.1) >= 0; }
        for (const q of near) { if (hit) break; const R = ROOF[q.tag]; if (R && q.type !== 'circle') hit = enter({ x: q.x, z: q.z, cos: q.cos, sin: q.sin, hx: q.hx + R[0], hz: q.hz + R[1], y0: q.y0, y1: R[3] }, eye.x, eye.y, eye.z, dx / l, dy / l, dz / l, l - 0.25, 0) > 0.05; }
        if (hit) s -= 0.5;
      }
      // Nor does a bin or a bollard fill the near corner of the frame.
      const hl = Math.hypot(dir.x, dir.z) || 1, ux = dir.x / hl, uz = dir.z / hl, tv = Math.tan(((o.fov || 40) * Math.PI) / 360), th = tv * 1.78;
      for (let i = 0; i < n; i++) { const b = list[i], rx = b.x - eye.x, rz = b.z - eye.z, f = rx * ux + rz * uz, w = Math.min(b.hx, b.hz); if (b.hx < 1.2 && b.hz < 1.2 && f > 0.15 && f < len + 0.6 && Math.abs(rx * uz - rz * ux) < f * th + w && b.y1 > eye.y - f * tv * 0.9) { s -= 0.25; break; } }
      return s;
    },
    // Where this frame's picture is taken from, before frame() has moved the lens there.
    eye() { if (mode === 'free') return null; const [dy, dp] = stray(); scratch.yaw = now.yaw + dy; scratch.pitch = now.pitch + dp; scratch.fov = now.fov; scratch.p.copy(now.p); if (now.arm > 0.02) place(now, scratch.yaw, scratch.pitch, scratch.p); return scratch; },
    get view() { return cycle; }, set view(v) { if (v === cycle || !(v >= 0 && v <= FIRST)) return; cycle = v; snapNext = true; }, // saved with the game
    get first() { return fp; }, // is the picture being taken from the player's own eyes?
    shake(a) { trauma = Math.min(1, trauma + (a || 0)); },
    setMode(m) { const auto = !m || m === 'chase' || m === 'foot' || m === 'aim'; forced = auto ? null : m; if (m === 'cinematic') orbit = yaw; },
    // Where the crosshair points: starts beside the player's head, so nothing behind them is hit.
    aimRay(out = {}) {
      forward(now.yaw, now.pitch, rayD); out.origin = (out.origin || new THREE.Vector3()).copy(now.p).addScaledVector(rayD, Math.max(0, arm - 0.1)); out.dir = (out.dir || new THREE.Vector3()).copy(rayD);
      return out;
    },
    snap() { snapNext = fresh = true; rest(); yaw = P.heading; offYaw = offPitch = 0; pitch = -0.12; },
    get mode() { return mode; }, get yaw() { return mode === 'foot' && offY ? wrap(yaw + offY) : yaw; }, get trainView() { return ride; }, get pitch() { return mode === 'aim' ? pitch : 0; }, get fov() { return now.fov; }, get position() { return now.p; },
  };

  return {
    name: 'camera',
    async init() {
      G.cameraSys = S;
      G.canvas?.addEventListener('mousedown', () => {
        if (G.time.paused || I.locked || I.wanted || G.debugCam) return;
        try { const p = G.canvas.requestPointerLock?.(); p?.catch?.(() => {}); } catch { /* not allowed here */ }
      });
      G.events.on('player:enterVehicle', () => { offY = seat.yaw = 0; offYaw = offPitch = 0; lookT = 9; });
      G.events.on('player:exitVehicle', () => { offY = seat.yaw = 0; offYaw = offPitch = 0; pitch = -0.14; arm = Math.min(arm, 5); });
    },
    update(dt) {
      t += dt; trauma = Math.max(0, trauma - dt * 1.5);
      copyRig(was, now); now.hy = now.hp = now.arm = now.shift = now.bob = now.tilt = hand.k = drawn = drawnP = 0;
      const v = P.vehicle;
      const riding = P.mode === 'train';
      if (!cine && I.pressed('camera')) { if (riding) { ride = (ride + 1) % 4; if (ride === FIRST) cycle = FIRST; else if (cycle === FIRST) cycle = 0; snapNext = true; } else { const old = cycle; cycle = ORDER[cycle]; if (v || cycle === FIRST || old === FIRST) snapNext = true; } }
      const lb = I.down('lookBack'); if (lb !== back) { back = lb; snapNext = true; }
      if (cine) { mode = 'scene'; scene(cine); }
      const cut = snapNext; fp = false;
      if (cine) { /* above */ }
      else if (forced === 'cinematic') { mode = 'cinematic'; cinematic(dt); }
      else if (forced === 'free') { mode = 'free'; }
      else if (riding) { if (!wasTrain) ride = cycle === FIRST ? FIRST : 0; mode = 'train'; if (ride === FIRST) { fp = true; fpTrain(dt); } else trainCam(dt); }
      else if (v) { mode = 'chase'; if (cycle === FIRST) { fp = true; fpDrive(dt, v); } else if (cycle === 2) bonnet(dt, v); else chase(dt, v); }
      else { const aim = P.mode === 'foot' && P.aiming; mode = aim ? 'aim' : 'foot'; if (cycle === FIRST && P.mode !== 'dead' && P.mode !== 'busted' && P.mode !== 'cutscene') { fp = true; fpFoot(dt, aim); } else orbitCam(dt, aim); }
      wasFp = fp;
      const on = riding && !wasTrain; if (wasTrain && !riding) { snapNext = fresh = offTrain = true; } wasTrain = riding; // on: this is the first step aboard
      if (cut || on || was.p.distanceToSquared(now.p) > 100) { now.hy = now.hp = 0; copyRig(was, now); if (cut || on) snapNext = false; }
    },
    frame(alphaIn, frameDt = 1 / 60) {
      if (I.speed) I.speed.view = fp || mode === 'aim' ? 0.7 : 0.5; // the hand turns a camera on its long arm more gently than a head
      // Too close to show the player without filling the frame: leave the figure out.
      const rt = P.character?.root; if (rt) { const on = !G.debugCam && !fp && !P.vehicle && P.mode !== 'cutscene' && (mode === 'foot' || mode === 'aim'), hide = (on && arm < 0.45) || (fp && mode === 'train' && !G.debugCam); /* the arm on the strap would fill the view */ if (hide !== hid) { hid = hide; rt.visible = !hide; } G.characters?.setFade?.(P.character, on && arm < 0.95 ? 0.85 * Math.min(1, (0.95 - arm) / 0.4) : 0); }
      const own = fp && !G.debugCam, nz = own ? 0.07 : 0.3; behead(own); if (G.camera.near !== nz) { G.camera.near = nz; G.camera.updateProjectionMatrix(); }
      if (mode === 'free') return;
      const a = G.params.manual ? 1 : alphaIn, cam = G.camera;
      // Everything but the hand's own turn is eased from the last step to this one.
      const [my, mp] = stray(), q = scratch, v = P.vehicle;
      let y = was.yaw + now.hy + wrap(now.yaw - was.yaw - now.hy) * a + my, p = was.pitch + now.hp + (now.pitch - was.pitch - now.hp) * a + mp, r = was.roll + ((now.roll || 0) - was.roll) * a;
      if (fp && v) { seatEye(v, cam.position); const e = gaze(v, hand.w - drawn * (1 - a) + my + (back ? Math.PI : 0), hand.v - drawnP * (1 - a) + mp - 0.03); y = -e.y; p = e.x; r = -e.z; }
      else { for (const u of ['arm', 'shift', 'tilt', 'bob']) q[u] = was[u] + (now[u] - was[u]) * a; q.c.lerpVectors(was.c, now.c, a); place(q, y, p, cam.position); }
      const k = trauma * trauma, T = t + a / 60;
      if (k > 1e-4) { y += k * 0.035 * Math.sin(T * 47 + 1); p += k * 0.04 * Math.sin(T * 53 + 4); r += k * 0.05 * Math.sin(T * 41 + 2); cam.position.y += k * 0.09 * Math.sin(T * 61); }
      if (v && v.speed > 25 && !cine) { const j = (v.speed - 25) * 0.00006; p += j * Math.sin(T * 71); y += j * Math.sin(T * 59 + 2); }
      cam.rotation.set(p, -y, -r, 'YXZ');
      const f = was.fov + (now.fov - was.fov) * a;
      const night = G.time?.night ?? G.telemetry?.time?.night ?? 0; G.characters?.setFill?.(P.character, G.debugCam ? 0 : (mode === 'aim' ? 0.038 : 0.02) * night);
      if (Math.abs(cam.fov - f) > 0.01) { cam.fov = f; cam.updateProjectionMatrix(); }
      if (cine) want.copy(lk); else want.set(P.pos.x, P.pos.y + (P.mode === 'dead' ? 0.4 : 1.2), P.pos.z); G.characters?.clearView?.(G.debugCam || cam.position, want, Math.min(0.1, frameDt || 1 / 60), !G.debugCam);
      if (cine) for (const c of cine.cast) G.characters.setFade(c, 0); // the actors themselves never fade
    },
    telemetry: () => ({ mode, cycle, first: fp, yaw: +yaw.toFixed(3), pitch: +pitch.toFixed(3), arm: +arm.toFixed(2), swing: +offY.toFixed(2), rise: +lift.toFixed(2), fov: +now.fov.toFixed(1), x: +now.p.x.toFixed(2), y: +now.p.y.toFixed(2), z: +now.p.z.toFixed(2) }),
  };
}

// G.playerSys: on-foot control, entering and leaving vehicles, driving input, and the poses
// for aiming, cover, melee, being hit, wasted and busted. Contract: sections 4.3 and 4.4.
import * as THREE from 'three';
import { createCharacters } from './characters.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
const ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const R = 0.32;                       // player collision radius
const WALK = 1.75, RUN = 3.9, SPRINT = 6.7, AIM = 1.6, COVER = 1.5;
const LONG = { shotgun: 1, rifle: 1 };

export default function create(G) {
  const P = G.player, I = G.input;
  let ch = null, seq = null, down = null;
  let vy = 0, airborne = false, holdT = 0, punchT = 0, fireT = 0, reloadT = 0, jumpCd = 0, waterT = 0, lightState = null, fallFrom = 0, coverShape = null;
  const safe = { x: P.pos.x, z: P.pos.z, h: P.heading, t: 0 };
  const prev = { x: P.pos.x, y: 0, z: P.pos.z, h: P.heading };
  const vis = { h: P.heading };       // heading as drawn
  const res = {}, found = [], tmp = new THREE.Vector3(), q4 = new THREE.Quaternion(), eul = new THREE.Euler(0, 0, 0, 'YXZ');
  const counters = { enters: 0, exits: 0, pullOuts: 0, bails: 0 };
  const gy = (x, z) => G.world.groundY(x, z) ?? 0;
  const syncPrev = () => { prev.x = P.pos.x; prev.y = P.pos.y; prev.z = P.pos.z; prev.h = P.heading; vis.h = P.heading; };
  const hurt = (amount, by, kind) => { if (G.combat?.damagePlayer) G.combat.damagePlayer(amount, { by, kind }); else if (!P.god) P.health = Math.max(0, P.health - amount); };
  const gun = () => P.weapon && P.weapon !== 'fist' && P.weapons[P.weapon]?.owned;

  // ---------- on foot ----------
  function collide(skip = null) {
    const C = G.world.colliders;
    if (C) { C.resolveCircle(P.pos.x, P.pos.z, R, P.pos.y + 0.5, res); if (res.hit) { P.pos.x = res.x; P.pos.z = res.z; const vn = P.vel.x * res.nx + P.vel.z * res.nz; if (vn < 0) { P.vel.x -= vn * res.nx; P.vel.z -= vn * res.nz; } } }
    for (const v of G.vehicles) {
      if (v === skip) continue;
      const dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, rr = v.radius + R;
      if (dx * dx + dz * dz > rr * rr || Math.abs(P.pos.y - v.pos.y) > 1.2) continue;
      const c = Math.cos(v.heading), s = Math.sin(v.heading), lx = dx * c + dz * s, lz = -dx * s + dz * c, ox = v.hx + R - Math.abs(lx), oz = v.hz + R - Math.abs(lz);
      if (ox <= 0 || oz <= 0) continue;
      const px = ox < oz ? Math.sign(lx || 1) * ox : 0, pz = ox < oz ? 0 : Math.sign(lz || 1) * oz;
      P.pos.x += px * c - pz * s; P.pos.z += px * s + pz * c;
    }
    for (const p of G.peds) {
      if (!p?.pos || p.state === 'dead' || p.health <= 0 || p.vehicle) continue;
      const dx = P.pos.x - p.pos.x, dz = P.pos.z - p.pos.z, d2 = dx * dx + dz * dz, rr = R + (p.radius || 0.3) * 0.8;
      if (d2 < rr * rr && d2 > 1e-6 && Math.abs(p.pos.y - P.pos.y) < 1.5) { const d = Math.sqrt(d2), k = (rr - d) * 0.6; P.pos.x += (dx / d) * k; P.pos.z += (dz / d) * k; }
    }
    const b = G.world.bounds; if (b && P.pos.x > b.minX - 60 && P.pos.x < b.maxX + 60) { P.pos.x = clamp(P.pos.x, b.minX, b.maxX); P.pos.z = clamp(P.pos.z, b.minZ, b.maxZ); }
  }

  function vertical(dt) {
    const g = gy(P.pos.x, P.pos.z), d = g - P.pos.y;
    if (airborne || d < -0.45) {
      if (!airborne) { airborne = true; vy = 0; fallFrom = P.pos.y; }
      vy -= 13 * dt; P.pos.y += vy * dt;
      if (P.pos.y <= g) { const drop = fallFrom - g; P.pos.y = g; airborne = false; vy = 0; if (drop > 3.2) { hurt((drop - 3) * 14, null, 'fall'); knock(0.2); } }
    } else P.pos.y += clamp(d, -4 * dt, 5 * dt); // kerbs and steps
  }

  const camYaw = () => (typeof G.cameraSys?.yaw === 'number' ? G.cameraSys.yaw : P.heading);

  function foot(dt) {
    if (down) return downed(dt);
    const mx = I.axis('moveX'), my = I.axis('moveY'), moving = mx !== 0 || my !== 0;
    punchT -= dt; fireT -= dt; reloadT -= dt; jumpCd -= dt;
    P.aiming = !!gun() && (I.down('aim') || fireT > 0);
    P.sprinting = moving && I.down('sprint') && !P.aiming && !P.inCover;
    holdT = moving ? holdT + dt : 0;
    let sp = !moving ? 0 : P.aiming ? AIM : P.inCover ? COVER : P.sprinting ? SPRINT : holdT < 0.22 ? WALK : RUN;
    if (punchT > 0) sp *= 0.25; if (reloadT > 0) sp = Math.min(sp, RUN * 0.7);
    const dir = camYaw() + Math.atan2(mx, my), tx = Math.sin(dir) * sp, tz = -Math.cos(dir) * sp;
    const acc = (airborne ? 3 : moving ? 17 : 21) * dt, dx = tx - P.vel.x, dz = tz - P.vel.z, dl = Math.hypot(dx, dz);
    if (dl > acc) { P.vel.x += (dx / dl) * acc; P.vel.z += (dz / dl) * acc; } else { P.vel.x = tx; P.vel.z = tz; }
    let v = Math.hypot(P.vel.x, P.vel.z);
    // Turn towards travel, or towards the aim.
    const want = P.aiming ? camYaw() : v > 0.25 ? Math.atan2(P.vel.x, -P.vel.z) : P.heading;
    const rate = (P.aiming ? 16 : P.sprinting ? 8.5 : 11) * dt, dh = wrap(want - P.heading);
    P.heading = wrap(P.heading + clamp(dh * Math.min(1, dt * 14), -rate, rate));
    if (I.pressed('jump') && !airborne && jumpCd <= 0 && !P.inCover) { airborne = true; vy = 4.4; fallFrom = P.pos.y; jumpCd = 0.95; ch.play('jump', { fade: 0.08, restart: true }); }
    P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt;
    collide(); vertical(dt); water(dt);
    v = Math.hypot(P.pos.x - prev.x, P.pos.z - prev.z) / dt; P.speed = v; // what was really covered
    cover();
    if (I.pressed('fire') && !gun() && punchT <= 0 && !airborne) { punchT = 0.42; if (!moving) faceTarget(); ch.play('punch', { fade: 0.06, restart: true }); }
    if (I.pressed('reload') && gun() && reloadT <= 0) { reloadT = 1.3; ch.play('reload', { fade: 0.12, restart: true }); }
    ch.aimPitch = G.cameraSys?.pitch ?? 0;
    // Clip selection; one-shots run to their end.
    const one = punchT > 0 || reloadT > 0 || airborne || (ch.clip === 'hit' && !ch.finished) || (ch.clip.startsWith('fire') && !ch.finished);
    if (!one) {
      if (P.aiming) ch.play(LONG[P.weapon] ? 'aimLong' : 'aimPistol', { fade: 0.14 });
      else if (P.inCover) ch.play('cover', { fade: 0.2 });
      else ch.play(v < 0.35 ? 'idle' : v < 2.5 ? 'walk' : v < 5.3 ? 'run' : 'sprint', { fade: 0.2 });
    }
    if (I.pressed('enterExit') && !airborne) tryEnter();
    if (!airborne && G.time.t - safe.t > 0.5 && G.world.surface(P.pos.x, P.pos.z) !== 'water') { safe.t = G.time.t; safe.x = P.pos.x; safe.z = P.pos.z; safe.h = P.heading; }
  }

  function faceTarget() {
    let best = 2.4, bh = null;
    for (const p of G.peds) { if (!p?.pos || p.state === 'dead') continue; const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, d = Math.hypot(dx, dz); if (d < best) { best = d; bh = Math.atan2(dx, -dz); } }
    if (bh !== null && Math.abs(wrap(bh - P.heading)) < 2) P.heading = bh;
  }

  function water(dt) {
    if (P.pos.y < -0.9 && G.world.surface(P.pos.x, P.pos.z) === 'water') { waterT += dt; P.vel.multiplyScalar(0.94); if (waterT > 1.1) { waterT = 0; hurt(12, null, 'fall'); teleport(safe.x, safe.z, safe.h); G.ui?.toast?.('You scramble back ashore', 'info'); } } else waterT = 0;
  }

  // Cover: crouch behind a `low` collider within reach.
  function cover() {
    const near = () => { const C = G.world.colliders; if (!C) return null; C.query(P.pos.x, P.pos.z, 1.0, found); return found.find((s) => s.low && s.y1 > P.pos.y + 0.4) || null; };
    if (I.pressed('cover')) { if (P.inCover) P.inCover = false; else { coverShape = near() || nearVehicle(); P.inCover = !!coverShape; } }
    else if (P.inCover && (P.sprinting || I.pressed('jump') || !(near() || nearVehicle()))) P.inCover = false;
  }
  const nearVehicle = () => { const v = G.vehicleSys?.nearest?.(P.pos.x, P.pos.z, 1.0, (q) => Math.abs(q.speed) < 0.5 && !q.spec.twoWheeler); return v || null; };

  // Knocked down: slide, lie, get up.
  function knock(time = 0.6, vx = 0, vz = 0, up = 0) { if (P.mode === 'dead' || P.mode === 'busted') return; down = { t: 0, lie: 0.75 + time, up: false }; P.vel.x = vx; P.vel.z = vz; if (up) { airborne = true; vy = up; fallFrom = P.pos.y; } P.inCover = P.aiming = false; ch.play('fall', { fade: 0.1, restart: true }); }
  function downed(dt) {
    down.t += dt; const k = Math.max(0, 1 - (airborne ? 0.2 : 3.6) * dt); P.vel.x *= k; P.vel.z *= k;
    P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt; collide(); vertical(dt); water(dt);
    P.speed = Math.hypot(P.vel.x, P.vel.z);
    if (!down.up && down.t > down.lie && P.speed < 1.2 && P.health > 0) { down.up = true; down.t0 = down.t; ch.play('getUp', { fade: 0.15, restart: true }); }
    if (down.up && down.t - down.t0 > 1.1) { down = null; P.vel.set(0, 0, 0); }
  }

  // ---------- vehicles ----------
  function tryEnter() {
    const v = G.vehicleSys?.nearest?.(P.pos.x, P.pos.z, 3.6, (q) => !q.destroyed && !q.sunk && Math.abs(q.speed) < 7);
    if (!v) return;
    if (v.tipped) { if (Math.hypot(v.vel.x, v.vel.z) < 1) { v.right(); ch.play('pullOut', { restart: true }); punchT = 0.8; } return; }
    enterVehicle(v);
  }
  const doorSide = (v) => Math.sign(v.spec.door[0]) || 1;

  function enterVehicle(v, instant = false) {
    if (!v || v.destroyed || v.removed) return false;
    if (P.vehicle && P.vehicle !== v) exitVehicle(true);
    if (seq?.v && seq.v !== v) seq.v.doorTarget = 0;
    down = null; P.inCover = P.aiming = P.sprinting = false;
    if (instant) { if (v.driver && v.driver !== 'player') v.driver = null; seq = null; return board(v); }
    if (P.mode !== 'foot') return false;
    P.mode = 'entering';
    seq = { kind: 'enter', v, phase: 'walk', t: 0, total: 0, side: doorSide(v) };
    return true;
  }
  function board(v) {
    P.mode = 'driving'; P.vehicle = v; v.driver = 'player'; v.occupants = Math.max(1, v.occupants); v.wake(); v.doorTarget = 0; v.ai.playerTook = true;
    Object.assign(v.ctrl, { throttle: 0, brake: 0, steer: 0, handbrake: false, horn: false, indicator: 0 });
    v.tags.delete('parked');
    lightState = null; seq = null;
    ch.bike = v.spec.twoWheeler; ch.play(v.spec.twoWheeler ? 'sitBike' : 'sitCar', { fade: 0.12 });
    syncToVehicle(); counters.enters++;
    G.events.emit('player:enterVehicle', { vehicle: v });
    return true;
  }

  function doorPoint(v, side, out) { const c = Math.cos(v.heading), s = Math.sin(v.heading), lx = side * Math.abs(v.spec.door[0]), lz = v.spec.door[1]; return out.set(v.pos.x + lx * c - lz * s, 0, v.pos.z + lx * s + lz * c); }

  function entering(dt) {
    const v = seq.v, s = v.spec; seq.t += dt; seq.total += dt;
    if (v.destroyed || v.removed || v.sunk) { cancelEnter(); return; }
    v.ctrl.throttle = 0; v.ctrl.brake = 1; v.ctrl.steer = 0; // hold it while we climb in
    const side = seq.side, D = doorPoint(v, side, tmp), face = v.heading - side * Math.PI / 2;
    if (seq.phase === 'walk') {
      if (I.pressed('jump') || (seq.total > 0.4 && (I.pressed('forward') || I.pressed('back') || I.pressed('left') || I.pressed('right')))) { cancelEnter(); return; }
      if (Math.hypot(v.vel.x, v.vel.z) > 6) { cancelEnter(); return; }
      // Walk round the body rather than through it.
      const c = Math.cos(v.heading), sn = Math.sin(v.heading), dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, lx = dx * c + dz * sn, lz = -dx * sn + dz * c;
      let gx = side * Math.abs(s.door[0]), gz = s.door[1];
      if (lx * side < v.hx + 0.1) { const end = lz - s.door[1] * 0.3 < 0 ? -1 : 1; if (Math.abs(lz) < v.hz + 0.42) { gx = Math.sign(lx || -side) * Math.max(Math.abs(lx), v.hx + 0.42); gz = end * (v.hz + 0.6); } else { gx = side * (v.hx + 0.5); gz = end * (v.hz + 0.6); } }
      const wx = v.pos.x + gx * c - gz * sn, wz = v.pos.z + gx * sn + gz * c, ex = wx - P.pos.x, ez = wz - P.pos.z, d = Math.hypot(ex, ez), dd = Math.hypot(D.x - P.pos.x, D.z - P.pos.z);
      const sp = Math.min(dd > 1.6 ? RUN : 2.0, d / dt), hd = Math.atan2(ex, -ez);
      P.vel.x += ((ex / (d || 1)) * sp - P.vel.x) * 0.25; P.vel.z += ((ez / (d || 1)) * sp - P.vel.z) * 0.25;
      P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt; collide(v); vertical(dt);
      P.speed = Math.hypot(P.vel.x, P.vel.z); P.heading = wrap(P.heading + clamp(wrap((dd < 0.5 ? face : hd) - P.heading), -9 * dt, 9 * dt));
      ch.play(P.speed > 2.5 ? 'run' : 'walk', { fade: 0.15 });
      if (dd < 0.28 || seq.t > 5) { next('open'); if (s.hasDoor) ch.play('openDoor', { fade: 0.12, restart: true }); }
      return;
    }
    // From here on the player is glued to the door frame of the (possibly rolling) car.
    P.vel.set(0, 0, 0); P.speed = 0;
    if (seq.phase === 'open') {
      P.pos.x += (D.x - P.pos.x) * 0.25; P.pos.z += (D.z - P.pos.z) * 0.25; P.heading = wrap(P.heading + wrap(face - P.heading) * 0.25);
      if (seq.t > 0.16 && s.hasDoor) v.doorTarget = 1.15;
      if (seq.t > (s.hasDoor ? 0.42 : 0.08)) { if (v.driver && v.driver !== 'player') { next('pull'); ch.play('pullOut', { fade: 0.1, restart: true }); } else sitDown(); }
    } else if (seq.phase === 'pull') {
      P.pos.x += (D.x + Math.sin(face + 0.9) * -0.25 - P.pos.x) * 0.1;
      if (seq.t > 0.36 && !seq.out) {
        seq.out = true; counters.pullOuts++;
        const role = v.driver === 'police' ? 'cop' : 'driver', back = v.heading, ox = D.x + Math.cos(v.heading) * side * 0.75 + Math.sin(back) * 0.5, oz = D.z + Math.sin(v.heading) * side * 0.75 - Math.cos(back) * 0.5;
        v.driver = null; v.occupants = Math.max(0, v.occupants - 1); v.hideDriver = false;
        let victim = null; try { victim = G.pedSys?.spawn?.(role, ox, oz, wrap(face + Math.PI), { state: 'pulledOut', vehicle: v }) || null; } catch (e) { G.errors.push(`pull-out spawn: ${e.message}`); }
        G.events.emit('vehicle:stolen', { vehicle: v, victim });
        G.events.emit('crime', { type: 'carjack', severity: role === 'cop' ? 3 : 2, x: v.pos.x, z: v.pos.z, by: 'player' });
        v.tags.add('stolen');
      }
      if (seq.t > 0.85) sitDown();
    } else if (seq.phase === 'sit') {
      const w = ease(seq.t / 0.6), S = v.seatWorld(0, tmp), D2 = doorPoint(v, side, new THREE.Vector3()), g = gy(D2.x, D2.z);
      P.pos.set(D2.x + (S.x - D2.x) * w, g + (S.y - g) * w, D2.z + (S.z - D2.z) * w); P.heading = wrap(face + wrap(v.heading - face) * w);
      if (seq.t > 0.42) v.doorTarget = 0;
      if (seq.t >= 0.62) { if (v.tags.has('parked') && !v.tags.has('mission') && !v.tags.has('owned')) G.events.emit('crime', { type: 'theft', severity: 1, x: v.pos.x, z: v.pos.z, by: 'player' }); board(v); }
    }
  }
  const next = (p) => { seq.phase = p; seq.t = 0; };
  function sitDown() { next('sit'); ch.bike = seq.v.spec.twoWheeler; ch.play('enterCar', { fade: 0.1, restart: true }); }
  function cancelEnter() { if (seq?.v) { seq.v.doorTarget = 0; } seq = null; P.mode = 'foot'; P.pos.y = gy(P.pos.x, P.pos.z); vy = 0; airborne = false; ch.play('idle'); }

  // Where to put the player when leaving: driver's side, else passenger side, else behind.
  function exitSpot(v) {
    const C = G.world.colliders, c = Math.cos(v.heading), s = Math.sin(v.heading), side = doorSide(v), dx = Math.abs(v.spec.door[0]), dz = v.spec.door[1];
    const free = (x, z) => { if (C?.blocked(x, z, R * 0.9, v.pos.y + 0.5)) return false; if (G.world.surface(x, z) === 'water') return false; for (const o of G.vehicles) if (o !== v && Math.hypot(o.pos.x - x, o.pos.z - z) < o.radius + 0.3) { const ex = x - o.pos.x, ez = z - o.pos.z, oc = Math.cos(o.heading), os = Math.sin(o.heading); if (Math.abs(ex * oc + ez * os) < o.hx + R && Math.abs(-ex * os + ez * oc) < o.hz + R) return false; } return true; };
    for (const [lx, lz, sd] of [[side * dx, dz, side], [-side * dx, dz, -side], [side * dx, v.hz + 0.6, side], [0, v.hz + 0.7, 0], [0, -v.hz - 0.7, 0]]) { const x = v.pos.x + lx * c - lz * s, z = v.pos.z + lx * s + lz * c; if (free(x, z)) return { x, z, side: sd }; }
    return { x: v.pos.x - s * -(v.hz + 0.8), z: v.pos.z + c * (v.hz + 0.8), side: 0 };
  }
  function release(v, bailed) {
    v.driver = null; v.occupants = Math.max(0, v.occupants - 1);
    Object.assign(v.ctrl, { throttle: 0, brake: 0, steer: 0, handbrake: false, horn: false });
    P.vehicle = null; counters.exits++; if (bailed) counters.bails++;
    G.events.emit('player:exitVehicle', { vehicle: v, bailed: !!bailed });
  }
  function exitVehicle(instant = false) {
    const v = P.vehicle;
    if (!v) { if (P.mode === 'entering') cancelEnter(); return false; }
    if (instant) { const e = exitSpot(v); release(v, false); v.doorTarget = 0; P.mode = 'foot'; P.pos.set(e.x, gy(e.x, e.z), e.z); P.vel.set(0, 0, 0); P.speed = 0; vy = 0; airborne = false; seq = null; ch.play('idle', { fade: 0 }); syncPrev(); return true; }
    if (P.mode !== 'driving') return false;
    const sp = Math.hypot(v.vel.x, v.vel.z);
    if (sp > 5 && !v.tipped) { bail(v, sp); return true; }
    P.mode = 'exiting'; seq = { kind: 'exit', v, phase: 'brake', t: 0 };
    return true;
  }
  function bail(v, sp) {
    const e = exitSpot(v), c = Math.cos(v.heading), s = Math.sin(v.heading), side = e.side || doorSide(v), vx = v.vel.x, vz = v.vel.z;
    if (v.spec.hasDoor && side === doorSide(v)) { v.doorAngle = 0.6; v.doorTarget = 0.25; }
    release(v, true);
    P.pos.set(e.x + c * side * 0.35, gy(e.x, e.z) + 0.1, e.z + s * side * 0.35);
    P.vel.set(vx * 0.72 + c * side * 2.4, 0, vz * 0.72 + s * side * 2.4); P.heading = Math.atan2(P.vel.x, -P.vel.z); vy = 1.2; airborne = false;
    P.mode = 'exiting'; seq = { kind: 'bail', v, phase: 'roll', t: 0 };
    ch.play('bail', { fade: 0.05, restart: true, speed: 0.85 }); syncPrev();
    if (sp > 9) hurt(Math.min(45, (sp - 8) * 2.6), v, 'fall');
    G.cameraSys?.shake?.(0.25);
  }
  function exiting(dt) {
    const v = seq.v; seq.t += dt;
    if (seq.kind === 'bail') {
      const k = Math.max(0, 1 - 1.9 * dt); P.vel.x *= k; P.vel.z *= k; P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt; collide(v); P.pos.y = Math.max(gy(P.pos.x, P.pos.z), P.pos.y - 2 * dt);
      P.speed = Math.hypot(P.vel.x, P.vel.z);
      if (seq.t > 0.2 && seq.t < 0.8 && G.time.step % 4 === 0) G.render?.particles?.emit?.('dust', P.pos.x, P.pos.y + 0.1, P.pos.z, { count: 1 });
      if (seq.t >= 1.2) { seq = null; P.mode = 'foot'; P.vel.multiplyScalar(0.4); }
      return;
    }
    if (seq.phase === 'brake') {
      if (P.vehicle !== v) { P.mode = 'foot'; seq = null; return; }
      Object.assign(v.ctrl, { throttle: 0, brake: 1, steer: 0, handbrake: true });
      if (Math.hypot(v.vel.x, v.vel.z) < 0.5 || seq.t > 2.5) {
        const e = exitSpot(v); seq.spot = e; seq.phase = 'out'; seq.t = 0; if (v.spec.hasDoor && e.side === doorSide(v)) v.doorTarget = 1.15; ch.bike = v.spec.twoWheeler; ch.play('exitCar', { fade: 0.08, restart: true });
        release(v, false);
        v.seatWorld(0, seq.from = new THREE.Vector3()); if (v.tipped) seq.from.y = P.pos.y + 0.3;
      }
      return;
    }
    if (seq.phase === 'out') {
      const w = ease((seq.t - 0.06) / 0.55), e = seq.spot, g = gy(e.x, e.z), f = seq.from;
      P.pos.set(f.x + (e.x - f.x) * w, f.y + (g - f.y) * w, f.z + (e.z - f.z) * w); P.vel.set(0, 0, 0); P.speed = 0;
      const outH = e.side ? v.heading + e.side * Math.PI / 2 : v.heading; P.heading = wrap(v.heading + wrap(outH - v.heading) * w * 0.8);
      if (seq.t >= 0.64) { v.doorTarget = 0; seq = null; P.mode = 'foot'; vy = 0; airborne = false; ch.play('idle', { fade: 0.2 }); }
    }
  }

  function driving() {
    const v = P.vehicle, c = v?.ctrl;
    if (!v || v.removed) { P.mode = 'foot'; P.vehicle = null; return; }
    v.driver = 'player';
    const y = I.axis('throttle');
    if (v.tipped) {
      Object.assign(c, { throttle: 0, brake: 0, steer: 0, handbrake: false });
      if (!v.righting && v.tipT > 1.1 && Math.hypot(v.vel.x, v.vel.z) < 0.8 && (y || I.axis('steer'))) v.right(); // rock it back onto its wheels
    } else {
      c.steer = I.axis('steer'); c.handbrake = I.down('handbrake');
      if (y > 0) { if (v.speed < -1) { c.throttle = 0; c.brake = 1; } else { c.throttle = 1; c.brake = 0; } }
      else if (y < 0) { if (v.speed > 0.9) { c.throttle = 0; c.brake = 1; } else { c.throttle = -1; c.brake = 0; } }
      else { c.throttle = 0; c.brake = 0; }
    }
    c.indicator = 0;
    const siren = v.type === 'police';
    if (I.pressed('horn')) { if (siren) c.siren = !c.siren; G.events.emit('vehicle:horn', { vehicle: v }); }
    c.horn = !siren && I.down('horn');
    if (I.pressed('headlights')) lightState = !(lightState ?? v.lightsOn);
    c.lights = lightState;
    P.aiming = P.inCover = P.sprinting = false;
    ch.steer = v.steer; ch.play(v.spec.twoWheeler ? 'sitBike' : 'sitCar');
    if (v.sunk && v.sinkT > 1.8) { const d = { ...safe }; exitVehicle(true); hurt(10, null, 'fall'); teleport(d.x, d.z, d.h); G.ui?.toast?.('You swim ashore', 'info'); return; }
    if (v.surf !== 'water' && G.time.t - safe.t > 0.5) { safe.t = G.time.t; safe.x = P.pos.x; safe.z = P.pos.z; safe.h = P.heading; }
    if (I.pressed('enterExit')) exitVehicle();
  }

  // Called by the vehicle system after it has integrated.
  function syncToVehicle() {
    const v = P.vehicle;
    if (!v) return;
    P.pos.copy(v.pos); P.vel.copy(v.vel); P.heading = v.heading; P.speed = v.speed;
  }

  // Thrown from a bike or out of an exploding car.
  function throwOff(force = 8) {
    const v = P.vehicle;
    if (!v) return;
    const vx = v.vel.x, vz = v.vel.z, h = v.heading;
    release(v, true); seq = null; P.mode = 'foot';
    P.pos.set(v.pos.x + Math.sin(h) * 0.6, v.pos.y + 0.5, v.pos.z - Math.cos(h) * 0.6);
    knock(0.8, vx * 0.6 + Math.sin(h) * force * 0.45, vz * 0.6 - Math.cos(h) * force * 0.45, 2.6 + force * 0.12);
    syncPrev();
  }
  let runT = -9;
  function hitByVehicle(v, sp) {
    if (P.mode !== 'foot' || down || G.time.t - runT < 0.9) return;
    runT = G.time.t;
    hurt(clamp((sp - 2.2) * 5, 2, 110), v, 'runover'); G.cameraSys?.shake?.(0.5);
    if (sp > 3.5) knock(0.5, v.vel.x * 0.85, v.vel.z * 0.85, 1.5 + sp * 0.12);
    const k = 1 - Math.min(0.3, 80 / v.spec.mass); v.vel.x *= k; v.vel.z *= k;
    G.events.emit('vehicle:collision', { a: v, b: null, impulse: 80 * sp, x: P.pos.x, z: P.pos.z });
  }

  // ---------- services ----------
  function teleport(x, z, heading = P.heading) {
    if (P.mode === 'entering' || (P.mode === 'exiting' && !P.vehicle)) { if (seq?.v) seq.v.doorTarget = 0; seq = null; P.mode = 'foot'; }
    if (P.mode === 'exiting') { P.mode = 'driving'; seq = null; }
    const y = gy(x, z), v = P.vehicle;
    if (v) { v.pos.set(x, y, z); v.y = y; v.vy = 0; v.vel.set(0, 0, 0); v.heading = heading; v.yawRate = 0; v.speed = 0; v.gy.fill(y); v.gyMean = y; v.freshGround = true; v.tip = v.tipV = v.roll = v.rollV = 0; v.tipped = false; v.righting = 0; v.sunk = false; v.sinkT = 0; for (const w of v.skidW) w.on = false; Object.assign(v.prev, { x, y, z, h: heading, roll: 0, pitch: 0 }); }
    P.pos.set(x, y, z); P.vel.set(0, 0, 0); P.speed = 0; P.heading = wrap(heading); vy = 0; airborne = false; down = null; P.inCover = false;
    safe.x = x; safe.z = z; safe.h = heading; syncPrev(); G.cameraSys?.snap?.();
  }
  function respawn(x, z, heading = 0) {
    if (P.vehicle) exitVehicle(true);
    seq = null; down = null; P.mode = 'foot'; P.aiming = P.inCover = P.sprinting = false; punchT = fireT = reloadT = 0;
    if (!G.combat && P.health <= 0) P.health = P.maxHealth;
    teleport(x, z, heading); ch.root.visible = true; ch.play('idle', { fade: 0, restart: true });
  }

  function stop(mode, clip) {
    if (P.mode === mode) return;
    if (P.vehicle) exitVehicle(true); else if (seq?.v) seq.v.doorTarget = 0;
    seq = null; down = null; P.mode = mode; P.aiming = P.inCover = P.sprinting = false; P.vel.set(0, 0, 0); P.speed = 0;
    ch.play(clip, { fade: 0.18, restart: true });
  }

  const ofPlayer = (by) => by === 'player' || by === P || by === ch || by?.character === ch;

  return {
    name: 'player',
    async init() {
      G.characters = createCharacters(G);
      ch = G.characters.create({ seed: 77, role: 'player', build: { height: 1.02, width: 1.0 } });
      P.character = ch;
      P.pos.y = gy(P.pos.x, P.pos.z); syncPrev();
      G.playerSys = { teleport, enterVehicle, exitVehicle, respawn, throwOff, hitByVehicle, syncToVehicle, knock };
      G.events.on('player:wasted', () => stop('dead', 'dead'));
      G.events.on('player:busted', () => stop('busted', 'handsUp'));
      G.events.on('player:damaged', (e) => { if (P.mode === 'foot' && !down && P.health > 0 && (e?.amount ?? 5) > 3 && punchT <= 0 && ch.clip !== 'hit') ch.play('hit', { fade: 0.05, restart: true }); });
      G.events.on('weapon:fired', (e) => { if (P.mode !== 'foot' || !ofPlayer(e?.by) || e.weapon === 'fist') return; fireT = 0.7; ch.play(LONG[e.weapon] ? 'fireLong' : 'firePistol', { fade: 0.03, restart: true }); });
    },
    update(dt) {
      if (P.mode !== 'driving' || !P.vehicle) { prev.x = P.pos.x; prev.y = P.pos.y; prev.z = P.pos.z; prev.h = P.heading; }
      switch (P.mode) {
        case 'foot': foot(dt); break;
        case 'entering': if (seq) entering(dt); else P.mode = 'foot'; break;
        case 'exiting': if (seq) exiting(dt); else P.mode = 'foot'; break;
        case 'driving': driving(dt); break;
        case 'dead': case 'busted': vertical(dt); break;
        default: // 'cutscene': whoever set it moves the player
          if (P.vehicle) driving(dt);
      }
      ch.update(dt, P.mode === 'driving' ? 0 : P.speed);
    },
    frame(alphaIn) {
      const alpha = G.params.manual ? 1 : alphaIn, v = P.vehicle;
      if (v && (P.mode === 'driving' || P.mode === 'exiting' || P.mode === 'cutscene')) {
        // Seated: ride the (interpolated) body, so the figure leans and pitches with it.
        G.vehicleSys?.renderer?.poseMesh?.(v, alpha);
        const s = v.spec.seat[0];
        ch.root.position.set(s[0], s[1] - 0.05, s[2]).applyMatrix4(v.mesh.matrix); ch.root.quaternion.copy(v.mesh.quaternion);
        return;
      }
      const x = prev.x + (P.pos.x - prev.x) * alpha, y = prev.y + (P.pos.y - prev.y) * alpha, z = prev.z + (P.pos.z - prev.z) * alpha, h = prev.h + wrap(P.heading - prev.h) * alpha;
      const dv = Math.hypot(P.pos.x - prev.x, P.pos.z - prev.z) > 3;
      eul.set(0, -h, 0); q4.setFromEuler(eul);
      if (dv) ch.root.position.copy(P.pos); else ch.root.position.set(x, y, z);
      ch.root.quaternion.copy(q4);
    },
    telemetry: () => ({ mode: P.mode, phase: seq?.phase ?? null, clip: ch?.clip, down: !!down, airborne, y: +P.pos.y.toFixed(2), aiming: P.aiming, inCover: P.inCover, characters: G.characters?.stats.live ?? 0, ...counters }),
  };
}

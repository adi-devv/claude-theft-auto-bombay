// G.vehicleSys: spawning, simulation, contacts, damage and effects for every live vehicle.
// Contract: ARCHITECTURE.md sections 4.3 and 4.4. Handling maths lives in physics.js,
// tuning in specs.js, models in cars.js / others.js, drawing in render.js.
import * as THREE from 'three';
import { SPECS } from './specs.js';
import { stepVehicle, initState, wrap, SEA_Y, separate } from './physics.js';
import { createVehicleRenderer } from './render.js';
import { createStreet, kindOf, minSpeed, lossOf } from './street.js';
import { createRescue } from './rescue.js';
import { FAST_PAINTS } from './fast.js';

// Health runs 1000 → 0. SMOKE: white smoke; SICK: dark smoke and an engine that misfires; FIRE: the engine
// burns for BURN seconds, the last warning, and then it goes up. No crash or bullet can skip that fire.
const SMOKE = 500, SICK = 220, FIRE = 90, BURN = 6;
const LIVE_CAP = 64; // vehicles simulated at once, boats at their moorings not counted
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const PAINTS = {
  ...FAST_PAINTS,
  auto: [0xffffff], taxi: [0x08080a], bus: [0xb3121a], police: [0xeef0f2],
  scooter: [0x1d6fb8, 0xb8231f, 0xd9d9d6, 0x30343a, 0xe08a1e, 0x4e8f86, 0x7a2248],
  bike: [0x9c1418, 0x101216, 0x1c3f7c, 0x2f4a2c, 0x6a6d72],
  hatch: [0xb01a1e, 0xe7e6e1, 0x2a5fa8, 0x9ea3a8, 0xcf6a1c, 0x3b7d79, 0x54575c, 0x7c1f38],
  sedan: [0xe9e8e4, 0xa9adb2, 0x16181c, 0x1f3357, 0x5b1620, 0x6e675c, 0x3d4a45],
  suv: [0xe6e6e2, 0x191b1e, 0x5a5f63, 0x3c2a22, 0x27401f, 0x7f1d1c, 0x22395a],
  sports: [0xd01414, 0xf0a800, 0x0d4fb0, 0x101114, 0xe8e8e8, 0x1f8a4c],
  van: [0xeceae4, 0xdedbd0, 0xc9cdd1, 0x3c6a9c],
  sedan2: [0x0b0c0e, 0xb7babd, 0x18233a, 0xe9e8e4, 0x3b2a26, 0x24332c],
  sedan3: [0xe6e2d4, 0x9a1f1c, 0x31588a, 0x8a8f92, 0xb9a77c, 0x2f4f3c],
  sports2: [0x16311f, 0x8f1116, 0x9aa3a8, 0x101318, 0x23324f, 0xb08a4a],
  sports3: [0xc21a12, 0xe9e6da, 0x1c4d8c, 0xe2a90c, 0x1f5a48],
  boat: [0xf1efe8, 0x173f6b, 0x8c1c18, 0x1d5a50], yacht: [0xf3f3f0, 0x14243c],
};

export default function create(G) {
  let R = null, street = null, rescue = null, nextId = 1;
  const rng = G.rng.stream('vehicles'), fxr = G.rng.stream('vehicle-fx');
  const env = { groundY: (x, z) => G.world.groundY(x, z), surface: (x, z) => G.world.surface(x, z), hill: G.world.map.hillY, wet: 0 };
  const col = new THREE.Color();
  const emit = (kind, x, y, z, o) => G.render?.particles?.emit?.(kind, x, y, z, o);
  const nearCam = (v, r) => { const c = G.camera.position; return (v.pos.x - c.x) ** 2 + (v.pos.z - c.z) ** 2 < r * r; };
  const counters = { spawned: 0, collisions: 0, crashes: 0, playerHits: 0, knocked: 0, explosions: 0, runovers: 0 };

  function spawn(typeId, x, z, heading = 0, { driver = null, color, parked = false, tags = [], occupants } = {}) {
    const spec = SPECS[typeId];
    if (!spec) return null;
    const mesh = new THREE.Object3D();
    const v = {
      id: nextId++, type: typeId, spec, mesh, pos: new THREE.Vector3(x, 0, z), heading: wrap(heading), vel: new THREE.Vector3(), speed: 0,
      ctrl: { throttle: 0, brake: 0, steer: 0, handbrake: false, horn: false, siren: false, lights: null, indicator: 0 },
      driver, occupants: occupants ?? (driver ? 1 + (spec.seats > 4 ? 6 : (typeId === 'taxi' || typeId === 'auto') && rng.chance(0.6) ? 1 : 0) : 0),
      health: 1000, destroyed: false, onFire: false, radius: spec.radius, hx: spec.hx, hz: spec.hz,
      ai: {}, tags: new Set(tags), dent: [0, 0, 0, 0], dentAt: [0, 0, 0, 0], lampK: 1, crack: 0, burn: 0, lost: 0, doorAngle: 0, doorTarget: 0, lightsOn: false, braking: false, indicator: 0, hazard: false,
      prev: { x, y: 0, z, h: heading, roll: 0, pitch: 0 }, skidW: [{}, {}, {}, {}], hitT: -1, fuse: 0, burnT: 0, lastBy: null, paint: null, sinkT: 0, freshGround: true,
      damage, repair, respray, seatWorld, doorWorld, right, moor: null, wake() { this.asleep = false; this.still = 0; },
    };
    initState(v);
    if (parked) v.tags.add('parked');
    if (typeId === 'taxi') color = null; // kaali-peeli: black, whatever traffic asks for
    col.setHex(color !== undefined && color !== null ? new THREE.Color(color).getHex() : rng.pick(PAINTS[typeId]));
    const hsl = {}; col.getHSL(hsl); // small per-car shade variation
    if (!['taxi', 'police', 'bus', 'auto'].includes(typeId) && color === undefined) col.setHSL(hsl.h + rng.range(-0.008, 0.008), hsl.s, clamp(hsl.l * rng.range(0.9, 1.1), 0, 1));
    v.paint = [col.r, col.g, col.b];
    v.y = v.pos.y = v.prev.y = spec.water ? SEA_Y : G.world.groundY(x, z) ?? 0;
    v.bob = v.id * 1.7;
    v.gy.fill(v.y); v.gyMean = v.y;
    mesh.name = `vehicle-${v.id}`; mesh.matrixAutoUpdate = false; mesh.userData.vehicle = v;
    G.scene.add(mesh);
    G.vehicles.push(v);
    R?.poseMesh(v, 1);
    counters.spawned++;
    G.events.emit('vehicle:spawn', { vehicle: v });
    return v;
  }

  function despawn(v) {
    const i = G.vehicles.indexOf(v);
    if (i < 0) return;
    if (G.player.vehicle === v) G.playerSys?.exitVehicle?.(true);
    G.vehicles.splice(i, 1);
    G.scene.remove(v.mesh);
    v.removed = true;
    G.events.emit('vehicle:despawn', { vehicle: v });
  }

  function nearest(x, z, maxDist = 20, filter = null) {
    let best = null, bd = maxDist;
    for (const v of G.vehicles) {
      if (filter && !filter(v)) continue;
      // Distance to the body, not the centre: matters for buses.
      const dx = x - v.pos.x, dz = z - v.pos.z, c = Math.cos(v.heading), s = Math.sin(v.heading);
      const lx = Math.max(0, Math.abs(dx * c + dz * s) - v.hx), lz = Math.max(0, Math.abs(-dx * s + dz * c) - v.hz), d = Math.hypot(lx, lz);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }

  // Vehicle methods (bound through `this`).
  function toWorld(v, lx, y, lz, out) { const c = Math.cos(v.heading), s = Math.sin(v.heading); return out.set(v.pos.x + lx * c - lz * s, v.pos.y + y, v.pos.z + lx * s + lz * c); }
  function seatWorld(i = 0, out = new THREE.Vector3()) { const q = this.spec.seat[Math.min(i, this.spec.seat.length - 1)]; return toWorld(this, q[0], q[1], q[2], out); }
  function doorWorld(i = 0, out = new THREE.Vector3()) { const [x, z] = this.spec.door; return toWorld(this, i % 2 ? -x : x, 0, z + (i > 1 ? 0.9 : 0), out); }
  function right() { if (this.tipped && !(this.righting > 0)) { this.righting = 0.9; this.wake(); } }

  function damage(amount, { by = null, x, z, kind = 'crash' } = {}) {
    if (this.destroyed || !(amount > 0)) return;
    this.lastBy = by || this.lastBy;
    let left = this.health - amount;
    // Only a blast, or damage meant to destroy (1000 and up), sets it off at once; anything else starts the fire.
    if (kind !== 'explosion' && amount < 1000) {
      if (!this.onFire && left < FIRE) { left = Math.min(this.health, FIRE - 1); ignite(this); }
      else if (this.onFire) left = Math.max(left, Math.min(this.health, Math.max(0, 1 - (this.burnT + 1.5) / BURN) * FIRE)); // more hits hurry it by a second or so
    }
    this.health = Math.max(0, left);
    if (kind === 'bullet') { this.crack = Math.min(1, this.crack + 0.07); if (x !== undefined) addDent(this, x, z, 0.012); emit('sparks', x ?? this.pos.x, this.pos.y + 0.8, z ?? this.pos.z, { count: 4 }); if (this.asleep) this.wake(); }
    else if (kind === 'explosion') { for (let i = 0; i < 4; i++) this.dent[i] = Math.min(1, this.dent[i] + amount / 1600); this.crack = 1; this.wake(); if (x !== undefined) { const dx = this.pos.x - x, dz = this.pos.z - z, d = Math.hypot(dx, dz) || 1, k = Math.min(9, (amount / this.spec.mass) * 14); this.vel.x += (dx / d) * k; this.vel.z += (dz / d) * k; this.vy = Math.min(5, this.vy + k * 0.5); this.yawRate += fxr.range(-1.5, 1.5); } }
    if (this.health <= 0 && !this.fuse) this.fuse = 0.12 + fxr.range(0, 0.35);
  }

  function ignite(v) { v.onFire = true; v.burnT = 0; v.wake(); G.events.emit('vehicle:fire', { vehicle: v, by: v.lastBy }); }

  // As new: panels, glass, lamps and engine. A burnt-out wreck stays a wreck (returns false).
  function repair() {
    if (this.destroyed) return false;
    this.health = 1000; this.dent.fill(0); this.dentAt.fill(0); this.lampK = 1; this.crack = 0; this.lost = 0; this.burn = 0; this.fuse = 0; this.onFire = false; this.burnT = 0; this.flat = false; this.lastBy = null; this.wake();
    G.events.emit('vehicle:repair', { vehicle: this });
    return true;
  }
  // New paint (any three.js colour, or nothing for a random one from the type's palette).
  function respray(color) {
    if (this.destroyed) return false;
    if (this.type === 'taxi') color = null;
    col.set(color ?? fxr.pick(PAINTS[this.type])); this.paint = [col.r, col.g, col.b];
    G.events.emit('vehicle:respray', { vehicle: this, color: col.getHex() });
    return true;
  }

  function addDent(v, x, z, amt) {
    const dx = x - v.pos.x, dz = z - v.pos.z, c = Math.cos(v.heading), s = Math.sin(v.heading), lx = (dx * c + dz * s) / v.hx, lz = (-dx * s + dz * c) / v.hz;
    const i = Math.abs(lz) > Math.abs(lx) * 0.85 ? (lz < 0 ? 0 : 1) : lx < 0 ? 2 : 3;
    // Where along that side it landed, −1 to 1: left to right for the ends, nose to tail for the flanks.
    v.dentAt[i] += (clamp(i < 2 ? lx : lz, -1, 1) - v.dentAt[i]) * (amt / (v.dent[i] + amt));
    v.dent[i] = Math.min(1, v.dent[i] + amt);
    v.crack = Math.min(1, v.crack + amt * (i === 0 ? 1.2 : i === 1 ? 0.8 : 0.4));
    if (i > 1) return;
    const d = v.dent[i], at = v.dentAt[i], bump = i ? 2 : 1, hang = i ? 16 : 8, lampL = i ? 128 : 32;
    if (d > 0.19) v.lost |= hang; // the bumper hangs by one end, then it is gone
    if (d > 0.68 && !(v.lost & bump)) { v.lost |= bump; emit('debris', x, v.pos.y + 0.5, z, { count: 14 }); }
    // The lamp on the side that was hit goes first; the other when the damage has spread.
    const out = v.spec.twoWheeler ? (d > 0.3 ? lampL * 3 : 0) : (d > 0.15 ? (at < 0 || (at === 0 && v.id % 2) ? lampL : lampL * 2) : 0) | (d > 0.42 ? lampL * 3 : 0);
    if (out & ~v.lost) { v.lost |= out; if (nearCam(v, 60)) emit('debris', x, v.pos.y + 0.7, z, { count: 5 }); }
    if (i === 0 && d > 0.85) v.lost |= 4; // headlights gone
    v.lampK = v.lost & 4 || (v.lost & 96) === 96 ? 0 : v.lost & 96 ? 0.55 : 1;
  }

  function crash(v, x, z, dv, other) {
    if (dv < 0.9) return;
    if (dv > 1.6) { addDent(v, x, z, Math.min(0.24, (dv - 1.2) * 0.011) * Math.min(1.4, v.spec.crash)); if (nearCam(v, 90)) { emit('sparks', x, v.pos.y + 0.5, z, { count: Math.min(24, 3 + dv * 2 | 0) }); if (dv > 9 && !v.spec.water && (x - v.pos.x) * Math.sin(v.heading) - (z - v.pos.z) * Math.cos(v.heading) > v.hz * 0.6) emit('smoke', x, v.pos.y + 0.9, z, { count: 5, size: 0.9, color: 0xd8d8d4, alpha: 0.3, up: 1.4 }); } } // steam from a stove-in radiator
    // About 80 at 60 km/h into a wall, 175 at 120, 250 to 330 flat out: six to eight hard crashes wreck a car.
    const amt = Math.min(330, Math.max(0, dv - 2.4) * 4.75) * v.spec.crash;
    if (amt) v.damage(amt, { by: other ? (other.driver === 'player' ? 'player' : other) : v.lastBy, x, z, kind: 'crash' });
    v.wake();
    if (v.spec.tipG && dv > 2.6 && Math.abs((x - v.pos.x) * Math.cos(v.heading) + (z - v.pos.z) * Math.sin(v.heading)) > v.hx * 0.6) v.trip = 0.9; // rammed in the side
    if (v.driver === 'player') {
      G.cameraSys?.shake?.(Math.min(1, dv * 0.07));
      if (dv > 8) hurtPlayer(v.spec.twoWheeler ? (dv - 6) * 2.4 : Math.min(26, (dv - 7) * 0.6), other || null, 'crash');
      if (v.spec.twoWheeler && dv > 5.5) { tipOver(v, fxr.sign()); G.playerSys?.throwOff?.(dv); }
    } else if (v.spec.twoWheeler && dv > 5 && !v.tipped) tipOver(v, fxr.sign());
  }
  function tipOver(v, dir) { v.tipped = true; v.tipDir = dir; v.tip = dir * 0.3; v.tipV = dir * 1.5; v.tipT = 0; }
  function hurtPlayer(amount, by, kind) { if (G.combat?.damagePlayer) G.combat.damagePlayer(amount, { by, kind }); else if (!G.player.god) G.player.health = Math.max(0, G.player.health - amount); }

  // ---- impulses ----
  // Resolves one contact. n points from b (or the world) towards a. Returns the normal impulse.
  function impulse(a, b, px, pz, nx, nz, e, fr) {
    const rax = px - a.pos.x, raz = pz - a.pos.z, ima = 1 / a.spec.mass, iIa = 1 / a.spec.inertia;
    let vx = a.vel.x - raz * a.yawRate, vz = a.vel.z + rax * a.yawRate, imb = 0, iIb = 0, rbx = 0, rbz = 0;
    if (b) { rbx = px - b.pos.x; rbz = pz - b.pos.z; imb = 1 / b.spec.mass; iIb = 1 / b.spec.inertia; vx -= b.vel.x - rbz * b.yawRate; vz -= b.vel.z + rbx * b.yawRate; }
    const vn = vx * nx + vz * nz;
    if (vn >= 0) return 0;
    const ra = -raz * nx + rax * nz, rb = b ? -rbz * nx + rbx * nz : 0;
    const j = (-(1 + e) * vn) / (ima + imb + ra * ra * iIa + rb * rb * iIb);
    const tx = -nz, tz = nx, vt = vx * tx + vz * tz, qa = -raz * tx + rax * tz, qb = b ? -rbz * tx + rbx * tz : 0;
    const jt = clamp(-vt / (ima + imb + qa * qa * iIa + qb * qb * iIb), -fr * j, fr * j);
    const Jx = nx * j + tx * jt, Jz = nz * j + tz * jt;
    a.vel.x += Jx * ima; a.vel.z += Jz * ima; a.yawRate = clamp(a.yawRate + (-raz * Jx + rax * Jz) * iIa, -5, 5);
    if (b) { b.vel.x -= Jx * imb; b.vel.z -= Jz * imb; b.yawRate = clamp(b.yawRate - (-rbz * Jx + rbx * Jz) * iIb, -5, 5); }
    return j;
  }
  // One event per impact. Two bodies that stay pressed together, scrape or bounce are still the same
  // impact until they have been apart for 0.7 s, unless a much harder blow follows. `dv` is the speed
  // (m/s) the harder-hit side lost: a nudge is about 1, a crash over 3.
  const touching = new Map();
  function report(a, b, j, x, z) {
    const t = G.time.t, dv = Math.max(j / a.spec.mass, b ? j / b.spec.mass : 0), key = b ? Math.min(a.id, b.id) * 1e6 + Math.max(a.id, b.id) : a.id;
    const c = touching.get(key), same = c && t - c.t < 0.7;
    if (same) { c.t = t; if (dv < 1.5 + c.dv * 1.6) return; }
    if (dv < 0.9) return;
    if (touching.size > 160) for (const [k, q] of touching) if (t - q.t > 1) touching.delete(k);
    touching.set(key, { t, dv });
    a.hitT = t; if (b) b.hitT = t;
    counters.collisions++; if (dv > 3) counters.crashes++; if (a.driver === 'player' || b?.driver === 'player') counters.playerHits++;
    G.events.emit('vehicle:collision', { a, b, impulse: j, dv, x, z });
    if (b && (a.driver === 'player' || b.driver === 'player')) { const o = a.driver === 'player' ? b : a; if (o.tags.has('police') && j / o.spec.mass > 1.5) G.events.emit('crime', { type: 'ramCop', severity: 2, x, z, by: 'player' }); }
  }

  const found = [], res = {};
  function statics(v) {
    const C = G.world.colliders, s = v.spec;
    if (!C) return;
    C.query(v.pos.x, v.pos.z, s.radius + 0.2, found);
    if (!found.length) return;
    const fx = Math.sin(v.heading), fz = -Math.cos(v.heading), sp = Math.hypot(v.vel.x, v.vel.z), y = v.pos.y + 0.5;
    // Street furniture gives way if there is enough speed behind the hit; otherwise it is solid.
    // Leaning on it does the same: with the throttle held against it for a moment, it goes over.
    const lean = v.leanT > 0.35;
    if ((sp > 2.2 || lean) && !s.water) for (let i = found.length - 1; i >= 0; i--) {
      const q = found[i], kind = kindOf(q);
      if (!kind || !q.cells || (!lean && sp < minSpeed(kind, s)) || q.y1 < v.pos.y + 0.1 || q.y0 > v.pos.y + s.height) continue;
      let hit = false, px = q.x, pz = q.z;
      for (const o of s.circles) {
        const cx = v.pos.x - fx * o, cz = v.pos.z - fz * o, dx = cx - q.x, dz = cz - q.z; let nx = q.x, nz = q.z, r = q.r || 0;
        if (q.type === 'box') { const a = clamp(dx * q.cos + dz * q.sin, -q.hx, q.hx), b = clamp(-dx * q.sin + dz * q.cos, -q.hz, q.hz); nx += a * q.cos - b * q.sin; nz += a * q.sin + b * q.cos; }
        if ((cx - nx) ** 2 + (cz - nz) ** 2 < (s.hx + r + 0.06) ** 2) { hit = true; px = nx; pz = nz; break; }
      }
      if (!hit) continue;
      v.leanT = 0; street.strike(v, q, kind); C.remove(q); q.ref?.onBreak?.(v);
      if (q.tag === 'shelter') for (const o of found) if (o.tag === 'shelter' && Math.hypot(o.x - q.x, o.z - q.z) < 4.5) C.remove(o); // legs and roof come down together
      const k = 1 - lossOf(kind, s); v.vel.x *= k; v.vel.z *= k; counters.knocked++;
      if (nearCam(v, 100)) { emit('debris', px, v.pos.y + 0.5, pz, { count: 5 + kind.m / 12 | 0, dirX: v.vel.x / 8, dirZ: v.vel.z / 8 }); emit('dust', px, v.pos.y + 0.4, pz); }
      addDent(v, px, pz, 0.008 + kind.m * 0.00016); v.damage(kind.m * 0.045 * Math.min(1.6, sp / 15), { by: v.lastBy, x: px, z: pz });
      if (v.driver === 'player') G.cameraSys?.shake?.(0.08 + kind.m * 0.0012);
      G.events.emit('vehicle:collision', { a: v, b: null, impulse: sp * 40, dv: Math.min(2.2, sp * 0.15), x: q.x, z: q.z, broke: true, tag: q.tag });
    }
    for (const o of s.circles) {
      const cx = v.pos.x - fx * o, cz = v.pos.z - fz * o;
      C.resolveCircle(cx, cz, s.hx, y, res);
      if (!res.hit || (res.shape && res.shape.y1 < v.pos.y + 0.28)) continue;
      const nx = res.nx, nz = res.nz;
      v.pos.x += (res.x - cx) * 0.9; v.pos.z += (res.z - cz) * 0.9;
      const px = cx - nx * s.hx, pz = cz - nz * s.hx, j = impulse(v, null, px, pz, nx, nz, 0.18, 0.3);
      if (j > 0) { crash(v, px, pz, j / s.mass, null); report(v, null, j, px, pz); }
    }
  }

  const offWall = (v) => { const C = G.world.colliders; if (C && !v.freeing) for (const o of v.spec.circles) { const cx = v.pos.x - Math.sin(v.heading) * o, cz = v.pos.z + Math.cos(v.heading) * o; C.resolveCircle(cx, cz, v.spec.hx, v.pos.y + 0.5, res); if (res.hit && !(res.shape && res.shape.y1 < v.pos.y + 0.28)) { v.pos.x += res.x - cx; v.pos.z += res.z - cz; } } };
  // ---- vehicle vs vehicle: oriented boxes, separating axes ----
  const cA = new Float64Array(8), cB = new Float64Array(8);
  const corners = (v, c, out) => { const s = Math.sin(v.heading), k = Math.cos(v.heading), X = v.hx, Z = v.hz; let i = 0; for (const [a, b] of [[X, Z], [X, -Z], [-X, -Z], [-X, Z]]) { out[i++] = v.pos.x + a * k - b * s; out[i++] = v.pos.z + a * s + b * k; } return out; };
  const inside = (v, x, z) => { const dx = x - v.pos.x, dz = z - v.pos.z, s = Math.sin(v.heading), c = Math.cos(v.heading); return Math.abs(dx * c + dz * s) <= v.hx + 0.02 && Math.abs(-dx * s + dz * c) <= v.hz + 0.02; };
  function pair(a, b) {
    const dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z, rr = a.radius + b.radius;
    if (dx * dx + dz * dz > rr * rr || Math.abs(a.pos.y - b.pos.y) > 2 || !!a.spec.water !== !!b.spec.water) return;
    let best = 1e9, nx = 0, nz = 0;
    const ax = [Math.cos(a.heading), Math.sin(a.heading), Math.sin(a.heading), -Math.cos(a.heading), Math.cos(b.heading), Math.sin(b.heading), Math.sin(b.heading), -Math.cos(b.heading)];
    for (let i = 0; i < 8; i += 2) {
      const x = ax[i], z = ax[i + 1];
      const ra = a.hx * Math.abs(x * ax[0] + z * ax[1]) + a.hz * Math.abs(x * ax[2] + z * ax[3]), rb = b.hx * Math.abs(x * ax[4] + z * ax[5]) + b.hz * Math.abs(x * ax[6] + z * ax[7]);
      const d = dx * x + dz * z, o = ra + rb - Math.abs(d);
      if (o <= 0) return;
      if (o < best) { best = o; const sg = d < 0 ? -1 : 1; nx = x * sg; nz = z * sg; }
    }
    corners(a, 0, cA); corners(b, 0, cB);
    let px = 0, pz = 0, n = 0;
    for (let i = 0; i < 8; i += 2) { if (inside(b, cA[i], cA[i + 1])) { px += cA[i]; pz += cA[i + 1]; n++; } if (inside(a, cB[i], cB[i + 1])) { px += cB[i]; pz += cB[i + 1]; n++; } }
    if (n) { px /= n; pz /= n; } else { px = (a.pos.x + b.pos.x) / 2; pz = (a.pos.z + b.pos.z) / 2; }
    const ma = a.spec.mass, mb = b.spec.mass, k = (best * 0.8) / (ma + mb);
    a.pos.x += nx * k * mb; a.pos.z += nz * k * mb; b.pos.x -= nx * k * ma; b.pos.z -= nz * k * ma;
    if (best > 0.002) { if (a.asleep && Math.hypot(b.vel.x, b.vel.z) > 0.3) a.wake(); if (b.asleep && Math.hypot(a.vel.x, a.vel.z) > 0.3) b.wake(); }
    const j = impulse(a, b, px, pz, nx, nz, 0.15, 0.25);
    if (j > 0) { crash(a, px, pz, j / ma, b); crash(b, px, pz, j / mb, a); report(a, b, j, px, pz); }
  }

  // Hands off the wheel on a road, the player's car keeps to the bend it is on, as a driver would
  // without thinking; it never picks a lane or turns a corner by itself, and any steering input wins.
  function follow(v, step) {
    if (Math.abs(v.ctrl.steer) > 0.05 || v.ctrl.handbrake || v.spec.water || v.speed < 7 || v.drifting || v.tipped) { v.follow = 0; return; }
    if ((step + v.id) % 4) return;
    v.follow = 0;
    const q = G.world.roadnet?.nearest?.(v.pos.x + v.vel.x * 0.3, v.pos.z + v.vel.z * 0.3, 24);
    if (!q || q.dist > (q.road.half ?? 7) + 1) return;
    let d = wrap(q.heading - v.heading); if (Math.abs(d) > Math.PI / 2) d = wrap(d + Math.PI);
    if (Math.abs(d) < 0.32) v.follow = clamp(d * 1.5, -0.22, 0.22);
  }

  // ---- people ----
  function people(v) {
    const sp = Math.hypot(v.vel.x, v.vel.z);
    if (sp < 0.6 || v.pos.y > 3) return;
    const c = Math.cos(v.heading), s = Math.sin(v.heading), R2 = (v.radius + 0.6) ** 2, t = G.time.t;
    const test = (p, r) => {
      const dx = p.pos.x - v.pos.x, dz = p.pos.z - v.pos.z;
      if (dx * dx + dz * dz > R2 || Math.abs(p.pos.y - v.pos.y) > 1.6) return 0;
      const lx = dx * c + dz * s, lz = -dx * s + dz * c, ox = v.hx + r - Math.abs(lx), oz = v.hz + r - Math.abs(lz);
      return ox > 0 && oz > 0 ? Math.min(ox, oz) : 0;
    };
    const X = v.pos.x, Z = v.pos.z;
    for (const p of G.peds) {
      if (p?.pos) { const dx = p.pos.x - X, dz = p.pos.z - Z; if (dx * dx + dz * dz > R2) continue; }
      if (!p || !p.pos || p.vehicle || p.inVehicle || !test(p, p.radius || 0.35)) continue;
      if (p._runT !== undefined && t - p._runT < 0.8) continue;
      if (sp < 2.2) continue;
      if (p.state === 'dead' || p.health <= 0) { if (p._runT === undefined || t - p._runT > 2) { p._runT = t; if (v.driver === 'player') G.cameraSys?.shake?.(0.08); v.vy += 0.5; } continue; }
      p._runT = t;
      const amount = clamp((sp - 1.6) * 8.5 * Math.min(1.3, 0.6 + v.spec.mass / 2500), 4, 260), by = v.driver === 'player' ? 'player' : v;
      const dirX = v.vel.x / sp, dirZ = v.vel.z / sp;
      try { p.damage?.(amount, { by, weapon: 'vehicle', x: p.pos.x, z: p.pos.z, dirX, dirZ, speed: sp, vehicle: v }); } catch (err) { /* LIFE's side */ G.errors.push(`ped.damage: ${err.message}`); }
      G.events.emit('ped:runover', { ped: p, by, weapon: 'vehicle', amount, vehicle: v });
      counters.runovers++;
      const k = 1 - Math.min(0.25, (70 / v.spec.mass) * 0.8); v.vel.x *= k; v.vel.z *= k;
      if (nearCam(v, 80)) emit('blood', p.pos.x, p.pos.y + 1, p.pos.z, { dirX, dirZ });
      if (sp > 7) { v.crack = Math.min(1, v.crack + 0.08); v.dent[0] = Math.min(1, v.dent[0] + 0.03); }
      if (v.driver === 'player') { G.cameraSys?.shake?.(0.18); if (v.spec.twoWheeler && sp > 9) { tipOver(v, fxr.sign()); G.playerSys?.throwOff?.(sp * 0.7); } }
    }
    const P = G.player;
    if (P.mode === 'foot' && v.driver !== 'player' && sp > 2 && test(P, 0.32)) G.playerSys?.hitByVehicle?.(v, sp);
  }

  function explode(v) {
    const by = v.lastBy;
    v.destroyed = true; v.onFire = true; v.health = 0; v.burn = 1; v.crack = 1; v.lost = 7; v.fireT = 11;
    for (let i = 0; i < 4; i++) v.dent[i] = Math.min(1, v.dent[i] + 0.35 + fxr.range(0, 0.3));
    v.vy = 4.6; v.yawRate += fxr.range(-1.6, 1.6); v.rollV += fxr.range(-1.2, 1.2); v.wake(); v.vel.multiplyScalar(0.7);
    const wasPlayer = v.driver === 'player' || G.player.vehicle === v;
    v.driver = null; v.occupants = 0; v.ctrl.siren = false; v.ctrl.horn = false; v.ctrl.throttle = 0; v.ctrl.steer = 0; v.doorTarget = fxr.range(0.5, 1.1);
    counters.explosions++;
    G.events.emit('vehicle:destroyed', { vehicle: v, by });
    const { x, y, z } = v.pos, rad = v.type === 'bus' ? 9 : v.spec.twoWheeler ? 4.5 : 7;
    if (G.combat?.explode) G.combat.explode(x, y + 0.6, z, rad, by);
    else {
      emit('fire', x, y + 0.8, z, { count: 26, size: 2.4, speed: 2.5 }); emit('smoke', x, y + 1.5, z, { count: 16, size: 2.6 }); emit('debris', x, y + 1, z, { count: 30 }); emit('sparks', x, y + 1, z, { count: 30 });
      G.render?.decal?.('scorch', x, z, v.heading, rad * 0.8);
      G.events.emit('explosion', { x, y: y + 0.6, z, radius: rad, by });
      for (const o of G.vehicles) { const d = Math.hypot(o.pos.x - x, o.pos.z - z); if (o !== v && d < rad) o.damage(700 * (1 - d / rad), { by, x, z, kind: 'explosion' }); }
    }
    G.cameraSys?.shake?.(clamp(1.2 - Math.hypot(x - G.player.pos.x, z - G.player.pos.z) / 60, 0, 1));
    if (wasPlayer) { G.playerSys?.throwOff?.(8); hurtPlayer(200, by, 'explosion'); }
  }

  function effects(v, step) {
    if (v.spec.water) return boatEffects(v, step);
    const s = v.spec, c = Math.cos(v.heading), sn = Math.sin(v.heading), sp = Math.hypot(v.vel.x, v.vel.z);
    const hard = v.surf === 'road' || v.surf === 'plaza' || v.surf === 'footpath';
    const W = (lx, lz) => [v.pos.x + lx * c - lz * sn, v.pos.z + lx * sn + lz * c];
    const strong = v.slip > 0.3 && sp > 1.5 && !v.airborne;
    const wetDamp = 1 - G.weather.wetness * 0.75;
    for (let i = 0; i < s.wheelPos.length; i++) {
      const w = s.wheelPos[i], sl = w[3] ? Math.max(v.slip * (v.slipR > 0 || v.ctrl.handbrake || v.spin > 0.05 ? 1 : 0.4), 0) : v.slip * (v.slipF > 0.03 || v.ctrl.brake > 0.8 ? 0.8 : 0);
      if (v.tipped || !strong || !hard) { v.skidW[i].on = false; continue; }
      const [x, z] = W(w[0], w[1]); R.skid(v.skidW[i], x, v.gy[(w[3] ? 2 : 0) + (w[0] < 0 ? 1 : 0)] + 0.02, z, s.wheelW * 0.95, (sl - 0.2) * 1.3 * wetDamp);
    }
    if (!nearCam(v, 85)) return;
    const phase = (step + v.id) % 3 === 0;
    if (phase && v.surf === 'sand' && !v.tipped && (sp > 2.5 || v.spin > 0.05)) for (const w of s.wheelPos) if (w[3]) { // rooster tails off the back wheels
      const [x, z] = W(w[0], w[1] + s.wheelR), k = Math.min(1, sp / 14 + v.spin * 0.5), l = sp || 1; emit('dust', x, v.pos.y + 0.12, z, { count: 1, color: 0xb89a6c, size: 0.5 + 0.8 * k, alpha: 0.25 + 0.4 * k, dirX: (-v.vel.x / l) * k, dirZ: (-v.vel.z / l) * k, up: 0.6 + k });
    }
    if (phase && v.wade && sp > 1.5) { const [x, z] = W(fxr.range(-1, 1) * s.hx, s.zF); emit('spray', x, SEA_Y + 0.4, z, { count: 1, size: 0.5 + sp * 0.06, dirX: v.vel.x / sp, dirZ: v.vel.z / sp }); }
    if (strong && phase) for (const w of s.wheelPos) if (w[3]) {
      const [x, z] = W(w[0], w[1] + 0.1);
      if (hard && v.slip > 0.5 && G.weather.wetness < 0.5) emit('smoke', x, v.pos.y + 0.15, z, { count: 1, color: 0xb9b7b2, size: 0.6 + 0.6 * v.slip, alpha: 0.26 * v.slip, life: 0.7, up: 0.5 });
      else if (!hard && sp > 3) emit('dust', x, v.pos.y + 0.12, z, { count: 1 });
    }
    if (G.weather.wetness > 0.35 && sp > 6 && hard && phase) for (const w of s.wheelPos) if (w[3]) { const [x, z] = W(w[0], w[1] + 0.25); emit('spray', x, v.pos.y + 0.1, z, { count: 1, size: 0.6 + sp * 0.05, dirX: v.vel.x / sp * 0.5, dirZ: v.vel.z / sp * 0.5, alpha: Math.min(1.4, sp / 14) }); }
    if (v.tipped && sp > 1.5 && phase) { const [x, z] = W(v.tipDir * s.hx, 0); emit('sparks', x, v.pos.y + 0.1, z, { count: 3 }); }
    if (v.health < SMOKE && !v.destroyed) {
      const [x, z] = W(0, s.zF * 0.9), hy = v.pos.y + Math.min(1.1, s.height * 0.55), bad = v.health < SICK, n = step + v.id;
      if (n % (bad ? 4 : 9) === 0) emit('smoke', x, hy, z, { count: 1, size: v.onFire ? 1.7 : bad ? 1.3 : 0.75, color: v.onFire ? 0x100e0c : bad ? 0x2a2723 : 0xd8d8d4, alpha: bad ? 0.7 : 0.3 + 0.3 * (1 - v.health / SMOKE), up: 1.6 });
      if (v.onFire && n % 3 === 0) emit('fire', x + fxr.range(-0.35, 0.35), hy, z + fxr.range(-0.35, 0.35), { count: 2, size: 0.6 + 0.12 * v.burnT });
      if (bad && !v.onFire && v.misfire > 0.12 && n % 5 === 0) { const [ex, ez] = W(s.hx * 0.5, s.hz); emit('sparks', ex, v.pos.y + 0.35, ez, { count: 3 }); emit('smoke', ex, v.pos.y + 0.4, ez, { count: 1, size: 0.5, color: 0x1a1816, up: 0.6 }); }
    }
    if (v.destroyed && v.fireT > 0) { if ((step + v.id) % 4 === 0) { const [x, z] = W(fxr.range(-0.5, 0.5), fxr.range(-0.6, 0.6) * s.hz); emit('fire', x, v.pos.y + 0.7, z, { count: 2, size: 1.1 * Math.min(1, v.fireT / 4) }); if (step % 8 < 4) emit('smoke', x, v.pos.y + 1.4, z, { count: 1, size: 1.8, color: 0x0f0e0d, up: 1.8, life: 1.6 }); } }
  }

  function boatEffects(v, step) {
    const s = v.spec, c = Math.cos(v.heading), sn = Math.sin(v.heading), sp = Math.abs(v.speed), k = sp / s.topSpeed;
    if (!nearCam(v, 140)) return;
    const W = (lx, lz) => [v.pos.x + lx * c - lz * sn, v.pos.z + lx * sn + lz * c];
    // Fine droplets off the bow shoulders and a low mist over the propeller; the foam itself is the wake ribbon.
    if (sp > 3 && (step + v.id) % 3 === 0) {
      for (const sd of [1, -1]) { const [x, z] = W(sd * s.hx * 0.7, -s.hz * (0.66 - 0.45 * k)); emit('spray', x, SEA_Y + 0.12, z, { count: 1, size: 0.16 + s.hx * 0.05, dirX: c * sd * 1.2 + v.vel.x / sp * 0.6, dirZ: sn * sd * 1.2 + v.vel.z / sp * 0.6, alpha: 0.5 * k }); }
      const [x, z] = W(fxr.range(-0.4, 0.4) * s.hx, s.hz + 0.1); emit('spray', x, SEA_Y + 0.05, z, { count: 1, size: 0.22, dirX: -v.vel.x / sp * 0.5, dirZ: -v.vel.z / sp * 0.5, alpha: 0.35 * k });
    }
    if (v.health < SMOKE && (step + v.id) % 6 === 0) { const [x, z] = W(0, s.hz * 0.7); emit(v.onFire ? 'fire' : 'smoke', x, v.pos.y + 1.1, z, { count: 1, size: 1 }); }
  }

  // One boat at every mooring CITY publishes; with no list, look for open water by the Gateway steps.
  let moored = false;
  function moorBoats() {
    moored = true;
    let M = G.world.spawnPoints?.moorings;
    const sf = (x, z) => G.world.surface(x, z) === 'water';
    const fits = (x, z, h, s) => { const c = Math.cos(h), n = Math.sin(h); for (const a of [-1, 0, 1]) for (const b of [-1, -0.5, 0, 0.5, 1]) { const lx = a * (s.hx + 0.2), lz = b * (s.hz + 0.2), x1 = x + lx * c - lz * n, z1 = z + lx * n + lz * c; if (!sf(x1, z1) || G.world.colliders?.blocked?.(x1, z1, 0.2, SEA_Y + 0.6)) return false; } return true; };
    if (!M?.length) {
      M = [];
      for (let r = 8; r < 120 && M.length < 4; r += 5) for (let a = 0; a < 6.28 && M.length < 4; a += 0.22) {
        const x = 174 + Math.sin(a) * r, z = 522 - Math.cos(a) * r;
        if (M.some((m) => Math.hypot(m.x - x, m.z - z) < 13) || !fits(x, z, 0, SPECS.boat)) continue;
        M.push({ x, z, heading: 0 });
      }
    }
    let yachts = 0; // at most two
    const taken = [];
    M.forEach((m, i) => {
      const h = m.heading || 0;
      let t = m.kind === 'yacht' || m.type === 'yacht' ? 'yacht' : SPECS[m.type] ? m.type : 'boat', x = m.x, z = m.z;
      if (t === 'boat' && !m.kind && !m.type && yachts < 2 && i % 3 === 1) { // the bigger berths take a yacht, lying a little further off
        const dx = m.x - (m.shoreX ?? m.x), dz = m.z - (m.shoreZ ?? m.z), l = Math.hypot(dx, dz) || 1;
        for (const o of [0, 1.5, 3]) { const X = m.x + (dx / l) * o, Z = m.z + (dz / l) * o; if (fits(X, Z, h, SPECS.yacht) && M.every((q) => q === m || Math.hypot(q.x - X, q.z - Z) > 13)) { t = 'yacht'; x = X; z = Z; break; } }
      }
      if (t === 'yacht') yachts++;
      const v = spawn(t, x, z, h, { tags: ['moored', 'keep'] });
      if (v) { taken.push(v); v.moor = { x, z, h }; v.shoreX = m.shoreX; v.shoreZ = m.shoreZ; }
    });
    // Make sure one yacht lies at the Gateway, as close to a landing as she fits.
    if (!taken.some((v) => v.type === 'yacht' && Math.hypot(v.pos.x - 174, v.pos.z - 522) < 160)) {
      const Y = SPECS.yacht; let best = null, bd = 1e9;
      for (const m of M) {
        if (Math.hypot(m.x - 174, m.z - 522) > 160) continue;
        const sx = m.shoreX ?? m.x, sz = m.shoreZ ?? m.z, h = m.heading || 0, c = Math.cos(h), n = Math.sin(h);
        for (let dx = -26; dx <= 26; dx += 2) for (let dz = -26; dz <= 26; dz += 2) {
          const x = sx + dx, z = sz + dz, d = Math.hypot(Math.max(0, Math.abs(dx * c + dz * n) - Y.hx), Math.max(0, Math.abs(-dx * n + dz * c) - Y.hz));
          if (d >= bd || taken.some((v) => Math.hypot(v.pos.x - x, v.pos.z - z) < 13.5) || !fits(x, z, h, Y)) continue;
          bd = d; best = { x, z, h, sx, sz };
        }
      }
      if (best) { const v = spawn('yacht', best.x, best.z, best.h, { tags: ['moored', 'keep'] }); v.moor = best; v.shoreX = best.sx; v.shoreZ = best.sz; v.moorGap = bd; }
    }
  }

  // Handling meter for the player's car: peak lateral g (quarter-second mean), peak drift angle, yaw turned.
  const meter = { latG: 0, driftDeg: 0, rollDeg: 0, yawDeg: 0, s: 0, reset() { this.latG = this.driftDeg = this.rollDeg = this.yawDeg = this.s = 0; ring.length = 0; }, read() { return { peakLatG: +this.latG.toFixed(2), driftDeg: +this.driftDeg.toFixed(1), rollDeg: +this.rollDeg.toFixed(1), yawDeg: +this.yawDeg.toFixed(0), seconds: +this.s.toFixed(2) }; } }, ring = [];
  function measure(v, dt, vx, vz) {
    const sp = Math.hypot(v.vel.x, v.vel.z); if (sp < 2) return;
    ring.push(Math.abs((v.vel.z - vz) * v.vel.x - (v.vel.x - vx) * v.vel.z) / sp / dt / 9.81); if (ring.length > 15) ring.shift();
    if (ring.length === 15) meter.latG = Math.max(meter.latG, ring.reduce((a, b) => a + b) / 15);
    const c = Math.cos(v.heading), s = Math.sin(v.heading), d = Math.abs(Math.atan2(v.vel.x * c + v.vel.z * s, v.vel.x * s - v.vel.z * c)) * 57.2958;
    if (v.speed > -1 || v.hbT) meter.driftDeg = Math.max(meter.driftDeg, d);
    meter.rollDeg = Math.max(meter.rollDeg, Math.abs(v.roll) * 57.2958); meter.yawDeg += v.yawRate * dt * 57.2958; meter.s += dt;
  }

  function telemetry() {
    const v = G.player.vehicle, o = { live: G.vehicles.length, awake: 0, drawCalls: R?.stats.calls ?? 0, drawn: R?.stats.drawn ?? 0, near: R?.stats.near ?? 0, mid: R?.stats.mid ?? 0, cap: G.vehicleCap, tris: R?.stats.tris ?? 0, ...counters };
    for (const q of G.vehicles) if (!q.asleep) o.awake++;
    if (v) o.player = { type: v.type, speedKmh: +(v.speed * 3.6).toFixed(1), rpm: +v.rpm.toFixed(2), gear: v.gear, slip: +v.slip.toFixed(2), rollDeg: +(v.roll * 57.3).toFixed(1), pitchDeg: +(v.pitch * 57.3).toFixed(1), yawRateDeg: +(v.yawRate * 57.3).toFixed(1), driftDeg: +(Math.atan2(v.vel.x * Math.cos(v.heading) + v.vel.z * Math.sin(v.heading), Math.max(0.5, Math.abs(v.speed))) * 57.3).toFixed(1), health: Math.round(v.health), tipped: v.tipped, surf: v.surf, dent: v.dent.map((q) => +q.toFixed(2)) };
    return o;
  }

  return {
    name: 'vehicles',
    async init() {
      const types = {};
      for (const [id, s] of Object.entries(SPECS)) types[id] = s;
      R = createVehicleRenderer(G); street = createStreet(G); street.warm(); rescue = createRescue(G);
      for (const id of Object.keys(SPECS)) { R.buildType(id); await new Promise((r) => setTimeout(r, 0)); }
      // Hard cap for `G.vehicles.length`. Moored boats are allowed for here, so callers compare directly.
      Object.defineProperty(G, 'vehicleCap', { configurable: true, enumerable: true, get: () => { let n = LIVE_CAP; for (const v of G.vehicles) if (v.moor) n++; return n; } });
      G.vehicleSys = { types, spawn, despawn, nearest, tipOver, renderer: R, moorBoats, meter, street, rescue };
    },
    update(dt) {
      env.wet = G.weather.wetness;
      if (!moored) moorBoats();
      const L = G.vehicles, step = G.time.step, P = G.player.pos;
      for (let i = 0; i < L.length; i++) {
        const v = L[i], q = v.prev;
        q.x = v.pos.x; q.y = v.pos.y; q.z = v.pos.z; q.h = v.heading; q.roll = v.roll; q.pitch = v.pitch;
        if (v.doorAngle !== v.doorTarget) v.doorAngle += clamp(v.doorTarget - v.doorAngle, -4.2 * dt, 3.6 * dt);
        const dark = G.time.night > 0.12 || G.weather.rain > 0.3;
        v.lightsOn = !!v.driver && (v.ctrl.lights === true || (v.ctrl.lights !== false && dark));
        v.braking = !!v.driver && (v.ctrl.brake > 0.1 || (v.ctrl.throttle < 0 && v.speed > 1));
        v.indicator = v.ctrl.indicator || (v.driver === 'ai' && Math.abs(v.ctrl.steer) > 0.35 && Math.abs(v.speed) < 9 ? Math.sign(v.ctrl.steer) : 0);
        v.hazard = v.tipped || (v.health < SICK && !!v.driver && !v.destroyed);
        if (v.driver || (v.asleep && v.spec.water && (v.pos.x - P.x) ** 2 + (v.pos.z - P.z) ** 2 < 85000)) v.asleep = false;
        if (v.fuse > 0 && !v.destroyed) { v.fuse -= dt; if (v.fuse <= 0) explode(v); }
        if (v.destroyed) { v.fireT -= dt; v.onFire = v.fireT > 0; }
        else if (v.health < FIRE) { if (!v.onFire) ignite(v); v.burnT += dt; v.health = Math.max(0, v.health - (FIRE / BURN) * dt); if (v.health <= 0 && !v.fuse) v.fuse = 0.05; }
        else v.onFire = false;
        // A sick engine cuts out for a moment every second or so.
        if (v.health < SICK && v.driver && !v.destroyed) { v.missT = (v.missT || 0) - dt; if (v.missT <= 0) { v.missT = fxr.range(0.5, 1.4); v.misfire = fxr.range(0.15, 0.32); } }
        if (v.misfire > 0) v.misfire -= dt;
        if (v.tipped && v.driver && v.driver !== 'player' && v.tipT > 6) v.right();
        if (!v.asleep) {
          const full = v.driver === 'player' || (v.pos.x - P.x) ** 2 + (v.pos.z - P.z) ** 2 < 900;
          if (v.driver === 'player') follow(v, step); else v.follow = 0;
          const vx = v.vel.x, vz = v.vel.z;
          stepVehicle(v, dt, env, full);
          if (v.driver === 'player') measure(v, dt, vx, vz);
          if (v.moor) { // a slack line holds it until somebody takes it
            if (v.driver) { v.moor = null; v.tags.delete('moored'); }
            else { v.vel.x += ((v.moor.x - v.pos.x) * 0.5 - v.vel.x * 0.6) * dt; v.vel.z += ((v.moor.z - v.pos.z) * 0.5 - v.vel.z * 0.6) * dt; v.yawRate += (wrap(v.moor.h - v.heading) * 0.5 - v.yawRate * 0.4) * dt; }
          }
          if (v.landHit) { const c = Math.sin(v.heading), k = -Math.cos(v.heading); crash(v, v.pos.x + c * v.hz * Math.sign(v.speed || 1), v.pos.z + k * v.hz * Math.sign(v.speed || 1), v.landHit * 0.8, null); report(v, null, v.landHit * v.spec.mass, v.pos.x, v.pos.z); v.landHit = 0; }
          if (v.kerbHit) { if (v.driver === 'player') G.cameraSys?.shake?.(v.kerbHit * 0.14); v.kerbHit = 0; }
          if (v.tipSlam) { v.damage(v.tipSlam * 14, { kind: 'crash', by: v.lastBy }); if (v.driver === 'player') { G.cameraSys?.shake?.(0.35); G.events.emit('vehicle:collision', { a: v, b: null, impulse: v.spec.mass * 3, dv: 3, x: v.pos.x, z: v.pos.z }); } v.dent[v.tipDir < 0 ? 2 : 3] = Math.min(1, v.dent[v.tipDir < 0 ? 2 : 3] + 0.2); v.tipSlam = 0; if (v.driver === 'player' && v.spec.twoWheeler) G.playerSys?.throwOff?.(4); }
          if (v.spec.water) { if (!v.destroyed) { v.sinkT = 0; v.sunk = false; } }
          else if (v.surf === 'water' && !v.wade) { v.sinkT += dt; if (v.sinkT > 0.6) v.sunk = true; if (v.sinkT > 7 && v !== G.player.vehicle && !v.destroyed) { v.destroyed = true; v.driver = null; } } else { v.sinkT = 0; v.sunk = false; }
          if (v.driver === 'player') rescue.watch(v, dt);
          if (!v.freeing && (Math.abs(v.vel.x) + Math.abs(v.vel.z) > 0.02 || v.driver)) statics(v);
          if (v.spec.water && !v.driver && (v.pos.x - P.x) ** 2 + (v.pos.z - P.z) ** 2 > 90000) { v.asleep = true; v.vel.set(0, 0, 0); v.yawRate = 0; } // nobody sees it bob
          else if (!v.spec.water && !v.driver && Math.abs(v.vel.x) + Math.abs(v.vel.z) + Math.abs(v.yawRate) < 0.03 && Math.abs(v.vy) < 0.05 && Math.abs(v.rollV) < 0.02 && !v.righting) { if ((v.still += dt) > 0.7) { v.asleep = true; v.vel.set(0, 0, 0); v.yawRate = 0; v.speed = 0; } } else v.still = 0;
        }
      }
      for (let i = 0; i < L.length; i++) { // only pairs whose circles touch go through the full test
        const a = L[i];
        for (let k = i + 1; k < L.length; k++) { const b = L[k], dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z, r = a.radius + b.radius; if (dx * dx + dz * dz <= r * r && !(a.asleep && b.asleep)) pair(a, b); }
      }
      separate(L, offWall);
      for (let i = 0; i < L.length; i++) { const v = L[i]; if (!v.asleep) people(v); if (!v.asleep || v.health < SMOKE) effects(v, step); }
      street.step(dt);
      G.playerSys?.syncToVehicle?.();
    },
    frame(alpha) { R.frame(G.params.manual ? 1 : alpha); },
    telemetry,
  };
}

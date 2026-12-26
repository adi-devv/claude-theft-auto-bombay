// G.vehicleSys: spawning, simulation, contacts, damage and effects for every live vehicle.
// Contract: ARCHITECTURE.md sections 4.3 and 4.4. Handling maths lives in physics.js,
// tuning in specs.js, models in cars.js / others.js, drawing in render.js.
import * as THREE from 'three';
import { SPECS } from './specs.js';
import { stepVehicle, initState, wrap } from './physics.js';
import { createVehicleRenderer } from './render.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const PAINTS = {
  auto: [0xffffff], taxi: [0x08080a], bus: [0xb3121a], police: [0xeef0f2],
  scooter: [0x1d6fb8, 0xb8231f, 0xd9d9d6, 0x30343a, 0xe08a1e, 0x4e8f86, 0x7a2248],
  bike: [0x9c1418, 0x101216, 0x1c3f7c, 0x2f4a2c, 0x6a6d72],
  hatch: [0xb01a1e, 0xe7e6e1, 0x2a5fa8, 0x9ea3a8, 0xcf6a1c, 0x3b7d79, 0x54575c, 0x7c1f38],
  sedan: [0xe9e8e4, 0xa9adb2, 0x16181c, 0x1f3357, 0x5b1620, 0x6e675c, 0x3d4a45],
  suv: [0xe6e6e2, 0x191b1e, 0x5a5f63, 0x3c2a22, 0x27401f, 0x7f1d1c, 0x22395a],
  sports: [0xd01414, 0xf0a800, 0x0d4fb0, 0x101114, 0xe8e8e8, 0x1f8a4c],
  van: [0xeceae4, 0xdedbd0, 0xc9cdd1, 0x3c6a9c],
};

export default function create(G) {
  let R = null, nextId = 1;
  const rng = G.rng.stream('vehicles'), fxr = G.rng.stream('vehicle-fx');
  const env = { groundY: (x, z) => G.world.groundY(x, z), surface: (x, z) => G.world.surface(x, z), wet: 0 };
  const col = new THREE.Color();
  const emit = (kind, x, y, z, o) => G.render?.particles?.emit?.(kind, x, y, z, o);
  const nearCam = (v, r) => { const c = G.camera.position; return (v.pos.x - c.x) ** 2 + (v.pos.z - c.z) ** 2 < r * r; };
  const counters = { spawned: 0, collisions: 0, explosions: 0, runovers: 0 };

  function spawn(typeId, x, z, heading = 0, { driver = null, color, parked = false, tags = [], occupants } = {}) {
    const spec = SPECS[typeId];
    if (!spec) return null;
    const mesh = new THREE.Object3D();
    const v = {
      id: nextId++, type: typeId, spec, mesh, pos: new THREE.Vector3(x, 0, z), heading: wrap(heading), vel: new THREE.Vector3(), speed: 0,
      ctrl: { throttle: 0, brake: 0, steer: 0, handbrake: false, horn: false, siren: false, lights: null, indicator: 0 },
      driver, occupants: occupants ?? (driver ? 1 + (spec.seats > 4 ? 6 : (typeId === 'taxi' || typeId === 'auto') && rng.chance(0.6) ? 1 : 0) : 0),
      health: 1000, destroyed: false, onFire: false, radius: spec.radius, hx: spec.hx, hz: spec.hz,
      ai: {}, tags: new Set(tags), dent: [0, 0, 0, 0], crack: 0, burn: 0, lost: 0, doorAngle: 0, doorTarget: 0, lightsOn: false, braking: false, indicator: 0, hazard: false,
      prev: { x, y: 0, z, h: heading, roll: 0, pitch: 0 }, skidW: [{}, {}, {}, {}], hitT: -1, fuse: 0, lastBy: null, paint: null, sinkT: 0, freshGround: true,
      damage, seatWorld, doorWorld, right, wake() { this.asleep = false; this.still = 0; },
    };
    initState(v);
    if (parked) v.tags.add('parked');
    col.setHex(color !== undefined && color !== null ? new THREE.Color(color).getHex() : rng.pick(PAINTS[typeId]));
    const hsl = {}; col.getHSL(hsl); // small per-car shade variation
    if (!['taxi', 'police', 'bus', 'auto'].includes(typeId) && color === undefined) col.setHSL(hsl.h + rng.range(-0.008, 0.008), hsl.s, clamp(hsl.l * rng.range(0.9, 1.1), 0, 1));
    v.paint = [col.r, col.g, col.b];
    v.y = v.pos.y = v.prev.y = G.world.groundY(x, z) ?? 0;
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
    this.health = Math.max(0, this.health - amount);
    if (kind === 'bullet') { this.crack = Math.min(1, this.crack + 0.07); if (x !== undefined) addDent(this, x, z, 0.012); emit('sparks', x ?? this.pos.x, this.pos.y + 0.8, z ?? this.pos.z, { count: 4 }); if (this.asleep) this.wake(); }
    else if (kind === 'explosion') { for (let i = 0; i < 4; i++) this.dent[i] = Math.min(1, this.dent[i] + amount / 1600); this.crack = 1; this.wake(); if (x !== undefined) { const dx = this.pos.x - x, dz = this.pos.z - z, d = Math.hypot(dx, dz) || 1, k = Math.min(9, (amount / this.spec.mass) * 14); this.vel.x += (dx / d) * k; this.vel.z += (dz / d) * k; this.vy = Math.min(5, this.vy + k * 0.5); this.yawRate += fxr.range(-1.5, 1.5); } }
    if (this.health <= 0 && !this.fuse) this.fuse = 0.12 + fxr.range(0, 0.35);
  }

  function addDent(v, x, z, amt) {
    const dx = x - v.pos.x, dz = z - v.pos.z, c = Math.cos(v.heading), s = Math.sin(v.heading), lx = (dx * c + dz * s) / v.hx, lz = (-dx * s + dz * c) / v.hz;
    const i = Math.abs(lz) > Math.abs(lx) * 0.85 ? (lz < 0 ? 0 : 1) : lx < 0 ? 2 : 3;
    v.dent[i] = Math.min(1, v.dent[i] + amt);
    v.crack = Math.min(1, v.crack + amt * (i === 0 ? 0.7 : 0.4));
    if (i === 0 && v.dent[0] > 0.5 && !(v.lost & 1)) { v.lost |= 1; emit('debris', x, v.pos.y + 0.5, z, { count: 14 }); }
    if (i === 1 && v.dent[1] > 0.5 && !(v.lost & 2)) { v.lost |= 2; emit('debris', x, v.pos.y + 0.5, z, { count: 12 }); }
    if (v.dent[0] > 0.8) v.lost |= 4; // headlights gone
  }

  function crash(v, x, z, dv, other) {
    if (dv < 0.9) return;
    if (dv > 1.6) { addDent(v, x, z, Math.min(0.55, (dv - 1.2) * 0.04) * Math.min(1.4, v.spec.crash)); if (nearCam(v, 90)) emit('sparks', x, v.pos.y + 0.5, z, { count: Math.min(24, 3 + dv * 2 | 0) }); }
    const amt = Math.max(0, dv - 2.4) * 26 * v.spec.crash * (v.driver === 'player' ? 0.75 : 1);
    if (amt) v.damage(amt, { by: other ? (other.driver === 'player' ? 'player' : other) : v.lastBy, x, z, kind: 'crash' });
    v.wake();
    if (v.driver === 'player') {
      G.cameraSys?.shake?.(Math.min(1, dv * 0.07));
      if (dv > 6.5) hurtPlayer((dv - 6) * 2.4 * (v.spec.twoWheeler ? 1.5 : 1), other || null, 'crash');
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
  function report(a, b, j, x, z) {
    const t = G.time.t;
    if (j / a.spec.mass < 0.7 && (!b || j / b.spec.mass < 0.7)) return;
    if (t - a.hitT < 0.12 && (!b || t - b.hitT < 0.12)) return;
    a.hitT = t; if (b) b.hitT = t;
    counters.collisions++;
    G.events.emit('vehicle:collision', { a, b, impulse: j, x, z });
    if (b && (a.driver === 'player' || b.driver === 'player')) { const o = a.driver === 'player' ? b : a; if (o.tags.has('police') && j / o.spec.mass > 1.5) G.events.emit('crime', { type: 'ramCop', severity: 2, x, z, by: 'player' }); }
  }

  const found = [], res = {};
  function statics(v) {
    const C = G.world.colliders, s = v.spec;
    if (!C) return;
    C.query(v.pos.x, v.pos.z, s.radius + 0.2, found);
    if (!found.length) return;
    const fx = Math.sin(v.heading), fz = -Math.cos(v.heading), sp = Math.hypot(v.vel.x, v.vel.z), y = v.pos.y + 0.5;
    // Smash through breakables first.
    if (sp > 1.5) for (let i = found.length - 1; i >= 0; i--) {
      const q = found[i];
      if (!q.breakable) continue;
      let hit = false;
      for (const o of s.circles) { const dx = v.pos.x + fx * -o - q.x, dz = v.pos.z + fz * -o - q.z; if (dx * dx + dz * dz < (s.hx + q.bound + 0.1) ** 2) { hit = true; break; } }
      if (!hit) continue;
      C.remove(q); q.ref?.onBreak?.(v);
      const k = 1 - Math.min(0.12, 60 / s.mass); v.vel.x *= k; v.vel.z *= k;
      if (nearCam(v, 100)) { emit('debris', q.x, v.pos.y + 0.5, q.z, { count: 14, dirX: v.vel.x / 8, dirZ: v.vel.z / 8 }); emit('dust', q.x, v.pos.y + 0.4, q.z); }
      crash(v, q.x, q.z, Math.min(2.2, sp * 0.15), null);
      G.events.emit('vehicle:collision', { a: v, b: null, impulse: sp * 40, x: q.x, z: q.z, broke: true });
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

  // ---- vehicle vs vehicle: oriented boxes, separating axes ----
  const cA = new Float64Array(8), cB = new Float64Array(8);
  const corners = (v, c, out) => { const s = Math.sin(v.heading), k = Math.cos(v.heading), X = v.hx, Z = v.hz; let i = 0; for (const [a, b] of [[X, Z], [X, -Z], [-X, -Z], [-X, Z]]) { out[i++] = v.pos.x + a * k - b * s; out[i++] = v.pos.z + a * s + b * k; } return out; };
  const inside = (v, x, z) => { const dx = x - v.pos.x, dz = z - v.pos.z, s = Math.sin(v.heading), c = Math.cos(v.heading); return Math.abs(dx * c + dz * s) <= v.hx + 0.02 && Math.abs(-dx * s + dz * c) <= v.hz + 0.02; };
  function pair(a, b) {
    const dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z, rr = a.radius + b.radius;
    if (dx * dx + dz * dz > rr * rr || Math.abs(a.pos.y - b.pos.y) > 2) return;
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
    for (const p of G.peds) {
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
    if (strong && phase) for (const w of s.wheelPos) if (w[3]) {
      const [x, z] = W(w[0], w[1] + 0.1);
      if (hard && v.slip > 0.5 && G.weather.wetness < 0.5) emit('smoke', x, v.pos.y + 0.15, z, { count: 1, color: 0xb9b7b2, size: 0.6 + 0.6 * v.slip, alpha: 0.26 * v.slip, life: 0.7, up: 0.5 });
      else if (!hard && sp > 3) emit('dust', x, v.pos.y + 0.12, z, { count: 1 });
    }
    if (G.weather.wetness > 0.35 && sp > 6 && hard && phase) for (const w of s.wheelPos) if (w[3]) { const [x, z] = W(w[0], w[1] + 0.25); emit('spray', x, v.pos.y + 0.1, z, { count: 1, size: 0.6 + sp * 0.05, dirX: v.vel.x / sp * 0.5, dirZ: v.vel.z / sp * 0.5, alpha: Math.min(1.4, sp / 14) }); }
    if (v.tipped && sp > 1.5 && phase) { const [x, z] = W(v.tipDir * s.hx, 0); emit('sparks', x, v.pos.y + 0.1, z, { count: 3 }); }
    if (v.health < 350 && !v.destroyed) {
      const [x, z] = W(0, s.zF * 0.9), hy = v.pos.y + Math.min(1.1, s.height * 0.55), bad = v.health < 150;
      if ((step + v.id) % (bad ? 4 : 8) === 0) emit('smoke', x, hy, z, { count: 1, size: bad ? 1.4 : 0.9, color: bad ? 0x15130f : 0x55534f, up: 1.6 });
      if (bad && (step + v.id) % 4 === 0) emit('fire', x, hy, z, { count: 2, size: 0.7 });
    }
    if (v.destroyed && v.fireT > 0) { if ((step + v.id) % 4 === 0) { const [x, z] = W(fxr.range(-0.5, 0.5), fxr.range(-0.6, 0.6) * s.hz); emit('fire', x, v.pos.y + 0.7, z, { count: 2, size: 1.1 * Math.min(1, v.fireT / 4) }); if (step % 8 < 4) emit('smoke', x, v.pos.y + 1.4, z, { count: 1, size: 1.8, color: 0x0f0e0d, up: 1.8, life: 1.6 }); } }
  }

  function telemetry() {
    const v = G.player.vehicle, o = { live: G.vehicles.length, awake: 0, drawCalls: R?.stats.calls ?? 0, drawn: R?.stats.drawn ?? 0, ...counters };
    for (const q of G.vehicles) if (!q.asleep) o.awake++;
    if (v) o.player = { type: v.type, speedKmh: +(v.speed * 3.6).toFixed(1), rpm: +v.rpm.toFixed(2), gear: v.gear, slip: +v.slip.toFixed(2), rollDeg: +(v.roll * 57.3).toFixed(1), pitchDeg: +(v.pitch * 57.3).toFixed(1), yawRateDeg: +(v.yawRate * 57.3).toFixed(1), driftDeg: +(Math.atan2(v.vel.x * Math.cos(v.heading) + v.vel.z * Math.sin(v.heading), Math.max(0.5, Math.abs(v.speed))) * 57.3).toFixed(1), health: Math.round(v.health), tipped: v.tipped, surf: v.surf, dent: v.dent.map((q) => +q.toFixed(2)) };
    return o;
  }

  return {
    name: 'vehicles',
    async init() {
      const types = {};
      for (const [id, s] of Object.entries(SPECS)) types[id] = s;
      R = createVehicleRenderer(G);
      for (const id of Object.keys(SPECS)) { R.buildType(id); await new Promise((r) => setTimeout(r, 0)); }
      G.vehicleSys = { types, spawn, despawn, nearest, tipOver, renderer: R };
    },
    update(dt) {
      env.wet = G.weather.wetness;
      const L = G.vehicles, step = G.time.step, P = G.player.pos;
      for (let i = 0; i < L.length; i++) {
        const v = L[i], q = v.prev;
        q.x = v.pos.x; q.y = v.pos.y; q.z = v.pos.z; q.h = v.heading; q.roll = v.roll; q.pitch = v.pitch;
        if (v.doorAngle !== v.doorTarget) v.doorAngle += clamp(v.doorTarget - v.doorAngle, -4.2 * dt, 3.6 * dt);
        const dark = G.time.night > 0.12 || G.weather.rain > 0.3;
        v.lightsOn = !!v.driver && (v.ctrl.lights === true || (v.ctrl.lights !== false && dark));
        v.braking = !!v.driver && (v.ctrl.brake > 0.1 || (v.ctrl.throttle < 0 && v.speed > 1));
        v.indicator = v.ctrl.indicator || (v.driver === 'ai' && Math.abs(v.ctrl.steer) > 0.35 && Math.abs(v.speed) < 9 ? Math.sign(v.ctrl.steer) : 0);
        v.hazard = v.tipped || (v.health < 350 && !!v.driver && !v.destroyed);
        if (v.driver) v.asleep = false;
        if (v.fuse > 0 && !v.destroyed) { v.fuse -= dt; if (v.fuse <= 0) explode(v); }
        if (v.destroyed) { v.fireT -= dt; v.onFire = v.fireT > 0; }
        else if (v.health < 150) { v.onFire = true; v.health -= 13 * dt; if (v.health <= 0 && !v.fuse) v.fuse = 0.05; }
        if (v.tipped && v.driver && v.driver !== 'player' && v.tipT > 6) v.right();
        if (!v.asleep) {
          const full = v.driver === 'player' || (v.pos.x - P.x) ** 2 + (v.pos.z - P.z) ** 2 < 900;
          stepVehicle(v, dt, env, full);
          if (v.kerbHit) { if (v.driver === 'player') G.cameraSys?.shake?.(v.kerbHit * 0.14); v.kerbHit = 0; }
          if (v.tipSlam) { v.damage(v.tipSlam * 14, { kind: 'crash', by: v.lastBy }); if (v.driver === 'player') { G.cameraSys?.shake?.(0.35); G.events.emit('vehicle:collision', { a: v, b: null, impulse: v.spec.mass * 3, x: v.pos.x, z: v.pos.z }); } v.dent[v.tipDir < 0 ? 2 : 3] = Math.min(1, v.dent[v.tipDir < 0 ? 2 : 3] + 0.2); v.tipSlam = 0; if (v.driver === 'player' && v.spec.twoWheeler) G.playerSys?.throwOff?.(4); }
          if (v.surf === 'water') { v.sinkT += dt; if (v.sinkT > 0.6) v.sunk = true; if (v.sinkT > 7 && v !== G.player.vehicle && !v.destroyed) { v.destroyed = true; v.driver = null; } } else { v.sinkT = 0; v.sunk = false; }
          if (Math.abs(v.vel.x) + Math.abs(v.vel.z) > 0.02 || v.driver) statics(v);
          if (!v.driver && Math.abs(v.vel.x) + Math.abs(v.vel.z) + Math.abs(v.yawRate) < 0.03 && Math.abs(v.vy) < 0.05 && Math.abs(v.rollV) < 0.02 && !v.righting) { if ((v.still += dt) > 0.7) { v.asleep = true; v.vel.set(0, 0, 0); v.yawRate = 0; v.speed = 0; } } else v.still = 0;
        }
      }
      for (let i = 0; i < L.length; i++) for (let k = i + 1; k < L.length; k++) if (!(L[i].asleep && L[k].asleep)) pair(L[i], L[k]);
      for (let i = 0; i < L.length; i++) { const v = L[i]; if (!v.asleep) people(v); if (!v.asleep || v.health < 350) effects(v, step); }
      G.playerSys?.syncToVehicle?.();
    },
    frame(alpha) { R.frame(G.params.manual ? 1 : alpha); },
    telemetry,
  };
}

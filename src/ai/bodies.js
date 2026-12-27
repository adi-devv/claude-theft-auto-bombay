// Simple vehicle shapes used for distant traffic (one InstancedMesh per kind), and a minimal
// kinematic stand-in for G.vehicleSys so the traffic brain can run without the DRIVE area.
// Owner: LIFE.
import * as THREE from 'three';
import { GeoBuilder, Instances, clamp, approach, wrap } from './util.js';

export const DIMS = {
  auto: { length: 2.7, width: 1.3, height: 1.7, mass: 400, topSpeed: 15, wheels: 3 },
  taxi: { length: 3.9, width: 1.6, height: 1.5, mass: 950, topSpeed: 32, wheels: 4 },
  bus: { length: 10.4, width: 2.5, height: 4.3, mass: 11000, topSpeed: 20, wheels: 6 },
  scooter: { length: 1.8, width: 0.7, height: 1.6, mass: 180, topSpeed: 24, wheels: 2, twoWheeler: true },
  bike: { length: 2.0, width: 0.75, height: 1.6, mass: 220, topSpeed: 35, wheels: 2, twoWheeler: true },
  hatch: { length: 3.7, width: 1.65, height: 1.5, mass: 950, topSpeed: 40, wheels: 4 },
  sedan: { length: 4.4, width: 1.75, height: 1.45, mass: 1250, topSpeed: 48, wheels: 4 },
  suv: { length: 4.6, width: 1.9, height: 1.8, mass: 1900, topSpeed: 46, wheels: 4 },
  sports: { length: 4.4, width: 1.9, height: 1.2, mass: 1400, topSpeed: 70, wheels: 4 },
  police: { length: 4.4, width: 1.8, height: 1.8, mass: 1500, topSpeed: 48, wheels: 4 },
  van: { length: 5.4, width: 2.0, height: 2.3, mass: 2600, topSpeed: 36, wheels: 4 },
};
const GLASS = 0x121a20, TYRE = 0x0b0b0c, LAMP = 0xfff4d0, TAIL = 0xc01810, CHROME = 0x8a8d90;

function wheels(b, w, r, zs, halfW) {
  for (const z of zs) for (const s of [-1, 1]) b.cyl(r, w, s * halfW, r, z, TYRE, { seg: 8 });
}

export function buildKind(kind) {
  const b = new GeoBuilder();
  if (kind === 'car' || kind === 'taxi' || kind === 'suv' || kind === 'police') {
    // Unit body: 1.7 wide, 4.2 long; scaled per type.
    const paint = kind === 'taxi' ? 0x101012 : 0xffffff, roof = kind === 'taxi' ? 0xf2b705 : kind === 'police' ? 0xf2f2f2 : 0xffffff;
    const tall = kind === 'suv' || kind === 'police' ? 0.22 : 0;
    b.box(1.7, 0.5 + tall * 0.5, 4.2, 0, 0.52 + tall * 0.25, 0, paint, { tx: 0.95, tz: 0.98 });
    b.box(1.62, 0.5, 2.3 + tall * 3, 0, 1.02 + tall * 0.5, 0.22, GLASS, { tx: 0.8, tz: 0.72 });
    b.box(1.34, 0.08, 1.72 + tall * 2.4, 0, 1.3 + tall * 0.5, 0.22, roof, { tx: 0.94, tz: 0.94 });
    if (kind === 'police') {
      b.box(1.72, 0.16, 4.0, 0, 0.6, 0, 0x16306e);
      b.box(0.5, 0.12, 0.24, -0.27, 1.5, 0.2, 0xd01818); b.box(0.5, 0.12, 0.24, 0.27, 1.5, 0.2, 0x1840e0);
    }
    b.box(1.5, 0.14, 0.06, 0, 0.36, -2.1, CHROME); b.box(1.5, 0.14, 0.06, 0, 0.36, 2.1, CHROME);
    for (const s of [-1, 1]) { b.box(0.32, 0.16, 0.05, s * 0.6, 0.62, -2.09, LAMP); b.box(0.3, 0.16, 0.05, s * 0.62, 0.66, 2.09, TAIL); }
    wheels(b, 0.2, 0.3, [-1.3, 1.3], 0.76);
  } else if (kind === 'auto') {
    b.box(1.26, 0.55, 1.5, 0, 0.62, 0.4, 0x16181a, { tx: 0.98 });
    b.box(0.95, 0.6, 0.9, 0, 0.66, -0.8, 0x16181a, { tx: 0.8, tz: 0.55, sz: 0.2 });
    b.box(1.0, 0.45, 0.08, 0, 1.15, -0.72, GLASS, { tx: 0.9 });
    b.box(1.22, 0.32, 1.9, 0, 1.52, 0.2, 0xf0b400, { tx: 0.82, tz: 0.88 });
    b.box(1.2, 0.5, 0.06, 0, 1.12, 1.1, 0xf0b400);
    for (const x of [-0.55, 0.55]) b.box(0.06, 0.5, 0.06, x, 1.12, -0.3, 0x222222);
    b.box(0.3, 0.42, 0.25, 0, 1.12, -0.1, 0xb59a68); // khaki driver
    b.box(0.2, 0.2, 0.05, 0, 0.8, -1.22, LAMP);
    for (const s of [-1, 1]) b.box(0.14, 0.1, 0.05, s * 0.5, 0.7, 1.16, TAIL);
    b.cyl(0.22, 0.12, 0, 0.22, -0.98, TYRE, { seg: 8 });
    wheels(b, 0.12, 0.22, [0.75], 0.55);
  } else if (kind === 'bus') {
    b.box(2.5, 1.75, 10.4, 0, 1.3, 0, 0xc4161c); b.box(2.5, 1.8, 10.2, 0, 3.15, 0.05, 0xc4161c, { tx: 0.96, tz: 0.985 });
    b.box(2.54, 0.7, 9.2, 0, 1.75, 0.2, GLASS); b.box(2.5, 0.7, 9.4, 0, 3.35, 0.1, GLASS);
    b.box(2.3, 0.85, 0.06, 0, 1.75, -5.2, GLASS); b.box(2.2, 0.75, 0.06, 0, 3.35, -5.06, GLASS);
    b.box(2.55, 0.16, 10.3, 0, 2.3, 0, 0xf0d9a0);
    b.box(1.6, 0.26, 0.06, 0, 2.5, -5.2, 0xffd060);
    for (const s of [-1, 1]) { b.box(0.3, 0.22, 0.05, s * 0.95, 0.8, -5.22, LAMP); b.box(0.25, 0.3, 0.05, s * 1.0, 0.9, 5.22, TAIL); }
    wheels(b, 0.3, 0.5, [-3.2, 3.0], 1.08);
  } else if (kind === 'bike') {
    b.cyl(0.29, 0.1, 0, 0.29, -0.65, TYRE, { seg: 8 }); b.cyl(0.29, 0.1, 0, 0.29, 0.65, TYRE, { seg: 8 });
    b.box(0.24, 0.32, 1.1, 0, 0.62, 0.05, 0xffffff, { tx: 0.8 });
    b.box(0.5, 0.05, 0.06, 0, 1.0, -0.5, 0x222222); b.box(0.16, 0.16, 0.08, 0, 0.85, -0.72, LAMP);
    b.box(0.14, 0.1, 0.05, 0, 0.72, 0.62, TAIL);
    b.box(0.36, 0.55, 0.24, 0, 1.08, 0.18, 0x5a6b7c, { tx: 1.1 }); // rider
    b.box(0.34, 0.16, 0.5, 0, 0.8, 0.0, 0x24262c);
    b.box(0.1, 0.1, 0.5, -0.22, 1.12, -0.18, 0x5a6b7c); b.box(0.1, 0.1, 0.5, 0.22, 1.12, -0.18, 0x5a6b7c);
    b.box(0.24, 0.27, 0.27, 0, 1.5, 0.12, 0x18181c, { tx: 0.8, tz: 0.8 });
  }
  return b.build();
}

// Learn the size of any vehicle type the vehicle service adds later.
export function learnTypes(types) {
  for (const id in types || {}) {
    const t = types[id];
    if (DIMS[id] || t.water || !t.length) continue;
    DIMS[id] = { length: t.length, width: t.width, height: t.height, mass: t.mass, topSpeed: t.topSpeed, wheels: 4 };
    KIND_OF[id] = t.height > 1.75 ? 'suv' : 'car';
  }
}

export const KIND_OF = { auto: 'auto', taxi: 'taxi', bus: 'bus', scooter: 'bike', bike: 'bike', hatch: 'car', sedan: 'car', sports: 'car', suv: 'suv', van: 'suv', police: 'police' };
const UNIT = { car: [1.7, 1.45, 4.2], taxi: [1.6, 1.45, 3.9], suv: [1.7, 1.7, 4.2], police: [1.7, 1.7, 4.2], auto: [1.3, 1.7, 2.7], bus: [2.5, 4.3, 10.4], bike: [0.7, 1.6, 1.9] };

let sharedMat = null;
export function bodyMaterial() {
  if (!sharedMat) sharedMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.15 });
  return sharedMat;
}

// Distant vehicles: at most five body calls and one call for all their lamps.
export class FarVehicles {
  constructor(G) {
    this.G = G;
    const m = bodyMaterial();
    this.sets = {};
    for (const [k, cap] of [['car', 220], ['taxi', 160], ['suv', 100], ['auto', 140], ['bus', 40], ['bike', 140]]) {
      this.sets[k] = new Instances(G.scene, buildKind(k), m, cap, { colors: true });
    }
    // Lamps: two crossed vertical cards per lamp, additive, white in front and red behind.
    const b = new GeoBuilder();
    b.box(1, 1, 0.02, 0, 0, 0, 0xffffff);
    this.lamps = new Instances(G.scene, b.build(), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), 1000, { colors: true });
  }
  begin() { for (const k in this.sets) this.sets[k].begin(); this.lamps.begin(); }
  add(type, x, y, z, heading, r, g, b, braking, lamps = true) {
    const k = KIND_OF[type] || 'car', set = this.sets[k] || this.sets.car, u = UNIT[k] || UNIT.car, d = DIMS[type] || DIMS.sedan;
    const i = set.add(x, y, z, heading, d.width / u[0], d.height / u[1], d.length / u[2]);
    if (i < 0) return;
    if (k === 'car' || k === 'suv' || k === 'bike') set.color(i, r, g, b); else set.color(i, 1, 1, 1);
    if (lamps && this.G.time.night > 0.3) {
      const fx = Math.sin(heading), fz = -Math.cos(heading), rx = Math.cos(heading), rz = Math.sin(heading);
      const hl = d.length / 2 + 0.06, w = k === 'bike' || k === 'auto' ? 0 : d.width * 0.36, ly = k === 'bus' ? 0.85 : 0.68;
      for (let s = -1; s <= 1; s += 2) {
        let j = this.lamps.add(x + fx * hl + rx * w * s, y + ly, z + fz * hl + rz * w * s, heading, 0.26, 0.2, 1);
        if (j >= 0) this.lamps.color(j, 2.2, 1.95, 1.5);
        j = this.lamps.add(x - fx * hl + rx * w * s, y + ly, z - fz * hl + rz * w * s, heading, 0.24, 0.14, 1);
        if (j >= 0) this.lamps.color(j, braking ? 2.4 : 1.1, 0.06, 0.03);
        if (!w) break;
      }
    }
  }
  end() { for (const k in this.sets) this.sets[k].end(); this.lamps.end(); }
}

// ---------- fallback vehicle service (used only when G.vehicleSys is missing) ----------
export function createFallbackVehicles(G) {
  const geos = {}, live = [];
  let nextId = 90000;
  const types = {};
  for (const id in DIMS) types[id] = { id, name: id, seats: 4, ...DIMS[id] };
  const spec = (id) => types[id] || types.sedan;

  function spawn(typeId, x, z, heading, { driver = null, parked = false, tags = [] } = {}) {
    const s = spec(typeId), kind = KIND_OF[s.id], u = UNIT[kind];
    geos[kind] = geos[kind] || buildKind(kind);
    const mesh = new THREE.Mesh(geos[kind], bodyMaterial());
    mesh.scale.set(s.width / u[0], s.height / u[1], s.length / u[2]);
    G.scene.add(mesh);
    const v = {
      id: nextId++, type: s.id, spec: s, mesh, pos: new THREE.Vector3(x, 0, z), heading, vel: new THREE.Vector3(), speed: 0,
      ctrl: { throttle: 0, brake: parked ? 1 : 0, steer: 0, handbrake: parked, horn: false, siren: false, lights: false },
      driver, occupants: driver ? 1 : 0, health: 1000, destroyed: false, onFire: false, tipped: false,
      hx: s.width / 2, hz: s.length / 2, radius: Math.hypot(s.width, s.length) / 2, ai: {}, tags: new Set(tags), fallback: true,
      damage(amount) { v.health = Math.max(0, v.health - amount); if (v.health <= 0 && !v.destroyed) { v.destroyed = true; G.events.emit('vehicle:destroyed', { vehicle: v, by: null }); } },
      seatWorld: (i, out) => out.copy(v.pos),
      doorWorld: (i, out) => out.set(v.pos.x + Math.cos(v.heading) * (i ? -1 : 1) * (v.hx + 0.6), 0, v.pos.z + Math.sin(v.heading) * (i ? -1 : 1) * (v.hx + 0.6)),
    };
    if (parked) v.tags.add('parked');
    live.push(v); G.vehicles.push(v);
    place(v);
    G.events.emit('vehicle:spawn', { vehicle: v });
    return v;
  }
  function despawn(v) {
    let i = live.indexOf(v); if (i >= 0) live.splice(i, 1);
    i = G.vehicles.indexOf(v); if (i >= 0) G.vehicles.splice(i, 1);
    G.scene.remove(v.mesh);
    G.events.emit('vehicle:despawn', { vehicle: v });
  }
  const place = (v) => { v.mesh.position.copy(v.pos); v.mesh.rotation.y = -v.heading; };
  function nearest(x, z, maxDist, filter) {
    let best = null, bd = maxDist * maxDist;
    for (const v of G.vehicles) {
      const d = (v.pos.x - x) ** 2 + (v.pos.z - z) ** 2;
      if (d < bd && (!filter || filter(v))) { bd = d; best = v; }
    }
    return best;
  }
  const res = {};
  function update(dt) {
    for (const v of live) {
      const c = v.ctrl, s = v.spec;
      let a = 0;
      if (!v.destroyed) a = c.throttle * 3.6 * (1 - Math.abs(v.speed) / s.topSpeed);
      const br = clamp(c.brake, 0, 1) * 8 + (c.handbrake ? 7 : 0) + 0.15;
      v.speed = approach(v.speed + a * dt, 0, br * dt);
      const steer = clamp(c.steer, -1, 1) * 0.6 / (1 + Math.abs(v.speed) * 0.045);
      v.heading = wrap(v.heading + (v.speed * Math.tan(steer) / (s.length * 0.62)) * dt);
      v.vel.set(Math.sin(v.heading) * v.speed, 0, -Math.cos(v.heading) * v.speed);
      v.pos.x += v.vel.x * dt; v.pos.z += v.vel.z * dt;
      G.world.colliders.resolveCircle(v.pos.x, v.pos.z, v.hx, 0.6, res);
      if (res.hit) { v.pos.x = res.x; v.pos.z = res.z; v.speed *= 0.9; }
      place(v);
    }
  }
  return { types, spawn, despawn, nearest, update, fallback: true };
}

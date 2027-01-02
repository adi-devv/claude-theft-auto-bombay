// Khemka's people. `createGang`: cars that hunt the player, ram and shoot from the window.
// `createCrew`: gunmen on foot who fight from behind parked cars, step out, fire a burst and
// duck back. Both are driven by the mission engine and stand down with the mission. Owner: PLAY.
import { createDriver, lanePath } from './driver.js';
import { headingOf, wrapAngle } from '../world/roadnet.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export const GANG = { // defaults; a mission overrides what it needs
  cars: 2, type: 'suv', color: 0x17181d, back: 48, gap: 16, // spawned this far behind, this far apart
  top: 25, close: 5, ram: 6, // m/s: own limit, closing speed when near, extra when lined up to hit
  first: 4, range: 34, burst: 3, rate: 0.17, rest: [2.4, 4], spread: 0.055, power: 0.8,
  life: 80, // seconds a car keeps at it before it drops back for good
  mercy: 45, soft: 0.3, // below this health their shots do only this share: pressure, not a wall
  giveUp: 800, // health at which a car drops out
};
export const CREW = { hide: [1.1, 2.1], peek: [1.6, 2.4], haste: 0.5, skill: 0.045, power: 0.8, health: 100 };

const tally = { cars: 0, shots: 0, rams: 0, out: 0 };
export const gangTally = tally;

export function createGang(G, c, o = {}) {
  const T = { ...GANG, ...o }, P = G.player, rng = G.rng.stream('gang'), net = G.world.roadnet, W = G.world.colliders;
  const trail = [], cars = [];
  let off = null, calm = false, hitT = -9;
  const behindCam = (x, z) => { const e = G.camera.matrixWorld.elements; return (x - e[12]) * -e[8] + (z - e[14]) * -e[10] < -4; };
  const free = (x, z, me) => !W.blocked(x, z, 1.3) && G.vehicles.every((v) => v === me || Math.hypot(v.pos.x - x, v.pos.z - z) > 6.5);

  // The player's own tracks: always drivable, so a car put back in the hunt starts on them.
  function track() {
    const q = trail[trail.length - 1];
    if (!q || Math.hypot(q.x - P.pos.x, q.z - P.pos.z) > 4) { trail.push({ x: P.pos.x, z: P.pos.z, h: P.vehicle ? P.vehicle.heading : P.heading }); if (trail.length > 60) trail.shift(); }
  }
  function spot(dist, me) {
    for (let i = trail.length - 1; i >= 0; i--) {
      const q = trail[i], d = Math.hypot(q.x - P.pos.x, q.z - P.pos.z);
      if (d >= dist && d < dist + 60 && behindCam(q.x, q.z) && G.world.surface(q.x, q.z) === 'road' && free(q.x, q.z, me)) return { x: q.x, z: q.z, heading: q.h };
    }
    return null;
  }
  // Behind the player along the road they are on, or on a road that joins it behind them.
  function firstSpot(i) {
    const s = net.nearest(P.pos.x, P.pos.z, 200); if (!s) return null;
    const v = P.vehicle, h = v ? v.heading : P.heading, r = s.road, a = net.lane(r, 1, 0, s.s), dir = Math.abs(wrapAngle(a.heading - h)) < Math.PI / 2 ? 1 : -1;
    for (let d = T.back + i * T.gap; d > 18; d -= 6) {
      const at = s.s - dir * d; if (at < r.sA || at > r.sB) continue;
      const q = net.lane(r, dir, Math.min(i % 2, r.lanes - 1), at); if (!W.blocked(q.x, q.z, 1.2)) return q;
    }
    const end = dir > 0 ? r.a : r.b, n = [...net.roads.values()].find((q) => q !== r && (q.a === end || q.b === end));
    if (!n) return null;
    const out = n.b === end ? 1 : -1;
    return net.lane(n, out, 0, out > 0 ? Math.max(n.sA, n.sB - 14 - i * T.gap) : Math.min(n.sB, n.sA + 14 + i * T.gap));
  }

  function add(i) {
    const p = firstSpot(i); if (!p) return;
    const v = c.vehicle(T.type, p, p.heading, { driver: 'mission', color: T.color });
    if (v.ghost) return;
    v.tags?.add?.('gang');
    const k = { v, i, drv: null, plan: 0, wait: T.first + i * 1.3, age: 0, left: 0, shotT: 0, far: 0, stuck: 0, rev: 0, jam: 0, out: false, mark: c.mark(v, { kind: 'target', label: 'Khemka’s men', beam: false, route: false, world: false }) };
    k.man = { role: 'thug', hostile: true, vehicle: v, pos: v.pos, gang: true };
    cars.push(k); tally.cars++;
  }
  function drop(k) {
    if (k.out) return;
    k.out = true; k.limp = 2.6; tally.out++; c.unmark(k.mark);
    const q = k.v.ctrl; if (q) { q.throttle = 0; q.brake = 1; q.steer = 0; q.handbrake = 1; }
    if (k.v.driver === 'mission') k.v.driver = null;
  }

  function steer(k, dt) {
    const v = k.v, q = v.ctrl, tv = P.vehicle, vx = tv?.vel?.x || 0, vz = tv?.vel?.z || 0, ps = Math.hypot(vx, vz);
    const dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, d = Math.hypot(dx, dz) || 1, sp = v.speed || 0;
    // Box in, do not pin for ever: with the player stopped against them they back off and come again.
    k.held = ps < 1.5 && d < 8 && tv ? (k.held || 0) + dt : 0;
    if (k.held > 1.6 && !(k.rev > 0)) { k.rev = 2; k.held = 0; }
    if (k.rev > 0) { k.rev -= dt; q.throttle = -0.8; q.brake = 0; q.handbrake = 0; q.steer = k.i % 2 ? 0.7 : -0.7; return; }
    if (Math.abs(sp) < 0.7 && d > 9) { if ((k.stuck += dt) > 2) { k.stuck = 0; k.rev = 1.1; k.jam++; } } else k.stuck = 0;
    const seen = d < 26 && !W.raycast(v.pos.x, 1, v.pos.z, dx, 0, dz, Math.max(0.1, d - 2), (s) => !s.low);
    if (seen && tv) {
      // Close: aim ahead of the player's flank and lean on it; each car takes its own side.
      const side = (k.i % 2 ? 1 : -1) * 1.1, h = tv.heading, lead = Math.min(0.9, d / 22);
      const tx = P.pos.x + vx * lead + Math.cos(h) * side, tz = P.pos.z + vz * lead + Math.sin(h) * side;
      const err = wrapAngle(headingOf(tx - v.pos.x, tz - v.pos.z) - v.heading), line = Math.abs(err) < 0.3;
      const want = Math.min(T.top, ps + (line ? T.ram : T.close) * (d > 11 ? 1 : 0.7));
      q.steer = clamp(err * 1.7, -0.8, 0.8);
      q.throttle = sp < want ? clamp((want - sp) * 0.45 + 0.25, 0, 0.95) : 0; q.brake = sp > want + 1.2 || (ps < 1 && d < 7) ? 0.6 : 0; q.handbrake = 0;
      k.drv = null;
      return;
    }
    if (seen && d < 15) { q.throttle = 0; q.brake = 1; q.handbrake = 1; return; } // on foot: stop and shoot, nobody is mown down
    if (!k.drv || (k.plan -= dt) <= 0) {
      k.plan = 2.2;
      const pts = lanePath(net, [{ x: v.pos.x, z: v.pos.z }, { x: P.pos.x, z: P.pos.z }], { lane: 1, vmax: T.top, grip: 6 });
      if (pts.length > 2) k.drv = createDriver(G, v, pts, { cruise: T.top });
    }
    if (k.drv) { k.drv.cruise = Math.min(T.top, Math.max(9, ps + (d > 60 ? 9 : 6))); k.drv.update(dt); }
  }

  function shoot(k, dt) {
    const v = k.v, dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, d = Math.hypot(dx, dz) || 1;
    if (k.wait > 0) { k.wait -= dt; return; }
    if (d > T.range || P.health <= 0) return;
    if (k.left <= 0) {
      if (W.raycast(v.pos.x, 1.3, v.pos.z, dx, 0, dz, Math.max(0.1, d - 1.5), (s) => !s.low)) { k.wait = 0.5; return; }
      k.left = T.burst; k.shotT = 0;
    }
    if ((k.shotT -= dt) > 0) return;
    k.shotT = T.rate; k.left--;
    if (k.left <= 0) k.wait = rng.range(T.rest[0], T.rest[1]) * (P.health < T.mercy ? 1.6 : 1);
    const side = Math.sign(dx * Math.cos(v.heading) + dz * Math.sin(v.heading)) || 1, r = (v.hx || 0.9) + 0.25;
    const O = { x: v.pos.x + Math.cos(v.heading) * r * side, y: 1.25, z: v.pos.z + Math.sin(v.heading) * r * side };
    const D = { x: P.pos.x - O.x, y: (P.vehicle ? 0.85 : 1.15) - O.y, z: P.pos.z - O.z }, s = T.spread * d;
    D.x += rng.gauss() * s; D.y += rng.gauss() * s * 0.4; D.z += rng.gauss() * s;
    G.combat?.fire?.(k.man, 'pistol', O, D, { damageMul: T.power * (P.health < T.mercy ? T.soft : 1) }); tally.shots++;
  }

  const api = {
    cars, tally,
    get live() { return cars.reduce((n, k) => n + (k.out ? 0 : 1), 0); },
    standDown() { calm = true; for (const k of cars) { drop(k); c.retire?.(k.v); } off?.(); off = null; },
    update(dt) {
      if (calm) return;
      track();
      for (const k of cars) {
        if (k.out) { // a beaten car rolls clear of the player before it stops for good
          const v = k.v, q = v.ctrl;
          if (k.limp > 0 && q && !v.destroyed && !v.driver) { k.limp -= dt; const f = (P.pos.x - v.pos.x) * Math.sin(v.heading) - (P.pos.z - v.pos.z) * Math.cos(v.heading) > 0, on = k.limp > 0; q.throttle = on ? (f ? -0.7 : 0.6) : 0; q.brake = on ? 0 : 1; q.handbrake = on ? 0 : 1; }
          continue;
        }
        const v = k.v, d = Math.hypot(P.pos.x - v.pos.x, P.pos.z - v.pos.z);
        if (!G.vehicles.includes(v) || v.destroyed || v.tipped || (k.age += dt) > T.life + k.i * 12 || v.health < T.giveUp || v.driver !== 'mission') { drop(k); continue; }
        k.mark.x = v.pos.x; k.mark.z = v.pos.z;
        k.far = d > 75 || k.jam > 2 ? k.far + dt : 0;
        if (k.far > 2.5 && behindCam(v.pos.x, v.pos.z)) { // lost them, and nobody is looking: back in the hunt
          const q = spot(T.back * 0.8, v);
          if (q) { k.far = k.jam = 0; k.drv = null; v.pos.x = q.x; v.pos.z = q.z; v.heading = q.heading; const s = Math.min(12, P.speed || 0); v.vel?.set?.(Math.sin(q.heading) * s, 0, -Math.cos(q.heading) * s); v.yawRate = 0; }
        }
        steer(k, dt); shoot(k, dt);
      }
    },
  };
  off = G.events.on('vehicle:collision', ({ a, b }) => { if (!P.vehicle || (a !== P.vehicle && b !== P.vehicle) || G.time.t - hitT < 0.8) return; if (cars.some((k) => !k.out && (k.v === a || k.v === b))) { hitT = G.time.t; tally.rams++; } });
  for (let i = 0; i < T.cars; i++) add(i);
  return api;
}

// spots: [{ x, z, heading, arm, car }]. `car` parks a vehicle there and the man fights from behind it.
export function createCrew(G, c, spots, o = {}) {
  const T = { ...CREW, ...o }, P = G.player, rng = G.rng.stream('gang'), men = [];
  for (const s of spots) {
    const v = s.car ? c.vehicle(s.car, s, s.heading, {}) : null, h = s.heading || 0;
    const at = v ? { x: s.x + Math.cos(h) * ((v.hx || 0.9) + 1), z: s.z + Math.sin(h) * ((v.hx || 0.9) + 1), heading: h } : s;
    const q = c.person('thug', at, { hostile: true, armed: s.arm });
    if (!q) continue;
    if (s.arm) { q.haste = T.haste; q.skill = T.skill; q.power = T.power; }
    q.health = T.health;
    men.push({ q, v, post: { x: at.x, z: at.z }, arm: s.arm, out: false, t: rng.range(0.3, 1.4), side: rng.chance(0.5) ? 1 : -1 });
  }
  return {
    men, get alive() { return men.map((m) => m.q).filter((q) => c.alive(q)); },
    standDown() { for (const { q } of men) if (q && q.health > 0) { q.hostile = false; q.armed = false; q.state = 'return'; q.ret = null; q.goal = q.cover = null; q.persistent = q.persist = q.mission = false; } },
    update(dt) {
      for (const m of men) {
        const { q, v } = m;
        if (m.arm) q.power = T.power * (P.health < 40 ? 0.45 : 1);
        // They hold a place; they do not run through the traffic after somebody streets away.
        if (q.health > 0 && Math.hypot(P.pos.x - m.post.x, P.pos.z - m.post.z) > 65) { m.held = true; q.cover = null; q.goal = { ...m.post }; if (m.arm) q.shotT = Math.max(q.shotT || 0, 0.6); continue; }
        if (m.held) { m.held = false; q.goal = q.cover = null; }
        if (!m.arm || !v || !(q.health > 0) || q.state !== 'hunt') continue;
        const dx = v.pos.x - P.pos.x, dz = v.pos.z - P.pos.z, d = Math.hypot(dx, dz) || 1;
        // A burning car is no cover, and somebody who has walked round it is no longer hidden from.
        if (v.destroyed || v.onFire || v.health < 250 || d < 7 || d > 90) { q.cover = q.goal = null; continue; }
        const ux = dx / d, uz = dz / d, s = Math.sin(v.heading), k = Math.cos(v.heading), hx = v.hx || 0.9, hz = v.hz || 2.1;
        const deep = Math.abs(ux * k + uz * s) * hx + Math.abs(ux * s - uz * k) * hz, wide = Math.abs(-uz * k + ux * s) * hx + Math.abs(-uz * s - ux * k) * hz;
        if ((m.t -= dt) <= 0) { m.out = !m.out; if (m.out && rng.chance(0.4)) m.side = -m.side; const r = m.out ? T.peek : T.hide; m.t = rng.range(r[0], r[1]); }
        const e = m.out ? m.side * (wide + 0.75) : m.side * wide * 0.45, b = deep + 0.75;
        q.cover = { x: v.pos.x + ux * b - uz * e, z: v.pos.z + uz * b + ux * e }; q.goal = { ...q.cover };
        if (m.out) { if (q.blindT > 0.5) { m.side = -m.side; q.blindT = 0; } } else { q.blindT = 0; q.shotT = Math.max(q.shotT || 0, 0.2); }
      }
    },
  };
}

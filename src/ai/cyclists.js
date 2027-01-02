// People on bicycles along Marine Drive: both ways, hard against the kerb on their left. At most
// eight exist, only while the viewer is near the bay. The rider is one more figure in the crowd's
// own draw calls (crowd.js, POSE.cycle turns the legs with the pedals); the bicycles are one
// instanced call and their turning cranks another, in the street props' material.
import * as THREE from 'three';
import { Instances, headingTo, wrap, TAU, clamp, approach } from './util.js';
import { POSE, makeLook } from './crowd.js';
import { BUILD, traitsOf } from '../player/looks.js';
import { PG } from '../world/pg.js';
import { bicycle, crank } from '../world/dress.js';

const MAX = 8, STEP = 3, NEAR = 175, KERB = 0.3, ROADS = ['md1', 'md2', 'md3', 'md4'];
// How many are out through the day, as a share of MAX: before work and at sundown, a few between.
const DAY = [[0, 0.05], [4.5, 0.05], [5.8, 0.8], [6.4, 1], [8.6, 1], [10, 0.35], [15.5, 0.35], [17.2, 1], [20, 1], [22, 0.3], [24, 0.05]];
const PAINT = [[0.16, 0.16, 0.17], [0.5, 0.1, 0.08], [0.1, 0.22, 0.42], [0.12, 0.3, 0.18], [0.75, 0.75, 0.72]];

export function createCyclists(G, traffic, peds) {
  const net = G.world.roadnet, col = G.world.colliders, rng = G.rng.stream('cyclists'), P = G.player, focus = traffic.focus;
  const riders = [], fallen = [], stats = { knocked: 0, spawned: 0 }, tmp = { x: 0, z: 0, heading: 0 }, A = { x: 0, z: 0 }, B = { x: 0, z: 0 };
  let n = 0, at = [null, null], nextId = 1, filled = false;

  // ---------- the two lines they ride, resampled every STEP metres ----------
  const lines = [1, -1].map((dir) => {
    const raw = [], list = ROADS.map((id) => net.roads.find((r) => r.id === id)).filter(Boolean); if (dir < 0) list.reverse();
    list.forEach((r, i) => {
      const off = -dir * (r.half - KERB), a = dir > 0 ? r.sA : r.sB, b = dir > 0 ? r.sB : r.sA, L = Math.abs(b - a), k = Math.max(1, Math.round(L / 4));
      for (let j = 0; j <= k; j++) { const q = net.offsetPoint(r, a + ((b - a) * j) / k, off, tmp); raw.push({ x: q.x, z: q.z, stop: j === k && i < list.length - 1 ? { road: r, node: dir > 0 ? r.b : r.a } : null }); }
    });
    const X = [], Z = [], stops = []; let d = 0, next = 0;
    for (let i = 0; i < raw.length - 1; i++) {
      const p = raw[i], q = raw[i + 1], L = Math.hypot(q.x - p.x, q.z - p.z);
      if (p.stop) stops.push({ d, ...p.stop });
      while (next <= d + L) { const t = L ? (next - d) / L : 0; X.push(p.x + (q.x - p.x) * t); Z.push(p.z + (q.z - p.z) * t); next += STEP; }
      d += L;
    }
    return { X, Z, stops, len: (X.length - 1) * STEP };
  });
  const nodeId = (q) => q?.id ?? q;
  // The point d metres along, o metres in towards the footpath.
  function point(line, d, o, out) {
    const f = clamp(d / STEP, 0, line.X.length - 1.001), i = Math.floor(f), t = f - i, ux = line.X[i + 1] - line.X[i], uz = line.Z[i + 1] - line.Z[i], l = Math.hypot(ux, uz) || 1;
    out.x = line.X[i] + ux * t + (uz / l) * o; out.z = line.Z[i] + uz * t - (ux / l) * o; return out;
  }
  function nearestOn(line) {
    let b = 0, bd = 1e9; for (let i = 0; i < line.X.length; i++) { const dx = line.X[i] - focus.cx, dz = line.Z[i] - focus.cz, D = dx * dx + dz * dz; if (D < bd) { bd = D; b = i; } }
    return { d: b * STEP, off: Math.sqrt(bd) };
  }

  function wanted() {
    const W = G.weather; if (W.kind === 'storm' || W.rain > 0.6) return 0;
    const h = G.time.clock ?? G.time.hours % 24; let i = 1; while (i < DAY.length - 1 && DAY[i][0] < h) i++;
    const [a, x] = DAY[i - 1], [b, y] = DAY[i]; return Math.round(MAX * (x + (y - x) * clamp((h - a) / (b - a), 0, 1)) * (1 - W.rain * 0.8));
  }
  function look() { // trousers only: a sari or a long kurta would stand out stiff over the crossbar
    for (let i = 0; i < 12; i++) { const k = makeLook(rng); if (!k.skirt && (k.female || !traitsOf(k).kurta)) return k; }
    return { top: [0.6, 0.6, 0.55], bottom: [0.05, 0.05, 0.07], skirt: 0, female: false };
  }
  function spawn(first) {
    const side = riders.filter((r) => r.side === 0).length * 2 <= riders.length ? 0 : 1, L = lines[side], c = at[side]; if (!c || c.off > NEAR - 30) return;
    const d = c.d + rng.sign() * (first ? rng.range(10, 120) : rng.range(95, 150)); if (d < 5 || d > L.len - 30) return;
    point(L, d, 0, A); if (!first && traffic.inView(A.x, A.z, 130, 3)) return;
    if (Math.hypot(A.x - P.pos.x, A.z - P.pos.z) < 7 || riders.some((r) => r.side === side && Math.abs(r.d - d) < 9) || col.blocked(A.x, A.z, 0.4)) return;
    point(L, d + 1, 0, B); const k = look();
    riders.push({ id: nextId++, side, line: L, d, o: 0, to: 0, v: 0, pace: rng.range(3.3, 5.4), limit: 9, x: A.x, z: A.z, y: G.world.groundY(A.x, A.z), h: headingTo(B.x - A.x, B.z - A.z), roll: 0, ph: rng.range(0, TAU), held: 0, look: k, size: 1 / BUILD[traitsOf(k).gait].h, paint: rng.pick(PAINT) });
    riders[riders.length - 1].v = riders[riders.length - 1].pace; stats.spawned++;
  }

  // ---------- what is in the way ----------
  const cars = [], folk = [];
  function clear(r, o, reach) { // metres of free line at this distance from the kerb
    for (let t = -1; t < reach; t += 1.1) {
      point(r.line, r.d + t, t < 1 ? (r.o + o) / 2 : o, A);
      for (const v of cars) { const dx = A.x - v.pos.x, dz = A.z - v.pos.z, c = Math.cos(v.heading), s = Math.sin(v.heading); if (Math.abs(dx * c + dz * s) < v.hx + 0.22 && Math.abs(-dx * s + dz * c) < v.hz + 0.7 && !(v.speed > r.v + 1 && t < 2)) return Math.max(0, t); }
      for (const p of folk) { const dx = A.x - p.x, dz = A.z - p.z, q = p.me ? 1.0 : 0.72; if (dx * dx + dz * dz < q * q) return Math.max(0, t); }
      if (t > 0 && o > 0 && col.blocked(A.x, A.z, 0.28)) return t; // nothing is built on the carriageway itself
    }
    return reach;
  }
  function think(r) {
    const reach = 4 + r.v * 1.5; cars.length = folk.length = 0;
    for (const v of G.vehicles) if (v.pos && Math.abs(v.pos.x - r.x) < 18 && Math.abs(v.pos.z - r.z) < 18) cars.push(v);
    r.near = cars.slice(); // all that could reach them before the next look
    for (const p of G.peds) if (!p.dead && Math.abs(p.pos.x - r.x) < 14 && Math.abs(p.pos.z - r.z) < 14) folk.push({ x: p.pos.x + p.vel.x * 0.5, z: p.pos.z + p.vel.z * 0.5 });
    for (const q of riders) if (q !== r && q.side === r.side && q.d > r.d && q.d - r.d < 12) folk.push({ x: q.x, z: q.z });
    const mine = folk.length; if (!P.vehicle && Math.abs(P.pos.x - r.x) < 14 && Math.abs(P.pos.z - r.z) < 14) folk.push({ x: P.pos.x, z: P.pos.z, me: true });
    let best = 0, room = -1;
    for (const o of [0, 1.3, 2.3]) { const q = clear(r, o, reach); if (q > room + 0.5) { room = q; best = o; } if (q >= reach) break; }
    if (folk.length > mine && r.held < 3) { const q = clear(r, r.to, reach); if (q < reach && Math.hypot(P.pos.x - r.x, P.pos.z - r.z) < reach + 1) { best = r.to; room = q; } } // pull up for the player first; go round only if they stay put
    r.to = best; r.limit = room >= reach ? 9 : Math.max(0, (room - 1.7) * 0.9);
    for (const s of r.line.stops) { const g = s.d - r.d; if (g > -1 && g < reach && g > 0.3 && net.signal(nodeId(s.node), s.road, G.time.t) === 'red') r.limit = Math.min(r.limit, Math.max(0, (g - 0.8) * 0.9)); }
    if (r.d > r.line.len - 12) r.limit = Math.min(r.limit, Math.max(0, (r.line.len - 4 - r.d) * 0.6));
  }

  // ---------- knocked off ----------
  function hit(r) {
    for (const v of r.near || cars) {
      const dx = r.x - v.pos.x, dz = r.z - v.pos.z, R = v.radius + 1; if (dx * dx + dz * dz > R * R) continue;
      const sp = Math.hypot(v.vel.x, v.vel.z); if (sp < 2.2 || Math.abs(v.pos.y - r.y) > 2) continue;
      const mine = v.driver === 'player', c = Math.cos(v.heading), s = Math.sin(v.heading); if (Math.abs(dx * c + dz * s) > v.hx + (mine ? 0.28 : -0.08) || Math.abs(-dx * s + dz * c) > v.hz + 0.45) continue;
      const ux = v.vel.x / sp, uz = v.vel.z / sp, amount = clamp((sp - 1.6) * 8.5 * Math.min(1.3, 0.6 + v.spec.mass / 2500), 4, 260), by = mine ? 'player' : v;
      const p = peds.spawn('civilian', r.x, r.z, r.h, { look: r.look });
      if (p) { p._runT = G.time.t; p.fx = v.pos.x; p.fz = v.pos.z; p.damage(amount, { by, weapon: 'vehicle', x: r.x, z: r.z, dirX: ux, dirZ: uz, speed: sp, vehicle: v }); G.events.emit('ped:runover', { ped: p, by, weapon: 'vehicle', amount, vehicle: v }); }
      v.vel.x *= 0.94; v.vel.z *= 0.94; if (mine) G.cameraSys?.shake?.(0.15);
      fallen.push({ x: r.x, z: r.z, y: r.y, h: r.h, vx: ux * Math.min(sp, 12) * 0.7, vz: uz * Math.min(sp, 12) * 0.7, spin: rng.range(-3, 3), roll: r.roll, to: rng.sign() * 1.42, ph: r.ph, paint: r.paint, t: 0 });
      stats.knocked++; return true;
    }
    return false;
  }

  function update(dt) {
    n++;
    if (n % 30 === 1) { at = lines.map(nearestOn); const w = at[0].off < NEAR ? wanted() : 0; if (!filled || riders.length < w) { const first = !filled; for (let i = riders.length, k = 0; i < w && k < (first ? 40 : 3); k++) { spawn(first); i = riders.length; } } filled = at[0].off < NEAR; over = Math.max(0, riders.length - w); }
    for (let i = riders.length - 1; i >= 0; i--) {
      const r = riders[i]; if ((n + r.id) % 12 === 0) think(r);
      const go = Math.min(r.pace, r.limit), v0 = r.v; r.v = approach(r.v, go, dt * (go < r.v ? 4.2 : 1.1)); r.held = r.v < 0.3 ? r.held + dt : r.held > 0 && r.to !== 0 ? r.held : 0;
      r.o = approach(r.o, r.to, dt * Math.min(0.9, r.v * 0.4)); r.d += r.v * dt;
      point(r.line, r.d, r.o, A); const dx = A.x - r.x, dz = A.z - r.z; r.x = A.x; r.z = A.z;
      if (dx * dx + dz * dz > 1e-6) { const turn = wrap(headingTo(dx, dz) - r.h) * Math.min(1, 6 * dt); r.h = wrap(r.h + turn); r.roll += (clamp((turn / dt) * r.v * 0.11, -0.3, 0.3) + Math.sin(r.ph) * 0.018 - r.roll) * Math.min(1, 5 * dt); }
      else r.roll += (-0.1 - r.roll) * Math.min(1, 4 * dt); // standing: a foot on the kerb
      if (r.v >= v0 - 1e-4) r.ph = (r.ph + (r.v * dt * TAU) / 5.2) % TAU; // freewheels when braking
      if ((n + r.id) % 8 === 0) r.gy = G.world.groundY(r.x, r.z); r.y = approach(r.y, r.gy ?? r.y, dt * 1.2);
      const ex = r.x - focus.cx, ez = r.z - focus.cz, D = ex * ex + ez * ez;
      if (((n + r.id) & 1) === 0 && hit(r)) { riders.splice(i, 1); continue; }
      if (D > NEAR * NEAR || ((over > 0 || r.held > 25 || r.d > r.line.len - 6) && D > 400 && !traffic.inView(r.x, r.z, 150, 3))) { riders.splice(i, 1); if (over > 0) over--; }
    }
    for (let i = fallen.length - 1; i >= 0; i--) {
      const f = fallen[i]; f.t += dt; const k = Math.max(0, 1 - 3 * dt); f.x += f.vx * dt; f.z += f.vz * dt; f.h += f.spin * dt; f.vx *= k; f.vz *= k; f.spin *= k; f.roll = approach(f.roll, f.to, dt * 5);
      if (f.t > 45 && !traffic.inView(f.x, f.z, 150, 3) || f.t > 240) fallen.splice(i, 1);
    }
  }
  let over = 0;

  // ---------- drawing ----------
  let frames = null, cranks = null;
  function meshes() {
    const mat = G.scene.getObjectByName('cycle')?.material; if (!mat) return false; // the parked ones' own: no new shader program
    const g = new PG(), c = new PG(); bicycle(g); crank(c, 0); const set = (pg, name) => { const s = new Instances(G.scene, pg.build(), mat, MAX + 6, { colors: true }); s.mesh.name = name; s.mesh.receiveShadow = true; return s; };
    frames = set(g, 'cyclists'); cranks = set(c, 'cyclists-crank'); return true;
  }
  function draw(q, roll, y) {
    const i = frames.add(q.x, y, q.z, q.h, 1, 1, 1, 0, roll); if (i < 0) return; frames.color(i, ...q.paint);
    const s = Math.sin(roll) * 0.3; cranks.add(q.x + Math.cos(q.h) * s, y + 0.3 * Math.cos(roll), q.z + Math.sin(q.h) * s, q.h, 1, 1, 1, -q.ph, roll);
  }
  peds.extras.push((crowd) => { for (const r of riders) crowd.add(r.x - Math.sin(r.h) * 0.22, r.y + 0.02, r.z + Math.cos(r.h) * 0.22, r.h, r.size, r.look, r.ph, 0, POSE.cycle, 0, true, r.roll); });
  function frame() {
    if (!frames && !((riders.length || fallen.length) && meshes())) return;
    frames.begin(); cranks.begin();
    for (const r of riders) draw(r, r.roll, r.y);
    for (const f of fallen) draw(f, f.roll, f.y + 0.06 * Math.min(1, Math.abs(f.roll)) + Math.max(0, 0.35 - Math.abs(f.t - 0.25)) * 0.8);
    frames.end(); cranks.end();
  }
  return { update, frame, riders, fallen, stats, telemetry: () => ({ count: riders.length, wanted: wanted(), fallen: fallen.length, ...stats }) };
}

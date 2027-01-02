// Lane paths from the road network and a driver that follows them: chase targets, tailed
// cars and race opponents. Works on a real Vehicle (writes ctrl) or, when vehicles are not
// available, on a ghost it moves itself. Owner: PLAY.
import * as THREE from 'three';
import { wrapAngle, headingOf } from '../world/roadnet.js';
import { extendAutopilot } from './driver3.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Points along the left-hand lanes through a list of places. → [{ x, z, s, v }] (v = safe speed)
export function lanePath(net, stops, { lane = 0, grip = 7, vmax = 30 } = {}) {
  const pts = [];
  const add = (x, z) => { const q = pts[pts.length - 1]; if (!q || Math.hypot(q.x - x, q.z - z) > 1.2) pts.push({ x, z, s: 0, v: vmax }); };
  // Every road leg between the stops. A stop on a junction yields zero-length legs on some
  // side road: those are dropped, and a leg split by a stop is joined up again.
  const legs = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1], r = net.route(a.x, a.z, b.x, b.z);
    if (!r) continue;
    const s0 = net.nearest(a.x, a.z, 400), s1 = net.nearest(b.x, b.z, 400);
    r.roads.forEach(({ road, dir }, k) => {
      let from = dir > 0 ? road.sA : road.sB, to = dir > 0 ? road.sB : road.sA;
      if (k === 0) from = clamp(s0.s, road.sA, road.sB);
      if (k === r.roads.length - 1) to = clamp(s1.s, road.sA, road.sB);
      if ((to - from) * dir < 1) { // setting off from the edge of a roundabout: still round it, and not across the garden in the middle
        if (i || k || r.roads.length < 2 || net.nodes.get(dir > 0 ? road.b : road.a)?.kind !== 'roundabout') return;
        from = to;
      }
      const last = legs[legs.length - 1];
      if (last && last.road === road && last.dir === dir) last.to = to; else legs.push({ road, dir, from, to });
    });
  }
  legs.forEach(({ road, dir, from, to }, k) => {
    const ln = Math.min(lane, road.lanes - 1), n = Math.max(1, Math.ceil(Math.abs(to - from) / 5));
    for (let j = 0; j <= n; j++) { const p = net.lane(road, dir, ln, from + ((to - from) * j) / n); add(p.x, p.z); }
    const nx = legs[k + 1];
    if (!nx || nx.road === road) return;
    const node = dir > 0 ? road.b : road.a;
    if (net.nodes.get(node)?.kind === 'signal' && pts.length) pts[pts.length - 1].stop = { node, road }; // the stop line
    if ((nx.dir > 0 ? nx.road.a : nx.road.b) === node) for (const p of net.junctionPath(node, road, dir, ln, nx.road, nx.dir, Math.min(lane, nx.road.lanes - 1))) add(p.x, p.z);
  });
  for (let i = 1; i < pts.length; i++) pts[i].s = pts[i - 1].s + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
  // Corner speeds from curvature, then a braking pass backwards.
  for (let i = 2; i < pts.length - 2; i++) {
    const a = pts[i - 2], b = pts[i], c = pts[i + 2];
    const turn = Math.abs(wrapAngle(headingOf(c.x - b.x, c.z - b.z) - headingOf(b.x - a.x, b.z - a.z)));
    const R = (c.s - a.s) / 2 / Math.max(turn, 1e-3);
    pts[i].v = Math.min(vmax, Math.max(5.5, Math.sqrt(grip * R)));
  }
  for (let i = pts.length - 2; i >= 0; i--) pts[i].v = Math.min(pts[i].v, Math.sqrt(pts[i + 1].v ** 2 + 2 * 5 * (pts[i + 1].s - pts[i].s)));
  return pts;
}

export function pathHeading(pts, i) {
  const a = pts[Math.max(0, i)], b = pts[Math.min(pts.length - 1, i + 1)];
  return headingOf(b.x - a.x, b.z - a.z);
}

// A vehicle-shaped object for when G.vehicleSys is missing.
export function ghost(type, x, z, heading) {
  return {
    ghost: true, type, pos: new THREE.Vector3(x, 0, z), heading, vel: new THREE.Vector3(), speed: 0, health: 1000, destroyed: false, hx: 0.9, hz: 2.1, radius: 2.4,
    spec: { name: type, height: 1.5, topSpeed: 30 }, ctrl: {}, tags: new Set(['mission']),
    damage(n) { this.health = Math.max(0, this.health - n); if (!this.health) this.destroyed = true; },
  };
}

export function createDriver(G, vehicle, pts, { cruise = 14, start = 0, avoid = true } = {}) {
  const d = { vehicle, pts, i: start, cruise, done: false, stuck: 0, reverse: 0, lost: 0, speedCap: Infinity, stopped: false, progress: 0, side: 0 };
  const L = pts.length;

  d.update = (dt) => {
    const v = vehicle;
    if (!v || v.destroyed || v.health <= 0) return;
    const px = v.pos.x, pz = v.pos.z;
    // Advance to the closest point ahead.
    let best = d.i, bd = Infinity;
    for (let k = d.i; k < Math.min(L, d.i + 14); k++) { const e = (pts[k].x - px) ** 2 + (pts[k].z - pz) ** 2; if (e < bd) { bd = e; best = k; } }
    d.i = best;
    d.progress = pts[best].s;
    if (best >= L - 2) d.done = true;
    let want = Math.min(d.cruise, d.speedCap, pts[best].v);
    if (d.done || d.stopped) want = 0;

    if (v.ghost) {
      v.speed += clamp(want - v.speed, -9 * dt, 5 * dt);
      let go = v.speed * dt, k = d.i;
      while (go > 0 && k < L - 1) {
        const q = pts[k + 1], dx = q.x - v.pos.x, dz = q.z - v.pos.z, l = Math.hypot(dx, dz);
        if (l <= go) { v.pos.x = q.x; v.pos.z = q.z; go -= l; k++; } else { v.pos.x += (dx / l) * go; v.pos.z += (dz / l) * go; go = 0; }
      }
      d.i = k; v.heading = pathHeading(pts, k);
      v.vel.set(Math.sin(v.heading) * v.speed, 0, -Math.cos(v.heading) * v.speed);
      return;
    }

    const c = v.ctrl, sp = v.speed || 0, look = 5 + Math.max(0, sp) * 0.55;
    let t = best;
    while (t < L - 1 && pts[t].s - pts[best].s < look) t++;
    let tx = pts[t].x, tz = pts[t].z;
    // Swing around whatever is in the way.
    if (avoid && sp > -0.5) {
      const sh = Math.sin(v.heading), ch = Math.cos(v.heading), reach = 7 + sp * 0.9;
      let push = 0;
      const dodge = (o, r) => {
        const rx = o.pos.x - px, rz = o.pos.z - pz, f = rx * sh - rz * ch, s = rx * ch + rz * sh;
        if (f < 1 || f > reach || Math.abs(s) > (v.hx || 0.9) + r + 0.5) return;
        const os = o.speed !== undefined ? (o.vel ? o.vel.x * sh - o.vel.z * ch : o.speed) : 0;
        if (os > sp - 1 && f > 6) return;
        const w = 1 - f / reach;
        push += (s >= 0 ? -1 : 1) * (0.6 + w) * ((v.hx || 0.9) + r + 0.9);
        if (w > 0.65) want = Math.min(want, Math.max(4, os));
      };
      for (const o of G.vehicles) if (o !== v) dodge(o, o.hx || 0.9);
      for (const o of G.peds) if (o.health > 0) {
        dodge(o, 0.4);
        // Slow to a crawl for somebody right in front: these drivers are crooks, not butchers.
        const rx = o.pos.x - px, rz = o.pos.z - pz, f = rx * sh - rz * ch;
        if (f > 0 && f < 5 + sp * 0.8 && Math.abs(rx * ch + rz * sh) < (v.hx || 0.9) + 0.6) want = Math.min(want, Math.max(1.9, (f - 4) * 0.9));
      }
      push = clamp(push, -3.4, 3.4);
      d.side += clamp(push - d.side, -6 * dt, 6 * dt);
      tx += ch * d.side; tz += sh * d.side;
    }
    const err = wrapAngle(headingOf(tx - px, tz - pz) - v.heading);
    if (Math.abs(err) > 0.7) want = Math.min(want, 6);
    if (Math.abs(sp) < 0.8 && want > 2) d.stuck += dt; else d.stuck = Math.max(0, d.stuck - dt * 2);
    if (d.stuck > 1.6 && d.reverse <= 0) { d.reverse = 1.3; d.stuck = 0; d.lost++; }
    // Hopelessly wedged and nobody is looking: put it back on the path.
    if (d.lost >= 3) {
      const dp = Math.hypot(G.player.pos.x - px, G.player.pos.z - pz);
      if (dp > 45 || d.lost > 6) {
        const q = pts[Math.min(L - 2, best + 3)], h = pathHeading(pts, Math.min(L - 2, best + 3));
        v.pos.x = q.x; v.pos.z = q.z; v.heading = h; v.vel?.set?.(0, 0, 0); d.lost = 0;
      }
    }
    if (d.reverse > 0) { d.reverse -= dt; c.throttle = -0.8; c.brake = 0; c.steer = -Math.sign(err || 1) * 0.8; c.handbrake = 0; return; }
    c.steer = clamp(err * 1.9, -1, 1);
    const dv = want - sp;
    c.throttle = dv > 0 ? clamp(dv * 0.5 + 0.25, 0, 1) : 0;
    c.brake = dv < -0.8 ? clamp(-dv * 0.22, 0, 1) : 0;
    c.handbrake = want === 0 && Math.abs(sp) < 1 ? 1 : 0;
    c.lights = G.time.night > 0.3;
  };
  return d;
}

// ---------- the scripted player ----------
// Test only: teaches the harness helper H (harness/scenarios) every kind of stage. `H.driven`
// presses keys, `H.auto` moves the player there. Both go by `stage.kind`, never by number.
export function installAutopilot(G, H) {
  const I = G.input, P = G.player, run = () => H.run(), st = () => run()?.def.stages[run().i], ctx = () => run()?.c;
  const mode = function* (want, n = 60) { for (let i = 0; i < n && P.mode !== want; i++) { H.s(6); yield; } };
  const alight = function* () { if (!P.vehicle) return; yield* H.stopCar(); H.tap('enterExit'); yield* mode('foot'); };
  const ride = () => ctx()?.kept.at(-1)?.v;
  const walkTo = function* (get, near, s, o = {}) { const far = () => { const t = get(); return t && H.stage() === s && Math.hypot(t.x - P.pos.x, t.z - P.pos.z) > near + 1.5; };
    // No nearer for four seconds (behind a stall, in a doorway): look for the way round, then walk on.
    let best = 1e9, idle = 0; const jam = () => { const t = get(); if (!t) return false; const d = Math.hypot(t.x - P.pos.x, t.z - P.pos.z); if (d < best - 0.5) { best = d; idle = 0; } return ++idle > 80; };
    if (!o.done && !o.max) for (let k = 0; k < 6; k++) {
      best = 1e9; idle = 0; yield* H.walk(get, near, { max: 900, ...o, done: () => H.stage() !== s || jam() });
      if (!far() || idle <= 80 || Math.hypot(get().x - P.pos.x, get().z - P.pos.z) > 36) break;
      yield* squeeze(get(), () => H.stage() !== s);
    } else yield* H.walk(get, near, { max: 900, done: () => H.stage() !== s, ...o });
    if (o.done || o.max || !far()) return; // against a wall: out to the kerb and round the corner, as anyone would
    const n = G.world.roadnet.nearest(P.pos.x, P.pos.z, 60); if (n) yield* H.walk(() => n, 2.5, { max: 160, done: () => H.stage() !== s });
    if (far()) yield* H.walk(get, near, { max: 400, done: () => H.stage() !== s });
    if (far() && Math.hypot(get().x - P.pos.x, get().z - P.pos.z) < 36) yield* squeeze(get(), () => H.stage() !== s); // in a pocket between a wall and a car: look for the way out of it
  };
  const seat = function* (v) { for (let k = 0; k < 4 && run() && !P.vehicle && v; k++) { yield* H.board(v); H.s(6); yield; } };
  const spot = () => H.goal();
  // Over dry stone only: places to walk through on a fine grid, round the water.
  // Out of a pocket. A gap that proves too narrow is remembered for a minute, and the next go tries another way.
  let shut = [];
  const squeeze = function* (to, done) {
    shut = shut.filter((q) => G.time.t - q.t < 60);
    for (const q of dryWay(to, 0.5, 0.36)) { yield* H.walk(() => q, 0.35, { max: 30, done }); if (done() || P.mode !== 'foot') return; if (Math.hypot(q.x - P.pos.x, q.z - P.pos.z) > 0.4) { shut.push({ x: q.x, z: q.z, t: G.time.t }); return; } }
  };
  const dryWay = (to, U = 1.25, room = 0.5) => {
    const cars = G.vehicles.filter((v) => Math.hypot(v.pos.x - P.pos.x, v.pos.z - P.pos.z) < 75 * U + 8), N = 75, q0 = [N, N], key = (a, b) => a * 200 + b, X = (a) => x0 + (a - N) * U, Z = (b) => z0 + (b - N) * U, x0 = P.pos.x, z0 = P.pos.z, from = new Map([[key(N, N), null]]), wet = (a, b) => { const r = U < 1 && Math.hypot(a - N, b - N) * U < 1.3 ? 0.1 : room; /* squeezed in already: any way out will do */ return G.world.surface(X(a), Z(b)) === 'water' || (U < 1 && shut.some((q) => Math.hypot(q.x - X(a), q.z - Z(b)) < 0.35)) || G.world.colliders.blocked(X(a), Z(b), r) || cars.some((v) => { const x = X(a) - v.pos.x, z = Z(b) - v.pos.z, s = Math.sin(v.heading), c = Math.cos(v.heading); return Math.abs(x * c + z * s) < v.hx + r * 0.8 && Math.abs(x * s - z * c) < v.hz + r * 0.8; }); };
    for (const list = [q0]; list.length;) {
      const [a, b] = list.shift(); if (Math.hypot(X(a) - to.x, Z(b) - to.z) < 2.2) { const out = []; for (let q = [a, b]; q; q = from.get(key(...q))) out.unshift({ x: X(q[0]), z: Z(q[1]) }); return out; }
      for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = [a + i, b + j]; if (p[0] < 0 || p[1] < 0 || p[0] > 2 * N || p[1] > 2 * N || from.has(key(...p)) || wet(...p)) continue; from.set(key(...p), [a, b]); list.push(p); }
    }
    return [];
  };
  const onFoot = { // one go at the stage; called again until it changes
    *talk(s) { yield* walkTo(spot, 1.8, s); if (ctx()?.auto.ok) H.tap('interact'); H.s(6); yield; },
    *walk(s) { const v = ctx().auto.via; if (v) { ctx().auto.via = null; yield* walkTo(() => v, 2.5, s, { max: 700 }); } yield* walkTo(spot, 1.5, s); },
    *combo(s) { yield* walkTo(spot, 1.6, s, { run: true }); },
    *hold(s) { yield* walkTo(spot, 1.6, s); I.inject('interact', true); for (let i = 0; i < 400 && H.stage() === s; i++) { H.s(3); yield; } I.inject('interact', false); H.s(3); },
    *timing(s) { yield* walkTo(spot, 1.6, s); for (let i = 0; i < 900 && H.stage() === s; i++) { if (ctx().auto.ok) H.tap('interact'); H.s(2); yield; } },
    *bid(s) { yield* onFoot.timing(s); },
    *search(s) { yield* walkTo(spot, 1.4, s); I.inject('interact', true); for (let i = 0; i < 45 && H.stage() === s; i++) { H.s(3); yield; } I.inject('interact', false); H.s(3); },
    *sneak(s) { for (let i = 0; i < 60 && H.stage() === s; i++) { yield* walkTo(spot, 1.2, s, { max: 40, run: true, done: () => H.stage() !== s || !ctx().auto.go }); for (let k = 0; k < 200 && H.stage() === s && !ctx().auto.go; k++) { H.s(3); yield; } } },
    *bearing(s) {
      yield* walkTo(spot, 1.6, s); const t = ctx()?.auto.look; if (!t) return; I.inject('interact', true);
      for (let i = 0; i < 500 && H.stage() === s; i++) { const e = wrapAngle(Math.atan2(t.x - P.pos.x, -(t.z - P.pos.z)) - H.camYaw()); I.injectLook(clamp((e / 0.0023) * 0.3, -300, 300), 0); H.s(3); yield; }
      I.inject('interact', false); H.s(3);
    },
    *footchase(s) { yield* walkTo(spot, 1.5, s, { run: true, max: 2500 }); },
    *escort(s) { const v = ride(); if (v && !P.vehicle) for (const q of dryWay(v.pos)) yield* H.walk(() => q, 0.9, { max: 60, done: () => H.stage() !== s }); /* round the corners, not into the gap between two houses */ yield* seat(v); for (let i = 0; i < 60 && H.stage() === s && P.vehicle; i++) { H.s(6); yield; } },
    *fight(s) { yield* H.fight(() => (H.stage() === s ? ctx().data.crew.alive : [])); H.s(6); yield; },
    *rummage(s) { // a room's drawers: E at the doors, hold E at a drawer
      for (let i = 0; i < 40 && H.stage() === s; i++) {
        const a = ctx().auto; if (ctx().held || G.player.mode !== 'foot') { H.s(6); yield; continue; }
        if (a.tap) { H.tap('interact'); for (let k = 0; k < 15 && H.stage() === s; k++) { H.s(6); yield; } continue; }
        if (a.hold) { I.inject('interact', true); for (let k = 0; k < 40 && H.stage() === s && ctx().auto.hold; k++) { H.s(3); yield; } I.inject('interact', false); H.s(3); yield; continue; }
        const g = spot(); if (g) { const x = P.pos.x, z = P.pos.z, free = () => H.stage() !== s || ctx().auto.tap; yield* walkTo(spot, 1.1, s, { max: 500, done: free }); if (!free() && P.mode === 'foot' && Math.hypot(P.pos.x - x, P.pos.z - z) < 1.5 && spot()) yield* squeeze(spot(), free); } H.s(3); yield;
      }
    },
    *train(s) {
      // The platform is two metres wide with a track on both sides: short steps down its middle, no sidestepping.
      const line = () => ctx().def.stages[s].way.at(-1), tread = function* (z, done) {
        for (let k = 0; k < 60 && !done(); k++) { const dz = z() - P.pos.z; if (Math.abs(dz) < 0.4) break; yield* H.walk(() => ({ x: line().x, z: P.pos.z + Math.max(-1.5, Math.min(1.5, z() - P.pos.z)) }), 0.3, { max: 9, done }); }
      };
      for (let i = 0; i < 9000 && H.stage() === s; i++) {
        const a = ctx().auto; if (P.mode === 'train') { if (a.off) { H.tap('interact'); H.s(20); } else H.s(6); yield; continue; }
        if (a.tr && a.door) { yield* tread(() => a.door.z, () => !ctx()?.auto.tr || P.mode !== 'foot'); if (ctx()?.auto.tr) yield* H.walk(() => ctx()?.auto.door, 0.3, { max: 60, done: () => P.mode === 'train' || !ctx()?.auto.tr }); if (P.mode === 'foot' && ctx()?.auto.tr) H.tap('interact'); /* somebody is standing in the doorway: ask, as the prompt says */ H.s(3); yield; continue; }
        const g = spot(), far = g ? Math.hypot(g.x - P.pos.x, g.z - P.pos.z) : 0; if (far > 1.2 && Math.hypot(g.x - line().x, g.z - line().z) < 0.5 && Math.abs(P.pos.x - line().x) < 1.6) { yield* tread(() => spot()?.z ?? P.pos.z, () => H.stage() !== s || P.mode !== 'foot' || !!ctx()?.auto.tr); H.s(6); yield; } else if (far > 1.4) yield* H.walk(spot, 1.2, { max: 120, done: () => H.stage() !== s || P.mode !== 'foot' }); else { H.s(6); yield; }
      }
    },
    *launch(s) {
      for (let i = 0; i < 12000 && H.stage() === s; i++) {
        const c = ctx(), k = c.data.k, v = P.vehicle; if (c.held) { H.s(3); yield; continue; }
        if (!v) { if (k.phase === 'board' || k.phase === 'chase') { if (k.phase === 'board' && k.spot && Math.hypot(k.spot.x - P.pos.x, k.spot.z - P.pos.z) > 3) for (const q of dryWay(k.spot)) yield* H.walk(() => q, 0.9, { max: 60, done: () => H.stage() !== s }); yield* walkTo(() => (k.phase === 'board' && k.spot) || k.boat.pos, k.phase === 'board' ? 0.8 : 4, s, { max: 400 }); H.tap('enterExit'); yield* mode('driving', 40); } else { H.s(6); yield; } continue; }
        if (c.auto.home) { for (const q of ['forward', 'left', 'right']) I.inject(q, false); I.inject('back', v.speed > 1); if (Math.abs(v.speed) < 3) { I.inject('back', false); H.tap('enterExit'); yield* mode('foot', 30); } H.s(6); yield; continue; }
        const t = c.auto.to; if (!t) { I.inject('forward', false); H.s(6); yield; continue; }
        const e = wrapAngle(Math.atan2(t.x - v.pos.x, -(t.z - v.pos.z)) - v.heading), d = Math.hypot(t.x - v.pos.x, t.z - v.pos.z); I.inject('right', e > 0.08); I.inject('left', e < -0.08); I.inject('forward', Math.abs(e) < 1.2 && (d > 11 || k.phase === 'chase') && !(k.phase === 'home' && d < 40 && v.speed > 6) || Math.abs(v.speed) < 2); I.inject('back', false); H.s(4); yield;
      }
      for (const q of ['forward', 'left', 'right', 'back']) I.inject(q, false);
    },
    *photo(s) { yield* H.stopCar(); const far = () => Math.hypot(ctx().data.car.pos.x - P.pos.x, ctx().data.car.pos.z - P.pos.z); for (let i = 0; i < 1500 && H.stage() === s; i++) { if (ctx().auto.ok) H.tap('interact'); H.s(3); yield; if (H.stage() === s && far() > 52) { yield* H.go(() => ctx()?.data.car.pos, { cruise: 6, ignore: ctx().data.car, done: () => H.stage() !== s || far() < 40 }); yield* H.stopCar(); } } },
  };
  const wheels = {
    *board(s) { if (P.vehicle && P.vehicle !== ride()) yield* alight(); yield* seat(ride()); for (let i = 0; i < 30 && H.stage() === s && P.vehicle; i++) { H.s(6); yield; } },
    *follow(s, back, k) { const { car, drv } = ctx().data, gap = () => Math.hypot(car.pos.x - P.pos.x, car.pos.z - P.pos.z); H.gap = []; yield* H.go(() => car.pos, { cruise: 24, run: true, ignore: car, pts: drv.pts, upto: () => drv.i, done: () => H.stage() !== s, speed: () => { const g = gap(); if (G.time.step % 120 < 3) H.gap.push(Math.round(g)); return Math.max(0, Math.abs(car.speed) + (g - back) * k); } }); },
    *chase(s) { yield* wheels.follow(s, 9.5, 0.4); },
    *tail(s) { yield* wheels.follow(s, 45, 0.35); },
    *escape(s) { yield* seat(ctx().data.car); for (let i = 0; i < 20 && H.stage() === s; i++) { H.s(6); yield; } },
    *police(s) { if (!P.vehicle) { for (const q of (ctx().data.way || []).filter((_, k) => k % 4 === 0)) if (!P.vehicle) yield* walkTo(() => q, 5, s, { run: true, max: 160 }); yield* seat(ride()); if (!P.vehicle) yield* H.remount(H.parked); H.s(6); } yield* H.driven.garage(s); },
    *drive(s) { const hot = ctx().units.length > 0; yield* H.go(spot, { done: () => H.stage() !== s, run: true, cruise: hot ? 17 : 14.5 }); },
  };
  const play = function* () {
    H.hurry = H.rush = true; H.left = []; H.seen = [];
    for (let tries = 0, last = -1; run(); ) {
      const s = H.stage(), k = st().kind || 'drive'; if (s !== last) { tries = 0; last = s; H.seen.push(k); } else if (++tries > 12) { H.log.notes.push(`gave up at stage ${s} (${k})`); break; }
      if (ctx().held || run().over) { H.s(3); yield; tries--; H.idle = (H.idle || 0) + 1; if (H.idle > 4000) break; continue; }
      if (onFoot[k]) {
        const g = spot(); // too far to walk: bring the car
        if (k !== 'fight' && k !== 'photo' && k !== 'escort' && k !== 'footchase' && k !== 'launch' && k !== 'glide' /* in the air: no car to fetch */ && !G.world.interiors?.inside && g && Math.hypot(g.x - P.pos.x, g.z - P.pos.z) > (P.vehicle ? (k === 'rummage' ? 60 : 14) /* a door on a square: leave the car in the street */ : 70) && (P.vehicle || (ride() && Math.hypot(ride().pos.x - P.pos.x, ride().pos.z - P.pos.z) < 60))) { yield* seat(ride()); let jam = 0; yield* H.go(spot, { run: true, cruise: 13, done: () => H.stage() !== s || (Math.hypot(g.x - P.pos.x, g.z - P.pos.z) < 60 && (jam = Math.abs(P.speed) < 0.5 ? jam + 1 : 0) > 100) || Math.hypot(g.x - P.pos.x, g.z - P.pos.z) < 10 }); if (H.stage() !== s) continue; }
        if (k === 'fight') { const f = ctx().data.field, near = () => Math.hypot(f.x - P.pos.x, f.z - P.pos.z) < 46; for (let go = 0; go < 4 && P.vehicle && !near() && H.stage() === s; go++) { let jam = 0; if (go) { G.input.inject('back', 1); for (let i = 0; i < 25; i++) { H.s(6); yield; } G.input.inject('back', 0); } yield* H.go(() => net(f), { cruise: 15, run: true, done: () => H.stage() !== s || near() || (jam = Math.abs(P.speed) < 0.5 ? jam + 1 : 0) > 200 }); H.parked = P.vehicle || H.parked; }
          if (!near() && H.stage() === s) { // the road is shut: on foot, but by the road and not through the lanes
            if (P.vehicle) yield* alight();
            const r = G.world.roadnet.route(P.pos.x, P.pos.z, f.x, f.z), pts = (r && (r.points || r.pts)) || r || [];
            for (const q of pts) { if (near() || H.stage() !== s) break; if (Math.hypot(q.x - P.pos.x, q.z - P.pos.z) > 8) yield* walkTo(() => q, 5, s, { run: true, max: 300 }); }
          } }
        if (P.vehicle && k !== 'photo') { H.parked = P.vehicle; yield* alight(); }
        yield* onFoot[k](s);
      } else {
        if (k !== 'board' && k !== 'police' && !P.vehicle) { const v = ride(); if (v && !v.destroyed && Math.hypot(v.pos.x - P.pos.x, v.pos.z - P.pos.z) < 120) yield* seat(v); if (!P.vehicle) yield* H.remount(H.parked); }
        yield* (wheels[k] || wheels.drive)(s);
      }
      if (H.stage() !== s) H.left.push(+(ctx()?.timer || 0).toFixed(1));
    }
    H.spill = 0;
  };
  const net = (p) => { const n = G.world.roadnet.nearest(p.x, p.z, 200); return { x: n.x, z: n.z }; };
  for (const id of ['m1_delivery', 'm2_chase', 'm3_tail', 'm4_heist', 'm5_finale', 'm6_maproom', 'm7_ice']) H.driven[id] = play;

  extendAutopilot({ G, H, onFoot, wheels, walkTo, spot, play, ctx, wrapAngle }); // Malabar Hill

  // The same stages with the player put in place: quick, and blind to traffic.
  const put = () => { const m = spot(); if (m && Math.hypot(m.x - P.pos.x, m.z - P.pos.z) > 2) H.at(m.x, m.z, P.heading); };
  const pull = (a) => { I.inject(a, true); H.s(2); I.inject(a, false); };
  const quick = {
    talk() { put(); H.s(2); if (ctx()?.auto.ok) pull('interact'); }, walk: put, combo: put, footchase: put,
    hold() { put(); I.inject('interact', true); }, search() { put(); I.inject('interact', true); },
    timing() { put(); if (ctx().auto.ok) pull('interact'); }, bid() { quick.timing(); },
    sneak() { put(); }, prowl() { const k = ctx().data.k, q = k.stops[k.n]; if (q) H.at(q.x, q.z, 0); },
    rummage() { const a = ctx().auto; if (P.mode !== 'foot') return; const g = spot(); if (g && Math.hypot(g.x - P.pos.x, g.z - P.pos.z) > 1) H.at(g.x, g.z, 0); H.s(1); if (a.tap) { I.inject('interact', false); H.s(2); pull('interact'); H.s(60); } else I.inject('interact', !!a.hold); },
    train() { const a = ctx().auto; if (P.mode === 'train') { if (a.off) pull('interact'); return; } if (a.tr && a.door) { H.at(ctx().def.stages[H.stage()].way.at(-1).x, a.door.z); H.s(1); G.trains.board(a.tr); return; } put(); },
    launch() { const k = ctx().data.k; if (k.phase === 'board') { H.enter(k.boat); return; } if (k.phase === 'chase') { const h = k.his; H.at(h.pos.x + Math.cos(h.heading) * 6, h.pos.z + Math.sin(h.heading) * 6, h.heading); } else if (k.phase === 'home') { H.at(k.dock.x, k.dock.z); H.leave(); H.at(184, 520); } },
    bearing() { put(); const t = ctx().auto.look; I.injectLook(clamp((wrapAngle(Math.atan2(t.x - P.pos.x, -(t.z - P.pos.z)) - H.camYaw()) / 0.0023) * 0.8, -400, 400), 0); I.inject('interact', true); },
    escort() { const q = ctx().data.k.q, v = ride(); if (P.vehicle !== v) H.enter(v); if (q) H.at(q.pos.x + 3, q.pos.z + 3); },
    escape() { H.enter(ctx().data.car); },
    board() { const v = ride(); if (v && P.vehicle !== v) { H.leave(); H.enter(v); } },
    fight() { const f = ctx().data.field; if (f && !G.world.interiors?.inside && Math.hypot(f.x - P.pos.x, f.z - P.pos.z) > 40) { H.leave(); H.at(f.x - 14, f.z - 12, 0); } for (const q of ctx().data.crew.alive) q.damage(999, { by: 'player', weapon: 'shotgun', dirX: 0, dirZ: 1 }); },
    chase() { const { car } = ctx().data; H.at(car.pos.x - Math.sin(car.heading) * 9, car.pos.z + Math.cos(car.heading) * 9, car.heading); },
    tail() { const d = ctx().data.drv; let k = d.i; while (k > 0 && d.pts[d.i].s - d.pts[k].s < 45) k--; const q = d.pts[k], b = d.pts[2], a = d.pts[0], l = Math.hypot(b.x - a.x, b.z - a.z), e = k ? 0 : 45 - d.pts[d.i].s; H.at(q.x - ((b.x - a.x) / l) * e, q.z - ((b.z - a.z) / l) * e); },
    photo() { const { car } = ctx().data; H.at(car.pos.x - Math.sin(car.heading) * 30, car.pos.z + Math.cos(car.heading) * 30, car.heading); if (ctx().auto.ok) pull('interact'); },
    police() { if (!P.vehicle) H.enter(ride()); if (ctx().data.hot) __game.debug.setWanted(0); },
    drive() { if (!P.vehicle) { const v = ride(); if (v) H.enter(v); } put(); },
  };
  const FOOT = new Set(['talk', 'walk', 'combo', 'footchase', 'hold', 'search', 'timing', 'bid', 'sneak', 'bearing', 'prowl', 'rummage', 'train']);
  H.onFoot = () => FOOT.has(st()?.kind);
  H.auto.upTo = (n) => H.auto.rest(n);
  H.auto.rest = (stop = Infinity) => {
    H.seen = []; I.inject('interact', false);
    while (run() && H.stage() < stop) {
      const s = H.stage(), k = st().kind || 'drive'; H.seen.push(k); if (FOOT.has(k)) H.leave(); if (k === 'skipped') { H.s(5); continue; }
      const ok = H.until(() => H.stage() !== s, k === 'tail' || k === 'train' ? 20000 : 4500, () => { H.keep(); if (!ctx().held && !run().over) (quick[k] || quick.drive)(); });
      I.inject('interact', false); if (!ok) return `stuck at ${s} ${k} ${JSON.stringify(ctx().bars)}`;
    }
  };
  for (const id of ['m1_delivery', 'm2_chase', 'm3_tail', 'm4_heist', 'm5_finale', 'm6_maproom', 'm7_ice']) H.auto[id] = H.auto.rest;
}

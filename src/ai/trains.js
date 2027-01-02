// Mumbai local trains that can be ridden: Churchgate and CST to the north edge of the map and
// back, on the tracks CITY publishes. Motion is a pure function of simulation time, so any URL
// shows the same trains (a mission may bring one forward or hold it: hurry and hold below). The doorways of a local never close: people board while it stands.
// Service (`G.trains`): { list, nearestBoardable(x, z, max = 3), board(train), alight(), aboard }.
// A coach close up is src/vehicles/coach.js; the distant one and the cab are here. Owner: VEHICLES (round 6).
import * as THREE from 'three';
import { GeoBuilder, Instances, clamp, headingTo } from './util.js';
import { POSE, makeLook } from './crowd.js';
import { HALTS, ISLANDS, along } from '../world/transit-halts.js';
import { DIM, BAYS, BENCHES, nearCoach, coachMaterial, cabFront } from '../vehicles/coach.js';

const { L, FLOOR, HALF, DOORS, DOOR_W } = DIM, CAR_L = 19.6;
const HEAD = 10, DWELL = 24, STOP = 22, TURN = 10, ACC = 0.75, VMAX = 19; // m, s, s, m/s², m/s
const LIVERY = {
  western: { a: 0xf1efe8, b: 0x5b2c86, c: 0xc9b4dc, seat: 0x3f6f9a, name: 'Churchgate local', station: 'churchgate', cars: 10 },
  central: { a: 0xefe2be, b: 0x7c1d2a, c: 0xd9a441, seat: 0x7a5a34, name: 'CST local', station: 'cst', cars: 9 },
};
const DARK = 0x0d1114, STEEL = 0x9a9ea2, ROOF = 0x8d9194;

// From a distance: the same bands and openings painted on.
function farCoach(p) {
  const b = new GeoBuilder();
  b.box(2.5, 0.55, L * 0.95, 0, 0.36, 0, 0x26282a);
  b.box(3.2, 0.68, L, 0, 0.98, 0, p.b); b.box(3.2, 0.26, L, 0, 1.45, 0, p.a); b.box(3.12, 1.12, L, 0, 2.14, 0, 0x22292d); b.box(3.2, 0.72, L, 0, 3.06, 0, p.a);
  b.box(3.21, 0.12, L, 0, 2.9, 0, p.b); b.box(3.2, 0.2, L, 0, 3.52, 0, p.b); b.box(3.14, 0.32, L, 0, 3.78, 0, ROOF, { tx: 0.62 });
  for (const [z0, z1] of BAYS) { const n = Math.max(1, Math.round((z1 - z0) / 1.15)); for (let i = 0; i <= n; i++) b.box(3.2, 1.12, 0.17, 0, 2.14, clamp(z0 + ((z1 - z0) * i) / n, z0 + 0.085, z1 - 0.085), p.a, { noBottom: true }); }
  for (const d of DOORS) b.box(3.225, 2.5, DOOR_W - 0.1, 0, 1.93, d, DARK);
  return b.build();
}

// Driving end, facing −z: modelled in src/vehicles/coach.js.
function cab(p) { return cabFront(new GeoBuilder(), p, p.station === 'cst' ? 'ST F' : 'C F').build(); }

function pantograph() {
  const b = new GeoBuilder(), rod = (y0, z0, y1, z1) => { const l = Math.hypot(y1 - y0, z1 - z0), n = 5; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; b.box(0.05, Math.abs(y1 - y0) / n + 0.03, l / n * 0.75, 0, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t, 0x6a3030); } };
  b.box(1.5, 0.08, 1.3, 0, 4.12, 0, 0x54585a);
  for (const x of [-0.6, 0.6]) for (const z of [-0.5, 0.5]) b.cyl(0.07, 0.24, x, 4.02, z, 0x7a3a22, { axis: 'y', seg: 6 });
  rod(4.15, 0.5, 4.75, -0.5); rod(4.75, -0.5, 5.4, 0.1);
  b.box(1.7, 0.05, 0.09, 0, 5.42, 0.02, 0x222222); b.box(1.7, 0.05, 0.09, 0, 5.42, 0.24, 0x222222);
  return b.build();
}

export function createTrains(G, traffic, peds, mat) {
  const P = G.player, focus = traffic.focus, list = [];
  const sets = {}, paint = G.rng.stream('coach-paint'), close = coachMaterial(() => paint.range(0, 1));
  function setsFor(id) {
    if (sets[id]) return;
    sets[id] = { near: new Instances(G.scene, nearCoach(LIVERY[id]), close.material, 12, { shadow: true }), mid: new Instances(G.scene, nearCoach(LIVERY[id], true), close.material, 12, { shadow: true }), far: new Instances(G.scene, farCoach(LIVERY[id]), mat, 60), cab: new Instances(G.scene, cab(LIVERY[id]), mat, 12) };
    sets[id].near.mesh.receiveShadow = sets[id].mid.mesh.receiveShadow = true; sets[id].near.mesh.userData.shadowGeo = sets[id].mid.mesh.geometry; sets[id].near.mesh.onBeforeShadow = sets[id].mid.mesh.onBeforeShadow = (r, o, c, sc, g, m) => { m.map = null; }; /* solid, so its picture has no place in the shadow shader */ sets[id].near.mesh.name = 'coach'; sets[id].mid.mesh.name = 'coach-mid';
  }
  const pantos = new Instances(G.scene, pantograph(), mat, 24);
  let aboard = null, hitT = -9, offT = -9, was = 0, coachesDrawn = 0;

  // ---------- lines ----------
  function build() {
    const by = new Map();
    for (const r of G.world.spawnPoints.rail || []) if (r.pts?.length > 3) { if (!by.has(r.line)) by.set(r.line, []); by.get(r.line).push(r.pts); }
    if (!by.size) for (const r of G.world.map.RAIL) {
      const tracks = [];
      for (let k = 0; k < r.tracks; k++) {
        const off = (k - (r.tracks - 1) / 2) * r.gauge;
        tracks.push(r.pts.map(([x, z, y], i) => { const a = r.pts[Math.max(0, i - 1)], b = r.pts[Math.min(r.pts.length - 1, i + 1)], h = headingTo(b[0] - a[0], b[1] - a[1]); return { x: x + Math.cos(h) * off, y: y + 0.42, z: z + Math.sin(h) * off }; }));
      }
      by.set(r.id, tracks);
    }
    for (const [id, tracks] of by) {
      const lv = LIVERY[id];
      if (!lv) continue;
      setsFor(id);
      const use = tracks.length > 4 ? tracks.slice(0, 5) : tracks;
      use.forEach((pts, i) => {
        const s = [0];
        for (let j = 1; j < pts.length; j++) s.push(s[j - 1] + Math.hypot(pts[j].x - pts[j - 1].x, pts[j].z - pts[j - 1].z));
        const len = s[s.length - 1], run = Math.max(40, len - HEAD - lv.cars * CAR_L - 2), ramp = VMAX / ACC;
        const legT = (d) => (Math.abs(d) > VMAX * ramp ? Math.abs(d) / VMAX + ramp : 2 * Math.sqrt(Math.abs(d) / ACC)), halts = (HALTS[id] || []).map((q) => ({ id: q.id, name: q.name, d: q.stop === 'end' ? run : q.stop }));
        // The timetable of one round trip: stand, run, stand at each station, turn, and back.
        const plan = [], leg = (state, a, b) => { if (Math.abs(b - a) > 1) plan.push({ state, dur: legT(b - a), a, b }); }, stand = (state, d, dur, at) => plan.push({ state, dur, a: d, b: d, at });
        stand('platform', 0, DWELL, lv.station); let was = 0; for (const q of halts) { leg('out', was, q.d); stand('halt', q.d, STOP, q.id); was = q.d; } leg('out', was, run); stand('north', run, TURN, null); was = run;
        for (const q of [...halts].reverse()) if (q.d < run - 1) { leg('in', was, q.d); stand('halt', q.d, STOP, q.id); was = q.d; } leg('in', was, 0);
        let cycle = 0; for (const q of plan) { q.t0 = cycle; cycle += q.dur; }
        const T = legT(run), order = (i * 2) % use.length + (use.length % 2 === 0 && i >= use.length / 2 ? 1 : 0);
        const r = G.rng.at('riders', i, id === 'western' ? 1 : 2);
        list.push({
          id: `${id}-${i}`, line: id, name: lv.name, track: i, pts, s, len, run, T, plan, at: null, cycle, phase: (order / use.length) * cycle + (id === 'western' ? 8 : 3), cars: lv.cars,
          d: 0, speed: 0, x: 0, y: 0, z: 0, heading: 0, state: 'platform', station: lv.station, doorsOpen: false, dwell: 0, eta: 0, door: null,
          riders: Array.from({ length: 5 }, () => coachful(r)),
        });
      });
    }
  }
  // Who is in a coach: seated, standing, and two or three hanging out of every doorway.
  function coachful(r) {
    const out = [], add = (x, z, h, pose, y = 0) => out.push({ x, z, h, pose, y, look: makeLook(r), s: r.range(0.94, 1.05), ph: r.range(0, 6) });
    for (const s of [-1, 1]) {
      for (const [z, f] of BENCHES) for (const x of [0.82, 1.28]) if (r.chance(0.62)) add(s * x, z - f * 0.02, f > 0 ? Math.PI : 0, POSE.sit, 0.45 - 0.78);
      for (const d of DOORS) for (const o of [-0.44, 0.44]) if (r.chance(0.6)) add(s * 1.26, d + o, s * (Math.PI / 2 + r.range(-0.35, 0.35)), r.chance(0.3) ? POSE.talk : POSE.stand);
    }
    for (let i = 0; i < 7; i++) add(r.range(-0.3, 0.3), r.range(-8.4, 8.4), r.range(-3.1, 3.1), r.chance(0.4) ? POSE.handsUp : POSE.stand);
    return out;
  }

  // ---------- motion ----------
  function travel(t, T, run) { // distance and speed after t seconds of a run
    const ramp = Math.min(T / 2, VMAX / ACC), v = ACC * ramp;
    if (t <= 0) return [0, 0];
    if (t < ramp) return [0.5 * ACC * t * t, ACC * t];
    if (t > T) return [run, 0];
    if (t > T - ramp) return [run - 0.5 * ACC * (T - t) * (T - t), ACC * (T - t)];
    return [0.5 * v * ramp + v * (t - ramp), v];
  }
  function setState(tr, time) {
    const c = (time + tr.phase) % tr.cycle; let q = tr.plan[0];
    for (const p of tr.plan) if (c >= p.t0) q = p;
    let v = 0; tr.state = q.state; tr.at = q.at || null; tr.d = q.a; tr.dwell = 0;
    if (q.a === q.b) tr.dwell = q.t0 + q.dur - c;
    else { const f = Math.sign(q.b - q.a), [d, w] = travel(c - q.t0, q.dur, Math.abs(q.b - q.a)); tr.d = q.a + f * d; v = f * w; }
    tr.speed = v; // + northbound
    tr.eta = tr.state === 'platform' ? 0 : tr.cycle - c; // seconds until it stands at its terminus again
    tr.doorsOpen = !!q.at;
  }
  // What an indicator board shows: the trains that will stand at a station, soonest first.
  // `wait` counts to its arrival (0 = here now), `leaves` to its departure.
  function due(id, time = G.time.t) {
    const out = [];
    for (const tr of list) {
      const c = (time + tr.phase) % tr.cycle;
      tr.plan.forEach((q, i) => {
        if (q.at !== id) return;
        let wait = q.t0 - c; if (wait < -q.dur) wait += tr.cycle;
        const next = tr.plan[(i + 1) % tr.plan.length], north = q.b === tr.run ? false : next.b > q.b || q.state === 'platform';
        out.push({ train: tr, wait: Math.max(0, wait), leaves: wait + q.dur, platform: tr.track + 1, north });
      });
    }
    return out.sort((p, q) => p.leaves - q.leaves);
  }
  // For a mission: a train that will stand at its terminus within `secs`. One that is out of sight up
  // the line is moved along the timetable; the boards read the same timetable, so they agree.
  function hurry(id, tracks, secs) {
    const on = due(id).filter((q) => tracks.includes(q.train.track)); if (!on.length || on.some((q) => q.wait <= secs + 12)) return;
    const q = on.filter((p) => p.train.d > 200).sort((a, b) => a.wait - b.wait)[0]; if (q) q.train.phase += q.wait - secs;
  }
  const hold = (tr) => { tr.holdT = G.time.t; }; // call every step: it stands with its doors open until the calls stop
  function onTrack(tr, s, out) {
    const S = tr.s;
    let i = 1, hi = S.length - 1; // first point at or beyond s, however closely the track is sampled
    while (i < hi) { const m = (i + hi) >> 1; if (S[m] < s) i = m + 1; else hi = m; }
    const a = tr.pts[i - 1], b = tr.pts[i], l = S[i] - S[i - 1] || 1, k = clamp((s - S[i - 1]) / l, 0, 1);
    out.x = a.x + (b.x - a.x) * k; out.y = a.y + (b.y - a.y) * k; out.z = a.z + (b.z - a.z) * k;
    return out;
  }
  const A = {}, B = {}, C = { x: 0, y: 0, z: 0, h: 0, p: 0 };
  // A coach rides on its two bogies. Its front (−z) points north.
  function coachAt(tr, c, out = C) {
    const m = HEAD + tr.d + (c + 0.5) * CAR_L;
    onTrack(tr, m - 6.6, A); onTrack(tr, m + 6.6, B);
    out.x = (A.x + B.x) / 2; out.y = (A.y + B.y) / 2; out.z = (A.z + B.z) / 2;
    out.h = headingTo(B.x - A.x, B.z - A.z); out.p = Math.atan2(B.y - A.y, 13.2);
    return out;
  }
  const world = (c, x, z, out) => { const ch = Math.cos(c.h), sh = Math.sin(c.h); out.x = c.x + x * ch - z * sh; out.z = c.z + x * sh + z * ch; return out; };
  const local = (c, wx, wz, out) => { const dx = wx - c.x, dz = wz - c.z, ch = Math.cos(c.h), sh = Math.sin(c.h); out.x = dx * ch + dz * sh; out.z = -dx * sh + dz * ch; return out; };
  const l = { x: 0, z: 0 }, w = { x: 0, z: 0 };

  // ---------- service ----------
  function nearestBoardable(x, z, max = 3) {
    let best = null, bd = max;
    for (const tr of list) {
      if (!tr.doorsOpen || tr.dwell < 0.8 || Math.abs(G.world.groundY(x, z, P.pos.y) - tr.y) > 2.5) continue;
      if (Math.hypot(tr.x - x, tr.z - z) > 130) continue;
      for (let c = 0; c < tr.cars; c++) {
        coachAt(tr, c);
        if (Math.abs(C.x - x) + Math.abs(C.z - z) > 22) continue;
        local(C, x, z, l);
        const side = l.x < 0 ? -1 : 1;
        for (const d of DOORS) {
          const g = Math.hypot(Math.max(0, Math.abs(l.x) - HALF), Math.max(0, Math.abs(l.z - d) - DOOR_W / 2));
          if (g < bd) { bd = g; best = tr; world(C, side * HALF, d, w); tr.door = { coach: c, side, z: d, x: w.x, wz: w.z, dist: g }; }
        }
      }
    }
    return best;
  }
  function board(tr, how = 'key') {
    if (aboard || P.mode !== 'foot') return false;
    if (typeof tr === 'string') tr = list.find((q) => q.id === tr);
    if (!tr) tr = nearestBoardable(P.pos.x, P.pos.z);
    if (!tr || !tr.doorsOpen) return false;
    nearestBoardable(P.pos.x, P.pos.z, 6);
    const d = tr.door || { coach: 1, side: 1, z: 0 };
    aboard = { train: tr, coach: d.coach, x: d.side * 0.92, z: d.z, z0: d.z, h: d.side * (Math.PI / 2), how, held: true, moving: false, face: null, t: 0, fx: P.pos.x, fy: P.pos.y, fz: P.pos.z }; // steps up into the doorway, looking out
    P.mode = 'train'; P.train = tr; P.speed = 0; P.aiming = P.inCover = P.sprinting = false;
    pose(true); P.character?.play?.('idle', { fade: 0.2 });
    carry(0);
    G.events.emit('train:boarded', { train: tr, line: tr.line, station: tr.at || tr.station, how });
    return true;
  }
  const doorBy = (z) => DOORS.reduce((a, d) => (Math.abs(d - z) < Math.abs(a - z) ? d : a), DOORS[0]);
  function alight() {
    if (!aboard || !aboard.train.doorsOpen) return false;
    const { train, coach } = aboard, dz = doorBy(aboard.z);
    coachAt(train, coach);
    for (const side of aboard.x < 0 ? [-1, 1] : [1, -1]) for (const out of [2.2, 2.35, 2.05]) { // whichever side has a platform
      world(C, side * out, dz, w);
      const g = G.world.groundY(w.x, w.z, C.y); if (g < C.y + 0.4 || g > C.y + 1.6 || G.world.colliders.blocked(w.x, w.z, 0.3, g + 0.5)) continue;
      step(w.x, w.z, C.h + side * (Math.PI / 2));
      G.events.emit('train:alighted', { train, line: train.line, station: train.at || train.station });
      return true;
    }
    return false;
  }
  function step(x, z, h) {
    const low = P.pos.y; leave(); offT = G.time.t; P.mode = 'foot';
    if (G.playerSys?.teleport) { G.playerSys.teleport(x, z, h); if (low < -1.5) P.pos.y = G.world.groundY(x, z, low); } else { P.pos.set(x, G.world.groundY(x, z), z); P.heading = h; }
  }
  // Off a moving train: a stumble at walking pace, a bad fall at speed.
  function jump() {
    const a = aboard, tr = a.train, v = Math.abs(tr.speed), side = Math.sign(a.x) || 1; coachAt(tr, a.coach);
    for (const out of [2.5, 2.9, 2.2, 3.4]) {
      world(C, side * out, a.z, w); const g = G.world.groundY(w.x, w.z, C.y);
      if (g > C.y + 1.6 || g < C.y - 2 || G.world.colliders.blocked(w.x, w.z, 0.3, g + 0.5)) continue;
      const h = C.h + (tr.speed < 0 ? Math.PI : 0), vx = Math.sin(h) * v, vz = -Math.cos(h) * v; step(w.x, w.z, h); hitT = G.time.t + 1; // clear of its own wheels
      if (v > 2.5) G.playerSys?.knock?.(0.2 + v * 0.07, vx * 0.7, vz * 0.7, 1);
      const hurt = v > 4.5 ? Math.round((v - 3) * 6) : 0; if (hurt) G.combat?.damagePlayer?.(hurt, { by: null, kind: 'fall' });
      G.events.emit('train:jumped', { train: tr, line: tr.line, speed: v, damage: hurt });
      return true;
    }
    G.ui?.toast?.('No room to jump here', 'info'); return false;
  }
  function leave() { aboard = null; P.train = null; pose(false); }

  // The player's own clip while aboard: PEOPLE asks for "hang" every step; moving about the coach
  // or standing in the gangway wants something else, so the request is answered here.
  let own = null;
  function pose(on) {
    const ch = P.character; if (own) { own.ch.play = own.play; own.ch.update = own.update; own = null; }
    if (!on || !ch?.play || !ch.update) return;
    own = { ch, play: ch.play, update: ch.update };
    ch.play = (n, o) => own.play.call(ch, n === 'hang' && aboard ? (aboard.moving ? 'walk' : Math.abs(aboard.x) > 0.6 ? 'hang' : 'idle') : n, o);
    ch.update = (dt, sp) => { own.update.call(ch, dt, aboard?.moving ? 1.35 : sp); hint(); };
  }
  const inDoor = (z) => DOORS.some((d) => Math.abs(z - d) < DOOR_W / 2 - 0.12);
  const room = (x, z) => Math.abs(z) < L / 2 - 0.55 && Math.abs(x) < (inDoor(z) ? 1.2 : 0.4);
  function stroll(dt) {
    const a = aboard, tr = a.train, I = G.input, mx = I?.axis?.('moveX') || 0, my = I?.axis?.('moveY') || 0; a.t += dt;
    if (!mx && !my) a.held = false;
    a.moving = false;
    if (G.cameraSys?.trainView === 1) { const s = a.x < 0 ? -1 : 1, k = Math.min(1, dt * 6); a.x += (s * 0.92 - a.x) * k; a.z += (doorBy(a.z) - a.z) * k; a.h = s * (Math.PI / 2); a.face = null; return; } // on the window seat by the door
    if (I?.pressed?.('jump') && Math.abs(a.x) > 0.6 && inDoor(a.z)) { if (tr.doorsOpen ? alight() : jump()) return; }
    if (a.held || a.t < 0.45 || (!mx && !my)) return;
    const y = (G.cameraSys?.yaw ?? P.heading) - C.h, n = Math.max(1, Math.hypot(mx, my)), dx = (Math.sin(y) * my + Math.cos(y) * mx) / n, dz = (-Math.cos(y) * my + Math.sin(y) * mx) / n, q = 1.5 * dt;
    // Walls slide the walker towards the gangway or a doorway instead of holding them.
    if (room(a.x + dx * q, a.z)) a.x += dx * q; else if (tr.doorsOpen && dx * a.x > 0.5 && Math.abs(a.x) > 1.1 && alight()) return;
    if (room(a.x, a.z + dz * q)) a.z += dz * q; else if (Math.abs(dz) > 0.4 && Math.abs(a.x) > 0.35) a.x -= Math.sign(a.x) * q;
    a.moving = true; a.face = Math.atan2(dx, -dz); a.h = Math.abs(a.x) > 0.6 ? Math.sign(a.x) * (Math.PI / 2) : a.h;
  }
  function carry(dt) {
    const tr = aboard.train; coachAt(tr, aboard.coach); if (dt) { stroll(dt); if (!aboard) return; }
    if (!aboard.moving && Math.abs(aboard.x) > 0.6) aboard.face = null;
    coachAt(tr, aboard.coach); world(C, aboard.x, aboard.z, w);
    P.pos.set(w.x, C.y + FLOOR - aboard.z * Math.sin(C.p), w.z);
    if (aboard.t < 0.45) { const k = aboard.t / 0.45, e = k * k * (3 - 2 * k), b = aboard; P.pos.set(b.fx + (P.pos.x - b.fx) * e, b.fy + (P.pos.y - b.fy) * e, b.fz + (P.pos.z - b.fz) * e); }
    P.heading = Math.atan2(Math.sin(C.h + aboard.h), Math.cos(C.h + aboard.h));
    P.vel.set(Math.sin(C.h) * tr.speed, 0, -Math.cos(C.h) * tr.speed);
  }
  function hint() { // after the player's own update, which clears it while the doors are of no use
    const S = G.playerSys, tr = aboard?.train; if (S && tr && !tr.doorsOpen) S.prompt = Math.abs(aboard.x) > 0.6 && inDoor(aboard.z) && G.cameraSys?.trainView !== 1 && Math.abs(tr.speed) > 0.3 ? { key: 'Space', text: Math.abs(tr.speed) > 7 ? 'Jump off (too fast!)' : 'Jump off' } : aboard.t < 25 ? { key: 'C', text: 'Window seat' } : null;
  }

  // The horn: once before pulling out, once running in, and long and hard at anyone on the track ahead.
  let horns = 0;
  function horn(tr, long = false) {
    if (G.time.t < (tr.hornT || 0)) return;
    tr.hornT = G.time.t + (long ? 2.5 : 8);
    const lead = tr.speed >= 0 ? tr.cars - 1 : 0;
    coachAt(tr, lead);
    if (Math.hypot(C.x - P.pos.x, C.z - P.pos.z) > 420) return;
    horns++;
    G.events.emit('train:horn', { train: tr, line: tr.line, x: C.x, y: C.y + 3, z: C.z, long });
    G.audio?.play?.('train', { x: C.x, y: C.y + 3, z: C.z, gain: long ? 1 : 0.7 });
  }
  function onTheLine(tr) { // the player in front of a moving train, within its stopping distance or so
    if (P.mode !== 'foot' || Math.abs(tr.speed) < 1.5 || Math.abs(tr.x - P.pos.x) + Math.abs(tr.z - P.pos.z) > 420) return false;
    const dir = Math.sign(tr.speed), lead = dir > 0 ? tr.cars - 1 : 0;
    for (let q = 1; q <= 5; q++) { // a coach length at a time beyond the cab
      const s = HEAD + tr.d + (lead + 0.5) * CAR_L + dir * q * 17;
      if (s < 0 || s > tr.len) break;
      onTrack(tr, s, A);
      if (Math.abs(A.y - P.pos.y) < 2.2 && Math.hypot(A.x - P.pos.x, A.z - P.pos.z) < 9) { onTrack(tr, s + 3, B); const hx = B.x - A.x, hz = B.z - A.z, l2 = Math.hypot(hx, hz) || 1; if (Math.abs((P.pos.x - A.x) * hz - (P.pos.z - A.z) * hx) / l2 < 2.4) return true; }
    }
    return false;
  }

  function update() {
    const t = G.time.t, dt = clamp(t - was, 0, 0.1); was = t;
    if (aboard) { aboard.ox = P.pos.x; aboard.oy = P.pos.y; aboard.oz = P.pos.z; aboard.oh = P.heading; }
    for (const tr of list) {
      const old = tr.state; tr.d0 = tr.d;
      if (tr.holdT > t - 0.1 && tr.doorsOpen && tr.dwell < 4) tr.phase += tr.cycle - dt;
      setState(tr, t); tr.d1 = tr.d; if (!(Math.abs(tr.d1 - tr.d0) < 3)) tr.d0 = tr.d1; // moved along the timetable
      if (G.time.step > 2) { if (tr.state === 'platform' && tr.dwell < 2.5 && tr.dwell > 0.5) horn(tr); else if (tr.state === 'in' && tr.eta < 14 && tr.eta > 11) horn(tr); else if ((G.time.step + tr.track) % 15 === 0 && onTheLine(tr)) horn(tr, true); }
      coachAt(tr, tr.cars >> 1); tr.x = C.x; tr.y = C.y; tr.z = C.z; tr.heading = C.h;
      if (old !== tr.state && G.time.step > 2) {
        const e = { kind: 'local', line: tr.line, station: tr.at || null, train: tr, x: tr.x, y: tr.y, z: tr.z };
        if (tr.at) { G.events.emit('train:arrive', e); G.events.emit('train:doors', { ...e, open: true }); } else if (tr.speed || tr.state !== 'north') G.events.emit('train:depart', e);
        if (tr.state === 'platform') { coachAt(tr, 0); G.events.emit('train:arrived', { line: tr.line, x: C.x, z: C.z, train: tr, station: tr.station }); }
        else if (tr.state === 'out') G.events.emit('train:departed', { line: tr.line, train: tr, station: tr.station });
      }
    }
    if (aboard) { if (P.mode !== 'train') leave(); else carry(dt); return; }
    if (P.mode !== 'foot' || P.pos.y < -8) return;
    // The coaches are solid, and a moving one kills whoever is on the track.
    for (const tr of list) {
      if (Math.abs(tr.x - P.pos.x) > 230 || Math.abs(tr.z - P.pos.z) > 230) continue;
      for (let c = 0; c < tr.cars; c++) {
        coachAt(tr, c);
        if (Math.abs(C.x - P.pos.x) + Math.abs(C.z - P.pos.z) > 26 || Math.abs(C.y - P.pos.y) > 2.2) continue;
        local(C, P.pos.x, P.pos.z, l);
        if (Math.abs(l.x) > HALF + 0.32 || Math.abs(l.z) > CAR_L / 2 + 0.3) continue;
        // Walking in at an open doorway: no key needed.
        if (tr.doorsOpen && tr.dwell > 0.8 && t - offT > 0.9 && DOORS.some((d) => Math.abs(l.z - d) < 0.66)) { const g = P.pos.y - C.y, into = -(P.vel.x * Math.cos(C.h) + P.vel.z * Math.sin(C.h)) * Math.sign(l.x); if (g > 0.35 && g < 1.4 && into > 0.4 && board(tr, 'walk')) return; }
        if (Math.abs(tr.speed) > 1.5 && P.pos.y < C.y + 0.35 && t - hitT > 1) { hitT = t; const safe = api.spare?.(tr); if (safe) { step(safe.x, safe.z, P.heading); G.events.emit('train:spared', { train: tr }); return; } G.combat?.damagePlayer?.(200, { by: null, kind: 'runover' }); }
        world(C, (l.x < 0 ? -1 : 1) * (HALF + 0.33), l.z, w); P.pos.x = w.x; P.pos.z = w.z;
      }
    }
  }

  // ---------- drawing ----------
  // A picture falls between two steps: the trains, and whoever rides in one, are shown that far along.
  function ease(a) { for (const tr of list) if (tr.d1 !== undefined) tr.d = tr.d0 + (tr.d1 - tr.d0) * a; }
  function rest() { for (const tr of list) if (tr.d1 !== undefined) tr.d = tr.d1; }
  const fig = { x: 0, y: 0, z: 0, h: 0 };
  function figure(a) {
    const b = aboard; if (!b || b.ox === undefined) return null; const dh = Math.atan2(Math.sin(P.heading - b.oh), Math.cos(P.heading - b.oh));
    fig.x = b.ox + (P.pos.x - b.ox) * a; fig.y = b.oy + (P.pos.y - b.oy) * a; fig.z = b.oz + (P.pos.z - b.oz) * a; fig.h = b.oh + dh * a; return fig;
  }
  function draw(night, lamp) {
    if (aboard && aboard.face !== null && P.character?.root) { coachAt(aboard.train, aboard.coach); P.character.root.rotation.set(0, -(C.h + aboard.face), 0); }
    coachesDrawn = 0;
    for (const id in sets) { const q = sets[id]; q.near.begin(); q.mid.begin(); q.far.begin(); q.cab.begin(); }
    pantos.begin(); close.setLamp(0.17 + 0.07 * clamp((G.time.night - 0.2) / 0.5, 0, 1));
    for (const tr of list) {
      const q = sets[tr.line];
      for (let c = 0; c < tr.cars; c++) {
        coachAt(tr, c);
        const d = Math.hypot(C.x - focus.cx, C.z - focus.cz), in_ = d < 30 || traffic.inView(C.x, C.z, 900, 14);
        if (!in_) continue;
        coachesDrawn++;
        const near = d < 60, full = d < 24 || (aboard && aboard.train === tr && Math.abs(aboard.coach - c) < 2), low = near && (full ? q.near : q.mid).add(C.x, C.y, C.z, C.h, 1, 1, 1, C.p) >= 0;
        if (!low) q.far.add(C.x, C.y, C.z, C.h, 1, 1, 1, C.p);
        if (c === 0 || c === tr.cars - 1) { const e = c === 0 ? 1 : -1, h = c === 0 ? C.h + Math.PI : C.h; world(C, 0, e * (L / 2 + 0.02), w); q.cab.add(w.x, C.y - e * (L / 2) * Math.sin(C.p), w.z, h, 1, 1, 1, c === 0 ? -C.p : C.p); }
        if (c % 4 === 1 && d < 420) pantos.add(C.x, C.y, C.z, C.h, 1, 1, 1, C.p);
        if (night) {
          if (!low) lamp(C.x, C.y + 2.14, C.z, C.h, 3.16, 0.9, L * 0.96, 0.95, 0.82, 0.55);
          const lead = tr.speed >= 0 ? tr.cars - 1 : 0;
          if (c === 0 || c === tr.cars - 1) { const e = c === 0 ? 1 : -1; for (const x of [-1.1, 1.1]) { world(C, x, e * (L / 2 + 0.46), w); if (c === lead) lamp(w.x, C.y + 1.78, w.z, C.h, 0.26, 0.26, 0.05, 4, 3.6, 2.6); else lamp(w.x, C.y + 1.78, w.z, C.h, 0.16, 0.16, 0.05, 2.4, 0.1, 0.05); } }
        }
      }
    }
    for (const id in sets) { const q = sets[id]; q.near.end(); q.mid.end(); q.far.end(); q.cab.end(); }
    pantos.end();
  }
  // Passengers: drawn by the crowd's one call, for the few coaches close enough to look into.
  function riders(crowd) {
    let n = 0;
    for (const tr of list) for (let c = 0; c < tr.cars && n < 170; c++) {
      coachAt(tr, c);
      if (Math.hypot(C.x - focus.cx, C.z - focus.cz) > 48 || !(Math.hypot(C.x - focus.cx, C.z - focus.cz) < 16 || traffic.inView(C.x, C.z, 60, 11))) continue;
      const mine = aboard && aboard.train === tr && aboard.coach === c;
      for (const r of tr.riders[(c * 3 + tr.track) % tr.riders.length]) {
        // The aisle of the player's coach stays clear, and so does the space round them: that is where the camera is.
        if (mine && ((r.pose !== POSE.sit && (Math.abs(r.x) < 0.75 || Math.abs(r.z - aboard.z0) < 3.6)) || Math.hypot(r.x - aboard.x, r.z - aboard.z) < (r.pose === POSE.sit ? 0.5 : 1.1) || (r.pose === POSE.sit && Math.hypot(r.x - aboard.x, r.z - aboard.z) < 1.6 && G.cameraSys?.trainView === 1))) continue;
        world(C, r.x, r.z, w);
        const sway = Math.sin(G.time.t * 2.1 + r.ph) * Math.min(0.02, Math.abs(tr.speed) * 0.002);
        crowd.add(w.x + sway, C.y + FLOOR + r.y - r.z * Math.sin(C.p), w.z, C.h + r.h, r.s, r.look, r.ph, 0, r.pose, 0);
        n++;
      }
    }
  }

  // People waiting on the platforms: they stand along the middle and thin out as a train fills.
  const waiting = [];
  for (const r of G.world.map.RAIL) {
    const isl = r.id === 'western' ? ISLANDS : [-9.2, 0, 9.2], q = G.rng.at('waiting', r.tracks, 3), put = (a, b, n, id) => { for (let i = 0; i < n; i++) { const p = along(r, q.range(a, b)), o = isl[(q.range(0, isl.length)) | 0] + q.range(-0.45, 0.45); waiting.push({ x: p.x + Math.cos(p.h) * o, z: p.z + Math.sin(p.h) * o, y: p.y + 1.05, h: p.h + q.range(-3.1, 3.1), look: makeLook(q), s: q.range(0.94, 1.05), ph: q.range(0, 6), pose: q.chance(0.25) ? POSE.talk : POSE.stand, id }); } };
    put(14, r.platform.to - 10, 60, r.station); for (const h of HALTS[r.id] || []) put(h.plat + 3, h.to - 8, 36, h.id);
  }
  function platformFolk(crowd) {
    let n = 0; if (G.world.interiors?.inside) return;
    for (const p of waiting) { const d = Math.hypot(p.x - focus.cx, p.z - focus.cz); if (d > 70 || n > 50 || Math.hypot(p.x - P.pos.x, p.z - P.pos.z) < 0.8 || !(d < 12 || traffic.inView(p.x, p.z, 80, 3))) continue; n++; crowd.add(p.x, p.y, p.z, p.h, p.s, p.look, p.ph, 0, p.pose, 0); }
  }

  build();
  for (const tr of list) { setState(tr, G.time.t); coachAt(tr, tr.cars >> 1); tr.x = C.x; tr.y = C.y; tr.z = C.z; tr.heading = C.h; }
  peds?.extras?.push(riders, platformFolk, (crowd) => G.metro?.riders?.(crowd, makeLook, POSE));
  const api = { list, due, hurry, hold, spare: null /* (train) → a place to put the player instead of killing them */, HALTS, DOORS, nearestBoardable, board, alight, coachAt, figure, FLOOR, get aboard() { return aboard; } };
  G.trains = api;
  return {
    update, draw, ease, rest, api,
    telemetry: () => ({ trains: list.length, trainHorns: horns, trainsAtPlatform: list.filter((q) => q.doorsOpen).length, coaches: coachesDrawn, aboard: aboard ? { train: aboard.train.id, state: aboard.train.state, coach: aboard.coach } : null }),
  };
}

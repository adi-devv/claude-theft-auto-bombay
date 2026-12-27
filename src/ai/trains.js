// Mumbai local trains that can be ridden: Churchgate and CST to the north edge of the map and
// back, on the tracks CITY publishes. Motion is a pure function of simulation time, so any URL
// shows the same trains. The doorways of a local never close: people board while it stands.
// Service (`G.trains`): { list, nearestBoardable(x, z, max = 3), board(train), alight(), aboard }.
// Owner: LIFE.
import * as THREE from 'three';
import { GeoBuilder, Instances, clamp, headingTo } from './util.js';
import { POSE, makeLook } from './crowd.js';

const CAR_L = 19.6, L = 18.9, FLOOR = 0.68, HALF = 1.6, DOORS = [-6.2, 0, 6.2], DOOR_W = 1.9;
const HEAD = 10, DWELL = 24, TURN = 10, ACC = 0.75, VMAX = 19; // m, s, s, m/s², m/s
const LIVERY = {
  western: { a: 0xf1efe8, b: 0x5b2c86, c: 0xc9b4dc, seat: 0x3f6f9a, name: 'Churchgate local', station: 'churchgate', cars: 10 },
  central: { a: 0xefe2be, b: 0x7c1d2a, c: 0xd9a441, seat: 0x7a5a34, name: 'CST local', station: 'cst', cars: 9 },
};
const DARK = 0x0d1114, STEEL = 0x9a9ea2, ROOF = 0x8d9194;

// The stretches of side wall between doorways.
const BAYS = (() => {
  const out = []; let z = -L / 2;
  for (const d of DOORS) { out.push([z, d - DOOR_W / 2]); z = d + DOOR_W / 2; }
  out.push([z, L / 2]);
  return out;
})();

function bogies(b) {
  b.box(2.5, 0.3, L * 0.97, 0, 0.49, 0, 0x2c2e30);
  for (const z of [-6.6, 6.6]) {
    b.box(2.2, 0.34, 3.0, 0, 0.36, z, 0x242628);
    for (const o of [-1.1, 1.1]) for (const x of [-0.8, 0.8]) b.cyl(0.42, 0.13, x, 0.36, z + o, 0x4a423c, { seg: 10 });
  }
  b.box(1.7, 0.42, 3.6, 0, 0.3, 0, 0x35383a); b.box(1.2, 0.36, 1.4, 0, 0.28, 3.1, 0x3f4245);
}

function roof(b, p) {
  b.box(3.2, 0.2, L, 0, 3.52, 0, p.b);
  b.box(3.14, 0.2, L, 0, 3.72, 0, ROOF, { tx: 0.86 }); b.box(2.7, 0.14, L, 0, 3.89, 0, ROOF, { tx: 0.7 });
  for (const z of [-7.6, -4.6, -1.5, 1.5, 4.6, 7.6]) b.box(0.62, 0.2, 0.8, 0, 4.02, z, 0x74787b, { tx: 0.8, tz: 0.8 });
}

// Close up: real openings, bars on the windows, benches, poles and hand-holds inside.
function nearCoach(p) {
  const b = new GeoBuilder();
  bogies(b); roof(b, p);
  b.box(3.18, 0.06, L, 0, FLOOR - 0.03, 0, 0x5d6063);
  b.box(3.0, 0.05, L, 0, 3.38, 0, 0xe4e4de);
  for (const x of [-0.75, 0.75]) b.box(0.16, 0.05, L * 0.9, x, 3.34, 0, 0xffffff);
  for (const s of [-1, 1]) {
    const x = s * (HALF - 0.035);
    for (const [z0, z1] of BAYS) {
      const w = z1 - z0, zc = (z0 + z1) / 2;
      b.box(0.07, 0.62, w, x, 0.95, zc, p.b);
      b.box(0.072, 0.09, w, x, 1.3, zc, p.c); b.box(0.07, 0.24, w, x, 1.46, zc, p.a);
      b.box(0.07, 0.72, w, x, 3.08, zc, p.a); b.box(0.074, 0.12, w, x, 2.9, zc, p.b);
      const n = Math.max(1, Math.round(w / 1.15));
      for (let i = 0; i <= n; i++) b.box(0.07, 1.16, 0.17, x, 2.15, clamp(z0 + (w * i) / n, z0 + 0.085, z1 - 0.085), p.a);
      for (const y of [1.78, 2.0, 2.22]) b.box(0.025, 0.025, w, x, y, zc, 0x55595c, { noBottom: true });
      b.box(0.03, 0.2, w, x, 2.62, zc, 0x6d8088); // the shutter, pushed up
    }
    for (const d of DOORS) {
      b.box(0.07, 0.3, DOOR_W, x, 3.29, d, p.a);
      b.box(0.1, 0.035, DOOR_W, x, FLOOR + 0.01, d, 0xd8b020);
      for (const o of [-1, 1]) { b.box(0.05, 2.0, 0.05, x - s * 0.06, 1.95, d + o * (DOOR_W / 2 - 0.04), STEEL); b.box(0.04, 1.96, 0.62, x - s * 0.1, 1.98, d + o * (DOOR_W / 2 + 0.3), 0xb9bdc0); }
      b.cyl(0.025, 2.65, s * 1.18, 2.02, d, STEEL, { axis: 'y', seg: 6 });
    }
    for (const x2 of [0.42, 0.62]) b.cyl(0.018, L * 0.94, s * x2, 2.86, 0, STEEL, { axis: 'z', seg: 5 });
    for (let z = -8.4; z <= 8.4; z += 0.7) b.box(0.03, 0.2, 0.11, s * 0.52, 2.74, z, 0xe8e4d6);
    // Benches facing each other across each window bay.
    for (const [z0, z1] of BAYS) if (z1 - z0 > 3) for (const [z, f] of [[z0 + 0.3, 1], [(z0 + z1) / 2 - 0.27, -1], [(z0 + z1) / 2 + 0.27, 1], [z1 - 0.3, -1]]) {
      b.box(0.98, 0.07, 0.46, s * 1.03, FLOOR + 0.43, z + f * 0.02, p.seat); b.box(0.98, 0.55, 0.05, s * 1.03, FLOOR + 0.74, z - f * 0.23, p.seat);
      b.box(0.05, 0.42, 0.4, s * 0.6, FLOOR + 0.21, z, 0x4b4f52);
    }
  }
  for (const e of [-1, 1]) { b.box(3.18, 2.8, 0.07, 0, 2.05, e * (L / 2 - 0.035), p.a); b.box(3.2, 0.62, 0.08, 0, 0.95, e * (L / 2 - 0.035), p.b); b.box(0.9, 2.0, 0.1, 0, 1.75, e * (L / 2 - 0.035), 0x54595c); }
  return b.build();
}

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

// Driving end, facing −z: raked nose, two windscreens, lamps, destination box, coupler.
function cab(p) {
  const b = new GeoBuilder();
  b.box(3.2, 0.72, 0.42, 0, 0.98, -0.2, p.b, { tz: 1 }); b.box(3.2, 2.2, 0.42, 0, 2.44, -0.16, p.a, { tz: 0.6, sz: 0.1, tx: 0.97 });
  for (const x of [-0.78, 0.78]) { b.box(1.22, 0.92, 0.06, x, 2.5, -0.36, DARK, { sz: 0.05 }); b.box(0.03, 0.7, 0.03, x + 0.2, 2.45, -0.42, 0x2a2a2a); }
  b.box(0.12, 1.0, 0.08, 0, 2.5, -0.36, p.a);
  b.box(3.0, 0.16, 0.05, 0, 1.52, -0.42, p.c);
  for (let i = 0; i < 9; i++) b.box(0.17, 0.42, 0.03, -1.36 + i * 0.34, 0.92, -0.425, 0xe8b818); // yellow visibility stripes
  b.box(1.5, 0.3, 0.06, 0, 3.24, -0.28, 0x141414); b.box(1.36, 0.2, 0.03, 0, 3.24, -0.32, 0xffa020);
  for (const x of [-1.1, 1.1]) { b.cyl(0.15, 0.08, x, 1.78, -0.4, 0xfff6dc, { axis: 'z', seg: 10 }); b.cyl(0.09, 0.08, x * 0.76, 1.78, -0.4, 0xc01810, { axis: 'z', seg: 8 }); }
  b.box(2.6, 0.5, 0.2, 0, 0.42, -0.1, 0x202224); b.box(0.34, 0.3, 0.5, 0, 0.42, -0.42, 0x3a3c3e);
  for (const x of [-0.95, 0.95]) b.cyl(0.18, 0.4, x, 0.5, -0.4, 0x505458, { axis: 'z', seg: 10 });
  return b.build();
}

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
  const sets = {};
  const setsFor = (id) => (sets[id] ??= { near: new Instances(G.scene, nearCoach(LIVERY[id]), mat, 12), far: new Instances(G.scene, farCoach(LIVERY[id]), mat, 60), cab: new Instances(G.scene, cab(LIVERY[id]), mat, 12) });
  const pantos = new Instances(G.scene, pantograph(), mat, 24);
  let aboard = null, hitT = -9, coachesDrawn = 0;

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
        const len = s[s.length - 1], run = Math.max(40, len - HEAD - lv.cars * CAR_L - 2), ramp = VMAX / ACC, full = VMAX * ramp < run;
        const T = full ? run / VMAX + ramp : 2 * Math.sqrt(run / ACC), cycle = DWELL + T + TURN + T, order = (i * 2) % use.length + (use.length % 2 === 0 && i >= use.length / 2 ? 1 : 0);
        const r = G.rng.at('riders', i, id === 'western' ? 1 : 2);
        list.push({
          id: `${id}-${i}`, line: id, name: lv.name, track: i, pts, s, len, run, T, cycle, phase: (order / use.length) * cycle + (id === 'western' ? 8 : 3), cars: lv.cars,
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
      for (const [z0, z1] of BAYS) if (z1 - z0 > 3) for (const [z, f] of [[z0 + 0.3, 1], [(z0 + z1) / 2 - 0.27, -1], [(z0 + z1) / 2 + 0.27, 1], [z1 - 0.3, -1]]) for (const x of [0.82, 1.28]) if (r.chance(0.62)) add(s * x, z - f * 0.02, f > 0 ? Math.PI : 0, POSE.sit, 0.45 - 0.78);
      for (const d of DOORS) for (const o of [-0.66, 0.66]) if (r.chance(0.6)) add(s * 1.3, d + o, s * (Math.PI / 2 + r.range(-0.35, 0.35)), r.chance(0.3) ? POSE.talk : POSE.stand);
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
    const c = (time + tr.phase) % tr.cycle, out = c - DWELL, back = out - tr.T - TURN;
    let v = 0;
    if (out < 0) { tr.d = 0; tr.state = 'platform'; tr.dwell = -out; }
    else if (out < tr.T) { [tr.d, v] = travel(out, tr.T, tr.run); tr.state = 'out'; tr.dwell = 0; }
    else if (back < 0) { tr.d = tr.run; tr.state = 'north'; tr.dwell = -back; }
    else { [tr.d, v] = travel(back, tr.T, tr.run); tr.d = tr.run - tr.d; v = -v; tr.state = 'in'; tr.dwell = 0; }
    tr.speed = v; // + northbound
    tr.eta = tr.state === 'platform' ? 0 : tr.cycle - c; // seconds until it stands at its terminus again
    tr.doorsOpen = tr.state === 'platform';
  }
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
      if (!tr.doorsOpen || tr.dwell < 0.8) continue;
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
  function board(tr) {
    if (aboard || P.mode !== 'foot') return false;
    if (typeof tr === 'string') tr = list.find((q) => q.id === tr);
    if (!tr) tr = nearestBoardable(P.pos.x, P.pos.z);
    if (!tr || !tr.doorsOpen) return false;
    nearestBoardable(P.pos.x, P.pos.z, 6);
    const d = tr.door || { coach: 1, side: 1, z: 0 };
    aboard = { train: tr, coach: d.coach, x: d.side * 0.92, z: d.z, h: d.side * (Math.PI / 2) }; // stands in the doorway, looking out
    P.mode = 'train'; P.train = tr; P.speed = 0; P.aiming = P.inCover = P.sprinting = false;
    P.character?.play?.('idle', { fade: 0.2 });
    carry();
    G.events.emit('train:boarded', { train: tr, line: tr.line, station: tr.station });
    return true;
  }
  function alight() {
    if (!aboard || !aboard.train.doorsOpen) return false;
    const { train, coach } = aboard;
    let dz = DOORS[0];
    for (const d of DOORS) if (Math.abs(d - aboard.z) < Math.abs(dz - aboard.z)) dz = d;
    coachAt(train, coach);
    for (const side of aboard.x < 0 ? [-1, 1] : [1, -1]) for (const out of [2.2, 2.35, 2.05]) { // whichever side has a platform
      world(C, side * out, dz, w);
      if (G.world.groundY(w.x, w.z) < C.y + 0.4 || G.world.colliders.blocked(w.x, w.z, 0.3)) continue;
      const h = C.h + side * (Math.PI / 2);
      leave();
      P.mode = 'foot';
      if (G.playerSys?.teleport) G.playerSys.teleport(w.x, w.z, h); else { P.pos.set(w.x, G.world.groundY(w.x, w.z), w.z); P.heading = h; }
      G.events.emit('train:alighted', { train, line: train.line, station: train.station });
      return true;
    }
    return false;
  }
  function leave() { aboard = null; P.train = null; }
  function carry() {
    const tr = aboard.train;
    coachAt(tr, aboard.coach); world(C, aboard.x, aboard.z, w);
    P.pos.set(w.x, C.y + FLOOR - aboard.z * Math.sin(C.p), w.z);
    P.heading = Math.atan2(Math.sin(C.h + aboard.h), Math.cos(C.h + aboard.h));
    P.vel.set(Math.sin(C.h) * tr.speed, 0, -Math.cos(C.h) * tr.speed);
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
    const t = G.time.t;
    for (const tr of list) {
      const was = tr.state;
      setState(tr, t);
      if (G.time.step > 2) { if (tr.state === 'platform' && tr.dwell < 2.5 && tr.dwell > 0.5) horn(tr); else if (tr.state === 'in' && tr.eta < 14 && tr.eta > 11) horn(tr); else if ((G.time.step + tr.track) % 15 === 0 && onTheLine(tr)) horn(tr, true); }
      coachAt(tr, tr.cars >> 1); tr.x = C.x; tr.y = C.y; tr.z = C.z; tr.heading = C.h;
      if (was !== tr.state && G.time.step > 2) {
        if (tr.state === 'platform') { coachAt(tr, 0); G.events.emit('train:arrived', { line: tr.line, x: C.x, z: C.z, train: tr, station: tr.station }); }
        else if (tr.state === 'out') G.events.emit('train:departed', { line: tr.line, train: tr, station: tr.station });
      }
    }
    if (aboard) { if (P.mode !== 'train') leave(); else carry(); return; }
    if (P.mode !== 'foot' || P.pos.y < -8) return;
    // The coaches are solid, and a moving one kills whoever is on the track.
    for (const tr of list) {
      if (Math.abs(tr.x - P.pos.x) > 230 || Math.abs(tr.z - P.pos.z) > 230) continue;
      for (let c = 0; c < tr.cars; c++) {
        coachAt(tr, c);
        if (Math.abs(C.x - P.pos.x) + Math.abs(C.z - P.pos.z) > 26 || Math.abs(C.y - P.pos.y) > 2.2) continue;
        local(C, P.pos.x, P.pos.z, l);
        if (Math.abs(l.x) > HALF + 0.32 || Math.abs(l.z) > CAR_L / 2 + 0.3) continue;
        if (Math.abs(tr.speed) > 1.5 && P.pos.y < C.y + 0.35 && t - hitT > 1) { hitT = t; G.combat?.damagePlayer?.(200, { by: null, kind: 'runover' }); }
        world(C, (l.x < 0 ? -1 : 1) * (HALF + 0.33), l.z, w); P.pos.x = w.x; P.pos.z = w.z;
      }
    }
  }

  // ---------- drawing ----------
  function draw(night, lamp) {
    coachesDrawn = 0;
    for (const id in sets) { const q = sets[id]; q.near.begin(); q.far.begin(); q.cab.begin(); }
    pantos.begin();
    for (const tr of list) {
      const q = sets[tr.line];
      for (let c = 0; c < tr.cars; c++) {
        coachAt(tr, c);
        const d = Math.hypot(C.x - focus.cx, C.z - focus.cz), in_ = d < 30 || traffic.inView(C.x, C.z, 900, 14);
        if (!in_) continue;
        coachesDrawn++;
        const near = d < 85, low = near && q.near.add(C.x, C.y, C.z, C.h, 1, 1, 1, C.p) >= 0;
        if (!low) q.far.add(C.x, C.y, C.z, C.h, 1, 1, 1, C.p);
        if (c === 0 || c === tr.cars - 1) { const e = c === 0 ? 1 : -1, h = c === 0 ? C.h + Math.PI : C.h; world(C, 0, e * (L / 2 + 0.02), w); q.cab.add(w.x, C.y - e * (L / 2) * Math.sin(C.p), w.z, h, 1, 1, 1, c === 0 ? -C.p : C.p); }
        if (c % 4 === 1 && d < 420) pantos.add(C.x, C.y, C.z, C.h, 1, 1, 1, C.p);
        if (night) {
          if (low) for (const x of [-0.75, 0.75]) { world(C, x, 0, w); lamp(w.x, C.y + 3.33, w.z, C.h, 0.2, 0.04, L * 0.9, 2.6, 2.5, 2.2); }
          else lamp(C.x, C.y + 2.14, C.z, C.h, 3.16, 0.9, L * 0.96, 0.95, 0.82, 0.55);
          const lead = tr.speed >= 0 ? tr.cars - 1 : 0;
          if (c === 0 || c === tr.cars - 1) { const e = c === 0 ? 1 : -1; for (const x of [-1.1, 1.1]) { world(C, x, e * (L / 2 + 0.46), w); if (c === lead) lamp(w.x, C.y + 1.78, w.z, C.h, 0.26, 0.26, 0.05, 4, 3.6, 2.6); else lamp(w.x, C.y + 1.78, w.z, C.h, 0.16, 0.16, 0.05, 2.4, 0.1, 0.05); } }
        }
      }
    }
    for (const id in sets) { const q = sets[id]; q.near.end(); q.far.end(); q.cab.end(); }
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
        if (mine && ((r.pose !== POSE.sit && (Math.abs(r.x) < 0.75 || Math.abs(r.z - aboard.z) < 3.6)) || Math.hypot(r.x - aboard.x, r.z - aboard.z) < 1.6)) continue;
        world(C, r.x, r.z, w);
        const sway = Math.sin(G.time.t * 2.1 + r.ph) * Math.min(0.02, Math.abs(tr.speed) * 0.002);
        crowd.add(w.x + sway, C.y + FLOOR + r.y - r.z * Math.sin(C.p), w.z, C.h + r.h, r.s, r.look, r.ph, 0, r.pose, 0);
        n++;
      }
    }
  }

  build();
  for (const tr of list) { setState(tr, G.time.t); coachAt(tr, tr.cars >> 1); tr.x = C.x; tr.y = C.y; tr.z = C.z; tr.heading = C.h; }
  peds?.extras?.push(riders);
  const api = { list, nearestBoardable, board, alight, coachAt, FLOOR, get aboard() { return aboard; } };
  G.trains = api;
  return {
    update, draw, api,
    telemetry: () => ({ trains: list.length, trainHorns: horns, trainsAtPlatform: list.filter((q) => q.doorsOpen).length, coaches: coachesDrawn, aboard: aboard ? { train: aboard.train.id, state: aboard.train.state, coach: aboard.coach } : null }),
  };
}

// Traffic. Every road user is an "agent" that follows lanes, junction paths, signals and
// reservations. Agents near the player drive a real Vehicle through vehicle.ctrl; the rest
// slide along the same paths and are drawn as instanced shapes, so the streets are full to
// the horizon while only G.vehicleCap vehicles (64; 28 if the vehicle area sets none) are simulated. Owner: LIFE.
import * as THREE from 'three';
import { STOP_GAP } from './nav.js';
import { DIMS, FarVehicles, learnTypes } from './bodies.js';
import { clamp, wrap, approach, headingTo, isPlayer, TAU } from './util.js';

const VIEW_FILL = 60; // vehicles put in clear view of the camera when a scene is first filled
const R_BODY = 135, R_OUT = 330, R_FAR = 560, R_SPAWN = 215; // avenues are populated out to R_FAR
const N_AHEAD = 13;

const CAR_COLORS = [0xe8e8e6, 0xe8e8e6, 0xc9ccd0, 0x8c9196, 0x3a3d42, 0x1a1b1e, 0x7a1518, 0x1f3c78, 0x5b4636, 0xb8a06a, 0x2f5d4a];
const FAST = (id) => id.startsWith('sports') || id.startsWith('super');
const SPORT_COLORS = [0xd01818, 0xf0b000, 0x1450d0, 0xf4f4f4];
const BIKE_COLORS = [0xa01818, 0x1c1c20, 0x1f3c78, 0xd0d0d0, 0x3c6b3c, 0xc07010];

export function createTraffic(G, nav, VS) {
  const { net, laneY } = nav;
  const rng = G.rng.stream('traffic');
  learnTypes(VS.types);
  const far = new FarVehicles(G);
  const agents = [];
  const lists = Array.from({ length: net.roads.length * 2 }, () => []); // agents per road and direction
  let nextId = 1, stepN = 0, density = G.params.traffic, populated = false, lastFx = 1e9, lastFz = 1e9;
  const stats = { spawned: 0, removed: 0, jamsResolved: 0, collisions: 0, playerHits: 0, redRuns: 0, overtakes: 0, laneChanges: 0, honks: 0, bailed: 0, panics: 0, backedOff: 0, reacquired: 0, filters: 0, pedYields: 0, maxStuckEver: 0 };
  // Where the population is centred (x, z) and what the viewer sees: eye (cx, cy, cz), direction, view width.
  const focus = { x: G.player.pos.x, z: G.player.pos.z, cx: 0, cy: 2.5, cz: 0, fx: 0, fz: -1, r: 1, tan: 1.1 };
  const parkedSlots = [];
  const loose = []; // vehicles we made and then let go of: abandoned, stolen, wrecked
  const P = {}, Q = {}, sp = {};
  const ax = new Float32Array(N_AHEAD), az = new Float32Array(N_AHEAD);
  const overlapping = new Set();

  const goNear = (d) => d;
  const hardCap = () => G.vehicleCap ?? 28; // set by VEHICLES
  const live = () => hardCap() - 1; // simulated vehicles kept around the player, one short of the cap

  // ---------- kept clear ----------
  // A mission may ask for a circle to stay empty: nothing is parked, sells or stops inside it, and
  // drivers go round it as they would round a broken-down car. Where it fills the road they roll
  // through one after the other, and whoever comes to a stand in it is taken away.
  const zones = new Map();
  function keepClear(id, x, z, r = 6) {
    const old = zones.get(id);
    if (old && old.r === r && Math.hypot(old.x - x, old.z - z) < 0.3) return old;
    const h = net.nearest(x, z, r + 16), zone = { id, x, z, r, road: h ? h.road : null, s: h ? h.s : 0, side: h ? h.side : 0, junction: !!net.nodeAt(x, z, r) };
    zones.set(id, zone);
    markSlots(); sweep(true);
    return zone;
  }
  function openUp(id) { if (zones.delete(id)) markSlots(); }
  function zoneAt(x, z, pad = 0) {
    for (const q of zones.values()) if ((q.x - x) ** 2 + (q.z - z) ** 2 < (q.r + pad) ** 2) return q;
    return null;
  }
  function markSlots() { for (const s of parkedSlots) s.zoned = !!zoneAt(s.x, s.z, 2.6); }
  function sweep(now) {
    for (const a of [...agents]) {
      if (a.role !== 'traffic' || a.dead) continue;
      const q = zoneAt(a.x, a.z, a.hx);
      if (!q) { a.zoneT = 0; continue; }
      a.zoneT = a.v < 0.8 ? a.zoneT + 0.2 : 0;
      if (now || a.zoneT > 1.6) { stats.cleared = (stats.cleared || 0) + 1; removeAgent(a); }
    }
    for (const s of parkedSlots) if (s.zoned && s.veh && s.veh !== G.player.vehicle && !s.veh.driver) { const v = s.veh; s.veh = null; VS.despawn(v); }
    for (const v of [...loose]) if (!v.driver && v !== G.player.vehicle && !v.ai.used && !v.tags.has('mission') && zoneAt(v.pos.x, v.pos.z, v.hx)) VS.despawn(v);
  }
  // Where a zone lies in the frame of a road leg.
  const ZC = { u: 0, y: 0 };
  function zoneCoords(q, leg) {
    if (q.road !== leg.road) return null;
    ZC.u = leg.dir > 0 ? q.s - leg.road.sA : leg.road.sB - q.s; ZC.y = leg.dir * q.side;
    return ZC;
  }
  function zoneInLane(a, leg, y, u0, u1) {
    for (const q of zones.values()) {
      const c = zoneCoords(q, leg);
      if (c && c.u + q.r > u0 && c.u - q.r < u1 && Math.abs(c.y - y) < q.r + a.hx) return true;
    }
    return false;
  }
  function wayRound(a, q) {
    const leg = a.legs[0], c = leg.road && !q.junction ? zoneCoords(q, leg) : null;
    if (!c) return false;
    for (let ln = 0; ln < leg.road.lanes; ln++) if (Math.abs(c.y - laneY(leg.road, ln)) > q.r + a.hx) return true;
    return false;
  }
  function lookZones(a) {
    a.gapZone = null;
    for (const q of zones.values()) {
      const d = Math.hypot(q.x - a.x, q.z - a.z);
      if (d > 60 + q.r || a.role !== 'traffic' || a.zoneOk === q.id) continue;
      if (d < q.r + a.hx) { a.zoneOk = q.id; continue; } // in it already: carry on out
      for (let du = a.hz; du < 58; du += 2.5) {
        locate(a, du, Q);
        if (Math.hypot(Q.x - q.x, Q.z - q.z) > q.r + a.hx) continue;
        if (a.stuckT > 3 || !wayRound(a, q)) { a.zoneOk = q.id; break; } // it fills the road: roll through without stopping
        const g = du - a.hz - 1.5;
        if (g < a.gap) { a.gap = Math.max(0.1, g); a.gapV = 0; a.gapVeh = null; a.gapAgent = null; a.gapPed = null; a.gapZone = q; }
        break;
      }
    }
  }
  // ---------- agents ----------
  const cruise = (type) => (type === 'bus' ? 0.75 : type === 'auto' ? 0.8 : FAST(type) ? 1.1 : type === 'van' ? 0.85 : 1);

  // Relative weights by type. The vehicle specs may carry their own (`spec.traffic`); the kind
  // of road and the hour then bend them.
  const BASE = { taxi: 24, auto: 22, scooter: 9, bike: 10, hatch: 11, sedan: 9, suv: 6, bus: 5, sports: 1.6, van: 3 };
  const mixes = new Map();
  const clock = () => G.time.clock ?? G.time.hours % 24;
  // Money: 2 on the sea front (Marine Drive, Nariman Point, the Taj, the Malabar Hill end), 0 in the bazaars, 1 elsewhere.
  const richness = (road) => {
    if (/^(md|np)/.test(road.id)) return 2;
    if (/^mk/.test(road.id) || road.kind === 'lane') return 0;
    const m = net.offsetPoint(road, road.length / 2, 0);
    return Math.hypot(m.x - 170, m.z - 560) < 130 || (m.x < -640 && m.z < -880) ? 2 : 1;
  };
  function mixFor(road) {
    const late = clock() < 5.5 || clock() >= 23.5, rich = road._rich ??= richness(road), dark = clock() >= 19 || clock() < 5.5, k = `${road.kind}|${road.lanes}|${late}|${rich}|${dark}`;
    let m = mixes.get(k);
    if (m) return m;
    m = [];
    let sum = 0;
    const types = VS.types || DIMS, given = Object.values(types).some((t) => t.traffic !== undefined);
    for (const id in types) {
      const t = types[id];
      if (t.water || id === 'police') continue;
      let w = given ? t.traffic || 0 : BASE[id] || 0;
      if (id === 'auto') w = Math.min(w, 3); // autos are here, but this is taxi country
      if (id === 'taxi') w *= 1.2;
      if (id === 'bus') w *= road.lanes < 2 ? 0 : late ? 0.3 : 1;
      if (road.kind === 'avenue') w *= id === 'auto' ? 0.6 : FAST(id) || id === 'suv' ? 1.8 : 1;
      if (road.kind === 'lane') w *= id === 'scooter' || id === 'bike' ? 1.5 : FAST(id) ? 0.3 : 1;
      if (FAST(id)) w *= rich === 2 ? (dark ? 3.8 : 1.8) : rich ? 1 : 0.25;
      if (late && id === 'taxi') w *= 1.6;
      if (w > 0) { sum += w; m.push([id, sum]); }
    }
    if (!m.length) m.push(['taxi', (sum = 1)]);
    m.sum = sum;
    mixes.set(k, m);
    return m;
  }
  function typeFor(road) {
    const m = mixFor(road), r = rng.next() * m.sum;
    for (const [id, w] of m) if (r < w) return id;
    return m[0][0];
  }

  function makeAgent(type, road, dir, lane, u, opts = {}) {
    const d = (VS.types && VS.types[type]) || DIMS[type] || DIMS.sedan;
    const hex = opts.color ?? (FAST(type) ? rng.pick(SPORT_COLORS) : type === 'bike' || type === 'scooter' ? rng.pick(BIKE_COLORS) : rng.pick(CAR_COLORS));
    const c = [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255].map((v) => Math.pow(v, 2.2));
    const a = {
      id: nextId++, type, hex, c, hz: d.length / 2, hx: d.width / 2, two: type === 'bike' || type === 'scooter',
      role: opts.role || 'traffic', siren: false, goal: opts.goal || null, trail: opts.trail || null, vip: opts.role === 'vip', // trail: the way a convoy's leader went (ai/convoy.js)
      legs: [{ road, dir, lane, path: null, len: road.sB - road.sA }], bound: opts.bound ?? -1, // sent out to a street that is short of traffic
     
      u, y: laneY(road, lane), res: 0, v: 0, a: 0, vt: 0,
      x: 0, z: 0, heading: 0, latErr: 0, lostT: 0, shuntT: 0, kEst: 0, lastH: 0,
      veh: null, grant: null, old: null, reqT: 0, grantT: 0, sig: 'green', why: 'free',
      n: nextId, lod: 1, near: [], behind: false, bumper: false, creeping: false, queued: false, pedWait: false, pedT: 0, waitSt: null, yieldTo: null, yBy: '', fullBy: '', yieldSiren: false,
      squeezeT: 0, skirtT: 0, edgeT: 0, goAt: 0, goD: goNear, pinT: 0, offT: 0, hitT: -9, revSteer: 0, boost: 0, direct: null, // every field up front: one hidden class, much faster
      benched: 0, politeT: 0, politeU: 0, shutT: -9, fear: '', fearT: 0, holdOff: -9, gapZone: null, zoneOk: null, zoneT: 0, close: true, keepT: 0, // put into a hole in the stream: not to be thinned out again before it has gone by
      askT: 0, askY: 0, sitT: 0, sitX: 0, sitZ: 0, redQ: false, // seconds spent on one spot other than for a red light
      gap: 999, gapV: 0, gapVeh: null, gapPed: null, gapAgent: null,
      f: opts.f ?? rng.range(0.84, 1.12), T: rng.range(0.75, 1.25), stuckT: 0, revT: 0, physT: 0,
      pass: null, honkT: 0, honkWait: rng.range(0.5, 3), panicT: 0, stopAt: null, haltT: 0, dead: false, creepT: 0, holdT: 0, laneT: rng.range(0, 2),
      topV: type === 'auto' ? 12.5 : (d.topSpeed || 30) * 0.85,
      dec: clamp((d.brake ?? 0.8) * 9, 2.8, 9), b: Math.min(3, (d.brake ?? 0.8) * 9 * 0.55), // hardest and comfortable braking of this type
    };
    if (a.trail && !a.trail.lead) a.trail.lead = a;
    onNewRoad(a, a.legs[0]);
    ensurePlan(a);
    locate(a, 0, P);
    a.x = P.x; a.z = P.z; a.heading = P.heading; a.lastH = P.heading;
    agents.push(a);
    stats.spawned++;
    return a;
  }

  function onNewRoad(a, leg) {
    a.stopAt = null;
    if (a.type === 'bus' && a.role === 'traffic') {
      const st = nav.stopFor(leg.road, leg.dir);
      if (st && rng.chance(0.5) && a.u < st.u - 30) a.stopAt = st.u;
    }
  }

  function release(a) {
    for (const p of [a.grant, a.old]) if (p) {
      const h = p.st.holders;
      for (let i = h.length - 1; i >= 0; i--) if (h[i].a === a) h.splice(i, 1);
    }
    a.grant = a.old = null;
    unwait(a);
  }
  function unwait(a) {
    if (!a.waitSt) return;
    const i = a.waitSt.waiters.indexOf(a);
    if (i >= 0) a.waitSt.waiters.splice(i, 1);
    a.waitSt = null;
  }

  function removeAgent(a, keepVehicle = false) {
    if (a.dead) return;
    a.dead = true;
    release(a);
    const i = agents.indexOf(a);
    if (i >= 0) agents.splice(i, 1);
    if (a.veh) {
      a.veh.ai.agent = null;
      if (!keepVehicle) VS.despawn(a.veh); else letGo(a.veh);
      a.veh = null;
    }
    stats.removed++;
  }
  function letGo(veh) {
    const c = veh.ctrl;
    if (veh.driver !== 'player') { c.throttle = 0; c.brake = 1; c.steer = 0; c.horn = false; c.siren = false; }
    if (!loose.includes(veh)) loose.push(veh);
    veh.ai.looseT = G.time.t;
  }

  // ---------- planning ----------
  // Four lanes that run into a single one carry less, or they only queue.
  const narrows = new Set(net.roads.filter((r) => r.lanes > 2 && [r.a, r.b].some((id) => net.nodes.get(id).links.every((l) => l.road === r || l.road.lanes === 1))));
  const congestion = new Float32Array(net.roads.length * 2);
  const scarce = [-1, -1]; // and those that have too little
  const glut = [-1, -1]; // the ways of the viewer's own street that have more than their share already
  function chooseExit(a, leg) {
    const node = nav.endNode(leg.road, leg.dir);
    let ex = net.exits(node.id, leg.road);
    if (narrows.has(leg.road) && a.role === 'traffic' && a.type !== 'bus' && node.links.length === 2 && node.kind !== 'roundabout') ex = [...ex, { road: leg.road, dir: -leg.dir, turn: 'back', angle: Math.PI }];
    if (a.goal) {
      let best = null, bc = Infinity;
      for (const e of ex) { const c = nav.costVia(e.road, e.dir, a.goal); if (c < bc) { bc = c; best = e; } }
      const back = nav.costVia(leg.road, -leg.dir, a.goal);
      if (back + 60 < bc) return { road: leg.road, dir: -leg.dir, turn: 'uturn', angle: Math.PI };
      return best;
    }
    if (a.bound >= 0) {
      const e = ex.find((q) => q.road.index * 2 + (q.dir > 0 ? 1 : 0) === a.bound);
      a.bound = -1;
      if (e && (a.type !== 'bus' || e.road.lanes > 1)) return e;
    }
    let sum = 0;
    const D0 = Math.hypot(node.x - focus.x, node.z - focus.z), out = a.role === 'traffic' && D0 > 120;
    for (const e of ex) {
      let w = e.road.lanes >= 3 ? 3 : e.road.lanes === 2 ? 2 : e.road.kind === 'lane' ? 0.45 : 0.9;
      const abs = Math.abs(e.angle);
      w *= nav.along(leg.road, e.road, e.angle) ? 2.4 : e.turn === 'straight' ? 2 : e.turn === 'right' && node.kind === 'signal' ? (leg.road.lanes > 2 ? 0.3 : 0.6) : e.turn === 'uturn' ? 0.02 : 1;
      if (abs > 2.1 && e.turn !== 'back') w *= 0.25; // very acute
      if (a.type === 'bus') w *= e.road.lanes < 2 ? 0.02 : abs > 1.9 ? 0.05 : 1;
      const way = e.road.index * 2 + (e.dir > 0 ? 1 : 0);
      if (congestion[way] > 0.5) w *= 0.12;
      if ((way === glut[0] || way === glut[1]) && node.kind !== 'roundabout') w *= 0.05;
      if (way === scarce[0] || way === scarce[1]) w *= 4;
      if (a.role === 'traffic' && aim[way] > 0 && node.kind !== 'roundabout' && T.chase < 3) { // (a circle fed all to one exit locks) // counting those already on their way there, or everybody makes for the same side street
        const n = mouth[way] + due[way] * 0.7, most = e.road.lanes * 2 < leg.road.lanes ? 1 : 3;
        w *= clamp((aim[way] + 0.5) / (n + 0.5), 0.12, most) ** 2 * clamp((mouth[way ^ 1] + 1) / (n + 1), 0.3, most) * (most > 1 ? 1 : 0.35); // and a side street cannot take what a big road brings
      }
      const far = nav.endNode(e.road, e.dir);
      if (out) w *= Math.hypot(far.x - focus.x, far.z - focus.z) < D0 ? 1.9 : 0.6; // the streets round the viewer are where the city is going
      if (far.kind === 'roundabout') {
        const st = nav.nodeState.get(far.id);
        w *= st.waiters.length > 2 ? 0.03 : st.waiters.length + st.holders.length > 4 ? 0.08 : 0.4;
        if (a.type === 'bus' && far.r < 20) w *= 0.3;
      }
      e.w = w; sum += w;
    }
    let r = rng.next() * sum;
    for (const e of ex) { r -= e.w; if (r <= 0) return e; }
    return ex[ex.length - 1];
  }

  const atCircle = (leg) => nav.endNode(leg.road, leg.dir).kind === 'roundabout';
  function ensurePlan(a) {
    while (a.legs.length < 3) {
      const leg = a.legs[a.legs.length - 1];
      let e = null;
      if (a.trail) { const k = leg.road.index * 2 + (leg.dir > 0 ? 1 : 0), w = a.trail.way; if (a.trail.lead === a || !w.has(k)) w.set(k, chooseExit(a, leg)); e = w.get(k); } else e = chooseExit(a, leg);
      const n = leg.road.lanes, m = e.road.lanes;
      const on = nav.along(leg.road, e.road, e.angle);
      const want = on ? (a.type === 'bus' ? 0 : Math.min(leg.lane, m - 1)) : a.type === 'bus' && e.turn === 'straight' ? 0
        : e.turn === 'left' ? 0
        : e.turn === 'back' && n > 3 && !atCircle(leg) ? Math.max(leg.lane, n - 2) // two lanes turn back side by side: one alone cannot clear what four bring
        : e.turn === 'right' || e.turn === 'uturn' || e.turn === 'back' ? n - 1 : n >= 3 ? Math.min(leg.lane, n - 2) : leg.lane;
      const fl = want;
      const tl = on ? Math.min(fl, m - 1) : e.turn === 'back' ? (n > 3 && !atCircle(leg) ? fl - (n - 2) : 0) : e.turn === 'left' || e.turn === 'straight' ? Math.min(fl, m - 1) : Math.max(0, m - 1 - (n - 1 - fl));
      leg.want = want;
      if (leg !== a.legs[0]) { leg.lane = Math.min(leg.lane, n - 1); }
      const p = nav.path(leg.road, leg.dir, fl, e.road, e.dir, tl);
      a.legs.push({ road: null, dir: 0, lane: 0, path: p, len: p.len }, { road: e.road, dir: e.dir, lane: tl, path: null, len: e.road.sB - e.road.sA, want: tl });
    }
  }
  function replan(a) {
    if (!a.legs[0].road || a.grant || nav.endNode(a.legs[0].road, a.legs[0].dir).kind === 'roundabout') return;
    a.legs.length = 1;
    ensurePlan(a);
  }
  // Use the lane we are actually in for the coming junction.
  function fixPath(a) {
    const l = a.legs[0], n = a.legs[1];
    if (!l.road || n.path.fl === l.lane) return;
    if (n.path.from === n.path.to && !n.path.ring && l.road.lanes > 3 && l.lane >= l.road.lanes - 2) { // either of the two inner lanes will do to turn back
      const p = nav.path(l.road, l.dir, l.lane, l.road, -l.dir, l.lane - (l.road.lanes - 2));
      n.path = p; n.len = p.len; a.legs[2].lane = p.tl;
      return;
    }
    // Never got across to the lane for that turn: go on the way this lane goes, instead of cutting across everybody at the line.
    if (a.role === 'traffic' && !n.path.ring && ((n.path.right && l.lane < l.road.lanes - 1) || (n.path.left && l.lane > 0))) {
      const m = missedTurn(a, l);
      if (m) {
        take(a, l, m);
        return;
      }
    }
    // Going straight on, keep to the same lane over the junction: weaving across it makes every lane wait for every other.
    const e = a.legs[2], tl = !n.path.ring && !n.path.right && !n.path.left ? Math.min(l.lane, e.road.lanes - 1) : n.path.tl;
    const p = nav.path(l.road, l.dir, l.lane, n.path.to, n.path.td, tl);
    n.path = p; n.len = p.len; e.lane = tl;
  }

  function missedTurn(a, l) {
    let best = null, bw = 9;
    for (const e of net.exits(nav.endNode(l.road, l.dir).id, l.road)) {
      if (e.turn === 'uturn' || (a.type === 'bus' && e.road.lanes < 2)) continue;
      const p = nav.path(l.road, l.dir, l.lane, e.road, e.dir, Math.min(l.lane, e.road.lanes - 1));
      if ((p.right && l.lane < l.road.lanes - 1) || (p.left && l.lane > 0)) continue;
      if (Math.abs(e.angle) < bw) { bw = Math.abs(e.angle); best = p; }
    }
    return best;
  }

  // ---------- geometry along the plan ----------
  function locate(a, du, out) {
    let k = 0, u = a.u + du;
    while (k < a.legs.length - 1 && u > a.legs[k].len) { u -= a.legs[k].len; k++; }
    const leg = a.legs[k];
    if (leg.road) {
      const r = leg.road, y = k === 0 ? a.y : laneY(r, leg.lane);
      const s = leg.dir > 0 ? r.sA + u : r.sB - u;
      net.offsetPoint(r, clamp(s, 0, r.length), leg.dir * y, out);
      if (leg.dir < 0) out.heading = wrap(out.heading + Math.PI);
    } else {
      nav.samplePath(leg.path, u, out);
      const off = k === 0 ? a.res : (a.legs[0].road ? a.y - laneY(a.legs[0].road, leg.path.fl) : 0) * Math.max(0, 1 - u / 12);
      if (off) { out.x += Math.cos(out.heading) * off; out.z += Math.sin(out.heading) * off; }
    }
    out.k = k;
    return out;
  }

  function advanceLegs(a) {
    while (a.u > a.legs[0].len && a.legs.length > 1) {
      const prev = a.legs.shift();
      a.u -= prev.len;
      const cur = a.legs[0];
      if (cur.path) {
        a.res = prev.road ? a.y - laneY(prev.road, cur.path.fl) : 0;
        a.pass = null;
        a.why = 'free';
        if (!a.grant) { // crossed the line without a reservation (pushed, or panicking)
          cur.path.st.holders.push({ a, path: cur.path }); a.grant = cur.path;
          if (a.sig === 'red' && !a.siren && !a.vip && a.panicT <= 0) stats.redRuns++;
        }
        unwait(a);
        if (a.old && a.old !== a.grant) dropHolder(a, a.old);
        a.old = a.grant; a.grant = null;
      } else {
        a.y = laneY(cur.road, cur.lane) + a.res;
        a.res = 0;
        onNewRoad(a, cur);
      }
      ensurePlan(a);
    }
  }
  function dropHolder(a, p) {
    const h = p.st.holders;
    for (let i = h.length - 1; i >= 0; i--) if (h[i].a === a && h[i].path === p) h.splice(i, 1);
    if (a.old === p) a.old = null;
  }

  // ---------- junction right of way ----------
  // Turning right at a light: gaps in the oncoming stream while it is green, and the last seconds of the green belong to those who found none.
  const RIGHT_S = 6;
  const lateGreen = (p, now) => net.signal(p.node.id, p.from, now + RIGHT_S) !== 'green';
  const mustFilter = (p, now, a) => p.right && a.stuckT < 4 && p.node.kind === 'signal' && p.node.links.length > 2 && !lateGreen(p, now);
  // Drivers who have waited long enough claim a junction in turn: nobody whose way crosses
  // theirs is let in after that, so the box empties and they go.
  function claimed(st, a, p) {
    const q = st.claims || (st.claims = []);
    for (let i = q.length - 1; i >= 0; i--) {
      const c = q[i];
      if (c.dead || c.grant || c.pedWait || c.sig === 'red' || c.stuckT < 0.6 || G.time.t - c.shutT < 1.5 || c.legs[1]?.path?.st !== st || mustFilter(c.legs[1].path, G.time.t, c)) q.splice(i, 1);
    }
    if (q.length < 5 && a.stuckT > 1.6 && a.v < 0.6 && !a.pedWait && !q.includes(a) && !mustFilter(p, G.time.t, a)) q.push(a);
    for (const c of q) { if (c === a) break; if (nav.conflicts(c.legs[1].path, p)) { a.yieldTo = c; return true; } } // only those who asked first
    return false;
  }
  // Is this holder's body on the ground its way shares with p? Nobody drives into the side of a car that has stopped there.
  function standsAcross(h, p) {
    if (h.a.legs[0].path !== h.path) return false;
    const g = nav.shared(h.path, p);
    return !!g && h.a.u + h.a.hz > g.from - 1.5 && h.a.u - h.a.hz < g.to + 1.5;
  }
  // Two ways that cross are still fine if one is through the shared ground before the other gets there.
  function missEachOther(a, p, dist, b, q) {
    let g = nav.shared(p, q);
    if (!g) return true;
    const aIn = Math.max(0, dist) + STOP_GAP + g.from - 1.2, aOut = Math.max(0, dist) + STOP_GAP + g.to + a.hz * 2 + 1.2, v = a.v;
    g = nav.shared(q, p);
    const bu = b.legs[0].path === q ? b.u : b.u - b.legs[0].len, bIn = g.from - 1.2 - bu - b.hz, bOut = g.to + 1.2 - bu + b.hz;
    if (b.stuckT < 0.5 && b.v > 1.5 && bOut / Math.min(q.vmax, b.v + 1) + 0.5 < (Math.sqrt(v * v + 5 * aIn) - v) / 2.5) return true;
    const tOut = Math.max(aOut / Math.max(4, p.vmax), (Math.sqrt(v * v + 3.4 * aOut) - v) / 1.7);
    return bIn > 0 && tOut + 1.1 < bIn / Math.max(b.v + 0.5, q.vmax);
  }
  // Whoever has stood at a line longest, past all patience: everybody whose way would cross theirs holds back until they are through.
  // Somebody whose own way in is shut (a person at the bumper, a car standing across it) cannot take the turn:
  // the rest go on meanwhile, or one blocked taxi holds up the whole junction.
  const shutIn = (w) => (w.gapPed ? w.gap < 3 : !!w.gapAgent && w.gap < 6 && w.gapAgent.v < 0.5 && w.gapAgent.stuckT > 1.5) || (w.yBy === 'ring' && !!w.yieldTo && !w.yieldTo.dead && w.yieldTo.v < 0.5 && w.yieldTo.stuckT > 1.5);
  function longest(st, now) {
    let best = null;
    for (const w of st.waiters) {
      if (shutIn(w)) continue;
      if (w.dead || w.stuckT < 2 || w.pedWait || w.grant || w.sig === 'red' || w.benched > now || now - w.shutT < 1.5 /* no room where they are going: nobody waits for them */ || w.legs[1]?.path?.st !== st || mustFilter(w.legs[1].path, now, w)) continue;
      if (!best || w.stuckT > best.stuckT + 0.2 || (w.stuckT > best.stuckT - 0.2 && w.id < best.id)) best = w; // the waits are counted one after another within a step: near enough equal is equal, or two of them wave each other on for ever
    }
    return best;
  }
  // Does this way round the circle pass the place where w comes in? If not, both can go.
  const across = (p, w) => ((w.a0 - p.a0) % TAU + TAU) % TAU < ((p.a1 - p.a0) % TAU + TAU) % TAU;
  // Nearly as many on the circle as it takes: the next place is for whoever has waited longest.
  function filling(st, node) {
    let n = 0;
    for (const h of st.holders) if (h.a.legs[0].path === h.path) n++;
    return n >= Math.max(4, Math.floor((TAU * (node.r - 3.75)) / 15)) - 1;
  }
  function tryGrant(a, dist) {
    fixPath(a);
    const p = a.legs[1].path, st = p.st, node = p.node, now = G.time.t;
    a.sig = node.kind === 'signal' ? net.signal(node.id, p.from, now) : 'green';
    const wild = a.siren || a.vip || a.panicT > 0 || (T.chase >= 3 && a.yieldSiren); // a queue with sirens behind it clears the junction, red or not (still giving way to whoever is in it)
    if (a.sig === 'red' && p.left && p.fl === 0 && !wild && dist < 5) a.sig = 'left'; // free left: a red is a give-way for those turning left
    if (!wild) {
      if (a.sig === 'red') { a.why = 'red'; a.reqT = now; return false; }
      if (a.sig === 'amber' && dist > (a.v * a.v) / (2 * a.b)) { a.why = 'red'; a.reqT = now; return false; }
    }
    if (a.why !== 'yield' && a.why !== 'full') { a.reqT = now; }
    if (a.benched > now && !a.siren && !a.vip) { a.why = 'yield'; a.yBy = 'benched'; return false; }
    const unseen = !a.veh && a.stuckT > 4 && a.role === 'traffic' && !visible(a.x, a.z, 20); // off in the distance behind the viewer: just get on with it
    if (!a.waitSt) { a.waitSt = st; st.waiters.push(a); }
    const push = a.pushT > now && !p.ring && a.why !== 'full' && dist < 8 && !st.holders.some((h) => h.a !== a && nav.conflicts(h.path, p) && (standsAcross(h, p) || (h.a.legs[0].path === h.path ? !nav.cleared(h.path, p, h.a.u - h.a.hz) : h.a.v > 4)));
    if (!a.siren && !a.vip && !unseen && !push) {
      const filter = mustFilter(p, now, a);
      if (!p.ring && !p.right && node.kind === 'signal' && a.panicT <= 0 && dist > (a.v * a.v) / (2 * a.b) && lateGreen(p, now)) for (const w of st.waiters) {
        const wp = w.legs[1]?.path;
        if (w !== a && !w.dead && wp?.right && wp.st === st && w.sig !== 'red' && w.stuckT > 1.5 && !w.pedWait && now - w.shutT > 1.5 && w.legs[0].road !== p.from && nav.conflicts(wp, p)) { a.why = 'yield'; a.yBy = 'filter'; a.yieldTo = w; return false; }
      }
      const long = longest(st, now), turn = long === a;
      if (long && !turn && (p.ring ? long.stuckT > 2.4 && (across(p, long.legs[1].path) || filling(st, node)) : nav.conflicts(long.legs[1].path, p)) && !(long.legs[0].road === p.from && a.u > long.u)) { a.why = 'yield'; a.yBy = 'patience'; a.yieldTo = long; return false; }
      if (turn) for (const h of [...st.holders]) { // everybody still on the way in who can comfortably stop does so, not just the first of them
        const b = h.a, hl = b.legs[0];
        if (b === a || !hl.road || h.path !== b.grant || b.siren || b.panicT > 0 || (hl.road === p.from && b.u > a.u) || (p.ring ? a.stuckT <= 2.4 || !across(h.path, p) : !nav.conflicts(h.path, p))) continue;
        if (hl.len - b.u - b.hz - STOP_GAP > (b.v * b.v) / (1.6 * b.b) + 1.5) { dropHolder(b, h.path); b.grant = null; b.why = 'yield'; b.reqT = now; }
      }
      if (!p.ring && !turn && claimed(st, a, p)) { a.why = 'yield'; a.yBy = 'claim'; return false; }
      const mine = turn || (!!st.claims && st.claims.includes(a));
      if (p.ring) {
        const R = node.r - 3.75, wait = now - a.reqT; // the longer the wait, the smaller the gap a driver accepts
        const look = clamp((a.v * 1.2 + 9) / R, 0.35, 1.7) * clamp(1.15 - wait / 8, 0.38, 1);
        if (dist > 7) { a.why = 'yield'; a.yBy = 'far'; return false; } // decide at the line, not from afar
        let inRing = 0;
        for (const h of st.holders) if (h.a.legs[0].path === h.path) inRing++;
        const most = Math.max(4, Math.floor((TAU * R) / 15));
        if (!turn && inRing >= most + (a.stuckT > 3.8 ? 9 : a.stuckT > 3 ? 3 : a.stuckT > 1.5 ? 1 : 0)) { a.why = 'full'; a.fullBy = 'ring'; return false; }
        if (!turn) for (const w of st.waiters) { // whoever has stood at a line longest goes next: nobody joins across their bows, nor takes the last place
          if (w === a || w.dead || w.pedWait || w.stuckT < 2 || w.stuckT < a.stuckT + 0.7 || w.v > 1 || !w.legs[1]?.path?.ring || w.legs[1].path.st !== st || (w.legs[0].road === p.from && w.legs[0].lane === a.legs[0].lane)) continue;
          const to = ((w.legs[1].path.a0 - p.a0) % TAU + TAU) % TAU, arc = ((p.a1 - p.a0) % TAU + TAU) % TAU;
          if (to < arc || inRing >= most - 1) { a.why = 'yield'; a.yBy = 'turn'; return false; }
        }
        let held1 = false; // look at all of them before giving up: each one that can lets us in
        for (const h of [...st.holders]) {
          if (h.a === a || (h.path.from === p.from && h.path.fd === p.fd && h.path.fl === p.fl)) continue;
          const inside = h.a.legs[0].path === h.path;
          if (!inside && h.a.legs[0].road !== h.path.from) continue; // already leaving
          const th = inside ? headingTo(h.a.x - node.x, h.a.z - node.z) : h.path.a0;
          const behind = ((p.a0 + 0.25 - th) % TAU + TAU) % TAU;
          const remains = ((h.path.a1 - th) % TAU + TAU) % TAU;
          const must = (h.a.hz + a.hz + 1.2 + h.a.v * (a.stuckT > 3.5 ? 0.15 : a.stuckT > 2 ? 0.35 : 0.7) - (h.a.politeT > now && h.a.v < 1.5 ? 0.6 : 0)) / R; // however long the wait, never into somebody's side
          const waited = inside && h.a.stuckT > Math.max(3, a.stuckT); // somebody has stood on the circle longer than we have at its edge: they go first, or nobody ever gets off it
          if (inside && turn && a.stuckT > 2 && !waited && !h.a.siren && remains > behind) { // somebody going round lets them in: stops short of the way in if there is room to, or else gets on past it
            const room = behind * R - (h.a.hz + a.hz + 1.8);
            if (room < 14 && (h.a.politeT > now ? room > -1 : room > (h.a.v * h.a.v) / (2 * h.a.b) + 0.5)) { h.a.politeT = now + 0.5; h.a.politeU = h.a.u + room; }
          }
          const held = inside && h.a.politeT > now; // already pulling up for us
          if (behind < ((h.a.stuckT < 3 || waited) && !held ? Math.max(look, must) : must) && remains > behind - (a.stuckT > 2.4 ? 0.05 : 0.35)) {

            const hl = h.a.legs[0]; // has not joined yet and can still stop: the one who has waited goes first
            if (!inside && a.stuckT > 3 && h.a.stuckT < Math.min(2.5, a.stuckT - 1) && !h.a.siren && h.a.panicT <= 0 && h.path === h.a.grant && hl.len - h.a.u - h.a.hz - STOP_GAP > (h.a.v < 1.5 ? -1.5 : (h.a.v * h.a.v) / (1.6 * h.a.b) + 1)) { dropHolder(h.a, h.path); h.a.grant = null; h.a.why = 'yield'; h.a.reqT = now; continue; } held1 = true; a.yieldTo = h.a; }
        }
        if (held1) { a.why = 'yield'; a.yBy = 'ring'; return false; }
      } else {
        if (p.right && dist > 6) { a.why = 'yield'; a.yBy = 'far'; return false; } // right turns wait at the line for a gap
        for (const h of [...st.holders]) {
          if (h.a === a || !nav.conflicts(h.path, p)) continue;
          if (h.a.stuckT > 12 && !standsAcross(h, p)) continue; // stuck, but not on the ground we need
          if (h.a.legs[0].path === h.path && nav.cleared(h.path, p, h.a.u - h.a.hz)) continue;
          if (h.a.legs[0].road && h.a.old === h.path) continue; // out the other side
          if (!p.ring && missEachOther(a, p, dist, h.a, h.path)) continue;
          // Bound for the same lane and well ahead: fall in behind instead of waiting for the box to empty.
          if (h.a.legs[0].path === h.path && h.path.to === p.to && h.path.td === p.td && h.path.tl === p.tl && p.len - (h.path.len - h.a.u) > h.a.hz + a.hz + 6) continue;
          const hl = h.a.legs[0]; // still far enough up its road for us to be through first
          if (hl.road && h.path === h.a.legs[1]?.path && !h.a.siren && (hl.len - h.a.u - h.a.hz) / Math.max(4, h.a.v) > (p.len + a.hz * 2) / 5.5 + 1.8) continue;
          // Waited long enough: whoever can still stop comfortably has to let us go.
          if (hl.road && !filter && (a.stuckT > 2 || mine) && h.path === h.a.grant && !h.a.siren && h.a.panicT <= 0 && hl.len - h.a.u - h.a.hz - STOP_GAP > (h.a.v < 2.5 && a.stuckT > (turn ? 2.5 : 3.5) ? -1 : (h.a.v * h.a.v) / (1.6 * h.a.b) + 2.5)) {
            dropHolder(h.a, h.path); h.a.grant = null; h.a.why = 'yield'; h.a.reqT = now; continue;
          }
          a.yieldTo = h.a; a.yBy = 'held';
          a.why = 'yield'; return false;
        }
        if (!mine) for (const w of st.waiters) { // someone who has waited much longer goes first
          if (w === a || w.dead || w.pedWait || !w.legs[1]?.path || w.legs[1].path.st !== st || w.sig === 'red' || w.why !== 'yield' || w.v > 1.2 || mustFilter(w.legs[1].path, now, w)) continue;
          if ((a.stuckT < 3 ? w.reqT < a.reqT - 1.5 : w.stuckT > a.stuckT) && nav.conflicts(w.legs[1].path, p)) { a.why = 'yield'; a.yBy = 'waiter'; a.yieldTo = w; return false; }
        }
      }
      // Do not enter unless there is room to leave.
      const ex = a.legs[2], list = lists[ex.road.index * 2 + (ex.dir > 0 ? 1 : 0)], y = laneY(ex.road, ex.lane);
      let room = 60;
      if (ex.len < 150) { let used = 0; for (const b of list) if (Math.abs(b.y - y) < 1.8) used += b.hz * 2 + 2.2; if (used) room = Math.min(room, ex.len - 6 - used); }
      for (const b of list) if (Math.abs(b.y - y) < 1.8 && b.v < 2.5) room = Math.min(room, b.u - b.hz);
      for (const h of st.holders) if (h.a !== a && h.path.to === p.to && h.path.td === p.td && h.path.tl === p.tl) room -= h.a.hz * 2 + 2;
      if (room < a.hz * 2 + 1.5) { a.why = 'full'; a.fullBy = 'exit ' + ex.road.id; a.shutT = now; return false; }
    }
    st.holders.push({ a, path: p });
    a.grant = p; a.grantT = now; a.why = 'free'; if (st.claims) { const i = st.claims.indexOf(a); if (i >= 0) st.claims.splice(i, 1); }
    unwait(a);
    return true;
  }

  // Two bodies each in the other's way: whoever is already in the junction moves first, then the older.
  // Two drivers each in the other's way: which of them goes. On a circle, the one further round it.
  const first = (a, b) => { const j = !a.legs[0].road, k = !b.legs[0].road, p = a.legs[0].path, q = b.legs[0].path; if (p?.ring && q?.ring && p.st === q.st) { const n = p.node, d = wrap(headingTo(a.x - n.x, a.z - n.z) - headingTo(b.x - n.x, b.z - n.z)); if (Math.abs(d) > 0.01) return d > 0; } return j !== k ? j : a.id < b.id; };

  // Side by side on the same circle: settled at once and for as long as it lasts, not only once they have stood a while.
  const abreast = (a, b) => { const p = a.legs[0].path, q = b.legs[0].path; return !!p?.ring && !!q?.ring && p.st === q.st && b.gapAgent === a; };

  // ---------- perception ----------
  // Agents ahead on the same lane and path. Works for bodies and for distant agents alike.
  function lookAlong(a) {
    let gap = 999, gv = 0, who = null, off = 0;
    for (let k = 0; k < Math.min(3, a.legs.length) && off - a.u < 70; k++) {
      const leg = a.legs[k];
      if (leg.road) {
        const y = k === 0 ? a.y : laneY(leg.road, leg.lane), list = lists[leg.road.index * 2 + (leg.dir > 0 ? 1 : 0)];
        for (const b of list) {
          if (b === a || (k === 0 && b.u <= a.u)) continue;
          const g = off + b.u - a.u - a.hz - b.hz;
          if (Math.abs(b.y - y) > a.hx + b.hx + (a.two ? 0.12 : 0.28)) { // not in our way, unless they have been trying to pull out into it: let one in
            const wy = b.pass && !b.pass.filter ? b.pass.y : b.askT > G.time.t ? b.askY : null;
            if (wy === null || (b.stuckT < 2.5 && b.sitT < (b.behind ? 1.5 : 5) && !(b.merge > G.time.t && (b.id + a.id) % 2)) || g < (b.sitT > 5 ? 0.5 + (a.v * a.v) / 7 : b.pass ? 2.5 + a.v * 0.8 : 1 + (a.v * a.v) / (2 * a.b)) || g > (b.behind || b.sitT > 5 ? 48 : 30) || Math.abs(wy - y) >= a.hx + b.hx) continue;
          }
          if (g < -0.3 && a.creepT > 0 && first(a, b)) continue; // side by side, not in front
          if (g < gap) { gap = g; gv = b.v; who = b; }
        }
      } else {
        const st = leg.path.st;
        for (const h of st.holders) {
          const b = h.a;
          if (b === a || b.legs[0].path !== h.path) continue;
          if (h.path === leg.path) {
            if (k === 0 && b.u <= a.u) continue;
            const g = off + b.u - a.u - a.hz - b.hz;
            if (g < gap) { gap = g; gv = b.v; who = b; }
          } else if (leg.path.ring || (h.path.from === leg.path.from && h.path.fl === leg.path.fl) || (h.path.to === leg.path.to && h.path.td === leg.path.td)) {
            for (let d = 4 + a.hz; d < 18 + a.hz; d += 3.5) {
              const uu = a.u - off + d;
              if (uu < 0 || uu > leg.len) continue;
              nav.samplePath(leg.path, uu, Q);
              const dx = b.x - Q.x, dz = b.z - Q.z;
              if (dx * dx + dz * dz < 5.5 && Math.cos(b.heading - Q.heading) > -0.2) {
                const g = d - a.hz - b.hz;
                if (abreast(a, b) && first(a, b)) break; // side by side, each waiting for the other
                if (g < gap) { gap = g; gv = b.v; who = b; }
                break;
              }
            }
          }
        }
      }
      off += leg.len;
    }
    a.gap = gap; a.gapV = gv; a.gapAgent = who; a.gapVeh = who ? who.veh : null; a.gapPed = null;
  }

  // The swept corridor ahead of a body, against every real vehicle and everyone on foot.
  function lookCorridor(a) {
    a.creeping = false;
    const v = a.veh, look = clamp(a.v * 3 + 9, 12, 60) + a.hz, ds = look / (N_AHEAD - 1);
    for (let i = 0; i < N_AHEAD; i++) { locate(a, i * ds, Q); ax[i] = Q.x; az[i] = Q.z; }
    // Anchor the first samples on the real body so a displaced car still sees what it will hit.
    ax[0] = v.pos.x; az[0] = v.pos.z;
    const fwX = Math.sin(v.heading), fwZ = -Math.cos(v.heading);
    let bx0 = 1e9, bx1 = -1e9, bz0 = 1e9, bz1 = -1e9; for (let i = 0; i < N_AHEAD; i++) { const x = ax[i], z = az[i]; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (z < bz0) bz0 = z; if (z > bz1) bz1 = z; }
    const test = (x, z, r, margin) => { // → distance along the corridor, or −1
      const lim = a.hx + r + margin;
      if (x < bx0 - lim || x > bx1 + lim || z < bz0 - lim || z > bz1 + lim) return -1; // beside the whole corridor
      for (let i = 0; i < N_AHEAD - 1; i++) {
        const dx = ax[i + 1] - ax[i], dz = az[i + 1] - az[i], L2 = dx * dx + dz * dz || 1;
        let t = ((x - ax[i]) * dx + (z - az[i]) * dz) / L2;
        if (t < 0 || t > 1) { if (i > 0 && t < 0 && t > -0.3) t = 0; else continue; }
        const ex = x - ax[i] - dx * t, ez = z - az[i] - dz * t;
        if (ex * ex + ez * ez < lim * lim) { const L = Math.sqrt(L2); test.tx = dx / L; test.tz = dz / L; return i * ds + t * ds; }
      }
      return -1;
    };
    for (const o of G.vehicles) {
      if (o === v) continue;
      const dx = o.pos.x - v.pos.x, dz = o.pos.z - v.pos.z, rr = look + o.radius;
      if (dx * dx + dz * dz > rr * rr || dx * fwX + dz * fwZ < -a.hz - o.radius) continue; // out of reach, or behind us
      const b = o.ai.agent;
      // Follow relationships on the same lane are handled in lookAlong; the corridor sees the rest.
      const n = Math.max(1, Math.ceil(o.hz / (o.hx * 1.5))), fx = Math.sin(o.heading), fz = -Math.cos(o.heading);
      for (let i = 0; i < n; i++) {
        const q = n === 1 ? 0 : -(o.hz - o.hx) + (2 * (o.hz - o.hx) * i) / (n - 1);
        const s = test(o.pos.x + fx * q, o.pos.z + fz * q, o.hx, a.two ? 0.12 : 0.22);
        if (s < a.hz * 0.55) continue;
        const g = Math.max(-0.5, s - a.hz - o.hx);
        if (b && (a.creepT > 0 || abreast(a, b)) && first(a, b) && (b.gapVeh === v || g < 0.1)) { a.creeping = true; continue; }
        if (g < a.gap) {
          a.gap = g; a.gapV = Math.max(-6, o.vel.x * test.tx + o.vel.z * test.tz); a.gapVeh = o; a.gapAgent = b || null; a.gapPed = null;
        }
      }
    }
    const person = (x, z, vx, vz, ped, m = 0.35) => {
      const dx = x - v.pos.x, dz = z - v.pos.z;
      const f = dx * fwX + dz * fwZ;
      if (f < -a.hz - 1 || dx * dx + dz * dz > look * look) return;
      const tight = a.squeezeT > 0 && ped !== G.player, r = tight ? 0.06 : 0.35;
      if (tight) m = 0;
      else if (a.squeezeT > 0 && Math.hypot(vx, vz) < 0.2) m = 0.03; // the player stands still and we are at a crawl: a hand's breadth is enough to roll past
      let s = test(x, z, r, m);
      if (s < 0 && a.v > 1) s = test(x + vx * 0.9, z + vz * 0.9, r, m - 0.05);
      if (s < a.hz * 0.6) return;
      const g = Math.max(-0.3, s - a.hz - (ped === G.player && s > a.hz + 2.8 ? 2.8 : 0.6)); // stop well short of the player: it leaves room to steer round
      if (g < a.gap) { a.gap = g; a.gapV = 0; a.gapVeh = null; a.gapAgent = null; a.gapPed = ped; }
    };
    const R2 = (look + 6) * (look + 6);
    a.near.length = 0; // atBumper works from this list until the next look
    for (const q of G.peds) if (!q.dead && !q.inVehicle) { const dx = q.pos.x - v.pos.x, dz = q.pos.z - v.pos.z; if (dx * dx + dz * dz < R2) a.near.push(q); }
    if (a.panicT <= 0) {
      for (const q of a.near) if (q.state !== 'dead') person(q.pos.x, q.pos.z, q.vel.x, q.vel.z, q, q.onRoad || q.state === 'fall' || q.state === 'flee' ? 0.4 : 0.05);
    }
    if (onFoot()) {
      person(G.player.pos.x, G.player.pos.z, G.player.vel.x, G.player.vel.z, G.player);
      if ((G.player.pos.x - v.pos.x) ** 2 + (G.player.pos.z - v.pos.z) ** 2 < R2) a.near.push(G.player);
    }
  }

  // Is a lateral band [y−h, y+h] free over [u0, u1] of this road leg (travel frame)?
  function bandFree(a, y, u0, u1, oncomingToo, slack = 0) { // slack: after a long wait drivers squeeze through with less room to spare
    const leg = a.legs[0], r = leg.road;
    for (const b of lists[r.index * 2 + (leg.dir > 0 ? 1 : 0)]) {
      if (b !== a && b.u + b.hz > u0 && b.u - b.hz < u1 && Math.abs(b.y - y) < a.hx + b.hx + 0.25 - slack) return false;
    }
    if (oncomingToo) for (const b of lists[r.index * 2 + (leg.dir > 0 ? 0 : 1)]) {
      const u = leg.len - b.u;
      if (u + b.hz > u0 && u - b.hz - b.v * 4 < u1 && Math.abs(-b.y - y) < a.hx + b.hx + 0.3) return false;
    }
    if (zones.size && zoneInLane(a, leg, y, u0, u1)) return false;
    for (const o of G.vehicles) {
      if (o.ai.agent || o === a.veh) continue;
      const dx = o.pos.x - a.x, dz = o.pos.z - a.z;
      if (dx * dx + dz * dz > 75 * 75) continue;
      const c = roadCoords(o, leg);
      if (!c) continue;
      const reach = Math.max(0, -o.speed * 0) + o.hz;
      if (c.u + reach > u0 && c.u - reach < u1 && Math.abs(c.y - y) < a.hx + c.half + 0.2 - slack) return false;
    }
    return true;
  }
  const RC = { u: 0, y: 0, half: 0 };
  function roadCoords(o, leg) {
    const h = net.nearest(o.pos.x, o.pos.z, 16);
    if (!h || h.road !== leg.road) return null;
    const rel = o.heading - h.heading;
    RC.u = leg.dir > 0 ? h.s - leg.road.sA : leg.road.sB - h.s;
    RC.y = leg.dir * h.side;
    RC.half = Math.abs(Math.cos(rel)) * o.hx + Math.abs(Math.sin(rel)) * o.hz;
    return RC;
  }

  // ---------- decisions ----------
  // Vehicles standing in the carriageway with nobody of ours at the wheel (the player's, a wreck, one left with its
  // doors open). Drivers see them from a good way back and leave that lane early, so no queue builds up behind.
  const blockers = [];
  function listBlockers() {
    blockers.length = 0;
    for (const o of G.vehicles) {
      if (o.ai.agent || o.spec?.water || Math.abs(o.speed) > 1) { o.ai.stillT = G.time.t; continue; }
      if (G.time.t - (o.ai.stillT ??= G.time.t) < 1) continue;
      const h = net.nearest(o.pos.x, o.pos.z, 16);
      if (!h || Math.abs(h.side) > h.road.half + 0.2) continue;
      const rel = o.heading - h.heading, c = Math.abs(Math.cos(rel)), s = Math.abs(Math.sin(rel));
      blockers.push({ road: h.road, s: h.s, side: h.side, half: c * o.hx + s * o.hz, len: c * o.hz + s * o.hx });
    }
  }
  function blockedAhead(a, leg, y, reach) { // → metres to the first of them in this band, or 999
    let best = 999;
    for (const b of blockers) {
      if (b.road !== leg.road || Math.abs(leg.dir * b.side - y) > a.hx + b.half + 0.15) continue;
      const d = (leg.dir > 0 ? b.s - leg.road.sA : leg.road.sB - b.s) - b.len - a.u - a.hz;
      if (d > -a.hz * 2 - b.len * 2 && d < reach && d < best) best = d;
    }
    return best;
  }
  function laneDecision(a) {
    const leg = a.legs[0];
    if (!leg.road || a.pass || a.grant) { a.behind = false; return; }
    const r = leg.road, rem = leg.len - a.u, moving = a.v;
    if (Math.abs(a.y - laneY(r, leg.lane)) > 1.6) return; // still on the way across: finish that first
    const tryLane = (ln) => {
      const y = laneY(r, ln), list = lists[r.index * 2 + (leg.dir > 0 ? 1 : 0)];
      if (zones.size && zoneInLane(a, leg, y, a.u, a.u + 70)) return -1;
      if (blockers.length && blockedAhead(a, leg, y, 70) < 70) return -1;
      let ahead = 999;
      for (const b of list) {
        if (b === a || (Math.abs(b.y - y) > a.hx + b.hx + 0.2 && (b.legs[0].lane !== ln || b.pass))) continue; // in that lane, or on its way into it
        const d = b.u - a.u, room = a.hz + b.hz;
        if (b.vip && !a.vip && Math.abs(d) < 24) return -1; // nobody cuts into a convoy
        if (d >= 0) { if (d < room + 2 + moving * 0.35) return -1; ahead = Math.min(ahead, d - room); }
        else if (-d < room + (a.behind ? 1 : 2) + Math.max(0, b.v - moving) * (a.behind ? 0.9 : 2.2)) return -1; // people let you in, a little grudgingly
      }
      return ahead;
    };
    const go = (ln) => { leg.lane = ln; a.laneT = 3; stats.laneChanges++; };
    // Something that will not move: a parked or broken-down car, a bus at its stop, the player standing in the road.
    const dead = a.gap < 16 + moving * 3.4 && !!(a.gapZone || (a.gapVeh && !a.gapVeh.ai.agent && a.gapV < 1.5) || a.gapPed === G.player || (a.gapAgent && (a.gapAgent.haltT > 0 || (a.gapAgent.behind && a.gapAgent.v < 2.5 && !a.gapAgent.rolls) || (a.gapAgent.v < 1 && !a.gapAgent.redQ && !a.gapAgent.rolls && (a.gapAgent.sitT > 3 || (a.gapAgent.pass && a.sitT > 1.5))))));
    a.behind = dead;
    if (a.yieldSiren && leg.lane > 0 && tryLane(leg.lane - 1) > 0) return go(leg.lane - 1);
    if (r.lanes > 1 && blockers.length && !dead && rem > 14) {
      const y0 = laneY(r, leg.lane);
      if (blockedAhead(a, leg, y0, 95) < 95) { // that lane is shut further up: out of it now, by way of the next one if need be
        let to = -1;
        for (let k = 1; k < r.lanes && to < 0; k++) for (const ln of [leg.lane + k, leg.lane - k]) if (to < 0 && ln >= 0 && ln < r.lanes && blockedAhead(a, leg, laneY(r, ln), 95) === 999) to = ln;
        if (to >= 0) {
          const ln = leg.lane + Math.sign(to - leg.lane);
          if (ln === to ? tryLane(ln) > 0 : bandFree(a, laneY(r, ln), a.u - a.hz - 4, a.u + a.hz + 4, false)) return go(ln);
          a.askY = laneY(r, ln); a.askT = G.time.t + 1; a.merge = G.time.t + 1;
          return;
        }
      }
    }
    if (r.lanes > 1) {
      const want = a.stopAt !== null ? 0 : leg.want ?? leg.lane;
      if (want !== leg.lane && rem < (a.stopAt !== null ? 1e9 : 60 + 45 * Math.abs(want - leg.lane)) && rem > 9 && !dead) {
        const ln = leg.lane + Math.sign(want - leg.lane);
        if (tryLane(ln) > 0) return go(ln);
      } else if ((dead && rem > 14) || (a.type !== 'bus' && !a.vip && rem > 55 && a.gapAgent && a.gap < Math.max(24, 8 + moving * 2.4) && a.gapV < target(a, r) * 0.8 && a.why === 'free')) {
        const need = dead && a.gapVeh && !a.gapVeh.ai.agent ? 2 : a.gap + 9; // nothing ahead will move: any lane that does is better
        for (const ln of [leg.lane + 1, leg.lane - 1]) {
          if (ln < 0 || ln >= r.lanes) continue;
          if (tryLane(ln) > need) { stats.overtakes++; return go(ln); }
        }
        if (dead && moving < 1.5 && !a.gapPed && !(a.askT > G.time.t)) { // no gap yet: indicate, so that somebody lets us in; now one side, now the other
          a.askS = a.askS === 1 ? -1 : 1;
          let ln = leg.lane + a.askS;
          if (ln < 0 || ln >= r.lanes) ln = leg.lane - a.askS;
          a.askY = laneY(r, ln); a.askT = G.time.t + 2.5;
        }
      }
    }
    // Stuck behind somebody waiting to turn right: slip into the next lane and go straight on.
    const lead = a.gapAgent, nx = a.legs[1].path;
    if (r.lanes > 1 && lead && lead.v < 1 && a.gap < 12 && rem > 9 && (lead.why === 'yield' || lead.behind) && nx && !nx.right && !nx.left && leg.lane > 0 && tryLane(leg.lane - 1) > a.gap + 5) { leg.want = leg.lane - 1; return go(leg.lane - 1); }
    // Two-wheelers thread between queued lanes.
    if (a.two && r.lanes > 1 && a.gap < 9 + moving * 0.8 && a.gapV < target(a, r) * 0.55 && rem > 6 && (a.gapAgent || a.gapVeh)) {
      const base = laneY(r, leg.lane);
      const cands = [base + 1.65, base - 1.4];
      for (const y of cands) {
        if (y > -a.hx - 0.15 || y < -r.half + a.hx) continue;
        if (bandFree(a, y, a.u - 1, a.u + 14, false)) { a.pass = { y, until: a.u + 26, filter: true, v: Math.max(4.5, a.gapV + 4) }; stats.filters++; return; }
      }
    }
    // Pull out around a slow bus or auto on a two-way single-lane road.
    if (r.lanes === 1 && !r.median && a.gapAgent && a.gap < 16 && a.why === 'free' && a.gapV < target(a, r) * 0.6 && !a.gapAgent.pass && a.type !== 'bus') {
      const l = a.gapAgent, reach = l.u + l.hz + 6 + 3 * a.v;
      if (l.legs[0].road === r && l.legs[0].dir === leg.dir && l.why !== 'red' && l.why !== 'yield' && l.why !== 'full' && reach < leg.len - 28) {
        const y = l.y + l.hx + a.hx + 0.55;
        if (y < r.half - a.hx && bandFree(a, y, a.u - 2, reach + 26, true)) { a.pass = { y, until: l.u + l.hz + a.hz + 3 + l.v * 3, who: l }; stats.overtakes++; honk(a, 0.25); }
      }
    }
  }

  // Go round something that is not going to move: a parked or broken-down car, a halted bus, a body.
  function goAround(a) {
    const leg = a.legs[0];
    if (!leg.road || a.pass) return false;
    const r = leg.road, o = a.gapVeh, p = a.gapPed;
    let oy, ou, he, hz;
    if (a.gapZone) {
      const c = zoneCoords(a.gapZone, leg);
      if (!c) return false;
      oy = c.y; ou = c.u; he = hz = a.gapZone.r;
    } else if (o) {
      const b = o.ai.agent;
      if (b && !a.siren && !(b.haltT > 0 || b.stuckT > 6 || (b.sitT > 6 && !b.redQ && !b.rolls))) return false;
      const c = roadCoords(o, leg);
      if (!c) return false;
      oy = c.y; ou = c.u; he = c.half; hz = o.radius;
    } else if (a.gapAgent && a.gapAgent.legs[0].road === r) {
      const b = a.gapAgent;
      if (!a.siren && !(b.haltT > 0 || b.stuckT > 6 || (b.sitT > 6 && !b.redQ && !b.rolls))) return false;
      oy = b.y; ou = b.u; he = b.hx; hz = b.hz;
    } else if (p) {
      const h = net.nearest(p.pos.x, p.pos.z, 16);
      if (!h || h.road !== r) return false;
      oy = leg.dir * h.side; ou = leg.dir > 0 ? h.s - r.sA : r.sB - h.s; he = 0.5; hz = 0.5;
    } else return false;
    const limR = r.median > 0 ? -r.median / 2 - a.hx - 0.05 : r.half - a.hx - 0.1, limL = -r.half + a.hx + 0.1;
    let best = null, bd = 99, ask = null, ad = 99;
    const slack = a.sitT > 5 && !p ? 0.2 : 0; // never less round a person: too close and one only stops again
    for (const y of [oy + he + a.hx + 0.4 - slack, oy - he - a.hx - 0.4 + slack]) {
      if (y > limR || y < limL) continue;
      const cross = y + a.hx > 0.1;
      if (!cross && Math.abs(y - a.y) < ad) { ad = Math.abs(y - a.y); ask = y; }
      // After some seconds behind it, a gap alongside is enough: those coming up in that lane let one in.
      if (!bandFree(a, y, a.u - 1, ou + hz + 10 + (cross ? 18 : 0), cross) && (cross || (p ? a.stuckT < 4 && a.sitT < 6 && a.skirtT < G.time.t : a.stuckT < 3 && a.sitT < 3) || !bandFree(a, y, a.u - 1, a.u + a.hz + 3, false, slack))) continue;
      const d = Math.abs(y - a.y);
      if (d < bd) { bd = d; best = y; }
    }
    if (best === null) { if (ask !== null) { a.askY = ask; a.askT = G.time.t + 1; } return false; } // no gap yet: indicate, and somebody in that lane lets one in
    a.pass = { y: best, until: ou + hz + a.hz + 1.5 };
    return true;
  }

  // One horn at a time and a pause after it, whatever the queue thinks; `must` is for shocks.
  let nextHonk = 0;
  function honk(a, dur = 0.35, must = false) {
    if (!a.veh || a.honkT > 0 || (!must && G.time.t < nextHonk)) return;
    nextHonk = G.time.t + rng.range(2, 6.5);
    a.honkT = dur;
    a.honkWait = rng.range(5, 14);
    stats.honks++;
    G.events.emit('vehicle:horn', { vehicle: a.veh });
  }

  let rush = 0;
  function target(a, road) {
    let v = road.speed * a.f * cruise(a.type);
    if (road.kind === 'avenue' && T.chase < 3) v *= 1 - 0.42 * rush; // (not in a manhunt: a slow wall of cars is one no patrol car gets through)
    // in the rush hours the sea front is full and slow, and the waves let through by the lights close up into one stream
    if (a.role === 'police') v = a.siren ? road.speed * 1.75 * (a.boost || 1) : road.speed * 0.8;
    if (a.vip) v = road.speed * 1.12 * (a.boost || 1);
    if (a.panicT > 0) v *= 1.45;
    if (a.yieldSiren) v *= T.chase < 3 ? 0.45 : a.legs[0].road && a.legs[0].len - a.u > 16 ? 0.22 : 0.8; // in to the kerb and nearly stop, but never in the mouth of a junction
    if (a.pass && !a.pass.filter && a.role !== 'police') v *= 1.15;
    if (a.pass && a.pass.filter) v = Math.min(v, a.pass.v || 4.5);
    if (a.creeping) v = Math.min(v, 1.6);
    v *= 1 - 0.18 * G.weather.wetness;
    return Math.min(v, a.topV);
  }

  // When to be at the next light (sim time), counting the queue in front, or 0 for "just drive".
  function lightAt(node, road, eta, ahead) {
    const now = G.time.t, green = net.signal(node.id, road, now) === 'green';
    if (green) {
      if (net.signal(node.id, road, now + eta) === 'green') return 0;
      let t = now + eta;
      for (let i = 0; i < 80 && net.signal(node.id, road, t) !== 'green'; i++) t += 0.8;
      return t + Math.min(ahead, 3);
    }
    const t = nav.nextGreen(node, road, now) + ahead * 2.2;
    return now + eta > t ? 0 : t;
  }
  function arriveAt(a, d, v0) {
    const leg = a.legs[0], p = a.legs[1].path, v = Math.max(5, v0 * 0.9);
    a.goD = goNear;
    if (d < 340 && p.node.kind === 'signal' && !(p.left && p.fl === 0)) {
      let ahead = 0;
      for (const b of lists[leg.road.index * 2 + (leg.dir > 0 ? 1 : 0)]) if (b !== a && b.u > a.u && Math.abs(b.y - a.y) < 1.4) ahead++;
      const t = lightAt(p.node, p.from, d / v, ahead);
      if (t) return t;
    }
    const ex = a.legs[2], node = nav.endNode(ex.road, ex.dir), more = p.len + ex.len; // nothing here: look one junction further
    if (node.kind !== 'signal' || d + more > 340) return 0;
    a.goD = (q) => q + more;
    return lightAt(node, ex.road, (d + more) / v, lists[ex.road.index * 2 + (ex.dir > 0 ? 1 : 0)].length / ex.road.lanes);
  }

  // Intelligent Driver Model, plus stop lines, curves and bus stops.
  function idm(v, v0, gap, vl, T, am, b, s0) {
    const free = v > v0 ? -Math.min(b, (v - v0) * 1.6) : am * (1 - Math.pow(v / v0, 4));
    if (gap > 150) return free;
    const s = s0 + Math.max(0, v * T + (v * (v - vl)) / (2 * Math.sqrt(am * b)));
    const g = Math.max(gap, 0.15);
    const q = s / g;
    return Math.min(free, am * (1 - q * q) - (gap < 0.3 ? 2 : 0));
  }

  function accelFor(a, dt) {
    const leg = a.legs[0], road = leg.road || leg.path.to;
    let v0 = target(a, road);
    const am = a.type === 'bus' ? 1.3 : a.siren ? 3.6 : a.two ? 2.6 : FAST(a.type) ? 3.2 : 2.0, b = a.b;
    const hurry = a.siren ? 1.4 * (a.boost || 1) : a.panicT > 0 ? 1.2 : 1;
    if (leg.path) v0 = Math.min(v0, leg.path.vmax * hurry * (a.b < 2 ? 0.88 : 1));
    else {
      const vm = a.legs[1].path.vmax * hurry * (a.b < 2 ? 0.88 : 1), d = Math.max(0, leg.len - a.u);
      v0 = Math.min(v0, Math.sqrt(vm * vm + 2 * (a.siren ? 5.5 : Math.min(2.1, b * 0.75)) * d));
    }
    a.gap -= (a.v - a.gapV) * dt; // keep the estimate fresh between looks
    let acc = idm(a.v, Math.max(0.5, v0), a.gap, Math.max(0, a.gapV), a.siren ? 0.5 : a.T * (a.two ? 0.7 : a.b < 2 ? 1.35 : 1), am, b, a.two ? 1.0 : a.v < 3 && a.gapAgent && (a.gapV > a.v + 0.15 || (a.gapAgent.a > 0.5 && a.gapAgent.revT <= 0 && !a.gapAgent.bumper)) ? 1.05 : 1.7); // the queue moves off with the one in front, not some seconds later
    const cross = crossingAhead(a, dt);
    if (cross < 60) acc = Math.min(acc, idm(a.v, Math.max(0.5, v0), Math.max(0.05, cross + 0.6), 0, 0.6, am, b, 0.6));
    if (leg.road && !a.grant) {
      const d = leg.len - a.u - a.hz - STOP_GAP;
      if (d > 2 && !a.siren && !a.vip && a.panicT <= 0) { // drivers who know the lights ease off early and arrive as they change
        if (a.n % (a.lod > 1 ? 4 : 10) === 0) a.goAt = arriveAt(a, d, v0);
        if (a.goAt > G.time.t) acc = Math.min(acc, clamp((Math.max(1.2, a.goD(d) / (a.goAt - G.time.t + 0.7)) - a.v) * 0.9, -2.2, am));
      }
      if (d < (a.v * a.v) / (1.53 * a.b) + 9) {
        if (a.n % (a.lod > 1 ? 2 : 5) === 0) tryGrant(a, d);
        if (!a.grant) acc = Math.min(acc, idm(a.v, Math.max(0.5, v0), Math.max(0.05, d + 0.6), 0, 0.6, am, b, 0.6));
      } else a.why = 'free';
    }
    if (a.stopAt !== null) {
      const d = a.stopAt - a.u;
      if (a.haltT > 0) {
        a.haltT -= dt; acc = Math.min(acc, -3);
        if (a.haltT <= 0) a.stopAt = null;
      } else if (d < -6) a.stopAt = null;
      else if (d < 60) {
        acc = Math.min(acc, idm(a.v, v0, Math.max(0.05, d + 0.8), 0, 0.8, am, 2, 0.8));
        if (a.v < 0.3 && d < 2.5) { a.haltT = rng.range(4, 7); G.events.emit('bus:halt', { x: a.x, z: a.z }); }
      }
    }
    // Pulling out round something from a standstill: edge out, or the nose never comes clear of it.
    if (a.pass && a.veh && a.gap > 0.6 && cross > 1 && a.v < 1.3 && (a.stuckT > 0.8 || a.edgeT > 0)) { if (a.stuckT > 0.8) a.edgeT = 3; acc = Math.max(acc, a.v < 1 ? 0.9 : 0); }
    if (a.edgeT > 0) a.edgeT -= dt;
    if (a.holdT > 0) { a.holdT -= dt; acc = Math.min(acc, -5); }
    return clamp(acc, -a.dec, am);
  }

  // Distance to the stop point before a zebra that somebody is on and about to be in our way.
  const crossers = new Map(), pressed = new Map();
  function listCrossers() {
    crossers.clear();
    for (const p of G.peds) {
      const e = p.edge;
      if (!e || e.type !== 2 || !e.go || p.dead || p.state !== 'walk') continue;
      const k = e.road.index * 2 + (e.end === 'b' ? 1 : 0);
      let l = crossers.get(k);
      if (!l) crossers.set(k, (l = []));
      l.push(e);
    }
  }
  function zebraBusy(a, road, dir, atB, y, dist) {
    const l = crossers.get(road.index * 2 + (atB ? 1 : 0));
    if (!l) return false;
    const eta = Math.min(5, dist / Math.max(2.5, a.v));
    for (const e of l) {
      const py = dir * e.side * (road.half + 0.9) * (1 - (2 * e.u) / e.len), s = -dir * e.side; // where they are and which way they go, in our frame
      const to = (y - py) * s; // how far they still have to walk to be in front of us
      if (to > -(a.hx + 0.8) && to < a.hx + 1 + 2.5 * (eta + 0.6)) return true;
    }
    return false;
  }
  function crossingAhead(a, dt) {
    if (!crossers.size || a.siren || a.panicT > 0) { a.pedWait = false; return 999; }
    const leg = a.legs[0];
    let best = 999;
    if (leg.road) {
      const d = leg.len - a.u - a.hz - STOP_GAP;
      if (d > -1.2 && d < 45 && zebraBusy(a, leg.road, leg.dir, leg.dir > 0, a.y, d + 2)) best = Math.max(0, d);
    }
    const k = leg.road ? 1 : 0, ex = a.legs[k + 1], d = (k ? leg.len - a.u + a.legs[1].len : leg.len - a.u) + 0.6 - a.hz;
    if (d > -0.8 && d < 25 && zebraBusy(a, ex.road, ex.dir, ex.dir < 0, laneY(ex.road, ex.lane), d + 2)) best = Math.min(best, Math.max(0, d));
    if (best < 999 && !a.pedWait) stats.pedYields++;
    a.pedWait = best < 999;
    a.pedT = a.pedWait && a.v < 1 ? (a.pedT || 0) + dt : 0;
    if (a.pedT > 2) { // fair is fair: whoever is still on the kerb lets the queue through
      const near = leg.road && best === Math.max(0, leg.len - a.u - a.hz - STOP_GAP), r = near ? leg.road : ex.road;
      pressed.set(r.index * 2 + ((near ? leg.dir > 0 : ex.dir < 0) ? 1 : 0), G.time.t + 5);
    }
    return best;
  }

  // ---------- per-step ----------
  function lateral(a, dt) {
    const leg = a.legs[0];
    if (!leg.road) { a.res = approach(a.res, 0, dt * 1.2); return; }
    let y = laneY(leg.road, leg.lane);
    if (a.pass) {
      y = a.pass.y;
      if (a.u > a.pass.until || leg.len - a.u < 2 || (a.pass.who && a.pass.who.dead)) { a.pass = null; }
    } else if (a.yieldSiren && leg.lane === 0) y = Math.max(-leg.road.half + a.hx + 0.1, y - 1.6); // right in to the kerb
    else if (a.haltT > 0 || (a.stopAt !== null && a.stopAt - a.u < 25 && leg.lane === 0)) y -= 0.25;
    a.y = approach(a.y, y, Math.min(a.two ? 2.6 : 1.9, (a.revT > 0 ? 0.9 : a.skirtT > G.time.t && a.pass && a.gap > 1.2 ? 1.3 : (a.stuckT > 2 || a.behind || a.sitT > 4) && !a.gapPed && !a.bumper && ((a.pass && !a.pass.filter) || a.behind || a.sitT > 4) ? 0.7 : 0.12) + a.v * 0.28) * dt);
  }

  // Nobody reverses into people.
  function someoneBehind(a) {
    const fx = Math.sin(a.heading), fz = -Math.cos(a.heading);
    const near = (p) => {
      const dx = p.x - a.x, dz = p.z - a.z, back = -(dx * fx + dz * fz);
      return back > 0 && back < a.hz + 2.4 && Math.abs(dx * fz - dz * fx) < a.hx + 0.8;
    };
    if (!G.player.vehicle && near(G.player.pos)) return true;
    for (const p of G.peds) if (!p.dead && near(p.pos)) return true;
    return false;
  }

  // Would moving over by this much bring the side of the car up against somebody?
  function intoSomebody(a, mx, mz) {
    const fx = Math.sin(a.heading), fz = -Math.cos(a.heading);
    const off = (p, x, z) => { const dx = p.x - x, dz = p.z - z; return Math.hypot(Math.max(0, Math.abs(dx * fx + dz * fz) - a.hz), Math.max(0, Math.abs(dz * fx - dx * fz) - a.hx)); };
    const hit = (p) => { const d = off(p, a.x + mx, a.z + mz); return d < 0.42 && d < off(p, a.x, a.z) - (d > 0.2 ? 1e-3 : -1e-4); };
    if (onFoot() && hit(G.player.pos)) return true;
    for (const p of a.near) if (!p.dead && p !== G.player && hit(p.pos)) return true;
    return false;
  }

  const onFoot = () => !G.player.vehicle && (G.player.mode === 'foot' || G.player.mode === 'busted' || G.player.mode === 'dead');
  // Last line of defence: somebody in front of the bumper, about to walk in front of it, or
  // beside a wing that is swinging towards them.
  function atBumper(a) {
    const fx = Math.sin(a.heading), fz = -Math.cos(a.heading), reach = a.hz + 0.7 + a.v * 0.35 + (a.v * a.v) / (1.7 * a.dec), st = a.veh.ctrl.steer;
    // Held up by somebody who is only standing close: squeeze past at walking pace, which hurts nobody.
    if (a.stuckT > 2 && (a.bumper || (a.gapPed && a.gap < 1))) a.squeezeT = 4;
    const slow = a.squeezeT > 0, m = slow ? 0.08 : 0.37, shoo = a.stuckT > 3;
    for (const p of a.near) {
      if (shoo && p !== G.player && !p.dead && !(p.dodgeT > 0) && (p.state === 'walk' || p.state === 'slot' || p.state === 'stroll' || p.state === 'return')) {
        const dx = p.pos.x - a.x, dz = p.pos.z - a.z, f = dx * fx + dz * fz, lat = dz * fx - dx * fz;
        const q = lat < 0 ? -1 : 1;
        if (f > -a.hz && f < a.hz + 2 && Math.abs(lat) < a.hx + 0.55 && net.surface(p.pos.x - fz * q * 1.1, p.pos.z + fx * q * 1.1) !== 'road') { p.dodgeT = 0.35; p.ddx = -fz * q; p.ddz = fx * q; p.pauseT = 0; }
      }
      if (p.dead || p.gone) continue;
      const dx = p.pos.x - a.x, dz = p.pos.z - a.z, f = dx * fx + dz * fz;
      if (f < -a.hz || f > reach) continue;
      const lat = dz * fx - dx * fz, al = Math.abs(lat), road = p === G.player || p.onRoad || p.state === 'fall' || p.state === 'flee' || p.state === 'return';
      if (road && !slow && f < a.hz && al > a.hx) { const la = lat + (p.vel.z * fx - p.vel.x * fz) * 0.55; if (Math.abs(la) < a.hx + 0.42 || la * lat < 0) return true; } // walking into our side
      if (f < -a.hz * 0.5) continue;
      if (f < a.hz && slow && p === G.player) continue; // the player beside us at walking pace: no harm in rolling on
      if (f < a.hz) { if (al < a.hx + m + 0.03 + (st * lat > 0 ? (slow ? 0.12 : 0.3) * Math.abs(st) : 0) && al > a.hx * 0.5) return true; if (f < a.hz * 0.5) continue; }
      if (al < a.hx + (road && !slow ? 0.5 : m)) return true;
      if (road && !slow) { // where they will be when we get there
        const t = Math.min(1.3, Math.max(0, f - a.hz) / Math.max(1.5, a.v)), la = lat + (p.vel.z * fx - p.vel.x * fz) * t;
        if (Math.abs(la) < a.hx + 0.45 || la * lat < 0) return true;
      }
    }
    return false;
  }

  // Throttle and brake for the wanted acceleration a.a.
  function pedals(a, dt) {
    const v = a.veh, c = v.ctrl, sp0 = v.speed;
    // Speed: integrate the wanted acceleration into a reference and track it.
    a.vt = clamp(a.vt + a.a * dt, Math.max(0, sp0 - 1.6), Math.max(0, sp0) + 1.8);
    c.handbrake = false;
    if (a.revT > 0 && someoneBehind(a)) a.revT = 0;
    if (a.revT > 0) {
      a.revT -= dt;
      c.throttle = sp0 < -2 ? 0 : -0.55; c.brake = 0; c.steer = a.revSteer || 0; a.vt = 0;
      return false;
    }
    if (sp0 < -0.5 && a.role === 'traffic') { c.throttle = 0; c.brake = 0; c.handbrake = true; return true; } // enough: stop rolling back before setting off
    const err = a.vt - sp0;
    if (a.vt < 0.2 && a.a <= 0.05) { c.throttle = 0; c.brake = sp0 > 0.2 ? 0.7 : 0.4; if (sp0 < 0.35) { c.handbrake = true; c.brake = 0; } }
    else if (err > -0.25) { c.throttle = clamp(0.1 + err * 0.55 + Math.max(0, a.a) * 0.12, 0, 1); c.brake = 0; }
    else { c.throttle = 0; c.brake = clamp(-err * 0.4 + Math.max(0, -a.a) * 0.07, 0, 1); }
    return true;
  }
  function drive(a, dt) {
    const v = a.veh;
    // Pure pursuit on a point ahead along the plan.
    const Ld = clamp(2.6 + Math.abs(v.speed) * 0.5, 3.6, 15) + a.hz * 0.35;
    locate(a, Ld, P);
    const tx = P.x, tz = P.z, ang = wrap(headingTo(tx - v.pos.x, tz - v.pos.z) - v.heading);
    if (Math.abs(ang) > 0.95) { // pointing the wrong way: slow right down, and shunt back if the nose is against something
      if (v.speed > 4.5) a.a = Math.min(a.a, -5);
      a.shuntT = v.speed < 0.4 && a.revT <= 0 && a.a > 0.3 ? a.shuntT + dt : 0;
      if (a.shuntT > 0.7) { a.shuntT = 0; a.revT = 1.5; a.revSteer = -Math.sign(ang); }
    } else a.shuntT = 0;
    if (pedals(a, dt)) steerTo(a, tx, tz);
  }
  // Put a body that has got itself wedged back on its lane. Only ever done out of sight.
  function snap(a) {
    locate(a, 0, P);
    const v = a.veh, x = P.x, z = P.z, h = P.heading;
    if (visible(x, z, 10) || visible(a.x, a.z, 10)) return false;
    for (const o of G.vehicles) if (o !== v && Math.hypot(o.pos.x - x, o.pos.z - z) < o.radius + a.hz) return false;
    v.pos.x = x; v.pos.z = z; v.heading = h; v.vel.set(0, 0, 0); v.speed = 0; a.vt = 0; a.revT = 0; a.x = x; a.z = z; a.heading = h; a.lastH = h; a.offT = 0;
    v.wake?.();
    stats.snapped = (stats.snapped || 0) + 1;
    return true;
  }

  // Curvature → steer input, with a per-vehicle estimate of how hard it turns.
  function steerTo(a, tx, tz) {
    const v = a.veh, dx = tx - v.pos.x, dz = tz - v.pos.z, ch = Math.cos(v.heading), sh = Math.sin(v.heading);
    const right = dx * ch + dz * sh, fwd = dx * sh - dz * ch, d2 = Math.max(1, dx * dx + dz * dz);
    let k = (2 * right) / d2;
    if (fwd < 0) k = right >= 0 ? 1 : -1;
    const wb = v.spec.wheelbase || a.hz * 1.24, k0 = Math.tan(0.55) / wb;
    if (v.steerLimit > 0.02) { // the vehicle model says how far the wheels turn at this speed
      const full = Math.tan(v.steerLimit) / wb, want = clamp((k / full) * (1 + v.speed * v.speed * 0.0012), -1, 1);
      a.lastH = v.heading;
      v.ctrl.steer += clamp(want - v.ctrl.steer, -0.16, 0.16);
      return;
    }
    const yaw = wrap(v.heading - a.lastH) * 60;
    a.lastH = v.heading;
    const st = v.ctrl.steer;
    if (Math.abs(st) > 0.12 && Math.abs(st) < 0.95 && v.speed > 2.5 && Math.abs(yaw) > 0.01 && Math.sign(yaw) === Math.sign(st)) {
      const est = Math.abs(yaw / v.speed / st);
      a.kEst += (clamp(est, k0 * 0.25, k0 * 1.6) - a.kEst) * 0.03;
    }
    if (!a.kEst) a.kEst = k0 * 0.85;
    const want = clamp(k / a.kEst, -1, 1);
    v.ctrl.steer += clamp(want - st, -0.14, 0.14);
  }

  // Where the body really is relative to its plan.
  function track(a, dt) {
    const v = a.veh;
    a.x = v.pos.x; a.z = v.pos.z; a.heading = v.heading; a.v = Math.max(0, v.speed);
    for (let i = 0; i < 2; i++) {
      locate(a, 0, P);
      const dx = v.pos.x - P.x, dz = v.pos.z - P.z;
      const along = dx * Math.sin(P.heading) - dz * Math.cos(P.heading);
      a.latErr = dx * Math.cos(P.heading) + dz * Math.sin(P.heading);
      a.u = Math.max(0, a.u + clamp(along, -3, 6));
      advanceLegs(a);
      if (Math.abs(along) < 0.3) break;
    }
    a.offT = Math.abs(a.latErr) > 3.5 || (a.siren && a.v < 0.5 && a.a > 0.5) ? (a.offT || 0) + dt : 0;
    if (a.offT > 3 && !a.direct && (stepN + a.id) % 10 === 0) snap(a);
    const off = Math.abs(a.latErr) > 3.2 || Math.abs(wrap(v.heading - P.heading)) > 1.9;
    a.lostT = off ? a.lostT + dt : 0;
    if (a.lostT > 1.2) reacquire(a);
  }

  function reacquire(a) {
    const h = net.nearest(a.x, a.z, 80);
    a.lostT = 0;
    if (!h) return false;
    stats.reacquired++;
    release(a);
    const r = h.road;
    let dir = Math.cos(a.heading - h.heading) >= 0 ? 1 : -1;
    if (a.role === 'police' && a.goal) { // turn round only if it is well worth it
      const on = (d) => nav.costFrom(r, d, h.s, a.goal);
      if (on(-dir) + 30 + a.v * 6 < on(dir)) dir = -dir;
    }
    const y = dir * h.side;
    let lane = 0, bd = 99;
    for (let i = 0; i < r.lanes; i++) { const d = Math.abs(laneY(r, i) - y); if (d < bd) { bd = d; lane = i; } }
    const len = r.sB - r.sA;
    a.u = clamp(dir > 0 ? h.s - r.sA : r.sB - h.s, 0, len - 0.5);
    a.legs = [{ road: r, dir, lane, path: null, len, want: lane }];
    a.y = clamp(y, -r.half, r.half * 0.6); a.res = 0; a.pass = null; a.why = 'free'; a.stopAt = null; a.haltT = 0;
    ensurePlan(a);
    return true;
  }

  function jam(a, dt) { // ---- everything that keeps the streets from seizing up
    if (a.vip && (stepN + a.id) % 15 === 0 && a.v < 9 && a.gap < 16 && a.gapAgent?.role === 'traffic' && !visible(a.gapAgent.x, a.gapAgent.z, 12)) removeAgent(a.gapAgent); // the road was cleared for them
    if (a.siren && !a.direct && (stepN + a.id) % 15 === 0 && a.gap < 20 && a.gapV < a.v + 2 && a.gapV < 8) {
      goAround(a);
      // Out of the player's sight the way simply opens up.
      if (a.v < 9 && a.gapAgent && a.gapAgent.role === 'traffic' && !visible(a.gapAgent.x, a.gapAgent.z, 12)) removeAgent(a.gapAgent);
    }
    if ((a.fear && a.fear !== 'go') || a.holdOff > G.time.t) { a.stuckT = 0; a.physT = 0; a.pinT = 0; a.creepT = 0; a.queued = true; return; } // staying put on purpose
    const wants = a.why !== 'red' && a.haltT <= 0 && a.holdT <= 0 && !a.pedWait;
    const lead = a.gapAgent;
    const queued = a.gap < 6 && lead && lead.legs[0].road && lead.gapAgent !== a && (lead.queued || lead.why !== 'free' || lead.v > 0.5);
    a.queued = a.why === 'red' || queued;
    if (a.v < 0.5 && wants && !queued) a.stuckT += dt; else a.stuckT = Math.max(0, a.stuckT - dt * (a.v > 1.5 ? 8 : 3));
    a.creepT = a.stuckT > 1.5 || (a.stuckT > 0.4 && a.gapAgent?.gapAgent === a) ? 1 : 0;
    if (a.role === 'traffic' && a.stuckT > stats.maxStuckEver) {
      stats.maxStuckEver = +a.stuckT.toFixed(1);
      if (a.stuckT > 7 && stepN % 10 === 0) stats.worst = [a.id, a.type, a.why, a.yBy, a.fullBy, Math.round(a.x), Math.round(a.z), 'gap ' + a.gap.toFixed(1), a.gapAgent ? 'agent ' + a.gapAgent.id + ' v' + a.gapAgent.v.toFixed(1) + a.gapAgent.why + (a.gapAgent.queued ? 'Q' : '') : a.gapPed ? 'person ' + a.gapPed.state : a.gapVeh ? 'vehicle ' + [...a.gapVeh.tags].join('+') : '-', a.veh ? 'body' : 'far', a.legs[0].road ? 'road' : 'box', 'a' + a.a.toFixed(1), a.bumper ? 'bumper' : '', a.latErr.toFixed(1)].join(' ');
    }
    if (!a.dead && a.sitT > (G.time.t < shakenT ? 4 : a.gapPed ? 8 : 5) && a.role === 'traffic' && (stepN + a.id) % 30 === 0) { unseat(a); if (a.dead) return; } // before anything else: those further back in a queue are never "stuck" themselves
    // The one in front is nose to nose with somebody and has to back off: make room for that.
    const f = a.gapAgent;
    if (a.veh && f && a.revT <= 0 && a.gap < 3.4 && f.v < 0.3 && f.stuckT > 2.5 && f.why === 'free' && !f.gapAgent && (stepN + a.id) % 20 === 0 && clearBehind(a, 1.6)) { a.revT = 1.8; a.revSteer = 0; }
    if (a.stuckT < 0.01) { a.physT = 0; if (!(a.sitT > 6)) return; }
    if (a.veh) {
      if (a.veh.tipped && a.stuckT > 1 && (stepN + a.id) % 60 === 0) a.veh.right?.(); // knocked over: pick it up
      if (a.stuckT > 2.5 && a.honkWait <= 0) honk(a, rng.range(0.15, 0.7));
      if (a.revT <= 0 && a.a > 0.4 && Math.abs(a.veh.speed) < 0.25 && a.gap > 2) a.physT += dt; /* not while still rolling back, or it backs off again and again */ else a.physT = 0;
      // Somebody stands in the lane and stays there: a moment's patience, the horn, back a car's length, and round them.
      if (a.gapPed && a.gap < 3 && a.stuckT > 1.4 && a.revT <= 0 && a.skirtT < G.time.t && a.legs[0].road && Math.hypot(a.gapPed.vel.x, a.gapPed.vel.z) < 0.4) {
        honk(a, 0.5, true); a.skirtT = G.time.t + 6; a.pass = null;
        goAround(a);
        if (clearBehind(a, 3.2)) { a.revT = 2.1; a.revSteer = 0; a.revAt = G.time.t; } else if (clearBehind(a, 1.2)) { a.revT = 1; a.revSteer = 0; a.revAt = G.time.t; }
      } else
      // Nose to nose with somebody standing in the road: back off a little and go round.
      if (a.stuckT > 2 && ((a.gapPed && a.gap < 3) || (a.gapVeh && !a.gapAgent && a.gap < 1.5) || (a.gapAgent && a.gap < 0.6 && a.gapAgent.v < 0.5 && a.id > a.gapAgent.id)) && a.revT <= 0 && !(a.revAt > G.time.t - 3.2 && a.gap > 0.6) /* sideways next, unless the nose is still right against them */ && (stepN + a.id) % 20 === 0) {
        const bx = a.x - Math.sin(a.heading) * (a.hz + 2.2), bz = a.z + Math.cos(a.heading) * (a.hz + 2.2);
        if (!G.vehicles.some((o) => o !== a.veh && Math.hypot(o.pos.x - bx, o.pos.z - bz) < o.radius + 0.8)) { goAround(a); a.revT = 1.2; a.revSteer = 0; a.revAt = G.time.t; }
      }
      if (a.physT > 2.2) { a.physT = 0; a.revT = 1.1; a.revSteer = -Math.sign(a.latErr || 1) * -0.6; }
      // Wedged wing to wing with another car although the way ahead is clear: ease it along its path.
      const boxed = ((!!a.pass && a.stuckT > (a.gapPed ? 1.8 : 1.2)) || a.sitT > 5) && Math.abs(a.latErr) > (a.sitT > 5 ? 0.15 : 0.5); // boxed in behind something with a clear lane beside it
      if (a.revT <= 0) a.pinT = a.v < 0.6 && (boxed || (a.a > 0.3 && a.gap > 1.8)) ? (a.pinT || 0) + dt : Math.max(0, (a.pinT || 0) - dt * 0.5);
      if (a.pinT > (a.sitT > 6 || (boxed && a.stuckT > 3.5) ? 0.5 : boxed ? 1 : a.legs[0].road ? 3 : 1.4)) { // sooner in a junction, where it holds up everybody
        locate(a, boxed && a.sitT > 5 ? 0.2 : 1.5, P); // long enough: sideways until clear of it
        const k = ((a.stuckT > (boxed ? 3.5 : 6) || a.sitT > 6 ? 2 : 0.9) * dt) / Math.max(0.5, Math.hypot(P.x - a.x, P.z - a.z));
        const mx = (P.x - a.x) * k, mz = (P.z - a.z) * k;
        if (!intoSomebody(a, mx, mz)) { a.veh.pos.x += mx; a.veh.pos.z += mz; }
        a.veh.wake?.();
        if (a.pinT > 6) { a.pinT = 0; stats.eased = (stats.eased || 0) + 1; }
      }
      if (a.stuckT > (a.gapAgent && !a.gapZone ? 2 : 0.6) && (stepN + a.id) % 20 === 0) {
        if (a.pass && a.stuckT > 3 && a.gap < 1.5 && Math.abs(a.y - a.pass.y) < 0.3 && Math.abs(a.latErr) < 0.8) a.pass = null; // out as far as planned and still not clear of it: it has moved, look again
        goAround(a);
      }
      const d = Math.hypot(a.x - focus.x, a.z - focus.z);
      if (a.role === 'traffic' && ((a.stuckT > 14 && !visible(a.x, a.z, 6)) || (a.stuckT > 24 && d > 45) || a.stuckT > 50)) { stats.jamsResolved++; removeAgent(a); }
    } else if (a.stuckT > 18) { stats.jamsResolved++; removeAgent(a); }
  }

  // The safety net, for whatever everything above has missed: too long on one spot and not for a red light.
  // Out of the picture they are simply taken away, and so is whoever holds them up; in the picture they
  // change lanes, back out, or give up the turn they are waiting for and take another way.
  const hidden = (a) => { const d = Math.hypot(a.x - focus.cx, a.z - focus.cz); return d > 7 && (!inView(a.x, a.z, 400, 5) || (d > 16 && !seen(a.x, a.z, 400))); };
  function dropOut(a) { stats.netted = (stats.netted || 0) + 1; removeAgent(a); }
  function unseat(a) {
    if (a.sitT > (G.time.t < shakenT ? 4 : 6.5) && hidden(a)) return dropOut(a);
    let b = a; // the front of the queue this one stands in
    for (let i = 0; i < 24 && b.gapAgent && !b.gapAgent.dead && b.gapAgent !== a && b.gap < 7 && b.gapAgent.v < 0.8; i++) b = b.gapAgent;
    if (b !== a && b.role === 'traffic' && b.sitT > (G.time.t < shakenT ? 3 : 4.5) && hidden(b)) return dropOut(b);
    const leg = a.legs[0];
    if (a.sitT > 5.2 && b.legs[0].road && !b.redQ) b.pushT = G.time.t + 2; // the head of this queue has waited its share: it goes as soon as the ground is clear
    if (!leg.road) return;
    if ((a.gapAgent || a.gapVeh) && !(a.rolls && a.sitT < 11)) {
      if (a.pass && a.gap < 1.5 && Math.abs(a.y - a.pass.y) < 0.3) a.pass = null;
      goAround(a);
      if (a.veh && (a.sitT > 7 || (a.behind && !a.gapAgent)) && !(a.gapAgent && a.gapAgent.v > 0.3) && !b.redQ && a.gap < 2.5 && a.revT <= 0 && clearBehind(a, 1.6)) { a.revT = 1.3; a.revSteer = 0; } // room to back out into
      if (!a.pass && Math.abs(a.y - laneY(leg.road, leg.lane)) < 0.6) for (const ln of [leg.lane - 1, leg.lane + 1]) if (ln >= 0 && ln < leg.road.lanes && !lists[leg.road.index * 2 + (leg.dir > 0 ? 1 : 0)].some((b) => b !== a && b.legs[0].lane === ln && Math.abs(b.u - a.u) < a.hz + b.hz + 1) && bandFree(a, laneY(leg.road, ln), a.u - a.hz - 1, a.u + a.hz + 2, false)) { leg.lane = leg.want = ln; a.laneT = 3; stats.laneChanges++; break; }
    }
    if (a.grant || leg.len - a.u > a.hz + 14) return;
    if (a.sitT > 7.5 && a.legs[1].path.right && !a.legs[1].path.ring) { // that turn will not come: go straight on, or left
      const m = straightOn(a, leg);
      if (m) take(a, leg, m);
    }
  }
  function straightOn(a, l) {
    for (const e of net.exits(nav.endNode(l.road, l.dir).id, l.road)) if (Math.abs(e.angle) < 0.6 && (a.type !== 'bus' || e.road.lanes > 1)) return nav.path(l.road, l.dir, l.lane, e.road, e.dir, Math.min(l.lane, e.road.lanes - 1));
    return null;
  }
  function take(a, l, m) {
    a.legs.length = 1;
    a.legs.push({ road: null, dir: 0, lane: 0, path: m, len: m.len }, { road: m.to, dir: m.td, lane: m.tl, path: null, len: m.to.sB - m.to.sA, want: m.tl });
    l.want = l.lane; stats.missedTurns = (stats.missedTurns || 0) + 1;
  }

  function visible(x, z, pad = 0) {
    const dx = x - focus.cx, dz = z - focus.cz, d = Math.hypot(dx, dz);
    if (d < 14 + pad) return true;
    return (dx * focus.fx + dz * focus.fz) / d > 0.58;
  }

  const tall = (q) => q.type === 'box' && q.y1 > 3.2 && q.tag !== 'prop' && !q.low;
  let aheadKey = null, ahead = 42, awayN = 0;
  function updateFocus() {
    const c = G.debugCam, p = G.player.pos, f = focus, cam = G.camera, aspect = cam.aspect || 1.78;
    let yaw, lead = 0, fov = cam.fov || 60;
    if (c) {
      yaw = c.yaw; fov = c.fov || fov;
      const k = `${c.x}|${c.y}|${c.z}|${c.yaw}|${c.pitch}`;
      if (k !== aheadKey) { // centre the crowd on the ground this camera looks at
        aheadKey = k;
        const open = G.world.colliders.raycast(c.x, Math.min(Math.max(c.y, 1.5), 9), c.z, Math.sin(yaw), 0, -Math.cos(yaw), 170, tall)?.dist ?? 170;
        ahead = c.pitch < -0.9 ? 0 : c.y > 22 ? clamp(c.y / Math.tan(Math.max(0.12, -c.pitch)), 42, 130) : clamp(open * 0.55, 36, 72);
      }
      lead = ahead;
      f.cx = c.x; f.cy = c.y; f.cz = c.z;
    } else {
      const m = cam.position, e = cam.matrixWorld.elements, near = Math.hypot(m.x - p.x, m.z - p.z) < 60;
      if (near) awayN = 0; // a camera far from the player counts once it has been drawn from there for a while (see frame)
      if (populated && Number.isFinite(e[8] + e[10] + m.x + m.z) && e[8] * e[8] + e[10] * e[10] > 1e-6 && (near || (awayN > 12 && m.y > -5))) {
        yaw = Math.atan2(-e[8], e[10]);
        f.cx = m.x; f.cy = m.y; f.cz = m.z; if (!near) lead = 42;
      } else { // nothing drawn yet, or the player has just been moved: assume the camera behind them
        yaw = G.player.heading; f.cx = p.x - Math.sin(yaw) * 5; f.cy = p.y + 2.4; f.cz = p.z + Math.cos(yaw) * 5;
      }
    }
    f.fx = Math.sin(yaw); f.fz = -Math.cos(yaw); f.tan = Math.tan((fov * Math.PI) / 360) * aspect;
    f.x = (lead ? f.cx : p.x) + f.fx * lead; f.z = (lead ? f.cz : p.z) + f.fz * lead;
  }
  // In the picture (ground plan of the view), and not behind a building.
  function inView(x, z, max = 260, pad = 0) {
    const dx = x - focus.cx, dz = z - focus.cz, f = dx * focus.fx + dz * focus.fz;
    return f > 3 && f < max && Math.abs(dz * focus.fx - dx * focus.fz) < f * focus.tan + pad;
  }
  function seen(x, z, max = 260) {
    if (!inView(x, z, max)) return false;
    const dx = x - focus.cx, dz = z - focus.cz, d = Math.hypot(dx, dz) || 1;
    return !G.world.colliders.raycast(focus.cx, focus.cy, focus.cz, dx / d, (1.2 - focus.cy) / d, dz / d, d - 0.5, tall);
  }

  // ---------- population ----------
  // Every road is six stretches, and every stretch has two directions. `tgt` is how many vehicles belong on
  // each, `cnt` how many are there; `aim` and `have` are the same for whole roads by direction, or for as much of
  // a road as lies round the viewer (band 1; band 2 is the streets after that, 0 the rest).
  // Vehicles come in, turn off and are taken away so as to bring the two together.
  const NR = net.roads.length, tgt = new Float32Array(NR * 12), cnt = new Float32Array(NR * 12), aim = new Float32Array(NR * 2), have = new Float32Array(NR * 2), due = new Float32Array(NR * 2), mouth = new Float32Array(NR * 2), band = new Uint8Array(NR * 12), sums = new Uint8Array(NR * 12);
  const NEAR_IN = 62; // nothing appears or disappears closer than this, even behind the viewer
  const lacking = [], feeders = [], around = new Set(); // roads that come within reach of the viewer
  let rays = 0;
  function slotOf(a) {
    const l = a.legs[0], r = l.road || l.path.to, fwd = (l.road ? l.dir : l.path.td) > 0, k = l.road ? clamp(Math.floor((a.u / l.len) * 6), 0, 5) : 0;
    return (r.index * 6 + (fwd ? k : 5 - k)) * 2 + (fwd ? 1 : 0);
  }
  function ledger() {
    cnt.fill(0); have.fill(0); due.fill(0);
    for (const a of agents) {
      if (a.role !== 'traffic') continue;
      const s = slotOf(a);
      if (a.keepT > 0) { const dx = a.x - focus.cx, dz = a.z - focus.cz; if (dx * Math.sin(a.heading) - dz * Math.cos(a.heading) > 30) a.keepT = 0; } // gone by
      cnt[s]++;
      const nx = a.legs[0].road ? a.legs[2] : null;
      if (nx) due[nx.road.index * 2 + (nx.dir > 0 ? 1 : 0)]++;
      if (sums[s]) have[Math.floor(s / 12) * 2 + (s & 1)]++;
    }
    // Room for more, as somebody about to turn in sees it: on a long road the first third counts, for a queue at the light
    // far down it is no reason to keep away (it used to be, and the stretch behind the queue ran dry).
    for (const r of net.roads) for (let d = 0; d < 2; d++) {
      const w = r.index * 2 + d, at = r.index * 12 + d, k = r.sB - r.sA > 220 ? (d ? cnt[at] + cnt[at + 2] : cnt[at + 10] + cnt[at + 8]) * 3 : have[w];
      mouth[w] = k;
    }
  }
  // Behind the viewer, out at the side, or with a building in between.
  function unseen(x, z) {
    if (Math.hypot(x - focus.cx, z - focus.cz) < NEAR_IN || Math.hypot(x - G.player.pos.x, z - G.player.pos.z) < NEAR_IN) return false;
    if (!inView(x, z, 600, 14)) return true;
    return rays-- > 0 && !seen(x, z, 600);
  }
  // Too many one way (a queue at a light, a popular turning): some of those nobody can see go, and come back where there are too few.
  function thin(most, any) {
    const n = agents.length, from = n ? rng.int(0, n - 1) : 0;
    for (let i = 0; i < n && most > 0; i++) {
      const a = agents[(from + i) % agents.length];
      if (!a || a.role !== 'traffic' || a.dead || (!any && a.keepT > G.time.t)) continue;
      const s = slotOf(a);
      const w = Math.floor(s / 12) * 2 + (s & 1);
      const nx = a.legs[0].road ? a.legs[2] : null, n2 = nx ? nx.road.index * 2 + (nx.dir > 0 ? 1 : 0) : w;
      const next = !any && n2 !== w && aim[n2] > 0 && mouth[n2] > aim[n2] && mouth[n2] > have[n2 ^ 1] * 1.3 + 0.8 && have[w] > have[w ^ 1] * 0.8; // about to join a crowd
      const far = !any && !band[s], full = have[w] > aim[w] * 1.2 + 0.6 || (sums[s] && have[w] > have[w ^ 1] * 1.3 + 0.8);
      if (far && !next && !(full && aim[w] > 0 && around.has(w >> 1))) continue; // further off only what is on its way into a queue here
      if (!(cnt[s] > tgt[s] * 1.3 + 0.9 || next || (full && (sums[s] || far))) || !(any || unseen(a.x, a.z) || Math.hypot(a.x - focus.x, a.z - focus.z) > 300)) continue;
      cnt[s]--; if (sums[s]) have[w]--; most--; stats.thinned = (stats.thinned || 0) + 1;
      removeAgent(a);
    }
  }
  function spawnRandom(rMin, rMax, allowVisible, set = pieces, sum = pieceSum, mustSee = false) {
    for (let tries = 0; tries < 22; tries++) {
      let pick = rng.next() * sum, k = 0;
      while (k < set.length - 1 && pick > set[k].w) { pick -= set[k].w; k++; }
      const road = set[k]?.road;
      if (!road) return null;
      const len = road.sB - road.sA;
      if (len < 24 || (set[k].way !== undefined && set[k].i * set[k].way > (set[k].way > 0 ? 4 : -1))) continue;
      const at = (road.index * 6 + set[k].i) * 2, less = have[road.index * 2] - have[road.index * 2 + 1] || cnt[at] - cnt[at + 1];
      const u0 = rng.next(), dir = set[k].way ?? (less < 0 ? -1  : less > 0 ? 1 : rng.sign()), lane = rng.int(0, road.lanes - 1), slot = at + (dir > 0 ? 1 : 0);
      if (cnt[slot] + rng.next() - (set[k].way === undefined ? 0 : 2.5) > tgt[slot] * (mustSee ? 1.25 : 1.1) + 0.35 || (!allowVisible && set[k].way === undefined && have[road.index * 2 + (dir > 0 ? 1 : 0)] > aim[road.index * 2 + (dir > 0 ? 1 : 0)] * 1.2 + 1)) continue;
      const s6 = (len * (set[k].i + u0)) / 6, u = clamp(dir > 0 ? s6 : len - s6, 6, len - 10);
      net.lane(road, dir, lane, dir > 0 ? road.sA + u : road.sB - u, sp);
      const d = Math.hypot(sp.x - focus.x, sp.z - focus.z);
      if (d < rMin || d > (road.kind === 'avenue' ? R_FAR : rMax)) continue;
      if (!allowVisible && d < (road.kind === 'avenue' ? 420 : 265) && !unseen(sp.x, sp.z)) continue;
      if (Math.hypot(sp.x - G.player.pos.x, sp.z - G.player.pos.z) < 13 || Math.hypot(sp.x - focus.cx, sp.z - focus.cz) < 11) continue;
      if (mustSee && !seen(sp.x, sp.z)) continue;
      const list = lists[road.index * 2 + (dir > 0 ? 1 : 0)], y = laneY(road, lane);
      if (list.length > (len * road.lanes) / (d < 190 ? 13 : 22) || (zones.size && zoneAt(sp.x, sp.z, 6))) continue;
      const type = typeFor(road), hz = ((VS.types && VS.types[type]) || DIMS[type]).length / 2;
      if (type === 'bus' && lane > 0) continue;
      let ok = true;
      for (const b of list) if (Math.abs(b.y - y) < 2.2 && Math.abs(b.u - u) < b.hz + hz + 4) { ok = false; break; }
      if (ok) for (const o of G.vehicles) if (Math.hypot(o.pos.x - sp.x, o.pos.z - sp.z) < o.radius + hz + 2) { ok = false; break; }
      if (!ok) continue;
      const a = makeAgent(type, road, dir, lane, u, { bound: set[k].to });
      a.v = Math.min(target(a, road) * 0.6, Math.sqrt(2 * a.b * Math.max(0, a.legs[0].len - u - hz - STOP_GAP))); a.vt = a.v; // set down short of a junction: slow enough to stop at its line
      list.push(a); cnt[slot]++; if (sums[slot]) have[road.index * 2 + (dir > 0 ? 1 : 0)]++;
      return a;
    }
    return null;
  }

  // The stream past the viewer. A light lets traffic through in waves: for the twenty-odd seconds of red nothing comes
  // down the carriageway beyond it, and the right total on a road is no help to somebody looking at the empty half.
  // So follow each direction of the viewer's own street upstream, and where there is a hole in what is on its way here
  // put one vehicle into it: on the road itself where nobody can see, or else in a side street at the junction before
  // the hole, to turn out into it.
  const FAR_OFF = 150, near = [0, 0], due2 = [0, 0], passed = [0, 0], flow = new Map(); // which way each stretch of a street runs, seen from its first stretch
  for (const r0 of net.roads) {
    if (flow.has(r0)) continue;
    const todo = [r0];
    flow.set(r0, 1);
    while (todo.length) { const p = todo.pop(); for (const r of net.roads) if (r.name === p.name && !flow.has(r)) { const s = r.a === p.b || r.b === p.a ? 1 : r.a === p.a || r.b === p.b ? -1 : 0; if (s) { flow.set(r, s * flow.get(p)); todo.push(r); } } }
  }
  const wayOn = (a, road) => { const l = a.legs[0], r = l.road || l.path.to; return r === road || r.name === road.name ? (l.road ? l.dir : l.path.td) * flow.get(r) * flow.get(road) : 0; }; // 1 or -1 along `road` or the same street further on, 0 elsewhere
  const gaps = [], turnsLeft = (q, qd, road, d) => nav.path(q, qd, 0, road, d, 0).left;
  function setDown(road, dir, lane, u, to, pace, far = false) {
    const len = road.sB - road.sA, y = laneY(road, lane);
    if (u < 6 || u > len - 10) return null;
    net.lane(road, dir, lane, dir > 0 ? road.sA + u : road.sB - u, sp);
    if (!(far ? Math.hypot(sp.x - focus.cx, sp.z - focus.cz) > FAR_OFF : unseen(sp.x, sp.z)) || (zones.size && zoneAt(sp.x, sp.z, 6))) return null;
    let type = typeFor(road);
    if (type === 'bus') type = 'taxi';
    const hz = ((VS.types && VS.types[type]) || DIMS[type]).length / 2, list = lists[road.index * 2 + (dir > 0 ? 1 : 0)];
    for (const b of list) if (Math.abs(b.y - y) < 2.2 && Math.abs(b.u - u) < b.hz + hz + 7) return null;
    for (const o of G.vehicles) if (Math.hypot(o.pos.x - sp.x, o.pos.z - sp.z) < o.radius + hz + 2) return null;
    const a = makeAgent(type, road, dir, lane, u, { bound: to });
    a.v = a.vt = Math.min(target(a, road) * pace, Math.sqrt(2 * a.b * Math.max(0, len - u - hz - STOP_GAP)));
    a.keepT = G.time.t + (to < 0 ? 20 : 40);
    list.push(a); stats.streamed = (stats.streamed || 0) + 1;
    return a;
  }
  function thinWay(road, dir, coming) { // take away up to two nobody can see, of those still to come or of those gone by
    for (let i = agents.length - 1, n = 2; i >= 0 && n; i--) {
      const a = agents[i];
      if (a.role !== 'traffic' || (a.x - focus.cx) ** 2 + (a.z - focus.cz) ** 2 > 260 * 260) continue;
      if (!(wayOn(a, road) === dir ? coming === null || toCome(a) === coming : coming !== false && a.legs[2]?.road === road && a.legs[2].dir === dir) || !unseen(a.x, a.z)) continue;
      removeAgent(a); stats.thinned = (stats.thinned || 0) + 1; n--;
    }
  }
  const toCome = (a) => (focus.cx - a.x) * Math.sin(a.heading) - (focus.cz - a.z) * Math.cos(a.heading) > 0;
  function stream(want) {
    const h = net.nearest(focus.cx, focus.cz, 45);
    if (!h || want < 1) return;
    const R0 = h.road, six = (R0.sB - R0.sA) / 6;
    let rho = 0;
    for (let i = 0; i < 6; i++) rho = Math.max(rho, tgt[(R0.index * 6 + i) * 2] / six);
    if (rho <= 0) return;
    near[0] = near[1] = due2[0] = due2[1] = 0; glut[0] = glut[1] = scarce[0] = scarce[1] = -1; // on this street round the viewer, each way
    for (const a of agents) if (a.role === 'traffic' && (a.x - focus.cx) ** 2 + (a.z - focus.cz) ** 2 < 150 * 150) { const w = wayOn(a, R0), k = w > 0 ? 1 : 0; if (w) { near[k]++; if (toCome(a)) due2[k] += a.v > 1 ? 1 : 0.5; } } // due2: those still to come past; whoever stands in a queue will be a while
    for (let k = 0; k < 2; k++) { // and how many have lately gone by: a slow queue one way can hide that few are coming
      const at = k ? h.s - R0.sA : R0.sB - h.s;
      passed[k] *= 1 - 0.2 / 40;
      for (const b of lists[R0.index * 2 + k]) if (b.role === 'traffic' && b.u >= at && b.u < at + b.v * 0.2) passed[k]++;
    }
    const quiet = clamp((0.62 - hourFactor()) / 0.3, 0, 1), reach = 330 - 130 * quiet, enough = rho * 300 * (1.5 - 0.3 * quiet);
    const wheel = !!G.player.vehicle; // for somebody driving, what has gone by and what is still to come mean little: there the numbers round them count
    for (const dir of [1, -1]) {
      const mine = near[dir > 0 ? 1 : 0], other = near[dir > 0 ? 0 : 1], here = (mine + 1) / (other + 1), by = (passed[dir > 0 ? 1 : 0] + 2) / (passed[dir > 0 ? 0 : 1] + 2), come = (due2[dir > 0 ? 1 : 0] + 1.5) / (due2[dir > 0 ? 0 : 1] + 1.5), flowing = come ** 0.2 * by ** 0.8, heavy = clamp((Math.abs(Math.log(here)) - 0.25) / 0.35, 0, 0.8), both = flowing ** (1 - heavy) * here ** heavy, share = wheel ? (here > 1.4 ? (by < 0.55 ? 1 : here) : here < 0.7 ? (by > 1.8 ? 1 : here) : Math.sqrt(here * by)) : (flowing - 1) * (here - 1) < 0 && heavy > 0.3 ? (here > 1 ? Math.max(1, Math.min(both, 1.15)) : Math.min(1, Math.max(both, 0.85))) : both, short = share < 0.75, hole = clamp((1.5 + quiet) / rho, 18, 110) * clamp(share ** (R0.lanes > 1 && R0.kind !== 'avenue' ? 2 : 1.5) * 1.1, 0.25, 1.6);
      // Many standing at the next light beyond the viewer say nothing about how many come past, but they do fill the street: a few of those go.
      if (!wheel && here > 1.5 && mine > other + 2) thinWay(R0, dir, false);
      if (share > 1.18 && (wheel ? mine > rho * 120 && (mine > other + 1 || (mine > 4 && passed[dir > 0 ? 1 : 0] > passed[dir > 0 ? 0 : 1] + 4)) : ((mine > rho * 120 && mine > other + 1) || (mine > 4 && passed[dir > 0 ? 1 : 0] > passed[dir > 0 ? 0 : 1] + 2.5)))) { // more this way than the other: nobody is added, and some of those still to come are not coming
        glut[dir > 0 ? 1 : 0] = R0.index * 2 + (dir > 0 ? 1 : 0);
        thinWay(R0, dir, wheel ? null : true);
        continue;
      }
      if (!wheel && short && here < 1.15) scarce[dir > 0 ? 1 : 0] = R0.index * 2 + (dir > 0 ? 1 : 0);
      if (mine > enough && !short) continue;
      let road = R0, d = dir, from = dir > 0 ? h.s - road.sA : road.sB - h.s, base = 0, free = 0, put = false, down = -1; // down: the stretch they are to go on into; from: metres of this road upstream of the viewer; free: how far the last vehicle on its way here is
      for (let hop = 0; hop < 3 && base < reach && !put; hop++) {
        const end = base + from, way = road.index * 2 + (d > 0 ? 1 : 0);
        gaps.length = 0;
        for (const b of lists[way]) if (b.role === 'traffic' && b.u < from) gaps.push(base + from - b.u);
        gaps.sort((a, b) => a - b); gaps.push(end);
        for (let i = 0; i < gaps.length && !put; i++) {
          const a0 = free, a1 = gaps[i], lo = Math.max(a0 + 14, NEAR_IN), hi = Math.min(a1 - 8, reach);
          if (i < gaps.length - 1) free = a1;
          if (a1 - a0 < hole || hi <= lo) continue;
          for (let k = 0; k < 3 && !put; k++) put = !!setDown(road, d, rng.int(0, road.lanes - 1), from - (lo + rng.next() * (hi - lo) - base), down, 0.9);
        }
        const node = net.nodes.get(d > 0 ? road.a : road.b);
        if (!put && end > 25) { // what fills the carriageway while its own light is red is whoever turns out of the side streets: see that some are there, waiting for their green
          let coming = 0, turn = null;
          for (const l of node.links) if (l.road !== road) for (const b of lists[l.road.index * 2 + (l.end === 'b' ? 1 : 0)]) if (b.legs[2]?.road === road && b.legs[2].dir === d && l.road.name !== road.name) coming++; else if (!wheel && short && hop === 0 && !b.grant && !b.goal && b.role === 'traffic' && b.type !== 'bus' && l.road.name !== road.name && b.legs[0].len - b.u > 25 && b.legs[0].len - b.u < 80) turn = b;
          if (turn && coming < 6 && stepN % 24 < 12) replan(turn); // one of those already on their way to the junction may think again
          if (coming < clamp(rho * 30, 1, 5) * clamp(1.25 / share ** (R0.lanes > 1 && R0.kind !== 'avenue' ? 2 : 1.5), 0.5, R0.lanes > 1 && R0.kind !== 'avenue' ? 4 : 3)) for (let k = 0; k < 4 && !put; k++) {
            const l = rng.pick(node.links), q = l.road, qd = l.end === 'b' ? 1 : -1;
            if (q.name === road.name) continue;
            put = !!setDown(q, qd, turnsLeft(q, qd, road, d) ? 0 : q.lanes - 1, q.sB - q.sA - 14 - rng.next() * (45 + k * 35), way, 0.6);
          }
        }
        // On the long straight of the sea front nothing out there is ever hidden. Whoever is missing comes out of the junction
        // mouth itself, from so far off that a car is a few pixels among the others crossing there.
        if (!put && road.kind === 'avenue' && end > FAR_OFF && end < 330 && end - free > hole * 1.1) put = !!setDown(road, d, rng.int(0, road.lanes - 1), 7 + rng.next() * 6, -1, 0.7, true);
        let next = null; // further up the same street
        for (const l of node.links) if (l.road !== road && l.road.name === road.name) next = l;
        if (!next) break;
        down = way; base = end + node.radius * 2; road = next.road; d = next.end === 'b' ? 1 : -1; from = road.sB - road.sA;
      }
      if (put && agents.length > want + 6) { // the same number in all: one that is nowhere near goes
        let who = null, far = 180;
        for (const a of agents) if (a.role === 'traffic' && !a.veh && !band[slotOf(a)]) { const q = Math.hypot(a.x - focus.x, a.z - focus.z); if (q > far && !inView(a.x, a.z, 600, 14)) { far = q; who = a; } }
        if (who) removeAgent(who);
      }
    }
  }

  // How busy the streets are round the clock: two rush hours, a working day, an empty small-hours city.
  const RHYTHM = [[0, 0.5], [1.5, 0.3], [4.5, 0.26], [6, 0.45], [7.5, 0.8], [8.8, 1.12], [10.8, 1.1], [12, 0.92], [15, 0.88], [17, 1.05], [18, 1.18], [20.2, 1.12], [22, 0.8], [24, 0.5]];
  function hourFactor() {
    const h = clock();
    let i = 1;
    while (i < RHYTHM.length - 1 && RHYTHM[i][0] < h) i++;
    const [a, x] = RHYTHM[i - 1], [b, y] = RHYTHM[i];
    return x + (y - x) * clamp((h - a) / (b - a), 0, 1);
  }

  function embody(a) {
    const v = VS.spawn(a.type, a.x, a.z, a.heading, { driver: a.role === 'police' ? 'police' : 'ai', color: a.hex, tags: [a.role] });
    if (!v) return false;
    v.driver = a.role === 'police' ? 'police' : 'ai';
    v.tags.add(a.role);
    v.ai = v.ai || {};
    v.ai.agent = a;
    v.occupants = Math.max(1, v.occupants || 0);
    v.vel.set(Math.sin(a.heading) * a.v, 0, -Math.cos(a.heading) * a.v);
    v.speed = a.v; a.vt = a.v; a.lastH = a.heading; a.kEst = 0;
    a.veh = v; a.hx = v.hx || a.hx; a.hz = v.hz || a.hz; a.lostT = 0;
    return true;
  }
  function disembody(a) {
    const v = a.veh;
    v.ai.agent = null;
    a.veh = null; a.revT = 0;
    if (Math.abs(a.latErr) > 1.5) a.dead = false;
    VS.despawn(v);
  }

  let afloat = 0, scared = false;
  const EMPTY = [1, 1, 1, 0.55, 0.3, 0.28]; // share of the usual traffic by the player's stars
  const bodyShare = () => { const h = hourFactor(); return h < 0.6 ? 0.82 * (h / 0.6) ** 2 : Math.min(1, 0.4 + 0.7 * h); }; // the small hours have fewer real cars as well
  function capacity() {
    let mine = 0;
    for (const v of G.vehicles) if (v.ai?.agent && v.ai.agent.role === 'traffic') mine++;
    const others = Math.max(G.vehicles.length - mine, afloat); // the boats come alongside just after the first street is drawn
    return { mine, cap: Math.max(0, Math.min(Math.round((live() - 1) * Math.max(density, 0.15) * bodyShare() * EMPTY[T.chase]), live() - others - T.reserve)) };
  }

  function manageBodies(max) {
    for (let n = 0; n < max; n++) {
      const { mine, cap } = capacity();
      let near = null, nd = R_BODY, farthest = null, fd = 0;
      for (const a of agents) {
        const d = Math.hypot(a.x - focus.x, a.z - focus.z) * (visible(a.x, a.z) ? 1 : 1.25);
        if (!a.veh) { if (d < nd && a.role === 'traffic') { nd = d; near = a; } }
        else if (d > fd && a.role === 'traffic') { fd = d; farthest = a; }
      }
      if (farthest && (fd > (R_BODY + 22) * 1.25 || mine > cap)) { disembody(farthest); continue; }
      if (near && mine < cap && G.vehicles.length < live()) { if (!clearSpot(near)) return; embody(near); continue; }
      if (near && farthest && fd > nd + 22) { disembody(farthest); continue; }
      return;
    }
  }
  function clearSpot(a) {
    for (const v of G.vehicles) if (Math.hypot(v.pos.x - a.x, v.pos.z - a.z) < v.radius + a.hz + 0.3) {
      const dx = v.pos.x - a.x, dz = v.pos.z - a.z, lat = Math.abs(dx * Math.cos(a.heading) + dz * Math.sin(a.heading)), lon = Math.abs(dx * Math.sin(a.heading) - dz * Math.cos(a.heading));
      if (lat < v.hx + a.hx + 0.2 && lon < v.hz + a.hz + 0.3) return false;
    }
    return true;
  }

  // How many vehicles the streets around here can hold and still flow.
  let holds = 200, pieceSum = 0, wanted = 100;
  const inFrame = () => { let n = 0; for (const a of agents) if (a.role === 'traffic' && seen(a.x, a.z)) n++; return n; };
  const pieces = []; // sixths of roads in range, weighted by lane metres
  function measure() {
    pieces.length = 0; pieceSum = 0;
    for (const r of net.roads) for (let i = 0; i < 6; i++) {
      const p = r.pts[Math.floor(((i + 0.5) / 6) * r.pts.length)], d = Math.hypot(p.x - focus.x, p.z - focus.z), wide = r.kind === 'avenue';
      if (d > (wide ? R_FAR : R_OUT)) continue;
      let w = ((r.sB - r.sA) / 6) * r.lanes * 2 * (wide ? (d > R_OUT ? 0.9 : 2.1) : r.kind === 'lane' ? 0.7 : 1) * (d < 170 ? 1.8 : 1);
      let ring = false;
      if (net.nodes.get(r.a).kind === 'roundabout' && i < 2 || net.nodes.get(r.b).kind === 'roundabout' && i > 3) { w *= 0.12; ring = true; } // leave the circles room to turn
      if (narrows.has(r)) w *= 0.55; // four lanes that end in one carry less, or they only queue
      pieces.push({ road: r, i, w, d, ring }); pieceSum += w;
    }
    holds = clamp(pieceSum / 58, 130, 310);
    for (const n of net.nodes.values()) if (n.kind === 'roundabout' && Math.hypot(n.x - focus.x, n.z - focus.z) < 110) { if (hourFactor() >= 0.6) holds *= 0.62; break; } // a circle passes fewer cars than a signal
    const hf = hourFactor(), late = clamp((0.62 - hf) / 0.3, 0, 1);
    rush = clamp((hf - 0.9) / 0.2, 0, 1);
    const all = holds * hf * clamp(hf / 0.6, 0.45, 1);
    tgt.fill(0); aim.fill(0); band.fill(0); sums.fill(0); wanted = 0;
    around.clear();
    for (const p of pieces) if (p.d < 165) around.add(p.road.index);
    for (const p of pieces) {
      const r = p.road, len = (r.sB - r.sA) / 600, main = r.lanes > 1;
      let q = ((all * p.w) / (2 * pieceSum)) * (r.kind === 'avenue' ? 0.75 : 1); // the drive filled to the brim leaves nobody room to get round a stopped car
      if (late) q *= p.d < 210 ? 1 : 1 - 0.7 * late; // what is left of the traffic by night is where the viewer is
      if (p.d < 230 && !p.ring) q = Math.max(q, len * (main ? 3.6 - (r.kind === 'avenue' ? 1.2 : 0.8) * late : 2.2 - 1.1 * late)); // never a dead street
      const at = (r.index * 6 + p.i) * 2;
      tgt[at] = tgt[at + 1] = q;
      wanted += 2 * q;
      band[at] = band[at + 1] = p.d < 165 ? 1 : p.d < 250 ? 2 : 0;
      if (p.d < 165 || !around.has(r.index)) { sums[at] = sums[at + 1] = 1; aim[r.index * 2] += tgt[at]; aim[r.index * 2 + 1] += tgt[at + 1]; }
    }
  }
  function populate(all, cut = false) {
    if (all || stepN % 120 === 1) measure();
    const hf = hourFactor();
    const want = Math.round(Math.min(wanted * (hf < 0.6 ? 1.3 : 1), holds * hf * clamp(hf / 0.6, 0.45, 1) * (hf < 0.6 ? 2 : 1)) * density * EMPTY[T.chase]); // a manhunt keeps people off the roads
    ledger();
    if (all) {
      if (cut) passed[0] = passed[1] = 0;
      if (cut) thin(400, true); // somewhere else altogether: nobody saw what was here
      const vp = []; let vs = 0;
      for (const p of pieces) { const q = p.road.pts[Math.floor(((p.i + 0.5) / 6) * p.road.pts.length)]; if (inView(q.x, q.z, 230, 25)) { vp.push(p); vs += p.w; } }
      const fill = Math.round(VIEW_FILL * density * Math.min(1.15, hourFactor()));
      for (let i = 0, n = inFrame(); vp.length && i < 150 && n < fill; i++) if (spawnRandom(0, 1e9, true, vp, vs, true)) n++;
      // And the street one stands in is as busy as the rest of the view: a few are passing right away.
      const cl = [], close = () => { let n = 0; for (const a of agents) if (a.role === 'traffic' && Math.hypot(a.x - focus.x, a.z - focus.z) < 48) n++; return n; }; let cs = 0;
      for (const p of pieces) { const q = p.road.pts[Math.floor(((p.i + 0.5) / 6) * p.road.pts.length)]; if (Math.hypot(q.x - focus.x, q.z - focus.z) < 65) { cl.push(p); cs += p.w; } }
      for (let i = 0, n = close(), few = Math.round(9 * density * Math.min(1, hf)); cl.length && i < 60 && n < few; i++) if (spawnRandom(14, 48, true, cl, cs)) n = close();
      for (let i = 0; i < want * 3 && agents.length < want; i++) spawnRandom(0, R_OUT, true);
      for (const i of around) if (net.roads[i].lanes > 1) { // and no main road starts out with nobody coming one way
        const own = pieces.filter((p) => p.road.index === i && p.d < 150); let w = 0;
        for (const p of own) w += p.w;
        for (let k = 0; k < 8 && own.length && Math.min(have[i * 2], have[i * 2 + 1]) < Math.min(3, aim[i * 2] * 0.8); k++) spawnRandom(14, R_OUT, true, own, w);
      }
      manageBodies(80);
      return;
    }
    for (let i = agents.length - 1; i >= 0; i--) {
      const a = agents[i];
      if (a.role === 'traffic' && Math.hypot(a.x - focus.x, a.z - focus.z) > ((a.legs[0].road || a.legs[0].path.to).kind === 'avenue' ? R_FAR : R_OUT) + 25) removeAgent(a);
    }
    if (T.chase >= 3) { // the streets round a chase empty themselves, never in front of the camera
      let left = 0, n = 5;
      for (const a of agents) if (a.role === 'traffic') left++;
      for (let i = agents.length - 1; i >= 0 && n && left > want; i--) {
        const a = agents[i], d = Math.hypot(a.x - G.player.pos.x, a.z - G.player.pos.z);
        if (a.role === 'traffic' && d > 14 && d < 190 && !seen(a.x, a.z, 400)) { removeAgent(a); n--; left--; }
      }
    }
    if (agents.length > want + 8) {
      for (const a of agents) if (!a.veh && a.role === 'traffic' && a.keepT < G.time.t && !visible(a.x, a.z)) { const l = a.legs[0], w = (l.road || l.path.to).index * 2 + ((l.road ? l.dir : l.path.td) > 0 ? 1 : 0); if (have[w] < aim[w]) continue; removeAgent(a); break; }
    }
    rays = 5;
    if (T.chase < 3) {
      thin(1, false);
      for (let i = Math.floor(stepN / 12) % 12; i < agents.length; i += 12) { // the way ahead has filled up since they chose it: another turning
        const a = agents[i], l = a.legs[0], nx = a.legs[2], w = l.road && nx ? nx.road.index * 2 + (nx.dir > 0 ? 1 : 0) : -1;
        if (w >= 0 && a.role === 'traffic' && !a.grant && !a.goal && l.len - a.u > 45 && ((aim[w] > 0 && mouth[w] > aim[w] * 1.3 + 1) || (mouth[w] > aim[w] * 0.6 && net.exits(nav.endNode(l.road, l.dir).id, l.road).some((e) => { const q = e.road.index * 2 + (e.dir > 0 ? 1 : 0); return aim[q] > 0.8 && mouth[q] + due[q] < aim[q] * 0.5 && e.road.lanes * 2 >= l.road.lanes; })))) replan(a);
      }
    }
    rays = 6;
    if (T.chase < 3) stream(want);
    rays = 8;
    lacking.length = 0; let ls = 0, fs = 0;
    feeders.length = 0; // first the streets round the viewer that are short of traffic one way
    if (T.chase < 3) for (const p of pieces) if (p.d < 165) {
      const w = p.road.index * 2, lo = Math.min(have[w], have[w + 1]) + 0.3, f = Math.min(lo / (aim[w] + 0.3), lo / (Math.max(have[w], have[w + 1]) + 0.3) + 0.1);
      if (f < 0.75) {
        const q = { road: p.road, i: p.i, w: (1 - f) * (1 - f) }; lacking.push(q); ls += q.w;
        if (feeders.done === p.road) continue;
        feeders.done = p.road;
        for (const dir of [1, -1]) { // and those that lead into them: whoever starts out there turns in here
          const to = w + (dir > 0 ? 1 : 0);
          if (have[to] > aim[to] * 0.75) continue;
          for (const l of net.nodes.get(dir > 0 ? p.road.a : p.road.b).links) if (l.road !== p.road) for (let i = 0; i < 6; i++) {
            const g = { road: l.road, i, way: l.end === 'b' ? 1 : -1, to, w: q.w * l.road.lanes }; feeders.push(g); fs += g.w;
          }
        }
      }
    }
    for (let i = 0; i < 2 && want > 0 && ls > 0 && agents.length < want + 6; i++) spawnRandom(NEAR_IN, R_OUT, false, lacking, ls);
    for (let i = 0; i < 2 && want > 0 && fs > 0 && agents.length < want + 6; i++) spawnRandom(NEAR_IN, R_OUT, false, feeders, fs);
    for (let i = 0; i < (T.chase < 3 ? 3 : 4) && agents.length < want; i++) spawnRandom(T.chase < 3 ? NEAR_IN : R_SPAWN, R_OUT, false); // in a chase nothing joins in between the player and the police
  }

  // ---------- parked vehicles ----------
  function buildParking() {
    const src = G.world.spawnPoints.parking || [];
    const r = G.rng.stream('parking');
    if (src.length) {
      for (const p of src) if (r.chance(0.55) || p.always) parkedSlots.push({ x: p.x, z: p.z, heading: p.heading || 0, type: p.type || r.pick(['hatch', 'hatch', 'sedan', 'taxi', 'scooter', 'bike', 'suv', 'auto']), hex: r.pick(CAR_COLORS), veh: null, gone: false });
    } else {
      for (const road of net.roads) {
        if (road.kind === 'avenue' || road.arcade) continue;
        for (const dir of [1, -1]) for (let s = road.sA + 16; s < road.sB - 16; s += r.range(7, 26)) {
          const type = r.pick(['hatch', 'sedan', 'taxi', 'scooter', 'bike', 'hatch', 'auto']);
          const w = (DIMS[type].width) / 2;
          const p = net.offsetPoint(road, s, -dir * (road.half + w - 0.25));
          if (net.nodeAt(p.x, p.z, 8) || G.world.colliders.blocked(p.x, p.z, 1.3)) continue;
          const st = nav.stopFor(road, dir);
          if (st && Math.abs((dir > 0 ? s - road.sA : road.sB - s) - st.u) < 12) continue;
          parkedSlots.push({ x: p.x, z: p.z, heading: wrap(p.heading + (dir < 0 ? Math.PI : 0)), type, hex: r.pick(CAR_COLORS), veh: null, gone: false });
        }
      }
    }
    // Fast cars: some of the kerbside spaces along the sea front, and two supercars that are always there.
    const r2 = G.rng.stream('parking-fast'), kinds = ['sports', 'sports2', 'sports3', 'sports4', 'sports5', 'sports6', 'super1', 'super2', 'super3'].filter((t) => VS.types?.[t]);
    if (kinds.length) {
      for (const s of parkedSlots) { if (!['hatch', 'sedan', 'suv', 'taxi'].includes(s.type)) continue; const q = net.nearest(s.x, s.z, 40); if (q && richness(q.road) === 2 && r2.chance(0.22)) { s.type = r2.pick(kinds); s.hex = r2.pick(SPORT_COLORS); } }
      for (const [type, x, z, hex] of [['super1', 160, 610, 0x7dc412], ['super3', -606, 372, 0xf04a08], ['super2', -580, 330, 0xd3120f]]) {
        const q = net.nearest(x, z, 90); if (!q) continue;
        const R = q.road; let put = false;
        for (let k = 0; k < 60 && !put; k++) for (const dir of [1, -1]) {
          const s = q.s + (k % 2 ? 1 : -1) * k; if (s < R.sA + 6 || s > R.sB - 6) continue;
          const p = net.offsetPoint(R, s, -dir * (R.half + 0.75)), h = p.heading + (dir < 0 ? Math.PI : 0), fx = Math.sin(h), fz = -Math.cos(h);
          if ([-1.7, 0, 1.7].some((o) => G.world.colliders.blocked(p.x + fx * o, p.z + fz * o, 1.1)) || parkedSlots.some((o) => Math.hypot(o.x - p.x, o.z - p.z) < 6)) continue;
          parkedSlots.push({ x: p.x, z: p.z, heading: wrap(h), type, hex, veh: null, gone: false, fixed: true }); put = true; break;
        }
      }
    }
    for (const s of parkedSlots) s.c = [((s.hex >> 16) & 255) / 255, ((s.hex >> 8) & 255) / 255, (s.hex & 255) / 255].map((v) => Math.pow(v, 2.2));
  }
  function manageParked() {
    let nLive = 0, near = null, nd = 58, farS = null, fd = 0;
    for (const s of parkedSlots) {
      const d = Math.hypot(s.x - focus.x, s.z - focus.z);
      if (s.veh) {
        if (s.veh.driver || s.veh.destroyed || !G.vehicles.includes(s.veh) || Math.hypot(s.veh.pos.x - s.x, s.veh.pos.z - s.z) > 1.5) {
          if (G.vehicles.includes(s.veh)) letGo(s.veh);
          s.veh = null; s.gone = true; continue;
        }
        nLive++;
        if (d > fd) { fd = d; farS = s; }
      } else if (s.gone) { if (d > 260) s.gone = false; }
      else if (d - (s.fixed ? 40 : 0) < nd && d < 90 && !s.zoned) { nd = d - (s.fixed ? 40 : 0); near = s; }
    }
    const most = hardCap() > 40 && hourFactor() > 0.6 ? 8 : 4;
    if (farS && (fd > 75 || (near && nLive >= most && fd > nd + 12))) { const v = farS.veh; farS.veh = null; VS.despawn(v); return; }
    if (near && nLive < Math.round(most * density) && G.vehicles.length < hardCap()) {
      for (const o of G.vehicles) if (Math.hypot(o.pos.x - near.x, o.pos.z - near.z) < o.radius + 1.6) return;
      const v = VS.spawn(near.type, near.x, near.z, near.heading, { driver: null, parked: true, color: near.hex, tags: ['parked'] });
      if (v) { v.tags.add('parked'); v.ctrl.handbrake = true; near.veh = v; }
    }
  }

  function reclaim(v) {
    const h = net.nearest(v.pos.x, v.pos.z, 60);
    if (!h) return;
    const r = h.road, a = makeAgent(v.type, r, 1, 0, clamp(h.s - r.sA, 0, r.sB - r.sA - 1));
    a.veh = v; a.hx = v.hx; a.hz = v.hz; a.x = v.pos.x; a.z = v.pos.z; a.heading = a.lastH = v.heading;
    v.ai.agent = a; v.driver = 'ai'; v.occupants = 1; v.ctrl.handbrake = false; v.ctrl.brake = 0; v.tags.delete('abandoned'); v.tags.add('traffic');
    stats.reclaimed = (stats.reclaimed || 0) + 1;
    reacquire(a);
  }
  function cleanLoose() {
    for (let i = loose.length - 1; i >= 0; i--) {
      const v = loose[i];
      if (!G.vehicles.includes(v)) { loose.splice(i, 1); continue; }
      if (v.driver === 'player' || v === G.player.vehicle) { v.ai.looseT = G.time.t; v.ai.used = true; continue; }
      if (v.tags.has('mission') || v.ai.agent) continue;
      const d = Math.hypot(v.pos.x - focus.x, v.pos.z - focus.z), age = G.time.t - (v.ai.looseT || 0);
      if (v.tags.has('abandoned') && !v.ai.used && !v.driver && age > 5 && !v.destroyed && !v.tipped && !dangers.some((q) => (q.x - v.pos.x) ** 2 + (q.z - v.pos.z) ** 2 < 60 * 60)) {
        if (hidden(v.pos)) { loose.splice(i, 1); VS.despawn(v); continue; }
        if (age > 8 && Math.hypot(v.pos.x - G.player.pos.x, v.pos.z - G.player.pos.z) > 7 && v.health > 300) { loose.splice(i, 1); reclaim(v); continue; }
      }
      if (d > 170 || (age > 25 && d > 55 && !visible(v.pos.x, v.pos.z, 10)) || (loose.length > 7 && age > 6 && !visible(v.pos.x, v.pos.z, 20))) { loose.splice(i, 1); VS.despawn(v); }
    }
  }

  // ---------- reactions ----------
  function bail(a, state, fromX, fromZ) {
    const v = a.veh;
    if (!v || a.type === 'bus' || a.role !== 'traffic') return null;
    const d = v.doorWorld ? v.doorWorld(0, new THREE.Vector3()) : null;
    let x = d?.x, z = d?.z;
    if (!isFinite(x) || Math.hypot(x - v.pos.x, z - v.pos.z) > 6 || Math.hypot(x - v.pos.x, z - v.pos.z) < 0.3) { x = v.pos.x + Math.cos(v.heading) * (v.hx + 0.6); z = v.pos.z + Math.sin(v.heading) * (v.hx + 0.6); }
    v.driver = null; v.occupants = 0; v.tags.add('abandoned');
    removeAgent(a, true);
    stats.bailed++;
    const ped = G.pedSys?.spawn?.('driver', x, z, v.heading, { state });
    if (ped && state === 'flee') ped.flee(fromX, fromZ);
    return ped;
  }
  // ---- gunfire and explosions ----
  // Each shot leaves a danger spot that lasts some seconds. Nobody drives into one: those on their
  // way in stop short of it, those facing it brake, then back off, leave the car and run, or duck;
  // those already past it put their foot down.
  const FEAR_R = 40, dangers = []; let shakenT = -9; // until when the jam left behind by a fright is being cleared
  function addDanger(x, z, r = FEAR_R, life = 7) {
    if (!isFinite(x + z)) return;
    const t = G.time.t + life; shakenT = t + 25;
    for (const q of dangers) if ((q.x - x) ** 2 + (q.z - z) ** 2 < 36) { q.x = x; q.z = z; q.r = Math.max(q.r, r); q.t = Math.max(q.t, t); return; }
    if (dangers.length > 11) dangers.shift();
    dangers.push({ x, z, r, t });
  }
  function clearBehind(a, m) {
    const fx = Math.sin(a.heading), fz = -Math.cos(a.heading);
    for (const o of G.vehicles) {
      if (o === a.veh) continue;
      const dx = o.pos.x - a.x, dz = o.pos.z - a.z, back = -(dx * fx + dz * fz);
      if (back > 0 && back < a.hz + o.radius + m && Math.abs(dx * fz - dz * fx) < a.hx + o.radius * 0.7) return false;
    }
    return !someoneBehind(a);
  }
  function frighten() { // six times a second
    const now = G.time.t;
    for (let i = dangers.length - 1; i >= 0; i--) if (dangers[i].t < now) dangers.splice(i, 1);
    for (const a of agents) {
      if (a.role !== 'traffic') continue;
      let q = null, bd = 1e9, front = false;
      const fx = Math.sin(a.heading), fz = -Math.cos(a.heading);
      for (const w of dangers) {
        const dx = w.x - a.x, dz = w.z - a.z, d = Math.hypot(dx, dz);
        if (d > w.r + (a.fear || (a.v < 1 && a.holdOff > now && !a.redQ) ? 14 : 0)) continue; // those who have pulled up just short of it are in it too
        if (dx * fx + dz * fz > -a.hz - 1) front = true;
        if (d < bd) { bd = d; q = w; }
      }
      if (!q) { if (a.fear) { a.fearT -= 0.17; if (a.fearT < 0) { a.fear = ''; a.revT = 0; } } continue; }
      if (a.fear === 'go' && !front) { a.panicT = 1.5; continue; }
      if (!a.fear || a.fear === 'go') {
        stats.panics++; a.haltT = 0; a.stopAt = null;
        if (!front && a.legs[0].road) { a.fear = 'go'; a.fearT = 1; a.panicT = 1.5; continue; }
        a.fear = 'stop'; a.panicT = 0; a.pass = null; a.fearT = rng.range(0.3, 1.6);
        if (a.veh && a.v > 6) honk(a, 0.5);
      } else if (a.fear === 'stop' && a.v < 0.6) {
        a.fearT -= 0.17;
        if (a.fearT > 0) continue;
        let left = 0;
        for (const v of loose) if (v.tags.has('abandoned') && Math.hypot(v.pos.x - a.x, v.pos.z - a.z) < 60) left++;
        const roll = rng.next();
        if (a.veh && a.two && bd < 28 && left < 9) { bail(a, 'flee', q.x, q.z); return; } // on two wheels in the middle of it: drop it and run
        if (a.veh && a.legs[0].road && roll < 0.42 && bd > 6 && clearBehind(a, 7)) { a.fear = 'back'; a.fearT = rng.range(1.6, 3.2); stats.backedOff++; }
        else if (a.veh && a.type !== 'bus' && left < 7 && roll < 0.85 && a.legs[0].road && a.u > a.hz + 14) /* not in the mouth of a junction: that would shut all of it */ { bail(a, 'flee', q.x, q.z); return; } // the list has changed: the rest next time
        else { a.fear = 'duck'; a.fearT = rng.range(1, 4); }
      } else if (a.fear === 'back') { a.fearT -= 0.17; if (a.fearT < 0) { a.fear = 'duck'; a.fearT = rng.range(1, 4); } }
      else if (a.fear === 'duck') { a.fearT -= 0.17; if (a.fearT < 0) { a.fear = 'stop'; a.fearT = 0.5; } } // still going on: think again
    }
  }
  function afraid(a) { // the pedals while it lasts
    if (a.fear === 'go') return;
    if (a.fear === 'back' && a.veh && clearBehind(a, 2.5)) { a.revT = 0.1; a.revSteer = clamp(-a.latErr * 0.2, -0.3, 0.3); return; }
    a.a = a.v > 0.2 ? -a.dec * 0.85 : -1;
  }
  // The way ahead leads into gunfire: pull up short of it.
  function lookDangers(a) {
    if (a.role !== 'traffic' || a.fear) return;
    for (const q of dangers) {
      const D = Math.hypot(q.x - a.x, q.z - a.z);
      if (D < q.r || D > q.r + 60) continue;
      for (let du = a.hz; du < 56; du += 4) {
        locate(a, du, Q);
        if (Math.hypot(Q.x - q.x, Q.z - q.z) > q.r + 1) continue;
        const g = Math.max(0.1, du - a.hz - 1);
        if (g < a.gap) { a.gap = g; a.gapV = 0; a.gapVeh = null; a.gapAgent = null; a.gapPed = null; a.gapZone = null; if (g < 25) a.holdOff = G.time.t + 1; }
        break;
      }
    }
  }
  function panicAt(x, z, r) { addDanger(x, z, Math.min(r, 60)); }
  G.events.on('weapon:fired', (e) => {
    if (e.weapon === 'fist' || !e.weapon) return;
    const p = G.player.pos;
    addDanger(e.x ?? p.x, e.z ?? p.z);
    if (e.by && e.by.role === 'cop') addDanger(p.x, p.z); // and nobody drives through the line of fire
  });
  G.events.on('explosion', (e) => addDanger(e.x, e.z, 50, 9));
  G.events.on('vehicle:collision', (e) => {
    const A = e.a?.ai?.agent, B = e.b?.ai?.agent, imp = Math.abs(e.impulse || 0);
    if (A && B && A.role === 'traffic' && B.role === 'traffic') stats.contacts = (stats.contacts || 0) + 1;
    const other = isPlayer(G, e.a) ? e.b : isPlayer(G, e.b) ? e.a : null, a = other?.ai?.agent;
    if (!a || a.role !== 'traffic' || a.hitT > G.time.t - 3) return;
    a.hitT = G.time.t;
    stats.playerHits++;
    const dv = imp > 100 ? imp / (other.spec?.mass || 1200) : imp; // accept N·s or m/s
    if (dv < 0.8) { honk(a, 0.6, true); return; }
    a.holdT = rng.range(0.8, 2);
    honk(a, 1.1, true);
    const roll = rng.next();
    if (dv > 2.5 && roll < 0.3 && !a.two) bail(a, G.player.wanted > 0 || roll < 0.12 ? 'flee' : 'fight', e.x ?? a.x, e.z ?? a.z);
    else if (roll > 0.7) a.panicT = 6;
  });
  G.events.on('vehicle:despawn', (e) => {
    const a = e.vehicle?.ai?.agent;
    if (a && a.veh === e.vehicle) { a.veh = null; removeAgent(a); }
    for (const s of parkedSlots) if (s.veh === e.vehicle) s.veh = null;
  });

  // ---------- main update ----------
  function update(DT) {
    stepN++;
    updateFocus();
    listCrossers();
    if (!populated || Math.hypot(focus.x - lastFx, focus.z - lastFz) > 40) { // first step, a teleport or a camera cut
      if (populated) for (const a of [...agents]) if (a.role === 'traffic' && Math.hypot(a.x - focus.x, a.z - focus.z) > 230) removeAgent(a);
      rebuildLists();
      populate(true, !populated || Math.hypot(focus.x - lastFx, focus.z - lastFz) > 120);
      for (let i = 0; i < 8; i++) manageParked();
      populated = true;
    }
    lastFx = focus.x; lastFz = focus.z;
    rebuildLists();

    for (let i = agents.length - 1; i >= 0; i--) {
      const a = agents[i];
      if (!a || a.dead) continue;
      if (a.veh) {
        const v = a.veh;
        if (v.destroyed || v.health <= 0) { removeAgent(a, true); continue; }
        if (v.driver !== 'ai' && v.driver !== 'police') { removeAgent(a, true); continue; } // let go at once
        track(a, DT);
        if (a.direct) { v.ctrl.lights = true; continue; } // police pursuit steers itself
      }
      const near = !!a.veh;
      if ((stepN + a.id) % 30 === 0) { const d = Math.abs(a.x - focus.x) + Math.abs(a.z - focus.z); a.lod = near || d < 130 ? 1 : d < 270 ? 2 : 3; a.close = d < 70; }
      if (near) a.lod = 1; else if (a.lod > 1 && (stepN + a.id) % a.lod) continue; // distant shapes move at 30 or 20 Hz
      const dt = DT * a.lod;
      a.n++;
      if (a.n % (near ? (a.close || a.v > 9 || a.stuckT > 0 ? 4 : 7) : a.lod > 1 ? 4 : 10) === 0) { lookAlong(a); if (near) lookCorridor(a); if (zones.size) lookZones(a); else a.gapZone = null; if (dangers.length) lookDangers(a); }
      a.laneT -= dt;
      if (a.n % (a.lod > 1 ? 10 : 24) === 0 && (a.laneT <= 0 || (a.behind && a.v < 3))) laneDecision(a);
      a.a = accelFor(a, dt);
      if (a.politeT > G.time.t && a.legs[0].path?.ring) { const left = a.politeU - a.u; a.a = Math.min(a.a, left < 0.4 ? -a.b : a.v * a.v > left * a.b ? -(a.v * a.v) / (2 * left) : 0.6); }
      if (a.fear) afraid(a);
      lateral(a, dt);
      if (a.panicT > 0) a.panicT -= dt;
      if (a.old && a.legs[0].road && a.u > a.hz + 0.8) dropHolder(a, a.old);
      if (a.grant && a.v < 0.4 && G.time.t - a.grantT > (a.legs[1].path.st.waiters.length && (a.legs[1].path.ring || !(a.bumper || (a.gapPed && a.gap < 3))) ? 2.5 : 7) && a.legs[0].road) { if (a.legs[1].path.st.waiters.length) a.benched = G.time.t + 1.5; dropHolder(a, a.grant); a.grant = null; }
      if (near) {
        a.honkWait -= dt;
        if (!a.siren && a.panicT <= 0) { if (((stepN + a.id) & 1) === 0) a.bumper = atBumper(a); if (a.squeezeT > 0) { a.squeezeT -= DT; if (a.v > 1.4) a.a = Math.min(a.a, -0.8); } if (a.bumper) { a.a = -a.dec; a.pinT = 0; } }
        drive(a, dt);
        const c = a.veh.ctrl;
        a.honkT -= dt;
        c.horn = a.honkT > 0;
        c.lights = G.time.night > 0.28 || G.weather.rain > 0.3;
        // Impatience: a tap of the horn at slow leaders and people in the road.
        if (a.honkWait <= 0 && ((a.gapPed && a.gap < 14 && a.v > 1) || (a.gap < 10 && a.gapV < 2 && a.why !== 'red' && a.v > 1 && rng.chance(0.3)))) honk(a, rng.range(0.12, 0.4));
        else if (a.honkWait < -4) a.honkWait = rng.range(1, 5);
      } else {
        a.v = Math.max(0, a.v + a.a * dt);
        if (a.gap < 0.4) a.v = Math.min(a.v, 0.4);
        a.u += a.v * dt;
        advanceLegs(a);
        locate(a, 0, P);
        a.x = P.x; a.z = P.z; a.heading = P.heading;
      }
      jam(a, dt);
    }

    const m = stepN % 12;
    afloat = 0;
    if (m === 1) populate(false);
    if (m === 4 || m === 10 || G.vehicles.length > live()) manageBodies(G.vehicles.length > live() ? 8 : 4);
    if (m === 2 && zones.size) sweep(false);
    if (m === 3 || m === 9) if (dangers.length || scared) { frighten(); scared = dangers.length > 0 || agents.some((a) => a.fear); }
    if (m === 7) { manageParked(); cleanLoose(); }
    if (m === 5) contacts();
    if (m === 6) sitting(0.2);
    if (stepN % 45 === 0) sirens();
  }

  // How long everybody has been on the same spot, not counting time at a red light or in the queue behind one.
  // It only starts again once they have really moved on, so a queue that never gets away shows up however often the lights change.
  const order = [];
  function sitting(dt) {
    for (const l of lists) {
      if (!l.length) continue;
      order.length = 0;
      for (const a of l) order.push(a);
      order.sort((a, b) => b.u - a.u);
      for (let i = 0; i < order.length; i++) {
        const a = order[i];
        let lead = null;
        for (let j = i - 1; j >= 0; j--) if (Math.abs(order[j].y - a.y) < a.hx + order[j].hx + 0.3) { lead = order[j]; break; }
        a.rolls = !!lead && lead.u - a.u - lead.hz - a.hz < 9 && ((lead.v > (lead.pass ? 0.4 : 0.8) && (!lead.pass || !blockers.length || blockedAhead(a, a.legs[0], a.y, 60) === 999)) || !!lead.rolls); // the queue is on the move further up: our turn comes
        a.redQ = a.why === 'red' || (!!lead && lead.redQ && lead.v < 1 /* still closing up counts */ && lead.u - a.u - lead.hz - a.hz < 9)
          || (!lead && !!a.gapAgent && a.gapAgent.legs[0].road !== a.legs[0].road && a.gapAgent.why === 'red' && a.gapAgent.v < 0.5 && a.gap < 6); // the same queue, reaching back round the corner
      }
    }
    listBlockers();
    for (const a of agents) {
      if (!a.legs[0].road) a.redQ = false;
      if ((a.x - a.sitX) ** 2 + (a.z - a.sitZ) ** 2 > 9) { a.sitX = a.x; a.sitZ = a.z; a.sitT = 0; } else if (a.v < 0.5 && !a.redQ && !(a.fear && a.fear !== 'go') && a.holdOff < G.time.t) a.sitT += dt * (G.time.t < shakenT ? 2 : 1); // after a fright nobody sits in the jam it left for long
    }
  }
  function sitters(r = 150) { // the longest anybody within r metres of the player has sat still, and who
    let most = 0, who = null;
    for (const a of agents) if (a.role === 'traffic' && a.sitT > most && Math.hypot(a.x - G.player.pos.x, a.z - G.player.pos.z) < r) { most = a.sitT; who = a; }
    return { most, who };
  }

  function rebuildLists() {
    for (const l of lists) l.length = 0;
    for (const a of agents) { const r = a.legs[0].road; if (r) lists[r.index * 2 + (a.legs[0].dir > 0 ? 1 : 0)].push(a); }
    if (stepN % 60 === 1) for (const r of net.roads) for (let d = 0; d < 2; d++) {
      let len = 0;
      for (const a of lists[r.index * 2 + d]) len += a.hz * 2 + 2.5;
      congestion[r.index * 2 + d] = len / ((r.sB - r.sA) * r.lanes);
    }
  }

  // Traffic pulls over for a siren coming up behind.
  function sirens() {
    for (const a of agents) {
      a.yieldSiren = false;
      if (a.role !== 'traffic' || !a.veh) continue;
      for (const v of G.vehicles) {
        if (!v.ctrl.siren || v.ai?.agent === a) continue;
        const dx = v.pos.x - a.x, dz = v.pos.z - a.z, d2 = dx * dx + dz * dz;
        if (d2 < 65 * 65 && ((dx * Math.sin(a.heading) - dz * Math.cos(a.heading) < 3 && Math.cos(v.heading - a.heading) > 0.5) || (T.chase >= 4 && d2 < 50 * 50))) { a.yieldSiren = true; break; }
      }
    }
  }

  // Overlapping AI bodies, counted once per contact: a health number, not physics.
  function contacts() {
    const vs = G.vehicles, live = overlapping.size > 0;
    for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) {
      const a = vs[i], b = vs[j];
      if (!a.ai?.agent && !b.ai?.agent) continue;
      const out = (b.pos.x - a.pos.x) ** 2 + (b.pos.z - a.pos.z) ** 2 > (a.radius + b.radius + 1) ** 2;
      if (out && !live) continue;
      if (a.driver === 'player' || b.driver === 'player' || a.driver === 'police' || b.driver === 'police') continue;
      const k = a.id < b.id ? a.id * 1e6 + b.id : b.id * 1e6 + a.id;
      const hit = !out && obb(a, b, -0.05);
      if (hit && !overlapping.has(k)) { overlapping.add(k); stats.collisions++; } else if (!hit) overlapping.delete(k);
    }
  }
  function obb(a, b, m) {
    const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
    if (dx * dx + dz * dz > (a.radius + b.radius) ** 2) return false;
    for (const [h, own, oth] of [[a.heading, a, b], [b.heading, b, a]]) {
      const c = Math.cos(h), s = Math.sin(h), rel = Math.abs(Math.cos(oth.heading - h)), rs = Math.abs(Math.sin(oth.heading - h));
      if (Math.abs(dx * c + dz * s) > own.hx + oth.hx * rel + oth.hz * rs + m) return false;
      if (Math.abs(dx * s - dz * c) > own.hz + oth.hz * rel + oth.hx * rs + m) return false;
    }
    return true;
  }

  function frame() {
    awayN++;
    far.begin();
    for (const a of agents) if (!a.veh) far.add(a.type, a.x, 0, a.z, a.heading, a.c[0], a.c[1], a.c[2], a.a < -0.5 || a.v < 0.3);
    for (const s of parkedSlots) {
      if (s.veh || s.gone || s.zoned) continue;
      const dx = s.x - focus.x, dz = s.z - focus.z;
      if (dx * dx + dz * dz < 260 * 260) far.add(s.type, s.x, 0.02, s.z, s.heading, s.c[0], s.c[1], s.c[2], false, false);
    }
    far.end();
  }

  const T = {
    agents, stats, focus, sitters, parkedSlots, reserve: 0, chase: 0,
    // Contract for missions: keep a circle free of traffic, parked cars and vendors until released.
    keepClear, release: openUp, zones, zoneAt,
    get hardCap() { return hardCap(); },
    get density() { return density; }, dangers, addDanger,
    setDensity(d) { density = clamp(d, 0, 1); },
    clearAround(x, z, r) {
      for (const a of [...agents]) if (a.role === 'traffic' && Math.hypot(a.x - x, a.z - z) < r) removeAgent(a);
      for (const s of parkedSlots) if (Math.hypot(s.x - x, s.z - z) < r) { if (s.veh) { const v = s.veh; s.veh = null; VS.despawn(v); } s.gone = true; }
    },
    // for peds.js: drivers have been waiting at this zebra, do not step out now
    pressed: (road, end) => (pressed.get(road.index * 2 + (end === 'b' ? 1 : 0)) || 0) > G.time.t,
    // for police.js
    makeAgent, embody, removeAgent, replan, reacquire, steerTo, pedals, visible, letGo, lists, honk, loose, bail, panicAt,
    init: buildParking, update, frame, inView, seen, tall,
    prewarm() { afloat = G.world.spawnPoints.moorings?.length ? G.world.spawnPoints.moorings.length + 1 : 0; updateFocus(); measure(); rebuildLists(); populate(true); for (let i = 0; i < 8; i++) manageParked(); populated = true; lastFx = focus.x; lastFz = focus.z; },
    telemetry() {
      let near = 0, moving = 0, sum = 0, red = 0, yieldN = 0, off = 0, wrong = 0, stuck = 0, maxStuck = 0, allMoving = 0, farSum = 0, latMax = 0;
      const byType = {};
      const offList = [];
      for (const a of agents) {
        if (a.role !== 'traffic') continue;
        byType[a.type] = (byType[a.type] || 0) + 1;
        farSum += a.v;
        if (a.v > 1) allMoving++;
        if (a.why === 'red' && a.v < 0.5) red++;
        if ((a.why === 'yield' || a.why === 'full') && a.v < 0.5) yieldN++;
        if (a.stuckT > 12) stuck++;
        maxStuck = Math.max(maxStuck, a.stuckT);
        if (!a.veh) continue;
        near++;
        sum += a.v;
        if (a.v > 1) moving++;
        latMax = Math.max(latMax, Math.abs(a.latErr));
        if (net.surface(a.x, a.z) !== 'road') { off++; offList.push([a.type, +a.x.toFixed(1), +a.z.toFixed(1), +a.latErr.toFixed(1), a.why]); }
        const leg = a.legs[0];
        if (leg.road && !a.pass && Math.abs(leg.len - a.u) > 6 && a.u > 6) {
          net.lane(leg.road, leg.dir, leg.lane, leg.dir > 0 ? leg.road.sA + a.u : leg.road.sB - a.u, Q);
          if (Math.cos(a.heading - Q.heading) < -0.2) wrong++;
        }
      }
      const n = agents.filter((a) => a.role === 'traffic').length, held = {};
      for (const a of agents) if (a.veh && a.role === 'traffic' && a.v <= 1) {
        const w = (a.fear && a.fear !== 'go') || a.holdOff > G.time.t ? 'fear' : a.haltT > 0 ? 'halt' : a.why === 'red' ? 'red' : a.pedWait || (a.gapPed && a.gap < 4) ? 'person' : a.queued && a.why !== 'red' ? 'queue' : a.why !== 'free' ? a.why : a.gap < 4 ? 'blocked' : 'starting';
        held[w] = (held[w] || 0) + 1;
      }
      return {
        view: (() => { // what the camera has in frame, and what of it no building hides
          const q = { vehicles: 0, moving: 0, clear: 0, clearMoving: 0, parked: 0 };
          for (const a of agents) if (inView(a.x, a.z, 300)) { const m = a.v > 1; q.vehicles++; if (m) q.moving++; if (seen(a.x, a.z, 300)) { q.clear++; if (m) q.clearMoving++; } }
          for (const s of parkedSlots) if (!s.gone && inView(s.x, s.z, 260)) q.parked++;
          return q;
        })(),
        agents: n, live: G.vehicles.length, held, hour: +hourFactor().toFixed(2), bodies: near, bodiesMoving: moving, meanSpeed: +(near ? sum / near : 0).toFixed(2), allMoving, allMeanSpeed: +(n ? farSum / n : 0).toFixed(2),
        dangers: dangers.length, afraid: agents.filter((a) => a.fear).length, stoppedAtRed: red, givingWay: yieldN, stoppedInBox: agents.filter((a) => !a.legs[0].road && !a.legs[0].path.ring && a.v < 0.5 && a.stuckT > 1.5).length, zones: zones.size, offRoad: off, offList, wrongWay: wrong, capacity: Math.round(holds), stuck, maxStuck: +maxStuck.toFixed(1), latErrMax: +latMax.toFixed(2),
        parkedLive: parkedSlots.filter((s) => s.veh).length, parkedSlots: parkedSlots.length, byType, ...stats, vehicleService: VS.fallback ? 'fallback' : 'drive',
      };
    },
  };
  return T;
}

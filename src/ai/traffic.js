// Traffic. Every road user is an "agent" that follows lanes, junction paths, signals and
// reservations. Agents near the player drive a real Vehicle through vehicle.ctrl; the rest
// slide along the same paths and are drawn as instanced shapes, so the streets are full to
// the horizon while at most 28 vehicles are simulated. Owner: LIFE.
import * as THREE from 'three';
import { STOP_GAP } from './nav.js';
import { DIMS, FarVehicles } from './bodies.js';
import { clamp, wrap, approach, headingTo, isPlayer, TAU } from './util.js';

const R_BODY = 112, R_OUT = 330, R_SPAWN = 215;
const N_AHEAD = 13;

const CAR_COLORS = [0xe8e8e6, 0xe8e8e6, 0xc9ccd0, 0x8c9196, 0x3a3d42, 0x1a1b1e, 0x7a1518, 0x1f3c78, 0x5b4636, 0xb8a06a, 0x2f5d4a];
const SPORT_COLORS = [0xd01818, 0xf0b000, 0x1450d0, 0xf4f4f4];
const BIKE_COLORS = [0xa01818, 0x1c1c20, 0x1f3c78, 0xd0d0d0, 0x3c6b3c, 0xc07010];

export function createTraffic(G, nav, VS) {
  const { net, laneY } = nav;
  const rng = G.rng.stream('traffic');
  const far = new FarVehicles(G);
  const agents = [];
  const lists = Array.from({ length: net.roads.length * 2 }, () => []); // agents per road and direction
  let nextId = 1, stepN = 0, density = G.params.traffic, populated = false, lastFx = 1e9, lastFz = 1e9;
  const stats = { spawned: 0, removed: 0, jamsResolved: 0, collisions: 0, playerHits: 0, redRuns: 0, overtakes: 0, laneChanges: 0, honks: 0, bailed: 0, panics: 0, reacquired: 0 };
  const focus = { x: G.player.pos.x, z: G.player.pos.z, cx: 0, cz: 0, fx: 0, fz: -1, r: 1 };
  const parkedSlots = [];
  const loose = []; // vehicles we made and then let go of: abandoned, stolen, wrecked
  const P = {}, Q = {}, sp = {};
  const ax = new Float32Array(N_AHEAD), az = new Float32Array(N_AHEAD);
  const overlapping = new Set();

  // ---------- agents ----------
  const cruise = (type) => (type === 'bus' ? 0.72 : type === 'auto' ? 0.78 : type === 'sports' ? 1.25 : type === 'van' ? 0.85 : 1);

  function typeFor(road) {
    const r = rng.next();
    const night = G.time.hours > 25 ? 0.5 : 1;
    if (road.name === 'Marine Drive') return r < 0.27 ? 'taxi' : r < 0.33 ? 'auto' : r < 0.33 + 0.07 * night ? 'bus' : r < 0.5 ? 'bike' : r < 0.55 ? 'scooter' : r < 0.70 ? 'hatch' : r < 0.84 ? 'sedan' : r < 0.95 ? 'suv' : 'sports';
    if (road.kind === 'lane') return r < 0.24 ? 'taxi' : r < 0.46 ? 'auto' : r < 0.6 ? 'scooter' : r < 0.72 ? 'bike' : r < 0.88 ? 'hatch' : r < 0.96 ? 'sedan' : 'suv';
    if (road.lanes >= 2) return r < 0.3 ? 'taxi' : r < 0.47 ? 'auto' : r < 0.47 + 0.09 * night ? 'bus' : r < 0.66 ? 'bike' : r < 0.74 ? 'scooter' : r < 0.86 ? 'hatch' : r < 0.94 ? 'sedan' : r < 0.99 ? 'suv' : 'sports';
    return r < 0.3 ? 'taxi' : r < 0.5 ? 'auto' : r < 0.6 ? 'scooter' : r < 0.7 ? 'bike' : r < 0.84 ? 'hatch' : r < 0.93 ? 'sedan' : 'suv';
  }

  function makeAgent(type, road, dir, lane, u, opts = {}) {
    const d = (VS.types && VS.types[type]) || DIMS[type] || DIMS.sedan;
    const hex = opts.color ?? (type === 'sports' ? rng.pick(SPORT_COLORS) : type === 'bike' || type === 'scooter' ? rng.pick(BIKE_COLORS) : rng.pick(CAR_COLORS));
    const c = [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255].map((v) => Math.pow(v, 2.2));
    const a = {
      id: nextId++, type, hex, c, hz: d.length / 2, hx: d.width / 2, two: type === 'bike' || type === 'scooter',
      role: opts.role || 'traffic', siren: false, goal: null,
      legs: [{ road, dir, lane, path: null, len: road.sB - road.sA }],
      u, y: laneY(road, lane), res: 0, v: 0, a: 0, vt: 0,
      x: 0, z: 0, heading: 0, latErr: 0, lostT: 0, shuntT: 0, kEst: 0, lastH: 0,
      veh: null, grant: null, old: null, reqT: 0, grantT: 0, sig: 'green', why: 'free',
      gap: 999, gapV: 0, gapVeh: null, gapPed: null, gapAgent: null,
      f: opts.f ?? rng.range(0.84, 1.12), T: rng.range(0.75, 1.25), stuckT: 0, revT: 0, physT: 0,
      pass: null, honkT: 0, honkWait: rng.range(0.5, 3), panicT: 0, stopAt: null, haltT: 0, dead: false, creepT: 0, holdT: 0, laneT: rng.range(0, 2),
      topV: type === 'auto' ? 12.5 : (d.topSpeed || 30) * 0.85,
    };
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
      if (st && rng.chance(0.75) && a.u < st.u - 30) a.stopAt = st.u;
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
  const congestion = new Float32Array(net.roads.length * 2);
  function chooseExit(a, leg) {
    const node = nav.endNode(leg.road, leg.dir);
    const ex = net.exits(node.id, leg.road);
    if (a.goal) {
      let best = null, bc = Infinity;
      for (const e of ex) { const c = nav.costVia(e.road, e.dir, a.goal); if (c < bc) { bc = c; best = e; } }
      const back = nav.costVia(leg.road, -leg.dir, a.goal);
      if (back + 60 < bc) return { road: leg.road, dir: -leg.dir, turn: 'uturn', angle: Math.PI };
      return best;
    }
    let sum = 0;
    for (const e of ex) {
      let w = e.road.lanes >= 3 ? 3 : e.road.lanes === 2 ? 2 : e.road.kind === 'lane' ? 0.45 : 0.9;
      const abs = Math.abs(e.angle);
      w *= e.turn === 'straight' ? 2 : e.turn === 'uturn' ? 0.02 : 1;
      if (abs > 2.1) w *= 0.25; // very acute
      if (a.type === 'bus') w *= e.road.lanes < 2 ? 0.02 : abs > 1.9 ? 0.05 : 1;
      if (congestion[e.road.index * 2 + (e.dir > 0 ? 1 : 0)] > 0.5) w *= 0.12;
      const far = nav.endNode(e.road, e.dir);
      if (far.kind === 'roundabout') {
        const st = nav.nodeState.get(far.id);
        if (st.waiters.length + st.holders.length > 9) w *= 0.35;
        if (a.type === 'bus' && far.r < 20) w *= 0.3;
      }
      e.w = w; sum += w;
    }
    let r = rng.next() * sum;
    for (const e of ex) { r -= e.w; if (r <= 0) return e; }
    return ex[ex.length - 1];
  }

  function ensurePlan(a) {
    while (a.legs.length < 3) {
      const leg = a.legs[a.legs.length - 1];
      const e = chooseExit(a, leg);
      const n = leg.road.lanes, m = e.road.lanes;
      const want = e.turn === 'left' ? 0 : e.turn === 'right' || e.turn === 'uturn' ? n - 1 : leg.lane;
      const fl = want;
      const tl = e.turn === 'left' ? 0 : e.turn === 'straight' ? Math.min(fl, m - 1) : m - 1;
      leg.want = want;
      if (leg !== a.legs[0]) { leg.lane = Math.min(leg.lane, n - 1); }
      const p = nav.path(leg.road, leg.dir, fl, e.road, e.dir, tl);
      a.legs.push({ road: null, dir: 0, lane: 0, path: p, len: p.len }, { road: e.road, dir: e.dir, lane: tl, path: null, len: e.road.sB - e.road.sA, want: tl });
    }
  }
  function replan(a) {
    if (!a.legs[0].road || a.grant) return;
    a.legs.length = 1;
    ensurePlan(a);
  }
  // Use the lane we are actually in for the coming junction.
  function fixPath(a) {
    const l = a.legs[0], n = a.legs[1];
    if (!l.road || n.path.fl === l.lane) return;
    const p = nav.path(l.road, l.dir, l.lane, n.path.to, n.path.td, n.path.tl);
    n.path = p; n.len = p.len;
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
          if (a.sig === 'red' && !a.siren && a.panicT <= 0) stats.redRuns++;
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
  function tryGrant(a, dist) {
    fixPath(a);
    const p = a.legs[1].path, st = p.st, node = p.node, now = G.time.t;
    a.sig = node.kind === 'signal' ? net.signal(node.id, p.from, now) : 'green';
    const wild = a.siren || a.panicT > 0;
    if (!wild) {
      if (a.sig === 'red') { a.why = 'red'; a.reqT = now; return false; }
      if (a.sig === 'amber' && dist > (a.v * a.v) / 6) { a.why = 'red'; a.reqT = now; return false; }
    }
    if (a.why !== 'yield' && a.why !== 'full') { a.reqT = now; }
    if (!a.waitSt) { a.waitSt = st; st.waiters.push(a); }
    if (!a.siren) {
      if (p.ring) {
        const R = node.r - 3.75, wait = now - a.reqT; // the longer the wait, the smaller the gap a driver accepts
        const look = clamp((a.v * 1.2 + 9) / R, 0.35, 1.7) * clamp(1.15 - wait / 14, 0.4, 1);
        if (dist > 7) { a.why = 'yield'; return false; } // decide at the line, not from afar
        let inRing = 0;
        for (const h of st.holders) if (h.a.legs[0].path === h.path) inRing++;
        if (inRing >= Math.max(4, Math.floor((TAU * R) / 12.5))) { a.why = 'full'; a.fullBy = 'ring'; return false; }
        for (const h of st.holders) {
          if (h.a === a || (h.path.from === p.from && h.path.fd === p.fd && h.path.fl === p.fl)) continue;
          const inside = h.a.legs[0].path === h.path;
          if (!inside && h.a.legs[0].road !== h.path.from) continue; // already leaving
          const th = inside ? headingTo(h.a.x - node.x, h.a.z - node.z) : h.path.a0;
          const behind = ((p.a0 + 0.25 - th) % TAU + TAU) % TAU;
          const remains = ((h.path.a1 - th) % TAU + TAU) % TAU;
          if (behind < look && remains > behind - 0.35 && h.a.stuckT < 8) { a.why = 'yield'; return false; }
        }
      } else {
        if (p.right && dist > 6) { a.why = 'yield'; return false; } // right turns wait at the line for a gap
        for (const h of st.holders) {
          if (h.a !== a && h.a.stuckT < 9 && nav.conflicts(h.path, p)) { a.why = 'yield'; return false; }
        }
        for (const w of st.waiters) { // someone who has waited much longer goes first
          if (w === a || w.dead || !w.legs[1]?.path || w.legs[1].path.st !== st || w.sig === 'red' || w.why !== 'yield') continue;
          if (w.reqT < a.reqT - 6 && nav.conflicts(w.legs[1].path, p)) { a.why = 'yield'; return false; }
        }
      }
      // Do not enter unless there is room to leave.
      const ex = a.legs[2], list = lists[ex.road.index * 2 + (ex.dir > 0 ? 1 : 0)], y = laneY(ex.road, ex.lane);
      let room = 60;
      for (const b of list) if (Math.abs(b.y - y) < 1.8 && b.v < 2.5) room = Math.min(room, b.u - b.hz);
      for (const h of st.holders) if (h.a !== a && h.path.to === p.to && h.path.td === p.td && h.path.tl === p.tl) room -= h.a.hz * 2 + 2;
      if (room < a.hz * 2 + 1.5) { a.why = 'full'; a.fullBy = 'exit ' + ex.road.id; return false; }
    }
    st.holders.push({ a, path: p });
    a.grant = p; a.grantT = now; a.why = 'free';
    unwait(a);
    return true;
  }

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
          if (Math.abs(b.y - y) > a.hx + b.hx + (a.two ? 0.12 : 0.28)) continue;
          const g = off + b.u - a.u - a.hz - b.hz;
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
          } else if (leg.path.ring || (h.path.from === leg.path.from && h.path.fl === leg.path.fl)) {
            for (let d = 4 + a.hz; d < 18 + a.hz; d += 3.5) {
              const uu = a.u - off + d;
              if (uu < 0 || uu > leg.len) continue;
              nav.samplePath(leg.path, uu, Q);
              const dx = b.x - Q.x, dz = b.z - Q.z;
              if (dx * dx + dz * dz < 5.5 && Math.cos(b.heading - Q.heading) > -0.2) {
                const g = d - a.hz - b.hz;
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
    const v = a.veh, look = clamp(a.v * 2.4 + 9, 12, 46) + a.hz, ds = look / (N_AHEAD - 1);
    for (let i = 0; i < N_AHEAD; i++) { locate(a, i * ds, Q); ax[i] = Q.x; az[i] = Q.z; }
    // Anchor the first samples on the real body so a displaced car still sees what it will hit.
    ax[0] = v.pos.x; az[0] = v.pos.z;
    const fwX = Math.sin(v.heading), fwZ = -Math.cos(v.heading);
    const test = (x, z, r, margin) => { // → distance along the corridor, or −1
      const lim = a.hx + r + margin;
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
      if (dx * dx + dz * dz > rr * rr) continue;
      const b = o.ai.agent;
      // Follow relationships on the same lane are handled in lookAlong; the corridor sees the rest.
      const n = Math.max(1, Math.ceil(o.hz / (o.hx * 1.5))), fx = Math.sin(o.heading), fz = -Math.cos(o.heading);
      for (let i = 0; i < n; i++) {
        const q = n === 1 ? 0 : -(o.hz - o.hx) + (2 * (o.hz - o.hx) * i) / (n - 1);
        const s = test(o.pos.x + fx * q, o.pos.z + fz * q, o.hx, a.two ? 0.12 : 0.22);
        if (s < a.hz * 0.55) continue;
        const g = Math.max(-0.5, s - a.hz - o.hx);
        // Two bodies that each think the other is in the way: the lower id goes first.
        if (b && a.creepT > 0 && a.id < b.id && (b.gapVeh === v || g < 0.1)) { a.creeping = true; continue; }
        if (g < a.gap) {
          a.gap = g; a.gapV = Math.max(-6, o.vel.x * test.tx + o.vel.z * test.tz); a.gapVeh = o; a.gapAgent = b || null; a.gapPed = null;
        }
      }
    }
    const person = (x, z, vx, vz, ped, m = 0.35) => {
      const dx = x - v.pos.x, dz = z - v.pos.z;
      const f = dx * fwX + dz * fwZ;
      if (f < -a.hz - 1 || dx * dx + dz * dz > look * look) return;
      let s = test(x, z, 0.35, m);
      if (s < 0 && a.v > 1) s = test(x + vx * 0.9, z + vz * 0.9, 0.35, m - 0.05);
      if (s < a.hz * 0.6) return;
      const g = Math.max(-0.3, s - a.hz - 0.6);
      if (g < a.gap) { a.gap = g; a.gapV = 0; a.gapVeh = null; a.gapAgent = null; a.gapPed = ped; }
    };
    if (a.panicT <= 0) {
      for (const q of G.peds) if (q.state !== 'dead' && !q.inVehicle) person(q.pos.x, q.pos.z, q.vel.x, q.vel.z, q, q.onRoad || q.state === 'fall' || q.state === 'flee' ? 0.35 : 0.05);
    }
    if (!G.player.vehicle && G.player.mode !== 'driving') person(G.player.pos.x, G.player.pos.z, G.player.vel.x, G.player.vel.z, G.player);
  }

  // Is a lateral band [y−h, y+h] free over [u0, u1] of this road leg (travel frame)?
  function bandFree(a, y, u0, u1, oncomingToo) {
    const leg = a.legs[0], r = leg.road;
    for (const b of lists[r.index * 2 + (leg.dir > 0 ? 1 : 0)]) {
      if (b !== a && b.u + b.hz > u0 && b.u - b.hz < u1 && Math.abs(b.y - y) < a.hx + b.hx + 0.25) return false;
    }
    if (oncomingToo) for (const b of lists[r.index * 2 + (leg.dir > 0 ? 0 : 1)]) {
      const u = leg.len - b.u;
      if (u + b.hz > u0 && u - b.hz - b.v * 4 < u1 && Math.abs(-b.y - y) < a.hx + b.hx + 0.3) return false;
    }
    for (const o of G.vehicles) {
      if (o.ai.agent || o === a.veh) continue;
      const dx = o.pos.x - a.x, dz = o.pos.z - a.z;
      if (dx * dx + dz * dz > 75 * 75) continue;
      const c = roadCoords(o, leg);
      if (!c) continue;
      const reach = Math.max(0, -o.speed * 0) + o.hz;
      if (c.u + reach > u0 && c.u - reach < u1 && Math.abs(c.y - y) < a.hx + c.half + 0.2) return false;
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
  function laneDecision(a) {
    const leg = a.legs[0];
    if (!leg.road || a.pass || a.grant) return;
    const r = leg.road, rem = leg.len - a.u, moving = a.v;
    const tryLane = (ln) => {
      const y = laneY(r, ln), list = lists[r.index * 2 + (leg.dir > 0 ? 1 : 0)];
      let ahead = 999;
      for (const b of list) {
        if (b === a || Math.abs(b.y - y) > a.hx + b.hx + 0.2) continue;
        const d = b.u - a.u, room = a.hz + b.hz;
        if (d >= 0) { if (d < room + 2 + moving * 0.35) return -1; ahead = Math.min(ahead, d - room); }
        else if (-d < room + 2 + Math.max(0, b.v - moving) * 2.2) return -1;
      }
      return ahead;
    };
    const go = (ln) => { leg.lane = ln; a.laneT = 3; stats.laneChanges++; };
    if (a.yieldSiren && leg.lane > 0 && tryLane(leg.lane - 1) > 0) return go(leg.lane - 1);
    if (r.lanes > 1) {
      const want = a.stopAt !== null ? 0 : leg.want ?? leg.lane;
      if (want !== leg.lane && rem < (a.stopAt !== null ? 1e9 : 60 + 45 * Math.abs(want - leg.lane)) && rem > 9) {
        const ln = leg.lane + Math.sign(want - leg.lane);
        if (tryLane(ln) > 0) return go(ln);
      } else if (rem > 55 && a.gapAgent && a.gap < 28 && a.gapV < target(a, r) * 0.72 && a.why === 'free') {
        const gapNow = a.gap;
        for (const ln of [leg.lane + 1, leg.lane - 1]) {
          if (ln < 0 || ln >= r.lanes) continue;
          if (tryLane(ln) > gapNow + 9) { stats.overtakes++; return go(ln); }
        }
      }
    }
    // Two-wheelers thread between queued lanes.
    if (a.two && a.gap < 9 && a.gapV < 1.5 && rem > 4 && (a.gapAgent || a.gapVeh)) {
      const base = laneY(r, leg.lane);
      const cands = [base + 1.65, base - 1.4];
      for (const y of cands) {
        if (y > -a.hx - 0.15 || y < -r.half + a.hx) continue;
        if (bandFree(a, y, a.u - 1, a.u + 14, false)) { a.pass = { y, until: a.u + 26, filter: true }; return; }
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
    if (o) {
      const b = o.ai.agent;
      if (b && !a.siren && !(b.haltT > 0 || b.stuckT > 6)) return false;
      const c = roadCoords(o, leg);
      if (!c) return false;
      oy = c.y; ou = c.u; he = c.half; hz = o.radius;
    } else if (a.gapAgent && a.gapAgent.legs[0].road === r) {
      const b = a.gapAgent;
      if (!a.siren && !(b.haltT > 0 || b.stuckT > 6)) return false;
      oy = b.y; ou = b.u; he = b.hx; hz = b.hz;
    } else if (p) {
      const h = net.nearest(p.pos.x, p.pos.z, 16);
      if (!h || h.road !== r) return false;
      oy = leg.dir * h.side; ou = leg.dir > 0 ? h.s - r.sA : r.sB - h.s; he = 0.5; hz = 0.5;
    } else return false;
    const limR = r.median > 0 ? -r.median / 2 - a.hx - 0.05 : r.half - a.hx - 0.1, limL = -r.half + a.hx + 0.1;
    let best = null, bd = 99;
    for (const y of [oy + he + a.hx + 0.4, oy - he - a.hx - 0.4]) {
      if (y > limR || y < limL) continue;
      const cross = y + a.hx > 0.1;
      if (!bandFree(a, y, a.u - 1, ou + hz + 10 + (cross ? 18 : 0), cross)) continue;
      const d = Math.abs(y - a.y);
      if (d < bd) { bd = d; best = y; }
    }
    if (best === null) return false;
    a.pass = { y: best, until: ou + hz + a.hz + 1.5 };
    return true;
  }

  function honk(a, dur = 0.35) {
    if (!a.veh || a.honkT > 0) return;
    a.honkT = dur;
    a.honkWait = rng.range(1.2, 6);
    stats.honks++;
    G.events.emit('vehicle:horn', { vehicle: a.veh });
  }

  function target(a, road) {
    let v = road.speed * a.f * cruise(a.type);
    if (a.role === 'police') v = a.siren ? road.speed * 1.75 * (a.boost || 1) : road.speed * 0.8;
    if (a.panicT > 0) v *= 1.45;
    if (a.yieldSiren) v *= 0.45;
    if (a.pass && !a.pass.filter && a.role !== 'police') v *= 1.15;
    if (a.pass && a.pass.filter) v = Math.min(v, 4.5);
    if (a.creeping) v = Math.min(v, 2);
    v *= 1 - 0.18 * G.weather.wetness;
    return Math.min(v, a.topV);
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
    const am = a.type === 'bus' ? 1.3 : a.siren ? 3.6 : a.two ? 2.6 : a.type === 'sports' ? 3.2 : 2.0, b = 3;
    const hurry = a.siren ? 1.4 * (a.boost || 1) : a.panicT > 0 ? 1.2 : 1;
    if (leg.path) v0 = Math.min(v0, leg.path.vmax * hurry);
    else {
      const vm = a.legs[1].path.vmax * hurry, d = Math.max(0, leg.len - a.u);
      v0 = Math.min(v0, Math.sqrt(vm * vm + 2 * 2.1 * d));
    }
    a.gap -= (a.v - a.gapV) * dt; // keep the estimate fresh between looks
    let acc = idm(a.v, Math.max(0.5, v0), a.gap, Math.max(0, a.gapV), a.siren ? 0.5 : a.T * (a.two ? 0.7 : 1), am, b, a.two ? 1.0 : 1.7);
    if (leg.road && !a.grant) {
      const d = leg.len - a.u - a.hz - STOP_GAP;
      if (d < (a.v * a.v) / 4.6 + 9) {
        if ((stepN + a.id) % 5 === 0) tryGrant(a, d);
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
        if (a.v < 0.3 && d < 2.5) { a.haltT = rng.range(5, 9); G.events.emit('bus:halt', { x: a.x, z: a.z }); }
      }
    }
    if (a.holdT > 0) { a.holdT -= dt; acc = Math.min(acc, -5); }
    return clamp(acc, -8.5, am);
  }

  // ---------- per-step ----------
  function lateral(a, dt) {
    const leg = a.legs[0];
    if (!leg.road) { a.res = approach(a.res, 0, dt * 1.2); return; }
    let y = laneY(leg.road, leg.lane);
    if (a.pass) {
      y = a.pass.y;
      if (a.u > a.pass.until || leg.len - a.u < 2 || (a.pass.who && a.pass.who.dead)) { a.pass = null; }
    } else if (a.yieldSiren && leg.lane === 0) y = Math.max(-leg.road.half + a.hx + 0.1, y - 0.7);
    else if (a.haltT > 0 || (a.stopAt !== null && a.stopAt - a.u < 25 && leg.lane === 0)) y -= 0.25;
    a.y = approach(a.y, y, Math.min(a.two ? 2.6 : 1.9, 0.12 + a.v * 0.28) * dt);
  }

  // Throttle and brake for the wanted acceleration a.a.
  function pedals(a, dt) {
    const v = a.veh, c = v.ctrl, sp0 = v.speed;
    // Speed: integrate the wanted acceleration into a reference and track it.
    a.vt = clamp(a.vt + a.a * dt, Math.max(0, sp0 - 1.6), Math.max(0, sp0) + 1.8);
    c.handbrake = false;
    if (a.revT > 0) {
      a.revT -= dt;
      c.throttle = -0.55; c.brake = 0; c.steer = a.revSteer || 0; a.vt = 0;
      return false;
    }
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
    if (a.siren && !a.direct && (stepN + a.id) % 15 === 0 && a.gap < 20 && a.gapV < a.v + 2 && a.gapV < 8) {
      goAround(a);
      // Out of the player's sight the way simply opens up.
      if (a.v < 2.5 && a.gapAgent && a.gapAgent.role === 'traffic' && !visible(a.gapAgent.x, a.gapAgent.z, 12)) removeAgent(a.gapAgent);
    }
    const wants = a.why !== 'red' && a.haltT <= 0 && a.holdT <= 0;
    const lead = a.gapAgent;
    const queued = a.gap < 6 && lead && a.legs[0].road && lead.legs[0].road && lead.gapAgent !== a && (lead.queued || lead.why !== 'free' || lead.v > 0.5);
    a.queued = a.why === 'red' || queued;
    if (a.v < 0.5 && wants && !queued) a.stuckT += dt; else a.stuckT = Math.max(0, a.stuckT - dt * (a.v > 1.5 ? 8 : 3));
    a.creepT = a.stuckT > 1.5 ? 1 : 0;
    if (a.stuckT < 0.01) { a.physT = 0; return; }
    if (a.veh) {
      if (a.stuckT > 1.2 && a.honkWait <= 0) honk(a, rng.range(0.15, 0.7));
      if (a.a > 0.4 && a.v < 0.25 && a.gap > 2) a.physT += dt; else a.physT = 0;
      if (a.physT > 2.2) { a.physT = 0; a.revT = 1.1; a.revSteer = -Math.sign(a.latErr || 1) * -0.6; }
      // Wedged wing to wing with another car although the way ahead is clear: ease it along its path.
      if (a.revT <= 0) a.pinT = a.a > 0.3 && a.v < 0.6 && a.gap > 1.8 ? (a.pinT || 0) + dt : Math.max(0, (a.pinT || 0) - dt * 0.5);
      if (a.pinT > 3) {
        locate(a, 1.5, P);
        const k = (0.9 * dt) / Math.max(0.5, Math.hypot(P.x - a.x, P.z - a.z));
        a.veh.pos.x += (P.x - a.x) * k; a.veh.pos.z += (P.z - a.z) * k;
        a.veh.wake?.();
        if (a.pinT > 6) { a.pinT = 0; stats.eased = (stats.eased || 0) + 1; }
      }
      if (a.stuckT > 2 && (stepN + a.id) % 20 === 0) goAround(a);
      const d = Math.hypot(a.x - focus.x, a.z - focus.z);
      if (a.role === 'traffic' && ((a.stuckT > 14 && !visible(a.x, a.z, 6)) || (a.stuckT > 24 && d > 45) || a.stuckT > 50)) { stats.jamsResolved++; removeAgent(a); }
    } else if (a.stuckT > 18) { stats.jamsResolved++; removeAgent(a); }
  }

  function visible(x, z, pad = 0) {
    const dx = x - focus.cx, dz = z - focus.cz, d = Math.hypot(dx, dz);
    if (d < 14 + pad) return true;
    return (dx * focus.fx + dz * focus.fz) / d > 0.58;
  }

  function updateFocus() {
    const c = G.debugCam, p = G.player.pos;
    let yaw;
    if (c) {
      yaw = c.yaw;
      const f = c.pitch < -0.9 ? 0 : 42;
      focus.cx = c.x; focus.cz = c.z; focus.x = c.x + Math.sin(yaw) * f; focus.z = c.z - Math.cos(yaw) * f;
    } else {
      const m = G.camera.position;
      const near = Math.hypot(m.x - p.x, m.z - p.z) < 60;
      const e = G.camera.matrixWorld.elements;
      yaw = near ? Math.atan2(-e[8], e[10]) : G.player.heading;
      focus.cx = near ? m.x : p.x; focus.cz = near ? m.z : p.z; focus.x = p.x; focus.z = p.z;
    }
    focus.fx = Math.sin(yaw); focus.fz = -Math.cos(yaw);
  }

  // ---------- population ----------
  function spawnRandom(rMin, rMax, allowVisible) {
    for (let tries = 0; tries < 14; tries++) {
      const road = net.roads[rng.int(0, net.roads.length - 1)];
      const len = road.sB - road.sA;
      if (len < 24) continue;
      const w = road.lanes * (road.kind === 'lane' ? 0.5 : road.lanes >= 3 ? 1.7 : 1) * len;
      if (rng.next() * 1300 > w) continue;
      const u = rng.range(6, len - 10), dir = rng.sign(), lane = rng.int(0, road.lanes - 1);
      net.lane(road, dir, lane, dir > 0 ? road.sA + u : road.sB - u, sp);
      const d = Math.hypot(sp.x - focus.x, sp.z - focus.z);
      if (d < rMin || d > rMax) continue;
      if (!allowVisible && d < 265 && visible(sp.x, sp.z)) continue;
      if (Math.hypot(sp.x - G.player.pos.x, sp.z - G.player.pos.z) < 13) continue;
      const list = lists[road.index * 2 + (dir > 0 ? 1 : 0)], y = laneY(road, lane);
      if (list.length > (len * road.lanes) / 24) continue;
      const type = typeFor(road), hz = ((VS.types && VS.types[type]) || DIMS[type]).length / 2;
      if (type === 'bus' && lane > 1) continue;
      let ok = true;
      for (const b of list) if (Math.abs(b.y - y) < 2.2 && Math.abs(b.u - u) < b.hz + hz + 4) { ok = false; break; }
      if (ok) for (const o of G.vehicles) if (Math.hypot(o.pos.x - sp.x, o.pos.z - sp.z) < o.radius + hz + 2) { ok = false; break; }
      if (!ok) continue;
      const a = makeAgent(type, road, dir, lane, u);
      a.v = target(a, road) * 0.6; a.vt = a.v;
      list.push(a);
      return a;
    }
    return null;
  }

  function hourFactor() { const h = G.time.hours; return h < 22 ? 1 : h < 25 ? 0.85 : 0.6; }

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

  function capacity() {
    let mine = 0;
    for (const v of G.vehicles) if (v.ai?.agent && v.ai.agent.role === 'traffic') mine++;
    const others = G.vehicles.length - mine;
    return { mine, cap: Math.max(0, Math.min(Math.round(21 * Math.max(density, 0.15)), 28 - others - T.reserve)) };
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
      if (farthest && (fd > R_BODY + 22 || mine > cap)) { disembody(farthest); continue; }
      if (near && mine < cap && G.vehicles.length < 28) { if (!clearSpot(near)) return; embody(near); continue; }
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
  let holds = 112;
  function measure() {
    let lane = 0;
    for (const r of net.roads) for (let i = 0; i < 6; i++) {
      const p = r.pts[Math.floor(((i + 0.5) / 6) * r.pts.length)];
      if ((p.x - focus.x) ** 2 + (p.z - focus.z) ** 2 < R_OUT * R_OUT) lane += ((r.sB - r.sA) / 6) * Math.min(2.4, r.lanes) * 2;
    }
    holds = Math.min(100, lane / 60);
  }
  function populate(all) {
    if (all || stepN % 120 === 1) measure();
    const want = Math.round(holds * density * hourFactor());
    if (all) {
      for (let i = 0; i < want * 3 && agents.length < want; i++) spawnRandom(0, R_OUT, true);
      manageBodies(40);
      return;
    }
    for (let i = agents.length - 1; i >= 0; i--) {
      const a = agents[i];
      if (a.role === 'traffic' && Math.hypot(a.x - focus.x, a.z - focus.z) > R_OUT + 25) removeAgent(a);
    }
    if (agents.length > want + 8) {
      for (const a of agents) if (!a.veh && a.role === 'traffic' && !visible(a.x, a.z)) { removeAgent(a); break; }
    } else for (let i = 0; i < 3 && agents.length < want; i++) spawnRandom(R_SPAWN, R_OUT, false);
  }

  // ---------- parked vehicles ----------
  function buildParking() {
    const src = G.world.spawnPoints.parking || [];
    const r = G.rng.stream('parking');
    if (src.length) {
      for (const p of src) if (r.chance(0.55)) parkedSlots.push({ x: p.x, z: p.z, heading: p.heading || 0, type: p.type || r.pick(['hatch', 'hatch', 'sedan', 'taxi', 'scooter', 'bike', 'suv', 'auto']), hex: r.pick(CAR_COLORS), veh: null, gone: false });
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
    for (const s of parkedSlots) s.c = [((s.hex >> 16) & 255) / 255, ((s.hex >> 8) & 255) / 255, (s.hex & 255) / 255].map((v) => Math.pow(v, 2.2));
  }
  function manageParked() {
    let live = 0, near = null, nd = 58, farS = null, fd = 0;
    for (const s of parkedSlots) {
      const d = Math.hypot(s.x - focus.x, s.z - focus.z);
      if (s.veh) {
        if (s.veh.driver || s.veh.destroyed || !G.vehicles.includes(s.veh) || Math.hypot(s.veh.pos.x - s.x, s.veh.pos.z - s.z) > 1.5) {
          if (G.vehicles.includes(s.veh)) letGo(s.veh);
          s.veh = null; s.gone = true; continue;
        }
        live++;
        if (d > fd) { fd = d; farS = s; }
      } else if (s.gone) { if (d > 260) s.gone = false; }
      else if (d < nd) { nd = d; near = s; }
    }
    if (farS && (fd > 75 || (near && live >= 7 && fd > nd + 12))) { const v = farS.veh; farS.veh = null; VS.despawn(v); return; }
    if (near && live < Math.round(7 * density) && G.vehicles.length < 27) {
      for (const o of G.vehicles) if (Math.hypot(o.pos.x - near.x, o.pos.z - near.z) < o.radius + 1.6) return;
      const v = VS.spawn(near.type, near.x, near.z, near.heading, { driver: null, parked: true, color: near.hex, tags: ['parked'] });
      if (v) { v.tags.add('parked'); v.ctrl.handbrake = true; near.veh = v; }
    }
  }

  function cleanLoose() {
    for (let i = loose.length - 1; i >= 0; i--) {
      const v = loose[i];
      if (!G.vehicles.includes(v)) { loose.splice(i, 1); continue; }
      if (v.driver === 'player' || v === G.player.vehicle) { v.ai.looseT = G.time.t; continue; }
      if (v.tags.has('mission') || v.ai.agent) continue;
      const d = Math.hypot(v.pos.x - focus.x, v.pos.z - focus.z), age = G.time.t - (v.ai.looseT || 0);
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
  function panicAt(x, z, r, strength) {
    for (const a of [...agents]) {
      if (a.role !== 'traffic') continue;
      const d = Math.hypot(a.x - x, a.z - z);
      if (d > r) continue;
      stats.panics++;
      if (a.veh && a.v < 2.5 && d < r * 0.7 && !a.two && rng.chance(0.4 * strength)) bail(a, 'flee', x, z);
      else { a.panicT = rng.range(5, 10); a.haltT = 0; a.stopAt = null; if (a.veh) honk(a, 0.8); }
    }
  }
  G.events.on('weapon:fired', (e) => { if (e.weapon !== 'fist') panicAt(e.x ?? G.player.pos.x, e.z ?? G.player.pos.z, 38, 0.6); });
  G.events.on('explosion', (e) => panicAt(e.x, e.z, 70, 1));
  G.events.on('vehicle:collision', (e) => {
    const A = e.a?.ai?.agent, B = e.b?.ai?.agent, imp = Math.abs(e.impulse || 0);
    if (A && B && A.role === 'traffic' && B.role === 'traffic') stats.contacts = (stats.contacts || 0) + 1;
    const other = isPlayer(G, e.a) ? e.b : isPlayer(G, e.b) ? e.a : null, a = other?.ai?.agent;
    if (!a || a.role !== 'traffic' || a.hitT > G.time.t - 3) return;
    a.hitT = G.time.t;
    stats.playerHits++;
    const dv = imp > 100 ? imp / (other.spec?.mass || 1200) : imp; // accept N·s or m/s
    if (dv < 0.8) { honk(a, 0.6); return; }
    a.holdT = rng.range(0.8, 2);
    honk(a, 1.1);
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
  function update(dt) {
    stepN++;
    updateFocus();
    if (!populated || Math.hypot(focus.x - lastFx, focus.z - lastFz) > 110) { // first step or a teleport
      if (populated) for (const a of [...agents]) if (a.role === 'traffic' && Math.hypot(a.x - focus.x, a.z - focus.z) > 230) removeAgent(a);
      rebuildLists();
      populate(true);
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
        track(a, dt);
        if (a.direct) { v.ctrl.lights = true; continue; } // police pursuit steers itself
      }
      const near = !!a.veh;
      if ((stepN + a.id) % (near ? 4 : 10) === 0) { lookAlong(a); if (near) lookCorridor(a); }
      a.laneT -= dt;
      if ((stepN + a.id) % 24 === 0 && a.laneT <= 0) laneDecision(a);
      a.a = accelFor(a, dt);
      lateral(a, dt);
      if (a.panicT > 0) a.panicT -= dt;
      if (a.old && a.legs[0].road && a.u > a.hz + 0.8) dropHolder(a, a.old);
      if (a.grant && a.v < 0.4 && G.time.t - a.grantT > 7 && a.legs[0].road) { dropHolder(a, a.grant); a.grant = null; }
      if (near) {
        a.honkWait -= dt;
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
    if (m === 1) populate(false);
    if (m === 4 || m === 10) manageBodies(2);
    if (m === 7) { manageParked(); cleanLoose(); }
    if (m === 5) contacts();
    if (stepN % 45 === 0) sirens();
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
        if (d2 < 45 * 45 && dx * Math.sin(a.heading) - dz * Math.cos(a.heading) < 3 && Math.cos(v.heading - a.heading) > 0.5) { a.yieldSiren = true; break; }
      }
    }
  }

  // Overlapping AI bodies, counted once per contact: a health number, not physics.
  function contacts() {
    const vs = G.vehicles;
    for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) {
      const a = vs[i], b = vs[j];
      if (!a.ai?.agent && !b.ai?.agent) continue;
      if (a.driver === 'player' || b.driver === 'player' || a.driver === 'police' || b.driver === 'police') continue;
      const k = a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`;
      const hit = obb(a, b, -0.05);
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
    far.begin();
    for (const a of agents) if (!a.veh) far.add(a.type, a.x, 0, a.z, a.heading, a.c[0], a.c[1], a.c[2], a.a < -0.5 || a.v < 0.3);
    for (const s of parkedSlots) {
      if (s.veh || s.gone) continue;
      const dx = s.x - focus.x, dz = s.z - focus.z;
      if (dx * dx + dz * dz < 260 * 260) far.add(s.type, s.x, 0.02, s.z, s.heading, s.c[0], s.c[1], s.c[2], false, false);
    }
    far.end();
  }

  const T = {
    agents, stats, focus, parkedSlots, reserve: 0,
    get density() { return density; },
    setDensity(d) { density = clamp(d, 0, 1); },
    clearAround(x, z, r) {
      for (const a of [...agents]) if (a.role === 'traffic' && Math.hypot(a.x - x, a.z - z) < r) removeAgent(a);
      for (const s of parkedSlots) if (Math.hypot(s.x - x, s.z - z) < r) { if (s.veh) { const v = s.veh; s.veh = null; VS.despawn(v); } s.gone = true; }
    },
    // for police.js
    makeAgent, embody, removeAgent, replan, reacquire, steerTo, pedals, visible, letGo, lists, honk, loose, bail, panicAt,
    init: buildParking, update, frame,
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
      const n = agents.filter((a) => a.role === 'traffic').length;
      return {
        agents: n, bodies: near, bodiesMoving: moving, meanSpeed: +(near ? sum / near : 0).toFixed(2), allMoving, allMeanSpeed: +(n ? farSum / n : 0).toFixed(2),
        stoppedAtRed: red, givingWay: yieldN, offRoad: off, offList, wrongWay: wrong, capacity: Math.round(holds), stuck, maxStuck: +maxStuck.toFixed(1), latErrMax: +latMax.toFixed(2),
        parkedLive: parkedSlots.filter((s) => s.veh).length, parkedSlots: parkedSlots.length, byType, ...stats, vehicleService: VS.fallback ? 'fallback' : 'drive',
      };
    },
  };
  return T;
}

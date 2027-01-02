// Pedestrians: walkers on the footpath graph, fixed "slots" (sitters, vendors, bus queues,
// plaza crowds), cricket matches, fear, fights, injury and death; plus the shared `hunt`
// behaviour used by police officers and hostile characters. Owner: LIFE.
import * as THREE from 'three';
import { occupantOf, carLeftAt } from '../player/occupant.js';
import { Crowd, POSE, createFootpaths, makeLook, KHAKI, ELITE, WHITES } from './crowd.js';
import { Instances, clamp, wrap, approach, turnTo, headingTo, isPlayer, num, TAU } from './util.js';
import { traitsOf } from '../player/looks.js';
import { strideLength } from '../player/clips.js';
import { pointInPoly } from '../world/mapdata.js';
import { createTalk } from './talk.js';
import { createManners } from './manners.js';
import { createBarks } from './barks.js';

const CHAR_IN = 40, CHAR_OUT = 47, CHAR_MAX = 24, CHAR_FIRST = 3, R_WALK = 105, R_SLOT = 100;
const CAP = 230, WALKERS = 74, SLOTTED = 72, STROLLERS = 58; // people simulated around the viewer
const VIEW_FILL = 44; // people put in clear view of the camera when a scene is first filled
const SCARED = { flee: 1, cower: 1, fall: 1, dead: 1, pulledOut: 1, hit: 1 };
const clipOf = { stand: 'idle' };

export function createPeds(G, nav, traffic) {
  const net = nav.net, col = G.world.colliders, fp = createFootpaths(G);
  const rng = G.rng.stream('peds');
  const crowd = new Crowd(G, 460);
  const peds = G.peds;
  const focus = traffic.focus;
  const stats = { spawned: 0, killed: 0, hit: 0, fled: 0, fights: 0, crossings: 0, punches: 0, returned: 0, unstuck: 0 };
  const slots = [], matches = [];
  let nextId = 1, stepN = 0, populated = false, lastFx = 1e9, lastFz = 1e9, slotR = R_SLOT, nChars = 0, walkers = 0, slotted = 0, strollers = 0;
  const lastP = { x: G.player.pos.x, z: G.player.pos.z }, extras = [];
  let bubbleT = 0;
  const tmp = { x: 0, z: 0, heading: 0 }, res = {}, vA = new THREE.Vector3(), vB = new THREE.Vector3();
  const P = G.player;
  // The city's day: how many people are out, how many of them by the sea, how many round the offices.
  const clock = () => G.time.clock ?? G.time.hours % 24;
  const curve = (pts) => () => {
    const h = clock();
    let i = 1;
    while (i < pts.length - 1 && pts[i][0] < h) i++;
    const [a, x] = pts[i - 1], [b, y] = pts[i];
    return x + (y - x) * clamp((h - a) / (b - a), 0, 1);
  };
  const timeFactor = curve([[0, 0.4], [1.5, 0.2], [4.5, 0.18], [6, 0.5], [8, 0.9], [9, 1], [21.5, 1], [23, 0.65], [24, 0.4]]);
  const seaTime = curve([[0, 0.6], [2, 0.3], [5, 0.4], [6.2, 0.9], [8.5, 0.6], [11, 0.35], [15, 0.4], [17, 1], [21.5, 1], [24, 0.6]]);
  const officeTime = curve([[0, 0.3], [7.5, 0.5], [8.8, 1.8], [13, 1.7], [18.2, 1.8], [20, 0.8], [24, 0.3]]);
  const OFFICE = /^(dn|vn|np|wh|sv|bp|sbs[345]|mc|mg[13]|pm|hs)/;

  // ---------- creation ----------
  function make(role, x, z, heading, o = {}) {
    const r = G.rng.stream('pedlook');
    const p = {
      id: nextId++, role, pos: new THREE.Vector3(x, 0, z), heading, vel: new THREE.Vector3(), state: o.state || 'idle',
      health: o.health ?? (role === 'cop' ? 100 : role === 'thug' ? 100 : 60), character: null,
      hostile: !!o.hostile, armed: o.weapon || (typeof o.armed === 'string' ? o.armed : o.armed ? 'pistol' : false), weapon: o.weapon || (typeof o.armed === 'string' ? o.armed : o.armed ? 'pistol' : null), radius: 0.35,
      seed: o.seed ?? r.int(1, 1e6), look: o.look || (role === 'cop' ? (o.elite ? ELITE : KHAKI) : role === 'cricketer' ? WHITES : makeLook(r)),
      scale: o.figure?.build.height ?? r.range(0.93, 1.06), figure: o.figure || null, haul: o.haul || null, pace: r.range(1.05, 1.55), brave: r.next(),
      onRoad: false, chatT: 0, partner: null, afterChat: null, handsT: 0, sayT: 0, scoldT: 0, was: '', brolly: null, persist: o.persist ?? (role === 'mission' || role === 'thug' || !!o.hostile), elite: !!o.elite,
      edge: null, slot: null, match: null, clip: '', clipT: 0, y: 0, phase: r.range(0, 6), amp: 0,
      t: 0, dx: 0, dz: 0, run: 0, fx: 0, fz: 0, ax: 0, az: 0, dead: false, gone: false, stuckT: 0, dodgeT: 0,
      slow: 1, pauseT: 0, pauseClip: 'idle', mate: null,
      sees: false, seesT: 0, shotT: r.range(0.4, 1.2), burst: 0, arrestT: 0, punchT: 0, route: null, routeI: 0, routeT: 0, whisk: 0,
      area: null, from: null, goalPt: null, rest: '', side: 0, hug: false, ret: null, after: '', tx: undefined, ddx: 0, ddz: 0, fleeH: 0, blindT: 0, sideS: 0, speed: 0, beat: false, goal: null, mayShoot: false,
      lie: 0, seatY: 0, crimeT: -9, name: o.name || null, unit: o.unit || null, cover: null, maxHealth: 0, blip: o.blip,
      isPed: true, mission: !!o.mission, persistent: !!o.persistent,
    };
    p.maxHealth = p.health;
    { const g = role === 'civilian' && p.look ? traitsOf(p.look).gait : 0; if (g === 3) p.pace *= 0.68; else if (role === 'cop' && !o.hostile) p.pace = 1.05; else if (g === 0) p.pace *= 1.08; }
    p.y = p.pos.y = groundY(x, z);
    p.damage = (amount, info) => damage(p, amount, info || {});
    p.flee = (fx, fz) => startFlee(p, fx, fz);
    p.remove = () => remove(p);
    peds.push(p);
    stats.spawned++;
    return p;
  }

  // Public: spawn someone who lives until removed (missions) or until out of sight (everyone else).
  function spawn(role, x, z, heading, o = {}) {
    const car = o.vehicle || (role === 'driver' && !o.look ? carLeftAt(G, x, z) : null); // the one who sat in it, not a stranger
    if (car && !o.elite) { const q = occupantOf(G, car, o.seat || 0, role === 'cop'); o = { ...o, look: q.look || o.look, seed: q.figure.seed, figure: q.figure }; }
    if (peds.length > CAP + 24) dropFarthest();
    const p = make(role, x, z, heading, o);
    if (o.state === 'pulledOut') { p.t = 1.5; p.state = 'pulledOut'; p.persist = false; }
    else if (o.state === 'flee') startFlee(p, x - Math.sin(heading), z + Math.cos(heading));
    else if (o.state === 'fight') { p.state = 'fight'; p.t = 14; stats.fights++; }
    else if (p.hostile) p.state = 'hunt';
    giveCharacter(p);
    return p;
  }

  // Nobody stands on top of the player when they appear somewhere: at boot, after a respawn, after a teleport.
  function makeRoom(force) {
    const moved = Math.hypot(P.pos.x - lastP.x, P.pos.z - lastP.z);
    lastP.x = P.pos.x; lastP.z = P.pos.z;
    if (!force && (moved < 4 || P.vehicle || P.mode === 'train')) return;
    bubbleT = G.time.t + 5;
    for (const p of [...peds]) {
      if (p.mission || p.persistent || p.persist || p.unit || d2(p, P.pos.x, P.pos.z) > 7.5) continue;
      if (p.slot) p.slot.cool = G.time.t + 60;
      if (p.match) p.match.lost(p);
      remove(p);
    }
  }
  G.events.on('player:respawn', () => makeRoom(true));

  function dropFarthest() {
    let b = null, bd = 0;
    for (const p of peds) { if (p.persist || p.persistent || p.mission || p.role === 'cop' || p.match) continue; const d = d2(p, focus.x, focus.z); if (d > bd) { bd = d; b = p; } }
    if (b) remove(b);
  }
  function remove(p) {
    if (p.gone) return;
    p.gone = true;
    takeCharacter(p);
    if (p.slot) { p.slot.ped = null; p.slot = null; }
    if (p.match) p.match.lost(p);
    const i = peds.indexOf(p);
    if (i >= 0) peds.splice(i, 1);
  }
  const d2 = (p, x, z) => (p.pos.x - x) * (p.pos.x - x) + (p.pos.z - z) * (p.pos.z - z);
  const groundY = (x, z) => { const y = G.world.groundY(x, z); return isFinite(y) ? Math.max(-0.3, y) : 0; };
  const eyeD2 = (p) => Math.min(d2(p, focus.cx, focus.cz), d2(p, P.pos.x, P.pos.z));

  // ---------- characters (full bodies near the player) ----------
  function giveCharacter(p) {
    if (p.character || p.gone || !G.characters?.create) return false;
    if (nChars >= CHAR_MAX) {
      let far = null, fd = eyeD2(p) + 16;
      for (const q of peds) if (q.character && q !== p) { const d = eyeD2(q); if (d > fd) { fd = d; far = q; } }
      if (!far) return false;
      takeCharacter(far);
    }
    const hex = (c) => new THREE.Color(c[0], c[1], c[2]).getHex(THREE.LinearSRGBColorSpace);
    try {
      const f = p.look.female, crowdRole = p.role === 'civilian' || p.role === 'driver';
      p.character = G.characters.create((p.name && G.scenes?.lookOf(p.name)) || p.figure || {
        build: { height: p.scale }, seed: p.seed, role: p.elite ? 'cop' : p.role,
        outfit: !crowdRole ? null : p.look.skirt ? 'sari' : f ? (p.seed % 2 ? 'salwar' : 'jeansW') : null,
        palette: p.elite ? { top: 0x14161a, bottom: 0x14161a, cap: 0x0a0b0d, belt: 0x050506, shoe: 0x0a0a0a, accent: 0x3a3f46 } : crowdRole ? { top: hex(p.look.top), bottom: hex(p.look.bottom) } : null,
      });
    } catch (err) { p.character = null; if (!giveCharacter.warned) { giveCharacter.warned = true; G.errors.push(`life: characters.create failed: ${err.message}`); } }
    if (!p.character) return false;
    if (p.character.root && !p.character.root.parent) G.scene.add(p.character.root);
    nChars++;
    p.clip = '';
    p.character.setPose?.(p.pos.x, p.pos.y, p.pos.z, p.heading);
    if (p.armed) G.combat?.attachWeapon?.(p, p.weapon);
    return true;
  }
  function takeCharacter(p) {
    if (!p.character) return;
    const c = p.character;
    p.character = null; nChars--;
    try { c.dispose?.(); } catch { /* the owner logs it */ }
    if (c.root?.parent) c.root.parent.remove(c.root);
  }
  function manageCharacters(budget) {
    for (const p of peds) if (p.character && eyeD2(p) > CHAR_OUT * CHAR_OUT) takeCharacter(p);
    if (!G.characters?.create) return;
    for (const p of peds) if (!p.character && d2(p, focus.cx, focus.cz) < 64) giveCharacter(p); // nobody at talking distance waits a turn for a face
    for (let n = 0; n < budget; n++) {
      let best = null, bd = CHAR_IN * CHAR_IN;
      for (const p of peds) if (!p.character) { const d = eyeD2(p) * (p.role === 'cop' || p.hostile ? 0.3 : 1); if (d < bd) { bd = d; best = p; } }
      if (!best || !giveCharacter(best)) return;
    }
  }
  function play(p, name, opts) {
    if (p.clip === name) return;
    p.clip = name;
    if (p.character) try { p.character.play?.(name, opts || {}); } catch { /* unknown clip */ }
  }

  // ---------- walking the footpath graph ----------
  function setPath(p, road, side, s, dir) {
    const w = fp.width(road, side);
    p.edge = { type: 0, road, side, s, dir, off: fp.midOff(road, side) + side * rngOff(p, w), pts: null, u: 0, len: 0, to: null, node: null };
  }
  const rngOff = (p, w) => (p.brave * 0.88 - 0.42) * Math.max(0, w - 1.1); // anywhere across the width, a step in from the kerb and the wall
  // Benches, stalls, bins and poles stand on the footpath: shift sideways before reaching one.
  function sidestep(p, e, dt) {
    if (e.offT === undefined || e.base === undefined) { e.offT = e.base = e.off; } // one without the other once made the whole sum NaN
    if ((stepN + p.id) % 8 === 0) {
      const r = e.road, lo = r.half + 0.45, hi = r.half + fp.width(r, e.side) - 0.45;
      const free = (off) => {
        for (const ahead of [0.3, 1.3, 2.3]) {
          net.offsetPoint(r, clamp(e.s + e.dir * ahead, r.sA, r.sB), off, tmp);
          if (col.blocked(tmp.x, tmp.z, 0.36)) return false;
        }
        return true;
      };
      if (e.offT !== e.base && free(e.base)) e.offT = e.base;
      else if (!free(e.offT)) {
        const m = Math.abs(e.off);
        for (const d of [0.45, -0.45, 0.9, -0.9, 1.35, -1.35, 1.9, -1.9, 2.6, -2.6]) if (m + d > lo && m + d < hi && free(e.side * (m + d))) { e.offT = e.side * (m + d); break; }
      }
    }
    e.off = approach(e.off, e.offT, 1.5 * dt);
  }
  function carrot(p, ahead, out) {
    const e = p.edge;
    if (e.type === 0) {
      net.offsetPoint(e.road, clamp(e.s + e.dir * ahead, e.road.sA, e.road.sB), e.off, out);
      if (e.dir < 0) out.heading = wrap(out.heading + Math.PI);
      return out;
    }
    let u = Math.min(e.len, e.u + ahead);
    const pts = e.pts;
    for (let i = 1; i < pts.length; i++) {
      const dx = pts[i].x - pts[i - 1].x, dz = pts[i].z - pts[i - 1].z, l = Math.hypot(dx, dz);
      if (u <= l || i === pts.length - 1) { const t = l > 0 ? Math.min(1, u / l) : 1; out.x = pts[i - 1].x + dx * t; out.z = pts[i - 1].z + dz * t; out.heading = headingTo(dx, dz);
        if (e.type === 1 && e.node) { const nx = out.x - e.node.x, nz = out.z - e.node.z, nl = Math.hypot(nx, nz) || 1; const m = p.brave * 0.8 + (p.mate && p.id > p.mate.id ? 0.72 : 0); out.x += (nx / nl) * m; out.z += (nz / nl) * m; } // each a little further from the kerb
        return out;
      }
      u -= l;
    }
    return out;
  }
  const polyLen = (pts) => { let l = 0; for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); return l; };

  // The way round a corner, kept off the carriageway: where the drawn line cuts across it (junctions
  // that are not square) the line is pushed back from the middle until it is on the footpath.
  function cornerWay(c) {
    if (c.way) return c.way;
    const out = [], n = c.node || c.pts[0], road = (x, z) => G.world.surface(x, z) === 'road' || net.surface(x, z) === 'road';
    for (let i = 0; i < c.pts.length; i++) {
      const a = c.pts[Math.max(0, i - 1)], b = c.pts[i], k = i ? Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 1.5)) : 1;
      for (let j = i ? 1 : k; j <= k; j++) {
        const x = a.x + ((b.x - a.x) * j) / k, z = a.z + ((b.z - a.z) * j) / k, dx = x - n.x, dz = z - n.z, l = Math.hypot(dx, dz) || 1;
        let q = { x, z };
        if (road(x, z)) find: for (let m = 0.6; m <= 9; m += 0.6) for (let t = 0; t < 16; t++) { // the nearest footpath, outwards first
          const an = Math.atan2(dz / l, dx / l) + (t % 2 ? -1 : 1) * Math.ceil(t / 2) * (Math.PI / 8), X = x + Math.cos(an) * m, Z = z + Math.sin(an) * m;
          if (!road(X, Z) && !col.blocked(X, Z, 0.4)) { q = { x: X + Math.cos(an) * 0.4, z: Z + Math.sin(an) * 0.4 }; break find; }
        }
        out.push(q);
      }
    }
    return (c.way = out);
  }
  // At a corner: keep going round it, cross the road, or turn back.
  function nextEdge(p) {
    const e = p.edge;
    if (e.type === 0) {
      const end = e.dir > 0 ? 'b' : 'a', c = fp.cornerAt(e.road, e.side, end), r = rng.next();
      if (r < 0.3 || !c) return startCross(p, e.road, e.side, end);
      if (r > 0.95) { e.dir = -e.dir; return; }
      const way = cornerWay(c);
      p.edge = { type: 1, pts: way, u: 0, len: polyLen(way), to: c.to, road: null, side: 0, s: 0, dir: 1, off: 0, node: c.node };
      return;
    }
    if (e.type === 2) p.onRoad = false;
    const v = e.to;
    if (e.type === 1 && rng.chance(0.28)) return startCross(p, v.road, v.side, v.end);
    setPath(p, v.road, v.side, fp.station(v.road, v.end), v.end === 'a' ? 1 : -1);
  }
  function startCross(p, road, side, end) {
    const s = fp.station(road, end), A = net.offsetPoint(road, s, side * (road.half + 0.9)), B = net.offsetPoint(road, s, -side * (road.half + 0.9));
    let k = 0;
    for (const q of peds) { const e = q.edge; if (q !== p && e && e.type === 2 && !e.go && e.road === road && e.side === side && e.end === end && !q.dead) k++; }
    let j = 0, X = A.x, Z = A.z;
    for (let t = 0; t < 6; t++, k++) { // four abreast, then a row behind, nobody quite in line
      j = [-0.5, 0.45, -1.4, 1.35][k % 4] + rng.range(-0.18, 0.18);
      const back = side * (Math.floor(k / 4) % 3) * 0.95 + side * rng.range(0, 0.3);
      X = A.x + Math.sin(A.heading) * j + Math.cos(A.heading) * back; Z = A.z - Math.cos(A.heading) * j + Math.sin(A.heading) * back;
      if (!col.blocked(X, Z, 0.35) && !peds.some((q) => q !== p && !q.dead && d2(q, X, Z) < 0.4)) break;
    }
    const pts = [{ x: X, z: Z }, { x: B.x + Math.sin(A.heading) * j, z: B.z - Math.cos(A.heading) * j }];
    p.edge = { type: 2, pts, u: 0, len: polyLen(pts), to: { road, side: -side, end }, road, side, s, dir: 1, off: 0, node: net.nodes.get(end === 'a' ? road.a : road.b), end, go: false, wait: 0 };
  }
  // Safe to step out? Red for this road at signals; a gap in the traffic everywhere.
  const gates = new Map();
  function canCross(p, e) {
    const signalled = e.node.kind === 'signal';
    if (!signalled) { // people gather and cross in a bunch, then the traffic gets its turn
      const k = e.road.index * 2 + (e.end === 'b' ? 1 : 0), g = gates.get(k) ?? -99, t = G.time.t - g;
      const rest = e.node.kind === 'roundabout' ? 36 : 15;
      if (t > 2.2 && t < rest) return false;
      if (!gapFor(p, e, false)) return false;
      if (t >= rest) gates.set(k, G.time.t);
      return true;
    }
    return gapFor(p, e, true);
  }
  function gapFor(p, e, signalled) {
    if (e.wait < 20 && traffic.pressed(e.road, e.end)) return false;
    if (signalled && net.signal(e.node.id, e.road, G.time.t) !== 'red') return false;
    const need = Math.min(15, (e.len / Math.max(1.8, p.pace * 1.35)) * 0.85);
    if (signalled && (net.signal(e.node.id, e.road, G.time.t + need) !== 'red' || net.signal(e.node.id, e.road, G.time.t + need * 0.5) !== 'red')) return false;
    const nerve = clamp(1 - e.wait / 25, 0.35, 1);
    for (let d = 0; d < 2; d++) {
      const road = e.road, dir = d ? 1 : -1, len = road.sB - road.sA, u0 = dir > 0 ? e.s - road.sA : road.sB - e.s;
      for (const a of traffic.lists[road.index * 2 + d]) {
        const gap = u0 - a.u;
        if (gap > -a.hz - 1 && gap < a.hz + 1.5) return false;
        if (gap > 0 && a.v > 1.2 && gap - a.hz < a.v * (signalled ? 2.2 : 4.2) * nerve) return false;
      }
    }
    const x = e.pts[0].x, z = e.pts[0].z;
    for (const v of G.vehicles) if (!v.ai?.agent && Math.abs(v.speed) > 3) {
      const dx = x - v.pos.x, dz = z - v.pos.z, d = Math.hypot(dx, dz);
      if (d < Math.abs(v.speed) * 3.5 && (dx * v.vel.x + dz * v.vel.z) > 0.5 * d * Math.abs(v.speed)) return false;
    }
    return true;
  }

  function loiter(p) {
    const e = p.edge;
    p.pauseT = rng.range(5, 16); p.pauseClip = rng.pick(['phone', 'phone', 'idle', 'idle']);
    net.offsetPoint(e.road, clamp(e.s, e.road.sA, e.road.sB), e.off, tmp);
    p.tx = wrap(tmp.heading + e.side * (Math.PI / 2) * (p.pauseClip === 'idle' && rng.chance(0.6) ? 1 : -1) + rng.range(-0.7, 0.7));
  }
  function stepWalk(p, dt, near) {
    const e = p.edge;
    if (!e) { p.state = 'return'; return; }
    let speed = p.pace * (G.weather.rain > 0.4 ? 1.35 : 1); const deep = G.weather.flood > 0 ? G.world.floodDepth(p.pos.x, p.pos.z) : 0; if (deep > 0.05) speed *= 1 - 0.65 * Math.min(1, deep / 0.4); // wading
    if (e.type === 2) {
      if (!e.go) {
        e.wait += dt;
        if ((stepN + p.id) % 15 === 0 && canCross(p, e)) { e.go = true; p.onRoad = true; stats.crossings++; }
        const dx = e.pts[0].x - p.pos.x, dz = e.pts[0].z - p.pos.z, d = Math.hypot(dx, dz);
        if (near && d > 0.5) want(p, dx / d, dz / d, Math.min(speed, d * 2));
        else if (!near && d > 0.3) { const m = Math.min(d, speed * dt); p.pos.x += (dx / d) * m; p.pos.z += (dz / d) * m; p.heading = headingTo(dx, dz); }
        else { p.dx = p.dz = 0; p.tx = headingTo(e.pts[1].x - e.pts[0].x, e.pts[1].z - e.pts[0].z); }
        play(p, d > 0.6 ? 'walk' : 'idle');
        if (e.wait > 45) { const v = e.to; setPath(p, v.road, e.side, e.s, v.end === 'a' ? 1 : -1); }
        return;
      }
      speed = Math.max(speed * 1.35, 1.8);
      { // whether or not anybody is watching: cars with real bodies are about
        if ((stepN + p.id) % 4 === 0 || !near) { const L = e.len || 1; e.car = carAhead(p, (e.pts[1].x - e.pts[0].x) / L, (e.pts[1].z - e.pts[0].z) / L); }
        if (e.car === 1) { p.tx = headingTo(e.pts[1].x - e.pts[0].x, e.pts[1].z - e.pts[0].z); play(p, 'idle'); if (!near) p.vel.x = p.vel.z = 0; else p.dx = p.dz = 0; return; }
        if (e.car === 2) speed = 3.4; // caught in front of one: get out of the way
      }
    }
    if (e.type === 0) {
      if (p.pauseT > 0) { // looking at the phone, or at the shops, or at nothing
        p.pauseT -= dt; p.dx = p.dz = 0;
        if (!near) p.vel.x = p.vel.z = 0;
        play(p, p.pauseClip);
        return;
      }
      if ((stepN + p.id) % 240 < 3 && p.brave > 0.55 && !p.mate && p.role === 'civilian' && rng.chance(0.03)) return loiter(p);
    }
    play(p, 'walk');
    speed *= p.slow;
    if (e.type === 0) sidestep(p, e, dt);
    if (near) {
      carrot(p, 1.1, tmp);
      const dx = tmp.x - p.pos.x, dz = tmp.z - p.pos.z, d = Math.hypot(dx, dz);
      if (d < 2.6) advance(p, e, speed * dt); else p.stuckT += dt;
      if (d < 1.4) p.stuckT = 0;
      if (p.stuckT > 5) {
        p.stuckT = 0; stats.unstuck++;
        if (!traffic.visible(p.pos.x, p.pos.z) || d > 12) { carrot(p, 0, tmp); p.pos.x = tmp.x; p.pos.z = tmp.z; }
        else if (e.type === 0) { e.off = e.offT = e.base = fp.midOff(e.road, e.side) + e.side * rng.range(-0.3, 0.3) * fp.width(e.road, e.side); if (rng.chance(0.5)) e.dir = -e.dir; }
        else nextEdge(p);
      }
      if (d > 0.05) want(p, dx / d, dz / d, speed * clamp(d, 0.4, 1.5));
    } else {
      advance(p, e, speed * dt);
      carrot(p, 0, tmp);
      p.vel.x = Math.sin(tmp.heading) * speed; p.vel.z = -Math.cos(tmp.heading) * speed;
      p.pos.x = tmp.x; p.pos.z = tmp.z; p.heading = turnTo(p.heading, tmp.heading, 5 * dt);
      if ((stepN + p.id) % 6 === 0) p.hug = col.blocked(tmp.x, tmp.z, 0.8);
      if (p.hug) { col.resolveCircle(tmp.x, tmp.z, 0.3, 0.5, res); if (res.hit) { p.pos.x = res.x; p.pos.z = res.z; } }
    }
  }
  // A moving vehicle about to pass where this person is heading: 1 wait for it, 2 already in its path, 0 clear.
  function carAhead(p, ux, uz) {
    for (const v of G.vehicles) {
      const rx = p.pos.x - v.pos.x, rz = p.pos.z - v.pos.z, s = Math.hypot(v.vel.x, v.vel.z);
      if (s < 0.4 || rx * rx + rz * rz > (v.radius + 4 + s * 1.6) ** 2) continue;
      const c = Math.cos(v.heading), sn = Math.sin(v.heading), far = v.hz + 0.7 + s * 0.9 + s * s * 0.09;
      const inside = (k, m) => { const x = rx + ux * k, z = rz + uz * k, f = x * sn - z * c; return Math.abs(x * c + z * sn) < v.hx + m && f > -v.hz - 0.4 && f < far; };
      if (inside(0, 0.45)) return 2;
      if (inside(0.7, 0.5) || inside(1.5, 0.5)) return 1;
    }
    return 0;
  }
  function advance(p, e, d) {
    if (e.type === 0) {
      e.s += e.dir * d;
      if (e.dir > 0 ? e.s >= e.road.sB - 2.2 : e.s <= e.road.sA + 2.2) nextEdge(p);
    } else { e.u += d; if (e.u >= e.len) nextEdge(p); }
  }
  const want = (p, dx, dz, speed) => { p.dx = dx * speed; p.dz = dz * speed; };

  // ---------- fear ----------
  function startFlee(p, fx, fz, t) {
    if (p.dead || p.state === 'fall' || p.role === 'cop') return;
    if (p.hostile) return;
    if (p.slot) { p.slot.ped = null; p.slot.cool = G.time.t + 60; p.slot = null; }
    if (p.match) p.match.disturb();
    if (p.state !== 'flee') stats.fled++;
    p.state = 'flee'; p.seatY = 0;
    p.t = t || rng.range(7, 13); p.fx = fx; p.fz = fz; p.fleeH = wrap(headingTo(p.pos.x - fx, p.pos.z - fz) + rng.range(-0.5, 0.5));
    p.run = rng.range(4.2, 5.6);
    p.edge = null; p.dodgeT = 0;
  }
  const isBlocked = (x, z) => {
    if (col.blocked(x, z, 0.4)) return true;
    const s = G.world.surface(x, z);
    return s === 'water';
  };
  function stepFlee(p, dt) {
    p.t -= dt;
    if ((stepN + p.id) % 12 === 0) {
      let h = p.fleeH;
      const away = headingTo(p.pos.x - p.fx, p.pos.z - p.fz);
      if (Math.abs(wrap(h - away)) > 1.3) h = away;
      for (const da of [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 2.4]) {
        const a = wrap(h + da * (p.brave > 0.5 ? 1 : -1)), sx = Math.sin(a), sz = -Math.cos(a);
        if (!isBlocked(p.pos.x + sx * 1.6, p.pos.z + sz * 1.6) && !isBlocked(p.pos.x + sx * 3.4, p.pos.z + sz * 3.4)) { h = a; break; }
      }
      p.fleeH = h;
      p.onRoad = net.surface(p.pos.x, p.pos.z) === 'road';
    }
    want(p, Math.sin(p.fleeH), -Math.cos(p.fleeH), p.run);
    play(p, 'flee');
    if (p.t <= 0) { p.state = 'return'; p.onRoad = false; stats.returned++; }
  }
  // Walk back to the nearest footpath and carry on.
  function stepReturn(p, dt) {
    if (!p.ret) {
      const h = net.nearest(p.pos.x, p.pos.z, 140);
      if (!h) { p.t = 99; if (!traffic.visible(p.pos.x, p.pos.z)) remove(p); return; }
      const side = h.side >= 0 ? 1 : -1, s = clamp(h.s, h.road.sA + 3, h.road.sB - 3);
      p.ret = { road: h.road, side, s, t: 0 };
    }
    const r = p.ret;
    r.t += dt;
    net.offsetPoint(r.road, r.s, fp.midOff(r.road, r.side), tmp);
    const dx = tmp.x - p.pos.x, dz = tmp.z - p.pos.z, d = Math.hypot(dx, dz);
    if (d < 1.6 || r.t > 40) { setPath(p, r.road, r.side, r.s, p.brave > 0.5 ? 1 : -1); p.ret = null; p.state = 'walk'; p.onRoad = false; return; }
    steerAround(p, dx / d, dz / d, p.pace);
    play(p, 'walk');
  }
  // Head for a direction but slide round whatever static is in the way.
  function steerAround(p, dx, dz, speed) {
    if ((stepN + p.id) % 9 === 0) {
      const h = headingTo(dx, dz);
      let best = 0;
      if (isBlocked(p.pos.x + dx * 1.5, p.pos.z + dz * 1.5)) {
        const s = p.whisk < 0 ? -1 : 1;
        best = s * 2.6;
        for (const da of [0.6, -0.6, 1.2, -1.2, 1.8, -1.8]) { const a = h + da * s; if (!isBlocked(p.pos.x + Math.sin(a) * 1.7, p.pos.z - Math.cos(a) * 1.7)) { best = da * s; break; } }
      }
      p.whisk = best;
    }
    if (p.whisk) { const h = headingTo(dx, dz) + p.whisk; dx = Math.sin(h); dz = -Math.cos(h); }
    want(p, dx, dz, speed);
  }

  // ---------- injury ----------
  function crime(type, p, by) {
    if (G.time.t - p.crimeT < 0.4) return;
    p.crimeT = G.time.t;
    G.events.emit('crime', { type, severity: type.startsWith('kill') ? 3 : 1, x: p.pos.x, z: p.pos.z, by });
  }
  function damage(p, amount, info) {
    if (p.role === 'cop' && info.by && info.by.role === 'cop') return; // officers do not cut each other down
    if (p.dead || p.gone) return;
    amount = num(amount, 10);
    const player = isPlayer(G, info.by), vehicle = info.weapon === 'vehicle' || info.kind === 'runover';
    p.health -= amount;
    stats.hit++;
    p.character?.flinch?.(1);
    if (vehicle && !player) (stats.aiHits ??= []).push([+G.time.t.toFixed(0), p.state, p.edge?.type ?? '-', p.edge?.go ?? '', net.surface(p.pos.x, p.pos.z), info.vehicle?.type, +(info.speed || 0).toFixed(1), info.vehicle?.driver, info.vehicle?.ai?.agent?.why, +p.pos.x.toFixed(0), +p.pos.z.toFixed(0)].join(' '));
    const dx = num(info.dirX, 0), dz = num(info.dirZ, 0);
    const fx = info.x ?? (p.pos.x - dx), fz = info.z ?? (p.pos.z - dz);
    G.events.emit('ped:hit', { ped: p, by: info.by, weapon: info.weapon, amount });
    if (info.weapon !== 'fist' && !vehicle) G.render?.particles?.emit?.('blood', p.pos.x, p.pos.y + 1.2, p.pos.z, { count: 4, dx, dz });
    if (p.health <= 0) { kill(p, info, vehicle, dx, dz); if (player) crime(p.role === 'cop' ? 'killCop' : 'killPed', p, info.by); return; }
    if (player) crime(p.role === 'cop' ? 'hitCop' : 'hitPed', p, info.by);
    if (vehicle || amount >= 45 || info.kind === 'explosion') {
      knock(p, dx, dz, vehicle ? 3 + amount * 0.05 : 3); p.state = 'fall'; p.t = 2.6; p.after = p.role === 'cop' || p.hostile ? 'hunt' : 'flee';
      play(p, 'fall');
    } else if (p.state !== 'fall') {
      if (p.role !== 'cop' && !p.hostile) p.after = info.weapon === 'fist' && (p.brave > 0.68 || p.state === 'fight') ? 'fight' : 'flee';
      else p.after = 'hunt';
      p.state = 'hit'; p.t = 0.38; p.clip = ''; play(p, 'hit', { fade: 0.03 });
      p.vel.x += dx * 1.6; p.vel.z += dz * 1.6;
    }
    if (p.slot) { p.slot.ped = null; p.slot.cool = G.time.t + 60; p.slot = null; p.seatY = 0; }
    p.fx = fx; p.fz = fz;
    if (p.match) p.match.disturb();
    scare(p.pos.x, p.pos.z, 13, 0.6, p);
  }
  function knock(p, dx, dz, v) {
    const l = Math.hypot(dx, dz) || 1;
    p.vel.x = (dx / l) * Math.min(v, 9); p.vel.z = (dz / l) * Math.min(v, 9);
  }
  function kill(p, info, vehicle, dx, dz) {
    p.dead = true; p.state = 'dead'; p.health = 0; p.t = 0; p.onRoad = false; p.hostile = false; p.persist = false;
    if (p.slot) { p.slot.ped = null; p.slot.cool = G.time.t + 120; p.slot = null; p.seatY = 0; }
    knock(p, dx, dz, vehicle ? 7 : 1.5);
    p.clip = ''; play(p, 'dead');
    stats.killed++;
    if (p.match) p.match.disturb();
    G.events.emit('ped:killed', { ped: p, by: info.by, weapon: info.weapon, amount: 0 });
    scare(p.pos.x, p.pos.z, 24, 1, p);
  }

  // Everyone within r of a frightening thing reacts according to nerve.
  function scare(x, z, r, strength, except) {
    for (const p of peds) {
      if (p === except || p.dead || p.role === 'cop' || p.hostile || p.role === 'mission' || p.state === 'fall' || p.state === 'pulledOut' || p.state === 'fight') continue;
      const d = Math.sqrt(d2(p, x, z));
      if (d > r) continue;
      if (p.state === 'cower' || p.state === 'flee') { if (p.state === 'flee') p.t = Math.max(p.t, 5); continue; }
      if (d > r * 0.6 && rng.next() > strength) continue;
      if (strength > 0.7 && d < r * 0.6 && p.brave < 0.22) {
        if (p.slot) { p.slot.ped = null; p.slot.cool = G.time.t + 60; p.slot = null; p.seatY = 0; }
        if (p.match) p.match.disturb();
        p.state = 'cower'; p.t = rng.range(4, 8); p.fx = x; p.fz = z; p.edge = null;
      } else startFlee(p, x, z);
    }
  }
  G.events.on('weapon:fired', (e) => { if (e.weapon && e.weapon !== 'fist') scare(num(e.x, P.pos.x), num(e.z, P.pos.z), 48, 0.9); });
  G.events.on('explosion', (e) => scare(e.x, e.z, 85, 1));
  G.events.on('crime', (e) => { if (e.type !== 'gunfire' && e.type !== 'theft') scare(num(e.x, P.pos.x), num(e.z, P.pos.z), 20, 0.6); });
  G.events.on('vehicle:collision', (e) => { if (e.a?.driver === 'player' && e.a.speed > 9) scare(e.x ?? e.a.pos.x, e.z ?? e.a.pos.z, 12, 0.4); });
  G.events.on('player:respawn', () => { for (const p of [...peds]) if (p.state === 'fight') { p.state = 'return'; p.ret = null; } });

  // Vehicles bearing down on people: jump clear.
  function watchTraffic(p) {
    if (p.dead || p.state === 'fall') return;
    for (const v of G.vehicles) {
      const dx = p.pos.x - v.pos.x, dz = p.pos.z - v.pos.z, D = dx * dx + dz * dz, s = Math.abs(v.speed);
      if (D > 484 || s < 4) continue;
      const lane = v.ai?.agent && v.driver === 'ai' && !p.onRoad; // ordinary traffic beside a footpath is nothing new
      if (lane && D > 80) continue;
      const ux = v.vel.x / s, uz = v.vel.z / s, along = dx * ux + dz * uz;
      if (along < 0 || along > s * 1.25 + 3) continue;
      const lat = dx * uz * -1 + dz * ux; // signed distance off its line
      if (Math.abs(lat) > v.hx + (lane ? 0.45 : 1.1)) continue;
      const side = lat >= 0 ? 1 : -1;
      p.dodgeT = 0.55; p.ddx = -uz * side; p.ddz = ux * side;
      if (v.driver === 'player' && !p.hostile && p.role !== 'cop' && p.role !== 'mission' && s > 7) startFlee(p, v.pos.x, v.pos.z, rng.range(3, 6));
      p.dodgeT = 0.55;
      return;
    }
  }

  // ---------- fighting and hunting ----------
  const dmgPlayer = (amount, by, kind) => {
    if (G.combat?.damagePlayer) G.combat.damagePlayer(amount, { by, kind });
    else if (!P.god) { P.health = Math.max(0, P.health - amount); G.events.emit('player:damaged', { amount, by }); }
  };
  const alive = () => P.mode !== 'dead' && P.mode !== 'busted' && P.health > 0;
  function stepFight(p, dt) {
    p.t -= dt; p.punchT -= dt;
    const dx = P.pos.x - p.pos.x, dz = P.pos.z - p.pos.z, d = Math.hypot(dx, dz);
    if (p.t <= 0 || d > 22 || !alive() || (P.vehicle && d > 6 && P.speed > 4)) { if (p.brave < 0.5) startFlee(p, P.pos.x, P.pos.z); else { p.state = 'return'; p.ret = null; } return; }
    p.tx = headingTo(dx, dz);
    if (d > 0.95) { steerAround(p, dx / d, dz / d, 3.6); if (p.punchT < 0.5) play(p, 'run'); }
    else { p.dx = p.dz = 0; punch(p, d); }
  }
  function punch(p, d) {
    if (p.punchT > 0) { if (p.punchT < 0.55) play(p, 'idle'); return; }
    p.punchT = rng.range(0.9, 1.5); p.clip = ''; if (p.character) p.character.mark = P.vehicle ? null : P.character || null; play(p, 'punch', { loop: false });
    stats.punches++;
    if (!P.vehicle && d < 1.7 && rng.chance(0.65)) dmgPlayer(rng.range(4, 8), p, 'melee');
  }

  // Go after the player: used by hostile characters and by police officers (police.js sets
  // p.goal, p.mayShoot, p.arrest and p.cover).
  function stepHunt(p, dt) {
    const gx = p.goal ? p.goal.x : P.pos.x, gz = p.goal ? p.goal.z : P.pos.z;
    const px = P.pos.x - p.pos.x, pz = P.pos.z - p.pos.z, pd = Math.hypot(px, pz);
    p.shotT -= dt; p.punchT -= dt; p.seesT -= dt;
    if (p.seesT <= 0) {
      p.seesT = 0.35;
      p.sees = pd < (p.role === 'cop' ? 26 + 12 * P.wanted : 75) && !col.raycast(p.pos.x, p.pos.y + 1.55, p.pos.z, px, (P.pos.y + 1.1) - (p.pos.y + 1.55), pz, Math.max(0.1, pd - 0.6), notLow);
    }
    if (!alive()) { p.dx = p.dz = 0; play(p, 'idle'); return; }
    const shoot = p.armed && (p.hostile || p.mayShoot), range = p.weapon === 'rifle' ? 46 : p.weapon === 'shotgun' ? 16 : 30;
    if (shoot && p.sees && pd < range) {
      p.tx = headingTo(px, pz);
      const stand = p.weapon === 'shotgun' ? 8 : 13;
      let moving = false;
      if (p.cover) {
        const cx = p.cover.x - p.pos.x, cz = p.cover.z - p.pos.z, cd = Math.hypot(cx, cz);
        if (p.weapon === 'shotgun' && pd > 13 && !p.holdPost) p.cover = null;
        else if (cd > 0.8 && cd < 14) { steerAround(p, cx / cd, cz / cd, 4.2); moving = true; } else if (cd >= 14) p.cover = null;
      } else if (pd > stand + 8) { steerAround(p, px / pd, pz / pd, 2.6); moving = true; }
      if (p.blindT > 0.7) { // something is in the line of fire: leave cover and step out to the side, closing in
        p.cover = null;
        if (!p.sideS || p.blindT > 3) { p.sideS = p.sideS ? -p.sideS : p.id % 2 ? 1 : -1; p.blindT = 0.75; }
        const s = p.sideS, k = pd > 7 ? 0.7 : -0.1, l = Math.hypot(1, k);
        steerAround(p, (-pz / pd * s + (px / pd) * k) / l, ((px / pd) * s + (pz / pd) * k) / l, 3.4); moving = true;
      } else if (!moving) { p.dx = p.dz = 0; }
      play(p, moving ? 'run' : p.weapon === 'pistol' ? 'aimPistol' : 'aimLong');
      if ((stepN + p.id) % 12 === 0) p.blindT = clearShot(p, px / pd, pz / pd, pd) ? 0 : (p.blindT || 0) + 0.2;
      if (p.shotT <= 0) { if (!p.blindT) fire(p, pd); else p.shotT = 0.15; }
      return;
    }
    const dx = gx - p.pos.x, dz = gz - p.pos.z, d = Math.hypot(dx, dz) || 1;
    if (pd < 1.5 && !P.vehicle) {
      p.tx = headingTo(px, pz); p.dx = p.dz = 0;
      if (p.arrest) play(p, 'idle'); else punch(p, pd);
      return;
    }
    if (d < 1.2) { p.dx = p.dz = 0; play(p, 'idle'); if (p.goal) p.goal.reached = true; return; }
    const speed = p.runSpeed || (p.elite ? 5.8 : 5.1);
    if (p.sees || d < 14) { p.route = null; steerAround(p, dx / d, dz / d, d < 3 ? 3 : speed); }
    else {
      p.routeT -= dt;
      if (!p.route || p.routeT <= 0) {
        p.routeT = 4 + (p.id % 5) * 0.3;
        const r = net.route(p.pos.x, p.pos.z, gx, gz);
        p.route = r ? r.points : null; p.routeI = 1;
      }
      let q = p.route && p.route[p.routeI];
      while (q && Math.hypot(q.x - p.pos.x, q.z - p.pos.z) < 6) q = p.route[++p.routeI];
      const tx = (q ? q.x : gx) - p.pos.x, tz = (q ? q.z : gz) - p.pos.z, tl = Math.hypot(tx, tz) || 1;
      steerAround(p, tx / tl, tz / tl, speed);
    }
    play(p, 'run');
  }
  // Nobody shoots through a colleague or a passer-by who is right in front of them.
  function clearShot(p, ux, uz, d) {
    // Nor into the side of a tall vehicle, or a wall.
    for (const v of G.vehicles) {
      if (v === P.vehicle || (v.spec?.height || 1.5) < 1.3) continue;
      const rx = v.pos.x - p.pos.x, rz = v.pos.z - p.pos.z, f = rx * ux + rz * uz;
      if (f < -v.radius || f > d + v.radius || Math.abs(rx * uz - rz * ux) > v.radius) continue;
      const c = Math.cos(v.heading), s = Math.sin(v.heading), ox = -rx * c - rz * s, oz = -rx * s + rz * c, dx = ux * c + uz * s, dz = ux * s - uz * c;
      let t0 = 0.4, t1 = d; // slab test in the vehicle's frame
      for (const [o, g, h] of [[ox, dx, v.hx], [oz, dz, v.hz]]) {
        if (Math.abs(g) < 1e-5) { if (Math.abs(o) > h) { t1 = -1; } continue; }
        const a = (-h - o) / g, b = (h - o) / g;
        t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
      }
      if (t0 < t1) return false;
    }
    if (col.raycast(p.pos.x, p.pos.y + 1.42, p.pos.z, ux, (P.pos.y - p.pos.y - 0.3) / Math.max(1, d), uz, Math.max(0.1, d - 0.6))) return false;
    for (const q of peds) {
      if (q === p || q.dead) continue;
      const x = q.pos.x - p.pos.x, z = q.pos.z - p.pos.z, f = x * ux + z * uz;
      if (f > 0.3 && f < d - 0.8 && Math.abs(x * uz - z * ux) < 0.5) return false;
    }
    return true;
  }
  const notLow = (s) => !s.low && s.tag !== 'prop';

  function fire(p, dist) {
    const w = p.weapon || 'pistol';
    if (w === 'rifle') { p.burst = p.burst > 0 ? p.burst - 1 : 3; p.shotT = p.burst > 0 ? 0.13 : rng.range(0.9, 1.7) * (p.haste || 1); }
    else p.shotT = (w === 'shotgun' ? rng.range(1.2, 1.9) : rng.range(0.65, 1.3)) * (p.haste || 1);
    const v = P.speed || 0, skill = p.skill !== undefined ? p.skill : p.elite ? 0.026 : p.role === 'cop' ? 0.045 : 0.05;
    const spread = skill * (1 + v * 0.12) * (P.inCover ? 1.6 : 1);
    vA.set(p.pos.x + Math.sin(p.heading) * 0.55, p.pos.y + 1.42, p.pos.z - Math.cos(p.heading) * 0.55);
    vB.set(P.pos.x - vA.x, P.pos.y + (P.vehicle ? 0.9 : 1.15) - vA.y, P.pos.z - vA.z).normalize();
    vB.x += rng.gauss() * spread; vB.y += rng.gauss() * spread * 0.6; vB.z += rng.gauss() * spread;
    vB.normalize();
    p.character?.play?.(w === 'pistol' ? 'firePistol' : 'fireLong', { fade: 0.04, loop: false });
    p.clip = 'fire';
    stats.policeShots = (stats.policeShots || 0) + 1;
    if (G.combat?.fire) G.combat.fire(p, w, vA, vB, { damageMul: p.power || 1 });
    else {
      G.events.emit('weapon:fired', { by: p, weapon: w, x: vA.x, y: vA.y, z: vA.z, dir: vB });
      if (rng.chance(clamp(0.45 - dist * 0.008 - v * 0.02, 0.05, 0.4))) dmgPlayer(P.vehicle ? 3 : w === 'rifle' ? 7 : 9, p, 'bullet');
    }
  }

  // ---------- slots: people who belong to a place ----------
  const stood = new Map(); // places to stand, by 2 m squares
  function addSlot(x, z, heading, kind, o = {}) {
    if (!o.free) {
      if (col.blocked(x, z, 0.3)) return false;
      const h = net.nearest(x, z, 24);
      if (h && h.s > h.road.sA && h.s < h.road.sB && Math.abs(h.side) < h.road.half + 0.6) return false; // not within reach of a wing mirror
      for (const [ox, oz] of [[0.8, 0], [-0.8, 0], [0, 0.8], [0, -0.8]]) if (net.surface(x + ox, z + oz) === 'road') return false; // nor where a bus swings round a corner
    }
    if (!kind.startsWith('sit')) { // nobody is given a place where somebody else already stands
      const cx = Math.floor(x / 2), cz = Math.floor(z / 2);
      for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of stood.get((cx + i) * 4096 + cz + j) || []) if ((q.x - x) ** 2 + (q.z - z) ** 2 < 0.5) return false;
      const k = cx * 4096 + cz; (stood.get(k) || stood.set(k, []).get(k)).push({ x, z });
    }
    slots.push({ x, z, heading, kind, seatY: o.seatY || 0, role: o.role || 'civilian', r: o.r ?? slotRng.next(), ped: null, cool: 0, weight: o.weight || 1, sea: !!o.sea || seaSlots });
    return true;
  }
  const slotRng = G.rng.stream('slots');
  let seaSlots = false;
  function buildSlots() {
    const r = slotRng, sp = G.world.spawnPoints, map = G.world.map;
    for (const road of net.roads) {
      if (!road.seaSide || road.footL < 5) continue;
      seaSlots = true;
      const side = road.seaSide === 'left' ? -1 : 1, w = fp.width(road, side), h0 = side < 0 ? -Math.PI / 2 : Math.PI / 2;
      for (let s = road.sA + 6; s < road.sB - 6; s += r.range(2.2, 5.5)) {
        const roll = r.next();
        if (roll < 0.62) { // on the parapet, mostly looking at the sea, in ones and twos
          const n = r.chance(0.5) ? 2 : 1, face = r.chance(0.7) ? h0 : h0 + Math.PI;
          for (let k = 0; k < n; k++) {
            const p = net.offsetPoint(road, s + k * 0.7, side * (road.half + w + 0.3)), seat = seatHeight(p.x, p.z);
            if (seat) addSlot(p.x, p.z, wrap(p.heading + face + r.range(-0.25, 0.25)), 'sit', { seatY: seat, free: true });
          }
        } else if (roll < 0.8) group(road, s, side * (road.half + w - r.range(1.6, 3)), 2 + (r.chance(0.3) ? 1 : 0));
      }
    }
    seaSlots = false;
    const gate = map.ZONES.find((z) => z.id === 'gateway_plaza');
    if (gate) scatter(gate, 26, ['talk', 'phone', 'idle', 'idle']);
    for (const id of ['oval', 'cross', 'azad']) { const z = map.ZONES.find((q) => q.id === id); if (z) scatter(z, 9, ['sitGround', 'sitGround', 'talk']); }
    const beach = map.ZONES.find((z) => z.id === 'chowpatty'); if (beach) scatter(beach, 34, ['sitGround', 'talk', 'idle', 'phone']);
    const garden = map.ZONES.find((z) => z.id === 'horniman_garden'); if (garden) scatter(garden, 9, ['sitGround', 'talk']);
    for (const st of nav.stops) {
      const n = r.int(2, 4), fx = Math.sin(st.heading), fz = -Math.cos(st.heading);
      for (let i = 0; i < n; i++) { const al = (i - n / 2) * 1.15 + r.range(-0.2, 0.2), bk = r.range(-0.15, 0.55); addSlot(st.x - fz * al - fx * bk, st.z + fx * al - fz * bk, st.heading + r.range(-0.6, 0.6), r.pick(['idle', 'phone', 'idle', 'talk'])); }
    }
    // Commuters on the platforms.
    for (const l of map.RAIL) if (l.platform) {
      const [a, b] = l.pts, L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, off = (k) => (k - (l.tracks - 1) / 2) * l.gauge, last = off(l.tracks - 1) + 2.4;
      const rows = [-last, last];
      for (let k = 0; k < l.tracks - 1; k += 2) rows.push((off(k) + off(k + 1)) / 2);
      for (const o of rows) for (let q = 12 + r.range(0, 6); q < l.platform.to - 6; q += r.range(3.2, 9)) {
        const o2 = o + r.range(-0.35, 0.35), n = r.chance(0.3) ? 2 : 1;
        for (let k = 0; k < n; k++) addSlot(a[0] + ux * (q + k * 0.75) - uz * o2, a[1] + uz * (q + k * 0.75) + ux * o2, n > 1 ? headingTo(ux, uz) + (k ? Math.PI : 0) : r.range(0, TAU), n > 1 ? (k ? 'idle' : 'talk') : r.pick(['idle', 'phone', 'idle']));
      }
    }
    // Vendors behind their stalls: every stall WORLD lists, plus the older list of standing places.
    const posts = [];
    for (const v of sp.vendors || []) posts.push(v);
    for (const s of sp.stalls || []) {
      const h = s.heading || 0, q = { x: s.vendorX ?? s.x - Math.sin(h) * 0.9, z: s.vendorZ ?? s.z + Math.cos(h) * 0.9, heading: h, sure: true };
      const at = posts.findIndex((v) => Math.hypot(v.x - s.x, v.z - s.z) < 2.2);
      if (at >= 0) posts[at].sure = true; else posts.push(q);
    }
    // A vendor never stands in the road: if that side of the stall is carriageway they serve from the other.
    const inRoad = (x, z) => { if (net.surface(x, z) === 'road') return true; for (const [ox, oz] of [[0.55, 0], [-0.55, 0], [0, 0.55], [0, -0.55]]) if (net.surface(x + ox, z + oz) === 'road') return true; return false; };
    for (let i = posts.length - 1; i >= 0; i--) {
      const v = posts[i], h = v.heading || 0;
      if (!inRoad(v.x, v.z)) continue;
      const x = v.x + Math.sin(h) * 1.75, z = v.z - Math.cos(h) * 1.75;
      if (inRoad(x, z) || col.blocked(x, z, 0.2)) posts.splice(i, 1); else posts[i] = { ...v, x, z, heading: wrap(h + Math.PI) };
    }
    if (posts.length) for (const v of posts) addSlot(v.x, v.z, v.heading || 0, 'vend', { role: 'vendor', r: r.next() * (v.sure ? 0.15 : 0.8), free: true });
    else for (const road of net.roads) {
      const every = road.id.startsWith('cc') ? 14 : road.arcade ? 22 : road.promenadeSide || road.seaSide ? 45 : road.kind === 'lane' ? 60 : 48;
      for (let s = road.sA + r.range(8, every); s < road.sB - 8; s += every * r.range(0.7, 1.4)) {
        const side = road.seaSide ? (road.seaSide === 'left' ? -1 : 1) : r.sign(), p = net.offsetPoint(road, s, side * (road.half + 0.9));
        addSlot(p.x, p.z, wrap(p.heading + (side < 0 ? -Math.PI / 2 : Math.PI / 2)), 'vend', { role: 'vendor' });
      }
    }
    for (const id of ['churchgate', 'cst', 'regal', 'crawford', 'taj', 'kala-ghoda', 'metro']) {
      const pl = map.PLACES[id], h = net.nearest(pl.x, pl.z, 60);
      if (h) for (let i = 0; i < 4; i++) group(h.road, clamp(h.s + r.range(-35, 35), h.road.sA + 5, h.road.sB - 5), 0, r.int(2, 3), true);
    }
  }
  function seatHeight(x, z) { // top of the parapet if WORLD built one, else a bench-high guess
    for (const s of col.query(x, z, 0.7)) if (s.low && s.y1 > 0.3 && s.y1 < 1.3) return s.y1 - 0.02;
    return col.count > 200 ? 0 : 0.7;
  }
  function group(road, s, off, n, side) {
    const r = slotRng;
    if (side) { const sd = r.sign(); off = sd * (road.half + fp.width(road, sd) * 0.62); }
    const c = net.offsetPoint(road, s, off), a0 = r.range(0, TAU);
    for (let i = 0; i < n; i++) { const a = a0 + (i / n) * TAU; addSlot(c.x + Math.sin(a) * 0.62, c.z - Math.cos(a) * 0.62, wrap(a + Math.PI), i ? 'idle' : 'talk'); }
  }
  function scatter(zone, n, kinds) {
    const r = slotRng, poly = zone.poly;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    if (poly) for (const [x, z] of poly) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    else { const c = zone.circle; x0 = c.x - c.r; x1 = c.x + c.r; z0 = c.z - c.r; z1 = c.z + c.r; }
    for (let i = 0, made = 0; i < n * 8 && made < n; i++) {
      const x = r.range(x0, x1), z = r.range(z0, z1);
      if (poly ? !pointInPoly(x, z, poly) : Math.hypot(x - zone.circle.x, z - zone.circle.z) > zone.circle.r - 2) continue;
      if (net.surface(x, z) === 'road' || G.world.surface(x, z) === 'water' || col.blocked(x, z, 1.8)) continue;
      const m = r.int(1, 4), a0 = r.range(0, TAU);
      made++;
      if (m === 1) { addSlot(x, z, a0, r.pick(kinds)); continue; }
      const kind = r.pick(kinds);
      for (let k = 0; k < m; k++) { const a = a0 + (k / m) * TAU; addSlot(x + Math.sin(a) * 0.75, z - Math.cos(a) * 0.75, wrap(a + Math.PI), kind === 'sitGround' ? kind : k ? 'idle' : 'talk'); }
    }
  }
  function fillSlot(s) {
    const p = make(s.role, s.x, s.z, s.heading, { state: 'slot' });
    p.slot = s; s.ped = p;
    p.tx = s.heading;
    if (s.kind === 'sit') { p.pos.y = p.y = 0; p.seatY = s.seatY - 0.86 + 0.08; } else if (s.kind === 'sitGround') p.seatY = -0.78;
    slotted++;
    return p;
  }
  const SLOT_CLIP = { sit: G.characters?.clips?.includes?.('sit') ? 'sit' : 'sitBus', sitGround: G.characters?.clips?.includes?.('sitGround') ? 'sitGround' : 'sitBus', talk: 'talk', phone: 'phone', idle: 'idle', vend: 'vend' };
  function manageSlots(all) {
    const f = timeFactor() * G.params.peds, wet = G.weather.rain > 0.3 ? 0.3 : 1;
    const sea = seaTime();
    slotted = 0;
    for (const p of peds) if (p.slot) slotted++;
    const cap = Math.round(SLOTTED * G.params.peds), R2 = slotR * slotR;
    let list = slots;
    if (all) { // fill the picture first, then outwards
      const near = [];
      for (const s of slots) { const d = Math.hypot(s.x - focus.x, s.z - focus.z); if (d < R_SLOT) near.push([s, d + (traffic.seen(s.x, s.z, 170) ? 0 : 200)]); }
      list = near.sort((a, b) => a[1] - b[1]).map((q) => q[0]);
      if (slotted > cap * 0.7) for (const p of [...peds]) if (p.slot && !traffic.inView(p.pos.x, p.pos.z, 170)) { remove(p); slotted--; }
    }
    for (const s of list) {
      if (traffic.zones.size && traffic.zoneAt(s.x, s.z, 0.6)) { if (s.ped) { remove(s.ped); slotted--; } continue; } // a mission wants this spot
      const d = (s.x - focus.x) ** 2 + (s.z - focus.z) ** 2;
      if (s.ped) { if (d > (R_SLOT + 15) ** 2 || (slotted > cap && d > R2)) { if (d > 60 * 60 || !traffic.visible(s.x, s.z)) { remove(s.ped); slotted--; } } continue; }
      if (d > R2 || slotted >= cap || G.time.t < s.cool) continue;
      const lim = s.role === 'vendor' ? 0.9 * f : f * (s.kind.startsWith('sit') ? wet : 1) * (s.sea ? sea : 1);
      if (s.r > lim || (s.x - P.pos.x) ** 2 + (s.z - P.pos.z) ** 2 < 9) continue;
      if (!all && d < 45 * 45 && traffic.visible(s.x, s.z)) continue;
      fillSlot(s);
    }
    slotR = clamp(slotR + (slotted >= cap ? -4 : 3), 34, R_SLOT);
  }

  // ---------- walkers ----------
  const okSpot = (x, z, all) => {
    const d = Math.hypot(x - focus.x, z - focus.z);
    return !(d > R_WALK + 40 || (!all && (d > R_WALK || d < 25 || (d < 62 && traffic.visible(x, z)))) || d2At(x, z, P.pos.x, P.pos.z) < 12 || d2At(x, z, focus.cx, focus.cz) < 14);
  };
  const d2At = (x, z, a, b) => (x - a) * (x - a) + (z - b) * (z - b);
  const crowded = (x, z, r) => { for (const q of peds) if (!q.dead && d2(q, x, z) < r * r) return true; return false; };
  function spawnWalker(all, mustSee) {
    for (let t = 0; t < (mustSee ? 24 : 10); t++) {
      let road, side, s;
      if (mustSee) { // somewhere in the picture, on the nearest footpath
        const f = rng.range(9, 125), l = rng.range(-1, 1) * f * focus.tan * 0.94, h = net.nearest(focus.cx + focus.fx * f - focus.fz * l, focus.cz + focus.fz * f + focus.fx * l, 34);
        if (!h) continue;
        road = h.road; side = h.side >= 0 ? 1 : -1; s = clamp(h.s, road.sA + 4, road.sB - 4);
      } else {
        road = net.roads[rng.int(0, net.roads.length - 1)];
        const w = (road.sB - road.sA) * (road.id.startsWith('cc') ? 3 : road.arcade ? 2.2 : road.kind === 'lane' ? 0.7 : road.seaSide ? 0.4 + 1.6 * seaTime() : OFFICE.test(road.id) ? officeTime() : 1);
        if (rng.next() * 700 > w) continue;
        side = road.seaSide && rng.chance(0.75) ? (road.seaSide === 'left' ? -1 : 1) : rng.sign(); s = rng.range(road.sA + 4, road.sB - 4);
      }
      net.offsetPoint(road, s, fp.midOff(road, side), tmp);
      if (!okSpot(tmp.x, tmp.z, all) || (mustSee && !traffic.seen(tmp.x, tmp.z, 170))) continue;
      const roll = rng.next(), cop = rng.chance(0.03), w = fp.width(road, side), n = cop ? 1 : roll < 0.52 ? 1 : roll < 0.84 || w < 2.6 ? 2 : 3, dir = rng.sign();
      const lo = road.half + 0.5, hi = road.half + Math.max(0.6, w - 0.5), brave = rng.next();
      const lead = fp.midOff(road, side) + side * rngOff({ brave }, w);
      net.offsetPoint(road, s, lead, tmp);
      if (col.blocked(tmp.x, tmp.z, 0.5) || crowded(tmp.x, tmp.z, 1.9)) continue;
      let first = null, made = 0;
      for (let i = 0; i < n; i++) {
        const S = clamp(s - (i === 2 ? dir * 0.95 : i * dir * rng.range(-0.25, 0.25)), road.sA + 3, road.sB - 3);
        let m = Math.abs(lead) + (i === 1 ? 0.78 : i === 2 ? 0.35 : 0);
        if (m > hi) m = Math.abs(lead) - (i === 1 ? 0.78 : 0.35);
        if (i && (m < lo || (net.offsetPoint(road, S, side * m, tmp), col.blocked(tmp.x, tmp.z, 0.4)))) break;
        const p = make(cop ? 'cop' : 'civilian', tmp.x, tmp.z, 0, { state: 'walk' });
        p.beat = cop; p.brave = brave;
        if (cop) p.armed = p.weapon = 'pistol';
        if (first) { p.pace = first.pace; p.mate = first; first.mate = p; } else first = p;
        setPath(p, road, side, S, dir);
        p.edge.off = side * m;
        carrot(p, 0, tmp);
        p.pos.x = tmp.x; p.pos.z = tmp.z; p.heading = tmp.heading;
        walkers++; made++;
      }
      if (all && made === 1 && !cop && brave > 0.55 && w > 2.6 && rng.chance(0.3)) { loiter(first); first.pauseT *= rng.next(); first.heading = first.tx; }
      return made;
    }
    return 0;
  }
  function manageWalkers(all) {
    const f = G.params.peds * timeFactor() * (G.weather.rain > 0.5 ? 0.6 : 1), cap = Math.round(WALKERS * f), capS = Math.round(STROLLERS * f);
    walkers = strollers = 0;
    let bodies = 0;
    for (let i = peds.length - 1; i >= 0; i--) {
      const p = peds[i];
      if (p.dead) bodies++;
      if (p.slot || p.match || p.persist || p.persistent || p.mission || p.unit) continue;
      const D = d2(p, focus.x, focus.z), far = D > (R_WALK + 45) ** 2 || (D > (R_WALK + 15) ** 2 && !traffic.inView(p.pos.x, p.pos.z, 180));
      if (far || (p.dead && ((p.t > 22 && D > 900 && !traffic.visible(p.pos.x, p.pos.z)) || p.t > 90 || (bodies > 9 && p.t > 5)))) { remove(p); continue; }
      if (!p.dead) { if (p.state === 'stroll') strollers++; else walkers++; }
    }
    if (all) {
      for (const a of areas) if (a.gap() < 150) while (!a.ready) a.build(200);
      let n = 0;
      for (const p of peds) if (traffic.seen(p.pos.x, p.pos.z, 170)) n++;
      const fill = Math.round(VIEW_FILL * f);
      for (let i = 0; i < 90 && n < fill; i++) {
        if (strollers < capS) n += spawnStroller(true, true);
        if (n < fill && walkers < cap) n += spawnWalker(true, true);
      }
      for (let i = 0; i < cap * 12 && walkers < cap; i++) spawnWalker(true);
      for (let i = 0; i < capS * 2 && strollers < capS; i++) spawnStroller(true);
      return;
    }
    for (const a of areas) if (!a.ready && a.gap() < 190) { a.build(5); break; }
    if (peds.length < CAP) {
      for (let i = 0; i < 2 && walkers < cap; i++) spawnWalker(false);
      if (strollers < capS) spawnStroller(false);
    }
  }

  // ---------- strollers: beaches, maidans, plazas and the forecourts of landmarks ----------
  // Each open place holds a handful of standing points joined by clear straight walks.
  const areas = [];
  class Area {
    constructor(id, x, z, r, n, poly) { this.id = id; this.x = x; this.z = z; this.r = r; this.want = n; this.poly = poly; this.pts = []; this.ready = false; this.tries = 0; this.link = 0; this.rng = G.rng.at('area', x, z); }
    gap() { return Math.max(0, Math.hypot(this.x - focus.x, this.z - focus.z) - this.r * 0.8); }
    good(x, z, room = 0.7) {
      if (this.poly && !pointInPoly(x, z, this.poly)) return false;
      const s = G.world.surface(x, z);
      return s !== 'road' && s !== 'water' && s !== 'rail' && !col.blocked(x, z, room);
    }
    clear(a, b) {
      const dx = b.x - a.x, dz = b.z - a.z, n = Math.ceil(Math.hypot(dx, dz) / 1.1);
      for (let i = 1; i < n; i++) if (!this.good(a.x + (dx * i) / n, a.z + (dz * i) / n)) return false;
      return true;
    }
    build(work) { // a little at a time, so driving up to a place never hitches
      const N = this.poly ? 64 : 34;
      while (work-- > 0 && !this.ready) {
        if (this.pts.length < N && this.tries < N * 9) {
          this.tries++;
          const a = this.rng.range(0, TAU), d = Math.sqrt(this.rng.next()) * this.r, x = this.x + Math.sin(a) * d, z = this.z + Math.cos(a) * d;
          if (this.good(x, z, this.tries < N * 7 ? 2.2 : 1.2) && !this.pts.some((p) => d2At(p.x, p.z, x, z) < 12)) this.pts.push({ x, z, to: [] });
        } else if (this.link < this.pts.length) {
          const p = this.pts[this.link], near = [];
          for (let i = this.link + 1; i < this.pts.length; i++) { const D = d2At(p.x, p.z, this.pts[i].x, this.pts[i].z); if (D < 34 * 34) near.push([D, i]); }
          near.sort((a, b) => a[0] - b[0]);
          let made = 0;
          for (const [, i] of near.slice(0, 7)) if (made < 4 && this.clear(p, this.pts[i])) { p.to.push(this.pts[i]); this.pts[i].to.push(p); made++; }
          this.link++;
        } else { this.pts = this.pts.filter((p) => p.to.length); this.ready = true; }
      }
    }
  }
  function buildAreas() {
    const map = G.world.map, zone = (id, n) => {
      const z = map.ZONES.find((q) => q.id === id);
      if (!z) return;
      if (z.circle) { areas.push(new Area(id, z.circle.x, z.circle.z, z.circle.r, n)); return; }
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
      for (const [x, y] of z.poly) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, y); z1 = Math.max(z1, y); }
      areas.push(new Area(id, (x0 + x1) / 2, (z0 + z1) / 2, Math.hypot(x1 - x0, z1 - z0) / 2, n, z.poly));
    };
    zone('chowpatty', 46); zone('oval', 26); zone('cross', 22); zone('azad', 26); zone('gateway_plaza', 34); zone('horniman_garden', 10);
    for (const id of ['cst', 'churchgate', 'crawford', 'flora', 'metro', 'kala-ghoda', 'taj', 'ballard', 'nariman-point', 'horniman']) { const p = map.PLACES[id]; if (p) areas.push(new Area(id, p.x, p.z, 42, id === 'cst' || id === 'churchgate' ? 34 : 18)); }
    for (const l of map.LANDMARKS) {
      if (l.backdrop || !isFinite(l.x)) continue;
      const h = ((l.heading || 0) * Math.PI) / 180, d = (l.d || 20) / 2 + 14, x = l.x + Math.sin(h) * d, z = l.z - Math.cos(h) * d;
      if (Math.abs(x) < 1500 && G.world.surface(x, z) !== 'water') areas.push(new Area('front:' + l.id, x, z, clamp((l.w || 30) * 0.55, 20, 46), 18));
    }
  }
  function spawnStroller(all, mustSee) {
    let best = null, sum = 0;
    for (const a of areas) if (a.ready && a.pts.length > 2 && a.gap() < R_WALK) { a.w = a.want * (1 - Math.min(0.9, (a.n || 0) / a.want)); sum += a.w; }
    let k = rng.next() * sum;
    for (const a of areas) if (a.ready && a.pts.length > 2 && a.gap() < R_WALK) { best = a; if ((k -= a.w) <= 0) break; }
    if (!best) return 0;
    for (let t = 0; t < (mustSee ? 16 : 6); t++) {
      const q = rng.pick(best.pts), nx = rng.pick(q.to), u = rng.next(), x = q.x + (nx.x - q.x) * u, z = q.z + (nx.z - q.z) * u;
      if (!okSpot(x, z, all) || (mustSee && !traffic.seen(x, z, 170)) || crowded(x, z, 1.6)) continue;
      const n = rng.chance(0.35) ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const p = make('civilian', x + i * 0.7, z, headingTo(nx.x - x, nx.z - z), { state: 'stroll' });
        p.area = best; p.from = q; p.goalPt = nx; p.t = 0; p.side = i * 0.75;
        p.pace = i ? peds[peds.length - 2].pace : best.poly && rng.chance(0.12) ? rng.range(2.4, 3.2) : rng.range(0.8, 1.4);
        strollers++; best.n = (best.n || 0) + 1;
      }
      return n;
    }
    return 0;
  }
  function stepStroll(p, dt, near) {
    if (p.t > 0) { p.t -= dt; play(p, p.rest || 'idle'); p.vel.multiplyScalar(0.8); return; }
    const q = p.goalPt;
    let dx = q.x + Math.sin(p.seed) * 1.2 - p.pos.x, dz = q.z + Math.cos(p.seed * 1.7) * 1.2 - p.pos.z, d = Math.hypot(dx, dz); // everyone has their own idea of where "there" is
    if (d < 1.3 || p.stuckT > 3) {
      const back = p.stuckT > 3, to = back ? [p.from] : q.to;
      let nx = rng.pick(to);
      if (nx === p.from && to.length > 1) nx = rng.pick(to);
      if (!back && d2At(q.x, q.z, focus.x, focus.z) > 45 * 45) for (const o of to) if (d2At(o.x, o.z, focus.x, focus.z) < d2At(nx.x, nx.z, focus.x, focus.z) && rng.chance(0.7)) nx = o; // the crowd gathers where the viewer is
      p.from = q; p.goalPt = nx; p.stuckT = 0;
      if (!back && rng.chance(0.3)) { p.t = rng.range(2, 10); p.rest = rng.pick(['idle', 'phone', 'talk', 'idle']); p.tx = rng.range(-Math.PI, Math.PI); return; }
      return;
    }
    dx /= d; dz /= d;
    play(p, p.pace > 2 ? 'run' : 'walk');
    if (near) { want(p, dx, dz, p.pace); p.stuckT = p.speed < p.pace * 0.3 ? p.stuckT + dt : Math.max(0, p.stuckT - dt); }
    else { p.vel.x = dx * p.pace; p.vel.z = dz * p.pace; p.pos.x += p.vel.x * dt; p.pos.z += p.vel.z * dt; p.heading = turnTo(p.heading, headingTo(dx, dz), 5 * dt); }
    if ((stepN + p.id) % 5 === 0 || p.hug) { // keep clear of walls, planters and kiosks
      p.hug = col.blocked(p.pos.x, p.pos.z, 0.45);
      if (p.hug) { col.resolveCircle(p.pos.x, p.pos.z, 0.32, 0.5, res); if (res.hit) { p.pos.x = res.x; p.pos.z = res.z; p.stuckT += dt * 0.6; } }
    }
  }

  // ---------- cricket ----------
  function buildMatches() {
    const src = G.world.spawnPoints.cricket || [], list = src.length ? src.slice(0, 6) : null;
    const zones = G.world.map.ZONES.filter((z) => z.use === 'cricket');
    if (list) for (const c of list) matches.push(new Match(c.x, c.z, c.heading || 0, zones.find((z) => pointInPoly(c.x, c.z, z.poly))));
    else for (const z of zones) {
      let x = 0, y = 0;
      for (const [a, b] of z.poly) { x += a; y += b; }
      matches.push(new Match(x / z.poly.length, y / z.poly.length, 0.15, z));
    }
  }
  class Match {
    constructor(x, z, h, zone) { this.x = x; this.z = z; this.h = h; this.zone = zone; this.team = []; this.t = 0; this.live = false; this.cool = 0; this.ball = { x, y: 0, z, on: false }; this.field = []; this.balls = 0; this.runs = 0; }
    at(right, fwd) { const c = Math.cos(this.h), s = Math.sin(this.h); return { x: this.x + right * c + fwd * s, z: this.z + right * s - fwd * c }; }
    start() {
      const add = (job, r, f, face, look) => {
        const q = this.at(r, f);
        if (job === 'field' && (col.blocked(q.x, q.z, 0.6) || (this.zone && !pointInPoly(q.x, q.z, this.zone.poly)))) return null;
        const p = make('cricketer', q.x, q.z, wrap(this.h + face), { state: 'cricket', look });
        p.job = job; p.match = this; p.hx = q.x; p.hz = q.z; p.hh = p.heading; p.gx = q.x; p.gz = q.z; p.gs = 0; p.gclip = 'idle';
        this.team.push(p);
        return p;
      };
      this.bat = add('bat', 0.4, -9, 0, WHITES); // batsman at the south end faces up the pitch
      this.bowler = add('bowler', 0.6, 22, Math.PI);
      add('keeper', 0, -13.5, 0);
      add('non', -1.4, 9.4, Math.PI);
      add('umpire', 0.2, 12.6, Math.PI, KHAKI);
      const r = G.rng.at('cricket', this.x, this.z);
      this.field.length = 0;
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + r.range(-0.3, 0.3), R = r.range(17, 32), f = add('field', Math.sin(a) * R, Math.cos(a) * R, a + Math.PI); if (f) this.field.push(f); }
      this.live = true; this.t = r.range(0, 5); this.phase = 0;
    }
    stop() { for (const p of [...this.team]) { p.match = null; remove(p); } this.team.length = 0; this.live = false; this.ball.on = false; }
    lost(p) { const i = this.team.indexOf(p); if (i >= 0) this.team.splice(i, 1); }
    disturb() {
      if (!this.live) return;
      this.live = false; this.ball.on = false; this.cool = G.time.t + 90;
      for (const p of [...this.team]) { p.match = null; if (!p.dead && p.state === 'cricket') { p.state = 'return'; p.ret = null; startFlee(p, p.fx || P.pos.x, p.fz || P.pos.z); } }
      this.team.length = 0;
    }
    go(p, q, speed, clip) { p.gx = q.x; p.gz = q.z; p.gs = speed; p.gclip = clip; }
    update(dt) {
      const d = Math.hypot(this.x - focus.x, this.z - focus.z), open = clock() > 6.6 && clock() < 18.7 && G.weather.rain < 0.3 && G.params.peds > 0;
      if (!this.live) { if (d < 150 && open && G.time.t > this.cool && (d > 60 || !populated || !traffic.visible(this.x, this.z))) this.start(); return; }
      if (d > 175 || !open) { this.stop(); return; }
      const t0 = this.t, r = rng;
      this.t += dt;
      const cross = (T) => t0 < T && this.t >= T, B = this.ball, b = this.bowler;
      if (cross(0.3)) this.go(b, this.at(0.6, 10.2), 5.2, 'run');
      if (cross(2.5)) { b.gs = 0; b.clip = ''; b.gclip = 'bowl'; }
      if (cross(2.95)) { const q = this.at(0.5, 9); B.on = true; B.x = q.x; B.z = q.z; B.y = 2; this.from = q; this.to = this.at(0.1, -8.4); }
      if (this.t > 2.95 && this.t < 3.6 && this.from) { const k = (this.t - 2.95) / 0.65; B.x = this.from.x + (this.to.x - this.from.x) * k; B.z = this.from.z + (this.to.z - this.from.z) * k; B.y = k < 0.72 ? 2 * (1 - k / 0.72) + 0.1 : 0.1 + (k - 0.72) * 2.4; }
      if (cross(3.3)) { this.bat.clip = ''; this.bat.gclip = 'bat'; }
      if (cross(3.6)) {
        this.balls++;
        const a = this.h + r.range(-1.9, 1.9), L = r.range(12, 27);
        this.from = { x: B.x, z: B.z }; this.to = { x: B.x + Math.sin(a) * L, z: B.z - Math.cos(a) * L }; this.loft = r.chance(0.3) ? r.range(3, 7) : 0;
        let best = null, bd = 1e9;
        for (const f of this.field) { const q = Math.hypot(f.pos.x - this.to.x, f.pos.z - this.to.z); if (q < bd) { bd = q; best = f; } }
        this.catcher = best;
        if (best) this.go(best, this.to, 5.6, 'run');
      }
      if (this.t > 3.6 && this.t < 5.6 && this.to) { const k = (this.t - 3.6) / 2, e = 1 - (1 - k) * (1 - k); B.x = this.from.x + (this.to.x - this.from.x) * e; B.z = this.from.z + (this.to.z - this.from.z) * e; B.y = 0.1 + this.loft * 4 * e * (1 - e); }
      if (cross(4.4)) this.bat.gclip = 'idle';
      if (cross(6.1) && this.catcher) { this.catcher.gs = 0; this.catcher.clip = ''; this.catcher.gclip = 'field'; }
      if (cross(6.8)) { this.from = { x: B.x, z: B.z }; this.to = this.at(0, -12.6); }
      if (this.t > 6.8 && this.t < 7.9 && this.to) { const k = (this.t - 6.8) / 1.1; B.x = this.from.x + (this.to.x - this.from.x) * k; B.z = this.from.z + (this.to.z - this.from.z) * k; B.y = 1 + 4 * 3.2 * k * (1 - k); }
      if (cross(7.9)) { B.on = false; if (this.catcher) this.go(this.catcher, { x: this.catcher.hx, z: this.catcher.hz }, 1.7, 'walk'); this.go(b, { x: b.hx, z: b.hz }, 1.9, 'walk'); }
      if (this.t > 16) this.t = 0;
    }
  }
  function stepCricket(p) {
    const dx = p.gx - p.pos.x, dz = p.gz - p.pos.z, d = Math.hypot(dx, dz);
    if (p.gs > 0 && d > 0.4) { want(p, dx / d, dz / d, Math.min(p.gs, d * 4)); play(p, p.gclip); }
    else {
      p.dx = p.dz = 0;
      if (p.gs > 0) { p.gs = 0; p.gclip = p.job === 'field' && p.match?.catcher !== p ? 'field' : 'idle'; p.tx = p.hh; }
      play(p, p.gclip === 'run' || p.gclip === 'walk' ? 'idle' : p.gclip);
      if (p.job === 'field' && p.gclip === 'idle') p.tx = headingTo(p.match.x - p.pos.x, p.match.z - p.pos.z);
    }
  }

  // ---------- per ped ----------
  function step(p, dt) {
    const D = eyeD2(p), near = D < 45 * 45 || !!p.character;
    if (!near && (p.state === 'walk' || p.state === 'stroll' || p.state === 'slot')) { // distant walkers move at 20 Hz
      if ((stepN + p.id) % 3) return;
      dt *= 3;
    }
    if (p.haul) { // being dragged out of a vehicle (player/haul.js)
      if (p.haul(p, dt)) return;
      p.haul = null; if (p.state === 'pulledOut') p.t = 0;
    }
    p.dx = p.dz = 0;
    let face = p.tx;
    switch (p.state) {
      case 'walk': stepWalk(p, dt, near); break;
      case 'stroll': stepStroll(p, dt, near); break;
      case 'slot': play(p, SLOT_CLIP[p.slot?.kind] || 'idle'); break;
      case 'cricket': stepCricket(p); break;
      case 'chat': manners.stepChat(p, dt, play); break;
      case 'flee': stepFlee(p, dt); break;
      case 'return': stepReturn(p, dt); break;
      case 'hunt': stepHunt(p, dt); break;
      case 'fight': stepFight(p, dt); break;
      case 'cower': p.t -= dt; play(p, 'cower'); if (p.t <= 0) startFlee(p, p.fx, p.fz); break;
      case 'hit': p.t -= dt; if (p.t <= 0) after(p); break;
      case 'fall':
        p.t -= dt; p.vel.multiplyScalar(1 - 2.2 * dt);
        if (p.t <= 0) after(p);
        break;
      case 'pulledOut':
        p.t -= dt; if (p.t > 0) play(p, 'pulledOut');
        if (p.t <= 0) { p.fx = P.pos.x; p.fz = P.pos.z; p.after = p.brave > 0.72 ? 'fight' : 'flee'; after(p); }
        break;
      case 'dead': p.t += dt; p.vel.multiplyScalar(1 - 3.2 * dt); break;
      case 'handsUp': play(p, 'handsUp'); break;
      default: play(p, p.idleClip || 'idle');
    }
    if (p.gone) return;
    if (p.state === 'chat') { face = p.slot && p.slot.kind.startsWith('sit') ? undefined : p.tx; if (p.slot) p.vel.set(0, 0, 0); }
    else if (p.slot && p.state === 'slot' && Math.abs(wrap(p.slot.heading - p.heading)) > 0.02) p.heading = turnTo(p.heading, p.slot.heading, 4 * dt); // back to the stall after a chat
    const down = p.state === 'fall' || p.state === 'dead';
    p.lie = approach(p.lie, down ? 1.5 : 0, dt * (down ? 5 : 2.6));

    // Fixed people cost nothing unless something is about to hit them.
    const still = p.state === 'slot' || (p.state === 'dead' && p.t > 2);
    if ((stepN + p.id) % 6 === 0 && near) {
      watchTraffic(p);
      if (p.state === 'chat') p.ax = p.az = 0; else if (!still || D < 9) avoid(p);
    }
    if (still && p.dodgeT <= 0) { p.vel.set(0, 0, 0); }
    else if (near || (p.state !== 'walk' && p.state !== 'stroll')) {
      let wx = p.dx + p.ax, wz = p.dz + p.az;
      if (p.dodgeT > 0) { p.dodgeT -= dt; wx = p.ddx * 4.6; wz = p.ddz * 4.6; }
      if (!down) {
        const k = Math.min(1, 9 * dt);
        p.vel.x += (wx - p.vel.x) * k; p.vel.z += (wz - p.vel.z) * k;
      }
      p.pos.x += p.vel.x * dt; p.pos.z += p.vel.z * dt;
      if (near && (p.vel.x || p.vel.z) && (((stepN + p.id) & 1) === 0 || p.stuckT > 0)) {
        col.resolveCircle(p.pos.x, p.pos.z, p.radius, 0.5, res);
        if (res.hit) { p.pos.x = res.x; p.pos.z = res.z; }
      }
      const sp = Math.hypot(p.vel.x, p.vel.z);
      if (sp > 0.4 && !down && !(p.clip.startsWith('aim') || p.clip === 'fire')) p.heading = turnTo(p.heading, headingTo(p.vel.x, p.vel.z), 9 * dt);
      else if (face !== undefined && !down) p.heading = turnTo(p.heading, face, 7 * dt);
    }
    if ((stepN + p.id) % (near ? 8 : 24) === 0 && !still) p.y = groundY(p.pos.x, p.pos.z);
    p.pos.y = approach(p.pos.y, p.y, dt * 1.5);
    const sp = Math.hypot(p.vel.x, p.vel.z);
    p.speed = down ? 0 : sp;
    p.amp = approach(p.amp, down ? 0 : clamp(sp * 0.36, 0, 0.95), dt * 5);
    if (sp > 0.05) p.phase += (sp * dt * TAU) / strideLength(sp);
    if (p.state === 'slot' && p.clip === 'talk') p.phase += dt * 3;
    const c = p.character;
    if (c) {
      c.setPose?.(p.pos.x, p.pos.y + charSeat(p), p.pos.z, p.heading);
      if (D < 400 || ((stepN + p.id) & 1) === 0) c.update?.(D < 400 ? dt : dt * 2, p.speed);
    }
  }
  // Characters sit with their own clip; lift them so the seat meets the parapet or the ground.
  const charSeat = (p) => (p.slot && p.slot.kind === 'sit' ? p.slot.seatY : 0);
  function after(p) {
    p.clip = '';
    const a = p.after || 'flee';
    if (a === 'flee') { p.state = 'x'; startFlee(p, p.fx, p.fz); }
    else if (a === 'fight') { p.state = 'fight'; p.t = 14; stats.fights++; }
    else p.state = 'hunt';
  }
  function avoid(p) {
    let ax = 0, az = 0;
    p.slow = 1;
    const hx = Math.sin(p.heading), hz = -Math.cos(p.heading);
    for (const q of peds) {
      if (q === p || q.dead) continue;
      const dx = p.pos.x - q.pos.x, dz = p.pos.z - q.pos.z, D = dx * dx + dz * dz;
      if (D > 1.96 || D < 1e-6) continue;
      const d = Math.sqrt(D), pal = q.mate === p || p.mate === q, f = pal ? Math.max(0, 0.72 - d) * 2 : (1.4 - d) * 1.5 + Math.max(0, 0.75 - d) * 3;
      if (!pal && d < 1.25 && -(dx * hx + dz * hz) > 0.75 * d) p.slow = q.speed < 0.3 || Math.cos(q.heading - p.heading) < 0 ? 0.75 : 0.55; // right behind somebody: hang back
      ax += (dx / d) * f - (dz / d) * f * 0.4; az += (dz / d) * f + (dx / d) * f * 0.4; // drift to one side so two people pass
    }
    if (!P.vehicle && p.state !== 'fight' && p.state !== 'hunt') {
      const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, d = Math.hypot(dx, dz);
      const R = G.time.t < bubbleT ? 2.4 : 1.1; // give someone who has just appeared a moment
      if (d < R && d > 0.01) { ax += (dx / d) * (R - d) * 3; az += (dz / d) * (R - d) * 3; }
    }
    for (const v of G.vehicles) {
      const dx = p.pos.x - v.pos.x, dz = p.pos.z - v.pos.z;
      if (dx * dx + dz * dz > (v.radius + 1) ** 2) continue;
      const c = Math.cos(v.heading), s = Math.sin(v.heading), lx = dx * c + dz * s, lz = dx * s - dz * c;
      const ox = v.hx + 0.6 - Math.abs(lx), oz = v.hz + 0.6 - Math.abs(lz);
      if (ox <= 0 || oz <= 0) continue;
      if (ox < oz) { const g = Math.sign(lx || 1) * ox * 4; ax += c * g; az += s * g; } else { const g = Math.sign(lz || 1) * oz * 4; ax += s * g; az -= c * g; }
    }
    p.ax = clamp(ax, -2.5, 2.5); p.az = clamp(az, -2.5, 2.5);
  }

  // ---------- frame ----------
  let ballMesh = null; const looks = [], busLook = (id) => (looks[id % 24] ||= makeLook(G.rng.at('bus-look', id % 24, 1)));
  G.standIns = crowd.near;
  function frame() {
    makeRoom(false);
    crowd.begin();
    for (const p of peds) {
      if (p.character) continue;
      let pose = POSE.stand;
      if (p.slot && p.slot.kind.startsWith('sit')) pose = POSE.sit;
      else if (p.clip.startsWith('aim') || p.clip === 'fire' || p.clip === 'bat' || p.clip === 'punch') pose = POSE.aim;
      else if (p.state === 'cower') pose = POSE.cower;
      else if (p.state === 'handsUp') pose = POSE.handsUp;
      else if (p.clip === 'talk' || p.clip === 'vend' || p.clip === 'phone') pose = POSE.talk;
      crowd.add(p.pos.x, p.pos.y + (p.slot ? p.seatY : 0), p.pos.z, p.heading, p.scale, p.look, p.phase, p.amp, pose, p.lie, true);
    }
    for (const f of extras) f(crowd); // passengers on the trains
    crowd.near.vehicles(); for (const [x, y, z, h, id] of crowd.near.rest) crowd.add(x, y, z, h, 0.93, busLook(id), id, 0, POSE.sit, 0, true); // at the wheel and in the seats of whatever is close
    crowd.end();
    ballMesh.begin();
    for (const m of matches) if (m.live && m.ball.on) ballMesh.add(m.ball.x, m.ball.y + 0.1, m.ball.z, 0);
    ballMesh.end();
  }

  let unarmed = false;
  function fill(dt) {
    for (const p of [...peds]) {
      if (p.persist || p.persistent || p.mission || p.unit || p.match || p.dead) continue;
      const D = d2(p, focus.x, focus.z);
      if (D > R_WALK * R_WALK || (!p.slot && D > 30 * 30 && !traffic.inView(p.pos.x, p.pos.z, 170))) remove(p); // the rest are dealt out again, the picture first
    }
    for (const a of areas) { a.n = 0; for (const p of peds) if (p.area === a) a.n++; }
    slotR = R_SLOT;
    populated = false; for (const m of matches) m.update(dt); // a match in the picture may start now
    manageSlots(true); manageWalkers(true); makeRoom(true); manageCharacters(CHAR_FIRST);
    populated = true;
  }
  // Two bodies never share the same ground.
  // Only those who belong to a place, or to a mission, hold their ground: all others give way.
  const body = [], DOWN = { dead: 1, fall: 1, pulledOut: 1 }, gives = (p) => (p.state === 'slot' || p.mission || p.persistent || (p.slot && p.state === 'chat') ? 0 : 1), APART = 0.64;
  function shift(p, x, z) { // straight away from the other, or round whatever is behind
    if (!col.blocked(p.pos.x + x, p.pos.z + z, 0.25)) { p.pos.x += x; p.pos.z += z; return; }
    for (const s of p.id & 1 ? [1, -1] : [-1, 1]) if (!col.blocked(p.pos.x - z * s, p.pos.z + x * s, 0.25)) { p.pos.x -= z * s; p.pos.z += x * s; return; }
  }
  function keepApart() {
    body.length = 0;
    for (const p of peds) if (!p.dead && !DOWN[p.state] && !p.vehicle && !(p.slot && p.slot.kind.startsWith('sit')) && eyeD2(p) < 50 * 50) body.push(p);
    for (let i = 0; i < body.length; i++) for (let j = i + 1; j < body.length; j++) {
      const p = body[i], q = body[j];
      let dx = p.pos.x - q.pos.x, dz = p.pos.z - q.pos.z;
      const D = dx * dx + dz * dz;
      if (D > APART * APART || Math.abs(p.pos.y - q.pos.y) > 1.2) continue;
      const mp = gives(p), mq = gives(q);
      if (!mp && !mq) continue;
      let d = Math.sqrt(D);
      if (d < 0.02) { dx = Math.sin(p.id); dz = Math.cos(p.id); d = 1; }
      const k = Math.min(D < 0.3 ? 0.1 : 0.03, (APART - Math.sqrt(D)) * 0.5 + 0.002) / d / Math.max(1, mp + mq) * 2;
      if (mp) shift(p, dx * k, dz * k); if (mq) shift(q, -dx * k, -dz * k);
    }
  }
  // Further off people keep to their lines, so whoever is in somebody else drops back or steps aside.
  function keepApartFar() {
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (p.dead || (p.state !== 'walk' && p.state !== 'stroll') || eyeD2(p) < 45 * 45) continue;
      for (const q of peds) {
        if (q === p || q.dead || d2(q, p.pos.x, p.pos.z) > 0.3) continue;
        const e0 = p.edge, e1 = q.edge, along = !q.slot && p.state === 'walk' && q.state === 'walk' && e0?.type === 0 && e1?.type === 0 && e0.road === e1.road && e0.side === e1.side;
        if (along && e0.dir === e1.dir) { // the one behind drops back, never the one in front into the rest
          const lead = (e0.s - e1.s) * e0.dir;
          if (lead > 0.02 || (lead > -0.02 && q.id > p.id)) continue;
        } else if (q.id > p.id && !q.slot) continue;
        else if (along) { // face to face: step to the side with more room
          const lo = e0.road.half + 0.35, hi = e0.road.half + fp.width(e0.road, e0.side) - 0.35, m = Math.abs(e0.off), g = m - Math.abs(e1.off), k = (g || 0.1) > 0 ? (m + 0.3 < hi ? m + 0.3 : m - 0.7) : (m - 0.3 > lo ? m - 0.3 : m + 0.7);
          if (k > lo && k < hi) { e0.off = e0.offT = e0.base = e0.side * k; continue; }
        }
        if (p.state === 'stroll') { const an = p.seed + stepN, x = p.pos.x + Math.sin(an) * 0.5, z = p.pos.z + Math.cos(an) * 0.5; if (!col.blocked(x, z, 0.35) && net.surface(x, z) !== 'road') { p.pos.x = x; p.pos.z = z; } }
        else if (p.edge?.type === 0 && q.slot) { // somebody standing there: go round
          const e = p.edge, lo = e.road.half + 0.45, hi = e.road.half + fp.width(e.road, e.side) - 0.45, m = Math.abs(e.off), k = m + 0.7 < hi ? m + 0.7 : m - 0.7;
          if (k > lo && k < hi) e.off = e.offT = e.base = e.side * k; else e.s += e.dir * 0.5;
        } else if (p.edge?.type === 0) p.edge.s = clamp(p.edge.s - p.edge.dir * 0.3, p.edge.road.sA + 2.3, p.edge.road.sB - 2.3);
        else if (p.edge?.type === 1) p.edge.u = Math.max(0, p.edge.u - 0.3);
        break;
      }
    }
  }
  function crowding() { // for the harness: people standing in each other, and the most at one spot
    let pairs = 0, most = 0;
    for (const p of peds) {
      if (p.dead || (p.slot && p.slot.kind.startsWith('sit'))) continue;
      let n = 1;
      for (const q of peds) if (q !== p && !q.dead && d2(p, q.pos.x, q.pos.z) < 0.42 * 0.42) { n++; if (q.id > p.id) pairs++; }
      most = Math.max(most, n);
    }
    return { pairs, most };
  }
  function update(dt) {
    stepN++;
    if (!populated || Math.hypot(focus.x - lastFx, focus.z - lastFz) > 40) fill(dt); // first step, a teleport or a camera cut
    lastFx = focus.x; lastFz = focus.z;
    makeRoom(false);
    if (unarmed && G.combat?.attachWeapon) { unarmed = false; for (const p of peds) if (p.armed && p.character) G.combat.attachWeapon(p, p.weapon); } // made before combat existed
    for (const m of matches) m.update(dt);
    for (let i = peds.length - 1; i >= 0; i--) { const p = peds[i]; if (p) step(p, dt); }
    manners.update(dt); talk.update(dt); barks.update(dt);
    if (stepN & 1) keepApart(); else if (stepN % 6 === 0) keepApartFar();
    if (G.time.t < bubbleT && P.mode === 'foot') for (const p of peds) { // and nobody strolls into them while they get their bearings
      const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, d = Math.hypot(dx, dz);
      if (d < 1.7 && d > 0.01 && !p.dead && !p.mission && !p.persistent && !p.unit && !p.hostile) { p.pos.x = P.pos.x + (dx / d) * 1.7; p.pos.z = P.pos.z + (dz / d) * 1.7; }
    }
    const k = stepN % 10;
    if (k === 2) manageWalkers(false);
    if (k === 6 && stepN % 20 === 6) manageSlots(false);
    if (k === 4 || k === 9) manageCharacters(1);
  }

  const S = {
    peds, startFlee,
    spawn, remove, despawn: remove, extras, areas, scare, stats, slots, matches, stepHunt, setPath, make, giveCharacter, fp, col, dmgPlayer,
    init() {
      const g = new THREE.SphereGeometry(0.075, 8, 6);
      const cols = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < cols.length; i += 3) { cols[i] = 0.55; cols[i + 1] = 0.03; cols[i + 2] = 0.03; }
      g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      ballMesh = new Instances(G.scene, g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), 8);
      buildSlots(); buildMatches(); buildAreas();
    },
    prewarm() { unarmed = !G.combat; fill(0); lastFx = focus.x; lastFz = focus.z; },
    update, frame,
    telemetry() {
      const byState = {}, byRole = {};
      let onRoad = 0, inWall = 0, water = 0, moving = 0;
      const bad = [];
      for (const p of peds) {
        const k = p.state === 'slot' ? p.slot.kind : p.state;
        byState[k] = (byState[k] || 0) + 1; byRole[p.role] = (byRole[p.role] || 0) + 1;
        if (p.dead) continue;
        if (p.speed > 0.4) moving++;
        const road = net.surface(p.pos.x, p.pos.z) === 'road';
        if (road && !(p.edge && p.edge.type === 2) && p.state === 'walk') { onRoad++; bad.push([p.id, +p.pos.x.toFixed(1), +p.pos.z.toFixed(1), p.edge?.type, p.edge?.road?.id || p.edge?.node?.id]); }
        if ((!p.slot || (!p.slot.kind.startsWith('sit') && p.slot.kind !== 'vend')) && col.blocked(p.pos.x, p.pos.z, 0.1)) { inWall++; bad.push(['wall', p.state, +p.pos.x.toFixed(1), +p.pos.z.toFixed(1), p.edge?.type, p.edge?.road?.id || p.edge?.node?.id]); }
        if (G.world.surface(p.pos.x, p.pos.z) === 'water' && !p.slot) water++;
      }
      const view = { people: 0, clear: 0 }; // in the camera's frame, and not behind a building
      let nearest = 99;
      for (const p of peds) { if (traffic.inView(p.pos.x, p.pos.z, 170)) { view.people++; if (traffic.seen(p.pos.x, p.pos.z, 170)) view.clear++; } if (!p.dead) nearest = Math.min(nearest, Math.sqrt(d2(p, P.pos.x, P.pos.z))); }
      return { view, crowding: crowding(), nearest: +nearest.toFixed(2), total: peds.length, characters: nChars, crowd: peds.length - nChars, moving, byState, byRole, atWall: peds.filter((q) => (q.state === 'stroll' || q.state === 'idle') && !q.slot && Math.hypot(q.vel.x, q.vel.z) < 0.2 && col.blocked(q.pos.x, q.pos.z, 0.9)).length, strayOnRoad: onRoad, inWall, water, bad: bad.slice(0, 8), slots: slots.length, slotR, matches: matches.map((m) => ({ live: m.live, players: m.team.length, balls: m.balls })), ...stats };
    },
  };
  const manners = S.manners = createManners(G, S, stats), talk = S.talk = G.talk = createTalk(G, S, stats), barks = S.barks = G.barks = createBarks(G, S, stats);
  return S;
}

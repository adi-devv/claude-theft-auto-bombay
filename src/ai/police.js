// Wanted level and the police response. Crimes add heat, heat makes stars, stars decide who
// comes: constables on foot, patrol cars, armed officers, roadblocks, then the (fictional)
// Special Response Unit. Losing their sight starts a search that winds the level down.
// Owner: LIFE.
import { clamp, wrap, headingTo, isPlayer, num } from './util.js';

const STAR_HEAT = [0, 10, 60, 150, 290, 470];
const CRIME = { hitPed: 11, killPed: 48, carjack: 26, theft: 16, gunfire: 10, hitCop: 34, killCop: 95, ramCop: 22, explosion: 70, report: 16, arson: 45 };
const FOOT = [0, 2, 2, 2, 0, 0], CARS = [0, 0, 2, 3, 5, 6], BLOCK = [0, 0, 0, 0, 1, 2];
// How well they shoot by level: spread of the aim, damage and time between shots as multipliers.
const SKILL = [0.07, 0.07, 0.06, 0.032, 0.026, 0.021], POWER = [1, 1, 0.8, 0.95, 1.05, 1.2], HASTE = [1, 1, 1.15, 0.95, 0.8, 0.55];
// Cars against cars by level: closing speed of a ram (m/s), and seconds a car hangs back between two of them.
const RAM_V = [0, 0, 4.5, 6.5, 8.5, 10.5], RAM_REST = [99, 99, 7, 4, 2.4, 1.5];
const FAN = [0, -0.14, 0.14, -0.3, 0.3, -0.5, 0.5, -0.8, 0.8]; // headings a pursuing driver considers, off the wanted one
const ELITE_COLOR = 0x0c0d10;

export function createPolice(G, nav, traffic, peds, VS) {
  const net = nav.net, col = G.world.colliders, rng = G.rng.stream('police'), P = G.player;
  const cars = [], foot = [], blocks = [], units = [];
  let heat = 0, stars = 0, unseen = 0, bustT = 0, bustedT = 0, spawnT = 0, blockT = 5, stepN = 0, resistT = 0, fleeT = 0, ramAt = -9, haltedT = 0, passiveT = 0, aheadT = 0, ramsWas = 0; // ramsWas: contacts before this chase began; until the first, crews stay at the wheel longer
  const last = { x: P.pos.x, z: P.pos.z }, goalRoad = { road: null, s: 0 }, tmp = {};
  const stats = { spawnedCars: 0, spawnedOfficers: 0, roadblocks: 0, busts: 0, escapes: 0, dismounts: 0, relieved: 0, rams: 0, pits: 0, ramSpeed: 0, longestPursuit: 0, seen: false, maxStars: 0, crimes: 0 };
  const recent = new Map(), was = { x: 0, z: 0 }; // was: the player's velocity one step ago
  // Where the player has been while the police could tell: a car that loses sight follows the trail.
  const trail = []; let trailN = 0;
  function dropCrumb() {
    const e = trail[trail.length - 1], v = P.vehicle, d2 = e ? (P.pos.x - e.x) ** 2 + (P.pos.z - e.z) ** 2 : 1e9;
    if (unseen > 2.5 || d2 < 16) return;
    if (d2 > 900) trail.length = 0;
    trail.push({ x: P.pos.x, z: P.pos.z, v: v ? Math.abs(v.speed || 0) : 6, n: trailN++ });
    if (trail.length > 70) trail.shift();
  }
  function onTrail(c, v) { // → the point to steer for, or null if the trail does not pass here
    let k = -1, bd = c.trailN !== undefined ? 24 * 24 : 13 * 13;
    for (let i = trail.length - 1; i >= 0; i--) {
      if (c.trailN !== undefined && trail[i].n < c.trailN - 2) break;
      const d2 = (trail[i].x - v.pos.x) ** 2 + (trail[i].z - v.pos.z) ** 2;
      if (d2 < bd) { bd = d2; k = i; }
    }
    if (k < 0 || k >= trail.length - 2) { c.trailN = undefined; return null; }
    c.trailN = trail[k].n;
    return trail[Math.min(trail.length - 1, k + 2 + Math.floor(Math.abs(v.speed) * 0.14))];
  }

  // ---------- wanted level ----------
  function setStars(n, h) {
    n = clamp(Math.floor(n), 0, 5);
    const prev = stars;
    stars = n; heat = h ?? Math.max(STAR_HEAT[n], n ? heat : 0);
    P.wanted = n;
    if (n > stats.maxStars) stats.maxStars = n;
    if (prev !== n) {
      if (n > prev) { unseen = 0; last.x = P.pos.x; last.z = P.pos.z; spawnT = Math.min(spawnT, prev === 0 ? 1.2 : 0.4); }
      G.events.emit('wanted:changed', { stars: n, prev });
      if (n === 0) standDown();
      if (prev === 0) ramsWas = stats.rams;
    }
  }
  function add(h, reason) {
    if (P.mode === 'dead' || P.mode === 'busted' || bustedT > 0) return;
    heat = Math.min(600, heat + h);
    let n = stars;
    while (n < 5 && heat >= STAR_HEAT[n + 1]) n++;
    if (n > stars) setStars(n, heat);
    W.lastReason = reason || '';
  }
  const W = {
    add,
    set(n) { setStars(n, STAR_HEAT[clamp(Math.floor(n), 0, 5)]); },
    clear() { heat = 0; setStars(0, 0); },
    get heat() { return heat; }, get stars() { return stars; },
    get searching() { return stars > 0 && unseen > 4; },
    get cooling() { return stars > 0 && unseen > 4; },
    get cooldown() { return stars ? clamp((unseen - 4) / searchTime(), 0, 1) : 0; }, // 0..1 progress to losing a star
    lastKnown: last, lastReason: '',
  };
  const searchTime = () => 33 + stars * 3; // one star: about 40 s out of sight

  G.events.on('crime', (e) => {
    if (e.by !== undefined && e.by !== null && !isPlayer(G, e.by)) return;
    const x = num(e.x, P.pos.x), z = num(e.z, P.pos.z), type = e.type || 'theft';
    if (type === 'ramCop' && G.time.t - ramAt < 0.3) return; // they hit us
    const prev = recent.get(type);
    if (prev && G.time.t - prev.t < 0.5 && Math.hypot(prev.x - x, prev.z - z) < 4) return; // the same act reported twice
    recent.set(type, { t: G.time.t, x, z });
    let h = CRIME[type] ?? 10 * clamp(num(e.severity, 1), 0.5, 6);
    // Nobody saw it, nobody calls it in (much).
    let witness = false;
    for (const p of G.peds) if (!p.dead && Math.hypot(p.pos.x - x, p.pos.z - z) < 45) { witness = true; break; }
    if (!witness && type !== 'explosion' && type !== 'killCop') h *= 0.35;
    if (type === 'gunfire' && stars >= 3) h *= 0.35;
    stats.crimes++;
    last.x = x; last.z = z; if (unseen > 1) unseen = 1;
    add(h, type);
  });
  G.events.on('weapon:fired', (e) => {
    if (!isPlayer(G, e.by) || !e.weapon || e.weapon === 'fist' || e.class === 'thrown') return; // a bottle is reported where it burns
    const prev = recent.get('gunfire');
    if (prev && G.time.t - prev.t < 1.2) return;
    G.events.emit('crime', { type: 'gunfire', severity: 1, x: P.pos.x, z: P.pos.z, by: 'player' });
  });
  G.events.on('vehicle:collision', (e) => {
    const other = e.a?.driver === 'player' ? e.b : e.b?.driver === 'player' ? e.a : null;
    if (!other || !other.tags?.has?.('police')) return;
    const c = other.driver === 'police' && stars >= 2 ? cars.find((q) => q.veh === other) : null;
    if (c && c.agent && c.was) { // whose doing was it? Speeds towards each other just before the bang
      const dx = P.pos.x - other.pos.x, dz = P.pos.z - other.pos.z, l = Math.hypot(dx, dz) || 1;
      const theirs = (c.was.x * dx + c.was.z * dz) / l, ours = -(was.x * dx + was.z * dz) / l;
      if (theirs > ours && theirs > 0) {
        if (G.time.t - (c.ramAt ?? -9) > 0.8) {
          stats.rams++; if (c.pit) stats.pits++;
          stats.ramSpeed = +Math.max(stats.ramSpeed, theirs + ours).toFixed(1);
          c.ramAt = G.time.t; c.restT = RAM_REST[stars] * rng.range(0.8, 1.3); c.side = -c.side;
        }
        ramAt = G.time.t;
        return;
      }
    }
    if ((P.speed || 0) < 5) return;
    G.events.emit('crime', { type: 'ramCop', severity: 2, x: e.x ?? P.pos.x, z: e.z ?? P.pos.z, by: 'player' });
  });
  G.events.on('player:respawn', () => { bustedT = 0; W.clear(); for (const c of [...cars]) dropCar(c); for (const o of [...foot]) if (o.unit) peds.remove(o); foot.length = 0; for (const b of [...blocks]) dropBlock(b); });
  G.events.on('player:wasted', () => { for (const o of officers()) { o.goal = null; } });

  // ---------- when an arrest is fair ----------
  // Never within a few seconds of gunfire (an officer keeps their head down), never while traffic
  // has the player's car boxed in, and not at all while a mission says a fight is on.
  const rule = { pinnedGraceS: 3, gunfireGraceS: 5, missionCombat: false };
  let shotAt = -99, pinnedAt = -99, pinFrom = -1, pinX = 0, pinZ = 0, noArrest = '';
  function setArrestRule(o) { // fields left out keep their value; null puts the defaults back
    if (!o) Object.assign(rule, { pinnedGraceS: 3, gunfireGraceS: 5, missionCombat: false });
    else for (const k in rule) if (o[k] !== undefined) rule[k] = k === 'missionCombat' ? !!o[k] : Math.max(0, num(o[k], rule[k]));
    return { ...rule };
  }
  G.events.on('weapon:fired', (e) => { if (e.weapon !== 'fist' && Math.hypot(num(e.x, P.pos.x) - P.pos.x, num(e.z, P.pos.z) - P.pos.z) < 45) shotAt = G.time.t; });
  G.events.on('explosion', (e) => { if (Math.hypot(num(e.x, 0) - P.pos.x, num(e.z, 0) - P.pos.z) < 45) shotAt = G.time.t; });
  // Is another vehicle (not one of ours) right up against the player's?
  function boxedIn(v) {
    const c = Math.cos(v.heading), s = Math.sin(v.heading);
    for (const o of G.vehicles) {
      if (o === v || o.tags.has('police') || o.driver === 'police') continue;
      const dx = o.pos.x - v.pos.x, dz = o.pos.z - v.pos.z, r = v.radius + o.radius + 1;
      if (dx * dx + dz * dz > r * r) continue;
      const cr = Math.abs(Math.cos(o.heading - v.heading)), sr = Math.abs(Math.sin(o.heading - v.heading));
      if (Math.abs(dx * s - dz * c) < v.hz + o.hz * cr + o.hx * sr + 0.9 && Math.abs(dx * c + dz * s) < v.hx + o.hx * cr + o.hz * sr + 0.5) return true;
    }
    return false;
  }
  function arrestBlocked() {
    const t = G.time.t, v = P.vehicle;
    if (v && Math.abs(v.speed || 0) < 1.5) {
      if (stepN % 6 === 0 && boxedIn(v)) {
        if (pinFrom < 0 || Math.hypot(v.pos.x - pinX, v.pos.z - pinZ) > 4) { pinFrom = t; pinX = v.pos.x; pinZ = v.pos.z; }
        if (t - pinFrom < 30) pinnedAt = t; // half a minute is long enough to get out and run
      }
    } else { pinFrom = -1; if (!v) pinnedAt = -99; }
    return rule.missionCombat ? 'mission' : t - shotAt < rule.gunfireGraceS ? 'gunfire' : t - pinnedAt < rule.pinnedGraceS + 0.2 ? 'pinned' : '';
  }

  // ---------- helpers ----------
  function* officers() { for (const o of foot) yield o; for (const c of cars) yield* c.out; for (const b of blocks) yield* b.out; }
  const count = (list) => { let n = 0; for (const o of list) if (!o.dead && !o.gone) n++; return n; };
  function sight(x, y, z, max) {
    const dx = P.pos.x - x, dy = P.pos.y + 1.1 - y, dz = P.pos.z - z, d = Math.hypot(dx, dz);
    if (d > max) return false;
    return !col.raycast(x, y, z, dx, dy, dz, Math.max(0.1, d - 1), (s) => !s.low);
  }
  // What is handed out: sticks at first, a revolver among them at two stars, then heavier things.
  let issued = 0; const store = G.rng.stream('police-store');
  function issue(elite) {
    issued++;
    if (stars <= 1) return 'lathi';
    if (stars === 2) return issued % 3 ? 'revolver' : 'lathi';
    if (elite) return store.chance(0.3) ? 'smg' : 'rifle';
    if (stars >= 4 && store.chance(0.6)) return store.pick(['rifle', 'shotgun', 'smg']);
    return issued % 2 ? 'revolver' : 'pistol';
  }
  function officer(x, z, heading, unit, opts = {}) {
    const elite = stars >= 5, weapon = opts.weapon || issue(elite);
    const o = peds.spawn('cop', x, z, heading, { state: 'hunt', armed: true, weapon, elite, unit, persist: true, health: elite ? 160 : 100, vehicle: opts.vehicle, seat: opts.seat });
    o.state = 'hunt';
    stats.spawnedOfficers++;
    return o;
  }

  // ---------- constables on foot ----------
  function callFoot() {
    if (count(foot) >= FOOT[stars]) return;
    for (const p of G.peds) { // a beat constable nearby joins in
      if (p.role === 'cop' && p.beat && !p.unit && !p.dead && Math.hypot(p.pos.x - last.x, p.pos.z - last.z) < 50) {
        p.unit = 'foot'; p.state = 'hunt'; p.edge = null; p.onRoad = false; p.persist = true; foot.push(p); return;
      }
    }
    for (let i = 0; i < 12; i++) {
      const a = rng.range(0, Math.PI * 2), d = rng.range(32, 62), x = last.x + Math.sin(a) * d, z = last.z - Math.cos(a) * d;
      const h = net.nearest(x, z, 40);
      if (!h) continue;
      const side = h.side >= 0 ? 1 : -1, q = net.offsetPoint(h.road, clamp(h.s, h.road.sA + 3, h.road.sB - 3), side * (h.road.half + 1.6));
      const D = Math.hypot(q.x - P.pos.x, q.z - P.pos.z);
      if (D < 24 || D > 80 || col.blocked(q.x, q.z, 0.5) || (traffic.visible(q.x, q.z) && D < 55 && i < 9)) continue;
      foot.push(officer(q.x, q.z, headingTo(P.pos.x - q.x, P.pos.z - q.z), 'foot'));
      return;
    }
  }

  // ---------- tactics ----------
  // Who does what, settled twice a second: one car behind, one going for the rear quarter, and the rest
  // in file well back until one of those two drops out. Only the first may go in at a car that has stopped.
  function assign() {
    const list = [];
    for (const c of cars) if (c.agent) { c.dist = Math.hypot(c.veh.pos.x - P.pos.x, c.veh.pos.z - P.pos.z) - (c.role < 2 ? 5 : 0); list.push(c); }
    list.sort((a, b) => a.dist - b.dist);
    list.forEach((c, i) => { c.role = i; });
  }

  // ---------- cars ----------
  // A place for a patrol car near a player on the move: behind them and out of the picture, or ahead
  // of them round a corner. Never anywhere the camera can see.
  function closeSpot(front) {
    const v = P.vehicle, sp = Math.hypot(v.vel.x, v.vel.z), fx = sp > 3 ? v.vel.x / sp : Math.sin(v.heading), fz = sp > 3 ? v.vel.z / sp : -Math.cos(v.heading);
    let best = null;
    for (let i = 0; i < 70; i++) {
      const D0 = front ? rng.range(48, 125) : rng.range(34, 85), an = (front ? 0 : Math.PI) + rng.range(-1, 1) * (front ? 1.1 : 1.2), c = Math.cos(an), n = Math.sin(an);
      const e = net.nearest(P.pos.x + (fx * c - fz * n) * D0, P.pos.z + (fz * c + fx * n) * D0, 22);
      if (!e || e.s < e.road.sA + 5 || e.s > e.road.sB - 5) continue;
      const r = e.road, there = nav.costFrom(r, 1, e.s, goalRoad), back = nav.costFrom(r, -1, e.s, goalRoad), dir = there <= back ? 1 : -1, way = Math.min(there, back);
      if (way > (front ? 230 : 190)) continue;
      for (let lane = 0; lane < r.lanes; lane++) {
        const q = net.lane(r, dir, lane, e.s), D = Math.hypot(q.x - P.pos.x, q.z - P.pos.z);
        if (D < 32 || traffic.seen(q.x, q.z) || (D < 45 && traffic.visible(q.x, q.z))) continue;
        if (G.vehicles.some((o) => Math.hypot(o.pos.x - q.x, o.pos.z - q.z) < o.radius + 3.5)) continue;
        const cost = way + (front ? 0 : (1 - Math.sin(q.heading) * fx + Math.cos(q.heading) * fz) * 45) + rng.range(0, 12);
        if (!best || cost < best.cost) best = { cost, r, dir, lane, u: dir > 0 ? e.s - r.sA : r.sB - e.s, close: true, front };
      }
    }
    return best;
  }
  function callCar(ahead = false) {
    let type = stars >= 5 ? (cars.filter((c) => c.type === 'suv').length * 2 < cars.length || !cars.length ? 'suv' : 'police') : stars >= 4 && cars.filter((c) => c.type === 'van').length < 1 ? 'van' : 'police';
    goalFor(last.x, last.z);
    // Somebody at the wheel whose whereabouts are known gets a car close behind, just out of the
    // picture, or (from four stars) one out of a side street ahead that can be seen coming.
    const pv = P.vehicle ? Math.abs(P.vehicle.speed || 0) : 0, hot = !!P.vehicle && !P.vehicle.spec?.water && stars >= 3 && unseen < 4;
    let best = hot ? closeSpot(ahead) || closeSpot(!ahead) : null;
    if (best && best.front) type = 'police';
    // Several candidate places out of sight; take the one with the shortest drive. For a fast
    // player that is almost always a street behind them, which is where a chase should begin.
    const near = pv > 6 ? 55 : 85;
    const vx = pv > 6 ? P.vehicle.vel.x / pv : 0, vz = pv > 6 ? P.vehicle.vel.z / pv : 0;
    for (let i = 0; i < 26 && !(best && best.close); i++) {
      const p = net.randomLanePoint(rng, { x: last.x, z: last.z, min: near, max: 210 });
      if (!p) continue;
      const D = Math.hypot(p.x - P.pos.x, p.z - P.pos.z), vis = traffic.visible(p.x, p.z);
      if (D < near * 0.85 || (vis && D < 150)) continue;
      const r = p.road, there = nav.costFrom(r, 1, p.s, goalRoad), back = nav.costFrom(r, -1, p.s, goalRoad);
      const dir = there <= back ? 1 : -1, lane = Math.min(p.lane, r.lanes - 1), u = clamp(dir > 0 ? p.s - r.sA : r.sB - p.s, 2, r.sB - r.sA - 4);
      const q = net.lane(r, dir, lane, dir > 0 ? r.sA + u : r.sB - u);
      if (G.vehicles.some((v) => Math.hypot(v.pos.x - q.x, v.pos.z - q.z) < v.radius + 4)) continue;
      let cost = Math.min(there, back) + rng.range(0, 40);
      if (pv > 6 && Math.sin(q.heading) * vx - Math.cos(q.heading) * vz < 0) cost += 140; // would have to turn round
      if (!best || cost < best.cost) best = { cost, r, dir, lane, u };
    }
    if (!best) return;
    const a = traffic.makeAgent(type, best.r, best.dir, best.lane, best.u, { role: 'police', color: type === 'suv' ? ELITE_COLOR : undefined, f: 1.1 });
    a.siren = true; a.goal = { road: goalRoad.road, s: goalRoad.s }; a.v = best.front ? 9 : Math.max(9, Math.min(best.close ? 27 : 19, pv + (best.close ? 7 : 4))); a.topV = 38;
    traffic.replan(a);
    if (!traffic.embody(a)) { traffic.removeAgent(a); return; }
    a.veh.ctrl.siren = true;
    cars.push({ type, agent: a, veh: a.veh, out: [], crew: type === 'van' ? 4 : 2, elite: stars >= 5, t: 0, stuck: 0, rev: 0, revS: 0, whisk: 0, direct: false, sees: false, sight: 0, side: rng.sign(), ramT: 0, slowT: 0, home: 0, lagT: 0 });
    stats.spawnedCars++;
  }
  function goalFor(x, z) {
    const h = net.nearest(x, z, 200);
    if (h) { goalRoad.road = h.road; goalRoad.s = h.s; }
  }
  function dropCar(c, keepOfficers) {
    const i = cars.indexOf(c);
    if (i >= 0) cars.splice(i, 1);
    if (c.agent && !c.agent.dead) traffic.removeAgent(c.agent);
    else if (c.veh && G.vehicles.includes(c.veh) && c.veh.driver !== 'player' && P.vehicle !== c.veh) VS.despawn(c.veh);
    if (keepOfficers) for (const o of c.out) foot.push(o); else for (const o of c.out) peds.remove(o);
    c.out.length = 0;
  }

  function flip(a) { // turn round in the road
    const l = a.legs[0];
    if (!l.road || a.grant || l.road.median > 0 || a.v > 9) return false;
    l.dir = -l.dir; a.u = l.len - a.u; a.y = -a.y; l.lane = l.road.lanes - 1; a.pass = null; a.lostT = -4;
    traffic.replan(a);
    return true;
  }

  function driveCar(c, dt) {
    const a = c.agent, v = c.veh;
    c.t += dt;
    if (!a || a.dead || !G.vehicles.includes(v)) { c.agent = null; return dropCar(c, true); }
    const dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, d = Math.hypot(dx, dz), pv = P.vehicle ? Math.abs(P.vehicle.speed || 0) : P.speed || 0;
    c.sight -= dt;
    if (c.sight <= 0) { c.sight = 0.3; c.sees = sight(v.pos.x, 1.3, v.pos.z, P.vehicle ? 115 : 40 + stars * 12); }
    if (stars === 0) { a.direct = false; return; }
    const tx = c.sees ? P.pos.x : last.x, tz = c.sees ? P.pos.z : last.z;

    // Too far behind or hopelessly wedged: this car drops out, another takes over.
    if ((d > 230 || c.stuck > 9) && !traffic.visible(v.pos.x, v.pos.z)) return dropCar(c);

    // A car that is not getting any nearer where nobody can see it (stuck in the traffic, a street
    // behind, sent the wrong way) hands over to one that is better placed.
    if (P.vehicle && !P.vehicle.spec?.water && stars >= 3 && unseen < 4 && c.t > 2) {
      const closing = ((v.vel.x - P.vehicle.vel.x) * dx + (v.vel.z - P.vehicle.vel.z) * dz) / (d || 1);
      if (d > 34 && closing < (d > 80 ? 5 : 2.5)) c.lagT += d > 90 ? dt * 2 : dt; else c.lagT = Math.max(0, c.lagT - dt);
      if (c.lagT > 2.4 && (stepN + a.id) % 10 === 0 && !traffic.seen(v.pos.x, v.pos.z)) { spawnT = Math.min(spawnT, 0.1); stats.relieved++; return dropCar(c); }
    } else c.lagT = 0;

    const chase = pv > 5;
    c.direct = c.sees && d < (c.direct ? (chase ? 130 : 60) : chase ? 100 : 46);
    const crumb = c.direct || !(chase || !c.sees) ? null : onTrail(c, v);
    if (crumb) c.direct = true;
    a.boost = chase ? clamp(1 + (d - 40) / 160, 1, 1.5) : 1;
    if (!c.direct) {
      c.nearT = 0; c.dirT = 0;
      if (a.direct) { a.direct = false; traffic.reacquire(a); }
      if ((stepN + a.id) % 40 === 0) {
        goalFor(tx, tz);
        const g = a.goal || (a.goal = { road: null, s: 0 }), l = a.legs[0];
        const moved = g.road !== goalRoad.road || Math.abs(g.s - goalRoad.s) > 25;
        g.road = goalRoad.road; g.s = goalRoad.s;
        if (l.road) {
          const s = l.dir > 0 ? l.road.sA + a.u : l.road.sB - a.u;
          const on = nav.costFrom(l.road, l.dir, s, g), off = nav.costFrom(l.road, -l.dir, s, g);
          if (off + 45 < on) { if (!flip(a) && moved) traffic.replan(a); } else if (moved) traffic.replan(a);
        }
      }
      // Arrived at the last known place with nobody there: cruise about.
      if (Math.hypot(tx - v.pos.x, tz - v.pos.z) < 22 && !c.sees) { if (!a.wander) { a.wander = true; a.goal = null; traffic.replan(a); } } else a.wander = false;
      if (a.v < 0.6 && a.why !== 'red') c.stuck += dt; else c.stuck = 0;
      return;
    }

    // --- direct pursuit ---
    a.direct = true;
    c.ramT -= dt;
    const target = c.point || (c.point = { x: 0, z: 0 });
    let goalV, tight = false; // tight: on the attack, eases off for nothing but walls
    c.restT = Math.max(0, (c.restT ?? rng.range(0.3, 1.2)) - dt);
    c.pit = false;
    if (d < 18) c.closeT = (c.closeT || 0) + dt; // each car gets one go even at a car that has stopped, then the crew gets out
    if (crumb) {
      target.x = crumb.x; target.z = crumb.z;
      goalV = clamp(crumb.v + 9, 11, 28);
    } else if (P.vehicle && !P.vehicle.spec?.water && (pv > 3 || (stars >= 3 && haltedT < 1.5) || (stars >= 3 && c.role === 0 && stats.rams === ramsWas && (c.closeT || 0) < 15))) {
      const pc = P.vehicle, h = pc.heading, fx = Math.sin(h), fz = -Math.cos(h), rx = Math.cos(h), rz = Math.sin(h);
      const lead = clamp(d / (Math.abs(v.speed) + 6), 0, 1.1), along = -dx * fx - dz * fz, lat = -dx * rx - dz * rz; // where we are in the player's frame
      const reach = pc.hz + v.hz, k = cars.indexOf(c), role = c.role ?? 2, eager = role < 2 && c.restT <= 0 && stars >= 2 && (stars > 2 || pv > 6);
      let fwd, off = 0;
      // The player has stopped (boxed in, or on purpose) and this car has not had its go: whoever faces them drives in,
      // and one that is already up against them backs off a car's length first.
      const still = pv < 3 && eager && stars >= 3 && !c.ramAt, facing = (Math.sin(v.heading) * dx - Math.cos(v.heading) * dz) / (d || 1) > 0.6;
      if (still && facing && d < reach + 2.5 && Math.abs(v.speed) < 1.2 && c.closeT - (c.backed ?? -9) > 3.5) { c.backed = c.closeT; c.rev = 1.2; c.revS = 0; } // and again if that came to nothing
      if (role > 1) { // in file, well back: room for the two in front to work and for the player to get out
        const back = reach + 9 + (role - 2) * 8;
        fwd = along > 2 ? reach + 14 : -back; off = c.side * (along > 2 ? 3.4 : 1.4);
        goalV = pv < 3 && d < 16 + role * 3 ? 0 : along > 2 ? Math.max(pv * 0.9, 6) : pv + clamp((-along - back) * 0.5, -7, 13);
      } else if (along > 2 && k > 0 && stars >= 3 && !(still && facing)) { // got in front: slow them down from one side, the other stays open
        fwd = reach + 5; off = (Math.abs(lat) > 0.6 ? Math.sign(lat) : c.side) * 2.4;
        goalV = along > reach + 2 ? Math.max(4, pv * 0.6) : pv * 0.9 + 1.5; tight = along < 14;
      } else if (stars >= 3 && role === 1 && !eager) { // draws alongside, ready for the rear quarter
        fwd = -pc.hz - 1.5; off = c.side * (pc.hx + v.hx + 0.9); goalV = pv + clamp((-along - pc.hz - 1.5) * 0.8, -4, 13);
      } else if (eager && d < (stars >= 4 ? 45 : 32)) {
        c.pit = role === 1 && pv > 7 && stars >= 3; tight = true; // the one behind goes straight into the back
        if (c.pit) { // nose to the rear wing, then turn in
          const beside = along < -1 && along > -reach && Math.abs(lat) < pc.hx + v.hx + 1.1, s = Math.abs(lat) > 0.8 ? Math.sign(lat) : c.side;
          fwd = beside ? 3 : -pc.hz * 0.7; off = beside ? -s * 0.6 : s * (pc.hx + v.hx + 0.35);
        } else { fwd = 0; off = c.side * 0.5; }
        goalV = Math.max(pv + RAM_V[stars], stars >= 4 ? 9 : 7);
      } else { // on the bumper, waiting for the next go
        fwd = -reach - 4; off = c.side * (k ? 1.4 : 0);
        goalV = pv + clamp((d - reach - 5) * 0.7, -5, 13);
      }
      target.x = P.pos.x + pc.vel.x * lead + rx * off + fx * fwd; target.z = P.pos.z + pc.vel.z * lead + rz * off + fz * fwd;
    } else if (stars < 3 && !P.vehicle && d < 45 && (c.kerbT = (c.kerbT || 0) + dt) < 9 && pullIn(c)) {
      // A constable or a patrol van for somebody on foot: in to the side of the road, not across it.
      const kd = Math.hypot(c.kerb.x - v.pos.x, c.kerb.z - v.pos.z);
      target.x = c.kerb.x; target.z = c.kerb.z;
      goalV = kd < 2.5 ? 0 : Math.min(12, Math.sqrt(2 * 2.6 * (kd - 1.5)));
      if (kd < 3.5 && Math.abs(v.speed) < 1.6) return dismount(c);
    } else {
      target.x = P.pos.x; target.z = P.pos.z;
      goalV = Math.sqrt(Math.max(0, 2 * 3.2 * (d - 11)));
      if (d < 11 && P.vehicle && Math.abs(v.speed) < 3 && (c.backT = (c.backT || 0) + dt) < 1.6) { c.rev = 0.1; c.revS = 0; } // give them air: back off before the crew gets out
      c.nearT = d < 30 ? (c.nearT || 0) + dt : 0;
      if (c.nearT > 2.5) goalV = 0;
      if (d < 26 && Math.abs(v.speed) < 1.6) return dismount(c);
      if (d < 13 && Math.abs(v.speed) < 3) goalV = 0;
    }
    c.dirT = (c.dirT || 0) + dt; if (c.dirT > stats.longestPursuit) stats.longestPursuit = +c.dirT.toFixed(1);
    // Feelers: of a fan of headings about the wanted one, take the clearest that turns least.
    if ((stepN + a.id) % 4 === 0) {
      const look = 6 + Math.abs(v.speed) * 0.8, want = wrap(headingTo(target.x - v.pos.x, target.z - v.pos.z) - v.heading), td = Math.hypot(target.x - v.pos.x, target.z - v.pos.z);
      let best = -1e9, bo = 0, bc = look, bw = null;
      for (const off of FAN) {
        const h = v.heading + clamp(want, -0.7, 0.7) + off, sh = Math.sin(h), ch = -Math.cos(h), r = col.raycast(v.pos.x, 0.7, v.pos.z, sh, 0, ch, look + v.hz);
        const wall = r ? Math.max(0, r.dist - v.hz) : look;
        let clear = wall, who = null;
        for (const o of G.vehicles) {
          if (o === v || (o === P.vehicle && !crumb)) continue;
          const ox = o.pos.x - v.pos.x, oz = o.pos.z - v.pos.z, f = ox * sh + oz * ch;
          if (f < 0 || f > look + o.hz + v.hz) continue;
          const q = Math.abs(oz * sh - ox * ch), co = Math.abs(Math.cos(o.heading - h)), so = Math.abs(Math.sin(o.heading - h));
          if (q < v.hx + co * o.hx + so * o.hz + 0.25) { const m = Math.max(0, f - v.hz - co * o.hz - so * o.hx + Math.max(0, o.vel.x * sh + o.vel.z * ch) * 0.8); if (m < clear) { clear = m; who = o; } }
        }
        if (clear > td) clear = look; // beyond the target
        const e = net.nearest(v.pos.x + sh * 7, v.pos.z + ch * 7, 30), up = e && !net.nodeAt(v.pos.x + sh * 7, v.pos.z + ch * 7, 4) && Math.abs(e.side) > 0 && e.dist > e.road.half - v.hx * 0.6 ? 0.45 : 0; // over the kerb: they stay on the carriageway if there is any way to
        const score = Math.min(clear, look) / look - up - Math.abs(off) * 0.42 - (c.whisk && Math.sign(off) === -Math.sign(c.whisk) ? 0.06 : 0) - (wall < 3 && wall < td ? 0.4 : 0);
        if (score > best) { best = score; bo = off; bc = clear; bw = who; }
      }
      // Out of the player's sight the way simply opens up.
      if (bw && bc < 9 && v.speed < pv + 3 && bw.ai?.agent?.role === 'traffic' && Math.hypot(bw.pos.x - P.pos.x, bw.pos.z - P.pos.z) > 22 && !traffic.seen(bw.pos.x, bw.pos.z)) traffic.removeAgent(bw.ai.agent);
      c.whisk = bo; c.ease = bc < look * 0.85 ? Math.max(2.5, Math.sqrt(2 * (tight ? 9 : 5) * bc) + (tight ? 4 : 1.5)) : 99;
    }
    let sx = target.x, sz = target.z;
    if (c.whisk) { const h = headingTo(sx - v.pos.x, sz - v.pos.z) + c.whisk, r = 6 + Math.abs(v.speed) * 0.4; sx = v.pos.x + Math.sin(h) * r; sz = v.pos.z - Math.cos(h) * r; }
    if (c.rev > 0) {
      c.rev -= dt; v.ctrl.throttle = -0.7; v.ctrl.brake = 0; v.ctrl.handbrake = false; v.ctrl.steer = c.revS;
      return;
    }
    const turn = Math.abs(wrap(headingTo(sx - v.pos.x, sz - v.pos.z) - v.heading));
    goalV = Math.min(goalV, a.topV, turn > 0.35 ? Math.max(4.5, 7 / turn) : 99, c.ease ?? 99);
    a.a = clamp((goalV - v.speed) * 1.6, tight ? -6 : -9, 5.5);
    traffic.pedals(a, dt);
    traffic.steerTo(a, sx, sz);
    if (goalV > 2 && Math.abs(v.speed) < 0.6) c.slowT += dt; else c.slowT = 0;
    if (c.slowT > 1.6) { c.slowT = 0; c.rev = 1.1; c.revS = -Math.sign(v.ctrl.steer || c.side) * 0.8; c.stuck += 2; if (d < 24 && pv < 3 && (!P.vehicle || stars < 3 || c.ramAt || (c.closeT || 0) > (stats.rams > ramsWas ? 4 : 13))) return dismount(c); }
  }

  // Somewhere at the kerb near the player, clear of junctions and of the circle, ahead of the car if it can be.
  function pullIn(c) {
    const v = c.veh, fx = Math.sin(v.heading), fz = -Math.cos(v.heading);
    if (c.kerb && Math.hypot(c.kerb.x - P.pos.x, c.kerb.z - P.pos.z) < 40) return true;
    c.kerb = null;
    let best = 1e9;
    for (let i = 0; i < 24; i++) {
      const an = (i % 12) * Math.PI / 6, r = i < 12 ? 16 : 31, h = net.nearest(P.pos.x + Math.sin(an) * r, P.pos.z + Math.cos(an) * r, 14);
      if (!h || h.s < h.road.sA + 9 || h.s > h.road.sB - 9) continue;
      
      for (const side of [-1, 1]) {
        const y = side * (h.road.half - v.hx - 0.25), p = net.offsetPoint(h.road, h.s, y), x = p.x, z = p.z, ox = x - v.pos.x, oz = z - v.pos.z, l = Math.hypot(ox, oz) || 1;
        if (col.blocked(x, z, v.hx) || G.vehicles.some((o) => o !== v && Math.hypot(o.pos.x - x, o.pos.z - z) < o.hz + v.hz * 0.8) || cars.some((o) => o !== c && o.kerb && Math.hypot(o.kerb.x - x, o.kerb.z - z) < 7)) continue;
        const cost = l + (1 - (ox * fx + oz * fz) / l) * 14 + Math.hypot(x - P.pos.x, z - P.pos.z) * 0.5 + Math.max(0, 26 - Math.min(h.s - h.road.sA, h.road.sB - h.s)) * 2.5; // room for those coming off the junction to pull round it
        if (cost < best) { best = cost; c.kerb = { x, z }; }
      }
    }
    if (!c.kerb) c.kerbT = 99; // nowhere: stop where we are
    return !!c.kerb;
  }
  function dismount(c) {
    c.kerb = null; c.kerbT = 0;
    const v = c.veh, a = c.agent;
    c.agent = null; c.direct = false;
    traffic.removeAgent(a, true);
    const i = traffic.loose.indexOf(v); if (i >= 0) traffic.loose.splice(i, 1);
    v.driver = null; v.occupants = 0; v.ctrl.throttle = 0; v.ctrl.steer = 0; v.ctrl.handbrake = true; v.ctrl.siren = true; v.ctrl.lights = true;
    stats.dismounts++;
    const ch = Math.cos(v.heading), sh = Math.sin(v.heading);
    for (let k = 0; k < c.crew; k++) {
      const s = k % 2 ? -1 : 1, back = k > 1 ? -1.6 : 0.3, x = v.pos.x + ch * s * (v.hx + 0.7) + sh * back, z = v.pos.z + sh * s * (v.hx + 0.7) - ch * back;
      if (count(officers()) > 9) break;
      const o = officer(x, z, v.heading, 'car', k < 2 ? { vehicle: v, seat: k } : {}); // the same two who were seen in it
      c.out.push(o);
    }
  }
  function remount(c) {
    const v = c.veh;
    for (const o of c.out) peds.remove(o);
    c.out.length = 0;
    const h = net.nearest(v.pos.x, v.pos.z, 60);
    if (!h) return dropCar(c);
    const r = h.road, a = traffic.makeAgent(c.type, r, 1, 0, clamp(h.s - r.sA, 0, r.sB - r.sA - 1), { role: 'police', f: 1.1 });
    a.veh = v; a.hx = v.hx; a.hz = v.hz; a.siren = stars > 0; a.topV = 38; a.x = v.pos.x; a.z = v.pos.z; a.heading = v.heading; a.lastH = v.heading;
    goalFor(last.x, last.z); a.goal = stars > 0 ? { road: goalRoad.road, s: goalRoad.s } : null;
    v.ai.agent = a; v.driver = 'police'; v.occupants = 2; v.ctrl.handbrake = false; v.ctrl.siren = stars > 0;
    traffic.reacquire(a);
    c.agent = a; c.stuck = 0; c.slowT = 0; c.home = 0;
  }

  // The car is parked with its crew out.
  function parkedCar(c, dt) {
    const v = c.veh, exists = G.vehicles.includes(v), taken = !exists || v.driver === 'player' || v.destroyed || P.vehicle === v;
    for (let i = c.out.length - 1; i >= 0; i--) if (c.out[i].dead || c.out[i].gone) c.out.splice(i, 1);
    const d = Math.hypot(v.pos.x - P.pos.x, v.pos.z - P.pos.z);
    if (taken || !c.out.length) {
      if (!taken && (d > 60 || !traffic.visible(v.pos.x, v.pos.z)) && d > 40) return dropCar(c);
      if (taken || stats.now - (c.emptyT ??= stats.now) > 30) { const i = cars.indexOf(c); if (i >= 0) cars.splice(i, 1); for (const o of c.out) foot.push(o); if (exists && !taken) traffic.letGo(v); }
      return;
    }
    const leave = stars === 0 || (P.vehicle && d > 48) || (d > 75);
    c.home = leave ? c.home + dt : 0;
    if (c.home > 0.8) {
      let all = true;
      for (const o of c.out) {
        const ox = v.pos.x - o.pos.x, oz = v.pos.z - o.pos.z, D = Math.hypot(ox, oz);
        o.goal = v.pos; o.recall = true; o.cover = null; o.mayShoot = false;
        if (D > v.hz + 1.6 && D < 60) all = false;
      }
      if (all || c.home > 14) remount(c);
      return;
    }
    const ux = P.pos.x - v.pos.x, uz = P.pos.z - v.pos.z, l = Math.hypot(ux, uz) || 1;
    c.out.forEach((o, i) => {
      o.recall = false;
      if (stars >= 3 && !o.coverSet) { // the far side of the car from the player
        o.coverSet = true;
        const nx = -uz / l, nz = ux / l, s = i % 2 ? -1 : 1; // across the line to the player
        const wide = Math.abs(nx * Math.cos(v.heading) + nz * Math.sin(v.heading)) * v.hx + Math.abs(nx * Math.sin(v.heading) - nz * Math.cos(v.heading)) * v.hz + 0.6 + (i > 1 ? 1.3 : 0);
        const back = i > 1 ? 1.6 : 0.2, x = v.pos.x + nx * s * wide - (ux / l) * back, z = v.pos.z + nz * s * wide - (uz / l) * back;
        if (!col.blocked(x, z, 0.4)) o.cover = { x, z };
      }
    });
  }

  // ---------- roadblocks ----------
  function callBlock() {
    if (!P.vehicle) { if (stars >= 5) cordon(); return; }
    const pc = P.vehicle, h = net.nearest(P.pos.x, P.pos.z, 25);
    if (!h || pc.spec?.water) return;
    // Along the road we are on (Marine Drive has no junction for hundreds of metres), then the straightest way on.
    let road = h.road, dir = Math.cos((P.speed > 3 ? headingTo(pc.vel.x, pc.vel.z) : pc.heading) - h.heading) >= 0 ? 1 : -1;
    let dist = dir > 0 ? road.sA - h.s : h.s - road.sB, best = null; // dist: from the player to the start of this road
    for (let k = 0; k < 5; k++) {
      const len = road.sB - road.sA;
      for (let u = Math.max(14, 90 - dist); u < len - 14 && dist + u < 300; u += 12) {
        const c = net.sample(road, dir > 0 ? road.sA + u : road.sB - u), seen = traffic.seen(c.x, c.z, 320), g = Math.hypot(c.x - P.pos.x, c.z - P.pos.z);
        if (g < (seen ? 120 : 75) || blocks.some((b) => Math.hypot(b.x - c.x, b.z - c.z) < 60)) continue;
        const cost = Math.abs(dist + u - 130) + (seen ? 40 : 0);
        if (!best || cost < best.cost) best = { cost, road, dir, u };
      }
      const node = nav.endNode(road, dir), ex = net.exits(node.id, road);
      let e = ex[0];
      for (const q of ex) if (Math.abs(q.angle) < Math.abs(e.angle)) e = q;
      if (!e) break;
      dist += len + 16; road = e.road; dir = e.dir;
      if (dist > 280) break;
    }
    if (!best) return;
    const r = best.road, s = best.dir > 0 ? r.sA + best.u : r.sB - best.u, c = net.sample(r, s);
    closeRoad(r, s, best.dir);
  }
  // On foot at five stars the streets around are shut: patrol cars nose to tail across the road, in view of the player where there is one.
  function cordon() {
    const f = traffic.focus;
    let best = null;
    for (let i = 0; i < 48; i++) {
      const an = (i % 16) * Math.PI / 8, R = 30 + 11 * Math.floor(i / 16), h = net.nearest(P.pos.x + Math.sin(an) * R, P.pos.z - Math.cos(an) * R, 9);
      if (!h || h.s < h.road.sA + 7 || h.s > h.road.sB - 7) continue;
      const c = net.sample(h.road, h.s), dx = c.x - P.pos.x, dz = c.z - P.pos.z, d = Math.hypot(dx, dz);
      if (d < 26 || d > 62 || blocks.some((b) => Math.hypot(b.x - c.x, b.z - c.z) < 30) || cars.some((q) => Math.hypot(q.veh.pos.x - c.x, q.veh.pos.z - c.z) < 11)) continue;
      const seen = traffic.seen(c.x, c.z), cost = (seen ? 0 : 40) + (1 - (dx * f.fx + dz * f.fz) / d) * 30 + Math.abs(d - 38);
      if (!best || cost < best.cost) best = { cost, r: h.road, s: h.s, dir: Math.cos(headingTo(dx, dz) - h.heading) >= 0 ? 1 : -1, x: c.x, z: c.z };
    }
    if (best) closeRoad(best.r, best.s, best.dir, true);
  }
  let blockN = 0;
  function closeRoad(r, s, dir, whole = false) {
    const best = { dir }, c = net.sample(r, s);
    traffic.clearAround(c.x, c.z, 16);
    // Right across: our half of a road with a median, the whole of one without.
    const w = r.median > 0 && !whole ? r.half - r.median / 2 : r.half * 2, mid = r.median > 0 && !whole ? -best.dir * (r.half + r.median / 2) / 2 : 0;
    const n = Math.max(1, Math.round(w / 4.7)), b = { x: c.x, z: c.z, cars: [], out: [], t: 0 };
    // A gap a good driver can thread: one car short in the row, or on a narrow road two cars one behind the other.
    const gap = !whole && n > 2 ? rng.int(0, n - 1) : -1, stagger = !whole && n === 2 ? best.dir * 11 : 1.6;
    for (let i = 0; i < n; i++) {
      if (G.vehicles.length >= traffic.hardCap) break;
      if (i === gap) { const q = net.offsetPoint(r, s, mid + ((i + 0.5) / n - 0.5) * w); b.zone = `block${++blockN}`; traffic.keepClear(b.zone, q.x, q.z, 4); continue; } // no civilian car stops in it
      const p = net.offsetPoint(r, s + (i % 2 ? stagger : 0), mid + ((i + 0.5) / n - 0.5) * w);
      const v = VS.spawn('police', p.x, p.z, wrap(p.heading + Math.PI / 2 + (i % 2 ? 0.12 : -0.1)), { driver: null, tags: ['police', 'roadblock'] });
      if (!v) continue;
      v.tags.add('police'); v.tags.add('roadblock');
      v.ctrl.handbrake = true; v.ctrl.siren = true; v.ctrl.lights = true;
      b.cars.push(v);
    }
    if (!b.cars.length) { if (b.zone) traffic.release(b.zone); return; }
    const back = best.dir; // officers stand beyond the cars
    for (let i = 0; i < 3; i++) {
      const p = net.offsetPoint(r, s + back * (4.2 + (i === 1 ? 1 : 0)), mid + (i - 1) * w * 0.3), o = officer(p.x, p.z, wrap(p.heading + (back > 0 ? Math.PI : 0)), 'block', { weapon: i === 1 && stars < 5 ? 'shotgun' : undefined });
      o.cover = { x: p.x, z: p.z }; o.goal = { x: p.x, z: p.z }; o.holdPost = true;
      b.out.push(o);
    }
    blocks.push(b); stats.roadblocks++;
  }
  function dropBlock(b) {
    const i = blocks.indexOf(b); if (i >= 0) blocks.splice(i, 1);
    if (b.zone) traffic.release(b.zone);
    for (const v of b.cars) if (G.vehicles.includes(v) && v.driver !== 'player' && P.vehicle !== v) VS.despawn(v);
    for (const o of b.out) peds.remove(o);
    b.out.length = 0;
  }

  // ---------- standing down ----------
  function standDown() {
    unseen = 0; bustT = 0;
    for (const c of cars) if (c.agent) { c.agent.direct = false; c.agent.siren = false; c.agent.goal = null; if (c.veh) c.veh.ctrl.siren = false; traffic.reacquire(c.agent); }
    for (const o of foot) if (!o.dead && !o.gone) { o.state = 'return'; o.ret = null; o.persist = false; o.unit = null; o.goal = null; o.mayShoot = false; }
    foot.length = 0;
  }

  // ---------- update ----------
  function update(dt) {
    stepN++;
    stats.now = G.time.t;
    if (P.wanted !== stars) setStars(P.wanted, STAR_HEAT[clamp(P.wanted | 0, 0, 5)]); // someone wrote it directly
    if (bustedT > 0) {
      bustedT -= dt;
      if (bustedT <= 0 && P.mode !== 'busted' && P.mode !== 'dead') W.clear(); // nobody handled the arrest
    }
    const live = P.mode !== 'dead' && P.mode !== 'busted' && P.health > 0;

    for (let i = foot.length - 1; i >= 0; i--) {
      const o = foot[i];
      if (o.dead || o.gone) foot.splice(i, 1);
      else if (o.unit && !o.sees && Math.hypot(o.pos.x - P.pos.x, o.pos.z - P.pos.z) > 105 && !traffic.visible(o.pos.x, o.pos.z)) { foot.splice(i, 1); peds.remove(o); } // left behind
    }
    if (stepN % 30 === 1) assign();
    // At a standstill and not even trying to leave.
    passiveT = P.vehicle && Math.abs(P.vehicle.speed || 0) < 1.2 && Math.abs(P.vehicle.ctrl.throttle || 0) < 0.2 ? passiveT + dt : 0;
    haltedT = P.vehicle && Math.abs(P.vehicle.speed || 0) < 3 ? haltedT + dt : 0;
    if (stars > 0) dropCrumb(); else trail.length = 0;
    for (let i = cars.length - 1; i >= 0; i--) { const c = cars[i]; if (!c) continue; if (c.agent) driveCar(c, dt); else parkedCar(c, dt); }
    for (const c of cars) { const w = c.was || (c.was = { x: 0, z: 0 }); w.x = c.veh.vel.x; w.z = c.veh.vel.z; }
    was.x = P.vehicle ? P.vehicle.vel.x : 0; was.z = P.vehicle ? P.vehicle.vel.z : 0;
    for (let i = blocks.length - 1; i >= 0; i--) {
      const b = blocks[i], d = Math.hypot(b.x - P.pos.x, b.z - P.pos.z);
      b.t += dt;
      if (d < 40) b.passed = true;
      if (stars < 4 && b.t > 3 && (d > 60 || !traffic.visible(b.x, b.z)) || (b.passed && d > 110) || d > 380 || (b.t > 45 && !traffic.visible(b.x, b.z))) dropBlock(b);
    }
    // When nobody is looking, cars that have stood down leave.
    if (stars === 0) {
      for (const c of [...cars]) if (c.veh && Math.hypot(c.veh.pos.x - P.pos.x, c.veh.pos.z - P.pos.z) > 70 && !traffic.visible(c.veh.pos.x, c.veh.pos.z)) dropCar(c);
      traffic.reserve = 0; traffic.chase = 0;
      if (stepN % 15 === 0) listUnits();
      return;
    }

    // Running for it: on foot at a run, or driving off.
    const running = P.vehicle ? Math.abs(P.vehicle.speed || 0) > 6 : (P.speed || 0) > 4.2;
    fleeT = running ? Math.min(3, fleeT + dt) : Math.max(0, fleeT - dt * 0.5);
    const armed = !!P.weapon && P.weapon !== 'fist', deadly = stars >= 3 || (stars === 2 && (armed || fleeT > 1.2));
    // Can any of them see the player?
    // From three stars the crews cover the car from behind their own; if the driver just sits there they stop
    // shooting, and the two nearest go to the door and pull the driver out.
    const storm = live && stars >= 3 && passiveT > 7 && !rule.missionCombat;
    let seen = false, near = 1e9, g1 = null, g2 = null;
    if (storm) for (const o of officers()) if (!o.dead && !o.recall) { o.reachD = Math.hypot(o.pos.x - P.pos.x, o.pos.z - P.pos.z); if (!g1 || o.reachD < g1.reachD) { g2 = g1; g1 = o; } else if (!g2 || o.reachD < g2.reachD) g2 = o; }
    for (const c of cars) if (c.agent && c.sees) { seen = true; break; }
    for (const o of officers()) {
      if (o.dead) continue;
      const d = Math.hypot(o.pos.x - P.pos.x, o.pos.z - P.pos.z);
      if (o.sees) seen = true;
      if (o.recall) continue;
      o.mayShoot = live && deadly; o.arrest = !deadly;
      o.skill = SKILL[stars]; o.power = POWER[stars]; o.haste = HASTE[stars];
      if (storm) { o.mayShoot = false; if (o === g1 || o === g2) { o.arrest = true; o.cover = null; o.coverSet = true; o.holdPost = false; } }
      if (o.holdPost && d < 14) o.holdPost = false;
      if (!o.holdPost) {
        o.goal = o.goalPt || (o.goalPt = { x: 0, z: 0 });
        if (P.vehicle && o.sees) { // the driver's door
          const v = P.vehicle, R = v.hx + 0.7, ch = Math.cos(v.heading), sh = Math.sin(v.heading);
          if (stepN % 20 === 0 || o.doorS === undefined) o.doorS = col.blocked(v.pos.x + ch * R, v.pos.z + sh * R, 0.3) ? -1 : 1; // the other door if this one is against a wall
          o.goal.x = v.pos.x + ch * R * o.doorS; o.goal.z = v.pos.z + sh * R * o.doorS;
          near = Math.min(near, Math.hypot(o.pos.x - o.goal.x, o.pos.z - o.goal.z)); // an arrest is made at the door
        } else { o.goal.x = o.sees ? P.pos.x : last.x; o.goal.z = o.sees ? P.pos.z : last.z; }
      }
      if (o.sees && !P.vehicle) near = Math.min(near, d);
    }
    stats.seen = seen;
    if (live && deadly && stars >= 3 && near < 45 && stepN % 30 === 0) traffic.panicAt(P.pos.x, P.pos.z, 40); // guns are out: nobody drives into that, shots or no shots
    if (seen) { unseen = 0; last.x = P.pos.x; last.z = P.pos.z; } else if (live) unseen += dt * (P.vehicle?.spec?.water ? 0.25 : 1); // a boat on open water is in plain view of the whole shore
    if (unseen > 4 + searchTime()) {
      const n = stars - 1;
      stats.escapes++;
      unseen = 4 + searchTime() * 0.45;
      setStars(n, STAR_HEAT[n]);
      if (!n) return;
    }

    // Arrest.
    noArrest = arrestBlocked();
    if (storm && noArrest === 'pinned') noArrest = '';
    if (live && (stars <= 2 || storm) && !P.god) {
      const slow = P.vehicle ? Math.abs(P.vehicle.speed || 0) < 1 : (P.speed || 0) < 3.2, reach = P.vehicle ? (storm && passiveT > 12 ? 10 : 1.35) : 1.75; // railings in the way: ordered out at gunpoint instead
      if (noArrest) bustT = 0;
      else if (slow && near < reach) bustT += dt; else bustT = Math.max(0, bustT - dt * 0.7);
      if (bustT > (P.vehicle ? 1.6 : 0.9) && bustedT <= 0) {
        bustT = 0; bustedT = 9; stats.busts++;
        for (const o of officers()) { o.goal = null; o.arrest = true; o.mayShoot = false; }
        G.events.emit('player:busted', {});
      }
    }
    if (!live || bustedT > 0) return;

    traffic.chase = stars; // people keep off the roads, and those out of the picture turn off them
    // Send more.
    spawnT -= dt;
    const driving = cars.length, wantCars = CARS[stars];
    traffic.reserve = Math.max(0, wantCars - driving) + (BLOCK[stars] && !blocks.length && (P.vehicle || stars >= 5) ? 3 : 0);
    if (spawnT <= 0) {
      spawnT = Math.max(0.5, 2.6 - stars * 0.35);
      if (count(foot) < FOOT[stars] && (P.speed || 0) < 9) callFoot();
      if (driving < wantCars && G.vehicles.length < traffic.hardCap) callCar(stars >= 4 && !!P.vehicle && inFront() < 2);
    }
    // All of them behind: from four stars one of those at the back, out of the picture, is relieved by one coming from ahead.
    aheadT = stars >= 4 && P.vehicle && !P.vehicle.spec?.water && unseen < 4 && inFront() < 1 ? aheadT + dt : 0;
    if (aheadT > 2 && driving >= wantCars) {
      aheadT = 0;
      const far = cars.filter((c) => c.agent && c.type === 'police').map((c) => [Math.hypot(c.veh.pos.x - P.pos.x, c.veh.pos.z - P.pos.z), c]).sort((a, b) => b[0] - a[0])[0];
      if (far && far[0] > 18 && !traffic.seen(far[1].veh.pos.x, far[1].veh.pos.z) && closeSpot(true)) { dropCar(far[1]); stats.relieved++; callCar(true); }
    }
    blockT -= dt;
    if (BLOCK[stars] && blockT <= 0) { blockT = 3; if (blocks.length < BLOCK[stars]) { callBlock(); if (blocks.length) blockT = 14; } }
    if (stepN % 15 === 0) listUnits();
  }

  // Marked cars on the move ahead of the player.
  function inFront() {
    const v = P.vehicle, fx = Math.sin(v.heading), fz = -Math.cos(v.heading);
    let n = 0;
    for (const c of cars) if (c.type === 'police' && c.agent && (c.veh.pos.x - P.pos.x) * fx + (c.veh.pos.z - P.pos.z) * fz > 6) n++;
    return n;
  }
  function listUnits() {
    units.length = 0;
    for (const c of cars) units.push({ kind: 'car', vehicle: c.veh, pos: c.veh.pos, driving: !!c.agent });
    for (const b of blocks) for (const v of b.cars) units.push({ kind: 'roadblock', vehicle: v, pos: v.pos, driving: false });
    for (const o of officers()) if (!o.dead) units.push({ kind: 'officer', ped: o, pos: o.pos, driving: false });
  }

  return {
    units, cars, foot, blocks, wanted: W, update, stats,
    setArrestRule, get arrestBlocked() { return noArrest; },
    get searching() { return W.searching; },
    telemetry() {
      const list = [...officers()].filter((o) => !o.dead), st = {};
      for (const o of list) st[o.clip || o.state] = (st[o.clip || o.state] || 0) + 1;
      return {
        stars, heat: +heat.toFixed(0), searching: W.searching, arrestBlocked: noArrest, arrestRule: { ...rule }, unseen: +unseen.toFixed(1), cars: cars.length, carsDriving: cars.filter((c) => c.agent).length, carsDirect: cars.filter((c) => c.direct).length,
        officers: list.length, officerClips: st, roadblocks: blocks.length, nearestCar: +Math.min(999, ...cars.map((c) => Math.hypot(c.veh.pos.x - P.pos.x, c.veh.pos.z - P.pos.z))).toFixed(1),
        nearestOfficer: +Math.min(999, ...list.map((o) => Math.hypot(o.pos.x - P.pos.x, o.pos.z - P.pos.z))).toFixed(1),
        carTypes: cars.map((c) => c.type), total: { ...stats },
      };
    },
  };
}

// Side work: metered fares (T in a taxi or auto) and checkpoint street races. Owner: PLAY.
import { pathHeading } from './driver.js';
import { adviceFor } from './guide.js';

const RIDERS = [
  ['Night-shift nurse', 'Home, please. And no songs about the rain.'],
  ['Stage magician', 'Careful with the trunk. The pigeon is asleep.'],
  ['Lost cousin', 'Everyone says take a left at the sea. Which left?'],
  ['Ad executive', 'Fast. I have a pitch at midnight and no idea.'],
  ['Retired umpire', 'I will be judging your line and length.'],
  ['Newlyweds', 'Take the long way. We are avoiding relatives.'],
  ['Trumpet player', 'Late for my own band. Again.'],
  ['Exam topper', 'Seven minutes. I have calculated it.'],
];
const THANKS = ['Keep the change.', 'Smooth as malai.', 'My mother drives faster, but thank you.', 'Five beacons out of five.', 'I aged slightly. Good night.'];

const RACES = [
  { id: 'necklace', name: 'Necklace Sprint', prize: 6000, rivals: ['sports', 'sedan', 'bike'], stops: (k) => [k.lane('md2', 0.08, 1, 1), k.node('md_vn'), k.node('md_princess'), k.node('md_chowpatty'), k.lane('svp', 0.75, -1)], pace: 25 },
  { id: 'fort', name: 'Fort Knot', prize: 8000, rivals: ['hatch', 'bike', 'sedan'], stops: (k) => [k.lane('vn4', 0.4, 1, 1), k.node('horniman'), k.node('sbs_ballard'), k.node('sbs_pm'), k.node('gpo'), k.node('cst'), k.node('dn_pm'), k.node('flora'), k.lane('mg1', 0.6, 1)], pace: 20 },
  { id: 'colaba', name: 'Causeway Scramble', prize: 7000, rivals: ['auto', 'auto', 'scooter'], stops: (k) => [k.lane('cc1', 0.2, 1, 1), k.node('causeway_mid'), k.node('causeway_s'), k.node('apollo_s'), k.node('apollo_n'), k.node('regal'), k.lane('mc4', 0.4, -1)], pace: 15 },
];
const ENTRY = 500;
const NAMES = ['Dilnaz', 'Chotu', 'Raftaar', 'Popat', 'Mithun', 'Jaya'];

export function createSide(G, engine) {
  const net = G.world.roadnet, rng = G.rng.stream('side'), kit = engine.kit;
  const P = G.player;
  let fare = null, race = null, streak = 0, rode = null; // rode: the last vehicle raced in

  const dist = (p) => Math.hypot(p.x - P.pos.x, p.z - P.pos.z);
  const drop = (m) => { const i = G.markers.indexOf(m); if (i >= 0) G.markers.splice(i, 1); };
  const mark = (p, o) => { const m = { kind: 'fare', x: p.x, z: p.z, blip: true, beam: true, route: true, radius: 3, ...o }; G.markers.push(m); return m; };
  const show = (id, title, objective, timer, bars = []) => { Object.assign(G.mission, { id, title, objective, timer: timer ?? 0, stage: 0 }); G.mission.state = { bars, hasTimer: timer !== null && timer !== undefined, side: true, clock: String(id).startsWith('race') ? 'Race time' : fare?.stage === 'pickup' ? 'Passenger leaves in' : 'Tip runs out in' }; };
  const clearHud = () => { Object.assign(G.mission, { id: null, title: '', stage: 0, objective: '', timer: 0, state: {} }); };

  // ---------- fares ----------
  function kerbNear(min, max) {
    for (let i = 0; i < 30; i++) {
      const q = net.randomLanePoint(rng, { x: P.pos.x, z: P.pos.z, min, max });
      if (!q || G.world.map.zoneAt(q.x, q.z)?.use === 'restricted') continue;
      const r = q.road, stop = net.lane(r, q.dir, 0, q.s), foot = net.offsetPoint(r, q.s, (q.dir > 0 ? -1 : 1) * (r.half + 1.1));
      return { x: stop.x, z: stop.z, foot: { x: foot.x, z: foot.z }, heading: q.heading, name: r.name };
    }
    return null;
  }
  const cab = () => P.vehicle && (P.vehicle.type === 'taxi' || P.vehicle.type === 'auto');

  function nextFare() {
    const at = kerbNear(50, 190);
    if (!at) return endFare('No passengers about', false);
    const who = rng.pick(RIDERS);
    let ped = null;
    try { ped = G.pedSys?.spawn?.('mission', at.foot.x, at.foot.z, at.heading, { mission: true, persistent: true }); } catch { ped = null; }
    Object.assign(fare, { stage: 'pickup', at, who, ped, wait: 0, patience: 55, m: mark(at, { label: 'Passenger' }) });
    G.ui?.toast?.(`Passenger waiting on ${at.name}`, 'info');
  }
  function startFare() {
    if (fare || race || engine.active) return false;
    if (!cab() && G.vehicleSys) { return false; }
    fare = { stage: '', count: 0, earned: 0, bumps: 0 };
    streak = 0;
    nextFare();
    return !!fare;
  }
  function endFare(why, bad = true) {
    if (!fare) return;
    if (fare.m) drop(fare.m);
    try { if (fare.ped) { fare.ped.persistent = false; fare.ped.mission = false; } } catch { /* the ped is gone */ }
    const { count, earned } = fare;
    fare = null; clearHud();
    G.ui?.toast?.(why || `Meter down. ${count} fare${count === 1 ? '' : 's'}, ₹${earned.toLocaleString('en-IN')}`, bad && why ? 'bad' : 'info');
  }
  function updateFare(dt) {
    const f = fare;
    if (G.vehicleSys && !cab()) { f.away = (f.away || 0) + dt; if (f.away > 12) return endFare('Your passenger found another cab'); } else f.away = 0;
    const slow = Math.abs(P.vehicle?.speed || 0) < 1.6;
    if (f.stage === 'pickup') {
      f.patience -= dt;
      show('fare', 'Meter down', dist(f.at) < 25 && !slow ? 'Stop beside the passenger' : `Pick up the ${f.who[0].toLowerCase()} on ${f.at.name}`, f.patience);
      if (f.patience <= 0) { drop(f.m); streak = 0; G.ui?.toast?.('They gave up waiting', 'bad'); return nextFare(); }
      f.wait = dist(f.at) < 8 && slow ? f.wait + dt : 0;
      if (f.wait > 1.2) {
        drop(f.m);
        try { if (f.ped) (G.pedSys?.despawn || G.pedSys?.remove)?.call(G.pedSys, f.ped); } catch { /* cosmetic */ }
        f.ped = null;
        const to = kerbNear(280, 900) || kerbNear(120, 900);
        if (!to) return endFare('No route to anywhere');
        const len = kit.roadDist(P.pos, to);
        Object.assign(f, { stage: 'ride', to, len, wait: 0, meter: 40, limit: 22 + len / 9.5, bumps: 0, last: { x: P.pos.x, z: P.pos.z }, m: mark(to, { label: 'Drop-off' }) });
        f.time = f.limit;
        G.ui?.subtitle?.(f.who[0], f.who[1]);
        G.audio?.play?.('meter', {});
      }
    } else if (f.stage === 'ride') {
      f.time -= dt;
      // The meter counts road covered, capped so circling the block does not pay.
      const step = Math.hypot(P.pos.x - f.last.x, P.pos.z - f.last.z);
      f.last.x = P.pos.x; f.last.z = P.pos.z;
      if (step < 3) f.meter = Math.min(40 + f.len * 1.1, f.meter + step * 0.9);
      const mood = Math.max(0, Math.min(1, 1 - f.bumps * 0.12 - Math.max(0, -f.time) * 0.02));
      show('fare', 'Meter down', dist(f.to) < 25 && !slow ? 'Stop on the marker to drop them off' : `Drive the passenger to ${f.to.name}`, Math.max(0, f.time), [{ id: 'mood', label: `Meter ₹${Math.round(f.meter)} · passenger’s mood`, value: mood, tone: mood > 0.5 ? 'leaf' : 'hibiscus' }]);
      if (mood <= 0) { drop(f.m); streak = 0; G.ui?.subtitle?.(f.who[0], 'Stop! I will walk. I will SWIM.'); f.stage = ''; return nextFare(); }
      f.wait = dist(f.to) < 8 && slow ? f.wait + dt : 0;
      if (f.wait > 0.8) {
        drop(f.m);
        streak++;
        const tip = Math.round((f.time > 0 ? f.time * 5 : 0) + mood * 60 + streak * 25), pay = Math.round(Math.max(f.meter, 40 + f.len * 0.6));
        f.count++; f.earned += pay + tip;
        G.combat?.money?.(pay + tip, 'fare');
        G.stats.fares = (G.stats.fares || 0) + 1;
        G.ui?.subtitle?.(f.who[0], rng.pick(THANKS));
        G.ui?.toast?.(`Fare ₹${pay} + tip ₹${tip}`, 'cash');
        G.audio?.play?.('cash', {});
        f.stage = ''; nextFare();
      }
    }
  }

  // ---------- races ----------
  const routes = RACES.map((r) => {
    const pts = kit.path(r.stops(kit), { lane: 1, vmax: 34 });
    // Checkpoints every ~130 m, and the end.
    const cps = []; let next = 130;
    for (let i = 0; i < pts.length; i++) if (pts[i].s >= next && pts[pts.length - 1].s - pts[i].s > 60) { cps.push({ x: pts[i].x, z: pts[i].z, s: pts[i].s }); next = pts[i].s + 130; }
    const e = pts[pts.length - 1]; cps.push({ x: e.x, z: e.z, s: e.s });
    // The start marker sits beside the grid, in the kerb lane.
    const h = pathHeading(pts, 0), n = net.nearest(pts[0].x, pts[0].z, 30);
    return { ...r, pts, cps, length: e.s, start: { x: pts[0].x, z: pts[0].z, heading: h, road: n?.road.name } };
  });

  function startRace(id) {
    const r = routes.find((q) => q.id === id);
    if (!r || race || fare || engine.active) return false;
    if (G.vehicleSys && !P.vehicle) { G.ui?.toast?.('Bring something with an engine', 'bad'); return false; }
    if (P.cash < ENTRY) { G.ui?.toast?.(`Entry is ₹${ENTRY}`, 'bad'); return false; }
    G.combat?.money?.(-ENTRY, 'race');
    const c = engine.context({ title: r.name }), h = r.start.heading, rx = Math.cos(h), rz = Math.sin(h), bx = -Math.sin(h), bz = Math.cos(h);
    try { G.traffic?.clearAround?.(r.start.x, r.start.z, 45); } catch { /* optional */ }
    const rivals = r.rivals.map((type, i) => {
      const off = -3.1 - (i % 2) * 0.5, back = 6 + i * 6; // beside the player's lane, so a slow start blocks nobody
      const v = c.vehicle(type, { x: r.start.x + rx * off + bx * back, z: r.start.z + rz * off + bz * back }, h, { driver: 'mission' });
      return { v, name: NAMES[(i * 2 + r.id.length) % NAMES.length], d: c.drive(v, r.pts, { cruise: 0 }), skill: 0.93 + rng.next() * 0.1, done: 0 };
    });
    rode = P.vehicle;
    race = { r, c, rivals, t: -3.4, cp: 0, finished: 0, place: 1, away: 0, m: null, last: 4 };
    markCp();
    G.events.emit('mission:started', { id: `race_${id}`, title: r.name, side: true, why: `Drive through every pink flag in order. First home wins ₹${r.prize.toLocaleString('en-IN')}, second gets a third of it.` });
    return true;
  }
  // Back to the line in whatever was being driven, or in a borrowed car if that is gone.
  function retryRace(id) {
    const r = routes.find((q) => q.id === id); if (!r || race || fare || engine.active) return false;
    if (P.cash < ENTRY) { G.ui?.toast?.(`Entry is ₹${ENTRY}`, 'bad'); return false; }
    const h = r.start.heading;
    try { G.traffic?.clearAround?.(r.start.x, r.start.z, 45); } catch { /* optional */ }
    let v = P.vehicle || (rode && G.vehicles.includes(rode) && Math.hypot(rode.pos.x - P.pos.x, rode.pos.z - P.pos.z) < 60 ? rode : null);
    if (v && (v.destroyed || v.health < 300 || v.spec?.water)) v = null;
    if (!v) { if (P.vehicle) G.playerSys?.exitVehicle?.(true); v = G.vehicleSys?.spawn?.('hatch', r.start.x, r.start.z, h, { tags: ['owned'] }); }
    if (!v) return false;
    v.pos.x = r.start.x; v.pos.z = r.start.z; v.heading = h; v.vel?.set?.(0, 0, 0); v.speed = 0; v.yawRate = 0; v.tipped = false;
    if (P.vehicle !== v) { G.playerSys?.teleport?.(r.start.x + Math.cos(h) * 2.2, r.start.z + Math.sin(h) * 2.2, h); G.playerSys?.enterVehicle?.(v, true); }
    G.wantedSys?.clear?.();
    return startRace(id);
  }
  function markCp() {
    if (race.m) drop(race.m);
    if (race.m2) drop(race.m2);
    const a = race.r.cps[race.cp], b = race.r.cps[race.cp + 1];
    race.m = mark(a, { kind: 'checkpoint', label: 'Checkpoint', radius: 6, glyph: b ? 'flag' : 'target' });
    race.m2 = b ? mark(b, { kind: 'checkpoint', label: '', radius: 4, beam: false, route: false, color: '#8a5570' }) : null;
  }
  function endRace(reason) {
    const q = race;
    if (!q) return;
    drop(q.m); if (q.m2) drop(q.m2);
    for (const x of q.rivals) { x.d.stopped = true; if (x.v.driver === 'mission') { x.v.driver = null; if (x.v.ctrl) { x.v.ctrl.throttle = 0; x.v.ctrl.brake = 1; } } if (!x.v.ghost) leftovers.push(x.v); }
    race = null; clearHud();
    if (reason) { G.events.emit('mission:failed', { id: `race_${q.r.id}`, title: q.r.name, reason, side: true, tip: adviceFor(reason), retry: true }); return; }
    const prize = q.place === 1 ? q.r.prize : q.place === 2 ? Math.round(q.r.prize * 0.3) : 0;
    if (prize) G.combat?.money?.(prize, 'race');
    G.stats.races = (G.stats.races || 0) + 1;
    if (q.place === 1) G.stats.racesWon = (G.stats.racesWon || 0) + 1;
    const best = G.stats[`best_${q.r.id}`];
    if (!best || q.t < best) G.stats[`best_${q.r.id}`] = +q.t.toFixed(2);
    const nth = ['', '1st', '2nd', '3rd', '4th'][q.place];
    if (q.place <= 2) G.events.emit('mission:passed', { id: `race_${q.r.id}`, title: q.r.name, reward: prize, side: true, note: `${nth} place · ${fmt(q.t)}` });
    else G.events.emit('mission:failed', { id: `race_${q.r.id}`, title: q.r.name, reason: `You finished ${nth}: the entry fee is gone`, side: true, tip: adviceFor('entry fee'), retry: true });
  }
  const leftovers = [];
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}.${Math.floor((t % 1) * 10)}`;

  function updateRace(dt) {
    const q = race, { r } = q;
    q.t += dt;
    if (q.t < 0) {
      const n = Math.ceil(q.t / -1);
      if (n !== q.last && n <= 3) { q.last = n; G.ui?.count?.(String(n)); G.audio?.play?.('beep', { pitch: 1 }); }
      if (P.vehicle?.ctrl) { P.vehicle.ctrl.throttle = 0; P.vehicle.ctrl.handbrake = 1; P.vehicle.vel?.multiplyScalar?.(0.85); }
      show(`race_${r.id}`, r.name, 'Hold still until GO, then hold W', null);
      for (const x of q.rivals) x.d.update(dt);
      return;
    }
    if (q.last !== 0) { q.last = 0; G.ui?.count?.('GO'); G.audio?.play?.('beep', { pitch: 2 }); }
    // Progress of the player along the racing line: last checkpoint plus how far to the next.
    const cp = r.cps[q.cp], prev = q.cp ? r.cps[q.cp - 1].s : 0;
    const mine = Math.max(prev, cp.s - dist(cp));
    let place = 1;
    for (const x of q.rivals) {
      // A light elastic: rivals ease off when far ahead and push when far behind.
      const gap = x.d.progress - mine;
      x.d.cruise = r.pace * x.skill * (gap > 60 ? 0.8 : gap > 20 ? 0.93 : gap < -60 ? 1.18 : 1.04);
      x.d.update(dt);
      if (x.d.done && !x.done) x.done = q.t;
      if (x.done || x.d.progress > mine) place++;
    }
    q.place = place;
    const nth = ['', '1st', '2nd', '3rd', '4th'][place];
    show(`race_${r.id}`, r.name, `Drive through the pink flag: ${q.cp + 1} of ${r.cps.length} · you are ${nth} of ${q.rivals.length + 1}`, q.t, [{ id: 'prog', label: 'Race covered', note: `${Math.round(mine)} of ${Math.round(r.length)} m`, value: mine / r.length, tone: place === 1 ? 'lamp' : 'hibiscus' }]);
    if (dist(cp) < 12) {
      q.cp++;
      if (q.cp >= r.cps.length) return endRace(null);
      G.audio?.play?.('checkpoint', {});
      markCp();
    }
    q.away = (G.vehicleSys && !P.vehicle) || dist(cp) > 420 ? q.away + dt : 0;
    if (q.away > 12) return endRace('You left the race');
    if (q.t > 60 + r.length / 6) return endRace('You took too long to finish');
  }

  G.events.on('vehicle:collision', ({ a, b, impulse }) => { if (fare?.stage === 'ride' && (a === P.vehicle || b === P.vehicle) && impulse) fare.bumps += 1; });

  return {
    routes, entry: ENTRY,
    retryRace, get fare() { return fare; }, get race() { return race; }, get busy() { return !!(fare || race); },
    startFare, endFare, startRace, endRace,
    cancel(reason) { if (fare) endFare(reason); if (race) endRace(reason || 'You left the race'); },
    canFare: () => !!cab() && !fare && !race && !engine.active,
    markers: () => routes.map((r) => ({ id: `race:${r.id}`, kind: 'race', x: r.start.x, z: r.start.z, label: r.name, blip: true, radius: 3.2, race: r.id })),
    update(dt) {
      for (let i = leftovers.length - 1; i >= 0; i--) { const v = leftovers[i]; if (!G.vehicles.includes(v) || v === P.vehicle) leftovers.splice(i, 1); else if (dist(v.pos) > 120) { G.vehicleSys?.despawn?.(v); leftovers.splice(i, 1); } }
      if (fare) updateFare(dt);
      if (race) updateRace(dt);
    },
  };
}

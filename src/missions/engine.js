// Mission runner: a mission is a list of stages; each stage has an objective, optional
// marker/timer, enter(c) and step(c, dt) → true (next) | { fail: 'why' } | nothing. Owner: PLAY.
import { lanePath, pathHeading, ghost, createDriver } from './driver.js';
import { createGang, createCrew, gangTally } from './gang.js';
import { adviceFor, callName } from './guide.js';

export function createEngine(G, hooks) {
  const net = G.world.roadnet;
  let run = null, mk = 0, report = null; // report: figures of the last job, for telemetry
  const cleanup = []; // mission vehicles left behind, removed once out of sight

  // ---------- places ----------
  const kit = {
    // A point on the footpath (side +1 right of A→B, −1 left), facing the road; moved along
    // the kerb if a stall, a tree or a lamp post already stands there.
    kerb(roadId, f, side, inset = 1.3) {
      const r = net.road(roadId), s0 = r.sA + (r.sB - r.sA) * f, stalls = G.world.spawnPoints?.stalls || [];
      let p = null;
      for (const ds of [0, 2, -2, 4, -4, 6, -6, 9, -9, 12, -12]) {
        const q = net.offsetPoint(r, Math.min(r.sB, Math.max(r.sA, s0 + ds)), side * (r.half + inset));
        if (!p) p = q;
        if (!G.world.colliders.blocked(q.x, q.z, 0.9) && !stalls.some((t) => Math.hypot(t.x - q.x, t.z - q.z) < 3.2)) { p = q; break; }
      }
      return { x: p.x, z: p.z, heading: p.heading + (side > 0 ? -Math.PI / 2 : Math.PI / 2) };
    },
    // A point in a lane; lane 0 is kerbside.
    lane(roadId, f, dir = 1, lane = 0) { const r = net.road(roadId); return net.lane(r, dir, Math.min(lane, r.lanes - 1), r.sA + (r.sB - r.sA) * f); },
    // The footpath beside a place in a lane, facing the road: where somebody waits for a car.
    kerbBy(p) {
      const n = net.nearest(p.x, p.z, 60); if (!n) return { x: p.x, z: p.z };
      const r = n.road, a = net.offsetPoint(r, n.s, r.half + 1.2), b = net.offsetPoint(r, n.s, -(r.half + 1.2)), q = Math.hypot(a.x - p.x, a.z - p.z) < Math.hypot(b.x - p.x, b.z - p.z) ? a : b;
      return { x: q.x, z: q.z };
    },
    near(p) { const n = net.nearest(p.x, p.z, 200), r = n.road; return [r.id, Math.min(0.95, Math.max(0.05, (n.s - r.sA) / (r.sB - r.sA)))]; },
    node(id) { const n = net.nodes.get(id); return { x: n.x, z: n.z }; },
    path: (stops, o) => lanePath(net, stops, o),
    roadDist(a, b) { const r = net.route(a.x, a.z, b.x, b.z); return r ? r.length : Math.hypot(a.x - b.x, a.z - b.z); },
  };

  // ---------- per-run context handed to stages ----------
  function context(def) {
    const c = {
      G, kit, def, t: 0, total: 0, data: {}, timer: null, vehicles: [], peds: [], markers: [], bars: [], objective: '', drivers: [], kept: [], units: [], zones: [], low: 100, stars: 0, hurt0: G.combat?.counters?.damageTaken || 0, split: [],
      get player() { return G.player; },
      dist: (p) => Math.hypot((p.pos || p).x - G.player.pos.x, (p.pos || p).z - G.player.pos.z),
      at: (p, r = 6) => c.dist(p) < r,
      get real() { return !!G.vehicleSys?.spawn; },
      // True when the player sits in a vehicle (of a type), or when there are no vehicles to sit in.
      riding(type) { const v = G.player.vehicle; return v ? !type || v.type === type : !c.real; },
      get slow() { return Math.abs(G.player.vehicle ? G.player.vehicle.speed || 0 : 0) < 2.2; },
      say: (who, text, dur) => G.ui?.subtitle?.(who, text, dur),
      toast: (t, k) => G.ui?.toast?.(t, k),
      objectiveText(text) { if (c.objective !== text) { c.objective = text; G.mission.objective = text; G.ui?.objective?.(text); } },
      mark(p, o = {}) {
        const m = { id: `obj:${++mk}`, kind: 'objective', x: (p.pos || p).x, z: (p.pos || p).z, label: o.label || def.title, of: p.pos ? p : null, blip: true, beam: true, radius: 3, route: true, ...o };
        c.markers.push(m); G.markers.push(m);
        return m;
      },
      unmark(m) { const drop = (a, q) => { const i = a.indexOf(q); if (i >= 0) a.splice(i, 1); }; for (const q of m ? [m] : [...c.markers]) { drop(c.markers, q); drop(G.markers, q); } },
      countdown(sec) { c.timer = sec; },
      // `note` is the reading beside the label, with its unit; a share of the whole if left out.
      bar(id, label, value, tone = 'lamp', note = null) {
        let b = c.bars.find((q) => q.id === id);
        if (!b) c.bars.push((b = { id, label, value, tone }));
        b.label = label; b.value = Math.min(1, Math.max(0, value)); b.tone = tone; b.note = note;
      },
      nobar(id) { c.bars = c.bars.filter((b) => id && b.id !== id); G.mission.state.bars = c.bars; },
      vehicle(type, p, heading = p.heading || 0, o = {}) {
        let v = null;
        try { G.traffic?.clearAround?.(p.x, p.z, 9); v = G.vehicleSys?.spawn?.(type, p.x, p.z, heading, { driver: o.driver || null, color: o.color, parked: !o.driver, tags: ['mission'] }); } catch { v = null; }
        if (!v) v = ghost(type, p.x, p.z, heading);
        v.tags?.add?.('mission');
        if (o.driver) v.driver = o.driver;
        c.vehicles.push(v);
        return v;
      },
      // A vehicle the job hands to the player, kept at c.data[key]. Until it has been driven its
      // place is held free of traffic, and it is put back if it goes missing or gets blocked in.
      keep(key, type, p, o = {}) {
        const k = { key, type, x: p.x, z: p.z, heading: p.heading || 0, o, zone: `mission:${def.id}:${key}`, block: 0, t: 0, driven: false, restored: 0, cleared: 0, v: null };
        try { G.traffic?.keepClear?.(k.zone, k.x, k.z, 7); } catch { /* optional */ }
        k.v = c.data[key] = c.vehicle(type, p, k.heading, o);
        k.v.tags?.add?.('owned');
        c.kept.push(k);
        return k.v;
      },
      // At a checkpoint: the job's vehicle in the road there, with the player at the wheel.
      ride(key, type, p, o) {
        const P = G.player; if (P.vehicle) G.playerSys?.exitVehicle?.(true);
        const h = p.heading || 0; G.playerSys?.teleport?.(p.x + Math.cos(h) * 2, p.z + Math.sin(h) * 2, h);
        const v = c.keep(key, type, p, o); if (!v.ghost) G.playerSys?.enterVehicle?.(v, true);
        return v;
      },
      drive(v, pts, o) { const d = createDriver(G, v, pts, o); c.drivers.push(d); return d; },
      person(role, p, o = {}) {
        let q = null;
        try { q = G.pedSys?.spawn?.(role, p.x, p.z, p.heading || 0, { mission: true, persistent: true, ...o }); } catch { q = null; }
        if (!q && o.dummy !== false) q = G.combat?.spawnDummy?.(p.x, p.z, { role, heading: p.heading, ...o });
        if (q) { if (o.hostile) { q.hostile = true; q.armed = q.armed || o.armed; } c.peds.push(q); }
        return q || null;
      },
      // Khemka's cars on the player's tail, and gunmen behind cover (gang.js).
      gang(o) { const g = createGang(G, c, o); c.units.push(g); return g; },
      crew(spots, o) { const g = createCrew(G, c, spots, o); c.units.push(g); return g; },
      // Hold ordinary traffic out of a street that is about to become a firefight.
      clear(p, r) { const id = `mission:${def.id}:field${c.zones.length}`; c.zones.push(id); try { G.traffic?.keepClear?.(id, p.x, p.z, r); } catch { /* optional */ } },
      open() { for (const id of c.zones) { try { G.traffic?.release?.(id); } catch { /* optional */ } } c.zones = []; },
      // Finished with: towed as soon as it is behind the player, so it does not block the street.
      retire(v) { const i = c.vehicles.indexOf(v); if (v && i >= 0) { c.vehicles.splice(i, 1); cleanup.push({ v, t: 0, soon: true }); } },
      callOff() { for (const u of c.units) u.standDown(); c.units = []; },
      alive: (q) => q && q.health > 0 && (G.peds.includes(q) || (G.combat?.dummies || []).includes(q)),
      wanted(n) { if (G.wantedSys?.set) G.wantedSys.set(n); else { const prev = G.player.wanted; G.player.wanted = n; G.events.emit('wanted:changed', { stars: n, prev }); } },
      give(id, ammo) { G.combat?.give?.(id, ammo, true); },
    };
    c.tally0 = { ...gangTally };
    return c;
  }

  // Out of the vehicle in a driving stage (`wheels`: true, or the type the job needs): the line
  // says to get back in and a marker leads to it. `first` puts it ahead of the destination.
  function wayBack(c, st) {
    const P = G.player, v = P.vehicle, type = typeof st.wheels === 'string' ? st.wheels : null;
    if (v) { c.rode = v; if (type && v.type === type) c.rodeType = v; }
    const kept = c.kept.map((k) => k.v).find((q) => !type || q.type === type), ride = (type ? c.rodeType : c.rode) || kept;
    const goal = c.markers.find((m) => m !== c.backMark && m.route !== false);
    const need = st.wheels && ride && !ride.ghost && P.mode !== 'entering' && (!v || (type && v.type !== type)) && !ride.destroyed && G.vehicles.includes(ride) && c.dist(ride) < 200 && !(goal && c.dist(goal) < 40);
    if (need && (!c.backMark || c.backMark.of !== ride || !c.markers.includes(c.backMark))) { if (c.backMark) c.unmark(c.backMark); c.backMark = c.mark(ride, { kind: 'target', label: `Your ${callName(ride)}`, route: false, first: true }); }
    if (!need && c.backMark) { c.unmark(c.backMark); c.backMark = null; }
    if (need) { c.backMark.x = ride.pos.x; c.backMark.z = ride.pos.z; }
    G.mission.objective = need ? `Get back in the ${callName(ride)}: press F beside it` : c.objective;
  }

  // Is something standing against the kept vehicle's doors, or right in front of it?
  function boxedIn(k) {
    const v = k.v, s = Math.sin(v.heading), c = Math.cos(v.heading), hx = v.hx || 0.9, hz = v.hz || 2.1;
    for (const o of G.vehicles) {
      if (o === v || o === G.player.vehicle || o.tags?.has?.('mission')) continue;
      const dx = o.pos.x - v.pos.x, dz = o.pos.z - v.pos.z, r = o.hx || 0.9;
      const side = Math.abs(dx * c + dz * s) - hx - r, along = Math.abs(dx * s - dz * c) - hz - (o.hz || 2.1);
      if (side < 1 && along < 1.5) return true;
    }
    return false;
  }
  function release(k) { if (k.zone) { try { G.traffic?.release?.(k.zone); } catch { /* optional */ } k.zone = null; } }
  function guardKept(c, dt) {
    for (const k of c.kept) {
      if (k.driven || k.v.ghost) continue;
      if (k.v === G.player.vehicle) { k.driven = true; release(k); continue; }
      const v = k.v, far = c.dist(v) > 40, busy = G.player.mode === 'entering';
      const gone = !G.vehicles.includes(v) || v.removed || v.sunk;
      const wreck = !gone && (v.destroyed || v.health <= 0), moved = !gone && Math.hypot(v.pos.x - k.x, v.pos.z - k.z) > 6;
      const lost = gone || (!busy && (v.tipped || moved || wreck) && (far || !wreck));
      if (lost && (k.t += dt) > (gone ? 0.2 : 2)) {
        k.t = 0; k.block = 0; k.restored++;
        if (!gone) { c.vehicles.splice(c.vehicles.indexOf(v), 1); G.vehicleSys?.despawn?.(v); }
        k.v = c.data[k.key] = c.vehicle(k.type, k, k.heading, k.o);
        k.v.tags?.add?.('owned');
        for (const m of c.markers) if (m.of === v) { m.of = k.v; m.x = k.x; m.z = k.z; }
        continue;
      }
      if (!lost) k.t = 0;
      if (wreck || gone || G.time.step % 10) continue;
      k.block = boxedIn(k) ? k.block + dt * 10 : 0;
      if (k.block > 1.5) { k.block = 0; k.cleared++; G.traffic?.clearAround?.(v.pos.x, v.pos.z, 7); }
    }
  }

  function enterStage(i) {
    const c = run.c, st = run.def.stages[i];
    if (i) c.split.push(Math.round(c.t));
    run.i = i; c.t = 0; c.timer = null; c.unmark(); c.backMark = null; c.bars = [];
    G.mission.stage = i; G.mission.stages = run.def.stages.length; G.mission.state.bars = c.bars;
    if (st.timer) c.timer = typeof st.timer === 'function' ? st.timer(c) : st.timer;
    c.objective = '';
    st.enter?.(c);
    if (!c.objective) c.objectiveText(typeof st.goal === 'function' ? st.goal(c) : st.goal);
    G.mission.state.bars = c.bars;
    G.events.emit('mission:stage', { id: run.def.id, stage: i, objective: c.objective });
    if (i > 0) G.audio?.play?.('stage', { gain: 0.7 });
  }

  // The last stage, up to the one that was blown, that can be picked up again.
  const checkpoint = (def, i) => Math.max(0, ...Object.keys(def.resume || {}).map(Number).filter((k) => k <= i));

  function finish() {
    const { c, def } = run;
    c.split.push(Math.round(c.t)); c.callOff(); c.open();
    report = { id: def.id, seconds: Math.round(c.total), stages: c.split, lowestHealth: Math.round(c.low), healthLost: Math.round((G.combat?.counters?.damageTaken || 0) - c.hurt0), maxStars: c.stars, pursuerCars: gangTally.cars - c.tally0.cars, pursuerShots: gangTally.shots - c.tally0.shots, pursuerRams: gangTally.rams - c.tally0.rams };
    c.unmark(); c.kept.forEach(release);
    for (const d of c.drivers) { const v = d.vehicle; if (v.ctrl) { v.ctrl.throttle = 0; v.ctrl.brake = 1; } if (v.driver === 'mission') v.driver = null; }
    for (const v of c.vehicles) if (!v.ghost) cleanup.push({ v, t: 0 });
    for (const p of c.peds) { if (p.dummy) p.remove = true; else { p.persistent = false; p.mission = false; } }
    run = null;
    Object.assign(G.mission, { id: null, stage: 0, objective: '', timer: 0, state: {} });
    G.ui?.objective?.('');
    return def;
  }

  return {
    kit, context,
    get active() { return run?.def.id || null; },
    get run() { return run; },
    get report() { return report; },
    // `from`: { stage, old } picks a job up again at a checkpoint (see `resume` in the stories).
    start(def, from = null) {
      if (run) return false;
      run = { def, i: 0, c: context(def) };
      Object.assign(G.mission, { id: def.id, title: def.title, stage: 0, objective: '', timer: 0, state: {} });
      G.events.emit('mission:started', { id: def.id, title: def.title, giver: def.giver, why: def.why || '' });
      if (from) def.resume[from.stage](run.c, from.old || {});
      else for (const [who, text] of def.brief || []) run.c.say(who, text);
      enterStage(from ? from.stage : 0);
      return true;
    },
    fail(reason) {
      if (!run) return;
      G.ui?.clearSubtitles?.();
      const at = checkpoint(run.def, run.i), old = run.c.data, def = finish();
      G.stats.missionsFailed = (G.stats.missionsFailed || 0) + 1;
      G.events.emit('mission:failed', { id: def.id, title: def.title, reason, tip: adviceFor(reason), retry: true });
      hooks.failed(def, reason, at ? { stage: at, old } : null);
    },
    pass() {
      if (!run) return;
      const bonus = run.c.data.bonus || 0;
      G.ui?.clearSubtitles?.();
      for (const [who, text] of run.def.outro || []) run.c.say(who, text);
      const c = run.c, def = finish();
      hooks.passed(def, def.reward + bonus);
      def.after?.(c);
      G.events.emit('mission:passed', { id: def.id, title: def.title, reward: def.reward, bonus, side: !!def.side });
    },
    abort() { if (run) finish(); },
    update(dt) {
      for (let i = cleanup.length - 1; i >= 0; i--) {
        const { v } = cleanup[i];
        if (!G.vehicles.includes(v)) { cleanup.splice(i, 1); continue; }
        if (v === G.player.vehicle) { cleanup[i].t = 0; continue; }
        cleanup[i].t += dt;
        const d = Math.hypot(v.pos.x - G.player.pos.x, v.pos.z - G.player.pos.z);
        const e = G.camera.matrixWorld.elements, behind = (v.pos.x - e[12]) * e[8] + (v.pos.z - e[14]) * e[10] > 2;
        if (d > 140 || (cleanup[i].soon && behind && d > 12 && cleanup[i].t > 3) || (cleanup[i].soon && d > 45 && cleanup[i].t > 20) || (d > 60 && cleanup[i].t > 60)) { G.vehicleSys?.despawn?.(v); cleanup.splice(i, 1); }
      }
      if (!run) return;
      const c = run.c, st = run.def.stages[run.i];
      c.t += dt; c.total += dt;
      if (c.timer !== null) { c.timer -= dt; if (c.timer <= 0) { c.timer = 0; if (!st.overtime) return this.fail(st.late || 'Out of time'); } }
      guardKept(c, dt);
      for (const d of c.drivers) d.update(dt);
      for (const u of c.units) u.update(dt);
      c.low = Math.min(c.low, G.player.health); c.stars = Math.max(c.stars, G.player.wanted);
      const r = st.step?.(c, dt);
      if (!run) return; // the stage ended the mission itself
      G.mission.timer = c.timer === null ? 0 : c.timer;
      G.mission.state.bars = c.bars;
      G.mission.state.hasTimer = c.timer !== null;
      for (const m of c.markers) if (m.moving && m.of) { m.x = m.of.pos.x; m.z = m.of.pos.z; }
      wayBack(c, st);
      G.mission.state.clock = st.clock || 'Time left';
      if (r && r.fail) return this.fail(r.fail);
      if (r === true) { if (run.i + 1 < run.def.stages.length) enterStage(run.i + 1); else this.pass(); }
    },
    pathHeading,
  };
}

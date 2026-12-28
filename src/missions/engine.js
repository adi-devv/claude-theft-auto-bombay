// Mission runner: a mission is a list of stages; each stage has an objective, optional
// marker/timer, enter(c) and step(c, dt) → true (next) | { fail: 'why' } | nothing. Owner: PLAY.
import { lanePath, pathHeading, ghost, createDriver, installAutopilot } from './driver.js';
import { CHATTER } from './cast.js';
import { createGang, createCrew, gangTally } from './gang.js';
import { adviceFor, callName } from './guide.js';

export function createEngine(G, hooks) {
  const net = G.world.roadnet;
  let run = null, mk = 0, report = null; // report: figures of the last job, for telemetry
  const cleanup = []; // mission vehicles left behind, removed once out of sight

  // ---------- places ----------
  const kit = {
    G,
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
    // A point on the footpath `m` metres further along the same road.
    along(roadId, f, side, m, inset) { const q = net.road(roadId); return kit.kerb(roadId, Math.min(0.97, Math.max(0.03, f + m / (q.sB - q.sA))), side, inset); },
    // Two people face to face on the footpath, and the shots of them talking.
    // beats: [{ cam: 'wide' | 'two' | 'them' | 'me', lines, anim, choice }]
    scene(id, place, who, beats) {
      const h = place.heading || 0, X = Math.cos(h) * 0.8, Z = Math.sin(h) * 0.8;
      const CAM = { wide: { at: `wide:${who}`, look: who, fov: 48, move: 'push' }, two: { at: `two:player,${who}`, look: who, move: 'orbit' }, them: { at: 'over:player', look: who, move: 'push' }, me: { at: `over:${who}`, look: 'player', move: 'handheld' } };
      return { id, skippable: true, shots: beats.map((b, i) => ({
        cam: CAM[b.cam || 'two'], lines: b.lines, choice: b.choice, sfx: b.sfx, fade: i ? undefined : 'in',
        actors: [{ who, ...(i ? {} : { at: { x: place.x + X, z: place.z + Z, heading: h - Math.PI / 2 } }), face: 'player', anim: b.anim || 'talk' }, { who: 'player', ...(i ? {} : { at: { x: place.x - X, z: place.z - Z, heading: h + Math.PI / 2 } }), face: who, anim: b.mine || 'idle' }],
      })) };
    },
    node(id) { const n = net.nodes.get(id); return { x: n.x, z: n.z }; },
    path: (stops, o) => lanePath(net, stops, o),
    roadDist(a, b) { const r = net.route(a.x, a.z, b.x, b.z); return r ? r.length : Math.hypot(a.x - b.x, a.z - b.z); },
  };

  // ---------- per-run context handed to stages ----------
  function context(def) {
    const c = {
      G, kit, def, t: 0, total: 0, data: {}, timer: null, picks: {}, scenes: [], kinds: [], held: null, talking: null, auto: {}, vehicles: [], peds: [], markers: [], bars: [], objective: '', drivers: [], kept: [], units: [], zones: [], low: 100, stars: 0, hurt0: G.combat?.counters?.damageTaken || 0, split: [],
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
      // What was decided, in the save, for this job and every later one: 'm2.sparrow' → 'pay'.
      picked: (key) => G.stats.choices?.[key] || null,
      record(key, id) { if (!id) return; (G.stats.choices ||= {})[key] = id; c.picks[key] = id; G.events.emit('mission:choice', { id: def.id, key, pick: id }); },
      // A cutscene: the job stands still until it is over. Without the scene engine the lines are just spoken.
      scene(spec, key, then) { c.held = open('play', spec, spec.shots.flatMap((q) => q.lines || []), spec.shots.map((q) => q.choice).find(Boolean), key, then, c); c.scenes.push(spec.id); },
      // A conversation in play: the job goes on around it. `c.talking` is null again when it has ended.
      talk(o, key, then) { c.talking = open('talk', o, o.lines || [], o.choice, key, then, c); c.scenes.push(`talk:${key || o.who}`); },
      banter(lines) { if (!lines?.length) return; if (G.scenes?.banter) G.scenes.banter(lines); else for (const [w, t] of lines) c.say(w, t); },
      // Somebody walks to a place, or after the player.
      walkPed(q, to, speed = 4.6) {
        if (!q || !(q.health > 0) || q.dummy) return;
        q.arrest = true; q.armed = false; q.hostile = false; q.runSpeed = speed; q.state = 'hunt'; q.goal = { x: to.x, z: to.z };
      },
      give(id, ammo) { G.combat?.give?.(id, ammo, true); },
    };
    c.tally0 = { ...gangTally };
    return c;
  }

  function open(how, spec, lines, choice, key, then, c) {
    const first = () => (choice ? choice.options.find((o) => o.id === G.params?.choice)?.id || choice.options[0].id : null);
    let h = null; try { h = G.scenes?.[how]?.(spec) || null; } catch (e) { console.warn('scene', e); }
    if (!h) for (const [who, text] of lines) c.say(who, text);
    return { h, t: 0, first, choice, key, then };
  }
  // Has it ended? Then the choice is written down and what follows from it happens.
  function ended(c, o, dt) {
    o.t += dt;
    if (o.h && !o.h.done && o.t < 120) return false;
    const id = o.choice ? o.h?.result || o.first() : null;
    if (id && o.key) c.record(o.key, id);
    o.then?.(c, id);
    return true;
  }
  // Talk at the wheel: whoever rides along has something to say about what goes past the window.
  function chatter(c, dt) {
    if (!c.def.rider || !G.player.vehicle || c.units.length || (c.chatT -= dt) > 0) return;
    c.chatT = 1;
    const heard = (G.stats.heard ||= {}), v = G.player.vehicle, who = typeof c.def.rider === 'function' ? c.def.rider(c) : c.def.rider;
    for (const l of G.world.map.LANDMARKS) {
      const t = CHATTER[l.id]?.[who]; if (!t || heard[l.id + who] || Math.hypot(l.x - v.pos.x, l.z - v.pos.z) > 75) continue;
      heard[l.id + who] = 1; c.chatT = 14; c.banter(t.map((q) => (Array.isArray(q) ? q : [who, q]))); return;
    }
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
    run.i = i; c.t = 0; c.timer = null; c.auto = {}; c.talking = null; c.chatT = 8; c.kinds.push(st.kind || 'drive'); c.unmark(); c.backMark = null; c.bars = [];
    G.mission.stage = i; G.mission.stages = run.def.stages.length; G.mission.state.bars = c.bars;
    if (st.timer) c.timer = typeof st.timer === 'function' ? st.timer(c) : st.timer;
    c.objective = '';
    st.enter?.(c);
    if (st.chat) c.banter(typeof st.chat === 'function' ? st.chat(c) : st.chat);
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
    report = { kinds: c.kinds, scenes: c.scenes, choices: c.picks, id: def.id, seconds: Math.round(c.total), stages: c.split, lowestHealth: Math.round(c.low), healthLost: Math.round((G.combat?.counters?.damageTaken || 0) - c.hurt0), maxStars: c.stars, pursuerCars: gangTally.cars - c.tally0.cars, pursuerShots: gangTally.shots - c.tally0.shots, pursuerRams: gangTally.rams - c.tally0.rams };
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
      enterStage(from ? from.stage : 0);
      if (!from && def.opening) run.c.scene(def.opening(run.c), def.openKey, def.opened);
      else if (!from) for (const [who, text] of def.brief || []) run.c.say(who, text);
      return true;
    },
    fail(reason) {
      if (!run) return;
      G.ui?.clearSubtitles?.();
      const at = checkpoint(run.def, run.i), old = run.c.data, def = finish();
      G.stats.missionsFailed = (G.stats.missionsFailed || 0) + 1;
      G.events.emit('mission:failed', { id: def.id, title: def.title, reason, tip: adviceFor(reason), retry: true });
      const sorry = def.blown?.[(G.stats.missionsFailed - 1) % def.blown.length]; if (sorry) G.ui?.subtitle?.(...sorry);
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
      if (c.held) { if (ended(c, c.held, dt)) c.held = null; if (!run || c.held || !run.over) return; }
      if (run.over) return this.pass();
      if (c.talking && ended(c, c.talking, dt)) c.talking = null;
      chatter(c, dt);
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
      if (r === true) { if (run.i + 1 < run.def.stages.length) enterStage(run.i + 1); else if (run.def.closing) { run.over = true; c.unmark(); c.timer = null; c.scene(run.def.closing(c)); } else this.pass(); }
    },
    pathHeading,
    autopilot: (H) => installAutopilot(G, H),
  };
}

// ---------- kinds of stage that are not driving ----------
// Each carries `kind` for the report and the scripted driver, and keeps c.auto up to date:
// `ok`: now is the moment to press E; `look`: what to look at; `go`: safe to walk on.
export function createStages(kit) {
  const TAU = Math.PI * 2, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), get = (v, c) => (typeof v === 'function' ? v(c) : v);
  const near = (c, p, r) => (c.auto.here = c.at(p, r) && c.player.mode === 'foot'), out = (c, text) => (c.player.vehicle ? 'Get out of the vehicle (F)' : text);
  const holdE = (c) => c.G.input.down('interact'), hitE = (c) => c.G.input.pressed('interact');
  const sfx = (c, id, gain = 0.6) => c.G.audio?.play?.(id, { gain });
  const base = (o, kind, enter, step) => ({ ...o, kind, enter(c) { c.data.k = {}; enter(c, c.data.k); o.enter?.(c); }, step(c, dt) { const bad = o.check?.(c, dt); if (bad) return { fail: bad }; const r = step(c, dt, c.data.k); if (r === true) o.leave?.(c); return r; } });

  return {
    // Walk up to somebody, press E, talk, decide.
    talk: (o) => base({ ...o, goal: o.goal || `Walk to ${o.name}` }, 'talk',
      (c, k) => {
        const p = (k.p = get(o.at, c)); k.q = o.keep ? c.data[o.keep] : null;
        if (!k.q) k.q = c.person('mission', p, {}); if (o.as) c.data[o.as] = k.q;
        c.mark(p, { radius: 2, label: o.name, glyph: 'person' });
      },
      (c, dt, k) => {
        if (k.said) return !c.talking;
        if (k.q && !c.alive(k.q)) return { fail: `${o.name} was killed` };
        const here = near(c, k.p, 3.2); if (k.q && here) k.q.tx = Math.atan2(c.player.pos.x - k.q.pos.x, -(c.player.pos.z - k.q.pos.z));
        c.auto.ok = here; c.objectiveText(out(c, here ? `Press E to talk to ${o.name}` : get(o.goal, c) || `Walk to ${o.name}`));
        if (here && hitE(c)) { k.said = true; c.objectiveText(o.choice ? 'Listen, then choose with the number keys' : `Listen to ${o.name}`); c.talk({ who: o.who || o.name, lines: get(o.lines, c), choice: o.choice }, o.key, o.then); }
      }),
    // On foot past people who look the other way half of the time.
    sneak: (o) => base(o, 'sneak',
      (c, k) => {
        k.p = get(o.to, c); k.sus = 0; c.mark(k.p, { radius: 1.6, label: o.label });
        k.men = get(o.watch, c).map((w, i) => ({ ...w, i, q: c.person('mission', { ...w, heading: w.face }, {}) }));
        for (const m of k.men) c.mark(m, { kind: 'target', label: 'Watchman', beam: false, route: false, glyph: 'person', radius: 0.8 });
      },
      (c, dt, k) => {
        let seen = 0; const P = c.player.pos;
        for (const m of k.men) {
          const w = Math.sin((c.t * TAU) / (m.period || 8) + m.i * 2.1), a = m.face + Math.sign(w) * Math.sqrt(Math.abs(w)) * 1.5, at = m.q?.pos || m;
          if (m.q && !c.alive(m.q)) return { fail: 'You hurt a watchman and the whole street heard' };
          if (m.q) m.q.heading = m.q.tx = a;
          const dx = P.x - at.x, dz = P.z - at.z, d = Math.hypot(dx, dz), off = Math.abs(wrap(Math.atan2(dx, -dz) - a));
          if (d < 13 && off < 0.75) seen = Math.max(seen, d < 3 ? 1.6 : 1.1 - d / 20);
        }
        k.sus = Math.max(0, k.sus + (seen ? (seen * dt) / 1.9 : -dt / 4)); c.auto.go = !seen && k.sus < 0.45;
        c.bar('sus', seen ? 'He is looking at you' : 'Suspicion', k.sus, k.sus > 0.5 ? 'hibiscus' : 'lamp');
        c.objectiveText(out(c, seen ? 'Stand back or get past him before the meter fills' : get(o.goal, c)));
        if (k.sus >= 1) return { fail: o.caught || 'The watchman saw you' };
        return near(c, k.p, o.r || 2.2);
      }),
    // A needle swings; press E while the bar is green.
    timing: (o) => base(o, 'timing',
      (c, k) => { k.p = get(o.at, c); k.n = 0; k.miss = 0; k.ph = 0; k.wait = 0; c.mark(k.p, { radius: 2, label: o.label }); },
      (c, dt, k) => {
        const here = near(c, k.p, o.r || 3.4), v = 0.5 + 0.5 * Math.sin((k.ph += dt * (1.7 + k.n * (o.faster ?? 0.25)))), mid = 0.5 + 0.32 * Math.sin(k.n * 2.4 + 0.8), ok = Math.abs(v - mid) < (o.wide || 0.13);
        k.wait -= dt; c.auto.ok = here && ok && k.wait <= 0;
        c.bar('needle', o.needle, v, ok ? 'leaf' : 'lamp', ok ? 'NOW: E' : 'wait'); c.bar('count', o.done, k.n / o.n, 'sea', `${k.n} of ${o.n}`);
        c.objectiveText(out(c, here ? get(o.goal, c) : `Go back to ${o.place}`));
        if (!here || k.wait > 0 || !hitE(c)) return;
        k.wait = 0.45;
        if (ok) { k.n++; sfx(c, 'checkpoint'); o.hit?.(c, k.n); } else { k.miss++; sfx(c, 'deny'); o.slip?.(c, k.miss); }
        return k.n >= o.n;
      }),
    // Several places, one of them the right one: stand there and hold E.
    search: (o) => base(o, 'search',
      (c, k) => { k.left = get(o.spots, c).map((p, i) => ({ ...p, i, m: c.mark(p, { radius: 1.4, label: p.name || 'Search here', route: !i }) })); k.hot = 1 + Math.floor(c.G.rng.stream('missions').range(0, k.left.length - 1.001)); k.t = 0; },
      (c, dt, k) => {
        k.left.sort((a, b) => c.dist(a) - c.dist(b)); const s = k.left[0], here = near(c, s, 2.3);
        for (const q of k.left) q.m.route = q === s;
        k.t = here && holdE(c) ? k.t + dt : 0; c.auto.ok = here;
        c.bar('dig', 'Searching', k.t / 1.6, 'lamp'); c.objectiveText(out(c, here ? 'Hold E to search here' : `${get(o.goal, c)}: ${k.left.length} places left`));
        if (k.t < 1.6) return;
        k.t = 0; if (s.i === k.hot) { sfx(c, 'stage'); return true; }
        c.unmark(s.m); k.left.shift(); const l = o.nothing?.[s.i % o.nothing.length]; if (l) c.banter([l]); sfx(c, 'deny', 0.4);
      }),
    // Turn the camera on something and hold E to take its bearing.
    bearing: (o) => base(o, 'bearing',
      (c, k) => { k.p = get(o.at, c); k.t = 0; k.to = get(o.look, c); c.auto.look = k.to; c.mark(k.p, { radius: 2, label: 'Stand here' }); },
      (c, dt, k) => {
        const here = near(c, k.p, 3.5), e = c.G.camera.matrixWorld.elements, off = wrap(Math.atan2(k.to.x - c.player.pos.x, -(k.to.z - c.player.pos.z)) - Math.atan2(-e[8], e[10])), on = here && Math.abs(off) < 0.2;
        k.t = on && holdE(c) ? k.t + dt : Math.max(0, k.t - dt); c.auto.ok = on;
        c.bar('aim', `Compass: ${o.name}`, 1 - Math.abs(off) / Math.PI, on ? 'leaf' : 'lamp', on ? 'on it' : `${Math.round((Math.abs(off) * 180) / Math.PI)}° ${off > 0 ? 'right' : 'left'}`); c.bar('hold', 'Bearing taken', k.t / 2.5, 'sea');
        c.objectiveText(out(c, !here ? `Walk to the corner to sight ${o.name}` : on ? 'Hold E and keep it steady' : `Look at ${o.name} with the mouse`));
        return k.t >= 2.5;
      }),
    // Doors in a row, on foot, before the food cools: quick ones in a row pay more.
    combo: (o) => base(o, 'combo',
      (c, k) => { k.left = get(o.stops, c); k.best = 0; k.run = 0; k.gap = 0; k.m = c.mark(k.left[0], { radius: 2, label: k.left[0].name }); },
      (c, dt, k) => {
        k.gap = Math.max(0, k.gap - dt); if (!k.gap) k.run = 0; const s = k.left[0];
        c.bar('combo', 'Combo', k.gap / o.beat, 'lamp', `×${Math.max(1, k.run)}`); c.objectiveText(out(c, `Run (Shift) to ${s.name}: ${k.left.length} left`));
        if (!near(c, s, 2.6)) return;
        k.run++; k.best = Math.max(k.best, k.run); k.gap = o.beat; k.left.shift(); c.unmark(k.m); sfx(c, 'checkpoint'); if (s.line) c.banter([s.line]);
        if (!k.left.length) { c.data.combo = k.best; return true; } k.m = c.mark(k.left[0], { radius: 2, label: k.left[0].name });
      }),
    // Somebody runs; catch them on foot.
    footchase: (o) => base(o, 'footchase',
      (c, k) => { k.pts = get(o.path, c); k.i = 1; k.far = 0; k.q = c.data[o.as] = c.person('mission', k.pts[0], {}); k.m = c.mark(k.q || k.pts[0], { kind: 'target', label: o.name, moving: true }); },
      (c, dt, k) => {
        const q = k.q; if (!q) return near(c, k.pts[0], 3); if (!c.alive(q)) return { fail: `${o.name} was killed` };
        const d = c.dist(q), g = k.pts[k.i]; if (Math.hypot(q.pos.x - g.x, q.pos.z - g.z) < 2.4) k.i = (k.i + 1) % k.pts.length;
        c.walkPed(q, k.pts[k.i], c.t > 35 ? 2 : d > 22 ? 3 : d < 6 ? 4.4 : 3.8);
        k.m.x = q.pos.x; k.m.z = q.pos.z; k.far = d > 60 ? k.far + dt : 0;
        c.bar('gap', `Distance to ${o.name}`, d / 60, d > 40 ? 'hibiscus' : 'leaf', `${Math.round(d)} m`); c.objectiveText(out(c, `Run (Shift) and catch ${o.name}`));
        if (k.far > 15) return { fail: `${o.name} got too far ahead and escaped` };
        if (near(c, q, 2.6)) { q.goal = { x: q.pos.x, z: q.pos.z }; sfx(c, 'stage'); return true; }
      }),
    // Bring somebody on foot to the car; they lose their nerve when left alone.
    escort: (o) => base({ ...o, goal: o.goal || `Walk ${o.name} to the car`  }, 'escort',
      (c, k) => { k.q = c.data[o.who]; k.nerve = 1; k.v = c.kept.at(-1)?.v; if (k.v) c.mark(k.v, { kind: 'target', label: 'Your car' }); },
      (c, dt, k) => {
        const q = k.q, P = c.player; if (q && !c.alive(q)) return { fail: `${o.name} was killed` };
        const d = q ? c.dist(q) : 0; if (q && d > 2.6) c.walkPed(q, P.pos, 5); else if (q) q.goal = { x: q.pos.x, z: q.pos.z };
        k.nerve = Math.min(1, k.nerve + (d > 9 ? -dt / 9 : dt / 20)); c.bar('nerve', `${o.name}’s nerve`, k.nerve, k.nerve < 0.4 ? 'hibiscus' : 'leaf');
        c.objectiveText(d > 9 ? `Wait for ${o.name}` : P.vehicle ? `Let ${o.name} get in` : `Walk ${o.name} to the car and get in (F)`);
        if (k.nerve <= 0) return { fail: `You left ${o.name} behind` };
        if (c.riding() && d < 9 && c.slow) { const i = c.peds.indexOf(q); if (i >= 0) c.peds.splice(i, 1); q?.remove?.(); return true; }
      }),
    // An auction: the price climbs, the buyers cool. Press E to sell.
    bid: (o) => base(o, 'bid',
      (c, k) => { k.p = get(o.at, c); k.lot = 0; k.sum = 0; k.t = 0; k.end = 7; c.mark(k.p, { radius: 3, label: 'The auction' }); },
      (c, dt, k) => {
        if (!near(c, k.p, 5)) { c.objectiveText(out(c, 'Go to the auction floor')); return; }
        k.t += dt; const lot = o.lots[k.lot], price = Math.round((lot.from * (1 + k.t * 0.22)) / 100) * 100, keen = 1 - k.t / k.end;
        c.auto.ok = keen < 0.3; c.bar('keen', `Buyers for the ${lot.name}`, keen, keen < 0.3 ? 'hibiscus' : 'leaf', `₹${price}`); c.objectiveText(`Press E to sell the ${lot.name} before the buyers walk off`);
        const sold = k.t > 0.6 && hitE(c); if (!sold && keen > 0) return;
        if (sold) { k.sum += price; c.banter([lot.yes]); sfx(c, 'cash'); } else { k.sum += Math.round(lot.from * 0.5); c.banter([lot.no]); sfx(c, 'deny'); }
        k.lot++; k.t = 0; k.end = c.G.rng.stream('missions').range(4.5, 9); if (k.lot >= o.lots.length) { c.data.takings = k.sum; return true; }
      }),
  };
}

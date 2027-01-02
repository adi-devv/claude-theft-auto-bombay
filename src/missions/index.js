// Missions, side work, shops and saving. Owner: PLAY. Contract: ARCHITECTURE.md 4.3, 4.4, 5.
import { createEngine } from './engine.js';
import { buildStory } from './story.js';
import { createSide } from './side.js';
import { createShops } from './shops.js';
import { buildYacht } from './yacht.js';
import { buildJobs } from './jobs.js';
import { createSave } from './save.js';
import { createMarkerVisuals } from './markers.js';
import { createTrainService } from './trains.js';
import { createGuide } from './guide.js';
import { createScenes } from './scenes.js';
import { KIND } from '../ui/glyphs.js';

export default function create(G) {
  let scenes, guide, doorsShown = -1, engine, story, jobs, side, shops, save, visuals, yacht, trains, yachtShown = false, jobsShown = '', knockT = -9;
  const heat = { t: -99, runT: -99, type: '', meant: false }; // crimes during the current job
  const done = new Set();
  let retry = null; // { def, t } — offer to restart after a failure
  let last = null, autosave = 0;
  const P = G.player;

  const next = () => story.find((m) => !done.has(m.id)) || null;
  const near = (m, pad = 0) => Math.hypot(m.x - P.pos.x, m.z - P.pos.z) < (m.radius || 2) + pad;
  const free = () => (P.mode === 'foot' || P.mode === 'driving') && !G.combat?.down?.kind;

  const known = new Set(); // hidden finds somebody has told the player about

  // The permanent markers: the next story mission, shops, races. Rebuilt when that changes.
  function refresh() {
    for (let i = G.markers.length - 1; i >= 0; i--) if (G.markers[i].fixed) G.markers.splice(i, 1);
    const out = [...shops.markers()];
    const doors = G.world.interiors?.list || []; doorsShown = doors.length;
    for (const d of doors) if (d.door) out.push({ id: `door:${d.id}`, kind: d.kind === 'home' ? 'home' : 'door', x: d.door.x, z: d.door.z, label: d.name, blip: true, radius: 1.2 });
    { const t = G.world.map.PLACES?.aasmaan; if (t) out.push({ id: 'place:aasmaan', kind: 'tower', x: t.x, z: t.z, label: 'Aasmaan House', blip: true, world: false, route: false, radius: 2 }); }
    for (const s of G.combat?.stash?.spots || []) if (known.has(s.id) && !G.combat.stash.found.has(s.id)) out.push({ id: `stash:${s.id}`, kind: 'stash', x: s.x, z: s.z, label: 'Hidden find', blip: true, world: false, route: false, radius: 1.5 });
    if (!engine.active && !side.busy) {
      out.push(...side.markers());
      if ((yachtShown = yacht.available())) { const { start, title, id } = yacht.def; out.push({ id: `mission:${id}`, kind: 'boat', x: start.x, z: start.z, label: title, blip: true, radius: start.radius, mission: id }); }
      jobsShown = openJobs().map((d) => d.id).join();
      for (const d of openJobs()) out.push({ id: `mission:${d.id}`, kind: d.kind, x: d.start.x, z: d.start.z, label: d.title, blip: true, radius: d.start.radius, mission: d.id });
      for (const v of guide.cabs(2)) out.push({ id: `cab:${out.length}`, kind: 'cab', x: v.pos.x, z: v.pos.z, label: 'Taxi for hire work', blip: true, world: false, radius: 2, of: v });
      const m = next();
      if (m) out.push({ id: `mission:${m.id}`, kind: 'mission', x: m.start.x, z: m.start.z, label: m.giver, blip: true, radius: 2.4, mission: m.id });
    }
    for (const m of out) { m.fixed = true; G.markers.push(m); }
  }

  const openJobs = () => jobs.filter((d) => !d.available || d.available());
  const byId = (id) => story.find((m) => m.id === id) || jobs.find((m) => m.id === id) || (id === yacht.def.id ? yacht.def : null);
  function begin(id, from = null) {
    const def = byId(id);
    if (!def || engine.active) return false;
    if (def === yacht.def && !yacht.available()) { G.ui?.toast?.('No yacht at the moorings tonight', 'info'); return false; }
    if (def.available && !def.available()) { G.ui?.toast?.('Not tonight: no launch at the steps', 'info'); return false; }
    side.cancel();
    retry = null;
    heat.meant = false; heat.type = '';
    engine.start(def, from);
    refresh();
    return true;
  }

  const hooks = {
    passed(def, reward) {
      G.combat?.money?.(reward, 'mission');
      if (def === yacht.def) G.stats.yachts = (G.stats.yachts || 0) + 1;
      else if (def.side) { G.stats.jobs = (G.stats.jobs || 0) + 1; G.stats[def.id] = (G.stats[def.id] || 0) + 1; }
      else { done.add(def.id); G.stats.missionsPassed = (G.stats.missionsPassed || 0) + 1; }
      refresh();
      autosave = 2.5;
    },
    failed(def, reason, from = null) { retry = { def, reason, from, t: 30, x: P.pos.x, z: P.pos.z }; refresh(); },
  };

  // In a driving job (`forgive`) an accident is an accident: running somebody over costs one
  // beacon at most, and it goes out again after a few seconds. Guns, theft and fighting the
  // police are meant, and from then on the law is on its own.
  // In a `lax` stage the noise is part of the job: Bosco has squared the constables.
  let stoodDown = 0;
  // Is this act part of the job? Asked before the law hears of it, so the beacons never flicker.
  function pardoned(e) {
    const st = engine?.run?.def.stages[engine.run.i];
    if (!st || !e || (e.by !== 'player' && e.by !== P)) return false;
    return !!st.quiet || (!!st.lax && !heat.meant && LAX.has(e.type));
  }
  const LAX = new Set(['carjack', 'theft', 'gunfire', 'explosion', 'hitPed', 'killPed', 'ramCop', 'hitCop', 'report']);
  const ACCIDENT = new Set(['hitPed', 'killPed', 'hitCop']); // only together with a run-over, see below
  function forgive() {
    const run = engine.run;
    // Nobody is wanted: whoever was sent out holds fire, in a mission or not.
    if (!P.wanted) for (const u of G.police?.units || []) if (u.ped?.mayShoot) { u.ped.mayShoot = false; u.ped.arrest = false; stoodDown++; }
    if (!run) return;
    // A `quiet` stage is out of the law's hearing altogether.
    if (run.def.stages[run.i].quiet) { heat.type = ''; if (P.wanted) G.wantedSys?.clear?.(); return; }
    const lax = run.def.stages[run.i].lax;
    if (run.def.stages[run.i].law) { heat.type = ''; return; }
    // The search is called off: nobody who was sent out keeps shooting.
    if (!P.wanted) for (const u of G.police?.units || []) if (u.ped?.mayShoot) { u.ped.mayShoot = false; u.ped.arrest = false; stoodDown++; }
    if (!run.def.forgive && !lax) { heat.type = ''; return; }
    // A passer-by who phones the police only tells them what was done: it is as meant as the act was.
    if (heat.type === 'report') heat.type = '';
    if (heat.type) {
      // F beside the job's own car, but a rider had pulled up closer: the wrong door, not a robbery.
      const wrongDoor = heat.type === 'carjack' && run.c.vehicles.some((v) => v !== P.vehicle && Math.hypot(v.pos.x - P.pos.x, v.pos.z - P.pos.z) < 6);
      if (!wrongDoor && !(lax && LAX.has(heat.type)) && (!ACCIDENT.has(heat.type) || Math.abs(heat.t - heat.runT) > 0.25)) heat.meant = true;
      heat.type = '';
    }
    if (heat.meant || !P.wanted || G.combat?.down?.kind) return;
    if (P.wanted > 1) G.wantedSys?.set?.(1);
    if (G.time.t - Math.max(heat.t, heat.runT) > 2.5) { G.wantedSys?.clear?.(); G.ui?.toast?.(lax ? 'Bosco knows the constable. He looks the other way' : 'An accident. The constable waves you on', 'info'); }
  }

  // F beside the job's own vehicle takes that one, even if a rider has pulled up closer.
  let modeWas = 'foot', arrestRule = '';

  function preferOurs() {
    const was = modeWas; modeWas = P.mode;
    const run = engine.run;
    if (!run || was !== 'foot' || !G.input.pressed('enterExit') || (P.mode !== 'foot' && P.mode !== 'entering')) return;
    const mine = new Set(run.c.kept.filter((k) => !k.driven).map((k) => k.v));
    const v = mine.size ? G.vehicleSys?.nearest?.(P.pos.x, P.pos.z, 4.2, (q) => mine.has(q) && !q.destroyed && !q.tipped) : null;
    if (v) { P.mode = 'foot'; G.playerSys?.enterVehicle?.(v); modeWas = P.mode; }
  }

  // What the player could do right here. The UI draws it; E and T act on it.
  const prompt = { key: '', text: '', action: null };
  function findPrompt() {
    prompt.key = ''; prompt.text = ''; prompt.action = null;
    if (!free()) return;
    const room = G.world.interiors?.inside;
    if (room) return counterPrompt(room); // nothing on the street above can be reached from a room
    const slow = Math.abs(P.vehicle?.speed || 0) < 4;
    if (engine.active) {
      if (engine.run?.c.auto.here) return; // E belongs to the job here, not to a shop door
      const shop = shops.at(P.pos.x, P.pos.z, 0.4);
      if (shop && slow && shopOk(shop)) { prompt.key = 'E'; prompt.text = shopText(shop); prompt.action = () => openShop(shop); }
      return;
    }
    if (side.busy) { if (side.fare) { prompt.key = ''; } return; }
    if (retry) { prompt.key = 'E'; prompt.text = `Try “${retry.def.title}” again${retry.from ? ' from the last checkpoint' : ''}`; prompt.action = doRetry; }
    if (!slow) return;
    for (const m of G.markers) {
      if (!m.fixed || !near(m, P.vehicle ? 2.5 : 0.4)) continue;
      if (m.mission) { const d = byId(m.mission); prompt.key = 'E'; prompt.text = `Talk to ${d.giver}: start “${d.title}”`; prompt.action = () => begin(d.id); return; }
      if (m.race) { const r = side.routes.find((q) => q.id === m.race); prompt.key = 'E'; prompt.text = `Race: ${r.name} · entry ₹${side.entry}`; prompt.action = () => { if (side.startRace(r.id)) refresh(); }; return; }
      if (m.shop) { const s = shops.list.find((q) => q.id === m.shop); if (!shopOk(s)) continue; prompt.key = 'E'; prompt.text = shopText(s); prompt.action = () => openShop(s); return; }
    }
    if (!prompt.action && side.canFare() && Math.abs(P.vehicle.speed || 0) < 3) { prompt.key = 'T'; prompt.text = 'Meter down: find a paying passenger'; }
  }
  // The counter of a walk-in room sells what the food shops do, under the room's own name.
  function counterPrompt(room) {
    const at = room.counter;
    if (!at || Math.hypot(at.x - P.pos.x, at.z - P.pos.z) > 2) return;
    let s = shops.list.find((q) => q.id === 'counter');
    if (!s) { const base = shops.list.find((q) => q.kind === 'food' && !q.quick); s = { ...base, id: 'counter', indoor: true, quick: false, drawn: true, x: 1e7, z: 1e7, radius: 0 }; shops.list.push(s); }
    s.name = room.name; s.sub = 'At the counter';
    prompt.key = 'E'; prompt.text = 'Order at the counter'; prompt.action = () => openShop(s);
  }
  const shopOk = (s) => (s.kind === 'garage' ? true : !P.vehicle);
  const shopText = (s) => (s.quick ? `${s.items[0].name} · ₹${s.items[0].price}` : s.kind === 'garage' && !P.vehicle ? `${s.name}: bring a vehicle` : `${s.name}`);
  const openShop = (s) => { if (s.quick) { const r = shops.buy(s.id, s.items[0].id); G.ui?.toast?.(r.msg, r.ok ? 'good' : 'bad'); return; } if (G.ui?.openShop) G.ui.openShop(s.id); G.events.emit('shop:open', { id: s.id }); };
  function doRetry() {
    const { def, from } = retry; retry = null;
    if (def.race) { if (side.retryRace(def.race)) refresh(); return; }
    if (P.vehicle) G.playerSys?.exitVehicle?.(true);
    if (G.playerSys?.teleport) G.playerSys.teleport(def.start.x, def.start.z, def.start.heading); else P.pos.set(def.start.x, 0, def.start.z);
    P.health = P.maxHealth;
    if (G.wantedSys?.clear) G.wantedSys.clear();
    begin(def.id, from);
  }

  return {
    name: 'missions',
    async init() {
      scenes = createScenes(G);
      engine = createEngine(G, hooks);
      story = buildStory(engine.kit);
      jobs = buildJobs(G, engine.kit);
      side = createSide(G, engine);
      yacht = buildYacht(G, engine.kit);
      shops = createShops(G);
      shops.build();
      trains = createTrainService(G);
      visuals = createMarkerVisuals(G);
      G.shops = shops;
      guide = createGuide(G, { story, jobs, yacht, side, next, done: () => done, retry: () => retry });
      G.missions = {
        list: story.map(({ id, title, giver, reward, blurb, start }) => ({ id, title, giver, reward, blurb, start })),
        jobs: jobs.map(({ id, title, giver, reward, start, kind }) => ({ id, title, giver, reward, start, kind })),
        start: begin, fail: (why) => engine.fail(why || 'Called off'), abort: () => { scenes.clear(); engine.abort(); side.cancel(); retry = null; refresh(); },
        done: () => [...done], setDone(ids) { done.clear(); ids.forEach((i) => done.add(i)); refresh(); },
        get active() { return engine.active || (side.race ? `race_${side.race.r.id}` : side.fare ? 'fare' : null); },
        get next() { return next()?.id || null; },
        get prompt() { return prompt; },
        get run() { return engine.run; },
        side, engine, trains, KIND, guide, board: guide.board, track: guide.track, get retry() { return retry; },
      };
      save = createSave(G, { done: G.missions.done, setDone: G.missions.setDone, abort: G.missions.abort });
      G.save = save;
      Object.assign(G.stats, { earned: 0, distance: 0, fares: 0, races: 0, missionsPassed: 0, wasted: 0, busted: 0 });
      refresh();

      const ev = G.events, emit = ev.emit.bind(ev);
      ev.emit = (type, e) => (type === 'crime' && pardoned(e) ? emit('crime:pardoned', e) : emit(type, e));
      ev.on('player:wasted', () => { engine.fail('You were knocked out and taken to hospital'); side.cancel('You ended up in hospital'); refresh(); });
      ev.on('player:busted', () => { engine.fail('You were arrested'); side.cancel('You were taken in'); refresh(); });
      ev.on('player:respawn', () => { autosave = 1; });
      // A race blown is offered again like a job, for another entry fee.
      ev.on('mission:failed', (e) => { const r = e.retry && side.routes.find((q) => `race_${q.id}` === e.id); if (r) retry = { def: { title: r.name, start: r.start, race: r.id }, reason: e.reason, t: 30, x: P.pos.x, z: P.pos.z }; });
      // Somebody talks after a job: one hidden thing goes on the map. Others may emit `stash:rumour` too ({ id } for a certain one).
      const rumour = (e = {}) => {
        const st = G.combat?.stash, far = (q) => Math.hypot(q.x - P.pos.x, q.z - P.pos.z); if (!st) return;
        const s = st.spots.filter((q) => !st.found.has(q.id) && !known.has(q.id) && (!e?.id || q.id === e.id)).sort((a, b) => far(a) - far(b))[0];
        if (s) { known.add(s.id); G.ui?.toast?.('A rumour: something is hidden nearby. It is on your map (M)', 'info'); refresh(); }
      };
      ev.on('stash:rumour', rumour); ev.on('stash:found', () => refresh());
      ev.on('mission:passed', (e) => { if (!String(e.id).startsWith('race')) rumour(); });
      ev.on('crime', ({ type, by }) => { if (by === 'player' || by === P) { heat.t = G.time.t; heat.type = type; } });
      ev.on('ped:runover', ({ by }) => { if (by === 'player' || by === P) heat.runT = G.time.t; });
      ev.on('vehicle:collision', ({ a, b, impulse }) => {
        if (!engine.run?.def.onCollision || !P.vehicle || (a !== P.vehicle && b !== P.vehicle)) return;
        // One contact raises several events: a knock counts once, not once per step of the scrape.
        if (G.time.t - knockT < 1.2) return;
        // The jolt felt inside: the change of speed. Scrapes and parking nudges are free, and
        // being run into while standing still is mostly the other driver's problem.
        const dv = (impulse || 0) / (P.vehicle.spec?.mass || 1200), own = Math.abs(P.vehicle.speed || 0) > 2 || !(a && b);
        const k = dv < 1.2 ? 0 : Math.min(0.15, 0.02 + (dv - 1.2) * 0.022) * (own ? 1 : 0.35);
        if (k > 0) { knockT = G.time.t; engine.run.def.onCollision(engine.run.c, k); }
      });
    },
    update(dt) {
      if (last) { const d = Math.hypot(P.pos.x - last.x, P.pos.z - last.z); if (d < 3) G.stats.distance = (G.stats.distance || 0) + d; last.x = P.pos.x; last.z = P.pos.z; } else last = { x: P.pos.x, z: P.pos.z };
      // The offer waits out a hospital stay, and lapses with time or once the player has moved on.
      if (retry) { if (G.combat?.down?.kind) retry.down = true; else { if (retry.down) { retry.down = false; retry.x = P.pos.x; retry.z = P.pos.z; retry.t = 30; } if ((retry.t -= dt) <= 0 || Math.hypot(P.pos.x - retry.x, P.pos.z - retry.z) > 120) retry = null; } }
      const wasBusy = side.busy;
      const act = engine.active;
      scenes.update(dt);
      preferOurs();
      // No arrest at a stand-still in a mission firefight or while traffic has the car pinned.
      const stage = engine.run?.def.stages[engine.run.i], rule = !stage ? '' : stage.quiet || stage.lax ? 'combat' : 'job';
      if (rule !== arrestRule && G.police?.setArrestRule) { arrestRule = rule; G.police.setArrestRule(rule ? { pinnedGraceS: rule === 'combat' ? 20 : 10, missionCombat: rule === 'combat' } : null); }
      engine.update(dt);
      forgive();
      side.update(dt);
      trains.update(dt);
      if (act !== engine.active || wasBusy !== side.busy) refresh();
      else if (G.time.step % 120 === 0 && !engine.active && !side.busy && (G.time.step % 1200 === 0 || doorsShown !== (G.world.interiors?.list || []).length || yachtShown !== yacht.available() || jobsShown !== openJobs().map((d) => d.id).join())) refresh();
      findPrompt();
      guide.update();
      const I = G.input;
      if (I.pressed('interact') && prompt.key === 'E' && prompt.action) prompt.action();
      if (I.pressed('sideJob') && free()) {
        if (side.fare) side.endFare();
        else if (side.canFare()) { if (side.startFare()) refresh(); }
        else if (!engine.active && !side.race) G.ui?.toast?.('Fares need a taxi or an auto', 'info');
      }
      if (autosave > 0 && (autosave -= dt) <= 0 && save.enabled && !engine.active) { if (save.save(true)) G.ui?.toast?.('Night saved', 'info'); }
    },
    frame() { visuals.frame(); },
    telemetry() {
      const r = engine.run;
      return {
        stoodDown, scene: scenes.state, report: engine.report, active: G.missions.active, stage: r?.i ?? null, stages: r?.def.stages.length ?? null, timer: r?.c.timer ?? null, bars: G.mission.state.bars?.map((b) => [b.id, +b.value.toFixed(2)]) || [],
        done: [...done], next: next()?.id || null, prompt: prompt.text, guide: { mode: guide.view.mode, title: guide.view.title, text: guide.view.text, dist: guide.view.dist === null ? null : Math.round(guide.view.dist), target: guide.view.target?.id || null }, retry: !!retry, shops: shops.list.length, races: side.routes.map((q) => ({ id: q.id, length: Math.round(q.length), checkpoints: q.cps.length })),
        fare: side.fare?.stage || null, train: trains.ride.on ? { station: trains.ride.station?.id || null, speed: +trains.ride.speed.toFixed(1), paid: trains.ride.paid } : null, race: side.race ? { cp: side.race.cp, place: side.race.place } : null, save: save.enabled,
      };
    },
  };
}

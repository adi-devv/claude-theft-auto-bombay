// Missions, side work, shops and saving. Owner: PLAY. Contract: ARCHITECTURE.md 4.3, 4.4, 5.
import { createEngine } from './engine.js';
import { buildStory } from './story.js';
import { createSide } from './side.js';
import { createShops } from './shops.js';
import { buildYacht } from './yacht.js';
import { createSave } from './save.js';
import { createMarkerVisuals } from './markers.js';
import { createTrainService } from './trains.js';
import { KIND } from '../ui/glyphs.js';

export default function create(G) {
  let engine, story, side, shops, save, visuals, yacht, trains, yachtShown = false, knockT = -9;
  const heat = { t: -99, runT: -99, type: '', meant: false }; // crimes during the current job
  const done = new Set();
  let retry = null; // { def, t } — offer to restart after a failure
  let last = null, autosave = 0;
  const P = G.player;

  const next = () => story.find((m) => !done.has(m.id)) || null;
  const near = (m, pad = 0) => Math.hypot(m.x - P.pos.x, m.z - P.pos.z) < (m.radius || 2) + pad;
  const free = () => (P.mode === 'foot' || P.mode === 'driving') && !G.combat?.down?.kind;

  // The permanent markers: the next story mission, shops, races. Rebuilt when that changes.
  function refresh() {
    for (let i = G.markers.length - 1; i >= 0; i--) if (G.markers[i].fixed) G.markers.splice(i, 1);
    const out = [...shops.markers()];
    if (!engine.active && !side.busy) {
      out.push(...side.markers());
      if ((yachtShown = yacht.available())) { const { start, title, id } = yacht.def; out.push({ id: `mission:${id}`, kind: 'boat', x: start.x, z: start.z, label: title, blip: true, radius: start.radius, mission: id }); }
      const m = next();
      if (m) out.push({ id: `mission:${m.id}`, kind: 'mission', x: m.start.x, z: m.start.z, label: m.title, blip: true, beam: true, radius: 2.4, mission: m.id });
    }
    for (const m of out) { m.fixed = true; G.markers.push(m); }
  }

  const byId = (id) => story.find((m) => m.id === id) || (id === yacht.def.id ? yacht.def : null);
  function begin(id) {
    const def = byId(id);
    if (!def || engine.active) return false;
    if (def === yacht.def && !yacht.available()) { G.ui?.toast?.('No yacht at the moorings tonight', 'info'); return false; }
    side.cancel();
    retry = null;
    heat.meant = false; heat.type = '';
    engine.start(def);
    refresh();
    return true;
  }

  const hooks = {
    passed(def, reward) {
      G.combat?.money?.(reward, 'mission');
      if (def.side) G.stats.yachts = (G.stats.yachts || 0) + 1;
      else { done.add(def.id); G.stats.missionsPassed = (G.stats.missionsPassed || 0) + 1; }
      refresh();
      autosave = 2.5;
    },
    failed(def) { retry = { def, t: 14 }; refresh(); },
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
  const LAX = new Set(['carjack', 'theft', 'gunfire', 'explosion', 'hitPed', 'killPed', 'ramCop', 'hitCop']);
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
    const slow = Math.abs(P.vehicle?.speed || 0) < 4;
    if (engine.active) {
      const shop = shops.at(P.pos.x, P.pos.z, 0.4);
      if (shop && slow && shopOk(shop)) { prompt.key = 'E'; prompt.text = shopText(shop); prompt.action = () => openShop(shop); }
      return;
    }
    if (side.busy) { if (side.fare) { prompt.key = ''; } return; }
    if (retry) { prompt.key = 'E'; prompt.text = `Try “${retry.def.title}” again`; prompt.action = doRetry; }
    if (!slow) return;
    for (const m of G.markers) {
      if (!m.fixed || !near(m, P.vehicle ? 2.5 : 0.4)) continue;
      if (m.mission) { const d = byId(m.mission); prompt.key = 'E'; prompt.text = `Talk to ${d.giver}`; prompt.action = () => begin(d.id); return; }
      if (m.race) { const r = side.routes.find((q) => q.id === m.race); prompt.key = 'E'; prompt.text = `Race: ${r.name} · entry ₹${side.entry}`; prompt.action = () => { if (side.startRace(r.id)) refresh(); }; return; }
      if (m.shop) { const s = shops.list.find((q) => q.id === m.shop); if (!shopOk(s)) continue; prompt.key = 'E'; prompt.text = shopText(s); prompt.action = () => openShop(s); return; }
    }
    if (!prompt.action && side.canFare() && Math.abs(P.vehicle.speed || 0) < 3) { prompt.key = 'T'; prompt.text = 'Put the meter down'; }
  }
  const shopOk = (s) => (s.kind === 'garage' ? true : !P.vehicle);
  const shopText = (s) => (s.quick ? `${s.items[0].name} · ₹${s.items[0].price}` : s.kind === 'garage' && !P.vehicle ? `${s.name}: bring a vehicle` : `${s.name}`);
  const openShop = (s) => { if (s.quick) { const r = shops.buy(s.id, s.items[0].id); G.ui?.toast?.(r.msg, r.ok ? 'good' : 'bad'); return; } if (G.ui?.openShop) G.ui.openShop(s.id); G.events.emit('shop:open', { id: s.id }); };
  function doRetry() {
    const { def } = retry; retry = null;
    if (P.vehicle) G.playerSys?.exitVehicle?.(true);
    if (G.playerSys?.teleport) G.playerSys.teleport(def.start.x, def.start.z, def.start.heading); else P.pos.set(def.start.x, 0, def.start.z);
    P.health = P.maxHealth;
    if (G.wantedSys?.clear) G.wantedSys.clear();
    begin(def.id);
  }

  return {
    name: 'missions',
    async init() {
      engine = createEngine(G, hooks);
      story = buildStory(engine.kit);
      side = createSide(G, engine);
      yacht = buildYacht(G, engine.kit);
      shops = createShops(G);
      shops.build();
      trains = createTrainService(G);
      visuals = createMarkerVisuals(G);
      G.shops = shops;
      G.missions = {
        list: story.map(({ id, title, giver, reward, blurb, start }) => ({ id, title, giver, reward, blurb, start })),
        start: begin, fail: (why) => engine.fail(why || 'Called off'), abort: () => { engine.abort(); side.cancel(); refresh(); },
        done: () => [...done], setDone(ids) { done.clear(); ids.forEach((i) => done.add(i)); refresh(); },
        get active() { return engine.active || (side.race ? `race_${side.race.r.id}` : side.fare ? 'fare' : null); },
        get next() { return next()?.id || null; },
        get prompt() { return prompt; },
        get run() { return engine.run; },
        side, engine, trains, KIND,
      };
      save = createSave(G, { done: G.missions.done, setDone: G.missions.setDone, abort: G.missions.abort });
      G.save = save;
      Object.assign(G.stats, { earned: 0, distance: 0, fares: 0, races: 0, missionsPassed: 0, wasted: 0, busted: 0 });
      refresh();

      const ev = G.events, emit = ev.emit.bind(ev);
      ev.emit = (type, e) => (type === 'crime' && pardoned(e) ? emit('crime:pardoned', e) : emit(type, e));
      ev.on('player:wasted', () => { engine.fail('You ended up in hospital'); side.cancel('You ended up in hospital'); refresh(); });
      ev.on('player:busted', () => { engine.fail('You were taken in'); side.cancel('You were taken in'); refresh(); });
      ev.on('player:respawn', () => { autosave = 1; });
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
      if (retry && (retry.t -= dt) <= 0) retry = null;
      const wasBusy = side.busy;
      const act = engine.active;
      preferOurs();
      // No arrest at a stand-still in a mission firefight or while traffic has the car pinned.
      const stage = engine.run?.def.stages[engine.run.i], rule = !stage ? '' : stage.quiet || stage.lax ? 'combat' : 'job';
      if (rule !== arrestRule && G.police?.setArrestRule) { arrestRule = rule; G.police.setArrestRule(rule ? { pinnedGraceS: rule === 'combat' ? 20 : 10, missionCombat: rule === 'combat' } : null); }
      engine.update(dt);
      forgive();
      side.update(dt);
      trains.update(dt);
      if (act !== engine.active || wasBusy !== side.busy) refresh();
      else if (G.time.step % 120 === 0 && !engine.active && !side.busy && yachtShown !== yacht.available()) refresh();
      findPrompt();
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
        stoodDown, report: engine.report, active: G.missions.active, stage: r?.i ?? null, stages: r?.def.stages.length ?? null, timer: r?.c.timer ?? null, bars: G.mission.state.bars?.map((b) => [b.id, +b.value.toFixed(2)]) || [],
        done: [...done], next: next()?.id || null, prompt: prompt.text, shops: shops.list.length, races: side.routes.map((q) => ({ id: q.id, length: Math.round(q.length), checkpoints: q.cps.length })),
        fare: side.fare?.stage || null, train: trains.ride.on ? { station: trains.ride.station?.id || null, speed: +trains.ride.speed.toFixed(1), paid: trains.ride.paid } : null, race: side.race ? { cp: side.race.cp, place: side.race.place } : null, save: save.enabled,
      };
    },
  };
}

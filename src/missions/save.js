// Save and load. localStorage unless ?nosave=1; the harness may set G.save.storage to its own
// in-memory object ({ getItem, setItem, removeItem }). Owner: PLAY.
import { setTime, setWeather, setDate } from '../core/state.js';

const KEY = 'sobo-nights.save.v1';

export function createSave(G, missions) {
  let storage = null;
  if (!G.params.nosave) { try { storage = window.localStorage; } catch { storage = null; } }

  const api = {
    get storage() { return storage; },
    set storage(s) { storage = s; },
    get enabled() { return !!storage; },
    snapshot() {
      const p = G.player, w = {};
      for (const id of ['pistol', 'shotgun', 'rifle']) { const q = p.weapons[id]; w[id] = [q.owned ? 1 : 0, q.ammo, q.clip]; }
      const stats = {};
      for (const [k, v] of Object.entries(G.stats)) stats[k] = typeof v === 'number' ? Math.round(v * 100) / 100 : v;
      return {
        v: 1, seed: G.params.seed, cash: p.cash, health: Math.round(p.health), armour: Math.round(p.armour), weapon: p.weapon, weapons: w,
        done: missions.done(), stats, pos: [+p.pos.x.toFixed(2), +p.pos.z.toFixed(2), +p.heading.toFixed(3)], hours: +G.time.hours.toFixed(3), weather: G.weather.kind, date: G.calendar.date.key, view: G.cameraSys?.view ?? 0,
      };
    },
    peek() {
      if (!storage) return null;
      try { const d = JSON.parse(storage.getItem(KEY)); return d && d.v === 1 ? d : null; } catch { return null; }
    },
    save(quiet = false) {
      if (!storage) { if (!quiet) G.ui?.toast?.('Saving is off for this session', 'bad'); return false; }
      try { storage.setItem(KEY, JSON.stringify(api.snapshot())); } catch { G.ui?.toast?.('Could not write the save', 'bad'); return false; }
      G.events.emit('game:saved', {});
      return true;
    },
    apply(d) {
      const p = G.player;
      missions.abort();
      p.cash = d.cash; p.health = d.health || 100; p.armour = d.armour || 0;
      for (const id of ['pistol', 'shotgun', 'rifle']) { const q = d.weapons[id] || [0, 0, 0]; Object.assign(p.weapons[id], { owned: !!q[0], ammo: q[1], clip: q[2] }); }
      p.weapon = p.weapons[d.weapon]?.owned ? d.weapon : 'fist';
      for (const k of Object.keys(G.stats)) delete G.stats[k];
      Object.assign(G.stats, d.stats);
      missions.setDone(d.done || []);
      const [x, z, h] = d.pos;
      if (p.vehicle) G.playerSys?.exitVehicle?.(true);
      if (G.playerSys?.teleport) G.playerSys.teleport(x, z, h);
      else { p.vehicle = null; p.mode = 'foot'; p.pos.set(x, G.world.groundY(x, z), z); p.heading = h; }
      if (G.wantedSys?.clear) G.wantedSys.clear(); else p.wanted = 0;
      if (d.date) setDate(G, d.date);
      setTime(G, d.hours);
      setWeather(G, d.weather, true);
      G.events.emit('cash:changed', { cash: p.cash, delta: 0, reason: 'load' });
      if (G.cameraSys && d.view !== undefined) G.cameraSys.view = d.view;
      G.events.emit('game:loaded', {});
    },
    load() {
      const d = api.peek();
      if (!d) { G.ui?.toast?.('No saved night to load', 'bad'); return false; }
      api.apply(d);
      return true;
    },
    reset() { try { storage?.removeItem(KEY); } catch { /* nothing to remove */ } },
  };
  return api;
}

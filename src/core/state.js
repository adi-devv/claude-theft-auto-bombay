// The shared game state `G`. This file IS the contract in ARCHITECTURE.md section 4:
// every field any system may read exists here with a sane default.
import * as THREE from 'three';
import * as MAP from '../world/mapdata.js';
import { buildRoadnet, KERB_H } from '../world/roadnet.js';
import { createColliders } from './collision.js';
import { createEvents } from './events.js';
import { createInput } from './input.js';
import { createRng } from './rng.js';
import { DAY_START, DAY_END } from './params.js';
import { createCalendar, SLOT_HOURS, DATES_PER_DAY } from './season.js';

export const STEP = 1 / 60;
export const GAME_HOURS_PER_SECOND = 1 / 60; // one game minute per real second: a full day is 24 real minutes

const WEATHER_TARGET = {
  clear: { rain: 0, haze: 0.15, wind: 0.2 },
  haze: { rain: 0, haze: 0.6, wind: 0.15 },
  rain: { rain: 0.6, haze: 0.5, wind: 0.5 },
  storm: { rain: 1, haze: 0.7, wind: 1 },
};

// A storm is rain that has grown past the ordinary 0.6. 0 in any other weather, 1 at its height.
const severity = (rain) => smooth(0.62, 1, rain);
const FLOOD_RISE = 80, FLOOD_DRAIN = 240; // real seconds from dry to full in a severe storm, and back once the rain is over

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// How overcast the sky is beyond what rain itself brings. Zero without a season; in one, the
// monsoon's standing cloud, less on a clear day, more in rain.
const cloudFor = (cal, kind) => (cal.live ? Math.max(cal.at.cloud * (kind === 'clear' ? 0.35 : 1), kind === 'rain' ? 0.85 : kind === 'storm' ? 1 : 0) : 0);

// 0 at golden hour, 1 in full night, easing back a little before dawn. Takes the solar hour.
export function nightFactor(hours) {
  // 1 through the night, 0 through the day; continuous across the 29 → 5 wrap.
  return hours < 12 ? 1 - smooth(5.25, 6.75, hours) : smooth(17.5, 20, hours);
}
export function phaseOf(hours) {
  return hours < 6.75 ? 'dawn' : hours < 16.75 ? 'day' : hours < 18.75 ? 'dusk' : hours < 20 ? 'blue' : hours < 25 ? 'night' : 'late';
}

export function createGameState(params, canvas = null) {
  const roadnet = buildRoadnet(MAP);
  const colliders = createColliders();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.3, 4000);
  camera.rotation.order = 'YXZ';
  const wt = WEATHER_TARGET[params.weather];
  const calendar = createCalendar(params), solar = calendar.solar(params.time);

  const G = {
    params,
    rng: createRng(params.seed),
    events: createEvents(),
    input: createInput(canvas),
    canvas,
    scene,
    camera,
    calendar, // date, season and the sun's times: core/season.js

    time: {
      t: 0, dt: STEP, frame: 0, step: 0,
      hours: params.time,                 // 5 .. 29, continuous through midnight (24..29 = 00:00..05:00)
      clock: params.time % 24,            // 0 .. 24 for display
      scale: params.freeze ? 0 : 1,
      solar,                              // the hour of a 6:15-18:45 day with the sun where it is now; equals `hours` without a season
      night: nightFactor(solar),
      phase: phaseOf(solar),
      paused: false,
    },
    weather: {
      kind: params.weather,
      rain: wt.rain, haze: wt.haze, wind: wt.wind,
      wetness: wt.rain > 0 ? 1 : 0,       // seeded rain scenes start already wet
      cloud: cloudFor(calendar, params.weather), // overcast beyond the rain's own, 0..1
      severe: severity(wt.rain),          // 0..1: how far past ordinary rain the storm is
      flood: params.flood,                // 0..1: level of the low-lying spots (world/flood.js)
      pinned: !params.drift,
    },

    player: {
      mode: 'foot',
      pos: new THREE.Vector3(params.pos.x, 0, params.pos.z),
      heading: params.pos.heading,
      vel: new THREE.Vector3(),
      speed: 0,
      vehicle: null,
      health: 100, maxHealth: 100, armour: 0,
      cash: 500,
      weapons: {
        fist: { owned: true, ammo: Infinity, clip: Infinity },
        pistol: { owned: false, ammo: 0, clip: 0 },
        shotgun: { owned: false, ammo: 0, clip: 0 },
        rifle: { owned: false, ammo: 0, clip: 0 },
      },
      weapon: 'fist',
      aiming: false, inCover: false, sprinting: false,
      wanted: params.wanted,
      god: false,
      character: null,
    },

    vehicles: [],
    peds: [],
    pickups: [],
    markers: [],

    world: {
      map: MAP,
      roadnet,
      colliders,
      bounds: MAP.BOUNDS,
      landmarks: [],
      spawnPoints: { hospitals: MAP.SERVICES.hospitals, policeStations: MAP.SERVICES.policeStations, shops: [], parking: [], vendors: [], cricket: [], boats: [], rail: [] },
      landmark: (id) => MAP.LANDMARKS.find((l) => l.id === id) || null,
      // Defaults derived from the map alone. WORLD may replace these with richer versions,
      // but must return the same answers on roads and footpaths.
      surface(x, z) {
        const r = roadnet.surface(x, z);
        if (r) return r;
        if (!MAP.isLand(x, z)) return 'water';
        const zone = MAP.zoneAt(x, z);
        return zone ? zone.surface : 'block';
      },
      groundY(x, z) {
        const s = G.world.surface(x, z);
        return s === 'road' ? 0 : s === 'water' ? -2 : s === 'sand' ? 0.05 : KERB_H;
      },
    },

    mission: { id: null, stage: 0, objective: '', timer: 0, state: {} },
    stats: {},
    systems: {},
    errors: [],
    debugCam: params.cam ? { ...params.cam } : null,
  };
  return G;
}

// Advances the game clock and weather one fixed step. Called by the loop (core).
export function advanceEnvironment(G, dt) {
  const T = G.time, W = G.weather, cal = G.calendar;
  if (T.scale > 0) {
    const was = T.hours;
    T.hours += dt * GAME_HOURS_PER_SECOND * T.scale;
    if (was < 24 && T.hours >= 24) { // midnight: the date moves on
      const season = cal.season;
      cal.advance(); G.events.emit('calendar:day', { date: cal.date.key, season: cal.season });
      if (cal.live && cal.season !== season) G.ui?.toast?.({ monsoon: 'The monsoon has reached Bombay', october: 'The rains are over. October heat', winter: 'Winter: cool nights and morning mist', summer: 'Summer: hard light and dust' }[cal.season]);
    }
    if (T.hours >= DAY_END) T.hours -= DAY_END - DAY_START;
    T.clock = T.hours % 24;
    T.solar = cal.solar(T.hours);
    T.night = nightFactor(T.solar);
    const phase = phaseOf(T.solar);
    if (phase !== T.phase) { T.phase = phase; G.events.emit('time:phase', { phase }); }
  }
  if (!W.pinned && T.scale > 0) {
    // Seeded weather: each spell of the day has its kind from the date's odds (core/season.js).
    const slot = Math.floor(T.clock / SLOT_HOURS);
    if (slot !== W._slot) {
      const next = (slot + 1) * SLOT_HOURS;
      if (W._slot !== undefined) setWeather(G, cal.plan(cal.doy, T.clock)); // a scene keeps the weather it opened with until the first change
      W._next = next >= 24 ? cal.plan((cal.doy + DATES_PER_DAY) % 365, 0) : cal.plan(cal.doy, next);
      W._slot = slot;
    }
  }
  const tgt = WEATHER_TARGET[W.kind];
  const k = T.scale > 0 ? dt * (cal.live ? 0.5 : 1) : 0; // in a season showers build and ease more slowly
  if (cal.live) { // cloud gathers through the second half of a dry spell when the next one is wet
    let ct = cloudFor(cal, W.kind);
    if (!W.pinned && (W._next === 'rain' || W._next === 'storm') && (T.clock / SLOT_HOURS) % 1 > 0.45) ct = Math.max(ct, 0.85);
    W.cloud += Math.sign(ct - W.cloud) * Math.min(Math.abs(ct - W.cloud), k / 18);
  }
  W.rain += Math.sign(tgt.rain - W.rain) * Math.min(Math.abs(tgt.rain - W.rain), k / (W.rain > 0.6 ? 45 : 15)); // past ordinary rain a storm builds, and blows itself out, slowly
  W.severe = severity(W.rain);
  if (T.scale > 0) W.flood = Math.min(1, Math.max(0, W.flood + dt * (W.severe > 0.2 ? W.severe / FLOOD_RISE : -(W.rain > 0.3 ? 0.4 : 1) / FLOOD_DRAIN)));
  W.haze += Math.sign(tgt.haze - W.haze) * Math.min(Math.abs(tgt.haze - W.haze), k / 30);
  W.wind += Math.sign(tgt.wind - W.wind) * Math.min(Math.abs(tgt.wind - W.wind), k / 20);
  const wetTarget = Math.min(1, W.rain * 1.8);
  W.wetness += wetTarget > W.wetness ? Math.min(wetTarget - W.wetness, k / 20) : -Math.min(W.wetness - wetTarget, k / (cal.live ? 50 + 45 * cal.at.cloud : 90)); // roads stay wet longer under cloud
}

export function setWeather(G, kind, instant = false) {
  if (!WEATHER_TARGET[kind] || kind === G.weather.kind && !instant) return;
  G.weather.kind = kind;
  if (instant) {
    const t = WEATHER_TARGET[kind];
    Object.assign(G.weather, { rain: t.rain, haze: t.haze, wind: t.wind, wetness: t.rain > 0 ? 1 : 0, cloud: cloudFor(G.calendar, kind), severe: severity(t.rain) });
  }
  G.events.emit('weather:changed', { kind });
}

export function setTime(G, hours) {
  let h = hours;
  if (h < 5.0001) h += 24;
  G.time.hours = Math.min(DAY_END - 0.001, Math.max(DAY_START, h));
  G.time.clock = G.time.hours % 24;
  G.time.solar = G.calendar.solar(G.time.hours);
  G.time.night = nightFactor(G.time.solar);
  G.time.phase = phaseOf(G.time.solar);
  G.weather._slot = undefined; // look the plan up again for the new hour
  G.events.emit('time:phase', { phase: G.time.phase });
}

// Puts the calendar on a date ('MM-DD' or day of the year): saves, and the harness.
export function setDate(G, date) {
  if (!G.calendar.setDate(date)) return false;
  setTime(G, G.time.hours);
  G.weather.cloud = cloudFor(G.calendar, G.weather.kind);
  return true;
}

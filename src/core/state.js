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

export const STEP = 1 / 60;
export const GAME_HOURS_PER_SECOND = 1 / 60; // one game minute per real second

const WEATHER_TARGET = {
  clear: { rain: 0, haze: 0.15, wind: 0.2 },
  haze: { rain: 0, haze: 0.6, wind: 0.15 },
  rain: { rain: 0.6, haze: 0.5, wind: 0.5 },
  storm: { rain: 1, haze: 0.7, wind: 1 },
};

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// 0 at golden hour, 1 in full night, easing back a little before dawn.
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

  const G = {
    params,
    rng: createRng(params.seed),
    events: createEvents(),
    input: createInput(canvas),
    canvas,
    scene,
    camera,

    time: {
      t: 0, dt: STEP, frame: 0, step: 0,
      hours: params.time,                 // 5 .. 29, continuous through midnight (24..29 = 00:00..05:00)
      clock: params.time % 24,            // 0 .. 24 for display
      scale: params.freeze ? 0 : 1,
      night: nightFactor(params.time),
      phase: phaseOf(params.time),
      paused: false,
    },
    weather: {
      kind: params.weather,
      rain: wt.rain, haze: wt.haze, wind: wt.wind,
      wetness: wt.rain > 0 ? 1 : 0,       // seeded rain scenes start already wet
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
  const T = G.time, W = G.weather;
  if (T.scale > 0) {
    T.hours += dt * GAME_HOURS_PER_SECOND * T.scale;
    if (T.hours >= DAY_END) T.hours -= DAY_END - DAY_START;
    T.clock = T.hours % 24;
    T.night = nightFactor(T.hours);
    const phase = phaseOf(T.hours);
    if (phase !== T.phase) { T.phase = phase; G.events.emit('time:phase', { phase }); }
  }
  if (!W.pinned && T.scale > 0) {
    // Seeded weather drift: reconsider every ~3 real minutes.
    W._next = W._next ?? 120 + G.rng.stream('weather').range(0, 120);
    if (T.t >= W._next) {
      const r = G.rng.stream('weather');
      W._next = T.t + r.range(120, 240);
      setWeather(G, r.pick(['clear', 'haze', 'haze', 'rain', 'rain', 'storm']));
    }
  }
  const tgt = WEATHER_TARGET[W.kind];
  const k = T.scale > 0 ? dt : 0;
  W.rain += Math.sign(tgt.rain - W.rain) * Math.min(Math.abs(tgt.rain - W.rain), k / 15);
  W.haze += Math.sign(tgt.haze - W.haze) * Math.min(Math.abs(tgt.haze - W.haze), k / 30);
  W.wind += Math.sign(tgt.wind - W.wind) * Math.min(Math.abs(tgt.wind - W.wind), k / 20);
  const wetTarget = Math.min(1, W.rain * 1.8);
  W.wetness += wetTarget > W.wetness ? Math.min(wetTarget - W.wetness, k / 20) : -Math.min(W.wetness - wetTarget, k / 90);
}

export function setWeather(G, kind, instant = false) {
  if (!WEATHER_TARGET[kind] || kind === G.weather.kind && !instant) return;
  G.weather.kind = kind;
  if (instant) {
    const t = WEATHER_TARGET[kind];
    Object.assign(G.weather, { rain: t.rain, haze: t.haze, wind: t.wind, wetness: t.rain > 0 ? 1 : 0 });
  }
  G.events.emit('weather:changed', { kind });
}

export function setTime(G, hours) {
  let h = hours;
  if (h < 5.0001) h += 24;
  G.time.hours = Math.min(DAY_END - 0.001, Math.max(DAY_START, h));
  G.time.clock = G.time.hours % 24;
  G.time.night = nightFactor(G.time.hours);
  G.time.phase = phaseOf(G.time.hours);
  G.events.emit('time:phase', { phase: G.time.phase });
}

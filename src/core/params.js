// Seeded URL scheme: ?seed=&pos=&time=&weather= plus the extras in ARCHITECTURE.md section 7.
import { PLACES } from '../world/mapdata.js';
import { parseDate, plannedWeather, SEASON_DATES, FIRST_DATE } from './season.js';

export const WEATHERS = ['clear', 'haze', 'rain', 'storm'];
export const DAY_START = 5, DAY_END = 29; // a full day: 05:00 → 05:00 next day (hours 24..29 are 00:00..05:00)

const num = (v, d) => (v === null || v === '' || isNaN(+v) ? d : +v);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function parseTime(v, d = 18.25) {
  if (v === null || v === undefined || v === '') return d;
  let h;
  const m = /^(\d{1,2}):(\d{2})$/.exec(v);
  if (m) h = +m[1] + +m[2] / 60; else h = +v;
  if (isNaN(h)) return d;
  if (h < 5.0001) h += 24; // 00:00–05:00 belong to the same night
  return clamp(h, DAY_START, DAY_END - 0.001);
}

export function parsePos(v) {
  const fallback = PLACES['marine-drive'];
  if (!v) return { ...fallback, place: 'marine-drive' };
  if (PLACES[v]) return { ...PLACES[v], place: v };
  const p = v.split(',').map(Number);
  if (p.length >= 2 && p.every((n) => !isNaN(n))) return { x: p[0], z: p[1], heading: p[2] || 0, place: null };
  return { ...fallback, place: 'marine-drive' };
}

export function parseParams(search) {
  const q = new URLSearchParams(search);
  const pos = parsePos(q.get('pos') || (q.get('veh') ? 'marine-drive' : 'promenade')); // on foot you start on the promenade, in a vehicle in a lane
  const cam = q.get('cam') ? q.get('cam').split(',').map(Number) : null;
  const given = WEATHERS.includes(q.get('weather')) ? q.get('weather') : null;
  // Seasons: `season=` or `date=MM-DD` asks for one; a plain new game starts in the first week of the
  // rains. A scene URL with only `time=` or `weather=` keeps the classic, seasonless look, held still.
  const seed = Math.floor(num(q.get('seed'), 1947)) >>> 0, time = parseTime(q.get('time'));
  const asked = parseDate(q.get('date')) !== null ? q.get('date') : SEASON_DATES[q.get('season')] || null;
  const opening = !asked && !given && !q.get('time'), live = !!asked || opening, date = asked || FIRST_DATE;
  const weather = given || (asked ? plannedWeather(seed, parseDate(date), time) : 'haze');
  return {
    seed,
    pos: { x: pos.x, z: pos.z, heading: (pos.heading * Math.PI) / 180, place: pos.place },
    time,
    weather, date, live, opening,
    veh: q.get('veh') || null,
    cam: cam && cam.length >= 5 && cam.every((n) => !isNaN(n))
      ? { x: cam[0], y: cam[1], z: cam[2], yaw: (cam[3] * Math.PI) / 180, pitch: (cam[4] * Math.PI) / 180, fov: cam[5] || 55 }
      : null,
    view: { far: 1, close: 2, fp: 3 }[q.get('cam')] ?? 0, // cam=fp: start in first person
    freeze: q.get('freeze') === '1',
    flood: clamp(num(q.get('flood'), 0), 0, 1), // how far the low spots are already under water
    drift: q.get('drift') === '1' || (live && !given), // the weather changes by itself
    traffic: clamp(num(q.get('traffic'), 1), 0, 1),
    peds: clamp(num(q.get('peds'), 1), 0, 1),
    wanted: clamp(Math.floor(num(q.get('wanted'), 0)), 0, 5),
    mission: q.get('mission') || null,
    hud: q.get('hud') !== '0',
    q: ['low', 'med', 'high'].includes(q.get('q')) ? q.get('q') : 'high',
    manual: q.get('manual') === '1',
    mute: q.get('mute') === '1',
    nosave: q.get('nosave') === '1',
    debug: q.get('debug') === '1',
  };
}

// The canonical URL query for a scene — used by the pause menu and the harness.
export function toQuery(p) {
  const q = new URLSearchParams();
  q.set('seed', p.seed);
  q.set('pos', p.pos.place || `${p.pos.x.toFixed(1)},${p.pos.z.toFixed(1)},${Math.round((p.pos.heading * 180) / Math.PI)}`);
  q.set('time', (+p.time).toFixed(2));
  q.set('weather', p.weather);
  if (p.date) q.set('date', p.date);
  if (p.drift) q.set('drift', '1');
  return q.toString();
}

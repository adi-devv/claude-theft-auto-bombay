// The calendar, Bombay's seasons and the seeded weather plan. No three.js, no state of the
// scene: everything here is a pure function of the date, the hour and the seed, except the
// small `createCalendar` object that G.calendar points at.
//
// A calendar that is not `live` is the classic look of every scene URL written before there were
// seasons (`time=` or an explicit `weather=` with no `season=` or `date=`): solar time equals clock
// time and every seasonal term is zero.

const MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const SEASON_NAMES = { summer: 'Summer', monsoon: 'Monsoon', october: 'October heat', winter: 'Winter' };
export const SEASON_DATES = { summer: '04-20', monsoon: '07-10', winter: '12-25' };
export const FIRST_DATE = '06-10'; // a new game: the first week of the rains
// Dates that pass at each midnight. 15 makes a month two game days, so all three seasons come
// round in about seven hours of play at 24 real minutes to the day.
export const DATES_PER_DAY = 15;
export const SLOT_HOURS = 1.5; // the weather is drawn for spells of this many game hours

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

export function parseDate(s) { // 'MM-DD' → day of the year 0..364, or null
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(s || ''); if (!m) return null;
  const mo = +m[1] - 1, d = +m[2]; if (mo < 0 || mo > 11 || d < 1 || d > MDAYS[mo]) return null;
  let n = d - 1; for (let i = 0; i < mo; i++) n += MDAYS[i]; return n;
}
export function dateOf(doy) {
  let n = ((Math.round(doy) % 365) + 365) % 365, mo = 0; while (n >= MDAYS[mo]) n -= MDAYS[mo++];
  return { month: mo + 1, day: n + 1, text: `${n + 1} ${MONTHS[mo]}`, key: `${String(mo + 1).padStart(2, '0')}-${String(n + 1).padStart(2, '0')}` };
}
export function seasonOf(doy) { const m = dateOf(doy).month; return m >= 3 && m <= 5 ? 'summer' : m >= 6 && m <= 9 ? 'monsoon' : m === 10 ? 'october' : 'winter'; }

// date, sunrise, sunset, noon elevation, sunrise bearing, dust, standing cloud, morning mist, golden light, foliage (−1 parched .. 1 lush), swell, stars
const YEAR = [
  ['01-15', 7.20, 18.25, 52, 113, 0.10, 0.00, 1.00, 1.0, 0.05, 0.0, 1.0],
  ['02-20', 6.95, 18.65, 61, 104, 0.25, 0.00, 0.55, 0.7, -0.25, 0.0, 0.7],
  ['03-15', 6.45, 18.95, 72, 96, 0.60, 0.00, 0.10, 0.2, -0.60, 0.1, 0.2],
  ['04-20', 6.17, 19.17, 82, 84, 0.85, 0.05, 0.00, 0.0, -0.85, 0.2, 0.1],
  ['05-25', 6.02, 19.25, 86, 77, 0.80, 0.20, 0.00, 0.0, -0.80, 0.4, 0.0],
  ['06-08', 6.02, 19.28, 86, 76, 0.15, 0.55, 0.00, 0.0, 0.10, 0.8, 0.0],
  ['07-10', 6.12, 19.30, 84, 77, 0.00, 0.75, 0.00, 0.0, 0.90, 1.0, 0.0],
  ['08-31', 6.38, 18.87, 78, 86, 0.00, 0.65, 0.00, 0.0, 1.00, 0.9, 0.0],
  ['09-28', 6.45, 18.50, 69, 96, 0.05, 0.40, 0.05, 0.2, 0.85, 0.5, 0.1],
  ['10-15', 6.55, 18.25, 62, 102, 0.45, 0.10, 0.20, 0.4, 0.50, 0.2, 0.2],
  ['11-12', 6.85, 18.05, 54, 110, 0.20, 0.00, 0.80, 0.9, 0.30, 0.0, 0.9],
  ['12-25', 7.17, 18.08, 50, 115, 0.08, 0.00, 1.00, 1.0, 0.15, 0.0, 1.0],
].map(([d, ...v]) => [parseDate(d), v]);
const FIELDS = ['rise', 'set', 'elMax', 'az', 'dust', 'cloud', 'mist', 'gold', 'green', 'swell', 'stars'];
const CLASSIC = { rise: 6.25, set: 18.75, elMax: 66, az: 96, dust: 0, cloud: 0, mist: 0, gold: 0, green: 0, swell: 0, stars: 0 };

export function yearAt(doy, out = {}) {
  let i = YEAR.length - 1; while (i >= 0 && YEAR[i][0] > doy) i--;
  const a = YEAR[(i + YEAR.length) % YEAR.length], b = YEAR[(i + 1) % YEAR.length];
  const t = (((doy - a[0]) + 365) % 365) / (((b[0] - a[0]) + 365) % 365);
  FIELDS.forEach((f, k) => { out[f] = lerp(a[1][k], b[1][k], t); });
  return out;
}

// Clock hours (5..29) → the hour of the classic day (sunrise 6:15, sunset 18:45) with the sun in the
// same place. Sky colours, lamps, windows and `night` are all keyed to that hour.
export function solarHour(h, rise, set) {
  if (h >= rise && h <= set) return 6.25 + ((h - rise) / (set - rise)) * 12.5;
  const n = h < rise ? h + 24 : h, s = 18.75 + ((n - set) / (rise + 24 - set)) * 11.5;
  return s >= 29 ? s - 24 : s;
}

// Chance of each kind of weather in one spell.
export function weatherOdds(doy, hour) {
  const s = seasonOf(doy);
  if (s === 'monsoon') { // eases in during June and out during September; every fourth spell is usually a dry gap
    const edge = doy < 176 || doy > 243, k = (edge ? 0.75 : 1) * (Math.round(hour / SLOT_HOURS) % 4 === 3 ? 0.25 : 1.2), rain = 0.36 * k, storm = 0.14 * k, clear = edge ? 0.2 : 0.08;
    return { clear, haze: 1 - clear - rain - storm, rain, storm };
  }
  if (s === 'october') return { clear: 0.45, haze: 0.48, rain: 0.05, storm: 0.02 };
  if (s === 'winter') return { clear: 0.86, haze: 0.135, rain: 0.005, storm: 0 };
  const pre = doy >= 139 && hour >= 15 && hour < 23 ? 0.22 : 0; // pre-monsoon thunderheads, late in May, late in the day
  return { clear: 0.74 - pre * 0.5, haze: 0.255 - pre * 0.5, rain: 0.005, storm: pre };
}

function roll(seed, doy, slot) { // one number in 0..1 from (seed, date, spell)
  let a = (Math.imul(seed ^ 0x9e3779b9, 0x9e3779b1) ^ Math.imul(doy + 1, 0x85ebca6b) ^ Math.imul(slot + 1, 0xc2b2ae35)) >>> 0;
  a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
  return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
}
export function plannedWeather(seed, doy, hour) {
  const clock = ((hour % 24) + 24) % 24, slot = Math.floor(clock / SLOT_HOURS), o = weatherOdds(doy, slot * SLOT_HOURS);
  let r = roll(seed, doy, slot);
  for (const k of ['storm', 'rain', 'haze']) { if (r < o[k]) return k; r -= o[k]; }
  return 'clear';
}

export function createCalendar(params) {
  const first = parseDate(FIRST_DATE);
  const cal = {
    live: !!params.live, seed: params.seed, doy: 0, date: null, season: null, name: '', at: { ...CLASSIC },
    setDate(d) { // 'MM-DD' or a day of the year
      const n = typeof d === 'string' ? parseDate(d) : d; if (n === null || !Number.isFinite(n)) return false;
      cal.doy = ((Math.round(n) % 365) + 365) % 365; cal.date = dateOf(cal.doy); cal.season = seasonOf(cal.doy); cal.name = SEASON_NAMES[cal.season];
      if (cal.live) yearAt(cal.doy, cal.at);
      return true;
    },
    advance() { cal.setDate(cal.doy + DATES_PER_DAY); },
    solar: (h) => (cal.live ? solarHour(h, cal.at.rise, cal.at.set) : h),
    // Elevation of the sun in degrees at a solar hour.
    sunEl: (s) => (s < 6.25 ? (s - 6.25) * 13 : s > 18.75 ? (18.75 - s) * 13 : cal.at.elMax * Math.max(0, Math.sin((Math.PI * (s - 6.25)) / 12.5)) ** 1.2),
    // The very first evening is dry until half past seven, then the rain comes in off the sea.
    plan(doy, hour) {
      const h = hour % 24;
      if (params.opening && doy === first && h >= 16.5 && h < 21) return h < 19.5 ? 'haze' : 'rain';
      return plannedWeather(cal.seed, doy, h);
    },
    // Share of spells with rain over a span of dates: what the harness measures.
    rainShare(from, to) {
      const a = parseDate(from), n = (parseDate(to) - a + 365) % 365 + 1, per = 24 / SLOT_HOURS; let wet = 0;
      for (let i = 0; i < n; i++) for (let s = 0; s < per; s++) { const k = plannedWeather(cal.seed, (a + i) % 365, s * SLOT_HOURS); if (k === 'rain' || k === 'storm') wet++; }
      return wet / (n * per);
    },
    // Low mist: thickest at sunrise, burnt off about three hours later.
    mist: (s) => cal.at.mist * (s < 12 ? 1 - smooth(6.9, 9.6, s) : smooth(26.5, 28.8, s)),
  };
  cal.setDate(params.date);
  return cal;
}

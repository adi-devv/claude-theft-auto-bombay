// What each vehicle type sounds like: engines, horns, starters. Pure data, a fallback that works out
// a sound for a type it has never heard of from its spec, and the function that turns a firing
// pattern into a waveform. The voices themselves are in vehicle.js. Owner: PLAY.
//
// An engine is a train of exhaust pulses (one waveform holding `amps.length` firings) pushed through
// a fixed body: the pulses follow the revs, the resonances do not. That is what tells a big engine
// from a small one at the same pitch.
//   f        firing frequency in Hz at idle and flat out
//   amps     strength of each firing in the cycle: uneven = lumpy; skew: how far they stray in time
//   tau      length of a pulse as a share of the firing interval (short = hard and bright)
//   form     body resonances [Hz, Q, gain]; cut: low-pass at idle and flat out; hp: thinness
//   drive    distortion, throttle shut and open
//   hiss     breath and rattle that beats with the firing [Hz, Q, gain]; clack: diesel knock or tappets
//   whine    [wave, Hz idle, Hz flat out, gain, how much of it needs load]: turbo, belt, motors
//   deep     [order, gain]: a plain low note under it all, at that share of the firing rate: the weight of a big engine
//   twin     how much of a second bank of cylinders runs beside the first, never quite in step
//   idle     loudness at tick-over against flat out; gain: evens the types out (measured)
//   crackle  pops when the throttle is shut; blow: a turbo sighing as it is
//   putter   the engine is the older two-stroke of vehicle.js instead, and f to clack are not heard
//   squeal   brake squeal [Hz, gain]; start: starter sound; body: how the doors and panels sound
const E = {
  auto: { f: [19, 96], amps: [1, 0.35, 0.8, 0.12, 0.95, 0.55, 0.25], skew: 0.1, tau: 0.09, form: [[640, 2.2, 1.0], [1750, 2.4, 0.9]], cut: [1500, 3000], hp: 190, drive: [0.5, 1.1], hiss: [2700, 0.8, 0.5], clack: [3300, 3, 0.8], idle: 1.6, gain: 0.800, start: 'kick', body: 'none', putter: { idle: 26, max: 92, sub: 0.5, thump: 0.85, cut: 900, noise: 0.10, gain: 0.5 } },
  scooter: { f: [36, 158], amps: [1, 0.82], skew: 0.02, tau: 0.1, form: [[900, 2.6, 0.9], [2500, 3, 0.8]], cut: [1700, 3600], hp: 230, drive: [0.4, 0.9], hiss: [3600, 1, 0.22], clack: [4200, 3, 0.4], whine: ['triangle', 420, 1500, 0.05, 0.4], idle: 1.43, gain: 0.868, start: 'button', body: 'none' },
  bike: { f: [7.6, 46], amps: [1, 0.86, 0.95], skew: 0.05, tau: 0.13, form: [[95, 1.6, 1.5], [330, 1.8, 0.7]], cut: [420, 1700], hp: 38, drive: [0.7, 1.4], hiss: [900, 0.8, 0.16], clack: [2100, 4, 0.16], idle: 2.15, gain: 0.391, start: 'kick', body: 'none', crackle: 0.25 },
  taxi: { f: [22, 118], amps: [1, 0.86, 0.95, 0.88], skew: 0.018, tau: 0.26, form: [[210, 1.2, 1.0], [620, 1.8, 0.5]], cut: [420, 1300], hp: 42, drive: [0.35, 0.8], hiss: [1300, 0.7, 0.16], clack: [2300, 3, 0.13], whine: ['triangle', 260, 1150, 0.012, 0.2], deep: [1, 0.5], twin: 0.35, idle: 1.50, gain: 0.384, squeal: [2350, 0.11], start: 'oldpetrol', body: 'tin' },
  hatch: { f: [23, 134], amps: [1, 0.9, 0.95, 0.91], skew: 0.01, tau: 0.25, form: [[270, 1.3, 0.9], [820, 1.8, 0.5]], cut: [520, 1750], hp: 48, drive: [0.3, 0.7], hiss: [1700, 0.7, 0.11], clack: [2600, 3, 0.05], deep: [1, 0.35], twin: 0.35, idle: 1.70, gain: 0.432, start: 'petrol', body: 'light' },
  sedan: { f: [21, 124], amps: [1, 0.95, 0.98, 0.94], skew: 0.006, tau: 0.32, form: [[135, 1.2, 1.1], [390, 1.4, 0.5]], cut: [340, 1150], hp: 32, drive: [0.28, 0.65], hiss: [1000, 0.6, 0.08], clack: [2200, 3, 0.02], deep: [1, 0.5], twin: 0.4, idle: 1.30, gain: 0.290, start: 'petrol', body: 'solid' },
  sedan2: { f: [26, 190], amps: [1, 0.9, 0.98, 0.89, 0.99, 0.91], skew: 0.005, tau: 0.34, form: [[105, 1.2, 1.2], [300, 1.4, 0.5]], cut: [385, 1050], hp: 28, drive: [0.3, 0.7], hiss: [800, 0.6, 0.06], clack: [2000, 3, 0.01], whine: ['sine', 700, 2200, 0.007, 0.9], deep: [0.5, 0.45], twin: 0.45, idle: 0.95, gain: 0.393, start: 'petrol', body: 'heavy' },
  sedan3: { f: [21, 116], amps: [1, 0.84, 0.94, 0.87], skew: 0.022, tau: 0.25, form: [[185, 1.3, 1.0], [480, 1.7, 0.6]], cut: [400, 1200], hp: 40, drive: [0.4, 0.85], hiss: [1200, 0.7, 0.15], clack: [2300, 3, 0.1], deep: [1, 0.45], twin: 0.3, idle: 1.50, gain: 0.379, start: 'oldpetrol', body: 'tin' },
  suv: { f: [18, 92], amps: [1, 0.86, 0.94, 0.84], skew: 0.018, tau: 0.2, form: [[88, 1.2, 1.4], [250, 1.4, 0.7]], cut: [300, 850], hp: 26, drive: [0.55, 1.0], hiss: [1100, 0.8, 0.2], clack: [1600, 3, 0.2], whine: ['sine', 1200, 2800, 0.01, 0.95], deep: [1, 0.55], twin: 0.35, idle: 1.10, gain: 0.275, start: 'diesel', body: 'heavy' },
  police: { f: [19, 101], amps: [1, 0.86, 0.94, 0.82], skew: 0.018, tau: 0.19, form: [[108, 1.2, 1.3], [310, 1.5, 0.8]], cut: [360, 1000], hp: 28, drive: [0.6, 1.1], hiss: [1250, 0.8, 0.2], clack: [1700, 3, 0.22], whine: ['sine', 1300, 3000, 0.011, 0.95], deep: [1, 0.5], twin: 0.35, idle: 1.10, gain: 0.303, start: 'diesel', body: 'heavy' },
  van: { f: [17, 84], amps: [1, 0.82, 0.92, 0.84], skew: 0.025, tau: 0.19, form: [[140, 1.3, 1.1], [430, 1.7, 0.7]], cut: [380, 980], hp: 36, drive: [0.6, 1.05], hiss: [1500, 0.8, 0.26], clack: [2000, 3, 0.28], deep: [1, 0.45], twin: 0.3, idle: 1.30, gain: 0.390, squeal: [2050, 0.06], start: 'diesel', body: 'tin' },
  bus: { f: [14, 62], amps: [1, 0.84, 0.93, 0.8, 0.96, 0.86], skew: 0.03, tau: 0.24, form: [[62, 1.3, 1.9], [150, 1.4, 0.9]], cut: [175, 480], hp: 24, drive: [0.7, 1.2], hiss: [580, 0.8, 0.2], clack: [880, 3, 0.16], whine: ['sine', 700, 1900, 0.028, 1], idle: 1.8, gain: 0.188, squeal: [1650, 0.18], start: 'bus', body: 'bus', air: true },
  sports: { f: [42, 380], amps: [1, 0.84, 0.97, 0.8, 1, 0.86, 0.95, 0.82], skew: 0.008, tau: 0.21, form: [[170, 1.1, 1.3], [760, 1.4, 0.8]], cut: [600, 4200], hp: 32, drive: [0.55, 1.5], hiss: [2400, 0.7, 0.09], clack: [3400, 3, 0.03], deep: [0.5, 1.2], twin: 0.5, idle: 0.80, gain: 0.424, start: 'sport', body: 'solid', crackle: 0.6 },
  sports2: { f: [31, 292], amps: [1, 0.72, 0.98, 0.62, 0.92, 1, 0.68, 0.84], skew: 0.03, tau: 0.22, form: [[118, 1.1, 1.5], [520, 1.4, 0.8]], cut: [480, 2500], hp: 27, drive: [0.65, 1.6], hiss: [1500, 0.7, 0.08], clack: [2400, 3, 0.03], deep: [0.5, 1.3], twin: 0.5, idle: 0.80, gain: 0.403, start: 'sport', body: 'heavy', crackle: 0.6 },
  sports3: { f: [27, 214], amps: [1, 0.88, 0.95, 0.84], skew: 0.014, tau: 0.19, form: [[260, 1.2, 1.1], [880, 1.6, 0.8]], cut: [600, 2900], hp: 42, drive: [0.5, 1.3], hiss: [2100, 0.7, 0.12], clack: [3000, 3, 0.07], deep: [1, 0.5], twin: 0.4, idle: 1.30, gain: 0.324, start: 'sport', body: 'light', crackle: 0.45 },
  // Afloat: an outboard gargling through its own wash; two big slow diesels that beat against each other.
  boat: { f: [30, 172], amps: [1, 0.5, 0.85, 0.6], skew: 0.08, tau: 0.17, form: [[310, 1.8, 1.1], [880, 2, 0.6]], cut: [560, 1900], hp: 70, drive: [0.6, 1.2], hiss: [700, 0.6, 0.75], clack: [2300, 3, 0.1], idle: 1.61, gain: 0.467, start: 'boat', body: 'none', wash: 1 },
  yacht: { f: [15, 47], amps: [1, 0.96, 0.55, 0.92, 1, 0.5], skew: 0.05, tau: 0.3, form: [[52, 1.3, 2.0], [120, 1.4, 0.9]], cut: [170, 380], hp: 22, drive: [0.6, 1.0], hiss: [380, 0.7, 0.3], clack: [700, 3, 0.05], whine: ['sine', 210, 520, 0.03, 0.2], idle: 1.43, gain: 0.246, start: 'bus', body: 'none', wash: 1.4 },
  // Classes that are nobody's type id yet: voiceFor() hands them to newcomers.
  ultra: { f: [48, 450], amps: [1, 0.8, 0.96, 0.84, 1, 0.78, 0.98, 0.82, 0.95, 0.86], skew: 0.006, tau: 0.19, form: [[190, 1.1, 1.4], [980, 1.3, 1.0]], cut: [740, 6000], hp: 30, drive: [0.6, 1.8], hiss: [3000, 0.7, 0.1], clack: [4000, 3, 0.03], whine: ['sine', 1900, 5200, 0.012, 0.8], deep: [0.5, 1.5], twin: 0.55, idle: 0.78, gain: 0.406, start: 'sport', body: 'solid', crackle: 0.7, blow: 0.6 },
  superbike: { f: [42, 420], amps: [1, 0.92, 0.97, 0.9], skew: 0.01, tau: 0.11, form: [[760, 2, 1.0], [2300, 2, 0.9]], cut: [1100, 6000], hp: 150, drive: [0.5, 1.6], hiss: [3300, 0.8, 0.16], clack: [3900, 3, 0.16], idle: 1.86, gain: 0.398, start: 'button', body: 'none', crackle: 0.5 },
  truck: { f: [16, 74], amps: [1, 0.76, 0.92, 0.72, 0.95, 0.8], skew: 0.04, tau: 0.16, form: [[78, 1.3, 1.8], [210, 1.4, 0.9]], cut: [260, 520], hp: 26, drive: [0.8, 1.4], hiss: [800, 0.8, 0.24], clack: [1150, 3, 0.26], whine: ['sine', 1100, 3000, 0.05, 1], idle: 1.50, gain: 0.265, squeal: [1850, 0.13], start: 'bus', body: 'bus', air: true },
  electric: { f: [40, 420], amps: [1, 1], skew: 0, tau: 0.5, form: [[300, 1.2, 0.3], [1100, 2, 0.2]], cut: [240, 1400], hp: 60, drive: [0.12, 0.25], hiss: [1300, 0.6, 0.12], clack: [2000, 3, 0], whine: ['triangle', 180, 2600, 0.16, 0.3], idle: 0.91, gain: 0.616, start: 'button', body: 'solid' },
};

// Horns: f = notes, bp = [Hz, Q, share] of the trumpet, lp = dullness, a/r = attack and release.
// pat: [on, off, on, off...] seconds, for a bulb that has to be squeezed again; bend: how the note sags.
const H = {
  auto: { f: [415, 622], share: [1, 0.92], wave: 'square', bp: [1000, 1, 0], lp: 10000, a: 0.012, r: 0.05, g: 0.1, hold: 0.16 }, // the two flat notes of rounds 1 to 5
  taxi: { f: [523], wave: 'square', bp: [1600, 3, 0.7], lp: 4200, a: 0.008, r: 0.03, g: 0.17 },
  hatch: { f: [466, 587], wave: 'sawtooth', bp: [1400, 1.2, 0.35], lp: 3600, a: 0.01, r: 0.05, g: 0.15 },
  sedan: { f: [392, 494], wave: 'sawtooth', bp: [1100, 1, 0.3], lp: 3000, a: 0.012, r: 0.06, g: 0.17 },
  sedan2: { f: [349, 440, 523], wave: 'sawtooth', bp: [900, 1, 0.3], lp: 2600, a: 0.015, r: 0.07, g: 0.14 },
  sedan3: { f: [440, 523], wave: 'square', bp: [1500, 2, 0.4], lp: 3200, a: 0.01, r: 0.04, g: 0.13 },
  suv: { f: [233, 294], wave: 'sawtooth', bp: [700, 1, 0.3], lp: 2200, a: 0.018, r: 0.08, g: 0.22 },
  police: { f: [262, 330], wave: 'sawtooth', bp: [800, 1, 0.3], lp: 2400, a: 0.015, r: 0.07, g: 0.2 },
  van: { f: [330, 392], wave: 'sawtooth', bp: [1000, 1.6, 0.4], lp: 2600, a: 0.012, r: 0.05, g: 0.17 },
  bus: { f: [147, 185, 220], wave: 'sawtooth', bp: [520, 0.9, 0.35], lp: 1900, a: 0.05, r: 0.2, g: 0.27 },
  bike: { f: [698], wave: 'square', bp: [2100, 2, 0.4], lp: 4600, a: 0.006, r: 0.03, g: 0.13 },
  scooter: { f: [880], wave: 'square', bp: [2600, 2, 0.4], lp: 5200, a: 0.005, r: 0.025, g: 0.11 },
  sports: { f: [622, 784], wave: 'sawtooth', bp: [2300, 1.4, 0.5], lp: 6000, a: 0.004, r: 0.03, g: 0.14 },
  sports2: { f: [370, 494], wave: 'sawtooth', bp: [1700, 1.2, 0.45], lp: 5000, a: 0.006, r: 0.04, g: 0.16 },
  sports3: { f: [554, 659], wave: 'sawtooth', bp: [1900, 1.4, 0.4], lp: 5000, a: 0.005, r: 0.03, g: 0.14 },
  boat: { f: [370, 376], wave: 'triangle', bp: [740, 1.4, 0.6], lp: 1600, a: 0.04, r: 0.12, g: 0.32 },
  yacht: { f: [131, 165], wave: 'sawtooth', bp: [390, 0.9, 0.4], lp: 1100, a: 0.14, r: 0.4, g: 0.34 },
  ultra: { f: [659, 831], wave: 'sawtooth', bp: [2600, 1.4, 0.5], lp: 6500, a: 0.003, r: 0.025, g: 0.14 },
  superbike: { f: [740], wave: 'square', bp: [2300, 2, 0.4], lp: 5000, a: 0.005, r: 0.03, g: 0.13 },
  truck: { f: [165, 208, 247], wave: 'sawtooth', bp: [600, 0.9, 0.35], lp: 2100, a: 0.04, r: 0.16, g: 0.26 },
  electric: { f: [370, 466], wave: 'triangle', bp: [1000, 1, 0.4], lp: 2600, a: 0.02, r: 0.08, g: 0.24 },
};
export const ENGINES = E, HORNS = H;
// How loud each note of a horn is: the lowest leads, so a type is known by it.
export const hornShare = (h, i) => h.share?.[i] ?? [1, 0.62, 0.5][i] / Math.sqrt(h.f.length);

// The class of a type nobody wrote a sound for, read off its spec.
export function classOf(id, s) {
  if (E[id]) return id;
  if (!s) return 'sedan';
  const words = [id, s.name, s.kind, s.class, s.cls, ...(s.tags || [])].join(' ').toLowerCase();
  const m = s.mass || 1200, top = s.topSpeed || 40, pw = s.power || 60;
  if (s.water) return m > 8000 ? 'yacht' : 'boat';
  if (s.rail || s.electric || /\b(metro|train|tram|subway|electric)\b/.test(words)) return 'electric';
  if (s.twoWheeler || s.wheels === 2) return pw > 150 ? 'superbike' : pw > 60 || m > 210 ? 'bike' : 'scooter';
  if (s.wheels === 3) return 'auto';
  if (/police/.test(words)) return m > 1500 ? 'police' : 'sedan';
  if (m > 3200) return /\bbus|coach/.test(words) ? 'bus' : 'truck';
  if (/ultra|hyper|super/.test(words) || (m < 2100 && pw >= 200 && top >= 70)) return 'ultra';
  if (m < 2000 && pw >= 125 && top >= 55) return /sedan|saloon/.test(words) ? 'sedan2' : 'sports';
  if (/\bvan|tempo|pickup/.test(words)) return 'van';
  if (m > 1700) return 'suv';
  if (/taxi|\bcab\b/.test(words)) return 'taxi';
  return m < 1050 ? 'hatch' : 'sedan';
}

// The limousine is the executive saloon heard through a good deal more felt.
E.limo = { ...E.sedan2, f: [22, 150], cut: [260, 760], hiss: [700, 0.6, 0.04], gain: E.sedan2.gain * 0.9 };
H.limo = { ...H.sedan2, f: [311, 392, 466] };

// { id, cls, engine, horn } for any type. A newcomer takes its class's sound, moved a little by its
// top speed and its name, so two supercars are not twins.
const made = new Map();
export function voiceFor(id, spec) {
  const had = made.get(id);
  if (had && (had.exact || !spec || had.spec === spec)) return had;
  const cls = classOf(id, spec), e = E[cls], h = H[cls], exact = cls === id;
  let v;
  if (exact) v = { id, cls, exact, engine: { ...e, wave: cls }, horn: h };
  else {
    let n = 0; for (const c of String(id)) n = (n * 31 + c.charCodeAt(0)) % 997;
    const own = 0.95 + (n / 997) * 0.12, base = { ultra: 85, sports: 66 }[cls], k = own * (base && spec?.topSpeed ? Math.max(0.94, Math.min(1.14, 1 + (spec.topSpeed - base) * 0.004)) : 1);
    const amps = e.amps.map((a, i) => a * (0.93 + 0.14 * (((n >> i) % 7) / 6)));
    v = { id, cls, exact, spec, engine: { ...e, wave: `${cls}:${id}`, amps, f: [e.f[0] * own, e.f[1] * k], form: e.form.map(([f, q, g]) => [f * k, q, g]) }, horn: { ...h, f: h.f.map((f) => f * own) } };
  }
  made.set(id, v);
  return v;
}
export const hornFor = (id, spec) => { const c = classOf(id, spec); return c === 'sedan' ? 'horn_car' : `horn_${c}`; };

// The waveform of one engine cycle, worked out partial by partial: each firing is a sharp rise and a
// slow fall, placed and weighted as `amps` and `skew` say. One wave per type and context, kept.
export function engineWave(ctx, cache, p) {
  if (cache[p.wave]) return cache[p.wave];
  const n = p.amps.length, K = 900, re = new Float32Array(K + 1), im = new Float32Array(K + 1);
  const d = n / p.tau, a = n / (p.tau * 0.12); // 1 / decay and 1 / attack, in cycles
  for (let i = 0; i < n; i++) {
    const at = (i + p.skew * Math.sin(i * 2.4 + 1) * 2) / n, g = p.amps[i];
    for (let k = 1; k <= K; k++) {
      const w = 2 * Math.PI * k, m1 = d * d + w * w, m2 = a * a + w * w;
      const r = d / m1 - a / m2, q = -w / m1 + w / m2, c = Math.cos(w * at), s = -Math.sin(w * at);
      re[k] += g * (r * c - q * s); im[k] -= g * (r * s + q * c);
    }
  }
  return (cache[p.wave] = ctx.createPeriodicWave(re, im));
}

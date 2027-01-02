// The radio's instruments. Each note is worked out once into a buffer (plucked strings, reeds, flute,
// electric piano, brass, strings, drums) and then only played back, so a full band costs very little.
// Everything is computed here; nothing is a recording. Owner: PLAY.
import { makeStream } from '../core/rng.js';

const TAU = Math.PI * 2, { sin, exp, min, max, tanh, pow, abs, floor, random } = Math;
const hz = (m) => 440 * pow(2, (m - 69) / 12);

export function createInstruments(ctx) {
  const sr = ctx.sampleRate, R = makeStream(0x8a11), nz = () => R.next() * 2 - 1, made = new Map();
  const arr = (sec) => new Float32Array(floor(sec * sr));
  const fadeEnds = (d, a = 40) => { const n = min(d.length, floor(sr * 0.03)); for (let i = 0; i < a && i < d.length; i++) d[i] *= i / a; for (let i = 0; i < n; i++) d[d.length - 1 - i] *= i / n; return d; };
  const norm = (d, to = 0.9) => { let p = 0; for (const v of d) p = max(p, abs(v)); if (p > 0) for (let i = 0; i < d.length; i++) d[i] *= to / p; return d; };
  // Filters over a whole buffer.
  const lowp = (d, f) => { const k = 1 - exp(-TAU * min(f, sr * 0.45) / sr); let y = 0; for (let i = 0; i < d.length; i++) d[i] = y += (d[i] - y) * k; return d; };
  const highp = (d, f) => { const k = 1 - exp(-TAU * f / sr); let y = 0; for (let i = 0; i < d.length; i++) { y += (d[i] - y) * k; d[i] -= y; } return d; };
  const reso = (d, f, q, g, out) => { const w = TAU * f / sr, al = sin(w) / (2 * q), c = Math.cos(w), a0 = 1 + al, b0 = al / a0, a1 = (-2 * c) / a0, a2 = (1 - al) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const x = d[i], y = b0 * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; out[i] += y * g; } return out; };
  // A sawtooth without the fizz of a naive one.
  const saw = (d, f, g, ph = R.next(), det = null) => { for (let i = 0; i < d.length; i++) { const dt = (det ? f * det(i / sr) : f) / sr; ph += dt; if (ph >= 1) ph -= 1; let v = 2 * ph - 1; if (ph < dt) { const t = ph / dt; v -= t + t - t * t - 1; } else if (ph > 1 - dt) { const t = (ph - 1) / dt; v -= t * t + t + t + 1; } d[i] += v * g; } return d; };
  const swell = (d, a, r = 0) => { for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] *= (1 - exp(-t / a)) * (r ? exp(-t * r) : 1); } return d; };

  // A string plucked at `pick` along its length. Tuned by whole samples; the true pitch is handed back.
  function string(f, sec, { bright = 0.5, hold = 0.996, pick = 0.18, buzz = 0, body = null }) {
    const N = max(8, Math.round(sr / f - 0.5)), line = new Float32Array(N), d = arr(sec); let y = 0, e = 0;
    for (let i = 0; i < N; i++) { y += (nz() - y) * (0.15 + 0.85 * bright); line[i] = y; }
    const P = max(1, floor(N * pick)), src = line.slice(); for (let i = 0; i < N; i++) line[i] = src[i] - src[(i + N - P) % N];
    const g = pow(hold, 220 / f < 1 ? pow(f / 220, 0.35) : 1);
    for (let i = 0, k = 0; i < d.length; i++) { const nx = k + 1 === N ? 0 : k + 1; let v = g * (0.5 * line[k] + 0.5 * line[nx]); if (buzz) { e += (abs(v) - e) * 0.002; v -= buzz * max(0, v - e * 0.7) * 0.25; } d[i] = line[k]; line[k] = v; k = nx; } // buzz: the string touching the sitar's wide bridge
    if (buzz) { const s = d.slice(); highp(s, 1400); for (let i = 0; i < d.length; i++) d[i] += tanh(s[i] * 5) * 0.22 * exp(-i / sr * 1.4); }
    if (body) { const o = d.slice(); for (const [bf, q, a] of body) reso(d, bf, q, a, o); d.set(o); }
    return { d: [norm(fadeEnds(d, 12))], f: sr / (N + 0.5) };
  }
  const WOOD = [[110, 4, 0.9], [210, 5, 0.6], [420, 4, 0.3]];
  const TONES = {
    nylon: (f) => string(f, 1.7, { bright: 0.3, hold: 0.993, pick: 0.28, body: WOOD }),
    steel: (f) => string(f, 2.2, { bright: 0.75, hold: 0.9965, pick: 0.14, body: [[130, 4, 0.5], [260, 4, 0.35]] }),
    clean: (f) => { const q = string(f, 2.4, { bright: 0.55, hold: 0.9972, pick: 0.22 }), d = q.d[0]; lowp(d, 3200); for (let i = 0; i < d.length; i++) d[i] = tanh(d[i] * 1.6) * 0.8; norm(d); return q; },
    tumbi: (f) => string(f, 0.9, { bright: 0.95, hold: 0.989, pick: 0.09, body: [[900, 3, 0.7], [1900, 4, 0.4]] }),
    sitar: (f) => string(f, 2.8, { bright: 0.9, hold: 0.9978, pick: 0.1, buzz: 1, body: [[320, 4, 0.5], [1100, 3, 0.35]] }),
    tanpura: (f) => string(f, 4.5, { bright: 0.8, hold: 0.9988, pick: 0.5, buzz: 1.2, body: [[200, 3, 0.5]] }),
    upright: (f) => { const q = string(f, 1.5, { bright: 0.22, hold: 0.9965, pick: 0.3, body: [[95, 3, 1.2], [180, 3, 0.5]] }), d = q.d[0]; for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] = d[i] * 0.75 + 0.5 * sin(TAU * q.f * t) * exp(-t * 2.6); } norm(d); return q; },
    epiano: (f) => { const d = arr(2.8), e = arr(2.8); for (let i = 0; i < d.length; i++) { const t = i / sr, a = exp(-t * (1.1 + f / 900)), m = (0.9 * exp(-t * 3.2) + 0.22) * min(1, 520 / f + 0.25), v = sin(TAU * f * t + m * sin(TAU * f * t)) * a + 0.16 * sin(TAU * f * 14 * t) * exp(-t * 22) * (f < 900 ? 1 : 0.3) + 0.14 * sin(TAU * f * 2 * t) * exp(-t * 3), w = 0.16 * sin(TAU * 4.6 * t) * min(1, t * 2); d[i] = v * (1 + w); e[i] = v * (1 - w); } return { d: [norm(fadeEnds(d), 0.8), norm(fadeEnds(e), 0.8)], f }; },
    piano: (f) => { const d = arr(2.6), K = min(16, floor(sr * 0.4 / f)); for (let k = 1; k <= K; k++) { const fk = f * k * Math.sqrt(1 + 0.0004 * k * k), g = pow(k, -1.25) * (k === 7 ? 0.3 : 1), r = 0.9 + k * 0.55 + f / 800, p = R.next() * TAU; for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] += sin(TAU * fk * t + p) * g * (0.7 * exp(-t * r * 1.8) + 0.3 * exp(-t * r * 0.5)); } } for (let i = 0; i < sr * 0.02; i++) d[i] += nz() * 0.2 * exp(-i / sr * 220); return { d: [norm(fadeEnds(d, 30), 0.85)], f }; },
    santoor: (f) => { const d = arr(1.9); for (const [k, g, r] of [[1, 1, 2.6], [1.003, 0.7, 2.9], [2.002, 0.55, 4], [3.01, 0.32, 6], [4.03, 0.2, 9], [5.4, 0.12, 14], [7.1, 0.07, 20]]) for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] += sin(TAU * f * k * t) * g * exp(-t * r); } for (let i = 0; i < sr * 0.006; i++) d[i] += nz() * 0.5 * (1 - i / (sr * 0.006)); return { d: [norm(fadeEnds(d, 8), 0.85)], f }; },
    flute: (f) => { const d = arr(3.4), n = arr(3.4), o = arr(3.4); let ph = 0; for (let i = 0; i < d.length; i++) n[i] = nz(); reso(n, f, 6, 1, o); reso(n, min(f * 2.02, 9000), 5, 0.35, o); for (let i = 0; i < d.length; i++) { const t = i / sr, v = min(1, max(0, t - 0.28) * 2.2), lfo = sin(TAU * 5.1 * t); ph += (f * (1 + 0.0062 * v * lfo - 0.02 * exp(-t * 32))) / sr; const p = TAU * ph, a = (1 - exp(-t * 26)) * (1 + 0.1 * v * lfo); d[i] = (sin(p) + 0.3 * sin(2 * p + 0.4) + 0.13 * sin(3 * p) + 0.05 * sin(4 * p)) * a + o[i] * (0.28 + 1.3 * exp(-t * 24)); } return { d: [norm(fadeEnds(d), 0.8)], f }; },
    clarinet: (f) => { const d = arr(2.6); let ph = 0; for (let i = 0; i < d.length; i++) { const t = i / sr, v = min(1, max(0, t - 0.3) * 2) * sin(TAU * 4.8 * t); ph += f * (1 + 0.004 * v) / sr; const p = TAU * ph, b = min(1, 900 / f), a = 1 - exp(-t * 34); d[i] = (sin(p) + 0.05 * sin(2 * p) + 0.42 * b * sin(3 * p) + 0.04 * sin(4 * p) + 0.22 * b * sin(5 * p) + 0.12 * b * sin(7 * p) + 0.05 * b * sin(9 * p)) * a * (1 + 0.07 * v) + nz() * 0.012; } return { d: [norm(fadeEnds(d), 0.75)], f }; },
    harmonium: (f) => { const d = arr(4), e = arr(4); for (const [det, g] of [[1, 1], [1.0022, 0.8], [2.001, 0.4], [0.5, 0.35]]) { const t = arr(4); saw(t, f * det, g); for (let i = 0; i < t.length; i++) { d[i] += t[i]; } } const s = d.slice(); lowp(d, 1500); reso(s, 620, 1.6, 0.9, d); reso(s, 1750, 2.2, 0.5, d); for (let i = 0; i < d.length; i++) { const t = i / sr, w = 1 + 0.05 * sin(TAU * 0.9 * t + 1); d[i] *= (1 - exp(-t * 20)) * w; e[i] = d[i]; } return { d: [norm(fadeEnds(d), 0.7)], f }; },
    strings: (f) => { const two = [0, 1].map(() => { const d = arr(4.4); for (const c of [-11, -5, 0, 6, 12]) { const r = 4.4 + R.next(), p = R.next() * TAU; saw(d, f * pow(2, (c + nz() * 2) / 1200), 0.3, R.next(), (t) => 1 + 0.0024 * sin(TAU * r * t + p)); } lowp(lowp(d, 3400), 5200); highp(d, 130); swell(d, 0.075); return norm(fadeEnds(d), 0.75); }); return { d: two, f }; },
    pad: (f) => { const two = [0, 1].map(() => { const d = arr(5); for (const c of [-9, 3, 8]) saw(d, f * pow(2, c / 1200), 0.35); saw(d, f / 2, 0.25); lowp(lowp(d, 950), 1500); swell(d, 0.28); return norm(fadeEnds(d), 0.75); }); return { d: two, f }; },
    choir: (f) => { const two = [0, 1].map(() => { const s = arr(4.4), d = arr(4.4); for (const c of [-8, 0, 7]) { const r = 4.8 + R.next() * 0.8, p = R.next() * TAU; saw(s, f * pow(2, (c + nz() * 3) / 1200), 0.3, R.next(), (t) => 1 + 0.004 * sin(TAU * r * t + p)); } for (const [a, q, g] of [[690, 7, 1], [1120, 9, 0.55], [2600, 10, 0.2]]) reso(s, a, q, g, d); swell(d, 0.13); return norm(fadeEnds(d), 0.75); }); return { d: two, f }; },
    brass: (f) => { const d = arr(2.4); for (const c of [-7, 1, 8]) saw(d, f * pow(2, c / 1200), 0.4, R.next(), (t) => 1 - 0.02 * exp(-t * 28) + 0.003 * min(1, t * 1.5) * sin(TAU * 5.2 * t)); let y = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const t = i / sr, c = 500 + f * 1.2 + 3600 * (1 - exp(-t * 26)) * (0.5 + 0.5 * exp(-t * 3)), k = 1 - exp(-TAU * c / sr); y += (d[i] - y) * k; y2 += (y - y2) * k; d[i] = tanh(y2 * 1.5) * (1 - exp(-t * 60)); } return { d: [norm(fadeEnds(d), 0.8)], f }; },
    lead: (f) => { const two = [-1, 1].map((s) => { const d = arr(3); for (const c of [-6 * s, 5 * s]) saw(d, f * pow(2, c / 1200), 0.4, R.next(), (t) => 1 + 0.0045 * min(1, max(0, t - 0.2) * 3) * sin(TAU * 5.4 * t)); saw(d, f / 2, 0.16); lowp(lowp(d, 3800), 6500); swell(d, 0.008); return norm(fadeEnds(d), 0.75); }); return { d: two, f }; },
    pluck: (f) => { const d = arr(0.8); saw(d, f, 0.5); saw(d, f * 1.004, 0.5); let y = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const t = i / sr, k = 1 - exp(-TAU * (260 + f * 0.8 + 5200 * exp(-t * 15)) / sr); y += (d[i] - y) * k; y2 += (y - y2) * k; d[i] = y2 * exp(-t * 5.5); } return { d: [norm(fadeEnds(d, 16), 0.85)], f }; },
    synbass: (f) => { const d = arr(1.3); saw(d, f, 0.5); saw(d, f * 1.005, 0.4); let y = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const t = i / sr, k = 1 - exp(-TAU * (170 + f + 1500 * exp(-t * 11)) / sr); y += (d[i] - y) * k; y2 += (y - y2) * k; d[i] = tanh(y2 * 1.9 + 0.55 * sin(TAU * f * t)) * exp(-t * 0.9); } return { d: [norm(fadeEnds(d, 24), 0.9)], f }; },
    sub: (f) => { const d = arr(1.9); let ph = 0; for (let i = 0; i < d.length; i++) { const t = i / sr; ph += f * (1 + 0.9 * exp(-t * 55)) / sr; d[i] = tanh(1.9 * sin(TAU * ph)) * exp(-t * 1.5); } return { d: [norm(fadeEnds(d, 24), 0.9)], f }; },
    reese: (f) => { const d = arr(2.4); for (const c of [-13, 0, 14]) saw(d, f * pow(2, c / 1200), 0.4); lowp(lowp(d, 420), 800); for (let i = 0; i < d.length; i++) d[i] = tanh(d[i] * 1.6 + 0.6 * sin(TAU * f * i / sr)) * (1 - exp(-i / sr * 90)); return { d: [norm(fadeEnds(d), 0.85)], f }; },
  };

  // ---------- drums ----------
  const hit = (sec, fn) => { const d = arr(sec); let p = 0; for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] = fn(t, (f) => (p += f / sr) * TAU); } return d; };
  const noisy = (sec, lo, hi, r) => { const d = arr(sec); for (let i = 0; i < d.length; i++) d[i] = nz(); highp(lowp(d, hi), lo); for (let i = 0; i < d.length; i++) d[i] *= exp(-i / sr * r); return norm(d, 1); };
  const sum = (...l) => { const d = new Float32Array(max(...l.map(([q]) => q.length))); for (const [q, g] of l) for (let i = 0; i < q.length; i++) d[i] += q[i] * g; return d; };
  const DRUMS = {
    kick: () => sum([hit(0.42, (t, w) => tanh(1.7 * sin(w(47 + 150 * exp(-t * 38)))) * exp(-t * 8.5)), 1], [noisy(0.02, 1500, 7000, 260), 0.25]),
    kickSoft: () => sum([hit(0.34, (t, w) => sin(w(52 + 70 * exp(-t * 30))) * exp(-t * 11)), 1], [noisy(0.015, 500, 2500, 260), 0.14]),
    snare: () => sum([noisy(0.24, 1100, 9500, 17), 0.75], [hit(0.16, (t, w) => sin(w(185 + 60 * exp(-t * 60))) * exp(-t * 24)), 0.7]),
    snareSoft: () => sum([noisy(0.17, 700, 4200, 24), 0.6], [hit(0.14, (t, w) => sin(w(205)) * exp(-t * 30)), 0.5]),
    rim: () => sum([hit(0.06, (t) => (sin(TAU * 1700 * t) + 0.6 * sin(TAU * 480 * t)) * exp(-t * 95)), 1], [noisy(0.012, 2000, 9000, 330), 0.4]),
    clap: () => { const n = noisy(0.26, 850, 5200, 1), d = new Float32Array(n.length); for (let i = 0; i < d.length; i++) { const t = i / sr; let a = 0; for (const o of [0, 0.011, 0.021]) if (t >= o) a = max(a, exp(-(t - o) * 190)); if (t >= 0.03) a = max(a, exp(-(t - 0.03) * 21)); d[i] = n[i] * a; } return d; },
    hat: () => noisy(0.07, 7200, 16000, 75), hatOpen: () => noisy(0.38, 6600, 15000, 10), shaker: () => { const d = noisy(0.11, 5200, 12000, 1); for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] *= min(1, t * 45) * exp(-max(0, t - 0.022) * 48); } return d; },
    tamb: () => sum([noisy(0.16, 7500, 15000, 26), 0.7], [hit(0.14, (t) => (sin(TAU * 8230 * t) + sin(TAU * 9710 * t)) * exp(-t * 32)), 0.25]), crash: () => noisy(1.9, 3400, 14000, 2.3), brush: () => { const d = noisy(0.24, 1700, 7600, 1); for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] *= (1 - exp(-t * 55)) * exp(-t * 15); } return d; },
    dholLo: () => sum([hit(0.5, (t, w) => tanh(1.5 * sin(w(66 + 52 * exp(-t * 20)))) * exp(-t * 6.8)), 1], [noisy(0.05, 180, 1500, 65), 0.45]),
    dholHi: () => sum([hit(0.13, (t) => (sin(TAU * 410 * t) + 0.7 * sin(TAU * 655 * t) + 0.4 * sin(TAU * 1010 * t)) * exp(-t * 36)), 0.6], [noisy(0.05, 1800, 8500, 85), 0.6]),
    na: () => sum([hit(0.45, (t) => (sin(TAU * 311 * t) * 0.3 + sin(TAU * 622 * t) + 0.5 * sin(TAU * 933 * t) * exp(-t * 6)) * exp(-t * 11)), 0.7], [noisy(0.02, 1500, 8000, 240), 0.45]), // tabla: the ringing edge of the small drum
    tin: () => hit(0.5, (t) => (sin(TAU * 311 * t) + 0.25 * sin(TAU * 622 * t)) * exp(-t * 8) * min(1, t * 900)),
    te: () => noisy(0.05, 500, 3200, 95),
    ge: () => hit(0.6, (t, w) => sin(w(82 + 30 * (1 - exp(-t * 9)) + 40 * exp(-t * 60))) * exp(-t * 6)), // the heel of the hand pushing the big drum's note up
    rain: () => { const d = noisy(4, 500, 6500, 0); for (let i = 0; i < 160; i++) { const at = floor(R.next() * (d.length - 900)), g = R.next() * 1.3; for (let k = 0; k < 700; k++) d[at + k] += nz() * g * exp(-k / 90); } const n = 6000; for (let i = 0; i < n; i++) { d[i] = d[i] * (i / n) + d[d.length - n + i] * (1 - i / n); } return d.slice(0, d.length - n); },
  };

  function bank(ch, f) { const b = ctx.createBuffer(ch.length, ch[0].length, sr); ch.forEach((d, i) => b.copyToChannel(d, i)); return { b, f }; }
  const rootOf = (m) => Math.round(m / 4) * 4; // one buffer serves four notes
  return {
    TONES, DRUMS, hz,
    // The buffer for a note, and how fast to run it. `need` lists keys so that they can be made a few at a time.
    key: (name, m) => (DRUMS[name] ? name : `${name}:${rootOf(m)}`),
    has: (k) => made.has(k),
    make(k) { if (made.has(k)) return; const [n, m] = k.split(':'); if (DRUMS[n]) made.set(k, bank([norm(DRUMS[n](), 0.95)], 0)); else { const q = TONES[n](hz(+m)); made.set(k, bank(q.d, q.f)); } },
    get(name, m) { const k = this.key(name, m); if (!made.has(k)) this.make(k); const q = made.get(k); return { buffer: q.b, rate: q.f ? hz(m) / q.f : 1 }; },
    get size() { return made.size; },
  };
}

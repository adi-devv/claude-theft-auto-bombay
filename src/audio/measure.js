// Renders sounds without an audible context and measures them: how the harness hears. Owner: PLAY.
import { createSynth } from './synth.js';
import { createDriveRig, createVehicleVoice } from './vehicle.js';
import { createRadio } from './radio.js';

const SR = 22050, N = 8192;

// Power spectrum averaged over the clip (one bin = 2.7 Hz).
function spectrum(d, from = 0) {
  const P = new Float64Array(N / 2), re = new Float64Array(N), im = new Float64Array(N);
  for (let at = from; at + N <= d.length; at += N / 2) {
    for (let i = 0; i < N; i++) { let j = 0; for (let b = 1, k = i; b < N; b <<= 1, k >>= 1) j = (j << 1) | (k & 1); re[j] = d[at + i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N)); im[j] = 0; }
    for (let len = 2; len <= N; len <<= 1) { const h = len >> 1, a = (-2 * Math.PI) / len; for (let k = 0; k < h; k++) { const c = Math.cos(a * k), s = Math.sin(a * k); for (let i = k; i < N; i += len) { const q = i + h, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c; re[q] = re[i] - x; im[q] = im[i] - y; re[i] += x; im[i] += y; } } }
    for (let i = 0; i < N / 2; i++) P[i] += re[i] * re[i] + im[i] * im[i];
  }
  return P;
}

// kind: 'shot' | 'engine' | 'horn' (held) | 'rig' | 'radio'. `via` master: through the same limiter chain
// as the live graph; `n` copies at once is the worst case. For engines: `rpm`, `load`, `spec` (for a type
// with no sound of its own), `state` (any voice state), `steps` [[seconds, changes]...] to drive it.
export async function renderTest(kind, name, sec = 2, { via = 'raw', n = 1, rpm = 0.6, load = 0.8, spec = null, state = {}, steps = [] } = {}) {
  const ctx = new OfflineAudioContext(2, Math.floor(sec * SR), SR), syn = createSynth(ctx), out = via === 'master' ? syn.createMaster(ctx.destination) : ctx.destination;
  if (kind === 'shot') for (let i = 0; i < n; i++) syn.play(name, out, 0.01 + i * 0.03, {});
  else if (kind === 'engine' || kind === 'horn') {
    const v = createVehicleVoice(syn, out), s = { rpm, load, slip: 0, speed: kind === 'horn' ? 0 : 15, horn: kind === 'horn', siren: 0, gain: 1, pan: 0, far: 0, wet: 0, off: kind === 'horn', gear: 2, ...state };
    v.setType(name, spec); v.update(s, 0);
    if (steps.length || kind === 'horn' || s.misfire || s.dmg) for (let t = 0.05, i = 0; t < sec - 0.02; t += 0.05) ctx.suspend(t).then(() => { while (i < steps.length && steps[i][0] <= ctx.currentTime + 0.01) Object.assign(s, steps[i++][1]); v.update(s, ctx.currentTime); ctx.resume(); });
  } else if (kind === 'rig') { const r = createDriveRig(syn, out); if (name === 'train') r.train(8, state.speed ?? 14, 0, 1); else r.drive({ speed: 20, wet: 0, surf: 'road', open: 0, scrape: 0, gain: 1, air: false, big: 0, wash: false, ...state }); } else if (kind === 'radio') { const r = createRadio(syn, out); r.setOn(true, 0.6); r.start(name, 0.01); r.schedule(sec); }
  const b = await ctx.startRendering(), d = b.getChannelData(0);
  // For telling stations apart: energy by band, and how often and how sharply the sound strikes.
  const bands = [0, 0, 0], win = 220, envl = []; let l1 = 0, l2 = 0, e = 0;
  for (let i = Math.floor(kind === 'radio' ? 1.8 * SR : 0); i < d.length; i++) { l1 += (d[i] - l1) * 0.05; l2 += (d[i] - l2) * 0.42; bands[0] += l1 * l1; bands[1] += (l2 - l1) ** 2; bands[2] += (d[i] - l2) ** 2; e += d[i] * d[i]; if (i % win === win - 1) { envl.push(Math.sqrt(e / win)); e = 0; } }
  const all = bands[0] + bands[1] + bands[2] || 1, mean = envl.reduce((a, q) => a + q, 0) / (envl.length || 1) || 1;
  let hits = 0, flux = 0; for (let i = 1; i < envl.length; i++) { const u = envl[i] - envl[i - 1]; if (u > 0) flux += u; if (u > mean * 0.35 && envl[i] > mean * 0.8) hits++; }
  let peak = 0, sum = 0, cross = 0;
  for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; sum += d[i] * d[i]; if (i && d[i] * d[i - 1] < 0) cross++; }
  const o = { peak: +peak.toFixed(3), rms: +Math.sqrt(sum / d.length).toFixed(4), zcr: Math.round(cross / sec), low: +(bands[0] / all).toFixed(3), mid: +(bands[1] / all).toFixed(3), high: +(bands[2] / all).toFixed(3), hits: +(hits / sec).toFixed(2), punch: +(flux / envl.length / mean).toFixed(3), finite: Number.isFinite(sum) };
  if (kind === 'radio') return o;
  // Pitch and brightness: the strongest note, and the balance point of the spectrum (amplitude-weighted).
  const P = spectrum(d, sec > 1 && kind !== 'shot' ? Math.floor(0.25 * SR) : 0), hz = SR / N; let best = 0, wa = 0, fa = 0;
  for (let i = 7; i < P.length; i++) { const a = Math.sqrt(P[i]); wa += a; fa += a * i * hz; if (P[i] > P[best]) best = i; }
  o.dom = Math.round(best * hz); o.centroid = Math.round(fa / (wa || 1));
  if (steps.length) { o.env = []; for (let i = 0; i + 10 <= envl.length; i += 10) o.env.push(+Math.sqrt(envl.slice(i, i + 10).reduce((a, q) => a + q * q, 0) / 10).toFixed(4)); } // one value per 0.1 s
  return o;
}

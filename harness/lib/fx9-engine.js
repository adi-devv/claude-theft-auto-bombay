// How the harness hears the autorickshaw: renders a vehicle voice offline and measures how often it pops,
// how separate the pops are, and where the sound sits. Used by fx9.json.
import { createSynth } from '/src/audio/synth.js';
import { createVehicleVoice } from '/src/audio/vehicle.js';
const SR = 22050, sec = 3, FN = 8192;
// The same measurements taken from the voices.js of rounds 1 to 5 (tag round-5), and from round 8.
export const ROUND5 = { idle: { pulse: 35.6, depth: 0.72, rms: 0.050, cen: 414 }, mid: { pulse: 61.3, depth: 0.52, rms: 0.104, cen: 826 }, high: { pulse: 84.8, depth: 0.44, rms: 0.159, cen: 1113 } };
export const ROUND8 = { idle: { pulse: 9.9, depth: 0.51, rms: 0.044, cen: 2922 }, mid: { pulse: 7.9, depth: 0.68, rms: 0.083, cen: 2810 }, high: { pulse: 12.7, depth: 0.64, rms: 0.124, cen: 2937 } };

async function render(type, rpm, load) {
  const ctx = new OfflineAudioContext(1, SR * sec, SR), syn = createSynth(ctx), v = createVehicleVoice(syn, ctx.destination);
  v.setType(type, null);
  v.update({ rpm, load, slip: 0, speed: 0, horn: false, siren: 0, gain: 1, pan: 0, far: 0, wet: 0, gear: 2 }, 0);
  return (await ctx.startRendering()).getChannelData(0).slice(SR / 2);
}
export function measure(d) {
  let sum = 0, pk = 0;
  for (const x of d) { sum += x * x; pk = Math.max(pk, Math.abs(x)); }
  const env = []; let l = 0;
  for (let i = 0; i < d.length; i++) { l += (Math.abs(d[i]) - l) * 0.03; if (i % 20 === 0) env.push(l); }
  const er = SR / 20, m = env.reduce((a, b) => a + b) / env.length; let best = 0, bl = 0; const ac = [], k0 = Math.floor(er / 160), k1 = Math.floor(er / 5);
  for (let k = k0; k < k1; k++) { let s = 0; for (let i = 0; i + k < env.length; i++) s += (env[i] - m) * (env[i + k] - m); ac[k] = s / (env.length - k); if (ac[k] > best) best = ac[k]; }
  for (let k = k0 + 1; k < k1 - 1; k++) if (ac[k] > best * 0.85 && ac[k] >= ac[k - 1] && ac[k] >= ac[k + 1]) { bl = k; break; }
  const s2 = [...env].sort((a, b) => a - b), lo = s2[(env.length * 0.1) | 0], hi = s2[(env.length * 0.9) | 0];
  const P = new Float64Array(FN / 2), re = new Float64Array(FN), im = new Float64Array(FN);
  for (let at = 0; at + FN <= d.length; at += FN / 2) {
    for (let i = 0; i < FN; i++) { let j = 0; for (let b = 1, k = i; b < FN; b <<= 1, k >>= 1) j = (j << 1) | (k & 1); re[j] = d[at + i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / FN)); im[j] = 0; }
    for (let len = 2; len <= FN; len <<= 1) { const h = len >> 1, a = -2 * Math.PI / len; for (let k = 0; k < h; k++) { const c = Math.cos(a * k), s = Math.sin(a * k); for (let i = k; i < FN; i += len) { const q = i + h, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c; re[q] = re[i] - x; im[q] = im[i] - y; re[i] += x; im[i] += y; } } }
    for (let i = 0; i < FN / 2; i++) P[i] += re[i] ** 2 + im[i] ** 2;
  }
  const hz = SR / FN, pks = []; let wa = 0, fa = 0;
  for (let i = 5; i < P.length - 1; i++) { const a = Math.sqrt(P[i]); wa += a; fa += a * i * hz; if (P[i] > P[i - 1] && P[i] > P[i + 1]) pks.push([P[i], i * hz]); }
  pks.sort((a, b) => b[0] - a[0]);
  const band = [0, 150, 400, 1000, 2500, 11000], tot = P.reduce((a, b) => a + b);
  const sh = band.slice(1).map((h, j) => { let s = 0; for (let i = Math.ceil(band[j] / hz); i < h / hz && i < P.length; i++) s += P[i]; return Math.round(100 * s / tot); });
  return { pulse: +(er / bl).toFixed(1), depth: +((hi - lo) / (hi + lo)).toFixed(2), crest: +(pk / Math.sqrt(sum / d.length)).toFixed(1), rms: +Math.sqrt(sum / d.length).toFixed(3), cen: Math.round(fa / wa), peaks: pks.slice(0, 4).map((p) => Math.round(p[1])).join('/'), bands: sh.join('/') };
}
export async function run(type = 'auto') {
  return { idle: measure(await render(type, 0.14, 0)), mid: measure(await render(type, 0.55, 0.6)), high: measure(await render(type, 0.92, 1)) };
}

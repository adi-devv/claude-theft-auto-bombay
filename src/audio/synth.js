// One-shot sound synthesis. Works on any BaseAudioContext, so the harness can render sounds
// offline (?mute=1 creates no live AudioContext). Owner: PLAY.
import { makeStream } from '../core/rng.js';

export function createSynth(ctx) {
  const rnd = makeStream(0x50b0);
  const sr = ctx.sampleRate;

  const buffer = (sec, fill) => { const b = ctx.createBuffer(1, Math.max(1, Math.floor(sec * sr)), sr); fill(b.getChannelData(0)); return b; };
  const white = buffer(2, (d) => { for (let i = 0; i < d.length; i++) d[i] = rnd.next() * 2 - 1; });
  const brown = buffer(3, (d) => { let v = 0; for (let i = 0; i < d.length; i++) { v = (v + 0.02 * (rnd.next() * 2 - 1)) / 1.02; d[i] = v * 3.5; } const n = 4000; for (let i = 0; i < n; i++) { const k = i / n; d[i] = d[i] * k + d[d.length - n + i] * (1 - k); } });
  const curve = new Float32Array(257); for (let i = 0; i < 257; i++) curve[i] = Math.tanh((i / 128 - 1) * 3.2);
  const impulse = (() => { const b = ctx.createBuffer(2, Math.floor(1.5 * sr), sr); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (rnd.next() * 2 - 1) * Math.pow(1 - i / d.length, 3.4) * (i < 900 ? i / 900 : 1); } return b; })();

  // ---------- building blocks ----------
  function env(g, t, a, peak, d, end = 0.0001) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(end, 0.0001), t + a + d); }
  function noise(out, t, { type = 'bandpass', f = 1000, f2 = null, q = 1, a = 0.002, d = 0.2, g = 1, src = white, rate = 1 }) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), v = ctx.createGain();
    s.buffer = src; s.loop = true; s.playbackRate.value = rate; fl.type = type; fl.Q.value = q;
    fl.frequency.setValueAtTime(Math.min(f, ctx.sampleRate * 0.49), t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    env(v, t, a, g, d); s.connect(fl).connect(v).connect(out); s.start(t, rnd.next() * 1.5); s.stop(t + a + d + 0.05);
  }
  function tone(out, t, { type = 'sine', f = 440, f2 = null, a = 0.004, d = 0.2, g = 0.5, hold = 0, detune = 0 }) {
    const o = ctx.createOscillator(), v = ctx.createGain();
    o.type = type; o.detune.value = detune; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + hold + d);
    if (hold) { v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + a); v.gain.setValueAtTime(g, t + a + hold); v.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + d); } else env(v, t, a, g, d);
    o.connect(v).connect(out); o.start(t); o.stop(t + a + hold + d + 0.03);
  }

  // ---------- the sound list: name → { len, wet, fn(out, t, pitch) } ----------
  const S = {
    pistol: { len: 0.6, wet: 0.35, fn(o, t, p) { noise(o, t, { type: 'lowpass', f: 7000 * p, f2: 500, a: 0.001, d: 0.16, g: 1.1 }); tone(o, t, { f: 210 * p, f2: 48, d: 0.11, g: 0.9, a: 0.001 }); noise(o, t + 0.05, { f: 2600, q: 3, d: 0.03, g: 0.18 }); } },
    shotgun: { len: 1.2, wet: 0.45, fn(o, t, p) { noise(o, t, { type: 'lowpass', f: 4600 * p, f2: 180, a: 0.001, d: 0.34, g: 0.85 }); tone(o, t, { f: 130 * p, f2: 32, d: 0.26, g: 0.6, a: 0.001 }); noise(o, t + 0.36, { f: 1500, q: 4, d: 0.05, g: 0.3 }); noise(o, t + 0.5, { f: 2200, q: 4, d: 0.05, g: 0.3 }); } },
    rifle: { len: 0.45, wet: 0.35, fn(o, t, p) { noise(o, t, { type: 'highpass', f: 900 * p, a: 0.001, d: 0.07, g: 0.75 }); noise(o, t, { type: 'lowpass', f: 3600 * p, f2: 300, a: 0.001, d: 0.13, g: 1 }); tone(o, t, { type: 'triangle', f: 260 * p, f2: 60, d: 0.08, g: 0.8, a: 0.001 }); } },
    explosion: { len: 3, wet: 0.7, fn(o, t, p) { noise(o, t, { type: 'lowpass', f: 2400 * p, f2: 60, a: 0.004, d: 1.7, g: 1 }); tone(o, t, { f: 95 * p, f2: 22, d: 1.1, g: 0.65 }); noise(o, t, { type: 'highpass', f: 2500, a: 0.001, d: 0.12, g: 0.3 }); for (let i = 0; i < 9; i++) noise(o, t + 0.25 + rnd.next() * 1.2, { f: 1200 + rnd.next() * 3000, q: 5, d: 0.05, g: 0.18 }); } },
    empty: { len: 0.1, fn(o, t) { noise(o, t, { f: 3200, q: 6, d: 0.03, g: 0.5 }); } },
    reload: { len: 0.6, fn(o, t) { noise(o, t, { f: 1400, q: 5, d: 0.05, g: 0.45 }); noise(o, t + 0.22, { f: 900, q: 4, d: 0.08, g: 0.4 }); } },
    reloaded: { len: 0.3, fn(o, t) { noise(o, t, { f: 1900, q: 5, d: 0.05, g: 0.6 }); noise(o, t + 0.09, { f: 2700, q: 6, d: 0.04, g: 0.6 }); } },
    switch: { len: 0.15, fn(o, t) { noise(o, t, { f: 1700, q: 3, d: 0.06, g: 0.35 }); } },
    swing: { len: 0.25, fn(o, t) { noise(o, t, { f: 500, f2: 1500, q: 1.6, a: 0.05, d: 0.12, g: 0.4 }); } },
    punch: { len: 0.25, fn(o, t, p) { tone(o, t, { f: 170 * p, f2: 55, d: 0.1, g: 0.9 }); noise(o, t, { type: 'lowpass', f: 1300, d: 0.07, g: 0.8 }); } },
    flesh: { len: 0.2, fn(o, t) { noise(o, t, { type: 'lowpass', f: 900, d: 0.08, g: 0.7 }); } },
    metal: { len: 0.35, fn(o, t, p) { for (const f of [1130, 1720, 2890]) tone(o, t, { type: 'triangle', f: f * p, d: 0.13, g: 0.14, a: 0.001 }); noise(o, t, { f: 3000, q: 1, d: 0.05, g: 0.5 }); } },
    ricochet: { len: 0.4, fn(o, t, p) { tone(o, t, { f: 2600 * p * (0.8 + rnd.next() * 0.5), f2: 900, d: 0.2, g: 0.09 }); noise(o, t, { f: 1800, q: 1, d: 0.05, g: 0.4 }); } },
    crash: { len: 1.1, wet: 0.3, fn(o, t, p) { noise(o, t, { type: 'lowpass', f: 3200 * p, f2: 200, a: 0.001, d: 0.4, g: 1.3 }); tone(o, t, { f: 110 * p, f2: 40, d: 0.2, g: 0.9 }); for (let i = 0; i < 7; i++) tone(o, t + rnd.next() * 0.25, { type: 'triangle', f: 1500 + rnd.next() * 4200, d: 0.09, g: 0.07 }); } },
    bump: { len: 0.4, fn(o, t, p) { tone(o, t, { f: 100 * p, f2: 45, d: 0.13, g: 0.7 }); noise(o, t, { type: 'lowpass', f: 1000, d: 0.1, g: 0.5 }); } },
    hurt: { len: 0.35, fn(o, t) { tone(o, t, { type: 'triangle', f: 210, f2: 120, a: 0.01, d: 0.18, g: 0.45 }); noise(o, t, { type: 'lowpass', f: 700, d: 0.1, g: 0.4 }); } },
    armour: { len: 0.3, fn(o, t) { noise(o, t, { type: 'lowpass', f: 1600, f2: 300, d: 0.09, g: 0.8 }); tone(o, t, { type: 'triangle', f: 480, f2: 210, d: 0.1, g: 0.25 }); } },
    hitmark: { len: 0.09, fn(o, t) { noise(o, t, { f: 3400, q: 5, d: 0.025, g: 0.5 }); tone(o, t, { type: 'triangle', f: 1500, d: 0.03, g: 0.12 }); } },
    hitkill: { len: 0.25, fn(o, t) { noise(o, t, { f: 2600, q: 4, d: 0.03, g: 0.5 }); tone(o, t + 0.03, { type: 'triangle', f: 720, f2: 360, d: 0.13, g: 0.3 }); } },
    // Sparrows in a peepal, a koel's rising call, night insects, a stray dog two lanes away.
    sparrow: { len: 1.1, wet: 0.2, fn(o, t, p) { let s = t; for (let i = 0; i < 6; i++) { const f = (3600 + rnd.next() * 1500) * p; tone(o, s, { f, f2: f * (0.75 + rnd.next() * 0.5), a: 0.006, d: 0.05, g: 0.16 }); s += 0.07 + rnd.next() * 0.13; } } },
    koel: { len: 2.6, wet: 0.5, fn(o, t, p) { for (let i = 0; i < 4; i++) { const f = 760 * p * (1 + i * 0.09); tone(o, t + i * 0.6, { f, f2: f * 1.75, a: 0.05, hold: 0.1, d: 0.22, g: 0.1 + i * 0.03 }); } } },
    insects: { len: 1.6, fn(o, t, p) { for (let i = 0; i < 12; i++) tone(o, t + i * 0.12 + rnd.next() * 0.01, { f: 4300 * p, a: 0.01, d: 0.05, g: 0.05 }); } },
    dog: { len: 1.2, wet: 0.6, fn(o, t, p) { for (const d of [0, 0.32, 0.8]) { tone(o, t + d, { type: 'sawtooth', f: 420 * p, f2: 210 * p, a: 0.01, d: 0.11, g: 0.2 }); noise(o, t + d, { f: 900 * p, q: 1.5, a: 0.008, d: 0.1, g: 0.4 }); } } },
    step: { len: 0.12, fn(o, t, p) { noise(o, t, { type: 'lowpass', f: 700 * p, f2: 200, a: 0.002, d: 0.06, g: 1.3 }); noise(o, t + 0.01, { f: 2600 * p, q: 1, d: 0.02, g: 0.2 }); } },
    splash: { len: 0.2, fn(o, t, p) { noise(o, t, { f: 1500 * p, f2: 3200, q: 0.8, a: 0.004, d: 0.1, g: 0.35 }); noise(o, t, { type: 'lowpass', f: 600, d: 0.05, g: 0.3 }); } },
    cash: { len: 0.6, fn(o, t) { for (const [i, f] of [1318, 1760, 2637].entries()) tone(o, t + i * 0.055, { type: 'triangle', f, d: 0.22, g: 0.2 }); noise(o, t, { f: 5200, q: 2, d: 0.05, g: 0.25 }); } },
    pickup: { len: 0.4, fn(o, t) { tone(o, t, { type: 'triangle', f: 660, d: 0.12, g: 0.25 }); tone(o, t + 0.07, { type: 'triangle', f: 990, d: 0.18, g: 0.25 }); } },
    deny: { len: 0.35, fn(o, t) { tone(o, t, { type: 'square', f: 180, d: 0.1, g: 0.12 }); tone(o, t + 0.12, { type: 'square', f: 140, d: 0.14, g: 0.12 }); } },
    ui: { len: 0.1, fn(o, t) { tone(o, t, { type: 'triangle', f: 920, f2: 700, d: 0.05, g: 0.2 }); } },
    tick: { len: 0.08, fn(o, t) { noise(o, t, { f: 4200, q: 9, d: 0.025, g: 0.8 }); } },
    beep: { len: 0.5, fn(o, t, p) { tone(o, t, { type: 'square', f: 440 * p, hold: 0.1, d: 0.12, g: 0.13 }); tone(o, t, { f: 880 * p, hold: 0.1, d: 0.2, g: 0.16 }); } },
    checkpoint: { len: 0.6, fn(o, t) { for (const [i, f] of [784, 1175].entries()) tone(o, t + i * 0.08, { type: 'triangle', f, d: 0.25, g: 0.25 }); } },
    stage: { len: 0.7, fn(o, t) { for (const [i, f] of [587, 740, 880].entries()) tone(o, t + i * 0.07, { type: 'triangle', f, d: 0.28, g: 0.18 }); } },
    meter: { len: 0.6, fn(o, t) { noise(o, t, { f: 2200, q: 5, d: 0.05, g: 0.5 }); tone(o, t + 0.09, { f: 2093, d: 0.4, g: 0.25 }); tone(o, t + 0.09, { f: 4186, d: 0.2, g: 0.08 }); } },
    spray: { len: 1.4, fn(o, t) { noise(o, t, { type: 'highpass', f: 3600, a: 0.05, d: 0.45, g: 0.35 }); noise(o, t + 0.6, { type: 'highpass', f: 4200, a: 0.05, d: 0.6, g: 0.35 }); } },
    alarm: { len: 9, wet: 0.4, fn(o, t) { for (let i = 0; i < 18; i++) tone(o, t + i * 0.45, { type: 'square', f: i % 2 ? 940 : 760, hold: 0.32, d: 0.06, g: 0.16 }); } },
    // A brass-band fall for the hospital, a lathi tap and a shehnai sigh for the lock-up; a short fanfare for a job done.
    wasted: { len: 3, wet: 0.5, fn(o, t) { [392, 370, 330, 247].forEach((f, i) => { tone(o, t + i * 0.38, { type: 'sawtooth', f, f2: f * 0.97, a: 0.03, hold: 0.2, d: i === 3 ? 1.1 : 0.16, g: 0.12 }); tone(o, t + i * 0.38, { type: 'triangle', f: f / 2, a: 0.03, hold: 0.2, d: 0.3, g: 0.22 }); }); } },
    busted: { len: 2.6, wet: 0.4, fn(o, t) { for (const dt of [0, 0.22, 0.44]) noise(o, t + dt, { f: 700, q: 6, d: 0.06, g: 1 }); [466, 440, 392].forEach((f, i) => tone(o, t + 0.7 + i * 0.3, { type: 'sawtooth', f, a: 0.04, hold: 0.15, d: i === 2 ? 0.9 : 0.12, g: 0.11 })); } },
    passed: { len: 3.2, wet: 0.45, fn(o, t) { [[523, 0], [659, 0.13], [784, 0.26], [1047, 0.39], [880, 0.65], [1047, 0.78]].forEach(([f, d], i) => { for (const [ty, m, g] of [['sawtooth', 1, 0.09], ['triangle', 0.5, 0.18]]) tone(o, t + d, { type: ty, f: f * m, a: 0.012, hold: 0.08, d: i === 5 ? 1.4 : 0.12, g }); }); for (let i = 0; i < 6; i++) noise(o, t + i * 0.13, { type: 'highpass', f: 6500, d: 0.04, g: 0.25 }); } },
    failed: { len: 1.6, wet: 0.3, fn(o, t) { [330, 311, 262].forEach((f, i) => tone(o, t + i * 0.24, { type: 'sawtooth', f, a: 0.02, hold: 0.1, d: i === 2 ? 0.7 : 0.1, g: 0.12 })); } },
    crow: { len: 0.9, wet: 0.25, fn(o, t, p) { for (let i = 0; i < 2 + Math.floor(rnd.next() * 2); i++) { const s = t + i * 0.27; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500 * p; f.Q.value = 2.2; f.connect(o); tone(f, s, { type: 'sawtooth', f: 560 * p, f2: 400 * p, a: 0.02, hold: 0.06, d: 0.1, g: 0.5 }); noise(f, s, { f: 1700 * p, q: 1.5, a: 0.02, d: 0.14, g: 0.5 }); } } },
    train: { len: 4, wet: 0.8, fn(o, t, p) { for (const [f, g] of [[311, 0.16], [370, 0.14], [466, 0.1]]) { tone(o, t, { type: 'sawtooth', f: f * p, a: 0.12, hold: 0.9, d: 0.3, g }); tone(o, t + 1.6, { type: 'sawtooth', f: f * p, a: 0.12, hold: 1.4, d: 0.5, g }); } } },
    thunder: { len: 5, wet: 0.8, fn(o, t, p) { noise(o, t, { type: 'lowpass', f: 420 * p, f2: 50, a: 0.06, d: 3.4, g: 1.8, src: brown }); noise(o, t + 0.3, { type: 'lowpass', f: 200, f2: 50, a: 0.4, d: 3, g: 1.6, src: brown }); noise(o, t, { type: 'lowpass', f: 2200, f2: 200, a: 0.01, d: 0.4, g: 0.35 }); } },
    // Horns as one-shots (AI honks); held horns are voices in engine.js.
    horn_auto: { len: 0.4, fn(o, t, p) { for (const f of [415, 622]) tone(o, t, { type: 'square', f: f * p, a: 0.01, hold: 0.16, d: 0.05, g: 0.1 }); } },
    horn_taxi: { len: 0.5, fn(o, t, p) { for (const f of [392, 494]) tone(o, t, { type: 'sawtooth', f: f * p, a: 0.01, hold: 0.24, d: 0.06, g: 0.12 }); } },
    horn_car: { len: 0.5, fn(o, t, p) { for (const f of [440, 554]) tone(o, t, { type: 'sawtooth', f: f * p, a: 0.01, hold: 0.22, d: 0.06, g: 0.11 }); } },
    horn_bus: { len: 1.1, wet: 0.3, fn(o, t, p) { for (const f of [185, 233, 277]) tone(o, t, { type: 'sawtooth', f: f * p, a: 0.05, hold: 0.55, d: 0.2, g: 0.14 }); noise(o, t, { f: 2600, q: 0.7, a: 0.03, d: 0.5, g: 0.06 }); } },
    horn_bike: { len: 0.3, fn(o, t, p) { for (const f of [587, 698]) tone(o, t, { type: 'square', f: f * p, a: 0.006, hold: 0.1, d: 0.04, g: 0.08 }); } },
  };

  // Everything leaves through this: a gentle bus compressor, a fast limiter, then a soft
  // ceiling that cannot pass ±0.97 whatever arrives. Used live and by the offline test.
  function createMaster(dest) {
    const comp = ctx.createDynamicsCompressor(), lim = ctx.createDynamicsCompressor(), pre = ctx.createGain(), clip = ctx.createWaveShaper();
    comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.2;
    lim.threshold.value = -7; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.09;
    const N = 2049, span = 4, c = new Float32Array(N);
    for (let i = 0; i < N; i++) { const x = (i / (N - 1) * 2 - 1) * span, a = Math.abs(x); c[i] = Math.sign(x) * (a < 0.7 ? a : 0.7 + 0.27 * Math.tanh((a - 0.7) / 0.27)); }
    pre.gain.value = 1 / span; clip.curve = c;
    comp.connect(lim).connect(pre).connect(clip).connect(dest);
    return comp;
  }

  // Plays a sound into `out`. `far` 0..1 dulls it with distance.
  function play(name, out, t, { pitch = 1, gain = 1, pan = 0, far = 0, reverb = null } = {}) {
    const s = S[name];
    if (!s) return false;
    const g = ctx.createGain(), lp = ctx.createBiquadFilter(), pn = ctx.createStereoPanner();
    g.gain.value = gain; lp.type = 'lowpass'; lp.frequency.value = Math.min(ctx.sampleRate * 0.49, 18000 * Math.pow(0.05, far) + 300); pn.pan.value = Math.max(-1, Math.min(1, pan));
    g.connect(lp).connect(pn).connect(out);
    let send = null;
    if (reverb && s.wet) { send = ctx.createGain(); send.gain.value = s.wet * (0.45 + far * 0.7); lp.connect(send).connect(reverb); }
    s.fn(g, t, pitch);
    return { len: s.len, off() { g.disconnect(); lp.disconnect(); pn.disconnect(); send?.disconnect(); } };
  }

  return { ctx, white, brown, curve, impulse, noise, tone, env, play, createMaster, names: Object.keys(S), sounds: S, rnd };
}

export const hornFor = (type) => ({ auto: 'horn_auto', taxi: 'horn_taxi', bus: 'horn_bus', van: 'horn_taxi', bike: 'horn_bike', scooter: 'horn_bike' }[type] || 'horn_car');

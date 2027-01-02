// Generative radio: ten fictional stations, each with its own tempo, scale, kit, harmony and
// melody rules, composed bar by bar as it plays. All music is original and made here. Owner: PLAY.
import { makeStream } from '../core/rng.js';

const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const PC = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10], yaman: [0, 2, 4, 6, 7, 9, 11], bhairavi: [0, 1, 3, 5, 7, 8, 10], bhupali: [0, 2, 4, 7, 9], charukeshi: [0, 2, 4, 5, 7, 8, 10] };

// Patterns are 16 steps. x = hit, o = soft hit.
const P = (s) => [...s].map((c) => (c === 'x' ? 1 : c === 'o' ? 0.45 : 0));

export const STATIONS = [
  { id: 'necklace', name: 'Radio Necklace 91.7', style: 'neon disco', bpm: 114, root: 45, scale: 'dorian', prog: [[0, 7], [5, 7], [3, 7], [4, 7]], ident: [72, 76, 79, 84] },
  { id: 'gully', name: 'Gully Dhol 98.9', style: 'street dhol', bpm: 102, root: 50, scale: 'charukeshi', prog: [[0, 5], [0, 5], [5, 5], [4, 5]], ident: [74, 74, 78, 81] },
  { id: 'irani', name: 'Irani Café 640 AM', style: 'old café swing', bpm: 132, root: 46, scale: 'major', prog: [[0, 7], [5, 7], [1, 7], [4, 7], [2, 7], [5, 7], [1, 7], [4, 7]], swing: 0.3, ident: [70, 74, 77, 79] },
  { id: 'monsoon', name: 'Monsoon Static 104.2', style: 'rain ambient', bpm: 68, root: 48, scale: 'yaman', prog: [[0, 5], [4, 5], [1, 5], [0, 5]], ident: [72, 78, 79, 83] },
  { id: 'local', name: 'Last Local 100.6', style: 'fast breaks', bpm: 168, root: 41, scale: 'minor', prog: [[0, 7], [5, 7], [2, 7], [6, 7]], ident: [65, 72, 68, 77] },
  { id: 'baraat', name: 'Baraat Brass 102.8', style: 'wedding brass band', bpm: 124, root: 53, scale: 'major', prog: [[0, 7], [3, 7], [4, 7], [0, 7]], ident: [77, 81, 84, 89] },
  { id: 'mehfil', name: 'Mehfil 88.4', style: 'slow harmonium waltz', bpm: 80, root: 48, scale: 'bhairavi', bar: 12, prog: [[0, 7], [5, 7], [6, 7], [0, 7]], ident: [72, 75, 73, 72] },
  { id: 'dubdepot', name: 'Dub Depot 90.3', style: 'dockside dub', bpm: 74, root: 43, scale: 'dorian', prog: [[0, 7], [0, 7], [3, 7], [0, 7]], ident: [67, 70, 74, 67] },
  { id: 'token', name: 'One Token 107.1', style: 'arcade chip tunes', bpm: 150, root: 48, scale: 'bhupali', prog: [[0, 5], [3, 5], [4, 5], [1, 5]], ident: [84, 88, 91, 96] },
  { id: 'surf', name: 'Chowpatty Surf 96.6', style: 'surf guitar', bpm: 164, root: 52, scale: 'charukeshi', prog: [[0, 7], [0, 7], [3, 7], [4, 7]], ident: [76, 80, 83, 88] },
];

export function createRadio(syn, out) {
  const { ctx, noise, tone } = syn;
  const bus = ctx.createGain(); bus.gain.value = 0; bus.connect(out);
  let st = null, chain = null, step = 0, nextT = 0, rng = null, motif = [], on = false;

  const deg = (s, d, oct = 0) => { const sc = PC[s.scale]; const n = sc.length; return s.root + 12 * oct + 12 * Math.floor(d / n) + sc[((d % n) + n) % n]; };

  // ---------- instruments ----------
  const kick = (o, t, g = 1, f = 130) => { tone(o, t, { f, f2: 42, a: 0.001, d: 0.17, g: 0.9 * g }); noise(o, t, { type: 'highpass', f: 3000, d: 0.008, g: 0.16 * g }); };
  const snare = (o, t, g = 1) => { noise(o, t, { f: 1900, q: 0.6, d: 0.13, g: 0.5 * g }); tone(o, t, { type: 'triangle', f: 205, f2: 150, d: 0.08, g: 0.3 * g }); };
  const clap = (o, t, g = 1) => { for (const d of [0, 0.011, 0.023]) noise(o, t + d, { f: 1350, q: 1.4, d: 0.07, g: 0.34 * g }); };
  const hat = (o, t, g = 1, d = 0.03) => noise(o, t, { type: 'highpass', f: 7600, d, g: 0.2 * g });
  const brush = (o, t, g = 1) => noise(o, t, { type: 'bandpass', f: 4200, q: 0.5, a: 0.02, d: 0.11, g: 0.15 * g });
  const dholLo = (o, t, g = 1) => { tone(o, t, { f: 108, f2: 62, a: 0.001, d: 0.24, g: 0.95 * g }); noise(o, t, { type: 'lowpass', f: 700, d: 0.03, g: 0.4 * g }); };
  const dholHi = (o, t, g = 1) => { tone(o, t, { type: 'triangle', f: 400, f2: 330, a: 0.001, d: 0.055, g: 0.4 * g }); noise(o, t, { f: 2500, q: 2, d: 0.028, g: 0.42 * g }); };
  const tabla = (o, t, g = 1, f = 294) => { tone(o, t, { f, f2: f * 0.97, a: 0.001, d: 0.2, g: 0.32 * g }); tone(o, t, { f: f * 2.02, a: 0.001, d: 0.06, g: 0.1 * g }); };
  const pluck = (o, t, m, d, g, type = 'sawtooth', cut = 1400) => {
    const f = ctx.createBiquadFilter(), v = ctx.createGain(), a = ctx.createOscillator(); f.type = 'lowpass'; f.Q.value = 3; f.frequency.setValueAtTime(cut * 2.4, t); f.frequency.exponentialRampToValueAtTime(cut * 0.4, t + d);
    a.type = type; a.frequency.value = hz(m); syn.env(v, t, 0.004, g, d); a.connect(f).connect(v).connect(o); a.start(t); a.stop(t + d + 0.05);
  };
  const pad = (o, t, notes, d, g, cut = 900) => {
    const f = ctx.createBiquadFilter(), v = ctx.createGain(); f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 0.6;
    v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + d * 0.3); v.gain.setValueAtTime(g, t + d * 0.7); v.gain.linearRampToValueAtTime(0.0001, t + d * 1.12); f.connect(v).connect(o);
    for (const m of notes) for (const dt of [-7, 6]) { const a = ctx.createOscillator(); a.type = 'sawtooth'; a.detune.value = dt; a.frequency.value = hz(m); a.connect(f); a.start(t); a.stop(t + d * 1.14); }
  };
  const stab = (o, t, notes, d, g, type = 'square', cut = 1700) => { for (const m of notes) pluck(o, t, m, d, g, type, cut); };
  // A lead with vibrato and a slide into the note.
  const lead = (o, t, m, d, g, { type = 'sawtooth', cut = 2400, vib = 5.5, depth = 14, from = null } = {}) => {
    const a = ctx.createOscillator(), l = ctx.createOscillator(), ld = ctx.createGain(), f = ctx.createBiquadFilter(), v = ctx.createGain();
    a.type = type; a.frequency.setValueAtTime(hz(from ?? m), t); a.frequency.exponentialRampToValueAtTime(hz(m), t + 0.05); l.frequency.value = vib; ld.gain.setValueAtTime(0, t); ld.gain.linearRampToValueAtTime(depth, t + Math.min(0.4, d)); l.connect(ld).connect(a.detune);
    f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 1.2; v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + 0.025); v.gain.setValueAtTime(g * 0.85, t + d * 0.75); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
    a.connect(f).connect(v).connect(o); a.start(t); l.start(t); a.stop(t + d + 0.03); l.stop(t + d + 0.03);
  };

  // A motif of [step, scale degree, length]; repeated with small changes so tunes stay hummable.
  function compose(density, span, steps = 32) {
    const m = []; let d = Math.floor(rng.next() * 3) * 2;
    for (let i = 0; i < steps;) { const len = rng.pick(density); if (rng.chance(0.78)) m.push([i, d, len]); d += rng.pick([-2, -1, -1, 1, 1, 2, i % 8 === 0 ? 3 : -3]); d = Math.max(-2, Math.min(span, d)); i += len; }
    if (m.length) m[m.length - 1][1] = 0;
    return m;
  }

  // ---------- arrangements, one 16th step at a time ----------
  const PLAY = {
    necklace(o, t, i, bar, s, sp) {
      const b = i % 16, sec = Math.floor(bar / 8) % 4, [c] = s.prog[bar % 4];
      if (b % 4 === 0) kick(o, t, sec === 3 && bar % 8 < 4 ? 0 : 1);
      if (b % 8 === 4) clap(o, t); if (b % 4 === 2) hat(o, t, 1.2, 0.09); if (b % 2 === 1) hat(o, t, 0.4);
      if (b % 2 === 0) pluck(o, t, deg(s, c, b % 4 === 2 ? 0 : -1), sp * 1.7, 0.3, 'sawtooth', 520);
      if ([3, 6, 11, 14].includes(b) && sec > 0) stab(o, t, [0, 2, 4, 6].map((k) => deg(s, c + k, 1)), 0.12, 0.05);
      if (b === 0) pad(o, t, [0, 2, 4].map((k) => deg(s, c + k, 1)), sp * 16, 0.035, 1100);
      if (sec >= 1) for (const [at, d, l] of motif) if (at === i % 32) lead(o, t, deg(s, d, 3), l * sp * 0.95, 0.09, { type: 'square', cut: 2800, vib: 6 });
    },
    gully(o, t, i, bar, s, sp) {
      const b = i % 16, lo = P('x..x..x.x..x....'), hi = P('..xo.xxo..xo.xxx'), sec = Math.floor(bar / 4) % 4, fill = bar % 4 === 3 && b > 7;
      const v = 0.9 + rng.next() * 0.2;
      if (lo[b]) dholLo(o, t, v); if (hi[b]) dholHi(o, t, hi[b] * v); if (fill && b % 2) dholHi(o, t, 0.8);
      if (b % 4 === 0) { kick(o, t, 0.6, 105); } if (b % 2 === 0) hat(o, t, 0.5); if (b % 8 === 4) clap(o, t, 0.8);
      const [c] = s.prog[bar % 4];
      if ([0, 3, 6, 10].includes(b)) pluck(o, t, deg(s, c, -1), sp * 2.2, 0.32, 'square', 420);
      if (sec) for (const [at, d, l] of motif) if (at === i % 32) { lead(o, t, deg(s, d, 2), l * sp, 0.1, { cut: 3000, depth: 26, from: deg(s, d + 1, 2) }); if (sec === 3) lead(o, t, deg(s, d - 2, 2), l * sp, 0.06, { cut: 2200 }); }
    },
    irani(o, t, i, bar, s, sp) {
      const b = i % 16, chord = s.prog[Math.floor(bar / 1) % 8][0], nxt = s.prog[(bar + 1) % 8][0], sec = Math.floor(bar / 8) % 3;
      if (b % 4 === 0) { const w = [chord, chord + 2, chord + 4, nxt + (nxt > chord ? -1 : 1)][b / 4]; pluck(o, t, deg(s, w, -1), sp * 3.6, 0.5, 'triangle', 700); brush(o, t, 0.8); }
      if (b % 8 === 4) { brush(o, t, 1.4); hat(o, t, 0.5); } if (b % 8 === 6) brush(o, t, 0.7);
      if ([2, 8, 14].includes(b) && rng.chance(0.75)) stab(o, t, [2, 4, 6, 8].map((k) => deg(s, chord + k, 0)), 0.2, 0.09, 'triangle', 1900);
      for (const [at, d, l] of motif) if (at === i % 32 && (sec !== 1 || rng.chance(0.55))) lead(o, t, deg(s, d + (chord % 2), sec === 1 ? 1 : 2), l * sp * 0.9, 0.17, { type: sec === 1 ? 'sawtooth' : 'triangle', cut: sec === 1 ? 1200 : 2600, vib: 5, depth: 20 });
    },
    monsoon(o, t, i, bar, s, sp) {
      const b = i % 16, [c] = s.prog[Math.floor(bar / 2) % 4];
      // Tanpura-like drone: Pa Sa Sa sa.
      if (b % 4 === 0) { const m = [s.root - 5, s.root, s.root, s.root - 12][b / 4]; pluck(o, t, m + 12, sp * 11, 0.13, 'sawtooth', 1500); pluck(o, t + 0.012, m + 24, sp * 8, 0.035, 'sawtooth', 2600); }
      if (b === 0 && bar % 2 === 0) pad(o, t, [0, 2, 4, 6].map((k) => deg(s, c + k, 1)), sp * 32, 0.05, 700);
      if (bar > 3) { if ([0, 6, 10].includes(b)) tabla(o, t, 0.8, 98); if ([4, 7, 12, 14].includes(b)) tabla(o, t, 0.55, 294); }
      for (const [at, d, l] of motif) if (at === i % 32 && rng.chance(0.8)) lead(o, t, deg(s, d, 2), l * sp * 1.6, 0.1, { type: 'triangle', cut: 1800, vib: 4.6, depth: 24, from: deg(s, d - 1, 2) });
    },
    local(o, t, i, bar, s, sp) {
      const b = i % 16, k = P(bar % 2 ? 'x..x......x.x...' : 'x.........x..o..'), sn = P(bar % 4 === 3 ? '....x..o.x..x.xx' : '....x..o.o..x..o'), sec = Math.floor(bar / 8) % 3, [c] = s.prog[Math.floor(bar / 2) % 4];
      if (k[b]) kick(o, t, k[b], 150); if (sn[b]) snare(o, t, sn[b]); hat(o, t, b % 2 ? 0.45 : 0.9);
      // Rail joints: the da-dum da-dum of a fast local.
      if (b === 0 || b === 1 || b === 8 || b === 9) noise(o, t, { type: 'bandpass', f: 320, q: 4, d: 0.05, g: 0.35 });
      if (b === 0 || b === 6 || b === 10) pluck(o, t, deg(s, c, 0), sp * (b === 0 ? 5 : 3), 0.42, 'sawtooth', 300);
      if (b === 0 && bar % 2 === 0) pad(o, t, [0, 2, 4, 6].map((q) => deg(s, c + q, 2)), sp * 32, 0.035, 1500);
      if (sec > 0 && b % 2 === 0) { const arp = [0, 4, 2, 6, 4, 8, 6, 2][(i / 2) % 8]; pluck(o, t, deg(s, c + arp, 3), sp * 1.6, 0.07, 'square', 2200); }
      if (sec === 2) for (const [at, d, l] of motif) if (at === i % 32) lead(o, t, deg(s, d, 3), l * sp, 0.075, { cut: 3200 });
    },
  };

  // The five newer stations, each from its own instruments.
  const horn = (o, t, m, d, g) => { lead(o, t, m, d, g, { type: 'sawtooth', cut: 2100, vib: 5, depth: 9, from: m - 1 }); lead(o, t + 0.008, m, d, g * 0.6, { type: 'square', cut: 1300, depth: 6 }); };
  const reed = (o, t, m, d, g) => { for (const [k, q] of [[0, 1], [12, 0.45], [-12, 0.4]]) lead(o, t, m + k, d, g * q, { type: 'square', cut: 1250, vib: 4, depth: 5 }); };
  const chip = (o, t, m, d, g, type = 'square') => tone(o, t, { type, f: hz(m), a: 0.001, hold: d * 0.7, d: 0.02, g });
  const twang = (o, t, m, d, g) => { pluck(o, t, m, d, g, 'sawtooth', 2600); pluck(o, t + 0.05, m, d * 0.7, g * 0.4, 'triangle', 3400); };
  Object.assign(PLAY, {
    baraat(o, t, i, bar, s, sp) {
      const b = i % 16, [c] = s.prog[bar % 4], sec = Math.floor(bar / 4) % 3;
      // Oom-pah: tuba and bass drum on the beat, horns and snare off it.
      if (b % 8 === 0) { kick(o, t, 1, 95); horn(o, t, deg(s, c, -2), sp * 3, 0.26); } if (b % 8 === 4) { kick(o, t, 0.7, 95); horn(o, t, deg(s, c + 4, -3), sp * 3, 0.24); }
      if (b % 4 === 2) for (const k of [0, 2, 4]) horn(o, t, deg(s, c + k, 0), sp * 1.3, 0.05);
      const sn = [0.25, 0, 0.7, 0.3, 0.25, 0, 0.7, 0.5][b % 8]; if (sn) snare(o, t, sn); if (b === 0 && bar % 2 === 0) noise(o, t, { type: 'highpass', f: 5200, d: 0.5, g: 0.2 });
      for (const [at, d, l] of motif) if (at === i % 32) { horn(o, t, deg(s, d, 1), l * sp * 0.9, 0.13); if (sec) horn(o, t, deg(s, d + 2, 1), l * sp * 0.9, 0.08); if (sec === 2) tone(o, t, { type: 'triangle', f: hz(deg(s, d, 2)), hold: l * sp * 0.6, d: 0.08, g: 0.08 }); }
    },
    mehfil(o, t, i, bar, s, sp) {
      const b = i % 12, [c] = s.prog[Math.floor(bar / 2) % 4];
      if (b === 0) for (const k of [0, 2, 4]) reed(o, t, deg(s, c + k, 0), sp * 11.6, 0.035);
      if (b === 0) tabla(o, t, 1.2, 92); if (b === 4 || b === 8) tabla(o, t, 0.7, 262); if (b === 10 && bar % 2) tabla(o, t, 0.5, 262);
      for (const [at, d, l] of motif) if (at === i % 48) reed(o, t, deg(s, d, 1), l * sp * 0.98, 0.13);
    },
    dubdepot(o, t, i, bar, s, sp) {
      const b = i % 16, [c] = s.prog[bar % 4], sec = Math.floor(bar / 4) % 3;
      if (b === 8) { kick(o, t, 1.1, 110); tone(o, t, { type: 'triangle', f: 800, d: 0.04, g: 0.25 }); } if (b % 4 === 2) hat(o, t, 0.4, 0.05);
      const line = [0, null, null, 0, null, null, 2, null, 4, null, null, 2, null, 0, null, null][b];
      if (line !== null && (bar % 4 !== 3 || b < 8)) tone(o, t, { type: 'sine', f: hz(deg(s, c + line, -1)), a: 0.01, hold: sp * 1.6, d: 0.12, g: 0.75 });
      if (b % 8 === 4 && sec !== 2) stab(o, t, [0, 2, 4].map((k) => deg(s, c + k, 2)), 0.09, 0.13, 'sawtooth', 1500);
      if (sec > 0) for (const [at, d, l] of motif) if (at === i % 32 && at < 14) lead(o, t, deg(s, d, 2), l * sp * 0.8, 0.12, { type: 'triangle', cut: 1700, vib: 5.5, depth: 18 });
    },
    token(o, t, i, bar, s, sp) {
      const b = i % 16, [c] = s.prog[bar % 4], sec = Math.floor(bar / 8) % 2;
      chip(o, t, deg(s, c + [0, 2, 4][i % 3], 2), sp * 0.9, 0.055); // three-note arpeggio, one voice
      if (b % 2 === 0) chip(o, t, deg(s, c, b % 4 ? 0 : -1), sp * 1.6, 0.2, 'triangle');
      if (b % 8 === 0) tone(o, t, { type: 'square', f: 220, f2: 50, d: 0.07, g: 0.2 }); if (b % 8 === 4) noise(o, t, { type: 'highpass', f: 2500, d: 0.07, g: 0.22 }); if (b % 2) noise(o, t, { type: 'highpass', f: 9000, d: 0.012, g: 0.12 });
      for (const [at, d, l] of motif) if (at === i % 32) { chip(o, t, deg(s, d, 3), l * sp * 0.8, 0.13); if (sec) chip(o, t + sp * 1.5, deg(s, d, 3), l * sp * 0.5, 0.05); }
    },
    surf(o, t, i, bar, s, sp) {
      const b = i % 16, [c] = s.prog[Math.floor(bar / 2) % 4];
      if (b % 8 === 0 || b === 10) kick(o, t, 0.8, 140); if (b % 8 === 4 || b === 6) snare(o, t, 0.8); if (b % 2 === 0) hat(o, t, 0.7, 0.05); if (b === 0 && bar % 8 === 0) noise(o, t, { type: 'highpass', f: 4200, d: 0.9, g: 0.3 });
      if (b % 2 === 0) pluck(o, t, deg(s, c + [0, 0, 4, 0, 2, 0, 4, 2][b / 2], -1), sp * 1.8, 0.34, 'triangle', 800);
      // Fast picking: every note is struck again and again for as long as it lasts.
      for (const [at, d, l] of motif) for (let k = 0; k < l; k++) if (at + k === i % 32) twang(o, t, deg(s, d, 1), sp * 1.5, k ? 0.17 : 0.27);
    },
  });
  const beats = (s) => ({ mehfil: [4, 4, 8, 2], monsoon: [4, 6, 8], irani: [2, 2, 4, 3], surf: [2, 4, 4, 6], baraat: [2, 2, 4, 1] }[s.id] || [1, 2, 2, 3, 4]);
  const tune = (s) => compose(beats(s), s.id === 'monsoon' ? 7 : 6, s.id === 'mehfil' ? 48 : 32);

  function ident(s, o, t) {
    // A short bell-and-brass jingle; every station has its own four notes.
    s.ident.forEach((m, i) => { const at = t + i * 0.16; for (const [r, g] of [[1, 0.2], [2.01, 0.07], [3.02, 0.03]]) tone(o, at, { f: hz(m) * r, d: 0.7, g, a: 0.002 }); tone(o, at, { type: 'sawtooth', f: hz(m - 12), hold: 0.08, d: 0.1, g: 0.05 }); });
    return 1.25;
  }

  function buildChain(s) {
    const input = ctx.createGain(); let last = input;
    if (s.id === 'irani') { // the AM set on the counter: narrow, warm, crackling
      const hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), ws = ctx.createWaveShaper(); hp.type = 'highpass'; hp.frequency.value = 260; lp.type = 'lowpass'; lp.frequency.value = 3400; ws.curve = syn.curve; input.gain.value = 0.55; input.connect(hp).connect(ws).connect(lp); last = lp;
    } else if (s.id === 'monsoon' || s.id === 'dubdepot' || s.id === 'surf') { const dl = ctx.createDelay(1), fb = ctx.createGain(), wet = ctx.createGain(); const [dt, f, w] = { monsoon: [0.44, 0.42, 0.4], dubdepot: [60 / 74 * 0.75, 0.55, 0.5], surf: [0.11, 0.35, 0.35] }[s.id]; dl.delayTime.value = dt; fb.gain.value = f; wet.gain.value = w; input.connect(dl).connect(fb).connect(dl); dl.connect(wet); last = ctx.createGain(); input.connect(last); wet.connect(last); }
    const g = ctx.createGain(); g.gain.value = 1; last.connect(g).connect(bus);
    return { input, out: g };
  }

  function start(id, at = ctx.currentTime + 0.05) {
    if (chain) { const c = chain; c.out.gain.setTargetAtTime(0, ctx.currentTime, 0.04); setTimeout(() => c.out.disconnect(), 400); }
    st = STATIONS.find((s) => s.id === id) || null;
    if (!st) { chain = null; return; }
    rng = makeStream(st.id.length * 7919 + st.bpm + Math.floor(syn.rnd.next() * 1e6));
    motif = tune(st);
    chain = buildChain(st);
    noise(chain.input, at, { f: 2400, q: 0.5, a: 0.02, d: 0.16, g: 0.22 }); // tuning burst
    nextT = at + 0.2 + ident(st, chain.input, at + 0.2); step = 0;
  }
  function schedule(until) {
    if (!st || !chain) return;
    const sp = 60 / st.bpm / 4;
    if (nextT < ctx.currentTime - 0.5) nextT = ctx.currentTime + 0.05; // woke from a stall
    while (nextT < until) {
      const bar = Math.floor(step / (st.bar || 16)), sw = st.swing && step % 4 === 2 ? sp * st.swing : 0;
      PLAY[st.id](chain.input, nextT + sw, step, bar, st, sp);
      step++; nextT += sp;
      if (step % (st.bar ? 288 : 256) === 0) motif = tune(st);
      if (step % (st.bar ? 576 : 1024) === 0) nextT += ident(st, chain.input, nextT + 0.1) + 0.3;
    }
  }

  return {
    bus, start, schedule, STATIONS,
    get station() { return st; },
    setOn(v, level = 0.5) { on = v; bus.gain.setTargetAtTime(v ? level : 0, ctx.currentTime, 0.12); },
    get on() { return on; },
  };
}

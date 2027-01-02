// One-shot sounds of vehicles (impacts, doors, starters, horns) and of the weapons that came after
// the first four; and which of them an unknown weapon id should use. Owner: PLAY.
import { HORNS, hornFor, hornShare } from './engines.js';

export function moreSounds({ ctx, noise, tone, rnd, brown }) {
  const crank = (o, t, n, gap, f, len, g, nf, ng) => { for (let i = 0; i < n; i++) { const s = t + i * gap; tone(o, s, { type: 'sawtooth', f: f * (i % 2 ? 1.1 : 0.96), a: gap * 0.15, d: len, g }); noise(o, s, { f: nf, q: 1.5, a: gap * 0.12, d: len * 0.8, g: ng }); } };
  const S = {
    // ---- impacts, by weight ----
    tap: { len: 0.25, fn(o, t, p) { tone(o, t, { f: 190 * p, f2: 90, d: 0.05, g: 0.4, a: 0.001 }); noise(o, t, { f: 1500 * p, q: 1.4, a: 0.001, d: 0.035, g: 0.5 }); } },
    crunch: { len: 0.7, wet: 0.15, fn(o, t, p) { for (let i = 0; i < 6; i++) noise(o, t + i * 0.035 + rnd.next() * 0.03, { f: (700 + rnd.next() * 1900) * p, q: 2.5, a: 0.001, d: 0.05 + rnd.next() * 0.06, g: 0.75 - i * 0.09 }); tone(o, t, { type: 'triangle', f: 340 * p, f2: 160, d: 0.12, g: 0.25, a: 0.001 }); } },
    thud: { len: 1.2, wet: 0.35, fn(o, t, p) { tone(o, t, { f: 74 * p, f2: 26, d: 0.5, g: 0.9, a: 0.002 }); noise(o, t, { type: 'lowpass', f: 420 * p, f2: 70, a: 0.002, d: 0.35, g: 1 }); } },
    glass: { len: 1.3, wet: 0.3, fn(o, t, p) { noise(o, t, { type: 'highpass', f: 4200, a: 0.001, d: 0.09, g: 0.5 }); for (let i = 0; i < 16; i++) tone(o, t + 0.02 + rnd.next() ** 1.7 * 0.75, { f: (2600 + rnd.next() * 5200) * p, d: 0.03 + rnd.next() * 0.09, g: 0.07, a: 0.001 }); } },
    clang: { len: 0.9, wet: 0.3, fn(o, t, p) { for (const [f, g] of [[410, 0.2], [987, 0.14], [1630, 0.1], [2740, 0.06]]) tone(o, t, { type: 'triangle', f: f * p, d: 0.45, g, a: 0.001 }); noise(o, t, { f: 2200, q: 1, a: 0.001, d: 0.05, g: 0.6 }); } },
    // ---- doors, stands, air ----
    door_open: { len: 0.4, fn(o, t, p) { noise(o, t, { f: 1900 * p, q: 5, a: 0.001, d: 0.025, g: 0.6 }); noise(o, t + 0.05, { f: 850 * p, q: 3, d: 0.05, g: 0.4 }); tone(o, t + 0.09, { type: 'sawtooth', f: 310 * p, f2: 420 * p, a: 0.05, d: 0.12, g: 0.018 }); } },
    door_shut: { len: 0.4, fn(o, t, p) { tone(o, t, { f: 118 * p, f2: 52, d: 0.11, g: 0.7, a: 0.002 }); noise(o, t, { type: 'lowpass', f: 900 * p, a: 0.001, d: 0.07, g: 0.6 }); noise(o, t + 0.018, { f: 2100 * p, q: 4, a: 0.001, d: 0.03, g: 0.4 }); } },
    door_tin: { len: 0.5, fn(o, t, p) { tone(o, t, { f: 180 * p, f2: 90, d: 0.07, g: 0.4, a: 0.001 }); for (const f of [530, 890, 1480]) tone(o, t, { type: 'triangle', f: f * p, d: 0.13, g: 0.1, a: 0.001 }); noise(o, t, { f: 1500 * p, q: 1, a: 0.001, d: 0.06, g: 0.6 }); for (let i = 1; i < 4; i++) noise(o, t + i * 0.045, { f: 2600, q: 5, d: 0.02, g: 0.35 / i }); } },
    stand: { len: 0.3, fn(o, t, p) { noise(o, t, { f: 2300 * p, q: 6, a: 0.001, d: 0.03, g: 0.6 }); tone(o, t + 0.04, { type: 'triangle', f: 720 * p, d: 0.07, g: 0.2, a: 0.001 }); } },
    airbrake: { len: 1, wet: 0.15, fn(o, t, p) { noise(o, t, { type: 'highpass', f: 2600 * p, a: 0.006, d: 0.5, g: 0.5 }); noise(o, t, { f: 1500 * p, f2: 700, q: 0.8, a: 0.004, d: 0.28, g: 0.5 }); } },
    airdoor: { len: 1.4, wet: 0.15, fn(o, t, p) { noise(o, t, { f: 3300 * p, f2: 1900, q: 0.8, a: 0.03, d: 0.62, g: 0.5 }); noise(o, t + 0.6, { type: 'lowpass', f: 600, d: 0.1, g: 0.6 }); tone(o, t + 0.6, { f: 95, f2: 50, d: 0.12, g: 0.4 }); } },
    // ---- starters: the engine voice comes in as they end (CATCH in traffic.js) ----
    start_petrol: { len: 0.8, fn(o, t, p) { crank(o, t, 6, 0.085, 118 * p, 0.07, 0.17, 1300, 0.22); } },
    start_oldpetrol: { len: 1.3, fn(o, t, p) { crank(o, t, 9, 0.12, 80 * p, 0.09, 0.2, 900, 0.34); tone(o, t, { type: 'triangle', f: 520, f2: 610, hold: 0.8, a: 0.1, d: 0.1, g: 0.04 }); } },
    start_diesel: { len: 1.1, fn(o, t, p) { crank(o, t, 6, 0.13, 66 * p, 0.11, 0.3, 1500, 0.4); } },
    start_bus: { len: 1.7, fn(o, t, p) { noise(o, t, { type: 'highpass', f: 2600, a: 0.01, d: 0.18, g: 0.3 }); crank(o, t + 0.15, 7, 0.17, 44 * p, 0.15, 0.4, 700, 0.5); } },
    start_sport: { len: 1.1, wet: 0.1, fn(o, t, p) { crank(o, t, 5, 0.06, 180 * p, 0.05, 0.17, 1900, 0.24); noise(o, t + 0.33, { type: 'lowpass', f: 2600 * p, f2: 400, a: 0.004, d: 0.24, g: 0.8 }); } },
    start_kick: { len: 0.7, fn(o, t, p) { for (const [d, g] of [[0, 0.5], [0.3, 0.8]]) { noise(o, t + d, { f: 700 * p, f2: 1500 * p, q: 1.6, a: 0.05, d: 0.09, g }); tone(o, t + d + 0.09, { f: 130 * p, f2: 60, d: 0.07, g: g * 0.7, a: 0.002 }); } } },
    start_button: { len: 0.5, fn(o, t, p) { crank(o, t, 5, 0.06, 270 * p, 0.05, 0.13, 2500, 0.18); } },
    start_boat: { len: 0.9, fn(o, t, p) { crank(o, t, 6, 0.1, 112 * p, 0.08, 0.2, 700, 0.3); noise(o, t, { type: 'lowpass', f: 700, a: 0.1, d: 0.5, g: 0.5, src: brown }); } },
    engine_off: { len: 0.7, fn(o, t, p) { for (let i = 0; i < 4; i++) tone(o, t + i * (0.06 + i * 0.012), { type: 'triangle', f: (92 - i * 13) * p, f2: 40, d: 0.07, g: 0.5 - i * 0.1, a: 0.004 }); noise(o, t + 0.05, { type: 'lowpass', f: 700 * p, f2: 120, d: 0.25, g: 0.35 }); } },
    // A car about to go up: hot metal pinging, faster and higher until it does.
    hotping: { len: 0.35, fn(o, t, p) { tone(o, t, { type: 'triangle', f: 1240 * p, d: 0.11, g: 0.3, a: 0.001 }); tone(o, t, { f: 1967 * p, d: 0.07, g: 0.16, a: 0.001 }); noise(o, t, { type: 'highpass', f: 3000, a: 0.001, d: 0.09, g: 0.22 }); } },
    rail: { len: 0.5, fn(o, t, p) { for (const d of [0, 0.13]) { tone(o, t + d, { f: 130 * p, f2: 62, d: 0.07, g: 0.6, a: 0.001 }); noise(o, t + d, { f: 1900 * p, q: 2, a: 0.001, d: 0.04, g: 0.5 }); } } },
    // ---- weapons, by class ----
    smg: { len: 0.35, wet: 0.3, fn(o, t, p) { noise(o, t, { type: 'highpass', f: 1300 * p, a: 0.001, d: 0.045, g: 0.55 }); noise(o, t, { type: 'lowpass', f: 4400 * p, f2: 500, a: 0.001, d: 0.08, g: 0.8 }); tone(o, t, { type: 'triangle', f: 300 * p, f2: 90, d: 0.05, g: 0.5, a: 0.001 }); } },
    revolver: { len: 0.9, wet: 0.45, fn(o, t, p) { noise(o, t, { type: 'lowpass', f: 5600 * p, f2: 260, a: 0.001, d: 0.24, g: 1 }); tone(o, t, { f: 165 * p, f2: 38, d: 0.18, g: 0.9, a: 0.001 }); noise(o, t + 0.16, { f: 2100, q: 6, d: 0.03, g: 0.2 }); } },
    katta: { len: 0.8, wet: 0.35, fn(o, t, p) { noise(o, t, { type: 'lowpass', f: 3400 * p, f2: 300, a: 0.001, d: 0.2, g: 1.1 }); noise(o, t + 0.012, { f: 1100 * p, q: 3, a: 0.001, d: 0.12, g: 0.7 }); tone(o, t, { f: 240 * p, f2: 60, d: 0.1, g: 0.6, a: 0.001 }); for (const f of [830, 1390]) tone(o, t + 0.02, { type: 'triangle', f: f * p, d: 0.16, g: 0.08 }); } },
    sniper: { len: 1.8, wet: 0.8, fn(o, t, p) { noise(o, t, { type: 'highpass', f: 1800 * p, a: 0.001, d: 0.05, g: 0.7 }); noise(o, t, { type: 'lowpass', f: 5200 * p, f2: 140, a: 0.001, d: 0.5, g: 0.95 }); tone(o, t, { f: 150 * p, f2: 30, d: 0.32, g: 0.8, a: 0.001 }); noise(o, t + 0.62, { f: 1700, q: 5, d: 0.05, g: 0.28 }); noise(o, t + 0.82, { f: 2300, q: 5, d: 0.05, g: 0.28 }); } },
    swing_heavy: { len: 0.35, fn(o, t, p) { noise(o, t, { f: 260 * p, f2: 900 * p, q: 1.8, a: 0.09, d: 0.14, g: 0.7 }); } },
    slash: { len: 0.3, fn(o, t, p) { noise(o, t, { f: 1800 * p, f2: 4600 * p, q: 2.4, a: 0.04, d: 0.08, g: 0.45 }); tone(o, t + 0.03, { f: 3900 * p, f2: 3300 * p, a: 0.01, d: 0.12, g: 0.025 }); } },
    thwack: { len: 0.35, fn(o, t, p) { tone(o, t, { f: 210 * p, f2: 62, d: 0.1, g: 0.8, a: 0.001 }); noise(o, t, { f: 1250 * p, q: 2, a: 0.001, d: 0.045, g: 0.9 }); noise(o, t, { type: 'lowpass', f: 800, d: 0.09, g: 0.6 }); } },
    stab: { len: 0.3, fn(o, t, p) { noise(o, t, { f: 2600 * p, q: 3, a: 0.001, d: 0.03, g: 0.35 }); noise(o, t + 0.02, { type: 'lowpass', f: 1100 * p, f2: 300, a: 0.004, d: 0.1, g: 0.8 }); } },
    firebomb: { len: 2.2, wet: 0.4, fn(o, t, p) { noise(o, t, { type: 'highpass', f: 3600, a: 0.001, d: 0.09, g: 0.6 }); for (let i = 0; i < 9; i++) tone(o, t + rnd.next() * 0.25, { f: (2800 + rnd.next() * 4200) * p, d: 0.05, g: 0.07, a: 0.001 }); noise(o, t + 0.07, { type: 'lowpass', f: 260 * p, f2: 1500, a: 0.16, d: 1.2, g: 0.95 }); tone(o, t + 0.07, { f: 62, f2: 34, a: 0.08, d: 0.5, g: 0.5 }); } },
  };
  // Horns for honks no voice is free to play; held horns are part of the vehicle voice.
  for (const [type, h] of Object.entries(HORNS)) {
    const beats = h.pat ? [[0, h.pat[0]], [h.pat[0] + h.pat[1], h.pat[2]]] : [[0, h.hold || (h.f[0] < 200 ? 0.6 : 0.24)]], [at, on] = beats[beats.length - 1];
    S[hornFor(type)] = { len: at + on + h.r + 0.15, wet: h.f[0] < 200 ? 0.3 : 0.12, fn(o, t, p) {
      const lp = ctx.createBiquadFilter(), bp = ctx.createBiquadFilter(), bg = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = h.lp; lp.Q.value = 0.5; bp.type = 'bandpass'; bp.frequency.value = h.bp[0]; bp.Q.value = h.bp[1]; bg.gain.value = h.bp[2] * 2;
      lp.connect(o); lp.connect(bp).connect(bg).connect(o);
      for (const [d, hold] of beats) for (const [i, f] of h.f.entries()) tone(lp, t + d, { type: h.wave, f: f * p, f2: h.bend ? f * p * h.bend : null, a: h.a, hold, d: h.r, g: h.g * hornShare(h, i) });
    } };
  }
  return S;
}

// The sound for a weapon id with none of its own: by its name, then by its numbers in WEAPONS.
// 'x_hit', 'x_swing' and 'x_throw' work too. Null when it is no weapon at all.
export function weaponSound(id, w) {
  const hit = /[_-]?(hit|impact|thud)$/i.test(id), swing = /[_-]?(swing|throw|miss)$/i.test(id), n = `${id} ${w?.name || ''} ${w?.kind || ''} ${w?.class || ''}`.toLowerCase().replace(/_/g, ' ');
  if (/petrol|molotov|firebomb|bottle/.test(n)) return swing ? 'swing' : 'firebomb';
  if (/grenade|bomb|rocket|launcher/.test(n)) return swing ? 'swing' : 'explosion';
  if (/knife|blade|sword|talwar|chopper|koyta|machete|sickle|razor/.test(n)) return hit ? 'stab' : 'slash';
  if (/\bbat\b|lathi|\bstick|\brod\b|\bpipe|hammer|crowbar|stump|\bclub|wrench|spanner/.test(n)) return hit ? 'thwack' : 'swing_heavy';
  if (w?.melee) return hit ? 'punch' : 'swing';
  if (/sniper|marksman|dragunov/.test(n)) return 'sniper';
  if (/shotgun/.test(n) || w?.pellets > 1) return 'shotgun';
  if (/\bsmg|submachine|\buzi|carbine|\bsten\b/.test(n)) return 'smg';
  if (/revolver|magnum/.test(n)) return 'revolver';
  if (/katta|country|\bdesi/.test(n)) return 'katta';
  if (/rifle/.test(n)) return 'rifle';
  if (/pistol|\bgun\b/.test(n) && !w) return 'pistol';
  if (!w || !(w.dmg > 0)) return null;
  return w.dmg >= 70 ? 'sniper' : w.interval < 0.13 && w.dmg < 24 ? 'smg' : w.interval < 0.2 ? 'rifle' : w.dmg >= 42 ? 'revolver' : 'pistol';
}

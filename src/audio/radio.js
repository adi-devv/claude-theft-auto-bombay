// The radio: eight original songs (songs.js) played by a small band (instruments.js), one on each
// station. A song goes round for as long as one listens, never struck quite the same twice. Owner: PLAY.
import { makeStream } from '../core/rng.js';
import { createInstruments } from './instruments.js';
import { SONGS, chord, tune } from './songs.js';

export const STATIONS = SONGS;

// Every part of a song worked out into lists of notes, a bar at a time.
function arrange(s) {
  const sections = s.form.map(([key, names]) => {
    const bars = s.chords[key].split(/\s+/).map((b) => b.split(',').map(chord)), parts = names.split(' ');
    return { bars, drums: parts.map((p) => s.drums[p]).filter(Boolean), bass: parts.filter((p) => s.bass[p]).map((p) => s.bass[p]), comp: parts.filter((p) => s.comp[p]).map((p) => s.comp[p]), tunes: parts.filter((p) => s.tunes[p]).map((p) => { const [inst, g, text] = s.tunes[p], t = tune(text); if (t.steps !== bars.length * 16) throw new Error(`${s.id} ${p}: ${t.steps} steps in ${bars.length} bars`); return { inst, g, at: new Map(t.notes.map((n, i) => [n.at, { ...n, from: n.slide && i ? t.notes[i - 1].m : null }])) }; }) };
  });
  return { ...s, sections, steps: sections.reduce((n, q) => n + q.bars.length * 16, 0) };
}
const songs = new Map(), songOf = (id) => { if (!songs.has(id)) { const s = SONGS.find((q) => q.id === id); songs.set(id, s ? arrange(s) : null); } return songs.get(id); };
// The notes of a chord gathered round `mid`, so that one chord moves smoothly to the next.
function voicing(c, mid) { return c.kind.map((k) => { let m = c.root + k; while (m < mid - 6) m += 12; while (m >= mid + 6) m -= 12; return m; }).sort((a, b) => a - b); }
function low(c, base) { let m = c.root; while (m < base - 4) m += 12; return m; }
const nextHit = (p, i) => { let n = 1; while (n < 16 && p[(i + n) % 16] === '.') n++; return n; };

export function createRadio(syn, out) {
  const { ctx, noise } = syn, bus = ctx.createGain(); bus.gain.value = 0; bus.connect(out);
  let kit = null, song = null, chain = null, step = 0, nextT = 0, on = false, rng = makeStream(1), todo = [], startAt = 0;
  const KEPT = new Set(['harmonium', 'strings', 'pad', 'choir', 'flute', 'clarinet', 'brass', 'lead', 'reese']); // held notes: cut when they end; the plucked ones ring on a little

  // What a song needs to have ready before it can begin.
  function needs(s) {
    const k = new Set(), add = (n, m) => k.add(kit.key(n, m));
    for (const q of s.sections) {
      for (const d of q.drums) for (const n in d) add(n); for (const t of q.tunes) for (const n of t.at.values()) add(t.inst, n.m);
      for (const bar of q.bars) for (const c of bar) { for (const [inst, pat, , mid] of q.comp) { const v = voicing(c, mid); for (const h of pat) if (h === 'x' || h === 'o') v.forEach((m) => add(inst, m)); else if (h !== '.') add(inst, v[+h % v.length] + 12 * Math.floor(+h / v.length)); } for (const [inst, , , base] of q.bass) { const r = low(c, base); for (const d of [-2, -1, 0, 1, 2, 3, 4, 7, 12]) add(inst, r + d); } }
    }
    if (s.bed) add('rain'); return [...k];
  }

  // Dry, through the room, and a path that ducks under the kick.
  function desk(s) {
    const g = (v) => { const q = ctx.createGain(); q.gain.value = v; return q; }, end = g(s.level), glue = ctx.createDynamicsCompressor(), dry = g(1), pump = g(1), send = g(0.5), room = ctx.createConvolver(), cut = ctx.createBiquadFilter(), echo = g(0.16), dl = ctx.createDelay(1), fb = g(0.3), air = ctx.createBiquadFilter();
    glue.threshold.value = -16; glue.ratio.value = 2.6; glue.attack.value = 0.012; glue.release.value = 0.16; glue.knee.value = 10; room.buffer = syn.impulse; cut.type = 'highpass'; cut.frequency.value = 260; air.type = 'highshelf'; air.frequency.value = 6500; air.gain.value = s.id === 'irani' || s.id === 'monsoon' ? -4 : 1.5;
    dl.delayTime.value = Math.min(0.95, (60 / s.bpm) * 0.75); send.connect(cut); cut.connect(room).connect(dry); cut.connect(dl).connect(echo).connect(dry); dl.connect(fb).connect(dl); pump.connect(dry); dry.connect(air).connect(glue).connect(end).connect(bus);
    return { end, dry, pump, send };
  }
  function note(inst, t, m, len, g, { pan = 0, wet = 0.2, to = chain.dry, from = null, loop = false } = {}) {
    const q = kit.get(inst, m), s = ctx.createBufferSource(), v = ctx.createGain(), keep = KEPT.has(inst), tail = keep ? 0.09 : 0.14, full = q.buffer.duration / q.rate, hold = loop ? len : Math.min(len, full - 0.02);
    s.buffer = q.buffer; s.loop = loop; if (from !== null) { s.playbackRate.setValueAtTime(q.rate * Math.pow(2, (from - m) / 12), t); s.playbackRate.setTargetAtTime(q.rate, t + 0.02, 0.028); } else s.playbackRate.value = q.rate;
    v.gain.setValueAtTime(g, t); if (len < full) { v.gain.setValueAtTime(g, t + Math.max(0.01, hold)); v.gain.exponentialRampToValueAtTime(0.0008, t + hold + tail); }
    let o = v; if (pan) { o = ctx.createStereoPanner(); o.pan.value = pan; v.connect(o); } s.connect(v); o.connect(to); if (wet > 0) { const w = ctx.createGain(); w.gain.value = wet; o.connect(w).connect(chain.send); }
    s.start(t); s.stop(t + Math.min(loop ? len : full, hold + tail) + 0.03);
  }
  const DRUM = { kick: [0.85, 0, 0], kickSoft: [0.75, 0, 0.03], snare: [0.5, 0.04, 0.22], snareSoft: [0.42, 0.04, 0.2], clap: [0.4, -0.08, 0.3], rim: [0.3, 0.25, 0.25], hat: [0.16, 0.22, 0.02], hatOpen: [0.15, -0.22, 0.05], shaker: [0.12, -0.35, 0.05], tamb: [0.13, 0.35, 0.1], crash: [0.2, -0.2, 0.25], brush: [0.3, 0.12, 0.1], dholLo: [0.7, -0.1, 0.1], dholHi: [0.4, 0.16, 0.15], na: [0.34, 0.18, 0.2], tin: [0.34, 0.14, 0.25], te: [0.2, 0.2, 0.1], ge: [0.62, -0.14, 0.12] };

  function play(at, t, sp) { // one sixteenth
    let i = at % song.steps, n = 0; while (i >= song.sections[n].bars.length * 16) i -= song.sections[n++].bars.length * 16;
    const q = song.sections[n], bar = i >> 4, b = i & 15, last = bar === q.bars.length - 1, two = q.bars[bar], half = two.length > 1 ? 8 : 16, c = two[b >= half ? 1 : 0], following = b + 1 > half && two[1] && b < 8 ? two[1] : (q.bars[bar + 1] || song.sections[(n + 1) % song.sections.length].bars[0])[0];
    const hum = (k = 1) => (rng.next() - 0.5) * 0.007 * k, vel = (k) => (k === 'o' ? 0.5 : 1) * (0.9 + 0.2 * rng.next());
    if (b % 16 === 0 && song.bed) note('rain', t, 0, sp * 16 + 0.05, song.bed, { wet: 0, loop: true });
    for (const d of q.drums) for (const name in d) {
      const h = d[name][b]; if (h === '.' || (name === 'crash' && bar % 8)) continue;
      const [g, pan, wet] = DRUM[name]; note(name, Math.max(0, t + (name.startsWith('kick') ? 0 : hum())), 0, 9, g * vel(h), { pan, wet });
      if (name === 'kick') { chain.pump.gain.cancelScheduledValues(t); chain.pump.gain.setValueAtTime(0.55, t); chain.pump.gain.linearRampToValueAtTime(1, t + 0.2); }
    }
    if (last && b >= 12 && q.drums.some((d) => d.snare || d.clap || d.snareSoft)) { const name = q.drums.some((d) => d.dholHi) ? 'dholHi' : q.drums.some((d) => d.snare) ? 'snare' : 'snareSoft'; note(name, t, 0, 9, DRUM[name][0] * (0.35 + (b - 12) * 0.16), { pan: (b - 13.5) * 0.15, wet: 0.2 }); } // into the next part
    for (const [inst, pat, g, base] of q.bass) {
      const h = pat[b]; if (h === '.') continue; const r = low(c, base), nx = low(following, base), third = c.kind[1] > 4 ? 5 : c.kind[1];
      const m = h === '5' ? r + (c.kind[2] === 6 ? 6 : 7) : h === '8' ? r + 12 : h === '3' ? r + third : h === '7' ? (nx === r ? r + 7 : nx > r ? nx - 1 : nx + 1) : r, kk = m - 12 > base + 6 ? m - 12 : m;
      note(inst, t, kk, nextHit(pat, b) * sp * 0.94, g * (h === 'r' ? 0.5 : 1) * (0.94 + 0.1 * rng.next()), { to: chain.pump, wet: 0 });
    }
    for (const [inst, pat, g, mid, wet, pan, short] of q.comp) {
      const h = pat[b]; if (h === '.') continue; const v = voicing(c, mid), len = short || nextHit(pat, b) * sp * (KEPT.has(inst) ? 1.03 : 1.6), o = { wet, pan, to: KEPT.has(inst) || inst === 'pluck' ? chain.pump : chain.dry };
      if (h === 'x' || h === 'o') { const up = b % 8 === 6 || h === 'o', strum = inst === 'steel' || inst === 'nylon' || inst === 'clean' ? 0.011 : inst === 'epiano' || inst === 'piano' ? 0.004 : 0; (up ? [...v].reverse() : v).forEach((m, k) => note(inst, t + k * strum, m, len, g * vel(h), { ...o, pan: (pan || 0) + (k - v.length / 2) * 0.06 })); }
      else note(inst, Math.max(0, t + hum()), v[+h % v.length] + 12 * Math.floor(+h / v.length), len, g * vel('x'), o);
    }
    for (const p of q.tunes) { const k = p.at.get(i); if (k) note(p.inst, Math.max(0, t + hum(1.4)), k.m, k.len * sp * (KEPT.has(p.inst) ? 0.97 : 1.5), p.g * (b % 4 === 0 ? 1.05 : 0.93) * (0.95 + 0.1 * rng.next()), { wet: 0.34, from: k.from, pan: 0.04 }); }
  }

  function start(id, at = ctx.currentTime + 0.05) {
    if (chain) { const c = chain; c.end.gain.setTargetAtTime(0, ctx.currentTime, 0.04); setTimeout(() => c.end.disconnect(), 500); }
    song = id ? songOf(id) : null; if (!song) { chain = null; return; }
    kit ||= createInstruments(ctx); rng = makeStream(song.bpm * 131 + Math.floor(syn.rnd.next() * 1e6)); chain = desk(song); todo = needs(song).filter((k) => !kit.has(k));
    noise(chain.dry, at, { f: 2400, q: 0.5, a: 0.02, d: 0.16, g: 0.12 }); // the dial finding it
    startAt = at + 0.22; nextT = 0; step = 0;
  }
  const offline = typeof OfflineAudioContext !== 'undefined' && ctx instanceof OfflineAudioContext, clock = () => (typeof performance === 'undefined' ? 0 : performance.now());
  function schedule(until) {
    if (!song || !chain) return;
    // The instruments are made a few milliseconds at a time, so that changing station never drops a frame.
    const t0 = clock(); while (todo.length) { kit.make(todo.pop()); if (!offline && clock() - t0 > 3) return; }
    const sp = 60 / song.bpm / 4; if (!nextT) nextT = Math.max(startAt, offline ? 0 : ctx.currentTime + 0.05);
    if (nextT < ctx.currentTime - 0.5) nextT = ctx.currentTime + 0.05; // woke from a stall
    while (nextT < until) {
      const sw = song.swing && step % 4 === 2 ? sp * song.swing : song.swing16 && step % 2 ? sp * song.swing16 : 0;
      play(step, nextT + sw, sp); step++; nextT += sp;
    }
  }
  return {
    bus, start, schedule, STATIONS,
    get station() { return song; }, get ready() { return !!song && !todo.length; },
    seek(bars) { step = bars * 16; }, // tests: from this bar on
    setOn(v, level = 0.5) { on = v; bus.gain.setTargetAtTime(v ? level : 0, ctx.currentTime, 0.12); },
    get on() { return on; },
  };
}

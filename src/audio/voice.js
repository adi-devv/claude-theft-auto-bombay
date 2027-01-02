// Everything anybody says aloud (G.voice). A line that has been recorded (voice/, made once by
// tools/voices.mjs) is played from its file. Any other is said by the browser's own speech: an
// Indian voice, installed or online, before any other installed one. No other online voice is used.
// Where there is none of these, a babble of syllables made here stands in for the words. One thing
// is said in words at a time: a job's dialogue (rank 2) over a reaction (1) over street talk (0).
import { SAY } from '../ai/lines.js';

export const RANK = { ambient: 0, reaction: 1, mission: 2 };
const NAMES = ['ambient', 'reaction', 'mission'];
const SLOW = 0.85; // seconds a voice is given to begin
const LATE = 0.9; // seconds after its caption beyond which a line is not started at all
const WOMEN = /heera|kalpana|zira|hazel|susan|linda|catherine|eva|samantha|veena|lekha|karen|moira|tessa|fiona|victoria|neerja|swara|female|woman/i;
const MEN = /ravi|hemant|david|mark|george|richard|james|sean|rishi|daniel|alex|fred|oliver|thomas|prabhat|madhur|\bmale|\bman\b/i;
// Who in the story is a woman, and who is old: [woman, old].
const KNOWN = { Firoza: [1, 0], Nalini: [1, 1], Savitri: [1, 0], 'Inspector Kamat': [1, 0], Pinky: [1, 0], Dadi: [1, 1], Ira: [1, 0], Woman: [1, 0], Aunty: [1, 0], Colonel: [0, 1], 'Professor D’Mello': [0, 1], Bosco: [0, 1], 'Old man': [0, 1], Uncle: [0, 1] };
export const slug = (who) => String(who || '').toLowerCase().replace(/[^a-z]+/g, '');
export const womanly = (who) => !!KNOWN[who]?.[0];
const INDIAN = /^(en|hi)-in$/;
const KEEP = /^(AC|TV|EMI|EMIs|CST|I)$/;
export const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) >>> 0; return h; };

// How much of a line is Hindi or Marathi, and the line as a voice should be given it.
export function hindiShare(text) { let n = 0, k = 0; for (const w of text.match(/[A-Za-z']+/g) || []) { n++; if (SAY[w.toLowerCase()]) k++; } return n ? k / n : 0; }
export function spoken(text, hindi) {
  return text.replace(/₹\s?([\d,]+)/g, '$1 rupees').replace(/\.\.\./g, ', ').replace(/[“”"]/g, '').replace(/[A-Za-z']+/g, (w) => { const q = SAY[w.toLowerCase()]; return q ? q[hindi ? 1 : 0] : w.length > 1 && w === w.toUpperCase() && !KEEP.test(w) ? w.toLowerCase() : w; }).replace(/^[\s,]+/, '');
}
export const syllables = (text) => Math.max(1, (text.toLowerCase().match(/[aeiouy]+/g) || []).length);

// Small sounds of people dealing with each other, added to the synth's own list.
export function streetSounds({ noise, tone, rnd }) {
  return {
    shoulder: { len: 0.35, fn(o, t, p) { tone(o, t, { f: 120 * p, f2: 60, d: 0.09, g: 0.5 }); noise(o, t, { type: 'lowpass', f: 900 * p, f2: 300, a: 0.004, d: 0.1, g: 0.7 }); noise(o, t + 0.05, { f: 2600 * p, q: 0.8, a: 0.03, d: 0.12, g: 0.12 }); } },
    cloth: { len: 0.6, fn(o, t, p) { noise(o, t, { f: 2100 * p, f2: 1200, q: 0.7, a: 0.08, d: 0.2, g: 0.22 }); tone(o, t + 0.2, { f: 95 * p, f2: 55, d: 0.1, g: 0.35 }); noise(o, t + 0.24, { f: 1600 * p, q: 0.7, a: 0.03, d: 0.14, g: 0.16 }); } },
    wrapper: { len: 0.9, fn(o, t, p) { for (let i = 0; i < 11; i++) noise(o, t + i * 0.055 + rnd.next() * 0.04, { type: 'highpass', f: (2800 + rnd.next() * 2600) * p, a: 0.001, d: 0.02 + rnd.next() * 0.03, g: 0.1 + rnd.next() * 0.16 }); } },
    coins: { len: 0.6, fn(o, t, p) { for (let i = 0; i < 4; i++) { const s = t + i * 0.07 + rnd.next() * 0.03, f = (3900 + rnd.next() * 1700) * p; tone(o, s, { f, a: 0.001, d: 0.12, g: 0.09 }); tone(o, s, { f: f * 1.51, a: 0.001, d: 0.07, g: 0.05 }); } } },
    notes: { len: 0.4, fn(o, t, p) { for (const d of [0, 0.11]) noise(o, t + d, { f: 3400 * p, f2: 2200, q: 0.9, a: 0.02, d: 0.07, g: 0.22 }); } },
    door_wood: { len: 0.9, wet: 0.35, fn(o, t, p) { noise(o, t, { f: 1700 * p, q: 6, a: 0.001, d: 0.03, g: 0.6 }); tone(o, t + 0.1, { type: 'sawtooth', f: 150 * p, f2: 210 * p, a: 0.06, d: 0.2, g: 0.025 }); tone(o, t + 0.46, { f: 105 * p, f2: 60, d: 0.13, g: 0.7, a: 0.002 }); noise(o, t + 0.46, { type: 'lowpass', f: 700, d: 0.08, g: 0.6 }); } },
  };
}

// The babble: a buzzing source through three moving resonances, one vowel to a syllable and a
// breath of noise where a consonant hisses or pops. Everything is scheduled when the line starts.
const VOWEL = { a: [760, 1250, 2550], e: [480, 1900, 2600], i: [310, 2250, 2950], o: [500, 900, 2450], u: [340, 820, 2350], y: [330, 2100, 2800] };
function babble(A, out, text, v, gain, pan, secs) {
  const { ctx } = A, t0 = ctx.currentTime + 0.01, bits = text.toLowerCase().match(/[^aeiouy]*[aeiouy]+|[.,!?]+/g) || ['a'], n = syllables(text);
  const step = Math.max(0.1, Math.min(0.23, (secs || n * 0.17) / (n + 0.6))), f0 = (v.female ? 205 : 118) * v.pitch, wide = v.female ? 1.16 : 1, loud = /!/.test(text);
  const o = ctx.createOscillator(), src = ctx.createBufferSource(), voiced = ctx.createGain(), hiss = ctx.createBiquadFilter(), hg = ctx.createGain(), g = ctx.createGain(), pn = ctx.createStereoPanner(), F = [];
  o.type = 'sawtooth'; src.buffer = A.syn.white; src.loop = true; hiss.type = 'bandpass'; hiss.Q.value = 1.1; hg.gain.value = 0; voiced.gain.value = 0; g.gain.value = gain; pn.pan.value = pan;
  for (let i = 0; i < 3; i++) { const b = ctx.createBiquadFilter(), q = ctx.createGain(); b.type = 'bandpass'; b.Q.value = [5, 9, 9][i]; q.gain.value = [1.5, 0.9, 0.35][i]; voiced.connect(b).connect(q).connect(g); F.push(b); }
  o.connect(voiced); src.connect(hiss).connect(hg).connect(g); g.connect(pn).connect(out);
  let t = t0, k = 0;
  for (const b of bits) {
    if (/^[.,!?]/.test(b)) { t += step * (b[0] === ',' ? 0.5 : 0.9); continue; }
    const c = b.replace(/[aeiouy]+$/, ''), w = VOWEL[b[c.length]] || VOWEL.a, u = k / n, on = /[stkpcfxhj]/.test(c) ? step * 0.28 : step * 0.08, hit = k % 3 === 0 ? 1 : 0.72;
    if (on > step * 0.2) { hiss.frequency.setValueAtTime(/[sjxc]/.test(c) ? 4300 : 2200, t); hg.gain.setValueAtTime(0, t); hg.gain.linearRampToValueAtTime(0.16 * hit, t + on * 0.3); hg.gain.linearRampToValueAtTime(0, t + on); }
    const p = f0 * (1.12 - 0.24 * u + 0.07 * Math.sin(k * 2.1 + v.seed) + (loud ? 0.12 : 0)) * (/\?\s*$/.test(text) && u > 0.7 ? 1.28 : 1);
    o.frequency.setTargetAtTime(p, t, 0.025); for (let i = 0; i < 3; i++) F[i].frequency.setTargetAtTime(w[i] * wide, t, 0.022);
    voiced.gain.setTargetAtTime(hit * (loud ? 0.62 : 0.48), t + on, 0.016); voiced.gain.setTargetAtTime(0.03, t + step * 0.78, 0.02);
    t += step; k++;
  }
  voiced.gain.setTargetAtTime(0, t, 0.02); o.start(t0); src.start(t0); o.stop(t + 0.15); src.stop(t + 0.15);
  o.onended = () => { g.disconnect(); pn.disconnect(); };
  return { dur: t - t0, stop() { try { g.gain.setTargetAtTime(0, ctx.currentTime, 0.02); o.stop(ctx.currentTime + 0.1); src.stop(ctx.currentTime + 0.1); } catch { /* already over */ } } };
}

// `audio`: { graph() → the live WebAudio graph or null, muted(), master() volume, ear }.
export function createVoice(G, audio) {
  const P = G.player, set = { on: true, volume: 0.9 }, people = new Map(), chosen = {}, cries = [];
  const count = NAMES.map(() => ({ asked: 0, started: 0, ended: 0, cancelled: 0, dropped: 0 })), S = { words: 0, babble: 0, silent: 0, maxWait: 0, failed: 0, clips: 0, log: [] };
  let T = 0, cur = null, next = null, readyAt = 0, list = null, heardAt = 0, broken = 0, warm = false, woken = false, triedAt = 0, retryAt = 0, wasPaused = false;
  let clips = null, clipsAsked = false; const tape = new Map(); // recorded lines: which there are, and those already fetched
  let engine; // a stand-in, for tests; null means there is none
  const synth = () => (engine !== undefined ? engine : typeof window !== 'undefined' ? window.speechSynthesis : null) || null;
  const now = () => performance.now() / 1000;

  // ---------- who sounds like what ----------
  function voices() {
    const s = synth(); if (!s?.getVoices) return [];
    if (list?.length && list.from === s) return list;
    if (now() < heardAt && list?.from === s) return list; // asked a moment ago: they arrive late
    heardAt = now() + 2; list = [];
    try { for (const v of s.getVoices() || []) { const l = String(v.lang).replace('_', '-').toLowerCase(), net = v.localService !== true || /online|google|natural/i.test(v.name); if (net ? INDIAN.test(l) : /^(en|hi)/.test(l)) list.push({ v, net, late: 0, hi: l.startsWith('hi'), home: l === 'en-in', sex: WOMEN.test(v.name) ? 1 : MEN.test(v.name) ? 0 : -1 }); } } catch { /* none */ }
    list.from = s; return list;
  }
  function person(q) {
    const ped = q.ped, key = ped ? ped.slot || ped : q.key || q.who || 'somebody'; let v = people.get(key); if (v) return v;
    const k = KNOWN[q.who], seed = ped?.seed ?? q.seed ?? hash(String(q.who || '')), r = (n) => ((seed * 0.6180339887 * n) % 1 + 1) % 1, female = k ? !!k[0] : ped ? !!ped.look?.female : !!q.female, old = k ? !!k[1] : !!q.old;
    v = { seed: seed % 1000, female, old, abroad: !!q.abroad, pitch: (old ? 0.9 : 1) * (0.86 + 0.32 * r(1)), rate: (old ? 0.88 : 1) * (0.96 + 0.2 * r(3)), pick: Math.floor(r(7) * 97) };
    if (people.size > 400) people.clear();
    people.set(key, v); return v;
  }
  function voiceFor(v, hindi) {
    const all = voices().filter((q) => q.late < 2); if (!all.length) return null; // one that keeps being late (a slow line to it) is given up
    const take = (f) => { let a = all.filter(f); if (a.some((q) => q.net)) a = a.filter((q) => q.net); return a.length ? a[v.pick % a.length] : null; } /* the online ones sound far more like people */, s = v.female ? 1 : 0;
    if (hindi) return take((q) => q.hi && q.sex === s) || take((q) => q.hi);
    if (v.abroad) return take((q) => !q.hi && !q.home && q.sex === s) || take((q) => !q.hi);
    return take((q) => q.home && q.sex === s) || take((q) => q.home) || take((q) => q.hi && q.net) || take((q) => !q.hi && q.sex === s) || take((q) => !q.hi);
  }

  // ---------- one line ----------
  const note = (h, what) => { S.log.push({ t: +G.time.t.toFixed(2), what, rank: NAMES[h.rank], mode: h.mode, who: h.who, text: h.text }); if (S.log.length > 60) S.log.shift(); };
  function finish(h, how) { if (h.done) return; h.done = true; h.how = how; if (h.begun) { count[h.rank][how]++; note(h, how); } else { count[h.rank].dropped++; note(h, 'dropped'); } }
  function begin(h) { h.begun = true; h.wait = now() - h.asked; if (h.wait > S.maxWait) S.maxWait = h.wait; count[h.rank].started++; S[h.mode === 'words' ? 'words' : 'babble']++; note(h, 'started'); }
  function hush(h) { // stop it, whichever way it is being said
    if (!h || h.done) return;
    if (h === next) next = null;
    if (h === cur) { cur = null; finish(h, 'cancelled'); if (h.tape) { h.sound?.stop(); return; } try { synth()?.cancel(); } catch { /* gone */ } readyAt = now() + 0.06; return; } // a voice asked to speak in the same breath as a cancel may stay silent
    const i = cries.indexOf(h); if (i >= 0) { cries.splice(i, 1); h.sound?.stop(); }
    finish(h, 'cancelled');
  }
  function cry(h, soft = 1) { // the babble
    const A = audio.graph(); if (!A || A.ctx.state !== 'running') { h.mode = 'babble'; return finish(h, 'dropped'); }
    if (h.rank < 2 && cries.length >= 3) return finish(h, 'dropped');
    h.mode = 'babble'; h.sound = babble(A, A.duck, h.text, h.v, h.gain * 0.5 * soft, h.pan, h.secs); h.until = T + h.sound.dur; cries.push(h); begin(h);
  }
  // ---------- recorded lines ----------
  function askClips() {
    if (clipsAsked || typeof fetch === 'undefined') return; clipsAsked = true;
    const base = new URL('../../voice/', import.meta.url).href;
    fetch(`${base}index.json`).then((r) => (r.ok ? r.json() : null)).then((m) => { if (m?.lines && !clips) clips = { base, lines: m.lines }; }).catch(() => { /* none */ });
  }
  function clipFor(h) { // somebody of the story has a voice of their own; the street has women's and men's
    const k = hash(h.text).toString(36), have = clips?.lines[k]; if (!have) return null;
    const own = slug(h.who), any = h.v.female ? 'f' : 'm', slot = have.includes(own) ? own : have.includes(any) ? any : null;
    return slot && tape.get(`${k}-${slot}`) !== 'none' ? `${k}-${slot}` : null;
  }
  function reel(id) {
    let b = tape.get(id); if (b && b !== 'none') { tape.delete(id); tape.set(id, b); return b; }
    b = fetch(`${clips.base}${id}.mp3`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((d) => audio.graph().ctx.decodeAudioData(d)).catch((e) => { tape.set(id, 'none'); throw e; });
    tape.set(id, b); if (tape.size > 90) for (const [k, v] of tape) if (v !== 'none') { tape.delete(k); break; }
    return b;
  }
  function play(h) {
    h.mode = 'words'; h.sent = now(); cur = h;
    reel(h.tape).then((buf) => {
      if (h.done || h !== cur) return;
      const A = audio.graph(); if (!A || A.ctx.state !== 'running') { cur = null; return finish(h, 'dropped'); }
      const { ctx } = A, src = ctx.createBufferSource(), g = ctx.createGain(), pn = ctx.createStereoPanner();
      src.buffer = buf; src.playbackRate.value = h.own ? 1 : 0.95 + 0.1 * ((h.v.seed * 0.37) % 1); g.gain.value = h.gain * 1.15; pn.pan.value = h.pan; src.connect(g).connect(pn).connect(A.duck);
      src.onended = () => { g.disconnect(); pn.disconnect(); if (h === cur) { cur = null; finish(h, 'ended'); } };
      h.sound = { stop() { try { g.gain.setTargetAtTime(0, ctx.currentTime, 0.02); src.stop(ctx.currentTime + 0.1); } catch { /* already over */ } } };
      src.start(); S.clips++; begin(h);
    }, () => { if (h !== cur) return; cur = null; h.tape = null; instead(h); });
  }
  function instead(h) { // the file could not be had
    const v = broken < 3 ? voiceFor(h.v, hindiShare(h.text) >= 0.5) : null; chosen[h.who || 'somebody'] = v ? v.v.name : 'babble';
    if (!v) return cry(h); h.voice = v; h.say = spoken(h.text, v.hi); speak(h);
  }
  function speak(h) {
    if (h.tape) return play(h);
    const s = synth(); let u;
    try {
      u = new (engine?.Utterance || window.SpeechSynthesisUtterance)(h.say); u.voice = h.voice.v; u.lang = h.voice.v.lang; u.volume = Math.min(1, h.gain * audio.master());
      const other = h.voice.sex >= 0 && h.voice.sex !== (h.v.female ? 1 : 0); // no voice of the right sort here: bend the one there is
      u.pitch = Math.max(0.3, Math.min(1.9, h.v.pitch * (other ? (h.v.female ? 1.45 : 0.6) : 1))); u.rate = Math.min(1.5, h.v.rate * (h.rank === 1 ? 1.1 : 1));
      u.onstart = () => { if (h.done || h !== cur) return; broken = 0; begin(h); };
      u.onend = () => { if (h !== cur) return; cur = null; if (h.begun) finish(h, 'ended'); else { broken++; S.failed++; cry(h); } }; // some browsers list voices and say nothing
      u.onerror = (e) => { if (h !== cur) return; cur = null; S.failed++; if (h.begun) return finish(h, 'cancelled'); if (e?.error !== 'canceled' && e?.error !== 'interrupted') broken++; cry(h); };
      h.u = u; h.mode = 'words'; h.sent = now(); cur = h; s.speak(u);
    } catch { cur = null; broken++; S.failed++; cry(h); }
  }
  function loudness(h, q) {
    h.gain = set.volume * (q.rank === 2 ? 1 : 0.85); h.pan = 0;
    if (q.x === undefined || q.x === null) return;
    const e = audio.ear, dx = q.x - e.x, dz = q.z - e.z, d = Math.hypot(dx, dz);
    h.gain *= 1 / (1 + Math.max(0, d - 2) * (q.rank === 2 ? 0.05 : 0.11)); if (d > 1.5) h.pan = ((dx * e.rx + dz * e.rz) / d) * 0.7;
    if (q.rank < 2 && P.vehicle && !P.vehicle.spec?.twoWheeler && P.vehicle.type !== 'auto') h.gain *= 0.5;
  }

  const api = {
    set, person,
    // { text, who, rank, ped | key + seed + female, x, z, secs } → a handle, or null when nothing will be heard.
    say(q) {
      const text = String(q.text || ''); if (!text) return null;
      const rank = q.rank ?? 2; count[rank].asked++;
      if (!set.on || audio.muted() || G.time.paused || (typeof document !== 'undefined' && document.hidden)) { S.silent++; return null; }
      const h = { rank, text, who: q.who || '', v: person(q), secs: q.secs || 0, asked: now(), t0: T, begun: false, done: false, mode: '', stop() { hush(h); } };
      loudness(h, q); if (h.gain < 0.02 && set.volume > 0) { S.silent++; return null; }
      const over = cur && cur.rank > rank || cries.some((c) => c.rank > rank) || (next && next.rank > rank);
      if (rank === 2 || rank > 0) { if (cur && (rank > cur.rank || rank === 2)) hush(cur); if (next && (rank > next.rank || rank === 2)) hush(next); for (let i = cries.length; i--;) if (cries[i] && (rank > cries[i].rank || rank === 2)) hush(cries[i]); }
      if (over) { finish(h, 'dropped'); return null; }
      h.tape = clipFor(h); h.own = !!h.tape && h.tape.endsWith(`-${slug(h.who)}`);
      const hindi = hindiShare(text) >= 0.5, voice = h.tape || broken >= 3 ? null : voiceFor(h.v, hindi);
      chosen[h.who || 'somebody'] = h.tape ? `recorded ${h.tape}` : voice ? voice.v.name : 'babble';
      if (!voice && !h.tape) { cry(h); return h.done ? null : h; } // nobody here can say it: better a babble than nonsense
      if (voice) { h.voice = voice; h.say = spoken(text, voice.hi); }
      if (!cur && !next && now() >= readyAt) speak(h);
      else if (next && next.rank > rank) cry(h, 0.6);
      else { if (next) { const o = next; next = null; cry(o, 0.6); } next = h; }
      return h;
    },
    // Is this line of a job still being said? Its caption waits, within reason.
    holding(text) { return !!cur && cur.rank === 2 && cur.text === text && T - cur.t0 < 3 + text.length * 0.11; },
    busy(rank = 0) { return !!next || (!!cur && cur.rank >= rank) || cries.some((c) => c.rank >= rank); },
    hush(rank = 2) { if (cur && cur.rank <= rank) hush(cur); if (next && next.rank <= rank) hush(next); for (let i = cries.length; i--;) if (cries[i]?.rank <= rank) hush(cries[i]); },
    configure(o) { if (o.on !== undefined) set.on = !!o.on; if (o.volume !== undefined) set.volume = +o.volume; if (!set.on) api.hush(2); },
    // The first words out of a voice come late: have one loaded before it is needed.
    warm() { woken = true; if (warm || audio.muted() || !set.on) return; askClips(); const all = voices(); if (!all.length) return; warm = true; const two = all.filter((q) => q.home || q.hi); try { for (const v of (two.length ? two : all).slice(0, 3)) { const u = new (engine?.Utterance || window.SpeechSynthesisUtterance)('a'); u.voice = v.v; u.volume = 0; synth().speak(u); } } catch { /* it will be slow once */ } },
    useClips(c) { api.hush(2); clipsAsked = true; clips = c; tape.clear(); }, // tests
    useEngine(e) { api.hush(2); engine = e; list = null; broken = 0; heardAt = 0; }, // tests
    update(dt, paused) {
      if (paused || (typeof document !== 'undefined' && document.hidden)) { if (!wasPaused) api.hush(2); wasPaused = true; return; }
      wasPaused = false; T += dt;
      for (let i = cries.length; i--;) if (T >= cries[i].until) { const h = cries[i]; cries.splice(i, 1); finish(h, 'ended'); }
      const t = now(); if (woken && !warm && t > triedAt) { triedAt = t + 1; api.warm(); } // the list of voices fills some time after the page opens
      if (broken >= 3 && t > retryAt) { if (retryAt) broken = 2; retryAt = t + 40; } // slow or blocked: babble for a while, then try once more
      if (!cur && !next) return;
      if (cur) {
        if (!cur.begun && t - cur.asked > (cur.rank === 2 ? 1.2 : SLOW)) { const h = cur; cur = null; if (!h.tape) { try { synth()?.cancel(); } catch { /* gone */ } readyAt = t + 0.06; if (h.voice?.net) h.voice.late++; else broken++; } S.failed++; cry(h); } // it has not begun: babble it rather than say it late
        else if (cur.begun && t - cur.sent > 4 + cur.text.length * 0.16) hush(cur); // the end was never reported
      }
      if (next && t - next.asked > LATE) { const h = next; next = null; finish(h, 'dropped'); }
      if (next && !cur && t >= readyAt) { const h = next; next = null; speak(h); }
    },
    telemetry: () => ({ on: set.on, volume: set.volume, muted: audio.muted(), local: voices().map((q) => `${q.v.name} (${q.v.lang})`), recorded: clips ? Object.keys(clips.lines).length : 0, clips: S.clips, chosen: { ...chosen }, byRank: Object.fromEntries(NAMES.map((n, i) => [n, { ...count[i] }])), words: S.words, babble: S.babble, silent: S.silent, failed: S.failed, maxWait: +S.maxWait.toFixed(3), waiting: next ? +(now() - next.asked).toFixed(2) : 0, now: cur ? cur.text : cries[0]?.text || null, log: S.log.slice(-40) }),
  };
  return api;
}

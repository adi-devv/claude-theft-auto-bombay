// The voices of vehicles: engine, tyres, brakes, held horn and siren for anything on the road or the
// water; the player's own driving sounds; a passing train. Works on any BaseAudioContext. Every node
// is made once; parameters are set about 20 times a second and glide in between. Owner: PLAY.
import { engineWave, hornShare, voiceFor } from './engines.js';

const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const mix = (a, b, k) => a + (b - a) * k;

// Small helpers bound to one context. `set` skips values that have not moved, so a steady engine costs nothing.
function kit(ctx) {
  const last = new Map();
  return {
    gain: (v = 0) => { const g = ctx.createGain(); g.gain.value = v; return g; },
    filt: (type, f, q = 1) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; },
    osc: (type, f) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; return o; },
    loop: (buf, rate = 1) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; return s; },
    set(p, v, tc = 0.06) { const o = last.get(p); if (o !== undefined && Math.abs(v - o) <= Math.abs(o) * 0.008) return; last.set(p, v); p.setTargetAtTime(v, ctx.currentTime, tc); },
    jump(p, v) { last.set(p, v); p.cancelScheduledValues(ctx.currentTime); p.setValueAtTime(v, ctx.currentTime); },
  };
}
const stopAll = (all) => all.forEach((x) => { try { x.stop(); } catch { /* already stopped */ } });

// The autorickshaw's engine as it was in rounds 1 to 5, when the player liked it: a sawtooth and a square
// an octave apart, driven hard, chopped by a sawtooth at the firing rate so that every firing is a
// separate pop, under one low-pass that opens with the revs. Built only for a voice that needs it.
function putter(ctx, syn, { gain, filt, osc, loop, set }, to) {
  const a = osc('sawtooth', 120), b = osc('square', 60), lfo = osc('sawtooth', 30), n = loop(syn.brown), ga = gain(0.34), gb = gain(0.2), nf = filt('bandpass', 260, 0.6), ng = gain(), mixG = gain(1), sh = ctx.createWaveShaper(), trem = gain(1), depth = gain(), lp = filt('lowpass', 900, 0.9);
  sh.curve = syn.curve;
  a.connect(ga).connect(mixG); b.connect(gb).connect(mixG); n.connect(nf).connect(ng).connect(mixG); lfo.connect(depth).connect(trem.gain);
  mixG.connect(sh).connect(trem).connect(lp);
  const all = [a, b, lfo, n]; all.forEach((x) => x.start());
  let on = false;
  return {
    all,
    plug(v) { if (v === on) return; on = v; if (v) lp.connect(to); else lp.disconnect(); }, // unplugged, it is not computed
    // q: { idle, max (firing Hz), sub, thump (how separate the pops are), cut, noise, gain }. Returns the level.
    update(q, rpm, load, far, dop) {
      const f = (q.idle + (q.max - q.idle) * rpm) * dop, d = q.thump * (1 - rpm * 0.6);
      set(a.frequency, f * 2); set(b.frequency, f * 2 * q.sub * 1.006); set(lfo.frequency, f, 0.04);
      set(depth.gain, -d * 0.5); set(trem.gain, 1 - d * 0.5);
      set(lp.frequency, (q.cut * (0.7 + rpm * 1.7) + load * q.cut * 0.9) * (1 - far * 0.75));
      set(ng.gain, q.noise * (1 + load * 2 + rpm)); set(nf.frequency, 180 + rpm * 700);
      return q.gain * (0.34 + 0.3 * rpm + 0.36 * load);
    },
  };
}

export function createVehicleVoice(syn, out) {
  const { ctx, rnd } = syn, K = kit(ctx), { gain, filt, osc, loop, set, jump } = K;
  const waves = (syn.waves ||= {});
  const pan = ctx.createStereoPanner(), master = gain(), dull = filt('lowpass', 9000, 0.5), miss = gain(1), hp = filt('highpass', 40, 0.7);
  const white = loop(syn.white), brown = loop(syn.brown, 0.6);
  hp.connect(miss).connect(dull).connect(master).connect(pan).connect(out);
  // Engine: pulses → distortion → body (a low-pass and two resonances) and knock.
  const e = ctx.createOscillator(), drive = gain(0.5), sh = ctx.createWaveShaper(), body = filt('lowpass', 500, 0.8), bodyG = gain(0.5), f1 = filt('bandpass', 300), f2 = filt('bandpass', 900), g1 = gain(), g2 = gain(), ck = filt('bandpass', 2000, 4), ckG = gain();
  const wob = gain(8); sh.curve = syn.curve;
  brown.connect(wob).connect(e.detune);
  // The other bank of cylinders, a few cents away; the low note under both; and breath in the strength of it all.
  const e2 = ctx.createOscillator(), twin = gain(), anti = gain(-8), low = osc('triangle', 40), lowG = gain(), flut = gain(); e2.detune.value = 7;
  brown.connect(anti).connect(e2.detune); e2.connect(twin).connect(drive); low.connect(lowG).connect(hp); wob.connect(low.detune); brown.connect(flut).connect(miss.gain);
  e.connect(drive).connect(sh); sh.connect(body).connect(bodyG).connect(hp); sh.connect(f1).connect(g1).connect(hp); sh.connect(f2).connect(g2).connect(hp); sh.connect(ck).connect(ckG).connect(hp);
  // Breath and rattle: noise opened by every firing.
  const gate = gain(0.3), beat = gain(0.7), nf = filt('bandpass', 1500), ng = gain();
  e.connect(beat).connect(gate.gain); white.connect(gate).connect(nf).connect(ng).connect(hp);
  // Turbo, belt or motor whine; reverse gear; the kettle note of a car on fire.
  const w = osc('sine', 800), wg = gain(); w.connect(wg).connect(hp);
  // Backfires, and a turbo letting go.
  const pf = filt('bandpass', 700, 0.8), pg = gain(), vf = filt('bandpass', 3200, 1.2), vg = gain(); white.connect(pf).connect(pg).connect(hp); white.connect(vf).connect(vg).connect(hp);
  // Tyres: a screech (noise and a wavering note) and the roll; brakes that squeal.
  const so = osc('sawtooth', 820), sm = gain(0.16), sw = gain(140), sf = filt('bandpass', 950, 7), sg = gain();
  brown.connect(sw).connect(so.detune); so.connect(sm).connect(sf); white.connect(sf); sf.connect(sg).connect(pan);
  const rf = filt('bandpass', 500, 0.7), rg = gain(); white.connect(rf).connect(rg).connect(pan);
  const bo = osc('triangle', 2000), bw = gain(60), bg = gain(); brown.connect(bw).connect(bo.detune); bo.connect(bg).connect(pan);
  // Held horn and siren.
  const hs = [0, 1, 2].map(() => osc('sawtooth', 440)), hv = hs.map(() => gain()), hf = filt('bandpass', 1000), hl = filt('lowpass', 3000, 0.5), hb = gain(), he = gain(1), hg = gain();
  hs.forEach((o, i) => o.connect(hv[i]).connect(hl)); hl.connect(he); hl.connect(hf).connect(hb).connect(he); he.connect(hg).connect(pan);
  const s1 = osc('sawtooth', 700), srf = filt('bandpass', 1100, 0.8), srg = gain(); s1.connect(srf).connect(srg).connect(pan);
  const all = [e, e2, low, w, so, bo, white, brown, ...hs, s1];
  all.forEach((x) => (x === white || x === brown ? x.start(0, rnd.next() * 1.5) : x.start()));

  let putt = null, cur = null, prof = null, horn = null, load = 0, gear = 1, coughing = false, missT = 0, missAt = 0, pom = 0, pomI = 0, honking = false, hornEnd = 0;

  // A string of pops down the exhaust: `n` of them over `sec` seconds.
  function pops(n, sec, g) {
    let t = ctx.currentTime + 0.04;
    jump(pg.gain, 0);
    for (let i = 0; i < n; i++) { t += (sec / n) * (0.4 + rnd.next() * 1.2); pg.gain.setTargetAtTime(g * (0.4 + rnd.next() * 0.8) * (1 - (i / n) * 0.6), t, 0.001); pg.gain.setTargetAtTime(0, t + 0.004, 0.011); }
  }
  function sigh(g) { // the blow-off valve: a hiss that flutters shut
    const t = ctx.currentTime + 0.02;
    jump(vg.gain, 0); vf.frequency.cancelScheduledValues(t); vf.frequency.setValueAtTime(4200, t); vf.frequency.exponentialRampToValueAtTime(1700, t + 0.45);
    for (let i = 0; i < 6; i++) { const a = g * (1 - i * 0.14); vg.gain.setTargetAtTime(a, t + i * 0.062, 0.006); vg.gain.setTargetAtTime(a * 0.15, t + i * 0.062 + 0.034, 0.008); }
    vg.gain.setTargetAtTime(0, t + 0.38, 0.03);
  }
  function squeeze(dop) { // the bulb: every squeeze swells, sags and stops
    const now = ctx.currentTime;
    if (now + 0.06 < pom) return;
    const p = horn.pat, on = p[(pomI * 2) % p.length], off = p[(pomI * 2 + 1) % p.length], t = Math.max(now, pom), end = t + on + horn.r;
    he.gain.setValueAtTime(0, t); he.gain.linearRampToValueAtTime(1, t + horn.a); he.gain.setValueAtTime(1, t + on); he.gain.linearRampToValueAtTime(0, end);
    hs.forEach((o, i) => { const f = (horn.f[i] || horn.f[0]) * dop; o.frequency.setValueAtTime(f * 0.93, t); o.frequency.linearRampToValueAtTime(f, t + on * 0.3); o.frequency.linearRampToValueAtTime(f * horn.bend, end); });
    pom = t + on + off; pomI++; hornEnd = end;
  }

  return {
    vehicle: null, gain: 0, own: false, fire: 0, slip: 0, dop: 1,
    get type() { return cur?.id || null; }, get cls() { return cur?.cls || null; },
    setType(id, spec) {
      const v = voiceFor(id, spec);
      if (v === cur) return;
      // The two kinds of engine take turns: whichever is not wanted is unplugged and costs nothing.
      const was = !!prof?.putter, is = !!v.engine.putter;
      if (is && !putt) { putt = putter(ctx, syn, K, miss); all.push(...putt.all); }
      if (is !== was) { putt?.plug(is); if (is) { e.disconnect(drive); e.disconnect(beat); twin.disconnect(); lowG.disconnect(); } else { e.connect(drive); e.connect(beat); twin.connect(drive); lowG.connect(hp); } }
      cur = v; prof = v.engine; horn = v.horn; load = 0; gear = 1; honking = false;
      e.setPeriodicWave(engineWave(ctx, waves, prof)); e2.setPeriodicWave(engineWave(ctx, waves, prof)); twin.gain.value = prof.twin || 0; flut.gain.value = prof.deep ? 0.07 : 0;
      jump(e2.frequency, prof.f[0] / prof.amps.length); jump(low.frequency, prof.f[0] * (prof.deep?.[0] || 1));
      jump(hp.frequency, prof.hp); jump(e.frequency, prof.f[0] / prof.amps.length); jump(miss.gain, 1); jump(pg.gain, 0); jump(vg.gain, 0);
      [[f1, g1, prof.form[0]], [f2, g2, prof.form[1]]].forEach(([f, g, [hz, q, a]]) => { f.frequency.value = hz; f.Q.value = q; g.gain.value = a; });
      nf.frequency.value = prof.hiss[0]; nf.Q.value = prof.hiss[1]; ck.frequency.value = prof.clack[0]; ck.Q.value = prof.clack[1];
      w.type = prof.whine?.[0] || 'triangle'; jump(bo.frequency, prof.squeal?.[0] || 2000);
      hs.forEach((o, i) => { o.type = horn.wave; jump(o.frequency, horn.f[i] || 440); hv[i].gain.value = horn.f[i] ? hornShare(horn, i) : 0; });
      hf.frequency.value = horn.bp[0]; hf.Q.value = horn.bp[1]; hb.gain.value = horn.bp[2] * 2; hl.frequency.value = horn.lp; jump(he.gain, horn.pat ? 0 : 1); jump(hg.gain, 0);
    },
    // s: { rpm 0..1, load 0..1, slip, speed, horn, siren, gain, pan, far, wet } and, all optional,
    // { gear, on 0..1 engine running, dop pitch factor, dmg 0..1, misfire, fire 0..1, brake, own }
    update(s, t) {
      const p = prof, now = ctx.currentTime, dop = s.dop ?? 1, on = s.off ? 0 : s.on ?? 1, dmg = s.dmg || 0, G = s.gain, bright = 1 - s.far * 0.75, fire = s.fire || 0;
      const r = clamp((s.rpm - 0.14) / 0.86), L = clamp(s.load), back = s.gear === -1, up1 = 1 / p.gain; // up1: for what should not follow the engine's own level
      this.gain = G; this.own = !!s.own; this.fire = fire; this.dop = dop;
      set(e.frequency, (mix(p.f[0], p.f[1], r) / p.amps.length) * dop, 0.045);
      const shake = (10 + 400 * p.skew) * (1 - r * 0.7) + dmg * 90; set(wob.gain, shake);
      if (p.twin) { set(e2.frequency, (mix(p.f[0], p.f[1], r) / p.amps.length) * dop, 0.045); set(anti.gain, -shake); }
      if (p.deep) { set(low.frequency, mix(p.f[0], p.f[1], r) * p.deep[0] * dop, 0.045); set(lowG.gain, p.deep[1] * (0.55 + 0.45 * L) * (p.deep[0] < 1 ? 0.6 + 0.4 * r : 1 - 0.3 * r)); } else set(lowG.gain, 0);
      set(drive.gain, mix(p.drive[0], p.drive[1], clamp(L * 0.75 + r * 0.25)));
      set(body.frequency, mix(p.cut[0], p.cut[1], r) * (0.62 + 0.55 * L), 0.05);
      set(dull.frequency, Math.min(400 + 11000 * bright * bright, ctx.sampleRate * 0.48));
      set(ng.gain, p.putter ? 0 : p.hiss[2] * (0.5 + 0.5 * r + 0.8 * L) * (1 + dmg));
      set(ckG.gain, p.clack[2] * (1 - r * 0.35) * (0.8 + 0.5 * L) + dmg * dmg * 0.9);
      if (fire > 0) { set(w.frequency, (650 + 2300 * fire * fire) * dop, 0.1); set(wg.gain, (0.05 + 0.1 * fire) * up1); }
      else if (back && s.speed > 0.4 && !p.wash && !p.putter) { set(w.frequency, (240 + s.speed * 95) * dop); set(wg.gain, 0.11 * up1); }
      else if (p.whine) { const k = p.whine[4]; set(w.frequency, mix(p.whine[1], p.whine[2], r * (1 - k * 0.5) + L * k * 0.5) * dop, 0.05 + k * 0.3); set(wg.gain, p.whine[3] * up1 * 0.6 * (1 - k + k * L) * (0.3 + r), 0.05 + k * 0.25); }
      else set(wg.gain, 0);
      const level = p.putter ? putt.update(p.putter, clamp(s.rpm), L, s.far, dop) : p.gain * mix(p.idle, 1, r) * (1 - 0.5 * (1 - L) * Math.min(1, r * 2.5));
      set(master.gain, Math.max(on, fire > 0 ? 0.4 : 0) * level * G);
      set(pan.pan, s.pan);
      // Throttle shut at speed: the overrun crackles and the turbo sighs. An upshift under power barks.
      if (on > 0.5) {
        const lift = load > 0.5 && L < 0.15 && r > 0.35, up = s.gear > gear && L > 0.5 && r > 0.4;
        if (p.crackle && lift) pops(3 + Math.round(p.crackle * 9 * r), 0.3 + 0.5 * p.crackle, (1.2 + 4 * p.crackle) * r * up1);
        else if (p.crackle > 0.5 && up) pops(2, 0.08, 2.4 * up1);
        if (p.blow && (lift || up)) sigh(p.blow * (up ? 0.25 : 0.45) * up1);
      }
      load = L; if (s.gear !== undefined) gear = s.gear;
      // A sick engine drops beats and coughs.
      const gone = clamp(t - missAt, 0, 0.1); missAt = t;
      if (on > 0.5 && dmg > 0.4 && t > missT + 0.03 && rnd.next() < (dmg - 0.35) * 22 * gone) missT = t + 0.06 + rnd.next() * 0.09; // one stroke and a bit goes missing
      const cough = on > 0.5 && (s.misfire > 0 || t < missT);
      if (cough && !coughing) pops(2, 0.12, (1.1 * dmg + 0.3) * up1);
      coughing = cough; set(miss.gain, cough ? 0.05 : 1, 0.008);
      // Tyres.
      const sq = clamp((s.slip - 0.28) * 1.5), roll = clamp(s.speed / 26); this.slip = sq;
      set(sg.gain, sq * (1 - s.wet * 0.8) * 2.4 * G * bright, 0.04);
      if (sq) { set(so.frequency, (700 + 260 * s.slip - (p.f[0] < 23 ? 120 : 0)) * dop, 0.09); set(sf.frequency, (820 + clamp(s.slip) * 380 + Math.sin(t * 23) * 50) * dop); }
      set(rg.gain, s.own ? 0 : roll * (0.09 + s.wet * 0.16 + (p.wash ? 0.25 : 0)) * G); set(rf.frequency, p.wash ? 420 + s.speed * 20 : 420 + s.speed * 24 + s.wet * 1500);
      set(bg.gain, p.squeal && s.brake > 0.1 && s.speed > 0.7 && s.speed < 9 ? p.squeal[1] * clamp(s.brake * 1.6) * clamp((9 - s.speed) / 4) * G : 0, 0.09);
      if (p.squeal) set(bo.frequency, p.squeal[0] * (0.94 + s.speed * 0.012) * dop, 0.1);
      // Horn.
      if (horn.pat) {
        if (s.horn && !honking) { pom = Math.max(now, hornEnd); pomI = 0; }
        if (s.horn) squeeze(dop);
        set(hg.gain, s.horn || now < hornEnd ? horn.g * G * (s.own === false ? 2.3 : 1.5) : 0, 0.01);
      } else { set(hg.gain, s.horn ? horn.g * G * (s.own === false ? 2.3 : 1.5) : 0, s.horn ? horn.a : horn.r); if (s.horn) hs.forEach((o, i) => horn.f[i] && set(o.frequency, horn.f[i] * dop)); }
      honking = !!s.horn;
      const wail = (t * (s.siren === 2 ? 2.6 : 0.32)) % 1;
      if (s.siren) set(s1.frequency, (620 + 720 * (wail < 0.5 ? wail * 2 : 2 - wail * 2)) * dop, 0.03);
      set(srg.gain, s.siren ? (s.own === false ? 0.5 : 0.3) * G : 0, 0.08);
    },
    silence() { for (const g of [master, sg, rg, bg, hg, srg]) set(g.gain, 0, 0.05); honking = false; this.gain = this.fire = this.slip = 0; this.own = false; },
    dispose() { stopAll(all); pan.disconnect(); },
  };
}

// What only the driver hears: wind, the tyres on this surface, metal along a wall; and the nearest train.
export function createDriveRig(syn, out) {
  const { ctx } = syn, { gain, filt, osc, loop, set } = kit(ctx);
  const white = loop(syn.white), brown = loop(syn.brown), pan = ctx.createStereoPanner(); pan.connect(out);
  const chain = (src, f, to = out) => { const g = gain(); src.connect(f).connect(g).connect(to); return { f: f.frequency, g: g.gain }; };
  const wind = chain(white, filt('bandpass', 500, 0.5)), buffet = chain(brown, filt('lowpass', 140, 0.6)), hum = chain(brown, filt('bandpass', 240, 0.8)), roll = chain(white, filt('bandpass', 750, 0.8)), wet = chain(white, filt('highpass', 2600, 0.5));
  const grind = gain(0.45), gm = gain(1.1), sc = gain(); brown.connect(gm).connect(grind.gain); white.connect(grind);
  for (const [f, q, v] of [[870, 9, 1.6], [2150, 12, 1.5], [3900, 8, 0.7]]) { const b = filt('bandpass', f, q), g = gain(v); grind.connect(b).connect(g).connect(sc); }
  sc.connect(out);
  // Train: wheels on rail, and the traction motors singing up the scale.
  const rum = chain(brown, filt('lowpass', 260, 0.7), pan), hiss = chain(white, filt('bandpass', 1500, 0.9), pan), mo = osc('sawtooth', 120), m2 = osc('triangle', 240), motor = chain(mo, filt('bandpass', 700, 0.9), pan), sing = chain(m2, filt('lowpass', 3000, 0.5), pan);
  const all = [white, brown, mo, m2]; all.forEach((x) => x.start());
  return {
    scraping: 0, wind: 0, roll: 0, wet: 0, trainGain: 0,
    // s: { speed, wet, surf, open 0..1 (no roof), scrape 0..1, gain, air, big (heavy vehicle), wash, plain (nothing but tyres over the engine) }
    drive(s) {
      const v = s.speed, k = clamp(v / 34), G = s.gain, loose = s.surf === 'sand' || s.surf === 'grass' ? 1 : 0, down = s.air ? 0 : 1;
      this.scraping = s.scrape; this.wind = s.plain ? 0 : k * k * (0.16 + 0.16 * s.open) * G;
      this.roll = (s.wash ? clamp(v / 9) * 0.2 : clamp(v / 28) * (0.045 + loose * 0.22) * down) * G;
      this.wet = (s.wash ? clamp(v / 14) * 0.05 : clamp(v / 20) * s.wet * 0.12 * down) * G;
      set(wind.g, this.wind, 0.15); set(wind.f, 380 + v * 26, 0.15); set(buffet.g, s.plain ? 0 : k * k * (0.35 + 0.5 * s.open) * G, 0.15);
      set(hum.g, s.wash || s.plain ? 0 : clamp(v / 22) * (0.3 + 0.2 * s.big) * down * G); set(hum.f, 130 + v * 7);
      set(roll.g, this.roll); set(roll.f, loose ? 420 : 620 + v * 14); set(wet.g, this.wet); set(sc.gain, s.scrape * 0.9 * G, 0.03);
    },
    train(d, speed, side, G) {
      const near = d > 160 ? 0 : (1 / (1 + d / 14)) * (1 - d / 160) * G, k = clamp(speed / 16);
      this.trainGain = near;
      set(pan.pan, side); set(rum.g, near * (0.12 + 1.5 * k), 0.2); set(hiss.g, near * k * 0.16, 0.2); set(hiss.f, 900 + speed * 70);
      set(mo.frequency, 70 + speed * 34, 0.12); set(m2.frequency, 140 + speed * 68, 0.12); set(motor.g, near * clamp(speed / 3) * 0.2, 0.2); set(sing.g, near * clamp(speed / 3) * 0.07, 0.2);
    },
    dispose() { stopAll(all); },
  };
}

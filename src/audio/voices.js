// Continuous voices: engines, tyres, held horns, sirens and the ambient beds. Works on any
// BaseAudioContext. Parameters are set about 20 times a second and glide in between. Owner: PLAY.

// idle/max: firing frequency (Hz). thump: how strongly single beats are heard. cut: brightness.
export const ENGINES = {
  auto: { idle: 26, max: 92, wave: 'sawtooth', sub: 0.5, thump: 0.85, cut: 900, noise: 0.10, gain: 0.5 },
  scooter: { idle: 34, max: 130, wave: 'sawtooth', sub: 0.5, thump: 0.6, cut: 1100, noise: 0.08, gain: 0.34 },
  bike: { idle: 17, max: 88, wave: 'sawtooth', sub: 1, thump: 0.95, cut: 760, noise: 0.07, gain: 0.6 },
  taxi: { idle: 27, max: 128, wave: 'sawtooth', sub: 0.5, thump: 0.3, cut: 620, noise: 0.1, gain: 0.5 },
  hatch: { idle: 29, max: 150, wave: 'sawtooth', sub: 0.5, thump: 0.18, cut: 560, noise: 0.06, gain: 0.42 },
  sedan: { idle: 28, max: 150, wave: 'sawtooth', sub: 0.5, thump: 0.12, cut: 520, noise: 0.06, gain: 0.42 },
  suv: { idle: 23, max: 112, wave: 'sawtooth', sub: 0.5, thump: 0.3, cut: 520, noise: 0.12, gain: 0.52 },
  sports: { idle: 34, max: 215, wave: 'sawtooth', sub: 0.5, thump: 0.15, cut: 1100, noise: 0.05, gain: 0.5 },
  police: { idle: 24, max: 122, wave: 'sawtooth', sub: 0.5, thump: 0.3, cut: 620, noise: 0.11, gain: 0.5 },
  van: { idle: 22, max: 104, wave: 'sawtooth', sub: 0.5, thump: 0.4, cut: 500, noise: 0.14, gain: 0.52 },
  bus: { idle: 14, max: 58, wave: 'sawtooth', sub: 0.5, thump: 0.5, cut: 420, noise: 0.24, gain: 0.8 },
};
const HORN = { auto: [415, 622, 'square', 0.1], taxi: [392, 494, 'sawtooth', 0.13], bus: [185, 277, 'sawtooth', 0.2], van: [349, 440, 'sawtooth', 0.13], bike: [587, 698, 'square', 0.08], scooter: [659, 784, 'square', 0.07] };

export function createVehicleVoice(syn, out) {
  const { ctx } = syn;
  const now = () => ctx.currentTime;
  const pan = ctx.createStereoPanner(), master = ctx.createGain(), lp = ctx.createBiquadFilter(), sh = ctx.createWaveShaper();
  master.gain.value = 0; lp.type = 'lowpass'; lp.Q.value = 0.9; sh.curve = syn.curve;
  // Engine: two oscillators beating through a tremolo at the firing rate, plus intake noise.
  const a = ctx.createOscillator(), b = ctx.createOscillator(), mix = ctx.createGain(), trem = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
  a.type = 'sawtooth'; b.type = 'square'; lfo.type = 'sawtooth';
  const ga = ctx.createGain(), gb = ctx.createGain(), n = ctx.createBufferSource(), nf = ctx.createBiquadFilter(), ng = ctx.createGain();
  n.buffer = syn.brown; n.loop = true; nf.type = 'bandpass'; nf.Q.value = 0.6;
  a.connect(ga).connect(mix); b.connect(gb).connect(mix); n.connect(nf).connect(ng).connect(mix);
  lfo.connect(depth).connect(trem.gain);
  mix.connect(sh).connect(trem).connect(lp).connect(master).connect(pan).connect(out);
  // Tyres.
  const tn = ctx.createBufferSource(), tf = ctx.createBiquadFilter(), tf2 = ctx.createBiquadFilter(), tg = ctx.createGain(), tg2 = ctx.createGain();
  tn.buffer = syn.white; tn.loop = true; tf.type = 'bandpass'; tf.Q.value = 9; tf2.type = 'bandpass'; tf2.Q.value = 0.7; tf2.frequency.value = 900; tg.gain.value = tg2.gain.value = 0;
  tn.connect(tf).connect(tg).connect(pan); tn.connect(tf2).connect(tg2).connect(pan);
  // Horn and siren.
  const h1 = ctx.createOscillator(), h2 = ctx.createOscillator(), hg = ctx.createGain(); hg.gain.value = 0; h1.connect(hg); h2.connect(hg); hg.connect(pan);
  const s1 = ctx.createOscillator(), sg = ctx.createGain(), sf = ctx.createBiquadFilter(); s1.type = 'sawtooth'; sf.type = 'bandpass'; sf.frequency.value = 1100; sf.Q.value = 0.8; sg.gain.value = 0; s1.connect(sf).connect(sg).connect(pan);
  const all = [a, b, lfo, n, tn, h1, h2, s1];
  all.forEach((x) => x.start());
  let type = null, prof = ENGINES.sedan;
  const set = (p, v, tc = 0.06) => p.setTargetAtTime(v, now(), tc);

  return {
    vehicle: null,
    setType(t) {
      if (t === type) return;
      type = t; prof = ENGINES[t] || ENGINES.sedan;
      ga.gain.value = 0.34; gb.gain.value = 0.2; nf.frequency.value = 260;
      const h = HORN[t] || [440, 554, 'sawtooth', 0.12]; h1.type = h2.type = h[2]; h1.frequency.value = h[0]; h2.frequency.value = h[1];
    },
    // s: { rpm 0..1, load 0..1, slip, speed, horn, siren, gain, pan, far, wet }
    update(s, t) {
      const f = prof.idle + (prof.max - prof.idle) * s.rpm;
      set(a.frequency, f * 2); set(b.frequency, f * 2 * prof.sub * 1.006); set(lfo.frequency, f, 0.04);
      const d = prof.thump * (1 - s.rpm * 0.6);
      set(depth.gain, -d * 0.5); set(trem.gain, 1 - d * 0.5);
      set(lp.frequency, (prof.cut * (0.7 + s.rpm * 1.7) + s.load * prof.cut * 0.9) * (1 - s.far * 0.75));
      set(ng.gain, prof.noise * (1 + s.load * 2 + s.rpm)); set(nf.frequency, 180 + s.rpm * 700);
      set(master.gain, s.off ? 0 : prof.gain * (0.34 + 0.3 * s.rpm + 0.36 * s.load) * s.gain);
      set(pan.pan, s.pan);
      const sq = Math.max(0, s.slip - 0.25) * 1.3;
      set(tg.gain, Math.min(1, sq) * (1 - s.wet * 0.75) * 0.9 * s.gain, 0.04); set(tf.frequency, 860 + Math.min(1, s.slip) * 420 + Math.sin(t * 23) * 40);
      set(tg2.gain, Math.min(1, s.speed / 30) * (0.05 + s.wet * 0.12) * s.gain); set(tf2.frequency, 500 + s.speed * 30 + s.wet * 900);
      set(hg.gain, s.horn ? (HORN[type]?.[3] || 0.12) * s.gain * 1.4 : 0, 0.012);
      const wail = (t * (s.siren === 2 ? 2.6 : 0.32)) % 1;
      set(s1.frequency, 620 + 720 * (wail < 0.5 ? wail * 2 : 2 - wail * 2), 0.03);
      set(sg.gain, s.siren ? 0.3 * s.gain : 0, 0.08);
    },
    silence() { for (const g of [master, tg, tg2, hg, sg]) set(g.gain, 0, 0.05); },
    dispose() { all.forEach((x) => { try { x.stop(); } catch { /* already stopped */ } }); pan.disconnect(); },
  };
}

// Looping beds: rain, sea, crowd, city hum. Each is noise through a filter with a slow swell.
export function createBeds(syn, out) {
  const { ctx } = syn;
  const bed = (src, type, f, q, lfoRate = 0, lfoDepth = 0) => {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), sw = ctx.createGain(), g = ctx.createGain();
    s.buffer = src; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0;
    s.connect(fl).connect(sw).connect(g).connect(out); s.start(0, syn.rnd.next());
    let l = null;
    if (lfoRate) { l = ctx.createOscillator(); const d = ctx.createGain(); l.frequency.value = lfoRate; d.gain.value = lfoDepth; sw.gain.value = 1 - lfoDepth; l.connect(d).connect(sw.gain); l.start(); }
    return { g: g.gain, f: fl.frequency, set(v, tc = 0.5) { g.gain.setTargetAtTime(v, ctx.currentTime, tc); } };
  };
  return {
    rainHiss: bed(syn.white, 'highpass', 3800, 0.4, 0.13, 0.12), rainBody: bed(syn.white, 'bandpass', 900, 0.4, 0.21, 0.15), roof: bed(syn.white, 'bandpass', 420, 1.2, 6.3, 0.2),
    swell: bed(syn.brown, 'lowpass', 420, 0.5, 0.11, 0.45), foam: bed(syn.white, 'bandpass', 1500, 0.5, 0.093, 0.48),
    crowdLow: bed(syn.brown, 'bandpass', 480, 2.2, 3.1, 0.35), crowdMid: bed(syn.white, 'bandpass', 1150, 5, 4.7, 0.42), crowdHi: bed(syn.white, 'bandpass', 2300, 6, 5.9, 0.45),
    city: bed(syn.brown, 'lowpass', 170, 0.4, 0.05, 0.2), wind: bed(syn.brown, 'bandpass', 520, 0.8, 0.17, 0.4),
  };
}

// The looping ambient beds. Vehicle voices are in vehicle.js. Owner: PLAY.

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

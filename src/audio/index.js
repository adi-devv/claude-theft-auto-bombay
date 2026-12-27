// Audio: everything synthesised with WebAudio. ?mute=1 creates no AudioContext at all; calls
// are then only counted. Owner: PLAY. Contract: ARCHITECTURE.md 4.3 (G.audio), 4.4 (engines).
import { createSynth, hornFor } from './synth.js';
import { createVehicleVoice, createBeds, ENGINES } from './voices.js';
import { createRadio, STATIONS } from './radio.js';

const VOICES = 6, RANGE = 75, MAX_SHOTS = 28;

export default function create(G) {
  const muted = G.params.mute;
  const plays = {}; let total = 0;
  const vol = { master: 0.8, radio: 0.7, sfx: 0.9 };
  let A = null; // the live graph
  let station = -1; // index into STATIONS, −1 = off
  const rolls = []; // thunder on its way from a lightning flash
  let seenBolt = false, tick = 0, stepPhase = 0, crowT = 6, trainT = 25, thunderT = 8, birdT = 3, nightT = 9, bustleT = 4, coast = 999, crowd = 0, crashT = 0;
  const heard = { crash: 0, bump: 0 };
  const ear = { x: 0, z: 0, rx: 1, rz: 0 };
  const rng = G.rng.stream('audio');

  // Shoreline segments (the inland northern edge does not count).
  const shore = [];
  const L = G.world.map.LAND;
  for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length]; if (a[1] < -1000 && b[1] < -1000) continue; shore.push([a[0], a[1], b[0], b[1]]); }
  function shoreDist(x, z) {
    let best = Infinity;
    for (const [ax, az, bx, bz] of shore) { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(ax + dx * t - x, az + dz * t - z); if (d < best) best = d; }
    return best;
  }

  function build() {
    if (A || muted) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC({ latencyHint: 'interactive' }), syn = createSynth(ctx);
    const master = ctx.createGain(), comp = syn.createMaster(ctx.destination), duck = ctx.createGain(), sfx = ctx.createGain(), radioBus = ctx.createGain(), menu = ctx.createGain(), rev = ctx.createConvolver(), revG = ctx.createGain();
    rev.buffer = syn.impulse; revG.gain.value = 0.55;
    sfx.connect(duck); radioBus.connect(duck); rev.connect(revG).connect(duck); duck.connect(master); menu.connect(master); master.connect(comp);
    A = { ctx, syn, master, duck, sfx, radioBus, menu, rev, beds: createBeds(syn, sfx), voices: Array.from({ length: VOICES }, () => createVehicleVoice(syn, sfx)), radio: createRadio(syn, radioBus), live: 0 };
    applyVolumes();
  }
  function applyVolumes() {
    if (!A) return;
    const t = A.ctx.currentTime;
    A.master.gain.setTargetAtTime(vol.master, t, 0.05); A.sfx.gain.setTargetAtTime(vol.sfx, t, 0.05); A.radioBus.gain.setTargetAtTime(vol.radio, t, 0.05);
  }
  const resume = () => { if (muted) return; build(); if (A?.ctx.state === 'suspended') A.ctx.resume().catch(() => {}); };

  const MENU = new Set(['ui', 'cash', 'deny', 'spray', 'wasted', 'busted', 'passed', 'failed', 'stage', 'beep', 'checkpoint', 'meter']);
  function play(name, o = {}) {
    plays[name] = (plays[name] || 0) + 1; total++;
    if (!A || A.ctx.state !== 'running') return false;
    let gain = o.gain ?? 1, pan = o.pan ?? 0, far = o.far ?? 0;
    if (o.x !== undefined) {
      const dx = o.x - ear.x, dz = o.z - ear.z, d = Math.hypot(dx, dz), reach = name === 'explosion' ? 320 : name === 'train' ? 900 : ['pistol', 'shotgun', 'rifle'].includes(name) ? 220 : 80;
      if (d > reach) return false;
      gain *= (1 / (1 + d / (reach * 0.12))) * (1 - d / reach); far = Math.min(1, d / reach);
      pan = d > 1.5 ? ((dx * ear.rx + dz * ear.rz) / d) * 0.75 : 0;
    }
    if (gain < 0.01 || (A.live >= MAX_SHOTS && !MENU.has(name))) return false;
    const h = A.syn.play(name, MENU.has(name) ? A.menu : A.sfx, A.ctx.currentTime + 0.002, { pitch: o.pitch ?? 0.96 + rng.next() * 0.08, gain, pan, far, reverb: A.rev });
    if (!h) return false;
    A.live++;
    setTimeout(() => { h.off(); if (A) A.live--; }, h.len * 1000 + 250);
    return true;
  }

  // ---------- radio ----------
  function tune(i) {
    station = i;
    const s = STATIONS[i];
    G.ui?.toast?.(s ? `${s.name} · ${s.style}` : 'Radio off', 'info');
    if (A) { if (s) A.radio.start(s.id); else A.radio.start(null); }
  }
  const radio = {
    stations: STATIONS.map(({ id, name, style, bpm }) => ({ id, name, style, bpm })),
    next() { tune(station + 1 >= STATIONS.length ? -1 : station + 1); return radio.name; },
    off() { tune(-1); },
    set(id) { tune(STATIONS.findIndex((s) => s.id === id)); },
    get name() { return STATIONS[station]?.name || 'Radio off'; },
    get id() { return STATIONS[station]?.id || null; },
  };

  // ---------- per-step driving of the continuous voices ----------
  function rpmOf(v) {
    if (Number.isFinite(v.rpm)) return Math.max(0, Math.min(1, v.rpm));
    const f = Math.min(1, Math.abs(v.speed || 0) / (v.spec?.topSpeed || 35)), g = (f * 4.999) % 1;
    return Math.min(1, 0.12 + (f < 0.2 ? f * 4 : 0.3 + g * 0.55));
  }
  const state = { rpm: 0, load: 0, slip: 0, speed: 0, horn: 0, siren: 0, gain: 0, pan: 0, far: 0, wet: 0, off: false };
  const near = [];
  function vehicles() {
    near.length = 0;
    const mine = G.player.vehicle;
    for (const v of G.vehicles) {
      const d = Math.hypot(v.pos.x - ear.x, v.pos.z - ear.z);
      const loud = v === mine ? -100 : v.ctrl?.siren ? d * 0.4 : v.type === 'bus' ? d * 0.8 : d;
      const running = v === mine || v.driver || Math.abs(v.speed || 0) > 1;
      if (d < RANGE * (v.ctrl?.siren ? 3 : 1) && running && !v.destroyed) near.push({ v, d, loud });
    }
    near.sort((a, b) => a.loud - b.loud); near.length = Math.min(near.length, VOICES);
    // Keep voices on their vehicles; hand the free ones to newcomers.
    const free = [];
    for (const c of A.voices) { if (c.vehicle && near.some((n) => n.v === c.vehicle)) continue; if (c.vehicle) c.silence(); c.vehicle = null; free.push(c); }
    for (const n of near) {
      let c = A.voices.find((q) => q.vehicle === n.v);
      if (!c) { c = free.pop(); if (!c) continue; c.vehicle = n.v; c.setType(ENGINES[n.v.type] ? n.v.type : 'sedan'); }
      const v = n.v, range = v.ctrl?.siren ? RANGE * 3 : RANGE, own = v === mine;
      state.rpm = rpmOf(v); state.load = Math.max(0, Math.min(1, Math.abs(v.ctrl?.throttle || 0)));
      state.slip = Math.max(0, Math.min(1, v.slip || 0)); state.speed = Math.abs(v.speed || 0);
      state.horn = !!v.ctrl?.horn; state.siren = v.ctrl?.siren ? (n.d < 25 ? 2 : 1) : 0;
      state.gain = own ? 0.62 : 0.8 / (1 + n.d / 9) * Math.max(0, 1 - n.d / range); state.far = own ? 0 : Math.min(1, n.d / range); state.wet = G.weather.wetness;
      state.pan = own || n.d < 2 ? 0 : (((v.pos.x - ear.x) * ear.rx + (v.pos.z - ear.z) * ear.rz) / n.d) * 0.8;
      c.update(state, G.time.t);
    }
  }
  // 1 in the middle of the day, 0.6 in the evening, about 0.2 in the dead of night.
  function bustle() {
    const h = G.time.clock, ramp = (a, b) => Math.max(0, Math.min(1, (h - a) / (b - a)));
    return h < 5 ? 0.18 : h < 9 ? 0.18 + 0.82 * ramp(5, 9) : h < 19 ? 1 : h < 22 ? 1 - 0.4 * ramp(19, 22) : 0.6 - 0.42 * ramp(22, 24);
  }
  // Sound covers a kilometre in three seconds: the later the roll, the softer, duller and lower it is.
  // `at`: where the bolt struck. The bearing is taken when the sound arrives, so turning the head counts.
  function thunder(delay, power, at) {
    const km = (delay * 343) / 1000, near = Math.max(0, 1 - km / 5);
    play('thunder', { gain: (0.3 + 0.7 * power) * near ** 1.4 * 1.1, far: Math.min(0.9, km / 3), pitch: 1.2 - Math.min(0.5, km * 0.28), pan: panOf(at) });
    if (km < 0.45) play('crash', { gain: 0.45 * power, far: 0.2, pitch: 1.5, pan: panOf(at) }); // the crack that only a close strike has
  }
  function panOf(at) {
    if (!at) return rng.range(-0.5, 0.5);
    const dx = at.x - ear.x, dz = at.z - ear.z, d = Math.hypot(dx, dz) || 1;
    return ((dx * ear.rx + dz * ear.rz) / d) * 0.75;
  }
  // The flash's own place if RENDER gives one (x and z, or a bearing), else a random bearing;
  // the distance is what the delay says it must be.
  function strike(e) {
    const delay = e?.delay ?? 1.5, near = Number.isFinite(e?.x) && Number.isFinite(e?.z);
    const a = [e?.bearing, e?.azimuth, e?.heading].find(Number.isFinite) ?? rng.range(0, Math.PI * 2), r = delay * 343;
    rolls.push({ t: delay, delay, power: Math.min(1, e?.power ?? 0.7), at: near ? { x: e.x, z: e.z } : { x: ear.x + Math.sin(a) * r, z: ear.z - Math.cos(a) * r } });
  }
  function ambience(dt) {
    const B = A.beds, W = G.weather, inCar = G.player.vehicle && !G.player.vehicle.spec?.twoWheeler && G.player.vehicle.type !== 'auto', k = inCar ? 0.45 : 1;
    if (tick % 60 === 0) {
      coast = shoreDist(ear.x, ear.z);
      crowd = 0; for (const p of G.peds) { const d = Math.hypot(p.pos.x - ear.x, p.pos.z - ear.z); if (d < 32 && p.health > 0) crowd += 1 - d / 32; }
    }
    const sea = Math.max(0, 1 - coast / 110) ** 1.6, bz = bustle(), cr = Math.min(1, crowd / 9) * (0.4 + 0.6 * bz), dry = 1 - W.rain, sun = 1 - G.time.night;
    const around = (n, r0, r1, o) => { const a = rng.range(0, 6.283), r = rng.range(r0, r1); play(n, { x: ear.x + Math.sin(a) * r, z: ear.z + Math.cos(a) * r, ...o }); };
    B.rainHiss.set(W.rain * 0.11 * k); B.rainBody.set(W.rain * 0.16 * k); B.roof.set(inCar ? W.rain * 0.5 : 0);
    B.swell.set(sea * 0.5 * k * (1 + W.wind * 0.6)); B.foam.set(sea * 0.075 * k * (1 + W.wind));
    B.crowdLow.set(cr * 0.34 * k); B.crowdMid.set(cr * 0.05 * k); B.crowdHi.set(cr * 0.02 * k);
    B.city.set((0.07 + 0.24 * bz) * k); B.wind.set(W.wind * W.wind * 0.3 * k);
    // Now and then: birds by day, insects and dogs at night, far horns with the traffic, a local's horn, thunder.
    if ((birdT -= dt) <= 0) { birdT = rng.range(1.5, 6) / (G.time.phase === 'dawn' ? 2 : 1); if (sun > 0.3 && dry > 0.5) around(rng.chance(0.14) ? 'koel' : 'sparrow', 8, 40, { gain: 0.55 * sun * k, pitch: rng.range(0.9, 1.15) }); }
    if ((nightT -= dt) <= 0) { nightT = rng.range(2, 7); if (G.time.night > 0.7 && dry > 0.5 && bz < 0.75) around(rng.chance(0.12) ? 'dog' : 'insects', 12, 50, { gain: 0.6 * k }); }
    if ((bustleT -= dt) <= 0) { bustleT = rng.range(1.5, 6) / Math.max(0.15, bz); if (rng.chance(bz)) around(rng.pick(['horn_auto', 'horn_taxi', 'horn_car', 'horn_bike', 'horn_bus']), 45, 72, { gain: 0.9 * k, pitch: rng.range(0.94, 1.06) }); }
    if ((crowT -= dt) <= 0) { crowT = rng.range(4, 14); if (sun > 0.35 && dry > 0.4) play('crow', { x: ear.x + rng.range(-30, 30), z: ear.z + rng.range(-30, 30), gain: 0.5, pitch: rng.range(0.85, 1.15) }); }
    if ((trainT -= dt) <= 0) { trainT = rng.range(45, 110) / Math.max(0.35, bz); if (G.time.clock < 1 || G.time.clock > 4.2) { const w = Math.hypot(ear.x + 300, ear.z + 250) < Math.hypot(ear.x - 262, ear.z + 560); play('train', { x: w ? -300 : 262, z: w ? -250 : -560, gain: 0.5, pitch: w ? 1 : 0.89 }); } }
    for (let i = rolls.length; i--;) if ((rolls[i].t -= dt) <= 0) { thunder(rolls[i].delay, rolls[i].power, rolls[i].at); rolls.splice(i, 1); }
    if (W.kind === 'storm' && !seenBolt && (thunderT -= dt) <= 0) { thunderT = rng.range(9, 26); thunder(rng.range(1, 9), rng.range(0.4, 1)); }
  }

  function feet(dt) {
    const p = G.player;
    if (p.mode !== 'foot' || (p.pos.y - G.world.groundY(p.pos.x, p.pos.z)) > 0.25) return;
    const sp = Math.abs(p.speed || 0);
    if (sp < 0.5) { stepPhase = 0.7; return; }
    stepPhase += (dt * sp) / (sp > 4 ? 1.45 : 0.78);
    if (stepPhase >= 1) { stepPhase -= 1; play(G.weather.wetness > 0.5 ? 'splash' : 'step', { gain: 0.25 + Math.min(0.35, sp * 0.05), pitch: 0.85 + rng.next() * 0.3 }); }
  }

  // Renders sounds without an audible context: used by the harness to prove the synthesis works.
  // `via` master: through the same limiter chain as the live graph; `n` copies at once is the worst case.
  async function renderTest(kind, name, sec = 2, { via = 'raw', n = 1 } = {}) {
    const ctx = new OfflineAudioContext(2, Math.floor(sec * 22050), 22050), syn = createSynth(ctx);
    if (kind === 'shot') { const out = via === 'master' ? syn.createMaster(ctx.destination) : ctx.destination; for (let i = 0; i < n; i++) syn.play(name, out, 0.01 + i * 0.03, {}); }
    else if (kind === 'engine') { const v = createVehicleVoice(syn, ctx.destination); v.setType(name); v.update({ rpm: 0.6, load: 0.8, slip: 0, speed: 15, horn: false, siren: 0, gain: 1, pan: 0, far: 0, wet: 0 }, 0); } else if (kind === 'radio') { const r = createRadio(syn, ctx.destination); r.setOn(true, 0.6); r.start(name, 0.01); r.schedule(sec); }
    const b = await ctx.startRendering(), d = b.getChannelData(0);
    let peak = 0, sum = 0, cross = 0;
    for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; sum += d[i] * d[i]; if (i && d[i] * d[i - 1] < 0) cross++; }
    return { peak: +peak.toFixed(3), rms: +Math.sqrt(sum / d.length).toFixed(4), zcr: Math.round(cross / sec), finite: Number.isFinite(sum) };
  }

  return {
    name: 'audio',
    async init() {
      G.audio = {
        play, radio, unlock: resume, muted, plays, renderTest, bustle, thunder, rolls, panOf, sounds: null,
        setVolumes(m, r, s) { vol.master = m; vol.radio = r; vol.sfx = s; applyVolumes(); },
        get running() { return A?.ctx.state === 'running'; },
      };
      const ev = G.events;
      ev.on('lightning', (e) => { seenBolt = true; if (rolls.length < 4) strike(e); });
      ev.on('vehicle:horn', ({ vehicle: v }) => { if (v && v !== G.player.vehicle && !A?.voices.some((c) => c.vehicle === v)) play(hornFor(v.type), { x: v.pos.x, z: v.pos.z, gain: 0.45 + 0.4 * bustle() }); });
      ev.on('vehicle:collision', ({ a, b, x, z, impulse, broke, dv }) => {
        // Only a real impact is heard: a clear change of speed, near by, once per crash.
        const jolt = dv ?? Math.max((impulse || 0) / (a?.spec?.mass || 1200), b ? (impulse || 0) / (b.spec?.mass || 1200) : 0), mine = a === G.player.vehicle || b === G.player.vehicle;
        if (G.time.t - crashT < (mine ? 0.35 : 0.8) || (!broke && jolt < 3) || (!mine && Math.hypot((x ?? 0) - G.player.pos.x, (z ?? 0) - G.player.pos.z) > 70)) return;
        const sp = Math.max(Math.abs(a?.speed || 0), Math.abs(b?.speed || 0)); crashT = G.time.t;
        (heard[jolt > 5 ? 'crash' : 'bump']++, play)(jolt > 5 ? 'crash' : 'bump', { x: x ?? a?.pos.x, z: z ?? a?.pos.z, gain: Math.min(1, 0.25 + sp * 0.05) });
      });
      ev.on('ped:runover', ({ ped }) => play('bump', { x: ped?.pos.x, z: ped?.pos.z, gain: 0.8, pitch: 0.8 }));
      ev.on('mission:passed', () => play('passed', {}));
      ev.on('mission:failed', () => play('failed', {}));
      ev.on('player:enterVehicle', () => { if (station < 0 && !radio.touched) { radio.touched = true; tune(rng.int(0, STATIONS.length - 1)); } else if (A && station >= 0) A.radio.start(STATIONS[station].id); });
      if (muted) return;
      // Browsers only start audio after a gesture.
      for (const e of ['pointerdown', 'keydown']) window.addEventListener(e, resume, { passive: true });
      document.addEventListener('visibilitychange', () => { if (!A) return; document.hidden ? A.ctx.suspend() : A.ctx.resume(); });
    },
    update(dt) {
      const p = G.player, paused = G.time.paused;
      if (!paused && p.vehicle && p.mode === 'driving' && G.input.pressed('radio')) radio.next();
      if (!paused) {
        const c = G.camera, yaw = G.debugCam ? G.debugCam.yaw : -c.rotation.y;
        ear.x = p.pos.x; ear.z = p.pos.z; ear.rx = Math.cos(yaw); ear.rz = Math.sin(yaw);
        feet(dt);
      }
      tick++;
      if (!A || A.ctx.state !== 'running') return;
      if (tick % 3 === 0) A.duck.gain.setTargetAtTime(paused ? 0.12 : p.health <= 0 ? 0.4 : 1, A.ctx.currentTime, 0.12);
      if (tick % 6 === 0) { const on = !!p.vehicle && station >= 0; A.radio.setOn(on, 0.5); if (on) A.radio.schedule(A.ctx.currentTime + 0.35); }
      if (paused) return;
      if (tick % 3 === 0) vehicles();
      if (tick % 6 === 0) ambience(dt * 6);
    },
    telemetry() { return { muted, context: A ? A.ctx.state : 'none', played: total, plays: { ...plays }, impacts: { ...heard }, radio: radio.name, stations: STATIONS.length, bustle: +bustle().toFixed(2), voices: A ? A.voices.filter((v) => v.vehicle).length : 0, coast: Math.round(coast) }; },
    dispose() { A?.ctx.close(); A = null; },
  };
}

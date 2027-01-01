// window.__game: telemetry and debug hooks for the harness. See ARCHITECTURE.md section 10.
// Core owns the measurements so that no system can grade its own performance.
import { setTime, setWeather, setDate } from './state.js';

const RING = 240;

export function createTelemetry(G) {
  const frameMs = new Float32Array(RING), cpuMs = new Float32Array(RING);
  let n = 0, stepMsEma = 0, over50 = 0, worst = null, before = null;
  const draw = { calls: 0, triangles: 0, lines: 0, points: 0, geometries: 0, textures: 0, programs: 0, maxCalls: 0 };
  const sysMs = {};
  let gl = null;

  const pct = (arr, count, p) => {
    if (!count) return 0;
    const a = Array.from(arr.subarray(0, count)).sort((x, y) => x - y);
    return a[Math.min(count - 1, Math.floor(p * count))];
  };

  const api = {
    ready: false,
    failed: null,
    G,
    // --- recording, called by the loop ---
    // An interval is long because of the callback before it, so the worst one is kept with that
    // frame's work: `sim` in `steps` steps, the rest is drawing; what neither explains was the GPU.
    recordFrame(intervalMs, workMs, simMs = 0, steps = 0) {
      frameMs[n % RING] = intervalMs; cpuMs[n % RING] = workMs; n++;
      if (intervalMs > 50) over50++;
      if (before && (!worst || intervalMs > worst.ms)) worst = { ms: +intervalMs.toFixed(1), work: +before.w.toFixed(1), sim: +before.s.toFixed(1), steps: before.n, t: +G.time.t.toFixed(2) };
      before ??= {}; before.w = workMs; before.s = simMs; before.n = steps;
    },
    recordStep(ms) { stepMsEma += (ms - stepMsEma) * 0.05; },
    recordSystem(name, ms) { sysMs[name] = (sysMs[name] ?? ms) * 0.95 + ms * 0.05; },
    recordDraw(renderer) {
      if (!renderer) return;
      const i = renderer.info;
      draw.calls = i.render.calls; draw.triangles = i.render.triangles;
      draw.lines = i.render.lines; draw.points = i.render.points;
      draw.geometries = i.memory.geometries; draw.textures = i.memory.textures;
      draw.programs = i.programs ? i.programs.length : 0;
      // The shader warm-up frame is drawn unculled behind the loading screen, before `ready`:
      // it is reported on its own and kept out of the per-frame peak the budget applies to.
      if (!api.ready) draw.warmCalls = Math.max(draw.warmCalls || 0, draw.calls);
      else if (draw.calls > draw.maxCalls) draw.maxCalls = draw.calls;
      if (!gl) {
        try {
          const ctx = renderer.getContext();
          const ext = ctx.getExtension('WEBGL_debug_renderer_info');
          gl = {
            renderer: ext ? ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ctx.getParameter(ctx.RENDERER),
            vendor: ext ? ctx.getParameter(ext.UNMASKED_VENDOR_WEBGL) : ctx.getParameter(ctx.VENDOR),
            software: false,
          };
          gl.software = /swiftshader|llvmpipe|software|basic render/i.test(gl.renderer);
        } catch { gl = { renderer: 'unknown', vendor: 'unknown', software: false }; }
      }
    },
    resetPeaks() { draw.maxCalls = 0; n = 0; over50 = 0; worst = null; before = null; },

    // --- reading ---
    telemetry() {
      const count = Math.min(n, RING), p = G.player;
      const p50 = pct(frameMs, count, 0.5);
      const systems = {};
      for (const [name, s] of Object.entries(G.systems)) {
        let extra = {};
        try { extra = s.instance?.telemetry?.() || {}; } catch (e) { extra = { telemetryError: String(e) }; }
        systems[name] = { ok: s.ok, stub: !!s.stub, error: s.error || null, ms: +(sysMs[name] || 0).toFixed(3), ...extra };
      }
      return {
        ready: api.ready, boot: api.boot,
        fps: p50 ? +(1000 / p50).toFixed(1) : 0,
        frameMs: { p50: +p50.toFixed(2), p95: +pct(frameMs, count, 0.95).toFixed(2), max: +pct(frameMs, count, 1).toFixed(2), late: +(() => { let k = 0; for (let i = 0; i < count; i++) if (frameMs[i] > 18.5) k++; return count ? (100 * k) / count : 0; })().toFixed(1), over50, worst },
        cpuMs: { p50: +pct(cpuMs, count, 0.5).toFixed(2), p95: +pct(cpuMs, count, 0.95).toFixed(2) },
        stepMs: +stepMsEma.toFixed(3),
        draw: { ...draw },
        gl,
        heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null,
        player: {
          mode: p.mode, x: +p.pos.x.toFixed(2), y: +p.pos.y.toFixed(2), z: +p.pos.z.toFixed(2),
          heading: +p.heading.toFixed(3), speed: +p.speed.toFixed(2), speedKmh: +(p.speed * 3.6).toFixed(1),
          health: p.health, armour: p.armour, cash: p.cash, wanted: p.wanted, weapon: p.weapon,
          vehicle: p.vehicle ? { type: p.vehicle.type, health: p.vehicle.health, speed: +(p.vehicle.speed || 0).toFixed(2), steer: p.vehicle.ctrl?.steer ?? 0, roll: +(p.vehicle.roll || 0).toFixed(3) } : null,
          surface: G.world.surface(p.pos.x, p.pos.z),
          road: G.world.roadnet.nearest(p.pos.x, p.pos.z, 30)?.road.name || null,
        },
        counts: {
          vehicles: G.vehicles.length, peds: G.peds.length, pickups: G.pickups.length, markers: G.markers.length,
          police: G.vehicles.filter((v) => v.tags?.has?.('police')).length + G.peds.filter((q) => q.role === 'cop').length,
          colliders: G.world.colliders.count,
        },
        time: { t: +G.time.t.toFixed(2), step: G.time.step, frame: G.time.frame, clock: +G.time.clock.toFixed(2), hours: +G.time.hours.toFixed(2), night: +G.time.night.toFixed(2), phase: G.time.phase, paused: G.time.paused, date: G.calendar.date.key, season: G.calendar.live ? G.calendar.season : null },
        weather: { kind: G.weather.kind, rain: +G.weather.rain.toFixed(2), wetness: +G.weather.wetness.toFixed(2), haze: +G.weather.haze.toFixed(2), severe: +G.weather.severe.toFixed(2), flood: +G.weather.flood.toFixed(2) },
        mission: { id: G.mission.id, stage: G.mission.stage, objective: G.mission.objective },
        systems,
        events: G.events.recent(),
        errors: G.errors.slice(-20),
        params: { seed: G.params.seed, q: G.params.q, manual: G.params.manual },
      };
    },

    // Filled in by the loop.
    step: () => { throw new Error('loop not started'); },

    // Debug hooks. Each one prefers the owning system's service and falls back to raw state,
    // so the harness works even while an area is still a stub.
    debug: {
      teleport(x, z, headingDeg = 0) {
        const h = (headingDeg * Math.PI) / 180;
        if (G.playerSys?.teleport) G.playerSys.teleport(x, z, h);
        else { G.player.pos.set(x, G.world.groundY(x, z), z); G.player.heading = h; }
      },
      place(id) { const p = G.world.map.PLACES[id]; if (p) api.debug.teleport(p.x, p.z, p.heading); return !!p; },
      spawnVehicle(type = 'sedan', enter = true) {
        if (!G.vehicleSys) return null;
        const p = G.player, f = 5;
        const v = G.vehicleSys.spawn(type, p.pos.x + Math.sin(p.heading) * (enter ? 0 : f), p.pos.z - Math.cos(p.heading) * (enter ? 0 : f), p.heading, {});
        if (enter) G.playerSys?.enterVehicle?.(v, true);
        return v ? v.id : null;
      },
      setTime: (h) => setTime(G, h),
      setDate: (d) => setDate(G, d),
      setWeather: (kind) => setWeather(G, kind, true),
      setWanted: (stars) => (G.wantedSys?.set ? G.wantedSys.set(stars) : (G.player.wanted = stars)),
      giveAll() {
        for (const [id, w] of Object.entries(G.player.weapons)) { w.owned = true; if (id !== 'fist') { w.ammo = 999; w.clip = 30; } }
        G.player.cash += 100000;
        G.events.emit('cash:changed', { cash: G.player.cash, delta: 100000, reason: 'debug' });
      },
      god: (on = true) => (G.player.god = on),
      startMission: (id) => G.missions?.start?.(id),
      cam(x, y, z, yawDeg = 0, pitchDeg = 0, fov = 55) {
        G.debugCam = x === null || x === undefined ? null : { x, y, z, yaw: (yawDeg * Math.PI) / 180, pitch: (pitchDeg * Math.PI) / 180, fov };
      },
      // Look at a landmark from a given compass bearing and distance: a reproducible beauty shot.
      lookAt(landmarkId, fromBearingDeg = 180, dist = 120, height = 30, fov = 50) {
        const l = G.world.landmark(landmarkId);
        if (!l) return false;
        const b = (fromBearingDeg * Math.PI) / 180;
        const x = l.x + Math.sin(b) * dist, z = l.z - Math.cos(b) * dist;
        const yaw = b + Math.PI, pitch = Math.atan2(l.h * 0.45 - height, dist);
        G.debugCam = { x, y: height, z, yaw, pitch, fov };
        return true;
      },
      input: (action, down) => G.input.inject(action, down),
      pause: (on) => (G.time.paused = on),
    },
  };
  return api;
}

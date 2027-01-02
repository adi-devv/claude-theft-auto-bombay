// Boot sequence and main loop. Owner: core. See ARCHITECTURE.md section 3.
import { parseParams } from './core/params.js';
import { createGameState, advanceEnvironment, STEP } from './core/state.js';
import { createTelemetry } from './core/telemetry.js';
import { createPacer } from './core/pacing.js';

// Init order. Each entry's default export is create(G) → system.
const SYSTEMS = [
  ['render', () => import('./render/index.js')],
  ['world', () => import('./world/index.js')],
  ['vehicles', () => import('./vehicles/index.js')],
  ['player', () => import('./player/index.js')],
  ['camera', () => import('./camera/index.js')],
  ['ai', () => import('./ai/index.js')],
  ['combat', () => import('./combat/index.js')],
  ['missions', () => import('./missions/index.js')],
  ['audio', () => import('./audio/index.js')],
  ['ui', () => import('./ui/index.js')],
];
// Per-step update order.
const UPDATE_ORDER = ['missions', 'ai', 'player', 'vehicles', 'combat', 'world', 'camera', 'audio', 'ui', 'render'];
// While paused only these keep updating (menus need input, audio needs to duck).
const PAUSED_ORDER = ['audio', 'ui'];
const MAX_STEPS = 4;

const canvas = document.getElementById('game');
const loading = document.getElementById('loading');
const loadingText = document.getElementById('loading-text');
const loadingBar = document.getElementById('loading-bar');

const params = parseParams(location.search);
const G = createGameState(params, canvas);
const T = createTelemetry(G);
window.__game = T;

const fail = (where, err) => {
  const msg = `${where}: ${err?.stack || err?.message || err}`;
  G.errors.push(msg);
  console.error(`[game] ${msg}`);
};
window.addEventListener('error', (e) => G.errors.push(`window: ${e.message} @ ${e.filename}:${e.lineno}`));
window.addEventListener('unhandledrejection', (e) => G.errors.push(`promise: ${e.reason?.stack || e.reason}`));

function disable(rec, where, err) {
  rec.ok = false;
  rec.error = String(err?.message || err);
  fail(`system "${rec.name}" ${where}`, err);
}

async function boot() {
  // Every module is asked for at once; each system still waits for its own and is made in order.
  const mods = SYSTEMS.map(([, load]) => load()), t0 = performance.now();
  for (const m of mods) m.catch(() => {}); // reported below, by the system it belongs to
  T.boot = { start: Math.round(t0) };
  for (let i = 0; i < SYSTEMS.length; i++) {
    const [name] = SYSTEMS[i], s0 = performance.now();
    const rec = { name, ok: false, stub: false, error: null, instance: null };
    G.systems[name] = rec;
    loadingText.textContent = `Loading ${name}…`;
    loadingBar.style.width = `${Math.round((i / SYSTEMS.length) * 100)}%`;
    try {
      const mod = await mods[i];
      rec.instance = mod.default(G);
      rec.stub = !!rec.instance.stub;
      await rec.instance.init?.();
      rec.ok = true;
    } catch (err) {
      disable(rec, 'init', err);
    }
    T.boot[name] = Math.round(performance.now() - s0);
    await new Promise((r) => setTimeout(r, 0)); // let the loading bar paint
  }

  // Apply scene parameters through the owning systems.
  try {
    if (params.veh && G.vehicleSys) {
      const v = G.vehicleSys.spawn(params.veh, params.pos.x, params.pos.z, params.pos.heading, {});
      if (v) G.playerSys?.enterVehicle?.(v, true);
    }
    if (params.wanted) G.wantedSys?.set?.(params.wanted);
    if (params.mission) G.missions?.start?.(params.mission);
    if (!params.hud) G.ui?.setHudVisible?.(false);
  } catch (err) { fail('scene params', err); }

  const g0 = performance.now();
  try { await G.render?.settle?.(); } catch (err) { fail('shader warm-up', err); }
  T.boot.settle = Math.round(performance.now() - g0);

  loading.classList.add('done');
  if (params.manual || params.freeze) loading.style.display = 'none'; // captures must not catch the fade
  T.step = manualStep;
  const f0 = performance.now();
  renderFrame(0, STEP);
  T.boot.firstFrame = Math.round(performance.now() - f0); T.boot.total = Math.round(performance.now());
  T.ready = true;
  if (!params.manual) requestAnimationFrame((t) => { last = t; requestAnimationFrame(tick); });
}

function simStep() {
  const t0 = performance.now();
  G.input.sample();
  const order = G.time.paused ? PAUSED_ORDER : UPDATE_ORDER;
  if (!G.time.paused) {
    G.time.t += STEP;
    G.time.step++;
    advanceEnvironment(G, STEP);
  }
  for (const name of order) {
    const rec = G.systems[name];
    if (!rec || !rec.ok || !rec.instance.update) continue;
    const s0 = performance.now();
    try { rec.instance.update(STEP); } catch (err) { disable(rec, 'update', err); }
    T.recordSystem(name, performance.now() - s0);
  }
  T.recordStep(performance.now() - t0);
}

function renderFrame(alpha, frameDt) {
  G.time.frame++;
  for (const name of UPDATE_ORDER) {
    const rec = G.systems[name];
    if (!rec || !rec.ok || !rec.instance.frame) continue;
    try { rec.instance.frame(alpha, frameDt); } catch (err) { disable(rec, 'frame', err); }
  }
  // The seeded free camera always wins, whatever the camera system does.
  const c = G.debugCam;
  if (c) {
    G.camera.position.set(c.x, c.y, c.z);
    G.camera.rotation.set(c.pitch, -c.yaw, 0, 'YXZ');
    if (G.camera.fov !== c.fov) { G.camera.fov = c.fov; G.camera.updateProjectionMatrix(); }
  }
  const r = G.render?.renderer;
  if (r) { r.info.autoReset = false; r.info.reset(); }
  try { G.render?.render?.(frameDt); } catch (err) { disable(G.systems.render, 'render', err); }
  T.recordDraw(r);
}

let last = 0;
const pace = createPacer(STEP, MAX_STEPS);
function tick(now) {
  requestAnimationFrame(tick);
  const interval = now - last, { steps, alpha, dt } = pace(interval);
  last = now;
  const w0 = performance.now();
  for (let i = 0; i < steps; i++) simStep();
  const w1 = performance.now();
  renderFrame(alpha, dt);
  T.recordFrame(Math.min(250, interval), performance.now() - w0, w1 - w0, steps);
}

// Manual mode (?manual=1): the harness owns time. Deterministic.
function manualStep(n = 1) {
  const w0 = performance.now();
  for (let i = 0; i < n; i++) simStep();
  renderFrame(0, n * STEP);
  const ms = performance.now() - w0;
  T.recordFrame(ms, ms);
  return G.time.step;
}

boot().catch((err) => { fail('boot', err); T.failed = String(err); loadingText.textContent = 'Failed to start — see console'; });

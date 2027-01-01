// Headless capture harness: seeded screenshots, telemetry, play traces, console errors.
//   npm run harness                      all suites → captures/latest
//   npm run harness -- --suite smoke     one or more suites (comma separated)
//   npm run harness -- --only gateway    scenarios whose name contains the text (several, comma separated)
//   npm run harness -- --resume          keep what an interrupted run into the same folder finished
//   npm run harness -- --round 1         write to captures/round-1
//   npm run harness -- --headed          watch it run
// See ARCHITECTURE.md section 10.
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { startServer } from '../server.mjs';
import * as MAP from '../src/world/mapdata.js';
import { analyzeTrace } from './lib/analyze.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const VIEW = { width: 960, height: 540 };
const BUDGET = { drawCalls: 600, triangles: 1_500_000, programs: 40 };

// ---------- args ----------
const argv = process.argv.slice(2);
const arg = (name, d = null) => { const i = argv.indexOf(`--${name}`); return i < 0 ? d : argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true; };
const suites = arg('suite') ? String(arg('suite')).split(',') : null;
const only = arg('only');
const round = arg('round');
const outDir = join(ROOT, arg('out') || (round !== null ? `captures/round-${round}` : 'captures/latest'));
const headed = !!arg('headed');
// --resume: keep what an interrupted run already finished (results.jsonl) and run only the rest, plus anything that failed.
const resume = !!arg('resume');

function findBrowser() {
  const env = process.env.BROWSER_PATH;
  const pf = process.env['PROGRAMFILES'] || 'C:/Program Files', pf86 = process.env['PROGRAMFILES(X86)'] || 'C:/Program Files (x86)', local = process.env.LOCALAPPDATA || '';
  const candidates = [
    env,
    `${pf}/Google/Chrome/Application/chrome.exe`, `${pf86}/Google/Chrome/Application/chrome.exe`, `${local}/Google/Chrome/Application/chrome.exe`,
    `${pf}/Microsoft/Edge/Application/msedge.exe`, `${pf86}/Microsoft/Edge/Application/msedge.exe`,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('No Chrome or Edge found. Set BROWSER_PATH to a Chromium-based browser executable.');
  return found;
}

// ---------- scenarios ----------
function loadScenarios() {
  const dir = join(ROOT, 'harness', 'scenarios');
  const all = [];
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    const file = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    for (const sc of file.scenarios) {
      all.push({ ...sc, suite: file.suite, params: { ...(file.defaults || {}), ...(sc.params || {}) }, steps: [...(file.before || []), ...(sc.steps || []), ...(file.after || [])] });
    }
  }
  return all.filter((s) => (!suites || suites.includes(s.suite)) && (!only || String(only).split(',').some((o) => s.name.includes(o))));
}

// A `look` block is turned into an explicit cam= parameter so the URL alone reproduces the shot.
function camFromLook(look) {
  const l = MAP.LANDMARKS.find((x) => x.id === look.landmark) || MAP.PLACES[look.place];
  if (!l) throw new Error(`look: unknown landmark/place ${look.landmark || look.place}`);
  const b = ((look.bearing ?? 180) * Math.PI) / 180, dist = look.dist ?? 120, height = look.height ?? 30;
  const x = l.x + Math.sin(b) * dist, z = l.z - Math.cos(b) * dist;
  const targetY = look.targetY ?? (l.h ? l.h * 0.45 : 2);
  const yaw = ((look.bearing ?? 180) + 180) % 360;
  const pitch = (Math.atan2(targetY - height, dist) * 180) / Math.PI;
  return [x, height, z, yaw, pitch, look.fov ?? 50].map((n) => +n.toFixed(1)).join(',');
}

function buildUrl(base, sc) {
  const p = { ...sc.params };
  if (sc.look) p.cam = camFromLook(sc.look);
  p.mute = 1; p.nosave = 1;
  const q = Object.entries(p).map(([k, v]) => `${k}=${encodeURIComponent(v).replace(/%2C/g, ',').replace(/%3A/g, ':')}`).join('&');
  return `${base}/?${q}`;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function runScenario(browser, base, sc) {
  const dir = join(outDir, sc.name);
  mkdirSync(dir, { recursive: true });
  const url = buildUrl(base, sc);
  const result = { name: sc.name, suite: sc.suite, about: sc.about || '', url: url.replace(base, ''), shots: [], telemetry: [], traces: [], asserts: [], console: [], failures: [] };
  const page = await browser.newPage();
  await page.setViewport({ ...VIEW, deviceScaleFactor: 1 });
  page.on('console', (m) => {
    const type = m.type();
    if (type === 'error' || type === 'warn' || type === 'warning') result.console.push({ type: type === 'warning' ? 'warn' : type, text: m.text().slice(0, 600) });
  });
  page.on('pageerror', (e) => result.console.push({ type: 'error', text: `pageerror: ${(e.stack || e.message || String(e)).slice(0, 600)}` }));
  page.on('requestfailed', (r) => result.console.push({ type: 'error', text: `request failed: ${r.url()} ${r.failure()?.errorText || ''}` }));
  page.on('response', (r) => { if (r.status() >= 400) result.console.push({ type: 'error', text: `HTTP ${r.status()}: ${r.url()}` }); });

  const tele = () => page.evaluate(() => window.__game.telemetry());
  const t0 = Date.now();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    await page.waitForFunction(() => window.__game && (window.__game.ready || window.__game.failed), { timeout: 90000 });
    result.loadMs = Date.now() - t0;
    if (await page.evaluate(() => window.__game.failed)) throw new Error('boot failed: ' + (await page.evaluate(() => window.__game.failed)));
    await page.focus('#game');
    // Frozen-clock views used to shoot on the first frame, before the streets had filled.
    if (/freeze=1/.test(url) && !/manual=1/.test(url)) await new Promise((r) => setTimeout(r, 1500));

    for (const step of sc.steps) {
      if (step.wait !== undefined) await sleep(step.wait);
      else if (step.step !== undefined) await page.evaluate((n) => window.__game.step(n), step.step);
      else if (step.key) await page.keyboard.press(step.key, { delay: step.ms ?? 60 });
      else if (step.viewport) { await page.setViewport({ width: step.viewport[0], height: step.viewport[1], deviceScaleFactor: 1 }); await new Promise((r) => setTimeout(r, 400)); } // [w, h]; resets per scenario
      else if (step.down) for (const k of [].concat(step.down)) await page.keyboard.down(k);
      else if (step.up) for (const k of [].concat(step.up)) await page.keyboard.up(k);
      else if (step.hold) {
        for (const k of [].concat(step.hold)) await page.keyboard.down(k);
        await sleep(step.ms ?? 1000);
        for (const k of [].concat(step.hold)) await page.keyboard.up(k);
      } else if (step.mouse) {
        const m = step.mouse;
        if (m.move) await page.evaluate(([dx, dy]) => window.__game.G.input.injectLook(dx, dy), m.move);
        if (m.down) await page.mouse.down({ button: m.down });
        if (m.up) await page.mouse.up({ button: m.up });
        if (m.click) await page.mouse.click(m.click[0], m.click[1], { button: m.button || 'left' });
      } else if (step.eval) {
        const v = await page.evaluate((code) => { const r = (0, eval)(code); if (r === undefined) return null; try { return JSON.parse(JSON.stringify(r)); } catch { return null; } }, step.eval);
        if (step.as) result.telemetry.push({ label: step.as, value: v });
      } else if (step.shot) {
        if (step.settle !== 0) await sleep(step.settle ?? 150);
        const file = join(dir, `${step.shot}.png`);
        await page.screenshot({ path: file, type: 'png' });
        const t = await tele();
        result.shots.push({ name: step.shot, file: relative(outDir, file).replace(/\\/g, '/'), note: step.note || '', draw: t.draw.calls, tris: t.draw.triangles, clock: t.time.clock, weather: t.weather.kind });
      } else if (step.telemetry) {
        result.telemetry.push({ label: step.telemetry, ...(await tele()) });
      } else if (step.perf !== undefined) {
        // Measure a clean window: reset peaks, let it run, then read.
        await page.evaluate(() => window.__game.resetPeaks());
        await sleep(step.perf);
        result.telemetry.push({ label: step.label || 'perf', ...(await tele()) });
      } else if (step.trace) {
        const tr = step.trace, every = tr.every ?? 100, samples = [];
        for (const k of [].concat(tr.hold || [])) await page.keyboard.down(k);
        const start = Date.now();
        while (Date.now() - start < tr.ms) {
          const s = await page.evaluate(() => { const t = window.__game.telemetry(); return { t: t.time.t, ...t.player, counts: t.counts }; });
          samples.push(s);
          await sleep(every);
        }
        for (const k of [].concat(tr.hold || [])) await page.keyboard.up(k);
        const file = join(dir, `trace-${tr.label}.json`);
        writeFileSync(file, JSON.stringify(samples));
        result.traces.push({ label: tr.label, samples: samples.length, file: relative(outDir, file).replace(/\\/g, '/'), metrics: analyzeTrace(samples, tr.analyze) });
      } else if (step.assert) {
        let pass = false, detail = '';
        try { pass = !!(await page.evaluate((code) => (0, eval)(code), step.assert)); } catch (e) { detail = String(e.message || e).slice(0, 200); }
        result.asserts.push({ expr: step.assert, msg: step.msg || step.assert, pass, detail });
        if (!pass) result.failures.push(`assert failed: ${step.msg || step.assert}${detail ? ` (${detail})` : ''}`);
      } else throw new Error(`unknown step ${JSON.stringify(step)}`);
    }
    result.final = await tele();
  } catch (err) {
    result.failures.push(`harness: ${err.message}`);
    try { await page.screenshot({ path: join(dir, 'FAILED.png') }); } catch { /* page may be gone */ }
  }
  await page.close();

  // Gates.
  const all = [...result.telemetry.filter((t) => t.draw), ...(result.final ? [result.final] : [])];
  const peak = Math.max(0, ...all.map((t) => Math.max(t.draw.calls, t.draw.maxCalls)), ...result.shots.map((s) => s.draw));
  result.peakDrawCalls = peak;
  result.peakTriangles = Math.max(0, ...all.map((t) => t.draw.triangles), ...result.shots.map((s) => s.tris));
  if (peak > BUDGET.drawCalls) result.failures.push(`draw calls ${peak} exceed the budget of ${BUDGET.drawCalls}`);
  const gameErrors = result.final ? result.final.errors : [];
  const errors = result.console.filter((c) => c.type === 'error');
  if (errors.length) result.failures.push(`${errors.length} console error(s): ${errors[0].text.slice(0, 160)}`);
  else if (gameErrors.length) result.failures.push(`${gameErrors.length} game error(s): ${gameErrors[0].slice(0, 160)}`);
  if (result.final) {
    const broken = Object.entries(result.final.systems).filter(([, s]) => !s.ok).map(([n]) => n);
    if (broken.length) result.failures.push(`systems disabled: ${broken.join(', ')}`);
  }
  writeFileSync(join(dir, 'telemetry.json'), JSON.stringify({ telemetry: result.telemetry, final: result.final }, null, 1));
  writeFileSync(join(dir, 'console.json'), JSON.stringify(result.console, null, 1));
  result.ms = Date.now() - t0;
  return result;
}

function writeIndex(results, meta) {
  const L = [];
  const failed = results.filter((r) => r.failures.length);
  L.push(`# Capture index — ${meta.label}`, '');
  L.push(`- Captured: ${meta.when}`, `- Viewport: ${VIEW.width}×${VIEW.height}, device pixel ratio 1`, `- GPU: ${meta.gl ? `${meta.gl.renderer}${meta.gl.software ? ' — SOFTWARE RENDERER: frame times are not representative' : ''}` : 'unknown'}`);
  L.push(`- Scenarios: ${results.length}, failed gates: ${failed.length}`, `- Budget: ≤ ${BUDGET.drawCalls} draw calls per frame, zero console errors`, '');
  L.push('Every screenshot below can be reproduced by opening its URL in the running game.', '');
  L.push('## Summary', '', '| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |', '|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of results) {
    const t = r.telemetry.find((x) => x.label === 'perf') || r.final || {};
    L.push(`| ${r.name} | ${r.suite} | ${r.peakDrawCalls} | ${r.peakTriangles} | ${/manual=1/.test(r.url) ? 'stepped' : (t.fps ?? '–')} | ${/manual=1/.test(r.url) ? '–' : (t.frameMs?.p95 ?? '–')} | ${t.stepMs ?? '–'} | ${t.counts?.vehicles ?? '–'} | ${t.counts?.peds ?? '–'} | ${r.console.filter((c) => c.type === 'error').length} | ${r.failures.length ? 'FAIL' : 'pass'} |`);
  }
  const traces = results.flatMap((r) => r.traces.map((t) => ({ scenario: r.name, ...t })));
  if (traces.length) {
    L.push('', '## Play traces', '', '| Scenario | Trace | Samples | Metrics |', '|---|---|---|---|');
    for (const t of traces) L.push(`| ${t.scenario} | ${t.label} | ${t.samples} | ${Object.entries(t.metrics || {}).map(([k, v]) => `${k}: ${v}`).join('; ') || '–'} |`);
  }
  L.push('', '## Scenarios', '');
  for (const r of results) {
    L.push(`### ${r.name}`, '');
    if (r.about) L.push(r.about, '');
    L.push(`URL: \`${r.url}\``, '');
    for (const s of r.shots) L.push(`![${s.name}](${s.file})`, '', `*${s.name}*${s.note ? ` — ${s.note}` : ''} · ${s.draw} draw calls · ${s.tris} triangles · clock ${Number(s.clock).toFixed(2)} · ${s.weather}`, '');
    if (r.final) {
      const p = r.final.player;
      L.push(`Player at end: mode ${p.mode}, (${p.x}, ${p.z}), ${p.speedKmh} km/h, health ${p.health}, wanted ${p.wanted}, on ${p.road || p.surface}.`, '');
      const stubs = Object.entries(r.final.systems).filter(([, s]) => s.stub).map(([n]) => n);
      if (stubs.length) L.push(`Placeholder systems (not built yet): ${stubs.join(', ')}.`, '');
    }
    for (const a of r.asserts) L.push(`- ${a.pass ? 'ok' : 'FAILED'}: ${a.msg}`);
    if (r.asserts.length) L.push('');
    for (const c of r.console.slice(0, 8)) L.push(`- console ${c.type}: \`${c.text.replace(/`/g, "'").slice(0, 220)}\``);
    if (r.console.length) L.push('');
    for (const f of r.failures) L.push(`- **GATE FAILED**: ${f}`);
    if (r.failures.length) L.push('');
  }
  writeFileSync(join(outDir, 'INDEX.md'), L.join('\n') + '\n');
}

async function main() {
  const scenarios = loadScenarios();
  if (!scenarios.length) { console.error('no scenarios match'); process.exit(2); }
  const log = join(outDir, 'results.jsonl'), kept = new Map();
  if (resume && existsSync(log)) for (const line of readFileSync(log, 'utf8').split('\n')) { if (!line.trim()) continue; try { const r = JSON.parse(line); if (r.failures.length) kept.delete(r.name); else kept.set(r.name, r); } catch { /* a line cut short by a crash */ } }
  if (!resume) rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const { server, url: base } = await startServer(+(arg('port') || 0));
  const browser = await puppeteer.launch({
    executablePath: findBrowser(),
    headless: !headed,
    defaultViewport: null,
    args: [
      `--window-size=${VIEW.width},${VIEW.height + (headed ? 90 : 0)}`,
      '--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-unsafe-swiftshader',
      '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
      '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--no-first-run', '--no-default-browser-check',
      '--hide-scrollbars', '--force-device-scale-factor=1',
      // Development runs ask a dual-GPU laptop for its discrete GPU, to go faster. The game is a
      // website for ordinary machines: scored round captures set HARNESS_GPU=integrated, so
      // performance is always measured on the integrated GPU, as in rounds 1–4.
      ...(process.env.HARNESS_GPU === 'integrated' ? [] : ['--force_high_performance_gpu']),
    ],
  });
  const results = [];
  console.log(`harness: ${scenarios.length} scenario(s) → ${relative(ROOT, outDir)}${kept.size ? `  (${kept.size} kept from an earlier run)` : ''}`);
  for (const sc of scenarios) {
    if (kept.has(sc.name)) { results.push(kept.get(sc.name)); continue; }
    const r = await runScenario(browser, base, sc);
    results.push(r);
    try { appendFileSync(log, JSON.stringify(r) + '\n'); } catch { /* disk trouble must not stop the run */ }
    console.log(`  ${r.failures.length ? 'FAIL' : 'ok  '} ${r.name.padEnd(28)} ${String(r.peakDrawCalls).padStart(4)} calls  ${r.shots.length} shot(s)  ${(r.ms / 1000).toFixed(1)}s${r.failures.length ? '\n       ' + r.failures.join('\n       ') : ''}`);
  }
  await browser.close();
  server.close();
  const gl = results.map((r) => r.final?.gl).find(Boolean) || null;
  const meta = { label: relative(ROOT, outDir).replace(/\\/g, '/'), when: new Date().toISOString(), gl };
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify({ meta, budget: BUDGET, results: results.map(({ final, telemetry, ...r }) => ({ ...r, perf: telemetry.find((t) => t.label === 'perf') || null, finalPlayer: final?.player, systems: final?.systems })) }, null, 1));
  writeIndex(results, meta);
  const failed = results.filter((r) => r.failures.length).length;
  console.log(`\nGPU: ${gl ? gl.renderer : 'unknown'}${gl?.software ? '  (software!)' : ''}`);
  console.log(`${results.length - failed}/${results.length} scenarios passed. Index: ${relative(ROOT, join(outDir, 'INDEX.md'))}`);
  process.exit(failed ? 1 : 0);
}

main().catch((err) => { console.error(err); process.exit(1); });

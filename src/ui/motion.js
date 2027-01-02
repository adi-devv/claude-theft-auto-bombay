// How the interface moves: one set of timings and curves, and the few helpers that need script.
// Things enter with a fade and a few pixels of travel and leave with a fade; only opacity and
// transforms (translate, scale) are ever animated. CSS does the work, so there are no timers and
// nothing to do in a frame where nothing changed; an animation never holds up a key. Owner: PLAY.
import { C } from './glyphs.js';

export const FAST = 120, NORM = 200, SLOW = 350; // milliseconds; the same three as the CSS variables
export const ENTER = 'cubic-bezier(.2,.8,.2,1)', LEAVE = 'cubic-bezier(.4,0,1,1)';
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

// posed: stepped by hand (?manual=1), where a picture must show the settled state and not a fade.
export const motion = { posed: false, get reduced() { return calm.matches; }, changed() {} }; // changed: the HUD's panels may have moved (hud.js)

// What the layout measures, read once after the window changes and never in a frame.
const size = { W: 960, H: 540, em: 10, stamp: 0 }; let stale = true;
window.addEventListener('resize', () => { stale = true; motion.changed(); });
export function metrics() {
  if (stale) { const r = document.getElementById('ui'); stale = false; size.stamp++; size.W = r.clientWidth; size.H = r.clientHeight; size.em = parseFloat(getComputedStyle(r).fontSize); }
  return size;
}

// Fades and moves an element in; x and y in em.
export function enter(el, x = 0, y = 0.4, ms = NORM) {
  if (motion.posed) return null;
  return el.animate(motion.reduced ? [{ opacity: 0 }, {}] : [{ opacity: 0, translate: `${x}em ${y}em` }, {}], { duration: ms, easing: ENTER });
}
// Changes what an element says: the old words out, the new ones in. Asked again on the way out, the newest wins.
const busy = new WeakMap();
export function swap(el, write, shown = true) {
  const was = busy.get(el);
  if (!shown || motion.posed) { was?.anim.cancel(); busy.delete(el); write(); return; }
  if (was?.out) { was.write = write; return; }
  was?.anim.cancel();
  const s = { write, out: true, anim: el.animate([{}, { opacity: 0 }], { duration: FAST, easing: LEAVE, fill: 'forwards' }) };
  busy.set(el, s);
  s.anim.onfinish = () => { const a = s.anim; s.out = false; s.write(); motion.changed(); s.anim = enter(el); a.cancel(); s.anim.onfinish = () => busy.delete(el); };
}
// Makes an element hold `html` by changing only what differs, so what stays can move smoothly.
export function morph(el, html) { const t = document.createElement('template'); t.innerHTML = html; sync(el, t.content); }
function sync(a, b) {
  const x = a.childNodes, y = b.childNodes;
  let same = x.length === y.length; for (let i = 0; same && i < x.length; i++) same = x[i].nodeName === y[i].nodeName;
  if (!same) { a.replaceChildren(...y); return; }
  for (let i = 0; i < x.length; i++) {
    const p = x[i], q = y[i];
    if (p.nodeType !== 1) { if (p.data !== q.data) p.data = q.data; continue; }
    for (const t of q.attributes) if (p.getAttribute(t.name) !== t.value) p.setAttribute(t.name, t.value);
    for (const t of [...p.attributes]) if (!q.hasAttribute(t.name)) p.removeAttribute(t.name);
    sync(p, q);
  }
}
// A number that runs to its new value in about a third of a second.
export function counter(write) {
  let at = null, to = 0;
  const put = (v) => { const r = Math.round(v), was = at === null ? null : Math.round(at); at = v; if (r !== was) write(r); };
  return {
    set(v, snap = false) { to = v; if (snap) { at = v; write(Math.round(v)); return; } if (at === null || motion.posed || Math.abs(to - at) < 1.01) { if (at !== to) put(to); } },
    tick(dt) { if (at === to || at === null) return; const d = to - at, n = at + d * (1 - Math.exp(-dt * 12)); put(Math.abs(to - n) < 0.6 ? to : n); },
  };
}

// Everything that is shown by the class `on`.
const SHOWN = ['.job', '.start', '.ticket', '.sub', '.prompt', '.whois', '.dial', '.plaque', '.say', '.pick', '.ptr', '.fan', '.gun', '.heat', '.xh', '.menu', '.down', '.film .say2', '.film .leave', '.film .next'];
const each = (list, end = '') => list.map((s) => s + end).join(', ');
// Rows whose highlight is a layer of its own, so that it can fade.
const ROWS = ['.menu button', '.shop li', '.pick button', '.say div', '.dial div'];

export const MOTION_CSS = `
#ui { --fast: ${FAST}ms; --norm: ${NORM}ms; --slow: ${SLOW}ms; --enter: ${ENTER}; --leave: ${LEAVE}; --go: 1; }
${each(SHOWN)} { opacity: 0; transition: opacity var(--norm) var(--leave), translate var(--norm) var(--leave), visibility var(--norm), display var(--norm); transition-behavior: allow-discrete; }
${each(SHOWN, '.on')} { opacity: 1; translate: none; transition-timing-function: var(--enter), var(--enter), linear, linear; }
@starting-style { ${each(SHOWN, '.on')} { opacity: 0; translate: 0 calc(.5em * var(--go)); } .job.on, .whois.on { translate: calc(-1em * var(--go)) 0; } .menu.on, .ptr.on, .xh.on, .down.on, .film .leave.on, .film .next.on { translate: none; } }
.xh, .xh.on, .ptr, .ptr.on { transition-duration: var(--fast); } .start.on, .ticket.on, .down, .down.on, .title, .ticket.on.out { transition-duration: var(--slow); }
.say.on.wait { opacity: 0; } .ticket.on.out { opacity: 0; transition-timing-function: var(--leave); }
#ui .menu:not(.on), #ui .menu:not(.on) *, #ui .gone, #ui .gone *, #ui .start, #ui .pick:not(.on), #ui .pick:not(.on) * { pointer-events: none !important; }

/* panels put aside for another: the same fade */
.hud { transition: opacity var(--norm), visibility var(--norm); } .hud.hush { opacity: 0; visibility: hidden; }
.menu-open .start, .menu-open .ticket, .menu-open .film { opacity: 0; }
.film { transition: opacity var(--norm), visibility 0s var(--slow); } .film.on { transition: opacity var(--norm); } .film .barT, .film .barB { transition: transform var(--slow) var(--enter); }
.yield, .bc.held > *, .aside.held > * { opacity: 0 !important; }
.mapbox, .mini, .where { transition: opacity var(--norm), visibility var(--norm); } .hud.indoors .mini, .hud.indoors .where { opacity: 0; }
.place { transition: opacity var(--norm) var(--leave), transform var(--norm) var(--leave), visibility var(--norm); transform: translateX(calc(-.6em * var(--go))); } .place.on { transform: none; transition-duration: var(--slow); transition-timing-function: var(--enter); }

/* the job panel: its ground is a layer that stretches when a line comes or goes */
.job { position: relative; isolation: isolate; background: none; border-color: transparent; } .job.on { animation: none; } .whois.on { animation: none; }
.job::before { content: ''; position: absolute; z-index: -1; inset: 0 0 0 -.28em; background: linear-gradient(90deg, ${C.ink}e6, ${C.ink}c4 70%, ${C.ink}00); border-left: .28em solid ${C.lamp}; transform-origin: 0 0; }
.hints, .hints div { transition: opacity var(--norm) var(--enter); } .hints div.bye { opacity: 0; } @starting-style { .hints { opacity: 0; } }
.toast { transition: opacity var(--norm) var(--leave); }
.bar i b, .vit b { transition: transform var(--slow) var(--enter); } .gun .rl { transition: transform 80ms linear; } .sill .a { transition: opacity var(--norm); }

/* wanted lamps: one after another, then two colours in turn; while they search the row breathes */
.heat .lp { position: relative; display: block; color: #1d1728; } .heat .lp svg { display: block; color: inherit; } .heat .lp.lit { color: ${C.hibiscus}; animation: pop var(--slow) var(--d, 0s) var(--enter) backwards; }
.heat .lp svg.blue { position: absolute; left: 0; top: 0; color: #4d8dff; opacity: 0; filter: none; } .heat .lp.lit svg.blue { animation: beacon .8s linear infinite; } .heat .lp.lit:nth-child(even) svg.blue { animation-delay: -.4s; }
.heat.cool .lamps { animation: search .7s ease-in-out infinite alternate; }
.faint { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity var(--slow), visibility var(--slow); } .faint.on { opacity: 1; visibility: inherit; } .faint i { position: absolute; inset: 0; background: radial-gradient(ellipse at center, transparent 45%, #d0202099 100%); opacity: .2; } .faint.on i { animation: throb .63s ease-in-out infinite alternate; }

/* rows: the highlight fades, the words change colour halfway through it */
${each(ROWS)} { position: relative; isolation: isolate; }
${each(ROWS, '::before')} { content: ''; position: absolute; z-index: -1; inset: 0; opacity: 0; background: ${C.lamp}; transition: opacity var(--fast) ease-out; }
.menu button { transition: color 0s 40ms, scale var(--fast) ease-out; } .menu button:active { scale: .98; } .menu button:hover::before { opacity: .14; }
.menu nav button.sel, .set .opt.sel, .title button.sel { background: none; } .menu nav button.sel::before, .set .opt.sel::before, .title button.sel::before { opacity: 1 !important; }
.shop li.sel { background: none; box-shadow: none; } .shop li::before { background: linear-gradient(90deg, ${C.lamp} .25em, #ffffff1c .25em); } .shop li.sel::before, .dial div.sel::before { opacity: 1; } .shop li { transition: opacity var(--norm); }
.pick button.at, .pick button:hover, .say div.at, .dial div.sel { background: none; } .pick button::before { background: ${C.lamp}38; } .say div::before { background: ${C.lamp}33; } .dial div::before { background: #ffffff14; } .pick button.at::before, .pick button:hover::before, .say div.at::before { opacity: 1; }

/* menus */
.menu nav, .menu .pane, .shop { transition: translate var(--norm) var(--enter); } @starting-style { .menu.on nav { translate: calc(-.7em * var(--go)) 0; } .menu.on .pane { translate: calc(.7em * var(--go)) 0; } .menu.on .shop { translate: 0 calc(.7em * var(--go)); } }
.fullmap { transform-origin: 0 0; }

.ticket, .ticket.on { animation: none; transform: rotate(-1.6deg); } .ticket.slip, .ticket.slip.on { transform: none; }
.down.on { animation: none; } .down .wash { animation: fadeIn 1.2s ease-out both; } .down .flash { position: absolute; inset: 0; background: #c0101099; opacity: 0; animation: gone 1.6s ease-out; }
@keyframes pop { from { opacity: 0; scale: .3; } 60% { opacity: 1; scale: 1.18; } }
@keyframes beacon { 0%, 42% { opacity: 0; } 50%, 92% { opacity: 1; } 100% { opacity: 0; } }
@keyframes search { from { opacity: .85; } to { opacity: .35; } }
@keyframes throb { to { opacity: .5; } }
@keyframes gone { from { opacity: 1; } to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  #ui { --go: 0; } .place { transform: none; } .film .barT, .film .barB, .bar i b, .vit b { transition-duration: 0s; } .menu button:active { scale: none; }
  .heat .lp.lit { animation-name: fadeIn; } .heat .lp.lit svg.blue { animation: none; }
  @keyframes slideR { from { opacity: 0; } } @keyframes rise { 0%, 100% { opacity: 0; } 12%, 70% { opacity: 1; } } @keyframes punch { 0%, 100% { opacity: 0; } 20%, 60% { opacity: 1; } } @keyframes stamp { from { opacity: 0; } to { opacity: .92; } }
}
#ui.posed *, #ui.posed *::before { transition: none !important; }
`;

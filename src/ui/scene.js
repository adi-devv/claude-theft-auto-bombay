// What a cutscene puts over the picture: letterbox bars, the line being spoken, the question, the
// skip prompt and fades; and the question of a conversation in play. Reads G.scenes.view. Owner: PLAY.
import { C } from './glyphs.js';
import { swap, motion } from './motion.js';

export const SCENE_CSS = `
.film { position: absolute; inset: 0; pointer-events: none; visibility: hidden; } .film.on { visibility: visible; }
.film .barT, .film .barB { position: absolute; left: 0; right: 0; height: 11.5%; background: #07050a; } .film .barT { top: 0; transform: translateY(-101%); } .film .barB { bottom: 0; transform: translateY(101%); } .film.on .barT, .film.on .barB { transform: none; }
.film .say2 { position: absolute; left: 50%; bottom: 13.5%; transform: translateX(-50%); width: max-content; max-width: min(46em, 74vw); text-align: center; font: 500 1.75em/1.3 "Segoe UI", system-ui, "Nirmala UI", sans-serif; text-shadow: 0 0 .2em ${C.ink}, 0 .06em .1em ${C.ink}, 0 0 .9em ${C.ink}; display: none; } .film .say2.on { display: block; }
.film .say2 b { display: block; font-size: .8em; font-weight: 700; margin-bottom: .05em; }
.film .leave, .film .next { display: none; } .film .leave.on, .film .next.on { display: flex; }
.film .leave { position: absolute; right: 1.8em; bottom: 0; height: 11.5%; align-items: center; gap: .5em; font-size: 1.1em; font-weight: 600; color: ${C.dim}; } .film .leave i { position: relative; display: block; width: 5.5em; height: .3em; background: #ffffff26; opacity: 0; } .film .leave.go i { opacity: 1; } .film .leave i u { position: absolute; inset: 0; background: ${C.lamp}; transform-origin: 0 50%; transform: scaleX(0); }
.film .next { position: absolute; left: 1.8em; bottom: 0; height: 11.5%; align-items: center; gap: .5em; font-size: 1.1em; font-weight: 600; color: ${C.dim}; }
.film .veil { position: absolute; inset: 0; background: #07050a; opacity: 0; } .film .veil.up { visibility: visible; }
.pick { display: none; text-align: left; background: ${C.ink}e6; border-left: .28em solid ${C.lamp}; padding: .7em .9em .8em; font-size: 1.15em; pointer-events: auto !important; } .pick.on { display: block; }
.pick h4 { margin: 0 0 .45em; font-size: 1.1em; font-weight: 600; color: ${C.lamp}; } .pick button { all: unset; box-sizing: border-box; display: flex; align-items: baseline; gap: .7em; width: 100%; cursor: pointer; padding: .32em .6em .36em .4em; font-size: 1.12em; font-weight: 600; pointer-events: auto !important; } .pick button.at, .pick button:hover { background: ${C.lamp}38; }
.aside .pick { background: linear-gradient(90deg, ${C.ink}00, ${C.ink}8c 30%); border: 0; padding: .3em .5em .4em 1.6em; font-size: 1em; max-width: 19em; } .aside .pick h4 { margin: 0 0 .15em .4em; font-size: .95em; } .aside .pick button { padding: .12em .4em; font-size: 1em; gap: 0; }
.film .pick { position: absolute; left: 50%; bottom: 14%; transform: translateX(-50%); min-width: 26em; max-width: min(44em, 80vw); font-size: 1.25em; }
.filming > .hud, .filming > .ticket, .filming > .start { opacity: 0 !important; visibility: hidden !important; }
.menu-open .film { visibility: hidden; }
`;

export function createSceneUI(G, root, foot) {
  const el = document.createElement('div'); el.className = 'film';
  el.innerHTML = '<div class="barT"></div><div class="barB"></div><div class="say2"><b></b><span></span></div><div class="next"><kbd>E</kbd> Next</div><div class="leave"><i><u></u></i><kbd>Space</kbd> <span>Hold to skip</span></div><div class="pick"></div><div class="veil"></div>';
  root.appendChild(el);
  const $ = (s) => el.querySelector(s), sub = $('.say2'), name = $('.say2 b'), line = $('.say2 span'), leave = $('.leave'), bar = $('.leave u'), step = $('.next'), menu = $('.pick'), veil = $('.veil');
  const chat = document.createElement('div'); chat.className = 'pick'; foot.appendChild(chat);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), memo = {};
  const put = (k, v, fn) => { if (memo[k] !== v) { const was = memo[k]; memo[k] = v; fn(v, was); } };
  const fill = (e, c) => { e.classList.toggle('on', !!c); if (c) e.innerHTML = `<h4>${esc(c.prompt || '')}</h4>${c.options.map((o, i) => `<button data-k="${i}"><kbd>${i + 1}</kbd><span>${esc(o.text)}</span></button>`).join('')}`; };
  for (const e of [menu, chat]) e.addEventListener('mousedown', (ev) => { const b = ev.target.closest('button'); if (b) { ev.stopPropagation(); G.scenes.choose(+b.dataset.k); } });
  return {
    el, chat,
    get on() { return !!G.scenes?.view.on; },
    update() {
      const V = G.scenes?.view; if (!V || (!V.on && !memo.on && !V.fade && !memo.fade && V.talk === memo.talk)) return;
      put('on', V.on, (on) => { el.classList.toggle('on', on); root.classList.toggle('filming', on); });
      put('sub', V.on && V.line ? `${V.who}|${V.line}` : '', (s, was) => { sub.classList.toggle('on', !!s); if (s) { const who = V.who, color = V.color, words = V.line; swap(sub, () => { name.textContent = who; name.style.color = color; line.textContent = words; }, !!was); G.voice?.say({ text: V.line, who: V.who, rank: 2, secs: 0.8 + V.line.length * 0.05 }); } else G.voice?.hush(2); });
      put('pick', V.on && V.choice ? V.choice.options : null, () => fill(menu, V.choice));
      put('sel', V.choice ? V.choice.sel : -1, (k) => menu.querySelectorAll('button').forEach((b, i) => b.classList.toggle('at', i === k)));
      put('can', V.canSkip, (c) => { leave.classList.toggle('on', !!c); }); put('step', V.on && !V.choice, (s) => { step.classList.toggle('on', !!s); });
      put('hold', V.hold.toFixed(2), (h) => { leave.classList.toggle('go', +h > 0); bar.style.transform = `scaleX(${h})`; });
      put('fade', V.fade, (f, was) => { veil.style.transition = f < was - 0.15 ? 'opacity var(--slow), visibility var(--slow)' : 'none'; veil.style.opacity = f; veil.classList.toggle('up', f > 0); }); // a fade cut short still lifts
      put('talk', V.talk, (c) => { fill(chat, c); motion.changed(); });
    },
  };
}

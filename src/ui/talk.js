import { morph, motion } from './motion.js';

// The short list of things to say while talking to somebody in the street (G.talk, src/ai/talk.js).
export function createTalkList(G, root) {
  const el = document.createElement('div'); el.className = 'say'; el.style.pointerEvents = 'none'; root.appendChild(el);
  let drawn = '';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  return {
    el,
    update(show) {
      const T = G.talk, on = show && !!T?.active, key = on ? `${T.menu}|${T.sel}|${T.busy ? 1 : 0}|${T.options.length}|${T.options[0]?.text}|${G.player.wanted}` : '';
      if (key === drawn) return;
      drawn = key; el.className = `say${on ? ' on' : ''}${on && T.busy ? ' wait' : ''}`;
      motion.changed();
      if (on) morph(el, `<h4>${esc(T.menu === 'way' ? 'Where to?' : T.name)}</h4>${T.options.map((o, i) => `<div class="${i === T.sel ? 'at' : ''}"><kbd>${i + 1}</kbd>${esc(o.text)}</div>`).join('')}`);
    },
  };
}

// The world pointer: the target's name and distance over it, or an arrow at the edge of the
// view when it is out of sight. DOM only, so it costs no draw calls. Owner: PLAY.
import * as THREE from 'three';
import { C, KIND } from './glyphs.js';
import { metrics, enter } from './motion.js';

export const metres = (d) => (d > 950 ? `${(d / 1000).toFixed(1)} km` : d > 100 ? `${Math.round(d / 10) * 10} m` : `${Math.round(d)} m`);

export function createPointer(G, root, hud = null) {
  const el = document.createElement('div');
  el.className = 'ptr';
  el.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 1.500l9 19-9-4.500-9 4.500z"/></svg><span></span>';
  root.appendChild(el);
  const arrow = el.firstChild, label = el.lastChild, v = new THREE.Vector3();
  const state = { on: false, edge: false, x: 0, y: 0, text: '' };
  // Does the tag at x, y run under anything on the HUD?
  let lw = 0, lh = 0;
  const under = (x, y, edge) => { const hw = Math.max(lw / 2, edge ? em * 1.4 : 0) + em * 0.4, y0 = edge ? y - em * 1.6 : y - lh - em * 0.4, y1 = edge ? y + em * 1.8 + lh : y + em * 0.4; return x - hw < 0 || x + hw > W || (hud?.rects || []).some((r) => x + hw > r.left && x - hw < r.right && y1 > r.top && y0 < r.bottom); };
  let shown = null, txt = '', col = '', edgeWas = null, W = 960, H = 540, em = 10, at = '', turn = '';
  const pen = document.createElement('canvas').getContext('2d'); // measures the words without asking the layout
  const put = (p) => { if (p !== at) el.style.transform = at = p; };

  const hide = () => { state.on = false; if (shown !== false) { shown = false; el.classList.remove('on'); } };
  return {
    state,
    frame() {
      const gd = G.missions?.guide, m = gd?.view.target;
      if (!m || gd.view.dist === null || G.debugCam || G.world.interiors?.inside || G.combat?.down?.kind) return hide();
      const far = gd.straight(m);
      if (far < 6) return hide();
      const M = metrics(); if (M.em !== em) lw = 0; W = M.W; H = M.H; em = M.em;
      G.camera.updateMatrixWorld(); // the camera has moved since the last picture
      v.set(m.x, (m.y ?? G.world.groundY(m.x, m.z)) + (far > 25 ? 7 : 3.6), m.z).applyMatrix4(G.camera.matrixWorldInverse);
      const behind = v.z > -0.5, vx = v.x, vz = v.z;
      let x = 0, y = 0;
      if (!behind) { v.applyMatrix4(G.camera.projectionMatrix); x = (v.x * 0.5 + 0.5) * W; y = (0.5 - v.y * 0.5) * H; }
      // Clear of the objective box, the map, the purse and the speed fan.
      const boxed = (x < em * 30 && y < em * 14) || (x < em * 24 && y > H - em * 28) || (x > W - em * 21 && (y > H - em * 21 || y < em * 13));
      const edge = behind || x < em * 5 || x > W - em * 5 || y < em * 6 || y > H - em * 11 || boxed;
      if (edge) {
        // Ahead is up, behind is down: the same sense as the minimap.
        const a = Math.atan2(vx, -vz);
        x = W / 2 + Math.sin(a) * W * 0.33; y = H * 0.47 - Math.cos(a) * H * 0.29;
        for (let k = 0.92; k > 0.5 && under(x, y, true); k -= 0.08) { x = W / 2 + Math.sin(a) * W * 0.33 * k; y = H * 0.47 - Math.cos(a) * H * 0.29 * k; } // in towards the middle, off a panel
        const r = `rotate(${a.toFixed(2)}rad)`; if (r !== turn) arrow.style.transform = turn = r;
      }
      const t = `${m.label ? `${m.label} · ` : ''}${metres(gd.view.dist)}`, c = m.color || KIND[m.kind]?.color || C.lamp;
      if (t !== txt) { label.textContent = txt = t; lw = 0; }
      if (c !== col) el.style.setProperty('--c', (col = c));
      if (edge !== edgeWas) { edgeWas = edge; el.classList.toggle('edge', edge); if (shown) enter(el, 0, 0); }
      if (!lw) { pen.font = `700 ${em * 1.12}px Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Segoe UI", system-ui, sans-serif`; lw = pen.measureText(txt).width + em * 1.35; lh = em * 2; }
      if (under(x, y, edge)) return hide(); // a tag nobody could read is not drawn
      put(`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`);
      if (shown !== true) { shown = true; el.classList.add('on'); }
      Object.assign(state, { on: true, edge, x: Math.round(x), y: Math.round(y), text: t });
    },
  };
}

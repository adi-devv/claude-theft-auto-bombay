// The world pointer: the target's name and distance over it, or an arrow at the edge of the
// view when it is out of sight. DOM only, so it costs no draw calls. Owner: PLAY.
import * as THREE from 'three';
import { C, KIND } from './glyphs.js';

export const metres = (d) => (d > 950 ? `${(d / 1000).toFixed(1)} km` : d > 100 ? `${Math.round(d / 10) * 10} m` : `${Math.round(d)} m`);

export function createPointer(G, root) {
  const el = document.createElement('div');
  el.className = 'ptr';
  el.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 1.500l9 19-9-4.500-9 4.500z"/></svg><span></span>';
  root.appendChild(el);
  const arrow = el.firstChild, label = el.lastChild, v = new THREE.Vector3();
  const state = { on: false, edge: false, x: 0, y: 0, text: '' };
  let shown = null, txt = '', col = '', edgeWas = null, W = 960, H = 540, em = 10, n = 0;

  const hide = () => { state.on = false; if (shown !== false) { shown = false; el.classList.remove('on'); } };
  return {
    state,
    frame() {
      const gd = G.missions?.guide, m = gd?.view.target;
      if (!m || gd.view.dist === null || G.debugCam || G.world.interiors?.inside || G.combat?.down?.kind) return hide();
      const far = gd.straight(m);
      if (far < 6) return hide();
      if (n++ % 60 === 0) { W = root.clientWidth; H = root.clientHeight; em = parseFloat(getComputedStyle(root).fontSize); }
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
        arrow.style.transform = `rotate(${a.toFixed(2)}rad)`;
      }
      const t = `${m.label ? `${m.label} · ` : ''}${metres(gd.view.dist)}`, c = m.color || KIND[m.kind]?.color || C.lamp;
      if (t !== txt) label.textContent = txt = t;
      if (c !== col) el.style.setProperty('--c', (col = c));
      if (edge !== edgeWas) { edgeWas = edge; el.classList.toggle('edge', edge); }
      if (shown !== true) { shown = true; el.classList.add('on'); }
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      Object.assign(state, { on: true, edge, x: Math.round(x), y: Math.round(y), text: t });
    },
  };
}

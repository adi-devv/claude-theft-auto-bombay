// Station name frames, live departure boards, and the ticket booths at stations without a hall.
// One canvas and one mesh per station: the upper half is the name, the lower half the next trains.
import * as THREE from 'three';
import { HALTS, ISLANDS, DECK, along } from './transit-halts.js';

const W = 512, H = 384;
export function createBoards(G, stations, windows) {
  const P = G.player, sets = [];
  // Quads in world space, two-sided boards as two faces. part: 0 name, 1 departures, 2 tickets.
  function mesh(list) {
    const p = [], u = [], ix = [], V = [[2 / 3, 1], [1 / 6, 2 / 3], [0, 1 / 6]];
    for (const [x, y, z, h, w, part] of list) for (const f of [0, Math.PI]) {
      const q = h + f, hh = part === 1 ? w * 0.375 : part === 0 ? w * 0.25 : w * 0.125, cx = Math.cos(q) * w / 2, cz = Math.sin(q) * w / 2, nx = Math.sin(q) * 0.05, nz = -Math.cos(q) * 0.05, b = p.length / 3, [v0, v1] = V[part];
      p.push(x + cx + nx, y - hh / 2, z + cz + nz, x - cx + nx, y - hh / 2, z - cz + nz, x - cx + nx, y + hh / 2, z - cz + nz, x + cx + nx, y + hh / 2, z + cz + nz); u.push(0, v0, 1, v0, 1, v1, 0, v1); ix.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeBoundingSphere(); return g;
  }
  for (const s of stations) {
    const r = G.world.map.RAIL.find((q) => q.name === s.line), at = (d, o, y, w, part) => { const p = along(r, d); return [p.x + Math.cos(p.h) * o, p.y + y, p.z + Math.sin(p.h) * o, p.h, w, part]; }, h = (HALTS[r.id] || []).find((q) => q.id === s.id), list = [];
    if (h) {
      const half = r.half || (r.tracks * r.gauge) / 2 + 1.6, B = half + 9.4 - 1.2, d = along(r, h.deck + DECK / 2);
      for (const e of [-1, 1]) list.push([d.x + Math.cos(d.h) * e * B, 3.1, d.z + Math.sin(d.h) * e * B, d.h + Math.PI / 2, 3.4, 0], [d.x + Math.cos(d.h) * e * (B - 4), 2.7, d.z + Math.sin(d.h) * e * (B - 4), d.h + Math.PI / 2, 2.2, 1], [s.x + e * 0.01, 1.7, s.z, d.h, 1.6, 2]);
      for (const o of ISLANDS) for (let q = h.plat + 9; q < h.to - 8; q += 48) list.push(at(q, o, 3.75, 1.7, 1), at(q + 24, o, 3.65, 1.8, 0));
    } else if (s.id === 'churchgate') { list.push([-300, 3.55, -121, 0, 3.0, 1], [-300, 3.3, -139.5, 0, 3.6, 1]); for (const o of ISLANDS) for (const q of [20, 90, 160]) list.push(at(q, o, 3.9, 1.7, 1)); } else { for (const o of [-9.2, 0, 9.2]) for (const q of [8, 95, 160]) list.push(at(q, o, 4.0, 2.0, 1)); for (const o of [-9.2, 9.2]) list.push(at(4, o, 5.2, 4.4, 0)); const w = windows.find((q) => q.id === 'cst'); list.push([w.x, 2.0, w.z, 0, 1.6, 2]); }
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    x.fillStyle = '#f2c81e'; x.fillRect(0, 0, W, 128); x.strokeStyle = x.fillStyle = '#15130f'; x.lineWidth = 5; x.strokeRect(7, 7, W - 14, 114); x.textAlign = 'center'; x.textBaseline = 'middle'; const name = s.id === 'cst' ? 'C.S.M.T.' : s.name.toUpperCase(); x.font = '800 48px "Arial Black", Arial, sans-serif'; x.fillText(name, W / 2, 46, W - 50); x.font = '700 34px "Nirmala UI", "Segoe UI", sans-serif'; x.fillText(s.local, W / 2, 95, W - 50);
    x.fillStyle = '#12355b'; x.fillRect(0, 320, W, 64); x.fillStyle = '#fff'; x.font = '700 38px "Nirmala UI", Arial, sans-serif'; x.fillText('TICKETS · तिकीट', W / 2, 353, W - 40);
    const m = new THREE.Mesh(mesh(list), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })); m.name = `station-boards-${s.id}`; m.visible = false; G.scene.add(m);
    sets.push({ s, x, tex, m, line: r.id, last: '' });
  }
  const DEST = (q) => (q.train.line === 'central' ? ['MASJID', 'BYCULLA', 'DADAR', 'KURLA', 'THANE', 'SANDHURST RD'][(q.platform - 1) % 6] : q.north ? 'CHARNI ROAD' : 'CHURCHGATE');
  function paint(q) {
    const rows = (G.trains?.due?.(q.s.id) || []).filter((d) => d.leaves > 1).slice(0, 4).map((d) => [d.platform, DEST(d), d.wait < 1 ? 'NOW' : d.wait < 60 ? `${Math.ceil(d.wait / 10) * 10} s` : `${Math.ceil(d.wait / 60)} min`]), key = JSON.stringify(rows);
    if (key === q.last) return; q.last = key; const x = q.x;
    x.fillStyle = '#0b0c0d'; x.fillRect(0, 128, W, 192); x.textBaseline = 'middle'; x.font = '700 20px Arial, sans-serif'; x.fillStyle = '#9fb4c0'; x.textAlign = 'left'; x.fillText('PF', 16, 146); x.fillText('NEXT TRAINS', 70, 146); x.textAlign = 'right'; x.fillText('DUE', W - 16, 146);
    x.font = '700 30px "Courier New", monospace'; rows.forEach((r, i) => { const y = 178 + i * 37; x.fillStyle = r[2] === 'NOW' ? '#7dff8a' : '#ffa526'; x.textAlign = 'left'; x.fillText(r[0], 18, y); x.fillText(r[1], 70, y); x.textAlign = 'right'; x.fillText(r[2], W - 16, y); });
    q.tex.needsUpdate = true;
  }
  let t = 0;
  return { sets, update(dt) { if ((t -= dt) > 0) return; t = 0.5; for (const q of sets) { q.m.visible = Math.hypot(q.s.x - P.pos.x, q.s.z - P.pos.z) < 260; if (q.m.visible) paint(q); } } };
}

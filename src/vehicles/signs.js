// Number plates, livery lettering and bus boards: one canvas atlas, drawn as one
// instanced mesh. All names and registrations are invented.
import * as THREE from 'three';

import { FAST_SIGNS } from './fast.js';
const F = Math.PI; // facing −Z
const pl = (y, zf, zr, yr = y, w = 0.46, h = 0.105) => [{ k: 'plate', x: 0, y, z: zf, ry: F, w, h, part: 1 }, { k: 'plate', x: 0, y: yr, z: zr, w, h, part: 2 }];
export const SIGNS = {
  ...FAST_SIGNS,
  taxi: [...pl(0.4, -2.137, 2.085, 0.52, 0.44, 0.1).map((s) => (s.z > 0 ? { ...s, z: 2.035, y: 0.62, part: 0 } : s)), { k: 'taxi', x: 0, y: 1.535, z: -0.295, ry: F, w: 0.38, h: 0.11, glow: 0.3 }, { k: 'taxi', x: 0, y: 1.535, z: -0.185, w: 0.38, h: 0.11, glow: 0.3 }],
  hatch: [...pl(0.36, -1.925, 1.92, 0.7).map((s) => (s.z > 0 ? { ...s, z: 1.895, part: 0 } : s))],
  sedan: [...pl(0.34, -2.275, 2.24, 0.78).map((s) => (s.z > 0 ? { ...s, z: 2.2, part: 0 } : s))],
  suv: [...pl(0.47, -2.315, 2.28, 0.92).map((s) => (s.z > 0 ? { ...s, z: 2.255, part: 0 } : s))],
  sports: [...pl(0.33, -2.205, 2.21, 0.56).map((s) => (s.z > 0 ? { ...s, z: 2.185, part: 0 } : s))],
  sedan2: [...pl(0.32, -2.53, 2.52, 0.45)],
  limo: [...pl(0.36, -2.87, 2.87, 0.53)],
  sedan3: [...pl(0.36, -2.15, 2.14, 0.7, 0.44, 0.1).map((s) => (s.z > 0 ? { ...s, z: 2.035, part: 0 } : { ...s, y: 0.43 }))],
  sports2: [...pl(0.3, -2.36, 2.33, 0.5).map((s) => (s.z > 0 ? { ...s, part: 0 } : s))],
  sports3: [...pl(0.33, -1.95, 1.93, 0.48, 0.42, 0.095).map((s) => ({ ...s, part: 0 }))],
  van: [...pl(0.41, -2.315, 2.27, 0.74).map((s) => (s.z > 0 ? { ...s, part: 0 } : s)), { k: 'vanad', x: 0.785, y: 1.42, z: 0.95, ry: F / 2, w: 2.2, h: 0.5 }, { k: 'vanad', x: -0.785, y: 1.42, z: 0.95, ry: -F / 2, w: 2.2, h: 0.5 }, { k: 'horn', x: 0, y: 0.56, z: 2.275, w: 0.9, h: 0.13 }],
  police: [{ k: 'plate', x: 0, y: 0.56, z: -2.37, ry: F, w: 0.46, h: 0.105, part: 1 }, { k: 'plate', x: -0.5, y: 0.8, z: 2.215, w: 0.36, h: 0.085 }, { k: 'police', x: 0.918, y: 1.045, z: 0.56, ry: F / 2, w: 0.5, h: 0.13 }, { k: 'police', x: -0.918, y: 1.045, z: -0.3, ry: -F / 2, w: 0.7, h: 0.13 }, { k: 'police', x: 0, y: 1.165, z: -1.62, rx: -F / 2 + 0.06, ry: F, w: 0.9, h: 0.2 }, { k: 'police', x: 0.1, y: 1.06, z: 2.445, w: 0.52, h: 0.11 }],
  auto: [{ k: 'plate', x: 0, y: 0.55, z: -1.235, ry: F, w: 0.3, h: 0.075 }, { k: 'plate', x: 0, y: 0.8, z: 1.315, w: 0.36, h: 0.085 }, { k: 'horn', x: 0, y: 1.13, z: 1.292, w: 0.78, h: 0.12 }],
  bus: [{ k: 'route', x: 0, y: 2.22, z: -4.945, ry: F, w: 1.5, h: 0.24, glow: 1.2 }, { k: 'route', x: 0.35, y: 2.22, z: 4.815, w: 1.3, h: 0.22, glow: 1.2 }, { k: 'plate', x: 0, y: 0.56, z: -4.93, ry: F, w: 0.5, h: 0.115 }, { k: 'plate', x: 0.35, y: 0.75, z: 4.82, w: 0.5, h: 0.115 },
    { k: 'busad', x: 1.262, y: 2.66, z: -0.8, ry: F / 2, w: 5.6, h: 0.36 }, { k: 'busad', x: -1.262, y: 2.66, z: -0.8, ry: -F / 2, w: 5.6, h: 0.36 }],
  scooter: [{ k: 'plate', x: 0, y: 0.555, z: 1.02, w: 0.22, h: 0.075 }],
  bike: [{ k: 'plate', x: 0, y: 0.6, z: 1.05, w: 0.22, h: 0.075, rx: -0.3 }],
};

export function buildSignAtlas(G) {
  const W = 1024, H = 1024, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), r = G.rng.stream('veh-signs');
  c.fillStyle = '#222'; c.fillRect(0, 0, W, H);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  const L = 'ABCDEFGHJKLMNPRSTUVWXYZ';
  const text = (t, x, y, w, h, bg, fg, font, border) => { c.fillStyle = bg; c.fillRect(x, y, w, h); if (border) { c.strokeStyle = border; c.lineWidth = 3; c.strokeRect(x + 3, y + 3, w - 6, h - 6); } c.fillStyle = fg; c.font = font; c.fillText(t, x + w / 2, y + h / 2 + 2, w - 14); };
  const PW = 256, PH = 56, plates = 40; // 4 columns × 10 rows; first 20 private (white), rest commercial (yellow)
  for (let i = 0; i < plates; i++) {
    const s = `MH 01 ${r.pick(L)}${r.pick(L)} ${String(r.int(1000, 9999))}`, com = i >= 20;
    text(s, (i % 4) * PW, Math.floor(i / 4) * PH, PW, PH, com ? '#f2bd1c' : '#e9e9e4', '#101010', 'bold 38px "Arial Narrow", Arial, sans-serif', '#101010');
  }
  const y0 = 10 * PH; // 560
  const cell = {};
  const put = (k, x, y, w, h, ...a) => { cell[k] = [x, y, w, h]; text(a[0], x, y, w, h, ...a.slice(1)); };
  put('taxi', 0, y0, 256, 72, 'TAXI', '#ffe27a', '#151005', 'bold 58px Arial, sans-serif', '#151005');
  put('police', 256, y0, 384, 80, 'POLICE', '#f4f5f6', '#0f2f8c', 'bold 70px Arial, sans-serif');
  put('horn', 640, y0, 384, 56, 'HORN  OK  PLEASE', '#1c1c1c', '#f6c21e', 'bold 38px Georgia, serif', '#d8341c');
  const routes = ['138  BACKBAY DEPOT', '103  COLABA BUS STN', '1 LTD  CST FORT', '111  AHILYABAI CHOWK'];
  routes.forEach((t, i) => put('route' + i, (i % 2) * 512, y0 + 84 + Math.floor(i / 2) * 72, 512, 68, t, '#0c0c0c', '#ffd23c', 'bold 46px "Arial Narrow", Arial, sans-serif'));
  const ads = [['SHAMIANA CHAI  ·  since the first monsoon', '#0d5c4a', '#ffe9b0'], ['BOMBAY DARZI  suits stitched overnight', '#f0d9a8', '#7a1420']];
  ads.forEach((a, i) => put('busad' + i, 0, y0 + 236 + i * 72, 1024, 68, a[0], a[1], a[2], 'italic bold 46px Georgia, serif'));
  const vans = [['Rafiq & Sons', '#ffffff', '#1c4f9c'], ['FORT TIFFIN CO.', '#ffffff', '#b3301c']];
  vans.forEach((a, i) => put('vanad' + i, i * 512, y0 + 384, 512, 78, a[0], '#00000000', a[2], 'bold 62px Georgia, serif'));
  // Van lettering sits on the paint: clear its background.
  for (const i of [0, 1]) { const [x, y, w, h] = cell['vanad' + i]; c.clearRect(x, y, w, h); c.fillStyle = vans[i][2]; c.font = 'bold 60px Georgia, serif'; c.fillText(vans[i][0], x + w / 2, y + h / 2, w - 20); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const rect = (x, y, w, h) => [(x + 1) / W, 1 - (y + h - 1) / H, (w - 2) / W, (h - 2) / H];
  const plateUV = Array.from({ length: plates }, (_, i) => rect((i % 4) * PW, Math.floor(i / 4) * PH, PW, PH));
  const uvs = Object.fromEntries(Object.entries(cell).map(([k, q]) => [k, rect(...q)]));
  const COM = { taxi: 1, auto: 1, bus: 1, van: 1 };
  return {
    texture: tex, count: plates,
    uv(k, v) {
      if (k === 'plate') return plateUV[(v.id * 7 % 20) + (COM[v.type] ? 20 : 0)];
      if (k === 'route') return uvs['route' + (v.id % 4)];
      if (k === 'busad' || k === 'vanad') return uvs[k + (v.id % 2)];
      return uvs[k];
    },
  };
}

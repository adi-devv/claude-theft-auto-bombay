// Facade texture arrays, signboards, street-name plates and leaves. The facade tiles themselves
// are painted in facade-tiles.js, on worker threads while the main thread lays out the city.
import * as THREE from 'three';
import { TILE as N, TILE_COUNT, paintTiles } from './facade-tiles.js';
import { SIGN_KINDS, SIGN_ROWS, SIGN_COUNT, paintSigns } from './signs.js';
export { LAYERS } from './facade-tiles.js';

// Returns the two texture arrays at once; await `ready` before the first render.
export function createFacadeTextures(noiseData) {
  const A = new Uint8Array(N * N * 4 * TILE_COUNT), B = new Uint8Array(A.length), noise = new Uint8Array(noiseData);
  const mk = (data, srgb) => {
    const x = new THREE.DataArrayTexture(data, N, N, TILE_COUNT);
    x.format = THREE.RGBAFormat; x.type = THREE.UnsignedByteType;
    x.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    x.wrapS = x.wrapT = THREE.RepeatWrapping;
    x.minFilter = THREE.LinearMipmapLinearFilter; x.magFilter = THREE.LinearFilter;
    x.generateMipmaps = true; x.anisotropy = 8;
    return x;
  };
  const facA = mk(A, true), facB = mk(B, false), put = (r) => { A.set(r.A, r.from * N * N * 4); B.set(r.B, r.from * N * N * 4); };
  const paint = (from, to) => new Promise((res) => {
    const local = () => res(put(paintTiles(noise, from, to)));
    try {
      const w = new Worker(new URL('./facade-tiles.js', import.meta.url), { type: 'module' });
      w.onmessage = (e) => { put(e.data); w.terminate(); res(); };
      w.onerror = (e) => { e.preventDefault?.(); w.terminate(); local(); };
      w.postMessage({ noise, from, to });
    } catch { local(); }
  });
  const parts = 3, cut = (i) => Math.floor((TILE_COUNT * i) / parts);
  const ready = Promise.all(Array.from({ length: parts }, (_, i) => paint(cut(i), cut(i + 1)))).then(() => { facA.needsUpdate = true; facB.needsUpdate = true; });
  return { facA, facB, ready };
}

export { SIGN_KINDS, SIGN_ROWS, SIGN_COUNT };
export function createSignAtlas() {
  const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  const local = () => { const c = document.createElement('canvas'); c.width = 2048; c.height = SIGN_ROWS * 128; paintSigns(c); t.image = c; t.needsUpdate = true; };
  try {
    const w = new Worker(new URL('./signs.js', import.meta.url), { type: 'module' });
    w.onmessage = (e) => { t.image = e.data; t.flipY = false; t.needsUpdate = true; w.terminate(); }; w.onerror = (e) => { e.preventDefault?.(); w.terminate(); local(); }; w.postMessage(0);
  } catch { local(); }
  return t;
}

// Second atlas: road-name plates, hoardings, landmark lettering, posters. 1024 × 1024.
export function createPlateAtlas(roadNames) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 2048;
  const x = c.getContext('2d'); x.fillStyle = '#222'; x.fillRect(0, 0, 1024, 2048);
  const map = new Map();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  roadNames.forEach((n, i) => { // 2 columns × 24 rows of 512×48
    const px = (i % 2) * 512, py = Math.floor(i / 2) * 48;
    x.fillStyle = '#0c2f7a'; x.fillRect(px, py, 512, 48); x.strokeStyle = '#fff'; x.lineWidth = 3; x.strokeRect(px + 4, py + 4, 504, 40);
    x.fillStyle = '#fff'; let sz = 30; do { x.font = `700 ${sz}px "Segoe UI", sans-serif`; sz--; } while (x.measureText(n).width > 480);
    x.fillText(n, px + 256, py + 26);
    map.set(n, [px / 1024, 1 - (py + 48) / 2048, 512 / 1024, 48 / 2048]);
  });
  const block = (key, py, h, draw) => { x.save(); x.beginPath(); x.rect(0, py, 1024, h); x.clip(); draw(py); x.restore(); map.set(key, [0, 1 - (py + h) / 2048, 1, h / 2048]); };
  const text = (s, font, X, Y, fill, spacing) => { x.fillStyle = fill; x.font = font; if (spacing) x.letterSpacing = spacing; x.fillText(s, X, Y); x.letterSpacing = '0px'; };
  block('EROS', 1200, 100, (y) => { x.fillStyle = '#5a0f12'; x.fillRect(0, y, 1024, 100); text('EROS', '900 86px "Arial Black", sans-serif', 512, y + 54, '#fff4d8', '90px'); });
  block('REGAL', 1300, 100, (y) => { x.fillStyle = '#10222e'; x.fillRect(0, y, 1024, 100); text('REGAL', '900 84px "Arial Black", sans-serif', 512, y + 54, '#ffd27a', '70px'); });
  block('METRO', 1400, 100, (y) => { x.fillStyle = '#6a1010'; x.fillRect(0, y, 1024, 100); text('METRO', '900 84px "Arial Black", sans-serif', 512, y + 54, '#ffe9c0', '70px'); });
  block('CHURCHGATE', 1500, 80, (y) => { x.fillStyle = '#f0ead8'; x.fillRect(0, y, 1024, 80); text('चर्चगेट  CHURCHGATE', '800 56px "Segoe UI", "Nirmala UI", sans-serif', 512, y + 43, '#b01818'); });
  block('WANKHEDE', 1580, 80, (y) => { x.fillStyle = '#0e2c58'; x.fillRect(0, y, 1024, 80); text('WANKHEDE STADIUM', '800 58px "Segoe UI", sans-serif', 512, y + 43, '#ffffff', '6px'); });
  block('AIR', 1660, 80, (y) => { x.fillStyle = '#7a1010'; x.fillRect(0, y, 1024, 80); text('SAGAR  AIRWAYS', '800 60px "Segoe UI", sans-serif', 512, y + 44, '#fff0d8'); });
  const ads = [['#f3b61f', '#7a0f0f', 'MONSOON SALE', 'ZAVERI TEXTILES • KALBADEVI'], ['#0c5a63', '#ffffff', 'TRAINS LATE?', 'CHAI IS ALWAYS ON TIME — IRANI TEA HOUSE'], ['#b4261c', '#fff2cf', 'पावसाळा', 'SAGAR SWEETS • गरम जलेबी'], ['#16203a', '#f6c453', 'RADIO KOLI 94.6', 'रात्रभर संगीत • ALL NIGHT']];
  ads.forEach((a, i) => { // four hoardings, 512×150 each
    const px = (i % 2) * 512, py = 1744 + Math.floor(i / 2) * 150;
    x.fillStyle = a[0]; x.fillRect(px, py, 512, 150);
    x.globalAlpha = 0.16; x.fillStyle = a[1]; for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(px + 430, py + 75, 20 + k * 24, 0, 7); x.lineWidth = 8; x.strokeStyle = a[1]; x.stroke(); } x.globalAlpha = 1;
    x.textAlign = 'left'; let sz = 56; do { x.font = `900 ${sz}px "Arial Black", "Nirmala UI", sans-serif`; sz--; } while (x.measureText(a[2]).width > 440);
    x.fillStyle = a[1]; x.fillText(a[2], px + 26, py + 62); sz = 26; do { x.font = `600 ${sz}px "Segoe UI", "Nirmala UI", sans-serif`; sz--; } while (x.measureText(a[3]).width > 460);
    x.fillText(a[3], px + 28, py + 114); x.textAlign = 'center';
    map.set(`ad${i}`, [px / 1024, 1 - (py + 150) / 2048, 0.5, 150 / 2048]);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return { tex: t, map };
}

// Leaf clusters and palm fronds for the instanced trees (alpha-tested). Left half leaves, right half frond.
export function createFoliageTexture(rng) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const x = c.getContext('2d', { willReadFrequently: true }); x.scale(2, 2);
  // A loose spray of separate leaves: shaded ones behind, lit ones in front, gaps at the rim.
  const lobe = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 6.283 + rng.next() * 0.5, r = 58 + rng.next() * 18; return [128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 34 + rng.next() * 12]; }); lobe.unshift([128, 128, 62]);
  for (let i = 0; i < 620; i++) {
    const t = i / 620, L = lobe[i % 10], a = rng.next() * 6.283, r = Math.sqrt(rng.next()) * L[2], px = L[0] + Math.cos(a) * r, py = L[1] + Math.sin(a) * r, h = Math.atan2(py - 128, px - 128) + (rng.next() - 0.5) * 2.0, s = 8 + rng.next() * 5, v = 44 + t * 62 + rng.next() * 30, w = rng.next() * 0.12;
    x.save(); x.translate(px, py); x.rotate(h);
    for (const [e, k] of [[-1, 0.86], [1, 1.08]]) { const q = v * k; x.fillStyle = `rgb(${q * (0.76 + w) | 0},${q * 0.96 | 0},${q * 0.46 | 0})`; x.beginPath(); x.moveTo(-s, 0); x.quadraticCurveTo(-s * 0.1, e * s * 0.72, s, 0); x.closePath(); x.fill(); }
    x.restore();
  }
  x.save(); x.translate(256, 0); // frond: midrib along x at y = 128
  for (let i = 0; i < 64; i++) {
    const u = i / 63, px = 6 + u * 244, l = 112 * Math.sin(Math.min(1, u * 1.35 + 0.12) * Math.PI) * 0.9 + 12;
    for (const s of [-1, 1]) { const v = 78 + rng.next() * 60; x.strokeStyle = `rgb(${v * 0.76 | 0},${v * 0.94 | 0},${v * 0.42 | 0})`; x.lineWidth = 3.4; x.beginPath(); x.moveTo(px, 128); x.quadraticCurveTo(px + 14, 128 + s * l * 0.5, px + 26 + rng.next() * 8, 128 + s * l); x.stroke(); }
  }
  x.strokeStyle = 'rgb(120,120,60)'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 128); x.lineTo(250, 128); x.stroke(); x.restore();
  // Bleed colour under the transparent texels so mips do not go black at the edges.
  const im = x.getImageData(0, 0, 1024, 512), d = im.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) { d[i] = 62; d[i + 1] = 78; d[i + 2] = 37; }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer), 1024, 512, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

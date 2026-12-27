// Facade texture arrays, signboards, street-name plates and leaves. The facade tiles themselves
// are painted in facade-tiles.js, on worker threads while the main thread lays out the city.
import * as THREE from 'three';
import { TILE as N, TILE_COUNT, paintTiles } from './facade-tiles.js';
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

// ---------- fictional signboards: 4 columns × 12 rows of 512×128 ----------
const SIGNS = [
  ['SHREE GANESH STORES', 'श्री गणेश स्टोअर्स'], ['Café Lalbaug', 'EST. 1931'], ['BHARAT TAILORS', 'भारत टेलर्स'], ['NEW MOONLIGHT', 'RESTAURANT & BAR'],
  ['Sagar Sweets', 'सागर मिठाई'], ['PRAKASH OPTICIANS', 'प्रकाश चष्मेवाले'], ['Rustom & Sons', 'WATCHMAKERS'], ['ANAND BHAVAN', 'आनंद भवन • शुद्ध शाकाहारी'],
  ['कोकण वडा पाव', 'KOKAN VADA PAV'], ['MEHTA ELECTRICALS', 'मेहता इलेक्ट्रिकल्स'], ['Irani Tea House', 'चाय • बन मस्का'], ['STAR MEDICAL', 'स्टार मेडिकल  24 HRS'],
  ['LAXMI JEWELLERS', 'लक्ष्मी ज्वेलर्स'], ['The Harbour Bookshop', 'NEW & SECOND HAND'], ['ROYAL SHOES', 'रॉयल शूज़'], ['Zaveri Textiles', 'साड़ी • SAREES • SUITINGS'],
  ['HOTEL SEA BREEZE', 'हॉटेल सी ब्रीझ'], ['पुष्पा बुक डेपो', 'PUSHPA BOOK DEPOT'], ['Causeway Curios', 'ANTIQUES • BRASS • LAMPS'], ['DELUXE HAIR SALON', 'डिलक्स सलून'],
  ['SURYA TRAVELS', 'सूर्या ट्रॅव्हल्स'], ['Apna Kirana', 'अपना किराना'], ['BOMBAY FANS & LIGHTS', 'पंखे • बत्ती'], ['Fernandes Bakery', 'BREAD • CAKES • PAV'],
  ['मराठा खानावळ', 'MARATHA KHANAVAL'], ['CITY CAMERA HOUSE', 'सिटी कॅमेरा'], ['Juice Junction', 'ताज़ा रस'], ['PATIL & CO.', 'SHIPPING AGENTS'],
  ['GULMOHAR LODGE', 'गुलमोहर लॉज'], ['Noor Perfumes', 'नूर इत्र'], ['DINSHAW CHAMBERS', 'दिनशॉ चेंबर्स'], ['PAN SHOP', 'पान • बीड़ी • ठंडा'],
  ['KALPANA SAREES', 'कल्पना साडी सेंटर'], ['MODERN SUITINGS', 'सूटिंग • शर्टिंग'], ['Lucky Cut Pieces', 'लकी कट पीस'], ['STUDENT BOOK STALL', 'स्टुडंट बुक स्टॉल'],
  ['FORT STATIONERY MART', 'कागद • पेन • वह्या'], ['Metro Footwear', 'मेट्रो फुटवेअर'], ['HANDLOOM HOUSE', 'हातमाग'], ['JANATA DRY FRUITS', 'जनता ड्रायफ्रूट्स'],
  ['NATIONAL WATCH CO.', 'नॅशनल वॉच कं.'], ['DESAI CHEMISTS', 'देसाई केमिस्ट'], ['Britto Music House', 'GUITARS • RECORDS'], ['EVEREST LUGGAGE', 'बॅग • सूटकेस'],
  ['वडा पाव', 'VADA PAV ₹20'], ['SAGAR MAHAL', 'MARINE DRIVE'], ['BAY VIEW COURT', '1937'], ['FIROZE MANSION', '1939'],
];
// Which boards belong over which window: keys are the shop layers of facade-tiles.js.
export const SIGN_KINDS = { shop: [0, 21, 31, 39], shopb: [2, 15, 32, 33, 34, 38], shopc: [1, 3, 4, 7, 8, 10, 23, 24, 26], shopd: [5, 6, 11, 12, 29, 40, 41], shope: [13, 17, 35, 36], shopf: [9, 14, 18, 22, 25, 37, 42, 43], door: [16, 20, 27, 28, 30], vadapav: [44], deco: [45, 46, 47] };
export const SIGN_ROWS = 12;
const PAL = [['#7a1414', '#ffe9b0'], ['#12355b', '#ffffff'], ['#f2c230', '#8a1010'], ['#0d4a35', '#f7edc8'], ['#f4efe2', '#a01818'], ['#1a1a1c', '#ffcf4a'], ['#c33d12', '#fff3d6'], ['#e9e4d2', '#143a6b'], ['#5a1d57', '#ffe6f0'], ['#0b6a74', '#ffffff']];
export function createSignAtlas() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = SIGN_ROWS * 128;
  const x = c.getContext('2d');
  SIGNS.forEach((s, i) => {
    const cx = (i % 4) * 512, cy = Math.floor(i / 4) * 128, [bg, fg] = i === 44 ? ['#d8371a', '#fff2c4'] : i > 44 ? ['#efe4c8', '#6a3422'] : PAL[(i * 7 + 3) % PAL.length];
    const g = x.createLinearGradient(0, cy, 0, cy + 128); g.addColorStop(0, bg); g.addColorStop(1, bg);
    x.fillStyle = g; x.fillRect(cx, cy, 512, 128);
    x.strokeStyle = fg; x.globalAlpha = 0.75; x.lineWidth = 4; x.strokeRect(cx + 9, cy + 9, 494, 110); x.globalAlpha = 1;
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    const f = i % 3 === 1 ? 'Georgia, serif' : i % 3 === 2 ? '"Trebuchet MS", "Nirmala UI", sans-serif' : '"Arial Black", "Nirmala UI", sans-serif';
    let sz = i === 44 ? 80 : 54; do { x.font = `700 ${sz}px ${f}`; sz -= 2; } while (x.measureText(s[0]).width > 460 && sz > 18);
    x.fillText(s[0], cx + 256, cy + 50);
    sz = 32; do { x.font = `600 ${sz}px "Nirmala UI", "Mangal", "Segoe UI", sans-serif`; sz -= 2; } while (x.measureText(s[1]).width > 440 && sz > 12);
    x.fillText(s[1], cx + 256, cy + 96);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}
export const SIGN_COUNT = SIGNS.length;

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
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 512, 256);
  // Sprigs thrown out from a dark heart: the outline breaks into twigs with sky between them.
  const leafAt = (px, py, a, s, v) => { x.fillStyle = `rgb(${v * 0.66 | 0},${v | 0},${v * 0.32 | 0})`; x.save(); x.translate(px, py); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(s * 0.5, -s * 0.36, s, 0); x.quadraticCurveTo(s * 0.5, s * 0.36, 0, 0); x.fill(); x.restore(); };
  for (let i = 0; i < 90; i++) { const a = rng.next() * 6.283, r = Math.sqrt(rng.next()) * 58; leafAt(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, rng.next() * 6.283, 17 + rng.next() * 10, 48 + rng.next() * 34); }
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * 6.283 + rng.next() * 0.3, r0 = 14 + rng.next() * 34, len = 44 + rng.next() * 32, bend = (rng.next() - 0.5) * 1.1; let px = 128 + Math.cos(a) * r0, py = 128 + Math.sin(a) * r0, h = a;
    for (let k = 0; k < 8; k++) { const st = len / 8, v = 66 + k * 8 + rng.next() * 34, s = 21 - k * 1.1; px += Math.cos(h) * st; py += Math.sin(h) * st; h += bend / 8; if (Math.hypot(px - 128, py - 128) > 108) break; leafAt(px, py, h + 0.85, s, v); leafAt(px, py, h - 0.85, s, v - 8); if (k === 7) leafAt(px, py, h, s, v + 10); }
  }
  x.save(); x.translate(256, 0); // frond: midrib along x at y = 128
  for (let i = 0; i < 64; i++) {
    const u = i / 63, px = 6 + u * 244, l = 112 * Math.sin(Math.min(1, u * 1.35 + 0.12) * Math.PI) * 0.9 + 12;
    for (const s of [-1, 1]) { const v = 78 + rng.next() * 60; x.strokeStyle = `rgb(${v * 0.68 | 0},${v | 0},${v * 0.36 | 0})`; x.lineWidth = 4.2; x.beginPath(); x.moveTo(px, 128); x.quadraticCurveTo(px + 14, 128 + s * l * 0.5, px + 26 + rng.next() * 8, 128 + s * l); x.stroke(); }
  }
  x.strokeStyle = 'rgb(120,120,60)'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 128); x.lineTo(250, 128); x.stroke(); x.restore();
  // Bleed colour under the transparent texels so mips do not go black at the edges.
  const im = x.getImageData(0, 0, 512, 256), d = im.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) { d[i] = 58; d[i + 1] = 92; d[i + 2] = 34; }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer.slice(0)), 512, 256, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

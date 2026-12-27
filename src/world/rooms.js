// The rooms themselves. Each: id, name, kind, door (look from x, z along a bearing to find the
// front wall; spread = metres to search sideways), size [w, d, h], light, and build().
import * as THREE from 'three';
import { Room, signSheet, board } from './room-kit.js';

const PI = Math.PI, SANS = 'Arial, sans-serif', BOLD = 'bold Georgia, serif';
export const range = (n) => Array.from({ length: n }, (_, i) => i);
export const mulberry = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// A pair of doors in a frame with a lit fanlight, added to the building's own wall.
export const doorway = (wood, stone, w = 1.0) => (g) => {
  g.mat('plain', stone).box(-w - 0.32, 0, -0.34, -w, 3.1, 0.1, 2).box(w, 0, -0.34, w + 0.32, 3.1, 0.1, 2).box(-w - 0.42, 3.1, -0.42, w + 0.42, 3.42, 0.1, 2);
  g.mat('plain', wood); for (const s of [-1, 1]) { const a = Math.min(0, s * w), b = Math.max(0, s * w); g.box(a + 0.02, 0.02, -0.2, b - 0.02, 2.35, 0.1, 2); g.mat('panel', '#ffd9a0', { lit: 1 }).box(a + 0.2, 1.1, -0.225, b - 0.2, 2.1, -0.2, 1); g.mat('plain', wood); }
  g.mat('panel', '#ffe2b0', { lit: 1 }).box(-w, 2.45, -0.16, w, 3.05, 0.1, 1);
};

// Skirting, dado, cornice and ceiling of a plain box room.
export function shell(k, [w, d, h], { floor, floorCol, wall, ceil, dado, dadoH = 1.3 }) {
  const x = w / 2, z = d / 2;
  k.at().mat(floor, floorCol).quad([-x, 0, z], [x, 0, z], [x, 0, -z], [-x, 0, -z]); k.mat('plaster', ceil).quad([-x, h, -z], [x, h, -z], [x, h, z], [-x, h, z]);
  const side = (hd, wd, off) => { const s = Math.sin(hd), c = -Math.cos(hd); k.at(-s * off, 0, -c * off, hd); // stand at the wall, facing in
    k.mat('plaster', wall).panel(0, 0, 0, wd, h, 0); if (dado) { k.mat('wood', dado, hd).box(0, 0, -0.03, wd, dadoH, 0.06, 'uf'); k.box(0, dadoH, -0.06, wd, 0.07, 0.12, 'f'); for (let i = 0; i <= wd / 0.9; i++) k.box(-wd / 2 + i * 0.9, 0.16, -0.07, 0.08, dadoH - 0.16, 0.03, 'uft'); k.box(0, 0, -0.06, wd, 0.16, 0.12, 'uf'); }
    k.mat('plain', ceil).box(0, h - 0.16, -0.08, wd, 0.16, 0.16, 'ft').box(0, h - 0.26, -0.04, wd, 0.1, 0.08, 'ft'); };
  side(0, w, z); side(PI, w, z); side(PI / 2, d, x); side(-PI / 2, d, x); k.at();
}

// ---------------------------------------------------------------- Irani café
const CAFE = [13, 15, 4.8];
function chair(k, x, z, h) { // bentwood: round cane seat, steam-bent back in one loop
  k.at(x, 0, z, h).mat('wood', '#4a2412', 3).lathe(0, 0.42, 0, [[0.19, 0], [0.215, 0.015], [0.215, 0.04], [0.19, 0.05]], 14); k.mat('cloth', '#c79a55').lathe(0, 0.465, 0, [[0.19, 0], [0, 0.004]], 14); k.mat('wood', '#4a2412', 3);
  for (const s of [-1, 1]) k.tube([[s * 0.13, 0.43, -0.13], [s * 0.17, 0, -0.19]], 0.016, 5);
  k.tube([[-0.2, 0, 0.21], [-0.17, 0.44, 0.15], [-0.18, 0.72, 0.21], [-0.12, 0.88, 0.245], [0, 0.93, 0.255], [0.12, 0.88, 0.245], [0.18, 0.72, 0.21], [0.17, 0.44, 0.15], [0.2, 0, 0.21]], 0.016, 6);
  k.tube([[-0.1, 0.46, 0.17], [-0.1, 0.68, 0.2], [0, 0.78, 0.225], [0.1, 0.68, 0.2], [0.1, 0.46, 0.17]], 0.011, 5); k.tube(range(9).map((i) => [Math.sin(i * PI / 4) * 0.155, 0.2, Math.cos(i * PI / 4) * 0.155]), 0.009, 5);
}
function table(k, x, z, r) {
  k.at(x, 0, z).mat('marble', '#e6e2da').lathe(0, 0.72, 0, [[0.36, 0], [0.4, 0.01], [0.4, 0.03], [0.385, 0.035], [0, 0.035]], 26); k.mat('metal', '#5b5148').lathe(0, 0, 0, [[0.24, 0], [0.22, 0.03], [0.07, 0.09], [0.035, 0.2], [0.035, 0.6], [0.09, 0.7], [0.2, 0.72]], 14);
  const cup = (a, d) => { const u = Math.sin(a) * d, v = Math.cos(a) * d; k.mat('glass', '#f1ede2').lathe(u, 0.756, v, [[0, 0], [0.05, 0.002], [0.066, 0.014]], 12); if (r() < 0.5) k.mat('glass', '#f4f1ea').lathe(u, 0.76, v, [[0.022, 0], [0.034, 0.02], [0.037, 0.05]], 10); else k.mat('glass', '#b9793f').lathe(u, 0.76, v, [[0.02, 0], [0.028, 0.075]], 9); k.mat('plain', '#7a451f').lathe(u, 0.8, v, [[0.035, 0], [0, 0.001]], 10); };
  for (const i of range(4)) if (r() < 0.6) cup(i * PI / 2 + 0.3, 0.24);
  k.mat('metal', '#c9c9c4').lathe(0.02, 0.755, 0.03, [[0.03, 0], [0.03, 0.09], [0.012, 0.1], [0, 0.1]], 9); if (r() < 0.6) { k.mat('glass', '#f3efe6').lathe(-0.12, 0.756, 0.1, [[0, 0], [0.075, 0.003], [0.095, 0.016]], 14); k.mat('cloth', '#c98a43').lathe(-0.12, 0.765, 0.1, [[0.055, 0], [0.05, 0.035], [0.02, 0.05], [0, 0.052]], 10); }
  k.solid(0, 0, 0.62, 0.62, 0.76);
}
export function frame(k, uv, w, h, x, y, z, hd, col = '#3a1f10', glow = 0) { // picture on a wall, facing hd
  k.at(x, y, z, hd).mat('wood', col, 5).box(0, 0, -0.02, w + 0.12, h + 0.12, 0.04, 'f'); k.mat('sign', '#fff', glow).panel(0, 0.06, -0.045, w, h, 0, uv);
}
function jar(k, x, y, z, s, fill, lid = '#b01f1a') { k.mat('cloth', fill).lathe(x, y + 0.01, z, [[s * 0.82, 0], [s * 0.86, s * 1.5]], 12); k.mat('glass', '#aebfb6').lathe(x, y, z, [[s * 0.95, 0], [s, 0.02]], 14).lathe(x, y + s * 1.52, z, [[s * 0.92, 0], [s, s * 0.25], [s * 0.96, s * 0.6], [s * 0.66, s * 0.78]], 14); k.mat('metal', lid).lathe(x, y + s * 2.3, z, [[s * 0.72, 0], [s * 0.72, s * 0.3], [0, s * 0.36]], 14); }
export const portrait = (bg, coat, hat) => (x, w, h) => { const g = x.createRadialGradient(w / 2, h * 0.4, 5, w / 2, h / 2, h * 0.7); g.addColorStop(0, bg); g.addColorStop(1, '#1d140c'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = coat; x.beginPath(); x.ellipse(w / 2, h * 1.02, w * 0.4, h * 0.36, 0, 0, 7); x.fill(); x.fillStyle = '#e8e0cf'; x.fillRect(w * 0.44, h * 0.62, w * 0.12, h * 0.14); x.fillStyle = '#b98a62'; x.beginPath(); x.ellipse(w / 2, h * 0.44, w * 0.15, h * 0.17, 0, 0, 7); x.fill(); x.fillStyle = '#4b3d32'; x.beginPath(); x.ellipse(w / 2, h * 0.51, w * 0.09, h * 0.035, 0, 0, 7); x.fill(); x.fillStyle = hat; x.beginPath(); x.moveTo(w * 0.35, h * 0.35); x.lineTo(w * 0.38, h * 0.18); x.lineTo(w * 0.62, h * 0.18); x.lineTo(w * 0.65, h * 0.35); x.fill(); x.fillStyle = '#2c211a'; for (const s of [-1, 1]) { x.beginPath(); x.arc(w * (0.5 + s * 0.055), h * 0.42, w * 0.014, 0, 7); x.fill(); } };
const clock = (x, w, h) => { x.fillStyle = '#efe6cf'; x.fillRect(0, 0, w, h); x.strokeStyle = x.fillStyle = '#1c1510'; x.lineWidth = w * 0.02; for (let i = 0; i < 12; i++) { const a = i * PI / 6; x.beginPath(); x.moveTo(w / 2 + Math.sin(a) * w * 0.4, h / 2 - Math.cos(a) * h * 0.4); x.lineTo(w / 2 + Math.sin(a) * w * 0.34, h / 2 - Math.cos(a) * h * 0.34); x.stroke(); } x.lineWidth = w * 0.03; x.beginPath(); x.moveTo(w / 2 - w * 0.2, h / 2 - h * 0.12); x.lineTo(w / 2, h / 2); x.lineTo(w / 2 + w * 0.05, h / 2 - h * 0.3); x.stroke(); };

function cafe(m) {
  const k = new Room(), r = mulberry(11), [W, D, H] = CAFE, X = W / 2, Z = D / 2, deep = '#5a2c16';
  const S = signSheet(1024, [
    ['menu', 400, 512, board('#17120d', '#f0e4c4', [['Bill of Fare', 0.085, 'italic bold Georgia, serif'], ['Irani chai|₹25', 0.055], ['Paani kum chai|₹30', 0.055], ['Bun maska|₹40', 0.055], ['Brun maska, jam|₹50', 0.055], ['Kheema pao|₹140', 0.055], ['Akuri on toast|₹110', 0.055], ['Mutton patti|₹60', 0.055], ['Berry pulao (Sundays)|₹260', 0.055], ['Caramel custard|₹70', 0.055], ['Raspberry soda|₹45', 0.055]])],
    ['rules', 300, 400, board('#efe2bd', '#7b1a12', [['PLEASE NOTE', 0.085, BOLD], ['No credit, however old the friend', 0.05], ['No combing of hair at the mirrors', 0.05], ['Umbrellas stay by the door', 0.05], ['One chai, one hour', 0.05], ['Match result not to be', 0.05], ['argued with the cashier', 0.05], ['By order, the Management', 0.045, 'italic Georgia, serif']])],
    ['old', 220, 280, portrait('#8b7350', '#2a2622', '#1a1512')], ['name', 760, 110, board('#5b120d', '#f2cf72', [['CAFÉ DARYUSH', 0.5, BOLD], ['BAKERS & CONFECTIONERS · ESTD. 1923', 0.16, SANS]])], ['lady', 220, 280, portrait('#8a7f63', '#6d2740', '#d8cbb0')], ['clock', 200, 200, clock],
    ['soda', 260, 200, board('#0f4a3c', '#f6e9c8', [['Drink', 0.12, 'italic Georgia, serif'], ['RASPBERRY', 0.2, BOLD], ['the pink one', 0.1, 'italic Georgia, serif']])], ['open', 260, 120, board('#f2e7c9', '#18382f', [['BAKERY', 0.34, BOLD], ['hot brun at 6 and 4', 0.17, 'italic Georgia, serif']])], ['cash', 200, 120, board('#f2e7c9', '#7b1a12', [['CASHIER', 0.36, BOLD]])],
  ]); m.uniforms.uSign.value = S.tex; const uv = S.uv;
  shell(k, CAFE, { floor: 'checker', floorCol: '#d9cfb8', wall: '#d9c48e', ceil: '#e8e0c8', dado: deep, dadoH: 1.35 });
  // Beams across the ceiling, and two cast-iron columns.
  k.at().mat('wood', '#5d3a22', 2); for (const z of [-4.5, -1.5, 1.5, 4.5]) k.box(0, H - 0.3, z, W, 0.3, 0.22, 'lrt');
  for (const [x, z] of [[-2.4, -1.5], [-2.4, 4.6]]) { k.at(x, 0, z).mat('metal', '#3f6a58').lathe(0, 0, 0, [[0.2, 0], [0.2, 0.12], [0.13, 0.2], [0.09, 0.5], [0.08, 3.9], [0.12, 4.0], [0.1, 4.1], [0.24, 4.42], [0.24, 4.5]], 14); k.solid(0, 0, 0.3, 0.3, H); }
  // Door wall: a pair of glazed doors between two shop windows.
  const win = (x, z, w, y, h, hd, bars) => { k.at(x, 0, z, hd).mat('window', '#fff8ea').panel(0, y, -0.05, w, h, 0); k.mat('wood', deep, 4); k.box(0, y - 0.08, -0.07, w + 0.2, 0.08, 0.14, 'f').box(0, y + h, -0.07, w + 0.2, 0.1, 0.14, 'f'); for (let i = 0; i <= bars; i++) k.box(-w / 2 + (w * i) / bars, y, -0.07, 0.07, h, 0.08, 'ftu'); k.box(0, y + h * 0.72, -0.07, w, 0.06, 0.08, 'f'); };
  win(-4, Z, 3.6, 1.0, 2.4, 0, 4); win(4, Z, 3.6, 1.0, 2.4, 0, 4); win(0, Z, 1.9, 2.55, 0.85, 0, 2); win(-0.48, Z - 0.03, 0.6, 1.1, 1.25, 0, 1); win(0.48, Z - 0.03, 0.6, 1.1, 1.25, 0, 1);
  k.at(0, 0, Z, 0).mat('wood', '#6b3519', 7); for (const s of [-1, 1]) k.box(s * 0.48, 0.02, -0.05, 0.93, 1.04, 0.1, 'uf').box(s * 0.98, 0, -0.08, 0.12, 2.5, 0.16, 'uf').box(s * 0.12, 1.05, -0.06, 0.12, 1.35, 0.1, 'uf').box(s * 0.86, 1.05, -0.06, 0.12, 1.35, 0.1, 'uf'); k.mat('metal', '#d8b25a'); for (const s of [-1, 1]) k.tube([[s * 0.12, 1.0, -0.12], [s * 0.12, 1.4, -0.12]], 0.018);
  // Bevelled mirrors down both long walls, with portraits and notices between them.
  for (const s of [-1, 1]) for (const z of [-4.6, -0.6, 3.4]) { if (s < 0 && z < 0) continue; k.at(s * X, 0, z, -s * PI / 2).mat('wood', '#4a2412', 6).box(0, 1.55, -0.03, 2.3, 1.95, 0.06, 'f').box(0, 3.5, -0.05, 2.5, 0.12, 0.1, 'f'); k.mat('mirror').panel(0, 1.65, -0.065, 2.1, 1.75, 0, [0, 0, 1, 1]); }
  frame(k, uv.old, 0.62, 0.8, X, 1.95, -2.6, -PI / 2); frame(k, uv.lady, 0.62, 0.8, X, 1.95, 1.4, -PI / 2); frame(k, uv.rules, 0.75, 1.0, X, 1.75, 5.7, -PI / 2, '#241509'); frame(k, uv.soda, 0.8, 0.62, -X, 1.9, 5.6, PI / 2, '#caa24c'); frame(k, uv.open, 0.9, 0.42, -X, 2.1, 1.3, PI / 2);
  // Counter along the west wall: marble top, glazed front with bakes, jars, till, samovar.
  const cx = -4.35, cz = -2.6, cl = 6.4;
  k.at(cx, 0, cz, 0).mat('wood', '#6b3519', 1).box(0, 0, 0, 0.7, 0.42, cl).box(-0.32, 0.42, 0, 0.06, 0.55, cl); k.mat('marble', '#e9e4da').box(0, 0.97, 0, 0.84, 0.05, cl + 0.14, ''); k.mat('plain', '#e8cf9a').box(0, 0.42, 0, 0.58, 0.02, cl - 0.1);
  k.mat('wood', '#4a2412', 2); for (const i of range(6)) k.box(0.33, 0.42, -cl / 2 + 0.03 + (i * (cl - 0.06)) / 5, 0.05, 0.55, 0.06); k.box(0.33, 0.42, 0, 0.05, 0.04, cl);
  const bakes = ['#c98a43', '#e0b45c', '#8a4b22', '#d99a4e', '#f0d9a8']; for (const i of range(34)) { const z = -cl / 2 + 0.25 + i * 0.178, f = bakes[(i / 7) | 0]; k.mat('cloth', f).lathe(0.17, 0.45, z, [[0.075, 0], [0.085, 0.03], [0.05, 0.075], [0, 0.085]], 9); if (i % 2) k.lathe(-0.02, 0.45, z, [[0.075, 0], [0.085, 0.03], [0.05, 0.075], [0, 0.085]], 9); k.lathe(0.08, 0.53, z + 0.07, [[0.07, 0], [0.08, 0.03], [0, 0.08]], 8); }
  for (const i of range(9)) jar(k, 0.08 + (i % 2) * 0.05, 1.02, -cl / 2 + 0.35 + i * 0.36, 0.13, ['#d9a35a', '#a8622c', '#f0dfb6', '#c4453a', '#7b4a26'][i % 5], ['#b01f1a', '#1f5a46', '#caa24c'][i % 3]);
  k.mat('metal', '#d9a441').lathe(-0.05, 1.02, 0.55, [[0.13, 0], [0.13, 0.04], [0.07, 0.1], [0.17, 0.22], [0.2, 0.42], [0.17, 0.6], [0.08, 0.68], [0.08, 0.74], [0.03, 0.8], [0, 0.82]], 18); k.tube([[0.14, 1.28, 0.55], [0.26, 1.28, 0.55], [0.28, 1.22, 0.55]], 0.018);
  k.mat('metal', '#8a7a55').box(-0.05, 1.02, 2.3, 0.42, 0.2, 0.44).box(-0.14, 1.22, 2.3, 0.22, 0.26, 0.42); k.mat('sign', '#fff', 0.15).panel(0.02, 1.52, 2.3, 0.4, 0.24, PI / 2, uv.cash); k.mat('glass', '#f3efe6'); for (const i of range(5)) k.lathe(0, 1.02 + i * 0.025, 1.35, [[0.05, 0], [0.09, 0.02]], 14); for (const i of range(6)) k.lathe(0.22 - (i % 2) * 0.1, 1.02, 1.62 + i * 0.06, [[0.022, 0], [0.036, 0.055]], 9);
  k.solid(0, 0, 0.84, cl + 0.14, 1.05); k.solid(-1.1, -cl / 2 + 0.05, 1.5, 0.1, 1.05);
  // Shelves behind it, up to a carved top with the café's name.
  k.at(-X, 0, cz, PI / 2).mat('wood', '#4a2412', 8).box(0, 0, -0.2, cl, 0.95, 0.4, 'uf'); for (const y of [1.35, 1.8, 2.25, 2.7]) k.box(0, y, -0.15, cl, 0.04, 0.3, 'f'); for (const i of range(6)) k.box(-cl / 2 + (i * cl) / 5, 0.95, -0.16, 0.06, 2.1, 0.32, 'uf'); k.mat('mirror').panel(0, 0.97, -0.012, cl, 1.75, 0, [0, 0, 1, 1]); k.mat('wood', '#4a2412', 8).box(0, 3.02, -0.2, cl + 0.2, 0.12, 0.42, 'f'); k.mat('sign', '#fff', 0.22).panel(0, 3.18, -0.12, 4.6, 0.66, 0, uv.name);
  for (const y of [0.95, 1.39, 1.84, 2.29]) for (let u = -cl / 2 + 0.2; u < cl / 2 - 0.1; u += 0.17 + r() * 0.12) { const t = r(); if (t < 0.35) jar(k, u, y, -0.17, 0.075, bakes[(r() * 5) | 0], r() < 0.5 ? '#b01f1a' : '#caa24c'); else if (t < 0.8) { k.mat('glass', ['#7d1430', '#1f5a34', '#b5672a', '#d8c9a0', '#3b2a5a'][(r() * 5) | 0]).lathe(u, y, -0.17, [[0.036, 0], [0.038, 0.18], [0.014, 0.24], [0.014, 0.29], [0, 0.295]], 9); } else { k.mat('cloth', ['#b3372b', '#e0b13c', '#2f6a57'][(r() * 3) | 0]).box(u, y, -0.17, 0.13, 0.2, 0.12); } }
  k.solid(0, -0.2, cl, 0.4, H);
  frame(k, uv.menu, 1.25, 1.6, -3.4, 1.55, -Z, PI, '#241509', 0.12); frame(k, uv.clock, 0.62, 0.62, 0.2, 3.0, -Z, PI); k.at(2.6, 0, -Z, PI).mat('wood', '#6b3519', 7).box(0, 0, -0.05, 1.1, 2.3, 0.1, 'uf'); k.mat('wood', '#4a2412', 6).box(0, 2.3, -0.07, 1.4, 0.14, 0.14, 'f').box(-0.62, 0, -0.07, 0.14, 2.3, 0.14, 'uf').box(0.62, 0, -0.07, 0.14, 2.3, 0.14, 'uf'); k.mat('window', '#ffcf8a').panel(0, 1.35, -0.105, 0.6, 0.7, 0);
  // Tables: four chairs each. Some stay free for the player.
  const T = [[1.1, 3.4], [4.4, 3.4], [1.1, 0.2], [4.4, 0.2], [1.1, -3.1], [4.4, -3.1], [-4.7, 4.0], [3.6, -5.9]];
  T.forEach(([x, z], i) => { table(k, x, z, r); for (const j of range(4)) { const a = j * PI / 2 + PI / 4 + (r() - 0.5) * 0.25, d = 0.72, px = x + Math.sin(a) * d, pz = z - Math.cos(a) * d, free = i === 0 || j === (i & 3); chair(k, px, pz, a + PI); if (free) { k.at(px, 0, pz, a + PI / 2).solid(0, 0, 0.36, 0.36, 0.46, { tag: 'bench' }); } else { k.solid(0, 0, 0.36, 0.36, 0.46, { tag: 'chair' }); k.seats.push({ x: +px.toFixed(3), y: 0.46, z: +pz.toFixed(3), heading: +(a + PI).toFixed(3) }); } } });
  // Hat stand, umbrellas, globe lamps on brass rods.
  k.at(1.9, 0, Z - 0.6).mat('wood', '#4a2412', 3).tube([[0, 0, 0], [0, 1.8, 0]], 0.028); for (const i of range(5)) { const a = i * 1.257; k.tube([[0, 1.6, 0], [Math.sin(a) * 0.16, 1.62, Math.cos(a) * 0.16], [Math.sin(a) * 0.2, 1.76, Math.cos(a) * 0.2]], 0.014, 5); k.tube([[0, 0.25, 0], [Math.sin(a) * 0.24, 0, Math.cos(a) * 0.24]], 0.018, 5); } k.mat('cloth', '#15161c').lathe(0.16, 0.05, 0.1, [[0.01, 0], [0.05, 0.5], [0.02, 0.72], [0.012, 0.9]], 8); k.solid(0, 0, 0.3, 0.3, 1.8);
  for (const [x, , z] of LAMPS) { k.at(x, 0, z).mat('metal', '#d8b25a').tube([[0, H, 0], [0, 3.62, 0]], 0.014).lathe(0, 3.52, 0, [[0.09, 0], [0.05, 0.08], [0.02, 0.14]], 12); k.mat('lamp', '#ffd59a').lathe(0, 3.2, 0, [[0, 0], [0.1, 0.02], [0.17, 0.1], [0.18, 0.18], [0.14, 0.28], [0.08, 0.33]], 18); }
  // Ceiling fans, turning.
  const f = new Room(); f.mat('metal', '#7a6a4a').lathe(0, 0, 0, [[0.02, -0.06], [0.12, 0], [0.12, 0.1], [0.03, 0.14], [0.018, 0.5]], 12); for (const i of range(3)) { f.at(0, 0, 0, (i * PI * 2) / 3); f.mat('metal', '#7a6a4a').box(0, 0.04, -0.2, 0.05, 0.015, 0.3, ''); f.mat('wood', '#7a4a26', 2).quad([-0.05, 0.03, -0.3], [0.07, 0.06, -0.3], [0.09, 0.06, -0.95], [-0.07, 0.03, -0.95]).quad([0.07, 0.06, -0.3], [-0.05, 0.03, -0.3], [-0.07, 0.03, -0.95], [0.09, 0.06, -0.95]); }
  const fans = new THREE.InstancedMesh(f.build(), m, 4), M4 = new THREE.Matrix4(), at = [[2, 3.95, 1.9], [2, 3.95, -4.2], [-3, 3.95, 4.6], [-3, 3.95, -1]]; fans.frustumCulled = false;
  const tick = (t) => { at.forEach((p, i) => { M4.makeRotationY(-t * (5 + i * 0.6)); M4.setPosition(...p); fans.setMatrixAt(i, M4); }); fans.instanceMatrix.needsUpdate = true; }; tick(0);
  return { kit: k, extra: [fans], tick };
}
const LAMPS = [[-2.9, 3.35, 3], [2, 3.35, 4.4], [2, 3.35, -0.2], [-2.9, 3.35, -3], [2, 3.35, -4.8]];

export const CAFE_ROOM =
  {
    id: 'cafe', name: 'Café Daryush', kind: 'cafe', door: [60, -128, 115, 24], front: doorway('#5b2a14', '#d8c79c'), size: CAFE, entry: [-0.9, 2.9], counter: [-3.4, -1.2], build: cafe,
    light: { ambient: '#ffe6c0', level: 0.30, wall: '#c9a866', low: '#6a3820', lamps: LAMPS.map(([x, y, z]) => [x, y, z, '#ffc27a', 0.75, 0.16]), windows: [[-4, 2.2, 7.4, 1.5], [4, 2.2, 7.4, 1.5]], people: { up: '#ffe2ba', down: '#8f6a48', key: '#ffd3a0', fill: 1.1, power: 0.9 } },
  };

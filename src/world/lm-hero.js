// Round 2 landmark builders: these replace the round 1 versions of the same id. Same local space
// as landmarks.js (+X right, facade faces −Z, y = 0 at footpath level).
import { tube, figure, horse } from './lm-sculpt.js';

const TAU = Math.PI * 2;
export const H = {};

// ---------- Gateway of India ----------
H.gateway = (g, k, l, box) => {
  const C = '#ffd287', T = '#ffe2a6', D = '#f0bd70', J = '#e8bc76', Z = 11.5;
  g.flood(0.4, 6);
  const band = (x0, x1, y, z, h = 0.45, d = 0.3) => g.box(x0, y, z - d, x1, y + h, z + 0.1, 5, { back: false, bottom: true });
  for (const turn of [0, Math.PI]) {
    g.push(0, 0, 0, turn);
    // Great arch: outer frame and two stepped orders.
    g.mat('plain', C).archPanel(-8.4, 8.4, 0, 21.5, 11.4, 9.8, 0.76, -Z, 1.0, 5, 12);
    g.mat('plain', T).archPanel(-7.2, 7.2, 0, 20.5, 10.4, 9.8, 0.76, -Z + 1.0, 0.7, 5, 12);
    g.mat('plain', D).archPanel(-6.6, 6.6, 0, 20.0, 9.4, 9.8, 0.76, -Z + 1.7, 1.6, 5, 12);
    g.mat('plain', T); for (const y of [2.2, 9.4]) for (const s of [-1, 1]) band(s < 0 ? -8.4 : 5.8, s < 0 ? -5.8 : 8.4, y, -Z);
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? -22 : 8.4, x1 = s < 0 ? -8.4 : 22, m = (x0 + x1) / 2, z = -Z + 1.2;
      g.mat('plain', C).archPanel(x0, x1, 0, 15, 6.6, 6.2, 0.72, z, 1.1, 5, 9);
      g.mat('plain', T).archPanel(x0 + 1.6, x1 - 1.6, 0, 14.2, 5.7, 6.2, 0.72, z + 1.1, 1.4, 5, 9);
      g.mat('plain', T); band(x0, x1, 11.7, z); band(x0, x1, 14.1, z, 0.35); band(x0, m - 3.6, 2.2, z); band(m + 3.6, x1, 2.2, z);
      g.mat('jali', J).wall(x1 - 1.6, z - 0.08, x0 + 1.6, z - 0.08, 12.4, 13.9, 6, 1);
      g.mat('plain', D); for (const x of [x0 + 0.5, m - 4.5, m + 4.5, x1 - 0.5]) g.box(x - 0.35, 0, z - 0.3, x + 0.35, 11.7, z, 5, { back: false });
    }
    g.mat('plain', T); band(-7, 7, 18.7, -Z); band(-7, 7, 20.6, -Z);
    g.mat('jali', J).wall(6.6, -Z - 0.08, -6.6, -Z - 0.08, 19.2, 20.55, 11, 1);
    g.mat('plain', T); for (let x = -7.8; x < 8; x += 1.2) g.box(x - 0.22, 21.0, -Z - 0.75, x + 0.22, 21.6, -Z, 2, { bottom: true, back: false });
    g.pop();
  }
  for (const s of [-1, 1]) { // end walls, each with its own arch
    g.push(s * 22, 0, 0, s < 0 ? -Math.PI / 2 : Math.PI / 2);
    g.mat('plain', C).archPanel(-10.3, 10.3, 0, 15, 7.6, 6.8, 0.74, 0, 2.4, 5, 9);
    g.mat('plain', T); band(-10.3, 10.3, 11.7, 0); band(-10.3, 10.3, 14.1, 0, 0.35); g.mat('jali', J).wall(8, -0.08, -8, -0.08, 12.4, 13.9, 9, 1);
    g.pop();
    g.mat('plain', C).wall(s * 8.4, s < 0 ? -Z : Z, s * 8.4, s < 0 ? Z : -Z, 14, 21.5, 5, 1.6);
    g.mat('plain', D); g.ceil(s < 0 ? -22 : 8.4, -Z + 1.2, s < 0 ? -8.4 : 22, Z - 1.2, 13.9);
  }
  g.mat('plain', D); g.ceil(-8.4, -Z + 1, 8.4, Z - 1, 20.4);
  k.cornice(-22, -Z + 1.2, 22, Z - 1.2, 15, 0.7, 0.9, T); k.cornice(-8.4, -Z, 8.4, Z, 21.6, 0.7, 1.05, T);
  // Merloned parapets.
  g.mat('plain', T);
  const merlons = (x0, x1, y, z, h) => { g.box(x0, y, z - 0.18, x1, y + h * 0.5, z + 0.18, 4); const n = Math.round((x1 - x0) / 1.25); for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) * (x1 - x0)) / n; g.box(x - 0.38, y + h * 0.5, z - 0.16, x + 0.38, y + h, z + 0.16, 4); } };
  for (const s of [-1, 1]) {
    merlons(-22.4, -10.8, 15.7, s * (Z - 0.7), 1.2); merlons(10.8, 22.4, 15.7, s * (Z - 0.7), 1.2); merlons(-7.6, 7.6, 22.3, s * (Z + 0.6), 1.3);
    g.push(s * 22.4, 0, 0, Math.PI / 2); merlons(-Z + 0.8, Z - 0.8, 15.7, 0, 1.2); g.pop(); g.push(s * 8.9, 0, 0, Math.PI / 2); merlons(-Z + 1.6, Z - 1.6, 22.3, 0, 1.3); g.pop();
  }
  // Central dome on a low sixteen-sided drum.
  g.mat('jali', '#e6c88c').prism(0, 0, 7.3, 22.3, 25.0, 16, 1, 1, 0); g.mat('plain', T).lathe(0, 0, [[7.3, 24.8], [8.0, 24.9], [8.0, 25.3], [7.0, 25.5]], 32, 12);
  g.mat('smooth', '#f1d9a6').dome(0, 0, 7.0, 25.4, { squash: 0.74, bulge: 0.03, seg: 32, ribs: 16, rows: 9, finial: 2.6 });
  // Four turrets with open kiosks: the outline everybody knows.
  for (const x of [-9.6, 9.6]) for (const z of [-Z - 0.3, Z + 0.3]) {
    g.mat('plain', C).prism(x, z, 2.05, 0, 22.4, 8, 0.4, 5);
    g.mat('plain', T); for (const [y, r, h] of [[0, 2.45, 1.6], [5.6, 2.3, 0.4], [10.6, 2.3, 0.4], [15.2, 2.45, 0.6], [19.2, 2.3, 0.4], [22.2, 2.7, 0.5]]) g.prism(x, z, r, y, y + h, 8, 0.5, 0.2);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; g.mat('jali', J).push(x + Math.sin(a) * 1.92, 0, z - Math.cos(a) * 1.92, a).wall(0.5, 0, -0.5, 0, 11.6, 14.6, 1, 3).pop(); g.mat('plain', T).cyl(x + Math.sin(a) * 1.75, z + Math.cos(a) * 1.75, 0.2, 22.7, 26, 6, 1, false); }
    g.mat('plain', T).lathe(x, z, [[0.2, 25.85], [2.75, 25.95], [2.8, 26.25], [1.9, 26.6]], 16, 6);
    g.mat('smooth', '#f1d9a6').dome(x, z, 1.95, 26.5, { squash: 1.12, bulge: 0.12, seg: 16, ribs: 8, rows: 8, finial: 2 });
  }
  g.flood(0.3, 6); g.mat('steps', '#d9d0bd').box(-25, -0.1, -15, 25, 0.16, 15, 3);
  for (const x of [-20.6, -9.4, 9.4, 20.6]) for (const z of [-9.4, 9.4]) box(x, z, Math.abs(x) > 12 ? 1.7 : 2.8, 2.4, 26);
};

// ---------- Flora Fountain and the Hutatma Chowk memorial ----------
H.flora_fountain = (g, k, l, box) => {
  const W = '#f7f1e2', P = '#e6dfce';
  g.flood(0.24, 1);
  g.mat('plain', P); g.prism(0, 0, 9.0, 0, 0.3, 16, 1, 0.1); g.prism(0, 0, 8.2, 0.3, 0.6, 16, 1, 0.1);
  g.mat('plain', W).lathe(0, 0, [[6.6, 0.6], [6.75, 0.9], [6.5, 1.35], [6.95, 1.55], [6.95, 1.75], [6.35, 1.75], [6.3, 1.2]], 40, 16);
  g.mat('smooth', '#4f8a92').lathe(0, 0, [[6.35, 1.45], [0, 1.47]], 32, 6);
  for (let t = 0; t < 4; t++) {
    // Cruciform pier with an arched niche on every face.
    g.push(0, 0, 0, (t * Math.PI) / 2);
    g.mat('plain', W).archPanel(-1.35, 1.35, 1.2, 5.0, 1.5, 3.0, 0.5, -2.1, 0.55, 3, 6); g.mat('plain', '#a59d8a').wall(0.9, -1.5, -0.9, -1.5, 1.2, 4.6, 1, 1);
    g.mat('plain', W); g.wall(-1.35, -2.1, -1.35, -1.2, 1.2, 5, 0.3, 1); g.wall(1.35, -1.2, 1.35, -2.1, 1.2, 5, 0.3, 1); for (const s of [-1, 1]) g.cbox(s * 1.18, 1.2, -2.2, 0.32, 3.8, 0.3, 2);
    g.box(-1.6, 4.95, -2.45, 1.6, 5.3, 0, 3, { back: false, bottom: true }); g.gable(-1.5, -2.35, 1.5, 0, 5.3, 0.8, 'z', 3, true);
    // Shell bowl spilling into the basin, fed by a mask.
    g.lathe(0, -3.5, [[0.55, 1.2], [0.3, 1.5], [0.32, 1.9], [1.15, 2.35], [1.2, 2.5], [0.95, 2.42], [0, 2.35]], 16, 5); g.lathe(0, -2.15, [[0.05, 2.8], [0.3, 2.95], [0.3, 3.2], [0, 3.35]], 8, 2);
    // Corner figure on its own projecting pedestal, and a dolphin below.
    g.push(0, 0, 0, Math.PI / 4);
    g.mat('plain', W).box(-0.75, 1.2, -3.35, 0.75, 2.7, -1.2, 3); g.box(-0.9, 2.7, -3.5, 0.9, 2.92, -1.2, 3, { bottom: true }); g.box(-0.45, 2.9, -2.1, 0.45, 5.0, -1.2, 3);
    figure(g, 0, 2.92, -2.75, 2.5, 0, { raise: t % 2, col: W });
    g.mat('smooth', W); tube(g, [[0, 1.55, -4.7, 0.05], [0, 1.65, -4.55, 0.26], [0, 1.85, -4.2, 0.33], [0, 2.25, -3.85, 0.22], [0, 2.75, -3.85, 0.1], [0, 2.95, -4.05, 0.2], [0, 3.05, -4.15, 0.02]], 8);
    g.pop(); g.pop();
  }
  g.mat('plain', W).floor(-1.6, -1.6, 1.6, 1.6, 5.32);
  // Upper stage: scrolled stem, broad scalloped bowl, small bowl, drum, and Flora.
  g.mat('smooth', W).lathe(0, 0, [[1.5, 5.3], [1.45, 5.7], [0.95, 6.0], [0.7, 6.6], [0.85, 7.0], [1.5, 7.3], [2.45, 7.7], [2.6, 7.95], [2.5, 8.05], [0.9, 7.85]], 28, 10);
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; g.lathe(Math.sin(a) * 2.42, Math.cos(a) * 2.42, [[0.05, 7.5], [0.32, 7.75], [0.3, 8.05], [0, 8.12]], 7, 2); }
  g.lathe(0, 0, [[0.85, 7.85], [0.55, 8.2], [0.5, 8.8], [0.8, 9.05], [1.05, 9.2], [1.0, 9.35], [0.7, 9.4], [0.66, 9.8], [0.85, 9.9], [0.85, 10.05], [0, 10.05]], 18, 8);
  figure(g, 0, 10.05, 0, 3.6, 0.5, { raise: 1, col: '#fffaf0', seg: 12 });
  g.mat('panel', '#8fa6aa', { lit: 0.3 }); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.push(Math.sin(a) * 2.6, 1.5, Math.cos(a) * 2.6, -a).quad([-0.09, 0, 0.35], [0.09, 0, 0.35], [0.05, 6.3, 0], [-0.05, 6.3, 0]).pop(); }
  // Hutatma Chowk memorial: a farmer and a worker carrying one torch.
  g.flood(0.55, 1).push(0, 0, 11.3, Math.PI);
  g.mat('smooth', '#5a5450').box(-1.5, 0, -0.9, 1.5, 0.35, 0.9, 3).box(-1.1, 0.35, -0.65, 1.1, 1.9, 0.65, 3);
  figure(g, -0.42, 1.9, 0, 2.5, 0.25, { robe: false, raise: 1, col: '#4a3a2a' }); figure(g, 0.5, 1.9, 0.05, 2.5, -0.2, { robe: false, col: '#4a3a2a' });
  g.mat('smooth', '#4a3a2a').cbox(-0.05, 4.3, -0.15, 0.09, 0.9, 0.09, 1); g.mat('panel', '#ff8a2a', { lit: 1 }).dome(-0.05, -0.15, 0.17, 5.15, { squash: 2.4, seg: 8, rows: 4, ribs: 2 });
  g.pop(); g.flood(0);
  box(0, 0, 7, 7, 3.2, 0, true); box(0, 11.3, 1.5, 0.9, 4.4);
};

// The Kala Ghoda: a riderless black horse on a tall stone plinth.
export function blackHorse(g, colliders, x, z, heading) {
  heading += 1.3; g.at(x, 0.14, z, heading).flood(0.4, 1); // turned to show its profile to the junction
  g.mat('steps', '#d8d0c0').box(-2.7, 0, -3.6, 2.7, 0.22, 3.6, 3); g.mat('plain', '#e8dfca').box(-2.2, 0.22, -3.1, 2.2, 0.6, 3.1, 3).box(-1.5, 0.6, -2.4, 1.5, 3.3, 2.4, 4).box(-1.75, 3.3, -2.65, 1.75, 3.6, 2.65, 4, { bottom: true });
  g.mat('smooth', '#5b4a2c').box(-0.9, 1.4, -2.46, 0.9, 2.5, -2.4, 2);
  g.flood(1, 7).push(0, 3.6, 0).mat('smooth', '#2b2a31'); horse(g, 1.7); g.pop(); g.flood(0);
  colliders.addBox(x, z, 2.2, 3.1, heading, { y1: 3.6, tag: 'statue' });
}

// ---------- Churchgate Station ----------
H.churchgate = (g, k, l, box) => {
  const C = '#efe9da', R = '#a3231b', a = l.rng;
  g.flood(0.26, 1);
  // Glazed concourse under the long flat canopy.
  g.mat('curtain', '#d5e0e2', { lit: 0.95, seed: 4 }).wall(31, -4.5, -31, -4.5, 0, 6.4, 12, 1); g.mat('plain', C); g.wall(-31, -6, -31, 14, 0, 7); g.wall(31, 14, 31, -6, 0, 7); g.wall(-31, 14, 31, 14, 0, 7); g.floor(-31, -6, 31, 14, 7);
  g.mat('plain', '#fbf6e8').box(-35, 5.6, -15, 35, 6.5, -4.4, 5, { bottom: true }); g.mat('plain', R).box(-35.1, 6.5, -15.1, 35.1, 7.0, -14.5, 5).box(-35.1, 5.35, -15.1, 35.1, 5.6, -14.8, 5, { bottom: true });
  g.mat('panel', '#fff0d0', { lit: 1 }); for (let x = -30; x <= 30; x += 6) g.box(x - 2, 5.5, -11, x + 2, 5.6, -10.3, 1, { top: false, bottom: true });
  g.mat('smooth', '#b4b8ba'); for (let x = -30; x <= 30; x += 10) for (const e of [-1, 1]) tube(g, [[x, 0, -12.6, 0.3], [x + e * 1.9, 5.6, -12.6, 0.2]], 8);
  // Railway office slab: egg-crate sun-breakers.
  k.mass(-20, -1, 14, 13, 7, 31, 'grid', C, { bw: 3.4, fh: 4, lit: 0.6, seed: 5 });
  g.mat('plain', '#fffaf0'); for (let i = 0; i <= 10; i++) { const x = -20 + i * 3.4; g.box(x - 0.16, 7, -1.9, x + 0.16, 31, -1, 4, { back: false }); } for (let y = 7; y <= 31; y += 4) g.box(-20.2, y - 0.15, -2.0, 14.2, y + 0.15, -1, 4, { back: false, bottom: true });
  g.box(-21, 31, -2.4, 15, 32.2, 13.6, 5, { bottom: true });
  // Blank stair tower carrying the mosaic mural.
  g.mat('plain', C).box(14, 0, -3, 30, 36, 13, 5).box(13.6, 36, -3.4, 30.4, 37, 13.4, 5, { bottom: true });
  const pal = ['#d8432f', '#f0a02c', '#2f7fa8', '#38a088', '#f2d15a', '#7a4a9c', '#e8743c', '#2a4f7c'], nx = 6, ny = 11, sx = 14 / nx, sy = 25 / ny, mz = -3.06;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const x = 15 + i * sx, y = 9 + j * sy, bl = [x, y, mz], br = [x + sx, y, mz], tl = [x, y + sy, mz], tr = [x + sx, y + sy, mz];
    g.mat('smooth', a.pick(pal)); if (a.chance(0.5)) { g.tri(br, bl, tl); g.mat('smooth', a.pick(pal)); g.tri(br, tl, tr); } else { g.tri(br, bl, tr); g.mat('smooth', a.pick(pal)); g.tri(bl, tl, tr); }
  }
  g.mat('smooth', '#17161a'); // the round spectacles, drawn over the mosaic
  for (const cx of [18.7, 25.3]) for (let i = 0; i < 20; i++) { const p = (r, t) => [cx - Math.sin(t) * r, 23 + Math.cos(t) * r, -3.12], u = (i / 20) * TAU, v = ((i + 1) / 20) * TAU; g.quad(p(2.28, v), p(2.28, u), p(2.7, u), p(2.7, v)); g.quad(p(2.28, u), p(2.28, v), p(2.7, v), p(2.7, u)); }
  g.box(21.3, 23.3, -3.14, 22.7, 23.7, -3.05, 2);
  g.mat('plain', C).box(-29.6, 7, -5, -22.4, 15.2, -2, 4); g.mat('plain', R).box(-29.8, 15.2, -5.3, -22.2, 15.8, -1.8, 4); k.clock(-26, 11.3, -5.2, 3); k.flag(-3, 5, 32, 9);
  l.signs.push({ key: 'CHURCHGATE', x: 0, y: 8.8, z: -14.4, w: 32, h: 3.0 }); g.mat('metal', '#8d9294'); for (const x of [-14, -5, 5, 14]) g.cbox(x, 7, -14, 0.25, 3.2, 0.25, 2);
  g.flood(0); box(0, 4.7, 31, 9.3, 14); for (let x = -30; x <= 30; x += 10) box(x, -12.6, 0.5, 0.4, 5);
};

// ---------- Regal Cinema ----------
H.regal_cinema = (g, k, l, box) => {
  const C = '#f6e8c6', W = '#fffaf0', R = '#b03a2a', T = '#2f6b74', X = 13, F = -10;
  const STEP = [[8.4, 19.2, 1.2], [6.8, 21.6, 0.6], [5.2, 24.0, 0], [3.4, 26.2, -0.5]];
  g.flood(0.36, 1);
  k.mass(-X, F + 2, X, 14, 4.8, 17, 'deco', C, { bw: 4.3, fh: 4.1, lit: 0.45, seed: 14 });
  g.mat('curtain', '#d8e2e0', { lit: 1, seed: 9 }).wall(X, F + 2, -X, F + 2, 0, 4.8, 8, 1); g.mat('plain', C); g.wall(-X, F + 2, -X, 14, 0, 4.8); g.wall(X, 14, X, F + 2, 0, 4.8); g.wall(-X, 14, X, 14, 0, 4.8);
  // Speed bands wrapping the wings and their round corners.
  for (let y = 5.2; y < 17; y += 2.05) g.mat('plain', y < 6 ? R : W).box(-X - 0.25, y, F + 1.6, X + 0.25, y + 0.35, 14.2, 5, { back: false, bottom: true });
  for (const s of [-1, 1]) { g.mat('deco', C, { lit: 0.5, seed: 5 }).lathe(s * (X - 2.6), F + 2.4, [[3, 4.8], [3, 17]], 20, 5, 0, TAU, 3); for (const y of [4.8, 8.9, 13, 17]) g.mat('plain', y === 17 ? R : W).lathe(s * (X - 2.6), F + 2.4, [[3, y], [3.5, y], [3.5, y + 0.45], [2.9, y + 0.45]], 20, 5); }
  // Stepped centrepiece with tall fluted lights.
  for (const [w, h, d] of STEP) { g.mat('plain', C).box(-w, 4.8, F + d, w, h, 4, 5); g.mat('plain', W).box(-w - 0.15, h, F + d - 0.15, w + 0.15, h + 0.35, 4.1, 5, { bottom: true }); }
  for (let i = -2; i <= 2; i++) g.mat('curtain', '#cfe0dc', { lit: 1, seed: 7 }).wall(i * 1.3 + 0.42, F - 0.56, i * 1.3 - 0.42, F - 0.56, 8, 20.6, 1, 6);
  g.mat('plain', R); for (let i = 0; i < 6; i++) { const x = -3.25 + i * 1.3; g.box(x - 0.17, 7.4, F - 1.2, x + 0.17, 22 + (2.5 - Math.abs(i - 2.5)) * 1.3, F - 0.4, 5); }
  // Marquee with running lights; the name on a roof frame.
  g.mat('plain', W).box(-9, 4.6, F - 4, 9, 6.3, F + 2.2, 4, { bottom: true }); g.mat('panel', '#ffd89a', { lit: 1 }).box(-8.8, 4.52, F - 3.8, 8.8, 4.6, F + 1.8, 1, { top: false, bottom: true }); for (let x = -8.6; x < 8.8; x += 0.72) { g.cbox(x, 4.72, F - 4.06, 0.18, 0.14, 0.1, 1); g.cbox(x, 6.1, F - 4.06, 0.18, 0.14, 0.1, 1); }
  g.mat('metal', '#777c7e'); for (const x of [-5, 0, 5]) g.cbox(x, 26.4, F + 1, 0.2, 4.2, 0.2, 2); g.mat('plain', T).box(-7.2, 27.3, F + 0.6, 7.2, 30.4, F + 0.9, 4, { bottom: true });
  l.signs.push({ key: 'REGAL', x: 0, y: 5.45, z: F - 4.2, w: 10, h: 1.2 }, { key: 'REGAL', x: 0, y: 28.85, z: F + 0.5, w: 14, h: 2.9 });
  g.mat('panel', '#ff8a4a', { lit: 1 }); for (const s of [-1, 1]) g.box(s * 3.45 - 0.06, 8, F - 0.62, s * 3.45 + 0.06, 26, F - 0.5, 1);
  g.flood(0); box(0, 2, X, 12, 17); box(0, F + 0.8, 8.4, 1.6, 24);
};

// Wellington Fountain, the domed stone well-house in the middle of Regal circle.
export function wellington(g) {
  const S = '#ead7ab', T = '#fff2d2'; g.flood(0.3, 1);
  g.mat('steps', '#ddd3bf'); g.prism(0, 0, 7.2, 0, 0.3, 8, 2, 0.1); g.prism(0, 0, 6.5, 0.3, 0.6, 8, 2, 0.1);
  g.mat('plain', S).lathe(0, 0, [[5.6, 0.6], [5.8, 1.2], [5.7, 1.5], [5.2, 1.5], [5.1, 1.0]], 24, 12); g.mat('smooth', '#4f8a92').lathe(0, 0, [[5.2, 1.25], [0, 1.27]], 24, 5);
  g.mat('plain', S).prism(0, 0, 3.0, 0.8, 2.6, 8, 1, 0.5); g.mat('plain', T).prism(0, 0, 3.3, 2.6, 2.95, 8, 1, 0.1); g.mat('plain', S).prism(0, 0, 2.5, 2.95, 7.6, 8, 0.6, 1.2);
  for (let i = 0; i < 8; i++) {
    g.push(0, 0, 0, (i / 8) * TAU);
    g.mat('plain', T).archPanel(-0.8, 0.8, 3, 6.6, 1.05, 4.9, 0.7, -2.62, 0.25, 3, 5); g.mat('smooth', i % 2 ? '#6d5f48' : '#8c7a58').wall(0.6, -2.38, -0.6, -2.38, 3, 6.3, 1, 1); g.mat('plain', T).gable(-0.95, -2.7, 0.95, -2.1, 6.6, 1.0, 'z', 3, true);
    g.push(0, 0, 0, Math.PI / 8); g.mat('plain', S).box(-0.28, 0.9, -3.35, 0.28, 5.6, -2.3, 3); g.mat('plain', T).spire(0, -2.95, 0.42, 5.6, 2.4, 4, Math.PI / 4); g.pop(); g.pop();
  }
  g.mat('plain', T).lathe(0, 0, [[2.4, 7.4], [3.05, 7.6], [3.05, 8.0], [2.4, 8.1]], 24, 8); g.mat('smooth', '#f0deb4').dome(0, 0, 2.45, 8.05, { squash: 1.05, bulge: 0.04, seg: 24, ribs: 8, rows: 8 });
  g.mat('plain', T).prism(0, 0, 0.55, 10.5, 11.5, 8, 0.4, 0.3); g.dome(0, 0, 0.65, 11.5, { squash: 1.1, seg: 10, ribs: 6, rows: 4, finial: 1.3 }); g.flood(0);
}

// ---------- University: convocation hall and library ----------
H.university = (g, k, l, box) => {
  const S = '#e3c98f', T = '#f7e6bb'; g.flood(0.42, 6);
  // Library range beside the tower, with its open spiral-stair turrets.
  k.mass(-2, -12, 40, 8, 0, 16, 'verandah', S, { bw: 4.2, fh: 5.3, lit: 0.5, seed: 2, roof: null }); k.arches(-1, 39, 0, 5.2, 9, -12.9, { layer: 'plain', col: S, depth: 0.8, k: 0.85 });
  for (const y of [5.2, 10.6, 15.8]) k.cornice(-2, -12, 40, 8, y, 0.4, 0.5, T); g.mat('tiles', '#cf9a84').hip(-2, -12, 40, 8, 16.2, 7, 6, 3, 0.5);
  for (const x of [-2, 40]) { g.mat('verandah', S, { lit: 0.6 }).prism(x, -12, 2.6, 0, 22, 8, 0.6, 5); g.mat('plain', T); for (let y = 4.4; y < 23; y += 4.4) g.prism(x, -12, 2.95, y - 0.3, y, 8, 0.5, 0.1); g.spire(x, -12, 2.9, 22, 10, 8); }
  // Convocation hall: steep nave, rose wheel, buttresses, pierced stair towers.
  const x0 = -40, x1 = -13, cx = -26.5, Y = 18;
  k.mass(x0, -13, x1, 13, 0, 19, 'gothic', S, { bw: 4.5, fh: 9.5, lit: 0.6, seed: 8, roof: null, front: false }); g.mat('plain', S).wall(x1, -13, x0, -13, 0, 19, 6, 4);
  g.mat('tiles', '#cf9a84').gable(x0 - 0.4, -12.6, x1 + 0.4, 13, 19, 19, 'z', 3, false, 0.5); g.mat('plain', S).gableEnds(x0, -13, x1, 13, 19, 19, 'z');
  g.mat('plain', T); for (const s of [-1, 1]) tube(g, [[cx + s * 14, 18.6, -13.2, 0.35], [cx, 38.3, -13.2, 0.35]], 6); k.pinnacle(cx, -13, 37.6, 5, T, 0.9);
  g.mat('rose', '#fff0cc', { lit: 1, seed: 5 }).wall(cx + 6.2, -13.12, cx - 6.2, -13.12, Y - 6.2, Y + 6.2, 1, 1);
  g.mat('plain', T); // deep moulded ring that also masks the corners of the traceried panel
  for (let i = 0; i < 32; i++) {
    const u = (i / 32) * TAU, v = ((i + 1) / 32) * TAU, p = (r, t, z) => [cx - Math.sin(t) * r, Y + Math.cos(t) * r, z];
    g.quad(p(6.0, v, -13.7), p(6.0, u, -13.7), p(6.9, u, -13.7), p(6.9, v, -13.7)); g.quad(p(6.9, u, -13), p(6.9, v, -13), p(6.9, v, -13.7), p(6.9, u, -13.7)); g.quad(p(6.0, v, -13), p(6.0, u, -13), p(6.0, u, -13.7), p(6.0, v, -13.7));
    const e = (t) => { const c = Math.max(Math.abs(Math.sin(t)), Math.abs(Math.cos(t))); return Math.max(6.9, 6.35 / c); }; g.quad(p(6.7, v, -13.2), p(6.7, u, -13.2), p(e(u), u, -13.2), p(e(v), v, -13.2));
  }
  k.arches(cx - 9, cx + 9, 0, 8.6, 3, -15.4, { layer: 'plain', col: S, depth: 0.9, k: 0.85, back: 1.4 }); g.mat('plain', T).box(cx - 9.3, 8.6, -15.7, cx + 9.3, 9.3, -13, 4, { back: false, bottom: true }); for (let i = 0; i < 4; i++) k.pinnacle(cx - 9 + i * 6, -15.2, 9.3, 3.2, T, 0.7);
  for (const x of [x0, x1]) { g.mat('verandah', S, { lit: 0.55, seed: 3 }).prism(x, -13, 2.5, 0, 28, 8, 0.6, 6); g.mat('plain', T); for (const y of [9, 18.6, 27.8]) g.prism(x, -13, 2.95, y, y + 0.5, 8, 0.5, 0.1); g.spire(x, -13, 2.8, 28.2, 11, 8); }
  for (let z = -6; z < 13; z += 6) for (const x of [x0 - 0.6, x1 + 0.6]) { g.mat('plain', T).cbox(x, 0, z, 1.8, 18, 1.3, 3); k.pinnacle(x, z, 18, 5, T, 1); }
  g.flood(0); box(19, -2, 21, 10, 20); box(-26.5, 0, 13.5, 13, 26);
};

// ---------- Wankhede ----------
H.wankhede = (g, k, l, box) => {
  const n = 40, R0 = 34, R1 = 57, C = '#e4e0d6'; g.flood(0.35, 7);
  const P = (r, a) => [Math.sin(a) * r, Math.cos(a) * r * 0.94];
  const ring = (ra, ya, rb, yb, layer, col, o, bays = 1, floors = 1, flip = false) => { g.mat(layer, col, o); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, p = P(ra, a), q = P(ra, b), s = P(rb, b), t = P(rb, a); if (flip) g.quad([q[0], ya, q[1]], [p[0], ya, p[1]], [t[0], yb, t[1]], [s[0], yb, s[1]], i * bays, 0, (i + 1) * bays, floors); else g.quad([p[0], ya, p[1]], [q[0], ya, q[1]], [s[0], yb, s[1]], [t[0], yb, t[1]], i * bays, 0, (i + 1) * bays, floors); } };
  // Raked concrete frame: open concourses between raking ribs.
  ring(R1 - 2, 0, R1 - 2, 6, 'roller', '#c4bdae', { lit: 0 }, 2, 1); ring(R1 - 3, 6, R1 - 3, 21, 'void', '#ffffff');
  for (const [y, r] of [[6, R1], [11, R1 + 0.6], [16, R1 + 1.2]]) { ring(r, y, r, y + 1.7, 'plain', C, {}, 1, 0.4); ring(R1 - 3, y, r, y, 'plain', '#a8a294', {}, 1, 1, true); }
  ring(R1 + 1.6, 20.6, R1 + 1.6, 23.4, 'plain', '#1f4f94', {}, 1, 0.6);
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU, p = P(R1 - 0.6, a), q = P(R1 + 2.4, a); g.mat('plain', C); tube(g, [[p[0], 0, p[1], 0.65], [q[0], 23.5, q[1], 0.45]], 5); }
  g.mat('panel', '#ffe8c4', { lit: 1 }); for (let i = 0; i < n; i++) for (const y of [10.4, 15.4]) { const p = P(R1 - 2.6, ((i + 0.5) / n) * TAU); g.cbox(p[0], y, p[1], 1.4, 0.2, 1.4, 1, { bottom: true }); }
  ring(R0, 1.4, 45, 7.5, 'steps', '#2d6fbe', {}, 1, 4, true); ring(45, 7.5, 45, 10, 'plain', C, {}, 1, 0.5, true); ring(45, 10, R1 + 1, 22, 'steps', '#3a7ccb', {}, 1, 5, true); ring(R0, 0, R0, 1.4, 'plain', '#f4f0e6', {}, 1, 0.3, true);
  g.mat('plain', '#5f9440').lathe(0, 0, [[R0, 0.12], [0, 0.14]], 40, 1); g.mat('plain', '#c9ad78').floor(-1.6, -11, 1.6, 11, 0.17);
  // White tensile roof: a tent peak hung from a raking mast over every bay.
  g.flood(0.5, 7);
  const m = 20;
  for (let i = 0; i < m; i++) {
    const a = (i / m) * TAU, b = ((i + 1) / m) * TAU, c = (a + b) / 2, o0 = P(R1 + 4.5, a), o1 = P(R1 + 4.5, b), i0 = P(39, a), i1 = P(39, b), pk = P(51, c), mb = P(R1 + 5.5, c), tip = P(R1 - 1, c), e = P(40, c);
    const V = [[o0[0], 25, o0[1]], [o1[0], 25, o1[1]], [i1[0], 29, i1[1]], [i0[0], 29, i0[1]]], K = [pk[0], 36.5, pk[1]];
    g.mat('smooth', '#ffffff'); for (let j = 0; j < 4; j++) { const p = V[j], q = V[(j + 1) % 4]; g.tri(p, q, K); g.tri([q[0], q[1] - 0.1, q[2]], [p[0], p[1] - 0.1, p[2]], [K[0], K[1] - 0.1, K[2]]); }
    g.mat('metal', '#f4f6f6'); tube(g, [[mb[0], 14, mb[1], 0.35], [tip[0], 43, tip[1], 0.22]], 6); tube(g, [[tip[0], 43, tip[1], 0.07], [K[0], K[1], K[2], 0.07]], 4); tube(g, [[tip[0], 43, tip[1], 0.06], [e[0], 29.2, e[1], 0.06]], 4);
    g.mat('panel', '#fff4dc', { lit: 1 }).cbox(e[0], 28.5, e[1], 1.6, 0.35, 1.6, 1, { bottom: true });
  }
  g.flood(0);
  for (const a of [0.785, 2.356, 3.927, 5.498]) { // floodlight towers
    const [x, z] = P(R1 + 6, a), top = 62; g.push(x, 0, z, -a); g.mat('metal', '#d4d8d8');
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) tube(g, [[dx * 1.9, 0, dz * 1.9, 0.22], [dx * 0.8, top, dz * 0.8, 0.15]], 5);
    for (let y = 5, s = 1; y < top - 4; y += 6, s = -s) { const w = 1.9 - (y / top) * 1.1, u = 1.9 - ((y + 6) / top) * 1.1; g.cbox(0, y, 0, w * 2, 0.16, w * 2, 2); for (const f of [-1, 1]) tube(g, [[-s * w, y, f * w, 0.08], [s * u, y + 6, f * u, 0.08]], 4); }
    g.mat('metal', '#8b8e8e').box(-6.5, top, -0.3, 6.5, top + 9, 0.4, 3); g.mat('panel', '#fff6e4', { lit: 1 }); for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) g.box(-6.1 + i * 1.55, top + 0.5 + j * 1.7, -0.45, -4.95 + i * 1.55, top + 1.7 + j * 1.7, -0.3, 1); g.pop();
    l.lamps.push([x, top + 4, z]); box(x, z, 1.9, 1.9, top);
  }
  l.signs.push({ key: 'WANKHEDE', x: 0, y: 13.6, z: -57.2, w: 30, h: 4 });
  for (let i = 0; i < 20; i++) { const a = ((i + 0.5) / 20) * TAU, [x, z] = P(R1 - 2, a); box(x, z, 9.2, 3, 22, -a); }
};

// ---------- Nariman Point ----------
H.airindia = (g, k, l, box) => {
  const C = '#ffffff'; g.flood(0.34, 7);
  k.mass(-22, -13, 22, 13, 0, 9, 'ribbon', C, { bw: 4.4, fh: 4.5, lit: 0.8 }); k.cornice(-22, -13, 22, 13, 8.8, 0.9, 1, C);
  k.mass(-17, -8, 17, 8, 9, 97, 'archwin', C, { bw: 3.4, fh: 3.83, lit: 0.45, seed: 29 });
  g.mat('smooth', C); for (let i = 0; i <= 10; i++) { const x = -17 + i * 3.4; for (const z of [-8.8, 8]) g.box(x - 0.45, 9, z, x + 0.45, 99, z + 0.8, 5); } for (const s of [-1, 1]) g.box(s < 0 ? -20.5 : 17, 0, -5, s < 0 ? -17 : 20.5, 103, 5, 5);
  k.cornice(-17, -8, 17, 8, 97, 2.6, 1.0, C, 'smooth');
  // Rooftop sign box.
  g.flood(0); g.mat('plain', '#b3161c').box(-15, 101.5, -7.5, 15, 110.5, 7.5, 5, { bottom: true }); g.mat('metal', '#9a9a96'); for (const x of [-12, 0, 12]) g.cbox(x, 99, 0, 0.6, 3, 4, 3);
  g.mat('panel', '#ff3a24', { lit: 1 }); for (const y of [101.3, 110.4]) g.box(-15.15, y, -7.65, 15.15, y + 0.3, 7.65, 1);
  l.signs.push({ key: 'AIR', x: 0, y: 106, z: -7.65, w: 26, h: 7.2 }, { key: 'AIR', x: 0, y: 106, z: 7.65, w: 26, h: 7.2, back: true }, { key: 'AIR', x: 15.15, y: 106, z: 0, w: 14, h: 4, rot: Math.PI / 2 }, { key: 'AIR', x: -15.15, y: 106, z: 0, w: 14, h: 4, rot: -Math.PI / 2 }); l.beacons.push([18.7, 103.6, 0]); box(0, 0, 22, 13, 100);
};
H.trident = (g, k, l, box) => {
  const C = '#f3e3c4', B = '#c9a878'; g.flood(0.2, 1);
  k.mass(-20, -15, 20, 15, 0, 11, 'bronze', '#ffffff', { bw: 4, fh: 3.6, lit: 0.8 }); k.cornice(-20, -15, 20, 15, 10.8, 1, 1, C);
  // The lower bronze-glass slab, banded.
  k.mass(-19, -4, 2, 13, 11, 62, 'bronze', '#ffffff', { bw: 3.4, fh: 3.4, lit: 0.42, seed: 3 }); for (let y = 14; y < 63; y += 6.8) k.cornice(-19, -4, 2, 13, y, 0.7, 0.5, B); k.cornice(-19, -4, 2, 13, 62, 2.2, 0.7, B);
  // The tall cream tower: close vertical fins, stepped crown.
  g.flood(0.3, 1); k.mass(4, -13, 19, 7, 11, 118, 'bronze', '#ffffff', { bw: 3, fh: 3.4, lit: 0.46, seed: 5 }); g.mat('plain', C);
  for (let i = 0; i <= 10; i++) { const x = 4 + i * 1.5, z = -13 + i * 2; g.box(x - 0.3, 11, -14, x + 0.3, 122, -13, 6); g.box(x - 0.3, 11, 7, x + 0.3, 122, 8, 6); g.box(3, 11, z - 0.35, 4, 122, z + 0.35, 6); g.box(19, 11, z - 0.35, 20, 122, z + 0.35, 6); }
  g.box(3, 118, -14, 20, 123, 8, 5, { bottom: true }).box(6, 123, -10, 17, 129, 4, 5).box(8.5, 129, -6, 14.5, 134, 0, 5); g.mat('panel', '#ffd9a0', { lit: 1 }).box(6, 123.1, -10.1, 17, 123.5, -10, 1).box(3, 117.4, -14.1, 20, 117.8, -14, 1);
  l.beacons.push([11.5, 134.6, -3]); g.flood(0); box(0, 0, 20, 15, 116);
};
// Express Towers: a concrete shaft of deep sunshades between four corner piers.
export function express(g, box) {
  const C = '#efe6d2', w = 9, top = 98; g.flood(0.14, 1);
  g.mat('ribbon', C, { lit: 0.5, seed: 44 }); for (const [a, b, c, d] of [[w, -w, -w, -w], [-w, w, w, w], [-w, -w, -w, w], [w, w, w, -w]]) g.wall(a, b, c, d, 0, top, 6, 26);
  g.mat('plain', C); for (let y = 6; y < top; y += 3.75) g.box(-w - 1.3, y, -w - 1.3, w + 1.3, y + 0.55, w + 1.3, 5, { bottom: true }); for (const x of [-1, 1]) for (const z of [-1, 1]) g.cbox(x * (w + 0.4), 0, z * (w + 0.4), 3.4, top + 3, 3.4, 5);
  g.box(-w - 2.2, top + 3, -w - 2.2, w + 2.2, top + 9, w + 2.2, 5, { bottom: true }).box(-4, top + 9, -4, 4, top + 13, 4, 5); box(0, 0, 11, 11, top);
}
H.ncpa = (g, k, l, box) => {
  const C = '#e6dcc4'; g.flood(0.5, 1);
  k.mass(-22, -14, 22, 17, 0, 10, 'plain', C, { bw: 4, fh: 4 }); for (let i = 0; i < 12; i++) g.mat('plain', '#fbf1da').box(-22 + i * 4 - 0.5, 0, -15, -22 + i * 4 + 0.5, 11.4, -13.9, 4);
  // Faceted auditorium and its fly tower.
  g.mat('concrete', '#d8cdb4').prism(-9, 2, 11.5, 10, 18, 8, 1, 2); g.mat('plain', C).box(-15, 18, -3, -3, 24, 9, 4); g.mat('curtain', '#f0e6c8', { lit: 1 }).wall(14, -14.05, -14, -14.05, 0, 4.6, 7, 1); g.mat('plain', '#fffaf0').box(-16, 4.8, -18.5, 16, 5.8, -13.8, 4, { bottom: true });
  // The apartment tower at the tip of the point: slim, pale, curved balconies to the sea.
  g.flood(0.16, 1); k.mass(7, 0, 21, 15, 10, 92, 'modern', '#fff6e4', { bw: 3.5, fh: 3.4, lit: 0.5, seed: 9 }); g.mat('plain', '#ffffff'); for (let y = 12; y < 92; y += 3.4) g.lathe(14, 0, [[0.1, y], [6.2, y], [6.2, y + 1.0], [0.1, y + 1.0]], 14, 4, Math.PI / 2, Math.PI * 1.5); g.box(9, 92, 2, 19, 97, 13, 4);
  l.beacons.push([14, 97.6, 7]); g.flood(0); box(0, 1, 22, 16, 16);
};

// ---------- Soona Mahal, the yellow corner of Marine Drive and Veer Nariman Road ----------
export function soona(g, k, box, s) { // s = half width; the corner tower stands on local −X −Z
  const Y = '#f6cf6a', R = '#a8432c', W = '#fff6dc', E = 19.6; g.flood(0.5, 1);
  k.mass(-s, -s, s, s, 4.4, E, 'deco', Y, { bw: 4.2, fh: 3.8, lit: 0.55, seed: 61 }); g.mat('curtain', '#e6e2d6', { lit: 1 }); g.wall(s, -s, -s, -s, 0, 4.4, 5, 1); g.wall(-s, -s, -s, s, 0, 4.4, 5, 1); g.mat('plain', Y); g.wall(-s, s, s, s, 0, 4.4); g.wall(s, s, s, -s, 0, 4.4);
  for (let y = 4.2; y <= E + 0.1; y += 3.8) g.mat('plain', y < 5 ? R : W).box(-s - 0.5, y, -s - 0.5, s + 0.3, y + 0.4, s + 0.3, 5, { bottom: true });
  const x = -s + 1.6, z = -s + 1.6; g.mat('deco', Y, { lit: 0.6, seed: 3 }).lathe(x, z, [[4.6, 4.4], [4.6, E + 4]], 24, 8, 0, TAU, 5); g.mat('curtain', '#e6e2d6', { lit: 1 }).lathe(x, z, [[4.4, 0], [4.4, 4.4]], 24, 8, 0, TAU, 1);
  for (let y = 4.2; y <= E + 4.1; y += 3.8) g.mat('plain', y < 5 ? R : W).lathe(x, z, [[4.5, y], [5.3, y], [5.3, y + 0.45], [4.5, y + 0.45]], 24, 8);
  for (const [r, a, b, c] of [[4.0, E + 4, E + 6.2, R], [3.0, E + 6.2, E + 8.6, Y], [2.0, E + 8.6, E + 10.8, R]]) g.mat('plain', c).cyl(x, z, r, a, b, 20, 6); g.mat('smooth', W).dome(x, z, 1.9, E + 10.8, { squash: 0.8, seg: 16, rows: 5, finial: 3.6 }); g.flood(0); box(0, 0, s, s, E);
}

// ---------- Horniman Circle: the curved arcaded crescents and the railed garden ----------
export function horniman(g, k, F, colliders, masses) {
  const cx = 205, cz = 12, N = 60, D = TAU / N, r0 = 36.4, r1 = 47.6, S = '#ead6a8', T = '#fff1cf', ok = [];
  for (let i = 0; i < N; i++) {
    const a = i * D, off = Math.abs(a - Math.PI / 2); let good = off > 0.62; // the Town Hall steps lie due east
    for (const r of [r0, 42, r1]) for (const e of [-0.5, 0, 0.5]) if (good) { const x = cx + Math.sin(a + e * D) * r, z = cz - Math.cos(a + e * D) * r; if (F.outerDist(x, z) < 0.25 || !F.isLand(x, z)) good = false; }
    if (good && F.overlaps(cx + Math.sin(a) * 42, cz - Math.cos(a) * 42, 2, 5.4, a, 0)) good = false;
    ok.push(good);
  }
  const f = r0 * Math.tan(D / 2) + 0.01, b = r1 * Math.tan(D / 2) + 0.01, dz = r1 - r0, m = (f + b) / 2;
  for (let i = 0; i < N; i++) {
    if (!ok[i]) continue; const a = i * D, end = [!ok[(i + 1) % N], !ok[(i + N - 1) % N]]; // local −X is the next bearing round
    g.at(cx + Math.sin(a) * r0, 0.14, cz - Math.cos(a) * r0, a + Math.PI).flood(0.34, 1);
    k.arches(-f, f, 0, 5.6, 1, 0, { layer: 'plain', col: S, k: 0.5, spring: 0.55, depth: 0.9, w: 0.68, back: 2.4, lit: 0.8 }); g.mat('plain', S).ceil(-f, 0, f, 3.4, 5.55);
    g.mat('sash', S, { lit: 0.42, seed: i * 7 }).wall(f, 0, -f, 0, 5.6, 14.6, 1, 2); g.mat('plain', T);
    for (const [y, h, d] of [[5.4, 0.55, 0.5], [9.9, 0.35, 0.3], [14.4, 0.8, 0.9]]) g.box(-f - 0.05, y, -d, f + 0.05, y + h, 0, 4, { back: false, left: end[0], right: end[1], bottom: true });
    g.box(-f, 5.9, -0.28, -f + 0.42, 14.4, 0, 4, { back: false, top: false }).box(-f, 15.2, -0.2, f, 16.1, 0.2, 4); if (i % 3 === 0) k.pinnacle(0, 0, 16.1, 2, T, 0.55);
    g.mat('tiles', '#cf9a84').quad([f, 15.2, 0.2], [-f, 15.2, 0.2], [-m, 19, dz / 2], [m, 19, dz / 2], 0, 0, 1.3, 2).quad([-b, 15.2, dz], [b, 15.2, dz], [m, 19, dz / 2], [-m, 19, dz / 2], 0, 0, 1.3, 2);
    g.mat('sash', S, { lit: 0.3, seed: i }).wall(-b, dz, b, dz, 0, 15.2, 1, 3);
    if (end[0]) { g.mat('sash', S, { lit: 0.3, seed: i }).wall(-f, 0, -b, dz, 0, 15.2, 3, 3); g.mat('plain', S).tri([-f, 15.2, 0], [-b, 15.2, dz], [-m, 19, dz / 2]); }
    if (end[1]) { g.mat('sash', S, { lit: 0.3, seed: i }).wall(b, dz, f, 0, 0, 15.2, 3, 3); g.mat('plain', S).tri([b, 15.2, dz], [f, 15.2, 0], [m, 19, dz / 2]); }
    const mx = cx + Math.sin(a) * 42, mz = cz - Math.cos(a) * 42; F.claim(mx, mz, 2.6, 5.8, a, 'horniman_ring'); colliders.addBox(mx, mz, 2.35, 5.5, a, { y1: 17, tag: 'building' }); masses.push({ x: mx, z: mz, hx: 2.4, hz: 5.6, heading: a, h: 17 });
  }
  // Garden: iron railings between stone piers, four gates, radial paths, a central fountain.
  g.at(cx, 0.14, cz, 0).flood(0); const R = 21.9, M = 144;
  for (let i = 0; i < M; i++) {
    const a = ((i + 0.5) / M) * TAU, q = a / (Math.PI / 2); if (Math.abs(q - Math.round(q)) < 0.06) continue; const x = Math.sin(a) * R, z = -Math.cos(a) * R;
    g.mat('metal', '#2b332c').push(x, 0, z, a); for (const y of [0.25, 1.35]) g.box(-0.49, y, -0.03, 0.49, y + 0.07, 0.03, 2, { left: false, right: false }); for (const u of [-0.36, -0.12, 0.12, 0.36]) g.box(u - 0.025, 0, -0.025, u + 0.025, 1.65, 0.025, 2, { top: false }); g.pop();
    if (i % 3 === 1) colliders.addBox(cx + x, cz + z, 1.45, 0.12, a, { y1: 1.6, tag: 'railing' });
  }
  for (let q = 0; q < 4; q++) for (const s of [-1, 1]) { const a = (q * Math.PI) / 2 + s * 0.105; g.mat('plain', T).push(Math.sin(a) * R, 0, -Math.cos(a) * R, a).cbox(0, 0, 0, 0.8, 2.5, 0.8, 3).cbox(0, 2.5, 0, 1.05, 0.22, 1.05, 3, { bottom: true }).pop(); g.dome(Math.sin(a) * R, -Math.cos(a) * R, 0.36, 2.72, { seg: 10, rows: 4, ribs: 2 }); }
  g.mat('steps', '#d9c9a6'); for (let q = 0; q < 4; q++) { g.push(0, 0, 0, (q * Math.PI) / 2); g.floor(-1.3, -R, 1.3, -4.4, 0.05, 3); g.pop(); } g.lathe(0, 0, [[6.4, 0.05], [0, 0.055]], 28, 8);
  g.flood(0.5, 1); g.mat('plain', T).lathe(0, 0, [[3.6, 0], [3.7, 0.6], [3.3, 0.7], [3.2, 0.4]], 24, 8); g.mat('smooth', '#4f8a92').lathe(0, 0, [[3.3, 0.5], [0, 0.52]], 20, 3); g.mat('smooth', '#e8e0ca').lathe(0, 0, [[0.7, 0.4], [0.35, 0.9], [0.3, 1.8], [1.4, 2.3], [1.45, 2.45], [0.3, 2.4], [0.2, 3.2], [0.6, 3.5], [0.1, 3.6], [0, 4.2]], 16, 6); g.flood(0);
}

// ---------- Ballard Estate: the Port Trust corner block with its cupola ----------
export function portTrust(g, k, box, hw, hd) {
  const S = '#f0d9a4', T = '#fff0cc', D = '#c9ab72', F = -hd; g.flood(0.55, 6);
  k.mass(-hw, F, hw, hd, 0, 6, 'plain', D, { roof: null }); k.arches(-hw, hw, 0, 5.8, 9, F - 0.7, { layer: 'plain', col: D, k: 0.5, spring: 0.6, depth: 0.7 });
  k.mass(-hw, F, hw, hd, 6, 20.5, 'sash', S, { bw: 3.6, fh: 4.8, lit: 0.45, seed: 71, roof: null }); for (const [y, h, d] of [[5.8, 0.6, 0.9], [15.4, 0.35, 0.35], [20.2, 1.0, 1.2]]) k.cornice(-hw, F, hw, hd, y, h, d, T); g.mat('tiles', '#cf9a84').hip(-hw, F, hw, hd, 21.2, 4.5, 6, 3);
  for (let i = -4; i <= 4; i++) if (Math.abs(i) > 1) k.column((i * hw) / 4.4, F - 0.5, 0.5, 6.4, 20.2, T); // giant order
  k.mass(-5.5, F - 1.6, 5.5, F + 9, 0, 23, 'plain', S, { roof: 'plain', roofCol: T }); g.mat('plain', T).archPanel(-5.5, 5.5, 0, 14, 4.6, 7, 0.5, F - 2.2, 0.6, 4, 7); g.mat('door', '#8a6438', { lit: 0.9 }).wall(2.3, F - 1.7, -2.3, F - 1.7, 0, 7, 1, 1); g.mat('sash', S, { lit: 0.9 }).wall(3.4, F - 1.7, -3.4, F - 1.7, 14.4, 19.6, 2, 1);
  k.cornice(-5.5, F - 1.6, 5.5, F + 9, 22.4, 0.8, 0.8, T); g.mat('plain', T).gable(-6, F - 2.4, 6, F + 2, 23.2, 3.4, 'z', 4, true);
  // Drum, ring of columns and a stone cupola.
  const z = F + 4.6; g.mat('plain', S).cyl(0, z, 4.6, 23, 26, 20, 8); g.mat('sash', S, { lit: 0.8 }).lathe(0, z, [[3.3, 26], [3.3, 31]], 20, 8, 0, TAU, 1); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; k.column(Math.sin(a) * 4.1, z + Math.cos(a) * 4.1, 0.34, 26, 31, T); } g.mat('plain', T).lathe(0, z, [[3.2, 30.9], [4.9, 31], [4.9, 31.7], [4, 32]], 24, 8);
  g.mat('smooth', '#e9d8ae').dome(0, z, 4.1, 31.9, { squash: 1.05, seg: 24, ribs: 12, rows: 8 }); g.mat('plain', T).prism(0, z, 0.8, 36, 38, 8, 0.4, 0.5); g.dome(0, z, 0.9, 38, { squash: 1.1, seg: 10, rows: 4, finial: 2.6 }); g.flood(0); box(0, 0, hw, hd, 22);
}

// ---------- Malabar Hill (world coordinates) ----------
// Spine from the mainland behind Chowpatty round to Raj Bhavan point: x, z, half-width on the
// bay side, half-width on the ocean side, crest height.
const SPINE = [[-640, -1290, 90, 220, 14], [-770, -1190, 88, 200, 27], [-880, -1110, 84, 180, 42], [-985, -1020, 98, 160, 54], [-1075, -915, 104, 150, 60], [-1150, -795, 100, 140, 58], [-1212, -670, 88, 120, 50], [-1262, -555, 70, 95, 38], [-1296, -460, 50, 64, 25], [-1318, -385, 26, 34, 12], [-1330, -340, 7, 8, 1]];
export function malabar(g, l) {
  const R = l.rng, n = SPINE.length - 1, cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const at = (t) => { const f = Math.max(0, Math.min(n - 1e-4, t * n)), i = Math.floor(f), u = f - i, q = (j) => SPINE[Math.max(0, Math.min(n, j))]; return [0, 1, 2, 3, 4].map((c) => cr(q(i - 1)[c], q(i)[c], q(i + 1)[c], q(i + 2)[c], u)); };
  // Point on the hill: t along the spine, s across (−1 bay shore … 1 ocean shore).
  const hill = (t, s) => {
    const p = at(t), a = at(t - 0.01), b = at(t + 0.01), dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L;
    const w = (s < 0 ? p[2] : p[3]) * (1 + 0.10 * Math.sin(t * 47) + 0.06 * Math.sin(t * 91 + 1)), q = Math.min(1, Math.abs(s));
    const h = p[4] * Math.pow(1 - q * q, 0.72) * (1 + 0.10 * Math.sin(t * 33 + s * 4) + 0.07 * Math.sin(t * 71 - s * 7)) - 3.5 * Math.pow(q, 8);
    return [p[0] + nx * s * w, h, p[1] + nz * s * w];
  };
  g.at(0, 0, 0, 0).flood(0);
  const A = 90, B = 20, P = []; for (let i = 0; i <= A; i++) { const r = []; for (let j = 0; j <= B; j++) r.push(hill(i / A, (j / B) * 2 - 1)); P.push(r); }
  const base = g.v;
  for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    const a = P[Math.max(0, i - 1)][j], b = P[Math.min(A, i + 1)][j], c = P[i][Math.max(0, j - 1)], d = P[i][Math.min(B, j + 1)], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]];
    const m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = (Math.hypot(...m) || 1) * (m[1] < 0 ? -1 : 1), q = P[i][j];
    if (q[1] < 3.2) g.mat('rustic', '#7d6f5b'); else g.mat('plain', (i * 7 + j * 3) % 5 ? '#33472a' : '#3d5030'); g.vert(q[0], q[1], q[2], m[0] / L, m[1] / L, m[2] / L, i * 2.5, j * 2.2);
  }
  for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = base + i * (B + 1) + j, b = a + B + 1, p = P[i][j], q = P[i + 1][j], r = P[i][j + 1]; if ((q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]) > 0) { g.idx(a, b, b + 1); g.idx(a, b + 1, a + 1); } else { g.idx(a, b + 1, b); g.idx(a, a + 1, b + 1); } }
  // Buildings: bungalows and low flats among the trees, taller blocks along the crest.
  const taken = [], put = (t, s, w, d, h, layer, col, lit, roof) => {
    const p = hill(t, s); for (const q of taken) if (Math.hypot(q[0] - p[0], q[1] - p[2]) < (q[2] + w) * 0.62) return; taken.push([p[0], p[2], w]);
    const q = hill(t + 0.01, s); g.push(p[0], p[1] - 5, p[2], Math.atan2(q[2] - p[2], q[0] - p[0]) + R.range(-0.25, 0.25)); g.mat(layer, col, { lit, seed: R.int(0, 255) }); g.ring([[w / 2, -d / 2], [-w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]], 0, h + 5, 3.6, 3.4);
    if (roof) g.mat('tiles', '#d9977c').hip(-w / 2, -d / 2, w / 2, d / 2, h + 5, 4, null, 3, 0.8); else { g.mat('plain', col).box(-w / 2 - 0.4, h + 5, -d / 2 - 0.4, w / 2 + 0.4, h + 6.2, d / 2 + 0.4, 4); if (h > 40) g.box(-w / 4, h + 6.2, -d / 4, w / 4, h + 11, d / 4, 4); }
    g.pop();
  };
  const cols = ['#f4ecdc', '#e8dcc4', '#fff8ea', '#e2e2dc', '#f0d8b8', '#dfe4e2'], tall = ['modern', 'ribbon', 'modern', 'grid'];
  for (let i = 0; i < 34; i++) put(0.12 + 0.60 * ((i + R.range(0.1, 0.9)) / 34), R.range(-0.42, 0.12), R.range(11, 17), R.range(10, 14), R.chance(0.3) ? R.range(52, 84) : R.range(24, 46), R.pick(tall), R.pick(cols), 0.5);
  // Raj Bhavan: white bungalows with tiled roofs under the trees at the point, and the flag.
  for (const [t, s, w] of [[0.86, -0.35, 26], [0.895, -0.3, 20], [0.925, -0.2, 16], [0.84, -0.7, 14]]) put(t, s, w, 12, 8, 'verandah', '#ffffff', 0.9, true);
  for (let i = 0; i < 70; i++) put(R.range(0.08, 0.82), R.range(-0.84, -0.12), R.range(10, 20), R.range(9, 13), R.range(8, 18), R.pick(['deco', 'modern', 'verandah']), R.pick(cols), 0.55, R.chance(0.35));
  { const p = hill(0.905, 0.05); g.push(p[0], p[1], p[2], 2.2); g.mat('metal', '#f4f4f0').cbox(0, 0, 0, 0.5, 26, 0.5, 3); ['#1d6b34', '#f2f0ea', '#e0741c'].forEach((c, i) => g.mat('smooth', c).box(0, 20.2 + i * 1.6, -0.05, 7, 21.8 + i * 1.6, 0.05, 3, { bottom: true })); g.pop(); }
  // Walkeshwar temple: white curvilinear spire by the water.
  { const p = hill(0.76, -0.86), y = p[1]; g.flood(0.9, 1).mat('smooth', '#fff8ea').lathe(p[0], p[2], [[5, y - 3], [5, y + 6], [4.6, y + 10], [3.4, y + 16], [1.8, y + 21], [1.4, y + 22], [2.0, y + 23], [0, y + 25.5]], 12, 6); g.flood(0); }
  // Trees: overlapping crowns over the whole bay slope and crest.
  const greens = ['#3f5f2b', '#4b6f33', '#36532a', '#577a38', '#445f2e', '#2f4a27'], N = 6;
  const crown = (x, y, z, r, h) => {
    const tw = R.next(), i0 = g.v; g.mat('plain', R.pick(greens));
    for (const [w, yy, ny] of [[0.72, 0.05, 0.1], [1, 0.45, 0.45], [0.62, 0.84, 0.8]]) for (let i = 0; i < N; i++) { const a = ((i + tw) / N) * TAU, q = r * w * R.range(0.82, 1.18), m = Math.hypot(1, ny); g.vert(x + Math.sin(a) * q, y + h * yy * R.range(0.92, 1.08), z + Math.cos(a) * q, Math.sin(a) / m, ny / m, Math.cos(a) / m, x * 0.1 + i, y * 0.1); }
    const c = g.vert(x, y + h, z, 0, 1, 0, x * 0.1, z * 0.1);
    for (let i = 0; i < N; i++) { const e = (i + 1) % N; for (let j = 0; j < 2; j++) { const a = i0 + j * N + i, b = i0 + j * N + e; g.idx(a, b, b + N); g.idx(a, b + N, a + N); } g.idx(i0 + 2 * N + i, i0 + 2 * N + e, c); }
  };
  for (let i = 0; i < 3200; i++) { const t = Math.pow(R.next(), 0.9) * 0.985, s = R.range(-0.95, 0.3), p = hill(t, s); if (p[1] < 1.2 || (t < 0.13 && p[2] > -1100)) continue; const r = R.range(4.6, 9.2); crown(p[0], p[1] - 2, p[2], r, r * R.range(1.15, 1.6)); }
  // Walkeshwar Road: the necklace carries on along the foot of the hill.
  for (let i = 0; i < 40; i++) { const p = hill(0.27 + (i / 40) * 0.6, -0.955), y = Math.max(5, p[1] + 5); g.mat('metal', '#4a4a48').box(p[0] - 0.15, p[1] - 3, p[2] - 0.15, p[0] + 0.15, y, p[2] + 0.15, 3); l.glow(p[0], y + 0.6, p[2], 0xffb060, 3.4, 1.1); }
}

// Lokmanya Tilak's statue at the head of Chowpatty beach.
export function tilak(g, colliders, x, z, heading) {
  g.at(x, 0.1, z, heading).flood(0.35, 1); g.mat('steps', '#e0d6c0'); g.prism(0, 0, 4.6, 0, 0.35, 8, 1, 0.1); g.prism(0, 0, 3.8, 0.35, 0.7, 8, 1, 0.1); g.mat('plain', '#c9574a').box(-1.3, 0.7, -1.3, 1.3, 4.4, 1.3, 4); g.mat('plain', '#fff0d0').box(-1.55, 4.4, -1.55, 1.55, 4.75, 1.55, 4, { bottom: true });
  figure(g, 0, 4.75, 0, 4.2, 0, { col: '#3b2f24' }); g.mat('smooth', '#3b2f24').lathe(0, 0, [[0.3, 8.75], [0.34, 8.95], [0.24, 9.15], [0, 9.2]], 10, 2); g.flood(0); colliders.addBox(x, z, 2.6, 2.6, heading, { y1: 6, tag: 'statue' });
}

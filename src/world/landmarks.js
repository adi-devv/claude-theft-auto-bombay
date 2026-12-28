// Hero landmarks. Each is written into its own Geo (one mesh, one draw call) in local space:
// +X right, front facade faces −Z, origin at the footprint centre, y = 0 at footpath level.
import { Geo, rgb } from './geo.js';
import { H, arcadeBlock, edwardBlock, chowpattyFair, express, soona, horniman, portTrust, malabar, tilak } from './lm-hero.js';
import { S as SHARED } from '../render/shared.js';
import { createLettering } from './lm-lettering.js';
import { I, blackHorse, wellington, portMemorial, gatehouse, runFountains } from './lm-icons.js';

// ---------- shared vocabulary ----------
export function kit(g) {
  const K = {
    // Rectangular mass with a facade on all sides. bw / fh = bay width and floor height.
    mass(x0, z0, x1, z1, y0, y1, layer, col, { bw = 4, fh = 4.4, lit = 0.3, seed = 7, roof = 'roof', roofCol = '#948b7c', sides = layer, front = true, back = true, left = true, right = true } = {}) {
      const o = { lit, seed }, nx = Math.max(1, Math.round((x1 - x0) / bw)), nz = Math.max(1, Math.round((z1 - z0) / bw)), f = Math.max(1, Math.round((y1 - y0) / fh));
      g.mat(layer, col, o);
      if (front) g.wall(x1, z0, x0, z0, y0, y1, nx, f);
      if (back) g.wall(x0, z1, x1, z1, y0, y1, nx, f);
      g.mat(sides, col, o);
      if (left) g.wall(x0, z0, x0, z1, y0, y1, nz, f);
      if (right) g.wall(x1, z1, x1, z0, y0, y1, nz, f);
      if (roof) g.mat(roof, roofCol).floor(x0, z0, x1, z1, y1);
      return K;
    },
    // Projecting course around a rectangle.
    cornice(x0, z0, x1, z1, y, h, d, col, layer = 'plain') { g.mat(layer, col).box(x0 - d, y, z0 - d, x1 + d, y + h, z1 + d, 4, { bottom: true }); return K; },
    // Row of open arches on the plane z (facing −Z).
    arches(x0, x1, y0, y1, n, z, { w = 0.72, spring = 0.55, k = 0.8, depth = 0.8, layer = 'banded', col = '#c9b48c', s = 4, seg = 5, dark = true, lit = 0.35, seed = 3, back = 0 } = {}) {
      const bw = (x1 - x0) / n;
      for (let i = 0; i < n; i++) { g.mat(layer, col); g.archPanel(x0 + i * bw, x0 + (i + 1) * bw, y0, y1, bw * w, y0 + (y1 - y0) * spring, k, z, depth, s, seg); }
      if (dark) { g.mat('archwin', '#d9c9a4', { lit: 0.92, seed: seed + 40 }); g.wall(x1, z + depth + back, x0, z + depth + back, y0, y1, n, 1); // a glazed hall behind, lit at night: never a black hole
        g.mat('panel', '#ffb865', { lit: 1 }); for (let i = 0; i < n; i++) g.cbox(x0 + (i + 0.5) * bw, y1 - (y1 - y0) * 0.26, z + depth * 0.75, 0.32, 0.42, 0.2, 1); }
      return K;
    },
    turret(x, z, r, y0, y1, { cap = 'spire', capH = 5, layer = 'ashlar', col = '#c9b48c', capCol = col, capLayer = 'ribs', sides = 8, lit = 0.2, finial = 1.6 } = {}) {
      g.mat(layer, col, { lit, seed: 5 }).prism(x, z, r, y0, y1, sides, 0.6, Math.max(1, (y1 - y0) / 4.4));
      g.mat('plain', col).prism(x, z, r * 1.22, y1 - 0.5, y1 + 0.2, sides, 0.5, 0.2);
      g.mat(capLayer, capCol);
      if (cap === 'spire') g.spire(x, z, r * 1.12, y1 + 0.2, capH, sides); else g.dome(x, z, r * 1.05, y1 + 0.2, { squash: capH / r, bulge: cap === 'onion' ? 0.18 : 0.04, seg: 12, ribs: 8, rows: 6, finial });
      return K;
    },
    pinnacle(x, z, y, h, col, w = 0.7) { g.mat('ashlar', col).cbox(x, y, z, w, h * 0.45, w, 2); g.spire(x, z, w * 0.8, y + h * 0.45, h * 0.55, 4, Math.PI / 4); return K; },
    statue(x, y, z, h, col = '#8f8a80', arm = true) {
      g.mat('smooth', col); g.lathe(x, z, [[h * 0.17, y], [h * 0.13, y + h * 0.3], [h * 0.10, y + h * 0.55], [h * 0.15, y + h * 0.72], [h * 0.05, y + h * 0.82], [h * 0.075, y + h * 0.88], [h * 0.06, y + h * 0.96], [0, y + h]], 8, 1);
      if (arm) { g.push(x + h * 0.13, y + h * 0.7, z).cbox(0, 0, 0, h * 0.07, h * 0.42, h * 0.07, 2); g.pop(); }
      return K;
    },
    flag(x, z, y, h) { g.mat('metal', '#d8d8d4').cbox(x, y, z, 0.14, h, 0.14, 2); for (const [c, k] of [['#e0741c', 2], ['#f2f0ea', 1], ['#1d6b34', 0]]) { g.mat('smooth', c); const a = y + h - 2.7 + k * 0.85; g.quad([x + 3.9, a, z + 0.3], [x, a, z], [x, a + 0.85, z], [x + 3.9, a + 0.85, z + 0.3], 0, 0, 1, 0.3); g.quad([x, a, z], [x + 3.9, a, z + 0.3], [x + 3.9, a + 0.85, z + 0.3], [x, a + 0.85, z], 0, 0, 1, 0.3); } return K; },
    column(x, z, r, y0, y1, col, layer = 'smooth') { g.mat(layer, col); g.lathe(x, z, [[r * 1.12, y0], [r, y0 + 0.4], [r * 0.82, y1 - 0.8], [r * 1.25, y1 - 0.4]], 12, 6, 0, Math.PI * 2, 2); g.cbox(x, y1 - 0.4, z, r * 2.6, 0.4, r * 2.6, 2, { bottom: true }); return K; },
    clock(x, y, z, r, face = 0) { g.push(x, y, z, face).mat('clock', '#ffffff', { lit: 1 }); const n = 16; const i0 = g.vert(0, 0, 0, 0, 0, -1, 0.5, 0.5); for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; g.vert(-Math.sin(a) * r, Math.cos(a) * r, 0, 0, 0, -1, 0.5 + Math.sin(a) * 0.47, 0.5 + Math.cos(a) * 0.47); } for (let i = 0; i < n; i++) g.idx(i0, i0 + 2 + i, i0 + 1 + i); g.pop(); return K; },
    parapet(x0, z0, x1, z1, y, h, col, layer = 'jali') { g.mat(layer, col); g.box(x0, y, z0, x1, y + h, z0 + 0.3, 2); g.box(x0, y, z1 - 0.3, x1, y + h, z1, 2); g.box(x0, y, z0, x0 + 0.3, y + h, z1, 2); g.box(x1 - 0.3, y, z0, x1, y + h, z1, 2); return K; },
  };
  return K;
}

const B = {};

B.taj = (g, k, l, box) => {
  const S = '#a79f92', C = '#d9cdb4', R = '#94452f', W = 46, F = -29;
  g.flood(0.62, 1);
  // Seafront range, two flanking wings and the rear block around a court.
  k.mass(-W, F, W, F + 17, 0, 25, 'archwin', S, { bw: 3.8, fh: 4.4, lit: 0.62, seed: 11, roof: null });
  k.mass(-W, F + 17, -W + 17, 29, 0, 25, 'archwin', S, { bw: 3.8, fh: 4.4, lit: 0.5, seed: 12 }); k.mass(W - 17, F + 17, W, 29, 0, 25, 'archwin', S, { bw: 3.8, fh: 4.4, lit: 0.5, seed: 13 });
  k.mass(-W + 17, 13, W - 17, 29, 0, 25, 'archwin', S, { bw: 3.8, fh: 4.4, lit: 0.4, seed: 14 });
  // Ground-floor arcade.
  // Glazed and lit behind the arches, never a black hole: shopfronts in the arcade, the lobby doors in the porch.
  for (const [a, b] of [[-W + 5, -9], [9, W - 5]]) { k.arches(a, b, 0, 5.4, 8, F - 1.2, { layer: 'ashlar', col: C, k: 0.5, depth: 1.0, dark: false }); g.mat('archwin', '#e9dcc0', { lit: 1, seed: 61 }).wall(b, F - 0.15, a, F - 0.15, 0, 5.4, 8, 1); g.mat('panel', '#ffb865', { lit: 1 }); for (let i = 0; i < 8; i++) g.cbox(a + (i + 0.5) * (b - a) / 8, 4.2, F - 0.5, 0.32, 0.42, 0.2, 1); }
  k.cornice(-W, F, W, F + 17, 5.3, 0.4, 1.3, C); k.cornice(-W, F, W, F + 17, 16.2, 0.35, 0.5, C); k.cornice(-W, F, W, 29, 24.8, 0.7, 1.0, C);
  // Stacked bay windows with balconies between them.
  for (let i = 0; i < 10; i++) {
    const x = -38 + i * 8.45 + (i > 4 ? 0 : 0); if (Math.abs(x) < 8 || Math.abs(Math.abs(x) - 23) < 3) continue;
    g.mat('deco', C, { lit: 0.7, seed: i }); g.box(x - 1.9, 5.7, F - 1.3, x + 1.9, 23.8, F, 4.4, { back: false, bottom: true });
    g.mat('plain', '#efe6d2'); for (let f = 0; f < 5; f++) g.box(x - 2.05, 5.5 + f * 4.4, F - 1.5, x + 2.05, 5.8 + f * 4.4, F, 4, { back: false, bottom: true });
    g.mat('ribs', R).dome(x, F - 0.4, 1.8, 24.6, { squash: 0.8, seg: 10, ribs: 6, rows: 4, finial: 1 });
    for (let f = 1; f < 5; f++) { g.mat('jali', '#efe6d2').box(x + 2.5, 5.6 + f * 4.4 - 4.4, F - 0.9, x + 5.9, 6.6 + f * 4.4 - 4.4, F - 0.8, 1.4); g.mat('plain', '#efe6d2').box(x + 2.5, 5.4 + f * 4.4 - 4.4, F - 0.9, x + 5.9, 5.6 + f * 4.4 - 4.4, F, 3, { back: false, bottom: true }); }
  }
  // Steep red roofs with dormers.
  g.flood(0.35, 1);
  g.mat('tiles', '#e8b9a8').hip(-W, F, W, F + 17, 25.5, 6.5, 6.2, 3.2, 0.4);
  g.hip(-W, F + 15, -W + 17, 29, 25.5, 5.5, 5.5, 3.2, 0.3); g.hip(W - 17, F + 15, W, 29, 25.5, 5.5, 5.5, 3.2, 0.3);
  g.flood(0.62, 1);
  for (let x = -38; x <= 38; x += 5.4) { if (Math.abs(x) < 9 || Math.abs(Math.abs(x) - 23) < 4) continue; g.mat('archwin', C, { lit: 0.6, seed: x + 50 }).box(x - 1.1, 25.4, F + 0.6, x + 1.1, 28.6, F + 3.4, 3.1, { top: false }); g.mat('tiles', '#e8b9a8').gable(x - 1.3, F + 0.4, x + 1.3, F + 4, 28.6, 1.4, 'z', 3, true); }
  // Gabled pavilions at the quarter points.
  for (const s of [-1, 1]) {
    k.mass(s * 23 - 4.6, F - 1.6, s * 23 + 4.6, F + 6, 0, 29.5, 'archwin', C, { bw: 3.05, fh: 4.4, lit: 0.6, seed: 21 }); k.cornice(s * 23 - 4.6, F - 1.6, s * 23 + 4.6, F + 6, 29.2, 0.6, 0.6, '#efe6d2');
    g.mat('tiles', '#e8b9a8').hip(s * 23 - 4.6, F - 1.6, s * 23 + 4.6, F + 6, 29.8, 7.5, 3.6, 3, 0.3); for (const e of [-4.6, 4.6]) k.pinnacle(s * 23 + e, F - 1.6, 29.6, 5, C);
  }
  // Corner towers with their red domes.
  for (const [x, z] of [[-W + 1, F + 1], [W - 1, F + 1], [-W + 2, 27], [W - 2, 27]]) {
    g.mat('archwin', C, { lit: 0.6, seed: 31 }).prism(x, z, 5.4, 0, 31, 8, 1, 7); for (const y of [5.3, 16.2, 25, 30.6]) g.mat('plain', '#efe6d2').prism(x, z, 5.95, y, y + 0.5, 8, 1, 0.2);
    g.flood(0.55, 2); g.mat('ribs', R).dome(x, z, 5.3, 31.1, { squash: 1.12, bulge: 0.05, seg: 20, ribs: 16, rows: 8 }); g.flood(0.62, 1);
    g.mat('jali', C).prism(x, z, 1.25, 36.7, 39.2, 8, 0.7, 1); g.mat('ribs', R).dome(x, z, 1.3, 39.2, { squash: 1.2, seg: 10, ribs: 6, rows: 4, finial: 2.6 });
  }
  // The great central dome on its arcaded drum.
  k.mass(-9, F - 2.2, 9, F + 19, 0, 31.5, 'archwin', C, { bw: 3.6, fh: 4.5, lit: 0.62, seed: 41 }); k.cornice(-9, F - 2.2, 9, F + 19, 31.2, 0.7, 0.9, '#efe6d2');
  k.arches(-6, 6, 0, 8.4, 1, F - 3, { w: 0.56, k: 0.6, depth: 0.8, layer: 'ashlar', col: C, dark: false });
  g.mat('archwin', '#efe6d2', { lit: 1, seed: 62 }).wall(4.2, F - 2.05, -4.2, F - 2.05, 0, 7.6, 3, 1); g.mat('panel', '#ffc27a', { lit: 1 }).wall(1.5, F - 2.1, -1.5, F - 2.1, 0, 3.4, 1, 1); g.mat('plain', '#efe6d2').box(-4.4, 7.6, F - 3, 4.4, 8.0, F - 2, 2, { back: false }); for (const x of [-2.6, 2.6]) g.mat('panel', '#ffb865', { lit: 1 }).cbox(x, 5.4, F - 2.4, 0.4, 0.55, 0.25, 1);
  for (const x of [-9, 9]) for (const z of [F - 2.2, F + 19]) k.turret(x, z, 1.7, 26, 36, { cap: 'dome', capH: 2.4, col: C, capCol: R });
  const cz = F + 8.4;
  g.mat('verandah', C, { lit: 0.8, seed: 3 }).prism(0, cz, 9.6, 31.9, 41, 16, 1, 1.6, 0); g.mat('plain', '#efe6d2').prism(0, cz, 10.4, 40.7, 41.6, 16, 1, 0.3, 0);
  g.flood(0.75, 2); g.mat('ribs', R).dome(0, cz, 9.6, 41.6, { squash: 1.32, bulge: 0.05, point: 0.12, seg: 32, ribs: 24, rows: 12, floors: 4 }); g.flood(0.8, 1);
  g.mat('jali', C).prism(0, cz, 2.1, 54.4, 58.2, 8, 0.8, 1.2); g.mat('ribs', R).dome(0, cz, 2.2, 58.2, { squash: 1.05, bulge: 0.1, seg: 12, ribs: 8, rows: 5, finial: 4.5 });
  g.flood(0); k.flag(0, cz, 62, 0.1);
  box(0, F + 8.4, W, 10.5, 40); box(-W + 8.5, 5, 8.5, 25, 30); box(W - 8.5, 5, 8.5, 25, 30); box(0, 21, W - 16, 8, 25);
};

B.taj_tower = (g, k, l, box) => {
  const C = '#e6dcc9', T = '#f0e8d8';
  g.flood(0.28, 1);
  k.mass(-17, -17, 17, 17, 0, 9, 'verandah', C, { bw: 4.2, fh: 4.5, lit: 0.8 }); k.cornice(-17, -17, 17, 17, 8.8, 0.7, 0.8, T);
  k.mass(-14, -14, 14, 14, 9, 66, 'archwin', C, { bw: 3.5, fh: 3.35, lit: 0.5, seed: 77, roof: null });
  g.mat('plain', T); for (let i = 0; i <= 8; i++) { const x = -14 + i * 3.5; for (const z of [-14.35, 14.05]) g.box(x - 0.28, 9, z, x + 0.28, 66, z + 0.3, 4); for (const s of [-14.35, 14.05]) g.box(s, 9, x - 0.28, s + 0.3, 66, x + 0.28, 4); }
  // The arched crown.
  for (const t of [0, 1, 2, 3]) { g.push(0, 0, 0, (t * Math.PI) / 2); k.arches(-14.4, 14.4, 66, 73.5, 8, -14.7, { w: 0.74, spring: 0.5, k: 0.62, depth: 0.7, layer: 'plain', col: T, dark: false }); g.mat('panel', '#ffc27a', { lit: 1 }).wall(14, -13.6, -14, -13.6, 66, 72, 1, 1); g.pop(); }
  k.cornice(-14.4, -14.4, 14.4, 14.4, 73.5, 0.9, 0.9, T); g.mat('tiles', '#d9a894').hip(-13, -13, 13, 13, 74.4, 3.4, 6, 3); g.mat('plain', T).cbox(0, 74.4, 0, 9, 5.5, 9);
  box(0, 0, 17, 17, 76);
};

B.cst = (g, k, l, box) => {
  const S = '#cdb07c', T = '#e4d3ac', D = '#a9824f', M = 34, W = 59;
  g.flood(0.85, 6);
  // Main range behind the forecourt.
  k.mass(-M, -2, M, 20, 0, 24, 'gothic', S, { bw: 4.25, fh: 6, lit: 0.55, seed: 3, front: false });
  k.arches(-M, -8.5, 0, 8, 5, -5.4, { col: S, depth: 1.1, back: 2.2 }); k.arches(8.5, M, 0, 8, 5, -5.4, { col: S, depth: 1.1, back: 2.2 });
  k.arches(-M, -8.5, 8.6, 15.4, 8, -4.6, { col: S, depth: 0.9, back: 2, w: 0.7 }); k.arches(8.5, M, 8.6, 15.4, 8, -4.6, { col: S, depth: 0.9, back: 2, w: 0.7 });
  for (const s of [-1, 1]) { const a = s < 0 ? -M : 8.5, b = s < 0 ? -8.5 : M; g.mat('gothic', S, { lit: 0.6, seed: 5 }).wall(b, -3.4, a, -3.4, 16, 23.4, 7, 1); g.mat('ashlar', T); g.box(a, 7.9, -5.8, b, 8.6, -2, 3, { back: false, bottom: true }); g.box(a, 15.3, -5.1, b, 16, -2, 3, { back: false, bottom: true }); g.box(a, 23.3, -4.1, b, 24.2, -1, 3, { back: false, bottom: true }); k.parapet(a, -4, b, 0, 24.2, 1.2, T); for (let x = a + 2; x < b; x += 5.1) k.pinnacle(x, -3.8, 24.2, 3.6, T, 0.6); }
  g.mat('tiles', '#c88a72').hip(-M, -1, M, 20, 24.3, 6.5, 6, 3);
  // Projecting wings with steep gabled fronts.
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -W : M, x1 = s < 0 ? -M : W, cx = (x0 + x1) / 2;
    k.mass(x0, -23, x1, 20, 0, 23, 'gothic', S, { bw: 4.2, fh: 5.75, lit: 0.55, seed: 8 + s, front: false });
    k.arches(x0 + 2, x1 - 2, 0, 7.6, 3, -23.8, { col: S, depth: 1, k: 0.85 }); g.mat('gothic', S, { lit: 0.7, seed: 4 }).wall(x1 - 2, -23, x0 + 2, -23, 7.6, 23, 5, 3);
    g.mat('ashlar', T); for (const y of [7.6, 15, 22.6]) g.box(x0 - 0.4, y, -24, x1 + 0.4, y + 0.6, -22.6, 3, { bottom: true });
    g.mat('banded', S).gable(x0 + 2, -23.4, x1 - 2, -22.4, 23.2, 11.5, 'z', 4, true); g.mat('rose', S, { lit: 0.9, seed: 2 }).wall(cx + 3.1, -23.5, cx - 3.1, -23.5, 23.6, 29.8, 1, 1);
    k.statue(cx, 34.4, -22.9, 3.4, T); g.mat('tiles', '#c88a72').gable(x0 + 1, -22.6, x1 - 1, 20, 23.2, 10.2, 'z', 3, true, 0.5);
    for (const x of [x0 + 0.6, x1 - 0.6]) { k.turret(x, -22.6, 2.1, 0, 28.5, { col: S, capH: 9, capCol: T, capLayer: 'ashlar', lit: 0.3 }); k.turret(x, 19.4, 1.7, 0, 26, { col: S, capH: 6, capCol: T, capLayer: 'ashlar' }); }
    k.turret(s * M, -4, 1.9, 0, 30, { col: S, capH: 8, capCol: T, capLayer: 'ashlar' });
  }
  // Central pavilion, octagonal drum and the great ribbed dome with Progress on top.
  k.mass(-8.5, -8.5, 8.5, 12, 0, 29, 'gothic', S, { bw: 4.25, fh: 5.8, lit: 0.6, seed: 9, front: false });
  g.mat('banded', S).archPanel(-8.5, 8.5, 0, 14, 8.2, 6, 0.9, -8.9, 1.4, 4, 7); g.mat('gothic', '#6b5a40', { lit: 0.95, seed: 1 }).wall(8, -7.4, -8, -7.4, 0, 14, 4, 2);
  g.mat('gothic', S, { lit: 0.7, seed: 6 }).wall(8.5, -8.6, -8.5, -8.6, 14, 29, 4, 2); k.clock(0, 24.4, -8.95, 2.3); g.mat('banded', S).gable(-5, -9, 5, -7.6, 29, 6, 'z', 4, true);
  k.cornice(-8.5, -8.5, 8.5, 12, 28.8, 0.8, 0.8, T, 'ashlar'); for (const x of [-8.3, 8.3]) for (const z of [-8.3, 11.8]) k.turret(x, z, 1.6, 20, 34, { col: S, capH: 6.5, capCol: T, capLayer: 'ashlar' });
  g.mat('gothic', S, { lit: 0.9, seed: 12 }).prism(0, 1.8, 8.6, 29.6, 38, 8, 2, 1.3); g.mat('ashlar', T).prism(0, 1.8, 9.4, 37.6, 38.7, 8, 2, 0.3);
  for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; k.pinnacle(Math.sin(a) * 9, 1.8 + Math.cos(a) * 9, 38.4, 4.4, T, 0.8); }
  g.flood(1, 7); g.mat('ribs', '#b7a588').dome(0, 1.8, 8.5, 38.7, { squash: 1.34, point: 0.22, seg: 32, ribs: 16, rows: 12, floors: 4 });
  g.mat('ashlar', T).prism(0, 1.8, 1.7, 50.4, 53.4, 8, 0.6, 0.8); g.mat('ashlar', T).prism(0, 1.8, 2.1, 53.2, 53.7, 8, 0.6, 0.2); k.statue(0, 53.7, 1.8, 6.3, '#d8cfb8');
  g.flood(0.25, 6); g.mat('steps', '#a59c8a').box(-9, 0, -12, 9, 0.5, -8, 3); g.mat('jali', '#3c3a36'); g.box(-M + 1, 0, -21, -11, 1.5, -20.8, 1.5); g.box(11, 0, -21, M - 1, 1.5, -20.8, 1.5);
  g.mat('plain', '#355c2c'); for (const s of [-1, 1]) g.box(s < 0 ? -M + 2 : 11, 0, -19, s < 0 ? -11 : M - 2, 0.55, -10, 4); g.mat('panel', '#ff3a20', { lit: 1 }).cbox(0, 60.1, 1.8, 0.2, 0.25, 0.2, 1);
  box(0, 8, M, 12, 30); box(-46.5, -1.5, 12.5, 21.5, 30); box(46.5, -1.5, 12.5, 21.5, 30); box(0, -4, 9, 5, 40);
};

// Barrel-vaulted train shed over the Central platforms (world coordinates).
export function cstShed(g, colliders) {
  g.at(265, 0.13, -575, 0).flood(0.12, 1);
  for (const [cx, r] of [[-15, 7.6], [0.2, 7.6], [15.4, 7.6]]) {
    const n = 8, y = 6.4, z0 = 62, z1 = -62;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI, b = ((i + 1) / n) * Math.PI, xa = cx - Math.cos(a) * r, ya = y + Math.sin(a) * r * 0.62, xb = cx - Math.cos(b) * r, yb = y + Math.sin(b) * r * 0.62;
      g.mat(i === 3 || i === 4 ? 'curtain' : 'metal', i === 3 || i === 4 ? '#c7d2d6' : '#7f8a8c', { lit: 0.5 });
      g.quad([xa, ya, z1], [xa, ya, z0], [xb, yb, z0], [xb, yb, z1], 0, 0, 30, 1); g.mat('metal', '#6a7476').quad([xa, ya - 0.05, z0], [xa, ya - 0.05, z1], [xb, yb - 0.05, z1], [xb, yb - 0.05, z0], 0, 0, 30, 1);
    }
    for (let z = z1; z <= z0; z += 15.5) { g.mat('metal', '#5d6668'); g.cbox(cx - r, 0, z, 0.35, 6.5, 0.35, 2); g.cbox(cx + r, 0, z, 0.35, 6.5, 0.35, 2); g.box(cx - r, 6.2, z - 0.1, cx + r, 6.5, z + 0.1, 1, { bottom: true }); }
  }
  colliders.addBox(242.5, -587, 0.4, 50, 0, { y1: 6, tag: 'shed' }); // open towards the street end: the way in to the platforms
}

B.bmc = (g, k, l, box) => {
  const S = '#c2ab84', T = '#ddcda9', D = '#8d7652';
  g.flood(0.8, 6);
  // Two wings folding back from the prow.
  for (const s of [-1, 1]) {
    g.push(s * 3, 0, -13, s * 0.62);
    const x0 = s < 0 ? -26 : 0, x1 = s < 0 ? 0 : 26;
    k.mass(x0, 0, x1, 15, 0, 27, 'gothic', S, { bw: 4.3, fh: 5.4, lit: 0.42, seed: 20 + s, front: false }); g.mat('verandah', S, { lit: 0.5, seed: 4 }).wall(x1, 0, x0, 0, 5.6, 27, 6, 4); k.arches(x0, x1, 0, 5.8, 5, -0.9, { col: S, depth: 0.9 });
    g.mat('ashlar', T); for (const y of [5.6, 11, 21.6, 26.7]) g.box(x0 - 0.3, y, -0.7, x1 + 0.3, y + 0.5, 0.2, 3, { bottom: true });
    g.mat('tiles', '#c0846c').hip(x0, 0, x1, 15, 27.3, 7, 6, 3, 0.4);
    const ex = s < 0 ? x0 : x1; k.mass(ex - 3.6, -1.6, ex + 3.6, 7, 0, 30, 'gothic', S, { bw: 3.6, fh: 6, lit: 0.4, seed: 6 }); g.mat('banded', S).gable(ex - 3.8, -1.9, ex + 3.8, 7, 30, 5.5, 'z', 4, true);
    for (const x of [ex - 3.6, ex + 3.6]) k.turret(x, -1.4, 1.5, 0, 33, { cap: 'onion', capH: 2.6, col: S, capCol: T, finial: 2 });
    for (let i = 1; i < 5; i++) k.pinnacle(x0 + i * 5.2, -0.4, 27.2, 4, T, 0.65);
    { const m = (x0 + x1) / 2 - s * 1.5; g.mat('gothic', S, { lit: 0.5, seed: 8 }).box(m - 3.4, 5.8, -2.6, m + 3.4, 31, 3, 5, { bottom: true, top: false }); g.mat('banded', S).gable(m - 3.8, -3.0, m + 3.8, 8, 31, 6.5, 'z', 4, true); g.mat('rose', S, { lit: 0.8 }).wall(m + 1.7, -3.1, m - 1.7, -3.1, 31.2, 34.6, 1, 1); for (const x of [m - 3.5, m + 3.5]) k.turret(x, -2.6, 1.05, 5.4, 34, { cap: 'onion', capH: 2, col: S, capCol: T, finial: 1.6 }); g.mat('ashlar', T); for (const y of [11, 21.6, 30.6]) g.box(m - 3.7, y, -2.95, m + 3.7, y + 0.5, 0, 3, { bottom: true });
      for (const x of [m - 7.6, m + 7.6]) { g.mat('gothic', S, { lit: 0.6 }).box(x - 1.5, 27, 0.4, x + 1.5, 30.6, 5, 4, { top: false }); g.mat('ashlar', T).gable(x - 1.8, 0, x + 1.8, 6, 30.6, 2.8, 'z', 4, true); } }
    g.pop();
  }
  // Central tower: porch, belfry, bulbous dome.
  k.mass(-6.6, -17, 6.6, -3.5, 0, 42, 'gothic', S, { bw: 4.4, fh: 6, lit: 0.4, seed: 33, front: false }); g.mat('gothic', S, { lit: 0.5, seed: 9 }).wall(6.6, -17, -6.6, -17, 11, 42, 3, 5);
  g.mat('banded', S).archPanel(-6.6, 6.6, 0, 11, 6.4, 5, 0.9, -17.6, 1.2, 4, 7); g.mat('door', '#7b5a34', { lit: 0.9 }).wall(6, -16.4, -6, -16.4, 0, 9, 1, 1);
  for (const y of [11, 23, 35, 41.6]) k.cornice(-6.6, -17, 6.6, -3.5, y, 0.55, 0.5, T, 'ashlar');
  k.statue(0, 11.6, -17.8, 4.4, T); g.mat('rose', S, { lit: 0.9 }).wall(2.8, -17.1, -2.8, -17.1, 25.5, 31.1, 1, 1);
  for (const x of [-6.6, 6.6]) for (const z of [-17, -3.5]) k.turret(x, z, 1.55, 0, 47, { cap: 'onion', capH: 2.7, col: S, capCol: T, finial: 2.2 });
  g.mat('gothic', S, { lit: 0.85, seed: 5 }).prism(0, -10.2, 5.6, 42, 54, 8, 1, 2); g.mat('ashlar', T).prism(0, -10.2, 6.3, 53.6, 54.6, 8, 1, 0.3); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; k.pinnacle(Math.sin(a) * 5.9, -10.2 + Math.cos(a) * 5.9, 54.4, 3.6, T, 0.6); }
  g.flood(1, 6); g.mat('ribs', '#cbbb98').dome(0, -10.2, 5.2, 54.6, { squash: 1.75, bulge: 0.2, point: 0.2, seg: 26, ribs: 16, rows: 12, floors: 3 });
  g.mat('jali', T).prism(0, -10.2, 1.1, 64.2, 66.6, 8, 0.6, 0.8); g.mat('ribs', T).dome(0, -10.2, 1.2, 66.6, { squash: 1.2, bulge: 0.15, seg: 10, ribs: 6, rows: 5, finial: 4 });
  box(0, -9, 8, 9, 60); g.flood(0);
  for (const s of [-1, 1]) { const h = s * 0.62, cx = s * 13, cz = 7.5; box(s * 3 + cx * Math.cos(h) - cz * Math.sin(h), -13 + cx * Math.sin(h) + cz * Math.cos(h), 13.5, 8.2, 30, h); }
};

B.crawford = (g, k, l, box) => {
  const S = '#cbb084', T = '#dcc9a2', R = '#8d4a34';
  g.flood(0.6, 6);
  const X = 48;
  // Long hall: banded arcade, clerestory, steep parallel roofs.
  k.mass(-X, -17, X - 12, 18, 0, 9.5, 'banded', S, { bw: 4, fh: 4, front: false, roof: null });
  k.arches(-X, X - 13, 0, 9.2, 15, -17.6, { col: S, k: 0.72, spring: 0.5, depth: 0.9, w: 0.7 }); g.push(0, 0, 0, Math.PI); k.arches(-X + 13, X, 0, 9.2, 15, -18.6, { col: S, k: 0.72, spring: 0.5, depth: 0.9, w: 0.7 }); g.pop();
  g.mat('banded', S).box(-X, 9, -18, X - 12, 10, -17, 4, { bottom: true });
  g.flood(0.3, 6);
  for (const [z0, z1] of [[-17.5, 0.2], [0.2, 18.4]]) { g.mat('tiles', '#e2b7a2').gable(-X - 0.4, z0, X - 12, z1, 9.8, 9, 'x', 3, false, 0.6); g.mat('banded', S).gableEnds(-X, z0, X - 12, z1, 9.6, 9, 'x'); const m = (z0 + z1) / 2; g.mat('office', '#b89a72', { lit: 0.5 }).box(-X + 4, 17.4, m - 1.5, X - 16, 19.6, m + 1.5, 2.2, { top: false }); g.mat('tiles', '#e2b7a2').gable(-X + 3.6, m - 2, X - 15.6, m + 2, 19.6, 1.6, 'x', 3, true, 0.2); }
  g.flood(0.7, 6);
  // Street gables.
  for (const x of [-38, -16, 6]) { g.mat('banded', S).box(x - 5.5, 0, -18.6, x + 5.5, 11, -16, 4, { back: false }); g.mat('banded', S).gable(x - 5.8, -18.9, x + 5.8, -10, 11, 8.4, 'z', 4, true); g.mat('gothic', S, { lit: 0.8, seed: 3 }).wall(x + 3.4, -19, x - 3.4, -19, 1, 10.6, 2, 1.4); g.mat('rose', S, { lit: 0.8 }).wall(x + 1.7, -19, x - 1.7, -19, 11.6, 15, 1, 1); k.pinnacle(x - 5.6, -18.6, 11, 4, T); k.pinnacle(x + 5.6, -18.6, 11, 4, T); }
  // Corner entrance and the clock tower.
  k.mass(X - 13, -20, X, 18, 0, 13, 'banded', S, { bw: 4, fh: 4.3, front: false }); k.arches(X - 13, X, 0, 8.6, 3, -20.7, { col: S, k: 0.8, depth: 0.9 }); g.mat('gothic', S, { lit: 0.7 }).wall(X, -20, X - 13, -20, 8.6, 13, 3, 1); g.mat('tiles', '#e2b7a2').hip(X - 13, -10, X, 18, 13, 6, 5, 3, 0.4);
  const cx = X - 6.5, cz = -15;
  g.mat('banded', S).box(cx - 3.8, 0, cz - 3.8, cx + 3.8, 25, cz + 3.8, 4); g.mat('ashlar', T); for (const x of [-3.8, 3.8]) for (const z of [-3.8, 3.8]) g.cbox(cx + x, 0, cz + z, 1.2, 26.4, 1.2, 4);
  g.mat('gothic', S, { lit: 0.6, seed: 2 }); for (let t = 0; t < 4; t++) { g.push(cx, 0, cz, (t * Math.PI) / 2); g.wall(1.9, -3.95, -1.9, -3.95, 13.5, 19.5, 1, 1); g.pop(); k.clock(cx + Math.sin((t * Math.PI) / 2) * 3.98, 22.4, cz - Math.cos((t * Math.PI) / 2) * 3.98, 1.9, (t * Math.PI) / 2); }
  k.cornice(cx - 3.8, cz - 3.8, cx + 3.8, cz + 3.8, 19.8, 0.4, 0.4, T, 'ashlar'); k.cornice(cx - 3.8, cz - 3.8, cx + 3.8, cz + 3.8, 25, 0.6, 0.8, T, 'ashlar'); for (const x of [-4, 4]) for (const z of [-4, 4]) k.pinnacle(cx + x, cz + z, 25.6, 4.4, T, 0.9);
  g.mat('tiles', '#e2b7a2').spire(cx, cz, 5.0, 25.6, 12.4, 4, Math.PI / 4); g.mat('metal', '#cfc8b4').cbox(cx, 37.8, cz, 0.12, 2.2, 0.12, 2);
  box(-6, 0.3, 42, 18.3, 18); box(X - 6.5, -1, 6.6, 19.5, 26);
};

B.police_hq = (g, k, l, box) => {
  const S = '#a79a86', T = '#d2c5a8'; g.flood(0.35, 0);
  k.mass(-30, -9, 30, 15, 0, 18, 'verandah', S, { bw: 4, fh: 4.5, lit: 0.55, seed: 3, roof: null }); for (const y of [4.4, 8.9, 13.4, 17.7]) k.cornice(-30, -9, 30, 15, y, 0.4, 0.4, T);
  g.mat('tiles', '#d9a68f').hip(-30, -9, 30, 15, 18.1, 6, null, 3, 0.8);
  k.mass(-6, -12, 6, 6, 0, 22, 'gothic', S, { bw: 4, fh: 5.5, lit: 0.6 }); g.mat('banded', S).gable(-6.3, -12.3, 6.3, 6, 22, 7, 'z', 4, true); for (const x of [-6, 6]) k.turret(x, -12, 1.4, 0, 25, { col: S, capH: 5, capCol: T, capLayer: 'ashlar' });
  k.flag(0, -3, 28, 9); g.flood(0); g.mat('ashlar', '#8d8372'); for (const [a, b] of [[-30, -5], [5, 30]]) g.box(a, 0, -15.4, b, 2.2, -15, 3); for (const x of [-5, 5]) { g.cbox(x, 0, -15.2, 1.1, 3.2, 1.1, 3); g.mat('panel', '#ffe2ae', { lit: 1 }).cbox(x, 3.2, -15.2, 0.6, 0.6, 0.6, 1); g.mat('ashlar', '#8d8372'); }
  box(0, 3, 30, 12, 22); box(0, -10.5, 6, 2, 22); box(-17.5, -15.2, 12.5, 0.3, 2.2); box(17.5, -15.2, 12.5, 0.3, 2.2);
};

B.rajabai = (g, k, l, box) => {
  const S = '#c8ae7e', T = '#e0cfa6', R = 4.2, q = (f) => { for (let t = 0; t < 4; t++) { g.push(0, 0, 0, (t * Math.PI) / 2); f(t); g.pop(); } }; g.flood(0.9, 6);
  // Square carriage porch, wider than the shaft that rises out of it.
  q(() => { g.mat('banded', S).archPanel(-6.6, 6.6, 0, 12, 6.2, 5.2, 0.9, -6.8, 1.6, 4, 7); g.mat('ashlar', T).gable(-4.2, -7.0, 4.2, -4, 12, 4.6, 'z', 4, true); });
  g.mat('ashlar', S).floor(-6.8, -6.8, 6.8, 6.8, 12); for (const x of [-6.4, 6.4]) for (const z of [-6.4, 6.4]) k.pinnacle(x, z, 12, 8, T, 1.3);
  // The shaft, much slimmer than the porch: pairs of tall lancets between string courses.
  q((t) => {
    g.mat('gothic', S, { lit: 0.25, seed: t }).wall(R, -R, -R, -R, 12, 51, 2, 5); g.mat('ashlar', T); for (const y of [20, 28, 36, 44]) g.box(-R - 0.3, y, -R - 0.4, R + 0.3, y + 0.5, -R + 0.2, 3, { bottom: true });
    g.mat('ashlar', S).box(-0.35, 12, -R - 0.45, 0.35, 50, -R, 3, { back: false });
  });
  for (const x of [-R, R]) for (const z of [-R, R]) { g.mat('ashlar', S).prism(x, z, 0.95, 12, 64, 8, 0.4, 12); g.mat('ashlar', T).spire(x, z, 1.25, 64, 7.5, 8); }
  // Belfry with the four dials, each under its own steep gable.
  k.cornice(-R, -R, R, R, 50.6, 0.8, 0.9, T, 'ashlar'); k.mass(-R, -R, R, R, 51, 62, 'ashlar', S, { bw: 4, fh: 4 });
  q(() => { g.mat('ashlar', T).gable(-3.5, -R - 0.5, 3.5, -R + 1, 62, 5.5, 'z', 4, true); k.pinnacle(0, -R - 0.2, 67, 2.6, T, 0.5); k.clock(0, 56.6, -R - 0.3, 3.0); });
  k.cornice(-R, -R, R, R, 61.6, 0.7, 0.9, T, 'ashlar');
  // Octagonal lantern in two stages, ringed by figures and pinnacles, then the needle.
  g.mat('gothic', S, { lit: 0.9, seed: 4 }).prism(0, 0, 3.7, 62, 72, 8, 1, 2); g.mat('ashlar', T).prism(0, 0, 4.3, 71.7, 72.5, 8, 1, 0.3);
  for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; k.statue(Math.sin(a) * 4.2, 65, Math.cos(a) * 4.2, 2.6, T, false); k.pinnacle(Math.sin(a) * 3.9, Math.cos(a) * 3.9, 72.2, 4.6, T, 0.6); }
  g.mat('gothic', S, { lit: 0.7 }).prism(0, 0, 2.5, 72.5, 77, 8, 0.7, 1); g.mat('ashlar', T).prism(0, 0, 2.9, 76.8, 77.4, 8, 1, 0.3); g.spire(0, 0, 2.7, 77.4, 15, 8); g.mat('metal', '#d8c078').cbox(0, 91.8, 0, 0.14, 2.4, 0.14, 2);
  box(0, 0, 6.8, 6.8, 60);
};

B.highcourt = (g, k, l, box) => {
  const S = '#a89c88', T = '#eadfc4', SL = '#6a6f74'; g.flood(0.62, 6);
  k.mass(-55, -14, 55, 16, 0, 22, 'gothic', S, { bw: 4.2, fh: 5.5, lit: 0.36, seed: 6, front: false, roof: null });
  // Pale-trimmed galleries, floor on floor.
  for (const [a, b] of [[-46, -13], [13, 46]]) { k.arches(a, b, 0, 6.2, 8, -17, { col: S, layer: 'ashlar', depth: 0.9, back: 2 }); g.mat('verandah', S, { lit: 0.5, seed: 9 }).wall(b, -16, a, -16, 6.4, 22, 8, 3); g.mat('ashlar', T); for (const y of [6, 11.4, 16.6, 21.7]) g.box(a, y, -17.3, b, y + 0.45, -14, 3, { back: false, bottom: true }); g.mat('roof', '#8f877a').floor(a, -17, b, -14, 22); for (let x = a + 2; x < b; x += 4.1) k.pinnacle(x, -16.8, 22.1, 3, T, 0.5); }
  g.flood(0.28, 6); g.mat('ribs', SL).hip(-55, -14, 55, 16, 22.2, 11, 9.5, 3, 0.5); g.flood(0.62, 6);
  for (const x of [-32, 32]) { g.mat('gothic', S, { lit: 0.4 }).box(x - 2.6, 21, -14.6, x + 2.6, 27, -8, 5, { top: false }); g.mat('ashlar', S).gable(x - 2.9, -14.9, x + 2.9, -5, 27, 5, 'z', 4, true); }
  for (const s of [-1, 1]) { // end pavilions
    k.mass(s * 50.5 - 5, -19, s * 50.5 + 5, 16, 0, 25, 'gothic', S, { bw: 5, fh: 6.2, lit: 0.36, seed: 3 }); g.mat('ribs', SL).hip(s * 50.5 - 5, -19, s * 50.5 + 5, 16, 25, 9, 4.6, 3, 0.4); for (const x of [-5, 5]) k.turret(s * 50.5 + x, -19, 1.4, 0, 28, { col: S, capH: 6, capCol: T, capLayer: 'ashlar' });
  }
  // Two octagonal towers with conical caps beside the central tower.
  for (const x of [-14.6, 14.6]) { g.mat('gothic', S, { lit: 0.4, seed: 4 }).prism(x, -17, 4.0, 0, 46, 8, 0.7, 8); for (const y of [11, 22, 33.5, 45.6]) g.mat('ashlar', T).prism(x, -17, 4.5, y, y + 0.6, 8, 0.6, 0.2); g.mat('jali', T).prism(x, -17, 4.4, 46.2, 47.4, 8, 1, 1); g.mat('ashlar', T).spire(x, -17, 3.9, 46.4, 15, 8); k.statue(x, 60.6, -17, 3, T); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; k.pinnacle(x + Math.sin(a) * 4.2, -17 + Math.cos(a) * 4.2, 46.2, 3.4, T, 0.5); } }
  g.mat('gothic', S, { lit: 0.4, seed: 7 }); for (const x of [-13.2, 9]) g.wall(x + 4.2, -14, x, -14, 0, 22, 1, 4);
  k.mass(-9, -18, 9, 4, 0, 44, 'gothic', S, { bw: 4.5, fh: 6.6, lit: 0.4, seed: 12, front: false, roof: null }); g.mat('gothic', S, { lit: 0.55, seed: 8 }).wall(9, -18, -9, -18, 10, 44, 4, 5); k.arches(-9, 9, 0, 10, 3, -18.8, { col: S, layer: 'ashlar', depth: 1, k: 0.9 });
  for (const y of [10, 23, 43.4]) k.cornice(-9, -18, 9, 4, y, 0.6, 0.5, T, 'ashlar'); for (const x of [-9, 9]) for (const z of [-18, 4]) k.turret(x, z, 1.5, 24, 47, { col: S, capH: 6, capCol: T, capLayer: 'ashlar' }); k.parapet(-9, -18, 9, 4, 44, 1.4, T);
  // Steep slate spire roof with a gabled dormer on each face, pinnacles and a flag.
  g.flood(0.4, 6); g.mat('ribs', SL).hip(-8.4, -17.4, 8.4, 3.4, 44, 19, 7.0, 3); k.cornice(-1.6, -10.4, 1.6, -3.6, 62.8, 0.5, 0.3, T, 'ashlar'); for (const z of [-10, -4]) k.pinnacle(0, z, 63.2, 4, T, 0.6);
  for (let t = 0; t < 4; t++) { g.push(0, 0, -7, (t * Math.PI) / 2); g.mat('gothic', S, { lit: 0.5 }).box(-2.3, 43, -10.9, 2.3, 49, -4, 5, { top: false }); g.mat('ashlar', T).gable(-2.8, -11.2, 2.8, -4, 49, 5.2, 'z', 4, true); g.pop(); }
  k.flag(0, -7, 63, 9);
  box(0, 0, 55, 16.5, 30); box(0, -8, 13, 11, 45); g.flood(0);
};

B.secretariat = (g, k, l, box) => {
  const S = '#c4a878', T = '#ddcba2'; g.flood(0.55, 6);
  k.mass(-30, -11, 30, 15, 0, 20, 'verandah', S, { bw: 4, fh: 5, lit: 0.45, seed: 9, roof: null }); for (const y of [4.8, 9.8, 14.8, 19.6]) k.cornice(-30, -11, 30, 15, y, 0.45, 0.4, T); g.mat('tiles', '#cf9a84').hip(-30, -11, 30, 15, 20, 8, 8, 3, 0.6);
  for (const s of [-1, 1]) { k.mass(s * 25 - 5, -14, s * 25 + 5, 10, 0, 22, 'gothic', S, { bw: 5, fh: 5.5, lit: 0.4 }); g.mat('banded', S).gable(s * 25 - 5.2, -14.3, s * 25 + 5.2, 10, 22, 7, 'z', 4, true); }
  k.mass(-6, -15, 6, 6, 0, 30, 'gothic', S, { bw: 4, fh: 6, lit: 0.5 }); g.mat('banded', S).gable(-6.3, -15.3, 6.3, 6.3, 30, 13, 'z', 4, true); g.mat('rose', S, { lit: 0.9 }).wall(2.6, -15.4, -2.6, -15.4, 30.5, 35.7, 1, 1); for (const x of [-6, 6]) k.turret(x, -15, 1.6, 0, 35, { col: S, capH: 8, capCol: T, capLayer: 'ashlar' });
  g.flood(0); box(0, 0, 30, 15, 26);
};

B.eros = (g, k, l, box) => {
  const C = '#f0e2c4', R = '#a8402c'; g.flood(0.7, 1);
  // Two wings meeting at a drum entrance under a stepped tower.
  for (const s of [-1, 1]) {
    g.push(s * 4, 0, -13, s * 0.72); const x0 = s < 0 ? -26 : 0, x1 = s < 0 ? 0 : 26;
    k.mass(x0, 0, x1, 13, 4.6, 20, 'deco', C, { bw: 4.3, fh: 3.85, lit: 0.45, seed: 31 + s }); g.mat('curtain', '#cfc8ba', { lit: 1, seed: 5 }).wall(x1, 0, x0, 0, 0, 4.6, 6, 1); g.mat('plain', C); g.wall(x0, 0, x0, 13, 0, 4.6); g.wall(x1, 13, x1, 0, 0, 4.6);
    for (let f = 0; f < 5; f++) { g.mat('plain', f % 2 ? R : '#f7eedb').box(x0 - 0.1, 4.4 + f * 3.85, -0.65, x1 + 0.1, 4.9 + f * 3.85, 0.1, 4, { back: false, bottom: true }); }
    g.mat('plain', '#f7eedb').box(x0 - 0.2, 3.9, -2.2, x1 + 0.2, 4.4, 0.2, 4, { bottom: true }); g.mat('plain', C).box(x0, 20, 0, x1, 21.2, 0.4, 4); g.pop();
  }
  const zc = -11;
  g.mat('deco', C, { lit: 0.6, seed: 3 }).lathe(0, zc, [[8, 4.8], [8, 20.5]], 24, 9, 0, Math.PI * 2, 4); g.mat('curtain', '#e0d2b0', { lit: 1, seed: 2 }).lathe(0, zc, [[7.6, 0], [7.6, 4.6]], 24, 9, 0, Math.PI * 2, 1);
  for (const y of [4.5, 8.5, 12.4, 16.3]) g.mat('plain', y === 4.5 ? R : '#f7eedb').lathe(0, zc, [[8, y], [y === 4.5 ? 10.2 : 8.7, y], [y === 4.5 ? 10.2 : 8.7, y + 0.5], [8, y + 0.5]], 24, 8);
  // Ziggurat crown.
  [[8.6, 20.5, 23], [7, 23, 26], [5.4, 26, 29.4], [3.8, 29.4, 33], [2.3, 33, 36.4], [1.1, 36.4, 39]].forEach(([r, a, b], i) => { g.mat('plain', i % 2 ? R : C).cyl(0, zc, r, a, b, 20, 8); g.mat('panel', '#ffc98a', { lit: 1 }).lathe(0, zc, [[r + 0.04, b - 0.32], [r + 0.04, b - 0.1]], 20, 6); });
  g.mat('plain', R); for (let i = 0; i < 6; i++) { const a = Math.PI * 0.55 + (i / 5) * Math.PI * 0.9; g.push(Math.sin(a) * 8.05, 0, zc + Math.cos(a) * 8.05, -a + Math.PI).box(-0.35, 4.8, -0.55, 0.35, 24.5, 0.4, 4).pop(); }
  g.flood(0); box(0, zc, 8, 8, 36); for (const s of [-1, 1]) { const h = s * 0.72, cx = s * 13, cz = 6.5; box(s * 4 + cx * Math.cos(h) - cz * Math.sin(h), -13 + cx * Math.sin(h) + cz * Math.cos(h), 13, 6.6, 21, h); }
};

B.wr_hq = (g, k, l, box) => {
  const S = '#8b8f92', T = '#e6e0d0'; g.flood(0.62, 1);
  k.mass(-35, -10, 35, 15, 0, 20, 'archwin', S, { bw: 4.1, fh: 5, lit: 0.45, seed: 15 }); k.arches(-29, -8, 0, 5.6, 5, -11.2, { layer: 'ashlar', col: S, k: 0.6 }); k.arches(8, 29, 0, 5.6, 5, -11.2, { layer: 'ashlar', col: S, k: 0.6 }); for (const y of [5.4, 10.2, 15, 19.7]) k.cornice(-35, -10, 35, 15, y, 0.5, 0.45, T); k.parapet(-35, -10, 35, 15, 20.2, 1.3, T);
  for (const x of [-32, 32]) for (const z of [-9.5, 13]) { g.mat('archwin', S, { lit: 0.4 }).prism(x, z, 4.2, 0, 26, 8, 0.9, 5); g.mat('plain', T).prism(x, z, 4.7, 25.7, 26.3, 8, 1, 0.2); g.mat('jali', T).prism(x, z, 3.2, 26.3, 29.4, 8, 1, 1); g.mat('ribs', '#ece8dc').dome(x, z, 3.5, 29.4, { squash: 1.1, bulge: 0.12, seg: 16, ribs: 8, rows: 7, finial: 2.6 }); }
  k.mass(-8, -14, 8, 10, 0, 27, 'archwin', S, { bw: 4, fh: 5.4, lit: 0.5 }); k.cornice(-8, -14, 8, 10, 26.7, 0.7, 0.7, T); g.mat('banded', S).archPanel(-5, 5, 0, 11, 6.4, 5, 0.75, -14.6, 0.8, 4, 6); for (const x of [-8, 8]) for (const z of [-14, 10]) k.turret(x, z, 1.4, 20, 31, { cap: 'onion', capH: 2.2, col: S, capCol: '#ece8dc' });
  g.mat('jali', T, { lit: 0.5 }).prism(0, -2, 7, 27.4, 33, 16, 1, 1.4, 0); g.mat('plain', T).prism(0, -2, 7.6, 32.8, 33.6, 16, 1, 0.2, 0); g.flood(0.85, 1); g.mat('ribs', '#f2eee2').dome(0, -2, 7.2, 33.6, { squash: 1.1, bulge: 0.12, point: 0.15, seg: 28, ribs: 16, rows: 10, finial: 4.6 });
  g.flood(0); box(0, 1, 36, 15, 26);
};

B.townhall = (g, k, l, box) => {
  const W = '#ece6d8', T = '#f6f2e8'; g.flood(0.92, 1); const Y = 6.4;
  k.mass(-40, -5, 40, 17, 0, Y, 'rustic', '#d8d0be', { bw: 1.6, fh: 1.6, roof: null }); k.mass(-39, -3, 39, 16, Y, 18, 'shutter', W, { bw: 4.4, fh: 11.6, lit: 0.45, seed: 4, roof: null }); k.cornice(-39, -5, 39, 16, 17.6, 1.6, 0.9, T); g.mat('roof', '#a59c8c').floor(-39.5, -5.5, 39.5, 16.5, 19.25); g.mat('ribs', '#8b9094').hip(-34, -2.5, 34, 14.5, 19.2, 2.2, null, 3);
  // Thirty steps.
  g.mat('steps', '#dcd5c5'); for (let i = 0; i < 15; i++) { const y = (Y * (i + 1)) / 15, z = -19 + i * 0.8; g.box(-19, y - Y / 15, z, 19, y, z + 0.8, 3, { back: false, left: false, right: false }); }
  g.mat('ashlar', W); for (const s of [-1, 1]) g.box(s < 0 ? -20.4 : 19, 0, -18, s < 0 ? -19 : 20.4, Y + 0.6, -6, 3); g.floor(-19, -7, 19, -3, Y);
  // Octastyle Doric portico and pediment, flanking colonnades.
  g.mat('plain', '#cfc7b6').floor(-15.5, -9.5, 15.5, -3, Y + 0.02); g.ceil(-15.5, -9.4, 15.5, -3, 17.4); for (let i = 0; i < 8; i++) k.column(-14 + i * 4, -8.6, 0.92, Y, 17.4, T);
  g.mat('smooth', T).box(-15.8, 17.4, -9.8, 15.8, 19.4, -3, 4, { bottom: true }); g.mat('smooth', T).gable(-16.4, -10.3, 16.4, 4, 19.4, 5.2, 'z', 4, true); g.mat('smooth', '#d5cdbd').gableEnds(-14, -10.45, 14, 4, 19.9, 4.2, 'z');
  for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) k.column(s * (18.6 + i * 4.6), -6, 0.7, Y, 17.4, T); g.mat('ashlar', W).box(s < 0 ? -40 : 16, 0, -7, s < 0 ? -16 : 40, Y, -4.8, 3, { back: false }); g.mat('smooth', T).box(s < 0 ? -40 : 16, 17.4, -7, s < 0 ? -16 : 40, 19.2, -4, 4, { bottom: true }); }
  g.flood(0); box(0, 6, 40, 11.5, 22); box(0, -8, 20, 2.6, 4); for (const s of [-1, 1]) box(s * 19.7, -12, 0.7, 6, 7); box(0, -14, 19, 4.4, 1.4, 0, true);
};

B.bse = (g, k, l, box) => {
  const C = '#c9c1b0'; g.flood(0.12, 1); k.mass(-15, -15, 15, 15, 0, 14, 'grid', C, { bw: 3.75, fh: 3.5, lit: 0.6 }); k.cornice(-15, -15, 15, 15, 13.8, 0.8, 0.6, '#ddd6c6');
  // Tower with a cylindrical front.
  const pts = [[12, 12], [12, -3]]; for (let i = 1; i < 12; i++) { const a = Math.PI / 2 - (i / 12) * Math.PI; pts.push([Math.sin(a) * 12, -3 - Math.cos(a) * 10.5]); } pts.push([-12, -3], [-12, 12]);
  g.mat('ribbon', C, { lit: 0.5, seed: 9 }); g.ring(pts, 14, 110, 3.4, 3.7); g.mat('plain', '#e2dccd'); for (let f = 0; f < 26; f++) { const y = 14 + f * 3.7; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], e = 1.045; g.quad([a[0] * e, y - 0.35, a[1] * e], [b[0] * e, y - 0.35, b[1] * e], [b[0] * e, y + 0.45, b[1] * e], [a[0] * e, y + 0.45, a[1] * e], 0, 0, 1, 0.2); g.quad([a[0] * e, y + 0.45, a[1] * e], [b[0] * e, y + 0.45, b[1] * e], [b[0], y + 0.45, b[1]], [a[0], y + 0.45, a[1]], 0, 0, 1, 0.1); } }
  g.mat('concrete', C); g.ring(pts, 110, 114, 4, 4); g.cap(pts, 114); g.cyl(0, 0, 6, 114, 118, 20, 6); g.mat('metal', '#c8c8c4').cbox(0, 118, 0, 0.3, 14, 0.3, 2); g.mat('panel', '#ff2a18', { lit: 1 }).cbox(0, 132, 0, 0.6, 0.6, 0.6, 1); l.beacons.push([0, 132.4, 0]); box(0, 0, 15, 15, 118);
};

B.rbi = (g, k, l, box) => {
  const C = '#e6e3da'; g.flood(0.14, 7); k.mass(-9, -15, 9, 15, 0, 101, 'ribbon', C, { bw: 3.6, fh: 3.75, lit: 0.42, seed: 17 }); g.mat('plain', '#f1eee6'); for (const x of [-9, -3, 3, 9]) for (const z of [-15.5, 15]) g.box(x - 0.4, 0, z, x + 0.4, 104, z + 0.5, 4); g.mat('plain', C); g.box(-9.6, 0, -4, -9, 104, 4, 4); g.box(9, 0, -4, 9.6, 104, 4, 4); g.cbox(0, 101, 0, 12, 5, 18, 4); g.mat('panel', '#ff2a18', { lit: 1 }).cbox(5, 106, 8, 0.5, 0.5, 0.5, 1); l.beacons.push([5, 106.4, 8]);
  g.flood(0.45, 1); k.mass(-17, -17, -9, 17, 0, 18, 'sash', '#cfc4ac', { bw: 3.8, fh: 4.5, lit: 0.35 }); k.mass(9, -17, 17, 17, 0, 18, 'sash', '#cfc4ac', { bw: 3.8, fh: 4.5, lit: 0.35 }); for (let i = 0; i < 5; i++) k.column(-7.6 + i * 3.8, -17, 0.6, 0, 9, '#d8cfba'); g.mat('ashlar', '#d8cfba').box(-9, 9, -18, 9, 11, -15, 4, { bottom: true }); g.flood(0); box(0, 0, 17, 17, 101);
};

B.gpo = (g, k, l, box) => {
  const S = '#b9a98c', T = '#e0d6bd'; g.flood(0.62, 6);
  k.mass(-35, -13, 35, 18, 0, 18, 'archwin', S, { bw: 4.1, fh: 6, lit: 0.42, seed: 19 }); k.arches(-31, -9, 0, 6.6, 5, -14.2, { layer: 'ashlar', col: S, k: 0.65 }); k.arches(9, 31, 0, 6.6, 5, -14.2, { layer: 'ashlar', col: S, k: 0.65 }); for (const y of [6.4, 12, 17.7]) k.cornice(-35, -13, 35, 18, y, 0.55, 0.6, T); k.parapet(-35, -13, 35, 18, 18.2, 1.4, T);
  for (const x of [-33, 33]) for (const z of [-11.5, 16]) { g.mat('verandah', S, { lit: 0.5 }).prism(x, z, 4, 0, 24, 8, 0.8, 4); g.mat('plain', T).prism(x, z, 4.6, 23.6, 24.2, 8, 1, 0.2); g.mat('ribs', T).dome(x, z, 3.9, 24.2, { squash: 0.98, bulge: 0.12, seg: 16, ribs: 10, rows: 7, finial: 2.4 }); }
  k.mass(-10, -16, 10, 12, 0, 24, 'archwin', S, { bw: 4, fh: 6, lit: 0.5 }); k.cornice(-10, -16, 10, 12, 23.7, 0.8, 0.8, T); g.mat('banded', S).archPanel(-6, 6, 0, 13, 7.6, 6, 0.72, -16.8, 1, 4, 7); for (const x of [-10, 10]) for (const z of [-16, 12]) k.turret(x, z, 1.5, 16, 29, { cap: 'onion', capH: 2.3, col: S, capCol: T });
  g.mat('verandah', S, { lit: 0.8 }).prism(0, -2, 9.6, 24.5, 30, 16, 1, 1, 0); g.mat('plain', T).prism(0, -2, 10.4, 29.7, 30.6, 16, 1, 0.2, 0); g.flood(0.85, 6); g.mat('ribs', '#cfc2a4').dome(0, -2, 9.8, 30.6, { squash: 1.0, bulge: 0.09, seg: 32, ribs: 20, rows: 11, finial: 5, floors: 3 }); g.flood(0); box(0, 2, 36, 17, 26);
};

B.museum = (g, k, l, box) => {
  const S = '#a08e74', T = '#d6c59f'; g.flood(0.7, 1);
  k.mass(-25, -9, 25, 14, 0, 14, 'verandah', S, { bw: 4.1, fh: 4.7, lit: 0.5, seed: 3 }); for (const y of [4.6, 9.3, 13.7]) k.cornice(-25, -9, 25, 14, y, 0.45, 0.6, T); k.parapet(-25, -9, 25, 14, 14.2, 1.1, T);
  for (const x of [-22.5, 22.5]) { g.mat('archwin', S, { lit: 0.4 }).prism(x, -7.5, 3.6, 0, 18.4, 8, 0.8, 4); g.mat('plain', T).prism(x, -7.5, 4.1, 18.2, 18.8, 8, 1, 0.2); g.mat('ribs', '#e8e2d2').dome(x, -7.5, 3.5, 18.8, { squash: 1.05, bulge: 0.12, seg: 16, ribs: 8, rows: 7, finial: 2 }); }
  k.mass(-7.5, -14, 7.5, 9, 0, 17.5, 'archwin', S, { bw: 3.75, fh: 5.8, lit: 0.5 }); g.mat('banded', S).archPanel(-5.4, 5.4, 0, 12.4, 7, 5.6, 0.72, -14.8, 1, 4, 7); k.cornice(-7.5, -14, 7.5, 9, 17.3, 0.7, 0.8, T); for (const x of [-7.5, 7.5]) for (const z of [-14, 9]) k.turret(x, z, 1.25, 12, 21, { cap: 'onion', capH: 2, col: S, capCol: '#e8e2d2' });
  g.mat('jali', T, { lit: 0.6 }).prism(0, -2, 7, 18, 23.4, 16, 1, 1.3, 0); g.mat('plain', T).prism(0, -2, 7.7, 23.2, 24, 16, 1, 0.2, 0); g.flood(1, 1); g.mat('ribs', '#f4f0e6').dome(0, -2, 7.2, 24, { squash: 1.08, bulge: 0.14, point: 0.12, seg: 32, ribs: 8, rows: 11, finial: 4.4 }); g.flood(0); box(0, 1, 25, 13, 18); box(0, -12, 7.5, 3, 18);
};

B.jehangir = (g, k, l, box) => {
  const C = '#d6cfc0'; g.flood(0.3, 1); k.mass(-16, -5, 16, 8, 0, 8, 'plain', C, { bw: 4, fh: 4 }); g.mat('curtain', '#d0d8da', { lit: 1, seed: 1 }).wall(13, -5.05, -13, -5.05, 0, 4, 7, 1); g.mat('concrete', '#c2bbab'); // folded-plate canopy
  for (let i = 0; i < 8; i++) { const x0 = -16 + i * 4, xm = x0 + 2, x1 = x0 + 4; for (const [a, b, ya, yb] of [[x0, xm, 4.6, 5.6], [xm, x1, 5.6, 4.6]]) { g.quad([b, yb, -10], [a, ya, -10], [a, ya, -4.8], [b, yb, -4.8], 0, 0, 1, 1); g.quad([a, ya - 0.2, -10], [b, yb - 0.2, -10], [b, yb - 0.2, -4.8], [a, ya - 0.2, -4.8], 0, 0, 1, 1); g.quad([b, yb - 0.2, -10], [a, ya - 0.2, -10], [a, ya, -10], [b, yb, -10], 0, 0, 1, 0.1); } }
  g.mat('plain', '#b9b1a0').box(-16.4, 8, -5.4, 16.4, 8.9, 8.4, 4, { bottom: true });
  box(0, 1.5, 16, 6.5, 9);
};
B.sassoon = (g, k, l, box) => {
  const S = '#d2ae66', T = '#e6d3a0'; g.flood(0.75, 6); k.mass(-14, -10, 14, 11, 0, 15.5, 'gothic', S, { bw: 4, fh: 5.2, lit: 0.55, front: false, roof: null }); k.arches(-14, 14, 0, 6, 7, -10.8, { col: S, k: 0.85 }); g.mat('gothic', S, { lit: 0.6, seed: 4 }).wall(14, -10, -14, -10, 6, 15.5, 7, 2); for (const y of [5.8, 10.6, 15.2]) g.mat('ashlar', T).box(-14.3, y, -10.9, 14.3, y + 0.45, -9.8, 3, { bottom: true });
  g.mat('tiles', '#dba58c').hip(-14, -10, 14, 11, 15.6, 6.4, null, 3, 0.5); g.mat('banded', S).box(-4, 0, -11.4, 4, 17, -8, 4); g.mat('banded', S).gable(-4.4, -11.7, 4.4, -2, 17, 7, 'z', 4, true); k.clock(0, 18.7, -11.85, 1.35); g.mat('banded', S).archPanel(-2.4, 2.4, 0, 7, 2.8, 3.4, 0.85, -11.9, 0.6, 4, 5); for (const x of [-4, 4]) k.pinnacle(x, -11.2, 17, 5, T); g.flood(0); box(0, 0.5, 14, 10.7, 18);
};

const cinema = (C, R, key, tall) => (g, k, l, box) => {
  const hx = l.w / 2, hz = l.d / 2, H = l.h; g.flood(0.55, 1);
  k.mass(-hx, -hz + 4, hx, hz, 4.8, H, 'deco', C, { bw: 4.3, fh: 4.2, lit: 0.4, seed: 14 }); g.mat('curtain', '#d8cdb8', { lit: 1, seed: 9 }).wall(hx, -hz + 4, -hx, -hz + 4, 0, 4.8, 6, 1); g.mat('plain', C); g.wall(-hx, -hz + 4, -hx, hz, 0, 4.8); g.wall(hx, hz, hx, -hz + 4, 0, 4.8); g.wall(-hx, hz, hx, hz, 0, 4.8);
  g.mat('plain', '#f3ead6').box(-hx + 1, 4.4, -hz, hx - 1, 5.6, -hz + 4.2, 4, { bottom: true }); g.mat('panel', '#ffd89a', { lit: 1 }).box(-hx + 1, 4.32, -hz + 0.4, hx - 1, 4.4, -hz + 3.6, 1, { top: false, bottom: true });
  for (let y = 8; y < H; y += 4.2) g.mat('plain', R).box(-hx - 0.1, y, -hz + 3.5, hx + 0.1, y + 0.4, -hz + 4.1, 4, { back: false, bottom: true });
  // Tall fin carrying the name.
  g.mat('plain', R).box(-1.7, 5.6, -hz + 1.4, 1.7, tall, -hz + 5, 4); g.mat('plain', C); for (const x of [-2.5, 2.5]) g.box(x - 0.5, 5.6, -hz + 2.4, x + 0.5, tall - 4, -hz + 4.6, 4); g.box(-1.0, tall, -hz + 2, 1.0, tall + 2.4, -hz + 4.4, 4); g.mat('panel', '#ff9a5a', { lit: 1 }); for (const x of [-1.72, 1.6]) g.box(x, 5.8, -hz + 1.32, x + 0.12, tall - 0.2, -hz + 1.42, 1);
  l.signs.push({ key, x: 0, y: 6.7, z: -hz - 0.1, w: 11, h: 1.9 }); l.signs.push({ key, x: 0, y: (tall + 9) / 2, z: -hz + 1.28, w: tall - 11, h: 2.2, vertical: true });
  k.cornice(-hx, -hz + 4, hx, hz, H, 0.9, 0.3, '#f3ead6'); g.mat('concrete', '#b5ab98').box(-hx + 3, H, -hz + 9, hx - 3, H + 3.5, hz - 2, 4); g.flood(0); box(0, 2, hx, hz - 2, H);
};
B.metro_cinema = cinema('#efe0c2', '#9c2f26', 'METRO', 34);

B.mantralaya = (g, k, l, box) => {
  const C = '#d8d3c6'; g.flood(0.35, 1); k.mass(-46, -12, 46, 20, 0, 27.4, 'grid', C, { bw: 3.8, fh: 3.9, lit: 0.42, seed: 23 }); g.mat('concrete', '#e6e1d4'); for (let x = -46; x <= 46; x += 7.67) g.box(x - 0.3, 0, -13, x + 0.3, 28.4, -11.8, 4); k.cornice(-46, -12, 46, 20, 27.4, 0.9, 1.4, '#e6e1d4'); k.mass(-10, -17, 10, -10, 0, 31, 'ribbon', C, { bw: 4, fh: 3.9, lit: 0.55 }); g.mat('plain', '#e6e1d4').box(-12, 4.6, -20, 12, 5.4, -12, 4, { bottom: true }); for (const x of [-11, 11]) g.cbox(x, 0, -19.2, 0.7, 4.7, 0.7, 3); k.flag(0, -13, 31, 14); g.flood(0); box(0, 4, 46, 16, 28); box(0, -13.5, 10, 3.5, 31);
};
B.vidhan = (g, k, l, box) => {
  const C = '#dcd4c0'; g.flood(0.5, 1); g.mat('grid', C, { lit: 0.45, seed: 7 }).lathe(0, 2, [[24, 0], [25.4, 22]], 40, 40, 0, Math.PI * 2, 6); g.mat('plain', '#efe8d6').lathe(0, 2, [[25.4, 22], [27, 22.4], [27, 23.8], [22, 24.6], [12, 27.4], [0, 28.2]], 40, 30); for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.28318; g.push(Math.sin(a) * 25, 0, 2 + Math.cos(a) * 25, -a).box(-0.3, 0, -0.7, 0.3, 23, 0.6, 4).pop(); }
  k.mass(13, -26, 27, -12, 0, 47, 'ribbon', C, { bw: 3.5, fh: 3.8, lit: 0.45 }); for (const [x, z] of [[13, -26], [27, -26], [13, -12], [27, -12]]) g.mat('plain', '#efe8d6').cbox(x, 0, z, 1.4, 50, 1.4, 4); g.mat('ribs', '#c9a868').spire(20, -19, 9.4, 47, 13, 4, Math.PI / 4); k.flag(20, -19, 59.6, 5); g.flood(0); box(0, 2, 20, 23, 26); box(0, 2, 24, 16, 26); box(20, -19, 7.6, 7.6, 55);
};
B.xaviers = (g, k, l, box) => {
  const S = '#a8967a', T = '#d3c39d'; g.flood(0.55, 6); k.mass(-35, -10, 35, 15, 0, 17, 'gothic', S, { bw: 4.4, fh: 5.6, lit: 0.4, seed: 27, front: false, roof: null }); k.arches(-35, -6, 0, 6, 7, -10.8, { col: S }); k.arches(6, 35, 0, 6, 7, -10.8, { col: S }); g.mat('verandah', S, { lit: 0.45 }).wall(35, -10, -35, -10, 6, 17, 16, 2); for (const y of [5.8, 11.4, 16.7]) k.cornice(-35, -10, 35, 15, y, 0.4, 0.5, T); g.mat('tiles', '#cf9a84').hip(-35, -10, 35, 15, 17.1, 7, 7, 3, 0.5);
  k.mass(-6, -14, 6, 2, 0, 30, 'gothic', S, { bw: 4, fh: 6, lit: 0.45 }); for (const x of [-6, 6]) for (const z of [-14, 2]) k.turret(x, z, 1.4, 0, 33, { col: S, capH: 6, capCol: T, capLayer: 'ashlar' }); g.mat('tiles', '#cf9a84').hip(-6, -14, 6, 2, 30, 11, 5.6, 3); for (const x of [-35, 35]) k.turret(x, -10, 1.6, 0, 21, { col: S, capH: 6, capCol: T, capLayer: 'ashlar' }); g.flood(0); box(0, 2, 35, 13, 22); box(0, -9, 6.5, 5.5, 30);
};
const hospital = (C, H, fl, cross) => (g, k, l, box) => {
  const hx = l.w / 2, hz = l.d / 2; g.flood(0.3, 7); k.mass(-hx, -hz + 3, hx, hz, 0, H, fl > 5 ? 'office' : 'verandah', C, { bw: 4.1, fh: H / fl, lit: 0.62, seed: 37 }); for (let i = 1; i <= fl; i++) k.cornice(-hx, -hz + 3, hx, hz, (i * H) / fl - 0.25, 0.3, 0.35, '#f0ece2'); g.mat('plain', '#eee9dd').box(-7, 4.4, -hz - 1.5, 7, 5.2, -hz + 3.2, 4, { bottom: true }); for (const x of [-6.4, 6.4]) g.cbox(x, 0, -hz - 1, 0.4, 4.5, 0.4, 3); g.mat('panel', '#ffffff', { lit: 1 }).box(-3, 0.1, -hz + 2.9, 3, 3.6, -hz + 3, 1);
  if (fl <= 5) g.mat('tiles', '#dba892').hip(-hx, -hz + 3, hx, hz, H, 4.5, null, 3, 0.8); else { g.mat('plain', C).cbox(0, H, 2, 14, 4, 9, 4); }
  const y = fl > 5 ? H - 5.4 : H + 0.6; g.mat('plain', '#f4f2ec').box(-3.2, y - 0.4, -hz + 2.3, 3.2, y + 6, -hz + 2.9, 4); g.mat('panel', '#ff1c14', { lit: 1 }); g.box(-0.8, y + 0.4, -hz + 2.1, 0.8, y + 5.2, -hz + 2.3, 1); g.box(-2.4, y + 2, -hz + 2.1, 2.4, y + 3.6, -hz + 2.3, 1); g.flood(0); box(0, 1.5, hx, hz - 1.5, H);
};
B.bombay_hospital = hospital('#e2ddd0', 48, 13);
B.st_george = hospital('#d9cbb0', 14, 3);
B.asvini = hospital('#ece8de', 14, 4);

Object.assign(B, H, I);
B.malabar = (g, k, l) => malabar(g, l);

// The Kala Ghoda itself: a riderless black horse on a plinth.
let night = null; // glow and lamp helpers of the build in progress
export const kalaGhoda = (g, colliders, x, z, heading) => blackHorse(g, colliders, x, z, heading, night);

// Works that belong to a landmark's setting; they share its mesh, so they cost no draw call.
const SETTING = {
  regal_cinema(g, k, c) {
    // A block takes a narrower front, then a plot further off, before it is given up.
    const plot = (x, z, w, d, hd, reach) => { for (const [e, more, last] of [[0, 0], [2, 0], [4, 6], [6, 14, 1]]) { const p = c.site(x, z, w - e, d - e / 4, hd, 'causeway_block', reach + more, !last); if (p) return { ...p, hw: w - e, hd: d - e / 4 }; } return null; };
    const s = plot(22, 574, 13, 8, 1.47, 26); if (s) arcadeBlock(g, k, s.box, s.hw, s.hd, { S: '#efdcae', T: '#fffaf0', D: '#a8432c', h: 15.8, bay: 4.2, onion: false, arch: 0.5, wall: 'verandah', awn: 1 });
    for (const [x, z, hd, hw, o] of [[74, 566, -1.65, 12, { S: '#e9b98a', T: '#fff4dc', D: '#3f7f6c', h: 15.8, arch: 0.5, wall: 'shutter', awn: 2 }], [26, 690, 1.47, 11, { S: '#cfd8c4', T: '#fffaf0', D: '#b5503a', h: 15.8, arch: 0.85, wall: 'verandah', awn: 3 }], [84, 688, -1.67, 11, { S: '#f0d38c', T: '#fff8e6', D: '#8a3a2c', h: 20.2, arch: 0.5, wall: 'archwin', awn: 4 }]]) { const b = plot(x, z, hw, 8, hd, 16); if (b) arcadeBlock(g, k, b.box, b.hw, b.hd, { bay: 4.2, onion: false, ...o }); }
    g.at(32, 0.14, 410, 0); wellington(g); c.colliders.addCircle(32, 410, 6.6, { y1: 8, tag: 'landmark', ref: { id: 'regal_cinema' } }); c.lamp(32, 402); c.lamp(32, 418); },
  // Two arcaded Gothic blocks facing each other across D. N. Road, below the Flora end.
  flora_fountain(g, k, c) { for (const [x, z, hd, o] of [[60, -166, 2.06, { S: '#d9b27c', T: '#f4e4bd', D: '#b5503a' }], [104, -146, 5.2, { S: '#a99478', T: '#eadcb8', D: '#8d8f86' }]]) { const s = c.site(x, z, 17, 9, hd, 'dn_block', 26); if (s) arcadeBlock(g, k, s.box, 17, 9, o); } },
  townhall(g, k, c) { horniman(g, k, c.F, c.colliders, c.masses); c.lamp(205, 12); },
  airindia(g, k, c) { c.F.claim(-548, 368, 27, 27, 5.236, 'airindia'); c.F.keepOpen(-522, 296, -548, 368, 12, 0.1); }, // no ordinary block may stand against it
  trident(g, k, c) { const s = c.site(-536, 414, 11.5, 11.5, 5.236, 'express', 16); if (s) express(g, s.box); },
  eros(g, k, c) { const s = c.site(-438, -137, 11.5, 11.5, 4.712, 'soona', 16); if (s) soona(g, k, s.box, 11.5); },
  gpo(g, k, c) { const s = c.site(330, -172, 17, 11, Math.PI, 'port_trust', 40); if (s) { portTrust(g, k, s.box, 17, 11); c.lamp(s.x - 8, s.z + 16); c.lamp(s.x + 8, s.z + 16); }
    const m = c.site(312, -164, 3.4, 3.4, 0, 'port_memorial', 30); if (m) { portMemorial(g, m.box); c.lamp(m.x, m.z, 0.35); }
    const h = c.site(456, -150, 10.5, 5, -Math.PI / 2, 'ballard_gatehouse', 14); if (h) { gatehouse(g, k, h.box); c.lamp(h.x - 8, h.z, 0.3); }
    const P = Math.PI, looks = [['#f0dcae', '#fff6de', '#7fae9c'], ['#b98a70', '#fff0d6', '#6f7f86'], ['#d8d3c4', '#ffffff', '#7fae9c'], ['#e8bf83', '#fff4da', '#a8503a']];
    [[402, -174, P], [316, -124, 0], [268, -172, P / 2], [346, -122, 0],[402, -122, 0], [342, -236, P / 2], [388, -224, -P / 2], [342, -296, P / 2], [390, -290, -P / 2]].forEach(([x, z, hd], i) => { const b = c.site(x, z, 13, 8, hd, 'ballard_block', 12); if (b) edwardBlock(g, k, b.box, 13, 8, looks[i % 4], 17.6 + (i % 3) * 4.2, i); }); },
  malabar(g, k, c) {
    let b = null;
    for (let x = -730; x <= -660; x += 3) for (let z = -930; z <= -850; z += 3) { if (c.map.zoneAt(x, z)?.id !== 'chowpatty' || c.F.outerDist(x, z) < 6) continue; const d = Math.hypot(x + 692, z + 880); if (!b || d < b[2]) b = [x, z, d]; }
    if (b) { tilak(g, c.colliders, b[0], b[1], 1.9); c.F.claim(b[0], b[1], 4.5, 4.5, 0, 'tilak'); c.lamp(b[0] + 5, b[1] + 2); }
    let w = null;
    for (let x = -740; x <= -620; x += 4) for (let z = -960; z <= -820; z += 4) { if (c.map.zoneAt(x, z)?.id !== 'chowpatty' || c.F.outerDist(x, z) < 9 || (b && Math.hypot(x - b[0], z - b[1]) < 17)) continue; const d = Math.hypot(x - (b ? b[0] : -692), z - (b ? b[1] : -880) - 14); if (!w || d < w[2]) w = [x, z, d]; }
    if (w) { chowpattyFair(g, c.colliders, w[0], w[1], 1.9); c.F.claim(w[0], w[1], 18, 7.5, 1.9, 'fair'); c.lamp(w[0] + 3, w[1], 0.35); }
  },
};

// Floodlight fittings along the front of the great buildings: how many, and how far out.
const FLOODS = { gateway: [4, 6], taj: [6, 5], cst: [5, 4], bmc: [4, 6], crawford: [5, 5], rajabai: [2, 6], university: [4, 5], highcourt: [6, 5], townhall: [5, 5], gpo: [4, 5], museum: [4, 5], wr_hq: [4, 5], secretariat: [3, 5], xaviers: [3, 5], sassoon: [2, 3], churchgate: [4, 3], regal_cinema: [2, 4], eros: [3, 5], police_hq: [2, 3], vidhan: [3, 5], mantralaya: [4, 5] };

// Pale building stone reads far lighter in sun than its swatch: raise it, keeping the hue.
const STONE = new Set(['ashlar', 'banded', 'gothic', 'verandah', 'archwin', 'jali', 'ribs', 'rustic', 'plain']);
function lift(g, amount) {
  const mat = g.mat.bind(g), flood = g.flood.bind(g), cache = new Map();
  g.flood = (level, id) => flood(level * 0.62, id); // lighter stone needs less light
  g.mat = (layer, col, o) => {
    if (typeof col === 'string' && STONE.has(layer)) {
      let c = cache.get(col); if (!c) { const v = rgb(col), m = Math.max(...v), f = m < 70 ? 1 : Math.min(amount, 255 / m); cache.set(col, (c = v.map((q) => Math.round(q * f)))); }
      col = c; if (layer === 'ashlar') layer = 'plain';
    }
    return mat(layer, col, o);
  };
}
const NO_LIFT = new Set([...Object.keys(H), ...Object.keys(I), 'malabar', 'eros', 'metro_cinema', 'taj_tower', 'rbi', 'bse']);

export function buildLandmarks(G, F, add) {
  const { map, colliders } = G.world, out = { signs: [], beacons: [], lamps: [], records: [], masses: [] };
  const glow = (x, y, z, c, size, intensity) => G.render?.addGlow?.(x, y, z, c, size, { intensity, street: true });
  // Pool of light on the ground. Falls back to a lamp with its head underground (light in the
  // baked street map, no visible star) when the renderer has no spill lights.
  const lamp = (x, z, power = 0.2) => { if (G.render?.spillLight) G.render.spillLight(x, z, { reach: 13, color: 0xffc890, power }); else out.lamps.push({ x, y: -9, z }); };
  night = { lamp, glow }; runFountains(G);
  // Nearest clear plot to (x, z) for an extra building; claims it and moves the pen there.
  const site = (g, x, z, hx, hz, heading, id, reach, quiet = false) => {
    const c = Math.cos(heading), s = Math.sin(heading), fits = (px, pz) => {
      for (const a of [-1, -0.5, 0, 0.5, 1]) for (const b of [-1, 0, 1]) { const qx = px + a * hx * c - b * hz * s, qz = pz + a * hx * s + b * hz * c; if (F.outerDist(qx, qz) < 0.3 || !F.isLand(qx, qz) || map.zoneAt(qx, qz)) return false; }
      return !F.overlaps(px, pz, hx, hz, heading, 0);
    };
    let best = null; for (let dx = -reach; dx <= reach; dx += 2) for (let dz = -reach; dz <= reach; dz += 2) { const d = Math.hypot(dx, dz); if (d <= reach && !(best && d >= best[2]) && fits(x + dx, z + dz)) best = [x + dx, z + dz, d]; }
    if (!best) { if (!quiet) console.warn(`landmarks: no plot for ${id}`); return null; }
    const [px, pz] = best; F.claim(px, pz, hx + 0.5, hz + 0.5, heading, id); g.at(px, 0.14, pz, heading);
    return { x: px, z: pz, box: (bx, bz, ax, az, top, rot = 0) => { const wx = px + bx * c - bz * s, wz = pz + bx * s + bz * c; colliders.addBox(wx, wz, ax, az, heading + rot, { y1: top, tag: 'landmark', ref: { id } }); out.masses.push({ x: wx, z: wz, hx: ax, hz: az, heading: heading + rot, h: top }); } };
  };
  const names = createLettering();
  for (const def of map.LANDMARKS) {
    const h = (def.heading * Math.PI) / 180, g = new Geo(), y = 0.14, l = { ...def, signs: [], beacons: [], lamps: [], glow, rng: G.rng.at('landmark', def.x, def.z) };
    const toWorld = (x, z) => ({ x: def.x + x * Math.cos(h) - z * Math.sin(h), z: def.z + x * Math.sin(h) + z * Math.cos(h) });
    if (!def.backdrop && def.id !== 'malabar') l.glow = (x, y0, z, c, size, i) => { const p = toWorld(x, z); glow(p.x, y0, p.z, c, size, i); };
    const box = (x, z, hx, hz, top, rot = 0, low = false) => {
      const p = toWorld(x, z);
      if (def.id === 'flora_fountain' && x === 0 && z === 0) colliders.addCircle(p.x, p.z, 7.2, { y1: 3, tag: 'landmark', ref: { id: def.id } });
      else colliders.addBox(p.x, p.z, hx, hz, h + rot, { y1: top, tag: 'landmark', low, ref: { id: def.id } });
      if (!low) out.masses.push({ x: p.x, z: p.z, hx, hz, heading: h + rot, h: top });
    };
    if (!NO_LIFT.has(def.id)) lift(g, 1.5);
    g.at(def.x, y, def.z, h).mat('plain', '#cccccc').flood(0);
    try { (B[def.id] || ((gg, k) => k.mass(-def.w / 2, -def.d / 2, def.w / 2, def.d / 2, 0, def.h, 'office', '#cfc6b4', {})))(g, kit(g), l, box); } catch (e) { throw new Error(`landmark ${def.id}: ${e.message}`); }
    g.at(def.x, y, def.z, h); names.build(g, def, h);
    const [nf, fd] = FLOODS[def.id] || [0, 0];
    for (let i = 0; i < nf; i++) {
      const p = toWorld((-0.42 + (0.84 * (i + 0.5)) / nf) * def.w, -def.d / 2 - fd); lamp(p.x, p.z, 0.08); if (F.outerDist(p.x, p.z) < 0.6 || !F.isLand(p.x, p.z)) continue;
      g.at(p.x, y, p.z, h).flood(0).mat('metal', '#2c2d2f').cbox(0, 0, 0, 0.8, 0.35, 0.5, 2); g.mat('panel', '#ffd9a0', { lit: 1 }).floor(-0.34, -0.2, 0.34, 0.2, 0.36, 1); glow(p.x, y + 0.5, p.z, 0xffd090, 1.1, 0.55);
    }
    SETTING[def.id]?.(g, kit(g), { F, map, colliders, lamp, site: (...a) => site(g, ...a), masses: out.masses });
    for (const s of l.signs) { const p = toWorld(s.x, s.z); out.signs.push({ ...s, x: p.x, z: p.z, y: s.y + y, heading: h + (s.rot ?? (s.back ? Math.PI : 0)) }); }
    for (const b of l.beacons) { const p = toWorld(b[0], b[2]); out.beacons.push({ x: p.x, y: b[1] + y, z: p.z }); }
    for (const b of l.lamps) { const p = toWorld(b[0], b[2]); out.lamps.push({ x: p.x, y: b[1] + y, z: p.z }); }
    add(def, g);
    out.records.push({ ...def, headingRad: h, anchor: toWorld(0, -def.d / 2 - 4), top: def.h });
  }
  const plates = names.finish(G.scene); // floodlit with the building after dark
  plates.mesh.onBeforeRender = () => { plates.mat.emissiveIntensity = 0.13 * SHARED.b[2]; };
  return out;
}

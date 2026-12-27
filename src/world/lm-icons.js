// Round 3 landmark builders: the ones that have to read from their outline alone. Same local
// space as landmarks.js (+X right, facade faces −Z, y = 0 at footpath level).
import { tube, figure, horse } from './lm-sculpt.js';
import { rgb } from './geo.js';

const TAU = Math.PI * 2;
export const I = {};

// ---------- small helpers ----------
// Flat ellipse facing −Z.
function disc(g, cx, cy, z, rx, ry = rx, seg = 18) {
  const c = g.vert(cx, cy, z, 0, 0, -1, 0.5, 0.5), i0 = g.v;
  for (let i = 0; i <= seg; i++) { const a = (i / seg) * TAU; g.vert(cx - Math.sin(a) * rx, cy + Math.cos(a) * ry, z, 0, 0, -1, 0.5, 0.5); }
  for (let i = 0; i < seg; i++) g.idx(c, i0 + i + 1, i0 + i);
}
// Eight-sided (or n-sided) tapering drum with flat faces.
function taper(g, r0, r1, y0, y1, n = 8, turn = Math.PI / n) {
  for (let i = 0; i < n; i++) {
    const a = turn + (i / n) * TAU, b = turn + ((i + 1) / n) * TAU, p = (r, t, y) => [Math.sin(t) * r, y, Math.cos(t) * r];
    g.quad(p(r0, a, y0), p(r0, b, y0), p(r1, b, y1), p(r1, a, y1), 0, 0, 1, (y1 - y0) / 3);
  }
}
// Free-standing block capitals facing −Z, x running left to right as the reader sees them.
const FONT = { R: ['1110', '1001', '1001', '1110', '1010', '1001', '1001'], E: ['1111', '1000', '1000', '1110', '1000', '1000', '1111'], G: ['0111', '1000', '1000', '1011', '1001', '1001', '0111'], A: ['0110', '1001', '1001', '1111', '1001', '1001', '1001'], L: ['1000', '1000', '1000', '1000', '1000', '1000', '1111'] };
function letters(g, word, cx, y, z, h, { gap = 0.35, d = 0.35, wide = 0.75 } = {}) {
  const w = h * wide, px = w / 4, py = h / 7, step = w * (1 + gap), x0 = cx + ((word.length - 1) * step) / 2 + w / 2;
  [...word].forEach((ch, k) => FONT[ch].forEach((row, r) => { // runs of lit cells become one bar
    for (let c = 0; c < 4; c++) { if (row[c] !== '1') continue; let e = c; while (row[e + 1] === '1') e++; const l = x0 - k * step - c * px, b = y + h - (r + 1) * py; g.box(l - (e - c + 1) * px, b, z - d, l, b + py * 1.02, z, 2, { bottom: true }); c = e; }
  }));
}

// ---------- fountain water: droplets through the shared particle system ----------
const fountains = [];
// spouts: [x, y, z, vx, vy, vz, seconds of flight, droplets a second]
function addFountain(g, reach, spouts) {
  fountains.push({ x: g.ox, z: g.oz, reach, spouts: spouts.map(([x, y, z, vx, vy, vz, t, n = 34]) => ({ x: g.ox + x * g.c - z * g.s, y: g.oy + y, z: g.oz + x * g.s + z * g.c, vx: vx * g.c - vz * g.s, vy, vz: vx * g.s + vz * g.c, t, n, due: 0 })) });
}
export function runFountains(G) {
  const scene = G.scene, prev = scene.onBeforeRender, opt = { count: 1, vx: 0, vy: 0, vz: 0, life: 1, size: 1, alpha: 1, color: 0xc4d6de }, mist = { count: 1, size: 1, speed: 0.4, up: 0.35, alpha: 0.5 };
  let frame = -1, last = 0;
  scene.onBeforeRender = function (r, s, cam, rt) {
    prev?.call(this, r, s, cam, rt);
    if (G.time.frame === frame) return; frame = G.time.frame;
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000), P = G.render?.particles, R = G.rng.fx; last = now;
    if (!P || G.time.paused) return;
    const e = G.camera.position, j = () => R.range(-0.16, 0.16);
    for (const f of fountains) {
      const d = Math.hypot(e.x - f.x, e.z - f.z); if (d > f.reach) continue;
      const k = d < f.reach * 0.5 ? 1 : 0.5, fat = 1 + d / 28; // fewer, broader drops from afar
      for (const q of f.spouts) {
        q.due += q.n * 2 * k * dt;
        for (; q.due >= 1; q.due--) {
          opt.vx = q.vx + j(); opt.vy = q.vy + j(); opt.vz = q.vz + j(); opt.life = q.t * 4.4; opt.size = 2.3 * fat; opt.alpha = 1.6;
          P.emit('rain-splash', q.x + j() * 0.3, q.y, q.z + j() * 0.3, opt);
          if (R.next() < 0.08) { mist.size = 0.7; P.emit('spray', q.x + q.vx * q.t, q.y + q.vy * q.t - 4.9 * q.t * q.t + 0.15, q.z + q.vz * q.t, mist); }
        }
      }
    }
  };
}

// ---------- Gateway of India ----------
// Real proportions: 26 m to the turret tops, about one and a half times as wide as high, the
// centre block taking half the width; the dome sits low behind the parapet.
I.gateway = (g, k, l, box) => {
  const C = '#ffd08e', T = '#ffe2ae', D = '#eeb874', J = '#d89f60', Z = 9.6, W = 17.6, E = 9.0, B = 20.2, A = 13.9;
  g.flood(0.4, 6);
  const band = (x0, x1, y, z, h = 0.4, d = 0.28) => g.box(x0, y, z - d, x1, y + h, z + 0.1, 5, { back: false, bottom: true });
  for (const turn of [0, Math.PI]) {
    g.push(0, 0, 0, turn);
    // Great arch in three stepped orders.
    g.mat('plain', C).archPanel(-8.6, 8.6, 0, B, 11.2, 9.3, 0.74, -Z, 0.9, 5, 12);
    g.mat('plain', T).archPanel(-7.0, 7.0, 0, 19.2, 10.2, 9.3, 0.74, -Z + 0.9, 0.7, 5, 12);
    g.mat('plain', D).archPanel(-6.4, 6.4, 0, 19.0, 9.2, 9.3, 0.74, -Z + 1.6, 1.8, 5, 12, true); g.mat('plain', D).archPanel(-8.6, 8.6, 0, 19, 9.2, 9.3, 0.74, -Z + 3.38, 0.02, 5, 12, true);
    // Label mould over the arch, the inscription tablet and the pierced frieze.
    g.mat('plain', T); band(-7.3, 7.3, 17.4, -Z); band(-7.3, 7.3, 19.4, -Z);
    g.mat('jali', J).wall(-3.4, -Z - 0.06, -7.2, -Z - 0.06, 17.9, 19.35, 4, 1).wall(7.2, -Z - 0.06, 3.4, -Z - 0.06, 17.9, 19.35, 4, 1);
    g.mat('plain', T).box(-3.3, 17.9, -Z - 0.16, 3.3, 19.3, -Z, 5, { back: false }); g.mat('plain', '#8a6238'); for (const y of [18.2, 18.55, 18.9]) g.box(-2.7, y, -Z - 0.19, 2.7, y + 0.13, -Z - 0.16, 5, { back: false });
    g.mat('plain', T); for (let x = -7.6; x < 7.7; x += 0.95) g.box(x - 0.17, B - 0.75, -Z - 0.7, x + 0.17, B, -Z, 2, { bottom: true, back: false });
    for (const s of [-1, 1]) {
      const m = s * A, x0 = m - 3.7, x1 = m + 3.7, z = -Z + 1.0;
      g.mat('plain', C).archPanel(x0, x1, 0, 13.4, 4.6, 5.4, 0.74, z, 1.0, 5, 9);
      g.mat('plain', T).archPanel(x0 + 0.6, x1 - 0.6, 0, 12.8, 3.9, 5.4, 0.74, z + 1.0, 1.3, 5, 9, true);
      g.mat('plain', T); band(x0, x1, 10.0, z); band(x0, x1, 12.5, z, 0.35); band(x0, m - 2.5, 2.0, z); band(m + 2.5, x1, 2.0, z);
      g.mat('jali', J).wall(x1 - 0.3, z - 0.06, x0 + 0.3, z - 0.06, 10.45, 12.45, 6, 1);
      g.mat('plain', D); for (const x of [m - 3.2, m + 3.2]) g.box(x - 0.3, 0, z - 0.28, x + 0.3, 10, z, 5, { back: false });
      g.mat('plain', T); for (let x = x0 + 0.4; x < x1; x += 0.95) g.box(x - 0.15, 12.9, z - 0.55, x + 0.15, 13.4, z, 2, { bottom: true, back: false });
    }
    g.pop();
  }
  for (const s of [-1, 1]) { // end walls
    g.push(s * W, 0, 0, s < 0 ? -Math.PI / 2 : Math.PI / 2);
    g.mat('plain', C).archPanel(-Z + 1, Z - 1, 0, 13.4, 6.6, 5.6, 0.74, 0, 2.0, 5, 9, true); g.mat('plain', T); band(-Z + 1, Z - 1, 10.4, 0); band(-Z + 1, Z - 1, 12.5, 0, 0.35); g.mat('jali', J).wall(6.6, -0.06, -6.6, -0.06, 10.85, 12.45, 8, 1);
    g.pop();
    g.mat('plain', C).wall(s * 8.6, s < 0 ? -Z : Z, s * 8.6, s < 0 ? Z : -Z, 12.8, B, 5, 1.6); g.mat('plain', D).ceil(s < 0 ? -W : 8.6, -Z + 1, s < 0 ? -8.6 : W, Z - 1, 12.6);
  }
  g.mat('plain', D).ceil(-8.6, -Z + 0.9, 8.6, Z - 0.9, 19.0);
  k.cornice(-W, -Z + 1, W, Z - 1, 13.4, 0.5, 0.75, T); k.cornice(-8.6, -Z, 8.6, Z, B, 0.55, 0.95, T);
  g.mat('plain', T);
  const merlons = (x0, x1, y, z, h) => { g.box(x0, y, z - 0.16, x1, y + h * 0.45, z + 0.16, 4); const n = Math.round((x1 - x0) / 1.05); for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) * (x1 - x0)) / n; g.box(x - 0.32, y + h * 0.45, z - 0.14, x + 0.32, y + h * 0.8, z + 0.14, 4).box(x - 0.16, y + h * 0.8, z - 0.14, x + 0.16, y + h, z + 0.14, 4); } };
  for (const s of [-1, 1]) {
    merlons(-W - 0.4, -10.4, 13.9, s * (Z - 0.6), 1.3); merlons(10.4, W + 0.4, 13.9, s * (Z - 0.6), 1.3); merlons(-7.4, 7.4, B + 0.55, s * (Z + 0.5), 1.35);
    g.push(s * (W + 0.4), 0, 0, Math.PI / 2); merlons(-Z + 0.6, Z - 0.6, 13.9, 0, 1.3); g.pop(); g.push(s * 9.1, 0, 0, Math.PI / 2); merlons(-Z + 1.4, Z - 1.4, B + 0.55, 0, 1.35); g.pop();
  }
  // The central dome on a pierced drum, clear of the parapet and higher than the turrets.
  g.mat('jali', J).prism(0, 0, 6.3, 20.7, 23.9, 16, 1, 1, 0); g.mat('plain', T).lathe(0, 0, [[6.3, 23.7], [7.0, 23.9], [7.0, 24.3], [6.1, 24.5]], 32, 12);
  g.mat('smooth', '#f3d5a6').dome(0, 0, 6.1, 24.4, { squash: 0.86, bulge: 0.05, seg: 28, ribs: 16, rows: 9, finial: 2.2 });
  // Four engaged turrets, banded and niched, each ending in a small open kiosk.
  for (const x of [-E, E]) for (const z of [-Z - 0.2, Z + 0.2]) {
    g.mat('plain', C).prism(x, z, 1.75, 0, 21.4, 8, 0.4, 5);
    g.mat('plain', T); for (const [y, r, h] of [[0, 2.15, 1.5], [1.5, 1.95, 0.3], [5.4, 1.95, 0.32], [9.6, 1.95, 0.32], [13.3, 2.1, 0.55], [17.2, 1.95, 0.32], [20.0, 2.0, 0.4], [21.0, 2.35, 0.45]]) g.prism(x, z, r, y, y + h, 8, 0.5, 0.2);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU; g.push(x + Math.sin(a) * 1.64, 0, z - Math.cos(a) * 1.64, a);
      g.mat('jali', J).wall(0.46, 0, -0.46, 0, 10.4, 12.9, 1, 2).wall(0.46, 0, -0.46, 0, 17.8, 19.8, 1, 2); g.mat('plain', D).wall(0.4, 0, -0.4, 0, 2.6, 4.9, 0.3, 1).wall(0.4, 0, -0.4, 0, 6.3, 9.1, 0.3, 1).wall(0.4, 0, -0.4, 0, 14.4, 16.7, 0.3, 1); g.pop();
      g.mat('plain', T).cyl(x + Math.sin(a) * 1.4, z + Math.cos(a) * 1.4, 0.15, 21.45, 23.5, 6, 1, false);
    }
    g.mat('plain', T).lathe(x, z, [[0.2, 23.4], [2.15, 23.45], [2.2, 23.65], [1.45, 23.9]], 16, 6);
    g.mat('smooth', '#f3d5a6').dome(x, z, 1.5, 23.8, { squash: 1.05, bulge: 0.12, seg: 16, ribs: 8, rows: 7, finial: 1.3 });
  }
  g.flood(0.3, 6); g.mat('steps', '#d9d0bd').box(-21, -0.1, -13.4, 21, 0.16, 13.4, 3);
  for (const s of [-1, 1]) for (const z of [-7.9, 7.9]) { box(s * 7.9, z, 2.3, 1.8, 24); box(s * 16.7, z, 1.1, 1.2, 15); }
};

// ---------- Flora Fountain and the Hutatma Chowk memorial ----------
I.flora_fountain = (g, k, l, box) => {
  const W = '#d3c9b4', P = '#b3a995', S = '#e6dcc6';
  g.flood(0.2, 1);
  g.mat('plain', P); g.prism(0, 0, 9.0, 0, 0.3, 16, 1, 0.1); g.prism(0, 0, 8.2, 0.3, 0.6, 16, 1, 0.1);
  g.mat('plain', W).lathe(0, 0, [[6.6, 0.6], [6.75, 0.9], [6.45, 1.3], [6.9, 1.5], [6.9, 1.7], [6.35, 1.7], [6.3, 1.2]], 40, 16);
  g.mat('smooth', '#4f8a92').lathe(0, 0, [[6.35, 1.4], [0, 1.42]], 32, 6);
  const spouts = [];
  for (let t = 0; t < 4; t++) {
    const c = Math.cos((t * Math.PI) / 2), s = Math.sin((t * Math.PI) / 2);
    const out = (r, y, v, vy, T, n, a = 0) => { const q = Math.cos(a), w = Math.sin(a), X = r * w * c + r * q * s, Q = r * w * s - r * q * c; spouts.push([X, y, Q, (X / r) * v, vy, (Q / r) * v, T, n]); };
    g.push(0, 0, 0, (t * Math.PI) / 2);
    // Pedimented niche on each face, with a big scallop shell bowl in front of it.
    g.mat('plain', W).archPanel(-1.35, 1.35, 1.2, 5.0, 1.6, 3.0, 0.5, -2.1, 0.6, 3, 7); g.mat('plain', '#8f8672').wall(0.95, -1.5, -0.95, -1.5, 1.2, 4.7, 1, 1);
    figure(g, 0, 2.2, -1.8, 2.0, 0, { col: P });
    g.mat('plain', W); g.wall(-1.35, -2.1, -1.35, -1.2, 1.2, 5, 0.3, 1); g.wall(1.35, -1.2, 1.35, -2.1, 1.2, 5, 0.3, 1); for (const e of [-1, 1]) k.column(e * 1.2, -2.35, 0.17, 1.2, 5.0, W);
    g.mat('plain', W).box(-1.7, 4.95, -2.65, 1.7, 5.3, 0, 3, { back: false, bottom: true }); g.gable(-1.7, -2.65, 1.7, 0, 5.3, 1.0, 'z', 3, true);
    g.mat('smooth', W).lathe(0, -3.7, [[0.6, 1.2], [0.32, 1.5], [0.4, 1.9], [1.35, 2.3], [1.45, 2.5], [1.2, 2.42], [0, 2.36]], 16, 5);
    for (let i = 0; i < 7; i++) { const a = ((i - 3) / 7) * 2.6; g.dome(Math.sin(a) * 1.35, -3.7 - Math.cos(a) * 1.35, 0.3, 2.35, { squash: 0.7, seg: 7, rows: 3 }); }
    out(4.9, 2.4, 0.7, 0.2, 0.46, 46); out(4.75, 2.4, 0.6, 0.2, 0.46, 30, 0.2); out(4.75, 2.4, 0.6, 0.2, 0.46, 30, -0.2);
    // Diagonals: a draped figure on a tall outlying pedestal, dolphin and scrolled buttress.
    g.push(0, 0, 0, Math.PI / 4);
    g.mat('plain', W).box(-0.8, 1.2, -4.0, 0.8, 2.5, -1.2, 3).box(-0.95, 2.5, -4.15, 0.95, 2.72, -1.2, 3, { bottom: true });
    figure(g, 0, 2.72, -3.35, 2.75, 0, { raise: t % 2, col: S, seg: 11 });
    g.mat('smooth', W); tube(g, [[0, 2.7, -2.6, 0.32], [0, 3.6, -2.35, 0.36], [0, 4.6, -1.95, 0.34], [0, 5.6, -1.75, 0.38], [0, 6.3, -1.95, 0.32], [0, 6.55, -2.25, 0.2], [0, 6.35, -2.4, 0.05]], 9);
    tube(g, [[0, 1.5, -5.35, 0.05], [0, 1.62, -5.2, 0.27], [0, 1.85, -4.85, 0.34], [0, 2.3, -4.5, 0.22], [0, 2.8, -4.5, 0.1], [0, 3.0, -4.7, 0.2], [0, 3.1, -4.8, 0.02]], 8);
    out(5.35, 1.75, 0.55, 2.4, 0.62, 30, Math.PI / 4);
    g.pop(); g.pop();
  }
  // Tapering upper stage: panelled block, one modest shell bowl, wreathed pedestal, Flora.
  g.mat('plain', W).floor(-1.7, -1.7, 1.7, 1.7, 5.32); g.box(-1.35, 5.3, -1.35, 1.35, 6.9, 1.35, 3).box(-1.6, 6.9, -1.6, 1.6, 7.15, 1.6, 3, { bottom: true });
  g.mat('smooth', W).lathe(0, 0, [[1.1, 7.15], [0.75, 7.5], [0.8, 7.75], [1.65, 8.1], [1.85, 8.35], [1.7, 8.42], [0.7, 8.25]], 24, 10);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; g.dome(Math.sin(a) * 1.7, Math.cos(a) * 1.7, 0.3, 8.2, { squash: 0.8, seg: 7, rows: 3 }); if (i % 2) spouts.push([Math.sin(a) * 1.95, 8.2, Math.cos(a) * 1.95, Math.sin(a) * 1.45, 0.3, Math.cos(a) * 1.45, 1.16, 34]); }
  g.lathe(0, 0, [[0.75, 8.2], [0.6, 8.5], [0.55, 9.0], [0.85, 9.15], [0.9, 9.35], [0, 9.35]], 16, 8);
  figure(g, 0, 9.35, 0, 4.3, 0.5, { raise: 1, col: S, seg: 14 });
  g.mat('smooth', S); tube(g, [[-0.35, 11.7, -0.5, 0.05], [-0.1, 11.45, -0.62, 0.2], [0.2, 11.5, -0.55, 0.2], [0.4, 11.75, -0.4, 0.05]], 7); // the garland she carries
  addFountain(g, 95, spouts);
  // Hutatma Chowk memorial: a farmer and a worker carrying one torch, on a tall dark plinth.
  g.flood(0.7, 1).push(0, 0, 11.3, Math.PI);
  g.mat('plain', '#7a6f66').box(-1.5, 0, -0.9, 1.5, 0.35, 0.9, 3).box(-1.05, 0.35, -0.62, 1.05, 3.0, 0.62, 3).box(-1.25, 3.0, -0.8, 1.25, 3.22, 0.8, 3, { bottom: true }); g.mat('smooth', '#c9b27a').box(-0.7, 1.2, -0.66, 0.7, 2.3, -0.62, 2, { back: false });
  const B = '#6d5238'; figure(g, -0.46, 3.22, 0, 3.0, 0.25, { robe: false, raise: 1, col: B }); figure(g, 0.55, 3.22, 0.05, 3.0, -0.2, { robe: false, col: B });
  g.mat('smooth', B).cbox(-0.02, 6.35, -0.17, 0.11, 0.95, 0.11, 1); g.lathe(-0.02, -0.17, [[0.08, 7.15], [0.24, 7.4], [0.2, 7.42]], 8, 2); g.mat('panel', '#ff8a2a', { lit: 1 }).dome(-0.02, -0.17, 0.2, 7.4, { squash: 3.2, bulge: 0.2, seg: 8, rows: 5, ribs: 2 });
  g.pop(); g.flood(0); l.glow(0, 7.8, 11.4, 0xff8a30, 0.9, 0.8);
  box(0, 0, 7, 7, 3.2, 0, true); box(0, 11.3, 1.5, 0.9, 5.4);
};

// ---------- Wellington Fountain, Regal circle ----------
// A squat tapering monument, not a pavilion: black basalt basin, cream octagon with a bronze
// battle relief on each face, raking corner buttresses, and a leafy stone crown.
export function wellington(g) {
  const K = '#6b6660', S = '#ecd6a6', T = '#fff0cd', B = '#4d4a38'; g.flood(0.42, 1);
  g.mat('plain', K); g.prism(0, 0, 6.6, 0, 0.28, 8, 2, 0.1); g.prism(0, 0, 6.0, 0.28, 0.56, 8, 2, 0.1);
  taper(g, 5.3, 5.05, 0.56, 1.35); g.mat('plain', T); taper(g, 5.25, 5.25, 1.35, 1.6); g.lathe(0, 0, [[5.2, 1.6], [4.5, 1.6], [4.45, 0.9]], 8, 8, Math.PI / 8, TAU + Math.PI / 8);
  g.mat('smooth', '#4f8a92').lathe(0, 0, [[4.6, 1.3], [0, 1.32]], 16, 5);
  g.mat('plain', K); taper(g, 3.5, 3.3, 0.6, 2.0); g.mat('plain', T); taper(g, 3.55, 3.3, 2.0, 2.25); g.mat('plain', S); taper(g, 2.95, 2.55, 2.25, 5.3);
  const spouts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU; g.push(0, 0, 0, a);
    // Relief: frame, bronze field, and a press of small raised figures.
    const lean = (y, o) => -(2.95 - ((y - 2.25) / 3.05) * 0.4) * Math.cos(Math.PI / 8) - o, slab = (x0, x1, y0, y1, o) => g.quad([x1, y0, lean(y0, o)], [x0, y0, lean(y0, o)], [x0, y1, lean(y1, o)], [x1, y1, lean(y1, o)], 0, 0, 1, 1);
    g.mat('plain', T); slab(-0.88, 0.88, 2.5, 5.0, 0.05); g.mat('smooth', B); slab(-0.7, 0.7, 2.7, 4.75, 0.09);
    g.mat('smooth', '#7c7552'); for (let j = 0; j < 5; j++) { const x = -0.5 + j * 0.25, y = 2.85 + ((i * 3 + j * 5) % 4) * 0.1; tube(g, [[x, y, lean(y, 0.1), 0.03], [x, y + 0.45, lean(y + 0.45, 0.1), 0.12], [x + 0.03, y + 0.85, lean(y + 0.85, 0.12), 0.11], [x + 0.03, y + 1.05, lean(y + 1.05, 0.12), 0.1], [x + 0.03, y + 1.2, lean(y + 1.2, 0.1), 0.02]], 6); }
    // Lion mask on the upper drum spitting into the basin.
    g.mat('smooth', '#8a7a4a').dome(0, -2.0, 0.3, 6.0, { squash: 1, seg: 8, rows: 4 }); g.lathe(0, -2.0, [[0.02, 5.72], [0.24, 5.82], [0.3, 6.0]], 8, 2);
    if (i % 2 === 0) spouts.push([Math.sin(a) * 2.35, 5.95, -Math.cos(a) * 2.35, Math.sin(a) * 1.75, 0.5, -Math.cos(a) * 1.75, 1.0, 40]);
    g.pop();
    // Raking buttress on the corner, with a scrolled head and an acorn.
    g.push(0, 0, 0, a + Math.PI / 8); const w = 0.27, f = [[2.2, -4.0], [2.5, -4.0], [4.6, -3.0], [5.3, -3.0]];
    g.mat('plain', T); for (let j = 0; j < 3; j++) { const [y0, z0] = f[j], [y1, z1] = f[j + 1]; g.quad([w, y0, z0], [-w, y0, z0], [-w, y1, z1], [w, y1, z1]); g.quad([-w, y0, z0], [-w, y0, -2.4], [-w, y1, -2.4], [-w, y1, z1]); g.quad([w, y0, -2.4], [w, y0, z0], [w, y1, z1], [w, y1, -2.4]); }
    g.mat('plain', K).box(-0.36, 0.6, -4.15, 0.36, 2.2, -2.8, 3); g.mat('smooth', T).lathe(0, -2.85, [[0.3, 5.6], [0.16, 5.75], [0.3, 6.0], [0.22, 6.3], [0, 6.6]], 8, 2); g.pop();
  }
  g.mat('plain', T); taper(g, 2.7, 3.15, 5.3, 5.45); taper(g, 3.2, 3.2, 5.45, 5.7); g.prism(0, 0, 3.2, 5.69, 5.7, 8, 1, 0.1); g.mat('plain', S); taper(g, 2.15, 2.0, 5.7, 6.7); g.mat('plain', T); taper(g, 2.1, 2.5, 6.7, 6.85); taper(g, 2.5, 2.5, 6.85, 7.05); g.prism(0, 0, 2.5, 7.04, 7.05, 8, 1, 0.1);
  // Concave stone roof, ribbed, sweeping up into the foliage crown.
  const roof = [[2.2, 7.05], [1.55, 7.45], [1.1, 8.0], [0.82, 8.7], [0.7, 9.3]]; g.mat('ribs', S); for (let j = 0; j < 4; j++) taper(g, roof[j][0], roof[j + 1][0], roof[j][1], roof[j + 1][1]);
  g.mat('plain', T); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i / 8) * TAU, p = roof.map(([r, y], j) => [Math.sin(a) * (r + 0.03), y, Math.cos(a) * (r + 0.03), 0.12 - j * 0.012]); tube(g, p, 5); for (const [r, y] of [[1.65, 7.6], [1.18, 8.15], [0.92, 8.8]]) g.dome(Math.sin(a) * r, Math.cos(a) * r, 0.14, y, { squash: 1.6, seg: 6, rows: 3 }); }
  for (const [n, r, y, h, q] of [[8, 0.7, 9.25, 0.75, 0], [8, 0.55, 9.7, 0.8, 0.39], [6, 0.35, 10.2, 0.8, 0.2]]) for (let i = 0; i < n; i++) { const a = q + (i / n) * TAU, s = Math.sin(a), c = Math.cos(a); tube(g, [[s * r * 0.7, y, c * r * 0.7, 0.14], [s * r * 1.15, y + h * 0.45, c * r * 1.15, 0.2], [s * r * 1.5, y + h * 0.85, c * r * 1.5, 0.12], [s * r * 1.85, y + h * 0.8, c * r * 1.85, 0.02]], 5); }
  g.lathe(0, 0, [[0.65, 9.2], [0.5, 10.4], [0.34, 10.9], [0.4, 11.15], [0, 11.8]], 10, 3); g.flood(0);
  addFountain(g, 95, spouts);
}

// ---------- Regal Cinema ----------
I.regal_cinema = (g, k, l, box) => {
  const C = '#f8ebcb', W = '#fffaf0', R = '#b8301f', T = '#27646e', X = 13, F = -10, H = 14.4, LINES = [5.0, 8.6, 9.15, 9.7, 12.9, 13.45, H];
  g.flood(0.4, 1);
  k.mass(-X, F + 2, X, 14, 4.8, H, 'deco', C, { bw: 4.3, fh: 4.8, lit: 0.45, seed: 14 });
  g.mat('curtain', '#d8e2e0', { lit: 1, seed: 9 }).wall(X, F + 2, -X, F + 2, 0, 4.8, 8, 1); g.mat('plain', C); g.wall(-X, F + 2, -X, 14, 0, 4.8); g.wall(X, 14, X, F + 2, 0, 4.8); g.wall(-X, 14, X, 14, 0, 4.8);
  // Streamlined wings: triple speed lines wrapping round corners.
  for (const y of LINES) g.mat('plain', y < 6 || y === H ? R : W).box(-X - 0.25, y, F + 1.6, X + 0.25, y + 0.28, 14.2, 5, { back: false, bottom: true });
  for (const s of [-1, 1]) { g.mat('deco', C, { lit: 0.5, seed: 5 }).lathe(s * (X - 2.6), F + 2.4, [[3, 4.8], [3, H]], 20, 5, 0, TAU, 2); for (const y of LINES) g.mat('plain', y < 6 || y === H ? R : W).lathe(s * (X - 2.6), F + 2.4, [[3, y], [3.4, y], [3.4, y + 0.28], [2.9, y + 0.28]], 20, 5); }
  // Broad stepped frontispiece: seven full-height piers with tall glazing between them.
  for (const [w, h, d] of [[8.6, 18.2, 0.9], [7.0, 20.0, 0.45], [5.4, 21.8, 0]]) { g.mat('plain', C).box(-w, 4.8, F + d, w, h, 5, 5); g.mat('plain', W).box(-w - 0.15, h, F + d - 0.15, w + 0.15, h + 0.35, 5.1, 5, { bottom: true }); }
  for (let i = -3; i < 3; i++) { const x = (i + 0.5) * 1.6; g.mat('curtain', '#a8d4d2', { lit: 1, seed: 7 }).wall(x + 0.55, F - 0.04, x - 0.55, F - 0.04, 11.4, 20.4, 1, 5); }
  for (let i = -3; i <= 3; i++) { const t = 22.6 + (3 - Math.abs(i)) * 0.55; g.mat('plain', W).box(i * 1.6 - 0.25, 11.2, F - 0.7, i * 1.6 + 0.25, t, F, 5, { back: false, bottom: true }); g.mat('panel', '#ff6a3a', { lit: 1 }).box(i * 1.6 - 0.05, 11.4, F - 0.74, i * 1.6 + 0.05, t - 0.2, F - 0.7, 1, { back: false }); }
  // The name in free-standing letters against the sky.
  g.mat('metal', '#5c6163'); for (const x of [-6.4, -2.1, 2.1, 6.4]) g.cbox(x, 21, F + 1.4, 0.16, 6.6, 0.16, 2); for (const y of [24.0, 26.2]) g.box(-6.9, y, F + 1.32, 6.9, y + 0.12, F + 1.44, 2, { bottom: true });
  g.mat('panel', '#f0301c', { lit: 1 }); letters(g, 'REGAL', 0, 24.4, F + 1.2, 3.5);
  // Blade sign on the corner, read from up and down the road.
  g.mat('plain', T).box(10.2, 6.6, F - 2.6, 10.8, 20.4, F + 0.2, 4, { bottom: true }); g.mat('panel', '#ffb45a', { lit: 1 }).box(10.12, 6.5, F - 2.72, 10.88, 20.5, F - 2.6, 1);
  l.signs.push({ key: 'REGAL', x: 10.86, y: 13.5, z: F - 1.2, w: 13.2, h: 2.4, vertical: true, rot: Math.PI / 2 }, { key: 'REGAL', x: 10.14, y: 13.5, z: F - 1.2, w: 13.2, h: 2.4, vertical: true, rot: -Math.PI / 2 }, { key: 'REGAL', x: 0, y: 5.38, z: F - 4.2, w: 10, h: 1.0 });
  // Marquee with running lights, and the hand-painted film hoarding across the front.
  g.mat('plain', W).box(-9.6, 4.6, F - 4, 9.6, 6.2, F + 2.2, 4, { bottom: true }); g.mat('panel', '#ffd89a', { lit: 1 }).box(-9.4, 4.52, F - 3.8, 9.4, 4.6, F + 1.8, 1, { top: false, bottom: true }); for (let x = -9.2; x < 9.4; x += 0.72) { g.cbox(x, 4.72, F - 4.06, 0.18, 0.14, 0.1, 1); g.cbox(x, 5.98, F - 4.06, 0.18, 0.14, 0.1, 1); }
  const z = F - 1.2, q = (x0, x1, y0, y1, c, o) => g.mat('smooth', c).wall(x1, z - o, x0, z - o, y0, y1, 1, 1);
  g.mat('plain', '#5a4632').box(-8.8, 6.2, z, 8.8, 11.0, z + 0.4, 4);
  [['#e0962a', '#7a1f16', '#b86f42'], ['#1f5a78', '#e6c04a', '#a8623a'], ['#a82a2a', '#f0d9a0', '#c98454']].forEach(([bg, ink, skin], i) => {
    const x = -5.75 + i * 5.75; q(x - 2.75, x + 2.75, 6.4, 10.8, bg, 0.02); q(x - 2.75, x + 2.75, 6.4, 7.3, ink, 0.04); for (let j = 0; j < 5; j++) q(x - 1.9 + j * 0.8, x - 1.35 + j * 0.8, 6.6, 7.1, bg, 0.06);
    for (const [dx, r] of i === 1 ? [[0, 1.25]] : [[-0.9, 1.05], [1.05, 0.9]]) { g.mat('smooth', '#1c1512'); disc(g, x + dx, 9.25, z - 0.05, r * 0.95, r * 1.12); g.mat('smooth', skin); disc(g, x + dx, 9.0, z - 0.07, r * 0.72, r * 0.95); g.mat('smooth', '#1c1512'); for (const e of [-1, 1]) disc(g, x + dx + e * r * 0.28, 9.15, z - 0.09, r * 0.14, r * 0.07, 8); disc(g, x + dx, 8.72, z - 0.09, r * 0.3, r * (dx > 0 ? 0.05 : 0.09), 8); }
  });
  g.flood(0); g.mat('panel', '#ffe0a8', { lit: 1 }).box(-8.6, 11.1, z - 0.5, 8.6, 11.2, z - 0.3, 1);
  box(0, 2, X, 12, 15); box(0, F + 0.8, 8.6, 1.6, 22);
};

// ---------- Churchgate: the painted portrait on the blank stair tower ----------
// Fine mosaic, x0..x1 by y0..y1 on the plane z: shards of colour behind an old man's smiling,
// bespectacled face.
export function portrait(g, rng, x0, x1, y0, y1, z) {
  const pal = ['#d8432f', '#f0a02c', '#2f7fa8', '#38a088', '#f2d15a', '#7a4a9c', '#e8743c', '#2a4f7c'].map(rgb), cs = (x1 - x0) / 6, shard = new Map();
  const at = (x, y) => { const a = (x - x0) / cs, b = (y - y0) / cs, i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, key = i * 100 + j * 2 + ((i + j) % 2 ? +(u > v) : +(u + v > 1)); let c = shard.get(key); if (!c) shard.set(key, (c = rng.pick(pal))); return c; };
  for (let i = 0; i < 6; i++) for (let j = 0; y0 + j * cs < y1 - 0.01; j++) {
    const a = x0 + i * cs, b = a + cs, c = y0 + j * cs, d = Math.min(y1, c + cs), e = cs * 0.2; g.mat('smooth', at((i + j) % 2 ? b - e : b - e, (i + j) % 2 ? c + e : d - e));
    if ((i + j) % 2) { g.tri([b, c, z], [a, c, z], [b, d, z]); g.mat('smooth', at(a + e, d - e)); g.tri([a, c, z], [a, d, z], [b, d, z]); } else { g.tri([b, c, z], [a, d, z], [b, d, z]); g.mat('smooth', at(a + e, c + e)); g.tri([b, c, z], [a, c, z], [a, d, z]); }
  }
  // Tone 0..1 stained with the shard behind it, so the colours run through the face.
  const cx = (x0 + x1) / 2, cy = y1 - 10.6, stain = (t, x, y, k = 0.22) => at(x, y).map((q) => Math.min(255, Math.round(255 * t * t * 0.78 + q * k * (0.4 + t))));
  // Homespun shawl over the shoulders, in folds.
  for (let i = 0; i < 26; i++) { const f = (n) => { const u = n / 13 - 1; return [cx - u * 7.7, cy - 6.0 - 5.2 * Math.abs(u) ** 1.5]; }, a = f(i + 1), b = f(i), t = 0.80 + 0.17 * Math.sin(i * 1.9); g.mat('smooth', stain(t, (a[0] + b[0]) / 2, cy - 9, 0.12)); g.quad([b[0], y0, z - 0.03], [a[0], y0, z - 0.03], [a[0], a[1], z - 0.03], [b[0], b[1], z - 0.03]); }
  g.mat('smooth', stain(0.5, cx, cy - 7)); disc(g, cx, cy - 6.4, z - 0.05, 2.7, 2.6);
  for (const e of [-1, 1]) { g.mat('smooth', stain(0.66, cx + e * 5, cy)); disc(g, cx + e * 5.0, cy - 0.7, z - 0.06, 1.25, 2.0); g.mat('smooth', stain(0.36, cx + e * 5, cy)); disc(g, cx + e * 5.05, cy - 0.8, z - 0.08, 0.6, 1.25); }
  const R = (t) => { const d = Math.max(0, -Math.cos(t)); return [4.9 * (1 - 0.30 * d * d), Math.cos(t) > 0 ? 6.0 : 6.6]; }, N = 48, M = 12; // bald crown, narrow jaw
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const P = (t, q) => { const [rx, ry] = R(t); return [cx - Math.sin(t) * rx * q, cy + Math.cos(t) * ry * q, z - 0.1]; }, a = (i / N) * TAU, b = ((i + 1) / N) * TAU, m = P((a + b) / 2, (j + 0.5) / M), q = (j + 0.5) / M;
    g.mat('smooth', stain(0.86 - 0.42 * q ** 3 + 0.05 * (m[0] - cx) / 4.9, m[0], m[1])); g.quad(P(a, j / M), P(b, j / M), P(b, (j + 1) / M), P(a, (j + 1) / M));
  }
  const D = (c, x, y, rx, ry, o) => { g.mat('smooth', c); disc(g, cx + x, cy + y, z - o, rx, ry); }, dark = '#241a18', mid = '#8d7468', pale = '#fffdf6';
  for (const [y, w] of [[3.5, 2.0], [2.9, 2.4]]) D(mid, 0, y, w, 0.09, 0.13); // forehead lines
  for (const e of [-1, 1]) {
    D(mid, e * 1.95, -0.3, 1.45, 1.3, 0.13); D('#d9c4b2', e * 1.95, -0.55, 1.3, 1.1, 0.14); D(pale, e * 1.95, 0.0, 0.85, 0.36, 0.16); D(dark, e * 1.95, 0.02, 0.36, 0.36, 0.18); D('#ece8e0', e * 1.95, 1.85, 1.35, 0.26, 0.16); // eye and white brow
    D(mid, e * 2.75, -3.3, 0.16, 1.1, 0.13); D(dark, e * 0.5, -2.15, 0.26, 0.16, 0.18);
  }
  D('#e6d0bc', 0, -1.1, 0.62, 1.7, 0.15); D('#dcc2ac', 0, -1.85, 0.98, 0.52, 0.16);
  D('#5a3a34', 0, -3.55, 1.45, 0.6, 0.14); D('#b08474', 0, -4.2, 1.05, 0.24, 0.15); for (const e of [-1, 1]) D(pale, e * 0.95, -2.95, 1.3, 0.5, 0.2); // smile under the moustache
  g.mat('smooth', '#0c0b0e');
  for (const e of [-1, 1]) for (let i = 0; i < 28; i++) { const p = (q, t) => [cx + e * 1.95 - Math.sin(t) * q, cy - 0.05 + Math.cos(t) * q, z - 0.24], a = (i / 28) * TAU, b = ((i + 1) / 28) * TAU; g.quad(p(1.5, a), p(1.5, b), p(1.84, b), p(1.84, a)); }
  g.box(cx - 0.35, cy + 0.2, z - 0.24, cx + 0.35, cy + 0.5, z, 2); for (const e of [-1, 1]) g.box(cx + Math.min(e * 3.7, e * 4.7), cy + 0.1, z - 0.24, cx + Math.max(e * 3.7, e * 4.7), cy + 0.4, z, 2);
}

// ---------- Kala Ghoda: a riderless black horse on a tall stone plinth ----------
// Black, but not so black that the uplighters cannot pick it out at night.
export function blackHorse(g, colliders, x, z, heading, night) {
  heading += 1.3; g.at(x, 0.14, z, heading).flood(0.75, 1);
  g.mat('steps', '#d8d0c0').box(-2.7, 0, -3.6, 2.7, 0.22, 3.6, 3); g.mat('plain', '#e8dfca').box(-2.2, 0.22, -3.1, 2.2, 0.6, 3.1, 3).box(-1.35, 0.6, -2.3, 1.35, 4.3, 2.3, 4).box(-1.65, 4.3, -2.6, 1.65, 4.6, 2.6, 4, { bottom: true });
  g.mat('smooth', '#5b4a2c').box(-0.9, 1.7, -2.36, 0.9, 2.8, -2.3, 2);
  g.flood(0); g.mat('panel', '#ffd9a0', { lit: 1 }); for (const s of [-1, 1]) for (const e of [-1.6, 0, 1.6]) g.cbox(s * 2.45, 0.22, e, 0.3, 0.18, 0.5, 1);
  g.flood(1, 1).push(0, 4.6, 0).mat('smooth', '#6e6974'); horse(g, 2.05); g.pop(); g.flood(0);
  for (const s of [-1, 1]) { const c = Math.cos(heading), q = Math.sin(heading); night?.glow(x + s * 2.5 * c, 0.6, z + s * 2.5 * q, 0xffd090, 1.2, 0.6); night?.lamp(x + s * 3.4 * c, z + s * 3.4 * q, 0.35); }
  colliders.addBox(x, z, 2.2, 3.1, heading, { y1: 4.6, tag: 'statue' });
}

// ---------- Ballard Estate ----------
// The port's war memorial: a fluted column with a lion's-head collar and a lantern on top.
export function portMemorial(g, box) {
  const S = '#e9dcc0', T = '#fff4dc', B = '#5b5a44'; g.flood(0.6, 1);
  g.mat('steps', '#cfc4ae'); [3.4, 2.8, 2.2].forEach((r, i) => g.prism(0, 0, r, i * 0.26, (i + 1) * 0.26, 8, 1, 0.2));
  g.mat('plain', S).cbox(0, 0.78, 0, 2.3, 2.6, 2.3, 3); g.mat('plain', T).cbox(0, 3.38, 0, 2.7, 0.3, 2.7, 3, { bottom: true }); g.mat('smooth', B); for (let t = 0; t < 4; t++) { g.push(0, 0, 0, (t * Math.PI) / 2).box(-0.8, 1.3, -1.2, 0.8, 2.9, -1.15, 2, { back: false }); g.pop(); }
  g.mat('plain', T).lathe(0, 0, [[1.0, 3.68], [1.05, 3.9], [0.82, 4.1]], 16, 4); g.mat('plain', S); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, p = (r, t, y) => [Math.sin(t) * r, y, Math.cos(t) * r]; g.quad(p(0.8, a, 4.1), p(0.7, a + 0.2, 4.1), p(0.58, a + 0.2, 12.4), p(0.66, a, 12.4)); g.quad(p(0.7, a + 0.2, 4.1), p(0.8, a + 0.393, 4.1), p(0.66, a + 0.393, 12.4), p(0.58, a + 0.2, 12.4)); }
  g.mat('plain', T).lathe(0, 0, [[0.66, 12.3], [0.95, 12.6], [1.0, 12.9], [0.7, 13]], 16, 4); g.cbox(0, 13, 0, 1.9, 0.3, 1.9, 2, { bottom: true });
  for (let t = 0; t < 4; t++) { g.push(0, 0, 0, (t * Math.PI) / 2 + Math.PI / 4); g.mat('smooth', B).dome(0, -0.72, 0.28, 9.6, { seg: 8, rows: 4 }); g.lathe(0, -0.72, [[0.02, 9.3], [0.24, 9.42], [0.28, 9.6]], 8, 2); g.mat('plain', T).cbox(0, 13.3, -0.72, 0.18, 1.5, 0.18, 2); g.pop(); }
  g.mat('panel', '#ffe2ae', { lit: 1 }).cyl(0, 0, 0.5, 13.3, 14.7, 8, 2); g.mat('smooth', B).dome(0, 0, 1.0, 14.75, { squash: 0.8, seg: 12, rows: 5, finial: 1.6 }); g.mat('plain', T).prism(0, 0, 1.15, 14.6, 14.8, 8, 1, 0.1); g.flood(0); box(0, 0, 2.2, 2.2, 14);
}
// Ballard Bunder gatehouse: a rusticated arch between low lodges, under a clock stage and dome.
export function gatehouse(g, k, box) {
  const S = '#e8cf9c', T = '#fff0cc'; g.flood(0.6, 6);
  for (const t of [0, Math.PI]) { g.push(0, 0, 0, t); g.mat('rustic', S).archPanel(-4.6, 4.6, 0, 9.6, 5, 4.6, 0.5, -4, 1.2, 4, 9); g.mat('plain', T).gable(-5, -4.5, 5, -3, 10.4, 2.6, 'z', 4, true); for (const x of [-3.7, 3.7]) k.column(x, -4.4, 0.42, 0, 9.6, T); g.pop(); }
  g.mat('plain', S).wall(-4.6, -4, -4.6, 4, 0, 9.6).wall(4.6, 4, 4.6, -4, 0, 9.6).wall(-2.5, 4, -2.5, -4, 0, 5).wall(2.5, -4, 2.5, 4, 0, 5); k.cornice(-4.6, -4, 4.6, 4, 9.6, 0.8, 0.7, T);
  for (const s of [-1, 1]) { const a = s < 0 ? -10.5 : 4.6, b = s < 0 ? -4.6 : 10.5; k.mass(a, -3.4, b, 3.4, 0, 6, 'sash', S, { bw: 2.95, fh: 6, lit: 0.6, seed: 4 }); k.cornice(a, -3.4, b, 3.4, 5.8, 0.6, 0.5, T); k.parapet(a, -3.4, b, 3.4, 6.4, 0.9, T); }
  g.mat('plain', S).prism(0, 0, 3.7, 10.4, 14.6, 8, 1, 1); for (let t = 0; t < 4; t++) { const a = (t * Math.PI) / 2; k.clock(Math.sin(a) * 3.5, 12.9, -Math.cos(a) * 3.5, 1.15, a); } g.mat('plain', T).prism(0, 0, 4.2, 14.4, 15, 8, 1, 0.2);
  g.mat('smooth', '#8fb0a0').dome(0, 0, 3.6, 15, { squash: 1.08, seg: 24, ribs: 12, rows: 9 }); g.mat('plain', T).prism(0, 0, 0.6, 18.7, 20.2, 8, 0.4, 0.4); g.dome(0, 0, 0.72, 20.2, { squash: 1.1, seg: 10, rows: 4, finial: 2 }); g.flood(0);
  for (const s of [-1, 1]) box(s * 6.5, 0, 4, 4.2, 9);
}

// ---------- The airline tower at Nariman Point ----------
// A pure white slab: close full-height ribs that arch together at the top, blank ends, and a
// great red box on the roof with the archer wheel over it.
I.airindia = (g, k, l, box) => {
  const C = '#ffffff', N = 11, X = 20, Z = 8.5, Y = 100, w = (2 * X) / N, TURN = 0.52; g.flood(0.36, 7);
  k.mass(-24, -13, 24, 13, 0, 7, 'ribbon', C, { bw: 4.4, fh: 3.5, lit: 0.8 }); k.cornice(-24, -13, 24, 13, 6.8, 0.9, 1, C, 'smooth');
  g.push(0, 0, 0, TURN); // broadside to the curve of Marine Drive, over its square podium
  k.mass(-X, -Z, X, Z, 7, Y - 4, 'bronze', '#ffffff', { bw: w / 2, fh: 3.75, lit: 0.45, seed: 29 });
  for (const t of [0, Math.PI]) {
    g.push(0, 0, 0, t); g.mat('smooth', C);
    for (let i = 0; i <= N; i++) g.box(-X + i * w - 0.62, 7, -Z - 1.3, -X + i * w + 0.62, Y - 4, -Z, 6, { back: false });
    for (let i = 0; i < N; i++) g.archPanel(-X + i * w, -X + (i + 1) * w, Y - 8, Y, w - 1.24, Y - 6.4, 0.5, -Z - 1.3, 1.3, 6, 6);
    for (let f = 0; f < 23; f++) g.box(-X, 10 + f * 3.75, -Z - 0.35, X, 10.9 + f * 3.75, -Z, 6, { back: false, bottom: true });
    g.pop();
  }
  g.mat('smooth', C); for (const s of [-1, 1]) g.box(s < 0 ? -X - 3 : X, 7, -Z - 1.3, s < 0 ? -X : X + 3, Y + 3, Z + 1.3, 6); g.box(-X, Y - 4, -Z, X, Y, Z, 6);
  g.flood(0); g.mat('metal', '#9a9a96'); for (const x of [-13, 0, 13]) g.cbox(x, Y, 0, 0.7, 3, 6, 3); g.mat('plain', '#c0161c').box(-17, Y + 3, -6, 17, Y + 12, 6, 5, { bottom: true });
  g.mat('panel', '#ff3420', { lit: 1 }); for (const y of [Y + 2.8, Y + 11.9]) g.box(-17.15, y, -6.15, 17.15, y + 0.35, 6.15, 1);
  for (const t of [0, Math.PI]) { // the wheel: an archer with drawn bow inside a red ring
    g.push(0, 0, 0, t); const cy = Y + 19.5; g.mat('panel', '#ff3a20', { lit: 1 }); const P = (a, r) => [Math.sin(a) * r, cy + Math.cos(a) * r, -0.2];
    for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU, b = ((i + 1) / 32) * TAU; g.quad(P(b, 6.3), P(a, 6.3), P(a, 7.3), P(b, 7.3)); }
    const s = (...p) => tube(g, p.map(([x, y, r]) => [x, cy + y, -0.2, r]), 5);
    s([-2.8, -1.2, 0.8], [0.6, -1, 0.9], [1.4, 0.6, 0.7], [1.2, 2.4, 0.6]); s([1.1, 3.0, 0.5], [1.2, 3.8, 0.5]); s([1.3, 1.9, 0.35], [4.2, 2.2, 0.25]); s([1, 1.9, 0.35], [-0.8, 2.6, 0.3], [0.8, 2.3, 0.2]); s([3.3, 5, 0.2], [4.6, 2.2, 0.28], [3.3, -0.6, 0.2]);
    for (const [x, e] of [[-2.8, -1.4], [-2.2, 0.4], [0.2, -0.5], [0.9, 1.6]]) s([x, -1.3, 0.5], [x + e * 0.5, -3.2, 0.32], [x + e, -4.8, 0.2]);
    s([-3.3, -0.9, 0.35], [-4.6, -2.4, 0.15]); g.pop();
  }
  g.mat('metal', '#9a9a96'); for (const x of [-3, 3]) g.cbox(x, Y + 12, 0, 0.35, 3, 0.35, 2);
  for (const [x, z, w0, h0, rot] of [[0, -6.15, 32, 7.4, 0], [0, 6.15, 32, 7.4, Math.PI], [17.15, 0, 11.6, 3, Math.PI / 2], [-17.15, 0, 11.6, 3, -Math.PI / 2]]) l.signs.push({ key: 'AIR', x: x * Math.cos(TURN) - z * Math.sin(TURN), y: Y + 7.5, z: x * Math.sin(TURN) + z * Math.cos(TURN), w: w0, h: h0, rot: rot + TURN });
  g.pop(); l.beacons.push([0, Y + 27.4, 0]); box(0, 0, 24, 13, 7); box(0, 0, 23, 9.8, 104, TURN);
};

// The port and the naval dockyard behind their walls: godowns and transit sheds of three kinds,
// ship-to-shore gantries and jib cranes on the quay, container stacks, and ships at berth.

const BOX = ['#8a3a26', '#24506e', '#7a7f80', '#2f6a4c', '#b0762a', '#5a2f3c', '#c9c4b4', '#c4561c'];

// A square-section beam between any two local points.
function beam(g, a, b, w) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1, t = d.map((q) => q / L), up = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  let u = [t[1] * up[2] - t[2] * up[1], t[2] * up[0] - t[0] * up[2], t[0] * up[1] - t[1] * up[0]]; const l = Math.hypot(...u); u = u.map((q) => (q / l) * w); const v = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]];
  const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([p, q]) => [0, 1, 2].map((k) => u[k] * p + v[k] * q)), P = (o, k) => [o[0] + c[k][0], o[1] + c[k][1], o[2] + c[k][2]];
  for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; g.quad(P(a, k), P(a, n), P(b, n), P(b, k), 0, 0, w / 2, L / 4); }
  return g;
}

function containers(g, x, z, n, k0, along = false) { // n high, long side on z (or x)
  const hx = along ? 3.05 : 1.22, hz = along ? 1.22 : 3.05;
  for (let k = 0; k < n; k++) {
    const y = k * 2.6; g.mat('container', BOX[(k0 + k * 3) % BOX.length], { seed: k0 + k });
    g.wall(x + hx, z - hz, x - hx, z - hz, y, y + 2.56, hx * 0.41, 1).wall(x - hx, z + hz, x + hx, z + hz, y, y + 2.56, hx * 0.41, 1).wall(x - hx, z - hz, x - hx, z + hz, y, y + 2.56, hz * 0.41, 1).wall(x + hx, z + hz, x + hx, z - hz, y, y + 2.56, hz * 0.41, 1);
    if (k === n - 1) g.floor(x - hx, z - hz, x + hx, z + hz, y + 2.56, 3);
  }
}

// ---------- sheds: local footprint ±hx, ±hz, doors on ±x ----------
const SHEDS = {
  // Steel transit shed: roller doors under a canopy, corrugated upper walls, ridge ventilator.
  transit(g, hx, hz, col, near) {
    const H = 9, n = Math.round(hz / 3.6);
    for (const s of [-1, 1]) {
      g.mat('roller', '#c4bdae', { seed: 5 }); if (s < 0) g.wall(-hx, -hz, -hx, hz, 0, 4.6, n, 1); else g.wall(hx, hz, hx, -hz, 0, 4.6, n, 1);
      g.mat('container', col, { seed: 2 }); if (s < 0) g.wall(-hx, -hz, -hx, hz, 4.6, H, hz * 0.8, 1.7); else g.wall(hx, hz, hx, -hz, 4.6, H, hz * 0.8, 1.7);
      g.mat('container', '#8f9698').box(s < 0 ? -hx - 2.6 : hx, 4.5, -hz, s < 0 ? -hx : hx + 2.6, 4.66, hz, 1.2, { bottom: true });
      if (near) { g.mat('concrete', '#a49c8c').box(s < 0 ? -hx - 1.7 : hx, 0, -hz + 1, s < 0 ? -hx : hx + 1.7, 1.05, hz - 1, 3); g.mat('plain', '#c99a1c').box(s * (hx + 1.7) - 0.05, 0.75, -hz + 1, s * (hx + 1.7) + 0.05, 1.0, hz - 1, 2); for (let i = 0; i <= n; i += 2) g.mat('metal', '#5a6062').cbox(s * (hx + 2.4), 0, -hz + (i * hz * 2) / n, 0.18, 4.5, 0.18, 3, { top: false }); }
    }
    g.mat('container', col); g.wall(hx, -hz, -hx, -hz, 0, H, hx * 0.8, 3.4); g.wall(-hx, hz, hx, hz, 0, H, hx * 0.8, 3.4);
    g.mat('container', '#9a9f9c', { seed: 7 }).gable(-hx, -hz, hx, hz, H, 3, 'z', 1.4, false, 0.5); g.mat('container', col).gableEnds(-hx, -hz, hx, hz, H, 3, 'z', 1.4);
    g.mat('container', '#74797a').box(-1.1, H + 2.6, -hz + 2, 1.1, H + 3.9, hz - 2, 1.2); return H + 3;
  },
  // Victorian godown: stone or brick, two floors of arched windows, Mangalore tiles, wall crane.
  godown(g, hx, hz, col, near) {
    const H = 10.5, n = Math.round(hz / 2.1), m = Math.max(2, Math.round(hx / 2.1)), o = { seed: 11, lit: 0.12 };
    g.mat('rustic', col); g.wall(-hx, -hz, -hx, hz, 0, 1.2); g.wall(hx, hz, hx, -hz, 0, 1.2);
    for (const [y0, y1] of [[1.2, 5.8], [5.8, H]]) { g.mat('archwin', col, o); g.wall(-hx, -hz, -hx, hz, y0, y1, n, 1); g.wall(hx, hz, hx, -hz, y0, y1, n, 1); g.wall(hx, -hz, -hx, -hz, y0 > 2 ? y0 : 0, y1, m, 1); g.wall(-hx, hz, hx, hz, y0 > 2 ? y0 : 0, y1, m, 1); }
    g.mat('ashlar', '#d6c8a8').box(-hx - 0.25, 5.65, -hz - 0.25, hx + 0.25, 5.95, hz + 0.25, 4, { bottom: true }); g.box(-hx - 0.45, H - 0.3, -hz - 0.45, hx + 0.45, H + 0.1, hz + 0.45, 4, { bottom: true });
    g.mat('tiles', '#ffffff').gable(-hx, -hz, hx, hz, H + 0.1, 4.6, 'z', 3, false, 0.7); g.mat('brick', col).gableEnds(-hx, -hz, hx, hz, H + 0.1, 4.6, 'z');
    if (near) for (const s of [-1, 1]) for (let z = -hz + 7; z < hz - 4; z += 14) { g.mat('door', '#5a4030', { seed: 3 }); if (s < 0) g.wall(-hx - 0.06, z - 1.7, -hx - 0.06, z + 1.7, 0, 4.3, 1, 1); else g.wall(hx + 0.06, z + 1.7, hx + 0.06, z - 1.7, 0, 4.3, 1, 1); g.mat('metal', '#3c4446'); beam(g, [s * hx, 9.6, z], [s * (hx + 2.6), 9.9, z], 0.12); beam(g, [s * hx, 8, z], [s * (hx + 2.0), 9.8, z], 0.07); g.cbox(s * (hx + 2.4), 6.4, z, 0.04, 3.4, 0.04, 2); }
    return H + 4;
  },
  // Workshop with a north-light saw-tooth roof.
  sawtooth(g, hx, hz, col, near) {
    const H = 7.5, n = Math.max(2, Math.round(hz / 4)), d = (hz * 2) / n;
    g.mat('brick', col); g.wall(-hx, -hz, -hx, hz, 0, H, hz / 2, H / 4); g.wall(hx, hz, hx, -hz, 0, H, hz / 2, H / 4); g.wall(hx, -hz, -hx, -hz, 0, H, hx / 2, H / 4); g.wall(-hx, hz, hx, hz, 0, H, hx / 2, H / 4);
    for (let i = 0; i < n; i++) {
      const a = -hz + i * d, b = a + d;
      g.mat('ribbon', '#cfd6d4', { seed: i, lit: 0.4 }).wall(hx, a, -hx, a, H, H + 3.4, hx / 2, 1); g.mat('container', '#7f6a5a', { seed: i }).quad([-hx, H, b], [hx, H, b], [hx, H + 3.4, a], [-hx, H + 3.4, a], 0, 0, hx * 0.8, d / 2.4);
      g.mat('brick', col); g.tri([-hx, H, a], [-hx, H, b], [-hx, H + 3.4, a], [0, 0], [d / 4, 0], [0, 0.85]); g.tri([hx, H, b], [hx, H, a], [hx, H + 3.4, a], [0, 0], [d / 4, 0], [d / 4, 0.85]);
      if (near) for (const s of [-1, 1]) { g.mat(i % 3 === 1 ? 'roller' : 'sash', i % 3 === 1 ? '#6a7f8a' : '#cfc6b4', { seed: i, lit: 0.3 }); const x = s * (hx + 0.05), y1 = i % 3 === 1 ? 5 : 4.4, y0 = i % 3 === 1 ? 0 : 1.5; if (s < 0) g.wall(x, a + d * 0.2, x, b - d * 0.2, y0, y1, 1, 1); else g.wall(x, b - d * 0.2, x, a + d * 0.2, y0, y1, 1, 1); }
    }
    if (near) { g.mat('brick', '#8a4a38').prism(hx - 2, -hz + 2, 1.3, 0, 24, 8, 1); g.mat('ashlar', '#c9bda6').prism(hx - 2, -hz + 2, 1.55, 24, 25, 8, 1); }
    return H + 2;
  },
};

// ---------- cranes: local +x is seaward ----------
function gantry(g, col, trolley) {
  const S = 9, D = 8, T = 27; g.mat('plain', col, { seed: 3 });
  for (const x of [-S, S]) { for (const z of [-D, D]) { g.box(x - 0.55, 1.4, z - 0.55, x + 0.55, T, z + 0.55, 3); g.mat('plain', '#2a2c2e').box(x - 0.5, 0, z - 1.8, x + 0.5, 1.4, z + 1.8, 2); g.mat('plain', col); } g.box(x - 0.5, 1.6, -D, x + 0.5, 2.9, D, 3, { bottom: true }).box(x - 0.45, T - 1.2, -D, x + 0.45, T, D, 3, { bottom: true }); }
  for (const z of [-D, D]) { g.box(-S, 12, z - 0.45, S, 13.2, z + 0.45, 3, { bottom: true }).box(-S, T - 1, z - 0.4, S, T, z + 0.4, 3, { bottom: true }); beam(g, [-S, 13, z], [S, T - 1, z], 0.28); }
  for (const z of [-2.6, 2.6]) g.box(-S - 13, T, z - 0.5, S + 36, T + 1.6, z + 0.5, 3, { bottom: true }); // twin boom girders
  for (let x = -S - 12; x <= S + 36; x += 6) g.box(x - 0.2, T + 0.3, -2.6, x + 0.2, T + 0.8, 2.6, 2, { bottom: true });
  const A = T + 17; for (const z of [-2.6, 2.6]) { beam(g, [S, T, z * 2.6], [S - 1, A, z * 0.5], 0.4); beam(g, [-S, T, z * 2.6], [S - 1, A, z * 0.5], 0.28); for (const x of [S + 15, S + 33]) beam(g, [S - 1, A, z * 0.5], [x, T + 1.6, z], 0.13); beam(g, [S - 1, A, z * 0.5], [-S - 11, T + 1.6, z], 0.13); }
  g.mat('container', '#d8d4c8').box(-S - 9, T + 1.6, -3, -S + 1, T + 5.8, 3, 2); // machinery house
  g.mat('ribbon', '#e6e2d6', { lit: 0.9 }).box(trolley - 1, T - 3, -1.2, trolley + 1.4, T - 0.6, 1.2, 2, { bottom: true });
  g.mat('plain', '#26282a'); const y = 11 + ((trolley * 1.7) % 7); for (const [a, b] of [[-0.9, -2.6], [0.9, -2.6], [-0.9, 2.6], [0.9, 2.6]]) g.box(trolley + 4 + a - 0.04, y + 3, b - 0.04, trolley + 4 + a + 0.04, T, b + 0.04, 3, { top: false });
  g.mat('plain', '#c99a1c').box(trolley + 2.8, y + 2.6, -3.05, trolley + 5.2, y + 3.0, 3.05, 2, { bottom: true }); g.push(trolley + 4, y, 0); containers(g, 0, 0, 1, Math.round(trolley) & 7); g.pop();
}
function jib(g, col, turn) { // old travelling portal crane
  g.mat('plain', col, { seed: 3 }); for (const x of [-3, 3]) for (const z of [-3, 3]) beam(g, [x, 0, z], [x * 0.6, 9, z * 0.6], 0.3); g.box(-2.4, 9, -2.4, 2.4, 9.8, 2.4, 3, { bottom: true });
  g.push(0, 9.8, 0, turn); g.mat('container', '#cfc8b4').box(-1.7, 0, -1.6, 1.7, 3.4, 4.2, 2); g.mat('ribbon', '#e0ddd0', { lit: 0.6 }).box(1.7, 0.6, -2.4, 2.9, 2.9, -0.2, 2); g.mat('plain', col);
  const tip = [0, 19, -17]; for (const x of [-1.1, 1.1]) { beam(g, [x, 0.6, -1.6], [x * 0.25, tip[1], tip[2]], 0.15); beam(g, [x, 3.2, -1.0], [x * 0.25, tip[1], tip[2] + 0.6], 0.11); beam(g, [x, 3.4, 3], [0, 10.5, 1.5], 0.16); }
  for (let i = 1; i < 8; i++) { const t = i / 8, y = 0.6 + (tip[1] - 0.6) * t, z = -1.6 + (tip[2] + 1.6) * t, w = 1.1 * (1 - t * 0.75); beam(g, [-w, y, z], [w, y + 0.9, z - 0.6], 0.06); } beam(g, [0, 10.5, 1.5], tip, 0.05); g.mat('plain', '#26282a').box(-0.04, 5, tip[2] - 0.04, 0.04, tip[1], tip[2] + 0.04, 3); g.box(-0.3, 4.2, tip[2] - 0.3, 0.3, 5, tip[2] + 0.3, 1, { bottom: true }); g.pop();
}

// ---------- ships: bow towards −Z, waterline at y = 0 ----------
function hull(g, L, B, D, col, boot, deckCol, rake = 0.09) {
  const N = 14, hw = (t) => (B / 2) * Math.min(1, Math.pow(Math.max(0, t) / 0.24, 0.62)) * (t > 0.9 ? 1 - (t - 0.9) * 1.4 : 1), sheer = (t) => D + Math.max(0, 0.22 - t) * D * 1.0 + Math.max(0, t - 0.86) * D * 0.4;
  const at = (t, y, k) => { const w = hw(t) * (k === 0 ? 0.80 : k === 1 ? 0.88 : 1), z = -L / 2 + t * L - (t < 0.2 ? (1 - t / 0.2) * L * rake * (y / D) : 0); return [w, y, z]; };
  for (let i = 0; i < N; i++) {
    const a = Math.pow(i / N, 1.35), b = Math.pow((i + 1) / N, 1.35), ys = (t) => [-2, D * 0.16, sheer(t)];
    for (let k = 0; k < 2; k++) { const A = at(a, ys(a)[k], k), Q = at(b, ys(b)[k], k), C = at(b, ys(b)[k + 1], k + 1), E = at(a, ys(a)[k + 1], k + 1); g.mat('plain', k ? col : boot, { seed: 12 }); g.quad(Q, A, E, C, a * L / 4, 0, b * L / 4, 1); const m = ([x, y, z]) => [-x, y, z]; g.quad(m(A), m(Q), m(C), m(E), a * L / 4, 0, b * L / 4, 1); }
    const p = at(a, sheer(a), 2), q = at(b, sheer(b), 2); g.mat('plain', deckCol).quad([-q[0], q[1] - 0.9, q[2]], [q[0], q[1] - 0.9, q[2]], [p[0], p[1] - 0.9, p[2]], [-p[0], p[1] - 0.9, p[2]], 0, 0, B / 4, 2);
    const lo = ([x, y, z], s) => [x * s, y - 0.9, z], hi = ([x, y, z], s) => [x * s, y, z]; g.mat('plain', col).quad(lo(p, 1), lo(q, 1), hi(q, 1), hi(p, 1), 0, 0, 1, 0.2); g.quad(lo(q, -1), lo(p, -1), hi(p, -1), hi(q, -1), 0, 0, 1, 0.2); // bulwarks from inside
  }
  const e = at(1, sheer(1), 2), f = at(1, -2, 0); g.mat('plain', col).quad([-f[0], -2, f[2]], [f[0], -2, f[2]], [e[0], e[1], e[2]], [-e[0], e[1], e[2]], 0, 0, B / 4, D / 4);
}
const SHIPS = {
  box(g, R) { // feeder container ship
    const L = 128, B = 20, D = 10; hull(g, L, B, D, R.pick(['#1e3f63', '#7c1f1a', '#20443a']), '#7a2a1e', '#6b4a3a'); const top = D - 0.9;
    for (let z = -46; z < 26; z += 6.5) for (let c = -3; c <= 3; c++) { if (z < -40 && Math.abs(c) > 1) continue; const n = R.int(1, z < -30 ? 2 : 4); g.push(c * 2.5, top, z); containers(g, 0, 0, n, R.int(0, 7)); g.pop(); }
    g.mat('ribbon', '#f0ece0', { lit: 0.6, seed: 4 }).box(-8, top, 36, 8, top + 14, 47, 3.2); g.mat('plain', '#f0ece0').box(-10.5, top + 14, 35, 10.5, top + 14.4, 45, 3, { bottom: true }); g.mat('ribbon', '#ffffff', { lit: 0.8 }).box(-9, top + 14.4, 36, 9, top + 17.4, 44, 3.2); g.mat('plain', '#c4561c').box(-2.4, top, 49, 2.4, top + 16, 54, 3); g.mat('plain', '#1c1d1f').box(-2.5, top + 14.5, 48.9, 2.5, top + 16.2, 54.1, 3);
    g.mat('metal', '#d8d4c8').box(-0.2, top + 17, 39, 0.2, top + 25, 39.4, 3).box(-2.6, top + 21, 39.1, 2.6, top + 21.3, 39.3, 3); g.box(-0.25, top, -52, 0.25, top + 13, -51.5, 3);
  },
  bulk(g) { // geared bulk carrier: hatches between deck cranes
    const L = 116, B = 19, D = 11; hull(g, L, B, D, '#2c2f33', '#8a2f22', '#7a3f30'); const top = D - 0.9;
    for (let i = 0; i < 4; i++) { const z = -38 + i * 18; g.mat('plain', '#8f5a3a').box(-6, top, z - 5, 6, top + 2, z + 5, 3); g.mat('container', '#a56a44').floor(-6, z - 5, 6, z + 5, top + 2.02, 1.4); if (i < 4) { const c = z + 8.6; g.mat('plain', '#d8b23a').box(-1.2, top, c - 1.2, 1.2, top + 13, c + 1.2, 3); g.box(-1.6, top + 10, c - 1.8, 1.6, top + 13.4, c + 1.6, 3); beam(g, [0, top + 11, c], [i % 2 ? 15 : -2, top + 17, c - 15], 0.3); beam(g, [0, top + 13.4, c], [i % 2 ? 15 : -2, top + 17, c - 15], 0.05); } }
    g.mat('ribbon', '#e9e2cc', { lit: 0.6, seed: 9 }).box(-8, top, 38, 8, top + 13, 49, 3.2); g.mat('ribbon', '#f4eedc', { lit: 0.8 }).box(-9.5, top + 13, 38, 9.5, top + 16, 46, 3.2); g.mat('plain', '#23486a').box(-2.2, top, 50, 2.2, top + 15, 54, 3); g.mat('metal', '#d8d4c8').box(-0.2, top + 16, 41, 0.2, top + 24, 41.4, 3);
  },
  navy(g) { // grey frigate alongside
    const L = 112, B = 14, D = 7, C = '#8d979c'; hull(g, L, B, D, C, '#2a2d30', '#5f686c', 0.13); const top = D - 0.9;
    g.mat('plain', C, { seed: 5 }).box(-4.6, top, -20, 4.6, top + 5, 26, 4).box(-4, top + 5, -18, 4, top + 9, -4, 4).box(-3.4, top + 5, 8, 3.4, top + 8, 24, 4); g.mat('ribbon', '#9aa4a8', { lit: 0.5 }).box(-4.4, top + 7, -18.6, 4.4, top + 9.4, -14, 2.4);
    g.mat('plain', C).box(-2, top + 1, -38, 2, top + 3.4, -33, 3); beam(g, [0, top + 2.6, -38], [0, top + 4, -44], 0.16); g.box(-1.6, top + 5, -1, 1.6, top + 14, 4, 3); // gun, funnel
    beam(g, [0, top + 9, -10], [0, top + 25, -9], 0.35); for (const y of [15, 19, 22]) g.box(-3 + (y - 15) * 0.25, top + y, -9.8, 3 - (y - 15) * 0.25, top + y + 0.25, -9.4, 3); g.mat('smooth', '#c9ccc8').dome(0, 12, 1.7, top + 8, { seg: 10, ribs: 2, rows: 4 }); g.mat('plain', '#4a5256').floor(-6, 32, 6, 50, top + 0.05, 3); g.mat('plain', '#e8e4d8').floor(-0.2, 34, 0.2, 48, top + 0.08); g.floor(-3, 40.8, 3, 41.2, top + 0.08);
  },
};

export function buildDocks(G, F, { nearGeo, farGeo, edgeGeo, out }) {
  const { map, colliders } = G.world, Y = 0.05, SEA = -1.55;
  const shed = (kind, x, z, hx, hz, col, h = 0) => {
    const zn = map.zoneAt(x, z); if (![[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([a, b]) => map.zoneAt(x + a * (hx + 1), z + b * (hz + 1)) === zn) || F.overlaps(x, z, hx + 1, hz + 1, h, 0)) return;
    F.claim(x, z, hx + 2, hz + 1, h, 'shed'); let H = 10;
    for (const [g, near] of [[nearGeo(x, z), true], [farGeo(x, z), false]]) { g.at(x, Y, z, h).flood(0); H = SHEDS[kind](g, hx, hz, col, near); }
    colliders.addBox(x, z, hx, hz, h, { y1: H, tag: 'building' }); out.masses.push({ x, z, hx, hz, h: H, heading: h, landmark: true });
  };
  const stack = (x, z, R, cols, rows) => {
    let top = 0; for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const n = R.int(0, 4), cx = x + (c - (cols - 1) / 2) * 2.62, cz = z + (r - (rows - 1) / 2) * 6.5; if (!n) continue; const k = R.int(0, 7); for (const g of [nearGeo(x, z), farGeo(x, z)]) { g.at(cx, 0.13, cz, 0).flood(0); containers(g, 0, 0, n, k); } colliders.addBox(cx, cz, 1.22, 3.05, 0, { y1: n * 2.6, tag: 'container' }); top = Math.max(top, n); }
    if (top) out.masses.push({ x, z, hx: cols * 1.31, hz: rows * 3.25, h: top * 2, heading: 0, landmark: true }); F.claim(x, z, cols * 1.31 + 1, rows * 3.25 + 1, 0, 'stack');
  };
  const beacon = (x, y, z) => out.beacons.push({ x, y, z });

  // ---- Port Trust docks: road, sheds, container yard, crane tracks, water ----
  const R = G.rng.stream('docks'), kinds = ['transit', 'godown', 'transit', 'sawtooth', 'godown'], cols = { transit: ['#6f8a92', '#a8805c', '#7f9478', '#8f5a4a'], godown: ['#b89a72', '#a8826a', '#9c8f7c'], sawtooth: ['#9a5a44', '#a87a5a'] };
  for (let z = -434, i = 0; z > -1070; i++) { const hz = [26, 21, 30, 17, 24][i % 5], k = kinds[i % 5]; shed(k, 497, z - hz, k === 'transit' ? 9.5 : 8.5, hz, R.pick(cols[k])); z -= hz * 2 + [11, 16, 9, 14][i % 4]; }
  for (let x = 356, i = 1; x < 452; x += 32, i++) for (let z = -800, j = 0; z > -1060; j++) { const hz = [22, 28, 18][(i + j) % 3], k = kinds[(i * 2 + j) % 5]; shed(k, x, z - hz, 9, hz, R.pick(cols[k])); z -= hz * 2 + 13; }
  for (let z = -440; z > -1080; z -= 33) stack(521, z, R, 5, 4);
  const rails = (x, z0, z1) => { for (let z = z0; z > z1; z -= 48) { const g = edgeGeo(x, z), e = Math.max(z1, z - 48); g.at(0, 0, 0, 0).flood(0).mat('metal', '#7f7a72'); g.floor(x - 0.08, e, x + 0.08, z, 0.16); g.mat('plain', '#c9a227').floor(x - 0.9, e, x - 0.72, z, 0.142); } };
  rails(536.5, -425, -1090); rails(554.5, -425, -1090);
  [[-486, '#b5432a', 24], [-560, '#c98a1e', 14], [-700, '#2f6f94', 30], [-778, '#b5432a', 6], [-930, '#c98a1e', 22], [-1010, '#2f6f94', 17]].forEach(([z, c, t]) => {
    const g = edgeGeo(545, z); g.at(545.5, 0.12, z, 0).flood(0); gantry(g, c, t); beacon(544.5, 44.6, z); beacon(590, 29.5, z);
    for (const x of [-9, 9]) colliders.addBox(545.5 + x, z, 0.6, 9.8, 0, { y1: 27, tag: 'crane' }); F.claim(545.5, z, 10, 10, 0, 'crane');
  });
  const berth = (kind, x, z, turn, hb, hl) => { const g = edgeGeo(x, z); g.at(x, SEA, z, turn).flood(0); SHIPS[kind](g, R); colliders.addBox(x, z, hb, hl, 0, { y0: -6, y1: 14, tag: 'ship' }); };
  berth('box', 573, -528, 0, 10, 64); berth('bulk', 572.5, -735, 0, 9.5, 58); berth('box', 573, -960, Math.PI, 10, 64);

  // Port offices and grain stores close the view east of the Town Hall: no open sea behind its steps.
  { const Q = G.rng.stream('offices'); for (let z = -34; z < 66; z += 17) { const x = 312 + Q.range(-1.5, 1.5), hx = 8.1, hz = 8, H = Q.range(21, 30); if (!F.isLand(x + hx + 2, z - hz) || !F.isLand(x + hx + 2, z + hz) || F.overlaps(x, z, hx, hz, 0, 0.5) || F.outerDist(x - hx, z) < 1) continue; const lay = Q.pick(['sash', 'archwin', 'sash', 'grille']), col = Q.pick(['#b7a583', '#a99a80', '#c2ae88', '#9d8f7a']), sd = Q.int(0, 255);
    for (const g of [nearGeo(x, z), farGeo(x, z)]) { g.at(x, Y, z, 0).flood(0).mat(lay, col, { seed: sd, lit: 0.3 }).ring([[hx, -hz], [-hx, -hz], [-hx, hz], [hx, hz]], 0, H, 4, 4.2); g.mat('plain', '#d6c8a8'); for (const y of [4.2, H - 0.5]) g.box(-hx - 0.4, y, -hz - 0.4, hx + 0.4, y + 0.5, hz + 0.4, 4, { bottom: true }); g.mat('tiles', '#ffffff').hip(-hx, -hz, hx, hz, H, 3.2, null, 3, 0.4); }
    colliders.addBox(x, z, hx, hz, 0, { y1: H, tag: 'building' }); F.claim(x, z, hx + 0.4, hz + 0.4, 0, 'office'); out.masses.push({ x, z, hx, hz, h: H, heading: 0, landmark: true }); } }
  // ---- Naval dockyard: workshops, jib cranes, frigates ----
  const D = G.rng.stream('dockyard');
  for (let x = 214, i = 0; x < 312; x += 30, i++) for (let z = 445, j = 0; z > 0; j++) { const hz = [19, 26, 15][(i + j) % 3], k = ['sawtooth', 'godown', 'transit', 'godown'][(i + j * 3) % 4]; shed(k, x, z - hz, 8.5, hz, D.pick(cols[k])); z -= hz * 2 + 15; }
  for (const [z, t] of [[52, 1.2], [128, 2.0], [214, 1.0]]) { const g = edgeGeo(324, z); g.at(324, 0.12, z, 0).flood(0); jib(g, D.pick(['#7f8a8e', '#b8862a', '#5f7480']), t); colliders.addBox(324, z, 3.4, 3.4, 0, { y1: 12, tag: 'crane' }); F.claim(324, z, 4, 4, 0, 'crane'); beacon(324 + Math.sin(t) * 17, 29.4, z - Math.cos(t) * 17); }
  berth('navy', 347, 100, 0, 7, 56); berth('navy', 346.5, 246, 0, 7, 56); berth('navy', 346.5, 392, Math.PI, 7, 56);
}

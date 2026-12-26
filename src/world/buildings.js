// Fills the blocks between the roads: lots along every street in the style of the district,
// then back buildings behind them. Near detail goes to chunkGeo, plain massing to farGeo
// (which is also the sun's shadow caster).

import { SIGN_KINDS } from './textures.js';

const PAL = {
  deco: ['#f0e2c0', '#f3ead6', '#e9cf9f', '#dfe6d8', '#f0d3bd', '#e6dcc8', '#d5dfe2', '#f2e5b8'],
  decoTrim: ['#b5563a', '#3f6f78', '#8a6a3c', '#f7f2e4', '#5d7a56', '#a63c34'],
  fort: ['#cdbb97', '#b9a584', '#d8cbb0', '#a89a83', '#c9ae80', '#bfa793', '#d9c49a', '#9e9688'],
  ballard: ['#b3aa98', '#a9a294', '#bdb29c', '#a39b8c'],
  colaba: ['#d9c08f', '#c99f7d', '#b9c4b4', '#d8a88a', '#a9b9c4', '#e0d2b0', '#c7b08c', '#cf9a86', '#dccfb8'],
  nariman: ['#d9d6cc', '#c9c5b9', '#b7b4ab', '#e2dfd5', '#a8a59c'],
  modern: ['#ddd6c6', '#cfd6d4', '#e4d8c0', '#d3c3ac', '#c4ccd2', '#e0cdbd'],
  awning: ['#8e2a22', '#1f5a48', '#24507c', '#c08a1e', '#6b2f58', '#7b7264'],
};

export function districtOf(x, z, road) {
  const id = road?.id || '';
  if (id.startsWith('md')) return x < -540 && z > 280 ? 'nariman' : 'marine';
  if (x < -330 && z > 285) return 'nariman';
  if (x > 300 && z < -120 && z > -440) return 'ballard';
  if (z > 395 && x > -140) return 'colaba';
  if (x < -240 && z > -560) return 'churchgate';
  if (z < -530 && x > -300) return 'crawford';
  if (z < -530 || x < -260) return 'girgaon';
  if (z > 280) return 'colaba';
  return 'fort';
}

export function createBuildings(G, F, chunkGeo, farGeo, out) {
  const { colliders, roadnet, map } = G.world;
  let count = 0;

  // ---------- shared details ----------
  function roofClutter(g, R, hx, hz, y, dense = 1) {
    const n = R.int(1, 2 + dense);
    for (let i = 0; i < n; i++) {
      const x = R.range(-hx + 2, hx - 2), z = R.range(-hz * 0.2, hz - 1.8);
      if (R.chance(0.45)) { g.mat('plain', '#1c1d1f'); const r = R.range(0.6, 0.95); g.cyl(x, z, r, y + 0.5, y + 0.5 + r * 1.9, 9, 2); g.mat('concrete', '#8f897d').cbox(x, y, z, r * 1.8, 0.5, r * 1.8, 2); }
      else if (R.chance(0.5)) { g.mat('concrete', '#a59d8d', { seed: 3 }); const w = R.range(2.2, 3.4); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.cbox(x + a * w * 0.4, y, z + b * w * 0.36, 0.3, 1.5, 0.3, 2); g.cbox(x, y + 1.5, z, w, 1.6, w * 0.9, 3, { bottom: true }); }
      else { g.mat('plain', '#b9ae9a'); g.cbox(x, y, z, R.range(2.6, 4), 2.5, R.range(2.6, 3.6), 4); }
    }
    if (R.chance(0.5)) { g.mat('metal', '#54585a'); const x = R.range(-hx + 1, hx - 1), z = R.range(-hz + 1, hz - 1), h = R.range(3, 6); g.cbox(x, y, z, 0.07, h, 0.07, 2, { top: false }); g.cbox(x, y + h * 0.8, z, 1.3, 0.05, 0.05, 2); g.cbox(x, y + h * 0.9, z, 0.9, 0.05, 0.05, 2); }
  }
  const parapet = (g, x0, z0, x1, z1, y, h, col, layer = 'plain') => { g.mat(layer, col); g.box(x0, y, z0, x1, y + h, z0 + 0.25, 4); g.box(x0, y, z1 - 0.25, x1, y + h, z1, 4); g.box(x0, y, z0 + 0.25, x0 + 0.25, y + h, z1 - 0.25, 4, { front: false, back: false }); g.box(x1 - 0.25, y, z0 + 0.25, x1, y + h, z1 - 0.25, 4, { front: false, back: false }); };
  const band = (g, x0, x1, z, y, h, d, col, layer = 'plain') => { g.mat(layer, col); g.box(x0 - d * 0.6, y, z - d, x1 + d * 0.6, y + h, z + 0.05, 4, { back: false, bottom: true }); };

  // Ground floor: open-fronted shops with a real recess behind the opening, plate-glass fronts,
  // rolled-down shutters and a street door. Every board names the trade behind it.
  const TRADES = ['shop', 'shop', 'shopb', 'shopb', 'shopc', 'shopc', 'shopd', 'shope', 'shopf'];
  const GOODS = { shop: ['#b98a4a', '#8c6a3a', '#a8442c', '#d0b070'], shopb: ['#8c1f36', '#c07a24', '#1f5560', '#d8c49a', '#5c1f52'], shopc: ['#c9c4b8', '#b5702a', '#d8d2c4'], shopd: ['#d8d4c8', '#b08a3a', '#c8ccce'], shope: ['#6a2a20', '#d8cfb4', '#2c4658', '#b08a3a'], shopf: ['#a8782c', '#c09a50', '#5a3a24', '#7a2e24'] };
  function shops(g, R, b, x0, x1, z, h, busy) {
    const w = x1 - x0, n = Math.max(1, Math.round(w / 3.8)), bw = w / n, door = R.int(0, n - 1), top = Math.min(3.15, h * 0.7), p = 0.2, wall = b.kind === 'fort' ? 'ashlar' : 'plain';
    const paint = R.pick(['#5a3a22', '#2f4a3e', '#3a3a3c', '#6b4a2c', '#7a2e22', '#2c4258']);
    g.mat(wall, b.col, { seed: b.seed }).wall(x1, z, x0, z, top, h);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * bw, c = a + bw, l = a + p, r = c - p, cx = (a + c) / 2, isDoor = i === door && n > 1, open = !isDoor && R.chance(busy), kind = isDoor ? 'door' : R.pick(TRADES), sd = R.int(0, 255);
      g.mat(wall, b.col); g.box(a, 0, z - 0.05, l, top, z + 0.22, 4, { back: false, top: false }); g.box(r, 0, z - 0.05, c, top, z + 0.22, 4, { back: false, top: false });
      if (isDoor) { g.mat('door', b.col, { seed: sd, lit: 0.7 }).wall(r, z + 0.18, l, z + 0.18, 0, top, 1, 1); g.mat('ashlar', '#a89c88').box(l, 0, z - 0.3, r, 0.14, z + 0.2, 2, { back: false }); }
      else if (!open) g.mat('roller', '#cfc8ba', { seed: sd }).wall(r, z + 0.12, l, z + 0.12, 0, top, 1, 1);
      else {
        const D = 1.5, zi = z + D, G0 = GOODS[kind], o = { seed: sd, lit: 1 };
        g.mat(kind, '#ffffff', o).wall(r, zi, l, zi, 0, top, 1, 1); g.wall(l, zi, l, z + 0.2, 0, top, 0.42, 1); g.wall(r, z + 0.2, r, zi, 0, top, 0.42, 1);
        g.mat('concrete', '#7d7262').floor(l, z, r, zi, 0.05, 2); g.mat('plain', '#b9b0a0').ceil(l, z, r, zi, top - 0.01);
        g.mat('panel', '#ffe9c4', { lit: 1 }).box(cx - 0.6, top - 0.10, z + 0.62, cx + 0.6, top - 0.05, z + 0.70, 1, { top: false, bottom: true });
        const glazed = (kind === 'shopd' || kind === 'shopb' || kind === 'shopc') && R.chance(0.55), m = glazed ? l + (r - l) * 0.62 : r;
        if (glazed) { g.mat('smooth', paint).box(l, 0, z + 0.10, m, 0.5, z + 0.24, 2, { back: false }); g.mat('glazed', '#ffffff', o).wall(m, z + 0.14, l, z + 0.14, 0.5, top, 1, 1); g.mat('smooth', paint).box(m - 0.05, 0.5, z + 0.08, m + 0.03, top, z + 0.3, 2, { top: false }); }
        else {
          const cl = l + R.range(0, 0.5), cr = r - R.range(0.5, 1.0), ch = kind === 'shopb' ? 0.72 : 0.95; // counter piled with goods
          g.mat(kind === 'shopd' ? 'smooth' : 'plain', paint).box(cl, 0, z + 0.32, cr, ch, z + 0.8, 1.5, { back: false }); g.mat('smooth', '#cfc4ae').box(cl - 0.03, ch, z + 0.28, cr + 0.03, ch + 0.04, z + 0.82, 2, { back: false });
          for (let x = cl + 0.05; x < cr - 0.25;) { const q = R.range(0.16, 0.34); g.mat('plain', R.pick(G0), { seed: sd }).box(x, ch + 0.04, z + 0.36, x + q, ch + 0.04 + R.range(0.08, 0.34), z + 0.7, 1, { back: false }); x += q + R.range(0.02, 0.14); }
          if (kind !== 'shopd') for (let k = R.int(0, 2); k > 0; k--) { const x = R.range(l + 0.1, r - 0.5); g.mat('plain', R.pick(G0)).box(x, 0, z - 0.32, x + 0.4, R.range(0.3, 0.62), z + 0.02, 1, { back: false }); }
        }
        if (kind === 'shop' || kind === 'shopb' || kind === 'shopf') for (let x = l + R.range(0.1, 0.4); x < r - 0.3; x += R.range(0.32, 0.7)) { const L = kind === 'shopb' ? R.range(0.7, 1.15) : R.range(0.25, 0.5); g.mat('smooth', R.pick(G0)).box(x, top - L, z + 0.02, x + (kind === 'shopb' ? 0.26 : 0.18), top, z + 0.09, 1, { back: false, top: false }); }
        out.shopGlow.push(local(b, cx, z - 1.6));
      }
      g.mat('metal', '#8b8a84').box(l, top - 0.02, z - 0.14, r, top + 0.26, z + 0.02, 2, { back: false, bottom: true }); // shutter housing
      const sh = Math.min(0.92, h - top - 0.42), q = local(b, cx, z - 0.12);
      if (sh > 0.35 && (isDoor ? R.chance(0.6) : true)) out.signs.push({ x: q.x, y: top + 0.18 + sh / 2, z: q.z, heading: b.heading, w: Math.min(bw * 0.94, sh * 4.4), h: sh, cell: R.pick(SIGN_KINDS[kind]) });
      if (!b.arcade && !isDoor && R.chance(0.6)) { // striped or plain canvas awning on iron arms
        const y = top + 0.22, d = R.range(1.0, 1.5), C = R.pick(PAL.awning), S = R.chance(0.5) ? '#d9d0b8' : C, k = 6, dy = 0.5;
        for (let j = 0; j < k; j++) { const u = a + 0.06 + ((bw - 0.12) * j) / k, v = a + 0.06 + ((bw - 0.12) * (j + 1)) / k; g.mat('plain', j % 2 ? S : C); g.quad([v, y - dy, z - d], [u, y - dy, z - d], [u, y, z - 0.14], [v, y, z - 0.14], 0, 0, 0.2, 0.4); g.quad([v, y - dy - 0.2, z - d], [u, y - dy - 0.2, z - d], [u, y - dy, z - d], [v, y - dy, z - d], 0, 0, 0.2, 0.1); }
        g.mat('plain', C).quad([a + 0.06, y - dy - 0.02, z - d], [c - 0.06, y - dy - 0.02, z - d], [c - 0.06, y - 0.02, z - 0.14], [a + 0.06, y - 0.02, z - 0.14], 0, 0, 1, 0.4);
      }
    }
  }
  const local = (b, x, z) => ({ x: b.x + x * Math.cos(b.heading) - z * Math.sin(b.heading), z: b.z + x * Math.sin(b.heading) + z * Math.cos(b.heading) });

  // Pointed or round arcade along the front of a building; the footpath runs through it.
  function arcade(g, R, b, hx, z0, depth, h, col, layer) {
    const n = Math.max(2, Math.round((hx * 2) / 4.4)), w = (hx * 2) / n, k = b.archK;
    for (let i = 0; i < n; i++) {
      const x0 = -hx + i * w;
      g.mat(layer, col, { seed: b.seed }); g.archPanel(x0, x0 + w, 0, h, w - 1.15, h * 0.56, k, z0, 0.62, 4, 5, true);
      g.mat('plain', b.trim); g.box(x0 - 0.02, h * 0.56 - 0.16, z0 - 0.1, x0 + 0.60, h * 0.56 + 0.06, z0 + 0.7, 3, { bottom: true }); g.box(x0 + w - 0.60, h * 0.56 - 0.16, z0 - 0.1, x0 + w + 0.02, h * 0.56 + 0.06, z0 + 0.7, 3, { bottom: true });
      g.box(x0 - 0.05, 0, z0 - 0.12, x0 + 0.62, 0.55, z0 + 0.72, 3); g.box(x0 + w - 0.62, 0, z0 - 0.12, x0 + w + 0.05, 0.55, z0 + 0.72, 3);
      if (i % 2 === 0) { g.mat('panel', '#ffd9a0', { lit: 1 }).cbox(x0 + w / 2, h - 0.75, z0 + depth * 0.5, 0.42, 0.42, 0.42, 1, { bottom: true }); out.shopGlow.push(local(b, x0 + w / 2, z0 + depth * 0.5)); }
      const pr = local(b, x0, z0 + 0.3); colliders.addBox(pr.x, pr.z, 0.55, 0.42, b.heading, { y1: h, tag: 'column' });
    }
    g.mat('plain', '#cdbfa2').ceil(-hx, z0, hx, z0 + depth, h - 0.02);
    g.mat(layer, col); g.wall(-hx, z0, -hx, z0 + depth, h * 0.86, h); g.wall(hx, z0 + depth, hx, z0, h * 0.86, h);
  }

  // ---------- styles ----------
  function deco(g, R, b) {
    const { hx, hz, floors, fh, col } = b, gh = 4.2, H = gh + floors * fh, z0 = -hz, r = Math.min(3.2, hx * 0.28);
    const trim = R.pick(PAL.decoTrim), n = 4, front = [[hx, hz], [hx, z0 + r]];
    // Footprint with quarter-round street corners, listed back-right → front → back-left.
    for (let i = 1; i <= n; i++) { const a = (i / n) * Math.PI / 2; front.push([hx - r + r * Math.cos(a), z0 + r - r * Math.sin(a)]); }
    for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; front.push([-hx + r - r * Math.sin(a), z0 + r - r * Math.cos(a)]); }
    front.push([-hx, hz]);
    const o = { seed: b.seed, lit: b.lit };
    for (let i = 0; i < front.length - 1; i++) {
      const [ax, az] = front[i], [bx, bz] = front[i + 1], w = Math.hypot(bx - ax, bz - az); if (w < 0.05) continue;
      const main = w > 5;
      g.mat(main ? (i === 0 || i === front.length - 2 ? 'office' : 'deco') : 'plain', col, o); g.wall(ax, az, bx, bz, gh, H, main ? Math.max(1, Math.round(w / 4)) : 0.5, main ? floors : floors, i, 0);
      if (main && i > 0 && i < front.length - 2) g.mat('decobalcony', col, o).wall(ax, az, bx, bz, 0, gh, Math.max(1, Math.round(w / 4)), 1, i, 0); else g.mat('plain', col).wall(ax, az, bx, bz, 0, gh);
    }
    g.mat('office', col, o).wall(-hx, hz, hx, hz, 0, H, Math.round(hx / 2), Math.round(H / fh));
    g.mat('roof', '#a69d8c').floor(-hx, z0 + r, hx, hz, H); g.floor(-hx + r, z0, hx - r, z0 + r, H);
    // Speed lines: a projecting ledge at every floor wrapping the corners.
    const ledge = (y, d, h, c) => { g.mat('plain', c); const off = front.map(([x, z]) => { const cx = Math.max(-hx + r, Math.min(hx - r, x)), cz = Math.max(z0 + r, z), dx = x - cx, dz = z - cz, l = Math.hypot(dx, dz) || 1; return [x + (dx / l) * d, z + (dz / l) * d]; }); for (let i = 0; i < front.length - 1; i++) { const a = front[i], q = front[i + 1], A = off[i], Q = off[i + 1]; if (Math.hypot(q[0] - a[0], q[1] - a[1]) < 0.05) continue; g.quad([A[0], y, A[1]], [Q[0], y, Q[1]], [Q[0], y + h, Q[1]], [A[0], y + h, A[1]], 0, 0, 2, h / 4); g.quad([A[0], y + h, A[1]], [Q[0], y + h, Q[1]], [q[0], y + h, q[1]], [a[0], y + h, a[1]], 0, 0, 2, 0.2); g.quad([a[0], y, a[1]], [q[0], y, q[1]], [Q[0], y, Q[1]], [A[0], y, A[1]], 0, 0, 2, 0.2); } };
    for (let f = 0; f <= floors; f++) ledge(gh + f * fh - 0.14, f === floors ? 0.75 : 0.5, 0.2, f % 2 ? '#f2ece0' : trim === '#f7f2e4' ? '#e4d6b8' : '#f2ece0');
    ledge(H, 0.05, 0.95, col);
    // Balcony stacks with rounded ends.
    const V = hz < 4.5 ? 2 : R.int(0, 2);
    if (V === 1) for (let f = 1; f < floors; f++) { const y = gh + f * fh; ledge(y - 0.12, 1.25, 0.16, '#f2ece0'); ledge(y + 0.04, 1.22, 0.42, f % 2 ? trim : col); for (const k of [0.62, 0.80, 0.98]) ledge(y + k, 1.2, 0.045, '#f7f4ea'); }
    if (V !== 0) for (let i = 0; i < 4; i++) { const q = hx * (0.62 - i * 0.14), y = H + 0.9 + i * 0.62; g.mat('plain', i % 2 ? trim : '#f3ecdc').box(-q, y, z0 - 0.12 + i * 0.1, q, y + 0.62, z0 + 1.4, 4); }
    if (V !== 0) for (let i = -3; i <= 3; i++) g.mat('plain', i % 2 ? '#f7f2e4' : trim).box(i * 0.62 - 0.13, H - fh * 0.9, z0 - 0.34, i * 0.62 + 0.13, H + 3.4 - Math.abs(i) * 0.42, z0 + 0.1, 4, { back: false, bottom: true });
    for (const s of [-1, 1]) if (V === 2) for (let f = 0; f < floors; f++) { const y = gh + f * fh + fh * 0.8; g.mat('plain', trim).box(s * hx * 0.5 - hx * 0.26, y, z0 - 0.62, s * hx * 0.5 + hx * 0.26, y + 0.12, z0, 3, { back: false, bottom: true }); } // eyebrows
    { const q = local(b, hx > 11 ? 0 : hx * 0.3, z0 - 0.95); out.signs.push({ x: q.x, y: 3.75, z: q.z, heading: b.heading, w: 3.4, h: 0.72, cell: R.pick(SIGN_KINDS.deco) }); }
    if (V !== 0) { band(g, -2.4, 2.4, z0, 3.1, 0.24, 1.8, '#f0e9da'); g.mat('door', col, { lit: 0.9, seed: b.seed }).wall(1.7, z0 - 0.06, -1.7, z0 - 0.06, 0, 3.1, 1, 1); roofClutter(g, R, hx - 1, hz, H, 1); return H; }
    const stacks = hx > 11 ? [-hx * 0.55, hx * 0.55] : [hx * (R.chance(0.5) ? 0.5 : -0.5)];
    for (const sx of stacks) for (let f = 0; f < floors; f++) {
      const y = gh + f * fh, w = Math.min(2.6, hx * 0.3), d = 1.5;
      g.push(sx, 0, z0).mat('plain', '#f0e9da');
      const pts = []; for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + (i / 6) * Math.PI; pts.push([Math.sin(a) * -w, -Math.cos(a) * d]); }
      for (let i = 0; i < 6; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1]; g.mat('plain', f % 2 ? '#f0e9da' : col); g.wall(ax, az, bx, bz, y - 0.12, y + 0.92, 0.4, 0.25); g.wall(bx * 0.93, bz * 0.93, ax * 0.93, az * 0.93, y, y + 0.92, 0.4, 0.25); g.mat('plain', '#f7f2e6'); g.tri([ax, y - 0.12, az], [0, y - 0.12, 0], [bx, y - 0.12, bz]); g.tri([ax, y + 0.02, az], [bx, y + 0.02, bz], [0, y + 0.02, 0]); g.quad([ax, y + 0.92, az], [bx, y + 0.92, bz], [bx * 0.93, y + 0.92, bz * 0.93], [ax * 0.93, y + 0.92, az * 0.93], 0, 0, 0.4, 0.05); }
      g.pop();
    }
    // Stair tower: vertical fins rising to a stepped crown.
    const tx = hx > 11 ? 0 : -stacks[0] * 0.6, tw = 2.1;
    g.mat('plain', '#f3ecdc').box(tx - tw, 0, z0 - 0.55, tx + tw, H + 2.2, z0 + 1.6, 4);
    g.mat('panel', '#ffd8a0', { lit: 1 }); g.box(tx - 0.42, gh + 0.4, z0 - 0.60, tx + 0.42, H + 0.4, z0 - 0.5, 4, { back: false, top: false });
    g.mat('plain', trim); for (const x of [-1.5, -0.9, 0.9, 1.5]) g.box(tx + x - 0.13, gh, z0 - 0.82, tx + x + 0.13, H + 3.0, z0 - 0.5, 4);
    g.mat('plain', '#f3ecdc').box(tx - tw * 0.7, H + 2.2, z0 - 0.3, tx + tw * 0.7, H + 3.6, z0 + 1.4, 4); g.box(tx - tw * 0.36, H + 3.6, z0 - 0.1, tx + tw * 0.36, H + 5.0, z0 + 1.0, 4);
    g.mat('metal', '#d8d4c8').cbox(tx, H + 5, z0 + 0.4, 0.09, 4.2, 0.09, 2);
    band(g, tx - 3, tx + 3, z0 - 0.5, 3.1, 0.24, 1.6, '#f0e9da'); g.mat('door', col, { lit: 0.9, seed: b.seed }).wall(tx + 1.7, z0 - 0.57, tx - 1.7, z0 - 0.57, 0, 3.1, 1, 1);
    roofClutter(g, R, hx - 1, hz, H, 1);
    return H;
  }

  function fort(g, R, b) {
    const { hx, hz, floors, fh, col, trim } = b, gh = b.gh, H = gh + floors * fh, z0 = -hz, layer = b.layer, o = { seed: b.seed, lit: b.lit };
    const bays = Math.max(2, Math.round((hx * 2) / 3.9)), bw = (hx * 2) / bays;
    g.mat(layer, col, o).wall(hx, z0, -hx, z0, gh, H, bays, floors);
    g.mat(R.chance(0.5) ? layer : 'shutter', col, o); g.wall(-hx, z0, -hx, hz, gh, H, Math.round(hz / 2), floors); g.wall(hx, hz, hx, z0, gh, H, Math.round(hz / 2), floors);
    g.mat('grille', col, o).wall(-hx, hz, hx, hz, 0, H, bays, Math.round(H / fh));
    const set = b.arcade ? 3.3 : 0;
    if (b.arcade) arcade(g, R, b, hx, z0, set, gh, col, b.gothic ? 'banded' : 'ashlar');
    shops(g, R, b, -hx + 0.3, hx - 0.3, z0 + set, b.arcade ? gh * 0.92 : gh, 0.72);
    g.mat('ashlar', col); g.wall(-hx, z0 + set, -hx, hz, 0, gh); g.wall(hx, hz, hx, z0 + set, 0, gh);
    // Pilasters, string courses, bracketed cornice, balustrade.
    g.mat('ashlar', trim); const step = bays > 7 ? 2 : 1;
    for (let i = 0; i <= bays; i += step) { const x = -hx + i * bw; g.box(Math.max(-hx, x - 0.32), gh, z0 - 0.28, Math.min(hx, x + 0.32), H, z0 + 0.02, 4, { back: false, top: false }); }
    for (let f = 0; f <= floors; f++) band(g, -hx, hx, z0, gh + f * fh - 0.22, f === floors ? 0.5 : 0.28, f === floors ? 0.95 : 0.46, trim);
    g.mat('plain', trim); for (let i = 0; i < bays * 2; i++) g.box(-hx + (i + 0.5) * bw / 2 - 0.13, H - 0.72, z0 - 0.7, -hx + (i + 0.5) * bw / 2 + 0.13, H - 0.22, z0, 3, { back: false, top: false, bottom: true });
    { const flat = layer === 'shutter' || layer === 'sash'; g.mat('plain', trim); for (let f = 0; f < floors; f++) for (let i = 0; i < bays; i++) { const x = -hx + (i + 0.5) * bw, y = gh + f * fh, q = bw * 0.33; g.box(x - q, y + fh * 0.09, z0 - 0.2, x + q, y + fh * 0.13, z0, 3, { back: false, bottom: true }); if (flat) { if (f === 0 && !b.gothic) g.gable(x - q - 0.08, z0 - 0.34, x + q + 0.08, z0, y + fh * 0.87, 0.42, 'z', 3, true, 0.05); g.box(x - q, y + fh * 0.84, z0 - 0.3, x + q, y + fh * 0.875, z0, 3, { back: false, bottom: true }); } } }
    // Balconies on the piano nobile.
    if (R.chance(0.6)) for (let i = 1; i < bays; i += 2) { const x = -hx + (i + 0.5) * bw, y = gh + fh * 0.02; g.mat('plain', trim).box(x - bw * 0.42, y - 0.1, z0 - 1.15, x + bw * 0.42, y + 0.08, z0, 3, { back: false, bottom: true }); g.mat('jali', trim).box(x - bw * 0.42, y + 0.08, z0 - 1.15, x + bw * 0.42, y + 1.0, z0 - 1.05, 1.6, {}); }
    if (b.roof === 'mansard') {
      g.mat('tiles', '#ffffff').hip(-hx + 0.4, z0 + 0.5, hx - 0.4, hz - 0.4, H + 0.28, 3.6, 2.4, 3);
      for (let i = 0; i < bays; i += 2) { const x = -hx + (i + 0.5) * bw; if (Math.abs(x) > hx - 1.6) continue; g.mat('shutter', col, o).box(x - 0.95, H + 0.3, z0 + 0.7, x + 0.95, H + 2.4, z0 + 2.6, 2.1, { top: false }); g.mat('tiles', '#ffffff').gable(x - 1.05, z0 + 0.6, x + 1.05, z0 + 2.7, H + 2.4, 0.8, 'z', 3, true, 0.15); }
    } else {
      g.mat('roof', '#9c9384').floor(-hx, z0, hx, hz, H + 0.02);
      parapet(g, -hx, z0, hx, hz, H, 1.05, col);
      g.mat('plain', trim); for (let i = 0; i <= bays; i += 2) { const x = Math.max(-hx + 0.4, Math.min(hx - 0.4, -hx + i * bw)); g.box(x - 0.36, H + 0.2, z0 - 0.35, x + 0.36, H + 1.5, z0 + 0.4, 3); if (b.gothic) g.spire(x, z0, 0.42, H + 1.5, 1.4, 4, Math.PI / 4); else g.dome(x, z0, 0.3, H + 1.5, { seg: 8, ribs: 2, rows: 3 }); }
      roofClutter(g, R, hx - 1, hz, H, 2);
    }
    // A gable or segmental pediment over the middle.
    if (hx > 7 && R.chance(0.75)) {
      const w = bw * (bays % 2 ? 1.5 : 2) * 0.5 + 1.2, y = H + 0.3;
      g.mat(b.gothic ? 'banded' : 'ashlar', col).box(-w, y, z0 - 0.42, w, y + 1.8, z0 + 0.5, 4);
      g.mat('ashlar', trim).gable(-w - 0.25, z0 - 0.6, w + 0.25, z0 + 0.6, y + 1.8, w * (b.gothic ? 1.05 : 0.5), 'z', 4, true);
      g.mat('rose', col, { lit: 0.6, seed: b.seed }); if (b.gothic) g.wall(1, z0 - 0.64, -1, z0 - 0.64, y + 1.3, y + 3.3, 1, 1);
    }
    if (b.turret) { // domed corner tower
      const x = b.turret * (hx - 1.9), r = 2.5;
      g.mat(layer, col, o).prism(x, z0 + 1.4, r, gh, H + 3.6, 8, 0.7, floors + 1); band(g, x - r + 0.4, x + r - 0.4, z0 - 0.7, H + 3.5, 0.4, 0.4, trim);
      g.mat('ribs', b.gothic ? '#8f897a' : '#b0563c').dome(x, z0 + 1.4, r * 1.02, H + 3.8, { squash: 1.15, bulge: 0.05, seg: 14, ribs: 8, finial: 2.2, rows: 6 });
    }
    return H + (b.roof === 'mansard' ? 3 : 0);
  }

  function ballard(g, R, b) {
    const { hx, hz, floors, fh, col, trim } = b, gh = 5.2, H = gh + floors * fh, z0 = -hz, o = { seed: b.seed, lit: b.lit }, bays = Math.max(3, Math.round((hx * 2) / 3.7)), bw = (hx * 2) / bays;
    g.mat('sash', col, o); g.wall(hx, z0, -hx, z0, gh, H, bays, floors); g.wall(-hx, z0, -hx, hz, gh, H, Math.round(hz / 1.9), floors); g.wall(hx, hz, hx, z0, gh, H, Math.round(hz / 1.9), floors); g.wall(-hx, hz, hx, hz, 0, H, bays, floors + 1);
    // Rusticated arcaded base with deep-set round windows.
    const door = Math.floor(bays / 2);
    for (let i = 0; i < bays; i++) {
      const x0 = -hx + i * bw, dr = i === door;
      g.mat('rustic', col).archPanel(x0, x0 + bw, 0, gh, bw * 0.56, gh * 0.52, 0.5, z0, 0.55, 3);
      g.mat(dr ? 'door' : 'sash', dr ? col : '#d8d2c4', { seed: b.seed + i, lit: 0.55 }).wall(x0 + bw * 0.8, z0 + 0.5, x0 + bw * 0.2, z0 + 0.5, 0, gh * 0.86, 1, 1);
      if (dr) { g.mat('plain', trim); g.cbox(x0 + bw * 0.12, 0, z0 - 0.5, 0.42, gh * 0.86, 0.42, 2); g.cbox(x0 + bw * 0.88, 0, z0 - 0.5, 0.42, gh * 0.86, 0.42, 2); band(g, x0, x0 + bw, z0 - 0.3, gh * 0.86, 0.4, 0.55, trim); const q = local(b, x0 + bw / 2, z0 - 1); out.shopGlow.push(q); }
    }
    g.mat('rustic', col); g.wall(-hx, z0, -hx, hz, 0, gh, hz / 1.5, gh / 3); g.wall(hx, hz, hx, z0, 0, gh, hz / 1.5, gh / 3);
    band(g, -hx, hx, z0, gh - 0.3, 0.4, 0.42, trim); band(g, -hx, hx, z0, H - fh - 0.1, 0.26, 0.3, trim); band(g, -hx, hx, z0, H - 0.1, 0.65, 1.15, trim);
    g.mat('plain', trim); for (let i = 0; i < bays * 2; i++) g.box(-hx + (i + 0.5) * bw / 2 - 0.15, H - 0.6, z0 - 0.85, -hx + (i + 0.5) * bw / 2 + 0.15, H - 0.1, z0, 3, { back: false, top: false, bottom: true });
    g.mat('ashlar', trim); for (const i of [0, 1, bays - 1, bays]) { const x = Math.max(-hx + 0.45, Math.min(hx - 0.45, -hx + i * bw)); g.box(x - 0.45, gh + 0.1, z0 - 0.32, x + 0.45, H - 0.1, z0 + 0.02, 4, { back: false, top: false }); }
    parapet(g, -hx, z0, hx, hz, H + 0.55, 0.9, col, 'ashlar');
    g.mat('roof', '#8f887b').floor(-hx, z0, hx, hz, H + 0.56);
    if (R.chance(0.6)) { const w = bw * 1.5; g.mat('ashlar', col).box(-w, H + 0.55, z0 - 0.3, w, H + 2.6, z0 + 0.5, 4); g.mat('ashlar', trim).gable(-w - 0.3, z0 - 0.5, w + 0.3, z0 + 0.6, H + 2.6, w * 0.42, 'z', 4, true); }
    roofClutter(g, R, hx - 1, hz, H + 0.56, 1);
    return H + 1.4;
  }

  function mixed(g, R, b) { // Colaba, Girgaon, Crawford
    const { hx, hz, floors, fh, col, trim, layer } = b, gh = b.gh, H = gh + floors * fh, z0 = -hz, o = { seed: b.seed, lit: b.lit }, bays = Math.max(2, Math.round((hx * 2) / 3.6)), bw = (hx * 2) / bays;
    g.mat(layer, col, o).wall(hx, z0, -hx, z0, gh, H, bays, floors);
    g.mat('grille', col, o); g.wall(-hx, z0, -hx, hz, gh, H, Math.max(1, Math.round(hz / 2.4)), floors); g.wall(hx, hz, hx, z0, gh, H, Math.max(1, Math.round(hz / 2.4)), floors); g.wall(-hx, hz, hx, hz, 0, H, bays, floors + 1);
    const set = b.arcade ? 3.0 : 0;
    if (b.arcade) arcade(g, R, b, hx, z0, set, gh, col, 'plain');
    shops(g, R, b, -hx + 0.2, hx - 0.2, z0 + set, gh, 0.82);
    g.mat('plain', col); g.wall(-hx, z0 + set, -hx, hz, 0, gh); g.wall(hx, hz, hx, z0 + set, 0, gh);
    for (let f = 0; f <= floors; f++) band(g, -hx, hx, z0, gh + f * fh - 0.15, 0.2, f === floors ? 0.7 : 0.32, trim);
    // Projecting timber or concrete balconies, some boxed in.
    if (layer !== 'chawl') for (let f = 0; f < floors; f++) for (let i = 0; i < bays; i++) {
      if (!b.balc[(i + (f >> 1)) % b.balc.length]) continue;
      const x = -hx + (i + 0.5) * bw, y = gh + f * fh, w = bw * 0.44, d = 1.15;
      g.mat('plain', trim).box(x - w, y - 0.08, z0 - d, x + w, y + 0.08, z0, 3, { back: false, bottom: true });
      if (R.chance(0.7)) { g.mat('jali', R.chance(0.5) ? '#59483a' : '#cfc6b4').box(x - w, y + 0.08, z0 - d, x + w, y + 0.98, z0 - d + 0.08, 1.3); g.box(x - w, y + 0.08, z0 - d, x - w + 0.07, y + 0.98, z0, 1.3, { back: false }); g.box(x + w - 0.07, y + 0.08, z0 - d, x + w, y + 0.98, z0, 1.3, { back: false }); }
      else { g.mat('grille', '#c4bcab', { seed: b.seed + i, lit: b.lit }).box(x - w, y + 0.08, z0 - d, x + w, y + fh - 0.2, z0, 3.4, { back: false }); }
    }
    for (let k = 0; k < bays; k++) if (R.chance(0.5)) { const x = -hx + (k + R.range(0.1, 0.9)) * bw, y = gh + R.int(0, floors - 1) * fh + 0.7; g.mat('metal', '#d6d3ca').cbox(x, y, z0 - 0.28, 0.85, 0.6, 0.5, 1, { bottom: true }); }
    // Drainpipes.
    g.mat('plain', '#4b463f'); for (const x of [-hx + 0.25, hx - 0.25]) g.cbox(x, 0.2, z0 - 0.1, 0.13, H - 0.3, 0.13, 3, { top: false });
    if (b.roof === 'tile') { g.mat('tiles', '#ffffff'); if (R.chance(0.5)) g.hip(-hx, z0, hx, hz, H + 0.05, Math.min(4, hz * 0.55), null, 3, 0.8); else { g.gable(-hx, z0, hx, hz, H + 0.05, Math.min(4, hz * 0.55), 'x', 3, false, 0.8); g.mat('plain', col).gableEnds(-hx, z0, hx, hz, H, Math.min(4, hz * 0.55), 'x'); } }
    else { g.mat('roof', '#948b7c').floor(-hx, z0, hx, hz, H); parapet(g, -hx, z0, hx, hz, H, 0.95, col); roofClutter(g, R, hx - 1, hz, H, 3); if (R.chance(0.35)) { g.mat('metal', R.pick(['#3f6d8a', '#7b8388', '#9a5a3c'])); const y = H + 2.7; g.quad([hx - 0.4, y, z0 + 1], [-hx + 0.4, y, z0 + 1], [-hx + 0.4, y + 0.8, hz - 1], [hx - 0.4, y + 0.8, hz - 1], 0, 0, 3, 3); g.quad([-hx + 0.4, y - 0.02, z0 + 1], [hx - 0.4, y - 0.02, z0 + 1], [hx - 0.4, y + 0.78, hz - 1], [-hx + 0.4, y + 0.78, hz - 1], 0, 0, 3, 3); for (const x of [-hx + 0.6, hx - 0.6]) for (const z of [z0 + 1.2, hz - 1.2]) g.cbox(x, H, z, 0.12, 2.9, 0.12, 2, { top: false }); } }
    return H + (b.roof === 'tile' ? 2 : 0);
  }

  function modern(g, R, b) {
    const { hx, hz, floors, fh, col, trim, layer } = b, gh = 4.4, H = gh + floors * fh, z0 = -hz, o = { seed: b.seed, lit: b.lit }, bw = 4.2, bx = Math.max(2, Math.round((hx * 2) / bw)), bz = Math.max(2, Math.round((hz * 2) / bw));
    g.mat(layer, col, o); g.wall(hx, z0, -hx, z0, gh, H, bx, floors); g.wall(-hx, hz, hx, hz, gh, H, bx, floors); g.wall(-hx, z0, -hx, hz, gh, H, bz, floors); g.wall(hx, hz, hx, z0, gh, H, bz, floors);
    if (b.podium === 'shops') shops(g, R, b, -hx, hx, z0, gh, 0.75); else { g.mat('door', col, { lit: 0.9, seed: b.seed }).wall(hx, z0, -hx, z0, 0, gh, bx, 1); }
    g.mat('plain', col); g.wall(-hx, z0, -hx, hz, 0, gh); g.wall(hx, hz, hx, z0, 0, gh); g.wall(-hx, hz, hx, hz, 0, gh);
    if (layer === 'modern') for (let f = 0; f < floors; f++) for (const x of [-hx * 0.5, hx * 0.5]) { const y = gh + f * fh, w = Math.min(2, hx * 0.36); g.mat('plain', trim).box(x - w, y - 0.1, z0 - 1.4, x + w, y + 0.08, z0, 3, { back: false, bottom: true }); g.mat('plain', col).box(x - w, y + 0.08, z0 - 1.4, x + w, y + 0.95, z0 - 1.28, 3); }
    else if (layer === 'ribbon' || layer === 'grid') { g.mat('concrete', trim); const st = layer === 'grid' ? 2 : 1; for (let i = 0; i <= bx; i += st) { const x = -hx + (i * hx * 2) / bx; for (const [za, zb] of [[z0 - 0.5, z0], [hz, hz + 0.5]]) g.box(x - 0.2, gh, za, x + 0.2, H + 0.8, zb, 4); } }
    band(g, -hx, hx, z0, gh - 0.3, 0.45, 1.1, trim);
    g.mat('roof', '#9a958a').floor(-hx, z0, hx, hz, H); parapet(g, -hx, z0, hx, hz, H, 1.2, col);
    g.mat('concrete', trim).cbox(R.range(-hx * 0.4, hx * 0.4), H, R.range(-1, hz * 0.3), hx * 0.8, 3.6, hz * 0.7, 4); roofClutter(g, R, hx - 1.5, hz, H, 2);
    if (H > 45) { g.mat('panel', '#ff2a18', { lit: 1 }).cbox(hx - 0.7, H + 1.2, z0 + 0.7, 0.35, 0.35, 0.35, 1); out.beacons.push({ ...local(b, hx - 0.7, z0 + 0.7), y: H + 1.6 }); }
    return H + 1.2;
  }


  // Behind the street front nobody sees shop windows: plain walls, a stair head, tanks.
  function back(g, R, b) {
    const { hx, hz, floors, fh, col } = b, H = b.gh + floors * fh, z0 = -hz, o = { seed: b.seed, lit: b.lit }, n = floors + 1, bx = Math.max(2, Math.round((hx * 2) / 3.8)), bz = Math.max(1, Math.round((hz * 2) / 4.4));
    g.mat(b.layer, col, o).wall(hx, z0, -hx, z0, 0, H, bx, n); g.mat('grille', col, o); g.wall(-hx, hz, hx, hz, 0, H, bx, n); g.mat('shutter', col, o); g.wall(-hx, z0, -hx, hz, 0, H, bz, n); g.wall(hx, hz, hx, z0, 0, H, bz, n);
    band(g, -hx, hx, z0, H - 0.2, 0.22, 0.4, b.trim);
    if (b.roof === 'tile' || b.roof === 'mansard') { b.roof = 'tile'; g.mat('tiles', '#ffffff').hip(-hx, z0, hx, hz, H, Math.min(3.4, hz * 0.55), null, 3, 0.6); return H + 2; }
    g.mat('roof', '#948b7c').floor(-hx, z0, hx, hz, H); parapet(g, -hx, z0, hx, hz, H, 0.9, col); roofClutter(g, R, hx - 1, hz, H, 0);
    return H;
  }

  const STYLES = { deco, fort, ballard, mixed, modern, back };

  function design(R, dist, hx, tall) {
    const b = { seed: R.int(0, 255), arcade: false, archK: 0.5, gothic: false, turret: 0, gh: 4.6 };
    const lit = (a, c) => R.range(a, c);
    if (dist === 'marine') { b.kind = 'deco'; b.floors = R.pick([5, 5, 5, 6, 6]); b.fh = 3.5; b.col = R.pick(PAL.deco); b.lit = lit(0.42, 0.62); b.layer = 'deco'; }
    else if (dist === 'ballard') { b.kind = 'ballard'; b.floors = R.pick([3, 3, 4]); b.fh = 4.5; b.col = R.pick(PAL.ballard); b.trim = '#cbc3b1'; b.lit = lit(0.16, 0.34); b.layer = 'sash'; }
    else if (dist === 'nariman') { b.kind = 'modern'; b.layer = R.pick(['ribbon', 'grid', 'curtain', 'grid', 'ribbon', 'office']); b.floors = R.int(11, 25); b.fh = 3.7; b.col = R.pick(PAL.nariman); b.trim = R.pick(PAL.nariman); b.lit = lit(0.32, 0.58); b.podium = R.chance(0.4) ? 'shops' : 'lobby'; }
    else if (dist === 'fort') {
      b.kind = 'fort'; b.floors = R.pick([3, 3, 4, 4, 4]); b.fh = R.range(3.9, 4.4); b.gh = R.range(4.9, 5.5); b.col = R.pick(PAL.fort); b.trim = R.pick(['#d9ccb0', '#e2d7c0', '#bfae90', '#c9bda6']); b.gothic = R.chance(0.35); b.archK = b.gothic ? 0.8 : 0.5;
      b.layer = b.gothic ? R.pick(['gothic', 'verandah', 'archwin']) : R.pick(['archwin', 'shutter', 'archwin', 'sash', 'verandah']); b.lit = lit(0.22, 0.45); b.roof = R.chance(0.36) ? 'mansard' : 'flat'; b.turret = hx > 6 && R.chance(0.22) ? R.sign() : 0;
    } else if (dist === 'churchgate') {
      if (R.chance(0.78)) { b.kind = 'deco'; b.floors = R.pick([4, 5, 5]); b.fh = 3.5; b.col = R.pick(PAL.deco); b.lit = lit(0.38, 0.58); b.layer = 'deco'; }
      else { b.kind = 'modern'; b.layer = R.pick(['modern', 'office', 'ribbon']); b.floors = R.int(4, 6); b.fh = 3.4; b.col = R.pick(PAL.modern); b.trim = '#e8e1d2'; b.lit = lit(0.34, 0.54); b.podium = 'shops'; }
    } else if (dist === 'girgaon' && (tall || R.chance(0.06))) { b.kind = 'modern'; b.layer = R.pick(['modern', 'modern', 'office', 'grid']); b.floors = R.int(5, 9); b.fh = 3.3; b.col = R.pick(PAL.modern); b.trim = '#dcd4c4'; b.lit = lit(0.32, 0.54); b.podium = 'shops'; }
    else {
      b.kind = 'mixed'; b.floors = R.pick(dist === 'crawford' ? [2, 2, 3, 3, 3] : [2, 3, 3, 4, 4]); b.fh = R.range(3.3, 3.8); b.gh = R.range(4.1, 4.6); b.col = R.pick(PAL.colaba); b.trim = R.pick(['#e6dbc3', '#cbbfa8', '#b9a88b', '#f0e8d6']);
      b.layer = R.pick(dist === 'colaba' ? ['shutter', 'chawl', 'archwin', 'shutter', 'deco', 'grille'] : ['chawl', 'chawl', 'grille', 'shutter', 'modern']); b.lit = lit(0.36, 0.60); b.roof = b.floors < 5 && R.chance(0.42) ? 'tile' : 'flat'; b.balc = Array.from({ length: R.int(2, 5) }, () => R.chance(0.42));
    }
    return b;
  }

  function erect(b) {
    const R = G.rng.at('bld', b.x, b.z), { hx, hz } = b, g = chunkGeo(b.x, b.z);
    b.trim ??= '#d9ccb0';
    g.at(b.x, KERB_Y, b.z, b.heading).flood(0);
    const before = g.tris, H = STYLES[b.kind](g, R, b);
    b.H = H; b.tris = g.tris - before;
    // Massing for distance and for the sun.
    const f = farGeo(b.x, b.z), gh = b.gh ?? 4.4, fl = b.floors, set = b.arcade ? 3.2 : 0; f.at(b.x, KERB_Y, b.z, b.heading).flood(0);
    const roofH = b.roof === 'mansard' || b.roof === 'tile' ? 2.4 : 0, top = H - roofH, e = 0.06, bx = Math.max(2, Math.round((hx * 2) / 3.9)), bz = Math.max(2, Math.round((hz * 2) / 3.9));
    f.mat(b.layer, b.col, { seed: b.seed, lit: b.lit });
    f.wall(hx - e, -hz + e, -hx + e, -hz + e, gh, top, bx, fl); f.wall(-hx + e, -hz + e, -hx + e, hz - e, gh, top, bz, fl); f.wall(-hx + e, hz - e, hx - e, hz - e, 0, top, bx, fl + 1); f.wall(hx - e, hz - e, hx - e, -hz + e, gh, top, bz, fl);
    f.mat(b.kind === 'ballard' ? 'rustic' : 'shop', b.col, { seed: b.seed, lit: 0.6 }).wall(hx - e, -hz + e + set, -hx + e, -hz + e + set, 0, gh, bx, 1); f.mat('plain', b.col); f.wall(-hx + e, -hz + set, -hx + e, hz - e, 0, gh); f.wall(hx - e, hz - e, hx - e, -hz + set, 0, gh);
    if (set) f.ceil(-hx + e, -hz + e, hx - e, -hz + set, gh);
    if (roofH) f.mat('tiles', '#ffffff').hip(-hx + e, -hz + e, hx - e, hz - e, top, roofH + 1, Math.min(hx, hz) * 0.7, 3); else f.mat('roof', '#9a9284').floor(-hx + e, -hz + e, hx - e, hz - e, top);
    const c = local(b, 0, set / 2);
    colliders.addBox(c.x, c.z, hx, hz - set / 2, b.heading, { y1: H, tag: 'building' });
    out.masses.push({ x: b.x, z: b.z, hx, hz, heading: b.heading, h: H });
    count++;
  }

  const KERB_Y = 0.14;
  function place(x, z, hx, hz, heading, road, opts = {}) {
    if (F.overlaps(x, z, hx, hz, heading, 0.7) || !F.freeForBuilding(x, z, hx, hz, heading, opts.clear ?? -0.3)) return false;
    F.claim(x, z, hx, hz, heading, 'building');
    const R = G.rng.at('design', x, z), dist = districtOf(x, z, road), b = { ...design(R, dist, hx, opts.tall), x, z, hx, hz, heading, road };
    if (road?.arcade && !opts.back && (b.kind === 'fort' || b.kind === 'mixed') && hz > 5.5) { b.arcade = true; b.gh = 5.6; }
    if (opts.back) { b.arcade = false; b.turret = 0; if (dist !== 'nariman') { b.kind = 'back'; b.floors = Math.min(b.floors, dist === 'marine' ? 4 : 3); b.gh = 4; } }
    erect(b);
    return true;
  }

  // ---------- lots along the streets ----------
  function streets() {
    // Grand roads choose their corners first.
    const order = [...roadnet.roads].sort((a, b) => (b.seaSide ? 9 : 0) + b.lanes - (a.seaSide ? 9 : 0) - a.lanes);
    for (const r of order) for (const side of [-1, 1]) {
      if (r.seaSide === (side < 0 ? 'left' : 'right')) continue;
      const foot = side < 0 ? r.footL : r.footR, R = G.rng.stream(`lots:${r.id}:${side}`);
      let s = 0;
      while (s < r.length - 8) {
        const p0 = roadnet.sample(r, s + 8), dist = districtOf(p0.x + Math.cos(p0.heading) * side * 25, p0.z + Math.sin(p0.heading) * side * 25, r);
        const wide = dist === 'marine' ? R.range(20, 28) : dist === 'nariman' ? R.range(24, 34) : dist === 'ballard' ? R.range(20, 30) : dist === 'fort' ? R.range(14, 26) : R.range(9, 18);
        const deep = dist === 'marine' ? R.range(14, 18) : dist === 'nariman' ? R.range(18, 24) : dist === 'ballard' ? R.range(14, 18) : R.range(11, 16);
        const setb = dist === 'marine' ? 2.2 : dist === 'nariman' ? 4 : 0.35;
        let ok = false;
        for (const [w, d, sb = setb] of [[wide, deep], [wide * 0.7, deep * 0.8], [Math.max(8, wide * 0.5), Math.max(7, deep * 0.6)], ...(dist === 'marine' ? [[wide * 0.8, 8, 0.4], [wide * 0.6, 6.4, 0.3], [11, 5.4, 0.2]] : [])]) {
          if (dist === 'nariman' && w < 15) continue;
          const c = roadnet.sample(r, s + w / 2), off = side * (r.half + foot + sb + d / 2), x = c.x + Math.cos(c.heading) * off, z = c.z + Math.sin(c.heading) * off;
          if (place(x, z, w / 2, d / 2, c.heading - (side * Math.PI) / 2, r)) { s += w + (dist === 'marine' ? R.range(2.5, 4.5) : dist === 'nariman' ? R.range(7, 14) : R.chance(0.08) ? 2.6 : 0.02); ok = true; break; }
        }
        if (!ok) s += 2;
      }
    }
  }

  // ---------- behind them ----------
  const nearRoad = (x, z) => { // the field already knows the nearest segment for most of the map
    const k = F.seg[F.cellAt(x, z)]; if (!(k >= 0)) return roadnet.nearest(x, z, 160);
    const r = roadnet.roads[k >> 10], p = r.pts[k & 1023], q = r.pts[(k & 1023) + 1], dx = q.x - p.x, dz = q.z - p.z;
    return { road: r, heading: Math.atan2(dx, -dz), side: Math.sign(-(x - p.x) * dz + (z - p.z) * dx) || 1 };
  };
  function blocks() {
    const R = G.rng.stream('blocks');
    for (let z = map.BOUNDS.minZ - 60; z < map.BOUNDS.maxZ + 60; z += 10) for (let x = map.BOUNDS.minX; x < map.BOUNDS.maxX; x += 10) {
      const px = x + R.range(-2, 2), pz = z + R.range(-2, 2);
      const od = F.outerDist(px, pz); if (od < 7 || !F.buildable[F.cellAt(px, pz)]) continue;
      const n = nearRoad(px, pz), h = n ? n.heading + (n.side < 0 ? Math.PI / 2 : -Math.PI / 2) : 0;
      if (px < -600 && pz < -905) continue;
      for (const [w, d] of [[17, 15], [13, 11], [9, 9]]) if (place(px, pz, w / 2, d / 2, h, n?.road || null, { back: true, tall: R.chance(0.34), clear: 1.2 })) break;
    }
  }

  // Unreachable city beyond the north and south edges: massing only.
  function beyond() {
    const R = G.rng.stream('beyond');
    const add = (x, z) => {
      const hx = R.range(7, 14), hz = R.range(7, 12), fl = R.chance(0.16) ? R.int(16, 34) : R.int(3, 9), H = 4 + fl * 3.4, f = farGeo(x, z), layer = R.pick(['modern', 'office', 'grille', 'grid', 'chawl', 'ribbon']);
      f.at(x, 0.1, z, R.range(-0.3, 0.3)).flood(0).mat(layer, R.pick(PAL.modern), { seed: R.int(0, 255), lit: R.range(0.3, 0.6) });
      const pts = [[hx, -hz], [-hx, -hz], [-hx, hz], [hx, hz]]; f.ring(pts, 0, H, 4, 3.4); f.mat('roof', '#8c867b').floor(-hx, -hz, hx, hz, H);
    };
    for (let z = -1490; z < -1105; z += 34) for (let x = -800; x < 540; x += 34) add(x + R.range(-6, 6), z + R.range(-6, 6));
    for (let z = 915; z < 1240; z += 34) for (let x = -155; x < 165; x += 34) add(x + R.range(-5, 5), z + R.range(-5, 5));
  }

  return { streets, blocks, beyond, get count() { return count; } };
}

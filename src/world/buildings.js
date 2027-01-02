// Fills the blocks between the roads: lots along every street in the style of the district,
// then back buildings behind them. Near detail goes to chunkGeo, plain massing to farGeo
// (which is also the sun's shadow caster).

import { RECT, CELL, NX, NZ } from './field.js';
import { SIGN_KINDS } from './textures.js';
import { ghostOf } from './geo.js';

const PAL = {
  deco: ['#f3dfa8', '#f6ecd2', '#eec27c', '#c3dcb8', '#f0b799', '#eadcc0', '#aecfdc', '#f5e08e', '#e8a48c', '#f7f1e2', '#d9c3da', '#d8b07c'],
  decoTrim: ['#b5563a', '#3f6f78', '#8a6a3c', '#f7f2e4', '#5d7a56', '#a63c34'],
  fort: ['#cdbb97', '#b9a584', '#e2d6bc', '#a89a83', '#d4b173', '#c09a82', '#e0c88f', '#9e9688', '#c98f6a', '#d9cfc0', '#b7b38e'],
  ballard: ['#c9b48c', '#9fa3a0', '#d8cba8', '#b98f72', '#e2d9c4', '#a8a08c', '#c7a27a', '#8f9a98', '#d9bfa0'],
  ballardTrim: ['#e6dcc6', '#cbc3b1', '#f0e8d8', '#b8ac94'],
  colaba: ['#e0bf7c', '#c98f62', '#a9c4a4', '#dfa07c', '#94b4c8', '#ead9ae', '#c7b08c', '#d18672', '#e6dcc8', '#d9a83e', '#8fb0a4', '#c9a0b0'],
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

// West and east shore of the unreachable land north and south of the map at a given z.
export function beyondEdge(z) {
  const n = (u) => Math.sin(u * 0.021) * 26 + Math.sin(u * 0.057 + 1) * 13 + Math.sin(u * 0.13 + 2) * 6;
  if (z < 0) { const t = Math.max(0, (-1098 - z) / 900); return [-830 + n(z) * Math.min(1, t * 8) + t * 260, 560 + n(z + 400) * Math.min(1, t * 8) - t * 330]; }
  const t = Math.max(0, (z - 898) / 600); return [-170 + n(z) * Math.min(1, t * 8) + t * t * 140, 176 + n(z + 300) * Math.min(1, t * 8) - t * t * 150];
}

export function createBuildings(G, F, chunkGeo, farGeo, city, later) {
  const { roadnet, map } = G.world, real = G.world.colliders, none = { push() {} }, mute = { signs: none, shopGlow: none, beacons: none };
  let out = city, colliders = real; // both muted while a building's walls are built on demand
  const ghost = ghostOf(), fronts = (G.world.shopFronts = []); // where every unit stands and what it sells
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
  const GOODS = { shop: ['#b98a4a', '#8c6a3a', '#a8442c', '#d0b070'], shopb: ['#8c1f36', '#c07a24', '#1f5560', '#d8c49a', '#5c1f52'], shopc: ['#3f6f8a', '#b5702a', '#a63a30', '#d8c06a'], shopd: ['#c9982c', '#b08a3a', '#8a2f3a', '#3f7a6a'], shope: ['#6a2a20', '#c25a2a', '#2c4658', '#b08a3a'], shopf: ['#a8782c', '#c09a50', '#5a3a24', '#7a2e24'] };
  const FRONTS = ['#7a1f24', '#1d4f63', '#c9952a', '#2e5b3a', '#d9d0bc', '#5a2f5e', '#b5502a', '#28324e', '#3d3a36', '#8fae9a', '#c98f9a'];
  const SHUT = ['#8fa7ad', '#6f8f86', '#a9a294', '#7d8fae', '#b08a6a', '#93a07a', '#c2b79c'], SHUT_ONLY = 2 / 255, OPEN_ONLY = 1 / 255; // flags the city shader reads: shown only while this shop is shut, or open
  const STOCK = { 42: 'shopg', 11: 'shoph', 41: 'shoph' }, ENTRY = [16, 20, 28]; // boards with a tile of their own: music, chemists; hotel, travel agent and lodge
  function shops(g, R, b, x0, x1, z, h, busy) {
    const w = x1 - x0, n = Math.max(1, Math.round(w / 3.8)), bw = w / n, door = R.int(0, n - 1), top = Math.min(3.15, h * 0.7), p = 0.2, wall = b.kind === 'fort' ? 'ashlar' : 'plain';
    const paint = R.pick(['#5a3a22', '#2f4a3e', '#3a3a3c', '#6b4a2c', '#7a2e22', '#2c4258']);
    g.mat(wall, b.col, { seed: b.seed }).wall(x1, z, x0, z, top, h);
    let last = '', last2 = '';
    for (let i = 0; i < n; i++) {
      const a = x0 + i * bw, c = a + bw, l = a + p, r = c - p, cx = (a + c) / 2, isDoor = i === door && n > 1, open = !isDoor && R.chance(busy), kind = isDoor ? 'door' : R.pick(TRADES.filter((t) => t !== last && t !== last2)), flip = R.sign(), sd = R.int(0, 255); let back = null, cell = -1, pane = 0;
      g.mat(wall, b.col); g.box(a, 0, z - 0.05, l, top, z + 0.22, 4, { back: false, top: false }); g.box(r, 0, z - 0.05, c, top, z + 0.22, 4, { back: false, top: false });
      if (isDoor) { g.mat('ashlar', '#a89c88').box(l, 0, z - 0.3, r, 0.14, z + 0.2, 2, { back: false }); }
      else if (!open) g.mat('roller', SHUT[sd % SHUT.length], { seed: sd }).wall(r, z + 0.12, l, z + 0.12, 0, top, 1, 1);
      else {
        const D = 1.5, zi = z + D, G0 = GOODS[kind], o = { seed: sd, lit: 1 };
        last2 = last; last = kind; back = [kind, flip, o, zi]; if (R.chance(0.62)) { const tone = R.pick(FRONTS); g.mat('smooth', tone).wall(c, z - 0.055, a, z - 0.055, top, Math.min(h, top + 1.45)); g.box(a, 0, z - 0.09, l, top, z - 0.04, 3, { back: false, top: false }); g.box(r, 0, z - 0.09, c, top, z - 0.04, 3, { back: false, top: false }); }
        g.mat('concrete', '#7d7262').floor(l, z, r, zi, 0.12, 2); g.mat('ashlar', '#a89c88').box(l, 0, z - 0.24, r, 0.12, z, 2, { back: false });
        g.mat('roller', SHUT[sd % SHUT.length], { seed: sd, lit: SHUT_ONLY }).wall(r, z - 0.02, l, z - 0.02, 0.1, top, 1, 1); g.mat('plain', '#b9b0a0').ceil(l, z, r, zi, top - 0.01);
        g.mat('panel', '#ffe9c4', { lit: 0.5, seed: sd }).box(cx - 0.6, top - 0.10, z + 0.62, cx + 0.6, top - 0.05, z + 0.70, 1, { top: false, bottom: true });
        const glazed = (kind === 'shopd' || kind === 'shopb' || kind === 'shopc') && R.chance(0.55), m = glazed ? l + (r - l) * 0.62 : r;
        if (glazed) { g.mat('smooth', paint).box(l, 0, z + 0.10, m, 0.5, z + 0.24, 2, { back: false }); pane = m; g.mat('smooth', paint).box(m - 0.05, 0.5, z + 0.08, m + 0.03, top, z + 0.3, 2, { top: false }); }
        else {
          const cl = l + R.range(0, 0.5), cr = r - R.range(0.5, 1.0), ch = kind === 'shopb' ? 0.72 : 0.95; // counter piled with goods
          g.mat(kind === 'shopd' ? 'smooth' : 'plain', paint).box(cl, 0, z + 0.32, cr, ch, z + 0.8, 1.5, { back: false }); g.mat('smooth', '#cfc4ae').box(cl - 0.03, ch, z + 0.28, cr + 0.03, ch + 0.04, z + 0.82, 2, { back: false });
          for (let x = cl + 0.05; x < cr - 0.25;) { const q = R.range(0.16, 0.34); const u = R.next(), hh = R.range(0.1, 0.34); g.mat('plain', R.pick(G0), { seed: sd }); if (u < 0.4) g.box(x, ch + 0.04, z + 0.36, x + q, ch + 0.04 + hh, z + 0.7, 1, { back: false }); else if (u < 0.75) for (const w of [0.44, 0.62]) g.cyl(x + q / 2, z + w, Math.min(0.085, q / 2.2), ch + 0.04, ch + 0.08 + hh * 0.8, 6, 1); else g.spire(x + q / 2, z + 0.52, q * 0.62, ch + 0.04, 0.2, 7); x += q + R.range(0.02, 0.14); }
          if (kind !== 'shopd') for (let k = R.int(0, 2); k > 0; k--) { const x = R.range(l + 0.1, r - 0.5); g.mat('plain', R.pick(G0), { seed: sd, lit: OPEN_ONLY }).box(x, 0, z - 0.32, x + 0.4, R.range(0.3, 0.62), z + 0.02, 1, { back: false }); }
        }
        if (kind === 'shop' || kind === 'shopb' || kind === 'shopf') for (let x = l + R.range(0.1, 0.4); x < r - 0.3; x += R.range(0.32, 0.7)) { const L = kind === 'shopb' ? R.range(0.7, 1.15) : R.range(0.25, 0.5); g.mat('smooth', R.pick(G0)).box(x, top - L, z + 0.02, x + (kind === 'shopb' ? 0.26 : 0.18), top, z + 0.09, 1, { back: false, top: false }); }
        out.shopGlow.push(local(b, cx, z - 1.6));
      }
      g.mat('metal', '#8b8a84').box(l, top - 0.02, z - 0.14, r, top + 0.26, z + 0.02, 2, { back: false, bottom: true }); // shutter housing
      const sh = Math.min(0.92, h - top - 0.42), q = local(b, cx, z - 0.12);
      if (sh > 0.35 && (isDoor ? R.chance(0.6) : true)) out.signs.push({ x: q.x, y: top + 0.18 + sh / 2, z: q.z, heading: b.heading, w: Math.min(bw * 0.94, sh * 4.4), h: sh, cell: (cell = R.pick(SIGN_KINDS[kind])) });
      // What stands behind the opening answers to the board above it.
      const entry = ENTRY.includes(cell), look = isDoor ? (entry ? 'lodge' : 'door') : STOCK[cell] || kind;
      if (isDoor) g.mat(look, b.col, { seed: sd, lit: entry ? 1 : 0.7 }).wall(r, z + 0.18, l, z + 0.18, 0, top, 1, 1);
      if (!open) g.mat('plain', '#8f8676').ceil(l, z - 0.02, r, z + 0.3, top - 0.01); // soffit over a door or a shut shop
      if (back) { const [, f, o, zi] = back; g.mat(look, '#ffffff', o).wall(r, zi, l, zi, 0, top, f, 1); g.wall(l, zi, l, z + 0.2, 0, top, 0.42, 1); g.wall(r, z + 0.2, r, zi, 0, top, 0.42, 1);
        if (pane) { const q = (l + pane) / 2, s = (pane - l) / (r - l); g.wall(pane, z + 0.14, l, z + 0.14, 0.5, top, s, 0.68, 0.02, 0.3); g.mat('smooth', paint).box(q - 0.025, 0.5, z + 0.09, q + 0.025, top, z + 0.14, 2, { back: false, top: false }).box(l, top - 0.62, z + 0.08, pane, top - 0.56, z + 0.14, 2, { back: false, left: false, right: false, bottom: true }); } } // stock in the window, behind a mullion and a transom
      if (out !== mute) fronts.push({ ...local(b, cx, z), heading: b.heading, kind: isDoor || open ? look : 'roller', cell, arcade: !!b.arcade });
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

  // Where the opening sits in each facade tile: left, right, sill and head, as shares of a bay and a floor.
  const WIN = { shutter: [0.20, 0.80, 0.17, 0.82], grille: [0.18, 0.82, 0.25, 0.81], modern: [0.08, 0.64, 0.24, 0.82], office: [0.12, 0.88, 0.30, 0.82], sash: [0.25, 0.75, 0.17, 0.83], archwin: [0.24, 0.76, 0.13, 0], deco: [0.10, 0.90, 0.27, 0.81] };
  // Sills and chajjas in the round. The sun-shade is one slab per window, one per floor, or a sloped hood.
  function windowTrim(g, b, hw, z, gh, bays) {
    const W = WIN[b.sideLayer || b.layer]; if (!W) return; const bw = (hw * 2) / bays, k = b.seed % 3, flip = b.layer === 'modern', d = 0.42 + (b.seed % 5) * 0.07, trim = b.trim;
    for (let f = 0; f < Math.min(b.floors, 6); f++) { const y = gh + f * b.fh, head = y + b.fh * W[3];
      if (k === 1 && W[3]) g.mat('plain', trim).box(-hw + 0.1, head, z - d, hw - 0.1, head + 0.1, z, 4, { back: false, bottom: true });
      for (let i = 0; i < bays; i++) { const a = -hw + (i + (flip ? 1 - W[1] : W[0])) * bw, c = -hw + (i + (flip ? 1 - W[0] : W[1])) * bw, ys = y + b.fh * W[2];
        g.mat('plain', trim).box(a, ys - 0.1, z - 0.2, c, ys, z, 3, { back: false, bottom: true }); if (!W[3] || k === 1) continue;
        if (k === 0) g.box(a - 0.1, head, z - d, c + 0.1, head + 0.09, z, 3, { back: false, bottom: true });
        else { g.quad([c + 0.1, head - 0.12, z - d], [a - 0.1, head - 0.12, z - d], [a - 0.1, head + 0.16, z], [c + 0.1, head + 0.16, z], 0, 0, 0.6, 0.2); g.quad([a - 0.1, head - 0.16, z - d], [c + 0.1, head - 0.16, z - d], [c + 0.1, head + 0.06, z], [a - 0.1, head + 0.06, z], 0, 0, 0.6, 0.2); }
      }
    }
  }
  // A side that looks on to a street or a square is a front too: shops or an arcaded base, courses,
  // cornice and corner piers carried round from the main elevation.
  function turnCorner(g, b, s) {
    const R = G.rng.at('corner', b.x + s, b.z), { hz: hw, floors, fh, col } = b, trim = b.trim, gh = b.kind === 'ballard' ? 5.2 : b.gh ?? 4.4, H = gh + floors * fh, c = local(b, s * b.hx, 0), stone = b.kind === 'fort' || b.kind === 'ballard';
    g.at(c.x, KERB_Y, c.z, b.heading + (s * Math.PI) / 2).flood(0);
    const bays = b.kind === 'fort' ? Math.max(1, Math.round(hw / 2)) : b.kind === 'ballard' ? Math.max(1, Math.round(hw / 1.9)) : b.kind === 'mixed' ? Math.max(1, Math.round(hw / 2.4)) : Math.max(2, Math.round((hw * 2) / 4.2)), bw = (hw * 2) / bays;
    if (b.kind === 'ballard') for (let i = 0; i < bays; i++) { const x0 = -hw + i * bw, dr = i === bays >> 1; g.mat(b.base || 'rustic', col).archPanel(x0, x0 + bw, 0, gh, bw * 0.56, gh * 0.52, 0.5, 0, 0.55, 1.5); g.mat(dr ? 'door' : 'sash', '#d8d2c4', { seed: b.seed + i + 40, lit: 0.55 }).wall(x0 + bw * 0.8, 0.5, x0 + bw * 0.2, 0.5, 0, gh * 0.86, 1, 1); }
    else if (b.kind !== 'deco') { if (b.podium === 'lobby') return; const front = b.arcade ? 3.4 : 0.3, m = s > 0 ? [-hw + front, hw - 0.3] : [-hw + 0.3, hw - front]; g.mat(stone ? 'ashlar' : 'plain', col); g.wall(m[0], 0, -hw, 0, 0, gh); g.wall(hw, 0, m[1], 0, 0, gh); shops(g, R, { ...b, arcade: false }, m[0], m[1], 0, gh, 0.6); }
    b.sideLayer = b.kind === 'mixed' ? 'grille' : b.kind === 'deco' ? 'office' : b.layer; if (b.kind === 'deco') { b.sideLayer = null; return; } windowTrim(g, b, hw, 0, gh, bays); b.sideLayer = null;
    for (let f = 0; f <= floors; f++) band(g, -hw, hw, 0, gh + f * fh - 0.2, f === floors ? (stone ? 0.5 : 0.24) : 0.24, f === floors ? 0.9 : 0.36, trim);
    if (stone) { g.mat('plain', trim); for (let i = 0; i < bays * 2; i++) { const x = -hw + ((i + 0.5) * bw) / 2; g.box(x - 0.13, H - 0.7, -0.68, x + 0.13, H - 0.2, 0, 3, { back: false, top: false, bottom: true }); } g.mat('ashlar', trim); for (const x of [-hw + 0.4, hw - 0.4]) g.box(x - 0.4, gh, -0.28, x + 0.4, H - 0.2, 0.02, 4, { back: false, top: false }); }
    else for (let i = 0; i < bays; i++) if ((b.seed + i) % 2) for (let f = 0; f < floors; f++) { const x = -hw + (i + 0.5) * bw, y = gh + f * fh, w = bw * 0.36; if ((f + i + b.seed) % 3 === 0) continue; g.mat('plain', trim).box(x - w, y - 0.08, -1.05, x + w, y + 0.08, 0, 3, { back: false, bottom: true }); g.mat('jali', '#59483a').box(x - w, y + 0.08, -1.05, x + w, y + 0.96, -0.98, 1.3); }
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
    const V = b.v = hz < 4.5 ? 2 + (b.seed & 1) : (b.seed + (b.turn || 0)) % 5;
    if (V === 3) { // full-height fins and a set-back attic storey
      const k = Math.max(3, Math.round((hx - r) / 1.7)); g.mat('plain', trim === '#f7f2e4' ? '#d8b98a' : '#f7f2e4'); for (let i = 0; i <= k; i++) { const x = (hx - r - 0.3) * (2 * i / k - 1); g.box(x - 0.14, gh + 0.1, z0 - 0.62, x + 0.14, H + 1.5, z0 + 0.05, 4, { back: false, bottom: true }); }
      const q = hx * 0.72; g.mat('office', col, o).box(-q, H, z0 + 2.4, q, H + 3.1, hz - 1.2, 3.1, { top: false }); g.mat('plain', trim).box(-q - 0.6, H + 3.1, z0 + 1.8, q + 0.6, H + 3.32, hz - 0.8, 4, { bottom: true });
    }
    if (V === 4) { // off-centre drum tower with portholes, eyebrows on the plain wing
      const s = b.seed & 2 ? 1 : -1, x = s * hx * 0.42; g.mat('plain', '#f3ecdc').cyl(x, z0 + 0.7, 2.3, gh, H + 3.4, 14); g.mat('plain', trim).cyl(x, z0 + 0.7, 2.6, H + 3.4, H + 3.7, 14); g.mat('plain', '#f3ecdc').cyl(x, z0 + 0.7, 1.4, H + 3.7, H + 5.4, 12); g.mat('metal', '#d8d4c8').cbox(x, H + 5.4, z0 + 0.7, 0.08, 3.4, 0.08, 2);
      for (let f = 0; f < floors; f++) { const y = gh + f * fh; g.mat('panel', '#e8c890', { lit: 1 }).cbox(x, y + 1.3, z0 - 1.6, 0.7, 0.9, 0.08, 2); g.mat('plain', trim).box(x - 2.4, y + fh - 0.5, z0 - 1.75, x + 2.4, y + fh - 0.36, z0, 3, { back: false, bottom: true }); const u = -s * hx * 0.38; g.box(u - hx * 0.36, y + fh * 0.8, z0 - 0.7, u + hx * 0.36, y + fh * 0.8 + 0.12, z0, 3, { back: false, bottom: true }); }
    }
    if (V === 1) for (let f = 1; f < floors; f++) { const y = gh + f * fh; ledge(y - 0.12, 1.25, 0.16, '#f2ece0'); ledge(y + 0.04, 1.22, 0.42, f % 2 ? trim : col); for (const k of [0.62, 0.80, 0.98]) ledge(y + k, 1.2, 0.045, '#f7f4ea'); }
    if (V === 1 || V === 2) for (let i = 0; i < 4; i++) { const q = hx * (0.62 - i * 0.14), y = H + 0.9 + i * 0.62; g.mat('plain', i % 2 ? trim : '#f3ecdc').box(-q, y, z0 - 0.12 + i * 0.1, q, y + 0.62, z0 + 1.4, 4); }
    if (V === 1 || V === 2) for (let i = -3; i <= 3; i++) g.mat('plain', i % 2 ? '#f7f2e4' : trim).box(i * 0.62 - 0.13, H - fh * 0.9, z0 - 0.34, i * 0.62 + 0.13, H + 3.4 - Math.abs(i) * 0.42, z0 + 0.1, 4, { back: false, bottom: true });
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
    g.mat(R.chance(0.5) || b.openL || b.openR ? layer : 'shutter', col, o); g.wall(-hx, z0, -hx, hz, gh, H, Math.round(hz / 2), floors); g.wall(hx, hz, hx, z0, gh, H, Math.round(hz / 2), floors);
    g.mat('grille', col, o).wall(-hx, hz, hx, hz, 0, H, bays, Math.round(H / fh));
    const set = b.arcade ? 3.3 : 0;
    if (b.arcade) arcade(g, R, b, hx, z0, set, gh, col, b.gothic ? 'banded' : 'ashlar');
    shops(g, R, b, -hx + 0.3, hx - 0.3, z0 + set, b.arcade ? gh * 0.92 : gh, 0.72);
    flank(g, b, hx, z0 + set, hz, gh, col, 'sash');
    // Pilasters, string courses, bracketed cornice, balustrade.
    g.mat('ashlar', trim); const step = bays > 7 ? 2 : 1;
    if (b.bank) for (let i = 0; i <= bays; i += step) { const x = Math.max(-hx + 0.5, Math.min(hx - 0.5, -hx + i * bw)); g.cbox(x, gh, z0 - 0.35, 1.15, 0.5, 1.0, 3); g.lathe(x, z0 - 0.3, [[0.44, gh + 0.5], [0.36, H - 1.3], [0.52, H - 0.75]], 10, 2); g.cbox(x, H - 0.75, z0 - 0.35, 1.15, 0.3, 1.0, 3, { bottom: true }); }
    else for (let i = 0; i <= bays; i += step) { const x = -hx + i * bw; g.box(Math.max(-hx, x - 0.32), gh, z0 - 0.28, Math.min(hx, x + 0.32), H, z0 + 0.02, 4, { back: false, top: false }); }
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
    const base = b.base || 'rustic'; g.mat(b.layer, col, o); g.wall(hx, z0, -hx, z0, gh, H, bays, floors); g.wall(-hx, z0, -hx, hz, gh, H, Math.round(hz / 1.9), floors); g.wall(hx, hz, hx, z0, gh, H, Math.round(hz / 1.9), floors); g.wall(-hx, hz, hx, hz, 0, H, bays, floors + 1);
    // Rusticated arcaded base with deep-set round windows.
    const door = Math.floor(bays / 2);
    for (let i = 0; i < bays; i++) {
      const x0 = -hx + i * bw, dr = i === door;
      g.mat(base, col).archPanel(x0, x0 + bw, 0, gh, bw * 0.56, gh * 0.52, 0.5, z0, 0.55, 1.5);
      g.mat(dr ? 'door' : 'sash', dr ? col : '#d8d2c4', { seed: b.seed + i, lit: 0.55 }).wall(x0 + bw * 0.8, z0 + 0.5, x0 + bw * 0.2, z0 + 0.5, 0, gh * 0.86, 1, 1);
      if (dr) { g.mat('plain', trim); g.cbox(x0 + bw * 0.12, 0, z0 - 0.5, 0.42, gh * 0.86, 0.42, 2); g.cbox(x0 + bw * 0.88, 0, z0 - 0.5, 0.42, gh * 0.86, 0.42, 2); band(g, x0, x0 + bw, z0 - 0.3, gh * 0.86, 0.4, 0.55, trim); const q = local(b, x0 + bw / 2, z0 - 1); out.shopGlow.push(q); }
    }
    flank(g, b, hx, z0, hz, gh, col, 'sash', base); if (b.order) windowTrim(g, b, hx, z0, gh, bays);
    band(g, -hx, hx, z0, gh - 0.3, 0.4, 0.42, trim); band(g, -hx, hx, z0, H - fh - 0.1, 0.26, 0.3, trim); band(g, -hx, hx, z0, H - 0.1, 0.65, 1.15, trim);
    g.mat('plain', trim); for (let i = 0; i < bays * 2; i++) g.box(-hx + (i + 0.5) * bw / 2 - 0.15, H - 0.6, z0 - 0.85, -hx + (i + 0.5) * bw / 2 + 0.15, H - 0.1, z0, 3, { back: false, top: false, bottom: true });
    g.mat('ashlar', trim); for (const i of b.order === 1 ? Array.from({ length: bays + 1 }, (_, i) => i) : b.order === 2 ? [0, bays] : [0, 1, bays - 1, bays]) { const x = Math.max(-hx + 0.45, Math.min(hx - 0.45, -hx + i * bw)); g.box(x - 0.45, gh + 0.1, z0 - 0.32, x + 0.45, H - 0.1, z0 + 0.02, 4, { back: false, top: false }); }
    parapet(g, -hx, z0, hx, hz, H + 0.55, 0.9, col, 'ashlar');
    g.mat('roof', '#8f887b').floor(-hx, z0, hx, hz, H + 0.56);
    if (R.chance(0.6)) { const w = bw * 1.5; g.mat('ashlar', col).box(-w, H + 0.55, z0 - 0.3, w, H + 2.6, z0 + 0.5, 4); g.mat('ashlar', trim).gable(-w - 0.3, z0 - 0.5, w + 0.3, z0 + 0.6, H + 2.6, w * 0.42, 'z', 4, true); }
    roofClutter(g, R, hx - 1, hz, H + 0.56, 1);
    return H + 1.4;
  }

  // The side of a ground floor on a lane or a yard: a stone plinth, barred windows, a service door.
  function flank(g, b, hx, za, hz, gh, col, win = 'grille', base = 'ashlar') {
    const n = Math.max(1, Math.round((hz - za) / 3.6)), w = (hz - za) / n, o = { seed: b.seed + 9, lit: Math.max(0.35, b.lit ?? 0.35) };
    for (const s of [-1, 1]) { if (b.kind !== 'back' && b.podium !== 'lobby' && (s < 0 ? b.openL : b.openR)) continue; const x = s * hx, wall = (z0, z1, y0, y1, u, v) => (s < 0 ? g.wall(x, z0, x, z1, y0, y1, u, v) : g.wall(x, z1, x, z0, y0, y1, u, v));
      g.mat(base, col); wall(za, hz, 0, 0.9, (hz - za) / 2.4, 0.45); g.mat('plain', '#4b463f').cbox(s * (hx + 0.08), 0.15, hz - 0.5, 0.12, gh + b.floors * b.fh - 0.4, 0.12, 3, { top: false });
      for (let i = 0; i < n; i++) { const a = za + i * w, door = n > 1 && i === (b.seed + (s > 0 ? 1 : 0)) % n; g.mat(door ? 'door' : win, col, o); wall(a, a + w, door ? 0.02 : 0.9, gh, 1, 1); }
    }
  }
  function mixed(g, R, b) { // Colaba, Girgaon, Crawford
    const { hx, hz, floors, fh, col, trim, layer } = b, gh = b.gh, H = gh + floors * fh, z0 = -hz, o = { seed: b.seed, lit: b.lit }, bays = Math.max(2, Math.round((hx * 2) / 3.6)), bw = (hx * 2) / bays;
    g.mat(layer, col, o).wall(hx, z0, -hx, z0, gh, H, bays, floors);
    g.mat('grille', col, o); g.wall(-hx, z0, -hx, hz, gh, H, Math.max(1, Math.round(hz / 2.4)), floors); g.wall(hx, hz, hx, z0, gh, H, Math.max(1, Math.round(hz / 2.4)), floors); g.wall(-hx, hz, hx, hz, 0, H, bays, floors + 1);
    const set = b.arcade ? 3.0 : 0;
    if (b.arcade) arcade(g, R, b, hx, z0, set, gh, col, 'plain');
    shops(g, R, b, -hx + 0.2, hx - 0.2, z0 + set, gh, 0.82);
    flank(g, b, hx, z0 + set, hz, gh, col);
    for (let f = 0; f <= floors; f++) band(g, -hx, hx, z0, gh + f * fh - 0.15, 0.2, f === floors ? 0.7 : 0.32, trim);
    windowTrim(g, b, hx, z0, gh, bays);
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
    windowTrim(g, b, hx, z0, gh, bx); flank(g, b, hx, z0, hz, gh, col); g.mat('grille', col, o).wall(-hx, hz, hx, hz, 0, gh, bx, 1);
    if (layer === 'modern') for (let f = 0; f < floors; f++) for (const x of [-hx * 0.5, hx * 0.5]) { const y = gh + f * fh, w = Math.min(2, hx * 0.36); g.mat('plain', trim).box(x - w, y - 0.1, z0 - 1.4, x + w, y + 0.08, z0, 3, { back: false, bottom: true }); g.mat('plain', col).box(x - w, y + 0.08, z0 - 1.4, x + w, y + 0.95, z0 - 1.28, 3); }
    else if (layer === 'ribbon' || layer === 'grid') { g.mat('concrete', trim); const st = layer === 'grid' ? 2 : 1; for (let i = 0; i <= bx; i += st) { const x = -hx + (i * hx * 2) / bx; for (const [za, zb] of [[z0 - 0.5, z0], [hz, hz + 0.5]]) g.box(x - 0.2, gh, za, x + 0.2, H + 0.8, zb, 4); } }
    if (layer === 'office' || layer === 'modern') { for (let f = 1; f <= floors; f++) band(g, -hx, hx, z0, gh + f * fh - 0.5, 0.12, layer === 'office' ? 0.8 : 0.45, trim); if (layer === 'office' && floors < 12) { g.mat('concrete', trim); for (let i = 0; i <= bx; i++) { const x = -hx + (i * hx * 2) / bx; g.box(x - 0.07, gh, z0 - 0.75, x + 0.07, H, z0, 4, { back: false }); } } }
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
    if (b.roof === 'sheet') { b.top = R.pick(['#54748a', '#8a8f90', '#7f5a48', '#5f7a68']); g.mat('container', b.top).gable(-hx, z0, hx, hz, H, 1.5, 'x', 2.4, false, 0.5); g.mat('plain', col).gableEnds(-hx, z0, hx, hz, H, 1.5, 'x'); return H + 1.5; }
    b.top = R.pick(['#948b7c', '#a7785c', '#b9b2a2', '#7d8580', '#9b9488', '#a98468']);
    g.mat('roof', b.top).floor(-hx, z0, hx, hz, H); parapet(g, -hx, z0, hx, hz, H, 0.9, col); roofClutter(g, R, hx - 1, hz, H, 0);
    return H;
  }

  // What forty years of tenants hang on a wall: air conditioners on brackets, drip trays, washing,
  // cages, tarpaulins, dish aerials and bundles of cable.
  const CLOTH = ['#c0392b', '#e8e2d2', '#2f6f8f', '#d9a52e', '#5b8a5a', '#8a3f6a', '#e8a0a8', '#33415c'];
  function lived(g, R, b, H) {
    const { hx, hz, floors, fh } = b, gh = b.gh ?? 4.3, z0 = -hz, w = hx - (b.kind === 'deco' ? 3.4 : 0.8), n = Math.max(2, Math.round(w / 1.9)), poor = b.kind === 'mixed' || b.kind === 'back', fmax = Math.min(floors, 9); if (w < 1.5) return;
    for (let f = 0; f < fmax; f++) for (let i = 0; i < n; i++) {
      const x = -w + (2 * w * (i + 0.5)) / n + R.range(-0.4, 0.4), y = gh + f * fh, u = R.next();
      if (u < (b.kind === 'ballard' ? 0.1 : 0.27)) { g.mat('smooth', R.pick(['#d9d6cc', '#c6c2b4', '#e4e2da'])).box(x - 0.42, y + 0.42, z0 - 0.52, x + 0.42, y + 1.0, z0 - 0.06, 1, { back: false, bottom: true }); g.mat('plain', '#4b4d4c').box(x - 0.1, y + 0.47, z0 - 0.535, x + 0.36, y + 0.95, z0 - 0.52, 1, { back: false }); g.mat('plain', '#6f665a').wall(x + 0.1, z0 - 0.012, x - 0.1, z0 - 0.012, Math.max(gh, y - fh * 0.55), y + 0.42); }
      else if (poor && u < 0.40) { const L = R.range(1.0, 1.7); g.mat('plain', '#3c3c3a').box(x - L / 2, y + 1.62, z0 - 0.72, x + L / 2, y + 1.65, z0 - 0.69, 2, { back: false }); for (let q = -L / 2 + 0.05; q < L / 2 - 0.25; q += R.range(0.28, 0.42)) { const d = R.range(0.35, 0.8); g.mat('plain', R.pick(CLOTH)).wall(x + q + 0.26, z0 - 0.72, x + q, z0 - 0.72, y + 1.62 - d, y + 1.62); g.wall(x + q, z0 - 0.70, x + q + 0.26, z0 - 0.70, y + 1.62 - d, y + 1.62); } }
      else if (poor && u < 0.52) { g.mat('grille', b.col, { seed: b.seed + i, lit: b.lit }).box(x - 0.75, y + 0.5, z0 - 0.62, x + 0.75, y + 2.3, z0, 1.9, { back: false, bottom: true }); g.mat('metal', '#7d8a8c').quad([x + 0.9, y + 2.3, z0 - 0.95], [x - 0.9, y + 2.3, z0 - 0.95], [x - 0.9, y + 2.55, z0], [x + 0.9, y + 2.55, z0], 0, 0, 1, 0.4); }
    }
    g.mat('plain', '#1d1c1b'); for (let k = 0; k < 3; k++) { const y = gh - 0.25 + k * 0.09, d = R.range(0.2, 0.55); for (let i = 0; i < 4; i++) { const a = -hx + (i * hx) / 2, c = a + hx / 2, s = (t) => y - d * (1 - ((t / hx) ** 2)); g.quad([c, s(c) - 0.02, z0 - 0.3], [a, s(a) - 0.02, z0 - 0.3], [a, s(a) + 0.02, z0 - 0.3], [c, s(c) + 0.02, z0 - 0.3]); } }
    if (poor && b.kind !== 'back' && !b.arcade && R.chance(0.5)) { const x = R.range(-w * 0.6, w * 0.6), q = R.range(1.6, 2.6), c = R.pick(['#2a62a0', '#2a62a0', '#3d6f52', '#c9a23a', '#8d8f8a']); g.mat('plain', c, { seed: 7 }).quad([x + q, gh - 1.55, z0 - 2.0], [x - q, gh - 1.4, z0 - 2.0], [x - q, gh - 0.6, z0 - 0.1], [x + q, gh - 0.6, z0 - 0.1], 0, 0, 1, 1); g.quad([x - q, gh - 1.42, z0 - 2.0], [x + q, gh - 1.57, z0 - 2.0], [x + q, gh - 0.62, z0 - 0.1], [x - q, gh - 0.62, z0 - 0.1], 0, 0, 1, 1); }
    if (b.roof !== 'tile' && b.roof !== 'mansard' && b.roof !== 'sheet') { const x = R.range(-w, w), z = R.range(-hz * 0.5, hz * 0.5); g.mat('metal', '#c9cbc8').lathe(x, z, [[0.02, H + 0.9], [0.5, H + 1.15], [0.62, H + 1.4]], 9, 2); if (R.chance(0.35)) { const s = R.range(1.6, 2.8); g.mat('plain', '#2a62a0').quad([x + s, H + 1.5, z - s], [x - s, H + 1.5, z - s], [x - s, H + 2.1, z + s], [x + s, H + 2.1, z + s], 0, 0, 1, 1); } }
  }

  const STYLES = { deco, fort, ballard, mixed, modern, back };

  function design(R, dist, hx, tall, road = null) {
    const b = { seed: R.int(0, 255), arcade: false, archK: 0.5, gothic: false, turret: 0, gh: 4.6 };
    const lit = (a, c) => R.range(a, c);
    if (road?.arcade !== true && ((dist === 'marine' && R.chance(0.14)) || (dist === 'fort' && !road?.arcade && R.chance(0.24)) || (dist === 'colaba' && R.chance(0.14)))) { b.kind = 'modern'; b.layer = R.pick(['office', 'ribbon', 'grid', 'modern', 'office']); b.floors = dist === 'marine' ? R.int(6, 8) : R.int(4, 7); b.fh = R.range(3.3, 3.6); b.col = R.pick(PAL.modern); b.trim = R.pick(['#e8e1d2', '#b9b2a2', '#cfc4ac', '#9aa4a4']); b.lit = lit(0.3, 0.5); b.podium = dist === 'marine' ? 'lobby' : 'shops'; }
    else if (dist === 'colaba' && R.chance(0.16)) { b.kind = 'fort'; b.floors = R.pick([2, 3, 3]); b.fh = R.range(3.8, 4.2); b.gh = R.range(4.7, 5.2); b.col = R.pick(PAL.fort); b.trim = R.pick(['#e2d7c0', '#bfae90']); b.layer = R.pick(['archwin', 'shutter', 'verandah']); b.lit = lit(0.25, 0.45); b.roof = R.chance(0.5) ? 'mansard' : 'flat'; }
    else if (dist === 'marine') { b.kind = 'deco'; b.floors = R.pick([4, 5, 5, 6, 6, 7]); b.fh = 3.5; b.col = R.pick(PAL.deco); b.lit = lit(0.42, 0.62); b.layer = 'deco'; }
    else if (dist === 'ballard') { b.kind = 'ballard'; b.floors = R.pick([2, 3, 3, 4]); b.fh = R.range(4.1, 4.7); b.col = R.pick(PAL.ballard); b.trim = R.pick(PAL.ballardTrim); b.lit = lit(0.24, 0.42); b.layer = R.pick(['sash', 'archwin', 'shutter', 'sash', 'verandah']); b.base = R.pick(['rustic', 'ashlar', 'smooth']); b.order = R.int(0, 2); }
    else if (dist === 'nariman') { b.kind = 'modern'; b.layer = R.pick(['ribbon', 'grid', 'curtain', 'grid', 'ribbon', 'office']); b.floors = R.int(11, 25); b.fh = 3.7; b.col = R.pick(PAL.nariman); b.trim = R.pick(PAL.nariman); b.lit = lit(0.32, 0.58); b.podium = R.chance(0.4) ? 'shops' : 'lobby'; }
    else if (dist === 'fort') {
      b.kind = 'fort'; b.floors = R.pick([3, 3, 4, 4, 4]); b.fh = R.range(3.9, 4.4); b.gh = R.range(4.9, 5.5); b.col = R.pick(PAL.fort); b.trim = R.pick(['#d9ccb0', '#e2d7c0', '#bfae90', '#c9bda6']); b.gothic = R.chance(0.35); b.archK = b.gothic ? 0.8 : 0.5;
      b.layer = b.gothic ? R.pick(['gothic', 'verandah', 'archwin']) : R.pick(['archwin', 'shutter', 'archwin', 'sash', 'verandah']); b.lit = lit(0.22, 0.45); b.roof = R.chance(0.36) ? 'mansard' : 'flat'; b.turret = hx > 6 && R.chance(0.22) ? R.sign() : 0; b.bank = !b.gothic && hx > 6 && R.chance(0.2);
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
    b.trim ??= '#d9ccb0';
    const { hx, hz } = b, roof = b.roof, R = G.rng.at('bld', b.x, b.z), H = STYLES[b.kind](ghost, R, b);
    later(b.x, b.z, (g) => { out = mute; colliders = { addBox() {} }; b.roof = roof; for (const s of [-1, 1]) if (b.kind !== 'back') { const q = local(b, s * (hx + 3.5), 0); b[s < 0 ? 'openL' : 'openR'] = !F.overlaps(q.x, q.z, 1.2, hz * 0.55, b.heading, 0); } try { const h = STYLES[b.kind](g.at(b.x, KERB_Y, b.z, b.heading).flood(0), G.rng.at('bld', b.x, b.z), b); if (!(b.kind === 'modern' && b.floors > 10)) { lived(g, G.rng.at('lived', b.x, b.z), b, h); if (b.openL) turnCorner(g, b, -1); if (b.openR) turnCorner(g, b, 1); } } finally { out = city; colliders = real; } });
    b.H = H;
    if (b.kind !== 'back' && b.kind !== 'ballard' && b.kind !== 'deco' && hx > 4 && b.podium !== 'lobby' && R.chance(0.55)) { const S = G.rng.at('blade', b.x, b.z), q = local(b, S.range(-hx * 0.8, hx * 0.8), -hz - 1.05); out.signs.push({ x: q.x, y: (b.gh ?? 4.4) + S.range(0.6, 1.5), z: q.z, heading: b.heading + Math.PI / 2, w: S.range(1.5, 1.9), h: S.range(0.5, 0.75), cell: S.pick([...SIGN_KINDS.shopb, ...SIGN_KINDS.shopc, ...SIGN_KINDS.shopf]) }); }
    // Massing for distance and for the sun.
    const f = farGeo(b.x, b.z), gh = b.gh ?? 4.4, fl = b.floors, set = b.arcade ? 3.2 : 0; f.at(b.x, KERB_Y, b.z, b.heading).flood(0);
    const sheet = b.kind === 'back' && b.roof === 'sheet', roofH = b.roof === 'mansard' || b.roof === 'tile' ? 2.4 : sheet ? 1.5 : 0, top = H - roofH, e = 0.06, bx = Math.max(2, Math.round((hx * 2) / 3.9)), bz = Math.max(2, Math.round((hz * 2) / 3.9));
    f.mat(b.layer, b.col, { seed: b.seed, lit: b.lit });
    if (b.kind === 'back') f.ring([[hx - e, -hz + e], [-hx + e, -hz + e], [-hx + e, hz - e], [hx - e, hz - e]], 0, top, 3.9, top / (fl + 1));
    else { f.wall(hx - e, -hz + e, -hx + e, -hz + e, gh, top, bx, fl); f.wall(-hx + e, -hz + e, -hx + e, hz - e, gh, top, bz, fl); f.wall(-hx + e, hz - e, hx - e, hz - e, 0, top, bx, fl + 1); f.wall(hx - e, hz - e, hx - e, -hz + e, gh, top, bz, fl);
    if (b.kind === 'ballard') f.mat(b.base || 'rustic', b.col, { seed: b.seed, lit: 0.6 }).wall(hx - e, -hz + e + set, -hx + e, -hz + e + set, 0, gh, bx, 1);
    else { // shops, shutters and doors by turns: one goods tile along a whole front read as a bookshelf
      const N = Math.max(1, Math.min(6, Math.round(bx / 2))), W = (hx - e) * 2 / N, KIND = b.podium === 'lobby' ? ['door'] : ['roller', 'shopb', 'door', 'shopc', 'roller', 'shopd', 'shopf'];
      for (let i = 0; i < N; i++) f.mat(KIND[(b.seed + i * 3) % KIND.length], b.col, { seed: (b.seed + i * 37) & 255, lit: 0.6 }).wall(hx - e - i * W, -hz + e + set, hx - e - (i + 1) * W, -hz + e + set, 0, gh, Math.max(1, Math.round(bx / N)), 1);
    }
    f.mat('plain', b.col); f.wall(-hx + e, -hz + set, -hx + e, hz - e, 0, gh); f.wall(hx - e, hz - e, hx - e, -hz + set, 0, gh); }
    if (set) f.ceil(-hx + e, -hz + e, hx - e, -hz + set, gh);
    if (sheet) f.mat('container', b.top).gable(-hx + e, -hz + e, hx - e, hz - e, top, 1.5, 'x', 2.4, true, 0.2); else if (roofH) f.mat('tiles', '#ffffff').hip(-hx + e, -hz + e, hx - e, hz - e, top, roofH + 1, Math.min(hx, hz) * 0.7, 3); else { f.mat('roof', b.top || R.pick(['#9a9284', '#a08a74', '#b0a898', '#8b8c86'])).floor(-hx + e, -hz + e, hx - e, hz - e, top); if (hx > 5 && b.seed % 3) f.mat('concrete', '#a59d8d').cbox((b.seed % 7 - 3) * hx * 0.16, top, hz * 0.3, 3.2, 2.4, 3, 4); }
    const c = local(b, 0, set / 2);
    colliders.addBox(c.x, c.z, hx, hz - set / 2, b.heading, { y1: H, tag: 'building' });
    out.masses.push({ x: b.x, z: b.z, hx, hz, heading: b.heading, h: H });
    count++;
  }

  const KERB_Y = 0.14, built = new Map(), nk = (x, z) => (Math.floor(x / 48) + 100) * 400 + Math.floor(z / 48) + 100;
  const around = (x, z, r) => { const o = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const c = built.get(nk(x + i * 48, z + j * 48)); if (c) for (const n of c) if ((n.x - x) ** 2 + (n.z - z) ** 2 < (r * 0.6 + n.hx) ** 2) o.push(n); } return o; };
  function place(x, z, hx, hz, heading, road, opts = {}) {
    if (F.overlaps(x, z, hx, hz, heading, opts.gap ?? 0.7) || !F.freeForBuilding(x, z, hx, hz, heading, opts.clear ?? -0.3)) return false;
    const R = G.rng.at('design', x, z), dist = districtOf(x, z, road), near = around(x, z, hx + 34); let b;
    for (let t = 0; t < 7; t++) { b = { ...design(R, dist, hx, opts.tall, road), x, z, hx, hz, heading, road, turn: t }; const v = b.kind === 'deco' ? (b.seed + t) % 5 : b.layer; b.sig = v; if (!near.some((n) => n.col === b.col || (n.kind === b.kind && n.sig === v && (t < 5 || n.floors === b.floors)))) break; }
    if (road?.arcade && !opts.back && (b.kind === 'fort' || b.kind === 'mixed') && hz > 5.5) { b.arcade = true; b.gh = 5.6; }
    if (opts.like) { b.fh = opts.like.fh; b.floors = Math.max(2, opts.like.floors + R.int(-1, 1)); b.roof = R.chance(0.6) ? opts.like.roof : 'flat'; }
    if (opts.back) {
      b.arcade = false; b.turret = 0;
      if (opts.tower) { b.kind = 'modern'; b.layer = R.pick(['modern', 'grid', 'ribbon', 'modern']); b.floors = R.int(11, 21); b.fh = 3.3; b.podium = 'lobby'; b.col = R.pick(PAL.modern); b.trim = R.pick(PAL.nariman); b.roof = 'flat'; }
      else { b.kind = 'back'; b.gh = 3.8; if (!opts.like) { b.floors = R.pick(dist === 'nariman' ? [4, 6, 8] : dist === 'marine' || dist === 'churchgate' ? [3, 4, 4, 5] : [1, 2, 2, 3, 3, 4]); b.roof = R.pick(dist === 'nariman' || dist === 'marine' ? ['flat'] : ['flat', 'flat', 'tile', 'sheet']); } else if (b.roof === 'mansard') b.roof = 'tile'; }
    } else if (hx < 5.2 && b.floors > 2 && !F.overlaps(x, z, hx + 2.5, hz * 0.6, heading, 0)) return false; // no lone towers
    F.claim(x, z, hx, hz, heading, 'building'); { const k = nk(x, z), c = built.get(k); if (c) c.push(b); else built.set(k, [b]); } erect(b);
    return true;
  }

  // Where one plot ends and the next begins behind the street. Until round 8 these were 4.6 m
  // cross lanes open to the road; the frontage now runs through and buildings fill the block.
  const gapOf = new Map();
  function gaps(r, side) {
    const k = r.id + side; let g = gapOf.get(k); if (g) return g; gapOf.set(k, (g = []));
    const R = G.rng.stream(`gaps:${k}`), p = roadnet.sample(r, r.length / 2), dist = districtOf(p.x + Math.cos(p.heading) * side * 25, p.z + Math.sin(p.heading) * side * 25, r), [a, b] = dist === 'marine' || dist === 'nariman' ? [84, 104] : dist === 'fort' || dist === 'ballard' ? [58, 78] : [46, 66];
    for (let s = r.length < a * 1.3 ? r.length / 2 : R.range(0.55, 0.9) * a; s < r.length - 24; s += R.range(a, b)) g.push([s, 2.3]);
    if (!g.length) g.push([r.length / 2, 2.3]); return g;
  }

  // ---------- lots along the streets ----------
  function streets() {
    // Grand roads choose their corners first.
    const order = [...roadnet.roads].sort((a, b) => (b.seaSide ? 9 : 0) + b.lanes - (a.seaSide ? 9 : 0) - a.lanes);
    for (const r of order) for (const side of [-1, 1]) {
      if (r.seaSide === (side < 0 ? 'left' : 'right')) continue;
      const foot = side < 0 ? r.footL : r.footR, R = G.rng.stream(`lots:${r.id}:${side}`), cuts = []; gaps(r, side);
      let s = 0;
      while (s < r.length - 8) {
        const cut = cuts.find((c) => c[0] + c[1] > s), room = cut ? cut[0] - cut[1] - s : 1e9; if (room < 7.5) { s = cut[0] + cut[1] + 0.05; continue; }
        const p0 = roadnet.sample(r, s + 8), dist = districtOf(p0.x + Math.cos(p0.heading) * side * 25, p0.z + Math.sin(p0.heading) * side * 25, r);
        const wide0 = dist === 'marine' ? R.range(20, 28) : dist === 'nariman' ? R.range(24, 34) : dist === 'ballard' ? R.range(20, 30) : dist === 'fort' ? R.range(14, 26) : R.range(9, 18);
        const deep = dist === 'marine' ? R.range(14, 18) : dist === 'nariman' ? R.range(18, 24) : dist === 'ballard' ? R.range(14, 18) : R.range(11, 16);
        const wide = wide0 > room - 8 ? Math.min(room, wide0 * 1.25) : wide0, setb = dist === 'marine' ? R.pick([1.6, 2.2, 3.0, 3.8]) : dist === 'nariman' ? 4 : 0.35;
        let ok = false;
        for (const [w, d, sb = setb] of [[wide, deep], [wide * 0.7, deep * 0.8], [Math.max(8, wide * 0.5), Math.max(7, deep * 0.6)], ...(dist === 'marine' ? [[wide * 0.8, 8, 0.4], [wide * 0.6, 6.4, 0.3], [11, 5.4, 0.2]] : [])]) {
          if (w > room + 0.01 || (dist === 'nariman' && w < 15)) continue;
          const c = roadnet.sample(r, s + w / 2), off = side * (r.half + foot + sb + d / 2), x = c.x + Math.cos(c.heading) * off, z = c.z + Math.sin(c.heading) * off;
          if (place(x, z, w / 2, d / 2, c.heading - (side * Math.PI) / 2, r)) { s += w + (dist === 'marine' ? R.range(0.5, 1.1) : dist === 'nariman' ? R.range(7, 14) : 0.02); ok = true; break; }
        }
        if (!ok) s += 2;
      }
    }
  }

  // ---------- behind them ----------
  // Every block grows from its own street: rows parallel to the kerb, back lanes between
  // them, cross lanes that come out through gaps in the frontage, and each stretch between two
  // cross lanes built as one thing: party-walled rows, chawls round a court, flats in walled
  // compounds, or a tower on its podium.
  const own = [];
  const owner = (x, z) => { const i = Math.round(x / 5), j = Math.round(z / 5), k = (i + 300) * 600 + j + 300; if (k < 0) return null; let o = own[k]; if (o === undefined) own[k] = o = F.roadAt(i * 5, j * 5, 260); return o; };
  const GROUND = { lane: ['#4d4a45', '#55514a', '#474642'], court: ['#6f624e', '#756b58'], green: ['#4a6330', '#54682f', '#435a2c'] };
  const patch = (x, z, hx, hz, heading, kind, R, y = 0.165) => out.edgeGeo(x, z).at(x, 0, z, heading).flood(0).mat('plain', R.pick(GROUND[kind]), { seed: 3 }).floor(-hx, -hz, hx, hz, y, 5);
  // What a street does to a long wall: a damp-proof plinth, a stone coping, piers, and an advertisement
  // painted straight on the render. Runs along local z from a to b.
  function dress(g, a, b, h, col, n) {
    const L = b - a, k = Math.abs(Math.floor(n)) % 8; if (L < 1) return;
    g.mat('ashlar', '#9a8f7c', { seed: 5 }).box(-0.2, 0, a, 0.2, 0.34, b, 2.4); g.mat('plain', '#8f8676').box(-0.22, h, a, 0.22, h + 0.11, b, 3, { bottom: true });
    const w = Math.min(L - 0.5, (h - 0.5) * 2), m = Math.max(1, Math.round(L / 4.4)), s = L / m; if (w < 1.6) return;
    g.mat('plain', col, { seed: 5 }); for (let i = 1; i < m; i++) g.box(-0.21, 0.34, a + i * s - 0.2, 0.21, h, a + i * s + 0.2, 3, { top: false });
    for (let i = 0; i < m; i++) for (const e of [-1, 1]) {
      const q = (k + i * 3 + (e > 0 ? 5 : 0)) % 8; if (q > 4) continue; // some bays stay bare
      const c = a + (i + 0.5) * s, t = Math.min(w, s - 0.5) / 2, y = 0.4 + (h - 0.44 - t) / 2, v = q & 2 ? 0.51 : 0.01; g.mat(q & 1 ? 'muralb' : 'mural', col, { seed: 5 });
      if (e < 0) g.wall(-0.16, c - t, -0.16, c + t, y, y + t, 0.98, 0.48, 0.01, v); else g.wall(0.16, c + t, 0.16, c - t, y, y + t, 0.98, 0.48, 0.01, v);
    }
  }
  // Compound wall with a gate gap: rendered blockwork, each side dropped where something stands.
  function compound(p, h, hx, hz, R) {
    const C = Math.cos(h), S = Math.sin(h), col = R.pick(['#b5a88f', '#c9bfa6', '#9f968a', '#c2a98c']);
    for (const [x0, z0, x1, z1] of [[-hx, -hz, -2, -hz], [2, -hz, hx, -hz], [-hx, -hz, -hx, hz], [hx, -hz, hx, hz]]) {
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, L = Math.hypot(x1 - x0, z1 - z0) / 2, X = p.x + mx * C - mz * S, Z = p.z + mx * S + mz * C, a = x0 !== x1 ? L : 0.12, b = x0 !== x1 ? 0.12 : L;
      if (L < 1 || F.overlaps(X, Z, Math.max(0.1, a - 0.6), Math.max(0.1, b - 0.6), h, 0.05) || !F.freeForBuilding(X, Z, a, b, h, 0.6)) continue;
      chunkGeo(X, Z).at(X, 0.1, Z, h).flood(0).mat('plain', col, { seed: 5 }).box(-a, 0, -b, a, 1.7, b, 3, { top: false }); { const g = chunkGeo(X, Z); if (x0 === x1) dress(g, -b, b, 1.7, col, x0 * 7 + Z); else dress(g.at(X, 0.1, Z, h + Math.PI / 2), -a, a, 1.7, col, z0 * 7 + X); } colliders.addBox(X, Z, a, b, h, { y1: 1.8, tag: 'wall' });
    }
  }
  function blocks() {
    const at = (r, s, off) => { const p = roadnet.sample(r, s), c = Math.cos(p.heading), n = Math.sin(p.heading), e = s < 0 ? s : s > r.length ? s - r.length : 0; return { x: p.x + c * off + n * e, z: p.z + n * off - c * e, heading: p.heading }; };
    const mine = (r, s, x, z) => { const o = owner(x, z); return o && o.road === r && Math.abs(o.s - Math.min(r.length, Math.max(0, s))) < 14; };
    const open = (x, z) => { const n = F.cellAt(x, z); return n >= 0 && F.buildable[n] && F.outerDist(x, z) > 0.4 && !F.inKeep(x, z) && !(x < -600 && z < -905); };
    const order = [...roadnet.roads].sort((a, b) => b.length - a.length), paths = [];
    // Rows stand back to back where the back lanes used to run.
    for (const r of order) for (const side of [-1, 1]) {
      if (r.seaSide === (side < 0 ? 'left' : 'right')) continue;
      const R = G.rng.stream(`rows:${r.id}:${side}`), base = r.half + (side < 0 ? r.footL : r.footR), m = gaps(r, side).map((c) => c[0]);
      while (m[0] > -150) m.unshift(m[0] - R.range(46, 72)); while (m[m.length - 1] < r.length + 150) m.push(m[m.length - 1] + R.range(46, 72));
      const q = at(r, r.length / 2, side * 40), dist = districtOf(q.x, q.z, r), d0 = dist === 'marine' ? 21 : dist === 'nariman' ? 30 : dist === 'ballard' ? 20 : 17.5;
      const lanes = []; for (let d = d0 + R.range(13, 15); d < 250; d += R.range(31, 36)) lanes.push(d);
      paths.push({ r, side, base, m, lanes, dist, d0 });
    }
    const KINDS = { marine: ['flats', 'flats', 'row', 'green'], churchgate: ['flats', 'flats', 'row', 'green'], nariman: ['tower', 'flats', 'tower', 'green'], girgaon: ['row', 'chawl', 'chawl', 'flats', 'tower', 'row'], fort: ['row', 'row', 'chawl', 'row', 'flats'], ballard: ['row', 'row', 'chawl', 'row', 'flats'] };
    for (const { r, side, base, m, lanes, dist, d0 } of paths) {
      const R = G.rng.stream(`plots:${r.id}:${side}`);
      for (let k = 0; k < lanes.length; k++) for (let j = 0; j + 1 < m.length; j++) {
        const L = lanes[k], a = m[j] + 0.2, b = m[j + 1] - 0.2, len = b - a, mid = (a + b) / 2; if (len < 10) continue;
        const kind = R.pick(KINDS[dist] || ['row', 'row', 'chawl', 'flats', 'row', 'green']);
        const like = design(R, dist, 7, false); like.floors = kind === 'flats' ? R.int(4, 7) : kind === 'chawl' ? R.int(3, 4) : R.int(2, 4);
        const face = (p, f) => p.heading + ((f > 0 ? -side : side) * Math.PI) / 2; // f > 0: front towards the street
        const lot = (s, off, w, d, f, o = {}) => { const p = at(r, s, side * (base + off)); return mine(r, s, p.x, p.z) && place(p.x, p.z, w / 2, d / 2, face(p, f), r, { back: true, clear: 1.0, ...o }); };
        const near = L - 0.2, far = L + 0.2, dn = Math.min(12, Math.max(7, near - (k ? lanes[k - 1] + 15.6 : d0) - 2.4)), nOff = near - dn / 2;
        if (kind === 'row') { for (const [off, d, f] of [[nOff, dn, -1], [far + 5.6, 11.2, 1]]) for (let s = a; s < b - 6;) { const w = Math.min(b - s, R.range(8, 15)); lot(s + w / 2, off, w, d * R.range(0.86, 1), f, { like: R.chance(0.35) ? like : null }) || lot(s + w * 0.3, off, w * 0.6, d * 0.7, f); s += w + 0.05; } }
        else if (kind === 'chawl') { // long galleried blocks round a swept court
          const C = at(r, mid, side * (base + far + 4)), h = C.heading + Math.PI / 2; if (!lot(mid, far + 9.4, len, 6, 1, { like })) for (const t of [0.25, 0.75]) lot(a + len * t, far + 9.4, len * 0.48, 6, 1, { like });
          for (const s of [a + 3.2, b - 3.2]) lot(s, far + 3.2, 6.4, 6.2, 1, { like });
          if (!lot(mid, nOff, len * 0.62, dn, -1, { like })) lot(mid, nOff, len * 0.3, dn * 0.7, -1, { like }); for (const t of [0.09, 0.91]) lot(a + len * t, nOff, len * 0.17, dn, -1);
          if (open(C.x, C.z) && mine(r, mid, C.x, C.z) && !F.overlaps(C.x, C.z, len / 2 - 8, 2, h, 0.3)) { patch(C.x, C.z, len / 2 - 7, 3, h, 'court', R); out.yardTrees.push([C.x, C.z, R.range(0.7, 0.95), 'neem']); }
        } else if (kind === 'flats') { const n = Math.max(1, Math.round(len / 21)), w = len / n; for (const [off, d, f] of [[nOff, dn, -1], [far + 6, 11, 1]]) for (let i = 0; i < n; i++) { const s = a + (i + 0.5) * w, p = at(r, s, side * (base + off)); if (!lot(s, off, w - 5.2, d - 1.6, f, { like })) continue; compound(p, face(p, f), w / 2 - 0.4, d / 2 + 0.3, R); if (R.chance(0.7)) { const q = at(r, s + w / 2 - 1.6, side * (base + off)); out.yardTrees.push([q.x, q.z, R.range(0.6, 0.85), 'neem']); } } }
        else if (kind === 'tower') { const p = at(r, mid, side * (base + far + 6.4)); if (lot(mid, far + 6.4, Math.min(len - 4, 24), 12, 1, { tower: true })) compound(p, face(p, 1), len / 2 - 0.4, 6.6, R); else for (const t of [0.25, 0.75]) lot(a + len * t, far + 5.6, len * 0.4, 10, 1); for (const t of [0.2, 0.5, 0.8]) lot(a + len * t, nOff, len * 0.28, dn, -1, { like }); }
        else { // a playground or garden across the lane from its houses
          const p = at(r, mid, side * (base + far + 6)), h = p.heading + Math.PI / 2, c = Math.cos(h), n = Math.sin(h); let ok = mine(r, mid, p.x, p.z) && !F.overlaps(p.x, p.z, len / 2 - 1, 5.4, h, 0.4); for (const t of [-0.46, 0, 0.46]) for (const v of [-5, 5]) ok &&= open(p.x + c * t * len - n * v, p.z + n * t * len + c * v);
          if (ok) { compound(p, h, len / 2 - 0.6, 6, R); F.claim(p.x, p.z, len / 2 - 0.6, 5.8, h, 'green'); patch(p.x, p.z, len / 2 - 0.8, 5.8, h, 'green', R); for (let t = -0.42; t < 0.45; t += 0.17) out.yardTrees.push([p.x + c * t * len + n * 4, p.z + n * t * len - c * 4, R.range(0.7, 1), R.chance(0.3) ? 'rain' : 'neem']); }
          for (let s = a; s < b - 7;) { const w = Math.min(b - s, R.range(9, 14)); lot(s + w / 2, nOff, w, dn, -1); s += w + 0.05; }
        }
      }
    }
    // Wedges the rows could not reach take a small house, square to the nearest street.
    for (let z = map.BOUNDS.minZ - 60; z < map.BOUNDS.maxZ + 60; z += 9) for (let x = map.BOUNDS.minX; x < map.BOUNDS.maxX; x += 9) {
      if (F.outerDist(x, z) < 7 || !open(x, z)) continue; const n = owner(x, z), h = n ? roadnet.sample(n.road, n.s).heading + (n.side < 0 ? Math.PI / 2 : -Math.PI / 2) : 0;
      for (const [w, d] of [[15, 11], [10, 9]]) if (place(x, z, w / 2, d / 2, h, n?.road || null, { back: true, clear: 1.2, gap: -1.6 })) break;
    }
  }

  // Slots a car could nose into and wedge in: any opening off the footpath narrower than 17 m that
  // is ordinary building ground is closed on the building line by a wall with shut gates.
  // Wider plots and the edges of forecourts get bollards 1.5 m apart instead: people pass, cars do not.
  function bollards() {
    const { outer, buildable } = F, inner = new Uint8Array(NX * NZ), at = (n) => [RECT.x0 + (n % NX) * CELL, RECT.z0 + Math.floor(n / NX) * CELL], B = map.BOUNDS;
    for (let n = 0; n < inner.length; n++) if (buildable[n] && outer[n] > 0.9) { const [x, z] = at(n); inner[n] = F.inKeep(x, z) ? 0 : 1; }
    for (let n = NX + 1; n < inner.length - NX - 1; n++) {
      if (!inner[n]) continue; let edge = false; for (const d of [-1, 1, -NX, NX, -NX - 1, -NX + 1, NX - 1, NX + 1]) { const m = n + d; if (!inner[m] && F.land[m] && (outer[m] <= 0.9 || buildable[m])) { edge = true; break; } }
      if (!edge) continue; const [x, z] = at(n); if (x < B.minX || z < -1040 || z > B.maxZ || colliders.blocked(x, z, 0.42) || arcadeAt(x, z)) continue; out.bollards.push([x, z]);
    }
  }
  // Is this spot on the covered walk of an arcaded front? Its bays are shopfronts, not gaps to be walled up.
  const arcadeAt = (x, z) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const c = built.get(nk(x + i * 48, z + j * 48)); if (c) for (const b of c) if (b.arcade) { const C = Math.cos(b.heading), S = Math.sin(b.heading), dx = x - b.x, dz = z - b.z; if (Math.abs(dx * C + dz * S) < b.hx + 0.1 && Math.abs(dz * C - dx * S) < b.hz + 0.1) return true; } } return false; };
  function seal() {
    let n = 0; const wallC = ['#c9bfa6', '#b5a88f', '#c2a98c', '#d2c8b4'];
    for (const r of roadnet.roads) for (const side of [-1, 1]) {
      if (r.seaSide === (side < 0 ? 'left' : 'right')) continue;
      const foot = side < 0 ? r.footL : r.footR, off = side * (r.half + foot + 0.55), R = G.rng.stream(`seal:${r.id}:${side}`), P = [];
      const close = (i, j) => {
        const a = P[i], b = P[j], w = Math.hypot(b.x - a.x, b.z - a.z); if (w < 0.8) return; const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2, h = Math.atan2(b.x - a.x, -(b.z - a.z)), l = w / 2 + 0.35, g = out.edgeGeo(x, z).at(x, 0.1, z, h).flood(0), gate = w > 3.4 ? 1.7 : 0;
        if (gate) for (const e of [-1, 1]) g.mat('plain', wallC[n % 4], { seed: 5 }).box(-0.14, 0, Math.min(e * gate, e * l), 0.14, 2.3, Math.max(e * gate, e * l), 3).box(-0.26, 0, e * gate - 0.24, 0.26, 2.75, e * gate + 0.24, 3); else g.mat('plain', wallC[n % 4], { seed: 5 }).box(-0.14, 0, -l, 0.14, 2.3, l, 3);
        if (gate) { dress(g, -l, -gate - 0.26, 2.3, wallC[n % 4], n * 3); dress(g, gate + 0.26, l, 2.3, wallC[n % 4], n * 3 + 2); } else dress(g, -l, l, 2.3, wallC[n % 4], n * 3);
        if (gate) g.mat('roller', R.pick(['#5d6f63', '#6b4a3a', '#41505c', '#7a6a50'])).box(-0.06, 0.06, -gate, 0.06, 2.25, gate, 2.2); colliders.addBox(x, z, 0.18, l, h, { y1: 2.4, tag: 'wall' }); F.claim(x, z, 0.3, l, h, 'seal'); n++;
      };
      let from = -1; const N = Math.floor(r.length / 0.5);
      for (let i = 0; i <= N; i++) {
        const p = roadnet.offsetPoint(r, i * 0.5, off); P.push({ x: p.x, z: p.z }); const n0 = F.cellAt(p.x, p.z), over = n0 < 0 || !F.buildable[n0] || F.inKeep(p.x, p.z) || F.outerDist(p.x, p.z) < 0.25, shut = !over && colliders.blocked(p.x, p.z, 0.3);
        if (over) from = -1; // open at a street corner: bollards only, so nobody on foot is caught behind a stub of wall
        else if (shut || arcadeAt(p.x, p.z)) { if (from >= 0 && i - from < 34) close(Math.max(0, from - 1), i); from = -1; }
        else if (from < 0) from = i;
      }
    }
    // One bollard in the middle of every arcade bay: people walk in under the arches, cars do not.
    for (const c of built.values()) for (const b of c) if (b.arcade) { const m = Math.max(2, Math.round((b.hx * 2) / 4.4)), w = (b.hx * 2) / m; for (let i = 0; i < m; i++) { const q = local(b, -b.hx + (i + 0.5) * w, -b.hz + 0.3); if (!colliders.blocked(q.x, q.z, 0.42)) out.bollards.push([q.x, q.z]); } }
    bollards(); return n;
  }

  // Unreachable city beyond the north and south edges: massing only.
  function beyond() {
    const R = G.rng.stream('beyond');
    const add = (x, z) => {
      const hx = R.range(9, 13.4), hz = R.range(9, 13.4), fl = R.chance(0.16) ? R.int(16, 34) : R.int(3, 9), H = 4 + fl * 3.4, f = farGeo(x, z), layer = R.pick(['modern', 'office', 'grille', 'grid', 'chawl', 'ribbon']);
      f.at(x, 0.1, z, R.range(-0.02, 0.02)).flood(0).mat(layer, R.pick(PAL.modern), { seed: R.int(0, 255), lit: R.range(0.3, 0.6) });
      const pts = [[hx, -hz], [-hx, -hz], [-hx, hz], [hx, hz]]; f.ring(pts, 0, H, 4, 3.4); f.mat('roof', '#8c867b').floor(-hx, -hz, hx, hz, H);
    };
    for (const [z0, z1, dz] of [[-1138, -1960, -34], [915, 1480, 34]]) for (let z = z0; dz > 0 ? z < z1 : z > z1; z += dz) { const [a, b] = beyondEdge(z), row = Math.round((z - z0) / dz);
      // Blocks three houses wide and two deep, with a tarred street round each.
      const x0 = Math.ceil((a + 24) / 102) * 102, pull = (row % 2 ? -1 : 1) * Math.sign(dz) * 3;
      for (let k = Math.floor((a + 24 - x0) / 34); x0 + k * 34 < b - 20; k++) { const c = ((k % 3) + 3) % 3, x = x0 + k * 34 + (1 - c) * 6; if (x > a + 20) add(x, z + pull + R.range(-1, 1)); }
      const tar = (px, pz, w, d) => farGeo(px, pz).at(px, 0.17, pz, 0).flood(0).mat('plain', '#3b3a3c', { seed: 9 }).floor(-w, -d, w, d, 0).mat('smooth', '#d8d4c8').floor(-w + (w > d ? 2 : w - 0.12), -d + (w > d ? d - 0.12 : 2), w - (w > d ? 2 : w - 0.12), d - (w > d ? d - 0.12 : 2), 0.03);
      for (let x = x0 - 17; x < b - 14; x += 102) if (x > a + 12) tar(x, z, 5, 17);
      if (row % 2) for (let x = a + 14; x < b - 14; x += 100) { const e = Math.min(x + 100, b - 12); tar((x + e) / 2, z + dz / 2, (e - x) / 2, 5); }
    }
  }

  Object.assign(city, { later, erect, farGeo }); // for the plots on Malabar Hill (hill-town.js)
  return { streets, blocks, seal, beyond, get count() { return count; } };
}

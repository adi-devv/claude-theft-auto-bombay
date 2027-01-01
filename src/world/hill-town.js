// The town on Malabar Hill (round 9): flats and bungalows in walled compounds between the seven
// mansions. Each plot is levelled into the slope on its own plinth. Broad shapes go to the far
// chunks (they also throw the shadows); everything else is built when somebody comes near.
import { Geo } from './geo.js';

// Copies a shape's broad parts (what its own level of detail keeps at a distance) into another Geo.
export function coarse(from, to) {
  const ix = from.sorted(), n = from.lod[0], map = new Int32Array(from.v).fill(-1), { p, uv } = from, out = [0, 0, 0]; to.at(0, 0, 0, 0);
  for (let i = 0; i < n; i += 3) {
    for (let k = 0; k < 3; k++) {
      const j = ix[i + k]; let m = map[j];
      if (m < 0) { m = map[j] = to.vert(p[j * 3], p[j * 3 + 1], p[j * 3 + 2], 0, 1, 0, uv[j * 2], uv[j * 2 + 1]); to.nn[m] = from.nn[j]; to.co[m] = from.co[j]; to.da[m] = from.da[j]; }
      out[k] = m;
    }
    to.idx(out[0], out[1], out[2]);
  }
}

// Mown turf: the mottled half of the roof tile between its joints, tinted green in two tones by
// turns and mirrored end to end, so that only the mower's stripes show.
export function turf(g, x0, z0, x1, z1, cols, y = 0.045, w = 1.9) {
  const n = Math.max(1, Math.round((x1 - x0) / w)), m = Math.max(1, Math.round((z1 - z0) / 6.4)), a = (x1 - x0) / n, b = (z1 - z0) / m;
  for (let i = 0; i < n; i++) { g.flood(0).mat('roof', cols[i % cols.length], { seed: 20 + (i & 1) }); for (let j = 0; j < m; j++) { const X = x0 + i * a, Z = z0 + j * b, o = (i + j) & 1; g.quad([X, y, Z + b], [X + a, y, Z + b], [X + a, y, Z], [X, y, Z], 0.38, o ? 1.48 : 0.53, 0.665, o ? 0.53 : 1.48); } }
}

const WALLS = ['#d8c8a6', '#c9b28c', '#e3d6bd', '#b9a98e', '#d6b995', '#c7c3b4'], PAINT = ['#f4e6c6', '#f0d3a4', '#e6ecd8', '#f6f0e2', '#eec4a4', '#d4e0de', '#f2dfa0', '#e8d2c4'], TRIM = '#fbf5e6', TILE = ['#b9573b', '#a94f38', '#c4694a'];
const FLATS = ['#f0e6d2', '#e2dccb', '#eed9b8', '#dfe4e0', '#f5eee0', '#e6cdb4', '#d9d3c6'];

export function buildTown(G, F, out) {
  const t0 = performance.now();
  const { map, roadnet, colliders } = G.world, { hillY } = map, zone = map.ZONES.find((q) => q.id === 'malabar_hill'), stats = { flats: 0, bungalows: 0, towers: 0 };
  // Everything written to g since vertex v0 stands level at height y, whatever the ground does.
  const level = (g, v0, y) => { const p = g.p; for (let i = v0 * 3, e = g.v * 3; i < e; i += 3) if (p[i] < -765) p[i + 1] += y - hillY(p[i], p[i + 2]); };
  const stand = (x, z, h, y, fn) => {
    const draw = (g, near) => { const v0 = g.v; g.at(x, 0.13, z, h).flood(0); fn(g, G.rng.at('hill-lot', x, z), near); level(g, v0, y); };
    const t = new Geo(); draw(t, false); coarse(t, out.farGeo(x, z)); out.later(x, z, (g) => draw(g, true));
  };
  const spots = []; for (const id of ['wk1', 'mh1', 'mh2']) { const r = roadnet.road(id); for (let s = r.sA; s <= r.sB; s += 12) { const p = roadnet.sample(r, s); spots.push([p.x, p.z]); } }

  // Ground a plot can have: on the hill, off the bank, clear of roads and of every other plot.
  const fits = (x, z, hx, hz, h) => {
    if (F.outerDist(x, z) < Math.min(hx, hz) || F.overlaps(x, z, hx, hz, h, 0.15)) return null; const C = Math.cos(h), S = Math.sin(h); let lo = 99, hi = -99;
    for (const a of [-1, -0.5, 0, 0.5, 1]) for (const b of [-1, -0.5, 0, 0.5, 1]) {
      const X = x + a * hx * C - b * hz * S, Z = z + a * hx * S + b * hz * C;
      if (Z < -1043 || X > -800 || F.outerDist(X, Z) < 0.3 || !map.pointInPoly(X, Z, zone.poly)) return null; const y = hillY(X, Z); if (y < hillY(X, -1021) - 0.25) return null;
      lo = Math.min(lo, y); hi = Math.max(hi, y);
    }
    return { lo, hi };
  };

  function plot(x, z, hx, hz, h, kind, front) {
    const s = fits(x, z, hx, hz, h); if (!s) return false;
    F.claim(x, z, hx, hz, h, 'hill-lot');
    const C = Math.cos(h), S = Math.sin(h), W = (a, b) => [x + a * C - b * S, z + a * S + b * C], R = G.rng.at('hill-plan', x, z), y = s.hi, drop = s.hi - s.lo + 0.5, gate = R.sign() * (hx - 4.2), wc = R.pick(WALLS), wl = R.chance(0.3) ? 'rustic' : 'plain', H = front ? R.range(1.7, 2.3) : 1.8;
    const solid = (x0, z0, x1, z1, y1, o = {}) => { const [a, b] = W((x0 + x1) / 2, (z0 + z1) / 2); colliders.addBox(a, b, (x1 - x0) / 2, (z1 - z0) / 2, h, { y1: y1 + y - hillY(a, b), tag: 'wall', ...o }); };
    for (const q of [[-hx, -hz, hx, -hz + 0.32], [-hx, hz - 0.32, hx, hz], [-hx, -hz, -hx + 0.32, hz], [hx - 0.32, -hz, hx, hz]]) solid(...q, H + 0.2);
    const gc = ['#23302c', '#5a3a22', '#2f4a5a', '#6b2a22'][R.int(0, 3)];
    // Compound: plinth, walls with a coping, gate, forecourt, turf and hedge.
    const grounds = (g, near) => {
      g.mat('rustic', '#8d8270', { seed: 4 }).box(-hx, -drop, -hz, hx, 0.02, hz, 2.6); turf(g, -hx + 0.3, -hz + 4.6, hx - 0.3, hz - 0.3, ['#829c56'], 0.045, 5);
      g.mat('concrete', '#a89c86', { seed: 5 }).floor(-hx + 0.3, -hz + 0.3, hx - 0.3, -hz + 4.6, 0.065, 3).floor(gate - 2.2, -hz + 4.6, gate + 2.2, hz * 0.3, 0.065, 3);
      const wall = (x0, z0, x1, z1) => g.mat(wl, wc, { seed: 5 }).box(x0, 0, z0, x1, H, z1, 3).mat('plain', TRIM).box(x0 - 0.06, H, z0 - 0.06, x1 + 0.06, H + 0.13, z1 + 0.06, 3, { bottom: true });
      wall(-hx, -hz, gate - 2, -hz + 0.32); wall(gate + 2, -hz, hx, -hz + 0.32); wall(-hx, hz - 0.32, hx, hz); wall(-hx, -hz + 0.32, -hx + 0.32, hz - 0.32); wall(hx - 0.32, -hz + 0.32, hx, hz - 0.32);
      for (const e of [-1, 1]) g.mat('ashlar', '#e6d9bd', { seed: 2 }).cbox(gate + e * 2.2, 0, -hz + 0.16, 0.62, H + 0.55, 0.62, 2).mat('plain', TRIM).cbox(gate + e * 2.2, H + 0.55, -hz + 0.16, 0.8, 0.14, 0.8, 2);
      g.mat('metal', gc).box(gate - 1.9, 0.12, -hz + 0.12, gate + 1.9, H * 0.62, -hz + 0.18, 1.5);
      if (near) for (let q = -1.8; q < 1.85; q += 0.24) g.box(gate + q - 0.02, H * 0.62, -hz + 0.13, gate + q + 0.02, H + 0.15, -hz + 0.17, 2, { top: false });
      g.mat('roof', '#4a6b38', { seed: 7 }).box(-hx + 0.4, 0, -hz + 4.8, -hx + 1.1, 1.3, hz - 0.5, 1.1).box(hx - 1.1, 0, -hz + 4.8, hx - 0.4, 1.3, hz - 0.5, 1.1);
    };
    if (kind === 'bungalow') {
      stats.bungalows++; const bx = hx - 2.6, z0 = -hz + 5.6, z1 = hz - 1.8, two = R.chance(0.6), top = two ? 7.4 : 4.3, old = R.chance(0.7), px = -Math.sign(gate) * Math.max(0, bx - 3.4) * 0.5, m = W(0, (z0 + z1) / 2);
      stand(x, z, h, y, (g, r, near) => {
        grounds(g, near); const col = r.pick(PAINT), lay = r.pick(old ? ['shutter', 'verandah', 'archwin', 'sash'] : ['deco', 'modern']), o = { lit: 0.5, seed: r.int(0, 255) };
        g.mat('rustic', '#9b8d76').box(-bx - 0.1, 0, z0 - 0.1, bx + 0.1, 0.5, z1 + 0.1, 2).mat(lay, col, o).ring([[bx, z0], [-bx, z0], [-bx, z1], [bx, z1]], 0.5, top, 3.3, two ? 3.45 : 3.8);
        if (two) g.mat('plain', TRIM).box(-bx - 0.18, 3.85, z0 - 0.18, bx + 0.18, 4.1, z1 + 0.18, 3, { bottom: true });
        if (old) { g.mat('tiles', r.pick(TILE)).hip(-bx, z0, bx, z1, top, 2.9, null, 2, 0.8); if (near) g.mat('brick', '#a5583e').cbox(bx * 0.5, top + 0.6, (z0 + z1) / 2 + 1, 0.9, 3, 0.9, 2); }
        else g.mat('roof', '#b3a894').floor(-bx, z0, bx, z1, top).mat('plain', col).box(-bx, top, z0, bx, top + 0.9, z0 + 0.2, 3).box(-bx, top, z1 - 0.2, bx, top + 0.9, z1, 3).box(-bx, top, z0, -bx + 0.2, top + 0.9, z1, 3).box(bx - 0.2, top, z0, bx, top + 0.9, z1, 3).cbox(-bx * 0.4, top, z1 - 3, 3.4, 2.6, 3, 3);
        // Porch over the front door.
        g.mat('plain', TRIM).box(px - 2.4, 3.2, z0 - 2.6, px + 2.4, 3.5, z0, 3, { bottom: true }); for (const e of [-1, 1]) g.mat('smooth', TRIM).cyl(px + e * 2.1, z0 - 2.3, 0.17, 0, 3.2, 8, 1, false);
        g.mat('door', '#6b3f22', { lit: 0.7 }).wall(px + 0.75, z0 - 0.05, px - 0.75, z0 - 0.05, 0.5, 2.9, 1, 1).mat('ashlar', '#b5a98f').box(px - 1.3, 0, z0 - 0.9, px + 1.3, 0.35, z0, 2);
        if (near) for (let q = -bx + 0.3; q < bx - 0.5; q += 0.8) if (Math.abs(q - px) > 2.6) g.mat('plain', r.pick(['#4f7238', '#3f602e', '#618448'])).spire(q, z0 - 0.6, r.range(0.3, 0.5), 0.04, r.range(0.5, 1), 5);
      });
      solid(-bx, z0, bx, z1, top + 1.5, { tag: 'building' }); out.masses.push({ x: m[0], z: m[1], hx: bx, hz: (z1 - z0) / 2, heading: h, h: top + 2, landmark: true });
    } else {
      const tower = kind === 'tower', floors = tower ? R.int(12, 17) : front ? R.int(4, 7) : R.int(5, 9), bz = Math.min(hz - 4, tower ? 9 : 7.5), [cx, cz] = W(0, hz - 1.6 - bz), n0 = out.masses.length, f = out.farGeo(cx, cz); let mark = 0; stats[tower ? 'towers' : 'flats']++;
      stand(x, z, h, y, (g, r, near) => grounds(g, near));
      // The block itself is one of the city's own (buildings.js), levelled afterwards.
      out.later(cx, cz, (g) => { mark = g.v; }); const fv = f.v;
      out.erect({ seed: R.int(0, 255), arcade: false, archK: 0.5, gothic: false, turret: 0, gh: 4.4, kind: 'modern', podium: 'lobby', layer: R.pick(tower ? ['modern', 'grid', 'ribbon'] : ['modern', 'modern', 'ribbon', 'grid', 'office']), floors, fh: 3.35, col: R.pick(FLATS), trim: R.pick(['#f4efe2', '#cdbfa4', '#a8b0aa']), lit: R.range(0.35, 0.6), roof: 'flat', x: cx, z: cz, hx: hx - 2.6, hz: bz, heading: h, road: null, turn: 0 });
      level(f, fv, y); out.later(cx, cz, (g) => level(g, mark, y)); for (let i = n0; i < out.masses.length; i++) out.masses[i].landmark = true; // no hoardings up here
    }
    for (const [a, b] of [[-gate * 0.8, -hz + 3.2], [gate > 0 ? -hx + 2.4 : hx - 2.4, hz - 2.2]]) if (R.chance(front ? 0.6 : 0.35)) { const [X, Z] = W(a, b); out.yardTrees.push([X, Z, R.range(0.55, 0.85), R.pick(['neem', 'palm', 'rain'])]); }
    return true;
  }

  // ---------- frontage: plot after plot along both sides of the three roads ----------
  for (const id of ['mh1', 'mh2', 'wk1']) for (const side of [-1, 1]) {
    const r = roadnet.road(id), R = G.rng.stream(`hill-front:${id}:${side}`), foot = side < 0 ? r.footL : r.footR, set = id === 'wk1' ? 1.2 : 0.45;
    for (let s = r.sA + 2; s < r.sB - 6;) {
      let ok = false;
      for (const [w, d, k] of R.chance(0.55) ? [[R.range(20, 27), 25, 'flats'], [18, 21, 'flats'], [17, 21, 'bungalow'], [14, 17, 'bungalow']] : [[R.range(17, 23), 23, 'bungalow'], [16, 19, 'bungalow'], [13, 16, 'bungalow']]) {
        const c = roadnet.sample(r, s + w / 2), o = side * (r.half + foot + set + d / 2);
        if (plot(c.x + Math.cos(c.heading) * o, c.z + Math.sin(c.heading) * o, w / 2, d / 2, c.heading - (side * Math.PI) / 2, k, true)) { s += w + 1.3; ok = true; break; }
      }
      if (!ok) s += 2;
    }
  }
  // ---------- behind it: whatever ground is left, facing the nearest road ----------
  const R = G.rng.stream('hill-back'), cand = [];
  for (let x = -1318; x < -810; x += 7) for (let z = -1038; z < -738; z += 7) {
    if (F.outerDist(x, z) < 6 || F.overlaps(x, z, 2, 2, 0, 0) || !map.pointInPoly(x, z, zone.poly)) continue; let b = 1e9, q = null; for (const p of spots) { const d = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (d < b) { b = d; q = p; } }
    if (b > 480) cand.push([x + R.range(-2, 2), z + R.range(-2, 2), b, q]);
  }
  cand.sort((a, b) => a[2] - b[2]);
  for (const [w, d, k, p] of [[24, 24, 'tower', 0.1], [23, 22, 'flats', 0.55], [18, 19, 'flats', 0.7], [15, 17, 'bungalow', 0.9], [12, 14, 'bungalow', 1]]) for (const [x, z, , q] of cand) {
    if (!R.chance(p) || (k === 'tower' && (stats.towers > 8 || Math.hypot(x + 1125, z + 924) < 75))) continue;
    plot(x, z, w / 2, d / 2, Math.atan2(q[0] - x, -(q[1] - z)), k, false);
  }
  stats.ms = Math.round(performance.now() - t0); return stats;
}

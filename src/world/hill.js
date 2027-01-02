// Malabar Hill (round 8): seven walled mansions, Aasmaan House, the road up and the trees.
// Positions come from mapdata.ESTATES. Everything is written at street level (y = 0); the
// city's builders lift whatever stands on the hill by mapdata.hillY. The mansions are built like
// the rest of the city: broad shapes in the far chunk, everything else when somebody comes near.
import { Geo } from './geo.js';
import { buildTown, coarse, turf as mown } from './hill-town.js';

export function buildHill(G, F, geo, tower, out) {
  const { map, roadnet, colliders } = G.world, TAU = Math.PI * 2;
  const T0 = performance.now(), HEDGE = '#4a6b38', LAWN = ['#7f9a52', '#8aa45a'], cars = [];

  // live = the first pass: colliders, lamps, trees and the far shape; later passes only draw.
  const estate = (e, geo, live) => {
    const R = G.rng.at('estate', e.x, e.z), g = e.style === 'tower' ? tower : geo, h = (e.heading * Math.PI) / 180, C = Math.cos(h), S = Math.sin(h), { hx, hz, gx, front: Z0, doorX: X } = e;
    const W = (x, z) => [e.x + x * C - z * S, e.z + x * S + z * C];
    const solid = (x0, z0, x1, z1, y1, o = {}) => { if (!live) return; const [x, z] = W((x0 + x1) / 2, (z0 + z1) / 2); colliders.addBox(x, z, (x1 - x0) / 2, (z1 - z0) / 2, h, { y1, tag: 'wall', ...o }); };
    const post = (x, z, r, y1, o = {}) => { if (!live) return; const [a, b] = W(x, z); colliders.addCircle(a, b, r, { y1, tag: 'post', ...o }); };
    const glow = (x, y, z, c, s, i) => { if (!live) return; const [a, b] = W(x, z); G.render?.addGlow?.(a, y, b, c, s, { intensity: i, street: true }); };
    const tree = (x, z, s, kind) => { if (!live) return; const [a, b] = W(x, z); out.yardTrees.push([a, b, s, kind]); };
    const shrub = (x, z, s = 1) => { if (!live) return; const [a, b] = W(x, z); out.shrubs.push([a, b, s, 0.14]); };
    const lit = (layer, col, l = 0.55) => g.flood(0).mat(layer, col, { lit: l, seed: R.int(0, 255) });
    const block = (x0, y0, z0, x1, y1, z1, bay = 4, fl = 3.6) => g.ring([[x1, z0], [x0, z0], [x0, z1], [x1, z1]], y0, y1, bay, fl);
    const slab = (x0, y0, z0, x1, y1, z1, col, layer = 'plain') => g.flood(0).mat(layer, col).box(x0, y0, z0, x1, y1, z1, 3, { bottom: true });
    const pave = (x0, z0, x1, z1, col, y = 0.06) => g.flood(0).mat('plain', col, { seed: 3 }).floor(x0, z0, x1, z1, y, 3);
    const turf = (x0, z0, x1, z1) => mown(g, x0, z0, x1, z1, LAWN);
    // Near detail only: blades standing off the turf, lit like the ground they grow from.
    const Q = G.rng.at('sward', e.x, e.z), blade = (a, b, c, n) => { const v = g.vert(...a, ...n, 0, 0); g.vert(...b, ...n, 0.1, 0); g.vert(...c, ...n, 0.05, 0.1); g.idx(v, v + 1, v + 2); g.idx(v, v + 2, v + 1); };
    const sward = (x0, z0, x1, z1, n, clear) => {
      if (live) return; g.flood(0);
      for (let k = 0; k < n; k += 60) {
        const from = g.ni, X0 = Q.range(x0, x1 - 1), Z0 = Q.range(z0, z1 - 1);
        for (let i = 0; i < 60; i++) { if (i % 12 === 0) g.mat('plain', Q.pick(['#5c7a3a', '#688646', '#4f6c33', '#74904c'])); const x = Math.min(x1, X0 + Q.range(0, 3)), z = Math.min(z1, Z0 + Q.range(0, 3)), a = Q.range(0, 3.1), c = Math.cos(a) * 0.028, s = Math.sin(a) * 0.028, h = Q.range(0.05, 0.11); if (!clear(x, z)) blade([x - c, 0.04, z - s], [x + c, 0.04, z + s], [x + s, h, z - c], [0, 1, 0]); }
        if (g.ni > from) g.measure(from);
      }
    };
    // A clipped hedge: a leafy mass with a broken top and face.
    const hedge = (x0, z0, x1, z1, H) => {
      g.flood(0).mat('roof', HEDGE, { seed: 7 }).box(x0, 0, z0, x1, H, z1, 1.1); if (live) return;
      const from = g.ni, along = x1 - x0 > z1 - z0, L = along ? x1 - x0 : z1 - z0, D = along ? z1 - z0 : x1 - x0, P = (a, b, c) => (along ? [x0 + a, b, z0 + c] : [x0 + c, b, z0 + a]);
      for (let i = 0; i < L * 30; i++) { if (i % 8 === 0) g.mat('plain', Q.pick(['#4f7238', '#3f602e', '#618448'])); const u = Q.range(0, L), o = Q.int(-1, 1), y = o ? Q.range(0.05, H) : H, v = o ? (o > 0 ? D + 0.03 : -0.03) : Q.range(0, D), r = Q.range(0.035, 0.07); blade(P(u - r, y, v), P(u + r, y + 0.02, v + o * 0.05), P(u, y + r * 1.3, v + o * 0.03), along ? [0, 0.6, o * 0.8] : [o * 0.8, 0.6, 0]); }
      g.measure(from);
    };
    // A flower bed: turned earth in a brick edging, low plants in drifts of one colour.
    const bed = (x0, z0, x1, z1) => {
      g.flood(0).mat('brick', '#a5583e').box(x0 - 0.12, 0, z0 - 0.12, x1 + 0.12, 0.14, z1 + 0.12, 2).mat('roof', '#7a5a40').floor(x0, z0, x1, z1, 0.15, 2); if (live) return;
      const n = Math.round((x1 - x0) * (z1 - z0) * 9), T = ['#d8486a', '#f0c23c', '#f4f0e6', '#c8502c', '#a04aa8'];
      for (let i = 0; i < n; i++) { const x = Q.range(x0 + 0.1, x1 - 0.1), z = Q.range(z0 + 0.1, z1 - 0.1), h = Q.range(0.22, 0.42), a = Q.range(0, 6), c = T[Math.floor((x - x0) / 1.7 + (z - z0) / 1.7) % 5]; const from = g.ni; g.mat('plain', i % 3 ? '#4f7238' : '#3f602e');
        for (let k = 0; k < 5; k++) { const t = a + k * 1.26, s = Math.sin(t), q = Math.cos(t); blade([x - q * 0.05, 0.14, z + s * 0.05], [x + q * 0.05, 0.14, z - s * 0.05], [x + s * 0.16, 0.14 + h * 0.8, z + q * 0.16], [s * 0.4, 0.9, q * 0.4]); }
        g.mat('smooth', c); for (let k = 0; k < 4; k++) { const t = a + k * 1.57, s = Math.sin(t) * 0.1, q = Math.cos(t) * 0.1, X = x + s, Z = z + q, y = 0.14 + h * (k % 2 ? 1 : 0.8); blade([X - 0.06, y, Z - 0.03], [X + 0.06, y, Z - 0.03], [X, y + 0.07, Z + 0.05], [0, 1, 0]); } g.measure(from);
      }
    };
    const soffit = (x0, z0, x1, z1, y, f = 0.6) => g.flood(f, 1).mat('smooth', '#fff0d4').ceil(x0, z0, x1, z1, y, 4).flood(0);
    const lamp = (x, z, tall = 1) => { g.flood(0).mat('metal', '#2a2c2b').cbox(x, 0, z, 0.1, 2.9 * tall, 0.1, 2).cbox(x, 0, z, 0.3, 0.3, 0.3, 2).flood(1, 1).mat('smooth', '#fff3d6').cbox(x, 2.9 * tall, z, 0.34, 0.42, 0.34, 2).flood(0); post(x, z, 0.12, 2.8, { low: true }); const [a, b] = W(x, z); if (live) out.jettyLamps.push({ x: a, z: b }); };
    const rail = (x0, z0, x1, z1, y, col = '#f4efe2') => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.7)); g.mat('plain', col).box(Math.min(x0, x1) - 0.09, y + 0.86, Math.min(z0, z1) - 0.09, Math.max(x0, x1) + 0.09, y + 1.0, Math.max(z0, z1) + 0.09, 2, { bottom: true }); for (let i = 0; i <= n; i++) g.cbox(x0 + ((x1 - x0) * i) / n, y, z0 + ((z1 - z0) * i) / n, i % 5 ? 0.12 : 0.3, 0.88, i % 5 ? 0.12 : 0.3, 2, { top: false }); };
    const column = (x, z, y0, y1, col, r = 0.2) => g.mat('smooth', col).cyl(x, z, r, y0, y1, 8, 1, false).cbox(x, y0, z, r * 2.7, 0.22, r * 2.7, 2).cbox(x, y1 - 0.24, z, r * 2.7, 0.24, r * 2.7, 2);
    const colonnade = (x0, z0, x1, z1, y0, y1, step, col, r) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / step)); for (let i = 0; i <= n; i++) column(x0 + ((x1 - x0) * i) / n, z0 + ((z1 - z0) * i) / n, y0, y1, col, r); };
    g.at(e.x, 0.13, e.z, h).flood(0);

    // ---- walls, gateway, watchman's cabin ----
    const T = e.style === 'tower', sea = e.style === 'terrace', flat = T || ['deco', 'modern', 'ziggurat'].includes(e.style);
    const wallC = { bungalow: '#c8b48c', deco: '#e6d6bd', lodge: '#8d8374', ziggurat: '#d9dcc4', modern: '#8b8680', portico: '#e4c98a', terrace: '#e9e2d2', tower: '#d9c9a6' }[e.style], H = T ? 3.4 : 2.5, WL = T ? 'ashlar' : e.style === 'lodge' || e.style === 'modern' ? 'rustic' : 'plain', GW = T ? 4.6 : 3.6; // GW = half the gateway
    const wall = (x0, z0, x1, z1) => {
      const v = x0 === x1, a = v ? x0 - 0.17 : x0, b = v ? x1 + 0.17 : x1, c = v ? z0 : z0 - 0.17, d = v ? z1 : z0 + 0.17;
      g.mat(WL, wallC, { seed: 5 }).box(a, -0.4, c, b, H, d, 3).mat('plain', '#efe7d6').box(a - 0.09, H, c - 0.09, b + 0.09, H + 0.16, d + 0.09, 3, { bottom: true }); solid(a, c, b, d, H + 0.2); if (!T) return;
      // Aasmaan House: piers, a dark plinth and bronze screens let into the wall.
      const L = v ? z1 - z0 : x1 - x0, n = Math.max(1, Math.round(L / 5.2)), at = (u) => (v ? [x0, z0 + u] : [x0 + u, z0]), l = L / n / 2 - 0.9; g.mat('rustic', '#8a7d68', { seed: 3 }).box(a - 0.07, -0.4, c - 0.07, b + 0.07, 0.8, d + 0.07, 2);
      for (let i = 0; i <= n; i++) {
        const [px, pz] = at((L * i) / n), [qx, qz] = at((L * (i + 0.5)) / n); g.mat('ashlar', '#efe2c4', { seed: 2 }).cbox(px, -0.3, pz, 0.72, H + 0.75, 0.72, 2).mat('plain', '#8f7048').cbox(px, H + 0.45, pz, 0.86, 0.12, 0.86, 2);
        if (i < n) g.mat('ribs', '#a8845a').box(qx - (v ? 0.24 : l), 1.15, qz - (v ? l : 0.24), qx + (v ? 0.24 : l), H - 0.45, qz + (v ? l : 0.24), 0.9, { bottom: true });
      }
    };
    wall(-hx, -hz, gx - GW, -hz); wall(gx + GW, -hz, hx, -hz); wall(-hx, -hz, -hx, hz); wall(hx, -hz, hx, hz); if (!sea) wall(-hx, hz, hx, hz);
    for (const s of [-1, 1]) {
      const x = gx + s * (GW + 0.45), L0 = -hz + 0.6, L1 = -hz + 0.2 + GW, xx = gx + s * (GW - 0.06);
      g.mat('ashlar', '#d8c9a8', { seed: 2 }).cbox(x, -0.3, -hz, 1.1, H + 1.4, 1.1, 2).mat('plain', '#efe7d6').cbox(x, H + 1.1, -hz, 1.4, 0.2, 1.4, 2).flood(1, 1).mat('smooth', '#fff3d6').lathe(x, -hz, [[0, H + 1.3], [0.24, H + 1.42], [0.3, H + 1.62], [0.2, H + 1.84], [0, H + 1.9]], 8, 4).flood(0);
      solid(x - 0.55, -hz - 0.55, x + 0.55, -hz + 0.55, H + 1.4); glow(x, H + 1.75, -hz, 0xffe2b8, 1.1, 0.8);
      // The leaf stands open against the edge of the drive.
      g.mat('metal', e.style === 'modern' || T ? '#7a5a2c' : '#1f2b27'); for (const y of [0.15, 1.1, 2.35]) g.box(xx - 0.035, y, L0, xx + 0.035, y + 0.07, L1, 2, { bottom: true });
      for (let z = L0; z <= L1; z += 0.2) g.box(xx - 0.014, 0.15, z, xx + 0.014, 2.5 + 0.25 * Math.sin(((z - L0) / (L1 - L0)) * 1.57), z + 0.028, 2, { top: false }); solid(xx - 0.06, L0, xx + 0.06, L1, 2.4, { tag: 'gate' });
    }
    {
      const x = gx + GW + 3.4, z = -hz + 2.4, w = 1.25; g.mat('plain', '#eadfca').box(x - w, 0, z - w, x + w, 0.95, z + w, 3); lit('glazed', '#d8e4e0', 0.9); block(x - w + 0.04, 0.95, z - w + 0.04, x + w - 0.04, 2.15, z + w - 0.04, 2.5, 1.2); g.mat('plain', '#eadfca').box(x - w, 2.15, z - w, x + w, 2.45, z + w, 3);
      if (flat) slab(x - w - 0.4, 2.45, z - w - 0.5, x + w + 0.4, 2.62, z + w + 0.4, '#d9d4c8'); else g.mat('tiles', '#b5593c').hip(x - w, z - w, x + w, z + w, 2.45, 0.9, null, 2, 0.35);
      g.mat('door', '#5a3d26').wall(x - w - 0.02, z - 0.4, x - w - 0.02, z + 0.4, 0, 2.05, 1, 1); solid(x - w, z - w, x + w, z + w, 2.7);
    }
    if (live) { const [x, z] = W(gx - GW - 0.45, -hz - 0.6); out.landmarkSigns.push({ key: e.name, x, y: 1.75, z, heading: h, w: 1.0, h: 0.36 }); }

    // ---- drive, lawn, planting ----
    const DR = { bungalow: '#9a5a42', deco: '#a89d8c', lodge: '#8e5743', ziggurat: '#b3a68c', modern: '#6d6a66', portico: '#b08a5a', terrace: '#b5a588', tower: '#8a857c' }[e.style];
    pave(gx - GW, -hz - 6.2, gx + GW, -hz, '#8f897d', 0.045);
    if (T) { // stone setts with darker bands, and a ring of paler ones round the fountain
      for (let x = -hx + 0.3, w = (hx * 2 - 0.6) / 6, i = 0; i < 6; i++) { g.flood(0).mat('ashlar', i % 2 ? '#c4b79c' : '#b8aa8e', { seed: 9 }).floor(x + i * w, -hz, x + (i + 1) * w - 0.7, Z0 + 1, 0.06, 2.4).mat('rustic', '#7d7362', { seed: 9 }).floor(x + (i + 1) * w - 0.7, -hz, x + (i + 1) * w, Z0 + 1, 0.06, 1.2); }
      g.mat('ashlar', '#e2d6ba', { seed: 4 }).lathe(4, -22, [[7.4, 0.075], [4.4, 0.075]], 28, 20);
    }
    else {
      pave(gx - 3.2, -hz, gx + 3.2, 7, DR); pave(gx + 3.2, Z0 - 7.6, X + 6, Z0 - 0.4, DR);
      // Turf from wall to wall, a stone path round the big lawn, beds under the front wall.
      const zb = hz - (sea ? 0.5 : 0.3), PW = '#b9ab90', l0 = gx + 6.2, l1 = hx - 3, a0 = -hz + 4.6, a1 = Z0 - 8.2; turf(-hx + 0.3, -hz + 0.3, gx - 3.2, zb); turf(gx + 3.2, -hz + 0.3, hx - 0.3, zb); turf(gx - 3.2, 13.5, gx + 3.2, zb);
      const walk = [[l0, a0 - 1.1, l1, a0], [l1 - 1.1, a0, l1, a1], [l0, a0, l0 + 0.9, a1]]; for (const q of walk) g.flood(0).mat('concrete', PW, { seed: 8 }).floor(...q, 0.062, 1.5);
      sward(gx + 4.6, -hz + 3, hx - 1.4, Z0 - 8.3, 7200, (x, z) => walk.some((q) => x > q[0] - 0.1 && x < q[2] + 0.1 && z > q[1] - 0.1 && z < q[3] + 0.1)); bed(gx + 10, -hz + 1.5, hx - 4.6, -hz + 2.7); bed(l1 - 3.4, a1 - 2.2, l1 - 1.5, a1 - 0.5);
      hedge(gx + 3.6, -hz + 6, gx + 4.4, Z0 - 8.4, 0.8); hedge(gx + 9, -hz + 0.3, hx - 0.3, -hz + 1.3, 1.5); hedge(hx - 1.3, -hz + 1.3, hx - 0.3, Z0, 1.5); solid(gx + 3.6, -hz + 6, gx + 4.4, Z0 - 8.4, 0.8, { low: true, tag: 'hedge' });
      lamp(gx + 5.4, Z0 - 8.8); lamp(hx - 2.4, Z0 - 9); lamp(hx - 2.4, -hz + 3); lamp(X + 7, Z0 - 0.8, 0.8);
    }
    const GX = (e.garden.x - e.x) * C + (e.garden.z - e.z) * S, GZ = -(e.garden.x - e.x) * S + (e.garden.z - e.z) * C;
    const fountain = (x, z, r, tiers = 2) => {
      g.mat('ashlar', '#d9cfba', { seed: 4 }).lathe(x, z, [[r + 0.1, 0], [r + 0.1, 0.5], [r + 0.25, 0.58], [r - 0.25, 0.58], [r - 0.3, 0.3]], 20, 10).flood(0.35, 3).mat('smooth', '#5f9aa6').cap(Array.from({ length: 20 }, (_, i) => [x + Math.sin((i / 20) * TAU) * (r - 0.28), z + Math.cos((i / 20) * TAU) * (r - 0.28)]), 0.42).flood(0.5, 1).mat('ashlar', '#e6ddca');
      for (let k = 0; k < tiers; k++) { const q = r * (0.46 - k * 0.13), y = 0.4 + k * 1.05; g.lathe(x, z, [[0.24, y], [0.17, y + 0.7], [q, y + 0.95], [q + 0.06, y + 1.05], [0.15, y + 1.0]], 12, 6); }
      const top = 0.45 + tiers * 1.05; g.flood(0.8, 7).mat('smooth', '#e8f6fa');
      for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, q = (u, y, o) => [x + Math.sin(a + o) * r * u, y, z + Math.cos(a + o) * r * u]; g.quad(q(0.03, top, -1), q(0.03, top, 1), q(0.34, top + 0.4, 0.09), q(0.34, top + 0.4, -0.09)); g.quad(q(0.66, 0.42, -0.07), q(0.66, 0.42, 0.07), q(0.34, top + 0.4, 0.09), q(0.34, top + 0.4, -0.09)); }
      g.flood(0); post(x, z, r + 0.2, 0.6, { low: true, tag: 'fountain' });
    };
    const pool = (x0, z0, x1, z1) => {
      g.mat('plain', '#d9d2c2').box(x0 - 1.6, 0, z0 - 1.6, x1 + 1.6, 0.1, z1 + 1.6, 1.2).mat('smooth', '#e9e4d6').box(x0 - 0.35, 0.1, z0 - 0.35, x1 + 0.35, 0.26, z1 + 0.35, 1.2).flood(0.6, 3).mat('smooth', '#2f9bb5').floor(x0, z0, x1, z1, 0.285, 1.4).flood(0); solid(x0 - 0.2, z0 - 0.2, x1 + 0.2, z1 + 0.2, 0.6, { low: true, tag: 'pool' });
      for (let x = x0 + 1; x < x1; x += 2.6) { slab(x, 0.32, z1 + 0.7, x + 0.7, 0.42, z1 + 2.5, '#f6f2e8'); g.quad([x + 0.7, 0.42, z1 + 1.9], [x, 0.42, z1 + 1.9], [x, 1.0, z1 + 2.5], [x + 0.7, 1.0, z1 + 2.5]); }
    };
    if (!T) {
      if (e.style === 'modern') pool(GX - 5.5, GZ - 6, GX + 5.5, GZ - 2.6); else if (e.style === 'lodge') { slab(GX - 1.6, 0.42, GZ - 5, GX + 1.6, 0.5, GZ - 4.5, '#7a5a3a'); for (const s of [-1.3, 1.3]) g.cbox(GX + s, 0, GZ - 4.75, 0.14, 0.42, 0.4, 2); } else fountain(GX, GZ - 3.4, 2.1, e.style === 'portico' ? 3 : 2);
      for (const [x, z, s, k] of [[hx - 3.4, -hz + 3.6, 0.95, 'rain'], [hx - 3, Z0 - 3, 0.85, 'neem'], [-hx + 2, -4, 0.8, 'neem'], [-hx + 2, hz - 3, 0.9, 'rain'], [hx - 3, hz - 3, 0.9, 'rain'], [gx + 6, -hz + 5.2, 0.8, 'palm'], [gx + 6, Z0 - 10.5, 0.8, 'palm'], [GX + 5.5, -hz + 3, 0.85, 'palm'], [GX - 4, -hz + 3.2, 0.9, 'palm'], [hx - 2.4, hz * 0.4, 0.9, 'palm']]) if (!(sea && z > 8)) tree(x, z, s, k);
      for (let i = 0; i < 12; i++) shrub(gx + 10 + ((hx - gx - 13) * i) / 11, -hz + 2.1, R.range(0.7, 1.1));
      // The garage is open to the drive, the family's car inside.
      const a = gx - 3.4, b = gx + 3.4, z0 = 6, z1 = 13.5, top = 3.3; g.mat('plain', wallC).box(a, 0, z0, a + 0.3, top, z1, 3).box(b - 0.3, 0, z0, b, top, z1, 3).box(a, 0, z1 - 0.3, b, top, z1, 3); pave(a, z0, b, z1, '#77726a', 0.06); slab(a - 0.2, top, z0 - 0.5, b + 0.2, top + 0.35, z1 + 0.2, '#efe7d6'); soffit(a + 0.3, z0, b - 0.3, z1 - 0.3, top - 0.02, 0.8); if (!flat) g.mat('tiles', '#b5593c').hip(a, z0, b, z1, top + 0.35, 1.8, null, 2, 0.4);
      solid(a, z0, a + 0.3, z1, top); solid(b - 0.3, z0, b, z1, top); solid(a, z1 - 0.3, b, z1, top);
    }
    if (live) cars.push({ x: e.garage.x, z: e.garage.z, heading: h, type: { tower: 'super3', bungalow: 'sedan', deco: 'sports4', lodge: 'suv', ziggurat: 'sports2', modern: 'super1', portico: 'sports5', terrace: 'sports' }[e.style], always: true, estate: e.id });

    // ---- front door and porch ----
    const door = (y, w = 1.7, hh = 2.9, z = Z0) => {
      g.flood(0).mat('plain', '#efe7d6').box(X - w / 2 - 0.3, y, z - 0.14, X + w / 2 + 0.3, y + hh + 0.35, z, 2).mat('door', '#6b3f22').wall(X + w / 2, z - 0.16, X - w / 2, z - 0.16, y, y + hh, 2, 1).mat('smooth', '#c79a3e').cbox(X + 0.12, y + 1.05, z - 0.2, 0.06, 0.3, 0.06, 1).cbox(X - 0.12, y + 1.05, z - 0.2, 0.06, 0.3, 0.06, 1);
      for (const s of [-1, 1]) g.flood(1, 1).mat('smooth', '#fff3d6').cbox(X + s * (w / 2 + 0.7), y + 2.0, z - 0.22, 0.24, 0.42, 0.24, 1); pave(X - 1, Z0 - 2, X + 1, Z0 - 0.7, '#8c2f2a', 0.075); glow(X, y + 2.4, z - 1, 0xffd9a0, 1.8, 0.7);
    };
    const porch = (ht, col, rad = 0.24, w = 3.4, dp = 5.8) => { for (const s of [-1, 1]) { column(X + s * w, Z0 - dp, 0, ht, col, rad); post(X + s * w, Z0 - dp, rad + 0.1, ht); } soffit(X - w, Z0 - dp, X + w, Z0, ht - 0.01, 0.55); };
    const body = (x0, x1, z1, y) => solid(x0, Z0, x1, z1, y, { tag: 'building' });

    if (e.style === 'bungalow') { // one deep verandah all round, one great tiled roof
      const x0 = -8, x1 = 21, z1 = 21, v = 2.7, P = '#fbf4e2', RT = '#b7553a'; g.mat('rustic', '#8e8068').box(x0, 0, Z0, x1, 0.3, z1, 2); lit('shutter', '#f0dfb6', 0.6); block(x0 + v, 0.3, Z0 + v, x1 - v, 5.0, z1 - v, 3, 4.7); door(0.3, 1.8, 3, Z0 + v);
      const a = x0 + 0.3, b = x1 - 0.3, c = Z0 + 0.3, d = z1 - 0.3; for (const q of [[a, c, b, c], [a, d, b, d], [a, c, a, d], [b, c, b, d]]) colonnade(...q, 0.3, 4.0, 2.9, P, 0.16);
      rail(a, c, X - 2.6, c, 0.3); rail(X + 2.6, c, b, c, 0.3); slab(x0, 4.0, Z0, x1, 4.3, z1, P); g.mat('tiles', RT).hip(x0, Z0, x1, z1, 4.3, 1.9, v + 0.6, 2, 0.7).mat('shutter', '#f7efdc').box(x0 + v + 0.8, 6.1, Z0 + v + 0.8, x1 - v - 0.8, 6.9, z1 - v - 0.8, 3).mat('tiles', RT).hip(x0 + v + 0.6, Z0 + v + 0.6, x1 - v - 0.6, z1 - v - 0.6, 6.9, 4.6, null, 2, 0.7);
      g.mat('brick', '#a5583e').cbox(x1 - 7, 8, 14, 1.2, 4.4, 1.2, 2); porch(4.0, P); g.mat('tiles', RT).gable(X - 3.8, Z0 - 6.4, X + 3.8, Z0 + 0.4, 4.05, 2.2, 'z', 2, false, 0.4).mat('plain', P).gableEnds(X - 3.8, Z0 - 6.2, X + 3.8, Z0, 4.05, 2.1, 'z', 2); body(x0, x1, z1, 9);
    } else if (e.style === 'deco') { // streamlined: a drum on the corner, eyebrows round every floor, a fin
      const x0 = -8, x1 = 18, z1 = 17, D = '#f3dcc0', A = '#3f8f88', P = '#fffaf0', cz = Z0 + 5; lit('deco', D, 0.6); block(x0, 0, Z0, x1, 10.5, z1, 3.6, 3.5); lit('decobalcony', D, 0.6); g.cyl(x1, cz, 5, 0, 12.4, 22, 8, true, 3); door(0);
      for (const y of [2.9, 6.4, 9.9]) { slab(x0 - 0.7, y, Z0 - 0.8, x1, y + 0.22, Z0, P); g.cyl(x1, cz, 5.8, y, y + 0.22, 22, 8, true).mat('smooth', A).box(x0 - 0.05, y - 0.4, Z0 - 0.06, x1, y - 0.22, Z0, 3); }
      g.mat('plain', P).box(x0 - 0.15, 10.5, Z0 - 0.15, x1 + 0.1, 11.4, z1 + 0.15, 3).cyl(x1, cz, 5.2, 12.4, 13, 22, 8, true).flood(0.5, 1).mat('smooth', A).box(X - 6.4, 0, Z0 - 0.7, X - 5.9, 16.5, Z0 + 1.2, 3).mat('smooth', P).box(X - 7.4, 0, Z0 - 0.5, X - 6.4, 15, Z0 + 1.2, 3).box(X - 7.9, 0, Z0 - 0.35, X - 7.4, 13.6, Z0 + 1.2, 3);
      lit('glazed', '#cfe4e2', 0.9); g.cyl(x1, cz, 2.6, 13, 15.6, 14, 6, false).mat('plain', P).cyl(x1, cz, 3.2, 15.6, 15.9, 16, 6, true); porch(3.3, P, 0.3); g.mat('plain', P).box(X - 4, 3.3, Z0 - 6.6, X + 4, 3.75, Z0, 3, { bottom: true }).mat('smooth', A).box(X - 4.03, 3.45, Z0 - 6.63, X + 4.03, 3.58, Z0, 3); body(x0, x1, z1, 11); post(x1, cz, 5, 12, { tag: 'building' });
    } else if (e.style === 'lodge') { // two storeys of grey stone and timber galleries under crossing gables
      const x0 = -8, x1 = 20, z1 = 16, TB = '#6b4a30', RT = '#8f4a38'; lit('sash', '#a79c88', 0.6); block(x0, 0, Z0 + 2.4, x1, 8, z1, 3.4, 4); g.mat('rustic', '#7f7566').box(x0 - 0.1, 0, Z0 + 2.3, x1 + 0.1, 0.9, z1 + 0.1, 2); door(0, 1.7, 2.8, Z0 + 2.25); slab(x0, 3.8, Z0, x1, 4.05, Z0 + 2.4, TB);
      for (const y of [0, 4.05]) for (let x = x0 + 0.2; x <= x1; x += 3.08) { g.mat('plain', TB).cbox(x, y, Z0 + 0.2, 0.22, 3.75, 0.22, 2); for (const s of [-1, 1]) g.box(Math.min(x, x + s * 0.8), y + 3.3, Z0 + 0.14, Math.max(x, x + s * 0.8), y + 3.72, Z0 + 0.26, 2, { bottom: true }); } rail(x0 + 0.2, Z0 + 0.2, x1 - 0.2, Z0 + 0.2, 4.05, TB); slab(x0, 7.8, Z0, x1, 8, Z0 + 2.4, TB);
      g.mat('tiles', RT).gable(x0, Z0, x1, z1, 8, 5.4, 'x', 2, false, 0.7).mat('sash', '#b8ad98').gableEnds(x0, Z0, x1, z1, 8, 5.4, 'x', 3);
      for (const x of [x0 + 3, x1 - 4]) { lit('sash', '#a79c88', 0.7); block(x - 3, 0, Z0 - 1.6, x + 3, 9.2, Z0 + 4, 3, 4); g.mat('tiles', RT).gable(x - 3, Z0 - 2.1, x + 3, Z0 + 8, 9.2, 3.8, 'z', 2, false, 0.6).mat('plain', '#efe3cc').gableEnds(x - 3, Z0 - 1.6, x + 3, Z0 + 4, 9.2, 3.7, 'z', 2); solid(x - 3, Z0 - 1.6, x + 3, Z0, 9, { tag: 'building' }); }
      for (const x of [0, 13]) g.mat('brick', '#94503c').cbox(x, 9, 10, 1.3, 6.4, 1.3, 2); porch(3.6, TB, 0.2); g.mat('tiles', RT).gable(X - 3.8, Z0 - 6.3, X + 3.8, Z0, 3.65, 2, 'z', 2, true, 0.4); body(x0, x1, z1, 10);
    } else if (e.style === 'ziggurat') { // stepped symmetry round a glass stair
      const x0 = -6.5, x1 = 14.5, z1 = 15, D = '#eceac8', A = '#4d7f5a'; lit('modern', D, 0.6); block(x0, 0, Z0, x1, 6.6, z1, 3.5, 3.3); g.mat('plain', A).box(x0 - 0.15, 6.6, Z0 - 0.15, x1 + 0.15, 7, z1 + 0.15, 3); lit('modern', D, 0.6); block(x0 + 3, 7, Z0 + 0.6, x1 - 3, 10.3, z1 - 2, 3.5, 3.3); g.mat('plain', A).box(x0 + 2.85, 10.3, Z0 + 0.45, x1 - 2.85, 10.7, z1 - 1.85, 3);
      for (const [w, y, z] of [[4.2, 9, -0.5], [3.2, 12.2, -0.75], [2.2, 14.6, -1]]) g.flood(0.35, 1).mat('plain', D).box(X - w, 0, Z0 + z, X + w, y, Z0 + 3, 3); lit('curtain', '#bfe0d2', 0.95); g.wall(X + 1.4, Z0 - 1.04, X - 1.4, Z0 - 1.04, 4.8, 13.4, 2, 3).mat('smooth', '#d9b44a').cbox(X, 14.6, Z0 - 0.4, 0.3, 4, 0.3, 2);
      for (const s of [-1, 1]) g.mat('decobalcony', D).cyl(X + s * 7.6, Z0, 2.2, 3.3, 4.4, 16, 5, true); door(0, 1.7, 2.8, Z0 - 1.05); porch(3.3, D, 0.34); for (const [k, y] of [[0, 3.3], [0.7, 3.7], [1.4, 4.1]]) g.mat('plain', k === 0.7 ? A : D).box(X - 4 + k, y, Z0 - 6.5 + k, X + 4 - k, y + 0.4, Z0 - 1, 3, { bottom: true }); body(x0, x1, z1, 10); solid(X - 4.2, Z0 - 1, X + 4.2, Z0, 9, { tag: 'building' });
    } else if (e.style === 'modern') { // glass between slabs, a stone wall right through it, a box hung over the lawn
      const x0 = -5, x1 = 18, z1 = 15, P = '#f4f1ea'; slab(x0, 0, Z0, x1, 0.3, z1 + 0.5, '#c9c4ba'); lit('glazed', '#9fb7bd', 0.85); block(x0 + 1, 0.3, Z0 + 1, x1 - 2, 3.7, z1, 3, 3.4); slab(x0 - 0.8, 3.7, Z0 - 1.4, x1, 4.15, z1 + 1, P); g.mat('rustic', '#7d7468', { seed: 6 }).box(-0.6, 0, Z0 - 1.6, 0.2, 9.2, z1 + 1.4, 2); solid(-0.6, Z0 - 1.6, 0.2, Z0, 9);
      lit('curtain', '#a9c2c6', 0.85); block(X + 3.2, 4.3, Z0 - 4.6, x1 + 1.5, 7.7, z1 - 4, 3, 3.5); slab(X + 2.9, 4.0, Z0 - 5, x1 + 1.9, 4.3, z1 - 3.6, P); slab(X + 2.9, 7.7, Z0 - 5, x1 + 1.9, 8.15, z1 - 3.6, P); g.mat('ribs', '#8a6038').box(x0, 4.15, Z0 + 3, X + 3.2, 7.2, z1 - 1, 2); slab(x0 - 0.4, 7.2, Z0 + 2.4, X + 3.2, 7.5, z1 - 0.6, P); soffit(X + 3.2, Z0 - 4.6, x1 + 1.5, Z0, 3.98, 0.7);
      slab(x1 + 0.4, 0, Z0 - 4.2, x1 + 0.8, 4, Z0 - 3.8, '#3a3c3e'); post(x1 + 0.6, Z0 - 4, 0.25, 4); g.mat('plain', HEDGE).box(x0 + 0.4, 7.5, Z0 + 3, X + 2.6, 7.9, z1 - 1.4, 2); door(0.3, 2, 3, Z0 + 1); solid(x0, Z0 + 0.3, x1 - 1.5, z1, 8, { tag: 'building' });
    } else if (e.style === 'portico') { // yellow stucco, a giant order and a pediment
      const x0 = -7, x1 = 21, z1 = 16, D = '#ecca80', P = '#fff8e8'; lit('shutter', D, 0.6); block(x0, 0.4, Z0, x1, 9.4, z1, 3.4, 4.5); g.mat('ashlar', '#d6cbb4').box(x0 - 0.15, 0, Z0 - 0.15, x1 + 0.15, 0.5, z1 + 0.15, 2); for (const y of [4.7, 9.0]) slab(x0 - 0.25, y, Z0 - 0.25, x1 + 0.25, y + 0.35, z1 + 0.25, P); rail(x0, Z0, x1, Z0, 9.4, P); g.mat('roof', '#9b8f7d').floor(x0, Z0, x1, z1, 9.42);
      g.flood(0.3, 1); colonnade(X - 5.4, Z0 - 6, X + 5.4, Z0 - 6, 0, 8.6, 3.6, P, 0.42); for (let i = 0; i < 4; i++) post(X - 5.4 + i * 3.6, Z0 - 6, 0.5, 8.6); slab(X - 6.2, 8.6, Z0 - 6.7, X + 6.2, 9.6, Z0, P); g.gable(X - 6.2, Z0 - 6.7, X + 6.2, Z0 + 2, 9.6, 2.7, 'z', 3, true, 0.5); soffit(X - 6, Z0 - 6.5, X + 6, Z0, 8.58);
      g.mat('smooth', P).cyl(14, 8, 3.2, 9.4, 11.6, 16, 6, false).dome(14, 8, 3.4, 11.6, { squash: 0.9, seg: 16, ribs: 8, rows: 6, finial: 1.2 }); door(0, 2, 3.4); body(x0, x1, z1, 10);
    } else if (sea) { // white house on the shore side; terraces go down to a balustrade over the sea
      const x0 = -9, x1 = 21, z1 = 9, D = '#f7f2e6', P = '#ffffff', RT = '#c0643f'; lit('archwin', D, 0.6); block(x0, 0, Z0, x1, 4.4, z1, 3.3, 4.4); slab(x0 - 0.3, 4.4, Z0 - 0.3, x1 + 0.3, 4.8, z1 + 0.3, P); lit('verandah', D, 0.7); block(x0 + 5, 4.8, Z0 + 1, x1 - 5, 8.8, z1 - 2.4, 3.3, 4); g.mat('tiles', RT).hip(x0 + 5, Z0 + 1, x1 - 5, z1 - 2.4, 8.8, 3, null, 2, 0.9); g.mat('roof', '#b3a894').floor(x0, Z0, x1, z1, 4.82); rail(x0, z1, x1, z1, 4.8, P);
      lit('archwin', D, 0.9); g.prism(x1 - 3, z1 - 3.4, 3, 4.8, 9.2, 8, 1, 1).mat('tiles', RT).spire(x1 - 3, z1 - 3.4, 3.7, 9.2, 3.2, 8); // belvedere
      pave(x0, z1, x1, hz - 0.5, '#d8c7a6', 0.07); g.mat('tiles', '#c98b62').floor(x0 + 2, z1 + 1, x1 - 2, hz - 1.6, 0.09, 1.2); rail(-hx, hz, hx, hz, 0.1, P); solid(-hx, hz - 0.2, hx, hz + 0.2, 1.1, { low: true, tag: 'parapet' }); pool(2, z1 + 4.6, 13, z1 + 8);
      for (const x of [x0 + 2, x1 - 2]) { lamp(x, hz - 1.6); tree(x, hz - 4.5, 0.8, 'palm'); } for (const x of [-3, 17]) { g.mat('plain', '#f1e8d4').cbox(x, 0, z1 + 5, 0.07, 2.4, 0.07, 1).mat('smooth', '#e8a23c').spire(x, z1 + 5, 1.7, 2.2, 0.7, 8); post(x, z1 + 5, 0.1, 2.4); }
      porch(4.0, P); slab(X - 4, 4, Z0 - 6.5, X + 4, 4.4, Z0, P); rail(X - 4, Z0 - 6.4, X + 4, Z0 - 6.4, 4.4, P); door(0); body(x0, x1, z1, 9);
    } else {
      // ---- Aasmaan House: eight houses in the air on one mast, each pushed a different way ----
      const cx = 4, cz = 9, BR = '#8f7048', DK = '#4c4943';
      fountain(4, -22, 4.4, 3); for (let i = 0; i < 8; i++) shrub(4 + Math.sin(i * 0.785) * 5.6, -22 + Math.cos(i * 0.785) * 5.6, 0.8);
      for (const [x, z, k] of [[-hx + 2.5, -hz + 3, 'palm'], [-hx + 2.5, -18, 'palm'], [hx - 2.5, -hz + 3, 'palm'], [hx - 2.5, -20, 'palm'], [hx - 2.5, -8, 'palm'], [16, -hz + 3, 'palm'], [27, -hz + 3, 'palm'], [-hx + 2.5, 20, 'rain'], [hx - 3, 14, 'neem'], [hx - 3, 34, 'rain'], [-14, 34, 'rain'], [2, 34.5, 'neem'], [16, 34.5, 'neem']]) tree(x, z, 0.95, k);
      for (const [x, z] of [[-hx + 4, -26], [-6, -hz + 5], [14, -hz + 6], [hx - 5, -26], [-hx + 4, -8], [hx - 5, -4]]) lamp(x, z, 1.2); turf(17, Z0 + 4, hx - 1.2, hz - 1); turf(-hx + 0.3, 16, -12, hz - 0.3); turf(-12, 24, 17, hz - 0.3); hedge(hx - 1.3, Z0 + 4, hx - 0.3, hz - 1, 1.6); hedge(-hx + 0.4, -hz + 6, -hx + 1.5, 0, 1.6); bed(20, 30, 22, 34.5); bed(-hx + 3.4, -hz + 1, gx - GW - 2, -hz + 2.4); bed(gx + GW + 6, -hz + 1, hx - 4, -hz + 2.4); lamp(21, 14); lamp(21, 32);
      // Podium: car hall and lobby behind stone fins, a canopy over the drive.
      const p0 = cx - 12, p1 = cx + 12, z1 = cz + 14; g.mat('ashlar', '#a39883', { seed: 3 }).box(p0, 0, Z0 + 3, p1, 11, z1, 3); lit('glazed', '#e6d6b0', 1); g.wall(p1 - 1, Z0 + 0.9, p0 + 1, Z0 + 0.9, 0, 11, 9, 3); g.flood(0.5, 1).mat('ashlar', '#c0b294'); for (let x = p0; x <= p1 + 0.1; x += 3) if (Math.abs(x - X) > 1.6) g.box(x - 0.25, 0, Z0, x + 0.25, 11, Z0 + 3, 3); slab(p0 - 0.5, 11, Z0 - 0.5, p1 + 0.5, 11.8, z1 + 0.5, DK);
      // A stone plinth, a mezzanine line, car decks behind bronze louvres at the sides, and a portal two storeys high.
      g.flood(0).mat('rustic', '#8a7d68', { seed: 6 }).box(p0 - 0.2, 0, Z0 + 2.9, p1 + 0.2, 1.3, z1 + 0.2, 2).flood(0.4, 1).mat('plain', '#e9dcc0').box(p0 - 0.1, 4.9, Z0 + 0.5, X - 4.9, 5.5, Z0 + 1.4, 3, { bottom: true }).box(X + 4.9, 4.9, Z0 + 0.5, p1 + 0.1, 5.5, Z0 + 1.4, 3, { bottom: true }).flood(0);
      for (const s of [0, 1]) for (let f = 0; f < 3; f++) for (let k = 0; k < 4; k++) { const x = s ? p1 : p0, zz = Z0 + 4.2 + k * 5.6, y = 1.9 + f * 3; g.mat(f ? 'ribs' : 'glazed', f ? '#8f7048' : '#d8ccb0', { lit: f ? 0 : 0.9, seed: k }).box(x - (s ? 0.1 : 0.22), y, zz, x + (s ? 0.22 : 0.1), y + 2.4, zz + 4.6, 1.2, { bottom: true }); }
      g.flood(0.5, 1).mat('ashlar', '#efe2c4', { seed: 2 }); for (const s of [-1, 1]) g.box(X + s * 4.2 - 0.7, 0, Z0 - 0.5, X + s * 4.2 + 0.7, 9.6, Z0 + 1.2, 3); g.box(X - 4.9, 8.4, Z0 - 0.5, X + 4.9, 9.9, Z0 + 1.2, 3, { bottom: true }).flood(0).mat('metal', BR);
      for (let k = -3; k <= 3; k++) g.box(X + k - 0.05, k > -2 && k < 2 ? 4.1 : 0, Z0 + 0.55, X + k + 0.05, 8.4, Z0 + 0.8, 2); for (const yy of [4.1, 6.2]) g.box(X - 3.5, yy, Z0 + 0.5, X + 3.5, yy + 0.14, Z0 + 0.82, 2, { bottom: true });
      for (const s of [-1, 1]) hedge(X + s * 7.6 - 0.95, Z0 - 1.75, X + s * 7.6 + 0.95, Z0 - 0.55, 1.1);
      slab(X - 9, 5.4, Z0 - 9, X + 9, 5.9, Z0 + 1, BR, 'metal'); soffit(X - 8.7, Z0 - 8.7, X + 8.7, Z0 + 0.8, 5.38, 0.95); for (const s of [-1, 1]) { slab(X + s * 7.6 - 0.25, 0, Z0 - 7.85, X + s * 7.6 + 0.25, 5.4, Z0 - 7.35, BR, 'metal'); post(X + s * 7.6, Z0 - 7.6, 0.4, 5.4); } door(0, 2.8, 3.6, Z0 + 0.85); solid(p0, Z0 + 0.4, p1, z1, 160, { tag: 'building' });
      // The family's cars under a lit roof, left of the lobby.
      slab(-hx + 2, 3.6, 1, p0 - 1.5, 4.1, 13, DK); soffit(-hx + 2.3, 1.3, p0 - 1.8, 12.7, 3.58, 0.9); for (const [x, z] of [[-hx + 2.4, 1.4], [p0 - 1.9, 1.4], [-hx + 2.4, 12.6], [p0 - 1.9, 12.6], [-20, 12.6]]) { slab(x - 0.17, 0, z - 0.17, x + 0.17, 3.6, z + 0.17, BR, 'metal'); post(x, z, 0.25, 3.6); }
      const planter = (x0, z0, x1, z1, y) => { // a garden floor: hedge round the edge, small crowns, creepers over the side
        g.flood(0).mat('plain', '#5a564e').box(x0, y, z0, x1, y + 0.7, z1, 3, { bottom: true }).mat('roof', HEDGE, { seed: 9 }).box(x0 + 0.2, y + 0.7, z0 + 0.2, x1 - 0.2, y + 1.7, z1 - 0.2, 1.6).mat('plain', '#4a7236', { seed: 11 });
        for (let i = 0; i < 5; i++) for (const s of [0, 1]) { const x = x0 + 1.4 + ((x1 - x0 - 2.8) * (i + R.range(0.1, 0.9) * 0.6)) / 4.6, z = s ? z1 - 1.3 : z0 + 1.3, r = R.range(1.1, 1.8), t = y + R.range(3.0, 3.8); g.lathe(x, z, [[0, t - r * 0.9], [r, t - r * 0.2], [r * 0.8, t + r * 0.5], [0, t + r * 0.8]], 7, 3); }
        g.mat('plain', '#416a30', { seed: 12 }); for (let x = x0 + 0.6; x < x1 - 1.8; x += 2.3) { const l = R.range(1.2, 3.4), w = R.range(0.9, 1.9); g.box(x, y + 0.6 - l, z0 - 0.16, x + w, y + 0.9, z0 + 0.02, 1.2, { back: false, bottom: true }).box(x, y + 0.6 - l * 0.8, z1 - 0.02, x + w, y + 0.9, z1 + 0.16, 1.2, { front: false, bottom: true }); }
      };
      const B = [ // each house: offset x, z, half width, half depth, height, layer, colour, share of lit windows
        [1.5, -1, 12, 11, 15, 'curtain', '#a8bcc0', 0.55], [-4.5, 1.5, 11, 10, 11, 'bronze', '#b98f58', 0.6], [4.5, -2.5, 12.5, 9.5, 18, 'glazed', '#c4d2d0', 0.5], [-2.5, 2.5, 9.5, 11, 12, 'ribbon', '#d9d2c2', 0.6],
        [-5, -2, 12, 9, 17, 'curtain', '#a8bcc0', 0.55], [5, 1, 10.5, 10.5, 10, 'bronze', '#b98f58', 0.65], [1.5, -3.5, 12, 8.5, 16, 'glazed', '#c4d2d0', 0.5], [-3, 0.5, 9, 9, 10, 'curtain', '#b8c6c4', 0.6]];
      let y = 11.8;
      B.forEach(([ox, oz, w, d, ht, layer, col, l], k) => {
        const gap = k % 2 ? 6.4 : 5.2, x0 = cx + ox - w, x1 = cx + ox + w, a = cz + oz - d, b = cz + oz + d, M = k % 2 ? DK : BR; // an open garden floor under each house
        planter(Math.max(x0, cx - 11) + 0.6, Math.max(a, cz - 10.5) + 0.6, Math.min(x1, cx + 11) - 0.6, Math.min(b, cz + 10.5) - 0.6, y); g.flood(0.7, 1).mat('ribs', '#c9b48c').box(cx - 5, y, cz - 4.6, cx + 5, y + gap, cz + 4.6, 3, { top: false });
        for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) slab(cx + sx * 7 - 0.25, y + 0.7, cz + sz * 6.6 - 0.25, cx + sx * 7 + 0.25, y + gap, cz + sz * 6.6 + 0.25, BR, 'metal');
        y += gap; soffit(x0, a, x1, b, y - 0.01, 0.95); g.mat('metal', M).box(x0 - 0.35, y, a - 0.35, x1 + 0.35, y + 0.7, b + 0.35, 3); // Floor by floor: each house mixes tall rooms, set-back terraces, screens and glass under its own slab edges.
        const nf = Math.round((ht - 0.7) / 3.7), fh = (ht - 0.7) / nf, KIND = [[layer, col, 3.4, 0], ['glazed', '#d2dcd8', 4.6, 1.5], ['ribs', '#9a7648', 1.5, 0.25], ['ribbon', '#e2dac8', 4, 0], ['curtain', '#b4c6c8', 2.3, 0.7], ['bronze', '#c09a62', 2.8, 0]];
        for (let f = 0; f < nf; f++) {
          const [fl, fc, bay, inn] = KIND[(k * 2 + f * (k % 3 === 1 ? 5 : 1)) % 6], t = y + 0.7 + f * fh, u = t + fh, ov = [0.2, 0.9, 0.45][(k + f) % 3]; lit(fl, fc, l); g.ring([[x1 - inn, a + inn], [x0 + inn, a + inn], [x0 + inn, b - inn], [x1 - inn, b - inn]], t, u - 0.36, bay, fh - 0.36);
          slab(x0 - ov, u - 0.36, a - ov, x1 + ov, u, b + ov, f % 2 ? '#d8cdb6' : M, f % 2 ? 'plain' : 'metal'); if (inn < 1) continue;
          g.flood(0.3, 1).mat('smooth', '#bcd0d0').box(x0 + 0.1, t, a + 0.1, x1 - 0.1, t + 1, a + 0.18, 2).box(x0 + 0.1, t, b - 0.18, x1 - 0.1, t + 1, b - 0.1, 2).flood(0); for (let q = 0; q < 5; q++) g.mat('roof', HEDGE, { seed: q }).cbox(x0 + 1.6 + ((x1 - x0 - 3.2) * q) / 4, t, a + 0.75, 1.9, 1.3 + (q % 3) * 0.35, 0.8, 1.1);
          for (const px of [x0 + 0.5, x1 - 0.5]) for (const pz of [a + 0.5, b - 0.5]) g.mat('metal', BR).cbox(px, t, pz, 0.3, fh - 0.3, 0.3, 2, { top: false });
        } slab(x0 - 0.35, y + ht, a - 0.35, x1 + 0.35, y + ht + 0.6, b + 0.35, M, 'metal');
        // A lit two-storey loggia on one corner with its own hedge, and fins along the front.
        const s = k % 2 ? -1 : 1, lx = s > 0 ? x1 : x0, l0 = Math.min(lx, lx - s * 5), l1 = Math.max(lx, lx - s * 5), ly = y + ht * 0.42; g.flood(0.85, 1).mat('smooth', '#e8c890').box(l0 - 0.06, ly, a - 0.08, l1 + 0.06, ly + 4.4, a + 3, 3, { back: false }).flood(0).mat('plain', HEDGE).box(l0 - 0.3, ly, a - 0.5, l1 + 0.3, ly + 1, a, 1.4).mat('metal', BR);
        if (k % 2 === 0) for (let x = x0 + 1.7; x < x1 - 0.5; x += 3.4) if (Math.abs(x - lx) > 5.4) g.box(x - 0.09, y + 0.7, a - 0.4, x + 0.09, y + ht, a, 3, { back: false, top: false }); for (const q of [-1, 1]) glow(cx + ox + q * w, y - 1.2, a, 0xffcf90, 5, 0.5); y += ht + 0.6;
      });
      // Crown: a last garden, the mast, and the helipad on its own drum.
      planter(cx - 9, cz - 8, cx + 8, cz + 8, y); g.flood(0.8, 1).mat('ribs', '#c9b48c').box(cx - 4, y, cz - 4, cx + 4, y + 6, cz + 4, 3); y += 6; soffit(cx - 7, cz - 7, cx + 7, cz + 7, y - 0.05, 0.95); g.mat('concrete', '#6c6a68').cyl(cx, cz, 10.5, y, y + 0.8, 28, 8, true).flood(0.9, 1).mat('smooth', '#f0e2b8').lathe(cx, cz, [[10.6, y + 0.3], [10.6, y + 0.62]], 28, 8).flood(0.6, 7).mat('smooth', '#ffffff').lathe(cx, cz, [[8.4, y + 0.84], [7.9, y + 0.84]], 28, 8);
      for (const [a, b, c, d] of [[-2.8, -3.4, -1.9, 3.4], [1.9, -3.4, 2.8, 3.4], [-1.9, -0.45, 1.9, 0.45]]) g.floor(cx + a, cz + b, cx + c, cz + d, y + 0.85, 2); g.flood(0); for (let i = 0; i < 8; i++) glow(cx + Math.sin(i * 0.785) * 10.4, y + 1.1, cz + Math.cos(i * 0.785) * 10.4, i % 2 ? 0x40ff90 : 0xffffff, 1.2, 0.9);
      g.mat('metal', '#cfcac0').cbox(cx + 7.4, y - 6, cz + 9, 0.5, 13, 0.5, 2); { const [a, b] = W(cx + 7.4, cz + 9); out.beacons.push({ x: a, y: y + 7.4, z: b }); } out.towerTop = y + 0.8;
    }
  };

  for (const e of map.ESTATES) { // the plots, the aprons before the gates, and the lane round Kadamba, before anything else is laid out
    const h = (e.heading * Math.PI) / 180, C = Math.cos(h), S = Math.sin(h), keep = (x, z, a, b, ref) => F.claim(e.x + x * C - z * S, e.z + x * S + z * C, a, b, h, ref);
    keep(0, 0, e.hx, e.hz, 'estate'); keep(e.gx, -e.hz - 6, 8, 6, 'gate'); if (e.id === 'mansion_1') { keep(-e.hx - 6, -2, 6, e.hz + 6, 'lane'); keep(0, e.hz + 3, e.hx, 3, 'lane'); }
  }
  for (const e of map.ESTATES) {
    if (e.style === 'tower') { estate(e, geo, true); continue; }
    const g = new Geo(); estate(e, g, true); coarse(g, out.farGeo(e.x, e.z)); out.later(e.x, e.z, (near) => estate(e, near, false));
  }
  const est = Math.round(performance.now() - T0); G.world.hillTown = buildTown(G, F, out); G.world.hillTown.est = est; // counts, for the harness

  // ---------- the road up: a parapet on the bay side, a stone bank on the other ----------
  const r = roadnet.road('wk1');
  for (const side of [-1, 1]) {
    const line = roadnet.offsetLine(r, side * (r.half + (side < 0 ? r.footL : r.footR) + 0.5), r.sA + 60, r.sB - 2, 5), bay = side < 0, H = bay ? 0.85 : 1.7;
    for (let i = 0; i + 1 < line.length; i++) {
      const a = line[i], b = line[i + 1], x = (a.x + b.x) / 2, z = (a.z + b.z) / 2, l = Math.hypot(b.x - a.x, b.z - a.z) / 2 + 0.05, h = Math.atan2(b.x - a.x, -(b.z - a.z)); if (x > -770 || !map.isLand(x, z)) continue;
      geo.at(x, 0.1, z, h).flood(0).mat('rustic', bay ? '#9b8f7a' : '#7d7362', { seed: 4 }).box(-0.25, -0.8, -l, 0.25, H, l, 2.4).mat('plain', '#d8ccb2').box(-0.33, H, -l, 0.33, H + 0.12, l, 3); colliders.addBox(x, z, 0.28, l, h, { y1: H + 0.1, tag: 'parapet', low: bay });
    }
  }

  // ---------- old trees over everything else; the brow above Chowpatty stays open for the view ----------
  const zone = map.ZONES.find((q) => q.id === 'malabar_hill'), R = G.rng.stream('hill-trees');
  const inLot = (x, z, m) => map.ESTATES.some((e) => { const h = (e.heading * Math.PI) / 180, dx = x - e.x, dz = z - e.z; return Math.abs(dx * Math.cos(h) + dz * Math.sin(h)) < e.hx + m && Math.abs(-dx * Math.sin(h) + dz * Math.cos(h)) < e.hz + m; });
  for (let i = 0; i < 520; i++) {
    const x = R.range(-1322, -800), z = R.range(-1100, -735), u = R.next(), s = R.range(0.75, 1.15);
    if (!map.pointInPoly(x, z, zone.poly) || inLot(x, z, 1.6) || F.outerDist(x, z) < 2.2 || map.hillY(x, z) < 2 || (x > -1000 && z > -975 && u < 0.5) || F.overlaps(x, z, 1.2, 1.2, 0, 0)) continue;
    out.yardTrees.push([x, z, s, u < 0.45 ? 'rain' : u < 0.75 ? 'neem' : 'palm']);
  }
  // The bank above the shore is thick with scrub: part of the hill's own mesh, so the slope reads green from across the bay.
  const greens = ['#3f5f2b', '#4b6f33', '#36532a', '#445f2e'];
  for (let i = 0, n = 0; i < 9000 && n < 430; i++) {
    const x = R.range(-1328, -840), z = R.range(-1052, -731); if (F.outerDist(x, z) < 6) continue; const y = map.hillY(x, z), top = map.hillY(x, -1021); if (y < 0.8 || y > top - 0.5 || z < -1052 || !map.pointInPoly(x, z, zone.poly) || inLot(x, z, 4) || F.outerDist(x, z) < 6) continue;
    const r = R.range(2.4, 4.6), h = r * R.range(0.75, 1.1), t = R.range(0, 6); n++;
    geo.at(x, -0.8, z, t).flood(0).mat('plain', R.pick(greens), { seed: i & 63 }).lathe(0, 0, [[r * 0.9, 0], [r, h * 0.45], [r * 0.62, h * 0.88], [0, h]], 7, 3);
  }
  G.world.hillTown.all = Math.round(performance.now() - T0); return cars;
}

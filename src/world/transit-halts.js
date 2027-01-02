// The two stations of the Western line down in the cutting: a deck at street level over the
// tracks, stairs to both island platforms, roofs, lamps. All lengths are metres along the line.
// `stop` is how far the train has run when it stands here ('end' = as far as it goes).
import { bank } from './field.js';

export const HALTS = { western: [
  { id: 'marinelines', name: 'Marine Lines', local: 'मरीन लाईन्स', deck: 546, from: 552, plat: 561, to: 762, stop: 552 },
  { id: 'charniroad', name: 'Charni Road', local: 'चर्नी रोड', deck: 834, from: 840, plat: 849, to: 966, stop: 'end' },
] };
export const DECK = 6, ISLANDS = [-4.6, 4.6], WIDE = 0.98;
const TOP = 0.12, RAMP = 5;

// A point on a line by length.
export function along(r, s) {
  const P = r.pts; let i = 0, l = 0;
  for (; i < P.length - 1; i++) { l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); if (s <= l || i === P.length - 2) break; s -= l; }
  const a = P[i], b = P[i + 1], t = Math.min(1, s / l);
  return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, y: a[2] + (b[2] - a[2]) * t, h: Math.atan2(b[0] - a[0], -(b[1] - a[1])) };
}
export const onDeck = (r, s) => (HALTS[r.id] || []).some((q) => q.deck === s);

export function buildHalts(G, chunkGeo, out, r) {
  const C = G.world.colliders;
  for (const q of HALTS[r.id] || []) {
    const half = r.half, B = half + bank(-6) + 1.4, put = (p, x, z, hx, hz, o) => C.addBox(p.x + Math.cos(p.h) * x - Math.sin(p.h) * z, p.z + Math.sin(p.h) * x + Math.cos(p.h) * z, hx, hz, p.h, o);
    // The deck: rails on both edges, open where the stairs go down and at the two street ends.
    const d = along(r, q.deck + DECK / 2), g = chunkGeo(d.x, d.z).at(d.x, 0, d.z, d.h).flood(0);
    g.mat('concrete', '#b3ab9a').box(-B, -0.4, -DECK / 2, B, TOP, DECK / 2, 3, { bottom: true });
    const rail = (x0, x1, z, y = TOP) => {
      g.mat('metal', '#2f6a78').box(x0, y + 1.0, z - 0.04, x1, y + 1.08, z + 0.04, 2, { bottom: true }).box(x0, y + 0.5, z - 0.03, x1, y + 0.55, z + 0.03, 2, { bottom: true });
      const n = Math.max(1, Math.round((x1 - x0) / 1.4)); for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; g.box(x - 0.04, y, z - 0.04, x + 0.04, y + 1.08, z + 0.04, 2); }
      put(d, (x0 + x1) / 2, z, (x1 - x0) / 2, 0.1, { y0: -0.6, y1: TOP + 1.1, tag: 'railing', low: true });
    };
    const e = -DECK / 2 + 0.1; rail(-B, B, -e); rail(-B, -4.6 - WIDE, e); rail(-4.6 + WIDE, 4.6 - WIDE, e); rail(4.6 + WIDE, B, e);
    for (const s of [-1, 1]) { // a name frame over each street end
      const x = s * (B - 1.2); g.mat('plain', '#1c4f8c'); for (const z of [-2.7, 2.7]) g.box(x - 0.12, TOP, z - 0.12, x + 0.12, 3.6, z + 0.12, 2); g.box(x - 0.14, 3.5, -2.9, x + 0.14, 3.62, 2.9, 2, { bottom: true });
    }
    put(d, 0, -DECK / 2 + 0.2, half, 0.3, { y0: -8, y1: -0.7, tag: 'railwall' });
    // Stairs.
    const m = along(r, (q.from + q.plat) / 2), L = q.plat - q.from, low = m.y + 0.13 + 0.92, n = 18;
    for (const c of ISLANDS) {
      const h = chunkGeo(m.x, m.z).at(m.x, 0, m.z, m.h).flood(0.1, 1);
      for (let i = 0; i < n; i++) {
        const y = TOP + (low - TOP) * ((i + 1) / n), z = L / 2 - (i * L) / n;
        h.mat('concrete', i % 2 ? '#a8a192' : '#9d9687').box(c - WIDE, m.y, z - L / n, c + WIDE, y, z, 2); h.mat('plain', '#c9a227').floor(c - WIDE, z - L / n, c + WIDE, z - L / n + 0.05, y + 0.006);
      }
      for (const s of [-1, 1]) {
        const x = c + s * WIDE; put(m, x, 0, 0.08, L / 2, { y0: -7, y1: 1.1, tag: 'railing' }); h.mat('metal', '#2f6a78');
        for (let i = 0; i <= 6; i++) {
          const y = TOP + (low - TOP) * (i / 6), z = L / 2 - (L * i) / 6, y1 = y + (low - TOP) / 6, z1 = z - L / 6; h.box(x - 0.03, y, z - 0.03, x + 0.03, y + 1.0, z + 0.03, 2); if (i === 6) break;
          h.quad([x, y + 0.92, z], [x, y1 + 0.92, z1], [x, y1 + 1.02, z1], [x, y + 1.02, z]); h.quad([x, y1 + 0.92, z1], [x, y + 0.92, z], [x, y + 1.02, z], [x, y1 + 1.02, z1]);
        }
      }
    }
    // Platforms under a gull-wing roof; the far end ramps down to the ballast.
    for (let s = q.plat; s < q.to; s += 6) {
      const l = Math.min(6, q.to - s), p = along(r, s + l / 2), y0 = p.y + 0.13, T = y0 + 0.92, z = l / 2 + 0.06, k = Math.round((s - q.plat) / 6), last = q.to - s < 6.1;
      const f = chunkGeo(p.x, p.z).at(p.x, 0, p.z, p.h).flood(0.12, 1);
      for (const c of ISLANDS) {
        f.mat('concrete', '#a29b8c');
        if (last) { f.box(c - WIDE, y0, z - 1, c + WIDE, T, z, 3, { front: false }).quad([c - WIDE, y0, -z], [c + WIDE, y0, -z], [c + WIDE, T, z - 1], [c - WIDE, T, z - 1]); f.quad([c - WIDE, T, z - 1], [c + WIDE, T, z - 1], [c + WIDE, y0, -z], [c - WIDE, y0, -z]); continue; }
        f.box(c - WIDE, y0, -z, c + WIDE, T, z, 3, { front: false, back: false });
        f.mat('plain', '#c9a227').floor(c - WIDE, -z, c - WIDE + 0.2, z, T + 0.005); f.floor(c + WIDE - 0.2, -z, c + WIDE, z, T + 0.005);
        if (k % 2) f.mat('metal', '#2f6a78').box(c - 0.1, T, -0.1, c + 0.1, T + 3.4, 0.1, 2);
        if (k % 4 === 2) { f.mat('smooth', '#2f5a4a').box(c - 0.2, T + 0.42, -0.9, c + 0.2, T + 0.48, 0.9, 2, { bottom: true }); f.mat('plain', '#4a4a48').box(c - 0.15, T, -0.7, c + 0.15, T + 0.42, -0.6, 2).box(c - 0.15, T, 0.6, c + 0.15, T + 0.42, 0.7, 2); }
        f.mat('metal', '#a9b1b2');
        for (const v of [-1, 1]) { const x = c + v * 1.5, P = [[c, T + 3.4, z], [x, T + 3.7, z], [x, T + 3.7, -z], [c, T + 3.4, -z]], U = P.map(([i, j, w]) => [i, j - 0.05, w]); if (v > 0) { f.quad(...P); f.quad(...U.reverse()); } else { f.quad(...P.reverse()); f.quad(...U); } }
        f.mat('panel', '#e8f2ff', { lit: 1 }).box(c - 0.08, T + 3.22, -1.0, c + 0.08, T + 3.3, 1.0, 1, { top: false, bottom: true });
      }
      for (const v of [-1, 1]) put(p, v * (half - 0.1), 0, 0.3, z, { y0: -8, y1: -1.2, tag: 'railwall' });
    }
    const end = along(r, q.to + 1); put(end, 0, 0, half, 0.3, { y0: -8, y1: -1.5, tag: 'railwall' });
    // What feet stand on down there. The street's own ground lies level across the cutting.
    const segs = []; let acc = 0;
    for (let i = 1; i < r.pts.length; i++) { const [ax, az, ay] = r.pts[i - 1], [bx, bz, by] = r.pts[i], l = Math.hypot(bx - ax, bz - az); if (acc + l > q.from && acc < q.to + 2) segs.push({ ax, az, ay, by, ux: (bx - ax) / l, uz: (bz - az) / l, l, acc }); acc += l; }
    const c0 = along(r, (q.from + q.to) / 2), R2 = ((q.to - q.from) / 2 + 16) ** 2;
    out.platforms.push((x, z) => {
      if ((x - c0.x) ** 2 + (z - c0.z) ** 2 > R2) return null;
      let best = null, bo = 1e9;
      for (const w of segs) { const t = Math.max(0, Math.min(w.l, (x - w.ax) * w.ux + (z - w.az) * w.uz)), dx = x - w.ax - w.ux * t, dz = z - w.az - w.uz * t, o = Math.hypot(dx, dz); if (o < bo) { bo = o; best = { s: w.acc + t, o: -dx * w.uz + dz * w.ux, y: w.ay + (w.by - w.ay) * (t / w.l) }; } }
      if (!best || best.s < q.from || best.s > q.to + 1 || bo > half) return null;
      const bed = best.y + 0.13, T = bed + 0.92;
      for (const c of ISLANDS) if (Math.abs(best.o - c) < WIDE + 0.04) return best.s < q.plat ? TOP + (T - TOP) * ((best.s - q.from) / (q.plat - q.from)) : bed + 0.92 * Math.min(1, Math.max(0, q.to - best.s) / RAMP);
      return bed;
    });
  }
}

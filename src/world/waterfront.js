// Jetties at Apollo Bunder and Chowpatty: planned before the sea walls so the walls leave a gap,
// built into the merged city geometry, and walkable. Each has one boat mooring at its end.
import { beachY } from './ground.js';

const HW = 1.25; // half width of a deck
const TOP = 0.15;

// Finds the water's edge from each start point and lays a jetty straight out from it.
export function planJetties(G) {
  const { map } = G.world, J = [];
  const add = (x, z, deg, beach, reach, side) => {
    const h = (deg * Math.PI) / 180, fx = Math.sin(h), fz = -Math.cos(h); let s = 0;
    while (s < 90 && map.isLand(x + fx * s, z + fz * s)) s += 0.25;
    if (s >= 90) return;
    let wet = s; if (beach) while (wet < s + 40 && beachY(G, x + fx * wet, z + fz * wet) > -0.72) wet += 0.5;
    const from = s - (beach ? 1 : 1.6), to = wet + reach, cx = Math.cos(h), cz = Math.sin(h), b = to - 3.2;
    J.push({ x: x + fx * from, z: z + fz * from, h, fx, fz, cx, cz, len: to - from, wet: wet - from, beach,
      mooring: { x: x + fx * b + cx * side * 3.7, z: z + fz * b + cz * side * 3.7, heading: h, shoreX: x + fx * b + cx * side * (HW - 0.45), shoreZ: z + fz * b + cz * side * (HW - 0.45) } });
  };
  for (const z of [489, 507, 556, 572]) add(188, z, 92, false, 11, z < 520 ? -1 : 1);
  add(-706, -846, 222, true, 11, 1); add(-752, -888, 222, true, 11, 1);
  const inside = (x, z, pad = 0) => { for (const j of J) { const dx = x - j.x, dz = z - j.z, f = dx * j.fx + dz * j.fz, s = dx * j.cx + dz * j.cz; if (f > -pad && f < j.len + pad && Math.abs(s) < HW + pad) return j; } return null; };
  // The parts of a wall segment (centre, heading, half length) that no jetty passes through.
  const spans = (x, z, h, l, pad = 0.12) => {
    const n = Math.max(1, Math.ceil((l * 2) / 0.3)), out = []; let a = null;
    for (let i = 0; i <= n; i++) { const t = -l + (2 * l * i) / n, free = i < n && !inside(x - Math.sin(h) * (t + l / n), z + Math.cos(h) * (t + l / n), pad); if (free && a === null) a = t; if (!free && a !== null) { out.push([a, t]); a = null; } }
    return out;
  };
  return { list: J, inside, spans, top: TOP };
}

export function buildJetties(G, geoAt, jets, out) {
  const { colliders, spawnPoints } = G.world;
  spawnPoints.moorings = [];
  for (const j of jets.list) {
    const g = geoAt(j.x, j.z); g.at(j.x, 0, j.z, j.h).flood(0); // local −Z runs out to sea
    const L = j.len, w = HW;
    if (j.beach) for (let s = 0; s < L; s += 0.34) g.mat('plain', Math.round(s / 0.34) % 3 ? '#8a7356' : '#75603f', { seed: 3 }).box(-w, TOP - 0.09, -s - 0.31, w, TOP, -s, 2, { bottom: false });
    else { g.mat('ashlar', '#a49a86', { seed: 5 }).box(-w, -3, -L, w, TOP, 0, 3, { back: false, top: false }); g.mat('concrete', '#b3a994').floor(-w, -L, w, 0, TOP, 2.4); for (let k = 0; k < 4; k++) g.mat('ashlar', '#938972').box((k % 2 ? 1 : 0) * 0 + (j.mooring && 1) * w, -3, -L + 2 + k * 0.9, w + 0.5, TOP - 0.18 - k * 0.2, -L + 2.9 + k * 0.9, 2); }
    for (let s = j.beach ? 2 : 3; s < L; s += 3) for (const e of [-1, 1]) { // piles, bollards and tyre fenders
      g.mat('plain', j.beach ? '#4c3b28' : '#3a3a38').prism(e * (w + 0.08), -s, 0.14, -3.2, j.beach ? 0.95 : 0.55, 6, 1); if (!j.beach) g.mat('plain', '#17181a').box(e > 0 ? w : -w - 0.18, -0.55, -s - 1.3, e > 0 ? w + 0.18 : -w, 0.02, -s - 0.75, 1);
    }
    if (j.beach) for (const e of [-1, 1]) g.mat('plain', '#6e5a3e').box(e * (w + 0.08) - 0.05, 0.78, -L, e * (w + 0.08) + 0.05, 0.88, -2, 2, { bottom: true });
    g.mat('metal', '#4a5052').box(-0.06, TOP, -L + 0.3, 0.06, 3.1, -L + 0.42, 2); g.mat('panel', '#ffdca4', { lit: 1 }).cbox(0, 3.1, -L + 0.36, 0.3, 0.3, 0.3, 1, { bottom: true });
    const lx = j.x + j.fx * (L - 0.36), lz = j.z + j.fz * (L - 0.36); out.jettyLamps.push({ x: lx, z: lz });
    // Keep walkers on the deck once it is over water.
    const a = Math.max(0.5, j.beach ? j.wet - 1 : 1.6), m = (a + L) / 2;
    for (const e of [-1, 1]) colliders.addBox(j.x + j.fx * m + j.cx * e * (w + 0.1), j.z + j.fz * m + j.cz * e * (w + 0.1), 0.1, (L - a) / 2, j.h, { y0: -4, y1: 1.1, tag: 'jetty', low: true });
    colliders.addBox(j.x + j.fx * (L + 0.1), j.z + j.fz * (L + 0.1), w + 0.2, 0.1, j.h, { y0: -4, y1: 1.1, tag: 'jetty', low: true });
    spawnPoints.moorings.push(j.mooring);
  }
}

// Broken tarmac on the poorer back streets: where each pothole is, and how deep the road is at a
// point. Drawn inside the road's own mesh and shader (ground.js, materials.js), so they cost no
// draw call. Never on Marine Drive, the Fort's showpiece roads, the Causeway, round the Gateway
// or on Malabar Hill. Owner: WEATHER.

// road id -> mean metres between potholes
export const POTHOLE_STREETS = {
  lt1: 11, // Lokmanya Tilak Marg, behind Crawford Market
  hs1: 12, // Hazarimal Somani Marg, the CST side street along Azad Maidan
  wh2: 13, wh3: 11, // Walchand Hirachand Marg, GPO to the dock gate
  bp1: 10, // Ballard Pier Road, along the dock wall
  rk1: 12, // R. Kamani Marg, the lane behind it
  wd1: 14, wd2: 9, // Wodehouse Road and Colaba Market Road
  ab1: 11, // Arthur Bunder Road
};
export const PATCH = 2.0; // broken ground reaches this many hole radii out
const CELL = 4, key = (i, j) => (i + 2048) * 4096 + j + 2048;

export function createPotholes(G) {
  const net = G.world.roadnet, R = G.rng.stream('potholes'), list = [], grid = new Map();
  const put = (r, s, o) => {
    const p = net.offsetPoint(r, s, o), rad = R.range(0.34, 0.82), h = { x: p.x, z: p.z, r: rad, depth: 0.05 + 0.075 * R.next() * (rad / 0.5), road: r.id };
    for (const q of list) if (Math.hypot(q.x - h.x, q.z - h.z) < (q.r + h.r) * PATCH) return;
    list.push(h);
    for (let i = Math.floor((h.x - rad) / CELL); i <= Math.floor((h.x + rad) / CELL); i++) {
      for (let j = Math.floor((h.z - rad) / CELL); j <= Math.floor((h.z + rad) / CELL); j++) { const k = key(i, j); if (grid.has(k)) grid.get(k).push(h); else grid.set(k, [h]); }
    }
  };
  for (const [id, gap] of Object.entries(POTHOLE_STREETS)) {
    const r = net.road(id); if (!r) continue;
    const w = r.half - 1.0;
    for (let s = r.sA + 9; s < r.sB - 9; s += gap * R.range(0.35, 1.05)) {
      const o = R.range(-w, w); put(r, s, o);
      if (R.chance(0.4)) put(r, s + R.range(0.9, 2.4), Math.max(-w, Math.min(w, o + R.range(-1.4, 1.4)))); // they come in twos and threes
    }
  }
  // Depth of the hole at a point, 0 on sound road.
  const at = (x, z) => {
    const c = grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))); if (!c) return 0;
    for (let i = 0; i < c.length; i++) { const h = c[i], dx = x - h.x, dz = z - h.z; if (dx * dx + dz * dz < h.r * h.r) return h.depth; }
    return 0;
  };
  return { list, at };
}

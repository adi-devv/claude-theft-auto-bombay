// Waterlogging: a fixed set of low spots that fill during a severe storm and drain over some
// minutes. The level (G.weather.flood, 0..1) is kept by core/state.js; here are the places, the
// shape of the water, and one mesh per spot drawn with the road's own material (aRb.z = 6 tells
// the shader it is standing water). Streets are flat, so the sheet is very slightly domed: full
// depth over the middle, down through the tarmac at the rim. Owner: WEATHER.
import * as THREE from 'three';

// road, metres along it, deepest water (m), half length along the road, half width across
const SPOTS = [
  { id: 'churchgate', name: 'Churchgate subway', road: 'mk2', s: 48, depth: 0.42, l: 27, w: 13 },
  { id: 'cst', name: 'CST subway, D. N. Road', road: 'dn3', s: 62, depth: 0.45, l: 25, w: 13 },
  { id: 'crawford', name: 'Lokmanya Tilak Marg, behind Crawford Market', road: 'lt1', s: 78, depth: 0.50, l: 30, w: 13 },
  { id: 'ballard', name: 'Ballard Pier Road, dock wall', road: 'bp1', s: 92, depth: 0.48, l: 30, w: 13 },
  { id: 'kamani', name: 'R. Kamani Marg', road: 'rk1', s: 130, depth: 0.38, l: 24, w: 8 },
  { id: 'colaba', name: 'Colaba Market Road', road: 'wd2', s: 66, depth: 0.50, l: 30, w: 9 },
  { id: 'azad', name: 'Azad Maidan edge', road: 'hs1', s: 96, depth: 0.36, l: 25, w: 12 },
  { id: 'marinelines', name: 'Maharshi Karve Road, Marine Lines', road: 'mk3', s: 72, depth: 0.40, l: 26, w: 12 },
];
const RIM = 0.02, VIEW = 260, AROUND = 40, RINGS = 9;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// 1 over the middle, 0 at the shore, which wanders in and out. u along the road, v across.
const shape = (q, u, v) => {
  const a = Math.atan2(v / q.w, u / q.l), e = Math.hypot(u / q.l, v / q.w);
  return 1 - smooth(0.28, 1, e * (1 + 0.10 * Math.sin(a * 3 + q.ph) + 0.06 * Math.sin(a * 7 + q.ph * 2)));
};

function sheet(q) {
  const pos = [], nor = [], ra = [], rb = [], idx = [];
  const add = (u, v) => { pos.push(q.x + q.n * u + q.c * v, shape(q, u, v), q.z - q.c * u + q.n * v); nor.push(0, 1, 0); ra.push(v, -100, -100, 1); rb.push(0, 0, 6, 6); };
  add(0, 0);
  for (let k = 1; k <= RINGS; k++) for (let i = 0; i < AROUND; i++) { const a = (i / AROUND) * Math.PI * 2, t = 1.2 * (k / RINGS) ** 0.9; add(Math.cos(a) * t * q.l, Math.sin(a) * t * q.w); }
  const at = (k, i) => 1 + (k - 1) * AROUND + (i % AROUND);
  const tri = (a, b, c) => idx.push(a, c, b); // (along, across) turns the other way from (x, z): this order faces up
  for (let i = 0; i < AROUND; i++) {
    tri(0, at(1, i), at(1, i + 1));
    for (let k = 1; k < RINGS; k++) { tri(at(k, i), at(k + 1, i), at(k + 1, i + 1)); tri(at(k, i), at(k + 1, i + 1), at(k, i + 1)); }
  }
  const g = new THREE.BufferGeometry(), f = (arr, n) => new THREE.Float32BufferAttribute(arr, n);
  g.setAttribute('position', f(pos, 3)); g.setAttribute('normal', f(nor, 3)); g.setAttribute('aRa', f(ra, 4)); g.setAttribute('aRb', f(rb, 4)); g.setIndex(idx); g.computeBoundingSphere();
  return g;
}

export function createFlood(G, group, material) {
  const net = G.world.roadnet, W = G.weather, spots = [];
  for (const d of SPOTS) {
    const p = net.sample(net.road(d.road), d.s), q = { ...d, x: p.x, z: p.z, c: Math.cos(p.heading), n: Math.sin(p.heading), ph: p.x * 0.37 + p.z * 0.11, r: Math.max(d.l, d.w) * 1.2, mesh: null };
    const m = new THREE.Mesh(sheet(q), material); m.name = 'flood'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.visible = false; group.add(m);
    q.mesh = m; spots.push(q);
  }

  // Metres of standing water over the ground at a point; 0 when dry. Costs nothing in dry weather.
  function depth(x, z) {
    const level = W.flood; if (!(level > 0)) return 0;
    for (let i = 0; i < spots.length; i++) {
      const q = spots[i], dx = x - q.x, dz = z - q.z; if (dx * dx + dz * dz > q.r * q.r) continue;
      const y = shape(q, dx * q.n - dz * q.c, dx * q.c + dz * q.n) * q.depth * level - RIM;
      return y <= 0 ? 0 : Math.max(0, y - G.world.groundY(x, z));
    }
    return 0;
  }
  G.world.floodSpots = spots; G.world.floodDepth = depth;
  return {
    depth, spots,
    frame() {
      const lv = W.flood, p = G.camera.position;
      for (let i = 0; i < spots.length; i++) {
        const q = spots[i], m = q.mesh, h = q.depth * lv, on = h > RIM && (p.x - q.x) ** 2 + (p.z - q.z) ** 2 < VIEW * VIEW;
        m.visible = on; if (!on) continue;
        const e = m.matrix.elements; if (e[5] !== h) { e[5] = h; e[13] = -RIM; m.matrixWorldNeedsUpdate = true; }
      }
    },
  };
}

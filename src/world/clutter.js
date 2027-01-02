// What a local would miss if it were not there: hawkers' spill, cartons, junction boxes, cables and
// sleeping dogs on the busy footpaths; the food stalls, boats and sellers on Chowpatty; the station
// yard in front of CST; the landing at Cuffe Parade. Every kind is one instanced pool, culled by
// distance by props.js, with its shadow left out. Small things are breakable: they never stop a car.
import { PG } from './pg.js';
import { LANDING } from './shore.js';

const GOODS = ['#c0342a', '#e0a21c', '#2c6a8a', '#e8e0d0', '#3a7a4a', '#b04a7a', '#d8782c', '#24304a'];
const two = (g, a, b, c, d) => g.quad(a, b, c, d).quad(b, a, d, c);

export const CLUTTER = {
  spill() { // a blue sheet on the paving, goods in rows, a crate and a stool behind
    const g = new PG(); g.mat('#2a5a96', 0.8).box(-1.0, 0, -0.55, 1.0, 0.03, 0.4);
    for (let i = 0; i < 14; i++) { const x = -0.92 + (i % 7) * 0.27, z = i < 7 ? -0.48 : -0.16; g.mat(GOODS[(i * 5 + 1) % 8], 0.7).box(x, 0.03, z, x + 0.2, 0.08 + ((i * 7) % 5) * 0.035, z + 0.24); }
    g.mat('#8a6a42', 0.9).box(-0.95, 0, 0.42, -0.4, 0.34, 0.74); g.mat('#a07e50', 0.9).box(-0.3, 0, 0.45, 0.15, 0.26, 0.75); g.mat('#b3261c', 0.5).box(0.45, 0.02, 0.44, 0.78, 0.4, 0.74); return g.build();
  },
  junk() { // cartons, a gunny sack, a blue drum, a bucket and a broom against the wall
    const g = new PG(); g.mat('#a5824f', 0.95).box(-0.75, 0, -0.2, -0.2, 0.42, 0.25).box(-0.68, 0.42, -0.14, -0.28, 0.75, 0.2); g.mat('#8b6a3e', 0.95).box(-0.16, 0, -0.1, 0.2, 0.3, 0.25); g.mat('#d8ceb4', 0.8).box(-0.5, 0.01, -0.205, -0.44, 0.42, 0.255);
    g.mat('#1f4f8a', 0.5).tube([0.48, 0, 0.02], [0.48, 0.78, 0.02], 0.22, 0.22, 8).tube([0.48, 0.78, 0.02], [0.48, 0.79, 0.02], 0.22, 0.01, 8); g.mat('#b89c6a', 0.95).tube([0.0, 0, -0.42], [0.0, 0.34, -0.38], 0.2, 0.17, 7).tube([0.0, 0.34, -0.38], [0, 0.44, -0.36], 0.17, 0.04, 7); g.mat('#a31d14', 0.5).tube([0.34, 0, -0.38], [0.34, 0.26, -0.38], 0.1, 0.14, 7); g.mat('#c9a860', 0.9).tube([0.74, 0, -0.05], [0.66, 1.1, 0.24], 0.05, 0.012, 4); return g.build();
  },
  jbox() { // telephone and cable box, papered with film posters and tuition handbills
    const g = new PG(); g.mat('#8f897c', 0.95).box(-0.48, 0, -0.22, 0.48, 0.16, 0.22); g.mat('#6c7d74', 0.55, 0.25).box(-0.42, 0.16, -0.17, 0.42, 1.34, 0.17); g.mat('#7c8d85', 0.5, 0.25).box(-0.46, 1.34, -0.21, 0.46, 1.4, 0.21); g.mat('#4a4f4d', 0.6, 0.4).tube([0.3, 1.4, 0.1], [0.3, 3.1, 0.14], 0.035, 0.035, 5);
    for (const [x, y, w, h, c, b] of [[-0.38, 0.62, 0.36, 0.52, '#d8b02c', '#a31d14'], [0.0, 0.7, 0.36, 0.5, '#c7452c', '#f0e6cc'], [-0.3, 0.24, 0.3, 0.34, '#e6e0d0', '#24507c'], [0.06, 0.26, 0.3, 0.38, '#3a7a8a', '#f2d24a']]) { g.mat(c, 0.85).quad([x + w, y, -0.176], [x, y, -0.176], [x, y + h, -0.176], [x + w, y + h, -0.176]); g.mat(b, 0.85).quad([x + w - 0.04, y + 0.05, -0.18], [x + 0.04, y + 0.05, -0.18], [x + 0.04, y + h * 0.34, -0.18], [x + w - 0.04, y + h * 0.34, -0.18]); }
    for (const s of [-1, 1]) { const x = s * 0.426; g.mat(s > 0 ? '#c98a2c' : '#d9d2c0', 0.85); two(g, [x, 0.5, -0.12], [x, 0.5, 0.13], [x, 1.1, 0.13], [x, 1.1, -0.12]); } return g.build();
  },
  dog() { // a street dog asleep on its side
    const g = new PG(); g.mat('#a97a46', 0.95).tube([-0.3, 0.11, 0], [0.02, 0.12, 0.02], 0.1, 0.125, 7).tube([0.02, 0.12, 0.02], [0.3, 0.11, -0.03], 0.125, 0.085, 7).tube([0.3, 0.11, -0.03], [0.44, 0.08, -0.12], 0.07, 0.075, 6).tube([0.44, 0.08, -0.12], [0.56, 0.05, -0.2], 0.07, 0.03, 6).tube([-0.3, 0.1, 0], [-0.44, 0.05, -0.05], 0.1, 0.03, 6).tube([-0.42, 0.05, -0.04], [-0.56, 0.02, -0.26], 0.025, 0.012, 4);
    for (const [x, z] of [[-0.24, -0.1], [-0.16, -0.12], [0.2, -0.12], [0.27, -0.13]]) g.tube([x, 0.05, z], [x + 0.04, 0.025, z - 0.28], 0.032, 0.02, 4); g.mat('#6e4a28', 0.95); two(g, [0.38, 0.15, -0.1], [0.46, 0.14, -0.14], [0.4, 0.2, -0.16], [0.4, 0.2, -0.16]); return g.build();
  },
  cable() { // telephone and cable-TV lines over a street; unit half-width on x
    const g = new PG(); g.mat('#161618', 0.8); for (const [z, d, y] of [[0, 0.55, 0], [0.12, 0.8, 0.05], [0.3, 0.45, 0.3], [0.22, 1.05, 0.2], [-0.15, 0.65, 0.4]]) for (let i = 0; i < 6; i++) { const a = -1 + i / 3, b = a + 1 / 3, p = y - d * (1 - a * a), q = y - d * (1 - b * b), e = 0.016; two(g, [a, p - e, z], [b, q - e, z], [b, q + e, z], [a, p + e, z]); }
    return g.build();
  },
  bhel() { // beach food stall: counter, heaped brass and glass, striped canvas, strings of bulbs. Front to −Z
    const g = new PG(); g.mat('#d9d4c4', 0.75).box(-1.35, 0, -0.5, 1.35, 0.9, 0.3); g.mat('#b8261a', 0.7).box(-1.36, 0.12, -0.51, 1.36, 0.5, -0.49); g.mat('#c9ccce', 0.3, 0.8).box(-1.42, 0.9, -0.6, 1.42, 0.95, 0.38); g.mat('#54412c', 0.85); for (const x of [-1.4, 1.4]) for (const z of [-0.85, 1.35]) g.box(x - 0.035, 0, z - 0.035, x + 0.035, 2.3, z + 0.035);
    for (let j = 0; j < 8; j++) { const a = -1.65 + j * 0.4125, b = a + 0.4125; g.mat(j % 2 ? '#efe8d6' : '#d0392c', 0.85); two(g, [b, 2.12, -1.3], [a, 2.12, -1.3], [a, 2.66, 0.2], [b, 2.66, 0.2]); two(g, [a, 2.14, 1.6], [b, 2.14, 1.6], [b, 2.66, 0.2], [a, 2.66, 0.2]); two(g, [b, 1.92, -1.31], [a, 1.92, -1.31], [a, 2.12, -1.3], [b, 2.12, -1.3]); }
    [['#d98a1c', 0.26], ['#c9a24a', 0.3], ['#5f8a2a', 0.18], ['#b5371d', 0.2], ['#e8dcb8', 0.28]].forEach(([c, h], i) => g.mat(c, 0.85).tube([-1.1 + i * 0.52, 0.95, -0.2], [-1.1 + i * 0.52, 0.95 + h, -0.2], 0.22, 0.03, 7)); g.mat('#b8862c', 0.3, 0.8).tube([1.1, 0.95, 0.1], [1.1, 1.32, 0.1], 0.17, 0.12, 8); g.mat('#2f6fa8', 0.85).box(-1.35, 0.95, 1.3, 1.35, 1.9, 1.34);
    g.mat('#fff0c8', 0.4, 0, 0.75, 1); for (let i = 0; i < 5; i++) g.box(-1.2 + i * 0.58, 1.96, -0.9, -1.12 + i * 0.58, 2.05, -0.82); g.mat('#b3261c', 0.5); for (const x of [-0.8, 0.5]) g.box(x, 0.4, -1.55, x + 0.32, 0.44, -1.23).box(x + 0.02, 0, -1.53, x + 0.07, 0.4, -1.25).box(x + 0.25, 0, -1.53, x + 0.3, 0.4, -1.25); return g.build();
  },
  hodi() { // Koli plank boat drawn up on the sand, net and floats heaped amidships. Bow to −Z
    const g = new PG(), S = [[-3.9, 0.04, 1.75, 1.1], [-2.9, 0.55, 1.25, 0.22], [-1.5, 0.95, 1.02, 0.03], [0.4, 1.05, 0.95, 0], [2.0, 0.9, 1.0, 0.05], [3.1, 0.6, 1.16, 0.25]], P = S.map(([z, w, t, k]) => [[w, t, z], [w * 0.93, k + (t - k) * 0.66, z], [w * 0.55, k + (t - k) * 0.18, z], [0, k, z]]);
    for (let i = 0; i < 5; i++) for (const s of [1, -1]) for (let j = 0; j < 3; j++) { const m = (p) => [p[0] * s, p[1], p[2]]; g.mat(j === 0 ? '#e9e2cc' : j === 1 ? '#2b78ab' : '#3b2a20', 0.75); two(g, m(P[i][j]), m(P[i + 1][j]), m(P[i + 1][j + 1]), m(P[i][j + 1])); }
    for (let j = 0; j < 3; j++) { g.mat('#2b78ab', 0.75); const a = P[5][j], b = P[5][j + 1]; two(g, a, [-a[0], a[1], a[2]], [-b[0], b[1], b[2]], b); } g.mat('#6b4a2c', 0.9); for (const z of [-2.2, -0.6, 1.6]) g.box(-0.85, 0.78, z, 0.85, 0.84, z + 0.24); g.mat('#2f5f4a', 1).tube([-0.15, 0.3, 0.45], [0, 1.02, 0.5], 0.7, 0.12, 8); g.mat('#d8782c', 0.7); for (const [x, z] of [[-0.4, 0.2], [0.35, 0.35], [0.1, 0.85]]) g.box(x - 0.09, 0.66, z - 0.09, x + 0.09, 0.84, z + 0.09); g.mat('#8a6a42', 0.9).tube([0.5, 0.95, -2.6], [0.35, 1.05, 2.9], 0.035, 0.03, 4); g.box(-1.15, 0, -1.2, -0.95, 0.5, -1.0).box(0.95, 0, 1.2, 1.15, 0.5, 1.4); return g.build();
  },
  kite() { // seller's pole of balloons and a box of windmills, with three kites up on their strings
    const g = new PG(), C = ['#d8342c', '#f2b01e', '#1f7fb8', '#2f9e58', '#d8568a', '#e8762c']; g.mat('#8a6a42', 0.9).tube([0, 0, 0], [0, 2.0, 0], 0.025, 0.02, 4); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 0.2 + 0.34 * Math.sqrt(i / 11), x = Math.sin(a) * r, z = Math.cos(a) * r, y = 1.75 + ((i * 7) % 11) * 0.085; g.mat(C[i % 6], 0.35).tube([x, y, z], [x, y + 0.16, z], 0.05, 0.15, 6).tube([x, y + 0.16, z], [x, y + 0.34, z], 0.15, 0.03, 6); }
    g.mat('#6b4a2c', 0.9).box(0.5, 0, -0.3, 1.2, 0.5, 0.2); for (const [x, y, z, c, s] of [[7, 11, -6, '#d8342c', 0.55], [-5, 14.5, -9, '#f2b01e', 0.6], [2, 18, -12, '#2f9e58', 0.6]]) { g.mat(c, 0.8); two(g, [x, y - s, z], [x + s, y, z + 0.2], [x, y + s, z], [x - s, y, z + 0.2]); g.mat('#f1ead8', 0.8); two(g, [x - 0.1, y - s - 0.4, z], [x + 0.1, y - s - 0.4, z], [x, y - s, z], [x, y - s, z]); g.mat('#d8d2c4', 0.9); two(g, [0.8, 0.9, 0], [0.806, 0.9, 0], [x + 0.006, y, z], [x, y, z]); } return g.build();
  },
  nets() { // nets hung to dry on bamboo, fish crates below
    const g = new PG(); g.mat('#9a7c4c', 0.9); for (const x of [-2.4, 0, 2.4]) g.tube([x, 0, 0], [x, 2.3, 0], 0.045, 0.035, 5); g.tube([-2.6, 2.2, 0], [2.6, 2.2, 0], 0.035, 0.035, 5); const y = (x) => 0.42 + 0.34 * Math.cos(x * 2.6); g.mat('#3f8a72', 0.95); for (let i = 0; i <= 26; i++) { const x = -2.4 + i * 0.185, w = 0.012; two(g, [x - w, y(x), 0.02], [x + w, y(x), 0.02], [x + w, 2.2, 0.02], [x - w, 2.2, 0.02]); } for (let j = 0; j < 9; j++) { const h = 0.8 + j * 0.16; two(g, [-2.4, h - 0.01, 0.025], [2.4, h - 0.01, 0.025], [2.4, h + 0.01, 0.025], [-2.4, h + 0.01, 0.025]); }
    for (const [x, z, h, c] of [[-1.5, -0.8, 0, '#2c6a9a'], [-0.85, -0.85, 0, '#c8402c'], [-1.2, -0.8, 0.28, '#2c6a9a'], [1.2, 0.7, 0, '#3a7a4a']]) g.mat(c, 0.6).box(x - 0.3, h, z - 0.2, x + 0.3, h + 0.26, z + 0.2); g.mat('#2f5f6a', 1).tube([1.3, 0, -0.8], [1.3, 0.45, -0.75], 0.65, 0.1, 8); return g.build();
  },
  subway() { // pedestrian subway: stair head under a concrete canopy, mouth to −Z
    const g = new PG(); g.mat('#a39c8c', 0.9); for (const x of [-1.7, 1.5]) g.box(x, 0, -2.4, x + 0.2, 1.05, 2.4); g.box(-1.7, 0, 2.2, 1.7, 2.5, 2.4); g.mat('#c4bca8', 0.85).box(-2.0, 2.5, -2.8, 2.0, 2.68, 2.6); g.mat('#8d8676', 0.9); for (const x of [-1.68, 1.5]) for (const z of [-2.35, 0]) g.box(x, 1.05, z, x + 0.18, 2.5, z + 0.18); g.mat('#1f5a9a', 0.6); for (const x of [-1.72, 1.7]) g.box(x, 0.3, -2.38, x + 0.02, 0.8, 2.3);
    for (let i = 0; i < 7; i++) { const q = Math.round(Math.max(0, 0.42 - i * 0.065) * 255).toString(16).padStart(2, '0'), z = -2.3 + i * 0.5; g.mat(`#${q}${q}${q}`, 0.95).quad([-1.5, 0.02, z + 0.5], [1.5, 0.02, z + 0.5], [1.5, 0.02, z], [-1.5, 0.02, z]); }
    g.mat('#0b0b0c', 1).quad([1.5, 0.02, 1.0], [-1.5, 0.02, 1.0], [-1.5, 2.5, 1.6], [1.5, 2.5, 1.6]); g.mat('#c9a227', 0.5, 0.4).tube([0, 0.85, -2.3], [0, 0.5, 1.0], 0.025, 0.025, 5); g.mat('#eef4ff', 0.4, 0, 0.5, 1).box(-0.7, 2.44, -1.4, 0.7, 2.49, -1.3); return g.build();
  },
};
// How far each is drawn. Nothing here casts a shadow.
export const REACH = { spill: 85, junk: 75, jbox: 105, dog: 55, cable: 150, bhel: 260, hodi: 240, kite: 220, nets: 200, subway: 190 };

// ---- the ground in front of CST, in the facade's own frame: u along the front, v out from its centre ----
const CX = 262, CZ = -474, CH = (215 * Math.PI) / 180, SN = Math.sin(CH), CS = Math.cos(CH);
const cstAt = (u, v) => [CX + CS * u + SN * v, CZ + SN * u - CS * v];
const YARD = [[77, 8], [77, 25], [36, 65], [-41, 54], [-78, 44], [-115, 36], [-115, 8]];
export const inStationYard = (x, z) => {
  const dx = x - CX, dz = z - CZ, u = dx * CS + dz * SN, v = dx * SN - dz * CS; let c = false;
  for (let i = 0, j = 6; i < 7; j = i++) { const [a, b] = YARD[i], [d, e] = YARD[j]; if (b > v !== e > v && u < ((d - a) * (v - b)) / (e - b) + a) c = !c; }
  return c;
};
export const STATION_TAR = [[70, 32], [36, 68], [-41, 57], [-78, 47], [-78, 32]].map(([u, v]) => cstAt(u, v)); // tarred, for the splat map

// The beach: along the water's edge, `o` metres in from it.
const EDGE = [[-600, -789], [-690, -828], [-770, -898], [-815, -968]];
const along = (s, o) => {
  for (let i = 0; i < 3; i++) { const [a, b] = EDGE[i], [c, d] = EDGE[i + 1], l = Math.hypot(c - a, d - b); if (s <= l || i === 2) { const ux = (c - a) / l, uz = (d - b) / l; return { x: a + ux * s - uz * o, z: b + uz * s + ux * o, sea: Math.atan2(uz, ux) }; } s -= l; }
};
export const openSand = (x, z) => x < -545 && x > -836 && z < -735 && z > -1012;

export function createClutter(G, F, out, api) {
  const { pools, clash, take, loose, lampAt, glow, lamps, okFoot, cellOf, KINDS } = api, { map, roadnet, colliders, spawnPoints } = G.world, stats = {};
  const tint = (R, a) => ({ tint: [1.08 - R.next() * a, 1.08 - R.next() * a, 1.08 - R.next() * a] });
  const put = (k, x, y, z, h, s, e) => { stats[k] = (stats[k] || 0) + 1; return pools[k].add(x, y, z, h, s, e); };
  const box = (x, z, hx, hz, h, y1, tag, ref) => colliders.addBox(x, z, hx, hz, h, { y1, tag, low: y1 < 1.5, breakable: true, ref });
  const seller = (x, z, h, kind, back = 0.85) => spawnPoints.vendors.push({ x: x - Math.sin(h) * back, z: z + Math.cos(h) * back, heading: h, kind });
  // ---- what stands parked: never a rank of the same thing ----
  const twos = (stats.twos = []), ricks = [], PAINT = [[1, 1, 1], [0.95, 0.95, 1], [0.78, 0.12, 0.1], [0.13, 0.22, 0.5], [0.16, 0.16, 0.17], [0.2, 0.2, 0.22], [0.85, 0.6, 0.2], [0.3, 0.52, 0.5], [0.55, 0.56, 0.58]];
  const FRAME = [[0.16, 0.16, 0.17], [0.14, 0.15, 0.16], [0.45, 0.1, 0.08], [0.1, 0.22, 0.4], [0.12, 0.3, 0.18]];
  // Two-wheelers already standing together here, counting through neighbours 6 m apart.
  const grid = new Map(), key = (a, b) => (a + 2000) * 8192 + b + 2000, note = (x, z) => { const t = [x, z], k = key(Math.floor(x / 6), Math.floor(z / 6)); twos.push(t); if (grid.has(k)) grid.get(k).push(t); else grid.set(k, [t]); };
  const together = (x, z) => { const q = [[x, z]], seen = new Set(); while (q.length && seen.size < 3) { const [a, b] = q.pop(), i = Math.floor(a / 6), j = Math.floor(b / 6); for (let u = i - 1; u <= i + 1; u++) for (let w = j - 1; w <= j + 1; w++) for (const t of grid.get(key(u, w)) || []) if (!seen.has(t) && Math.hypot(t[0] - a, t[1] - b) < 6) { seen.add(t); q.push(t); } } return seen.size; };
  const stand = (k, x, y, z, h, lean, hx, hz, top, tag, t, s = 1) => { box(x, z, hx, hz, h, top, tag, loose([k, put(k, x, y, z, h, s, { tint: t, rx: 0, ry: -h, rz: lean })])); take(x, z, hz * 0.8); };
  const open = (x, z, r) => F.roadDist(x, z) > 0.25 && !colliders.blocked?.(x, z, r);
  function bikes(x, z, h, y, R) { // one, often two, now and then three; `h` is nose-in to the wall
    const n = Math.min(R.pick([1, 1, 1, 1, 1, 2, 2, 2, 3]), 3 - together(x, z)); if (n < 1) return false;
    const u = R.next(), set = u < 0.5 ? R.range(-0.3, 0.3) : u < 0.72 ? R.sign() * R.range(0.5, 0.95) : Math.PI / 2 + R.range(-0.14, 0.14), long = u >= 0.72; let o = 0;
    for (let i = 0; i < n; i++) {
      const a = x + Math.cos(h) * o, b = z + Math.sin(h) * o; o += long ? R.range(2.4, 3.2) : R.range(0.85, 1.5); if (i && (!open(a, b, 0.42) || together(a, b) > 2)) break;
      const g = h + set + R.range(-0.16, 0.16) + (R.chance(0.2) ? Math.PI : 0); stand(R.chance(0.28) ? 'moto' : 'scoot', a, y, b, g, R.chance(0.6) ? R.range(0.1, 0.17) : 0, 0.3, 0.85, 1.05, 'bikes', R.pick(PAINT), R.range(0.94, 1.05)); note(a, b);
    }
    return true;
  }
  const cycle = (x, z, h, y, R, lean) => stand('cycle', x, y, z, h, lean, 0.16, 0.85, 1.0, 'cycle', R.pick(FRAME), R.range(0.96, 1.04));
  function cycles(x, z, h, y, R) { let o = 0; for (let i = 0, n = R.pick([1, 1, 2]); i < n; i++) { const a = x + Math.cos(h) * o, b = z + Math.sin(h) * o; if (i && !open(a, b, 0.4)) break; cycle(a, b, h + R.range(-0.5, 0.5), y, R, R.range(0.08, 0.14)); o += R.range(0.7, 1.2); } }
  function erick(x, z, h, y, R) { if (ricks.some((q) => Math.hypot(q[0] - x, q[1] - z) < 120) || !open(x, z, 1.1)) return false; ricks.push([x, z]); stand('erick', x, y, z, h, 0, 0.5, 1.35, 1.8, 'erick', R.pick([[1, 1, 1], [0.92, 0.95, 0.9], [0.9, 0.72, 1.5]])); take(x, z, 1.5); return true; }
  // Streets differ: carts round Crawford Market, bicycles by the stations and the maidans.
  const NEAR = ['crawford', 'cst', 'mk_churchgate'].map((id) => roadnet.nodes.get(id)), MIX = { market: [0.24, 0.6, 0.76, 0.85], cycles: [0.28, 0.38, 0.72, 0.79], plain: [0.4, 0.5, 0.66, 0.75] };
  const mixAt = (x, z, id = '') => { const d = NEAR.map((q) => (q ? Math.hypot(q.x - x, q.z - z) : 1e9)); return d[0] < 280 ? MIX.market : Math.min(d[1], d[2]) < 210 || /^(mg|ps|mp)/.test(id) ? MIX.cycles : MIX.plain; };
  function park(x, z, h, y, R) { // open ground, where something has to stand
    const m = mixAt(x, z), u = R.next() * m[3]; if (u < m[0] * 0.55 && bikes(x, z, h, y, R)) return; if (u < m[1] && u >= m[0]) return cart(x, z, h, y); if (u >= m[2] && erick(x, z, h, y, R)) return; cycles(x, z, h, y, R);
  }
  const cart = (x, z, h, y) => { pools.handcart.add(x, y, z, h); box(x, z, 0.75, 1.6, h, 1.2, 'cart'); take(x, z, 1.7); };
  const junk = (x, z, h, R) => box(x, z, 0.6, 0.3, h, 0.8, 'clutter', loose(['junk', put('junk', x, 0.15, z, h + R.range(-0.2, 0.2), R.range(0.8, 1.1), tint(R, 0.4))]));

  function beach(zone) {
    const R = G.rng.stream('chowpatty'), y = 0.1, free = (x, z, r) => F.zoneAt(x, z) === zone && F.outerDist(x, z) > 2 && !clash(x, z, r) && !colliders.blocked?.(x, z, r) && !F.overlaps(x, z, r * 0.7, r * 0.7, 0, 0.5);
    // Two lines of stalls face each other across a lane wide enough to drive; a gap after every fourth.
    for (const [o, face] of [[24, 1], [34, 0], [47, 1], [57, 0]]) for (let s = 12, n = 0; s < 262; s += 4.3, n++) {
      if (n % 5 === 4) { s += 3.5; continue; }
      const p = along(s, o), x = p.x + R.range(-0.3, 0.3), z = p.z + R.range(-0.3, 0.3), h = p.sea + (face ? Math.PI : 0) + R.range(-0.06, 0.06); if (!free(x, z, 1.9)) continue;
      const id = put('bhel', x, y, z, h, 1, { tint: R.pick([[1, 1, 1], [0.5, 1, 1.6], [1, 1, 0.6], [0.6, 1.25, 0.7], [1.1, 0.8, 0.95]]) }), sn = Math.sin(h), c = Math.cos(h), sid = pools.sign.add(x + sn * 1.4, y + 2.42, z - c * 1.4, h, [2.5, 0.58, 0.5], { cell: cellOf(KINDS.beach[(n + face) % 4]) });
      box(x, z, 1.4, 0.5, h, 1.3, 'stall', loose(['bhel', id], ['sign', sid])); take(x, z, 2.1); seller(x, z, h, 'bhel', 0.75); lamps.push({ x, z, c: 0xffd9a0, p: 0.8, y: 2.3 }); glow(x + sn * 0.86, y + 2.0, z - c * 0.86, 0xffd9a0, 0.8, 0.9);
      if (R.chance(0.6)) { const q = R.range(1.7, 2.3); spawnPoints.vendors.push({ x: x + sn * q + c * 0.5, z: z - c * q + sn * 0.5, heading: h + Math.PI, kind: 'customer' }); }
    }
    // Boats drawn up above the tide.
    for (let s = 20; s < 262; s += R.range(13, 24)) { const p = along(s, R.range(3.5, 7)), h = p.sea + R.pick([0, Math.PI]) + R.range(-0.5, 0.5); if (F.outerDist(p.x, p.z) < 3 || clash(p.x, p.z, 2.6) || colliders.blocked?.(p.x, p.z, 2.5)) continue; put('hodi', p.x, 0.04, p.z, h, R.range(0.85, 1.05), tint(R, 0.5)); colliders.addBox(p.x, p.z, 0.95, 3.3, h, { y1: 1.2, tag: 'boat', low: true }); take(p.x, p.z, 2.9); }
    for (let i = 0; i < 130; i++) { // sellers, mats, benches and bins between the boats and the stalls, and behind
      const back = i % 4 === 3, p = along(R.range(8, 265), back ? R.range(38, 72) : R.range(9, 20)), h = p.sea + Math.PI * R.int(0, 1) + R.range(-0.5, 0.5); if (!free(p.x, p.z, 1.8)) continue; take(p.x, p.z, 2.2);
      if (i % 9 === 0) { put('kite', p.x, y, p.z, h, 1, tint(R, 0.2)); seller(p.x, p.z, h, 'balloons', 0.6); }
      else if (i % 3 === 0) { pools.bench.add(p.x, y, p.z, p.sea + Math.PI); box(p.x, p.z, 0.95, 0.25, p.sea, 0.62, 'bench', { heading: p.sea + Math.PI }); }
      else if (i % 3 === 1) { put('spill', p.x, y, p.z, h, 1, tint(R, 0.5)); if (R.chance(0.6)) seller(p.x, p.z, h, 'toys', 0.9); }
      else { const id = pools.bin.add(p.x, y, p.z, 0); colliders.addCircle(p.x, p.z, 0.28, { y1: 1, tag: 'bin', low: true, breakable: true, ref: loose(['bin', id]) }); if (R.chance(0.5)) put('dog', p.x + 1.3, y, p.z, h, 1, tint(R, 0.5)); }
    }
  }

  // The landing under the sea wall: SHORE says where there is mud to draw a boat up on.
  function landing() { for (const q of LANDING) put(q.k, q.x, q.y, q.z, q.h, q.s, { tint: q.t }); }

  // CST stands on a working junction: a tarred yard with its taxi rank, railings along the road,
  // subway heads, a bus stop, and hawkers on the footpath with their backs to the rails.
  function station() {
    const R = G.rng.stream('cst-yard'), fits = (x, z, r) => map.isLand(x, z) && F.outerDist(x, z) > 0.4 && !clash(x, z, r) && !colliders.blocked?.(x, z, r), road = (id) => roadnet.roads.find((r) => r.id === id), wh = road('wh1'), dn = road('dn3');
    for (const [u, v] of [[21, 50], [-20, 45]]) {
      const [x, z] = cstAt(u, v); if (!fits(x, z, 2.6)) continue; put('subway', x, 0.13, z, CH);
      for (const o of [-1.6, 1.6]) colliders.addBox(x + CS * o, z + SN * o, 0.12, 2.4, CH, { y1: 1.1, tag: 'subway', low: true });
      colliders.addBox(x - SN * 1.3, z + CS * 1.3, 1.6, 1.1, CH, { y1: 2.6, tag: 'subway' });
      pools.sign.add(x + SN * 2.86, 2.98, z - CS * 2.86, CH, [3.2, 0.62, 0.6], { cell: cellOf(KINDS.subway[0]) }); take(x, z, 3.4); lamps.push({ x, z, c: 0xdfe9ff, p: 0.5, y: 2.5 });
    }
    for (const [v, u0, n, dir] of [[37, -34, 11, 0], [42.5, -22, 7, Math.PI]]) for (let i = 0; i < n; i++) { const [x, z] = cstAt(u0 + i * 5.6, v); if (!fits(x, z, 1.7)) continue; spawnPoints.parking.push({ x, z, heading: CH + Math.PI / 2 + dir, type: 'taxi', always: i % 3 !== 2 }); take(x, z, 2.6); }
    { const [x, z] = cstAt(-39, 34); pools.plate.add(x, 0.13, z, CH); pools.sign.add(x, 2.3, z, CH, [1.7, 0.42, 0.5], { cell: cellOf(KINDS.subway[1]) }); take(x, z, 0.8); }
    for (let u = -72; u <= 66; u += 23) { const [x, z] = cstAt(u, 31.5); if (fits(x, z, 0.8)) lampAt(x, z, CH + Math.PI, 'lamp', [-2], 8.72); }
    for (let u = -70; u <= 68; u += 2.6) { const [x, z] = cstAt(u, 32.6); if (Math.abs(u) > 4 && fits(x, z, 0.3)) { pools.bollard.add(x, 0.13, z, 0); colliders.addCircle(x, z, 0.1, { y1: 0.86, tag: 'bollard', low: true, breakable: true }); take(x, z, 0.2); } }
    for (const [r, side, gaps] of [[wh, -1, [[0.3, 0.42], [0.8, 0.9]]], [dn, 1, [[0.34, 0.42], [0.66, 0.73]]]]) {
      const foot = side < 0 ? r.footL : r.footR, L = r.sB - r.sA;
      if (r === wh) {
        const p = roadnet.offsetPoint(r, r.sA + L * 0.6, side * (r.half + foot - 1.0)), h = p.heading + (side * Math.PI) / 2, c = Math.cos(h), n = Math.sin(h);
        if (fits(p.x, p.z, 1.6)) { pools.shelter.add(p.x, 0.15, p.z, h); for (const o of [-2, 2]) colliders.addCircle(p.x + c * o - 0.55 * n, p.z + n * o + 0.55 * c, 0.08, { y1: 2.6, tag: 'shelter' }); take(p.x, p.z, 2.6); pools.sign.add(p.x + n * 0.92, 3.05, p.z - c * 0.92, h, [2.6, 0.42, 0.5], { cell: cellOf(KINDS.subway[2]) }); }
      }
      for (let s = r.sA + 8; s < r.sB - 8; s += 3) {
        const t = (s - r.sA) / L; if (gaps.some(([a, b]) => t > a && t < b)) continue;
        const p = roadnet.offsetPoint(r, s, side * (r.half + foot + 0.3)), h = p.heading + Math.PI / 2; if (!inStationYard(p.x, p.z) || F.roadDist(p.x, p.z) < 1 || clash(p.x, p.z, 0.3) || colliders.blocked?.(p.x, p.z, 0.3)) continue;
        box(p.x, p.z, 1.5, 0.06, h, 1.1, 'railing', loose(['railing', pools.railing.add(p.x, 0.13, p.z, h)]));
        if (!R.chance(0.62)) continue; const q = roadnet.offsetPoint(r, s, side * (r.half + foot - 0.75)), k = R.next(), f = q.heading + (side * Math.PI) / 2; if (clash(q.x, q.z, 1.1) || colliders.blocked?.(q.x, q.z, 0.7)) continue; take(q.x, q.z, 1.25);
        if (k < 0.16) { const w = roadnet.offsetPoint(r, s, side * (r.half + foot - 0.02)), f2 = w.heading + (R.chance(0.5) ? Math.PI : 0); cycle(w.x, w.z, f2, 0.14, R, side * (f2 === w.heading ? -1 : 1) * 0.2); } // leaning on the rails
        else if (k < 0.55) { put('spill', q.x, 0.15, q.z, f, 1, tint(R, 0.5)); if (R.chance(0.7)) seller(q.x, q.z, f, 'hawker', 0.5); }
        else if (k < 0.8) { pools[R.pick(['rack', 'bags'])].add(q.x, 0.15, q.z, f); box(q.x, q.z, 1.05, 0.42, f, 1.9, 'stall'); } else junk(q.x, q.z, f, R);
      }
    }
    for (const [u, v, a, f] of [[51, 36.4, 0.3, bikes], [56.5, 35.2, 1.2, cycles], [-57, 37.6, -0.2, bikes], [-62.5, 36.2, 0.5, cycles], [62, 38, 1.5, erick]]) { const [x, z] = cstAt(u, v); if (fits(x, z, 0.9)) f(x, z, CH + a, 0.13, R); }
    for (const [u, v] of [[44, 37], [-50, 37]]) { const [x, z] = cstAt(u, v); if (fits(x, z, 1.7)) cart(x, z, CH + 1.4, 0.13); }
  }

  // The busy footpaths: goods and rubbish along the walls, two-wheelers and carts at the kerb, cables above.
  const BUSY = { cc: 1, dn: 1, lt: 0.9, vn: 0.75, wh: 0.7, mp: 0.7, sbs: 0.45, mg: 0.55, ps: 0.5, pm: 0.5, wd: 0.5 };
  function streets() {
    for (const r of roadnet.roads) {
      const k = BUSY[/^[a-z]+/.exec(r.id)?.[0]]; if (!k || r.seaSide) continue; const R = G.rng.stream(`clutter:${r.id}`);
      for (const side of [-1, 1]) {
        const foot = side < 0 ? r.footL : r.footR; if (foot < 2.4) continue;
        for (let s = r.sA + R.range(9, 14); s < r.sB - 9; s += R.range(4, 7.5) / k) {
          const u = R.next(); let p = null; // against the wall, or as near to it as an arcade's piers allow
          for (const inn of [0.5, 0.95, 1.4]) { const q = roadnet.offsetPoint(r, s, side * (r.half + foot - inn)); if (F.roadDist(q.x, q.z) < 1.2 || F.outerDist(q.x, q.z) > 1.2 || clash(q.x, q.z, 0.9) || colliders.blocked?.(q.x, q.z, 0.3)) continue; p = q; break; }
          if (!p) continue; const h = p.heading + (side * Math.PI) / 2; take(p.x, p.z, 0.9);
          if (u < 0.4) { put('spill', p.x, 0.15, p.z, h, [0.85, 1, 0.75], tint(R, 0.55)); if (R.chance(0.35)) seller(p.x, p.z, h, 'hawker', 0.4); } else if (u < 0.72) junk(p.x, p.z, h, R);
          else if (u < 0.88) box(p.x, p.z, 0.45, 0.2, h, 1.4, 'clutter', loose(['jbox', put('jbox', p.x, 0.15, p.z, h, 1, tint(R, 0.3))]));
          else put('dog', p.x, 0.15, p.z, h + R.range(-1, 1), R.range(0.9, 1.1), { tint: R.pick([[1, 1, 1], [0.35, 0.33, 0.32], [1.5, 1.55, 1.6], [0.7, 0.6, 0.5]]) });
        }
        if (foot >= 3) for (let s = r.sA + R.range(12, 22); s < r.sB - 12; s += R.range(9, 20) / k) {
          const p = roadnet.offsetPoint(r, s, side * (r.half + 1.0)), h = p.heading + (side * Math.PI) / 2; if (!okFoot(p.x, p.z, 1.05)) continue;
          const m = mixAt(p.x, p.z, r.id), u = R.next(), flip = R.chance(0.5) ? Math.PI : 0;
          if (u < m[0]) bikes(p.x, p.z, h, 0.15, R); else if (u < m[1]) cart(p.x, p.z, p.heading + flip + R.range(-0.08, 0.08), 0.15);
          else if (u < m[2]) { // against the wall if there is one behind, else on its stand at the kerb
            const w = roadnet.offsetPoint(r, s, side * (r.half + foot - 0.28)), b = roadnet.offsetPoint(r, s, side * (r.half + foot + 0.5));
            if (colliders.blocked?.(b.x, b.z, 0.3) && open(w.x, w.z, 0.2) && !clash(w.x, w.z, 0.7)) cycle(w.x, w.z, p.heading + flip, 0.15, R, side * (flip ? 1 : -1) * 0.17); else cycles(p.x, p.z, h + 1.2, 0.15, R);
          } else if (u < m[3]) erick(p.x, p.z, p.heading + flip, 0.15, R); // and the rest of the kerb stays empty
        }
      }
      for (let s = r.sA + R.range(12, 24); s < r.sB - 10; s += R.range(20, 38) / k) {
        const p = roadnet.sample(r, s), c = Math.cos(p.heading), n = Math.sin(p.heading), a = r.half + r.footR + 1.5, b = r.half + r.footL + 1.5; if (!colliders.blocked?.(p.x + c * a, p.z + n * a, 1) || !colliders.blocked?.(p.x - c * b, p.z - n * b, 1)) continue;
        const o = (r.footR - r.footL) / 2; put('cable', p.x + c * o, R.range(6.6, 9.5), p.z + n * o, p.heading + R.range(-0.12, 0.12), [r.half + (r.footL + r.footR) / 2 + 0.5, 1, 1]);
      }
    }
  }
  // How long each part took, in ms, beside the counts: start-up is over budget as it is.
  const timed = (name, fn) => (...a) => { const t = performance.now(); fn(...a); stats[`${name}Ms`] = +(performance.now() - t).toFixed(1); };
  G.world.clutter = stats;
  return { beach: timed('beach', beach), landing: timed('landing', landing), station: timed('station', station), streets: timed('streets', streets), park, stats };
}

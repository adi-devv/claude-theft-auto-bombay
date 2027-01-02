// The unreachable half of Malabar Hill: one ridge that rises out of the streets on the headland,
// north behind Ridge Road to the mainland and south past Raj Bhavan to the point. Seen from the
// far side of Back Bay and over the roofs of the hill itself; one mesh, massing only. World coordinates.
import { LAND, hillY, pointInPoly } from './mapdata.js';

const TAU = Math.PI * 2;
// Spines: x, z, half-width on the bay side, half-width on the ocean side, crest height.
const SOUTH = [[-1275, -812, 50, 52, 19], [-1268, -760, 52, 56, 27], [-1256, -700, 64, 74, 46], [-1250, -630, 78, 90, 64], [-1254, -555, 80, 96, 62], [-1270, -480, 70, 86, 48], [-1292, -405, 54, 62, 32], [-1314, -335, 30, 36, 13], [-1326, -290, 8, 9, 1]];
const NORTH = [[-770, -1215, 120, 110, 2], [-850, -1205, 135, 120, 22], [-940, -1195, 138, 130, 54], [-1050, -1190, 138, 132, 78], [-1160, -1190, 138, 128, 76], [-1250, -1180, 128, 112, 56], [-1318, -1160, 96, 84, 26], [-1362, -1135, 30, 30, 2]];
export function malabar(g, l, SP = SOUTH) {
  const south = SP === SOUTH; if (south) malabar(g, l, NORTH);
  const R = l.rng, n = SP.length - 1, cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const at = (t) => { const f = Math.max(0, Math.min(n - 1e-4, t * n)), i = Math.floor(f), u = f - i, q = (j) => SP[Math.max(0, Math.min(n, j))]; return [0, 1, 2, 3, 4].map((c) => cr(q(i - 1)[c], q(i)[c], q(i + 1)[c], q(i + 2)[c], u)); };
  // Point on the hill: t along the spine, s across (−1 bay shore … 1 ocean shore).
  const hill = (t, s) => {
    const p = at(t), a = at(t - 0.01), b = at(t + 0.01), dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L;
    const w = (s < 0 ? p[2] : p[3]) * (south || s > 0 ? 1 + 0.10 * Math.sin(t * 47) + 0.06 * Math.sin(t * 91 + 1) : 1), q = Math.min(1, Math.abs(s));
    const h = p[4] * Math.pow(1 - q * q, 0.72) * (1 + 0.10 * Math.sin(t * 33 + s * 4) + 0.07 * Math.sin(t * 71 - s * 7)) - 3.5 * Math.pow(q, 8);
    // Under the streets the ridge keeps below the ground, so that it rises out of the hill and not beside it.
    const x = p[0] + nx * s * w, z = p[1] + nz * s * w, under = south ? pointInPoly(x, z, LAND) : z > -1056;
    return [x, under ? Math.min(h, hillY(x, z) - 1.2) : h, z, under];
  };
  g.at(0, 0, 0, 0).flood(0);
  const A = 64, B = 20, P = []; for (let i = 0; i <= A; i++) { const r = []; for (let j = 0; j <= B; j++) r.push(hill(i / A, (j / B) * 2 - 1)); P.push(r); }
  const base = g.v;
  for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    const a = P[Math.max(0, i - 1)][j], b = P[Math.min(A, i + 1)][j], c = P[i][Math.max(0, j - 1)], d = P[i][Math.min(B, j + 1)], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]];
    const m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = (Math.hypot(...m) || 1) * (m[1] < 0 ? -1 : 1), q = P[i][j];
    if (q[1] < 3.2) g.mat('rustic', '#7d6f5b'); else g.mat('plain', (i * 7 + j * 3) % 5 ? '#33472a' : '#3d5030'); g.vert(q[0], q[1] - hillY(q[0], q[2]), q[2], m[0] / L, m[1] / L, m[2] / L, i * 2.5, j * 2.2);
  }
  for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = base + i * (B + 1) + j, b = a + B + 1, p = P[i][j], q = P[i + 1][j], r = P[i][j + 1]; if ((q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]) > 0) { g.idx(a, b, b + 1); g.idx(a, b + 1, a + 1); } else { g.idx(a, b + 1, b); g.idx(a, a + 1, b + 1); } }
  // Buildings: bungalows and low flats among the trees, taller blocks along the crest.
  const taken = [], put = (t, s, w, d, h, layer, col, lit, roof) => {
    const p = hill(t, s), lift = hillY(p[0], p[2]); if (p[3] || p[1] < 3 || (!south && p[2] > -1064)) return; for (const q of taken) if (Math.hypot(q[0] - p[0], q[1] - p[2]) < (q[2] + w) * 0.56) return; taken.push([p[0], p[2], w]); p[1] -= lift;
    const q = hill(t + 0.01, s); g.push(p[0], p[1] - 5, p[2], Math.atan2(q[2] - p[2], q[0] - p[0]) + R.range(-0.25, 0.25)); g.mat(layer, col, { lit, seed: R.int(0, 255) }); g.ring([[w / 2, -d / 2], [-w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]], 0, h + 5, 3.6, 3.4); g.mat('rustic', '#8d8270', { seed: 4 }).box(-w / 2 - 2.5, -4, -d / 2 - 2.5, w / 2 + 2.5, 5.2, d / 2 + 2.5, 3); // each stands on its own walled terrace
    if (roof) g.mat('tiles', '#d9977c').hip(-w / 2, -d / 2, w / 2, d / 2, h + 5, 4, null, 3, 0.8); else { g.mat('plain', col).box(-w / 2 - 0.4, h + 5, -d / 2 - 0.4, w / 2 + 0.4, h + 6.2, d / 2 + 0.4, 4); if (h > 40) switch (taken.length % 6) {
      case 0: g.box(-w / 3, h + 6.2, -d / 3, w / 3, h + 13, d / 3, 4).box(-w / 5, h + 13, -d / 5, w / 5, h + 19, d / 5, 4); break; // stepped back twice
      case 1: g.mat('tiles', '#c98a70').hip(-w / 2, -d / 2, w / 2, d / 2, h + 6.2, 9, null, 3, 0.4); break;
      case 2: g.cyl(0, 0, d / 2.4, h + 6.2, h + 11, 14, 4); g.cbox(0, h + 11, 0, 0.6, 16, 0.6, 3); break; // drum and mast
      case 3: g.box(-w / 2, h + 6.2, -d / 2, -w / 6, h + 18, d / 2, 4).box(-w / 6, h + 6.2, -d / 2, w / 6, h + 12, d / 2, 4); break; // sail
      case 4: g.mat('smooth', '#d8d2c2').dome(0, 0, d / 2.2, h + 6.2, { squash: 0.9, seg: 14, ribs: 7, rows: 5, finial: 4 }); break;
      default: for (const e of [-1, 1]) g.box(e * w / 2 - 1, h + 6.2, -d / 2, e * w / 2 + 1, h + 12, d / 2, 4); g.box(-w / 2, h + 12, -d / 2, w / 2, h + 13.2, d / 2, 4, { bottom: true }); // open frame
    } }
    g.pop();
  };
  const cols = ['#e9dcc2', '#dcc9a6', '#f1e6d0', '#cfd2cc', '#e6c49a', '#d6c6b4', '#c9d3cf', '#e2b893'], tall = ['modern', 'ribbon', 'modern', 'grid'];
  // Streets of flats climb the slope in steps, the tallest along the crest; the point stays green.
  const rows = south ? [[0.02, 0.16], [-0.24, 0.13], [-0.45, 0.1], [-0.64, 0.08], [-0.82, 0.06]] : [[0.06, 0.2], [-0.14, 0.18], [-0.32, 0.15], [-0.48, 0.12], [-0.62, 0.1], [-0.75, 0.08]];
  rows.forEach(([s, high], k) => {
    const t1 = south ? 0.72 - k * 0.02 : 0.97; for (let t = south ? 0.1 : 0.1; t < t1; t += R.range(0.030, 0.042)) {
      const tower = R.chance(high), crest = Math.max(0, 1 - k * 0.17), thin = south && t > 0.5 && R.chance((t - 0.5) * 2.4); if (thin) continue;
      put(t, s + R.range(-0.05, 0.05), R.range(12, 19), R.range(10, 14), tower ? R.range(46, 92) * (0.62 + 0.38 * crest) : R.range(9, 17) + crest * R.range(4, 15), tower ? R.pick(tall) : R.pick(['deco', 'modern', 'verandah', 'modern', 'ribbon', 'shutter']), R.pick(cols), 0.5, !tower && k > 1 && R.chance(0.35));
    }
  });
  // Raj Bhavan: white bungalows with tiled roofs under the trees at the point, and the flag.
  if (south) for (const [t, s, w] of [[0.86, -0.35, 26], [0.895, -0.3, 20], [0.925, -0.2, 16], [0.84, -0.7, 14]]) put(t, s, w, 12, 8, 'verandah', '#ffffff', 0.9, true);
  for (let i = 0; i < (south ? 34 : 24); i++) put(R.range(0.08, 0.82), R.range(-0.84, -0.12), R.range(10, 20), R.range(9, 13), R.range(8, 18), R.pick(['deco', 'modern', 'verandah']), R.pick(cols), 0.55, R.chance(0.35));
  if (south) { const p = hill(0.905, 0.05); g.push(p[0], p[1] - hillY(p[0], p[2]), p[2], 2.2); g.mat('metal', '#f4f4f0').cbox(0, 0, 0, 0.5, 26, 0.5, 3); ['#1d6b34', '#f2f0ea', '#e0741c'].forEach((c, i) => g.mat('smooth', c).box(0, 20.2 + i * 1.6, -0.05, 7, 21.8 + i * 1.6, 0.05, 3, { bottom: true })); g.pop(); }
  // Walkeshwar temple: white curvilinear spire by the water.
  if (south) { const p = hill(0.76, -0.86), y = p[1]; g.flood(0.9, 1).mat('smooth', '#fff8ea').lathe(p[0], p[2], [[5, y - 3], [5, y + 6], [4.6, y + 10], [3.4, y + 16], [1.8, y + 21], [1.4, y + 22], [2.0, y + 23], [0, y + 25.5]], 12, 6); g.flood(0); }
  // Trees: overlapping crowns over the whole bay slope and crest.
  const greens = ['#3f5f2b', '#4b6f33', '#36532a', '#577a38', '#445f2e', '#2f4a27'], N = 5; // 15 triangles a crown: the hill is only ever seen from across the water
  const crown = (x, y, z, r, h) => {
    const tw = R.next(), i0 = g.v; g.mat('plain', R.pick(greens));
    for (const [w, yy, ny] of [[0.86, 0.05, 0.15], [0.9, 0.62, 0.6]]) for (let i = 0; i < N; i++) { const a = ((i + tw) / N) * TAU, q = r * w * R.range(0.82, 1.18), m = Math.hypot(1, ny); g.vert(x + Math.sin(a) * q, y + h * yy * R.range(0.92, 1.08), z + Math.cos(a) * q, Math.sin(a) / m, ny / m, Math.cos(a) / m, x * 0.1 + i, y * 0.1); }
    const c = g.vert(x, y + h, z, 0, 1, 0, x * 0.1, z * 0.1);
    for (let i = 0; i < N; i++) { const e = (i + 1) % N; const a = i0 + i, b = i0 + e; g.idx(a, b, b + N); g.idx(a, b + N, a + N); g.idx(a + N, b + N, c); }
  };
  for (let i = 0; i < (south ? 760 : 860); i++) { const t = (south ? Math.pow(R.next(), 0.75) : R.next()) * 0.985, s = R.range(-0.95, 0.3), p = hill(t, s); if (p[1] < 1.2 || p[3] || (!south && p[2] > -1060)) continue; p[1] -= hillY(p[0], p[2]); if (!south && p[2] > -1085 && R.chance(0.25)) continue; const r = R.range(5.4, 10.4);
    // The slope over Ridge Road is seen from the street: a thicket of small crowns there instead of one big one.
    if (!south && p[2] > -1150) { for (let k = 0; k < 4; k++) { const q = hill(t + R.range(-0.012, 0.012), s + R.range(-0.07, 0.07)), e = R.range(2.2, 4.4); if (q[3] || q[1] < 1.2) continue; crown(q[0], q[1] - hillY(q[0], q[2]) - 0.8, q[2], e, e * R.range(1.1, 1.7)); } continue; }
    crown(p[0], p[1] - 2, p[2], r, r * R.range(0.95, 1.3)); }
  // Walkeshwar Road: the necklace carries on along the foot of the hill.
  if (south) for (let i = 0; i < 22; i++) { const p = hill(0.2 + (i / 22) * 0.68, -0.955), y = Math.max(5, p[1] + 5); g.mat('metal', '#4a4a48').box(p[0] - 0.15, p[1] - 3, p[2] - 0.15, p[0] + 0.15, y, p[2] + 0.15, 3); l.glow(p[0], y + 0.6, p[2], 0xffb060, 3.4, 1.1); }
}


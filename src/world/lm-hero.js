// Round 2 landmark builders: these replace the round 1 versions of the same id. Same local space
// as landmarks.js (+X right, facade faces −Z, y = 0 at footpath level).
import { tube, figure } from './lm-sculpt.js';
import { portrait } from './lm-icons.js';

const TAU = Math.PI * 2;
export const H = {};

// ---------- Churchgate Station ----------
// The way through to the trains: a tiled hall with ticket windows, lamps and a sloping red band.
function hall(g) {
  const W = 4.6, a = -4.5, b = 14, H = 4.4;
  g.mat('smooth', '#b9b2a2').floor(-W, a, W, b, 0.14); g.mat('plain', '#8d2a20').floor(-0.5, a, 0.5, b, 0.146); g.mat('plain', '#efe8d6').ceil(-W, a, W, b, H);
  for (const s of [-1, 1]) {
    const box = (u0, y0, z0, u1, y1, z1, o) => g.box(Math.min(s * u0, s * u1), y0, z0, Math.max(s * u0, s * u1), y1, z1, 2, o);
    g.mat('smooth', '#e6dfcc'); box(W, 0, a, W + 0.2, H, b); g.mat('smooth', '#a3231b'); box(W - 0.03, 0, a, W, 1.15, b); g.mat('plain', '#1f4f94'); box(W - 0.04, 2.9, a, W, 3.2, b);
    for (let i = 0; i < 4; i++) { const z = 1.4 + i * 2.6; if (s < 0) { g.mat('panel', '#e8ddb8', { lit: 1 }); box(W - 0.06, 1.2, z - 0.7, W, 2.2, z + 0.7); g.mat('metal', '#4f5a60'); for (let j = -3; j <= 3; j++) box(W - 0.09, 1.2, z + j * 0.2 - 0.015, W - 0.06, 2.2, z + j * 0.2 + 0.015); g.mat('smooth', '#5b4636'); box(W - 0.35, 1.05, z - 0.85, W, 1.15, z + 0.85, { bottom: true }); } else { g.mat('panel', ['#c9803a', '#4f8f7a', '#b8485a', '#5a78b0'][i], { lit: 1 }); box(W - 0.05, 1.4, z - 0.8, W, 2.6, z + 0.8); } }
  }
  g.mat('panel', '#fff4dc', { lit: 1 }); for (let z = a + 1.5; z < b; z += 3) g.box(-2.6, H - 0.06, z - 0.12, -1.0, H, z + 0.12, 1, { top: false, bottom: true }).box(1.0, H - 0.06, z - 0.12, 2.6, H, z + 0.12, 1, { top: false, bottom: true });
}
H.churchgate = (g, k, l, box) => {
  const C = '#efe9da', R = '#a3231b';
  g.flood(0.26, 1);
  // Glazed concourse under the long flat canopy.
  g.mat('curtain', '#d5e0e2', { lit: 0.95, seed: 4 }).wall(31, -4.5, 4.6, -4.5, 0, 6.4, 5, 1).wall(-4.6, -4.5, -31, -4.5, 0, 6.4, 5, 1).wall(4.6, -4.5, -4.6, -4.5, 4.1, 6.4, 2, 1); hall(g); g.mat('plain', C); g.wall(-31, -6, -31, 14, 0, 7); g.wall(31, 14, 31, -6, 0, 7); g.wall(-31, 14, -4.6, 14, 0, 7); g.wall(4.6, 14, 31, 14, 0, 7); g.wall(-4.6, 14, 4.6, 14, 4.4, 7); g.floor(-31, -6, 31, 14, 7);
  g.mat('plain', '#fbf6e8').box(-35, 5.6, -15, 35, 6.5, -4.4, 5, { bottom: true }); g.mat('plain', R).box(-35.1, 6.5, -15.1, 35.1, 7.0, -14.5, 5).box(-35.1, 5.35, -15.1, 35.1, 5.6, -14.8, 5, { bottom: true });
  g.mat('panel', '#fff0d0', { lit: 1 }); for (let x = -30; x <= 30; x += 6) g.box(x - 2, 5.5, -11, x + 2, 5.6, -10.3, 1, { top: false, bottom: true });
  for (let i = 0; i <= 12; i++) { if (i === 6) continue; const x = -31 + i * 5.1667; g.mat('plain', C).box(x - 0.55, 0, -5.3, x + 0.55, 5.6, -4.4, 4, { back: false }); g.mat('plain', R).box(x - 0.6, 1.1, -5.36, x + 0.6, 1.9, -4.4, 4, { back: false, bottom: true }); }
  for (let i = 0; i < 12; i++) { const x = -31 + (i + 0.5) * 5.1667; g.mat('plain', i % 3 === 1 ? '#1f4f94' : R).box(x - 2, 4.2, -4.95, x + 2, 5.2, -4.5, 4, { back: false, bottom: true }); g.mat('panel', '#fff4d8', { lit: 1 }).box(x - 1.7, 4.45, -5.0, x + 1.7, 4.95, -4.96, 1); g.mat('panel', '#cfc4a8', { lit: 1 }).box(x - 1.95, 2.9, -4.7, x + 1.95, 4.1, -4.56, 1); }
  g.mat('plain', R).box(-20.2, 28.6, -2.1, 14.2, 29.4, -1.9, 4).box(-20.2, 8.2, -2.1, 14.2, 9.0, -1.9, 4);
  g.mat('smooth', '#b4b8ba'); for (let x = -30; x <= 30; x += 10) for (const e of [-1, 1]) tube(g, [[x, 0, -12.6, 0.3], [x + e * 1.9, 5.6, -12.6, 0.2]], 8);
  // Railway office slab: egg-crate sun-breakers.
  k.mass(-20, -1, 14, 13, 7, 31, 'grid', C, { bw: 3.4, fh: 4, lit: 0.6, seed: 5 });
  g.mat('plain', '#fffaf0'); for (let i = 0; i <= 10; i++) { const x = -20 + i * 3.4; g.box(x - 0.16, 7, -1.9, x + 0.16, 31, -1, 4, { back: false }); } for (let y = 7; y <= 31; y += 4) g.box(-20.2, y - 0.15, -2.0, 14.2, y + 0.15, -1, 4, { back: false, bottom: true });
  g.box(-21, 31, -2.4, 15, 32.2, 13.6, 5, { bottom: true });
  // Blank stair tower carrying the mosaic mural.
  g.mat('plain', C).box(14, 0, -3, 31, 36, 13, 5).box(13.6, 36, -3.4, 31.4, 37, 13.4, 5, { bottom: true });
  portrait(g, l.rng, 14.6, 30.4, 8.4, 35.4, -3.06);
  g.mat('plain', C).box(-29.6, 7, -5, -22.4, 15.2, -2, 4); g.mat('plain', R).box(-29.8, 15.2, -5.3, -22.2, 15.8, -1.8, 4); k.clock(-26, 11.3, -5.2, 3); k.flag(-3, 5, 32, 9);
  l.signs.push({ key: 'CHURCHGATE', x: 0, y: 8.8, z: -14.4, w: 32, h: 3.0 }); g.mat('metal', '#8d9294'); for (const x of [-14, -5, 5, 14]) g.cbox(x, 7, -14, 0.25, 3.2, 0.25, 2);
  g.flood(0); for (const s of [-1, 1]) box(s * 17.8, 4.7, 13.2, 9.3, 14); for (let x = -30; x <= 30; x += 10) box(x, -12.6, 0.5, 0.4, 5);
};

// ---------- University: convocation hall and library ----------
H.university = (g, k, l, box) => {
  const S = '#e3c98f', T = '#f7e6bb'; g.flood(0.42, 6);
  // Library range beside the tower, with its open spiral-stair turrets.
  k.mass(-2, -12, 40, 8, 0, 16, 'verandah', S, { bw: 4.2, fh: 5.3, lit: 0.5, seed: 2, roof: null }); k.arches(-1, 39, 0, 5.2, 9, -12.9, { layer: 'plain', col: S, depth: 0.8, k: 0.85 });
  for (const y of [5.2, 10.6, 15.8]) k.cornice(-2, -12, 40, 8, y, 0.4, 0.5, T); g.mat('tiles', '#cf9a84').hip(-2, -12, 40, 8, 16.2, 7, 6, 3, 0.5);
  for (const x of [-2, 40]) { g.mat('verandah', S, { lit: 0.6 }).prism(x, -12, 2.6, 0, 22, 8, 0.6, 5); g.mat('plain', T); for (let y = 4.4; y < 23; y += 4.4) g.prism(x, -12, 2.95, y - 0.3, y, 8, 0.5, 0.1); g.spire(x, -12, 2.9, 22, 10, 8); }
  // Convocation hall: steep nave, rose wheel, buttresses, pierced stair towers.
  const x0 = -40, x1 = -13, cx = -26.5, Y = 18;
  k.mass(x0, -13, x1, 13, 0, 19, 'gothic', S, { bw: 4.5, fh: 9.5, lit: 0.6, seed: 8, roof: null, front: false }); g.mat('plain', S).wall(x1, -13, x0, -13, 0, 19, 6, 4);
  g.mat('tiles', '#cf9a84').gable(x0 - 0.4, -12.6, x1 + 0.4, 13, 19, 19, 'z', 3, false, 0.5); g.mat('plain', S).gableEnds(x0, -13, x1, 13, 19, 19, 'z');
  g.mat('plain', T); for (const s of [-1, 1]) tube(g, [[cx + s * 14, 18.6, -13.2, 0.35], [cx, 38.3, -13.2, 0.35]], 6); k.pinnacle(cx, -13, 37.6, 5, T, 0.9);
  g.mat('rose', '#fff0cc', { lit: 1, seed: 5 }).wall(cx + 6.2, -13.12, cx - 6.2, -13.12, Y - 6.2, Y + 6.2, 1, 1);
  g.mat('plain', T); // deep moulded ring that also masks the corners of the traceried panel
  for (let i = 0; i < 32; i++) {
    const u = (i / 32) * TAU, v = ((i + 1) / 32) * TAU, p = (r, t, z) => [cx - Math.sin(t) * r, Y + Math.cos(t) * r, z];
    g.quad(p(6.0, v, -13.7), p(6.0, u, -13.7), p(6.9, u, -13.7), p(6.9, v, -13.7)); g.quad(p(6.9, u, -13), p(6.9, v, -13), p(6.9, v, -13.7), p(6.9, u, -13.7)); g.quad(p(6.0, v, -13), p(6.0, u, -13), p(6.0, u, -13.7), p(6.0, v, -13.7));
    const e = (t) => { const c = Math.max(Math.abs(Math.sin(t)), Math.abs(Math.cos(t))); return Math.max(6.9, 6.35 / c); }; g.quad(p(6.7, v, -13.2), p(6.7, u, -13.2), p(e(u), u, -13.2), p(e(v), v, -13.2));
  }
  k.arches(cx - 9, cx + 9, 0, 8.6, 3, -15.4, { layer: 'plain', col: S, depth: 0.9, k: 0.85, back: 1.4 }); g.mat('plain', T).box(cx - 9.3, 8.6, -15.7, cx + 9.3, 9.3, -13, 4, { back: false, bottom: true }); for (let i = 0; i < 4; i++) k.pinnacle(cx - 9 + i * 6, -15.2, 9.3, 3.2, T, 0.7);
  for (const x of [x0, x1]) { g.mat('verandah', S, { lit: 0.55, seed: 3 }).prism(x, -13, 2.5, 0, 28, 8, 0.6, 6); g.mat('plain', T); for (const y of [9, 18.6, 27.8]) g.prism(x, -13, 2.95, y, y + 0.5, 8, 0.5, 0.1); g.spire(x, -13, 2.8, 28.2, 11, 8); }
  for (let z = -6; z < 13; z += 6) for (const x of [x0 - 0.6, x1 + 0.6]) { g.mat('plain', T).cbox(x, 0, z, 1.8, 18, 1.3, 3); k.pinnacle(x, z, 18, 5, T, 1); }
  g.flood(0); box(19, -2, 21, 10, 20); box(-26.5, 0, 13.5, 13, 26);
};

// ---------- Wankhede ----------
H.wankhede = (g, k, l, box) => {
  const n = 40, R0 = 34, R1 = 57, C = '#e4e0d6'; g.flood(0.35, 7);
  const P = (r, a) => [Math.sin(a) * r, Math.cos(a) * r * 0.94];
  const ring = (ra, ya, rb, yb, layer, col, o, bays = 1, floors = 1, flip = false) => { g.mat(layer, col, o); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, p = P(ra, a), q = P(ra, b), s = P(rb, b), t = P(rb, a); if (flip) g.quad([q[0], ya, q[1]], [p[0], ya, p[1]], [t[0], yb, t[1]], [s[0], yb, s[1]], i * bays, 0, (i + 1) * bays, floors); else g.quad([p[0], ya, p[1]], [q[0], ya, q[1]], [s[0], yb, s[1]], [t[0], yb, t[1]], i * bays, 0, (i + 1) * bays, floors); } };
  // Raked concrete frame: open concourses between raking ribs.
  ring(R1 - 2, 0, R1 - 2, 6, 'roller', '#c4bdae', { lit: 0 }, 2, 1); ring(R1 - 3, 6, R1 - 3, 21, 'void', '#ffffff');
  for (const [y, r] of [[6, R1], [11, R1 + 0.6], [16, R1 + 1.2]]) { ring(r, y, r, y + 1.7, 'plain', C, {}, 1, 0.4); ring(R1 - 3, y, r, y, 'plain', '#a8a294', {}, 1, 1, true); }
  ring(R1 + 1.6, 20.6, R1 + 1.6, 23.4, 'plain', '#1f4f94', {}, 1, 0.6);
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU, p = P(R1 - 0.6, a), q = P(R1 + 2.4, a); g.mat('plain', C); tube(g, [[p[0], 0, p[1], 0.65], [q[0], 23.5, q[1], 0.45]], 5); }
  g.mat('panel', '#ffe8c4', { lit: 1 }); for (let i = 0; i < n; i++) for (const y of [10.4, 15.4]) { const p = P(R1 - 2.6, ((i + 0.5) / n) * TAU); g.cbox(p[0], y, p[1], 1.4, 0.2, 1.4, 1, { bottom: true }); }
  ring(R0, 1.4, 45, 7.5, 'steps', '#2d6fbe', {}, 1, 4, true); ring(45, 7.5, 45, 10, 'plain', C, {}, 1, 0.5, true); ring(45, 10, R1 + 1, 22, 'steps', '#3a7ccb', {}, 1, 5, true); ring(R0, 0, R0, 1.4, 'plain', '#f4f0e6', {}, 1, 0.3, true);
  g.mat('plain', '#5f9440').lathe(0, 0, [[R0, 0.12], [0, 0.14]], 40, 1); g.mat('plain', '#c9ad78').floor(-1.6, -11, 1.6, 11, 0.17);
  // White tensile roof: a tent peak hung from a raking mast over every bay.
  g.flood(0.5, 7);
  const m = 20;
  for (let i = 0; i < m; i++) {
    const a = (i / m) * TAU, b = ((i + 1) / m) * TAU, c = (a + b) / 2, o0 = P(R1 + 4.5, a), o1 = P(R1 + 4.5, b), i0 = P(39, a), i1 = P(39, b), pk = P(51, c), mb = P(R1 + 5.5, c), tip = P(R1 - 1, c), e = P(40, c);
    const V = [[o0[0], 25, o0[1]], [o1[0], 25, o1[1]], [i1[0], 29, i1[1]], [i0[0], 29, i0[1]]], K = [pk[0], 36.5, pk[1]];
    g.mat('smooth', '#ffffff'); for (let j = 0; j < 4; j++) { const p = V[j], q = V[(j + 1) % 4]; g.tri(p, q, K); g.tri([q[0], q[1] - 0.1, q[2]], [p[0], p[1] - 0.1, p[2]], [K[0], K[1] - 0.1, K[2]]); }
    g.mat('metal', '#f4f6f6'); tube(g, [[mb[0], 14, mb[1], 0.35], [tip[0], 43, tip[1], 0.22]], 6); tube(g, [[tip[0], 43, tip[1], 0.07], [K[0], K[1], K[2], 0.07]], 4); tube(g, [[tip[0], 43, tip[1], 0.06], [e[0], 29.2, e[1], 0.06]], 4);
    g.mat('panel', '#fff4dc', { lit: 1 }).cbox(e[0], 28.5, e[1], 1.6, 0.35, 1.6, 1, { bottom: true });
  }
  g.flood(0);
  for (const a of [0.785, 2.356, 3.927, 5.498]) { // floodlight towers
    const [x, z] = P(R1 + 6, a), top = 62; g.push(x, 0, z, -a); g.mat('metal', '#d4d8d8');
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) tube(g, [[dx * 1.9, 0, dz * 1.9, 0.22], [dx * 0.8, top, dz * 0.8, 0.15]], 5);
    for (let y = 5, s = 1; y < top - 4; y += 6, s = -s) { const w = 1.9 - (y / top) * 1.1, u = 1.9 - ((y + 6) / top) * 1.1; g.cbox(0, y, 0, w * 2, 0.16, w * 2, 2); for (const f of [-1, 1]) tube(g, [[-s * w, y, f * w, 0.08], [s * u, y + 6, f * u, 0.08]], 4); }
    g.mat('metal', '#8b8e8e').box(-6.5, top, -0.3, 6.5, top + 9, 0.4, 3); g.mat('panel', '#fff6e4', { lit: 1 }); for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) g.box(-6.1 + i * 1.55, top + 0.5 + j * 1.7, -0.45, -4.95 + i * 1.55, top + 1.7 + j * 1.7, -0.3, 1); g.pop();
    l.lamps.push([x, top + 4, z]); box(x, z, 1.9, 1.9, top);
  }
  l.signs.push({ key: 'WANKHEDE', x: 0, y: 13.6, z: -57.2, w: 30, h: 4 });
  for (let i = 0; i < 20; i++) { const a = ((i + 0.5) / 20) * TAU, [x, z] = P(R1 - 2, a); box(x, z, 9.2, 3, 22, -a); }
};

// ---------- Nariman Point ----------
H.trident = (g, k, l, box) => {
  const C = '#f3e3c4', B = '#c9a878'; g.flood(0.2, 1);
  k.mass(-20, -15, 20, 15, 0, 11, 'bronze', '#ffffff', { bw: 4, fh: 3.6, lit: 0.8 }); k.cornice(-20, -15, 20, 15, 10.8, 1, 1, C);
  // The lower bronze-glass slab, banded.
  k.mass(-2, -4, 19, 13, 11, 62, 'bronze', '#ffffff', { bw: 3.4, fh: 3.4, lit: 0.42, seed: 3 }); for (let y = 14; y < 63; y += 6.8) k.cornice(-2, -4, 19, 13, y, 0.7, 0.5, B); k.cornice(-2, -4, 19, 13, 62, 2.2, 0.7, B);
  // The tall cream tower: close vertical fins, stepped crown.
  g.flood(0.3, 1); g.push(-23, 0, 0, 0); k.mass(4, -13, 19, 7, 11, 118, 'bronze', '#ffffff', { bw: 3, fh: 3.4, lit: 0.46, seed: 5 }); g.mat('plain', C);
  for (let i = 0; i <= 10; i++) { const x = 4 + i * 1.5, z = -13 + i * 2; g.box(x - 0.42, 11, -14, x + 0.42, 122, -13, 6); g.box(x - 0.42, 11, 7, x + 0.42, 122, 8, 6); g.box(3, 11, z - 0.55, 4, 122, z + 0.55, 6); g.box(19, 11, z - 0.55, 20, 122, z + 0.55, 6); }
  for (const y of [40, 66, 92]) g.box(2.8, y, -14.2, 20.2, y + 2.2, 8.2, 5, { bottom: true });
  g.box(3, 118, -14, 20, 123, 8, 5, { bottom: true }).box(6, 123, -10, 17, 129, 4, 5).box(8.5, 129, -6, 14.5, 134, 0, 5); g.mat('panel', '#ffd9a0', { lit: 1 }).box(6, 123.1, -10.1, 17, 123.5, -10, 1).box(3, 117.4, -14.1, 20, 117.8, -14, 1); g.pop();
  l.beacons.push([-11.5, 134.6, -3]); g.flood(0); box(0, 0, 20, 15, 116);
};
// Express Towers: a concrete shaft of deep sunshades between four corner piers.
export function express(g, box) {
  const C = '#efe6d2', w = 9, top = 98; g.flood(0.14, 1);
  g.mat('ribbon', C, { lit: 0.5, seed: 44 }); for (const [a, b, c, d] of [[w, -w, -w, -w], [-w, w, w, w], [-w, -w, -w, w], [w, w, w, -w]]) g.wall(a, b, c, d, 0, top, 6, 26);
  g.mat('plain', C); for (let y = 6; y < top; y += 3.75) g.box(-w - 1.3, y, -w - 1.3, w + 1.3, y + 0.55, w + 1.3, 5, { bottom: true }); for (const x of [-1, 1]) for (const z of [-1, 1]) g.cbox(x * (w + 0.4), 0, z * (w + 0.4), 3.4, top + 3, 3.4, 5);
  g.box(-w - 2.2, top + 3, -w - 2.2, w + 2.2, top + 9, w + 2.2, 5, { bottom: true }).box(-4, top + 9, -4, 4, top + 13, 4, 5); box(0, 0, 11, 11, top);
}
H.ncpa = (g, k, l, box) => {
  const C = '#e6dcc4'; g.flood(0.5, 1);
  k.mass(-22, -14, 22, 17, 0, 10, 'plain', C, { bw: 4, fh: 4 }); for (let i = 0; i < 12; i++) g.mat('plain', '#fbf1da').box(-22 + i * 4 - 0.5, 0, -15, -22 + i * 4 + 0.5, 11.4, -13.9, 4);
  // Faceted auditorium and its fly tower.
  g.mat('concrete', '#d8cdb4').prism(-9, 2, 11.5, 10, 18, 8, 1, 2); g.mat('plain', C).box(-15, 18, -3, -3, 24, 9, 4); g.mat('curtain', '#f0e6c8', { lit: 1 }).wall(14, -14.05, -14, -14.05, 0, 4.6, 7, 1); g.mat('plain', '#fffaf0').box(-16, 4.8, -18.5, 16, 5.8, -13.8, 4, { bottom: true });
  // The apartment tower at the tip of the point: slim, pale, curved balconies to the sea.
  g.flood(0.16, 1); k.mass(7, 0, 21, 15, 10, 92, 'modern', '#fff6e4', { bw: 3.5, fh: 3.4, lit: 0.5, seed: 9 }); g.mat('plain', '#ffffff'); for (let y = 12; y < 92; y += 3.4) g.lathe(14, 0, [[0.1, y], [6.2, y], [6.2, y + 1.0], [0.1, y + 1.0]], 14, 4, Math.PI / 2, Math.PI * 1.5); g.box(9, 92, 2, 19, 97, 13, 4);
  l.beacons.push([14, 97.6, 7]); g.flood(0); box(0, 1, 22, 16, 16);
};

// ---------- Soona Mahal, the yellow corner of Marine Drive and Veer Nariman Road ----------
export function soona(g, k, box, s) { // s = half width; the corner tower stands on local −X −Z
  const Y = '#f6cf6a', R = '#a8432c', W = '#fff6dc', E = 19.6; g.flood(0.5, 1);
  k.mass(-s, -s, s, s, 4.4, E, 'deco', Y, { bw: 4.2, fh: 3.8, lit: 0.55, seed: 61 }); g.mat('curtain', '#e6e2d6', { lit: 1 }); g.wall(s, -s, -s, -s, 0, 4.4, 5, 1); g.wall(-s, -s, -s, s, 0, 4.4, 5, 1); g.mat('plain', Y); g.wall(-s, s, s, s, 0, 4.4); g.wall(s, s, s, -s, 0, 4.4);
  for (let y = 4.2; y <= E + 0.1; y += 3.8) g.mat('plain', y < 5 ? R : W).box(-s - 0.5, y, -s - 0.5, s + 0.3, y + 0.4, s + 0.3, 5, { bottom: true });
  const x = -s + 1.6, z = -s + 1.6; g.mat('deco', Y, { lit: 0.6, seed: 3 }).lathe(x, z, [[4.6, 4.4], [4.6, E + 4]], 24, 8, 0, TAU, 5); g.mat('curtain', '#e6e2d6', { lit: 1 }).lathe(x, z, [[4.4, 0], [4.4, 4.4]], 24, 8, 0, TAU, 1);
  for (let y = 4.2; y <= E + 4.1; y += 3.8) g.mat('plain', y < 5 ? R : W).lathe(x, z, [[4.5, y], [5.3, y], [5.3, y + 0.45], [4.5, y + 0.45]], 24, 8);
  for (const [r, a, b, c] of [[4.0, E + 4, E + 6.2, R], [3.0, E + 6.2, E + 8.6, Y], [2.0, E + 8.6, E + 10.8, R]]) g.mat('plain', c).cyl(x, z, r, a, b, 20, 6); g.mat('smooth', W).dome(x, z, 1.9, E + 10.8, { squash: 0.8, seg: 16, rows: 5, finial: 3.6 }); g.flood(0); box(0, 0, s, s, E);
}

// ---------- Horniman Circle: the curved arcaded crescents and the railed garden ----------
export function horniman(g, k, F, colliders, masses) {
  const cx = 205, cz = 12, N = 60, D = TAU / N, r0 = 36.4, r1 = 44.8, rm = (r0 + r1) / 2, S = '#ead6a8', T = '#fff1cf', ok = [];
  for (let i = 0; i < N; i++) {
    const a = i * D, off = Math.abs(a - Math.PI / 2); let good = off > 0.56; // the Town Hall steps lie due east
    for (const r of [r0, rm, r1]) for (const e of [-0.35, 0, 0.35]) if (good) { const x = cx + Math.sin(a + e * D) * r, z = cz - Math.cos(a + e * D) * r; if (F.outerDist(x, z) < 0.05 || !F.isLand(x, z)) good = false; }
    if (good && F.overlaps(cx + Math.sin(a) * rm, cz - Math.cos(a) * rm, 1.7, 3.8, a, 0)) good = false;
    ok.push(good);
  }
  const f = r0 * Math.tan(D / 2) + 0.01, b = r1 * Math.tan(D / 2) + 0.01, dz = r1 - r0, m = (f + b) / 2;
  for (let i = 0; i < N; i++) {
    if (!ok[i]) continue; const a = i * D, end = [!ok[(i + 1) % N], !ok[(i + N - 1) % N]]; // local −X is the next bearing round
    g.at(cx + Math.sin(a) * r0, 0.14, cz - Math.cos(a) * r0, a + Math.PI).flood(0.34, 1);
    k.arches(-f, f, 0, 5.6, 1, 0, { layer: 'plain', col: S, k: 0.5, spring: 0.55, depth: 0.9, w: 0.68, back: 2.4, lit: 0.8 }); g.mat('plain', S).ceil(-f, 0, f, 3.4, 5.55);
    g.mat('sash', S, { lit: 0.42, seed: i * 7 }).wall(f, 0, -f, 0, 5.6, 14.6, 1, 2); g.mat('plain', T);
    for (const [y, h, d] of [[5.4, 0.55, 0.5], [9.9, 0.35, 0.3], [14.4, 0.8, 0.9]]) g.box(-f - 0.05, y, -d, f + 0.05, y + h, 0, 4, { back: false, left: end[0], right: end[1], bottom: true });
    g.box(-f, 5.9, -0.28, -f + 0.42, 14.4, 0, 4, { back: false, top: false }).box(-f, 15.2, -0.2, f, 16.1, 0.2, 4); if (i % 3 === 0) k.pinnacle(0, 0, 16.1, 2, T, 0.55);
    g.mat('tiles', '#cf9a84').quad([f, 15.2, 0.2], [-f, 15.2, 0.2], [-m, 19, dz / 2], [m, 19, dz / 2], 0, 0, 1.3, 2).quad([-b, 15.2, dz], [b, 15.2, dz], [m, 19, dz / 2], [-m, 19, dz / 2], 0, 0, 1.3, 2);
    g.mat('sash', S, { lit: 0.3, seed: i }).wall(-b, dz, b, dz, 0, 15.2, 1, 3);
    if (end[0]) { g.mat('sash', S, { lit: 0.3, seed: i }).wall(-f, 0, -b, dz, 0, 15.2, 3, 3); g.mat('plain', S).tri([-f, 15.2, 0], [-b, 15.2, dz], [-m, 19, dz / 2]); }
    if (end[1]) { g.mat('sash', S, { lit: 0.3, seed: i }).wall(b, dz, f, 0, 0, 15.2, 3, 3); g.mat('plain', S).tri([b, 15.2, dz], [f, 15.2, 0], [m, 19, dz / 2]); }
    const mx = cx + Math.sin(a) * rm, mz = cz - Math.cos(a) * rm; F.claim(mx, mz, 2.6, 4.4, a, 'horniman_ring'); colliders.addBox(mx, mz, 2.2, 4.1, a, { y1: 17, tag: 'building' }); masses.push({ x: mx, z: mz, hx: 2.4, hz: 4.2, heading: a, h: 17 });
  }
  globalThis.__hornimanRing = ok.map((o) => (o ? '#' : '.')).join('');
  // Garden: iron railings between stone piers, four gates, radial paths, a central fountain.
  g.at(cx, 0.14, cz, 0).flood(0); const R = 21.9, M = 144;
  for (let i = 0; i < M; i++) {
    const a = ((i + 0.5) / M) * TAU, q = a / (Math.PI / 2); if (Math.abs(q - Math.round(q)) < 0.06) continue; const x = Math.sin(a) * R, z = -Math.cos(a) * R;
    g.mat('metal', '#2b332c').push(x, 0, z, a); for (const y of [0.25, 1.35]) g.box(-0.49, y, -0.03, 0.49, y + 0.07, 0.03, 2, { left: false, right: false }); for (const u of [-0.36, -0.12, 0.12, 0.36]) g.box(u - 0.025, 0, -0.025, u + 0.025, 1.65, 0.025, 2, { top: false }); g.pop();
    if (i % 3 === 1) colliders.addBox(cx + x, cz + z, 1.45, 0.12, a, { y1: 1.6, tag: 'railing' });
  }
  for (let q = 0; q < 4; q++) for (const s of [-1, 1]) { const a = (q * Math.PI) / 2 + s * 0.105; g.mat('plain', T).push(Math.sin(a) * R, 0, -Math.cos(a) * R, a).cbox(0, 0, 0, 0.8, 2.5, 0.8, 3).cbox(0, 2.5, 0, 1.05, 0.22, 1.05, 3, { bottom: true }).pop(); g.dome(Math.sin(a) * R, -Math.cos(a) * R, 0.36, 2.72, { seg: 10, rows: 4, ribs: 2 }); }
  g.mat('steps', '#d9c9a6'); for (let q = 0; q < 4; q++) { g.push(0, 0, 0, (q * Math.PI) / 2); g.floor(-1.3, -R, 1.3, -4.4, 0.05, 3); g.pop(); } g.lathe(0, 0, [[6.4, 0.05], [0, 0.055]], 28, 8);
  g.flood(0.5, 1); g.mat('plain', T).lathe(0, 0, [[3.6, 0], [3.7, 0.6], [3.3, 0.7], [3.2, 0.4]], 24, 8); g.mat('smooth', '#4f8a92').lathe(0, 0, [[3.3, 0.5], [0, 0.52]], 20, 3); g.mat('smooth', '#e8e0ca').lathe(0, 0, [[0.7, 0.4], [0.35, 0.9], [0.3, 1.8], [1.4, 2.3], [1.45, 2.45], [0.3, 2.4], [0.2, 3.2], [0.6, 3.5], [0.1, 3.6], [0, 4.2]], 16, 6); g.flood(0);
}

// ---------- Ballard Estate: the Port Trust corner block with its cupola ----------
export function portTrust(g, k, box, hw, hd) {
  const S = '#f0d9a4', T = '#fff0cc', D = '#c9ab72', F = -hd; g.flood(0.55, 6);
  k.mass(-hw, F, hw, hd, 0, 6, 'plain', D, { roof: null }); k.arches(-hw, hw, 0, 5.8, 9, F - 0.7, { layer: 'plain', col: D, k: 0.5, spring: 0.6, depth: 0.7 });
  k.mass(-hw, F, hw, hd, 6, 20.5, 'sash', S, { bw: 3.6, fh: 4.8, lit: 0.45, seed: 71, roof: null }); for (const [y, h, d] of [[5.8, 0.6, 0.9], [15.4, 0.35, 0.35], [20.2, 1.0, 1.2]]) k.cornice(-hw, F, hw, hd, y, h, d, T); g.mat('tiles', '#cf9a84').hip(-hw, F, hw, hd, 21.2, 4.5, 6, 3);
  for (let i = -4; i <= 4; i++) if (Math.abs(i) > 1) k.column((i * hw) / 4.4, F - 0.5, 0.5, 6.4, 20.2, T); // giant order
  k.mass(-5.5, F - 1.6, 5.5, F + 9, 0, 23, 'plain', S, { roof: 'plain', roofCol: T }); g.mat('plain', T).archPanel(-5.5, 5.5, 0, 14, 4.6, 7, 0.5, F - 2.2, 0.6, 4, 7); g.mat('door', '#8a6438', { lit: 0.9 }).wall(2.3, F - 1.7, -2.3, F - 1.7, 0, 7, 1, 1); g.mat('sash', S, { lit: 0.9 }).wall(3.4, F - 1.7, -3.4, F - 1.7, 14.4, 19.6, 2, 1);
  k.cornice(-5.5, F - 1.6, 5.5, F + 9, 22.4, 0.8, 0.8, T); g.mat('plain', T).gable(-6, F - 2.4, 6, F + 2, 23.2, 3.4, 'z', 4, true);
  // Drum, ring of columns and a stone cupola.
  const z = F + 4.6; g.mat('plain', S).cyl(0, z, 4.6, 23, 26, 20, 8); g.mat('sash', S, { lit: 0.8 }).lathe(0, z, [[3.3, 26], [3.3, 31]], 20, 8, 0, TAU, 1); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; k.column(Math.sin(a) * 4.1, z + Math.cos(a) * 4.1, 0.34, 26, 31, T); } g.mat('plain', T).lathe(0, z, [[3.2, 30.9], [4.9, 31], [4.9, 31.7], [4, 32]], 24, 8);
  g.mat('smooth', '#e9d8ae').dome(0, z, 4.1, 31.9, { squash: 1.05, seg: 24, ribs: 12, rows: 8 }); g.mat('plain', T).prism(0, z, 0.8, 36, 38, 8, 0.4, 0.5); g.dome(0, z, 0.9, 38, { squash: 1.1, seg: 10, rows: 4, finial: 2.6 }); g.flood(0); box(0, 0, hw, hd, 22);
}

// ---------- Malabar Hill (world coordinates) ----------
// Spine from the mainland behind Chowpatty round to Raj Bhavan point: x, z, half-width on the
// bay side, half-width on the ocean side, crest height.
const SPINE = [[-1140, -668, 26, 40, 2], [-1158, -640, 70, 90, 20], [-1178, -605, 86, 112, 36], [-1205, -560, 88, 116, 44], [-1235, -505, 80, 105, 42], [-1262, -450, 70, 95, 36], [-1290, -390, 50, 64, 25], [-1312, -330, 26, 34, 12], [-1325, -290, 7, 8, 1]];
const NORTH = [[-800, -1330, 60, 60, 12], [-930, -1300, 110, 100, 30], [-1070, -1285, 125, 110, 42], [-1210, -1280, 125, 110, 40], [-1330, -1250, 90, 90, 24], [-1420, -1220, 20, 24, 2]];
export function malabar(g, l, SP = SPINE) {
  if (SP === SPINE) malabar(g, l, NORTH);
  const R = l.rng, n = SP.length - 1, cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const at = (t) => { const f = Math.max(0, Math.min(n - 1e-4, t * n)), i = Math.floor(f), u = f - i, q = (j) => SP[Math.max(0, Math.min(n, j))]; return [0, 1, 2, 3, 4].map((c) => cr(q(i - 1)[c], q(i)[c], q(i + 1)[c], q(i + 2)[c], u)); };
  // Point on the hill: t along the spine, s across (−1 bay shore … 1 ocean shore).
  const hill = (t, s) => {
    const p = at(t), a = at(t - 0.01), b = at(t + 0.01), dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L;
    const w = (s < 0 ? p[2] : p[3]) * (1 + 0.10 * Math.sin(t * 47) + 0.06 * Math.sin(t * 91 + 1)), q = Math.min(1, Math.abs(s));
    const h = p[4] * Math.pow(1 - q * q, 0.72) * (1 + 0.10 * Math.sin(t * 33 + s * 4) + 0.07 * Math.sin(t * 71 - s * 7)) - 3.5 * Math.pow(q, 8);
    return [p[0] + nx * s * w, h, p[1] + nz * s * w];
  };
  g.at(0, 0, 0, 0).flood(0);
  const A = 90, B = 20, P = []; for (let i = 0; i <= A; i++) { const r = []; for (let j = 0; j <= B; j++) r.push(hill(i / A, (j / B) * 2 - 1)); P.push(r); }
  const base = g.v;
  for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    const a = P[Math.max(0, i - 1)][j], b = P[Math.min(A, i + 1)][j], c = P[i][Math.max(0, j - 1)], d = P[i][Math.min(B, j + 1)], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]];
    const m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = (Math.hypot(...m) || 1) * (m[1] < 0 ? -1 : 1), q = P[i][j];
    if (q[1] < 3.2) g.mat('rustic', '#7d6f5b'); else g.mat('plain', (i * 7 + j * 3) % 5 ? '#33472a' : '#3d5030'); g.vert(q[0], q[1], q[2], m[0] / L, m[1] / L, m[2] / L, i * 2.5, j * 2.2);
  }
  for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = base + i * (B + 1) + j, b = a + B + 1, p = P[i][j], q = P[i + 1][j], r = P[i][j + 1]; if ((q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]) > 0) { g.idx(a, b, b + 1); g.idx(a, b + 1, a + 1); } else { g.idx(a, b + 1, b); g.idx(a, a + 1, b + 1); } }
  // Buildings: bungalows and low flats among the trees, taller blocks along the crest.
  const taken = [], put = (t, s, w, d, h, layer, col, lit, roof) => {
    const p = hill(t, s); for (const q of taken) if (Math.hypot(q[0] - p[0], q[1] - p[2]) < (q[2] + w) * 0.62) return; taken.push([p[0], p[2], w]);
    const q = hill(t + 0.01, s); g.push(p[0], p[1] - 5, p[2], Math.atan2(q[2] - p[2], q[0] - p[0]) + R.range(-0.25, 0.25)); g.mat(layer, col, { lit, seed: R.int(0, 255) }); g.ring([[w / 2, -d / 2], [-w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]], 0, h + 5, 3.6, 3.4);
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
  const cols = ['#f4ecdc', '#e8dcc4', '#fff8ea', '#e2e2dc', '#f0d8b8', '#dfe4e2'], tall = ['modern', 'ribbon', 'modern', 'grid'];
  for (let i = 0; i < (south ? 20 : 14); i++) put(0.12 + 0.60 * ((i + R.range(0.1, 0.9)) / 34), R.range(-0.42, 0.12), R.range(11, 17), R.range(10, 14), [30, 88, 44, 62, 24, 104, 50, 36, 74, 28, 58][(i * 4) % 11] * R.range(0.88, 1.12), R.pick(tall), R.pick(cols), 0.5);
  const south = SP === SPINE;
  // Raj Bhavan: white bungalows with tiled roofs under the trees at the point, and the flag.
  if (south) for (const [t, s, w] of [[0.86, -0.35, 26], [0.895, -0.3, 20], [0.925, -0.2, 16], [0.84, -0.7, 14]]) put(t, s, w, 12, 8, 'verandah', '#ffffff', 0.9, true);
  for (let i = 0; i < (south ? 40 : 24); i++) put(R.range(0.08, 0.82), R.range(-0.84, -0.12), R.range(10, 20), R.range(9, 13), R.range(8, 18), R.pick(['deco', 'modern', 'verandah']), R.pick(cols), 0.55, R.chance(0.35));
  if (south) { const p = hill(0.905, 0.05); g.push(p[0], p[1], p[2], 2.2); g.mat('metal', '#f4f4f0').cbox(0, 0, 0, 0.5, 26, 0.5, 3); ['#1d6b34', '#f2f0ea', '#e0741c'].forEach((c, i) => g.mat('smooth', c).box(0, 20.2 + i * 1.6, -0.05, 7, 21.8 + i * 1.6, 0.05, 3, { bottom: true })); g.pop(); }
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
  for (let i = 0; i < (south ? 760 : 420); i++) { const t = Math.pow(R.next(), 0.9) * 0.985, s = R.range(-0.95, 0.3), p = hill(t, s); if (p[1] < 1.2 || false) continue; const r = R.range(6.6, 11.6); crown(p[0], p[1] - 2, p[2], r, r * R.range(0.95, 1.3)); }
  // Walkeshwar Road: the necklace carries on along the foot of the hill.
  if (south) for (let i = 0; i < 22; i++) { const p = hill(0.2 + (i / 22) * 0.68, -0.955), y = Math.max(5, p[1] + 5); g.mat('metal', '#4a4a48').box(p[0] - 0.15, p[1] - 3, p[2] - 0.15, p[0] + 0.15, y, p[2] + 0.15, 3); l.glow(p[0], y + 0.6, p[2], 0xffb060, 3.4, 1.1); }
}

// Lokmanya Tilak's statue at the head of Chowpatty beach.
export function tilak(g, colliders, x, z, heading) {
  g.at(x, 0.1, z, heading).flood(0.35, 1); g.mat('steps', '#e0d6c0'); g.prism(0, 0, 4.6, 0, 0.35, 8, 1, 0.1); g.prism(0, 0, 3.8, 0.35, 0.7, 8, 1, 0.1); g.mat('plain', '#c9574a').box(-1.3, 0.7, -1.3, 1.3, 4.4, 1.3, 4); g.mat('plain', '#fff0d0').box(-1.55, 4.4, -1.55, 1.55, 4.75, 1.55, 4, { bottom: true });
  figure(g, 0, 4.75, 0, 4.2, 0, { col: '#3b2f24' }); g.mat('smooth', '#3b2f24').lathe(0, 0, [[0.3, 8.75], [0.34, 8.95], [0.24, 9.15], [0, 9.2]], 10, 2); g.flood(0); colliders.addBox(x, z, 2.6, 2.6, heading, { y1: 6, tag: 'statue' });
}

// ---------- Arcaded street blocks: D. N. Road and the Causeway ----------
// The footpath runs under a tall stone arcade; galleries above, a gabled centre and domed corners.
export function arcadeBlock(g, k, box, hw, hd, { S, T, D, h = 20.2, bay = 4.6, onion = true, arch = 0.85, wall = 'verandah', awn = 0 }) {
  const n = Math.max(3, Math.round((2 * hw) / bay) | 1), w = (2 * hw) / n; g.flood(0.34, 6);
  k.arches(-hw, hw, 0, 7, n, -hd, { layer: 'banded', col: S, depth: 1.0, k: arch, w: 0.74, spring: 0.52, back: 2.3 }); g.mat('plain', T).ceil(-hw, -hd + 0.9, hw, -hd + 3.4, 6.9);
  for (const s of [-1, 1]) { g.push(s * hw, 0, -hd + 1.7, s < 0 ? -Math.PI / 2 : Math.PI / 2); g.mat('banded', S).archPanel(-1.7, 1.7, 0, 7, 2.4, 3.6, arch, 0, 0.6, 4, 6, true); g.pop(); }
  k.mass(-hw, -hd + 3.3, hw, hd, 0, 7, 'gothic', S, { bw: w, fh: 7, front: false, roof: null }); k.mass(-hw, -hd, hw, hd, 7, h, wall, S, { bw: w, fh: 4.4, lit: 0.5, seed: 13, back: true, sides: 'gothic' });
  for (let y = 6.8; y < h; y += 4.4) k.cornice(-hw, -hd, hw, hd, y, 0.4, 0.45, T); k.cornice(-hw, -hd, hw, hd, h - 0.2, 0.6, 0.8, T); k.parapet(-hw, -hd, hw, hd, h + 0.4, 1.1, T);
  for (let i = 0; i <= n; i++) { const x = -hw + i * w; g.mat('plain', T).box(x - 0.28, 0, -hd - 0.35, x + 0.28, h, -hd, 4, { back: false }); if (i && i < n) k.pinnacle(x, -hd + 0.1, h + 0.4, 2.8, T, 0.5); }
  // Projecting centre with a steep gable and a rose, and a round corner tower at either end.
  g.mat('gothic', S, { lit: 0.6, seed: 5 }).box(-w * 0.75, 7, -hd - 1.3, w * 0.75, h + 3, -hd + 1, 4.4, { bottom: true, top: false }); g.mat('plain', T).gable(-w * 0.85, -hd - 1.5, w * 0.85, -hd + 5, h + 3, w * 1.1, 'z', 4, true); k.pinnacle(0, -hd - 1.2, h + 3 + w * 1.05, 2.6, T, 0.5);
  for (const s of [-1, 1]) { k.turret(s * hw, -hd + 0.6, 2.5, 7, h + 4.6, { cap: onion ? 'onion' : 'dome', capH: 4.2, layer: wall, col: S, capCol: D, lit: 0.6, finial: 2.2 }); g.mat('plain', T).spire(s * hw, -hd + 0.6, 2.6, 7, -2.6, 8); }
  if (awn) for (let i = 0; i < n; i++) {
    const a = -hw + i * w + 0.25, e = a + w - 0.5, col = ['#d2402e', '#1f6fb0', '#2f8f5a', '#e08a1e'][(i + awn) % 4], m = 6;
    for (let j = 0; j < m; j++) { const u = a + ((e - a) * j) / m, v = a + ((e - a) * (j + 1)) / m; g.mat('plain', j % 2 ? '#fff8ec' : col); g.quad([v, 2.75, -hd - 2.3], [u, 2.75, -hd - 2.3], [u, 3.7, -hd - 0.3], [v, 3.7, -hd - 0.3], 0, 0, 1, 1); g.quad([u, 2.72, -hd - 2.3], [v, 2.72, -hd - 2.3], [v, 3.67, -hd - 0.3], [u, 3.67, -hd - 0.3], 0, 0, 1, 1); g.quad([v, 2.42, -hd - 2.3], [u, 2.42, -hd - 2.3], [u, 2.75, -hd - 2.3], [v, 2.75, -hd - 2.3], 0, 0, 1, 0.3); }
    if ((i + awn) % 3 === 0) continue; // a gap to walk in by
    const x = (a + e) / 2; g.mat('plain', '#6b4a30').cbox(x, 0, -hd - 0.5, 1.9, 0.8, 0.8, 3); g.mat('plain', '#e9dcc0').cbox(x, 0.8, -hd - 0.5, 2.1, 0.08, 1.0, 3);
    for (let j = 0; j < 5; j++) { g.mat('plain', ['#e2b23a', '#c23a6a', '#3a8fb8', '#e8e2d2', '#7a3a9a', '#4a9a4a'][(i * 3 + j + awn) % 6]); g.cbox(x - 0.8 + j * 0.4, 0.88, -hd - 0.5, 0.3, 0.12 + ((i + j) % 3) * 0.12, 0.6, 2); if (j < 4) g.cbox(x - 0.6 + j * 0.4, 1.75, -hd - 0.25, 0.3, 0.85, 0.05, 2); }
  }
  g.flood(0); box(0, 1.7, hw, hd - 1.7, h);
}

// ---------- Edwardian office block: rusticated base, giant pilasters, a mansard and corner turrets ----------
export function edwardBlock(g, k, box, hw, hd, [S, T, D], h, seed) {
  const F = -hd, n = 7, w = (2 * hw) / n, B = 5.4, up = Math.max(2, Math.round((h - B) / 4)); g.flood(0.42, 6);
  k.mass(-hw, F, hw, hd, 0, B, 'rustic', S, { bw: 1.35, fh: 1.35, roof: null, front: false }); k.arches(-hw, hw, 0, B, n, F, { layer: 'plain', col: S, k: 0.5, spring: 0.52, depth: 0.7, w: 0.62 }); g.mat('plain', T); for (const y of [0.9, 1.9, 2.9]) g.box(-hw, y, F - 0.08, hw, y + 0.08, F, 4, { back: false });
  k.mass(-hw, F, hw, hd, B, h, seed % 2 ? 'archwin' : 'sash', S, { bw: w, fh: (h - B) / up, lit: 0.5, seed: 60 + seed, roof: null });
  k.cornice(-hw, F, hw, hd, B - 0.2, 0.7, 0.55, T); k.cornice(-hw, F, hw, hd, h - 4.2, 0.35, 0.35, T); k.cornice(-hw, F, hw, hd, h - 0.4, 0.9, 1.1, T); k.parapet(-hw, F, hw, hd, h + 0.5, 1.0, T);
  for (let i = 1; i < n; i++) if (i !== 3 && i !== 4) g.mat('plain', T).box(-hw + i * w - 0.35, B + 0.5, F - 0.4, -hw + i * w + 0.35, h - 4.2, F, 4, { back: false });
  g.mat('ribs', '#7d8890').hip(-hw + 0.6, F + 0.6, hw - 0.6, hd - 0.6, h + 0.5, 4.6, 2.2, 3); g.mat('plain', '#8f949a').floor(-hw + 2.8, F + 2.8, hw - 2.8, hd - 2.8, h + 5.1);
  // Centre: a two-storey arch under a segmental pediment; the date and the lamp go over the door.
  g.mat('plain', S).box(-w * 0.8, B, F - 1.1, w * 0.8, h + 2.2, F + 2, 4, { bottom: true }); g.mat('plain', T).archPanel(-w * 0.8, w * 0.8, B + 0.6, h - 1, w * 0.95, B + 6.5, 0.5, F - 1.5, 0.5, 4, 8); g.mat('sash', S, { lit: 0.8, seed }).wall(w * 0.6, F - 1.14, -w * 0.6, F - 1.14, B + 0.6, h - 1.4, 2, up);
  g.mat('plain', T).gable(-w * 0.95, F - 1.8, w * 0.95, F + 2, h + 2.2, 2.4, 'z', 4, true); k.pinnacle(0, F - 1.2, h + 4.4, 2.2, T, 0.5);
  for (const x of [-2 * w, 2 * w]) { g.mat('sash', S, { lit: 0.5 }).box(x - 1.2, h + 0.9, F + 0.4, x + 1.2, h + 3.6, F + 3, 2.6, { top: false }); g.mat('plain', T).gable(x - 1.5, F + 0.1, x + 1.5, F + 3.4, h + 3.6, 1.3, 'z', 3, true); }
  // Round corner turrets with copper domes.
  for (const s of [-1, 1]) {
    const x = s * hw, z = F; g.mat('rustic', S).cyl(x, z, 2.5, 0, B, 14, 11, false, 4); g.mat('sash', S, { lit: 0.5, seed: 5 }).lathe(x, z, [[2.5, B], [2.5, h + 2.8]], 14, 7, 0, TAU, up + 1); g.mat('plain', T); for (const y of [B - 0.2, h - 0.4, h + 2.6]) g.lathe(x, z, [[2.4, y], [3.1, y + 0.1], [3.1, y + 0.6], [2.4, y + 0.7]], 14, 8);
    g.mat('ribs', D).dome(x, z, 2.6, h + 3.3, { squash: 1.25, bulge: 0.06, seg: 14, ribs: 7, rows: 6 }); g.mat('plain', T).prism(x, z, 0.55, h + 6.4, h + 7.6, 6, 0.4, 0.4); g.mat('ribs', D).dome(x, z, 0.65, h + 7.6, { squash: 1.2, seg: 8, rows: 3, finial: 1.8 });
  }
  g.flood(0); box(0, 0, hw, hd, h);
}

// What stands on Chowpatty: two lines of bhel, kulfi and pav bhaji stalls under striped canvas, two
// merry-go-rounds a man pushes round by hand, balloon sellers' poles and a pony cart for joyrides.
export function chowpattyFair(g, colliders, x, z, heading) {
  const C = Math.cos(heading), S = Math.sin(heading), solid = (u, v, a, b, y1, tag = 'stall') => colliders.addBox(x + u * C - v * S, z + u * S + v * C, a, b, heading, { y1, tag });
  const cols = ['#d8342c', '#f2b01e', '#1f7fb8', '#2f9e58', '#d8568a', '#e8762c'], bar = (a, b, r) => tube(g, [[...a, r], [...b, r]], 5); g.at(x, 0.05, z, heading).flood(0.5, 1);
  for (let i = 0; i < 10; i++) {
    const u = ((i % 5) - 2) * 3.5, back = i > 4, v = back ? 5.2 : -1.2, c = cols[(i * 5 + 1) % 6], e = back ? -1 : 1; g.push(u, 0, v, back ? 0 : Math.PI); void e;
    g.mat('plain', cols[(i * 2) % 6]).box(-1.45, 0, -0.5, 1.45, 0.92, 0.35, 3); g.mat('metal', '#d6d3ca').box(-1.5, 0.92, -0.6, 1.5, 0.98, 0.45, 2); g.mat('plain', '#6e4a2c'); for (const px of [-1.5, 1.5]) for (const pz of [-0.9, 1.5]) g.cbox(px, 0, pz, 0.07, 2.35, 0.07, 2);
    for (let j = 0; j < 8; j++) { const a = -1.7 + j * 0.425, b = a + 0.425; g.mat('plain', j % 2 ? '#f1ead8' : c); for (const [z0, y0, z1, y1] of [[-1.35, 2.15, 0.3, 2.75], [0.3, 2.75, 1.7, 2.2]]) { g.quad([b, y0, z0], [a, y0, z0], [a, y1, z1], [b, y1, z1], 0, 0, 0.2, 0.5); g.quad([a, y0 - 0.02, z0], [b, y0 - 0.02, z0], [b, y1 - 0.02, z1], [a, y1 - 0.02, z1], 0, 0, 0.2, 0.5); } g.quad([b, 1.92, -1.35], [a, 1.92, -1.35], [a, 2.15, -1.35], [b, 2.15, -1.35], 0, 0, 0.2, 0.1); }
    g.mat('smooth', '#f7efd8').box(-1.4, 2.28, -1.42, 1.4, 2.7, -1.38, 3); g.mat('plain', c); for (let j = 0; j < 6; j++) g.box(-1.2 + j * 0.42, 2.4, -1.44, -0.94 + j * 0.42, 2.58, -1.42, 1); g.mat('panel', '#ffe2a8', { lit: 1 }).cbox(0, 2.05, -0.2, 0.9, 0.05, 0.08, 1, { bottom: true });
    for (let j = 0; j < 5; j++) { g.mat('plain', ['#d98a1c', '#b5371d', '#5f8a2a', '#e3c25a', '#efe4cc'][(j + i) % 5]).lathe(-1.1 + j * 0.55, -0.1, [[0.24, 0.98], [0.17, 1.16], [0, 1.3]], 8, 1); } g.pop(); solid(u, v, 1.5, 0.6, 1.3);
  }
  for (const [u, v, h] of [[-12.2, 1.6, 0.4], [12.4, 2.4, 1.1]]) { // merry-go-rounds, 2.3 m arms, canvas top
    g.push(u, 0, v, h); g.mat('smooth', '#e9e4d6'); bar([0, 0, 0], [0, 3.2, 0], 0.09); g.mat('plain', '#7a5a34').lathe(0, 0, [[0.9, 0], [0.75, 0.3], [0, 0.32]], 10, 2);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, b = ((i + 1) / 12) * TAU, p = [Math.sin(a) * 2.5, 2.45, -Math.cos(a) * 2.5], q = [Math.sin(b) * 2.5, 2.45, -Math.cos(b) * 2.5], t = [0, 3.3, 0]; g.mat('plain', i % 2 ? '#f1ead8' : cols[(i >> 1) % 3]); g.tri(p, q, t); g.tri(q, p, t); g.quad([q[0], 2.2, q[2]], [p[0], 2.2, p[2]], p, q, 0, 0, 0.3, 0.1); g.quad([p[0], 2.2, p[2]], [q[0], 2.2, q[2]], q, p, 0, 0, 0.3, 0.1); }
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; g.mat('smooth', '#e9e4d6'); bar([0, 2.42, 0], [Math.sin(a) * 2.3, 2.42, -Math.cos(a) * 2.3], 0.04); g.push(Math.sin(a) * 2.0, 0, -Math.cos(a) * 2.0, a + Math.PI / 2); bar([0, 0.45, 0], [0, 2.42, 0], 0.025); // a painted horse
      g.mat('smooth', cols[i]).box(-0.13, 0.75, -0.42, 0.13, 1.05, 0.4, 1, { bottom: true }).box(-0.08, 0.95, -0.62, 0.08, 1.42, -0.4, 1).box(-0.07, 1.25, -0.84, 0.07, 1.42, -0.6, 1, { bottom: true }); for (const lx of [-0.09, 0.09]) for (const lz of [-0.36, 0.34]) g.box(lx - 0.035, 0.38, lz - 0.05, lx + 0.035, 0.76, lz + 0.05, 1); g.mat('plain', '#f2c21e').box(-0.15, 1.05, -0.15, 0.15, 1.11, 0.2, 1); g.pop(); }
    g.pop(); solid(u, v, 1.9, 1.9, 2.2, 'ride');
  }
  for (const [u, v] of [[-7.5, -5], [1.5, -5.6], [9.5, -4.6]]) { g.mat('plain', '#8a6a42'); bar([u, 0, v], [u, 2.0, v], 0.025); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.22 + 0.4 * Math.sqrt((i + 1) / 16), y = 2.0 + ((i * 7) % 16) * 0.075; g.mat('smooth', cols[(i * 5) % 6]).lathe(u + Math.sin(a) * r, v + Math.cos(a) * r, [[0, y], [0.14, y + 0.09], [0.17, y + 0.22], [0.12, y + 0.35], [0, y + 0.4]], 7, 1); } }
  { // pony cart
    g.push(16.5, 0, -3.4, 0.5); g.mat('smooth', '#b8261a').box(-0.7, 0.85, 0.2, 0.7, 1.35, 1.9, 2, { bottom: true }); g.mat('plain', '#f2b01e').box(-0.74, 1.35, 0.16, 0.74, 1.42, 1.94, 2); for (const px of [-0.68, 0.68]) for (const pz of [0.25, 1.85]) g.cbox(px, 1.4, pz, 0.05, 1.05, 0.05, 1); g.mat('plain', '#1f7fb8').box(-0.85, 2.42, 0, 0.85, 2.52, 2.1, 2, { bottom: true });
    for (const sx of [-0.8, 0.8]) for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU, b = ((i + 1) / 14) * TAU; g.mat('plain', '#5a2a1a'); bar([sx, 0.62 + Math.cos(a) * 0.6, 1.05 + Math.sin(a) * 0.6], [sx, 0.62 + Math.cos(b) * 0.6, 1.05 + Math.sin(b) * 0.6], 0.04); if (i % 2) bar([sx, 0.62, 1.05], [sx, 0.62 + Math.cos(a) * 0.6, 1.05 + Math.sin(a) * 0.6], 0.022); }
    g.mat('plain', '#7a5230'); for (const sx of [-0.36, 0.36]) bar([sx, 0.95, 0.3], [sx, 0.95, -2.2], 0.03); g.mat('plain', '#e6dccb').box(-0.24, 0.8, -2.1, 0.24, 1.3, -0.7, 1, { bottom: true }).box(-0.13, 1.15, -2.45, 0.13, 1.8, -2.0, 1).box(-0.1, 1.5, -2.85, 0.1, 1.78, -2.4, 1, { bottom: true }); for (const lx of [-0.16, 0.16]) for (const lz of [-1.95, -0.85]) g.box(lx - 0.06, 0, lz - 0.07, lx + 0.06, 0.82, lz + 0.07, 1); g.mat('plain', '#3a2a20').box(-0.04, 0.6, -0.7, 0.04, 1.2, -0.6, 1).box(-0.03, 1.45, -2.1, 0.03, 1.9, -1.94, 1); g.pop(); solid(16.5, -3.4, 1.0, 2.2, 2.4, 'cart');
  }
  g.flood(0);
}

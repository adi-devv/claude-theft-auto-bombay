// The museum's central hall at Kala Ghoda: an octagon of columns, a few exhibits, a plaque by each.
import { Room, signSheet, board } from './room-kit.js';
import { range, mulberry, shell, doorway } from './rooms.js';
import { bust, plinth } from './rooms-library.js';

const PI = Math.PI, SIZE = [20, 22, 8.5], [W, D, H] = SIZE, X = W / 2, Z = D / 2;
const SPOTS = [[0, 0], [-6.6, -5.5], [6.6, -5.5], [-6.6, 4.5], [6.6, 4.5], [0, -8.6]];
const PLAQUES = [
  [0, 2.1, 'Dancing figure', 'Bronze in the manner of the Chola casters of Tamil Nadu, who poured each figure once and then broke the mould.'],
  [-4.9, -5.5, 'Seals of the Indus', 'Copies of soapstone seals from the Indus cities, about 2500 BCE. Nobody has yet read the signs above the bull.'],
  [4.9, -5.5, 'Pots from the Deccan', 'Painted jars of the kind dug up at Jorwe and Inamgaon in Maharashtra, over three thousand years old.'],
  [-4.9, 4.5, 'A coasting dhow', 'Teak model of the boats that worked between Bombay, Kutch and the Gulf until engines came.'],
  [4.9, 4.5, 'Head of a scholar', 'Marble, about 1880. The sitter’s name was lost when the old labels were eaten by white ants.'],
  [0, -7.0, 'Guardian stone', 'Basalt, in the style of the Deccan cave temples. The rock is the same black trap the city stands on.'],
];

function build(m) {
  const k = new Room(), r = mulberry(9), STONE = '#b7a88c';
  const cards = PLAQUES.map(([, , t], i) => [`p${i}`, 300, 190, board('#f1ead8', '#2c2119', [[t, 0.13, 'bold Georgia, serif'], ['————', 0.08], ['Please do not touch', 0.07, 'italic Georgia, serif']])]);
  const S = signSheet(1024, [...cards, ['name', 1000, 100, board('#3a2a1c', '#ecd9a6', [['SCULPTURE & ANTIQUITIES', 0.5, 'bold Georgia, serif']])], ['seal', 200, 200, (x, w, h) => { x.fillStyle = '#c9b893'; x.fillRect(0, 0, w, h); x.fillStyle = '#6e5c3e'; x.beginPath(); x.ellipse(w * 0.5, h * 0.62, w * 0.3, h * 0.13, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(w * 0.77, h * 0.5, w * 0.1, h * 0.08, 0.5, 0, 7); x.fill(); for (const q of [0.27, 0.37, 0.62, 0.7]) x.fillRect(w * q, h * 0.68, w * 0.05, h * 0.22); x.lineWidth = 6; x.strokeStyle = '#6e5c3e'; x.beginPath(); x.arc(w * 0.84, h * 0.36, w * 0.1, 1.2, 3.6); x.stroke(); for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(w * (0.14 + i * 0.16), h * 0.1); x.lineTo(w * (0.2 + i * 0.16), h * 0.27); x.moveTo(w * (0.22 + i * 0.16), h * 0.1); x.lineTo(w * (0.14 + i * 0.16), h * (0.2 + (i % 2) * 0.07)); x.stroke(); } }]]);
  m.uniforms.uSign.value = S.tex; const uv = S.uv;
  shell(k, SIZE, { floor: 'marble', floorCol: '#cfc4ae', wall: '#d8ccb0', ceil: '#eee7d6' });
  k.at().mat('stone', '#6f4d3a'); for (const [a, b] of [[3.4, 3.55], [8.6, 8.75]]) for (const i of range(8)) { const p = (j, q) => [Math.sin((j * PI) / 4 + PI / 8) * q, 0.012, Math.cos((j * PI) / 4 + PI / 8) * q]; k.quad(p(i, a), p(i, b), p(i + 1, b), p(i + 1, a)); }
  // Eight columns carrying pointed arches, with a gallery band above.
  const cp = (i) => [Math.sin((i * PI) / 4 + PI / 8) * 6.1, Math.cos((i * PI) / 4 + PI / 8) * 6.1];
  for (const i of range(8)) {
    const [x, z] = cp(i), [x1, z1] = cp(i + 1), mx = (x + x1) / 2, mz = (z + z1) / 2, L = Math.hypot(x1 - x, z1 - z), h = Math.atan2(-mx, mz); k.at(x, 0, z).mat('stone', STONE).lathe(0, 0, 0, [[0.5, 0], [0.5, 0.2], [0.36, 0.34], [0.3, 0.5], [0.28, 4.3], [0.34, 4.4], [0.3, 4.5], [0.5, 4.85], [0.5, 5.0]], 8); k.solid(0, 0, 0.75, 0.75, H);
    k.at(mx, 0, mz, h).mat('stone', '#c4b596'); const n = 10, c = (j) => { const u = Math.abs((j / n) * 2 - 1); return [((j / n) - 0.5) * L, 5.0 + 1.35 * Math.pow(1 - Math.pow(u, 2.2), 0.62)]; };
    for (const j of range(n)) { const [a, ya] = c(j), [b, yb] = c(j + 1); for (const s of [-1, 1]) s > 0 ? k.quad([a, ya, 0.18], [b, yb, 0.18], [b, 6.9, 0.18], [a, 6.9, 0.18]) : k.quad([b, yb, -0.18], [a, ya, -0.18], [a, 6.9, -0.18], [b, 6.9, -0.18]); k.quad([a, ya, -0.18], [b, yb, -0.18], [b, yb, 0.18], [a, ya, 0.18]); }
    k.mat('plain', '#e2d8c0').box(0, 6.9, 0, L + 0.3, 0.3, 0.6, '').box(0, 7.2, 0, L, H - 7.2, 0.3);
  }
  // Windows high on both sides, doors behind, the hall's name ahead.
  for (const s of [-1, 1]) for (const z of [-7, 0, 7]) { k.at(s * X, 0, z, -s * PI / 2).mat('window', '#fff6e2').panel(0, 3.2, -0.05, 2.2, 3.2, 0); k.mat('stone', STONE); for (const u of [-1.2, 1.2]) k.box(u, 3, -0.1, 0.25, 3.6, 0.2, 'uf'); k.box(0, 6.4, -0.12, 2.9, 0.3, 0.24, 'f').box(0, 2.9, -0.14, 2.9, 0.3, 0.28, 'f'); for (const u of [-0.37, 0.37]) k.box(u, 3.2, -0.07, 0.07, 3.2, 0.06, 'ft'); k.box(0, 5.2, -0.07, 2.2, 0.07, 0.06, 'f'); }
  k.at(0, 0, -Z, PI).mat('sign', '#fff', 0.1).panel(0, 5.2, -0.06, 6.5, 0.65, 0, uv.name); k.at(0, 0, Z).mat('wood', '#4f2b16', 4); for (const s of [-1, 1]) k.box(s * 0.72, 0.02, -0.06, 1.4, 3.3, 0.12, 'uf').box(s * 0.72, 0.4, -0.13, 1.0, 1.1, 0.04, 'f').box(s * 0.72, 1.8, -0.13, 1.0, 1.1, 0.04, 'f'); k.mat('stone', STONE); for (const s of [-1, 1]) k.box(s * 1.62, 0, -0.12, 0.35, 3.5, 0.24, 'uf'); k.box(0, 3.4, -0.14, 3.7, 0.35, 0.28, 'f');
  // Exhibits.
  const Q = SPOTS; plinth(k, ...Q[0], 1.5, 0.95, '#574b40'); const B = '#8a6a34'; k.at(0, 0.95, 0).mat('metal', B).lathe(0, 0, 0, [[0.42, 0], [0.46, 0.06], [0.3, 0.14], [0.36, 0.2], [0, 0.22]], 20);
  k.tube(range(25).map((i) => [Math.sin((i * PI) / 12) * 0.78, 1.05 - Math.cos((i * PI) / 12) * 0.82, 0]), 0.025, 6); for (const i of range(23)) { const a = ((i + 1) * PI) / 12; k.at(Math.sin(a) * 0.86, 2.0 - Math.cos(a) * 0.9, 0).lathe(0, -0.05, 0, [[0, 0], [0.035, 0.05], [0, 0.12]], 6); }
  k.at(0, 0.95, 0); k.tube([[0.02, 0.22, 0], [0.09, 0.5, -0.04], [0.0, 0.8, 0]], 0.06, 8).tube([[0, 0.8, 0], [-0.2, 0.75, -0.12], [-0.36, 0.86, -0.05], [-0.42, 0.66, 0]], 0.05, 8).lathe(0, 0.74, 0, [[0.07, 0], [0.12, 0.05], [0.075, 0.2], [0.13, 0.38], [0.05, 0.46], [0.045, 0.5]], 14, 0.7).lathe(0, 1.22, 0, [[0.04, 0], [0.085, 0.08], [0.08, 0.16], [0.05, 0.21], [0.04, 0.3], [0, 0.4]], 12);
  for (const s of [-1, 1]) k.tube([[s * 0.11, 1.09, 0], [s * 0.32, 1.02, -0.08], [s * 0.42, 1.24, -0.05], [s * 0.45, 1.33, -0.02]], 0.03, 7).tube([[s * 0.1, 1.08, 0], [s * 0.26, 0.92, -0.14], [s * 0.1 - 0.05, 0.98, -0.26]], 0.028, 7);
  for (const [i, [x, z]] of Q.slice(1, 5).entries()) { if (i === 3) continue; // glass cases on wooden stands; panes are left open to the eye, edged in brass
    k.at(x, 0, z).mat('wood', '#54301a', i).box(0, 0, 0, 1.9, 0.9, 1.3).box(0, 0.9, 0, 2.0, 0.06, 1.4, ''); k.mat('cloth', '#5d2320').box(0, 0.96, 0, 1.8, 0.02, 1.2); k.mat('metal', '#d8b25a'); for (const a of [-0.93, 0.93]) for (const b of [-0.63, 0.63]) k.box(a, 0.96, b, 0.035, 1.05, 0.035); for (const b of [-0.63, 0.63]) k.box(0, 2.0, b, 1.9, 0.035, 0.035, ''); for (const a of [-0.93, 0.93]) k.box(a, 2.0, 0, 0.035, 0.035, 1.3, ''); k.solid(0, 0, 2.0, 1.4, 2.0); }
  for (const i of range(8)) { k.at(Q[1][0] - 0.63 + (i % 4) * 0.42, 0.98, Q[1][1] + (i < 4 ? -0.28 : 0.25), -PI / 2).mat('stone', '#bfae8a').box(0, 0, 0, 0.3, 0.05, 0.3); k.mat('sign', '#fff').quad([-0.13, 0.052, 0.13], [0.13, 0.052, 0.13], [0.13, 0.052, -0.13], [-0.13, 0.052, -0.13], uv.seal); }
  for (const [u, v, s, c] of [[-0.6, 0, 1, '#a4532e'], [0, 0.15, 1.35, '#8f4527'], [0.55, -0.1, 0.9, '#b26a3e'], [0.2, -0.4, 0.6, '#3b2f29']]) { k.at(Q[2][0] + u, 0.98, Q[2][1] + v).mat('stone', c).lathe(0, 0, 0, [[0.08, 0], [0.2, 0.14], [0.22, 0.26], [0.12, 0.4], [0.08, 0.47], [0.13, 0.54]].map(([a, b]) => [a * s, b * s]), 18); k.mat('plain', '#2a1a14').lathe(0, 0, 0, [[0.224, 0.22], [0.226, 0.27]].map(([a, b]) => [a * s, b * s]), 18); }
  { k.at(Q[3][0], 1.02, Q[3][1], -PI / 2).mat('wood', '#7a4722', 1); const sec = (j) => { const t = j / 10, w = Math.sin(Math.min(1, t * 1.25 + 0.12) * PI * 0.5) * (t > 0.8 ? 1 - (t - 0.8) * 1.5 : 1) * 0.2; return [-0.7 + t * 1.4, w, 0.24 + 0.18 * Math.pow(Math.abs(t - 0.55) * 1.9, 2)]; }; for (const j of range(10)) { const [a, wa, ya] = sec(j), [b, wb, yb] = sec(j + 1); k.quad([a, 0.03, 0], [b, 0.03, 0], [b, yb, wb], [a, ya, wa]).quad([b, 0.03, 0], [a, 0.03, 0], [a, ya, -wa], [b, yb, -wb]).quad([a, ya - 0.05, wa], [b, yb - 0.05, wb], [b, yb - 0.05, -wb], [a, ya - 0.05, -wa]); }
    k.tube([[0, 0.2, 0], [-0.06, 0.92, 0]], 0.014).tube([[-0.5, 0.52, 0.05], [0.42, 0.95, 0.05]], 0.011); const a = [-0.5, 0.52, 0.05], b = [0.42, 0.95, 0.05], c = [0.46, 0.34, 0.16]; k.mat('cloth', '#e6dcc2').quad(a, c, b, b).quad(b, c, a, a); }
  plinth(k, ...Q[4], 0.6, 1.2, '#6d5f52'); bust(k, ...Q[4], -PI / 2, 1, '#e3ddd0', 1.2);
  k.at(Q[5][0], 0, Q[5][1], PI).mat('stone', '#4a4640').box(0, 0, 0, 2.2, 0.5, 1.0).box(0, 0.5, 0.3, 1.8, 3.0, 0.3).lathe(0, 0.5, -0.05, [[0.36, 0], [0.3, 0.7], [0.42, 1.05], [0.26, 1.35], [0.46, 1.8], [0.4, 1.95], [0.13, 2.05]], 14, 0.6).lathe(0, 2.5, -0.05, [[0.12, 0], [0.22, 0.14], [0.21, 0.34], [0.27, 0.4], [0.2, 0.62], [0.08, 0.84], [0, 0.86]], 14, 0.9).tube([[0.44, 2.3, -0.05], [0.62, 1.75, -0.12], [0.5, 1.35, -0.3]], 0.09, 8).tube([[-0.44, 2.3, -0.05], [-0.62, 1.85, -0.12], [-0.6, 2.35, -0.3]], 0.09, 8).tube([[-0.6, 0.5, -0.32], [-0.6, 3.1, -0.32]], 0.04, 8); k.solid(0, 0, 2.2, 1.0, 3);
  PLAQUES.forEach(([x, z], i) => { const [ex, ez] = Q[i], h = Math.atan2(x - ex, -(z - ez)), d = Math.hypot(x - ex, z - ez) - 0.55; k.at(ex + Math.sin(h) * d, 0, ez - Math.cos(h) * d, h).mat('metal', '#6a5a3c').cyl(0, 0, 0, 0.14, 0.03).tube([[0, 0, 0], [0, 0.98, 0]], 0.02); k.mat('sign', '#fff', 0.1).quad([0.24, 0.92, -0.12], [-0.24, 0.92, -0.12], [-0.24, 1.14, 0.06], [0.24, 1.14, 0.06], uv[`p${i}`]); k.solid(0, 0, 0.25, 0.25, 1.1); });
  for (const s of [-1, 1]) for (const z of [-0.6, 0.6]) { const x = s * 8.7; k.at(x, 0, z, 0).mat('wood', '#5f351b', z).box(0, 0.4, 0, 0.5, 0.06, 1.1, ''); for (const q of [-0.4, 0.4]) k.box(0, 0, q, 0.42, 0.4, 0.08); k.solid(0, 0, 0.5, 1.1, 0.46, { tag: 'bench' }); }
  for (const l of LAMPS) { k.at(l[0], 0, l[2]).mat('metal', '#a8894a').tube([[0, H, 0], [0, l[1] + 0.35, 0]], 0.02); k.mat('lamp', '#ffe9c4').lathe(0, l[1], 0, [[0, 0], [0.17, 0.05], [0.24, 0.18], [0.17, 0.32], [0.04, 0.38]], 16); }
  return { kit: k };
}
const LAMPS = [[0, 5.6, 2.6], [-7.6, 5.2, -5.5], [7.6, 5.2, -5.5], [-7.6, 5.2, 4.5], [7.6, 5.2, 4.5], [0, 5.6, -7.4]];

export default {
  id: 'museum', name: 'The Museum, Kala Ghoda', kind: 'museum', door: [30, 300, 90, 14, 'museum'], front: doorway('#43240f', '#a08c70', 0.85), size: SIZE, entry: [0, 6.6], build, plaques: PLAQUES.map(([x, z, title, text]) => ({ x, z, title, text })),
  light: { ambient: '#fff2dc', level: 0.29, wall: '#a89c82', low: '#8c8068', lamps: LAMPS.map(([x, y, z]) => [x, y, z, '#ffdcae', 0.85, 0.08]), windows: [[-9.9, 4.8, -6, 2], [9.9, 4.8, -6, 2], [-9.9, 4.8, 5, 2], [9.9, 4.8, 5, 2]], people: { up: '#fff0d6', down: '#9a8468', key: '#ffe8c8', fill: 1.3, power: 0.9 } },
};

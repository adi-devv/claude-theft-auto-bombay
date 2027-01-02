// The aquarium on Marine Drive: a dim hall with eight tanks in its long walls and one big sea tank
// across the end. Fish are instanced per species and swim in the room's own tick, so only indoors.
import * as THREE from 'three';
import { Room, signSheet, board } from './room-kit.js';
import { range, mulberry, shell, doorway } from './rooms.js';

const PI = Math.PI, SIZE = [17, 26, 4.8], [W, D, H] = SIZE, Z = D / 2, GX = 6.6, GZ = -9; // GX, GZ: where the glass stands
const ROWS = [9, 4.2, -0.6, -5.4];
// Tanks: id, title, second line of the sign, water colour, and the plaque.
const SIDE = [
  ['pomfret', 'Silver pomfret', 'PAPLET', '#4fb4ff', 'Called paplet in Marathi, and sold in every fish market in the city. In 2023 Maharashtra named it the state fish.'],
  ['bombil', 'Bombay duck', 'BOMBIL', '#5cc6c0', 'A soft-bodied fish, not a bird. Fishing villages along this coast hang it on bamboo racks to dry in the sun and wind.'],
  ['seahorse', 'Sea horse', 'HIPPOCAMPUS', '#7a9cff', 'The father carries the eggs, in a pouch on his belly. Sea horses are protected by law in India.'],
  ['reef', 'Rocks and reef', 'SERGEANT · CLOWNFISH · TANG', '#3fa2ff', 'Striped sergeants feed in shoals around rocks. The clownfish shelters in a sea anemone, whose stings do not harm it.'],
  ['rawas', 'Indian salmon', 'RAWAS', '#58c8a8', 'Not a salmon at all but a threadfin. It feels for prawns in muddy water with the loose threads below its head.'],
  ['mudskipper', 'Mudskipper', 'FISH OF THE CREEKS', '#b8c890', 'A fish that walks on its fins. At low tide it stays out on the mud of the city’s creeks, breathing through its wet skin.'],
  ['jelly', 'Moon jelly', 'JELLYFISH', '#4a55ff', 'It has no brain, no heart and no bones, and is nearly all water. It drifts with the current and catches tiny animals.'],
  ['surmai', 'Spanish mackerel', 'SURMAI', '#4aa6f0', 'A fast hunter of open water, with narrow dark bars down its sides. The largest grow longer than a tall person.'],
];
const END = [
  [-3.4, 'Stingray', 'A relative of the sharks, with a skeleton of cartilage instead of bone. It rests under a dusting of sand with its eyes showing.'],
  [0, 'Golden trevally', 'Young ones are bright yellow with black bars, and often swim close beside sharks and other big fish.'],
  [3.4, 'Blacktip reef shark', 'A small shark of warm, shallow reefs, easily told by the black tips of its fins. It must keep swimming to breathe.'],
];
const BIG = { x: 0, z: GZ, h: PI, w: 11, y: 0.5, top: 3.7, d: 3.9 };
const TANKS = Object.fromEntries([...SIDE.map(([id], i) => [id, { x: (i < 4 ? -1 : 1) * GX, z: ROWS[i % 4], h: (i < 4 ? 1 : -1) * PI / 2, w: 3.6, y: 0.85, top: 2.8, d: 1.8 }]), ['sea', BIG]]);
const PLAQUES = [...SIDE.map(([id, title, , , text]) => ({ x: Math.sign(TANKS[id].x) * (GX - 1.2), z: TANKS[id].z, title, text })), ...END.map(([x, title, text]) => ({ x, z: GZ + 1.3, title, text }))];

// ---------------------------------------------------------------- fish: nose at −Z, one unit long
// Body through rings [z, half height, half width, centre y, colour].
function loft(k, secs, col, bars = 0) {
  const seg = 12, b = k.p.length / 3; k.at();
  for (const [z, hh, hw, yc = 0, c] of secs) { k.mat('fish', c || col, bars); for (let i = 0; i <= seg; i++) { const a = (i / seg) * PI * 2, s = Math.sin(a), q = Math.cos(a), nx = s / (hw + 0.01), ny = q / (hh + 0.01), l = Math.hypot(nx, ny); k.v(s * hw, yc + q * hh, z, nx / l, ny / l, 0, i / seg, z + 0.5); } }
  for (let j = 0; j + 1 < secs.length; j++) for (let i = 0; i < seg; i++) { const q = b + j * (seg + 1) + i, w = q + seg + 1; k.ix.push(q, w, q + 1, q + 1, w, w + 1); }
}
// Flat fin seen from both sides; points are [x, y, z], fanned from the first.
function fin(k, pts, col) {
  k.at().mat('fish', col);
  for (let i = 1; i + 1 < pts.length; i++) for (const t of [[pts[0], pts[i], pts[i + 1]], [pts[0], pts[i + 1], pts[i]]]) {
    const [a, b, c] = t, u = b.map((q, j) => q - a[j]), v = c.map((q, j) => q - a[j]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1, s = k.p.length / 3;
    for (const p of t) k.v(...p, n[0] / l, n[1] / l, n[2] / l); k.ix.push(s, s + 1, s + 2);
  }
}
const yz = (...p) => p.map(([z, y]) => [0, y, z]);
function eyes(k, x, y, z, r, rim = '#e8e2c0') { for (const s of [-1, 1]) { const ball = (o, q) => k.lathe(s * (x + o), y - q, z, [[0, 0], [q * 0.75, q * 0.35], [q, q], [q * 0.75, q * 1.65], [0, q * 2]], 8); k.at().mat('fish', rim); ball(0, r); k.mat('fish', '#06070a'); ball(r * 0.45, r * 0.72); } }
const tail = (k, col, z, h, len = 0.16, fork = 0.6) => fin(k, yz([z - 0.05, 0], [z + len, h], [z + len * (1 - fork), 0], [z + len, -h]), col);
const side = (k, col, x, y, z, l, drop = 0.06) => { for (const s of [-1, 1]) fin(k, [[s * x, y, z], [s * (x + l * 0.45), y - drop, z + l], [s * (x + l * 0.15), y - drop * 1.6, z + l * 0.9]], col); };

const FISH = {
  pomfret(k) { const c = '#b9cbd6'; loft(k, [[-0.42, 0.01, 0.01, -0.02], [-0.38, 0.09, 0.05, -0.01], [-0.25, 0.23, 0.09], [-0.05, 0.31, 0.1], [0.12, 0.26, 0.08], [0.26, 0.1, 0.04], [0.33, 0.04, 0.02]], c); fin(k, yz([-0.1, 0.27], [0.16, 0.5], [0.12, 0.3], [0.28, 0.08]), '#7f95a6'); fin(k, yz([-0.1, -0.27], [0.2, -0.54], [0.12, -0.3], [0.28, -0.08]), '#8fa4b2'); tail(k, '#8499a8', 0.32, 0.26, 0.24, 0.65); side(k, '#93a8b6', 0.09, 0, -0.16, 0.24, -0.04); eyes(k, 0.06, 0.04, -0.33, 0.03); },
  bombil(k) { const c = '#e2b8ac'; loft(k, [[-0.5, 0.012, 0.012], [-0.47, 0.055, 0.04], [-0.36, 0.085, 0.06], [-0.1, 0.085, 0.06], [0.15, 0.06, 0.045], [0.36, 0.03, 0.022]], c); fin(k, yz([-0.1, 0.07], [0.02, 0.2], [0.1, 0.06]), '#8d6a66'); fin(k, yz([0.1, -0.05], [0.2, -0.13], [0.26, -0.03]), '#a88580'); tail(k, '#7a5a5a', 0.36, 0.12, 0.15, 0.5); side(k, '#a07a76', 0.055, 0, -0.26, 0.22, 0.05); eyes(k, 0.035, 0.045, -0.44, 0.017); },
  rawas(k) { const c = '#c7bd8e'; loft(k, [[-0.46, 0.02, 0.02, 0.01], [-0.42, 0.07, 0.05, 0.01], [-0.26, 0.125, 0.075], [-0.02, 0.13, 0.08], [0.2, 0.075, 0.05], [0.32, 0.036, 0.022]], c); for (const z of [-0.16, 0.1]) fin(k, yz([z, 0.1], [z + 0.08, 0.24], [z + 0.15, 0.08]), '#6f7a58'); fin(k, yz([0.08, -0.09], [0.16, -0.2], [0.22, -0.06]), '#d8a93a'); tail(k, '#7e7c4c', 0.31, 0.21, 0.2, 0.62); side(k, '#e0b03c', 0.075, -0.04, -0.2, 0.17); for (const s of [-1, 1]) for (const i of range(3)) k.at().mat('fish', '#f1ead0').tube([[s * 0.04, -0.1, -0.24], [s * (0.07 + i * 0.02), -0.17, -0.17 + i * 0.03], [s * (0.08 + i * 0.03), -0.2, -0.02 + i * 0.06]], 0.005, 4); eyes(k, 0.052, 0.035, -0.38, 0.024); },
  surmai(k) { const d = '#24455e'; loft(k, [[-0.5, 0.01, 0.01], [-0.43, 0.045, 0.03], [-0.25, 0.085, 0.055], [0, 0.09, 0.06], [0.22, 0.055, 0.035], [0.37, 0.018, 0.014]], '#9cc0d8', 17); fin(k, yz([-0.22, 0.07], [-0.16, 0.13], [0.02, 0.09]), d); fin(k, yz([0.03, 0.08], [0.13, 0.19], [0.14, 0.06]), d); fin(k, yz([0.05, -0.08], [0.15, -0.18], [0.16, -0.05]), '#3a5c74'); for (const i of range(5)) for (const s of [-1, 1]) fin(k, yz([0.17 + i * 0.04, s * (0.062 - i * 0.009)], [0.2 + i * 0.04, s * (0.09 - i * 0.009)], [0.2 + i * 0.04, s * (0.05 - i * 0.009)]), d); tail(k, '#1f3c52', 0.36, 0.2, 0.17, 0.78); side(k, '#2f5268', 0.055, -0.01, -0.22, 0.13); eyes(k, 0.032, 0.015, -0.41, 0.015); },
  sergeant(k) { loft(k, [[-0.42, 0.02, 0.015], [-0.36, 0.1, 0.05], [-0.2, 0.22, 0.08], [0, 0.25, 0.085], [0.18, 0.17, 0.06], [0.3, 0.06, 0.03]], '#ffd83a', 6.2); fin(k, yz([-0.14, 0.2], [0.14, 0.36], [0.26, 0.24], [0.22, 0.1]), '#c9b53a'); fin(k, yz([0, -0.22], [0.16, -0.36], [0.24, -0.1]), '#9fa8a0'); tail(k, '#8f9a92', 0.29, 0.2, 0.2, 0.6); side(k, '#c6cda8', 0.08, -0.02, -0.14, 0.18); eyes(k, 0.052, 0.05, -0.31, 0.03); },
  clown(k) { const o = '#ff6a10', w = '#ffffff', b = '#140a06', f = '#ff7d1a'; loft(k, [[-0.42, 0.02, 0.02], [-0.36, 0.1, 0.06], [-0.24, 0.17, 0.09], [-0.235, 0.172, 0.09, 0, b], [-0.21, 0.18, 0.093, 0, b], [-0.208, 0.18, 0.093, 0, w], [-0.12, 0.2, 0.1, 0, w], [-0.118, 0.2, 0.1, 0, b], [-0.095, 0.2, 0.1, 0, b], [-0.093, 0.2, 0.1], [0.04, 0.19, 0.09], [0.042, 0.19, 0.09, 0, w], [0.12, 0.155, 0.075, 0, w], [0.122, 0.155, 0.075], [0.27, 0.075, 0.035]], o); fin(k, yz([-0.15, 0.17], [-0.05, 0.27], [0.12, 0.26], [0.2, 0.1]), f); fin(k, yz([0.03, -0.17], [0.12, -0.26], [0.2, -0.09]), f); fin(k, yz([0.24, 0], [0.36, 0.14], [0.45, 0.07], [0.45, -0.07], [0.36, -0.14]), f); side(k, f, 0.09, -0.02, -0.1, 0.17); eyes(k, 0.062, 0.05, -0.31, 0.028); },
  tang(k) { const n = '#0c1830'; loft(k, [[-0.42, 0.02, 0.015, -0.03, n], [-0.36, 0.09, 0.045, -0.02, n], [-0.27, 0.18, 0.07, 0, n], [-0.262, 0.185, 0.07], [0, 0.24, 0.08], [0.18, 0.17, 0.055], [0.3, 0.04, 0.025]], '#2a8cff'); fin(k, yz([-0.2, 0.2], [0, 0.33], [0.24, 0.26], [0.24, 0.07]), '#ffd21e'); fin(k, yz([-0.05, -0.22], [0.12, -0.31], [0.24, -0.22], [0.24, -0.06]), '#e8f2ff'); tail(k, '#e8f2ff', 0.29, 0.2, 0.17, 0.4); side(k, '#ffd21e', 0.075, 0, -0.16, 0.2); eyes(k, 0.052, 0.06, -0.31, 0.025); },
  trevally(k) { loft(k, [[-0.44, 0.02, 0.02, -0.02], [-0.39, 0.09, 0.05, -0.01], [-0.24, 0.18, 0.08], [-0.02, 0.2, 0.085], [0.18, 0.11, 0.05], [0.32, 0.026, 0.02]], '#ffcf24', 5.4); fin(k, yz([-0.06, 0.18], [0.06, 0.31], [0.08, 0.2], [0.26, 0.06]), '#e6ae12'); fin(k, yz([-0.02, -0.18], [0.08, -0.3], [0.1, -0.18], [0.26, -0.05]), '#e6ae12'); tail(k, '#f0b818', 0.31, 0.23, 0.2, 0.72); side(k, '#f7d357', 0.08, -0.02, -0.16, 0.26); eyes(k, 0.055, 0.04, -0.36, 0.024); },
  shark(k) {
    const c = '#8b979c', t = '#0b0d10'; loft(k, [[-0.5, 0.012, 0.02, 0.005], [-0.46, 0.034, 0.045, 0.005], [-0.36, 0.062, 0.066], [-0.2, 0.082, 0.08], [0, 0.076, 0.07], [0.2, 0.042, 0.036], [0.36, 0.018, 0.014, 0.004]], c);
    fin(k, yz([-0.1, 0.07], [0.015, 0.165], [0.03, 0.065]), c); fin(k, [[0.002, 0.13, -0.028], [0.002, 0.168, 0.018], [0.002, 0.13, 0.024]], t); fin(k, [[-0.002, 0.13, -0.028], [-0.002, 0.168, 0.018], [-0.002, 0.13, 0.024]], t); fin(k, yz([0.2, 0.035], [0.25, 0.066], [0.26, 0.026]), c); fin(k, yz([0.34, 0], [0.5, 0.15], [0.44, 0.03], [0.46, -0.06]), c); for (const s of [-0.002, 0.002]) fin(k, [[s, 0.115, 0.462], [s, 0.153, 0.503], [s, 0.11, 0.48]], t);
    for (const s of [-1, 1]) { fin(k, [[s * 0.065, -0.03, -0.2], [s * 0.25, -0.075, -0.03], [s * 0.06, -0.035, -0.08]], c); fin(k, [[s * 0.25, -0.075, -0.03], [s * 0.285, -0.083, 0.004], [s * 0.235, -0.071, -0.034]], t); fin(k, [[s * 0.03, -0.04, 0.12], [s * 0.08, -0.06, 0.2], [s * 0.025, -0.035, 0.18]], c); for (const i of range(4)) fin(k, [[s * 0.081, 0.02, -0.25 + i * 0.018], [s * 0.081, -0.03, -0.245 + i * 0.018], [s * 0.082, -0.005, -0.242 + i * 0.018]], '#3a4246'); }
    eyes(k, 0.052, 0.012, -0.41, 0.009);
  },
  ray(k) { // wings raised a little; the swimmer scales their height to beat them
    const n = 10, top = '#8a7452', lift = (x) => 0.2 * Math.pow(Math.abs(x), 1.8), P = (s, j, q, under) => { const t = j / n, x = 0.62 * Math.sin(Math.pow(t, 0.85) * PI) * q; return [s * x, lift(x) + (1 - q) * (under ? -0.02 : 0.075 * Math.sin(t * PI)), -0.46 + t * 0.72]; };
    for (const s of [-1, 1]) for (const j of range(n)) for (const i of range(4)) for (const under of [false, true]) { const a = i / 4, b = (i + 1) / 4, q = [P(s, j, a, under), P(s, j + 1, a, under), P(s, j + 1, b, under), P(s, j, b, under)]; if ((s < 0) !== under) q.reverse(); k.at().mat('fish', under ? '#efe9da' : (i * 3 + j * 2) % 5 ? top : '#a89468').quad(...q); }
    k.at().mat('fish', '#5a4a34').tube([[0, 0.03, 0.22], [0, 0.03, 0.5], [0.02, 0.04, 0.95]], 0.012, 5); eyes(k, 0.06, 0.085, -0.24, 0.022);
  },
  mudskipper(k) { loft(k, [[-0.46, 0.03, 0.04, 0.05], [-0.42, 0.085, 0.085, 0.06], [-0.3, 0.115, 0.1, 0.06], [-0.05, 0.085, 0.075, 0.03], [0.2, 0.06, 0.045], [0.4, 0.03, 0.02]], '#8a6a3c', 7); fin(k, yz([-0.16, 0.12], [-0.14, 0.34], [0.02, 0.27], [0.04, 0.09]), '#3f7fae'); fin(k, yz([0.08, 0.07], [0.12, 0.19], [0.32, 0.12], [0.34, 0.03]), '#b05a2c'); fin(k, yz([0.36, 0], [0.5, 0.09], [0.56, 0], [0.5, -0.06]), '#7a5a34'); for (const s of [-1, 1]) fin(k, [[s * 0.08, 0.02, -0.2], [s * 0.2, -0.08, -0.12], [s * 0.21, -0.09, -0.24], [s * 0.12, -0.02, -0.28]], '#a5824c'); eyes(k, 0.035, 0.2, -0.36, 0.045, '#c8b070'); },
  seahorse(k) { // upright: snout to −Z, tail curled forward
    const c = '#f0a828', dk = '#b8641a', spine = [[0.3, 0.02, 0.05], [0.22, 0.07, 0.07], [0.1, 0.075, 0.095], [-0.04, 0.05, 0.1], [-0.16, 0.045, 0.065], [-0.28, 0.055, 0.042], [-0.38, 0.03, 0.03], [-0.44, -0.03, 0.024], [-0.43, -0.09, 0.02], [-0.37, -0.1, 0.016], [-0.35, -0.06, 0.012]], mix = (p, q, t) => p + (q - p) * t; k.at();
    spine.slice(0, -1).forEach(([y, z, r], i) => { const [y1, z1, r1] = spine[i + 1]; for (const j of range(3)) { const a = j / 3, b = (j + 1) / 3; k.mat('fish', j ? c : dk).tube([[0, mix(y, y1, a), mix(z, z1, a)], [0, mix(y, y1, b), mix(z, z1, b)]], mix(r, r1, (a + b) / 2) * (j ? 1 : 1.1), 8); } });
    k.mat('fish', c).lathe(0, 0.27, -0.01, [[0.03, 0], [0.07, 0.04], [0.075, 0.09], [0.05, 0.14], [0, 0.15]], 10, 1.3).tube([[0, 0.34, -0.07], [0, 0.325, -0.2]], 0.024, 7).tube([[0, 0.325, -0.19], [0, 0.323, -0.22]], 0.032, 7); for (const s of [-1, 0, 1]) k.mat('fish', dk).tube([[s * 0.02, 0.4, 0.02], [s * 0.05, 0.48, 0.04]], 0.012, 5); fin(k, yz([0.13, 0.12], [0.27, 0.1], [0.28, -0.02], [0.14, -0.05]), '#ffe08a'); eyes(k, 0.06, 0.365, -0.04, 0.022);
  },
  jelly(k) {
    k.at().mat('lamp', '#6a5cc8').lathe(0, 0, 0, [[0.4, -0.02], [0.46, 0.05], [0.43, 0.16], [0.33, 0.27], [0.18, 0.34], [0, 0.36]], 20); k.mat('lamp', '#33307a').lathe(0, 0, 0, [[0, 0.24], [0.28, 0.16], [0.4, -0.02]], 20);
    for (const i of range(4)) { const a = i * PI / 2 + 0.4, p = (b, q, y) => [Math.sin(b) * q, y, Math.cos(b) * q]; k.mat('lamp', '#e88ad0').lathe(Math.sin(a) * 0.16, 0.29, Math.cos(a) * 0.16, [[0.1, 0], [0.09, 0.05], [0, 0.065]], 10); k.mat('lamp', '#a884d8').tube([p(a, 0.08, 0.15), p(a, 0.17, -0.25), p(a + 0.5, 0.12, -0.6), p(a, 0.16, -0.85)], 0.026, 5); for (const j of range(4)) { const b = a + j * PI / 8; k.mat('lamp', '#6f78c8').tube([p(b, 0.42, 0), p(b + 0.1, 0.44, -0.2), p(b, 0.4, -0.4)], 0.007, 3); } }
  },
};

// Who swims where: species, tank, count, length in metres, speed m/s, share of the height they use, style.
const SHOALS = [
  ['pomfret', 'pomfret', 9, [0.42, 0.55], 0.32, [0.3, 0.85]], ['bombil', 'bombil', 11, [0.42, 0.55], 0.36, [0.22, 0.88]], ['rawas', 'rawas', 7, [0.6, 0.78], 0.5, [0.25, 0.85]], ['surmai', 'surmai', 6, [0.85, 1.05], 0.85, [0.25, 0.85]],
  ['sergeant', 'reef', 9, [0.24, 0.31], 0.3, [0.4, 0.92]], ['tang', 'reef', 4, [0.28, 0.36], 0.26, [0.35, 0.85]], ['clown', 'reef', 5, [0.17, 0.22], 0.14, [0.2, 0.42], 'home'],
  ['seahorse', 'seahorse', 8, [0.5, 0.72], 0.05, [0.35, 0.78], 'hang'], ['jelly', 'jelly', 9, [0.36, 0.6], 0.06, [0.42, 0.85], 'hang'], ['mudskipper', 'mudskipper', 9, [0.4, 0.55], 0.5, [0, 0], 'hop'],
  ['trevally', 'sea', 16, [0.42, 0.62], 0.7, [0.35, 0.9]], ['shark', 'sea', 3, [1.7, 2.2], 0.75, [0.45, 0.85]], ['ray', 'sea', 3, [1.05, 1.4], 0.45, [0.14, 0.5]],
];
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const mud = (v) => 0.1 + 0.3 * v; // height of the mud bank above the tank floor

function shoals(m) {
  const r = mulberry(31), M4 = new THREE.Matrix4(), size = new THREE.Vector3(), Q = [0, 0, 0], N = [0, 0, 0];
  const swim = SHOALS.map(([id, tank, n, [l0, l1], speed, [y0, y1], style = 'swim'], si) => {
    const k = new Room(); FISH[id](k); const mesh = new THREE.InstancedMesh(k.build(), m, n), T = TANKS[tank], ht = T.top - T.y, free = style === 'swim'; mesh.name = `fish:${id}`; mesh.frustumCulled = false;
    const one = range(n).map((i) => {
      const L = l0 + (l1 - l0) * r(), A = free ? (T.w / 2 - L * 0.5 - 0.08) * (0.78 + 0.22 * r()) : style === 'home' ? 0.35 + r() * 0.3 : 0.12, vr = Math.min(T.d * 0.2, 0.12 + L * 0.3), room = Math.max(0, T.d - 2 * vr - Math.min(0.5, L * 0.25) - 0.2);
      return { L, A, vr, u: free ? 0 : style === 'home' ? -0.95 : (((i * 0.618) % 1) - 0.5) * (T.w - 0.7), y: T.y + ht * (y0 + (y1 - y0) * ((i * 0.381 + r() * 0.12) % 1)), v: 0.1 + vr + room * (free ? ((i + 0.5) / n) * 0.9 + r() * 0.1 : r()), w: (PI * speed * (0.8 + 0.4 * r())) / (2 * A), ph: id === 'trevally' ? r() * 1.5 + (i % 2) * PI : r() * PI * 2, ya: ht * 0.05, s: i * 7 + si, dir: r() < 0.5 ? -1 : 1 };
    });
    return { id, T, mesh, one, style };
  });
  // Up and down the tank on a long flat loop, so a fish turns round just before the glass.
  const pos = (f, style, t, o) => {
    if (style === 'hang') { o[0] = f.u + Math.sin(t * 0.23 + f.ph) * f.A * 1.6; o[1] = f.y + Math.sin(t * 0.5 + f.ph * 2) * f.ya * 1.5; o[2] = f.v + Math.cos(t * 0.19 + f.ph) * f.vr * 0.7; return; }
    const a = f.w * t * f.dir + f.ph; o[0] = f.u + (f.A * Math.asin(0.95 * Math.sin(a))) / 1.2532; o[1] = f.y + Math.sin(a * 0.7 + f.ph) * f.ya; o[2] = f.v + Math.cos(a) * f.vr;
  };
  const put = (S, i, u, y, v, yaw, s, sy = s) => { const T = S.T, c = Math.cos(T.h), n = Math.sin(T.h); M4.makeRotationY(yaw - T.h).scale(size.set(s, sy, s)).setPosition(T.x + u * c - v * n, y, T.z + u * n + v * c); S.mesh.setMatrixAt(i, M4); };
  const tick = (t) => {
    for (const S of swim) {
      S.one.forEach((f, i) => {
        if (S.style === 'hop') { // sits still, then skips to another spot on the mud
          const q = t / (2.2 + f.ph * 0.35) + f.ph, n = Math.floor(q), e = Math.min(1, (q - n) * 6), at = (j) => [(hash(f.s, j) - 0.5) * 3, 0.35 + hash(f.s + 50, j) * 1.2], [u0, v0] = at(n), [u1, v1] = at(n + 1), v = v0 + (v1 - v0) * e;
          put(S, i, u0 + (u1 - u0) * e, S.T.y + mud(v) + f.L * 0.09 + Math.sin(e * PI) * 0.16, v, Math.atan2(u0 - u1, v0 - v1), f.L); return;
        }
        pos(f, S.style, t, Q);
        if (S.style === 'hang') { const j = S.id === 'jelly', p = j ? Math.sin(t * 2.1 + f.ph) : 0; put(S, i, Q[0], Q[1], Q[2], j ? f.ph + t * 0.1 : (f.dir * PI) / 2 + Math.sin(t * 0.3 + f.ph) * 0.6, f.L * (1 - 0.1 * p), f.L * (1 + 0.16 * p)); return; }
        pos(f, S.style, t + 0.06, N); put(S, i, Q[0], Q[1], Q[2], Math.atan2(Q[0] - N[0], Q[2] - N[2]), f.L, S.id === 'ray' ? f.L * (0.9 + 0.7 * Math.sin(t * 2.4 + f.ph)) : f.L);
      });
      S.mesh.instanceMatrix.needsUpdate = true;
    }
  };
  return { all: swim.map((s) => s.mesh), tick };
}

// ---------------------------------------------------------------- the hall
function tank(k, T, water, r, id) {
  const a = T.w / 2 + 0.3, { y, d } = T, y1 = T.top + 0.1, here = (dy = 0) => k.at(T.x, dy, T.z, T.h), muddy = id === 'mudskipper', bed = (v) => y + (muddy ? mud(v) : 0.03 + 0.06 * v); here();
  k.mat('water', water).panel(0, y, d, a * 2, y1 - y, 0).quad([-a, y, d], [-a, y, 0], [-a, y1, 0], [-a, y1, d]).quad([a, y, 0], [a, y, d], [a, y1, d], [a, y1, 0]);
  k.mat('lamp', '#c8f4ff').quad([-a, y1, 0], [a, y1, 0], [a, y1, d], [-a, y1, d]); k.mat('sand', muddy ? '#b39a70' : '#e8d7a8').quad([-a, bed(d), d], [a, bed(d), d], [a, bed(0), 0], [-a, bed(0), 0]);
  const rock = (u, v, s, col) => here(y).mat('sand', col).lathe(u, 0, v, [[s * 0.95, 0], [s, s * 0.25], [s * 0.72, s * 0.62], [s * 0.4, s * 0.86], [0, s * 0.95]], 9, 0.7 + r() * 0.25);
  const coral = (u, v, s, col) => { here(y).mat('sand', col); for (const i of range(9)) { const g = i * 0.7, q = 0.18 + r() * 0.3, h = s * (0.6 + r() * 0.5); k.tube([[u, 0, v], [u + Math.sin(g) * s * q, h * 0.5, v + Math.cos(g) * s * q * 0.6], [u + Math.sin(g) * s * q * 1.5, h, v + Math.cos(g) * s * q * 0.8]], 0.03 * s + 0.012, 6); } };
  if (id === 'reef') {
    rock(-0.95, 0.95, 0.42, '#6d5f78'); rock(0.9, 1.25, 0.6, '#5c6a80'); rock(1.45, 0.8, 0.3, '#7d6a62'); coral(0.2, 1.3, 0.62, '#ff5c8a'); coral(1, 0.75, 0.42, '#ffb02e'); coral(-1.6, 1.2, 0.7, '#a05cff');
    here(y).mat('sand', '#ffb7a8'); for (const i of range(34)) { const g = i * 2.4, q = Math.sqrt(i / 34) * 0.32; k.tube([[-0.95 + Math.sin(g) * q * 0.6, 0.34, 0.85 + Math.cos(g) * q * 0.5], [-0.95 + Math.sin(g) * q * 1.15, 0.5, 0.85 + Math.cos(g) * q * 0.9]], 0.02, 5); }
  } else if (id === 'sea') {
    rock(-4.6, 3, 1.2, '#5b6672'); rock(-3.6, 3.3, 0.75, '#6a6f70'); rock(4.7, 2.9, 1.35, '#566270'); rock(3.5, 3.4, 0.7, '#6d6a66'); rock(0.6, 3.5, 0.55, '#5f6a72'); coral(-3.1, 2.8, 0.9, '#ff7a5c'); coral(3.2, 2.7, 0.8, '#c86bff'); coral(-4.9, 1.6, 0.7, '#ffc04a'); coral(1.4, 3.3, 0.7, '#ff5c8a');
  } else if (muddy) { // breathing roots and two mangrove stems
    for (const i of range(11)) { const u = -1.6 + i * 0.32 + r() * 0.1, v = 1.2 + r() * 0.4; here(bed(v) - 0.02).mat('sand', '#6b5236').tube([[u, 0, v], [u + 0.02, 0.16 + r() * 0.2, v]], 0.018, 5); }
    here(y).mat('sand', '#4f3f2c'); for (const s of [-1, 1]) k.tube([[1.2, 1.9, 1.3], [1.15, 0.95, 1.3], [1.15 + s * 0.35, 0.35, 1.2]], 0.045, 7).tube([[-1.1, 1.9, 1.5], [-1.1, 1, 1.5], [-1.1 + s * 0.4, 0.4, 1.35]], 0.05, 7);
  } else if (id !== 'jelly') { rock(-1.3, 1.35, 0.3 + r() * 0.12, '#6f7880'); rock(1.25, 1.3, 0.34 + r() * 0.1, '#7a746c'); rock(0.95, 1.5, 0.2, '#66707a'); if (id === 'seahorse') { coral(-0.6, 1.25, 0.75, '#ff6f91'); coral(0.6, 1.4, 0.65, '#ffb347'); } }
  // Frame, and the wall around the opening.
  const w = T.w, big = id === 'sea', bay = big ? 13.2 : 4.8, p = (bay - w) / 2; here().mat('plaster', '#1d5668').panel(0, 0, 0, bay, y, 0).panel(0, T.top, 0, bay, H - T.top, 0); for (const s of [-1, 1]) k.panel((s * (w + p)) / 2, y, 0, p, T.top - y, 0);
  k.mat('metal', '#e0b060'); for (const s of [-1, 1]) k.box((s * w) / 2, y - 0.06, 0.02, 0.09, T.top - y + 0.12, 0.16, ''); k.box(0, y - 0.09, 0, w + 0.09, 0.09, 0.2, '').box(0, T.top, 0.02, w + 0.09, 0.08, 0.16, ''); if (big) for (const u of [-1.84, 1.84]) k.box(u, y, 0.02, 0.06, T.top - y, 0.1);
  k.mat('wood', '#6a4428', T.z).box(0, 0, -0.05, bay, 0.18, 0.1, 'uf');
}

function build(m) {
  const k = new Room(), r = mulberry(17), SANS = 'Arial, sans-serif', BOLD = 'bold Georgia, serif', bg = '#062430', fg = '#dff8ff', rim = { rim: '#3f8fa3' };
  const S = signSheet(1024, [...SIDE.map(([id, t, s]) => [id, 500, 100, board(bg, fg, [[t, 0.38, BOLD], [s, 0.19, SANS]], rim)]), ...END.map(([, t], i) => [`e${i}`, 330, 80, board(bg, fg, [[t, 0.42, BOLD]], rim)]), ['name', 1000, 110, board('#07202b', '#ffe2a0', [['MARINE DRIVE AQUARIUM', 0.5, BOLD], ['FISHES OF THE ARABIAN SEA', 0.16, SANS]], { rim: '#c79a4c' })], ['tap', 400, 200, board('#efe6cc', '#143642', [['PLEASE DO NOT', 0.18, BOLD], ['TAP THE GLASS', 0.18, BOLD], ['it frightens the fish', 0.1, 'italic Georgia, serif']])], ['exit', 240, 100, board('#0d5a34', '#e8fff0', [['WAY OUT', 0.42, 'bold Arial, sans-serif']])]]);
  m.uniforms.uSign.value = S.tex; const uv = S.uv;
  shell(k, SIZE, { floor: 'wet', floorCol: '#54727c', wall: '#1d5668', ceil: '#1a4656' });
  SIDE.forEach(([id, , , water]) => { const T = TANKS[id]; tank(k, T, water, r, id); k.at(T.x, 0, T.z, T.h).mat('sign', '#fff', 0.75).panel(0, 3, -0.03, 2.3, 0.46, 0, uv[id]); });
  tank(k, BIG, '#3c9cf0', r, 'sea'); k.at(0, 0, GZ, PI).mat('sign', '#fff', 0.8).panel(0, 3.86, -0.04, 6.2, 0.68, 0, uv.name); END.forEach(([x], i) => k.mat('sign', '#fff', 0.75).panel(-x, 0.08, -0.12, 1.24, 0.3, 0, uv[`e${i}`]));
  for (const s of [-1, 1]) for (const [z, w] of [[12.2, 1.6], [-8.4, 1.2]]) k.at(s * GX, 0, z, (-s * PI) / 2).mat('plaster', '#1d5668').panel(0, 0, 0, w, H, 0).mat('wood', '#6a4428').box(0, 0, -0.05, w, 0.18, 0.1, 'uf');
  k.at().solid(-GX - 0.95, 0, 1.9, D, H).solid(GX + 0.95, 0, 1.9, D, H).solid(0, GZ - 2, W, 4, H);
  // Ribs across the ceiling, like a boat turned over.
  for (const i of range(8)) { k.at(0, 0, 11.4 - i * 2.75).mat('wood', '#9a6a40', 4).box(0, H - 0.24, 0, GX * 2, 0.24, 0.16, 'lrt'); for (const s of [-1, 1]) k.tube([[s * GX, 3.75, 0], [s * (GX - 0.35), 4.25, 0], [s * (GX - 1.1), H - 0.2, 0]], 0.07, 6); } k.at().box(0, H - 0.34, 2, 0.2, 0.34, D - 4, 't');
  // Benches; one half of each may be taken, the other is always free.
  for (const [x, z, h] of [[-1.9, -4.7, 0], [1.9, -4.7, 0], [-0.55, 2, -PI / 2], [0.55, 2, PI / 2]]) {
    k.at(x, 0, z, h).mat('wood', '#c08a50', x + z); for (const q of [-0.16, 0, 0.16]) k.box(0, 0.41, q, 2.5, 0.05, 0.14, ''); k.mat('metal', '#6f8a90'); for (const u of [-1, 1]) k.box(u, 0, 0, 0.07, 0.41, 0.42);
    for (const s of [-1, 1]) { const u = s * 0.62, bx = x + Math.cos(h) * u, bz = z + Math.sin(h) * u, taken = s === (x < 0 ? -1 : 1); k.at(bx, 0, bz, h - PI / 2).solid(0, 0, 0.5, 1.24, 0.46, { tag: taken ? 'chair' : 'bench' }); if (taken) k.seats.push({ x: +bx.toFixed(3), y: 0.46, z: +bz.toFixed(3), heading: h }); }
  }
  // The door wall.
  k.at(0, 0, Z).mat('wood', '#2f5560', 7).box(0, 2.6, -0.1, 2.9, 0.2, 0.24, 'f'); for (const s of [-1, 1]) { k.mat('wood', '#2f5560', 7).box(s * 0.62, 0.02, -0.05, 1.2, 2.55, 0.1, 'uf').box(s * 1.34, 0, -0.08, 0.2, 2.6, 0.18, 'uf'); k.mat('window', '#a8d8e0').panel(s * 0.62, 1.2, -0.11, 0.7, 0.9, 0); k.mat('metal', '#c9a45a').box(s * 0.12, 0.95, -0.13, 0.04, 0.3, 0.05, ''); k.mat('sign', '#fff', 0.25).panel(s * 3.6, 1.35, -0.05, 1.5, 0.75, 0, uv.tap); } k.mat('sign', '#fff', 0.8).panel(0, 2.95, -0.05, 0.96, 0.4, 0, uv.exit);

  // Weed that leans with the current, and strings of bubbles.
  const g = new Room(); for (const [u, v, s, c] of [[0, 0, 1, '#3fae4a'], [0.07, 0.04, 0.8, '#2f8f4c'], [-0.06, 0.05, 0.9, '#6cc04a'], [0.02, -0.06, 0.65, '#4aa858']]) for (const j of range(6)) { const p = (i, e) => [u + Math.sin(i * 1.1 + u * 40) * 0.035 * s + e * 0.03 * (1 - i / 7), (i / 6) * s, v], q = [p(j, -1), p(j, 1), p(j + 1, 1), p(j + 1, -1)]; g.mat('sand', c).quad(...q).quad(q[1], q[0], q[3], q[2]); }
  const spots = Object.entries({ pomfret: [[-1.5, 1.2], [-0.4, 1.5], [1.55, 1.1]], bombil: [[-1.55, 1.3], [0.3, 1.55], [1.5, 1.4], [0.6, 1.5]], seahorse: [[-1.5, 1], [-1.2, 1.5], [0, 1.5], [1.5, 1.2], [1.2, 0.8]], reef: [[-0.3, 1.5], [1.6, 1.5]], rawas: [[-1.5, 1.1], [-1, 1.5], [0.4, 1.5], [1.6, 1.3]], surmai: [[-1.6, 1.4], [1.6, 1.4]], sea: [[-5, 2.4], [-4.2, 2.2], [-2.4, 3.5], [-0.6, 3.6], [2.4, 3.5], [4.1, 2], [5.1, 1.9]] }).flatMap(([id, list]) => list.map(([u, v]) => [TANKS[id], u, v, (id === 'sea' ? 1.5 : 0.85) * (0.75 + 0.5 * r()), r() * 6]));
  const jets = [['pomfret', 0.6, 1.4], ['bombil', -0.5, 1.4], ['reef', 0.55, 1.5], ['rawas', -0.2, 1.5], ['surmai', 0.8, 1.5], ['sea', -1.9, 3.3], ['sea', 2.2, 3.3]], b = new Room(); b.mat('lamp', '#a8e4f4').lathe(0, 0, 0, [[0, -1], [0.7, -0.7], [1, 0], [0.7, 0.7], [0, 1]], 7);
  const M4 = new THREE.Matrix4(), weed = new THREE.InstancedMesh(g.build(), m, spots.length), air = new THREE.InstancedMesh(b.build(), m, jets.length * 12), F = shoals(m); weed.name = 'weed'; air.name = 'bubbles'; weed.frustumCulled = air.frustumCulled = false;
  const tick = (t) => {
    F.tick(t);
    spots.forEach(([T, u, v, s, ph], i) => { const c = Math.cos(T.h), n = Math.sin(T.h), q = Math.sin(t * 0.9 + ph) * 0.16 * s; M4.set(c, q * c, -n, T.x + u * c - v * n, 0, s, 0, T.y + 0.02, n, q * n, c, T.z + u * n + v * c, 0, 0, 0, 1); weed.setMatrixAt(i, M4); }); weed.instanceMatrix.needsUpdate = true;
    jets.forEach(([id, u0, v], j) => { const T = TANKS[id], c = Math.cos(T.h), n = Math.sin(T.h); for (const i of range(12)) { const e = (t * 0.22 + i / 12 + j * 0.13 + hash(i, j) * 0.05) % 1, s = 0.008 + 0.014 * e * (0.6 + hash(j, i)), u = u0 + Math.sin(e * 14 + i) * 0.04; M4.makeScale(s, s, s).setPosition(T.x + u * c - v * n, T.y + 0.08 + e * (T.top - T.y), T.z + u * n + v * c); air.setMatrixAt(j * 12 + i, M4); } }); air.instanceMatrix.needsUpdate = true;
  };
  tick(0); return { kit: k, extra: [...F.all, weed, air], tick };
}

// Street door: sea-green doors, and a lit blue panel with a fish over them.
function front(g) {
  doorway('#1c5560', '#e9dfc4')(g); g.mat('panel', '#4fb8e8', { lit: 1 }).box(-1.4, 3.46, -0.42, 1.4, 4.0, 0.1, 1);
  g.mat('plain', '#0c2c3a').box(-0.5, 3.66, -0.45, 0.32, 3.8, -0.42, 1).box(-0.36, 3.59, -0.45, 0.14, 3.87, -0.42, 1).box(0.32, 3.7, -0.45, 0.48, 3.76, -0.42, 1).box(0.48, 3.58, -0.45, 0.6, 3.88, -0.42, 1);
}

const LAMPS = [...[-1, 1].flatMap((s) => [7.4, 1.8, -4].map((z) => [s * (GX - 0.7), 1.9, z, '#7fdcf0', 0.75, 0.13])), [-3, 2.3, GZ + 0.9, '#78c4ff', 0.9, 0.1], [3, 2.3, GZ + 0.9, '#78c4ff', 0.9, 0.1]];
export default {
  id: 'aquarium', name: 'Marine Drive Aquarium', kind: 'aquarium', door: [-462, -560, 90, 40], front, size: SIZE, entry: [0, 9.6], build, plaques: PLAQUES,
  light: { ambient: '#8fc4d8', level: 0.42, wall: '#1c4a5a', low: '#0c2630', lamps: LAMPS, people: { up: '#a8dcf0', down: '#3a5a68', key: '#c8ecff', fill: 1.15, power: 0.6 } },
};

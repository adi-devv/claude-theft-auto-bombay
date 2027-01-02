// The reading room of the Asiatic Society library in the Town Hall.
import { Room, signSheet, board } from './room-kit.js';
import { range, mulberry, shell, frame, portrait } from './rooms.js';

const PI = Math.PI, SIZE = [17, 27, 8], [W, D, H] = SIZE, X = W / 2, Z = D / 2, TEAK = '#5a2f17', DARK = '#3d1f0f';
const LAMPS = [-8.5, 0, 8.5].flatMap((z) => [[-3.2, 4.9, z], [3.2, 4.9, z]]);

// Head and shoulders on a turned socle.
export function bust(k, x, z, h, seed, col = '#dcd6ca', y = 1.18) {
  k.at(x, y, z, h).mat('marble', col).lathe(0, 0, 0, [[0.15, 0], [0.15, 0.04], [0.08, 0.09], [0.09, 0.16]], 14).lathe(0, 0.15, 0, [[0.1, 0], [0.2, 0.04], [0.27, 0.16], [0.24, 0.25], [0.1, 0.31], [0.075, 0.36], [0.08, 0.42]], 18, 0.62);
  k.lathe(0, 0.52, -0.01, [[0.05, 0], [0.085, 0.05], [0.108, 0.13], [0.112, 0.2], [0.09, 0.28], [0.05, 0.325], [0, 0.335]], 16, 1.12).box(0, 0.655, -0.135, 0.03, 0.07, 0.04, '').box(0, 0.735, -0.115, 0.14, 0.018, 0.03, '').box(0, 0.6, -0.115, 0.06, 0.014, 0.03, '');
  if (seed % 2) k.lathe(0, 0.48, -0.075, [[0, 0], [0.06, 0.06], [0.08, 0.13]], 10); else k.lathe(0, 0.75, 0, [[0.118, 0], [0.13, 0.05], [0.1, 0.12], [0, 0.15]], 14, 1.1);
}
export const plinth = (k, x, z, w, h, col = '#8d8478') => { k.at(x, 0, z).mat('stone', col).box(0, 0, 0, w + 0.12, 0.12, w + 0.12).box(0, 0.12, 0, w, h - 0.2, w).box(0, h - 0.08, 0, w + 0.1, 0.08, w + 0.1, ''); k.solid(0, 0, w + 0.12, w + 0.12, h + 0.6); };

function build(m) {
  const k = new Room(), r = mulberry(5);
  const S = signSheet(1024, [['a', 220, 280, portrait('#8b7350', '#2a2622', '#1a1512')], ['b', 220, 280, portrait('#7c7a5c', '#4a2320', '#cfc2a4')], ['quiet', 300, 120, board('#efe6cc', '#2a1a0e', [['SILENCE', 0.42, 'bold Georgia, serif']])],
    ['name', 1000, 110, board('#2b170b', '#e2c57a', [['THE ASIATIC SOCIETY · READING ROOM', 0.42, 'bold Georgia, serif']])], ['page', 200, 140, (x, w, h) => { x.fillStyle = '#eee5cd'; x.fillRect(0, 0, w, h); x.fillStyle = '#4a4238'; for (let i = 0; i < 13; i++) for (const s of [0.07, 0.55]) x.fillRect(w * s, h * (0.1 + i * 0.062), w * (i % 5 === 4 ? 0.2 : 0.37), h * 0.02); }]]);
  m.uniforms.uSign.value = S.tex; const uv = S.uv;
  shell(k, SIZE, { floor: 'parquet', floorCol: '#8a5a32', wall: '#cfc5a6', ceil: '#e9e4d4', dado: TEAK, dadoH: 1.1 });
  k.at().mat('plain', '#ddd6c2'); for (const i of range(6)) k.box(0, H - 0.4, -11.25 + i * 4.5, W, 0.4, 0.35, 'lrt'); for (const x of [-3.2, 3.2]) k.box(x, H - 0.3, 0, 0.3, 0.3, D, 'fbt');
  // Long walls: bookcases between tall arched windows, a column at every bay.
  for (const s of [-1, 1]) for (const i of range(6)) {
    const z = -11.25 + i * 4.5, arc = (j, q) => [Math.cos((j * PI) / 8) * q, 5.9 + Math.sin((j * PI) / 8) * q, -0.05]; k.at(s * X, 0, z, -s * PI / 2);
    if (i % 2) {
      k.mat('window', '#fffaf0').panel(0, 1.3, -0.05, 2.0, 4.6, 0); for (const j of range(8)) k.quad(arc(j + 1, 1), arc(j, 1), [0, 5.9, -0.05], [0, 5.9, -0.05]);
      k.mat('wood', DARK, 2); for (const u of [-1, -0.34, 0.34, 1]) k.box(u, 1.3, -0.08, 0.07, 4.6, 0.1, 'ftu'); for (const y of [1.25, 2.4, 3.55, 4.7, 5.87]) k.box(0, y, -0.08, 2.1, 0.07, 0.1, 'f'); k.tube(range(9).map((j) => arc(j, 1.03)), 0.06, 6);
    } else {
      k.mat('books', TEAK, i * 3 + s + 2).panel(0, 0.36, -0.3, 3.7, 2.88, 0); k.mat('wood', TEAK, i).box(0, 0, -0.23, 3.9, 0.36, 0.46, 'uf').box(0, 3.24, -0.23, 4.0, 0.2, 0.5, 'f'); for (const u of [-1.9, -0.63, 0.63, 1.9]) k.box(u, 0.36, -0.2, 0.1, 2.9, 0.42, 'uft'); k.solid(0, -0.23, 3.95, 0.5, 3.4); frame(k, i % 4 ? uv.a : uv.b, 0.95, 1.2, s * X, 4.1, z, -s * PI / 2, '#8a6a2c');
    }
    if (i < 5) { k.at(s * (X - 0.35), 0, z + 2.25).mat('plain', '#e4dfd0').lathe(0, 0, 0, [[0.34, 0], [0.34, 0.25], [0.26, 0.35], [0.24, 0.45], [0.2, 6.9], [0.23, 7.0], [0.21, 7.1], [0.36, 7.45], [0.36, 7.65]], 18); k.solid(0, 0, 0.6, 0.6, H); }
  }
  k.at(0, 0, -Z, PI).mat('books', TEAK, 20).panel(0, 0.36, -0.3, 11, 3.6, 0); k.mat('wood', TEAK, 4).box(0, 0, -0.23, 11.2, 0.36, 0.46, 'uf').box(0, 3.96, -0.23, 11.4, 0.22, 0.5, 'f'); for (const u of range(9)) k.box(-5.55 + u * 1.3875, 0.36, -0.2, 0.1, 3.6, 0.42, 'uft'); k.solid(0, -0.23, 11.2, 0.5, 4); k.mat('sign', '#fff', 0.15).panel(0, 4.4, -0.06, 7.4, 0.8, 0, uv.name);
  [[-6.9, -12.4], [6.9, -12.4], [-1.9, -11.2], [1.9, -11.2], [-6.6, 12.4], [6.6, 12.4]].forEach(([x, z], i) => { plinth(k, x, z, 0.46, 1.18, '#7d6f60'); bust(k, x, z, z > 0 ? 0 : PI, i); });
  k.at(0, 0, Z).mat('wood', TEAK, 7).box(0, 3.3, -0.1, 3.1, 0.28, 0.24, 'f'); for (const s of [-1, 1]) { k.mat('wood', TEAK, 7).box(s * 0.62, 0.02, -0.05, 1.2, 3.1, 0.1, 'uf').box(s * 1.36, 0, -0.08, 0.24, 3.3, 0.18, 'uf'); k.mat('wood', DARK, 3); for (const y of [0.3, 1.3, 2.25]) k.box(s * 0.62, y, -0.11, 0.8, 0.75, 0.03, 'f'); } frame(k, uv.quiet, 1.0, 0.4, 0, 3.8, Z, 0);
  // Reading tables with brass lamps, open books and plain chairs.
  for (const z of [-6.6, 0.4, 7.2]) for (const x of [-3.2, 3.2]) {
    k.at(x, 0, z).mat('wood', '#6d3a1c', x + z).box(0, 0.72, 0, 1.3, 0.06, 4.4, '').box(0, 0.6, 0, 1.1, 0.12, 4.2); for (const a of [-1, 1]) for (const b of [-1, 1]) k.lathe(a * 0.5, 0, b * 2, [[0.03, 0], [0.05, 0.1], [0.035, 0.25], [0.06, 0.5], [0.06, 0.62]], 8); k.solid(0, 0, 1.3, 4.4, 0.78);
    for (const u of [-1.2, 1.2]) { k.mat('metal', '#d8b25a').lathe(0, 0.78, u, [[0.09, 0], [0.09, 0.02], [0.015, 0.04], [0.015, 0.36]], 12); k.mat('glass', '#0f5a38').lathe(0, 1.1, u, [[0.13, 0], [0.12, 0.04], [0.05, 0.1], [0, 0.11]], 14, 1.7); k.mat('lamp', '#ffdf9e').lathe(0, 1.05, u, [[0, 0], [0.1, 0.03], [0.1, 0.05]], 12, 1.7); }
    for (const u of [-1.7, -0.55, 0.6, 1.75]) for (const s of [-1, 1]) {
      const h = -s * PI / 2, cx = x + s * 0.98, taken = r() < 0.55; k.at(x + s * 0.36, 0.785, z + u, h);
      if (r() < 0.7) k.mat('sign', '#fff').quad([-0.2, 0.01, 0.14], [0.2, 0.01, 0.14], [0.2, 0.01, -0.14], [-0.2, 0.01, -0.14], uv.page); else k.mat('cloth', ['#6a1d18', '#1f3a2c', '#2a2c4a'][(r() * 3) | 0]).box(0, 0, 0, 0.17, 0.05, 0.24).box(0.02, 0.05, 0, 0.16, 0.04, 0.22);
      k.at(cx, 0, z + u, h).mat('wood', TEAK, u).box(0, 0.42, 0, 0.44, 0.04, 0.42, '').box(0, 0.84, 0.19, 0.42, 0.1, 0.03, '').box(0, 0.62, 0.19, 0.42, 0.06, 0.03, ''); for (const a of [-0.19, 0.19]) k.box(a, 0, -0.18, 0.04, 0.42, 0.04).box(a, 0, 0.19, 0.04, 0.95, 0.04);
      if (taken) { k.solid(0, 0, 0.4, 0.4, 0.46, { tag: 'chair' }); k.seats.push({ x: +cx.toFixed(3), y: 0.46, z: +(z + u).toFixed(3), heading: h }); } else k.at(cx, 0, z + u, h - PI / 2).solid(0, 0, 0.4, 0.4, 0.46, { tag: 'bench' });
    }
  }
  const strip = (a, b, y) => k.quad([a, y, 13], [b, y, 13], [b, y, -10.4], [a, y, -10.4]); k.at().mat('cloth', '#6b1f1c'); strip(-0.9, 0.9, 0.012); k.mat('cloth', '#b08a3c'); strip(-0.83, -0.77, 0.016); strip(0.77, 0.83, 0.016);
  for (const [x, , z] of LAMPS) { k.at(x, 0, z).mat('metal', '#c9a24c').tube([[0, H, 0], [0, 5.3, 0]], 0.02).lathe(0, 5.05, 0, [[0.3, 0], [0.32, 0.04], [0.1, 0.2], [0.03, 0.3]], 18); k.mat('lamp', '#ffe0ae').lathe(0, 4.72, 0, [[0, 0], [0.16, 0.05], [0.26, 0.18], [0.28, 0.33]], 18); }
  return { kit: k };
}

export default {
  id: 'library', name: 'Asiatic Library', kind: 'library', door: [235, 12, 90, 14, 'townhall'], size: SIZE, entry: [0, 9.2], build,
  light: { ambient: '#fff0d6', level: 0.34, wall: '#a89a78', low: '#4a2814', lamps: LAMPS.map(([x, y, z]) => [x, y, z, '#ffd09a', 0.85, 0.07]), windows: [[-8.4, 3.8, -6.7, 2.2], [8.4, 3.8, -6.7, 2.2], [-8.4, 3.8, 2.3, 2.2], [8.4, 3.8, 2.3, 2.2]], people: { up: '#ffeccc', down: '#8f7050', key: '#ffe0b8', fill: 1.2, power: 0.9 } },
  plaques: [{ x: 0, z: -12.2, title: 'The Asiatic Society of Mumbai', text: 'Founded in 1804 as the Literary Society of Bombay. The Town Hall was finished in 1833, and the society has kept its books here ever since.' }],
};

// Private rooms: only a mission opens them (`private` keeps them off the map and off the street).
//   study      Colonel Sorabji's study in Kadamba
//   aasmaan    the service floor of Aasmaan House: camera corridor, lounge, vault, the long stair
// Room space as in room-kit.js. Owner: PLAY (missions/story3.js).
import { Room, signSheet, board } from './room-kit.js';
import { range, shell, frame, portrait } from './rooms.js';

const PI = Math.PI;

function study(m) {
  const k = new Room(), X = 5, Z = 4.5, TEAK = '#54301a';
  const S = signSheet(512, [['a', 220, 280, portrait('#7a6a48', '#5b1c1c', '#1a1512')], ['b', 220, 280, portrait('#55604c', '#26301f', '#cfc2a4')], ['map', 260, 170, board('#d9c79a', '#4a3420', [['BOMBAY 1911', 0.3, 'bold Georgia, serif'], ['all rights reserved, all wrongs forgiven', 0.12, 'Georgia, serif']])]]);
  m.uniforms.uSign.value = S.tex; const uv = S.uv;
  shell(k, [10, 9, 3.6], { floor: 'parquet', floorCol: '#7a4a28', wall: '#5f7259', ceil: '#e4dcc4', dado: TEAK, dadoH: 1.1 });
  for (const x of [-3.2, 3.2]) { k.at(x, 0, -Z, PI).mat('books', TEAK, x + 5).panel(0, 0.36, -0.3, 2.6, 2.4, 0).mat('wood', TEAK, 2).box(0, 0, -0.23, 2.8, 0.36, 0.46, 'uf').box(0, 2.76, -0.23, 2.9, 0.16, 0.5, 'f'); k.solid(0, -0.23, 2.9, 0.5, 3); }
  // The safe, with the portrait that hid it leaning against the shelf.
  k.at(0, 0, -Z).mat('metal', '#3b4347').box(0, 0.75, 0.16, 1.1, 1.1, 0.32, '').mat('metal', '#c9a24c').box(0, 1.68, 0.35, 0.9, 0.04, 0.04, '').box(0, 0.88, 0.35, 0.9, 0.04, 0.04, ''); k.at(0.12, 1.3, -Z + 0.36).lathe(0, 0, 0, [[0, 0], [0.15, 0], [0.15, 0.05], [0, 0.07]], 16); k.at().solid(0, -Z + 0.16, 1.2, 0.36, 2); k.at(0, 0, -Z).mat('wood', TEAK, 4).box(0, 0, 0.2, 1.3, 0.72, 0.42);
  frame(k, uv.a, 0.8, 1.0, 0, 2.05, -Z, PI); frame(k, uv.b, 0.9, 1.1, -X, 1.5, 1.6, PI / 2); frame(k, uv.map, 1.5, 1.0, X, 1.5, 0.4, -PI / 2);
  // Desk, medal case, a green lamp, the leather chair he naps in.
  k.at(3.0, 0, -0.9).mat('wood', '#6d3a1c', 3).box(0, 0.72, 0, 1.2, 0.07, 2.2, '').box(-0.3, 0, 0, 0.5, 0.72, 2.0).mat('metal', '#d8b25a').cyl(0.1, 0.79, 0.75, 0.09, 0.03).tube([[0.1, 0.8, 0.75], [0.1, 1.15, 0.75]], 0.015).mat('glass', '#0f5a38').lathe(0.1, 1.12, 0.75, [[0.15, 0], [0.13, 0.05], [0.04, 0.11], [0, 0.12]], 14).mat('lamp', '#ffdf9e').lathe(0.1, 1.08, 0.75, [[0, 0], [0.11, 0.03], [0.11, 0.05]], 12); k.mat('cloth', '#6a1d18').box(0, 0.79, -0.4, 0.4, 0.04, 0.5).mat('metal', '#e6c15a').cyl(0, 0.83, -0.4, 0.07, 0.015); k.solid(0, 0, 1.25, 2.25, 0.9);
  k.at(-3.4, 0, 2.6, 0.7).mat('cloth', '#4a2a1c').box(0, 0.12, 0, 0.9, 0.34, 0.85).box(0, 0.4, 0.38, 0.9, 0.8, 0.18).box(-0.42, 0.4, 0, 0.15, 0.24, 0.8).box(0.42, 0.4, 0, 0.15, 0.24, 0.8); k.solid(0, 0, 1, 1, 1);
  k.at().mat('cloth', '#7a2a24').box(0, 0.004, 0, 4.2, 0.012, 3.4).mat('cloth', '#c79a4a').box(0, 0.006, 0, 3.6, 0.013, 2.8).mat('cloth', '#6a201c').box(0, 0.008, 0, 3.4, 0.014, 2.6);
  k.at(0, 0, Z).mat('window', '#9fb4d8').panel(0, 0.9, -0.05, 1.7, 1.9, 0).mat('wood', TEAK, 3); for (const x of [-0.9, 0, 0.9]) k.box(x, 0.85, -0.08, 0.08, 2, 0.1, 'u'); k.box(0, 0.8, -0.1, 2, 0.08, 0.2, '');
  k.at(0, 0, 0).mat('metal', '#a8905a').tube([[0, 3.6, 0], [0, 2.95, 0]], 0.02).mat('wood', TEAK, 1); for (const i of range(4)) { k.at(0, 2.9, 0, (i * PI) / 2); k.box(0.7, 0, 0, 1.1, 0.02, 0.16, ''); }
  return { kit: k };
}

// The hall of Kadamba at night: a runner, boards with opinions, a clock, three doors at the end.
export const BOARDS = [6.5, 2, -2.5];
function hall(m) {
  const k = new Room(), X = 4.5, Z = 13, TEAK = '#54301a';
  const S = signSheet(512, [['a', 220, 280, portrait('#6a4a3a', '#26301f', '#cfc2a4')], ['b', 220, 280, portrait('#4c5560', '#5b1c1c', '#1a1512')], ['r', 300, 150, board('#d9c79a', '#4a3420', [['HOUSE RULES', 0.3, 'bold Georgia, serif'], ['No whistling. No Tuesday.', 0.16, 'Georgia, serif']])]]);
  m.uniforms.uSign.value = S.tex; const uv = S.uv;
  shell(k, [9, 26, 3.8], { floor: 'parquet', floorCol: '#6d4226', wall: '#7d6a55', ceil: '#ddd2b8', dado: TEAK, dadoH: 1.2 });
  k.at().mat('cloth', '#6a201c').box(0, 0.004, 0.5, 2.2, 0.012, 23).mat('cloth', '#c79a4a').box(0, 0.002, 0.5, 2.5, 0.011, 23.2);
  for (const z of BOARDS) for (const d of [-0.5, 0, 0.5]) k.at(0, 0, z + d).mat('wood', d ? '#a9743f' : '#c08a50', z + d).box(0, 0.006, 0, 9, 0.022, 0.42, '');
  const door = (x, z, h) => k.at(x, 0, z, h).mat('wood', '#3c2110', 2).box(0, 0, -0.06, 1.5, 2.6, 0.12, '').mat('wood', '#7a4a28', 5).box(0, 0.04, -0.1, 1.1, 2.3, 0.12, '').mat('metal', '#d8b25a').cyl(0.42, 1.05, -0.2, 0.05, 0.06);
  door(-X, -9.5, PI / 2); door(0, -Z, PI); door(X, -9.5, -PI / 2);
  k.at(3.9, 0, 4.3, -PI / 2).mat('wood', '#4a2412', 3).box(0, 0, 0, 0.7, 2.5, 0.5, '').box(0, 2.5, 0, 0.86, 0.16, 0.6, '').mat('lamp', '#ffe9b8').box(0, 1.85, -0.27, 0.46, 0.46, 0.03, '').mat('metal', '#e6c15a').box(0, 0.7, -0.27, 0.1, 0.8, 0.03, ''); k.solid(0, 0, 0.8, 0.6, 2.6);
  for (const [x, z] of [[-3.9, 4.4], [-3.9, -5.5], [3.9, -0.4]]) { k.at(x, 0, z).mat('wood', TEAK, z).box(0, 0, 0, 0.7, 0.8, 1.3, '').mat('lamp', '#ffd89a').lathe(0, 1.05, 0, [[0.2, 0], [0.12, 0.26], [0, 0.27]], 12).mat('metal', '#b8925a').cyl(0, 0.8, 0, 0.06, 0.26); k.solid(0, 0, 0.8, 1.4, 1); }
  frame(k, uv.a, 0.9, 1.1, -X, 1.55, 0.2, PI / 2); frame(k, uv.b, 0.9, 1.1, X, 1.55, 8.6, -PI / 2); frame(k, uv.r, 1.0, 0.5, -X, 1.6, 9.4, PI / 2);
  return { kit: k };
}

export const STAIR = { z0: -8, z1: -27, rise: 9 }; // the long stair: room z where it starts and ends, and how high
function aasmaan(m) {
  const k = new Room(), X = 5, Z = 30, H = 13.5, GOLD = '#b8925a', DK = '#2e2c2a';
  const S = signSheet(512, [['n', 500, 90, board('#1f1d1b', '#e2c57a', [['AASMAAN HOUSE · SERVICE FLOOR', 0.4, 'bold Georgia, serif']])], ['q', 300, 120, board('#efe6cc', '#2a1a0e', [['STAFF DO NOT SIT', 0.32, 'bold Georgia, serif']])]]);
  m.uniforms.uSign.value = S.tex; const uv = S.uv;
  shell(k, [10, 60, H], { floor: 'marble', floorCol: '#d9d0bf', wall: '#8f877a', ceil: '#cfc6b4', dado: DK, dadoH: 1.2 });
  k.at(0, 0, Z).mat('metal', '#9a9894').box(-0.62, 0, -0.06, 1.2, 2.5, 0.1, 'u').box(0.62, 0, -0.06, 1.2, 2.5, 0.1, 'u').mat('sign', '#fff', 0.4).panel(0, 2.8, -0.06, 4, 0.72, 0, uv.n); // the service lift
  // The corridor: bronze ribs, a dome camera on every other one.
  for (const i of range(8)) { const z = 26 - i * 4; for (const s of [-1, 1]) { k.at(s * (X - 0.15), 0, z).mat('metal', GOLD).box(0, 0, 0, 0.3, 4.2, 0.4, 'u'); k.at(s * (X - 0.05), 0.4, z - 2, -s * PI / 2).mat(i % 2 ? 'mirror' : 'wood', i % 2 ? '#c9c2b2' : '#4a2f1c', i).panel(0, 0, 0, 3.2, 3.4, 0); } k.at(0, 4.2, z).mat('metal', DK).box(0, 0, 0, 10, 0.25, 0.4, ''); if (i % 2) k.at(0, 3.85, z).mat('glass', '#101418').lathe(0, 0, 0, [[0, 0], [0.16, 0.06], [0.22, 0.2], [0.22, 0.34]], 16); k.at(0, 4.12, z).mat('lamp', '#ffe2b0').box(3, 0, 0, 1.4, 0.07, 0.2, '').box(-3, 0, 0, 1.4, 0.07, 0.2, ''); }
  // The tape cabinet, and three alarm panels of which one is honest.
  k.at(-4.6, 0, 0.6, PI / 2).mat('metal', '#23282b').box(0, 0, 0, 1.7, 2.3, 0.6, ''); for (const i of range(5)) k.mat('metal', '#59636a').box(0, 0.25 + i * 0.4, -0.32, 1.45, 0.28, 0.05, '').mat('lamp', i % 2 ? '#7dffa8' : '#ff8a5a').box(0.55, 0.36 + i * 0.4, -0.36, 0.07, 0.07, 0.03, ''); k.solid(0, 0, 1.8, 0.7, 2.4);
  for (const [x, z, h] of [[-X, 3.4, PI / 2], [X, 3.4, -PI / 2], [X, -7.2, -PI / 2]]) k.at(x, 1.2, z, h).mat('metal', '#a33a2a').box(0, 0, -0.08, 0.6, 0.8, 0.16, '').mat('lamp', '#ffb09a').box(0, 0.5, -0.18, 0.16, 0.16, 0.04, '');
  // The lounge where nobody may sit: one long sofa, one low table.
  k.at(4.2, 0, -4.4, -PI / 2).mat('cloth', '#27483f').box(0, 0.1, 0, 3.4, 0.34, 0.95).box(0, 0.42, 0.42, 3.4, 0.5, 0.18).mat('cloth', '#d8b25a').box(-1.2, 0.44, 0.2, 0.5, 0.42, 0.16); k.solid(0, 0, 3.4, 1, 0.9); k.at(4.95, 2.1, -4.4, 0).mat('sign', '#fff', 0.2); frame(k, uv.q, 1.2, 0.48, X, 2.1, -4.4, -PI / 2);
  // The vault: a round steel door in the left wall.
  k.at(-X, 0, -4.4, PI / 2).mat('metal', '#54595c').box(0, 0, -0.12, 3.2, 3.3, 0.24, 'u'); for (const [r, y, c] of [[1.35, 0.12, '#8d9496'], [1.1, 0.24, '#6f777a'], [0.32, 0.4, GOLD]]) for (const j of range(20)) { const a = (j / 20) * PI * 2, b = ((j + 1) / 20) * PI * 2, d = -0.12 - y; k.mat('metal', c).quad([0, 1.65, d], [Math.sin(b) * r, 1.65 + Math.cos(b) * r, d], [Math.sin(a) * r, 1.65 + Math.cos(a) * r, d], [0, 1.65, d]); }
  k.mat('metal', GOLD); for (const j of range(3)) { const a = (j * PI) / 3; k.tube([[Math.sin(a) * 0.55, 1.65 + Math.cos(a) * 0.55, -0.58], [-Math.sin(a) * 0.55, 1.65 - Math.cos(a) * 0.55, -0.58]], 0.035); } k.solid(0, -0.2, 3.2, 0.5, 3.4);
  // The long stair, up between two banks of lamps.
  const n = 48, dz = (STAIR.z0 - STAIR.z1) / n, dy = STAIR.rise / n;
  for (const i of range(n)) k.at(0, 0, STAIR.z0 - (i + 0.5) * dz).mat('marble', i % 12 === 11 ? '#b8925a' : '#e4dccb').box(0, 0, 0, 5, (i + 1) * dy, dz, 'ub');
  k.at(0, 0, (STAIR.z1 - Z) / 2).mat('marble', '#e4dccb').box(0, 0, 0, 5, STAIR.rise, Z + STAIR.z1, 'ub');
  for (const s of [-1, 1]) for (const i of range(6)) { const z = STAIR.z0 - 1.83 - i * 3.67, t = Math.min(STAIR.rise, ((i + 1) / 6) * STAIR.rise) + 1.1; k.at(s * 3.75, 0, z).mat('stone', '#6f675a').box(0, 0, 0, 2.5, t, 3.67, 'u').mat('lamp', '#ffdca0').box(-s * 0.9, t, 0, 0.18, 0.3, 0.18, 'u').mat('cloth', '#35552a').box(s * 0.3, t, 0, 1.2, 0.6, 3.2, 'u'); k.solid(0, 0, 2.5, 3.67, H); }
  k.at(0, STAIR.rise, -Z, PI).mat('metal', '#a33a2a').box(0, 0, -0.08, 1.6, 2.5, 0.12, 'u'); // the roof door
  return { kit: k };
}

export default [
  { id: 'study', name: 'The study', kind: 'room', private: true, size: [10, 9, 3.6], entry: [0, 3], build: study,
    light: { ambient: '#ffe8c8', level: 0.2, wall: '#5f7259', low: '#4a2814', lamps: [[3.1, 1.3, -0.2, '#ffcf8a', 0.9, 0.12], [0, 2.7, 0, '#ffcf8a', 0.25, 0.1], [0, 2, 4, '#8fb0ff', 0.35, 0.12]], windows: [], people: { up: '#c8b48a', down: '#5a4632', key: '#ffd8a0', fill: 0.8, power: 0.7 } } },
  { id: 'kadamba_in', name: 'Kadamba, the hall', kind: 'room', private: true, size: [9, 26, 3.8], entry: [0, 11], build: hall,
    light: { ambient: '#ffe2bc', level: 0.2, wall: '#7d6a55', low: '#4a2814', lamps: [[-3.9, 1.2, 4.4, '#ffcf8a', 0.7, 0.12], [-3.9, 1.2, -5.5, '#ffcf8a', 0.7, 0.12], [3.9, 1.2, -0.4, '#ffcf8a', 0.7, 0.12], [0, 2.6, 10, '#8fb0ff', 0.35, 0.1], [0, 2.8, -10, '#ffcf8a', 0.4, 0.1]], windows: [], people: { up: '#c8b48a', down: '#5a4632', key: '#ffd8a0', fill: 0.8, power: 0.7 } } },
  { id: 'aasmaan_in', name: 'Aasmaan House', kind: 'room', private: true, size: [10, 60, 13.5], entry: [0, 28], build: aasmaan,
    rise: (x, z) => (z > STAIR.z0 ? 0 : Math.min(1, (STAIR.z0 - z) / (STAIR.z0 - STAIR.z1)) * STAIR.rise),
    light: { ambient: '#fff0d6', level: 0.34, wall: '#a89a84', low: '#4a4038', lamps: [[0, 3.9, 24, '#ffd9a0', 0.8, 0.08], [0, 3.9, 14, '#ffd9a0', 0.8, 0.08], [0, 3.9, 4, '#ffd9a0', 0.8, 0.08], [0, 3.6, -5, '#ffd9a0', 0.9, 0.08], [0, 7, -14, '#ffd09a', 1, 0.06], [0, 11.5, -24, '#ffd09a', 1, 0.06]], windows: [], people: { up: '#ffeccc', down: '#8f7050', key: '#ffe0b8', fill: 1.2, power: 0.9 } } },
];
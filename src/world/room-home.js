// The player's own place: one room over Veer Nariman Road. A bed that passes the night and saves the game, a steel
// cupboard with a change of shirt. Nothing here heals or feeds: that stays something one goes out for.
// Room space as in room-kit.js. Owner: PLAY.
import { Room, signSheet, board } from './room-kit.js';
import { range, shell, frame, doorway } from './rooms.js';
import { setTime } from '../core/state.js';

const PI = Math.PI, SIZE = [7.2, 9, 3.1], BED = { x: -2.5, z: -2.9 }, CUPBOARD = { x: 3.2, z: -1.9 };
export const SHIRTS = [[0x1d5a5c, 'teal'], [0x7c1f2c, 'maroon'], [0xe6e0d0, 'white'], [0x1c2f57, 'navy'], [0xb8761c, 'mustard'], [0x17181b, 'black']];

const poster = (sky, sun, title) => (x, w, h) => { // a film that never was
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, sky); g.addColorStop(1, '#1b1018'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.fillStyle = sun; x.beginPath(); x.arc(w * 0.5, h * 0.36, w * 0.3, 0, 7); x.fill(); x.fillStyle = '#140c12'; x.fillRect(0, h * 0.62, w, h * 0.38);
  for (let i = 0; i < 9; i++) { const q = h * (0.1 + ((i * 37) % 11) * 0.016); x.fillRect(w * i / 9, h * 0.62 - q, w / 9 + 1, q); }
  x.fillStyle = '#f3dfae'; x.textAlign = 'center'; x.font = `bold ${h * 0.085}px Georgia, serif`; x.fillText(title, w / 2, h * 0.8, w * 0.88); x.font = `${h * 0.04}px Arial`; x.fillText('ALL SHOWS · HOUSE FULL', w / 2, h * 0.9, w * 0.8);
};

function build(m, G) {
  const k = new Room(), [W, D, H] = SIZE, X = W / 2, Z = D / 2;
  const S = signSheet(512, [
    ['film', 200, 280, poster('#c4502e', '#f2b84a', 'RAAT KI LOCAL')], ['film2', 200, 280, poster('#225a6b', '#e9e2c8', 'DO CUTTING')],
    ['cal', 110, 150, board('#f3ead2', '#8c1f1a', [['JAY AMBE STORES', 0.07], ['2', 0.34, 'bold Georgia, serif'], ['Dry goods, wet weather', 0.05]])],
    ['note', 150, 110, board('#f6efa8', '#2a2a33', [['Rent: Friday.', 0.15, 'italic Georgia, serif'], ['Tiffin tin: RETURN IT', 0.11, 'italic Georgia, serif'], ['— Firoza', 0.11, 'italic Georgia, serif']], { rim: '#f6efa8' })],
  ]); m.uniforms.uSign.value = S.tex; const uv = S.uv;
  shell(k, SIZE, { floor: 'checker', floorCol: '#b9a68a', wall: '#8fb3a4', ceil: '#e6e1d3', dado: null });
  k.at().mat('plain', '#3f6a60'); for (const [x, z, w, d] of [[0, -Z + 0.02, W, 0.04], [0, Z - 0.02, W, 0.04], [-X + 0.02, 0, 0.04, D], [X - 0.02, 0, 0.04, D]]) k.box(x, 0, z, w, 0.14, d);
  // The door one came in by.
  k.at(0, 0, Z, 0).mat('wood', '#5b3218', 3).box(0, 0, -0.05, 0.96, 2.15, 0.1, 'uf'); k.mat('wood', '#3c2010', 4); for (const s of [-1, 1]) k.box(s * 0.55, 0, -0.07, 0.13, 2.28, 0.14, 'uf');
  k.box(0, 2.15, -0.07, 1.23, 0.13, 0.14, 'f'); k.mat('metal', '#d8b25a').tube([[0.36, 0.98, -0.12], [0.36, 1.16, -0.12]], 0.016);
  // A wide window over the street, a grille, and a curtain each side.
  k.at(0.5, 0, -Z, PI).mat('window', '#fff8ea').panel(0, 0.95, -0.05, 2.5, 1.45, 0); k.mat('wood', '#3f6a60', 2).box(0, 0.86, -0.09, 2.75, 0.09, 0.2, 'f').box(0, 2.4, -0.07, 2.75, 0.1, 0.14, 'f');
  for (const i of range(4)) k.box(-1.25 + i * 0.833, 0.95, -0.07, 0.07, 1.45, 0.08, 'ftu');
  k.mat('metal', '#2c2f31'); for (const i of range(6)) k.tube([[-1.25, 1.12 + i * 0.24, -0.085], [1.25, 1.12 + i * 0.24, -0.085]], 0.009, 5); k.tube([[-1.75, 2.56, -0.14], [1.75, 2.56, -0.14]], 0.014, 5);
  for (const s of [-1, 1]) for (const i of range(5)) k.mat('cloth', i % 2 ? '#b5482f' : '#c65a3a').box(s * (1.3 + i * 0.085), 0.55, -0.15 - (i % 2) * 0.03, 0.09, 2.0, 0.05, 'f');
  // The bed: a steel cot, a block-printed sheet, a pillow and a folded blanket.
  k.at(BED.x, 0, BED.z, 0).mat('metal', '#5d676c'); for (const [x, z] of [[-0.62, -0.98], [0.62, -0.98], [-0.62, 0.98], [0.62, 0.98]]) k.cyl(x, 0, z, 0.022, z < 0 ? 0.95 : 0.66, 7);
  for (const y of [0.62, 0.78, 0.93]) k.tube([[-0.62, y, -0.98], [0.62, y, -0.98]], 0.014, 5); k.tube([[-0.62, 0.64, 0.98], [0.62, 0.64, 0.98]], 0.014, 5); k.box(0, 0.3, 0, 1.26, 0.05, 1.98, '');
  k.mat('cloth', '#e9dfc6').box(0, 0.35, 0, 1.22, 0.15, 1.94); k.mat('cloth', '#3d6f86').box(0, 0.36, 0.22, 1.27, 0.155, 1.5); for (const i of range(5)) k.mat('cloth', '#d9b45c').box(0, 0.515, -0.4 + i * 0.3, 1.275, 0.004, 0.05);
  k.mat('cloth', '#f2ecdc').box(0, 0.5, -0.72, 0.78, 0.1, 0.36); k.mat('cloth', '#8c2f35').box(0, 0.52, 0.76, 1.0, 0.1, 0.34);
  k.solid(0, 0, 1.3, 2.0, 0.6);
  // Beside it a trunk for a table, with the lamp and a transistor.
  k.at(-1.4, 0, -3.95, 0).mat('metal', '#3a6a55').box(0, 0, 0, 0.72, 0.46, 0.44); k.mat('metal', '#c9a24a').box(0, 0.25, 0.225, 0.1, 0.1, 0.02); k.solid(0, 0, 0.74, 0.46, 0.5);
  k.mat('metal', '#c9a24a').lathe(-0.2, 0.46, 0, [[0.08, 0], [0.07, 0.02], [0.016, 0.05], [0.016, 0.26]], 10); k.mat('lamp', '#ffcf8a').lathe(-0.2, 0.7, 0, [[0.12, 0], [0.07, 0.15]], 12);
  k.mat('wood', '#7a4a22').box(0.16, 0.46, 0, 0.3, 0.19, 0.1); k.mat('metal', '#d9d4c4').box(0.11, 0.49, 0.055, 0.15, 0.13, 0.01); k.tube([[0.28, 0.65, -0.03], [0.42, 1.0, -0.1]], 0.005, 4);
  // The steel cupboard everybody's mother owns, a mirror in its door and bags on top.
  k.at(CUPBOARD.x, 0, CUPBOARD.z, -PI / 2).mat('metal', '#8f9a86').box(0, 0.06, 0, 1.1, 1.95, 0.56, 'u'); k.mat('plain', '#39423a').box(0, 0.06, -0.285, 0.012, 1.95, 0.01, 'f');
  k.mat('mirror').panel(-0.27, 0.75, -0.292, 0.34, 1.0, 0, [0, 0, 1, 1]); k.mat('metal', '#d8d4c8').tube([[0.07, 1.0, -0.31], [0.07, 1.14, -0.31]], 0.013);
  k.mat('cloth', '#7d3a30').box(-0.2, 2.01, 0, 0.6, 0.26, 0.4); k.mat('cloth', '#2f4a6a').box(0.33, 2.01, 0, 0.32, 0.18, 0.36); k.solid(0, 0, 1.12, 0.6, 2.0);
  // The kitchen: a stone slab, a two-ring stove, steel on the shelf, the water pot.
  k.at(X - 0.3, 0, 2.1, -PI / 2).mat('stone', '#8d8a80').box(0, 0, 0, 2.3, 0.82, 0.56); k.mat('marble', '#4a4d4c').box(0, 0.82, -0.02, 2.36, 0.05, 0.62); k.mat('plain', '#d7e0d8').box(0, 0.87, 0.28, 2.3, 0.55, 0.02, ''); k.solid(0, 0, 2.3, 0.6, 0.9);
  k.mat('metal', '#c6c9c6').box(0.5, 0.87, 0, 0.62, 0.09, 0.36); for (const s of [-1, 1]) k.mat('metal', '#232628').lathe(0.5 + s * 0.16, 0.96, 0, [[0.085, 0], [0.085, 0.02], [0.03, 0.02]], 12);
  k.mat('metal', '#b9bcb8').lathe(0.34, 0.98, 0, [[0.09, 0], [0.11, 0.05], [0.11, 0.12], [0.1, 0.12], [0.09, 0.03], [0, 0.03]], 14);
  k.mat('stone', '#a65a38').lathe(-0.75, 0.87, 0.02, [[0.1, 0], [0.19, 0.12], [0.2, 0.22], [0.1, 0.34], [0.12, 0.38]], 16); k.mat('metal', '#c9ccc8').lathe(-0.75, 1.25, 0.02, [[0.13, 0], [0.13, 0.015], [0, 0.03]], 12);
  k.mat('wood', '#6b4424').box(0, 1.55, 0.16, 2.0, 0.035, 0.24, ''); for (const i of range(7)) { const t = (i % 3) * 0.05; k.mat('metal', i % 3 ? '#cfd2ce' : '#d8a54a').lathe(-0.84 + i * 0.27, 1.585, 0.16, [[0.075, 0], [0.08, 0.02], [0.08, 0.13 + t], [0.083, 0.14 + t], [0, 0.17 + t]], 12); }
  // A table, two chairs, the morning's glass and somebody's tiffin.
  k.at(-1.9, 0, 1.3, 0).mat('wood', '#7d5230', 5).box(0, 0.7, 0, 1.1, 0.04, 0.7, ''); for (const [x, z] of [[-0.49, -0.29], [0.49, -0.29], [-0.49, 0.29], [0.49, 0.29]]) k.box(x, 0, z, 0.05, 0.7, 0.05); k.solid(0, 0, 1.12, 0.72, 0.76);
  k.mat('glass', '#b9793f').lathe(0.3, 0.74, 0.1, [[0.022, 0], [0.032, 0.09]], 10); for (const i of range(3)) k.mat('metal', '#cfd2ce').lathe(-0.25, 0.74 + i * 0.075, -0.05, [[0.08, 0], [0.085, 0.01], [0.085, 0.065], [0.08, 0.072]], 16);
  k.tube([[-0.34, 0.76, -0.05], [-0.34, 1.0, -0.05], [-0.16, 1.0, -0.05], [-0.16, 0.76, -0.05]], 0.008, 5); k.mat('cloth', '#dcd6c6').box(0.05, 0.74, 0.16, 0.28, 0.012, 0.36);
  for (const [x, z, h] of [[-1.9, 2.05, 0], [-1.9, 0.55, PI]]) {
    k.at(x, 0, z, h).mat('plain', '#b23a2c').box(0, 0.42, 0, 0.42, 0.035, 0.4, '').box(0, 0.55, 0.19, 0.4, 0.34, 0.03, ''); k.mat('metal', '#8c9296');
    for (const [a, b] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.18], [0.18, 0.18]]) k.cyl(a, 0, b, 0.013, b > 0 ? 0.86 : 0.42, 6); k.solid(0, 0, 0.44, 0.42, 0.5);
  }
  // On the walls; and overhead the fan.
  frame(k, uv.film, 0.72, 1.0, -X, 1.3, -0.6, PI / 2, '#241509'); frame(k, uv.film2, 0.72, 1.0, -X, 1.3, 1.5, PI / 2, '#241509'); frame(k, uv.cal, 0.34, 0.46, X, 1.5, 0.2, -PI / 2, '#8c1f1a'); frame(k, uv.note, 0.3, 0.22, 1.0, 1.5, Z, 0, '#c9bd6a');
  k.at(0, 0, 0).mat('metal', '#d6cfb8').cyl(0, H - 0.5, -0.6, 0.014, 0.5, 6).lathe(0, H - 0.62, -0.6, [[0.05, 0], [0.11, 0.04], [0.11, 0.1], [0.03, 0.14]], 14);
  for (const i of range(3)) { k.at(0, 0, -0.6, 0.4 + (i * PI * 2) / 3); k.box(0, H - 0.57, -0.42, 0.13, 0.012, 0.66, ''); }
  // The tube light: cold white, a little green.
  k.at(0, 0, 0).mat('plain', '#dcdcd4').box(-X + 0.05, 2.5, 0.4, 0.07, 0.07, 1.25); k.mat('lamp', '#f2fff4').box(-X + 0.1, 2.515, 0.4, 0.035, 0.035, 1.16, '');
  // A mat by the bed and slippers on it.
  k.at(-1.35, 0, -2.4, 0).mat('cloth', '#93512f').box(0, 0, 0, 0.7, 0.014, 1.3); k.mat('cloth', '#d3b06a').box(0, 0.002, 0, 0.5, 0.014, 1.1); for (const s of [-1, 1]) k.mat('plain', '#2c5a86').box(s * 0.08, 0.014, 0.1, 0.1, 0.03, 0.26);

  const near = (q, r, ox) => Math.hypot(G.player.pos.x - ox - q.x, G.player.pos.z - q.z) < r;
  return { kit: k, update(dt, api, cur) {
    const ox = cur.g.position.x, h = G.time.clock;
    if (near(BED, 1.75, ox)) return { text: h >= 17 || h < 5 ? 'Sleep till morning and save' : 'Rest till evening and save', action: () => api.rest(() => sleep(G)) };
    if (near(CUPBOARD, 1.35, ox)) return { text: 'Change your shirt', action: () => wear(G, ((G.stats.shirt || 0) + 1) % SHIRTS.length) };
    return null;
  } };
}

// Through to seven in the morning, or the evening for somebody who lies down by day. Nothing mends: only the clock moves.
export function sleep(G) {
  const h = G.time.clock, night = h >= 17 || h < 5;
  if (night && G.time.hours < 24) { G.calendar.advance(); G.events.emit('calendar:day', { date: G.calendar.date.key, season: G.calendar.season }); }
  setTime(G, night ? 7 : 19); G.stats.nights = (G.stats.nights || 0) + 1;
  const ok = !G.missions?.active && G.save?.enabled && G.save.save(true); G.events.emit('home:slept', { night });
  G.ui?.toast?.(`${night ? 'Seven in the morning' : 'Seven in the evening'}${ok ? '. Game saved' : ''}`, 'good');
}
export function wear(G, n, quiet) {
  G.stats.shirt = n; G.characters?.recolour?.(G.player.character, 'top', SHIRTS[n][0]);
  if (!quiet) G.ui?.toast?.(`The ${SHIRTS[n][1]} one today`, 'info');
}

export const HOME = {
  id: 'home', name: 'Kabir’s flat', kind: 'home', door: [-350, -95, 14, 40], front: doorway('#2f5a50', '#cbbd9c', 0.7), size: SIZE, entry: [0, 3.1], build,
  light: {
    ambient: '#f4ead2', level: 0.42, wall: '#8fb3a4', low: '#5d5140', windows: [[0.5, 1.7, -4.5, 1.5]],
    lamps: [[-3.3, 2.45, 0.4, '#e6fff0', 0.95, 0.12], [-1.6, 0.85, -3.9, '#ffbf70', 0.6, 0.35], [2.9, 2.2, 2.1, '#ffd9a0', 0.5, 0.25], [0.5, 1.7, -4.2, '#bcd0e6', 0.25, 0.3]],
    people: { up: '#eef4e6', down: '#85705a', key: '#fff0d8', fill: 1.15, power: 0.85 },
  },
};

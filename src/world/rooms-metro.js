// The Sarang Metro (invented operator): five underground stations on one line. All of them are the
// same walk-in room with its signs changed. The train and the player never leave that room: on a
// ride the car stands still while the station slides away past the windows, tunnel rings run by,
// and the next station slides in. The street side is a glazed entrance on the pavement.
import * as THREE from 'three';
import { Room, signSheet, board, roomMaterial } from './room-kit.js';
import { range } from './rooms.js';
import { STOPS } from './transit-stops.js';

const PI = Math.PI, W = 60, D = 22, H = 4.4, PSD = -5.0, IN = -5.3, OUT = -8.1, GATE = 4.6, HALF = 28.5, TOP = 2.25, SANS = 'Arial, sans-serif', BLACK = '"Arial Black", Arial, sans-serif';
const DOORS = range(12).map((i) => -26.125 + i * 4.75), DW = 1.5, RUN = 400, RIDE = 24, TEAL = '#0f7f86', SAFF = '#f08a24';
const STAND = 15, GAP = 12, ROLL = 7;
export const fare = (a, b) => 10 + 10 * Math.abs(a - b);

export function logo(x, cx, cy, r) { // a crane's wing over a track, in a hexagon
  x.fillStyle = TEAL; x.beginPath(); for (let i = 0; i < 6; i++) x.lineTo(cx + Math.sin((i * PI) / 3) * r, cy - Math.cos((i * PI) / 3) * r); x.fill();
  x.strokeStyle = '#fff'; x.lineCap = 'round'; x.lineWidth = r * 0.17; x.beginPath(); x.moveTo(cx - r * 0.5, cy + r * 0.05); x.quadraticCurveTo(cx - r * 0.2, cy - r * 0.5, cx, cy + r * 0.05); x.quadraticCurveTo(cx + r * 0.2, cy - r * 0.5, cx + r * 0.5, cy + r * 0.05); x.stroke(); x.strokeStyle = SAFF; x.beginPath(); x.moveTo(cx - r * 0.45, cy + r * 0.42); x.lineTo(cx + r * 0.45, cy + r * 0.42); x.stroke();
}
const nameSign = (s) => (x, w, h) => { x.fillStyle = '#0d2b33'; x.fillRect(0, 0, w, h); x.fillStyle = SAFF; x.fillRect(0, h * 0.92, w, h * 0.08); logo(x, h * 0.5, h * 0.46, h * 0.36); x.fillStyle = '#fff'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = `${h * 0.36}px ${BLACK}`; x.fillText(s.name, h, h * 0.34, w - h * 1.2); x.font = `600 ${h * 0.26}px "Nirmala UI", ${SANS}`; x.fillText(s.local, h, h * 0.72, w - h * 1.2); };
const lineMap = (x, w, h) => { x.fillStyle = '#f4f4ef'; x.fillRect(0, 0, w, h); x.fillStyle = TEAL; x.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.12); x.textAlign = 'center'; x.textBaseline = 'middle'; STOPS.forEach((s, i) => { const u = w * (0.1 + i * 0.2); x.fillStyle = '#fff'; x.strokeStyle = '#0d2b33'; x.lineWidth = 4; x.beginPath(); x.arc(u, h * 0.38, h * 0.12, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#0d2b33'; x.font = `700 ${h * 0.2}px ${SANS}`; x.fillText(s.name, u, h * 0.72, w * 0.19); }); };

const spec = { size: [W, D, H], light: { ambient: '#eaf4f6', level: 0.5, wall: '#b9c4c6', low: '#7d8688', lamps: range(8).map((i) => [-26 + (i >> 1) * 17.3, 4.0, i % 2 ? 7 : -1, '#eef6ff', 0.95, 0.045]), people: { up: '#f2f8ff', down: '#8a8f90', key: '#ffffff', fill: 1.7, power: 0.8 } } };

function build(m, G) {
  const S = signSheet(1024, [...STOPS.map((s) => [s.id, 512, 96, nameSign(s)]), ['map', 512, 96, lineMap],
    ['fares', 300, 380, board('#0d2b33', '#ffffff', [['FARES', 0.09, BLACK], ['Same station|₹10', 0.055, SANS], ['1 stop|₹20', 0.055, SANS], ['2 stops|₹30', 0.055, SANS], ['3 stops|₹40', 0.055, SANS], ['4 stops|₹50', 0.055, SANS], ['Tap in, pay when you tap out', 0.04, SANS]])], ['tick', 360, 90, board(SAFF, '#ffffff', [['METRO CARDS', 0.4, BLACK]])], ['exit', 360, 90, board('#1c6b3a', '#ffffff', [['EXIT · STREET', 0.4, BLACK]])],
    ['art', 700, 240, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#13474d'); g.addColorStop(1, '#c4622a'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(255,${190 + i * 6},${120 + i * 12},0.16)`; x.beginPath(); x.arc(w * (0.06 + i * 0.12), h * 1.05, h * (0.35 + (i % 3) * 0.16), 0, 7); x.fill(); } x.strokeStyle = '#fff'; x.lineWidth = 5; for (let i = 0; i < 5; i++) { const u = w * (0.12 + i * 0.19), v = h * (0.3 + (i % 2) * 0.14); x.beginPath(); x.moveTo(u - 34, v); x.quadraticCurveTo(u - 14, v - 28, u, v); x.quadraticCurveTo(u + 14, v - 28, u + 34, v); x.stroke(); } }]]);
  const uv = S.uv, solids = new Room(); m.uniforms.uSign.value = S.tex;
  const mt = roomMaterial(); mt.uniforms.uSign.value = S.tex;
  // ---- station
  const signs = STOPS.map(() => null), k = new Room(), X = W / 2, Z = D / 2;
  k.at().mat('marble', '#a9afb0').quad([-X, 0, Z], [X, 0, Z], [X, 0, PSD], [-X, 0, PSD]); k.mat('plaster', '#dfe4e4').quad([-X, H, -Z + 1.6], [X, H, -Z + 1.6], [X, H, Z], [-X, H, Z]);
  k.mat('stone', '#3a3d3f').quad([-X, -0.7, PSD], [X, -0.7, PSD], [X, -0.7, -9.4], [-X, -0.7, -9.4]).quad([X, -0.7, PSD], [-X, -0.7, PSD], [-X, 0, PSD], [X, 0, PSD]); // track bed and platform edge
  k.at(0, 0, -9.4, PI).mat('plaster', '#c9d2d3').panel(0, -0.7, 0, W, H + 0.7, 0); k.mat('sign', '#fff', 0.35); for (const x of [-21, -7, 7, 21]) k.panel(x, 0.9, -0.02, 7, 2.4, 0, uv.art);
  k.at(0, 0, Z, 0).mat('plaster', '#d3dadb').panel(0, 0, 0, W, H, 0); k.mat('plain', TEAL).box(0, 2.9, -0.03, W, 0.35, 0.06, 'f');
  for (const s of [-1, 1]) { k.at(s * X, 0, 3, -s * PI / 2).mat('plaster', '#d3dadb').panel(0, 0, 0, 16, H, 0); k.mat('plain', TEAL).box(0, 2.9, -0.03, 16, 0.35, 0.06, 'f'); k.at(s * X, 0, -7.2, -s * PI / 2).mat('plaster', '#8d9596').panel(0, 3.85, 0, 4.4, H - 3.85, 0); }
  // The way up: a daylit stair well in the street wall.
  k.at(0, 0, Z, 0).mat('window', '#ffffff').panel(0, 1.5, -0.05, 3.0, 1.35, 0); for (const i of range(8)) k.mat('stone', i % 2 ? '#8f9496' : '#a5aaac').box(0, 0, -0.1 - (7 - i) * 0.12, 3.0, 0.19 * (i + 1), 0.13, 'u'); k.mat('metal', '#c8ced0'); for (const s of [-1, 1]) k.box(s * 1.62, 0, -0.5, 0.2, 3.0, 1.0); k.mat('plain', '#1c6b3a').box(0, 2.9, -0.5, 3.5, 0.5, 1.0, ''); k.mat('sign', '#fff', 0.6).panel(0, 2.95, -1.02, 1.7, 0.42, 0, uv.exit); solids.solid(0, Z - 0.4, 3.0, 0.8, 1);
  // Ticket counter, fares, columns, benches.
  k.at(-9, 0, Z, 0).mat('plain', '#e8ecec').box(0, 0, -0.9, 6, 1.05, 0.7); k.mat('wood', '#6b4a30').box(0, 1.05, -0.9, 6.2, 0.05, 0.85, ''); k.mat('window', '#fff3d0').panel(0, 1.2, -0.04, 5.6, 1.3, 0); k.mat('sign', '#fff', 0.5).panel(0, 2.95, -0.1, 1.9, 0.45, 0, uv.tick).panel(5, 1.0, -0.05, 1.5, 1.9, 0, uv.fares); k.mat('metal', '#aab2b4'); for (const i of range(5)) k.box(-2.8 + i * 1.4, 1.1, -0.9, 0.05, 1.3, 0.05); solids.solid(-9, Z - 0.9, 6, 0.8, 1.05);
  for (const x of [-20, -10, 10, 20]) { k.at(x, 0, 1.2).mat('plaster', '#eef1f1').lathe(0, 0, 0, [[0.42, 0], [0.42, H]], 20); k.mat('plain', TEAL).lathe(0, 1.1, 0, [[0.43, 0], [0.43, 0.35]], 20); solids.solid(x, 1.2, 0.8, 0.8, H); }
  for (const x of [-15, 0, 15]) { k.at(x, 0, 1.2).mat('metal', '#b9c1c3').box(0, 0.4, 0, 2.6, 0.06, 0.5, '').box(-1.1, 0, 0, 0.08, 0.4, 0.4).box(1.1, 0, 0, 0.08, 0.4, 0.4); for (const u of [-0.9, 0, 0.9]) solids.at(x + u, 0, 1.2, -PI / 2).solid(0, 0, 0.5, 0.8, 0.46, { tag: 'bench' }); solids.at(); }
  // Ticket gates across the hall.
  for (const s of [-1, 1]) { k.at(s * 17.2, 0, GATE).mat('metal', '#aeb6b8').box(0, 1.0, 0, 25.4, 0.06, 0.06, '').box(0, 0.1, 0, 25.4, 0.05, 0.05, ''); for (const i of range(19)) k.box(-12.6 + i * 1.4, 0, 0, 0.05, 1.05, 0.05); solids.solid(s * 17.2, GATE, 25.6, 0.16, 1.1); }
  for (const x of [-4.4, -2.64, -0.88, 0.88, 2.64, 4.4]) { k.at(x, 0, GATE).mat('metal', '#d5dadb').box(0, 0, 0, 0.26, 1.0, 1.5); k.mat('plain', TEAL).box(0, 1.0, 0, 0.26, 0.05, 1.5); k.mat('lamp', '#6fffa0').box(0, 1.05, 0.45, 0.14, 0.02, 0.2).box(0, 1.05, -0.45, 0.14, 0.02, 0.2); solids.solid(x, GATE, 0.26, 1.5, 1.05); }
  // Tube lights; the screen between platform and track.
  k.at().mat('lamp', '#f3f9ff'); for (const z of [-2.6, 1.2, 7.4]) for (const i of range(10)) k.box(-27 + i * 6, H - 0.14, z, 4.2, 0.08, 0.16, 't');
  const post = [-X, ...DOORS.flatMap((d) => [d - DW / 2, d + DW / 2]), X]; k.at(0, 0, PSD).mat('metal', '#c3cbcd'); for (let i = 0; i < post.length; i += 2) { const a = post[i], b = post[i + 1], c = (a + b) / 2; k.box(c, 0, 0, b - a, 0.3, 0.12).box(a + 0.05, 0.3, 0, 0.1, 2.0, 0.12).box(b - 0.05, 0.3, 0, 0.1, 2.0, 0.12).box(c, 1.05, 0, b - a, 0.05, 0.05, ''); if (b - a > 2) k.box(c, 0.3, 0, 0.06, 2.0, 0.08); solids.solid(c, PSD - 0.15, b - a, 0.34, 2.5); }
  k.mat('plain', '#0d2b33').box(0, 2.3, 0, W, 0.75, 0.3, ''); k.mat('metal', '#c3cbcd').box(0, 3.05, 0, W, 0.06, 0.34, '');
  const sm = new THREE.Mesh(k.build(), m); sm.frustumCulled = false;
  STOPS.forEach((s, i) => { const q = new Room(); q.at().mat('sign', '#fff', 0.55); for (const x of [-22, -11, 0, 11, 22]) q.panel(x, 2.38, PSD + 0.16, 3.2, 0.6, PI, uv[s.id]).panel(x, 2.38, PSD - 0.16, 3.2, 0.6, 0, uv[s.id]); for (const x of [-14, 0, 14]) q.panel(x, 3.5, -9.36, 3.4, 0.64, PI, uv[s.id]); q.panel(-16, 3.35, GATE - 0.02, 3.6, 0.68, 0, uv.map).panel(0, 3.3, GATE + 0.02, 4.2, 0.79, PI, uv[s.id]).panel(0, 3.3, GATE - 0.02, 4.2, 0.79, 0, uv[s.id]); signs[i] = new THREE.Mesh(q.build(), m); signs[i].frustumCulled = false; sm.add(signs[i]); });
  // ---- train: one long walk-through car
  const t = new Room(), mid = (IN + OUT) / 2; t.at().mat('wet', '#5b6468').quad([-HALF, 0.01, IN], [HALF, 0.01, IN], [HALF, 0.01, OUT], [-HALF, 0.01, OUT]); t.mat('plaster', '#eef2f2').quad([-HALF, TOP, OUT], [HALF, TOP, OUT], [HALF, TOP, IN], [-HALF, TOP, IN]); t.mat('metal', '#aeb7ba').box(0, TOP + 0.02, mid, HALF * 2, 0.35, IN - OUT + 0.1);
  for (const z of [IN - 0.05, OUT + 0.05]) {
    const far = z < mid, lo = [-HALF, ...DOORS.flatMap((d) => [d - DW / 2, d + DW / 2]), HALF];
    for (let i = 0; i < lo.length; i += 2) { const a = lo[i], b = lo[i + 1], c = (a + b) / 2, w = b - a; t.mat('plain', '#e3e8e8').box(c, -0.4, z, w, 1.3, 0.1, '').box(c, 1.95, z, w, 0.3, 0.1, ''); for (const e of [a + 0.08, b - 0.08]) t.box(e, 0.9, z, 0.16, 1.05, 0.1, ''); t.mat('plain', TEAL).box(c, 0.62, z, w, 0.16, 0.115, 'tu'); if (w > 2) { const s = far ? 1 : -1; t.mat('plain', '#1d5f9a').box(c, 0.38, z + s * 0.3, w - 0.5, 0.08, 0.46, '').box(c, 0.46, z + s * 0.09, w - 0.5, 0.42, 0.06, ''); t.mat('metal', '#c9d0d2'); for (const e of [a + 0.3, b - 0.3]) t.tube([[e, 0, z + s * 0.55], [e, TOP, z + s * 0.55]], 0.018, 6); for (const j of range(5)) solids.at(c - 1.15 + j * 0.575, 0, z + s * 0.34, (far ? PI : 0) - PI / 2).solid(0, 0, 0.44, 0.5, 0.46, { tag: 'bench' }); solids.at(); } }
    for (const d of DOORS) { t.mat('sign', '#fff', 0.5).panel(d, 1.98, z + (far ? 0.06 : -0.06), 1.4, 0.26, far ? PI : 0, uv.map); t.mat('plain', '#0d2b33').box(d, 2.0, z, DW, 0.25, 0.1, ''); if (far) { t.mat('metal', '#c3cbcd').box(d, -0.1, z, DW, 1.0, 0.08, '').box(d, 0.9, z, 0.1, 1.1, 0.08, ''); } }
  }
  t.mat('metal', '#c9d0d2'); for (const z of [IN - 0.75, OUT + 0.75]) t.tube([[-HALF, 1.98, z], [HALF, 1.98, z]], 0.016, 6); t.mat('plain', SAFF); for (let x = -27; x < 27; x += 0.9) for (const z of [IN - 0.75, OUT + 0.75]) t.box(x, 1.84, z, 0.03, 0.05, 0.09, '').box(x, 1.89, z, 0.015, 0.09, 0.015, '');
  t.mat('lamp', '#f6fbff').box(0, TOP - 0.03, mid - 0.5, HALF * 2 - 1, 0.03, 0.12, 't').box(0, TOP - 0.03, mid + 0.5, HALF * 2 - 1, 0.03, 0.12, 't');
  for (const s of [-1, 1]) { t.mat('plain', TEAL).box(s * (HALF + 0.1), -0.4, mid, 0.2, 2.9, IN - OUT, ''); t.mat('window', '#28343a').panel(s * (HALF + 0.21), 1.0, mid, 2.0, 1.0, s * PI / 2); t.mat('lamp', '#fffbe8').box(s * (HALF + 0.22), 0.3, mid - 0.9, 0.05, 0.14, 0.3, '').box(s * (HALF + 0.22), 0.3, mid + 0.9, 0.05, 0.14, 0.3, ''); }
  const tm = new THREE.Mesh(t.build(), mt); tm.frustumCulled = false;
  // Door leaves: screen doors first, then the train's.
  const lf = new Room(); lf.at().mat('metal', '#cfd6d8').box(0, 0, 0, 0.74, 0.5, 0.05, '').box(-0.34, 0.5, 0, 0.06, 1.75, 0.05, '').box(0.34, 0.5, 0, 0.06, 1.75, 0.05, '').box(0, 2.05, 0, 0.74, 0.2, 0.05, ''); lf.mat('plain', SAFF).box(0, 1.05, 0, 0.62, 0.05, 0.03, '');
  const leaves = new THREE.InstancedMesh(lf.build(), mt, 48); leaves.frustumCulled = false;
  // Tunnel: ten metres of lining, repeated.
  const rg = new Room(), a = -4.75, b = -9.2; rg.at().mat('stone', '#6d7072').quad([-5, -0.7, a], [5, -0.7, a], [5, -0.7, b], [-5, -0.7, b]).quad([-5, 3.9, b], [5, 3.9, b], [5, 3.9, a], [-5, 3.9, a]); for (const [z, h] of [[b, PI], [a, 0]]) { rg.at(0, 0, z, h).mat('stone', '#7b7f82').panel(0, -0.7, 0, 10, 4.6, 0); rg.mat('plain', '#2c2f31').box(0, 0.6, -0.06, 10, 0.12, 0.12, 'lr').box(0, 1.15, -0.05, 10, 0.06, 0.08, 'lr').box(-4.9, -0.7, -0.05, 0.22, 4.6, 0.1); rg.mat('lamp', '#ffe2b0').box(0, 1.75, -0.08, 1.2, 0.1, 0.08); }
  const rings = new THREE.InstancedMesh(rg.build(), mt, 30); rings.frustumCulled = false;

  // ---- service
  const P = G.player, C = G.world.colliders, M4 = new THREE.Matrix4(), T = { i: 0, dir: 1, phase: 'away', t: 5, tx: 200, sx: 0, open: 0, from: null, riding: false, gate: 0, rides: 0, paid: 0 };
  let ox = null, info = null, api = null, gate = null, bars = [];
  const emit = (n, o) => G.events.emit(n, { kind: 'metro', line: 'metro', station: STOPS[T.i].id, x: ox, y: 0, z: mid, ...o }), inCar = () => P.pos.z < IN + 0.05;
  const place = (i) => { T.i = i; signs.forEach((s, j) => { s.visible = j === i; }); if (info) { info.id = STOPS[i].id; info.name = `${STOPS[i].name} metro`; } };
  const heading = () => { if (T.i === 0) T.dir = 1; else if (T.i === STOPS.length - 1) T.dir = -1; };
  const phase = (p, s) => { T.phase = p; T.t = s; };
  function setup() {
    ox = mt.uniforms.uOrg.value.x = m.uniforms.uOrg.value.x; const u = mt.uniforms; u.uMin.value.set(-HALF, 0, OUT); u.uMax.value.set(HALF, TOP, IN); u.uAmb.value.set('#eef6f8').multiplyScalar(0.55); u.uWall.value.set('#aab4b6'); u.uLow.value.set('#59666b'); range(8).forEach((i) => { u.uLampP.value[i].set(-24.5 + i * 7, 2.0, mid, 0.16); u.uLampC.value[i].set('#f2f8ff').multiplyScalar(0.8); });
    gate = C.addBox(ox, GATE, 4.4, 0.1, 0, { y0: -1, y1: 1.1, tag: 'room' }); bars = DOORS.map((d) => C.addBox(ox + d, PSD - 0.15, DW / 2, 0.17, 0, { y0: -1, y1: 3, tag: 'room' }));
    C.addBox(ox, OUT - 0.15, HALF + 1, 0.2, 0, { y0: -1, y1: 3, tag: 'room' }); for (const s of [-1, 1]) C.addBox(ox + s * (HALF + 0.2), mid, 0.25, 2, 0, { y0: -1, y1: 3, tag: 'room' });
  }
  function update(dt, A, b) {
    api = A; if (ox === null) setup(); if (info !== b.info) { info = b.info; place(T.i); }
    T.t -= dt; const wide = T.phase === 'open' ? 1 : 0; T.open += Math.sign(wide - T.open) * Math.min(Math.abs(wide - T.open), dt * 1.4);
    if (T.phase === 'away') { T.tx = T.dir * -200; if (T.t <= 0) { heading(); phase('in', ROLL); } }
    else if (T.phase === 'in') { const q = Math.max(0, T.t / ROLL); T.tx = -T.dir * 110 * q * q; if (T.t <= 0) { T.tx = 0; phase('open', STAND); emit('train:arrive'); emit('train:doors', { open: true }); } }
    else if (T.phase === 'open') { if (T.t <= 0) { phase('shut', 1.6); emit('train:doors', { open: false }); } }
    else if (T.phase === 'shut') { if (P.pos.z < PSD + 0.35 && P.pos.z > IN - 0.35) P.pos.z += (P.pos.z > (PSD + IN) / 2 ? 1 : -1) * dt * 2; if (T.t <= 0) { T.riding = inCar(); if (T.riding) { phase('run', RIDE); T.rides++; G.ui?.toast?.(`Next station: ${STOPS[T.i + T.dir].name}`, 'info'); } else phase('out', ROLL); emit('train:depart', { to: STOPS[T.i + T.dir].id }); } }
    else if (T.phase === 'out') { const q = 1 - Math.max(0, T.t / ROLL); T.tx = T.dir * 120 * q * q; if (T.t <= 0) { if (T.i > 0 && T.i < STOPS.length - 1) T.dir = -T.dir; phase('away', GAP); } }
    else { const q = 1 - Math.max(0, T.t / RIDE), s = RUN * q * q * q * (q * (q * 6 - 15) + 10); if (s >= RUN / 2 && T.riding !== 'half') { T.riding = 'half'; place(T.i + T.dir); } T.sx = T.riding === 'half' ? T.dir * (RUN - s) : -T.dir * s;
      if (T.t <= 0) { T.sx = 0; T.riding = false; heading(); phase('open', STAND + 3); emit('train:arrive'); emit('train:doors', { open: true }); G.ui?.toast?.(`${STOPS[T.i].name} · ${STOPS[T.i].local}`, 'good'); } }
    const shut = T.open < 0.75; for (const s of bars) s.y1 = shut ? 3 : -0.9;
    T.gate = Math.max(0, T.gate - dt); if (Math.abs(P.pos.z - GATE) < 0.9 && T.gate > 0) T.gate = Math.max(T.gate, 0.2); gate.y1 = T.gate > 0 ? -0.9 : 1.1;
    const B = info.bounds; if (inCar()) { B.minZ = OUT + 0.1; B.maxZ = IN - 0.1; B.ceilY = TOP - 0.05; B.minX = ox - HALF + 0.2; B.maxX = ox + HALF - 0.2; } else { B.minZ = PSD + 0.2; B.maxZ = D / 2; B.ceilY = H; B.minX = ox - W / 2; B.maxX = ox + W / 2; }
    if (P.mode !== 'foot' || T.gate > 0 || Math.abs(P.pos.z - GATE) > 1.9 || Math.abs(P.pos.x - ox) > 5) return null;
    if (P.pos.z > GATE) return { text: P.cash >= 10 ? 'Tap in' : 'Tap in: you need ₹10', action: () => { if (P.cash < 10) return; T.from = T.i; T.gate = 3.5; G.audio?.play?.('cash', { gain: 0.4 }); } };
    const f = fare(T.from ?? T.i, T.i); return { text: `Tap out · ₹${f}`, action: () => { const c = Math.min(f, Math.max(0, P.cash)); if (c) G.combat?.money?.(-c, 'metro'); T.paid = c; T.from = null; T.gate = 3.5; G.audio?.play?.('cash', { gain: 0.5 }); emit('train:fare', { fare: c }); } };
  }
  function tick(time) {
    if (ox === null) return; mt.uniforms.uTime.value = time % 3600; m.uniforms.uOrg.value.x = ox + T.sx; sm.position.x = T.sx; sm.visible = Math.abs(T.sx) < 175; tm.position.x = T.tx; tm.visible = Math.abs(T.tx) < 150;
    let n = 0; const o = T.open * 0.72; for (const [z, x] of [[PSD, T.sx], [IN - 0.05, T.tx]]) for (const d of DOORS) for (const s of [-1, 1]) { M4.makeTranslation(x + d + s * (0.375 + o), 0, z); leaves.setMatrixAt(n++, M4); } leaves.instanceMatrix.needsUpdate = true;
    n = 0; for (const s of [-1, 1]) for (let j = 0; j < 40 && n < 30; j++) { const x = T.sx + s * (35 + j * 10); if (Math.abs(x) < 125) { M4.makeTranslation(x, 0, 0); rings.setMatrixAt(n++, M4); } } rings.count = n; rings.instanceMatrix.needsUpdate = true;
  }
  // Passengers, drawn with the street crowd's one call.
  let folk = null;
  function riders(crowd, makeLook, POSE) {
    if (!api?.inside || api.inside !== info || ox === null) return;
    if (!folk) { const r = G.rng.stream('metro-folk'); folk = []; const add = (car, x, z, h, pose, y = 0) => folk.push({ car, x, z, h, pose, y, look: makeLook(r), s: r.range(0.94, 1.05), ph: r.range(0, 6) });
      for (let i = 0; i < 11; i++) for (const far of [0, 1]) for (let j = 0; j < 5; j++) if (r.chance(0.36)) add(1, (DOORS[i] + DOORS[i + 1]) / 2 - 1.15 + j * 0.575, far ? OUT + 0.36 : IN - 0.36, far ? PI : 0, POSE.sit, -0.33);
      for (let i = 0; i < 14; i++) add(1, r.range(-26, 26), mid + (r.chance(0.5) ? 0.55 : -0.55), r.range(-3, 3), r.chance(0.5) ? POSE.handsUp : POSE.stand); for (let i = 0; i < 16; i++) add(0, DOORS[r.int ? r.int(0, 11) : i % 12] + r.range(0.95, 1.9), r.range(-3.9, -3.1), r.range(-0.4, 0.4), r.chance(0.2) ? POSE.talk : POSE.stand); for (let i = 0; i < 5; i++) add(0, r.range(-24, 24), r.range(6, 9), r.range(-3, 3), POSE.talk); }
    for (const f of folk) { const x = ox + f.x + (f.car ? T.tx : T.sx), d = Math.hypot(x - P.pos.x, f.z - P.pos.z); if (d < 0.95 || d > 45) continue; crowd.add(x, f.y, f.z, f.h, f.s, f.look, f.ph, 0, f.pose, 0); }
  }
  Object.assign(G.metro, { state: T, riders });
  place(0); return { kit: solids, extra: [sm, tm, leaves, rings], tick, update, arrive: (id) => { place(Math.max(0, STOPS.findIndex((s) => s.id === id))); Object.assign(T, { phase: 'away', t: 6, sx: 0, tx: 200, open: 0, riding: false, from: null, gate: 0 }); heading(); }, crowd: true };
}

// The entrance on the pavement: glass sides, a curved roof, stairs going down into the light.
const front = (g) => {
  const w = 1.5, L = 4.6; g.mat('concrete', '#8d9294').box(-w - 0.16, 0, 0, -w, 0.5, L, 2).box(w, 0, 0, w + 0.16, 0.5, L, 2).box(-w - 0.16, 0, L, w + 0.16, 3.0, L + 0.16, 2);
  g.mat('metal', '#cfd6d8'); for (const s of [-1, 1]) for (const z of [0.06, 1.55, 3.05, L]) g.box(s * (w + 0.08) - 0.05, 0.5, z - 0.05, s * (w + 0.08) + 0.05, 2.75, z + 0.05, 2); g.mat('curtain', '#a9c6cb', { lit: 0.6, seed: 3 }); for (const s of [-1, 1]) g.box(s * (w + 0.08) - 0.015, 0.55, 0.1, s * (w + 0.08) + 0.015, 2.5, L, 2);
  g.mat('plain', TEAL).box(-w - 0.4, 2.75, -0.7, w + 0.4, 2.92, L + 0.3, 3, { bottom: true }); g.mat('plain', '#0d2b33').box(-w - 0.2, 2.92, -0.6, w + 0.2, 3.62, -0.42, 2); g.mat('panel', '#f2fbff', { lit: 1 }).box(-1.0, 2.7, 0.6, 1.0, 2.75, 3.8, 1, { top: false, bottom: true });
  // Treads that narrow and dim as they go down, on the back wall and the floor.
  for (let i = 0; i < 9; i++) { const v = 0.62 - i * 0.055, c = `#${[v, v, v * 1.02].map((q) => Math.round(Math.max(0.05, q) * 255).toString(16).padStart(2, '0')).join('')}`, z = i * 0.5; g.mat('plain', c).floor(-w, z, w, z + 0.44, 0.03); g.mat('plain', '#e0b52a').floor(-w, z, w, z + 0.06, 0.036); }
  g.mat('panel', '#5d7c84', { lit: 0.35 }).box(-1.15, 0.05, L - 0.06, 1.15, 2.2, L - 0.02, 1); g.mat('plain', '#20282b').box(-1.15, 0.05, L - 0.09, 1.15, 0.5, L - 0.05, 2); g.mat('metal', '#cfd6d8').box(-0.03, 0.03, 0.3, 0.03, 0.95, L - 0.3, 2);
};
// Lit name boards over all the entrances: one mesh, one canvas.
export function entranceSigns(G) {
  G.metro = { stops: STOPS, state: null, fare };
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 640; const x = cv.getContext('2d'), p = [], u = [], ix = [];
  STOPS.forEach((s, i) => { x.save(); x.translate(0, i * 128); nameSign(s)(x, 640, 128); x.restore(); const h = s.at[2], c = Math.cos(h), n = Math.sin(h), y = G.world.groundY(s.at[0], s.at[1]), wx = s.at[0] - n * 1.2, wz = s.at[1] + c * 1.2, v1 = 1 - i / 5, v0 = v1 - 0.2, b = p.length / 3; for (const [q, yy, uu, vv] of [[1.65, 2.94, 0, v0], [-1.65, 2.94, 0.625, v0], [-1.65, 3.6, 0.625, v1], [1.65, 3.6, 0, v1]]) { p.push(wx + c * q + n * 0.62, y + yy, wz + n * q - c * 0.62); u.push(uu, vv); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide })); m.name = 'metro-signs'; m.frustumCulled = false; G.scene.add(m);
}
const site = (s) => (G) => { const [x, z, h] = s.at, n = Math.sin(h), c = Math.cos(h), C = G.world.colliders, wx = x - n * 1.2, wz = z + c * 1.2, y0 = -0.5; for (const e of [-1.58, 1.58]) C.addBox(wx + c * e - n * 2.35, wz + n * e + c * 2.35, 0.14, 2.35, h, { y0, y1: 3, tag: 'metro' }); C.addBox(wx - n * 2.6, wz + c * 2.6, 1.6, 2.1, h, { y0, y1: 3, tag: 'metro' }); return { x, z, heading: h, wx, wz }; };
export const METRO = STOPS.map((s) => ({ ...spec, id: s.id, name: `${s.name} metro`, kind: 'metro', share: 'metro', site: site(s), front, build, entry: [0, 6.9] }));

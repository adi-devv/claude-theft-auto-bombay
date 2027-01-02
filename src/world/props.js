// Street furniture, trees, signals and signboards. Everything is instanced; the CPU keeps only
// the instances near the camera in each buffer.
import { hillY } from './mapdata.js';
import * as THREE from 'three';
import { propMaterial, foliageMaterial, signMaterial } from './materials.js';
import { PG } from './pg.js';
import { DRESS, dressOpenGround } from './dress.js';
import { CLUTTER, REACH, createClutter, inStationYard, openSand } from './clutter.js';
import { createFoliageTexture, createSignAtlas, createPlateAtlas, SIGN_COUNT, SIGN_ROWS, SIGN_KINDS } from './textures.js';

// ---------- models ----------
const LAMP_H = 8.6;
const M = {
  lamp() { const g = new PG(); g.mat('#4c5254', 0.5, 0.6).tube([0, 0, 0], [0, 1.1, 0], 0.14, 0.12, 8).tube([0, 1.1, 0], [0, LAMP_H - 0.4, 0], 0.085, 0.055, 8).tube([0, LAMP_H - 0.45, 0], [0, LAMP_H + 0.1, -1.7], 0.05, 0.04, 6); g.mat('#303436', 0.5, 0.4).box(-0.15, LAMP_H, -2.35, 0.15, LAMP_H + 0.14, -1.6); g.mat('#ffc27a', 0.4, 0, 0.75, 1).box(-0.12, LAMP_H - 0.05, -2.3, 0.12, LAMP_H + 0.005, -1.7); g.mat('#c9a227', 0.8).tube([0, 0.4, 0], [0, 0.9, 0], 0.135, 0.13, 8); return g.build(); },
  lamp2() { const g = new PG(); g.mat('#5a6163', 0.5, 0.6).tube([0, 0, 0], [0, 1.3, 0], 0.18, 0.15, 8).tube([0, 1.3, 0], [0, 9.4, 0], 0.11, 0.07, 8); for (const s of [-1, 1]) { g.mat('#5a6163', 0.5, 0.6).tube([0, 9.2, 0], [0, 9.75, s * 2.2], 0.06, 0.045, 6); g.mat('#303436', 0.5, 0.4).box(-0.17, 9.64, s * 2.5 - 0.42, 0.17, 9.8, s * 2.5 + 0.42); g.mat('#ffc27a', 0.4, 0, 0.75, 1).box(-0.14, 9.59, s * 2.5 - 0.36, 0.14, 9.645, s * 2.5 + 0.36); } return g.build(); },
  heritage() { const g = new PG(); g.mat('#1d2a24', 0.5, 0.5).tube([0, 0, 0], [0, 0.7, 0], 0.2, 0.13, 8).tube([0, 0.7, 0], [0, 4.4, 0], 0.075, 0.05, 8).tube([-0.75, 4.1, 0], [0.75, 4.1, 0], 0.03, 0.03, 5); for (const [x, y] of [[-0.75, 4.15], [0.75, 4.15], [0, 4.5]]) { g.mat('#ffd9a0', 0.4, 0, 0.42, 1).tube([x, y, 0], [x, y + 0.36, 0], 0.11, 0.17, 8); g.mat('#1d2a24', 0.5, 0.5).tube([x, y + 0.36, 0], [x, y + 0.56, 0], 0.2, 0.02, 8); } return g.build(); },
  signal() { const g = new PG(); g.mat('#3a3d3f', 0.6, 0.4); for (let y = 0; y < 6; y++) { g.mat(y % 2 ? '#1b1b1c' : '#d9b41e', 0.6, 0.1).tube([0, y * 0.56, 0], [0, y * 0.56 + 0.56, 0], 0.08, 0.08, 8); } g.mat('#17181a', 0.6).box(-0.2, 2.75, -0.24, 0.2, 3.95, 0.02); for (const y of [2.95, 3.35, 3.75]) { g.quad([0.18, y + 0.17, -0.46], [-0.18, y + 0.17, -0.46], [-0.18, y + 0.17, -0.24], [0.18, y + 0.17, -0.24]); g.quad([-0.18, y + 0.165, -0.46], [0.18, y + 0.165, -0.46], [0.18, y + 0.165, -0.24], [-0.18, y + 0.165, -0.24]); } return g.build(); },
  gantry() { const g = new PG(); g.mat('#6a7072', 0.5, 0.5).tube([0, 0, 0], [0, 6.0, 0], 0.13, 0.09, 8).tube([0, 5.85, 0], [6.2, 6.15, 0], 0.075, 0.05, 6); g.mat('#17181a', 0.6).box(5.6, 5.2, -0.24, 6.0, 6.4, 0.02); g.mat('#17181a', 0.6).box(-0.2, 2.75, -0.24, 0.2, 3.95, 0.02); return g.build(); },
  disc() { const g = new PG(); g.mat('#ffffff', 0.3, 0, 0.55, 0).disc(0, 0, 0, 0.145, 12); return g.build(); },
  bench() { const g = new PG(); g.mat('#8b8478', 0.9); g.box(-0.8, 0, -0.2, -0.65, 0.42, 0.2).box(0.65, 0, -0.2, 0.8, 0.42, 0.2).box(-0.95, 0.42, -0.24, 0.95, 0.5, 0.24).box(-0.95, 0.5, 0.17, 0.95, 0.92, 0.24); return g.build(); },
  planter() { const g = new PG(); g.mat('#8a7f6c', 0.9).box(-1.7, 0, -0.5, 1.7, 0.42, 0.5); g.mat('#b3a78f', 0.85).box(-1.76, 0.42, -0.56, 1.76, 0.5, 0.56); g.mat('#33271c', 1).box(-1.6, 0.5, -0.4, 1.6, 0.52, 0.4); return g.build(); },
  bollard() { const g = new PG(); g.mat('#2c2e30', 0.5, 0.5).tube([0, 0, 0], [0, 0.72, 0], 0.09, 0.075, 8).tube([0, 0.72, 0], [0, 0.86, 0], 0.11, 0.03, 8); g.mat('#d6b11e', 0.7).tube([0, 0.5, 0], [0, 0.6, 0], 0.088, 0.086, 8); return g.build(); },
  stall() { // cart with a tarpaulin, lamp and heaps of snacks
    const g = new PG(); g.mat('#6e4526', 0.85).box(-0.95, 0.55, -0.5, 0.95, 0.95, 0.5); g.mat('#1f5a48', 0.8).box(-0.97, 0.6, -0.52, 0.97, 0.9, -0.5); g.mat('#b9b5aa', 0.35, 0.8).box(-0.95, 0.95, -0.5, 0.95, 0.99, 0.5);
    for (const x of [-0.7, 0.7]) for (const z of [-0.45, 0.45]) { g.mat('#2a2a2a', 0.8); g.tube([x, 0.28, z - 0.03], [x, 0.28, z + 0.03], 0.28, 0.28, 10); } for (const x of [-0.9, 0.9]) for (const z of [-0.45, 0.45]) g.mat('#54412c', 0.8).box(x - 0.025, 0.95, z - 0.025, x + 0.025, 2.1, z + 0.025);
    g.mat('#255f9a', 0.75).quad([1.25, 1.95, -0.95], [-1.25, 1.95, -0.95], [-1.25, 2.3, 0], [1.25, 2.3, 0]).quad([-1.25, 2.05, 0.8], [1.25, 2.05, 0.8], [1.25, 2.3, 0], [-1.25, 2.3, 0]).quad([-1.25, 1.94, -0.95], [1.25, 1.94, -0.95], [1.25, 2.29, 0], [-1.25, 2.29, 0]).quad([1.25, 2.04, 0.8], [-1.25, 2.04, 0.8], [-1.25, 2.29, 0], [1.25, 2.29, 0]); g.mat('#e8e2d0', 0.75).quad([1.25, 1.75, -0.95], [-1.25, 1.75, -0.95], [-1.25, 1.95, -0.95], [1.25, 1.95, -0.95]).quad([-1.25, 1.75, -0.95], [1.25, 1.75, -0.95], [1.25, 1.95, -0.95], [-1.25, 1.95, -0.95]);
    [['#d98a1c', -0.62], ['#b5371d', -0.2], ['#5f8a2a', 0.24], ['#e3c25a', 0.64]].forEach(([c, x]) => g.mat(c, 0.8).tube([x, 0.99, 0.05], [x, 1.2, 0.05], 0.2, 0.03, 8)); g.mat('#8f9496', 0.3, 0.9).tube([0.5, 0.99, -0.25], [0.5, 1.3, -0.25], 0.13, 0.13, 8);
    g.mat('#fff0c8', 0.4, 0, 0.6, 1).tube([0, 1.88, -0.1], [0, 2.0, -0.1], 0.05, 0.03, 6); return g.build();
  },
  vada() { // red cart, glass case of vadas, kadhai on a stove, stacked pav, yellow canopy
    const g = new PG(); g.mat('#b8261a', 0.55).box(-1.0, 0.34, -0.5, 1.0, 0.98, 0.5); g.mat('#f0c22c', 0.6).box(-1.02, 0.9, -0.53, 1.02, 0.98, 0.53); g.mat('#c9ccce', 0.25, 0.85).box(-1.06, 0.98, -0.56, 1.06, 1.02, 0.56);
    for (const x of [-0.72, 0.72]) for (const z of [-0.4, 0.4]) g.mat('#202020', 0.8).tube([x, 0.24, z - 0.04], [x, 0.24, z + 0.04], 0.24, 0.24, 12);
    for (const x of [-1, 1]) for (const z of [-0.5, 0.5]) g.mat('#d8d4c8', 0.4, 0.6).box(x - 0.025, 1.02, z - 0.025, x + 0.025, 2.3, z + 0.025);
    g.mat('#a89a7c', 0.3).box(-0.95, 1.02, -0.48, 0.05, 1.05, 0.1); for (const [a, b] of [[-0.95, -0.48], [0.03, -0.48], [-0.95, 0.08], [0.03, 0.08]]) g.mat('#c9ccce', 0.3, 0.8).box(a, 1.02, b, a + 0.02, 1.48, b + 0.02); g.box(-0.95, 1.46, -0.48, 0.05, 1.49, 0.1);
    for (let i = 0; i < 24; i++) { const x = -0.84 + (i % 6) * 0.15, z = -0.38 + Math.floor((i % 12) / 6) * 0.17, y = 1.06 + Math.floor(i / 12) * 0.09; g.mat(i % 5 ? '#b3701c' : '#c98a2c', 0.75).tube([x, y, z], [x, y + 0.05, z], 0.06, 0.068, 7).tube([x, y + 0.05, z], [x, y + 0.095, z], 0.068, 0.02, 7); }
    for (let i = 0; i < 18; i++) { const x = 0.17 + (i % 3) * 0.115, z = 0.1 + Math.floor((i % 6) / 3) * 0.13, y = 1.02 + Math.floor(i / 6) * 0.075; g.mat(i % 4 ? '#d9a55c' : '#c98f45', 0.8).box(x, y, z, x + 0.105, y + 0.068, z + 0.12); }
    g.mat('#2a2b2c', 0.6, 0.5).box(0.42, 1.02, -0.4, 0.92, 1.12, 0.06); g.mat('#1c1c1d', 0.45, 0.7).tube([0.67, 1.12, -0.17], [0.67, 1.26, -0.17], 0.12, 0.27, 12); g.mat('#8a5a12', 0.12).tube([0.67, 1.235, -0.17], [0.67, 1.236, -0.17], 0.25, 0.001, 12); for (const [x, z] of [[0.6, -0.2], [0.72, -0.1], [0.7, -0.26]]) g.mat('#c07a20', 0.6).tube([x, 1.23, z], [x, 1.29, z], 0.06, 0.03, 7);
    for (const [x, c] of [[0.6, '#3f7a2c'], [0.75, '#a02318'], [0.9, '#6a3a18']]) g.mat(c, 0.5).tube([x, 1.02, 0.3], [x, 1.2, 0.3], 0.06, 0.05, 8);
    g.mat('#efb51e', 0.75).quad([1.35, 2.16, -1.05], [-1.35, 2.16, -1.05], [-1.2, 2.72, -0.1], [1.2, 2.72, -0.1]).quad([-1.35, 2.16, 0.8], [1.35, 2.16, 0.8], [1.2, 2.72, -0.1], [-1.2, 2.72, -0.1]); g.mat('#c6891a', 0.8).quad([-1.35, 2.14, -1.05], [1.35, 2.14, -1.05], [1.2, 2.7, -0.1], [-1.2, 2.7, -0.1]).quad([1.35, 2.14, 0.8], [-1.35, 2.14, 0.8], [-1.2, 2.7, -0.1], [1.2, 2.7, -0.1]);
    g.mat('#b8261a', 0.7); for (let i = 0; i < 9; i++) if (i % 2 === 0) { const a = -1.35 + i * 0.3; g.quad([a + 0.3, 2.0, -1.06], [a, 2.0, -1.06], [a, 2.17, -1.06], [a + 0.3, 2.17, -1.06]); }
    g.mat('#fff0c8', 0.4, 0, 0.6, 1).tube([0.2, 1.98, -0.1], [0.2, 2.1, -0.1], 0.05, 0.03, 6); return g.build();
  },
  rack() { // clothes on rails under a tarpaulin
    const g = new PG(); g.mat('#6f7578', 0.5, 0.6); for (const x of [-1.05, 1.05]) for (const z of [-0.42, 0.42]) g.box(x - 0.02, 0, z - 0.02, x + 0.02, 2.25, z + 0.02); g.box(-1.05, 1.78, -0.42, 1.05, 1.81, -0.39).box(-1.05, 1.5, 0.05, 1.05, 1.53, 0.08);
    const C = ['#a8322a', '#2c5a7a', '#d8b24a', '#3a6a48', '#e4ddcc', '#7a2f62', '#c86a28', '#222a3a', '#c9a0a8']; for (let i = 0; i < 21; i++) { const x = -0.98 + i * 0.095, l = 0.55 + ((i * 37) % 10) * 0.045; g.mat(C[(i * 5) % 9], 0.9).box(x, 1.77 - l, -0.6, x + 0.05, 1.77, -0.22); } for (let i = 0; i < 9; i++) { const x = -0.95 + i * 0.215; g.mat(C[(i * 4 + 2) % 9], 0.9).box(x, 0.85, 0.05, x + 0.19, 1.5, 0.09); }
    g.mat('#7a5a38', 0.85).box(-1.0, 0.62, -0.4, 1.0, 0.68, 0.4); for (let i = 0; i < 10; i++) g.mat(C[(i * 7 + 1) % 9], 0.9).box(-0.95 + (i % 5) * 0.39, 0.68, i < 5 ? -0.36 : 0.02, -0.62 + (i % 5) * 0.39, 0.74 + ((i * 3) % 5) * 0.04, i < 5 ? -0.04 : 0.34);
    g.mat('#2f6fa8', 0.8).quad([1.25, 2.1, -0.85], [-1.25, 2.1, -0.85], [-1.25, 2.32, 0.5], [1.25, 2.32, 0.5]).quad([-1.25, 2.09, -0.85], [1.25, 2.09, -0.85], [1.25, 2.31, 0.5], [-1.25, 2.31, 0.5]); return g.build();
  },
  bags() { // handbags and chappals hung on a pegboard
    const g = new PG(), C = ['#7a3a1c', '#c0342a', '#1f1c1c', '#c98a2a', '#2f5a6a', '#8a2f5a', '#b8a078', '#3f6a3a']; g.mat('#8a6a44', 0.85).box(-1.05, 0.0, 0.3, 1.05, 2.1, 0.36); g.mat('#6a4c2c', 0.85).box(-1.05, 0.5, -0.42, 1.05, 0.56, 0.3); for (const x of [-1.0, 0.94]) g.box(x, 0, -0.4, x + 0.06, 0.5, -0.34); { const Q = ['#b8482c', '#d8a63a', '#2c6a72', '#e4dcc8', '#8a2f5a', '#3f6a4a', '#c9853a', '#34486a']; for (let i = 0; i < 9; i++) { const x = -1.04 + i * 0.232, l = 0.7 + ((i * 5) % 4) * 0.22; g.mat(Q[(i * 3) % 8], 0.9).box(x, 2.04 - l, 0.36, x + 0.2, 2.06, 0.385 + (i % 2) * 0.02); } g.mat('#7a6a52', 0.9).box(-1.0, 0, 0.36, -0.2, 0.42, 0.62).box(0.1, 0, 0.36, 0.7, 0.32, 0.66); }
    for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const x = -0.98 + i * 0.335, y = 0.86 + j * 0.42, w = 0.2 + ((i * 3 + j) % 3) * 0.035; g.mat(C[(i * 3 + j * 5) % 8], 0.55).box(x, y, 0.16, x + w, y + 0.21, 0.3); g.tube([x + 0.04, y + 0.21, 0.23], [x + w / 2, y + 0.35, 0.23], 0.01, 0.01, 4).tube([x + w / 2, y + 0.35, 0.23], [x + w - 0.04, y + 0.21, 0.23], 0.01, 0.01, 4); }
    for (let i = 0; i < 14; i++) { const x = -0.98 + (i % 7) * 0.28, z = i < 7 ? -0.36 : -0.08; for (const d of [0, 0.1]) g.mat(C[(i * 5 + 2) % 8], 0.7).box(x + d, 0.56, z, x + d + 0.08, 0.6, z + 0.22); }
    g.mat('#d9c48c', 0.85).quad([1.2, 2.0, -0.8], [-1.2, 2.0, -0.8], [-1.2, 2.3, 0.4], [1.2, 2.3, 0.4]).quad([-1.2, 1.99, -0.8], [1.2, 1.99, -0.8], [1.2, 2.29, 0.4], [-1.2, 2.29, 0.4]); return g.build();
  },
  curio() { // brass, beads and lamps on a stepped table
    const g = new PG(); g.mat('#5a2430', 0.9).box(-1.05, 0, -0.42, 1.05, 0.66, 0.4); g.mat('#6e2c3a', 0.9).box(-1.05, 0.66, -0.02, 1.05, 0.92, 0.4).box(-1.05, 0.92, 0.2, 1.05, 1.16, 0.4);
    for (let i = 0; i < 27; i++) { const t = Math.floor(i / 9), x = -0.95 + (i % 9) * 0.235, y = [0.66, 0.92, 1.16][t], z = [-0.24, 0.08, 0.3][t], r = 0.045 + ((i * 7) % 5) * 0.012, hh = 0.1 + ((i * 11) % 7) * 0.035; if (i % 4 === 3) g.mat(['#2c6a6a', '#a03028', '#e0d8c4'][i % 3], 0.6).box(x - 0.07, y, z - 0.05, x + 0.07, y + hh, z + 0.05); else g.mat(i % 3 ? '#b8862c' : '#8a5a20', 0.3, 0.8).tube([x, y, z], [x, y + hh * 0.55, z], r * 0.5, r * 1.3, 8).tube([x, y + hh * 0.55, z], [x, y + hh, z], r * 1.3, r * 0.4, 8); }
    for (const x of [-1.05, 1.05]) g.mat('#54412c', 0.8).box(x - 0.025, 0, 0.36, x + 0.025, 2.2, 0.41); g.box(-1.05, 1.95, 0.36, 1.05, 1.99, 0.4); for (let i = 0; i < 16; i++) g.mat(['#c0342a', '#2f7a8a', '#d8a838', '#e8e0cc', '#5a2a6a'][i % 5], 0.5).box(-1.0 + i * 0.128, 1.95 - 0.35 - ((i * 5) % 4) * 0.08, 0.33, -0.965 + i * 0.128, 1.95, 0.36);
    g.mat('#8e2a22', 0.85).quad([1.2, 2.0, -0.75], [-1.2, 2.0, -0.75], [-1.2, 2.25, 0.5], [1.2, 2.25, 0.5]).quad([-1.2, 1.99, -0.75], [1.2, 1.99, -0.75], [1.2, 2.24, 0.5], [-1.2, 2.24, 0.5]); return g.build();
  },
  shelter() { const g = new PG(); g.mat('#9aa0a2', 0.4, 0.7); for (const x of [-2, 2]) for (const z of [0.55]) g.tube([x, 0, z], [x, 2.6, z], 0.05, 0.05, 6); g.mat('#a02a20', 0.5, 0.2).box(-2.3, 2.58, -0.85, 2.3, 2.7, 0.8); g.mat('#e8e4da', 0.4, 0, 0.14, 1).box(-2.25, 2.7, -0.88, 2.25, 3.05, -0.82); g.mat('#8c9294', 0.4, 0.7).box(-1.7, 0.42, 0.15, 1.2, 0.48, 0.5); g.box(-1.6, 0, 0.3, -1.5, 0.42, 0.38).box(1, 0, 0.3, 1.1, 0.42, 0.38); g.mat('#dfe9ff', 0.3, 0, 0.3, 1).box(1.45, 0.5, 0.2, 1.98, 2.3, 0.3); g.mat('#7a2a1c', 0.5).box(-1.9, 0.7, 0.56, 1.3, 2.1, 0.6); return g.build(); },
  plate() { const g = new PG(); g.mat('#8d9294', 0.5, 0.6).box(-0.78, 0, -0.03, -0.72, 2.55, 0.03).box(0.72, 0, -0.03, 0.78, 2.55, 0.03); return g.build(); },
  hoarding() { const g = new PG(); g.mat('#54585a', 0.6, 0.5); for (const x of [-3.4, 0, 3.4]) { g.box(x - 0.08, 0, 0.1, x + 0.08, 5.4, 0.26); g.tube([x, 3.6, 0.2], [x, 0, 1.9], 0.05, 0.05, 5); } g.box(-4.6, 1.2, 0.02, 4.6, 1.34, 0.2); for (const x of [-3, 0, 3]) { g.mat('#3a3d3f', 0.5, 0.5).tube([x, 1.0, 0], [x, 0.8, -1.1], 0.03, 0.03, 5); g.mat('#fff2d8', 0.4, 0, 0.6, 1).box(x - 0.18, 0.8, -1.2, x + 0.18, 0.88, -1.02); } return g.build(); },
  bin() { const g = new PG(); g.mat('#1e5b3c', 0.7).tube([0, 0.12, 0], [0, 0.9, 0], 0.24, 0.29, 9); g.mat('#16402b', 0.7).tube([0, 0.9, 0], [0, 1.02, 0], 0.3, 0.1, 9); return g.build(); },
  tetra() { const g = new PG(); g.mat('#8f8a80', 0.95); const c = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]]; for (const [x, y, z] of c) { g.tube([0, 0, 0], [x * 1.05, y * 1.05, z * 1.05], 0.36, 0.25, 6); const i = g.v(x * 1.07, y * 1.07, z * 1.07, x, y, z), k0 = g.p.length / 3; const u = Math.abs(y) > 0.9 ? [1, 0, 0] : [0, 1, 0], a = [y * u[2] - z * u[1], z * u[0] - x * u[2], x * u[1] - y * u[0]], l = Math.hypot(...a), A = a.map((q) => q / l), Bv = [y * A[2] - z * A[1], z * A[0] - x * A[2], x * A[1] - y * A[0]]; for (let k = 0; k <= 6; k++) { const t = (k / 6) * 6.2832; g.v(...[0, 1, 2].map((q) => [x, y, z][q] * 1.05 + (A[q] * Math.cos(t) + Bv[q] * Math.sin(t)) * 0.25), x, y, z); } for (let k = 0; k < 6; k++) g.i.push(i, k0 + k, k0 + k + 1); } return g.build(); },
  umbrella() { const g = new PG(); g.mat('#d8d2c4', 0.6).tube([0, 0, 0], [0, 2.5, 0], 0.03, 0.03, 5); for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.2832, b = ((k + 1) / 8) * 6.2832; g.mat(k % 2 ? '#c4301f' : '#efe6d0', 0.8); const p = [Math.sin(a) * 1.3, 2.05, Math.cos(a) * 1.3], q = [Math.sin(b) * 1.3, 2.05, Math.cos(b) * 1.3], t = [0, 2.6, 0]; g.quad(p, q, t, t); g.quad(q, p, t, t); } return g.build(); },
};
// A crown is a handful of leafy masses at the ends of the boughs: a dark solid heart inside each, leaf
// clusters over it. Normals follow the mass, not the card, so a crown shades like one round thing.
// aMat of leaves: sway, 1 = leaf, 1 = never fade edge-on, metres the shadow lookup is pushed outwards.
// form: trunk (share of height), thick, flat (0 = domed crown, 1 = umbrella), lump (size of the masses),
// column (a spire of drooping masses), roots (aerial roots of a banyan), flower (share of cards in bloom), bark.
function tree(R, h, spread, cards, dark, far = false, form = {}) {
  const { trunk = 0.40, thick = 1, flat = 0, lump = 0.40, column = 0, roots = 0, flower = 0, bark = null } = form;
  const g = new PG(true); g.mat('#8a745c', 0.9); g.s.m = [0, 0, 0, 0]; if (bark) g.s.c = bark; const th = h * trunk;
  // Root flare, then a trunk that thins as each bough leaves it.
  const s5 = far ? 4 : 8, B = R.range(-0.16, 0.16), T = [[0, 0, 0, 0.52], [0.03, 0.45, 0.01, 0.33], [0.12 + B, th * 0.55, 0.05, 0.26], [0.02, th * 0.9, -0.03, 0.2], [0.06, th * 1.25, 0.04, 0.1]]; for (const t of T) t[3] *= thick; if (column) T[4] = [0, h * 0.9, 0, 0.04];
  for (let i = 0; i < 4; i++) if (!far || i) g.tube(T[i], T[i + 1], T[i][3], T[i + 1][3], s5);
  const lobes = [], r0 = spread * lump; if (column) for (let i = 0; i < 8; i++) { const t = i / 7; lobes.push([R.range(-0.12, 0.12), th + (h - th) * (0.08 + 0.86 * t), R.range(-0.12, 0.12), spread * (1.05 - 0.62 * t) * R.range(0.9, 1.1)]); }
  else for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + R.range(-0.3, 0.3), l = spread * R.range(0.50, 0.68), t = [Math.sin(a) * l, th + h * (flat ? R.range(0.24, 0.36) : R.range(0.10, 0.34)), Math.cos(a) * l], y = th * R.range(0.72, 1.05), k = R.range(0.42, 0.6), el = [t[0] * k + R.range(-0.2, 0.2), y + (t[1] - y) * k * 0.62, t[2] * k + R.range(-0.2, 0.2)], fk = R.range(0.5, 0.9) * R.sign(), up2 = [t[0] * 0.78 + Math.cos(a) * fk, t[1] + h * R.range(0.04, 0.12), t[2] * 0.78 - Math.sin(a) * fk];
    // A bough bends at an elbow and forks; the crown sits in uneven masses at its ends.
    if (far) g.tube([0.05, y, 0], t, 0.13, 0.05, 3); else g.tube([0.05, y, 0], el, 0.15 * thick, 0.095 * thick, 6).tube(el, t, 0.095 * thick, 0.035, 5).tube(el, up2, 0.075, 0.03, 4);
    lobes.push([...t, r0 * R.range(0.68, 1.16)]); }
  for (let i = 0; i < roots; i++) { const a = i * 2.4 + R.range(-0.3, 0.3), l = spread * (i % 3 ? R.range(0.10, 0.2) : R.range(0.34, 0.6)), x = Math.sin(a) * l, z = Math.cos(a) * l, r = i % 3 ? 0.07 : 0.10, top = th + h * 0.16; if (far && i % 2) continue; g.tube([x * 1.05, 0, z * 1.05], [x * 0.98, top * 0.5, z * 0.98], r * 1.5, r * 0.8, far ? 3 : 5).tube([x * 0.98, top * 0.5, z * 0.98], [x * 0.9, top, z * 0.9], r * 0.8, r * 0.6, far ? 3 : 5); if (!far && i % 3 === 0) for (let j = 0; j < 4; j++) { const q = x + R.range(-0.8, 0.8), w = z + R.range(-0.8, 0.8); g.tube([q, top * R.range(0.35, 0.7), w], [q, top * 1.05, w], 0.014, 0.022, 3); } }
  if (!column) lobes.push([R.range(-0.5, 0.5), h * (flat ? 0.70 : R.range(0.76, 0.84)), R.range(-0.5, 0.5), r0 * 0.98], [spread * 0.24, h * 0.66, -spread * 0.2, r0 * 1.05], [-spread * 0.26, h * 0.7, spread * 0.18, r0 * 0.82]);
  const FL = column ? 1.15 : flat ? 0.50 : 0.74, mid = th + h * 0.22, up = (y) => Math.min(1, Math.max(0, (y - th) / (h * 0.52)));
  const put = (L, d, k) => [L[0] + d[0] * L[3] * k, L[1] + d[1] * L[3] * k * FL, L[2] + d[2] * L[3] * k];
  const nrm = (p, d) => { const c = [p[0], (p[1] - mid) * 1.3, p[2]], l = Math.hypot(...c) || 1; return [d[0] * 0.75 + (c[0] / l) * 0.5, d[1] * 0.75 + (c[1] / l) * 0.5 + 0.18, d[2] * 0.75 + (c[2] / l) * 0.5]; };
  const per = Math.round(cards / lobes.length), sg = far ? 5 : 7, rg = far ? 3 : 4;
  for (const L of lobes) {
    const k0 = g.p.length / 3; // the heart
    for (let a = 0; a <= rg; a++) for (let b = 0; b <= sg; b++) { const t = (a / rg) * Math.PI, q = (b / sg) * 6.2832, d = [Math.sin(t) * Math.sin(q), Math.cos(t), Math.sin(t) * Math.cos(q)], p = put(L, d, far ? 0.80 : 0.68), sh = 0.36 + 0.26 * up(p[1]), n = nrm(p, d), l = Math.hypot(...n); g.s = { c: dark.map((c) => c * sh), m: [0.35 + p[1] * 0.05, 1, 1, r0 * 0.7] }; g.v(...p, ...n.map((v) => v / l), 0.22 + 0.06 * Math.sin(q), 0.44 + 0.12 * (a / rg)); }
    for (let a = 0; a < rg; a++) for (let b = 0; b < sg; b++) { const i = k0 + a * (sg + 1) + b; g.i.push(i, i + sg + 1, i + 1, i + 1, i + sg + 1, i + sg + 2); }
    for (let i = 0; i < per; i++) {
      const y = 1 - (2 * (i + 0.5)) / per, q = i * 2.39996 + R.range(-0.4, 0.4), rr = Math.sqrt(1 - y * y), d = [rr * Math.sin(q), y, rr * Math.cos(q)], p = put(L, d, R.range(0.78, 1.16)), s = (column ? 0.8 : 1) * L[3] * (far ? R.range(0.62, 0.8) : R.range(0.40, 0.56));
      let c = [d[0] * 0.65 + R.range(-0.8, 0.8), d[1] * 0.65 + R.range(-0.8, 0.8), d[2] * 0.65 + R.range(-0.8, 0.8)]; const cl = Math.hypot(...c) || 1; c = c.map((v) => v / cl);
      const w = Math.abs(c[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]; let ux = [c[1] * w[2] - c[2] * w[1], c[2] * w[0] - c[0] * w[2], c[0] * w[1] - c[1] * w[0]]; const ul = Math.hypot(...ux); ux = ux.map((v) => v / ul); const uy = [c[1] * ux[2] - c[2] * ux[1], c[2] * ux[0] - c[0] * ux[2], c[0] * ux[1] - c[1] * ux[0]];
      const sh = (0.68 + 0.32 * up(p[1])) * (0.72 + 0.28 * (d[1] * 0.5 + 0.5)) * R.range(0.84, 1.14), warm = R.range(0.94, 1.14); const bloom = flower && d[1] > -0.1 && R.chance(flower); g.s = { c: bloom ? [2.9 * sh, 0.42 * sh * warm, 0.16 * sh] : [dark[0] * sh * warm, dark[1] * sh, dark[2] * sh], m: [0.35 + p[1] * 0.05, 1, 0, r0 * 0.7] };
      const P = (a, b) => [p[0] + (ux[0] * a + uy[0] * b) * s, p[1] + (ux[1] * a + uy[1] * b) * s, p[2] + (ux[2] * a + uy[2] * b) * s]; g.quad(P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), [0.01, 0.02, 0.49, 0.98], nrm(p, d));
    }
  }
  return g.build();
}
// Hedge plant: leaf cards from the ground up, no trunk; a third of them carry bougainvillea.
function bush(R, cards = 15) {
  const g = new PG(true);
  for (let i = 0; i < cards; i++) {
    const a = (i / cards) * 6.283 * 2.4, r = 0.12 + 0.42 * Math.sqrt(R.next()), low = i < cards * 0.5, x = Math.sin(a) * r, y = low ? 0.32 : R.range(0.55, 0.88), z = Math.cos(a) * r, s = R.range(0.36, 0.5) * (!low && i % 3 === 0 ? 0.62 : 1), t = a + R.range(-0.5, 0.5), tl = low ? R.range(-0.25, 0.1) : R.range(-1.1, -0.3), sh = low ? 0.5 : 0.85 + 0.3 * R.next(), fl = !low && i % 3 === 0;
    const ux = [Math.cos(t), 0, -Math.sin(t)], uy = [Math.sin(t) * Math.sin(tl), Math.cos(tl), Math.cos(t) * Math.sin(tl)]; g.s = { c: fl ? [1.5, 0.26, 2.3] : [0.52 * sh, 0.72 * sh, 0.36 * sh], m: [0.12, 1, 0, 0] };
    const P = (p, q) => [x + (ux[0] * p + uy[0] * q) * s, y + uy[1] * q * s, z + (ux[2] * p + uy[2] * q) * s]; g.quad(P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), [0.01, 0.02, 0.49, 0.98], [x * 0.8, 0.7, z * 0.8]);
  }
  return g.build();
}
function palm(R, h, fronds = 17, n = 7, seg = 7, parts = 4, royal = false) {
  const g = new PG(true); let p = [0, 0, 0]; const lean = royal ? 0.08 : R.range(0.5, 1.3);
  for (let i = 0; i < n; i++) { const t = (i + 1) / n, q = [lean * t * t, h * t, royal ? 0 : 0.2 * Math.sin(t * 3)], rad = (u) => (royal ? (u > 0.84 ? 0.17 : 0.20 + 0.10 * Math.sin(Math.min(1, u * 1.15) * 3.1416)) : 0.2 - 0.07 * u); g.s = { c: royal ? (t > 0.86 ? [0.20, 0.34, 0.10] : [0.40, 0.38, 0.34]) : i % 2 ? [0.17, 0.14, 0.10] : [0.21, 0.175, 0.13], m: [0, 0, 0, 0] }; g.tube(p, q, rad(i / n), rad(t), seg); p = q; }
  for (let i = 0; i < fronds; i++) {
    const a = (i / fronds) * 6.283 * 3.1 + R.range(-0.2, 0.2), up = 0.95 - (i / fronds) * 1.35, L = 3.1 * R.range(0.85, 1.1), dx = Math.sin(a), dz = Math.cos(a), sx = dz, sz = -dx; let o = [...p], pit = up;
    for (let k = 0; k < parts; k++) { const l = L / parts, q = [o[0] + dx * Math.cos(pit) * l, o[1] + Math.sin(pit) * l, o[2] + dz * Math.cos(pit) * l], w = 0.72, b = 0.95 - k * 0.04; g.s = { c: [0.92 * b, 0.86 * b, 0.8 * b], m: [0.6 + k * 0.5, 1, 1, 0.5] }; const dr = 0.30; g.quad([o[0] - sx * w, o[1] - dr, o[2] - sz * w], [q[0] - sx * w, q[1] - dr, q[2] - sz * w], [q[0], q[1], q[2]], [o[0], o[1], o[2]], [0.5 + k / (2 * parts), 0.05, 0.5 + (k + 1) / (2 * parts), 0.5], [0, 1, 0]); g.quad([o[0], o[1], o[2]], [q[0], q[1], q[2]], [q[0] + sx * w, q[1] - dr, q[2] + sz * w], [o[0] + sx * w, o[1] - dr, o[2] + sz * w], [0.5 + k / (2 * parts), 0.5, 0.5 + (k + 1) / (2 * parts), 0.95], [0, 1, 0]); o = q; pit -= 1.68 / parts; }
  }
  return g.build();
}

// A tussock: bent blades, no texture.
function tuft(R) {
  const g = new PG(true); for (let i = 0; i < 16; i++) { const a = R.range(0, 6.283), r = 0.34 * Math.sqrt(R.next()), x = Math.sin(a) * r, z = Math.cos(a) * r, b = R.range(0, 6.283), hh = R.range(0.09, 0.24), w = 0.014, dx = Math.cos(b) * w, dz = Math.sin(b) * w, k = R.range(0.7, 1.3), dry = R.chance(0.25); g.s = { c: dry ? [0.30 * k, 0.25 * k, 0.09 * k] : [0.105 * k, 0.185 * k, 0.035 * k], m: [0.1, 0, 0, 0] }; const tx = x + Math.sin(b) * hh * 0.5, tz = z - Math.cos(b) * hh * 0.5; g.quad([x - dx, 0, z - dz], [x + dx, 0, z + dz], [tx, hh, tz], [tx, hh, tz], [0.1, 0.1, 0.2, 0.2], [0, 1, 0]); }
  return g.build();
}

// ---------- instance pools with camera-distance compaction ----------
class Pool {
  constructor(group, name, geo, mat, max, { shadow = true, color = false, attr = null, far = null, lodR = 0 } = {}) { Object.assign(this, { name, geo, mat, max, shadow, group, attr, color, far, lodR, list: [] }); }
  add(x, y, z, heading = 0, s = 1, extra = null) { this.list.push({ x, y: x < -765 ? y + hillY(x, z) : y, z, heading, s, extra }); return this.list.length - 1; }
  finish() {
    const n = this.list.length; this.n = n; if (!n) return;
    this.m = new Float32Array(n * 16); this.xz = new Float32Array(n * 2); const e = new THREE.Euler(), q = new THREE.Quaternion(), M4 = new THREE.Matrix4(), p = new THREE.Vector3(), sc = new THREE.Vector3();
    this.list.forEach((o, i) => { if (o.rx !== undefined || o.extra?.rx !== undefined) e.set(o.extra.rx, o.extra.ry, o.extra.rz); else e.set(0, -o.heading, 0); q.setFromEuler(e); const s = o.s; p.set(o.x, o.y, o.z); if (typeof s === 'number') sc.setScalar(s); else sc.set(...s); M4.compose(p, q, sc); M4.toArray(this.m, i * 16); this.xz[i * 2] = o.x; this.xz[i * 2 + 1] = o.z; });
    const mesh = (this.mesh = new THREE.InstancedMesh(this.geo, this.mat, n)); mesh.name = this.name; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false; mesh.castShadow = this.shadow; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; mesh.count = 0;
    this.geo.computeBoundingSphere(); mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4000);
    if (this.attr) { this.src = new Float32Array(n * 4); this.list.forEach((o, i) => this.src.set(o.extra.cell, i * 4)); this.dst = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.dst.setUsage(THREE.DynamicDrawUsage); this.geo.setAttribute(this.attr, this.dst); }
    if (this.color) { mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); mesh.instanceColor.setUsage(THREE.DynamicDrawUsage); this.col = new Float32Array(n * 3).fill(1); this.list.forEach((o, i) => { if (o.extra?.tint) this.col.set(o.extra.tint, i * 3); }); }
    if (this.far) { // distant instances: a lighter model that casts no shadow of its own
      const f = (this.farMesh = new THREE.InstancedMesh(this.far, this.mat, n)); f.name = `${this.name}-far`; f.instanceMatrix.setUsage(THREE.DynamicDrawUsage); f.frustumCulled = false; f.castShadow = false; f.receiveShadow = true; f.matrixAutoUpdate = false; f.count = 0; f.boundingSphere = mesh.boundingSphere; this.group.add(f);
    }
    this.list = null; this.group.add(mesh);
  }
  // Struck by a vehicle: lay the prop over, pushed along the blow.
  knock(id, dx = 0, dz = 0) {
    if (!this.m) return; const M4 = new THREE.Matrix4().fromArray(this.m, id * 16), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), l = Math.hypot(dx, dz) || 1; M4.decompose(p, q, s);
    q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(dz / l, 0, -dx / l), 1.48)); p.x += (dx / l) * 1.1; p.z += (dz / l) * 1.1; p.y += 0.2; M4.compose(p, q, s).toArray(this.m, id * 16); this.xz[id * 2] = p.x; this.xz[id * 2 + 1] = p.z; this.dirty = true;
  }
  compact(cx, cz, fx, fz, cy = 0) {
    this.dirty = false;
    if (!this.n) return; if (cy > 160 && !this.high) { this.mesh.visible = false; return; } const { m, xz, mesh, n, farMesh } = this, out = mesh.instanceMatrix.array, R2 = this.max * this.max + cy * cy * 4, L2 = farMesh ? this.lodR * this.lodR - cy * cy : 0, fo = farMesh?.instanceMatrix.array; let c = 0, fc = 0;
    for (let i = 0; i < n; i++) {
      const dx = xz[i * 2] - cx, dz = xz[i * 2 + 1] - cz, d2 = dx * dx + dz * dz; if (d2 > R2) continue; if (d2 > 2500 && cy < 60 && dx * fx + dz * fz < 0.25 * Math.sqrt(d2)) continue;
      if (fo && d2 > L2) { const a = i * 16, b = fc++ * 16; for (let k = 0; k < 16; k++) fo[b + k] = m[a + k]; continue; }
      const a = i * 16, b = c * 16; for (let k = 0; k < 16; k++) out[b + k] = m[a + k];
      if (this.src) { const t = this.dst.array; for (let k = 0; k < 4; k++) t[c * 4 + k] = this.src[i * 4 + k]; } if (this.col) { const t = mesh.instanceColor.array; for (let k = 0; k < 3; k++) t[c * 3 + k] = this.col[i * 3 + k]; }
      c++;
    }
    if (farMesh) { farMesh.count = fc; farMesh.visible = fc > 0; const f = farMesh.instanceMatrix; f.clearUpdateRanges(); f.addUpdateRange(0, fc * 16); f.needsUpdate = true; }
    mesh.count = c; mesh.visible = c > 0; const im = mesh.instanceMatrix; im.clearUpdateRanges(); im.addUpdateRange(0, c * 16); im.needsUpdate = true; if (this.src) { this.dst.clearUpdateRanges(); this.dst.addUpdateRange(0, c * 4); this.dst.needsUpdate = true; } if (this.col) mesh.instanceColor.needsUpdate = true;
  }
}

function signGeo(d = 0.12) { // unit board: x −.5..5, y −.5..5, front faces −Z
  const g = new THREE.BoxGeometry(1, 1, d), n = g.attributes.normal, uv = g.attributes.uv; g.setAttribute('uv2f', new THREE.BufferAttribute(new Float32Array(uv.array), 2)); void n; return g;
}

// The same tree with fewer, larger clusters: what stands beyond lodR.
const LOD = { lodR: 56 }, RAIN = [0.86, 1.02, 0.76], NEEM = [1.08, 1.20, 0.86];

export function createProps(G, F, group, out) {
  const { roadnet, map, colliders, spawnPoints } = G.world, prop = propMaterial(), leafTex = createFoliageTexture(G.rng.stream('leaf')), leaf = foliageMaterial(leafTex), R0 = G.rng.stream('trees');
  const pools = {}, mk = (k, geo, mat, max, o) => (pools[k] = new Pool(group, k, geo, mat, max, mat === prop ? { ...o, color: true } : o)); // tint on every prop: one shader program for them all
  mk('lamp', M.lamp(), prop, 420); mk('lamp2', M.lamp2(), prop, 900); mk('heritage', M.heritage(), prop, 220); mk('signal', M.signal(), prop, 220); mk('gantry', M.gantry(), prop, 320); mk('disc', M.disc(), prop, 260, { shadow: false, color: true });
  mk('bench', M.bench(), prop, 130); mk('bollard', M.bollard(), prop, 110, { shadow: false }); mk('stall', M.stall(), prop, 160); mk('vada', M.vada(), prop, 160); mk('rack', M.rack(), prop, 130); mk('bags', M.bags(), prop, 130); mk('curio', M.curio(), prop, 130); mk('shelter', M.shelter(), prop, 220); mk('plate', M.plate(), prop, 120, { shadow: false }); mk('hoarding', M.hoarding(), prop, 320); mk('bin', M.bin(), prop, 90, { shadow: false }); mk('tetra', M.tetra(), prop, 115, { shadow: false }); mk('umbrella', M.umbrella(), prop, 170);
  const RL = G.rng.stream('trees-far');
  mk('rain', tree(R0, 11, 5.6, 208, RAIN), leaf, 330, { far: tree(RL, 11, 5.6, 64, RAIN, true), ...LOD }); mk('neem', tree(R0, 8, 3.4, 160, NEEM), leaf, 280, { far: tree(RL, 8, 3.4, 56, NEEM, true), ...LOD }); mk('palm', palm(R0, 10.5), leaf, 520, { far: palm(RL, 10.5, 13, 4, 4, 3), ...LOD });
  for (const [k, h, sp, n, m, tint, form] of [
    ['banyan', 10.5, 6.6, 234, 80, [0.72, 0.92, 0.66], { trunk: 0.34, thick: 2.1, lump: 0.42, roots: 14, bark: [0.30, 0.27, 0.23] }],
    ['gulmohar', 7.5, 5.0, 150, 52, [1.05, 1.30, 0.62], { trunk: 0.42, flat: 1, lump: 0.40, thick: 0.85, flower: 0.42, bark: [0.33, 0.29, 0.24] }],
    ['ashoka', 9.5, 1.15, 120, 48, [0.62, 0.94, 0.52], { trunk: 0.13, column: 1, thick: 0.5 }],
    ['peepal', 12, 4.3, 190, 60, [1.22, 1.42, 0.84], { trunk: 0.36, lump: 0.36, thick: 1.35, bark: [0.42, 0.38, 0.33] }],
  ]) mk(k, tree(R0, h, sp, n, tint, false, form), leaf, 300, { far: tree(RL, h, sp, m, tint, true, form), ...LOD });
  mk('royal', palm(R0, 11.5, 15, 8, 9, 4, true), leaf, 480, { far: palm(RL, 11.5, 11, 5, 4, 3, true), ...LOD }); mk('tuft', tuft(R0), leaf, 34, { shadow: false });
  mk('scoot', DRESS.scoot(), prop, 110); mk('moto', DRESS.moto(), prop, 90, { shadow: false }); mk('cycle', DRESS.cycle(), prop, 65, { shadow: false }); mk('erick', DRESS.erick(), prop, 130, { shadow: false }); mk('handcart', DRESS.handcart(), prop, 120); mk('kiosk', DRESS.kiosk(), prop, 170, { color: true }); mk('katta', DRESS.katta(), prop, 150, { shadow: false }); mk('feeder', DRESS.feeder(), prop, 130); mk('barricade', DRESS.barricade(), prop, 140);
  mk('cargo', DRESS.cargo(), prop, 140, { color: true }); mk('lorry', DRESS.lorry(), prop, 260, { color: true }); mk('railing', DRESS.railing(), prop, 130, { shadow: false }); mk('span', DRESS.span(), prop, 170, { shadow: false });
  mk('garden', DRESS.garden(), prop, 190, { shadow: false }); mk('paling', DRESS.paling(), prop, 260, { shadow: false, far: DRESS.paling(true), lodR: 48 });
  mk('planter', M.planter(), prop, 140, { shadow: false }); for (const k in CLUTTER) mk(k, CLUTTER[k](), prop, REACH[k], { shadow: false });
  mk('shrub', bush(R0), leaf, 150, { shadow: false });
  const signTex = createSignAtlas(), names = [...new Set([...roadnet.roads.map((r) => r.name), ...map.ESTATES.map((e) => e.name)])].slice(0, 48), plates = createPlateAtlas(names);
  mk('sign', signGeo(), signMaterial(signTex, 'sb-sign'), 170, { shadow: false, attr: 'aCell' }); mk('board', signGeo(0.1), signMaterial(plates.tex, 'sb-sign'), 1200, { shadow: false, attr: 'aCell' });
  for (const k of ['rain', 'palm', 'royal', 'banyan', 'peepal', 'gulmohar', 'lamp2']) pools[k].high = true;
  spawnPoints.stalls = [];
  // Loose street furniture: gone from the collision world on impact, left lying on the ground.
  const loose = (...ids) => ({ onBreak(v) { const h = v?.heading ?? 0, s = (v?.speed ?? 1) < 0 ? -1 : 1; for (const [k, id] of ids) pools[k].knock(id, Math.sin(h) * s, -Math.cos(h) * s); } });
  const lamps = [], heads = [];
  // Street furniture keeps clear of the statue and the fountains so their outlines read (LANDMARKS request, round 3).
  const CLEAR = [[0, 0], [221, -21], [52, 418]]; for (const list of F.footprints.values()) for (const o of list) if (o.ref === 'tilak' && !CLEAR.some((c) => c[0] === o.x)) CLEAR.push([o.x, o.z]);
  const nearStatue = (x, z, r = 13) => (out.statue && Math.hypot(x - out.statue[0], z - out.statue[1]) < r) || CLEAR.some((c) => Math.hypot(x - c[0], z - c[1]) < r);
  // Claimed spots in a 6 m hash: no radius here is large enough to reach past the next cell.
  const spots = new Map(), sk = (a, b) => (a + 2000) * 8192 + b + 2000;
  const clash = (x, z, r) => { const a = Math.floor(x / 6), b = Math.floor(z / 6); for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) { const c = spots.get(sk(i, j)); if (c) for (const t of c) if ((t[0] - x) ** 2 + (t[1] - z) ** 2 < (r + t[2]) ** 2) return true; } return false; };
  const take = (x, z, r) => { const k = sk(Math.floor(x / 6), Math.floor(z / 6)), c = spots.get(k); if (c) c.push([x, z, r]); else spots.set(k, [[x, z, r]]); };
  const post = (x, z, r, h, tag, o) => colliders.addCircle(x, z, r, { y1: h, tag, ...o });
  // Is this spot ordinary footpath, clear of the carriageway, buildings and other furniture?
  const okFoot = (x, z, r) => F.roadDist(x, z) > r * 0.6 && F.outerDist(x, z) < 1.5 && !clash(x, z, r) && !colliders.blocked?.(x, z, r * 0.8);
  const glow = (x, y, z, c, s, i) => G.render?.addGlow?.(x, y, z, c, s, { intensity: i, street: true });
  const WARM = 0xffa552, WHITE = 0xffe2b8;
  let clutter;

  function build() {
    // The fountain, the horse, the Tilak statue and the station front keep their foreground.
    for (const [x, z, r] of [[32, 410, 4], [-302, -106, 9], [-316, -106, 9], [-288, -106, 9], ...(out.statue ? [[out.statue[0], out.statue[1], 9]] : []), ...CLEAR.slice(3).map((c) => [c[0], c[1], 7])]) for (let a = -r; a <= r; a += 4) for (let b = -r; b <= r; b += 4) take(x + a, z + b, 3);
    // No tree, lamp or cart in front of a mansion's gateway.
    for (const e of map.ESTATES) { const ux = (e.gate.x - e.drive.x) / 8, uz = (e.gate.z - e.drive.z) / 8; for (let o = -6; o <= 6; o += 2) for (const d of [1, 4, 7, 10]) take(e.gate.x + ux * d - uz * o, e.gate.z + uz * d + ux * o, 1.6); }
    // ---- signals first: they own their corners ----
    for (const nd of roadnet.nodes.values()) {
      if (nd.kind !== 'signal' || nd.phases.length < 2) continue;
      for (const l of nd.links) {
        const r = l.road, d = l.end === 'b' ? 1 : -1, s = d > 0 ? r.sB - 5.0 : r.sA + 5.0, big0 = r.lanes >= 3, near = -d * (r.half + 0.55), p0 = roadnet.offsetPoint(r, s, near), p = !big0 && nearStatue(p0.x, p0.z) ? roadnet.offsetPoint(r, s, -near) : p0, h = p.heading + (d > 0 ? Math.PI : 0), big = r.lanes >= 3;
        if (F.roadDist(p.x, p.z) < 0.15) continue;
        pools[big ? 'gantry' : 'signal'].add(p.x, 0.15, p.z, h); post(p.x, p.z, 0.16, 4, 'signal'); take(p.x, p.z, 0.8);
        const c = Math.cos(h), sn = Math.sin(h), hd = { node: nd.id, road: r, state: '', discs: [], glows: [] };
        for (const [lx, ly] of big ? [[0, 2.95], [5.8, 5.4]] : [[0, 2.95]]) for (let k = 0; k < 3; k++) { const x = p.x + lx * c + 0.255 * sn, z = p.z + lx * sn - 0.255 * c, y = 0.15 + ly + k * 0.4; hd.discs.push(pools.disc.add(x, y, z, h)); if (k === 1) hd.glows.push([x, y - 0.4, z]); }
        hd.glows = hd.glows.map(([x, y, z]) => ({ y, h: G.render?.addGlow?.(x, y, z, 0xff2010, 0.75, { intensity: 0.7 }), x, z })); heads.push(hd);
      }
    }
    // ---- lamps ----
    const lampAt = (x, z, h, kind, heads1, y, color = WARM, pw = 1) => { if (CLEAR.slice(1, 3).some((q) => Math.hypot(x - q[0], z - q[1]) < 5)) return; pools[kind].add(x, 0.15, z, h); post(x, z, 0.15, 8, 'lamp'); take(x, z, 0.7); const c = Math.cos(h), s = Math.sin(h); for (const lz of heads1) { const gx = x - lz * s, gz = z + lz * c; lamps.push({ x: gx, z: gz, c: color, p: pw, y }); glow(gx, y, gz, color, kind === 'heritage' ? 0.9 : 1.5, kind === 'heritage' ? 0.6 : 1); } };
    for (const r of roadnet.roads) {
      const big = r.median > 0, bay = r.id.startsWith('md'), step = big ? 27 : r.kind === 'lane' ? 34 : 30; let k = 0;
      if (big) for (let s = r.sA + 9; s < r.sB - 8; s += step) { const p = roadnet.sample(r, s); lampAt(p.x, p.z, p.heading + Math.PI / 2, 'lamp2', [-2.5, 2.5], 9.76); }
      if (bay) for (let s = r.sA + 5; s < r.sB - 4; s += 18) { const p = roadnet.offsetPoint(r, s, -(r.half + 0.7)); if (F.roadDist(p.x, p.z) > 0.3) lampAt(p.x, p.z, p.heading, 'heritage', [0], 4.6, WHITE, 0.55); }
      if (!big) for (let s = r.sA + 7; s < r.sB - 6; s += step / (r.lanes > 1 ? 1.35 : 1), k++) { const side = k % 2 ? 1 : -1, p = roadnet.offsetPoint(r, s, side * (r.half + 0.5)); if (okFoot(p.x, p.z, 0.3) && !nearStatue(p.x, p.z)) lampAt(p.x, p.z, p.heading - (side * Math.PI) / 2, 'lamp', [-2.0], 8.72); }
    }
    for (const id of ['gateway_plaza']) { const z = map.ZONES.find((q) => q.id === id); for (let x = 172; x < 215; x += 13) for (let y = 494; y < 512; y += 14) if (F.zoneAt(x, y) === z && !colliders.blocked?.(x, y, 1)) lampAt(x, y, 0, 'heritage', [0], 4.6, WHITE, 0.6); }
    for (const nd of roadnet.nodes.values()) if (nd.kind === 'roundabout') for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + 0.5, x = nd.x + Math.sin(a) * (nd.island - 0.9), z = nd.z + Math.cos(a) * (nd.island - 0.9); if (!clash(x, z, 1)) lampAt(x, z, a, 'heritage', [0], 4.6, WHITE, 0.7); }

    clutter = createClutter(G, F, out, { pools, clash, take, loose, lampAt, glow, lamps, okFoot, cellOf: (c) => [(c % 4) / 4, 1 - (Math.floor(c / 4) + 1) / SIGN_ROWS, 0.25, 1 / SIGN_ROWS], KINDS: SIGN_KINDS });
    // ---- bus shelters: the same stations the traffic system stops at ----
    for (const r of roadnet.roads) {
      if (r.lanes < 2 || r.sB - r.sA < 110) continue;
      for (const dir of [1, -1]) { const len = r.sB - r.sA, u = len * (r.length > 260 ? 0.36 : 0.45), s = dir > 0 ? r.sA + u : r.sB - u, foot = dir > 0 ? r.footL : r.footR, p = roadnet.offsetPoint(r, s, -dir * (r.half + Math.min(foot - 0.9, 2.6))), h = p.heading + (dir > 0 ? Math.PI / 2 : -Math.PI / 2); if (F.roadDist(p.x, p.z) < 0.9 || clash(p.x, p.z, 1.9)) continue; pools.shelter.add(p.x, 0.15, p.z, h); take(p.x, p.z, 2.6); const c = Math.cos(h), sn = Math.sin(h); for (const lx of [-2, 2]) post(p.x + lx * c - 0.55 * sn, p.z + lx * sn + 0.55 * c, 0.08, 2.6, 'shelter'); colliders.addBox(p.x, p.z, 1.7, 0.25, h, { y0: 2.5, y1: 3.05, tag: 'shelter' }); lamps.push({ x: p.x, z: p.z, c: 0xdfe9ff, p: 0.35, y: 2.6 }); }
    }
    // ---- trees along footpaths, promenade palms ----
    const places = Object.values(map.PLACES); // where people start: no trunk between them and the camera
    const plant = (kind, x, z, s = 1, y = 0.14, always = false) => { if (places.some((q) => (q.x - x) ** 2 + (q.z - z) ** 2 < 42) || nearStatue(x, z) || clash(x, z, 0.3) || (!always && kind !== 'palm' && F.inKeep(x, z, 0.75))) return; { // which tree grows here, how tall, and which way the sea wind has bent it
      const V = G.rng.at('species', x, z), u = V.next(), k = kind === 'palm' ? (u < 0.78 || x < -480 && z > -800 ? 'palm' : 'royal') : kind === 'rain' ? (u < 0.40 ? 'rain' : u < 0.62 ? 'banyan' : u < 0.80 ? 'gulmohar' : 'peepal') : u < 0.36 ? 'neem' : u < 0.54 ? 'ashoka' : u < 0.74 ? 'gulmohar' : u < 0.88 ? 'peepal' : 'rain';
      const q = s * (kind === 'neem' && k !== 'neem' && k !== 'ashoka' ? 0.72 : 1) * V.range(0.88, 1.12), wide = V.range(0.88, 1.14), lean = k === 'ashoka' || k === 'royal' ? 0.015 : k === 'palm' ? 0.09 : 0.05;
      pools[k].add(x, y, z, 0, [q * wide, q * V.range(0.86, 1.16), q * wide], { rx: V.range(-lean, lean), ry: V.range(0, 6.28), rz: V.range(-lean, lean) });
    } post(x, z, kind === 'palm' ? 0.24 : 0.36 * s, 6, 'tree'); take(x, z, 1); out.treeAt.push([x, z, kind === 'palm' ? 1.6 : kind === 'rain' ? 5.5 * s : 3.2 * s]); };
    for (const r of roadnet.roads) {
      const R = G.rng.stream(`tree:${r.id}`), bay = r.id.startsWith('md');
      if (r.arcade && r.id.startsWith('dn')) continue;
      for (const side of [-1, 1]) { const foot = side < 0 ? r.footL : r.footR; if (r.seaSide === (side < 0 ? 'left' : 'right')) continue; if (foot < 2.4) continue;
        for (let s = r.sA + R.range(6, 14); s < r.sB - 6; s += bay ? R.range(13, 19) : R.range(14, 30)) { const p = roadnet.offsetPoint(r, s, side * (r.half + 0.75)); if (!okFoot(p.x, p.z, 0.9)) continue; const zone = F.zoneAt(p.x + Math.cos(p.heading) * side * 8, p.z + Math.sin(p.heading) * side * 8); if (bay) plant('palm', p.x, p.z, R.range(0.8, 1.05)); else if (zone?.use === 'cricket') plant('rain', p.x, p.z, R.range(0.85, 1.2)); else if (R.chance(0.72)) plant('neem', p.x, p.z, R.range(0.75, 1.15)); } }
    }
    // Maidan edges, gardens, beach.
    for (const z of map.ZONES) {
      const R = G.rng.stream(`zone:${z.id}`);
      if (z.use === 'cricket') { const P = z.poly; let cx = 0, cz = 0; for (const q of P) { cx += q[0] / P.length; cz += q[1] / P.length; } for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 5; s < L; s += R.range(9, 15)) { const x0 = a[0] + ((b[0] - a[0]) * s) / L, z0 = a[1] + ((b[1] - a[1]) * s) / L, l = Math.hypot(cx - x0, cz - z0); for (const inn of [3.5, 7, 11]) { const x = x0 + ((cx - x0) / l) * inn, y = z0 + ((cz - z0) / l) * inn; if (F.outerDist(x, y) > 1.6 && !clash(x, y, 3) && !colliders.blocked?.(x, y, 1.2)) { plant(z.id === 'oval' && R.chance(0.45) ? 'palm' : 'rain', x, y, R.range(0.85, 1.15)); break; } } } } }
      if (z.use === 'cricket' || z.use === 'garden') { const xs = z.poly ? z.poly.map((p) => p[0]) : [z.circle.x - z.circle.r, z.circle.x + z.circle.r], zs = z.poly ? z.poly.map((p) => p[1]) : [z.circle.z - z.circle.r, z.circle.z + z.circle.r], T = G.rng.stream(`tuft:${z.id}`), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), n = Math.min(2600, ((x1 - x0) * (z1 - z0)) / 9); let hx = 0, hz = 0; for (let i = 0; i < n; i++) { if (i % 7 === 0) { hx = T.range(x0, x1); hz = T.range(z0, z1); } const x = hx + T.range(-2.6, 2.6), y = hz + T.range(-2.6, 2.6); if (F.zoneAt(x, y) !== z || F.outerDist(x, y) < 0.6 || (spawnPoints.cricket || []).some((p) => Math.hypot(x - p.x, y - p.z) < 13)) continue; pools.tuft.add(x, 0.13, y, T.range(0, 6.28), T.range(0.7, 1.5)); } }
      if (z.use === 'garden') { const c = z.circle || { x: 92, z: 305, r: 45 }; for (let i = 0; i < 60; i++) { const a = R.range(0, 6.283), q = Math.sqrt(R.next()) * c.r, x = c.x + Math.sin(a) * q, y = c.z + Math.cos(a) * q; if (F.zoneAt(x, y) !== z || F.outerDist(x, y) < 1.2 || clash(x, y, 2.6) || colliders.blocked?.(x, y, 1.5)) continue; plant(R.chance(z.circle ? 0.3 : 0.75) ? 'palm' : 'rain', x, y, R.range(0.7, 1)); } }
      if (z.use === 'beach') { for (let i = 0; i < 150; i++) { const t = R.next(), x = -600 - t * 190 + R.range(-20, 20), y = -835 - t * 150 + R.range(-20, 20); if (F.zoneAt(x, y) !== z || F.outerDist(x, y) < 2 || clash(x, y, 3.4)) continue; if (i % 3 === 0) plant('palm', x, y, R.range(0.8, 1.1), 0.05); else if (i % 9 === 1) { const h = R.range(0, 6.28); pools.stall.add(x, 0.07, y, h); colliders.addBox(x, y, 0.95, 0.5, h, { y1: 1.3, tag: 'stall', low: true }); take(x, y, 1.8); spawnPoints.vendors.push({ x: x - Math.sin(h) * 0.85, z: y + Math.cos(h) * 0.85, heading: h, kind: 'bhel' }); lamps.push({ x, z: y, c: 0xffd9a0, p: 0.7, y: 2.2 }); glow(x, 1.95, y, 0xffd9a0, 0.5, 0.8); } } clutter.beach(z); }
    }
    // ---- vada pav: ten named stalls first, so the best corners are theirs ----
    const vendor = (x, z, h, kind, y = 0.15) => { spawnPoints.vendors.push({ x: x - Math.sin(h) * 0.85, z: z + Math.cos(h) * 0.85, heading: h, kind }); spawnPoints.stalls.push({ x, z, heading: h, kind: kind === 'vada-pav' ? 'vadapav' : kind }); lamps.push({ x, z, c: 0xffd9a0, p: 0.7, y: 2.2 }); glow(x, y + 1.95, z, 0xffdfa8, 0.9, 0.8); };
    const cellOf = (c) => [(c % 4) / 4, 1 - (Math.floor(c / 4) + 1) / SIGN_ROWS, 0.25, 1 / SIGN_ROWS];
    const vada = (x, z, h, y) => {
      pools.vada.add(x, y, z, h); colliders.addBox(x, z, 1.0, 0.55, h, { y1: 1.3, tag: 'stall', low: true }); take(x, z, 2.0); vendor(x, z, h, 'vada-pav', y);
      const c = Math.cos(h), s = Math.sin(h), at = (lx, lz) => [x + lx * c - lz * s, z + lx * s + lz * c];
      for (const [lx, lz, dh, w, hh, yy] of [[0, -0.98, 0, 2.3, 0.56, 2.42], [0, 0.72, Math.PI, 2.3, 0.56, 2.42], [0, -0.575, 0, 1.5, 0.36, 0.72]]) { const [px, pz] = at(lx, lz); pools.sign.add(px, y + yy, pz, h + dh, [w, hh, 0.4], { cell: cellOf(SIGN_KINDS.vadapav[0]) }); }
    };
    for (const [x0, z0, plain] of [[-494, -230], [-655, -862, 1], [-262, -80], [168, -400], [-32, 4], [44, 556], [190, 500, 1], [152, -664], [32, 372], [-140, -588], [60, -124], [-478, -40]]) {
      let best = null; const R = roadnet.nearest(x0, z0, 60);
      if (plain) { for (let a = 0; a < 90 && !best; a++) { const q = a * 0.35, x = x0 + Math.sin(a * 2.4) * q, z = z0 + Math.cos(a * 2.4) * q; if (map.isLand(x, z) && F.outerDist(x, z) > 1 && !clash(x, z, 2) && !colliders.blocked?.(x, z, 1.6)) best = [x, z, 0.4, F.zoneAt(x, z)?.surface === 'sand' ? 0.06 : 0.13]; } }
      else if (R) for (let k = 0; k < 160 && !best; k++) { const r = R.road, s = R.s + (k % 2 ? 1 : -1) * (k >> 2) * 1.5, side = (k & 2 ? -1 : 1) * (Math.sign(R.side) || 1), foot = side < 0 ? r.footL : r.footR; if (foot < 2.4 || s < r.sA + 9 || s > r.sB - 9) continue; const p = roadnet.offsetPoint(r, s, side * (r.half + 1.0)); if (okFoot(p.x, p.z, 1.5)) best = [p.x, p.z, p.heading + side * Math.PI / 2, 0.15]; }
      if (best) vada(best[0], best[1], best[2], best[3]);
    }
    // ---- Colaba Causeway: kerb-side bazaar, stall against stall ----
    for (const r of roadnet.roads) if (/^cc/.test(r.id)) { const R = G.rng.stream(`bazaar:${r.id}`); for (const side of [-1, 1]) for (let s = r.sA + 11; s < r.sB - 10; s += R.range(2.25, 2.8)) { if (R.chance(0.06)) { s += 1.6; continue; } const p = roadnet.offsetPoint(r, s, side * (r.half + 0.78)), h = p.heading + side * Math.PI / 2; if (!okFoot(p.x, p.z, 1.15)) continue; const k = R.pick(['rack', 'bags', 'curio', 'rack', 'bags']); pools[k].add(p.x, 0.15, p.z, h + R.range(-0.05, 0.05)); colliders.addBox(p.x, p.z, 1.05, 0.42, h, { y1: 1.9, tag: 'stall', low: true }); take(p.x, p.z, 1.2); if (R.chance(0.3)) vendor(p.x, p.z, h, 'curios'); } }
    // Above the crowd: bunting and cables from side to side, blade signs off every other front.
    for (const r of roadnet.roads) {
      const cc = /^cc/.test(r.id), bazaar = cc || r.kind === 'lane' || /^(lt1|dn3|ps1)/.test(r.id); if (!bazaar) continue; const R = G.rng.stream(`over:${r.id}`);
      for (let s = r.sA + 10; s < r.sB - 10; s += cc ? R.range(13, 20) : R.range(30, 48)) { const p = roadnet.sample(r, s); if (!colliders.blocked?.(p.x + Math.cos(p.heading) * (r.half + r.footR + 1.5), p.z + Math.sin(p.heading) * (r.half + r.footR + 1.5), 1) || !colliders.blocked?.(p.x - Math.cos(p.heading) * (r.half + r.footL + 1.5), p.z - Math.sin(p.heading) * (r.half + r.footL + 1.5), 1)) continue; const o = (r.footR - r.footL) / 2; pools.span.add(p.x + Math.cos(p.heading) * o, R.range(7.4, 8.6), p.z + Math.sin(p.heading) * o, p.heading, [r.half + (r.footL + r.footR) / 2 + 0.4, 1, 1]); }
      if (cc) for (const side of [-1, 1]) for (let s = r.sA + R.range(6, 12); s < r.sB - 6; s += R.range(6, 11)) { const foot = side < 0 ? r.footL : r.footR, p = roadnet.offsetPoint(r, s, side * (r.half + foot + 1.6)); if (!colliders.blocked?.(p.x, p.z, 0.6)) continue; const q = roadnet.offsetPoint(r, s, side * (r.half + foot - 0.95)); pools.sign.add(q.x, R.range(6.2, 7.4), q.z, p.heading, [2.2, 0.62, 1], { cell: cellOf(R.pick([...SIGN_KINDS.shopb, ...SIGN_KINDS.shopc, ...SIGN_KINDS.shopf])) }); }
    }
    // ---- vendors, benches, bins, bollards, name plates ----
    for (const r of roadnet.roads) {
      const R = G.rng.stream(`dress:${r.id}`), busy = r.id.startsWith('cc') ? 70 : r.arcade ? 13 : r.id.startsWith('md') ? 44 : /^(cc|sbs|mg|lt|ps|vn)/.test(r.id) ? 32 : 60;
      for (const side of [-1, 1]) {
        const foot = side < 0 ? r.footL : r.footR, sea = r.seaSide === (side < 0 ? 'left' : 'right');
        if (foot >= 2.4) for (let s = r.sA + R.range(6, busy); s < r.sB - 6; s += busy * R.range(0.6, 1.5)) {
          const o = side * (r.half + (sea ? foot - 1.4 : 0.85)), p = roadnet.offsetPoint(r, s, o), h = p.heading + (sea ? -side : side) * Math.PI / 2; if (!okFoot(p.x, p.z, 1.1)) continue;
          pools.stall.add(p.x, 0.15, p.z, h); colliders.addBox(p.x, p.z, 0.95, 0.5, h, { y1: 1.3, tag: 'stall', low: true }); take(p.x, p.z, 1.6); { const kind = R.pick(['chai', 'bhel', 'juice', 'paan']); spawnPoints.stalls.push({ x: p.x, z: p.z, heading: h, kind }); spawnPoints.vendors.push({ x: p.x - Math.sin(h) * 0.85, z: p.z + Math.cos(h) * 0.85, heading: h, kind }); } lamps.push({ x: p.x, z: p.z, c: 0xffd9a0, p: 0.55, y: 2.2 }); glow(p.x, 2.08, p.z, 0xffd9a0, 0.45, 0.8);
        }
        if (sea) for (let s = r.sA + 12; s < r.sB - 10; s += 24) { const p = roadnet.offsetPoint(r, s, side * (r.half + foot * 0.62)); if (okFoot(p.x, p.z, 0.9)) { pools.bench.add(p.x, 0.15, p.z, p.heading + (side * Math.PI) / 2); colliders.addBox(p.x, p.z, 0.95, 0.25, p.heading + Math.PI / 2, { y1: 0.65, tag: 'bench', low: true, ref: { heading: p.heading + (side * Math.PI) / 2 } }); take(p.x, p.z, 1); } }
        for (let s = r.sA + R.range(10, 40); s < r.sB - 8; s += R.range(45, 80)) { const p = roadnet.offsetPoint(r, s, side * (r.half + 0.6)); if (okFoot(p.x, p.z, 0.4)) { const id = pools.bin.add(p.x, 0.15, p.z, 0); post(p.x, p.z, 0.28, 1, 'bin', { low: true, breakable: true, ref: loose(['bin', id]) }); take(p.x, p.z, 0.4); } }
      }
      const cell = plates.map.get(r.name);
      for (const end of [0, 1]) { const s = end ? r.sB - 9 : r.sA + 9, side = end ? -1 : 1, p = roadnet.offsetPoint(r, s, side * (r.half + 0.6)), h = p.heading + (end ? Math.PI : 0); if (!cell || r.sB - r.sA < 40 || !okFoot(p.x, p.z, 0.5)) continue; const hh = h + 0.0; const ia = pools.plate.add(p.x, 0.15, p.z, hh, 0.62), ib = pools.board.add(p.x, 0.15 + 1.42, p.z, hh, [1.75, 0.3, 0.5], { cell }); post(p.x, p.z, 0.3, 1.7, 'sign', { breakable: true, ref: loose(['plate', ia], ['board', ib]) }); take(p.x, p.z, 0.9); }
    }
    clutter.station(); clutter.landing();
    // Open forecourts: rows of planters and benches, lanterns, carts and umbrellas, not bare paving.
    for (let gx = -640; gx < 420; gx += 7.5) for (let gz = -1000; gz < 700; gz += 7.5) {
      const R = G.rng.at('plaza', gx, gz), x = gx + R.range(-0.5, 0.5), z = gz + R.range(-0.5, 0.5); if (!F.inKeep(x, z) || F.outerDist(x, z) < 2.2 || inStationYard(x, z)) continue;
      const zone = F.zoneAt(x, z), rl = F.railAt(x, z); if ((zone && zone.surface !== 'plaza') || !map.isLand(x, z) || (rl && rl.d < rl.half + 3) || clash(x, z, 1.6) || colliders.blocked?.(x, z, 1.7)) continue;
      const i = Math.round((gx + 640) / 7.5), j = Math.round((gz + 1000) / 7.5), h = Math.round(R.range(0, 4)) * Math.PI / 2;
      if (i % 4 === 0 && j % 4 === 0) lampAt(x, z, 0, 'heritage', [0], 4.6, WHITE, 0.55);
      else if (i % 2 === 0 && j % 4 === 2) { const ids = [['planter', pools.planter.add(x, 0.1, z, 0)]]; for (const o of [-1.1, 0, 1.1]) ids.push(['shrub', pools.shrub.add(x + o, 0.45, z, x * 7.3 + o, R.range(0.6, 0.8))]); colliders.addBox(x, z, 1.7, 0.5, 0, { y1: 0.9, tag: 'planter', low: true, breakable: true, ref: loose(...ids) }); take(x, z, 1.7); }
      else if (i % 4 === 1 && j % 4 === 0) { pools.bench.add(x, 0.12, z, h); colliders.addBox(x, z, 0.95, 0.25, h, { y1: 0.62, tag: 'bench', low: true, ref: { heading: h } }); take(x, z, 1); }
      else if (R.chance(0.10)) { pools.umbrella.add(x, 0.12, z, h); take(x, z, 1.3); }
      else if (R.chance(0.07)) { pools.stall.add(x, 0.12, z, h); colliders.addBox(x, z, 0.95, 0.5, h, { y1: 1.3, tag: 'stall', low: true }); take(x, z, 1.8); spawnPoints.vendors.push({ x: x - Math.sin(h) * 0.85, z: z + Math.cos(h) * 0.85, heading: h, kind: 'chai' }); lamps.push({ x, z, c: 0xffd9a0, p: 0.7, y: 2.2 }); glow(x, 2.05, z, 0xffd9a0, 0.45, 0.8); }
    }
    // Regal circle: a planted island round the Wellington fountain, not a bare disc.
    { const nd = roadnet.nodes.get('regal'), r = nd.island; for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 + 0.26, x = nd.x + Math.sin(a) * (r - 2.6), z = nd.z + Math.cos(a) * (r - 2.6); if (clash(x, z, 0.4)) continue; const ids = [['planter', pools.planter.add(x, 0.12, z, -a, [0.62, 1, 1])]]; for (const o of [-0.6, 0.6]) ids.push(['shrub', pools.shrub.add(x + Math.cos(a) * o, 0.5, z - Math.sin(a) * o, i + o, 0.75)]); colliders.addBox(x, z, 1.05, 0.5, -a, { y1: 0.9, tag: 'planter', low: true, breakable: true, ref: loose(...ids) }); } }
    for (const l of out.jettyLamps) { lamps.push({ x: l.x, z: l.z, c: 0xffdca4, p: 0.8, y: 3.2 }); glow(l.x, 3.25, l.z, 0xffdca4, 1.0, 0.9); }
    const bol = (x, z) => { if (!clash(x, z, 0.3)) { pools.bollard.add(x, 0.15, z, 0); post(x, z, 0.1, 0.86, 'bollard', { low: true }); } };
    for (const [x, z] of out.bollards) { pools.bollard.add(x, 0.13, z, 0); post(x, z, 0.12, 0.9, 'bollard', { low: true }); take(x, z, 0.3); }
    for (let z = 496; z < 562; z += 1.9) { const e = roadnet.nearest(164, z, 40); if (e?.road.seaSide) { const p = roadnet.offsetPoint(e.road, e.s, -(e.road.half + 0.6)); if (F.roadDist(p.x, p.z) > 0.2) bol(p.x, p.z); } }
    for (const nd of roadnet.nodes.values()) if (nd.kind === 'roundabout') for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283; bol(nd.x + Math.sin(a) * (nd.island - 0.35), nd.z + Math.cos(a) * (nd.island - 0.35)); }
    for (let i = 0; i < 8; i++) { const R = G.rng.at('umb', i, 0), x = 180 + R.range(0, 34), z = 492 + R.range(0, 18); if (!clash(x, z, 1.4) && !colliders.blocked?.(x, z, 1)) { pools.umbrella.add(x, 0.15, z, i); take(x, z, 1.3); } }

    // ---- parking bays: kerbside where the lane count leaves room, never in a running lane ----
    for (const r of roadnet.roads) {
      const R = G.rng.stream(`park:${r.id}`); if (r.kind === 'lane' || r.seaSide || r.lanes > 2) continue;
      for (const side of [-1, 1]) for (let s = r.sA + 16; s < r.sB - 16; s += 6.4) { if (!R.chance(0.3)) continue; const foot = side < 0 ? r.footL : r.footR, p = roadnet.offsetPoint(r, s, side * (r.half + foot + 3.6)), z = F.zoneAt(p.x, p.z); if ((z && z.surface !== 'plaza') || F.outerDist(p.x, p.z) < 1.4 || !map.isLand(p.x, p.z) || clash(p.x, p.z, 1.6) || colliders.blocked?.(p.x, p.z, 2.4)) continue; const rl = F.railAt(p.x, p.z); if ((rl && rl.d < rl.half + 3) || F.inKeep(p.x, p.z) || Math.hypot(p.x + 262, p.z + 26) < 48) continue; spawnPoints.parking.push({ x: p.x, z: p.z, heading: p.heading + (side < 0 ? 0 : Math.PI) }); take(p.x, p.z, 2.6); }
    }
    // Forecourts take a few more, nose out.
    for (const [x0, z0, dx, dz, n, h] of [[-420, 292, 3.1, 0, 14, 0], [-340, 292, 3.1, 0, 12, 0], [252, 90, 0, 3.2, 16, -1.57], [292, 90, 0, 3.2, 16, 1.57], [-402, -628, 3.1, 0, 8, 0], [-372, -592, 3.1, 0, 8, 0], [-348, -550, 3.1, 0, 8, 0], [-330, -508, 3.1, 0, 8, 0]]) for (let i = 0; i < n; i++) { const x = x0 + dx * i, z = z0 + dz * i; if (F.outerDist(x, z) > 2.6 && map.isLand(x, z) && !colliders.blocked?.(x, z, 1.9) && !clash(x, z, 1.4)) { spawnPoints.parking.push({ x, z, heading: h }); take(x, z, 1.4); } }

    // Railings keep the crowd on the footpath at the corners of the busiest junctions.
    for (const id of ['cst', 'mk_churchgate', 'crawford', 'metro', 'regal', 'flora']) { const nd = roadnet.nodes.get(id); for (const l of nd.links) { const r = l.road, d = l.end === 'b' ? -1 : 1, s0 = d > 0 ? r.sA + 10.5 : r.sB - 10.5; for (const side of [-1, 1]) for (let i = 0; i < 6; i++) { const p = roadnet.offsetPoint(r, s0 + d * i * 3, side * (r.half + 0.46)); if (F.roadDist(p.x, p.z) < 0.25 || clash(p.x, p.z, 0.2) || colliders.blocked?.(p.x, p.z, 0.25)) continue; const h = p.heading + Math.PI / 2, gid = pools.railing.add(p.x, 0.15, p.z, h); colliders.addBox(p.x, p.z, 1.5, 0.06, h, { y1: 1.1, tag: 'railing', low: true, breakable: true, ref: loose(['railing', gid]) }); } } }
    // The iron railings of the gardens and maidans: their colliders are in already, here are the panels.
    for (const q of F.fence || []) Object.assign(q.ref, loose([q.pool, pools[q.pool].add(q.x, q.y, q.z, q.h, q.s)]));
    for (const [x, z, s, kind] of out.yardTrees) if (!colliders.blocked?.(x, z, 0.5)) plant(kind, x, z, s, 0.12, true);
    clutter.streets();
    // Last of all, whatever is still bare.
    out.dressed = dressOpenGround(G, F, out, { pools, clash, take, loose, lampAt, vendor, plant, cellOf, park: clutter.park, skip: (x, z) => inStationYard(x, z) || (openSand(x, z) && F.roadDist(x, z) > 9), SIGN: [...SIGN_KINDS.shopf, ...SIGN_KINDS.door, ...SIGN_KINDS.shopc] });

    // ---- shop signs, landmark lettering, hoardings on roofs ----
    for (const s of out.signs) { const c = s.cell; pools.sign.add(s.x, s.y + 0.14, s.z, s.heading, [s.w, s.h, 1], { cell: [(c % 4) / 4, 1 - (Math.floor(c / 4) + 1) / SIGN_ROWS, 0.25, 1 / SIGN_ROWS] }); }
    for (const s of out.landmarkSigns) { const cell = plates.map.get(s.key); if (!cell) continue; if (s.vertical) pools.board.add(s.x, s.y, s.z, s.heading, [s.w, s.h, 1], { cell, rx: 0, ry: -s.heading, rz: -Math.PI / 2 }); else pools.board.add(s.x, s.y, s.z, s.heading, [s.w, s.h, 1], { cell }); }
    const RH = G.rng.stream('hoard'); let placed = 0;
    for (const m of out.masses) { if (placed >= 44 || m.h < 13 || m.h > 32 || m.hx < 6 || m.landmark || !RH.chance(0.13)) continue; const c = Math.cos(m.heading), s = Math.sin(m.heading), lz = -m.hz + 2.2, x = m.x - lz * s, z = m.z + lz * c; pools.hoarding.add(x, m.h + 0.1, z, m.heading); pools.board.add(x, m.h + 0.1 + 2.95, z, m.heading, [9, 3.0, 1], { cell: plates.map.get(`ad${placed % 4}`) }); placed++; }
    for (const [x, z, s, y = 0.1] of out.shrubs) pools.shrub.add(x, y, z, x * 7.3, s);
    for (const t of out.tetrapods) pools.tetra.add(t.x, t.y, t.z, 0, t.s, t);
    for (const k in pools) pools[k].finish();
    return { lamps, heads };
  }

  // ---------- per-frame ----------
  const last = { x: 1e9, z: 1e9, fx: 0, fz: 0, y: 0 }, f = new THREE.Vector3(), RED = [1, 0.05, 0.02], AMB = [1, 0.45, 0.03], GRN = [0.05, 1, 0.35], OFF = [0.02, 0.02, 0.02]; const HEX = { red: 0xff2010, amber: 0xff9a18, green: 0x20ff80 }, ORDER = ['green', 'amber', 'red'], COL = { green: GRN, amber: AMB, red: RED };
  function frame() {
    let dirty = false; const t = G.time.t;
    for (const h of heads) { const st = roadnet.signal(h.node, h.road, t); if (st === h.state) continue; h.state = st; dirty = true; h.discs.forEach((id, i) => { const c = ORDER[i % 3] === st ? COL[st] : OFF; pools.disc.col[id * 3] = c[0]; pools.disc.col[id * 3 + 1] = c[1]; pools.disc.col[id * 3 + 2] = c[2]; }); const row = ORDER.indexOf(st); for (const g of h.glows) if (g.h) { g.h.set(g.x, g.y + row * 0.4, g.z); g.h.setColor(HEX[st], 0.7); } }
    G.camera.getWorldDirection(f); const l = Math.hypot(f.x, f.z), fx = l > 0.05 ? f.x / l : 0, fz = l > 0.05 ? f.z / l : 0, c = G.camera.position, pp = G.player?.pos, jump = pp && last.px !== undefined && Math.hypot(pp.x - last.px, pp.z - last.pz) > 25, p = jump && !G.params?.cam ? pp : c;
    if (pp) { last.px = pp.x; last.pz = pp.z; }
    for (const k in pools) if (pools[k].dirty) { last.x = 1e9; break; }
    if (jump ||Math.hypot(p.x - last.x, p.z - last.z) > 9 || fx * last.fx + fz * last.fz < 0.95 || Math.abs(p.y - last.y) > 25) { last.x = p.x; last.z = p.z; last.y = p.y; last.fx = fx; last.fz = fz; for (const k in pools) pools[k].compact(p.x, p.z, fx, fz, Math.max(0, p.y - 20)); } else if (dirty) pools.disc.compact(p.x, p.z, last.fx, last.fz, Math.max(0, p.y - 20));
    leaf.userData.time.value.set(t % 3600, G.weather.wind);
  }
  return { build, frame, pools, plates, signCount: SIGN_COUNT, LAMP_H };
}

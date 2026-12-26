// Street furniture, trees, signals and signboards. Everything is instanced; the CPU keeps only
// the instances near the camera in each buffer.
import * as THREE from 'three';
import { propMaterial, foliageMaterial, signMaterial } from './materials.js';
import { createFoliageTexture, createSignAtlas, createPlateAtlas, SIGN_COUNT } from './textures.js';

// ---------- little coloured-mesh builder: colour + (roughness, metal, emissive, street-lit) ----------
class PG {
  constructor(uv = false) { this.p = []; this.n = []; this.c = []; this.m = []; this.uv = uv ? [] : null; this.i = []; this.s = { c: [1, 1, 1], m: [0.7, 0, 0, 0] }; }
  mat(hex, rough = 0.7, metal = 0, emis = 0, street = 0) { const c = new THREE.Color(hex); this.s = { c: [c.r, c.g, c.b], m: [rough, metal, emis, street] }; return this; }
  v(x, y, z, nx, ny, nz, u = 0, w = 0) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(...this.s.c, 1); this.m.push(...this.s.m); this.uv?.push(u, w); return this.p.length / 3 - 1; }
  quad(a, b, c, d, uv = [0, 0, 1, 1], nrm = null) {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = nrm || [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const l = Math.hypot(...n) || 1; n = n.map((q) => q / l);
    const i = this.v(...a, ...n, uv[0], uv[1]); this.v(...b, ...n, uv[2], uv[1]); this.v(...c, ...n, uv[2], uv[3]); this.v(...d, ...n, uv[0], uv[3]);
    this.i.push(i, i + 1, i + 2, i, i + 2, i + 3); return this;
  }
  box(x0, y0, z0, x1, y1, z1) {
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); return this;
  }
  cb(x, y, z, w, h, d) { return this.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2); }
  // Tapered tube between two points.
  tube(a, b, r0, r1, seg = 7) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1, w = d.map((q) => q / L), t = Math.abs(w[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let u = [w[1] * t[2] - w[2] * t[1], w[2] * t[0] - w[0] * t[2], w[0] * t[1] - w[1] * t[0]]; const ul = Math.hypot(...u); u = u.map((q) => q / ul); const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
    const i0 = this.p.length / 3;
    for (let k = 0; k <= seg; k++) { const g = (k / seg) * Math.PI * 2, c = Math.cos(g), s = Math.sin(g), n = [0, 1, 2].map((q) => u[q] * c + v[q] * s); this.v(a[0] + n[0] * r0, a[1] + n[1] * r0, a[2] + n[2] * r0, ...n); this.v(b[0] + n[0] * r1, b[1] + n[1] * r1, b[2] + n[2] * r1, ...n); }
    for (let k = 0; k < seg; k++) { const q = i0 + k * 2; this.i.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
    return this;
  }
  disc(x, y, z, r, seg = 10) { const i = this.v(x, y, z, 0, 0, -1); for (let k = 0; k <= seg; k++) { const a = (k / seg) * Math.PI * 2; this.v(x - Math.sin(a) * r, y + Math.cos(a) * r, z, 0, 0, -1); } for (let k = 0; k < seg; k++) this.i.push(i, i + 2 + k, i + 1 + k); return this; }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 4)); g.setAttribute('aMat', new THREE.Float32BufferAttribute(this.m, 4));
    if (this.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.i); return g;
  }
}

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
  shelter() { const g = new PG(); g.mat('#9aa0a2', 0.4, 0.7); for (const x of [-2, 2]) for (const z of [0.55]) g.tube([x, 0, z], [x, 2.6, z], 0.05, 0.05, 6); g.mat('#a02a20', 0.5, 0.2).box(-2.3, 2.58, -0.85, 2.3, 2.7, 0.8); g.mat('#e8e4da', 0.4, 0, 0.14, 1).box(-2.25, 2.7, -0.88, 2.25, 3.05, -0.82); g.mat('#8c9294', 0.4, 0.7).box(-1.7, 0.42, 0.15, 1.2, 0.48, 0.5); g.box(-1.6, 0, 0.3, -1.5, 0.42, 0.38).box(1, 0, 0.3, 1.1, 0.42, 0.38); g.mat('#dfe9ff', 0.3, 0, 0.3, 1).box(1.45, 0.5, 0.2, 1.98, 2.3, 0.3); g.mat('#7a2a1c', 0.5).box(-1.9, 0.7, 0.56, 1.3, 2.1, 0.6); return g.build(); },
  plate() { const g = new PG(); g.mat('#8d9294', 0.5, 0.6).box(-0.78, 0, -0.03, -0.72, 2.55, 0.03).box(0.72, 0, -0.03, 0.78, 2.55, 0.03); return g.build(); },
  hoarding() { const g = new PG(); g.mat('#54585a', 0.6, 0.5); for (const x of [-3.4, 0, 3.4]) { g.box(x - 0.08, 0, 0.1, x + 0.08, 5.4, 0.26); g.tube([x, 3.6, 0.2], [x, 0, 1.9], 0.05, 0.05, 5); } g.box(-4.6, 1.2, 0.02, 4.6, 1.34, 0.2); for (const x of [-3, 0, 3]) { g.mat('#3a3d3f', 0.5, 0.5).tube([x, 1.0, 0], [x, 0.8, -1.1], 0.03, 0.03, 5); g.mat('#fff2d8', 0.4, 0, 0.6, 1).box(x - 0.18, 0.8, -1.2, x + 0.18, 0.88, -1.02); } return g.build(); },
  bin() { const g = new PG(); g.mat('#1e5b3c', 0.7).tube([0, 0.12, 0], [0, 0.9, 0], 0.24, 0.29, 9); g.mat('#16402b', 0.7).tube([0, 0.9, 0], [0, 1.02, 0], 0.3, 0.1, 9); return g.build(); },
  tetra() { const g = new PG(); g.mat('#8f8a80', 0.95); const c = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]]; for (const [x, y, z] of c) { g.tube([0, 0, 0], [x * 1.05, y * 1.05, z * 1.05], 0.36, 0.25, 6); const i = g.v(x * 1.07, y * 1.07, z * 1.07, x, y, z), k0 = g.p.length / 3; const u = Math.abs(y) > 0.9 ? [1, 0, 0] : [0, 1, 0], a = [y * u[2] - z * u[1], z * u[0] - x * u[2], x * u[1] - y * u[0]], l = Math.hypot(...a), A = a.map((q) => q / l), Bv = [y * A[2] - z * A[1], z * A[0] - x * A[2], x * A[1] - y * A[0]]; for (let k = 0; k <= 6; k++) { const t = (k / 6) * 6.2832; g.v(...[0, 1, 2].map((q) => [x, y, z][q] * 1.05 + (A[q] * Math.cos(t) + Bv[q] * Math.sin(t)) * 0.25), x, y, z); } for (let k = 0; k < 6; k++) g.i.push(i, k0 + k, k0 + k + 1); } return g.build(); },
  umbrella() { const g = new PG(); g.mat('#d8d2c4', 0.6).tube([0, 0, 0], [0, 2.5, 0], 0.03, 0.03, 5); for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.2832, b = ((k + 1) / 8) * 6.2832; g.mat(k % 2 ? '#c4301f' : '#efe6d0', 0.8); const p = [Math.sin(a) * 1.3, 2.05, Math.cos(a) * 1.3], q = [Math.sin(b) * 1.3, 2.05, Math.cos(b) * 1.3], t = [0, 2.6, 0]; g.quad(p, q, t, t); g.quad(q, p, t, t); } return g.build(); },
};
function tree(R, h, spread, cards, dark) {
  const g = new PG(true); g.mat('#4a3a2a', 0.9); g.s.m = [0, 0, 0, 0]; const th = h * 0.42;
  g.tube([0, 0, 0], [0.12, th * 0.6, 0.05], 0.34, 0.24, 8).tube([0.12, th * 0.6, 0.05], [0, th, 0], 0.24, 0.2, 7);
  const tips = []; for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + R.range(-0.3, 0.3), l = spread * R.range(0.45, 0.72), t = [Math.sin(a) * l, th + h * R.range(0.18, 0.36), Math.cos(a) * l]; g.tube([0, th * 0.92, 0], t, 0.14, 0.05, 5); tips.push(t); } tips.push([0, h * 0.8, 0]);
  for (let i = 0; i < cards; i++) {
    const t = tips[i % tips.length], r = spread * 0.42, x = t[0] + R.range(-r, r), y = t[1] + R.range(-0.1, 0.17) * h, z = t[2] + R.range(-r, r), s = spread * R.range(0.24, 0.36), a = R.range(0, 6.283), tl = R.range(-0.9, 0.9), sh = 0.55 + 0.6 * Math.min(1, Math.max(0, (y - th) / (h * 0.5)));
    const ux = [Math.cos(a), 0, Math.sin(a)], uy = [-Math.sin(a) * Math.sin(tl), Math.cos(tl), Math.cos(a) * Math.sin(tl)];
    g.s = { c: [dark[0] * sh, dark[1] * sh, dark[2] * sh], m: [0.35 + y * 0.05, 1, 0, 0] }; const P = (i1, j1) => [x + (ux[0] * i1 + uy[0] * j1) * s, y + (ux[1] * i1 + uy[1] * j1) * s, z + (ux[2] * i1 + uy[2] * j1) * s];
    const nl = [x * 0.7, (y - th * 0.9) * 1.2 + 0.4, z * 0.7]; g.quad(P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), [0.01, 0.02, 0.49, 0.98], nl);
  }
  return g.build();
}
function palm(R, h) {
  const g = new PG(true); let p = [0, 0, 0]; const lean = R.range(0.5, 1.3), n = 7;
  for (let i = 0; i < n; i++) { const t = (i + 1) / n, q = [lean * t * t, h * t, 0.2 * Math.sin(t * 3)]; g.s = { c: i % 2 ? [0.17, 0.14, 0.10] : [0.21, 0.175, 0.13], m: [0, 0, 0, 0] }; g.tube(p, q, 0.2 - 0.07 * (i / n), 0.2 - 0.07 * t, 7); p = q; }
  for (let i = 0; i < 17; i++) {
    const a = (i / 17) * 6.283 * 3.1 + R.range(-0.2, 0.2), up = 0.95 - (i / 17) * 1.35, L = 3.1 * R.range(0.85, 1.1), dx = Math.sin(a), dz = Math.cos(a), sx = dz, sz = -dx; let o = [...p], pit = up;
    for (let k = 0; k < 4; k++) { const l = L / 4, q = [o[0] + dx * Math.cos(pit) * l, o[1] + Math.sin(pit) * l, o[2] + dz * Math.cos(pit) * l], w = 0.72, b = 0.95 - k * 0.04; g.s = { c: [0.95 * b, 1.0 * b, 0.8 * b], m: [0.6 + k * 0.5, 1, 0, 0] }; const dr = 0.16; g.quad([o[0] - sx * w, o[1] - dr, o[2] - sz * w], [q[0] - sx * w, q[1] - dr, q[2] - sz * w], [q[0], q[1], q[2]], [o[0], o[1], o[2]], [0.5 + k / 8, 0.05, 0.5 + (k + 1) / 8, 0.5], [0, 1, 0]); g.quad([o[0], o[1], o[2]], [q[0], q[1], q[2]], [q[0] + sx * w, q[1] - dr, q[2] + sz * w], [o[0] + sx * w, o[1] - dr, o[2] + sz * w], [0.5 + k / 8, 0.5, 0.5 + (k + 1) / 8, 0.95], [0, 1, 0]); o = q; pit -= 0.42; }
  }
  return g.build();
}

// ---------- instance pools with camera-distance compaction ----------
class Pool {
  constructor(group, name, geo, mat, max, { shadow = true, color = false, attr = null } = {}) { Object.assign(this, { name, geo, mat, max, shadow, group, attr, color, list: [] }); }
  add(x, y, z, heading = 0, s = 1, extra = null) { this.list.push({ x, y, z, heading, s, extra }); return this.list.length - 1; }
  finish() {
    const n = this.list.length; this.n = n; if (!n) return;
    this.m = new Float32Array(n * 16); this.xz = new Float32Array(n * 2); const e = new THREE.Euler(), q = new THREE.Quaternion(), M4 = new THREE.Matrix4(), p = new THREE.Vector3(), sc = new THREE.Vector3();
    this.list.forEach((o, i) => { if (o.rx !== undefined || o.extra?.rx !== undefined) e.set(o.extra.rx, o.extra.ry, o.extra.rz); else e.set(0, -o.heading, 0); q.setFromEuler(e); const s = o.s; p.set(o.x, o.y, o.z); if (typeof s === 'number') sc.setScalar(s); else sc.set(...s); M4.compose(p, q, sc); M4.toArray(this.m, i * 16); this.xz[i * 2] = o.x; this.xz[i * 2 + 1] = o.z; });
    const mesh = (this.mesh = new THREE.InstancedMesh(this.geo, this.mat, n)); mesh.name = this.name; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false; mesh.castShadow = this.shadow; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; mesh.count = 0;
    this.geo.computeBoundingSphere(); mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4000);
    if (this.attr) { this.src = new Float32Array(n * 4); this.list.forEach((o, i) => this.src.set(o.extra.cell, i * 4)); this.dst = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.dst.setUsage(THREE.DynamicDrawUsage); this.geo.setAttribute(this.attr, this.dst); }
    if (this.color) { mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); mesh.instanceColor.setUsage(THREE.DynamicDrawUsage); this.col = new Float32Array(n * 3).fill(1); }
    this.list = null; this.group.add(mesh);
  }
  compact(cx, cz, fx, fz, cy = 0) {
    if (!this.n) return; if (cy > 160 && !this.high) { this.mesh.visible = false; return; } const { m, xz, mesh, n } = this, out = mesh.instanceMatrix.array, R2 = this.max * this.max + cy * cy * 4; let c = 0;
    for (let i = 0; i < n; i++) {
      const dx = xz[i * 2] - cx, dz = xz[i * 2 + 1] - cz, d2 = dx * dx + dz * dz; if (d2 > R2) continue; if (d2 > 2500 && cy < 60 && dx * fx + dz * fz < 0.25 * Math.sqrt(d2)) continue;
      const a = i * 16, b = c * 16; for (let k = 0; k < 16; k++) out[b + k] = m[a + k];
      if (this.src) { const t = this.dst.array; for (let k = 0; k < 4; k++) t[c * 4 + k] = this.src[i * 4 + k]; } if (this.col) { const t = mesh.instanceColor.array; for (let k = 0; k < 3; k++) t[c * 3 + k] = this.col[i * 3 + k]; }
      c++;
    }
    mesh.count = c; mesh.visible = c > 0; const im = mesh.instanceMatrix; im.clearUpdateRanges(); im.addUpdateRange(0, c * 16); im.needsUpdate = true; if (this.src) { this.dst.clearUpdateRanges(); this.dst.addUpdateRange(0, c * 4); this.dst.needsUpdate = true; } if (this.col) mesh.instanceColor.needsUpdate = true;
  }
}

function signGeo(d = 0.12) { // unit board: x −.5..5, y −.5..5, front faces −Z
  const g = new THREE.BoxGeometry(1, 1, d), n = g.attributes.normal, uv = g.attributes.uv; g.setAttribute('uv2f', new THREE.BufferAttribute(new Float32Array(uv.array), 2)); void n; return g;
}

export function createProps(G, F, group, out) {
  const { roadnet, map, colliders, spawnPoints } = G.world, prop = propMaterial(), leafTex = createFoliageTexture(G.rng.stream('leaf')), leaf = foliageMaterial(leafTex), R0 = G.rng.stream('trees');
  const pools = {}, mk = (k, geo, mat, max, o) => (pools[k] = new Pool(group, k, geo, mat, max, o));
  mk('lamp', M.lamp(), prop, 420); mk('lamp2', M.lamp2(), prop, 900); mk('heritage', M.heritage(), prop, 220); mk('signal', M.signal(), prop, 220); mk('gantry', M.gantry(), prop, 320); mk('disc', M.disc(), prop, 260, { shadow: false, color: true });
  mk('bench', M.bench(), prop, 130); mk('bollard', M.bollard(), prop, 110); mk('stall', M.stall(), prop, 160); mk('shelter', M.shelter(), prop, 220); mk('plate', M.plate(), prop, 120); mk('hoarding', M.hoarding(), prop, 320); mk('bin', M.bin(), prop, 90); mk('tetra', M.tetra(), prop, 150, { shadow: false }); mk('umbrella', M.umbrella(), prop, 170);
  mk('rain', tree(R0, 11, 5.6, 84, [0.62, 0.82, 0.42]), leaf, 330); mk('neem', tree(R0, 8, 3.4, 56, [0.72, 0.92, 0.46]), leaf, 280); mk('palm', palm(R0, 10.5), leaf, 520);
  mk('planter', M.planter(), prop, 140, { shadow: false });
  mk('shrub', tree(R0, 1.0, 1.0, 16, [0.55, 0.72, 0.34]), leaf, 150, { shadow: false });
  const signTex = createSignAtlas(), names = [...new Set(roadnet.roads.map((r) => r.name))].slice(0, 48), plates = createPlateAtlas(names);
  mk('sign', signGeo(), signMaterial(signTex, 'sb-sign'), 170, { shadow: false, attr: 'aCell' }); mk('board', signGeo(0.1), signMaterial(plates.tex, 'sb-sign'), 1200, { shadow: false, attr: 'aCell' });
  for (const k of ['rain', 'palm', 'lamp2']) pools[k].high = true;
  const lamps = [], heads = [], taken = [];
  const clash = (x, z, r) => taken.some((t) => (t[0] - x) ** 2 + (t[1] - z) ** 2 < (r + t[2]) ** 2);
  const take = (x, z, r) => taken.push([x, z, r]);
  const post = (x, z, r, h, tag, o) => colliders.addCircle(x, z, r, { y1: h, tag, ...o });
  // Is this spot ordinary footpath, clear of the carriageway, buildings and other furniture?
  const okFoot = (x, z, r) => F.roadDist(x, z) > r * 0.6 && F.outerDist(x, z) < 1.5 && !clash(x, z, r) && !colliders.blocked?.(x, z, r * 0.8);
  const glow = (x, y, z, c, s, i) => G.render?.addGlow?.(x, y, z, c, s, { intensity: i, street: true });
  const WARM = 0xffa552, WHITE = 0xffe2b8;

  function build() {
    // ---- signals first: they own their corners ----
    for (const nd of roadnet.nodes.values()) {
      if (nd.kind !== 'signal' || nd.phases.length < 2) continue;
      for (const l of nd.links) {
        const r = l.road, d = l.end === 'b' ? 1 : -1, s = d > 0 ? r.sB - 5.0 : r.sA + 5.0, off = -d * (r.half + 0.55), p = roadnet.offsetPoint(r, s, off), h = p.heading + (d > 0 ? Math.PI : 0), big = r.lanes >= 3;
        if (F.roadDist(p.x, p.z) < 0.15) continue;
        pools[big ? 'gantry' : 'signal'].add(p.x, 0.15, p.z, h); post(p.x, p.z, 0.16, 4, 'signal'); take(p.x, p.z, 0.8);
        const c = Math.cos(h), sn = Math.sin(h), hd = { node: nd.id, road: r, state: '', discs: [], glows: [] };
        for (const [lx, ly] of big ? [[0, 2.95], [5.8, 5.4]] : [[0, 2.95]]) for (let k = 0; k < 3; k++) { const x = p.x + lx * c + 0.255 * sn, z = p.z + lx * sn - 0.255 * c, y = 0.15 + ly + k * 0.4; hd.discs.push(pools.disc.add(x, y, z, h)); if (k === 1) hd.glows.push([x, y - 0.4, z]); }
        hd.glows = hd.glows.map(([x, y, z]) => ({ y, h: G.render?.addGlow?.(x, y, z, 0xff2010, 0.75, { intensity: 0.7 }), x, z })); heads.push(hd);
      }
    }
    // ---- lamps ----
    const lampAt = (x, z, h, kind, heads1, y, color = WARM, pw = 1) => { pools[kind].add(x, 0.15, z, h); post(x, z, 0.15, 8, 'lamp'); take(x, z, 0.7); const c = Math.cos(h), s = Math.sin(h); for (const lz of heads1) { const gx = x - lz * s, gz = z + lz * c; lamps.push({ x: gx, z: gz, c: color, p: pw, y }); glow(gx, y, gz, color, kind === 'heritage' ? 0.9 : 1.5, kind === 'heritage' ? 0.6 : 1); } };
    for (const r of roadnet.roads) {
      const big = r.median > 0, bay = r.id.startsWith('md'), step = big ? 27 : r.kind === 'lane' ? 34 : 30; let k = 0;
      if (big) for (let s = r.sA + 9; s < r.sB - 8; s += step) { const p = roadnet.sample(r, s); lampAt(p.x, p.z, p.heading + Math.PI / 2, 'lamp2', [-2.5, 2.5], 9.76); }
      if (bay) for (let s = r.sA + 5; s < r.sB - 4; s += 18) { const p = roadnet.offsetPoint(r, s, -(r.half + 0.7)); if (F.roadDist(p.x, p.z) > 0.3) lampAt(p.x, p.z, p.heading, 'heritage', [0], 4.6, WHITE, 0.55); }
      if (!big) for (let s = r.sA + 7; s < r.sB - 6; s += step / (r.lanes > 1 ? 1.35 : 1), k++) { const side = k % 2 ? 1 : -1, p = roadnet.offsetPoint(r, s, side * (r.half + 0.5)); if (okFoot(p.x, p.z, 0.3)) lampAt(p.x, p.z, p.heading - (side * Math.PI) / 2, 'lamp', [-2.0], 8.72); }
    }
    for (const id of ['gateway_plaza']) { const z = map.ZONES.find((q) => q.id === id); for (let x = 172; x < 215; x += 13) for (let y = 494; y < 512; y += 14) if (map.zoneAt(x, y) === z && !colliders.blocked?.(x, y, 1)) lampAt(x, y, 0, 'heritage', [0], 4.6, WHITE, 0.6); }
    for (const nd of roadnet.nodes.values()) if (nd.kind === 'roundabout') for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + 0.5, x = nd.x + Math.sin(a) * (nd.island - 0.9), z = nd.z + Math.cos(a) * (nd.island - 0.9); if (!clash(x, z, 1)) lampAt(x, z, a, 'heritage', [0], 4.6, WHITE, 0.7); }

    // ---- bus shelters: the same stations the traffic system stops at ----
    for (const r of roadnet.roads) {
      if (r.lanes < 2 || r.sB - r.sA < 110) continue;
      for (const dir of [1, -1]) { const len = r.sB - r.sA, u = len * (r.length > 260 ? 0.36 : 0.45), s = dir > 0 ? r.sA + u : r.sB - u, foot = dir > 0 ? r.footL : r.footR, p = roadnet.offsetPoint(r, s, -dir * (r.half + Math.min(foot - 0.9, 2.6))), h = p.heading + (dir > 0 ? Math.PI / 2 : -Math.PI / 2); if (F.roadDist(p.x, p.z) < 0.9 || clash(p.x, p.z, 1.9)) continue; pools.shelter.add(p.x, 0.15, p.z, h); take(p.x, p.z, 2.6); const c = Math.cos(h), sn = Math.sin(h); for (const lx of [-2, 2]) post(p.x + lx * c - 0.55 * sn, p.z + lx * sn + 0.55 * c, 0.08, 2.6, 'shelter'); lamps.push({ x: p.x, z: p.z, c: 0xdfe9ff, p: 0.35, y: 2.6 }); }
    }
    // ---- trees along footpaths, promenade palms ----
    const plant = (kind, x, z, s = 1, y = 0.14) => { if (kind !== 'palm' && F.inKeep(x, z, 0.75)) return; pools[kind].add(x, y, z, G.rng.at('turn', x, z).range(0, 6.28), s); post(x, z, kind === 'palm' ? 0.24 : 0.36 * s, 6, 'tree'); take(x, z, 1); out.treeAt.push([x, z, kind === 'palm' ? 1.6 : kind === 'rain' ? 5.5 * s : 3.2 * s]); };
    for (const r of roadnet.roads) {
      const R = G.rng.stream(`tree:${r.id}`), bay = r.id.startsWith('md');
      if (r.arcade && r.id.startsWith('dn')) continue;
      for (const side of [-1, 1]) { const foot = side < 0 ? r.footL : r.footR; if (r.seaSide === (side < 0 ? 'left' : 'right')) continue; if (foot < 2.4) continue;
        for (let s = r.sA + R.range(6, 14); s < r.sB - 6; s += bay ? R.range(13, 19) : R.range(14, 30)) { const p = roadnet.offsetPoint(r, s, side * (r.half + 0.75)); if (!okFoot(p.x, p.z, 0.9)) continue; const zone = map.zoneAt(p.x + Math.cos(p.heading) * side * 8, p.z + Math.sin(p.heading) * side * 8); if (bay) plant('palm', p.x, p.z, R.range(0.8, 1.05)); else if (zone?.use === 'cricket') plant('rain', p.x, p.z, R.range(0.85, 1.2)); else if (R.chance(0.72)) plant('neem', p.x, p.z, R.range(0.75, 1.15)); } }
    }
    // Maidan edges, gardens, beach.
    for (const z of map.ZONES) {
      const R = G.rng.stream(`zone:${z.id}`);
      if (z.use === 'cricket') { const P = z.poly; let cx = 0, cz = 0; for (const q of P) { cx += q[0] / P.length; cz += q[1] / P.length; } for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 5; s < L; s += R.range(9, 15)) { const x0 = a[0] + ((b[0] - a[0]) * s) / L, z0 = a[1] + ((b[1] - a[1]) * s) / L, l = Math.hypot(cx - x0, cz - z0); for (const inn of [3.5, 7, 11]) { const x = x0 + ((cx - x0) / l) * inn, y = z0 + ((cz - z0) / l) * inn; if (F.outerDist(x, y) > 1.6 && !clash(x, y, 3) && !colliders.blocked?.(x, y, 1.2)) { plant(z.id === 'oval' && R.chance(0.45) ? 'palm' : 'rain', x, y, R.range(0.85, 1.15)); break; } } } } }
      if (z.use === 'garden') { const c = z.circle || { x: 92, z: 305, r: 45 }; for (let i = 0; i < 60; i++) { const a = R.range(0, 6.283), q = Math.sqrt(R.next()) * c.r, x = c.x + Math.sin(a) * q, y = c.z + Math.cos(a) * q; if (map.zoneAt(x, y) !== z || F.outerDist(x, y) < 1.2 || clash(x, y, 2.6) || colliders.blocked?.(x, y, 1.5)) continue; plant(R.chance(z.circle ? 0.3 : 0.75) ? 'palm' : 'rain', x, y, R.range(0.7, 1)); } }
      if (z.use === 'beach') { for (let i = 0; i < 150; i++) { const t = R.next(), x = -600 - t * 190 + R.range(-20, 20), y = -835 - t * 150 + R.range(-20, 20); if (map.zoneAt(x, y) !== z || F.outerDist(x, y) < 2 || clash(x, y, 3.4)) continue; if (i % 3 === 0) plant('palm', x, y, R.range(0.8, 1.1), 0.05); else { const h = R.range(0, 6.28); pools.stall.add(x, 0.07, y, h); colliders.addBox(x, y, 0.95, 0.5, h, { y1: 1.3, tag: 'stall', low: true }); take(x, y, 1.8); spawnPoints.vendors.push({ x: x - Math.sin(h) * 0.85, z: y + Math.cos(h) * 0.85, heading: h, kind: 'bhel' }); lamps.push({ x, z: y, c: 0xffd9a0, p: 0.7, y: 2.2 }); glow(x, 1.95, y, 0xffd9a0, 0.5, 0.8); } } }
    }
    // ---- vendors, benches, bins, bollards, name plates ----
    for (const r of roadnet.roads) {
      const R = G.rng.stream(`dress:${r.id}`), busy = r.arcade ? 13 : r.id.startsWith('md') ? 44 : /^(cc|sbs|mg|lt|ps|vn)/.test(r.id) ? 32 : 60;
      for (const side of [-1, 1]) {
        const foot = side < 0 ? r.footL : r.footR, sea = r.seaSide === (side < 0 ? 'left' : 'right');
        if (foot >= 2.4) for (let s = r.sA + R.range(6, busy); s < r.sB - 6; s += busy * R.range(0.6, 1.5)) {
          const o = side * (r.half + (sea ? foot - 1.4 : 0.85)), p = roadnet.offsetPoint(r, s, o), h = p.heading + (sea ? -side : side) * Math.PI / 2; if (!okFoot(p.x, p.z, 1.1)) continue;
          pools.stall.add(p.x, 0.15, p.z, h); colliders.addBox(p.x, p.z, 0.95, 0.5, h, { y1: 1.3, tag: 'stall', low: true }); take(p.x, p.z, 1.6); spawnPoints.vendors.push({ x: p.x - Math.sin(h) * 0.85, z: p.z + Math.cos(h) * 0.85, heading: h, kind: R.pick(['vada-pav', 'chai', 'bhel', 'juice', 'paan']) }); lamps.push({ x: p.x, z: p.z, c: 0xffd9a0, p: 0.55, y: 2.2 }); glow(p.x, 2.08, p.z, 0xffd9a0, 0.45, 0.8);
        }
        if (sea) for (let s = r.sA + 12; s < r.sB - 10; s += 24) { const p = roadnet.offsetPoint(r, s, side * (r.half + foot * 0.62)); if (okFoot(p.x, p.z, 0.9)) { pools.bench.add(p.x, 0.15, p.z, p.heading + (side * Math.PI) / 2); colliders.addBox(p.x, p.z, 0.95, 0.25, p.heading + Math.PI / 2, { y1: 0.95, tag: 'bench', low: true }); take(p.x, p.z, 1); } }
        for (let s = r.sA + R.range(10, 40); s < r.sB - 8; s += R.range(45, 80)) { const p = roadnet.offsetPoint(r, s, side * (r.half + 0.6)); if (okFoot(p.x, p.z, 0.4)) { pools.bin.add(p.x, 0.15, p.z, 0); post(p.x, p.z, 0.28, 1, 'bin', { low: true }); take(p.x, p.z, 0.4); } }
      }
      const cell = plates.map.get(r.name);
      for (const end of [0, 1]) { const s = end ? r.sB - 9 : r.sA + 9, side = end ? -1 : 1, p = roadnet.offsetPoint(r, s, side * (r.half + 0.6)), h = p.heading + (end ? Math.PI : 0); if (!cell || r.sB - r.sA < 40 || !okFoot(p.x, p.z, 0.5)) continue; const hh = h + 0.0; pools.plate.add(p.x, 0.15, p.z, hh, 0.62); pools.board.add(p.x, 0.15 + 1.42, p.z, hh, [1.75, 0.3, 0.5], { cell }); post(p.x, p.z, 0.3, 1.7, 'sign'); take(p.x, p.z, 0.9); }
    }
    // Open forecourts: rows of planters and benches, lanterns, carts and umbrellas, not bare paving.
    for (let gx = -640; gx < 420; gx += 7.5) for (let gz = -1000; gz < 700; gz += 7.5) {
      const R = G.rng.at('plaza', gx, gz), x = gx + R.range(-0.5, 0.5), z = gz + R.range(-0.5, 0.5); if (!F.inKeep(x, z) || F.outerDist(x, z) < 2.2) continue;
      const zone = map.zoneAt(x, z), rl = F.railAt(x, z); if ((zone && zone.surface !== 'plaza') || !map.isLand(x, z) || (rl && rl.d < rl.half + 3) || clash(x, z, 1.6) || colliders.blocked?.(x, z, 1.7)) continue;
      const i = Math.round((gx + 640) / 7.5), j = Math.round((gz + 1000) / 7.5), h = Math.round(R.range(0, 4)) * Math.PI / 2;
      if (i % 4 === 0 && j % 4 === 0) lampAt(x, z, 0, 'heritage', [0], 4.6, WHITE, 0.55);
      else if (i % 2 === 0 && j % 4 === 2) { pools.planter.add(x, 0.1, z, 0); for (const o of [-1.1, 0, 1.1]) out.shrubs.push([x + o, z, R.range(0.6, 0.8), 0.45]); colliders.addBox(x, z, 1.7, 0.5, 0, { y1: 0.9, tag: 'planter', low: true }); take(x, z, 1.7); }
      else if (i % 4 === 1 && j % 4 === 0) { pools.bench.add(x, 0.12, z, h); colliders.addBox(x, z, 0.95, 0.25, h, { y1: 0.95, tag: 'bench', low: true }); take(x, z, 1); }
      else if (R.chance(0.10)) { pools.umbrella.add(x, 0.12, z, h); take(x, z, 1.3); }
      else if (R.chance(0.07)) { pools.stall.add(x, 0.12, z, h); colliders.addBox(x, z, 0.95, 0.5, h, { y1: 1.3, tag: 'stall', low: true }); take(x, z, 1.8); spawnPoints.vendors.push({ x: x - Math.sin(h) * 0.85, z: z + Math.cos(h) * 0.85, heading: h, kind: 'chai' }); lamps.push({ x, z, c: 0xffd9a0, p: 0.7, y: 2.2 }); glow(x, 2.05, z, 0xffd9a0, 0.45, 0.8); }
    }
    const bol = (x, z) => { if (!clash(x, z, 0.3)) { pools.bollard.add(x, 0.15, z, 0); post(x, z, 0.1, 0.86, 'bollard', { low: true }); } };
    for (let z = 496; z < 562; z += 1.9) { const e = roadnet.nearest(164, z, 40); if (e?.road.seaSide) { const p = roadnet.offsetPoint(e.road, e.s, -(e.road.half + 0.6)); if (F.roadDist(p.x, p.z) > 0.2) bol(p.x, p.z); } }
    for (const nd of roadnet.nodes.values()) if (nd.kind === 'roundabout') for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283; bol(nd.x + Math.sin(a) * (nd.island - 0.35), nd.z + Math.cos(a) * (nd.island - 0.35)); }
    for (let i = 0; i < 8; i++) { const R = G.rng.at('umb', i, 0), x = 180 + R.range(0, 34), z = 492 + R.range(0, 18); if (!clash(x, z, 1.4) && !colliders.blocked?.(x, z, 1)) { pools.umbrella.add(x, 0.15, z, i); take(x, z, 1.3); } }

    // ---- parking bays: kerbside where the lane count leaves room, never in a running lane ----
    for (const r of roadnet.roads) {
      const R = G.rng.stream(`park:${r.id}`); if (r.kind === 'lane' || r.seaSide || r.lanes > 2) continue;
      for (const side of [-1, 1]) for (let s = r.sA + 16; s < r.sB - 16; s += 6.4) { if (!R.chance(0.3)) continue; const foot = side < 0 ? r.footL : r.footR, p = roadnet.offsetPoint(r, s, side * (r.half + foot + 3.6)), z = map.zoneAt(p.x, p.z); if ((z && z.surface !== 'plaza') || F.outerDist(p.x, p.z) < 1.4 || !map.isLand(p.x, p.z) || clash(p.x, p.z, 1.6) || colliders.blocked?.(p.x, p.z, 2.4)) continue; const rl = F.railAt(p.x, p.z); if (rl && rl.d < rl.half + 3) continue; spawnPoints.parking.push({ x: p.x, z: p.z, heading: p.heading + (side < 0 ? 0 : Math.PI) }); take(p.x, p.z, 2.6); }
    }
    // Forecourts take a few more, nose out.
    for (const [x0, z0, dx, dz, n, h] of [[-420, 292, 3.1, 0, 14, 0], [-340, 292, 3.1, 0, 12, 0], [252, 90, 0, 3.2, 16, -1.57], [292, 90, 0, 3.2, 16, 1.57], [-420, -262, 3.1, 0, 10, 3.14]]) for (let i = 0; i < n; i++) { const x = x0 + dx * i, z = z0 + dz * i; if (F.outerDist(x, z) > 2.6 && map.isLand(x, z) && !colliders.blocked?.(x, z, 1.9) && !clash(x, z, 1.4)) { spawnPoints.parking.push({ x, z, heading: h }); take(x, z, 1.4); } }

    // ---- shop signs, landmark lettering, hoardings on roofs ----
    for (const s of out.signs) { const c = s.cell; pools.sign.add(s.x, s.y + 0.14, s.z, s.heading, [s.w, s.h, 1], { cell: [(c % 4) / 4, 1 - (Math.floor(c / 4) + 1) / 8, 0.25, 0.125] }); }
    for (const s of out.landmarkSigns) { const cell = plates.map.get(s.key); if (!cell) continue; if (s.vertical) pools.board.add(s.x, s.y, s.z, s.heading, [s.w, s.h, 1], { cell, rx: 0, ry: -s.heading, rz: -Math.PI / 2 }); else pools.board.add(s.x, s.y, s.z, s.heading, [s.w, s.h, 1], { cell }); }
    const RH = G.rng.stream('hoard'); let placed = 0;
    for (const m of out.masses) { if (placed >= 26 || m.h < 13 || m.h > 32 || m.hx < 6 || m.landmark || !RH.chance(0.085)) continue; const c = Math.cos(m.heading), s = Math.sin(m.heading), lz = -m.hz + 2.2, x = m.x - lz * s, z = m.z + lz * c; pools.hoarding.add(x, m.h + 0.1, z, m.heading); pools.board.add(x, m.h + 0.1 + 2.95, z, m.heading, [9, 3.0, 1], { cell: plates.map.get(`ad${placed % 4}`) }); placed++; }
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
    G.camera.getWorldDirection(f); const l = Math.hypot(f.x, f.z), fx = l > 0.05 ? f.x / l : 0, fz = l > 0.05 ? f.z / l : 0, p = G.camera.position;
    if (Math.hypot(p.x - last.x, p.z - last.z) > 9 || fx * last.fx + fz * last.fz < 0.95 || Math.abs(p.y - last.y) > 25) { last.x = p.x; last.z = p.z; last.y = p.y; last.fx = fx; last.fz = fz; for (const k in pools) pools[k].compact(p.x, p.z, fx, fz, Math.max(0, p.y - 20)); } else if (dirty) pools.disc.compact(p.x, p.z, last.fx, last.fz, Math.max(0, p.y - 20));
    leaf.userData.time.value.set(t % 3600, G.weather.wind);
  }
  return { build, frame, pools, plates, signCount: SIGN_COUNT, LAMP_H };
}

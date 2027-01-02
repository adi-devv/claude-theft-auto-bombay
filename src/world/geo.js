// Merged-geometry builder for the city. Everything solid that is not a prop is written into
// Geo buffers: world-space positions, facade-atlas uv (bays × floors), tint, tile layer,
// lit-window chance and floodlight level. Local space: +X right, +Y up, front faces −Z.
import * as THREE from 'three';
import { LAYERS as L } from './textures.js';
import { hillY } from './mapdata.js';

const grow = (a, n) => { const b = new a.constructor(n); b.set(a); return b; };
const _c = new THREE.Color();
const colCache = new Map();
export function rgb(hex) { // sRGB hex → linear bytes
  let c = colCache.get(hex);
  if (!c) { _c.set(hex); c = [_c.r, _c.g, _c.b].map((v) => Math.min(255, Math.round(v * 255))); colCache.set(hex, c); }
  return c;
}

// Takes every call a building makes and writes nothing: the first pass over a building needs only
// its height, boards, lamps and columns. The walls themselves are built when somebody comes near.
export const ghostOf = () => {
  const g = new Geo(), no = () => g; for (const k of ['at', 'push', 'pop', 'mat', 'flood', 'quad', 'tri', 'wall', 'floor', 'ceil', 'box', 'cbox', 'ring', 'cap', 'lathe', 'cyl', 'dome', 'spire', 'prism', 'gable', 'gableEnds', 'hip', 'archPanel', 'steps', 'idx']) g[k] = no; return g;
};

export class Geo {
  constructor() {
    // Colour, layer data and normal are four bytes each: written as one word per vertex.
    this.size = 1024; this.p = new Float32Array(3072); this.nn = new Uint32Array(1024); this.uv = new Float32Array(2048);
    this.co = new Uint32Array(1024); this.da = new Uint32Array(1024); this.ix = new Uint32Array(1536);
    this.v = 0; this.ni = 0; this.runs = [[], []]; this.deep = 0;
    this.ox = 0; this.oy = 0; this.oz = 0; this.c = 1; this.s = 0; this.stack = [];
    this.st = { layer: L.plain, col: [220, 220, 220], seed: 0, lit: 0, flood: 0 };
  }

  // ---- transform: translation + heading ----
  at(x, y, z, heading = 0) { this.ox = x; this.oy = y; this.oz = z; this.c = Math.cos(heading); this.s = Math.sin(heading); this.stack.length = 0; return this; }
  push(x, y, z, heading = 0) {
    this.stack.push([this.ox, this.oy, this.oz, this.c, this.s]);
    const nx = this.ox + x * this.c - z * this.s, nz = this.oz + x * this.s + z * this.c, h = Math.atan2(this.s, this.c) + heading;
    this.ox = nx; this.oz = nz; this.oy += y; this.c = Math.cos(h); this.s = Math.sin(h);
    return this;
  }
  pop() { [this.ox, this.oy, this.oz, this.c, this.s] = this.stack.pop(); return this; }

  // ---- style ----
  mat(layer, col, o = {}) {
    const st = this.st;
    st.layer = typeof layer === 'string' ? L[layer] : layer;
    if (st.layer === undefined) throw new Error(`unknown facade layer ${layer}`);
    if (col !== undefined && col !== null) st.col = Array.isArray(col) ? col : rgb(col);
    if (o.seed !== undefined) st.seed = o.seed & 255;
    st.lit = Math.round((o.lit ?? 0) * 255);
    return this;
  }
  // Level 0..1; colour id 0 sodium, 1 warm white, 2 amber, 3 blue, 4 magenta, 5 green, 6 gold, 7 white
  flood(level, id = 0) { this.st.flood = level <= 0 ? 0 : id * 32 + Math.max(1, Math.round(Math.min(1, level) * 31)); return this; }

  // ---- primitives ----
  vert(x, y, z, nx, ny, nz, u, v) {
    const i = this.v; if (i === this.size) { const n = (this.size *= 2); this.p = grow(this.p, n * 3); this.nn = grow(this.nn, n); this.uv = grow(this.uv, n * 2); this.co = grow(this.co, n); this.da = grow(this.da, n); }
    const { p, uv, st, c, s } = this, col = st.col, a = i * 3, b = i * 2;
    p[a] = this.ox + x * c - z * s; p[a + 1] = this.oy + y; p[a + 2] = this.oz + x * s + z * c; uv[b] = u; uv[b + 1] = v;
    this.nn[i] = (((nx * c - nz * s) * 127) & 255) | (((ny * 127) & 255) << 8) | ((((nx * s + nz * c) * 127) & 255) << 16);
    this.co[i] = col[0] | (col[1] << 8) | (col[2] << 16) | 0xff000000; this.da[i] = st.layer | (st.seed << 8) | (st.lit << 16) | (st.flood << 24);
    return this.v++;
  }
  idx(a, b, c) { const n = this.ni; if (n + 3 > this.ix.length) this.ix = grow(this.ix, this.ix.length * 2); const x = this.ix; x[n] = a; x[n + 1] = b; x[n + 2] = c; this.ni = n + 3; }
  // Counter-clockwise from outside: bottom-left, bottom-right, top-right, top-left.
  quad(a, b, c, d, u0 = 0, v0 = 0, u1 = 1, v1 = 1) {
    let e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2], e2x = d[0] - a[0], e2y = d[1] - a[1], e2z = d[2] - a[2];
    if (e1x * e1x + e1y * e1y + e1z * e1z < 1e-8) { e1x = c[0] - d[0]; e1y = c[1] - d[1]; e1z = c[2] - d[2]; }
    if (e2x * e2x + e2y * e2y + e2z * e2z < 1e-8) { e2x = c[0] - b[0]; e2y = c[1] - b[1]; e2z = c[2] - b[2]; }
    let nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x;
    const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l;
    const i = this.vert(a[0], a[1], a[2], nx, ny, nz, u0, v0);
    this.vert(b[0], b[1], b[2], nx, ny, nz, u1, v0); this.vert(c[0], c[1], c[2], nx, ny, nz, u1, v1); this.vert(d[0], d[1], d[2], nx, ny, nz, u0, v1);
    this.idx(i, i + 1, i + 2); this.idx(i, i + 2, i + 3);
    return this;
  }
  tri(a, b, c, ua = [0, 0], ub = [1, 0], uc = [0.5, 1]) {
    const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2], e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
    let nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x;
    const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l;
    const i = this.vert(a[0], a[1], a[2], nx, ny, nz, ua[0], ua[1]);
    this.vert(b[0], b[1], b[2], nx, ny, nz, ub[0], ub[1]); this.vert(c[0], c[1], c[2], nx, ny, nz, uc[0], uc[1]);
    this.idx(i, i + 1, i + 2);
  }
  // Vertical wall from (xa, za) to (xb, zb), left to right as seen from outside.
  wall(xa, za, xb, zb, y0, y1, bays = null, floors = null, u0 = 0, v0 = 0) {
    bays ??= Math.hypot(xb - xa, zb - za) / 4; floors ??= (y1 - y0) / 4;
    return this.quad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], u0, v0, u0 + bays, v0 + floors);
  }
  floor(x0, z0, x1, z1, y, s = 4) { return this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], x0 / s, z0 / s, x1 / s, z1 / s); }
  ceil(x0, z0, x1, z1, y, s = 4) { return this.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], x0 / s, z0 / s, x1 / s, z1 / s); }
  // Axis-aligned local box; s = metres per texture tile. o: top/front/back/left/right = false to skip, bottom = true to add.
  box(x0, y0, z0, x1, y1, z1, s = 4, o = {}) {
    const f = (y1 - y0) / s, w = (x1 - x0) / s, d = (z1 - z0) / s;
    if (o.front !== false) this.wall(x1, z0, x0, z0, y0, y1, w, f);
    if (o.back !== false) this.wall(x0, z1, x1, z1, y0, y1, w, f);
    if (o.left !== false) this.wall(x0, z0, x0, z1, y0, y1, d, f);
    if (o.right !== false) this.wall(x1, z1, x1, z0, y0, y1, d, f);
    if (o.top !== false) this.floor(x0, z0, x1, z1, y1, s);
    if (o.bottom) this.ceil(x0, z0, x1, z1, y0, s);
    return this;
  }
  cbox(x, y, z, w, h, d, s = 4, o) { return this.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, s, o); }
  // Facade walls around a footprint listed so that the outside is on the right-hand normal of wall().
  ring(pts, y0, y1, bayW = 4, floorH = 4, closed = true) {
    const n = pts.length;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = pts[i], b = pts[(i + 1) % n], w = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (w > 0.01) this.wall(a[0], a[1], b[0], b[1], y0, y1, Math.max(1, Math.round(w / bayW)), (y1 - y0) / floorH);
    }
  }
  cap(pts, y, s = 4) { // flat roof over a convex footprint in ring() order
    let cx = 0, cz = 0; for (const p of pts) { cx += p[0]; cz += p[1]; } cx /= pts.length; cz /= pts.length;
    const c = this.vert(cx, y, cz, 0, 1, 0, cx / s, cz / s), i0 = this.v;
    for (const p of pts) this.vert(p[0], y, p[1], 0, 1, 0, p[0] / s, p[1] / s);
    for (let i = 0; i < pts.length; i++) this.idx(c, i0 + i, i0 + ((i + 1) % pts.length));
  }
  // Surface of revolution, smooth shaded. prof = [[radius, y], ...] from bottom to top.
  lathe(x, z, prof, seg = 16, bays = null, a0 = 0, a1 = Math.PI * 2, floors = null) {
    bays ??= seg / 2;
    const n = prof.length, vs = [0]; let len = 0;
    for (let i = 1; i < n; i++) { len += Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]); vs.push(len); }
    len ||= 1; floors ??= Math.max(1, Math.round(len / 4));
    const segN = (i) => { const dr = prof[i + 1][0] - prof[i][0], dy = prof[i + 1][1] - prof[i][1], l = Math.hypot(dr, dy) || 1; return [dy / l, -dr / l]; };
    const join = (a, b) => { if (a[0] * b[0] + a[1] * b[1] < 0.72) return a; const s = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(s[0], s[1]) || 1; return [s[0] / l, s[1] / l]; };
    for (let j = 0; j < n - 1; j++) {
      const [r0, y0] = prof[j], [r1, y1] = prof[j + 1];
      if (r0 === r1 && y0 === y1) continue;
      const nn = segN(j), na = j > 0 ? join(nn, segN(j - 1)) : nn, nb = j < n - 2 ? join(nn, segN(j + 1)) : nn, i0 = this.v;
      for (let i = 0; i <= seg; i++) {
        const t = a0 + ((a1 - a0) * i) / seg, sx = Math.sin(t), cz = Math.cos(t), u = (i / seg) * bays;
        this.vert(x + sx * r0, y0, z + cz * r0, sx * na[0], na[1], cz * na[0], u, (vs[j] / len) * floors);
        this.vert(x + sx * r1, y1, z + cz * r1, sx * nb[0], nb[1], cz * nb[0], u, (vs[j + 1] / len) * floors);
      }
      for (let i = 0; i < seg; i++) { const k = i0 + i * 2; if (r0 > 0.001) this.idx(k, k + 2, k + 1); if (r1 > 0.001) this.idx(k + 1, k + 2, k + 3); }
    }
  }
  cyl(x, z, r, y0, y1, seg = 16, bays = null, top = true, floors = null) {
    this.lathe(x, z, [[r, y0], [r, y1]], seg, bays, 0, Math.PI * 2, floors);
    if (top) this.lathe(x, z, [[r, y1], [0, y1]], seg, Math.max(1, r / 2), 0, Math.PI * 2, 1);
  }
  // Hemisphere, bulb or onion dome. squash = height / radius; bulge > 0 swells past the drum.
  dome(x, z, r, y, { squash = 1, bulge = 0, seg = 20, ribs = 12, point = 0, finial = 0, rows = 8, floors = 2 } = {}) {
    const prof = [];
    for (let i = 0; i <= rows; i++) {
      const t = i / rows, a = t * Math.PI * 0.5;
      const rr = (Math.cos(a) + bulge * Math.sin(t * Math.PI) * (1 - t * 0.6)) * r * (1 - point * t * (1 - t));
      prof.push([i === rows ? 0 : Math.max(0.02, rr), y + (Math.sin(a) + point * t * t * 0.35) * r * squash]);
    }
    this.lathe(x, z, prof, seg, ribs, 0, Math.PI * 2, floors);
    const ty = prof[rows][1];
    if (finial) this.lathe(x, z, [[finial * 0.10, ty - 0.1], [finial * 0.05, ty + finial * 0.3], [finial * 0.13, ty + finial * 0.42], [finial * 0.05, ty + finial * 0.55], [0, ty + finial]], 6, 1);
    return ty + finial;
  }
  spire(x, z, r, y, h, sides = 8, turn = Math.PI / sides) {
    for (let i = 0; i < sides; i++) {
      const a = turn + (i / sides) * Math.PI * 2, b = turn + ((i + 1) / sides) * Math.PI * 2;
      this.tri([x + Math.sin(a) * r, y, z + Math.cos(a) * r], [x + Math.sin(b) * r, y, z + Math.cos(b) * r], [x, y + h, z], [0, 0], [1, 0], [0.5, h / 4]);
    }
  }
  prism(x, z, r, y0, y1, sides = 8, bays = 1, floors = null, turn = Math.PI / sides, cap = true) {
    const pts = [];
    for (let i = 0; i < sides; i++) { const a = turn + (i / sides) * Math.PI * 2; pts.push([x + Math.sin(a) * r, z + Math.cos(a) * r]); }
    for (let i = 0; i < sides; i++) { const a = pts[i], b = pts[(i + 1) % sides]; this.wall(a[0], a[1], b[0], b[1], y0, y1, bays, floors ?? (y1 - y0) / 4); }
    if (cap) this.cap(pts, y1);
  }
  // Pitched roof over a rectangle, ridge along x or z; over = eaves overhang.
  gable(x0, z0, x1, z1, y, h, axis = 'x', s = 4, ends = true, over = 0) {
    if (axis === 'x') {
      const zm = (z0 + z1) / 2, half = (z1 - z0) / 2 || 1, sl = Math.hypot(half + over, h) / s, dy = (h * over) / half, w = (x1 - x0) / s;
      this.quad([x1, y - dy, z0 - over], [x0, y - dy, z0 - over], [x0, y + h, zm], [x1, y + h, zm], 0, 0, w, sl);
      this.quad([x0, y - dy, z1 + over], [x1, y - dy, z1 + over], [x1, y + h, zm], [x0, y + h, zm], 0, 0, w, sl);
    } else {
      const xm = (x0 + x1) / 2, half = (x1 - x0) / 2 || 1, sl = Math.hypot(half + over, h) / s, dy = (h * over) / half, w = (z1 - z0) / s;
      this.quad([x0 - over, y - dy, z0], [x0 - over, y - dy, z1], [xm, y + h, z1], [xm, y + h, z0], 0, 0, w, sl);
      this.quad([x1 + over, y - dy, z1], [x1 + over, y - dy, z0], [xm, y + h, z0], [xm, y + h, z1], 0, 0, w, sl);
    }
    if (ends) this.gableEnds(x0, z0, x1, z1, y, h, axis, s);
  }
  gableEnds(x0, z0, x1, z1, y, h, axis = 'x', s = 4) {
    if (axis === 'x') {
      const zm = (z0 + z1) / 2, w = (z1 - z0) / s;
      this.tri([x0, y, z0], [x0, y, z1], [x0, y + h, zm], [0, 0], [w, 0], [w / 2, h / s]); this.tri([x1, y, z1], [x1, y, z0], [x1, y + h, zm], [0, 0], [w, 0], [w / 2, h / s]);
    } else {
      const xm = (x0 + x1) / 2, w = (x1 - x0) / s;
      this.tri([x1, y, z0], [x0, y, z0], [xm, y + h, z0], [0, 0], [w, 0], [w / 2, h / s]); this.tri([x0, y, z1], [x1, y, z1], [xm, y + h, z1], [0, 0], [w, 0], [w / 2, h / s]);
    }
  }
  hip(x0, z0, x1, z1, y, h, inset = null, s = 4, over = 0) { // hipped / mansard roof; inset = how far the top is pulled in
    const w = x1 - x0, d = z1 - z0, i = (inset ?? Math.min(w, d) / 2) + over, sl = Math.hypot(i, h) / s;
    x0 -= over; x1 += over; z0 -= over; z1 += over;
    const ax = x0 + i, az = z0 + i, bx = x1 - i, bz = z1 - i;
    this.quad([x1, y, z0], [x0, y, z0], [ax, y + h, az], [bx, y + h, az], 0, 0, w / s, sl);
    this.quad([x0, y, z1], [x1, y, z1], [bx, y + h, bz], [ax, y + h, bz], 0, 0, w / s, sl);
    this.quad([x0, y, z0], [x0, y, z1], [ax, y + h, bz], [ax, y + h, az], 0, 0, d / s, sl);
    this.quad([x1, y, z1], [x1, y, z0], [bx, y + h, az], [bx, y + h, bz], 0, 0, d / s, sl);
    if (bx - ax > 0.05 && bz - az > 0.05) this.floor(ax, az, bx, bz, y + h, s);
  }
  // Wall panel facing −Z at z, from x0..x1 and y0..y1, pierced by an arch of width w springing at
  // ys. k = 0.5 round, larger = pointed. depth = thickness of the reveal.
  archPanel(x0, x1, y0, y1, w, ys, k, z, depth = 0.6, s = 4, seg = 5, back = false) {
    const cx = (x0 + x1) / 2, hw = w / 2, R = w * k, off = R - hw, amax = Math.acos(off / R), pts = [[cx - hw, y0], [cx - hw, ys]];
    for (let i = 1; i < seg; i++) { const a = (i / seg) * amax; pts.push([cx + off - R * Math.cos(a), ys + R * Math.sin(a)]); }
    pts.push([cx, ys + R * Math.sin(amax)]);
    for (let i = seg - 1; i >= 1; i--) { const a = (i / seg) * amax; pts.push([cx - off + R * Math.cos(a), ys + R * Math.sin(a)]); }
    pts.push([cx + hw, ys], [cx + hw, y0]);
    const face = (zz, front) => {
      const poly4 = (P) => { // P: bl, br, tr, tl in +x order
        const i0 = this.v; for (const [px, py] of P) this.vert(px, py, zz, 0, 0, front ? -1 : 1, (front ? -px : px) / s, py / s);
        if (front) { this.idx(i0 + 1, i0, i0 + 3); this.idx(i0 + 1, i0 + 3, i0 + 2); } else { this.idx(i0, i0 + 1, i0 + 2); this.idx(i0, i0 + 2, i0 + 3); }
      };
      if (cx - hw - x0 > 0.01) poly4([[x0, y0], [cx - hw, y0], [cx - hw, y1], [x0, y1]]);
      if (x1 - cx - hw > 0.01) poly4([[cx + hw, y0], [x1, y0], [x1, y1], [cx + hw, y1]]);
      for (let i = 1; i < pts.length - 2; i++) poly4([pts[i], pts[i + 1], [pts[i + 1][0], y1], [pts[i][0], y1]]);
    };
    face(z, true); if (back) face(z + depth, false);
    if (depth > 0) for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; this.quad([a[0], a[1], z + depth], [a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + depth], 0, 0, depth / s, 0.2); }
  }
  // Steps rising from (z0, y0) at the front to (z1, y1).
  steps(x0, x1, z0, y0, z1, y1, n) {
    for (let i = 0; i < n; i++) this.box(x0, y0 + ((y1 - y0) * i) / n, z0 + ((z1 - z0) * i) / n, x1, y0 + ((y1 - y0) * (i + 1)) / n, z1, 2, { back: false });
  }
  get tris() { return this.ni / 3; }
  // How broad a finished shape is: its area over its longest side. Balusters and rails come out
  // well under a metre, walls and domes far above.
  measure(from) {
    const { ix, p } = this, n = this.ni; let area = 0, x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9;
    for (let i = from; i < n; i += 3) {
      const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2], X = uy * vz - uz * vy, Y = uz * vx - ux * vz, Z = ux * vy - uy * vx;
      area += Math.sqrt(X * X + Y * Y + Z * Z) * 0.5;
      for (let k = 0, q = a; k < 3; k++, q = k === 1 ? b : c) { if (p[q] < x0) x0 = p[q]; if (p[q] > x1) x1 = p[q]; if (p[q + 1] < y0) y0 = p[q + 1]; if (p[q + 1] > y1) y1 = p[q + 1]; if (p[q + 2] < z0) z0 = p[q + 2]; if (p[q + 2] > z1) z1 = p[q + 2]; }
    }
    const w = area / (Math.hypot(x1 - x0, y1 - y0, z1 - z0) || 1); if (w >= 1.3) return;
    const r = this.runs[w < 0.55 ? 1 : 0]; if (r.length && r[r.length - 1] === from) r[r.length - 1] = n; else r.push(from, n);
  }
  // Broad shapes first, slight ones last, so a shorter draw range is the same building without
  // what is under a pixel from there: `lod` = [far, middle, everything] in indices.
  *order(BIT = Infinity) {
    const src = this.ix, nt = this.ni / 3, cls = new Uint8Array(nt), ix = this.v < 65536 ? new Uint16Array(this.ni) : new Uint32Array(this.ni); let m = 0; this.lod = [];
    this.runs.forEach((r, k) => { for (let i = 0; i < r.length; i += 2) cls.fill(k + 1, r[i] / 3, r[i + 1] / 3); });
    for (let k = 0; k < 3; k++) {
      for (let t = 0; t < nt;) { for (const to = Math.min(nt, t + BIT * 2); t < to; t++) if (cls[t] === k) { const q = t * 3; ix[m] = src[q]; ix[m + 1] = src[q + 1]; ix[m + 2] = src[q + 2]; m += 3; } yield; }
      this.lod.push(m);
    }
    return ix;
  }
  sorted() { const it = this.order(); for (;;) { const r = it.next(); if (r.done) return r.value; } }
  build() { const it = this.stages(); for (;;) { const r = it.next(); if (r.done) return r.value; } }
  // build() in short pieces, for the blocks that are finished off during play: a dense one takes 25 ms in one go.
  *stages() {
    const n = this.v; if (!n) return null;
    // Views, not copies: the arrays go to the GPU once and are dropped.
    const p = this.p, BIT = 24000, B = (a, T) => new T(a.buffer, 0, n * 4); let x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9;
    for (let i = 0, e = n * 3; i < e;) {
      for (const to = Math.min(e, i + BIT * 3); i < to; i += 3) {
        const x = p[i], z = p[i + 2]; if (x < -765) p[i + 1] += hillY(x, z); const y = p[i + 1];
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z;
      }
      yield;
    }
    const order = this.order(BIT); let ix; for (;;) { const r = order.next(); if (r.done) { ix = r.value; break; } yield; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p.subarray(0, n * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(B(this.nn, Int8Array), 4, true));
    g.setAttribute('uv2f', new THREE.BufferAttribute(this.uv.subarray(0, n * 2), 2));
    g.setAttribute('color', new THREE.BufferAttribute(B(this.co, Uint8Array), 4, true));
    g.setAttribute('aData', new THREE.BufferAttribute(B(this.da, Uint8Array), 4, false));
    g.setIndex(new THREE.BufferAttribute(ix, 1));
    g.boundingBox = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1)); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    return g;
  }
}
// Every shape can be chained, not only walls and boxes. dome() still answers with its top.
for (const k of ['tri', 'ring', 'cap', 'lathe', 'cyl', 'spire', 'prism', 'gable', 'gableEnds', 'hip', 'archPanel', 'steps']) { const f = Geo.prototype[k]; Geo.prototype[k] = function (...a) { f.apply(this, a); return this; }; }
// The outermost call of each shape is measured once it is written.
for (const k of ['quad', 'wall', 'floor', 'ceil', 'box', 'cbox', 'tri', 'cap', 'lathe', 'cyl', 'dome', 'spire', 'prism', 'gable', 'gableEnds', 'hip', 'archPanel', 'steps']) {
  const f = Geo.prototype[k]; Geo.prototype[k] = function (...a) { if (this.deep) return f.apply(this, a); const n = this.ni; this.deep = 1; const r = f.apply(this, a); this.deep = 0; if (this.ni > n) this.measure(n); return r; };
}

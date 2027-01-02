// Carriageways, footpaths with kerbs, land, sea, sea wall, quays and the railway.
import * as THREE from 'three';
import { buildHalts, onDeck } from './transit-halts.js';
import { RECT, CELL, NX, NZ, bank } from './field.js';
import { STATION_TAR } from './clutter.js';
import { createPotholes, PATCH } from './potholes.js';
import { roadMaterial, footpathMaterial, groundMaterial, seaMaterial } from './materials.js';

import { beyondEdge } from './buildings.js';

import { hillY } from './mapdata.js';
const KERB = 0.15;
export const SEA_Y = -1.55;
const CH = 380; // ground chunk size
let walk = null; // both footpath builds share it

class Arr { // growable typed array
  constructor(T) { this.a = new T(3072); this.length = 0; }
  push(a, b, c, d, e, f) { let n = this.length; if (n + 6 > this.a.length) { const o = this.a; this.a = new o.constructor(o.length * 2); this.a.set(o); } const q = this.a; q[n++] = a; if (b !== undefined) { q[n++] = b; if (c !== undefined) { q[n++] = c; if (d !== undefined) { q[n++] = d; if (e !== undefined) { q[n++] = e; q[n++] = f; } } } } this.length = n; }
  get data() { return this.a.subarray(0, this.length); }
}
// Accumulates triangles per chunk and turns them into meshes.
class Chunks {
  constructor(attrs) { this.attrs = attrs; this.m = new Map(); }
  get(x, z) {
    const k = (Math.floor(x / CH) + 50) * 100 + Math.floor(z / CH) + 50;
    let c = this.m.get(k);
    if (!c) { c = { n: 0, idx: new Arr(Uint32Array), pos: new Arr(Float32Array), nor: new Arr(Int8Array) }; for (const a in this.attrs) c[a] = new Arr(Float32Array); this.m.set(k, c); }
    return c;
  }
  meshes(material, group, name) {
    for (const c of this.m.values()) {
      { const p = c.pos.data; for (let i = 0; i < p.length; i += 3) if (p[i] < -765) p[i + 1] += hillY(p[i], p[i + 2]); }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(c.pos.data, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(c.nor.data, 4, true));
      for (const a in this.attrs) g.setAttribute(a, new THREE.BufferAttribute(c[a].data, this.attrs[a]));
      g.setIndex(new THREE.BufferAttribute(c.n > 65535 ? c.idx.data : new Uint16Array(c.idx.data), 1));
      const m = new THREE.Mesh(g, material);
      m.receiveShadow = true; m.matrixAutoUpdate = false; m.name = name; g.computeBoundingBox();
      group.add(m);
    }
  }
}

export function buildRoads(G, group) {
  const { roadnet } = G.world, C = new Chunks({ aRa: 4, aRb: 4 });
  const push = (c, x, z, a, b, y = 0) => { c.pos.push(x, y, z); c.nor.push(0, 127, 0, 0); c.aRa.push(...a); c.aRb.push(...b); return c.n++; };
  for (const r of roadnet.roads) {
    const na = roadnet.nodes.get(r.a), nb = roadnet.nodes.get(r.b), E = 0.5;
    const mark = (nd) => (nd.kind === 'signal' ? 1 : nd.kind === 'roundabout' ? 0.7 : nd.links.length > 2 ? 0.5 : 0), b = [r.lanes, r.median, mark(na), mark(nb)];
    const n = Math.max(2, Math.ceil(r.length / 5));
    let prev = null, pc = null;
    for (let i = 0; i <= n; i++) {
      const s = (r.length * i) / n, p = roadnet.sample(r, s), cx = Math.cos(p.heading), cz = Math.sin(p.heading), w = r.half + E;
      const row = [-w, w].map((o) => [p.x + cx * o, p.z + cz * o, [o, s - r.sA, r.sB - s, r.half]]);
      if (prev) {
        const c = pc, k = [push(c, prev[0][0], prev[0][1], prev[0][2], b), push(c, prev[1][0], prev[1][1], prev[1][2], b), push(c, row[1][0], row[1][1], row[1][2], b), push(c, row[0][0], row[0][1], row[0][2], b)];
        c.idx.push(k[0], k[1], k[2], k[0], k[2], k[3]);
      }
      prev = row; pc = C.get(p.x, p.z);
    }
  }
  for (const nd of roadnet.nodes.values()) {
    const c = C.get(nd.x, nd.z), R = nd.radius + 0.5, l0 = nd.links[0], r0 = l0.road, hd = roadnet.sample(r0, l0.end === 'b' ? r0.length : 0).heading, ch = Math.cos(hd), sh = Math.sin(hd), B = [nd.kind === 'signal' ? 3 : 0, 0, 2, 2], A = (x, z) => [x * ch + z * sh, -x * sh + z * ch, -100, nd.radius], o = push(c, nd.x, nd.z, A(0, 0), B, 0.012), N = 36;
    for (let i = 0; i <= N; i++) { const t = (i / N) * Math.PI * 2; push(c, nd.x + Math.sin(t) * R, nd.z + Math.cos(t) * R, A(Math.sin(t) * R, Math.cos(t) * R), B, 0.012); }
    for (let i = 0; i < N; i++) c.idx.push(o, o + 1 + i, o + 2 + i);
  }
  // Potholes: a small fan over the tarmac, in the same mesh. aRa = offset from the hole, -, radius of the fan; aRb.z = 4.
  G.world.potholes = createPotholes(G);
  for (const h of G.world.potholes.list) {
    const c = C.get(h.x, h.z), R = h.r * PATCH, B = [0, 0, 4, 4], n = 14, o = push(c, h.x, h.z, [0, 0, -100, R], B, 0.008);
    for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI * 2, x = Math.sin(t) * R, z = Math.cos(t) * R; push(c, h.x + x, h.z + z, [x, z, -100, R], B, 0.008); }
    for (let i = 0; i < n; i++) c.idx.push(o, o + 1 + i, o + 2 + i);
  }
  const mat = roadMaterial();
  C.meshes(mat, group, 'road');
  return mat;
}

// Two builds: every 1.5 m cell close by, every third one from about 170 m (index.js swaps them).
export function buildFootpaths(G, group, F, st = 1) {
  const { roadnet } = G.world, C = new Chunks({ aKerb: 2 });
  const put = (c, x, y, z, nx, ny, nz, k, s) => { c.pos.push(x, y, z); c.nor.push(nx * 127, ny * 127, nz * 127, 0); c.aKerb.push(k, s); return c.n++; };
  const station = (x, z) => { // running length for the kerb paint
    const nc = F.cellAt(x, z), nd = F.nodeOf[nc] ? roadnet.nodeAt(x, z, 3) : null;
    if (nd) return Math.atan2(x - nd.x, -(z - nd.z)) * nd.radius + 500;
    const k = F.seg[nc]; if (!(k >= 0)) return 0;
    const r = roadnet.roads[k >> 10], p = r.pts[k & 1023], q = r.pts[(k & 1023) + 1], dx = q.x - p.x, dz = q.z - p.z, l = Math.hypot(dx, dz) || 1;
    return p.s + ((x - p.x) * dx + (z - p.z) * dz) / l;
  };
  // Clip a polygon of [x, z, kerbDist, outerDist] keeping val >= 0.
  const clip = (poly, f, cut) => {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb), p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t]; out.push(p); if (cut) cut.push(p); }
    }
    return out;
  };
  const flat = (c, poly) => {
    const i0 = c.n; for (const p of poly) put(c, p[0], KERB, p[1], 0, 1, 0, Math.min(p[2], 2.2), p[2] < 1.6 ? station(p[0], p[1]) : 0);
    for (let i = 1; i < poly.length - 1; i++) c.idx.push(i0, i0 + i + 1, i0 + i);
  };
  const full = new Uint8Array(NX * NZ);
  const D = st * NX, W = st * CELL;
  for (let j = 0; j < NZ - st; j += st) {
    for (let i = 0; i < NX - st; i += st) {
      const n = j * NX + i, O = F.outer, Q = F.road; if ((O[n] >= 0 && O[n + st] >= 0 && O[n + st + D] >= 0 && O[n + D] >= 0) || (Q[n] <= 0 && Q[n + st] <= 0 && Q[n + st + D] <= 0 && Q[n + D] <= 0)) continue;
      if (Q[n] > 1 && Q[n + st] > 1 && Q[n + st + D] > 1 && Q[n + D] > 1 && O[n] < 0 && O[n + st] < 0 && O[n + st + D] < 0 && O[n + D] < 0) { full[n] = 1; continue; }
      const r = [Q[n], Q[n + st], Q[n + st + D], Q[n + D]], o = [O[n], O[n + st], O[n + st + D], O[n + D]];
      const rmin = Math.min(...r), rmax = Math.max(...r), omin = Math.min(...o), omax = Math.max(...o);
      if (rmax <= 0 || omin >= 0) continue;
      const x0 = RECT.x0 + i * CELL, z0 = RECT.z0 + j * CELL, x1 = x0 + W, z1 = z0 + W;
      let poly = [[x0, z0, r[0], o[0]], [x1, z0, r[1], o[1]], [x1, z1, r[2], o[2]], [x0, z1, r[3], o[3]]];
      const cut = [];
      if (rmin < 0) poly = clip(poly, (p) => p[2], cut);
      if (omax > 0) poly = clip(poly, (p) => -p[3]);
      if (poly.length < 3) continue;
      const c = C.get(x0, z0);
      flat(c, poly);
      if (cut.length === 2 && (cut[0][3] + cut[1][3]) / 2 < 0) { // kerb face towards the carriageway
        let [a, b] = cut; const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
        if (l > 0.01) {
          let nx = -dz / l, nz = dx / l;
          const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
          if (F.roadDist(mx + nx * 0.4, mz + nz * 0.4) > F.roadDist(mx - nx * 0.4, mz - nz * 0.4)) { [a, b] = [b, a]; nx = -nx; nz = -nz; }
          const sa = station(a[0], a[1]), sb = station(b[0], b[1]);
          const k = [put(c, a[0], -0.02, a[1], nx, 0, nz, 0, sa), put(c, b[0], -0.02, b[1], nx, 0, nz, 0, sb), put(c, b[0], KERB, b[1], nx, 0, nz, 0, sb), put(c, a[0], KERB, a[1], nx, 0, nz, 0, sa)];
          c.idx.push(k[0], k[1], k[2], k[0], k[2], k[3]);
        }
      }
    }
  }
  // Whole cells merge into the largest rectangles that fit.
  for (let j = 0; j < NZ - st; j += st) for (let i = 0; i < NX - st; i += st) {
    if (full[j * NX + i] !== 1) continue;
    const cap = RECT.x0 + i * CELL < -766 ? 6 : 40; let w = st, h = st; while (w < cap && full[j * NX + i + w] === 1) w += st;
    grow: while (h < cap) { for (let k = 0; k < w; k += st) if (full[(j + h) * NX + i + k] !== 1) break grow; h += st; }
    for (let a = 0; a < h; a += st) for (let b = 0; b < w; b += st) full[(j + a) * NX + i + b] = 2;
    const x0 = RECT.x0 + i * CELL, z0 = RECT.z0 + j * CELL, x1 = x0 + w * CELL, z1 = z0 + h * CELL;
    flat(C.get((x0 + x1) / 2, (z0 + z1) / 2), [[x0, z0, 2.2], [x1, z0, 2.2], [x1, z1, 2.2], [x0, z1, 2.2]]);
  }
  C.meshes(st === 1 ? (walk ||= footpathMaterial()) : walk, group, st === 1 ? 'footpath' : 'footpath-far');
}

// Top-down surface map: r grass, g sand / beaten earth, b plaza, a = 1 − rail ballast.
export function buildSplat(G, pitches) {
  const { map } = G.world, W = 998, H = 1076, sx = W / (RECT.x1 - RECT.x0), sz = H / (RECT.z1 - RECT.z0);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true });
  const path = (poly) => { x.beginPath(); poly.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo']((a - RECT.x0) * sx, (b - RECT.z0) * sz)); x.closePath(); };
  const layer = (surface, extra) => {
    x.globalCompositeOperation = 'source-over'; x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.strokeStyle = '#fff';
    for (const z of map.ZONES) if (z.surface === surface && z.use !== 'restricted') { if (z.poly) path(z.poly); else { x.beginPath(); x.ellipse((z.circle.x - RECT.x0) * sx, (z.circle.z - RECT.z0) * sz, z.circle.r * sx, z.circle.r * sz, 0, 0, 7); } x.fill(); }
    extra?.();
    return x.getImageData(0, 0, W, H).data;
  };
  const grass = layer('grass').slice();
  const sand = layer('sand', () => {
    // The beach slopes into the bay beyond the land outline.
    path([[-560, -770], [-612, -740], [-720, -800], [-840, -900], [-880, -1010], [-740, -1010], [-690, -920], [-640, -868], [-580, -815]]); x.fill();
    for (const p of [[[-760, 430], [-703, 454], [-612, 502], [-400, 498], [-172, 502], [-172, 902], [178, 902], [178, 590], [260, 590], [260, 960], [-760, 960]], [[338, -60], [476, -108], [482, -100], [482, -10], [338, -10]]]) { path(p); x.fill(); }
    // Desire lines worn across the maidans, corner to corner.
    x.lineCap = 'round'; x.globalAlpha = 0.62;
    for (const [a, b, c, d, e, f, w] of [[-222, -22, -186, 120, -134, 262, 2.0], [-226, 262, -178, 128, -132, 6, 1.6], [-222, -98, -130, -140, -92, -224, 2.0], [-224, -226, -120, -120, -50, -60, 1.6], [-46, -274, 20, -390, 40, -470, 2.0], [-116, -548, 10, -430, 128, -352, 2.0]]) { x.beginPath(); x.moveTo((a - RECT.x0) * sx, (b - RECT.z0) * sz); x.quadraticCurveTo((c - RECT.x0) * sx, (d - RECT.z0) * sz, (e - RECT.x0) * sx, (f - RECT.z0) * sz); x.lineWidth = w * sx; x.stroke(); }
    x.globalAlpha = 1;
    for (const p of pitches) { x.save(); x.translate((p.x - RECT.x0) * sx, (p.z - RECT.z0) * sz); x.rotate(p.heading); x.globalAlpha = 0.72; x.fillRect(-1.6 * sx, -11.5 * sz, 3.2 * sx, 23 * sz); x.restore(); }
  }).slice();
  // Dock aprons are oily tarmac: marked as sand and plaza together.
  const yard = () => { for (const z of map.ZONES) if (z.use === 'restricted') { path(z.poly); x.fill(); } path(STATION_TAR); x.fill(); };
  const plaza = layer('plaza', yard).slice(), dock = layer('none', yard).slice();
  const rail = layer('rail', () => { for (const r of map.RAIL) { x.beginPath(); r.pts.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo']((a - RECT.x0) * sx, (b - RECT.z0) * sz)); x.lineWidth = (r.tracks * r.gauge + 2) * sx; x.stroke(); } }).slice();
  const out = new Uint8Array(W * H * 4);
  for (let i = 0; i < W * H; i++) { out[i * 4] = grass[i * 4]; out[i * 4 + 1] = Math.max(sand[i * 4], dock[i * 4]); out[i * 4 + 2] = plaza[i * 4]; out[i * 4 + 3] = 255 - rail[i * 4]; }
  const t = new THREE.DataTexture(out, W, H, THREE.RGBAFormat);
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

const inSandSlope = (x, z) => x < -545 && x > -836 && z < -735 && z > -1012;
export function beachY(G, x, z) { // sand level outside the land outline
  const L = G.world.map.LAND; let d = 1e9;
  for (let i = 0, j = L.length - 1; i < L.length; j = i++) {
    const ax = L[j][0], az = L[j][1], dx = L[i][0] - ax, dz = L[i][1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    const ex = x - ax - dx * t, ez = z - az - dz * t; d = Math.min(d, ex * ex + ez * ez);
  }
  return 0.05 - Math.sqrt(d) * 0.062;
}

export function buildLand(G, group, F, splat, shelf) {
  const { map, roadnet } = G.world, C = new Chunks({});
  const S = 3, nx = Math.floor((RECT.x1 - RECT.x0) / S), nz = Math.floor((RECT.z1 - RECT.z0) / S), use = new Uint8Array(nx * nz);
  // Beyond the sea wall there is no land mesh: the water comes in under the tetrapods.
  const wall = new Set(roadnet.roads.filter((r) => r.id.startsWith('md')));
  const shore = (x, z) => {
    const k = F.seg[F.cellAt(x, z)]; if (!(k >= 0)) return false; const r = roadnet.roads[k >> 10]; if (!wall.has(r)) return false;
    const p = r.pts[k & 1023], q = r.pts[(k & 1023) + 1], side = (x - p.x) * -(q.z - p.z) + (z - p.z) * (q.x - p.x);
    return side < 0 && F.outerDist(x, z) > 0.3 && !(x < -545 && z < -735) && !F.zoneAt(x, z);
  };
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = RECT.x0 + i * S, z = RECT.z0 + j * S;
    const a = j * 2 * NX + i * 2, b = a + 2, c = a + 2 * NX, d = c + 2, O = F.outer, Q = F.road, land = F.land[a] + F.land[b] + F.land[c] + F.land[d], cover = O[a] <= -1 && O[b] <= -1 && O[c] <= -1 && O[d] <= -1, hole = Q[a] < 0.35 || Q[b] < 0.35 || Q[c] < 0.35 || Q[d] < 0.35;
    if (!land || cover || shore(x + S / 2, z + S / 2)) continue;
    if (hole) { use[j * nx + i] = 2; continue; }
    const r = F.railAt(x + S / 2, z + S / 2);
    if (r && r.y < -0.02 && r.d < r.half + S * 0.75) { if (r.d < r.half - 0.2) continue; use[j * nx + i] = 2; continue; }
    use[j * nx + i] = land === 4 ? 1 : 2;
  }
  const put = (c, x, y, z) => { c.pos.push(x, y, z); c.nor.push(0, 127, 0, 0); return c.n++; };
  const quad = (x0, z0, x1, z1, y = 0.13) => { const c = C.get((x0 + x1) / 2, (z0 + z1) / 2), a = put(c, x0, y, z0), b = put(c, x1, y, z0), d = put(c, x1, y, z1), e = put(c, x0, y, z1); c.idx.push(a, d, b, a, e, d); };
  // Greedy rectangles over full cells.
  const done = new Uint8Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    if (use[j * nx + i] !== 1 || done[j * nx + i]) continue;
    const X0 = RECT.x0 + i * S, cap = X0 > -766 ? 48 : hillY(X0, RECT.z0 + j * S) < hillY(X0, -1021) - 0.02 || hillY(X0 + 12, RECT.z0 + j * S + 12) < hillY(X0 + 12, -1021) - 0.02 ? 1 : 4; // short enough to follow the hill
    let w = 1; while (i + w < nx && w < cap && use[j * nx + i + w] === 1 && !done[j * nx + i + w]) w++;
    let h = 1; grow: while (j + h < nz && h < cap) { for (let k = 0; k < w; k++) if (use[(j + h) * nx + i + k] !== 1 || done[(j + h) * nx + i + k]) break grow; h++; }
    for (let a = 0; a < h; a++) for (let b = 0; b < w; b++) done[(j + a) * nx + i + b] = 1;
    quad(RECT.x0 + i * S, RECT.z0 + j * S, RECT.x0 + (i + w) * S, RECT.z0 + (j + h) * S);
  }
  // Edge cells at quarter resolution: under footpaths, along the coast and the cutting.
  const q = S / 4;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    if (use[j * nx + i] !== 2) continue;
    // Away from the coast the raster is as good as the outline, and only a cutting needs the rails.
    const n0 = j * 2 * NX + i * 2, rl = F.railAt(RECT.x0 + (i + 0.5) * S, RECT.z0 + (j + 0.5) * S), cutting = rl && rl.d < rl.half + S; let coast = false; for (let b = -1; b <= 3 && !coast; b++) for (let a = -1; a <= 3; a++) if (F.land[n0 + b * NX + a] !== 1) { coast = true; break; }
    for (let b = 0; b < 4; b++) {
      let run = -1;
      for (let a = 0; a <= 4; a++) {
        const x = RECT.x0 + i * S + (a + 0.5) * q, z = RECT.z0 + j * S + (b + 0.5) * q;
        let ok = a < 4 && F.roadDist(x, z) > 0.75 && !shore(x, z) && (!coast || map.isLand(x, z));
        if (ok && cutting) { const r = F.railAt(x, z); if (r && r.y < -0.02 && r.d < r.half - 0.1) ok = false; }
        if (ok && run < 0) run = a;
        if (!ok && run >= 0) { quad(RECT.x0 + i * S + run * q, z - q / 2, RECT.x0 + i * S + a * q, z + q / 2); run = -1; }
      }
    }
  }
  const seen = new Set();
  // Beach slope.
  {
    const st = 8;
    for (let x = -884; x < -545; x += st) for (let z = -1012; z < -735; z += st) {
      const cs = [[x, z], [x + st, z], [x + st, z + st], [x, z + st]];
      if (cs.every(([a, b]) => map.isLand(a, b)) || !cs.some(([a, b]) => inSandSlope(a, b))) continue;
      const ys = cs.map(([a, b]) => (map.isLand(a, b) ? 0.07 : beachY(G, a, b)));
      if (Math.max(...ys) < -3) continue;
      const c = C.get(x, z), k = cs.map(([a, b], n) => put(c, a, ys[n], b)); c.idx.push(k[0], k[2], k[1], k[0], k[3], k[2]);
    }
  }
  // Foreshore shelves outside the outline.
  for (const [x0, z0, x1, z1] of shelf.zones) {
    const st = 6, W = Math.ceil((z1 - z0) / st) + 1, Y = new Float32Array(W * (Math.ceil((x1 - x0) / st) + 1)), yAt = (x, z) => Y[Math.round((x - x0) / st) * W + Math.round((z - z0) / st)];
    // Heights once per grid corner; 9 marks dry land.
    for (let i = 0; x0 + i * st < x1 + st; i++) for (let j = 0; j < W; j++) { const x = x0 + i * st, z = z0 + j * st; Y[i * W + j] = map.isLand(x, z) ? 9 : shelf.height(x, z) ?? -3; }
    for (let x = x0; x < x1; x += st) for (let z = z0; z < z1; z += st) {
      const cs = [[x, z], [x + st, z], [x + st, z + st], [x, z + st]], hs = cs.map(([a, b]) => yAt(a, b)), ys = hs.map((y) => (y === 9 ? -0.1 : y)); if (Math.max(...ys) < -2.5 || hs.every((y) => y === 9) || seen.has(x * 4096 + z)) continue; seen.add(x * 4096 + z);
      const c = C.get(x, z), k = cs.map(([a, b], n) => put(c, a, ys[n], b)); c.idx.push(k[0], k[2], k[1], k[0], k[3], k[2]);
    }
  }
  // City north and south of the playable edge.
  for (const [z0, z1] of [[-1998, -1098], [898, 1498]]) for (let z = z0; z < z1; z += 12) {
    const [a, b] = beyondEdge(z), [d, e] = beyondEdge(z + 12), c = C.get((a + b) / 2, z + 6), k = [put(c, a, 0.13, z), put(c, b, 0.13, z), put(c, e, 0.13, z + 12), put(c, d, 0.13, z + 12), put(c, a - 14, -2, z), put(c, d - 14, -2, z + 12), put(c, b + 14, -2, z), put(c, e + 14, -2, z + 12)];
    c.idx.push(k[0], k[2], k[1], k[0], k[3], k[2]); c.idx.push(k[4], k[3], k[0], k[4], k[5], k[3]); c.idx.push(k[1], k[7], k[6], k[1], k[2], k[7]);
  }
  const rect = new THREE.Vector4(RECT.x0, RECT.z0, 1 / (RECT.x1 - RECT.x0), 1 / (RECT.z1 - RECT.z0));
  C.meshes(groundMaterial(splat, rect), group, 'land');
}

export function buildSea(G, group, shore, F) {
  const { map } = G.world, W = 312, H = 336, d8 = new Uint8Array(W * H * 2), L = map.LAND, land = new Uint8Array(W * H), D = new Float32Array(W * H).fill(3600), cw = (RECT.x1 - RECT.x0) / W, ch = (RECT.z1 - RECT.z0) / H;
  // Squared distance to the coast, written outwards from each stretch of it up to 60 m.
  for (let a = 0, b = L.length - 1; a < L.length; b = a++) {
    const ax = L[b][0], az = L[b][1], dx = L[a][0] - ax, dz = L[a][1] - az, l2 = dx * dx + dz * dz || 1, lo = (v, o, c) => Math.max(0, Math.floor((v - 62 - o) / c)), hi = (v, o, c, n) => Math.min(n - 1, Math.ceil((v + 62 - o) / c));
    for (let j = lo(Math.min(az, L[a][1]), RECT.z0, ch), j1 = hi(Math.max(az, L[a][1]), RECT.z0, ch, H); j <= j1; j++) for (let i = lo(Math.min(ax, L[a][0]), RECT.x0, cw), i1 = hi(Math.max(ax, L[a][0]), RECT.x0, cw, W); i <= i1; i++) {
      const x = RECT.x0 + (i + 0.5) * cw, z = RECT.z0 + (j + 0.5) * ch, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)), ex = x - ax - dx * t, ez = z - az - dz * t, d = ex * ex + ez * ez; if (d < D[j * W + i]) D[j * W + i] = d;
    }
  }
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = RECT.x0 + ((i + 0.5) / W) * (RECT.x1 - RECT.x0), z = RECT.z0 + ((j + 0.5) / H) * (RECT.z1 - RECT.z0);
    if (F.isLand(x, z)) { land[j * W + i] = 1; continue; }
    let d = Math.sqrt(D[j * W + i]); if (inSandSlope(x, z)) d = Math.max(0, d - 26); else if (shore.inside(x, z)) { const n = shore.near(x, z); if (n.w >= 3) d = Math.min(60, Math.max(0, n.d - n.w)); }
    d8[(j * W + i) * 2] = Math.min(255, (d / 60) * 255);
  }
  // Green channel: cells well inside the land, where the sea must not draw at all. The rail
  // cutting is dug below sea level and the sea plane used to flood it.
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    let all = 1;
    for (let b = -1; b <= 1 && all; b++) for (let a = -1; a <= 1; a++) { const ii = Math.min(W - 1, Math.max(0, i + a)), jj = Math.min(H - 1, Math.max(0, j + b)); if (!land[jj * W + ii]) { all = 0; break; } }
    d8[(j * W + i) * 2 + 1] = all ? 255 : 0;
  }
  const t = new THREE.DataTexture(d8, W, H, THREE.RGFormat);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true;
  const g = new THREE.PlaneGeometry(9000, 9000, 12, 12); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, seaMaterial(t, new THREE.Vector4(RECT.x0, RECT.z0, 1 / (RECT.x1 - RECT.x0), 1 / (RECT.z1 - RECT.z0))));
  m.position.set(-300, SEA_Y, -100); m.receiveShadow = true; m.name = 'sea'; m.renderOrder = 5;
  m.updateMatrix(); m.matrixAutoUpdate = false;
  group.add(m);
  return m;
}

// ---------- walls at the water, quays, railway: written into the merged city geometry ----------
export function buildEdges(G, chunkGeo, F, out) {
  const { map, roadnet, colliders } = G.world;
  const heading = (dx, dz) => Math.atan2(dx, -dz);
  // Marine Drive and Apollo Bunder parapet, with tetrapods below it on the bay side.
  for (const r of roadnet.roads.filter((q) => q.seaSide)) {
    const off = -(r.half + r.footL), line = roadnet.offsetLine(r, off, 0, r.length, 5), bay = r.id.startsWith('md');
    for (let i = 0; i < line.length - 1; i++) {
      const a = line[i], b = line[i + 1], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz), h = heading(dx, dz), mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2;
      const ox = -Math.cos(h), oz = -Math.sin(h); // seaward
      const zone = map.zoneAt(mx + ox * 4, mz + oz * 4);
      if (zone && (zone.surface === 'sand' || zone.id === 'gateway_plaza')) continue;
      if (bay && inSandSlope(mx + ox * 12, mz + oz * 12) && mz < -790) continue;
      const g = chunkGeo(mx, mz), wx = Math.sin(h), wz = -Math.cos(h);
      for (const [z0, z1] of out.jets.spans(mx, mz, h, l / 2 + 0.05)) {
        const c = -(z0 + z1) / 2, hl = (z1 - z0) / 2, ends = { front: z0 > -l / 2, back: z1 < l / 2 };
        g.at(mx, 0, mz, h).flood(0).mat('concrete', '#b9b2a2', { seed: 9 }).box(-0.75, -3, z0, 0, KERB + 0.62, z1, 3, ends);
        g.mat('plain', '#cfc8b6').box(-0.86, KERB + 0.62, z0, 0.08, KERB + 0.78, z1, 3, { ...ends, bottom: true });
        colliders.addBox(mx + ox * 0.4 + wx * c, mz + oz * 0.4 + wz * c, 0.42, hl + 0.05, h, { y0: -3, y1: KERB + 0.78, tag: 'parapet', low: true, ref: { seaHeading: h - Math.PI / 2 } });
      }
      for (const [z0, z1] of out.jets.spans(mx + ox * 2.6, mz + oz * 2.6, h, l / 2 + 0.3, 0.7)) { const c = -(z0 + z1) / 2; colliders.addBox(mx + ox * 2.6 + wx * c, mz + oz * 2.6 + wz * c, 0.9, (z1 - z0) / 2, h, { y0: -5, y1: 2.6, tag: 'sea', low: true }); }
      if (bay) {
        const R = G.rng.at('tetra', a.x, a.z);
        for (let k = 0; k < l / 1.7; k++) for (let row = 0; row < 5; row++) {
          const u = (k + R.next()) / (l / 1.7) - 0.5, o = 1.5 + row * 1.5 + R.range(-0.4, 0.4);
          out.tetrapods.push({ x: mx + dx * u + ox * o, y: -0.1 - row * 0.38 + R.range(-0.3, 0.2), z: mz + dz * u + oz * o, rx: R.range(0, 6.28), ry: R.range(0, 6.28), rz: R.range(0, 6.28), s: R.range(0.85, 1.15) });
        }
      }
    }
  }
  // Quay walls along the rest of the coast.
  const L = map.LAND;
  for (let i = 0; i < L.length; i++) {
    const a = L[i], b = L[(i + 1) % L.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (a[1] <= -1010 && b[1] <= -1010 && !(a[0] > 500)) continue;
    const n = Math.max(1, Math.round(len / 24)), h = heading(b[0] - a[0], b[1] - a[1]);
    for (let k = 0; k < n; k++) {
      const x = a[0] + ((b[0] - a[0]) * (k + 0.5)) / n, z = a[1] + ((b[1] - a[1]) * (k + 0.5)) / n, l = len / n / 2 + 0.2;
      if (inSandSlope(x, z)) continue;
      const near = roadnet.nearest(x, z, 34);
      if (near && near.road.id.startsWith('md')) continue;
      const g = chunkGeo(x, z), ox = -Math.cos(h), oz = -Math.sin(h), wx = Math.sin(h), wz = -Math.cos(h);
      g.at(x, 0, z, h).flood(0).mat('rustic', '#7d766a', { seed: k & 7 }).box(-1.0, -4, -l, 0.6, 0.12, l, 2.4, { front: false, back: false });
      for (const [z0, z1] of out.jets.spans(x, z, h, l)) {
        const c = -(z0 + z1) / 2, hl = (z1 - z0) / 2;
        g.mat('ashlar', '#a39a88').box(-1.05, 0.12, z0, -0.45, 0.62, z1, 2.4);
        colliders.addBox(x + wx * c, z + wz * c, 0.9, hl, h, { y0: -4, y1: 0.62, tag: near && near.road.seaSide ? 'parapet' : 'quay', low: true, ref: { seaHeading: h - Math.PI / 2 } });
      }
      // Tetrapods under the western wall of Colaba and Cuffe Parade, leaving the landing clear.
      if (x < -160 && z > 440) {
        const R = G.rng.at('tetra-west', x, z);
        for (let u = -l; u < l; u += 1.9) for (let row = 0; row < 3; row++) {
          const q = u + R.range(-0.6, 0.6), o = 1.8 + row * 1.6 + R.range(-0.4, 0.4), X = x + wx * q + ox * o, Z = z + wz * q + oz * o; if (Math.hypot(X + 200, Z - 512) < 52 || (row === 2 && R.chance(0.4)) || out.jets.inside(X, Z, 3)) continue;
          out.tetrapods.push({ x: X, y: -0.35 - row * 0.42 + R.range(-0.25, 0.2), z: Z, rx: R.range(0, 6.28), ry: R.range(0, 6.28), rz: R.range(0, 6.28), s: R.range(0.85, 1.2) });
        }
      }
      for (const [z0, z1] of out.jets.spans(x + ox * 3, z + oz * 3, h, l, 1.0)) { const c = -(z0 + z1) / 2; colliders.addBox(x + ox * 3 + wx * c, z + oz * 3 + wz * c, 1.2, (z1 - z0) / 2, h, { y0: -5, y1: 2.6, tag: 'sea', low: true }); }
    }
  }
}

// Sleepers, rail webs and the overhead wires go to nearGeo: too fine to see from far off.
export function buildRail(G, chunkGeo, nearGeo, F, out) {
  const { map, colliders, spawnPoints } = G.world;
  const over = (x, z) => F.outerDist(x, z) < 0.3; // a road or its footpath passes above
  const at = (r, s) => { // point on a polyline by length
    let i = 0; const P = r.pts; while (i < P.length - 2 && s > Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1])) { s -= Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); i++; }
    const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = Math.min(1, s / l);
    return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, y: a[2] + (b[2] - a[2]) * t, h: Math.atan2(b[0] - a[0], -(b[1] - a[1])) };
  };
  for (const r of F.rails) {
    let len = 0; for (let i = 1; i < r.pts.length; i++) len += Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1]);
    const st = 6, off = (k) => (k - (r.tracks - 1) / 2) * r.gauge;
    for (let k = 0; k < r.tracks; k++) spawnPoints.rail.push({ line: r.id, track: k, pts: Array.from({ length: Math.floor(len / 12) + 1 }, (_, i) => { const p = at(r, i * 12); return { x: p.x + Math.cos(p.h) * off(k), y: p.y + 0.42, z: p.z + Math.sin(p.h) * off(k), heading: p.h }; }), x: at(r, 30).x + off(k), z: at(r, 30).z, heading: at(r, 30).h });
    for (let s = 0; s < len; s += st) {
      const p = at(r, s), q = at(r, Math.min(len, s + st)), l = Math.hypot(q.x - p.x, q.z - p.z); if (l < 0.5) continue;
      const mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2, h = Math.atan2(q.x - p.x, -(q.z - p.z)), far = chunkGeo(mx, mz), near = nearGeo(mx, mz), y0 = p.y + 0.13, y1 = q.y + 0.13, e = l / 2 + 0.05;
      let g = near; g.at(mx, 0, mz, h).flood(0); g = far;
      const strip = (x0, x1, dy, layer, col, tile = 4) => { g.mat(layer, col, { seed: 4 }); g.quad([x0, y0 + dy, e], [x1, y0 + dy, e], [x1, y1 + dy, -e], [x0, y1 + dy, -e], 0, 0, (x1 - x0) / tile, l / tile); };
      g.at(mx, 0, mz, h).flood(0);
      const cut = Math.min(p.y, q.y) < -0.02;
      if (cut) strip(-r.half, r.half, 0, 'plain', '#5b5148', 2.5);
      for (let k = 0; k < r.tracks; k++) {
        g = near; for (let u = 0; u < 5; u++) { const z = e - (u + 0.5) * (l / 5), y = y0 + (y1 - y0) * ((u + 0.5) / 5) + 0.07; g.mat('concrete', '#a8a093', { seed: u }).box(off(k) - 1.3, y - 0.1, z - 0.13, off(k) + 1.3, y + 0.02, z + 0.13, 3, { back: false, left: false, right: false }); }
        for (const x of [-0.8, 0.8]) { g = far; strip(off(k) + x - 0.05, off(k) + x + 0.05, 0.22, 'metal', '#8f8a84'); g = near; g.mat('plain', '#4a3628'); g.quad([off(k) + x + 0.05, y0 + 0.05, e], [off(k) + x + 0.05, y1 + 0.05, -e], [off(k) + x + 0.05, y1 + 0.22, -e], [off(k) + x + 0.05, y0 + 0.22, e]); g.quad([off(k) + x - 0.05, y1 + 0.05, -e], [off(k) + x - 0.05, y0 + 0.05, e], [off(k) + x - 0.05, y0 + 0.22, e], [off(k) + x - 0.05, y1 + 0.22, -e]); }
      }
      g = far;
      // Retaining walls and parapet of the cutting; a plain boundary wall on the flat.
      const bridged = cut && [-1, -0.5, 0, 0.5, 1].some((t) => [-e, 0, e].some((u) => over(mx + Math.cos(h) * r.half * t - Math.sin(h) * u, mz + Math.sin(h) * r.half * t + Math.cos(h) * u)));
      for (const sd of [-1, 1]) {
        if (onDeck(r, s)) { // a station's deck opens on to the street here; the bank runs on beneath it
          const x = sd * r.half, a = x + sd * bank(p.y), b = x + sd * bank(q.y); g.mat('plain', '#545e35'); const E = e + 0.6; if (sd > 0) g.quad([x, y0 - 0.03, E], [a, -0.48, E], [b, -0.48, -E], [x, y1 - 0.03, -E], 0, 0, 1, 1); else g.quad([a, -0.48, E], [x, y0 - 0.03, E], [x, y1 - 0.03, -E], [b, -0.48, -E], 0, 0, 1, 1); continue;
        }
        const x = sd * r.half, ba = bank(p.y), bb = bank(q.y), bw = (ba + bb) / 2, P = (o) => [mx + Math.cos(h) * o, mz + Math.sin(h) * o], [wx, wz] = P(x), top = x + sd * bw, [tx, tz] = P(top);
        const under = [0, 0.5, 1].some((t) => F.outerDist(...P(x + sd * bw * t)) < 0.2); // a road or its footpath passes over
        if (under) {
          if (cut) { const lo = Math.min(y0, y1) - 0.2; (F.shelf ||= new Set()).add(`${r.id}:${Math.round(s / st)}:${sd}`); g.mat('rustic', '#7d7568', { seed: 5 }).box(x - 0.3, lo, -e, x + 0.3, -0.35, e, 3, { front: false, back: false });
            for (const u of [-e, e]) if (bw > 0.3) g.box(Math.min(x, top), lo, u - 0.06, Math.max(x, top), 0.09, u + 0.06, 3, { left: false, right: false }); // the ends, where the planted bank begins
            colliders.addBox(wx, wz, 0.35, e, h, { y0: -9, y1: -0.9, tag: 'railwall' }); if (bw > 0.3) { g.mat('plain', '#6a645a'); g.floor(Math.min(x, top), -e, Math.max(x, top), e, 0.10); } }
          if (F.outerDist(wx, wz) < 0.2 && F.roadDist(wx, wz) > 0.2) g.mat('concrete', '#8d877b').box(x - 0.3, -2.0, -e, x + 0.3, KERB, e, 3);
          if (F.outerDist(tx, tz) < 0.2) continue;
        }
        if (r.platform && !cut && s < (r.id === 'central' ? 36 : 18)) continue; // the station end stands open; at CST so do the sides beyond the building
        if (cut && !under) { // planted bank from the ballast up to street level
          // Spilled ballast at the foot, then grass with tufts standing off it.
          const B = G.rng.at('bank', wx, wz), T = G.rng.at('tuft', wx, wz), at = (t, z) => { const u = z > 0 ? ba : bb, y = z > 0 ? y0 : y1; return [x + sd * u * t, y + (0.12 - y) * t, z]; };
          const GRASS = ['#545e35', '#575f36', '#515c34', '#585e38'], CUT = [0, 0.13, 0.36, 0.58, 0.8, 1], N = Math.max(1, Math.round(e));
          for (let i = 0; i < 5; i++) for (let j = 0; j < N; j++) {
            const z0 = e - (2 * e * j) / N, z1 = e - (2 * e * (j + 1)) / N, m = (z) => { const f = (e - z) / (2 * e), p = at(CUT[i], e), q = at(CUT[i], -e), p2 = at(CUT[i + 1], e), q2 = at(CUT[i + 1], -e), L = (s, r) => [s[0] + (r[0] - s[0]) * f, s[1] + (r[1] - s[1]) * f, z]; return [L(p, q), L(p2, q2)]; };
            const [l0, h0] = m(z0), [l1, h1] = m(z1); g.mat(i ? 'plain' : 'rustic', i ? T.pick(GRASS) : T.pick(['#7a7063', '#6b6257', '#857a6a']), { seed: T.int(0, 255) });
            if (sd > 0) g.quad(l0, h0, h1, l1, 0, 0, 1, 1); else g.quad(h0, l0, l1, h1, 0, 0, 1, 1);
          }
          for (let n = 0; n < 7; n++) if (bw > 1) { const t = T.range(0.16, 0.95), c = P(x + sd * bw * t), u = T.range(-e, e); out.shrubs.push([c[0] + Math.sin(h) * u, c[1] - Math.cos(h) * u, T.range(0.22, 0.48), (y0 + y1) / 2 * (1 - t) - 0.04]); }
          for (let n = 0; n < 3; n++) if (bw > 2 && B.chance(0.7)) { const t = B.range(0.12, 0.85), c = P(x + sd * bw * t), u = B.range(-2.5, 2.5); out.shrubs.push([c[0] + Math.sin(h) * u, c[1] - Math.cos(h) * u, B.range(0.8, 1.7), (y0 + y1) / 2 * (1 - t) - 0.1]); }
        }
        // Knee wall and open palisade: the city shows over and through it from a coach window.
        g.mat('rustic', '#8a8272', { seed: 5 }).box(top - 0.2, cut ? -0.5 : y0 - 0.2, -e, top + 0.2, 0.75, e, 3, { front: false, back: false });
        g.mat('plain', '#9a9384').box(top - 0.26, 0.75, -e, top + 0.26, 0.86, e, 3, { front: false, back: false });
        g = near; g.mat('metal', '#3f5a4c'); for (let u = -e; u < e; u += 0.75) g.box(top - 0.025, 0.86, u, top + 0.025, 1.95, u + 0.05, 2, { back: false }); g.box(top - 0.03, 1.7, -e, top + 0.03, 1.76, e, 2, { front: false, back: false }); g = far;
        g.mat('concrete', '#8f897b').box(x - sd * 0.75 - 0.22, y0 - 0.1, -e, x - sd * 0.75 + 0.22, y0 + 0.16, e, 1.5, { front: false, back: false });
        if (Math.round(s / st) % 13 === 6) { const q = x - sd * 1.0; g.mat('metal', '#5b6064').box(q - 0.07, y0, -0.07, q + 0.07, y0 + 4.6, 0.07, 2); g.mat('plain', '#18191a').box(q - 0.2, y0 + 3.6, -0.14, q + 0.2, y0 + 4.7, 0.14, 2); g.mat('panel', sd > 0 ? '#20ff70' : '#ff3018', { lit: 1 }).cbox(q, y0 + (sd > 0 ? 3.8 : 4.3), 0, 0.2, 0.2, 0.32, 1); }
        colliders.addBox(tx, tz, 0.25, e, h, { y0: -7, y1: 1.95, tag: 'railwall' });
      }
      // Overhead line: portal every 42 m, contact and messenger wires.
      const W = r.half - 0.6;
      if (Math.round(s / st) % 5 === 3 && !bridged) { // never up through a road
        g.mat('metal', '#6d6f70');
        for (const x of [-W, W]) g.box(x - 0.16, y0, -0.16, x + 0.16, y0 + 7.4, 0.16, 2);
        g.box(-W, y0 + 6.9, -0.14, W, y0 + 7.35, 0.14, 1.2, { bottom: true });
        for (let k = 0; k < r.tracks; k++) g.box(off(k) - 0.05, y0 + 5.7, -0.05, off(k) + 0.05, y0 + 6.9, 0.05, 2);
      }
      g = near; for (let k = 0; k < r.tracks; k++) for (const dy of onDeck(r, s) || bridged ? [5.65] : [5.65, 6.7]) { g.mat('plain', '#26221f'); const o = off(k), t = 0.018; g.quad([o - t, y0 + dy, e], [o + t, y0 + dy, e], [o + t, y1 + dy, -e], [o - t, y1 + dy, -e]); g.quad([o, y0 + dy - t, e], [o, y1 + dy - t, -e], [o, y1 + dy + t, -e], [o, y0 + dy + t, e]); g.quad([o, y1 + dy - t, -e], [o, y0 + dy - t, e], [o, y0 + dy + t, e], [o, y1 + dy + t, -e]); }
      g = far;
      // Side platforms against the boundary walls, under sheet roofs on brackets.
      if (r.platform && !cut && s < r.platform.to) for (const sd of [-1, 1]) {
        const xa = sd * (off(r.tracks - 1) + 1.32), xb = sd * (r.half - 0.28), x0 = Math.min(xa, xb), x1 = Math.max(xa, xb), T = y0 + 0.92; if (x1 - x0 < 0.9) continue;
        if (s < 12) { if (s < 6) { g.mat('concrete', '#a29b8c').quad([x0, y0, e], [x1, y0, e], [x1, T, -e], [x0, T, -e], 0, 0, 1, 2); g.wall(x0, -e, x0, e, y0 - 0.1, y0 + 0.05); } else g.mat('concrete', '#a29b8c').box(x0, y0, -e, x1, T, e, 2.4, { front: false, back: false }); continue; }
        g.mat('concrete', '#a29b8c').box(x0, y0, -e, x1, T, e, 2.4, { front: false, back: false }); g.mat('plain', '#c9a227'); if (sd > 0) g.floor(x0, -e, x0 + 0.2, e, T + 0.005); else g.floor(x1 - 0.2, -e, x1, e, T + 0.005);
        if (r.id === 'western') { const o = sd * (r.half - 0.2), q = sd * (off(r.tracks - 1) + 0.9), a = Math.min(o, q), b = Math.max(o, q), ya = o < q ? 4.5 : 4.0, yb = o < q ? 4.0 : 4.5; g.mat('container', '#7f8d92').quad([a, y0 + ya, e], [b, y0 + yb, e], [b, y0 + yb, -e], [a, y0 + ya, -e], 0, 0, 1.5, 1.5); g.quad([b, y0 + yb - 0.04, e], [a, y0 + ya - 0.04, e], [a, y0 + ya - 0.04, -e], [b, y0 + yb - 0.04, -e], 0, 0, 1.5, 1.5); if (Math.round(s / st) % 2) { g.mat('metal', '#4f5a60').box(o - 0.1, T, -0.1, o + 0.1, y0 + 4.5, 0.1, 2); } }
        if (Math.round(s / st) % 4 === 1) { const bx = sd * (r.half - 0.62); g.mat('smooth', '#2f5a4a').box(bx - 0.22, T + 0.4, -0.9, bx + 0.22, T + 0.46, 0.9, 2, { bottom: true }); g.mat('plain', '#4a4a48').box(bx - 0.18, T, -0.75, bx + 0.18, T + 0.4, -0.65, 2).box(bx - 0.18, T, 0.65, bx + 0.18, T + 0.4, 0.75, 2); }
        if (r.id === 'western' && Math.round(s / st) % 6 === 2) out.landmarkSigns0.push({ key: 'CHURCHGATE', x: mx + Math.cos(h) * sd * (r.half - 0.42), y: T + 2.0, z: mz + Math.sin(h) * sd * (r.half - 0.42), heading: h - sd * Math.PI / 2, w: 3.6, h: 0.62 });
      }
      // Platforms between pairs of tracks, with steel-and-sheet canopies.
      if (r.platform && s < 6 && !cut) for (let k = 0; k < r.tracks - 1; k += 2) { const c = (off(k) + off(k + 1)) / 2, w = r.gauge / 2 - 1.32; g.mat('concrete', '#a29b8c').quad([c - w, y0, e], [c + w, y0, e], [c + w, y0 + 0.92, -e], [c - w, y0 + 0.92, -e], 0, 0, 1, 2); g.tri([c - w, y0, -e], [c - w, y0, e], [c - w, y0 + 0.92, -e]); g.tri([c + w, y0, e], [c + w, y0, -e], [c + w, y0 + 0.92, -e]); }
      if (r.platform && s >= r.platform.from + 6 && s < r.platform.to && !cut) {
        for (let k = 0; k < r.tracks - 1; k += 2) {
          const c = (off(k) + off(k + 1)) / 2, w = r.gauge / 2 - 1.32;
          g.mat('concrete', '#a29b8c').box(c - w, y0, -e, c + w, y0 + 0.92, e, 3, { front: false, back: false });
          g.mat('plain', '#c9a227').floor(c - w, -e, c - w + 0.2, e, y0 + 0.925); g.floor(c + w - 0.2, -e, c + w, e, y0 + 0.925);
          if (r.id === 'western' || s > 90) {
            if (Math.round(s / st) % 2 === 0) { g.mat('metal', '#5f6a70'); g.box(c - 0.12, y0 + 0.9, -0.12, c + 0.12, y0 + 4.6, 0.12, 2); }
            g.mat('metal', '#8e9598'); g.quad([c - 2.1, y0 + 5.0, -e], [c - 2.1, y0 + 5.0, e], [c, y0 + 4.6, e], [c, y0 + 4.6, -e]); g.quad([c, y0 + 4.6, -e], [c, y0 + 4.6, e], [c + 2.1, y0 + 5.0, e], [c + 2.1, y0 + 5.0, -e]);
            g.quad([c, y0 + 4.58, e], [c - 2.1, y0 + 4.98, e], [c - 2.1, y0 + 4.98, -e], [c, y0 + 4.58, -e]); g.quad([c + 2.1, y0 + 4.98, e], [c, y0 + 4.58, e], [c, y0 + 4.58, -e], [c + 2.1, y0 + 4.98, -e]);
            g.mat('panel', '#e8f2ff', { lit: 1 }).box(c - 0.08, y0 + 4.44, -1.0, c + 0.08, y0 + 4.52, 1.0, 1, { top: false, bottom: true });
          }
        }
      }
    }
    buildHalts(G, chunkGeo, out, r);
    // The roads that cross the cutting: a slab under the carriageway, an edge beam and a railing either side.
    // The railing stops a car; somebody on foot can jump it and drop on to the tracks.
    for (const road of G.world.roadnet.roads) {
      if (road.bridge !== r.id) continue;
      for (let i = 0; i < road.pts.length - 1; i++) {
        const A = road.pts[i], B = road.pts[i + 1], L = Math.hypot(B.x - A.x, B.z - A.z), n = Math.max(1, Math.round(L / 2.4)), h = Math.atan2(B.x - A.x, -(B.z - A.z)), e = L / n / 2 + 0.02;
        for (let j = 0; j < n; j++) {
          const t = (j + 0.5) / n, x = A.x + (B.x - A.x) * t, z = A.z + (B.z - A.z) * t, lo = -road.half - road.footL, hi = road.half + road.footR, open = (o) => { const q = F.railAt(x + Math.cos(h) * o, z + Math.sin(h) * o); return q && q.rail.id === r.id && q.y < -0.3 && q.d < q.half + 0.6; };
          const g = chunkGeo(x, z), near = nearGeo(x, z); if (!open(lo) && !open(0) && !open(hi)) continue;
          g.at(x, 0, z, h).flood(0).mat('concrete', '#8d877b').box(lo, -0.19, -e, hi, -0.06, e, 3, { top: false, bottom: true, front: false, back: false });
          for (const [o, sd] of [[lo, -1], [hi, 1]]) {
            if (!open(o)) continue; const a = o - sd * 0.16;
            g.mat('concrete', '#a39c8d').box(a - 0.16, -0.6, -e, a + 0.16, 0.36, e, 3, { front: false, back: false, bottom: true }); near.at(x, 0, z, h).flood(0).mat('metal', '#2f6a78');
            near.box(a - 0.04, 1.02, -e, a + 0.04, 1.1, e, 2, { front: false, back: false, bottom: true }).box(a - 0.03, 0.68, -e, a + 0.03, 0.73, e, 2, { front: false, back: false, bottom: true }); for (const u of [-e / 2, e / 2]) near.box(a - 0.04, 0.36, u - 0.04, a + 0.04, 1.04, u + 0.04, 2, { top: false });
            colliders.addBox(x + Math.cos(h) * a, z + Math.sin(h) * a, 0.16, e, h, { y0: -0.5, y1: 1.1, tag: 'bridgerail', low: true });
          }
        }
      }
    }
    if (r.id === 'central') { const p = at(r, 27), g = chunkGeo(p.x, p.z).at(p.x, 0, p.z, p.h).flood(0.1, 1); for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const a = sd * (r.half - 0.3), b = sd * (r.half + 2 - i / 3); g.mat('concrete', i % 2 ? '#a8a192' : '#96907f').box(Math.min(a, b), 0, -7, Math.max(a, b), 0.2 + i * 0.17, 7, 2); } }
    // Platforms can be walked on: a 6 m ramp at the station end, then 0.92 m up.
    if (r.platform) out.platforms.push((x, z) => {
      const [ax, az] = r.pts[0], [bx, bz] = r.pts[1], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, s = (x - ax) * ux + (z - az) * uz; if (s < 0 || s > Math.min(r.platform.to, L)) return null;
      const o = (x - ax) * -uz + (z - az) * ux, w = r.gauge / 2 - 1.3, rise = 0.13 + 0.92 * Math.min(1, s / 6);
      if (Math.abs(o) > off(r.tracks - 1) + 1.32) return Math.abs(o) < r.half ? rise : r.id === 'central' && s > 20 && s < 34 && Math.abs(o) < r.half + 2 ? rise + (0.12 - rise) * ((Math.abs(o) - r.half) / 2) : null; // side steps up from the yard at CST
      for (let k = 0; k < r.tracks - 1; k += 2) if (Math.abs(o - (off(k) + off(k + 1)) / 2) < w) return rise;
      return null;
    });
  }
}

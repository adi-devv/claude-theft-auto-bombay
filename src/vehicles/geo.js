// Procedural geometry builder for vehicles. Collects triangles with per-vertex colour and
// material data, then computes creased normals and welds identical vertices.
//
// Vertex attributes produced:
//   color  vec3   base colour (linear)
//   aMat   vec4   paint mask (0..1), roughness, metalness, part id (PART)
//   aDoor  vec3   hinge x, hinge z, 1 if the vertex belongs to the hinged driver door
import * as THREE from '../../vendor/three/build/three.core.js'; // by path, for the worker has no import map; the page's 'three' is made of this same file

export const PART = {
  NONE: 0, HEAD: 1, TAIL: 2, IND_L: 3, IND_R: 4, REVERSE: 5, SIREN_A: 6, SIREN_B: 7, INTERIOR: 8,
  DRIVER: 9, PASSENGER: 10, BUMPER_F: 11, BUMPER_R: 12, CLOTH: 13, HANDLEBAR: 14,
};

const _c = new THREE.Color();
export const lin = (hex) => { _c.setHex(hex); return [_c.r, _c.g, _c.b]; };

// Material presets: [colour, paint, roughness, metalness, part]
export const M = {
  paint: { c: lin(0xffffff), p: 1, r: 0.32, m: 0.0 },
  black: { c: lin(0x0b0b0d), p: 0, r: 0.55, m: 0 },
  rubber: { c: lin(0x121212), p: 0, r: 0.95, m: 0 },
  trim: { c: lin(0x1b1c1f), p: 0, r: 0.6, m: 0.1 },
  interior: { c: lin(0x1d1a18), p: 0, r: 0.9, m: 0 },
  seat: { c: lin(0x4a3528), p: 0, r: 0.75, m: 0 },
  chrome: { c: lin(0xe4e6ea), p: 0, r: 0.09, m: 1 },
  steel: { c: lin(0x8c8f94), p: 0, r: 0.38, m: 0.9 },
  engine: { c: lin(0x4a4c50), p: 0, r: 0.45, m: 0.85 },
  head: { c: lin(0xc9ced4), p: 0, r: 0.1, m: 0.55, part: 1 },
  tail: { c: lin(0x8e0d10), p: 0, r: 0.2, m: 0, part: 2 },
  indL: { c: lin(0xc8690e), p: 0, r: 0.25, m: 0, part: 3 },
  indR: { c: lin(0xc8690e), p: 0, r: 0.25, m: 0, part: 4 },
  rev: { c: lin(0xc9ccd0), p: 0, r: 0.25, m: 0, part: 5 },
};
export const mat = (hex, r = 0.5, m = 0, p = 0, part = 0) => ({ c: lin(hex), p, r, m, part });
export const withPart = (mt, part) => ({ ...mt, part });

export const HALF = 0.5;
export class Builder {
  // lod = 1: the same calls give a coarse body (no small tubes, rings or trinkets) for distance and shadows.
  // lod = HALF: every panel, lamp and seat of the full body, with about half the segments in its round parts.
  constructor(lod = 0) {
    this.half = lod === HALF; this.lod = this.half ? 0 : lod; this.n = []; this.hide = null;
    this.p = []; this.c = []; this.m = []; this.d = [];
    this.warp = null;       // optional fn([x,y,z]) → [x,y,z] applied to every point
    this.door = null;       // [hx, hz] while building door parts
    this.mt = M.paint;
    this.xf = null;         // optional Matrix4
  }

  use(mt) { this.mt = mt; return this; }

  // A point may carry its own (already warped) normal in q[3..5].
  _v(q) {
    let x = q[0], y = q[1], z = q[2];
    if (this.xf) { const e = this.xf.elements; const X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14]; x = X; y = Y; z = Z; }
    if (this.warp) { const w = this.warp(x, y, z); x = w[0]; y = w[1]; z = w[2]; }
    this.p.push(x, y, z);
    if (q.length > 3) this.n.push(q[3], q[4], q[5]); else this.n.push(9, 0, 0);
    const t = this.mt;
    this.c.push(t.c[0], t.c[1], t.c[2]);
    this.m.push(t.p || 0, t.r, t.m, t.part || 0);
    if (this.door) this.d.push(this.door[0], this.door[1], 1); else this.d.push(0, 0, 0);
  }

  tri(a, b, c) { if (this.hide?.(this.mt)) return this; this._v(a); this._v(b); this._v(c); return this; }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); return this; }

  // rows of points; faces between consecutive rows. `pick(i,j)` may return a material or null to skip.
  grid(rows, { wrap = false, pick = null } = {}) {
    for (let i = 0; i < rows.length - 1; i++) {
      const A = rows[i], B = rows[i + 1], n = A.length;
      for (let j = 0; j < (wrap ? n : n - 1); j++) {
        const k = (j + 1) % n;
        if (pick) { const mt = pick(i, j); if (!mt) continue; if (mt !== true) this.mt = mt; }
        this.quad(A[j], A[k], B[k], B[j]);
      }
    }
    return this;
  }

  // Box, optionally subdivided (so that the body warp bends it) and rotated.
  box(cx, cy, cz, sx, sy, sz, { nx = 1, ny = 1, nz = 1, rx = 0, ry = 0, rz = 0, taperTop = 1, taperFront = 1 } = {}) {
    if (this.lod) { if (Math.max(sx, sy, sz) < 0.09 || Math.min(sx, sy, sz) < 0.012 && Math.max(sx, sy, sz) < 0.5) return this; nx = Math.ceil(nx / 3); ny = 1; nz = Math.ceil(nz / 3); }
    if (this.half) { nx = Math.ceil(nx / 2); ny = Math.ceil(ny / 2); nz = Math.ceil(nz / 2); }
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const rot = rx || ry || rz ? new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)) : null;
    const v = new THREE.Vector3();
    const pt = (u, w, t) => { // u,w,t in -1..1
      const k = 1 - (1 - taperTop) * (w + 1) / 2, f = 1 - (1 - taperFront) * (1 - t) / 2;
      v.set(u * hx * k * f, w * hy, t * hz * k);
      if (rot) v.applyMatrix4(rot);
      return [cx + v.x, cy + v.y, cz + v.z];
    };
    const face = (f, a, b) => {
      for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
        const u0 = -1 + (2 * i) / a, u1 = -1 + (2 * (i + 1)) / a, w0 = -1 + (2 * j) / b, w1 = -1 + (2 * (j + 1)) / b;
        this.quad(f(u0, w0), f(u1, w0), f(u1, w1), f(u0, w1));
      }
    };
    face((a, b) => pt(-a, b, -1), nx, ny); // front (−Z)
    face((a, b) => pt(a, b, 1), nx, ny);
    face((a, b) => pt(1, b, -a), nz, ny);
    face((a, b) => pt(-1, b, a), nz, ny);
    face((a, b) => pt(a, 1, -b), nx, nz);
    face((a, b) => pt(a, -1, b), nx, nz);
    return this;
  }

  // Superellipse loft along any path. sections: [{ x,y,z, w, h, e (exponent), nx,ny,nz? }] cross-section in XY plane by
  // default (path along Z), or in XZ when `axis:'y'`.
  loft(sections, { seg = 14, axis = 'z', cap = true, pick = null } = {}) {
    if (this.lod) { if (Math.max(...sections.map((q) => Math.max(q.w, q.h))) < 0.05) return this; seg = Math.max(6, Math.ceil(seg * 0.5)); } else if (this.half) seg = Math.max(6, Math.ceil(seg * 0.55));
    const rows = sections.map((s) => {
      const row = [];
      const e = 2 / (s.e || 2);
      for (let i = 0; i < seg; i++) {
        const a = (i / seg) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        const u = Math.sign(ca) * Math.abs(ca) ** e * s.w, v = Math.sign(sa) * Math.abs(sa) ** e * s.h;
        if (axis === 'z') row.push([s.x + u, s.y + v, s.z + (s.shear || 0) * v]);
        else row.push([s.x + u, s.y + (s.shear || 0) * v, s.z + v]);
      }
      return row;
    });
    this.grid(rows, { wrap: true, pick });
    if (cap) for (const [ri, s] of [[0, sections[0]], [rows.length - 1, sections[sections.length - 1]]]) {
      const r = rows[ri], c = [s.x, s.y, s.z];
      for (let i = 0; i < seg; i++) this.tri(c, r[i], r[(i + 1) % seg]);
    }
    return this;
  }

  // Tube through points.
  tube(points, r, seg = 6, cap = true) {
    if (this.lod) { if ((Array.isArray(r) ? Math.max(...r) : r) < 0.024) return this; seg = 4; cap = false; } else if (this.half) { seg = Math.max(3, Math.ceil(seg / 2)); cap = false; }
    const P = points.map((q) => new THREE.Vector3(...q));
    const rows = [];
    const up = new THREE.Vector3(0, 1, 0), t = new THREE.Vector3(), n = new THREE.Vector3(), b = new THREE.Vector3();
    for (let i = 0; i < P.length; i++) {
      t.copy(P[Math.min(i + 1, P.length - 1)]).sub(P[Math.max(i - 1, 0)]).normalize();
      if (i === 0 || Math.abs(t.dot(n)) > 0.95) { n.copy(Math.abs(t.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).cross(t).normalize(); }
      else n.addScaledVector(t, -n.dot(t)).normalize();
      b.copy(t).cross(n);
      const rr = Array.isArray(r) ? r[i] : r, row = [];
      for (let k = 0; k < seg; k++) { const a = (k / seg) * Math.PI * 2, x = Math.cos(a) * rr, y = Math.sin(a) * rr; row.push([P[i].x + n.x * x + b.x * y, P[i].y + n.y * x + b.y * y, P[i].z + n.z * x + b.z * y]); }
      rows.push(row);
    }
    this.grid(rows, { wrap: true });
    if (cap) for (const [row, q] of [[rows[0], points[0]], [rows[rows.length - 1], points[points.length - 1]]]) for (let k = 0; k < seg; k++) this.tri(q, row[k], row[(k + 1) % seg]);
    return this;
  }

  sphere(cx, cy, cz, rx, ry = rx, rz = rx, a = 10, b = 7, v0 = 0, v1 = 1) {
    if (this.lod) { if (Math.max(rx, ry, rz) < 0.06) return this; a = 6; b = 4; } else if (this.half) { a = Math.max(5, Math.ceil(a * 0.55)); b = Math.max(3, Math.ceil(b * 0.55)); }
    const rows = [];
    for (let i = 0; i <= b; i++) {
      const v = (v0 + (v1 - v0) * (i / b)) * Math.PI, row = [];
      for (let j = 0; j < a; j++) { const u = (j / a) * Math.PI * 2; row.push([cx + Math.sin(v) * Math.cos(u) * rx, cy + Math.cos(v) * ry, cz + Math.sin(v) * Math.sin(u) * rz]); }
      rows.push(row);
    }
    return this.grid(rows, { wrap: true });
  }

  // Disc / dome facing −Z (dir = −1) or +Z (dir = 1): round lamps, badges.
  lampDisc(x, y, z, r, bulge, dir = -1, seg = 14) {
    if (this.lod) { seg = 7; if (r < 0.05) return this; } else if (this.half) seg = Math.max(8, Math.ceil(seg * 0.6));
    const c = [x, y, z + dir * bulge], ring = (k, d) => Array.from({ length: seg }, (_, i) => { const a = (i / seg) * Math.PI * 2; return [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k, z + dir * d]; });
    const r1 = ring(0.6, bulge * 0.75), r2 = ring(1, 0);
    for (let i = 0; i < seg; i++) this.tri(c, r1[i], r1[(i + 1) % seg]);
    return this.grid([r1, r2], { wrap: true });
  }

  // Torus-like ring in the XY plane.
  ring(x, y, z, r, t, seg = 16, k = 6) {
    if (this.lod) return this;
    if (this.half) { seg = Math.max(8, Math.ceil(seg * 0.6)); k = 3; }
    const rows = [];
    for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2, row = []; for (let j = 0; j < k; j++) { const b = (j / k) * Math.PI * 2, rr = r + Math.cos(b) * t; row.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr, z + Math.sin(b) * t]); } rows.push(row); }
    return this.grid(rows, { wrap: true });
  }

  // Adds everything another builder holds (its glass, say) as one opaque material.
  absorb(o, mt) { for (let i = 0; i < o.p.length / 3; i++) { this.p.push(o.p[i * 3], o.p[i * 3 + 1], o.p[i * 3 + 2]); this.n.push(o.n[i * 3], o.n[i * 3 + 1], o.n[i * 3 + 2]); this.c.push(...mt.c); this.m.push(mt.p, mt.r, mt.m, mt.part); this.d.push(o.d[i * 3], o.d[i * 3 + 1], o.d[i * 3 + 2]); } return this; }

  mirrorX(fn) { fn(1); fn(-1); return this; }

  build(creaseDeg = 36) {
    const n = this.p.length / 3, P = this.p, cosC = Math.cos((creaseDeg * Math.PI) / 180);
    const nF = n / 3, fn = new Float32Array(nF * 3), fa = new Float32Array(nF);
    for (let f = 0; f < nF; f++) {
      const i = f * 9;
      const ax = P[i + 3] - P[i], ay = P[i + 4] - P[i + 1], az = P[i + 5] - P[i + 2], bx = P[i + 6] - P[i], by = P[i + 7] - P[i + 1], bz = P[i + 8] - P[i + 2];
      let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx;
      const l = Math.hypot(x, y, z); fa[f] = l;
      if (l > 1e-10) { x /= l; y /= l; z /= l; }
      fn[f * 3] = x; fn[f * 3 + 1] = y; fn[f * 3 + 2] = z;
    }
    // Point ids by quantised position, then faces around each point (a hash table in typed arrays: this runs for every model at start-up).
    let size = 1024; while (size < n * 2) size *= 2;
    const mask = size - 1, head = new Int32Array(size).fill(-1), next = new Int32Array(n), pid = new Int32Array(n), K = new Int32Array(n * 3), deg = new Int32Array(n + 1);
    let np = 0;
    for (let i = 0; i < n; i++) {
      const x = Math.round(P[i * 3] * 2000), y = Math.round(P[i * 3 + 1] * 2000), z = Math.round(P[i * 3 + 2] * 2000);
      const h = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & mask;
      let id = head[h]; while (id >= 0 && (K[id * 3] !== x || K[id * 3 + 1] !== y || K[id * 3 + 2] !== z)) id = next[id];
      if (id < 0) { id = np++; K[id * 3] = x; K[id * 3 + 1] = y; K[id * 3 + 2] = z; next[id] = head[h]; head[h] = id; }
      pid[i] = id; if (fa[(i / 3) | 0] >= 1e-10) deg[id + 1]++;
    }
    for (let i = 0; i < np; i++) deg[i + 1] += deg[i];
    const fill = deg.slice(), at = new Int32Array(n);
    for (let i = 0; i < n; i++) { const f = (i / 3) | 0; if (fa[f] >= 1e-10) at[fill[pid[i]]++] = f; }
    const C = this.c, MM = this.m, D = this.d, N = this.n, looks = new Map(), look = new Int32Array(n);
    for (let i = 0; i < n; i++) { if (i && MM[i * 4 + 1] === MM[i * 4 - 3] && C[i * 3] === C[i * 3 - 3] && C[i * 3 + 1] === C[i * 3 - 2] && C[i * 3 + 2] === C[i * 3 - 1] && MM[i * 4] === MM[i * 4 - 4] && MM[i * 4 + 2] === MM[i * 4 - 2] && MM[i * 4 + 3] === MM[i * 4 - 1] && D[i * 3 + 2] === D[i * 3 - 1]) { look[i] = look[i - 1]; continue; } const k = `${C[i * 3]},${C[i * 3 + 1]},${C[i * 3 + 2]},${MM[i * 4]},${MM[i * 4 + 1]},${MM[i * 4 + 2]},${MM[i * 4 + 3]},${D[i * 3 + 2]}`; let q = looks.get(k); if (q === undefined) looks.set(k, (q = looks.size)); look[i] = q; }
    const pos = [], nor = [], col = [], ma = [], dr = [], index = [], W = new Int32Array(n * 2);
    head.fill(-1); let nw = 0;
    for (let f = 0; f < nF; f++) {
      if (fa[f] < 1e-10) continue;
      const fx = fn[f * 3], fy = fn[f * 3 + 1], fz = fn[f * 3 + 2];
      for (let q = 0; q < 3; q++) {
        const i = f * 3 + q;
        let x = 0, y = 0, z = 0;
        if (N[i * 3] < 8) { x = N[i * 3]; y = N[i * 3 + 1]; z = N[i * 3 + 2]; if (x * fx + y * fy + z * fz < 0) { x = -x; y = -y; z = -z; } }
        else for (let e = deg[pid[i]], e1 = deg[pid[i] + 1]; e < e1; e++) {
          const g = at[e], gx = fn[g * 3], gy = fn[g * 3 + 1], gz = fn[g * 3 + 2];
          let d = gx * fx + gy * fy + gz * fz, s = 1;
          if (d < -cosC) { d = -d; s = -1; } // tolerate mixed winding between patches
          if (d >= cosC) { const w = fa[g] * s; x += gx * w; y += gy * w; z += gz * w; }
        }
        const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
        const nk = ((Math.round(x * 50) + 50) * 101 + Math.round(y * 50) + 50) * 101 + Math.round(z * 50) + 50, pk = pid[i] * 512 + look[i], h = (Math.imul(nk, 73856093) ^ Math.imul(pk, 19349663)) & mask;
        let id = head[h]; while (id >= 0 && (W[id * 2] !== nk || W[id * 2 + 1] !== pk)) id = next[id];
        if (id < 0) {
          id = nw++; W[id * 2] = nk; W[id * 2 + 1] = pk; next[id] = head[h]; head[h] = id;
          pos.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); nor.push(x, y, z);
          col.push(C[i * 3], C[i * 3 + 1], C[i * 3 + 2]);
          ma.push(MM[i * 4], MM[i * 4 + 1], MM[i * 4 + 2], MM[i * 4 + 3]);
          dr.push(D[i * 3], D[i * 3 + 1], D[i * 3 + 2]);
        }
        index.push(id);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute('aMat', new THREE.Float32BufferAttribute(ma, 4));
    g.setAttribute('aDoor', new THREE.Float32BufferAttribute(dr, 3));
    g.setIndex(index);
    g.computeBoundingSphere();
    return g;
  }
}

// Piecewise smooth interpolation through key points [[z, v], ...] (monotone cubic-ish).
export function curve(keys) {
  const n = keys.length, M0 = [], M1 = []; // tangents at both ends of every span, worked out once
  const m = (a, b, c) => { if (!a || !c) return !a ? (c[1] - b[1]) / (c[0] - b[0]) : (b[1] - a[1]) / (b[0] - a[0]); const s0 = (b[1] - a[1]) / (b[0] - a[0]), s1 = (c[1] - b[1]) / (c[0] - b[0]); return s0 * s1 <= 0 ? 0 : (2 * s0 * s1) / (s0 + s1); };
  for (let i = 1; i < n; i++) { const h = keys[i][0] - keys[i - 1][0]; M0[i] = m(keys[i - 2], keys[i - 1], keys[i]) * h; M1[i] = m(keys[i - 1], keys[i], keys[i + 1]) * h; }
  return (z) => {
    if (z <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < n; i++) {
      if (z <= keys[i][0]) {
        const z0 = keys[i - 1][0], v0 = keys[i - 1][1], z1 = keys[i][0], v1 = keys[i][1], t = (z - z0) / (z1 - z0), t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * v0 + (t3 - 2 * t2 + t) * M0[i] + (-2 * t3 + 3 * t2) * v1 + (t3 - t2) * M1[i];
      }
    }
    return keys[n - 1][1];
  };
}
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

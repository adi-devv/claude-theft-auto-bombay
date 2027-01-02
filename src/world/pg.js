import * as THREE from 'three';

// ---------- little coloured-mesh builder: colour + (roughness, metal, emissive, street-lit) ----------
export class PG {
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

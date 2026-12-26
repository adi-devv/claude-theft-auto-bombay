// Small helpers shared by the LIFE systems: angles, a merged vertex-coloured geometry
// builder, and "who did it" checks. Owner: LIFE.
import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
export const wrap = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
export const approach = (v, t, d) => (v < t ? Math.min(t, v + d) : Math.max(t, v - d));
export const turnTo = (h, t, d) => wrap(h + clamp(wrap(t - h), -d, d));
export const headingTo = (dx, dz) => Math.atan2(dx, -dz);
export const dist2 = (ax, az, bx, bz) => (ax - bx) * (ax - bx) + (az - bz) * (az - bz);

// Did the player do this? `by` may be 'player', G.player, the player's vehicle or character.
export function isPlayer(G, by) {
  if (!by) return false;
  return by === 'player' || by === G.player || by.isPlayer === true || by.driver === 'player'
    || (!!G.player.vehicle && by === G.player.vehicle) || (!!G.player.character && by === G.player.character);
}

export function num(v, d) { return typeof v === 'number' && isFinite(v) ? v : d; }

// Merged geometry with vertex colours. `part` lets the crowd shader swing limbs and `tint`
// chooses which per-instance colour multiplies the vertex.
export class GeoBuilder {
  constructor() { this.p = []; this.n = []; this.c = []; this.part = []; this.tint = []; }

  quad(a, b, c, d, col, part = 0, tint = 0) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (Math.abs(nx) + Math.abs(ny) + Math.abs(nz) < 1e-9) {
      const wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
      nx = uy * wz - uz * wy; ny = uz * wx - ux * wz; nz = ux * wy - uy * wx;
    }
    const l = Math.hypot(nx, ny, nz) || 1;
    for (const q of [a, b, c, a, c, d]) {
      this.p.push(q[0], q[1], q[2]);
      this.n.push(nx / l, ny / l, nz / l);
      this.c.push(col[0], col[1], col[2]);
      this.part.push(part); this.tint.push(tint);
    }
  }

  // Box centred at (x, y, z). `tx`,`tz` scale the top face, `sz` shifts it along z (cabins, bonnets).
  box(w, h, d, x, y, z, hex, { tx = 1, tz = 1, sz = 0, part = 0, tint = 0, noBottom = false } = {}) {
    const col = new THREE.Color(hex).toArray();
    const X = w / 2, Y = h / 2, Z = d / 2;
    const b = [[-X, -Y, -Z], [X, -Y, -Z], [X, -Y, Z], [-X, -Y, Z]].map(([a, e, c]) => [a + x, e + y, c + z]);
    const t = [[-X * tx, Y, -Z * tz + sz], [X * tx, Y, -Z * tz + sz], [X * tx, Y, Z * tz + sz], [-X * tx, Y, Z * tz + sz]].map(([a, e, c]) => [a + x, e + y, c + z]);
    this.quad(t[3], t[2], t[1], t[0], col, part, tint);
    if (!noBottom) this.quad(b[0], b[1], b[2], b[3], col, part, tint);
    this.quad(b[1], b[0], t[0], t[1], col, part, tint); // front (−z)
    this.quad(b[3], b[2], t[2], t[3], col, part, tint); // back
    this.quad(b[2], b[1], t[1], t[2], col, part, tint); // right
    this.quad(b[0], b[3], t[3], t[0], col, part, tint); // left
    return this;
  }

  // Cylinder along x (wheels) or y (posts, heads).
  cyl(r, len, x, y, z, hex, { axis = 'x', seg = 10, r2 = r, part = 0, tint = 0 } = {}) {
    const col = new THREE.Color(hex).toArray();
    const at = (i, end) => {
      const a = (i / seg) * TAU, rr = end > 0 ? r2 : r, c = Math.cos(a) * rr, s = Math.sin(a) * rr, e = (end * len) / 2;
      return axis === 'x' ? [x + e, y + c, z + s] : axis === 'y' ? [x + s, y + e, z + c] : [x + c, y + s, z + e];
    };
    const c0 = axis === 'x' ? [x - len / 2, y, z] : axis === 'y' ? [x, y - len / 2, z] : [x, y, z - len / 2];
    const c1 = axis === 'x' ? [x + len / 2, y, z] : axis === 'y' ? [x, y + len / 2, z] : [x, y, z + len / 2];
    for (let i = 0; i < seg; i++) {
      this.quad(at(i, -1), at(i + 1, -1), at(i + 1, 1), at(i, 1), col, part, tint);
      this.quad(c1, at(i, 1), at(i + 1, 1), c1, col, part, tint);
      this.quad(c0, at(i + 1, -1), at(i, -1), c0, col, part, tint);
    }
    return this;
  }

  tri(a, b, c, hex, part = 0, tint = 0) {
    this.quad(a, b, c, c, new THREE.Color(hex).toArray(), part, tint);
    return this;
  }

  build(extra = false) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    if (extra) {
      g.setAttribute('aPart', new THREE.Float32BufferAttribute(this.part, 1));
      g.setAttribute('aTint', new THREE.Float32BufferAttribute(this.tint, 1));
    }
    return g;
  }
}

// An InstancedMesh wrapper written by hand: position + heading (+ pitch/roll) per instance.
export class Instances {
  constructor(scene, geo, mat, cap, { colors = false, shadow = false } = {}) {
    this.mesh = new THREE.InstancedMesh(geo, mat, cap);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = shadow;
    this.mesh.receiveShadow = false;
    this.mesh.count = 0;
    this.mesh.visible = false;
    this.cap = cap; this.n = 0;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (colors) {
      this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
      this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    }
    scene.add(this.mesh);
  }
  begin() { this.n = 0; }
  // Rotation order: heading, then pitch (nose up +), then roll (right side down +).
  add(x, y, z, heading, sx = 1, sy = 1, sz = 1, pitch = 0, roll = 0) {
    if (this.n >= this.cap) return -1;
    const a = this.mesh.instanceMatrix.array, o = this.n * 16;
    const ch = Math.cos(heading), sh = Math.sin(heading);
    if (pitch === 0 && roll === 0) {
      a[o] = ch * sx; a[o + 1] = 0; a[o + 2] = sh * sx; a[o + 3] = 0;
      a[o + 4] = 0; a[o + 5] = sy; a[o + 6] = 0; a[o + 7] = 0;
      a[o + 8] = -sh * sz; a[o + 9] = 0; a[o + 10] = ch * sz; a[o + 11] = 0;
    } else {
      const cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
      // Basis vectors: right R, up U, back B in world space for a model facing −z.
      const fx = sh * cp, fy = sp, fz = -ch * cp;
      const rx0 = ch, rz0 = sh;
      const ux0 = -sh * sp, uy0 = cp, uz0 = ch * sp;
      const rx = rx0 * cr - ux0 * sr, ry = -uy0 * sr, rz = rz0 * cr - uz0 * sr;
      const ux = ux0 * cr + rx0 * sr, uy = uy0 * cr, uz = uz0 * cr + rz0 * sr;
      a[o] = rx * sx; a[o + 1] = ry * sx; a[o + 2] = rz * sx; a[o + 3] = 0;
      a[o + 4] = ux * sy; a[o + 5] = uy * sy; a[o + 6] = uz * sy; a[o + 7] = 0;
      a[o + 8] = -fx * sz; a[o + 9] = -fy * sz; a[o + 10] = -fz * sz; a[o + 11] = 0;
    }
    a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1;
    return this.n++;
  }
  color(i, r, g, b) {
    const c = this.mesh.instanceColor.array;
    c[i * 3] = r; c[i * 3 + 1] = g; c[i * 3 + 2] = b;
  }
  end() {
    const m = this.mesh;
    m.count = this.n;
    m.visible = this.n > 0;
    if (!this.n) return;
    m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, this.n * 16);
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) { m.instanceColor.clearUpdateRanges(); m.instanceColor.addUpdateRange(0, this.n * 3); m.instanceColor.needsUpdate = true; }
  }
}

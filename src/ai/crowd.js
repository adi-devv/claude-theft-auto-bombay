// The instanced crowd: everyone who has no full character is drawn here in one call, with
// limbs swung in the vertex shader. Also the footpath graph that walkers follow. Owner: LIFE.
import * as THREE from 'three';
import { GeoBuilder, Instances, headingTo, wrap, TAU, clamp } from './util.js';

const SKIN = 0x8a5a3c, HAIR = 0x15110f, SHOE = 0x1c1815;

// Limb parts: 1/2 upper legs, 3/4 arms, 5 skirt, 6/7 lower legs. Tint: 1 top colour, 2 bottom colour.
function figure() {
  const b = new GeoBuilder();
  for (const s of [-1, 1]) {
    const i = s < 0 ? 0 : 1;
    b.box(0.15, 0.44, 0.17, s * 0.1, 0.64, 0, 0xffffff, { part: 1 + i, tint: 2 });
    b.box(0.12, 0.38, 0.14, s * 0.1, 0.24, 0, 0xffffff, { part: 6 + i, tint: 2, tx: 1.15, tz: 1.15 });
    b.box(0.12, 0.07, 0.25, s * 0.1, 0.04, -0.04, SHOE, { part: 6 + i });
    b.box(0.1, 0.3, 0.12, s * 0.25, 1.24, 0, 0xffffff, { part: 3 + i, tint: 1 });
    b.box(0.08, 0.3, 0.09, s * 0.25, 0.95, 0, SKIN, { part: 3 + i });
  }
  b.box(0.36, 0.56, 0.2, 0, 1.12, 0, 0xffffff, { tint: 1, tx: 1.12, tz: 1.05 });
  b.box(0.1, 0.08, 0.1, 0, 1.43, 0, SKIN);
  b.box(0.17, 0.23, 0.2, 0, 1.57, 0, SKIN, { tx: 0.95 });
  b.box(0.19, 0.12, 0.22, 0, 1.67, 0.015, HAIR, { tx: 0.8, tz: 0.8 });
  b.box(0.18, 0.16, 0.06, 0, 1.58, 0.1, HAIR);
  b.box(0.46, 0.8, 0.4, 0, 0.47, 0, 0xffffff, { part: 5, tint: 2, tx: 0.72, tz: 0.6 });
  return b.build(true);
}

export const POSE = { stand: 0, sit: 1, aim: 2, cower: 3, handsUp: 4, talk: 5 };

export class Crowd {
  constructor(G, cap) {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 });
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
attribute float aPart; attribute float aTint; attribute vec4 aAnim; attribute vec3 aCol2;
void limb(inout vec3 p, inout vec3 n) {
  float ph = aAnim.x, amp = aAnim.y, pose = aAnim.z, skirt = aAnim.w;
  float a = 0.0, py = 0.86;
  bool leg = aPart == 1.0 || aPart == 2.0 || aPart == 6.0 || aPart == 7.0, arm = aPart == 3.0 || aPart == 4.0;
  float sgn = (aPart == 1.0 || aPart == 6.0 || aPart == 4.0) ? 1.0 : -1.0;
  if (aPart == 5.0) { if (skirt < 0.5 || pose == 1.0) { p = vec3(0.0, 0.86, 0.0); return; } p.z += sin(ph) * amp * 0.12 * (0.86 - p.y); return; }
  if (leg) {
    a = sin(ph) * amp * sgn;
    if (pose == 1.0) { if (aPart > 5.0) { p.z -= 0.42; p.y += 0.42; return; } a = 1.5; }
    else if (pose == 3.0) { if (aPart > 5.0) { p.y += 0.02; p.z -= 0.05; return; } }
    else if (aPart > 5.0) { p.z += max(0.0, -sin(ph + 0.8) * sgn) * amp * 0.35 * (0.5 - p.y); }
  }
  if (arm) {
    py = 1.36; a = -sin(ph) * amp * 0.8 * sgn * -1.0;
    if (pose == 1.0) a = 0.7;
    if (pose == 2.0) a = 1.5;
    if (pose == 3.0) a = 2.4;
    if (pose == 4.0) a = 2.9;
    if (pose == 5.0 && aPart == 4.0) a = 0.9 + 0.4 * sin(ph);
  }
  if (a != 0.0) {
    float c = cos(a), s = sin(a), y = p.y - py, z = p.z;
    p.y = py + y * c - z * s; p.z = y * s + z * c;
    n = vec3(n.x, n.y * c - n.z * s, n.y * s + n.z * c);
  }
  if (pose == 3.0) { if (!leg) { p.y -= 0.42; p.z -= (p.y - 0.4) * 0.35; } else p.y = min(p.y, 0.55); }
}`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
vec3 limbPos = position; limb(limbPos, objectNormal);`)
        .replace('#include <begin_vertex>', 'vec3 transformed = limbPos;')
        .replace('#include <color_vertex>', `#include <color_vertex>
vColor.rgb = color.rgb * (aTint > 1.5 ? aCol2 : aTint > 0.5 ? instanceColor.rgb : vec3(1.0));`);
    };
    const geo = figure();
    this.set = new Instances(G.scene, geo, mat, cap, { colors: true });
    this.anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.col2 = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aAnim', this.anim);
    geo.setAttribute('aCol2', this.col2);
  }
  begin() { this.set.begin(); }
  add(x, y, z, heading, scale, look, phase, amp, pose, lie = 0) {
    const i = this.set.add(x, y + (lie ? 0.16 : 0), z, heading, scale, scale, scale, lie, 0);
    if (i < 0) return;
    const t = look.top, b = look.bottom, a = this.anim.array, c = this.col2.array;
    this.set.color(i, t[0], t[1], t[2]);
    a[i * 4] = phase; a[i * 4 + 1] = amp; a[i * 4 + 2] = pose; a[i * 4 + 3] = look.skirt;
    c[i * 3] = b[0]; c[i * 3 + 1] = b[1]; c[i * 3 + 2] = b[2];
  }
  end() { this.set.end(); if (this.set.n) { this.anim.needsUpdate = true; this.col2.needsUpdate = true; } }
}

const lin = (hex) => [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255].map((v) => Math.pow(v, 2.2));
const TOPS = [0xf2efe6, 0xdcd8cc, 0x9db7d6, 0x35507a, 0x8c1d28, 0xd98a2b, 0x2f6b4f, 0x6a4a86, 0xc9b27c, 0x40444c, 0xb84a6a, 0x1f8a94, 0xe6c040].map(lin);
const BOTTOMS = [0x23262e, 0x2b3a55, 0x4a4238, 0x1a1a1c, 0x6b6458, 0x37404a].map(lin);
const SAREE = [0xb3122e, 0xe08a1e, 0x1c7a5a, 0x8a2a7a, 0xd6447a, 0x2457a8, 0xe4b820, 0x0f7f8c].map(lin);
export const KHAKI = { top: lin(0xa88a55), bottom: lin(0x94773f), skirt: 0 };
export const ELITE = { top: lin(0x17191d), bottom: lin(0x1b1d22), skirt: 0 };
export const WHITES = { top: lin(0xf4f4ee), bottom: lin(0xeeeee6), skirt: 0 };
export function makeLook(r) {
  if (r.chance(0.26)) { const c = r.pick(SAREE); return { top: r.chance(0.6) ? c : r.pick(SAREE), bottom: c, skirt: 1, female: true }; }
  if (r.chance(0.2)) return { top: r.pick(SAREE), bottom: r.pick(BOTTOMS), skirt: 0, female: true };
  return { top: r.pick(TOPS), bottom: r.pick(BOTTOMS), skirt: 0, female: false };
}

// ---------- footpath graph ----------
// Edges: 'path' along one side of a road, 'corner' round a junction to the next road's
// footpath, 'cross' over the mouth of a road. A vertex is (road, side, end).
export function createFootpaths(G) {
  const net = G.world.roadnet, col = G.world.colliders;
  const CROSS_IN = 2.2; // zebra centre, metres from the junction edge
  const corners = new Map();
  const key = (road, side, end) => road.index * 4 + (side > 0 ? 2 : 0) + (end === 'b' ? 1 : 0);
  const width = (road, side) => (side < 0 ? road.footL : road.footR);
  const midOff = (road, side) => side * (road.half + width(road, side) * 0.5);
  const station = (road, end) => (end === 'a' ? road.sA + CROSS_IN : road.sB - CROSS_IN);
  const res = {};

  for (const n of net.nodes.values()) {
    const L = n.links, m = L.length;
    for (let i = 0; i < m; i++) {
      const p = L[i], q = L[(i + 1) % m]; // q is the next arm clockwise
      if (m < 2) continue;
      const ps = p.end === 'a' ? 1 : -1, qs = q.end === 'a' ? -1 : 1; // p's right side, q's left side, looking outward
      const A = net.offsetPoint(p.road, station(p.road, p.end), midOff(p.road, ps));
      const B = net.offsetPoint(q.road, station(q.road, q.end), midOff(q.road, qs));
      const ta = headingTo(A.x - n.x, A.z - n.z), tb = headingTo(B.x - n.x, B.z - n.z);
      const ra = Math.hypot(A.x - n.x, A.z - n.z), rb = Math.hypot(B.x - n.x, B.z - n.z);
      let sweep = wrap(tb - ta);
      if (sweep < -1.2) sweep += TAU;
      const steps = Math.max(1, Math.ceil(Math.abs(sweep) * n.radius / 3)), pts = [{ x: A.x, z: A.z }];
      for (let k = 1; k < steps; k++) {
        const t = k / steps, a = ta + sweep * t;
        const r = clamp(Math.min(ra, rb) * 0.98, n.radius + 1.7, n.radius + 2.6);
        const blend = Math.min(1, Math.min(t, 1 - t) * 4), rr = (ra + (rb - ra) * t) * (1 - blend) + r * blend;
        let x = n.x + Math.sin(a) * rr, z = n.z - Math.cos(a) * rr;
        col.resolveCircle(x, z, 0.45, 0.5, res);
        if (res.hit && Math.hypot(res.x - x, res.z - z) < 2.5) { x = res.x; z = res.z; }
        pts.push({ x, z });
      }
      pts.push({ x: B.x, z: B.z });
      const va = { road: p.road, side: ps, end: p.end }, vb = { road: q.road, side: qs, end: q.end };
      corners.set(key(p.road, ps, p.end), { pts, to: vb, node: n });
      corners.set(key(q.road, qs, q.end) + 100000, { pts: [...pts].reverse(), to: va, node: n });
    }
  }
  const cornerAt = (road, side, end) => corners.get(key(road, side, end)) || corners.get(key(road, side, end) + 100000) || null;
  return { cornerAt, width, midOff, station, net };
}

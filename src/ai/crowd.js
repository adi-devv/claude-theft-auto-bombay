// The instanced crowd: everyone who has no full character is drawn here in one call, with
// limbs swung in the vertex shader. The figure is the low-detail build of the same body the
// full characters use, in the same colours (player/looks.js), so the switch between the two is
// hard to see. Also the footpath graph that walkers follow.
import * as THREE from 'three';
import { Instances, headingTo, wrap, TAU, clamp } from './util.js';
import { outfitGeometry, B, SLOT } from '../player/body.js';
import { SKIN, HAIR, TOPS as TOP_HEX, BOTTOMS as BOTTOM_HEX, SAREE as SAREE_HEX, lin, traitsOf } from '../player/looks.js';

// Limbs: 1/2 legs (right, left), 3/4 arms (right, left), 5 hanging garment. aBend holds how far
// a vertex follows the upper joint and the lower one. Tint: 0 own colour, 1 top, 2 bottom,
// 3 skin, 4 hair, 5 garment trim. aWho: 0 everyone, 1 men, 2 women, 3 sari, 4 kurta, 5 not sari.
function figure() {
  const P = [], N = [], C = [], L = [], W = [], T = [], I = [];
  const add = (g, who, keep) => {
    const p = g.attributes.position, n = g.attributes.normal, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, slots = g.userData.slots, map = new Int32Array(p.count).fill(-1);
    const upper = { [B.thighR]: 1, [B.thighL]: 2, [B.armR]: 3, [B.armL]: 4 }, lower = { [B.shinR]: 1, [B.footR]: 1, [B.shinL]: 2, [B.footL]: 2, [B.foreR]: 3, [B.handR]: 3, [B.foreL]: 4, [B.handL]: 4 };
    const vert = (v) => {
      if (map[v] >= 0) return map[v];
      let w1 = 0, w2 = 0, limb = 0;
      for (let k = 0; k < 4; k++) { const w = sw.getComponent(v, k), j = si.getComponent(v, k); if (w < 1e-4) continue; if (upper[j]) { limb = upper[j]; w1 += w; } else if (lower[j]) { limb = lower[j]; w1 += w; w2 += w; } }
      const s = slots[v], own = s === SLOT.shoe ? lin(0x2a221d) : s === SLOT.sole ? lin(0x1a1614) : lin(0xe6e1d8);
      P.push(p.getX(v), p.getY(v), p.getZ(v)); N.push(n.getX(v), n.getY(v), n.getZ(v)); C.push(...own); L.push(limb, who); W.push(w1, w2);
      T.push(s === SLOT.top ? 1 : s === SLOT.bottom ? 2 : s === SLOT.skin ? 3 : s === SLOT.hair ? 4 : s === SLOT.accent ? 5 : 0);
      return (map[v] = P.length / 3 - 1);
    };
    const ix = g.index;
    for (let i = 0; i < ix.count; i += 3) { const q = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (!keep || keep(q.map((v) => ({ slot: slots[v], y: p.getY(v), z: p.getZ(v) })))) I.push(...q.map(vert)); }
  };
  const base = { sleeve: 'half', leg: 'trouser', hair: null, collar: 1 }, is = (q, ...n) => n.some((k) => q[0].slot === SLOT[k]);
  add(outfitGeometry(base, true), 0);
  add(outfitGeometry({ ...base, hair: 'short' }, true), 1, (q) => is(q, 'hair'));
  add(outfitGeometry({ ...base, female: 1, hair: 'long' }, true), 2, (q) => is(q, 'hair'));
  add(outfitGeometry({ ...base, sari: 1 }, true), 3, (q) => is(q, 'bottom', 'accent') && q.some((v) => v.y < 1.0));
  add(outfitGeometry({ ...base, kurta: 1 }, true), 4, (q) => is(q, 'top') && q.some((v) => v.y < 0.6 || (v.y < 0.8 && v.y > 0.58)));
  const g = new THREE.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k));
  F('position', P, 3); F('normal', N, 3); F('color', C, 3); F('aLimb', L, 2); F('aBend', W, 2); F('aTint', T, 1); g.setIndex(I);
  return g;
}

export const POSE = { stand: 0, sit: 1, aim: 2, cower: 3, handsUp: 4, talk: 5 };

export class Crowd {
  constructor(G, cap) {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, side: THREE.DoubleSide });
    mat.name = 'crowd';
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
attribute vec2 aLimb; attribute vec2 aBend; attribute float aTint; attribute vec4 aAnim; attribute vec3 aCol2; attribute vec3 aCol3; attribute vec3 aCol4;
void turn(inout vec3 p, inout vec3 n, float py, float pz, float a) { // +a swings a hanging limb forward (−z)
  float c = cos(a), s = sin(a), y = p.y - py, z = p.z - pz; p.y = py + y * c - z * s; p.z = pz + y * s + z * c; n = vec3(n.x, n.y * c - n.z * s, n.y * s + n.z * c);
}
void limb(inout vec3 p, inout vec3 n) {
  float ph = aAnim.x, amp = aAnim.y, pose = aAnim.z, who = aAnim.w, l = aLimb.x, g = aLimb.y; // who: bit 0 sari, 1 woman, 2 kurta
  bool sari = mod(who, 2.0) > 0.5, woman = mod(floor(who / 2.0), 2.0) > 0.5, kurta = who > 3.5, sit = pose == 1.0 || pose == 6.0;
  if ((g == 1.0 && woman) || (g == 2.0 && !woman) || (g == 3.0 && !sari) || (g == 4.0 && !kurta)) { p = vec3(0.0, 1.2, 0.0); return; }
  if (woman && p.y > 0.95 && p.y < 1.5) p.x *= 0.92;
  float up = 0.0, lo = 0.0, sgn = (l == 1.0 || l == 4.0) ? 1.0 : -1.0, st = sin(ph) * sgn, amt = min(amp, 1.0);
  if (l == 1.0 || l == 2.0) {
    if (g == 3.0 || g == 4.0) p.z -= 0.0;
    up = 0.05 * amt + amp * 0.85 * st; lo = 0.06 + amp * (0.15 + 1.25 * pow(max(0.0, cos(ph) * sgn), 1.5));
    if (pose == 1.0) { up = 1.45; lo = 1.4; } else if (pose == 6.0) { up = 1.35 + 0.1 * sgn; lo = 2.35; } else if (pose == 3.0) { up = 1.9; lo = 2.2; }
    turn(p, n, 0.5, -0.004, -lo * aBend.y); turn(p, n, 0.92, 0.0, up * aBend.x);
    if (pose == 6.0) p.x += 0.16 * -sgn * aBend.y + 0.12 * sgn * aBend.x;
  } else if (l > 2.5) {
    up = 0.03 + amp * 0.75 * st; lo = 0.2 + amp * 0.35 + 0.2 * amp * st;
    if (sit) { up = 0.42; lo = 0.85; } if (pose == 2.0) { up = 1.45; lo = 0.15; } if (pose == 3.0) { up = 2.3; lo = 1.8; } if (pose == 4.0) { up = 2.75; lo = 0.55; } if (pose == 5.0 && l == 3.0) { up = 0.5 + 0.2 * st; lo = 1.3 + 0.3 * st; }
    turn(p, n, 1.14, 0.015, lo * aBend.y); turn(p, n, 1.425, 0.01, up * aBend.x);
  }
  if (sit) p.y -= 0.08;
  if (pose == 3.0) { float b = 1.0 - aBend.x * step(l, 2.5) * step(0.5, l); p.y -= 0.42; p.z -= max(0.0, p.y - 0.5) * 0.55 * b; }
}`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
vec3 limbPos = position; limb(limbPos, objectNormal);`)
        .replace('#include <begin_vertex>', 'vec3 transformed = limbPos;')
        .replace('#include <color_vertex>', `#include <color_vertex>
vColor.rgb = aTint > 4.5 ? instanceColor.rgb * 0.8 : aTint > 3.5 ? aCol4 : aTint > 2.5 ? aCol3 : aTint > 1.5 ? aCol2 : aTint > 0.5 ? instanceColor.rgb : color.rgb;`);
    };
    const geo = figure();
    this.set = new Instances(G.scene, geo, mat, cap, { colors: true });
    if (this.set.mesh) this.set.mesh.name = 'crowd';
    this.anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.col2 = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.skin = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.hair = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aCol3', this.skin); geo.setAttribute('aCol4', this.hair);
    geo.setAttribute('aAnim', this.anim);
    geo.setAttribute('aCol2', this.col2);
  }
  begin() { this.set.begin(); }
  add(x, y, z, heading, scale, look, phase, amp, pose, lie = 0) {
    const i = this.set.add(x, y + (lie ? 0.16 : 0), z, heading, scale, scale, scale, lie, 0);
    if (i < 0) return;
    const who = traitsOf(look), kurta = who.kurta && !look.skirt && !look.female && !look.uniform; // the same choices characters.js makes
    const t = look.top, b = kurta ? KURTA_LEG : look.bottom, sk = SKIN_LIN[who.skin], hr = HAIR_LIN[who.hair], a = this.anim.array, c = this.col2.array;
    this.set.color(i, t[0], t[1], t[2]);
    a[i * 4] = phase; a[i * 4 + 1] = amp; a[i * 4 + 2] = pose === POSE.sit && y < -0.4 ? 6 : pose; // 6: cross-legged on the ground
    a[i * 4 + 3] = (look.skirt ? 1 : 0) + (look.female ? 2 : 0) + (kurta ? 4 : 0);
    this.skin.array.set(sk, i * 3); this.hair.array.set(hr, i * 3);
    c[i * 3] = b[0]; c[i * 3 + 1] = b[1]; c[i * 3 + 2] = b[2];
  }
  end() { this.set.end(); if (this.set.n) { this.anim.needsUpdate = true; this.col2.needsUpdate = true; this.skin.needsUpdate = true; this.hair.needsUpdate = true; } }
}

const TOPS = TOP_HEX.map(lin), BOTTOMS = BOTTOM_HEX.map(lin), SAREE = SAREE_HEX.map(lin), SKIN_LIN = SKIN.map(lin), HAIR_LIN = HAIR.map(lin), KURTA_LEG = lin(0xe6e2d8);
export const KHAKI = { top: lin(0x9a7f4e), bottom: lin(0x9a7f4e), skirt: 0, uniform: true };
export const ELITE = { top: lin(0x17191d), bottom: lin(0x1b1d22), skirt: 0, uniform: true };
export const WHITES = { top: lin(0xf4f4ee), bottom: lin(0xeeeee6), skirt: 0, uniform: true };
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

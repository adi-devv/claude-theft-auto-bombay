// The instanced crowd: everyone who has no full character is drawn here in one call, with
// limbs swung in the vertex shader. The figure is the low-detail build of the same body the
// full characters use, in the same colours (player/looks.js), so the switch between the two is
// hard to see. Also the footpath graph that walkers follow.
import * as THREE from 'three';
import { Instances, headingTo, wrap, TAU, clamp } from './util.js';
import { outfitGeometry, B, SLOT } from '../player/body.js';
import { createStandIns } from '../player/standins.js';
import { SKIN, HAIR, TOPS as TOP_HEX, BOTTOMS as BOTTOM_HEX, SAREE as SAREE_HEX, BUILD, lin, traitsOf } from '../player/looks.js';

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

// The same figure from simple tubes, for further off: q 1 about 450 triangles, q 0 about 150.
// Rows run from the top down: [y, x, z, rx, rz, follows the upper joint, the lower one].
function farFigure(q) {
  const P = [], N = [], C = [], L = [], W = [], T = [], I = [], SHOE = lin(0x2a221d), LIGHT = lin(0xe6e1d8);
  const tube = (rows, seg, tint, limb = 0, who = 0, col = LIGHT, cap = false) => {
    const at = P.length / 3;
    rows.forEach(([y, x, z, rx, rz, w1 = 0, w2 = 0], i) => {
      const a = rows[Math.max(0, i - 1)], b = rows[Math.min(rows.length - 1, i + 1)], ny = (b[3] - a[3]) / Math.max(0.02, a[0] - b[0]);
      for (let k = 0; k < seg; k++) { const t = ((k + 0.5) / seg) * TAU, c = Math.cos(t), s = Math.sin(t), l = Math.hypot(c, s, ny); P.push(x + c * rx, y, z + s * rz); N.push(c / l, ny / l, s / l); C.push(...col); L.push(limb, who); W.push(w1, w2); T.push(tint); }
      if (i) for (let k = 0; k < seg; k++) { const u = (k + 1) % seg, A = at + (i - 1) * seg, D = at + i * seg; I.push(A + k, A + u, D + k, A + u, D + u, D + k); }
    });
    if (cap) for (let k = 1; k < seg - 1; k++) I.push(at, at + k + 1, at + k);
  };
  const pick = (rows) => (q ? rows : rows.filter((r, i) => i === 0 || i === rows.length - 1 || r[7])), n = q ? 8 : 5, m = q ? 6 : 3;
  tube(pick([[1.495, 0, 0.018, 0.058, 0.055], [1.455, 0, 0.014, 0.135, 0.075, 0, 0, 1], [1.4, 0, 0.012, 0.185, 0.102], [1.28, 0, 0.012, 0.166, 0.118, 0, 0, 1], [1.1, 0, 0.01, 0.15, 0.108], [0.93, 0, 0.012, 0.176, 0.124]]), n, 1);
  tube(pick([[1.545, 0, 0.004, 0.05, 0.053], [1.46, 0, 0.014, 0.056, 0.055]]), q ? 6 : 4, 3);
  tube(pick([[1.742, 0, 0.01, 0.03, 0.036], [1.705, 0, 0.012, 0.066, 0.082], [1.64, 0, 0.004, 0.076, 0.092, 0, 0, 1], [1.58, 0, -0.012, 0.062, 0.076], [1.532, 0, -0.03, 0.03, 0.042]]), q ? 9 : 5, 3, 0, 0, LIGHT, true);
  tube(pick([[1.76, 0, 0.014, 0.034, 0.042], [1.728, 0, 0.016, 0.07, 0.086], [1.69, 0, 0.022, 0.085, 0.098, 0, 0, 1], [1.6, 0, 0.05, 0.078, 0.056]]), q ? 9 : 5, 4, 0, 1, LIGHT, true);
  tube(pick([[1.76, 0, 0.014, 0.034, 0.042], [1.7, 0, 0.026, 0.085, 0.096, 0, 0, 1], [1.55, 0, 0.058, 0.09, 0.054], [1.4, 0, 0.1, 0.085, 0.034], [1.25, 0, 0.12, 0.045, 0.014]]), q ? 8 : 5, 4, 0, 2, LIGHT, true);
  for (const s of [1, -1]) {
    const leg = s > 0 ? 1 : 2, arm = s > 0 ? 3 : 4;
    tube(pick([[0.97, s * 0.075, 0.004, 0.082, 0.1, 0.5, 0], [0.8, s * 0.09, 0.002, 0.088, 0.092, 1, 0], [0.54, s * 0.099, 0.004, 0.068, 0.07, 1, 0.2], [0.46, s * 0.1, 0.008, 0.066, 0.068, 1, 0.8, 1], [0.09, s * 0.102, 0.008, 0.058, 0.064, 1, 1]]), m, 2, leg);
    tube(q ? [[0.1, s * 0.103, 0.0, 0.036, 0.055, 1, 1], [0.045, s * 0.108, -0.045, 0.045, 0.118, 1, 1], [0, s * 0.108, -0.045, 0.045, 0.12, 1, 1]] : [[0.09, s * 0.106, -0.02, 0.04, 0.08, 1, 1], [0, s * 0.108, -0.045, 0.048, 0.125, 1, 1]], q ? 6 : 4, 0, leg, 0, SHOE);
    tube(pick([[1.452, s * 0.158, 0.012, 0.026, 0.034, 0.5, 0], [1.4, s * 0.182, 0.012, 0.05, 0.057, 0.9, 0], [1.18, s * 0.212, 0.012, 0.052, 0.058, 1, 0.1]]), m, 1, arm);
    tube(pick([[1.2, s * 0.21, 0.012, 0.039, 0.044, 1, 0.1], [1.08, s * 0.218, 0.009, 0.041, 0.041, 1, 0.9], [0.89, s * 0.225, 0, 0.024, 0.024, 1, 1, 1], [0.81, s * 0.222, -0.003, 0.017, 0.04, 1, 1], [0.725, s * 0.208, -0.005, 0.01, 0.024, 1, 1]]), q ? 5 : 3, 3, arm);
  }
  tube(pick([[1.04, 0, 0.01, 0.142, 0.108], [0.92, 0, 0.012, 0.184, 0.136, 0, 0, 1], [0.5, 0, 0.006, 0.186, 0.144], [0.04, 0, -0.006, 0.204, 0.172]]), n, 2, 5, 3);
  tube(pick([[0.95, 0, 0.01, 0.182, 0.132], [0.75, 0, 0.01, 0.202, 0.15], [0.55, 0, 0.01, 0.216, 0.16]]), n, 1, 5, 4);
  const g = new THREE.BufferGeometry(), F = (a, v, k) => g.setAttribute(a, new THREE.Float32BufferAttribute(v, k));
  F('position', P, 3); F('normal', N, 3); F('color', C, 3); F('aLimb', L, 2); F('aBend', W, 2); F('aTint', T, 1); g.setIndex(I);
  return g;
}

export const POSE = { stand: 0, sit: 1, aim: 2, cower: 3, handsUp: 4, talk: 5, cycle: 7 }; // 6 is sit, cross-legged

export class Crowd {
  constructor(G, cap) {
    this.G = G; this.near = createStandIns(G);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, side: THREE.DoubleSide });
    mat.name = 'crowd';
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
varying vec4 vP; attribute vec2 aLimb; attribute vec2 aBend; attribute float aTint; attribute vec4 aAnim; attribute vec3 aCol2; attribute vec3 aCol3; attribute vec3 aCol4;
void turn(inout vec3 p, inout vec3 n, float py, float pz, float a) { // +a swings a hanging limb forward (−z)
  float c = cos(a), s = sin(a), y = p.y - py, z = p.z - pz; p.y = py + y * c - z * s; p.z = pz + y * s + z * c; n = vec3(n.x, n.y * c - n.z * s, n.y * s + n.z * c);
}
void limb(inout vec3 p, inout vec3 n) {
  float ph = aAnim.x, amp = aAnim.y, pose = aAnim.z, who = mod(aAnim.w, 8.0), gt = floor(aAnim.w / 8.0), l = aLimb.x, g = aLimb.y; // who: bit 0 sari, 1 woman, 2 kurta, 3+ way of walking (clips.js STYLE)
  vec4 sty = gt < 0.5 ? vec4(1.0, 1.05, 0.14, 0.02) : gt < 1.5 ? vec4(0.97, 0.88, 0.08, 0.0) : gt < 2.5 ? vec4(0.92, 0.75, 0.12, -0.01) : vec4(0.7, 0.5, 0.36, 0.12);
  float jog = smoothstep(0.7, 0.95, amp); // running: elbows bent, the swing no wider
  bool sari = mod(who, 2.0) > 0.5, woman = mod(floor(who / 2.0), 2.0) > 0.5, kurta = who > 3.5, sit = pose == 1.0 || pose == 6.0;
  if ((g == 1.0 && woman) || (g == 2.0 && !woman) || (g == 3.0 && !sari) || (g == 4.0 && !kurta)) { p = vec3(0.0, 1.2, 0.0); return; }
  if (woman && p.y > 0.95 && p.y < 1.5) p.x *= 0.92;
  float up = 0.0, lo = 0.0, sgn = (l == 1.0 || l == 4.0) ? 1.0 : -1.0, st = sin(ph) * sgn, amt = min(amp, 1.0);
  if (l == 1.0 || l == 2.0) {
    if (g == 3.0 || g == 4.0) p.z -= 0.0;
    up = 0.05 * amt + amp * 0.85 * sty.x * st; lo = 0.06 + amp * (0.12 + (1.05 + 0.4 * jog) * pow(max(0.0, cos(ph) * sgn), 1.5));
    if (pose == 1.0) { up = 1.45; lo = 1.4; } else if (pose == 6.0) { up = 1.35 + 0.1 * sgn; lo = 2.35; } else if (pose == 3.0) { up = 1.9; lo = 2.2; }
    else if (pose == 7.0) { float a = ph + (l == 1.0 ? 0.0 : 3.14159), fw = 0.22 + 0.165 * sin(a), dn = 0.585 - 0.165 * cos(a), D = fw * fw + dn * dn; up = atan(fw, dn) + acos(clamp((D - 0.0085) / (0.84 * sqrt(D)), -1.0, 1.0)); lo = 3.14159 - acos(clamp((0.3613 - D) / 0.3612, -1.0, 1.0)); } // the foot follows its pedal (cyclists.js)
    turn(p, n, 0.5, -0.004, -lo * aBend.y); turn(p, n, 0.92, 0.0, up * aBend.x);
    if (pose == 6.0) p.x += 0.16 * -sgn * aBend.y + 0.12 * sgn * aBend.x;
  } else if (l > 2.5) {
    up = 0.02 + sty.w - 0.12 * jog + amp * 0.52 * sty.y * st; lo = 0.1 + sty.z + amp * 0.15 + 1.05 * jog + 0.14 * amp * st;
    if (sit) { up = 0.42; lo = 0.85; } if (pose == 2.0) { up = 1.45; lo = 0.15; } if (pose == 3.0) { up = 2.3; lo = 1.8; } if (pose == 4.0) { up = 2.75; lo = 0.55; } if (pose == 7.0) { up = 1.12; lo = 0.16; } if (pose == 5.0 && l == 3.0) { up = 0.5 + 0.2 * st; lo = 1.3 + 0.3 * st; }
    if (pose == 0.0) p.x -= sign(p.x) * max(0.0, 1.425 - p.y) * aBend.x * (woman || kurta || gt == 2.0 ? 0.05 : 0.1); // hanging arms come in to the hips
    turn(p, n, 1.14, 0.015, lo * aBend.y); turn(p, n, 1.425, 0.01, up * aBend.x);
  }
  if (pose == 0.0) { float upb = max(0.0, p.y - 1.0); p.z -= upb * sty.w * 1.1; p.x += upb * 0.03 * amt * cos(ph) * (gt == 2.0 ? 2.0 : 1.0); }
  if (sit) p.y -= 0.08;
  if (pose == 7.0 && (l < 0.5 || l > 2.5)) turn(p, n, 0.92, 0.0, -0.2 * smoothstep(0.86, 1.1, p.y + 2.0 * step(2.5, l)));
  if (pose == 3.0) { float b = 1.0 - aBend.x * step(l, 2.5) * step(0.5, l); p.y -= 0.42; p.z -= max(0.0, p.y - 0.5) * 0.55 * b; }
}`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
vec3 limbPos = position; limb(limbPos, objectNormal);`)
        .replace('#include <begin_vertex>', 'vec3 transformed = limbPos; vP = vec4(position, aTint + (aLimb.x > 2.5 ? 10.0 : 0.0));')
        .replace('#include <color_vertex>', `#include <color_vertex>
vColor.rgb = aTint > 4.5 ? instanceColor.rgb * 0.8 : aTint > 3.5 ? aCol4 : aTint > 2.5 ? aCol3 : aTint > 1.5 ? aCol2 : aTint > 0.5 ? instanceColor.rgb : color.rgb;`);
      // Close enough to see through a long lens: folds, shade where cloth meets body, a face.
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vP; vec3 cFold = vec3(0.0);').replace('#include <color_fragment>', `#include <color_fragment>
{ float arm = step(9.0, vP.w), t = vP.w - arm * 10.0, ax = abs(vP.x), y = vP.y; vec3 c = diffuseColor.rgb;
  if (t > 0.5 && t < 2.5 || t > 4.5) {
    float a = vP.x * 38.0 + sin(y * 9.0 + vP.z * 14.0) * 2.4 + vP.z * 22.0, b = y * 62.0 + sin(vP.x * 30.0 + vP.z * 25.0) * 2.0, j1 = (y - 1.06) / 0.07, j2 = (y - 0.5) / 0.08, j = arm > 0.5 ? 0.6 : exp(-j1 * j1) + 0.7 * exp(-j2 * j2) + 0.6 * (1.0 - smoothstep(0.1, 0.25, y));
    c *= 1.0 - 0.13 * (0.5 + 0.5 * sin(a)) - 0.16 * j * (0.5 + 0.5 * sin(b)); cFold = vec3(0.24 * cos(a), 0.3 * j * cos(b), 0.0);
    if (arm < 0.5) c *= 1.0 - 0.42 * smoothstep(0.115, 0.165, ax) * (1.0 - smoothstep(1.3, 1.4, y)) * smoothstep(0.95, 1.05, y) * step(t, 1.5);
    else c *= 1.0 - 0.32 * (1.0 - smoothstep(0.17, 0.2, ax)) * (1.0 - smoothstep(1.34, 1.42, y));
    if (t > 1.5 && t < 2.5) c *= 1.0 - 0.45 * (1.0 - smoothstep(0.015, 0.05, ax)) * (1.0 - smoothstep(0.85, 0.92, y)) - 0.25 * smoothstep(0.86, 0.95, y);
  } else if (t > 2.5 && t < 3.5) {
    c *= 1.0 - 0.45 * (1.0 - smoothstep(1.52, 1.55, y)) * smoothstep(1.44, 1.48, y);
    if (y > 1.52 && vP.z < -0.03) { float e = length(vec2((ax - 0.031) / 0.015, (y - 1.64) / 0.008)), br = length(vec2((ax - 0.032) / 0.021, (y - 1.66) / 0.0055)), m = length(vec2(vP.x / 0.026, (y - 1.57) / 0.007));
      c *= 1.0 - 0.8 * (1.0 - smoothstep(0.7, 1.3, e)) - 0.65 * (1.0 - smoothstep(0.8, 1.3, br)) * step(1.0, e); c = mix(c, c * vec3(0.72, 0.42, 0.42), 1.0 - smoothstep(0.7, 1.3, m)); c *= 1.0 - 0.25 * (1.0 - smoothstep(0.004, 0.012, abs(ax - 0.013))) * step(1.6, y) * step(y, 1.645); }
  } else if (t > 3.5) c *= 0.75 + 0.5 * fract(sin(floor(vP.x * 160.0) * 12.99 + floor(vP.z * 60.0) * 78.2) * 43758.5);
  diffuseColor.rgb = max(c, vec3(0.0)); }`).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + cFold);');
    };
    // Three builds by size on screen: under about 28 m, to 70 m, and beyond (at the normal lens).
    this.tiers = [figure(), farFigure(1), farFigure(0)].map((geo, i) => this.tier(G, geo, mat, cap, i));
  }
  tier(G, geo, mat, cap, i) {
    const t = { set: new Instances(G.scene, geo, mat, cap, { colors: true }) };
    t.set.mesh.name = i ? `crowd-far${i}` : 'crowd';
    t.anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    t.col2 = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    t.skin = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    t.hair = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aCol3', t.skin); geo.setAttribute('aCol4', t.hair);
    geo.setAttribute('aAnim', t.anim);
    geo.setAttribute('aCol2', t.col2);
    return t;
  }
  begin() { this.near.begin(); for (const t of this.tiers) t.set.begin(); const c = this.G.camera; this.zoom = Math.tan((c?.fov || 55) * 0.00873) * 1.92; const m = c?.matrixWorld.elements; this.fx = m ? -m[8] : 0; this.fz = m ? -m[10] : 0; this.wide = c ? 1.25 * Math.hypot(1, this.zoom / 1.92, this.zoom / 1.92 * (c.aspect || 1.78)) : 0; }
  add(x, y, z, heading, scale, look, phase, amp, pose, lie = 0, own = false, roll = 0) { // `own`: the caller gives this one a full character itself (peds.js)
    if (!own && this.near.take(x, y, z, heading, scale, look, pose)) return;
    const c0 = this.G.camera?.position; if (c0 && this.fx * this.fx + this.fz * this.fz > 0.5) { const dx = x - c0.x, dz = z - c0.z; if ((dx * this.fx + dz * this.fz + 3) * this.wide < Math.hypot(dx, dz) * Math.hypot(this.fx, this.fz)) return; } // outside the picture (they cast no shadow)
    const who = traitsOf(look), gait = look.uniform ? 0 : who.gait, bd = BUILD[gait], wd = scale * bd.w, e = this.G.camera?.position, d = e ? Math.hypot(x - e.x, y - e.y, z - e.z) * this.zoom : 0, q = this.tiers[d < 28 ? 0 : d < 70 ? 1 : 2], i = q.set.add(x, y + (lie ? 0.16 : 0), z, heading, wd, scale * bd.h, wd, lie, roll);
    if (i < 0) return;
    const kurta = who.kurta && !look.skirt && !look.female && !look.uniform; // the same choices characters.js makes
    const t = look.top, b = kurta ? KURTA_LEG : look.bottom, sk = SKIN_LIN[who.skin], hr = HAIR_LIN[who.hair], a = q.anim.array, c = q.col2.array;
    q.set.color(i, t[0], t[1], t[2]);
    a[i * 4] = phase; a[i * 4 + 1] = amp; a[i * 4 + 2] = pose === POSE.sit && y < -0.4 ? 6 : pose; // 6: cross-legged on the ground
    a[i * 4 + 3] = (look.skirt ? 1 : 0) + (look.female ? 2 : 0) + (kurta ? 4 : 0) + gait * 8;
    q.skin.array.set(sk, i * 3); q.hair.array.set(hr, i * 3);
    c[i * 3] = b[0]; c[i * 3 + 1] = b[1]; c[i * 3 + 2] = b[2];
  }
  end() { this.near.end(); for (const t of this.tiers) { t.set.end(); if (t.set.n) t.anim.needsUpdate = t.col2.needsUpdate = t.skin.needsUpdate = t.hair.needsUpdate = true; } }
  get triangles() { return this.tiers.reduce((s, t) => s + (t.set.n * t.set.mesh.geometry.index.count) / 3, 0); }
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

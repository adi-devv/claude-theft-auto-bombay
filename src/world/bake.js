// Top-down light maps: street-lamp irradiance, sky openness between buildings, and the plane of
// lamp heads and shopfronts that wet roads and the sea look up for their reflections.
import * as THREE from 'three';
import { RECT } from './field.js';
import { S, lampMap, ssr } from '../render/shared.js';

const W0 = RECT.x1 - RECT.x0, H0 = RECT.z1 - RECT.z0;
const lin = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };

export function bakeLight({ lamps, shopGlow, masses, treeAt }) {
  S.rect.set([RECT.x0, RECT.z0, 1 / W0, 1 / H0]);
  const W = 750, H = 1050, px = W0 / W, acc = new Float32Array(W * H * 3);
  const splat = (x, z, c, power, R, soft) => {
    const cx = (x - RECT.x0) / px, cz = (z - RECT.z0) / px, r = R / px, i0 = Math.max(0, Math.floor(cx - r)), i1 = Math.min(W - 1, Math.ceil(cx + r)), j0 = Math.max(0, Math.floor(cz - r)), j1 = Math.min(H - 1, Math.ceil(cz + r));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const d = Math.hypot(i + 0.5 - cx, j + 0.5 - cz) * px; if (d >= R) continue;
      const w = 1 - d / R, v = (power * w * w) / (1 + (d * d) / (soft * soft)), n = (j * W + i) * 3; acc[n] += c[0] * v; acc[n + 1] += c[1] * v; acc[n + 2] += c[2] * v;
    }
  };
  const cache = new Map(), col = (h) => { let c = cache.get(h); if (!c) cache.set(h, (c = lin(h))); return c; };
  for (const l of lamps) splat(l.x, l.z, col(l.c), 0.46 * l.p, l.y > 5 ? 27 : 13, l.y > 5 ? 9 : 4.5);
  const shop = lin(0xffc890); for (const p of shopGlow) splat(p.x, p.z, shop, 0.14, 8.5, 3.2);

  // Sky openness: building heights blurred over a street's width.
  const occ = new Float32Array(W * H);
  for (const m of masses) {
    const c = Math.cos(m.heading), s = Math.sin(m.heading), r = Math.hypot(m.hx, m.hz), v = Math.min(1, m.h / 26);
    for (let j = Math.max(0, Math.floor((m.z - r - RECT.z0) / px)); j <= Math.min(H - 1, Math.ceil((m.z + r - RECT.z0) / px)); j++) for (let i = Math.max(0, Math.floor((m.x - r - RECT.x0) / px)); i <= Math.min(W - 1, Math.ceil((m.x + r - RECT.x0) / px)); i++) {
      const dx = RECT.x0 + (i + 0.5) * px - m.x, dz = RECT.z0 + (j + 0.5) * px - m.z; if (Math.abs(dx * c + dz * s) <= m.hx && Math.abs(-dx * s + dz * c) <= m.hz) occ[j * W + i] = Math.max(occ[j * W + i], v);
    }
  }
  const blur = (src, r) => {
    const t = new Float32Array(W * H), o = new Float32Array(W * H), k = 1 / (2 * r + 1);
    for (let j = 0; j < H; j++) { let s = 0; for (let i = -r; i <= r; i++) s += src[j * W + Math.max(0, i)]; for (let i = 0; i < W; i++) { t[j * W + i] = s * k; s += src[j * W + Math.min(W - 1, i + r + 1)] - src[j * W + Math.max(0, i - r)]; } }
    for (let i = 0; i < W; i++) { let s = 0; for (let j = -r; j <= r; j++) s += t[Math.max(0, j) * W + i]; for (let j = 0; j < H; j++) { o[j * W + i] = s * k; s += t[Math.min(H - 1, j + r + 1) * W + i] - t[Math.max(0, j - r) * W + i]; } }
    return o;
  };
  const wide = blur(blur(occ, 4), 4), tight = blur(occ, 1), tree = new Float32Array(W * H);
  for (const [x, z, r] of treeAt) { const cx = (x - RECT.x0) / px, cz = (z - RECT.z0) / px, q = (r * 1.25) / px; for (let j = Math.max(0, Math.floor(cz - q)); j <= Math.min(H - 1, Math.ceil(cz + q)); j++) for (let i = Math.max(0, Math.floor(cx - q)); i <= Math.min(W - 1, Math.ceil(cx + q)); i++) { const d = Math.hypot(i + 0.5 - cx, j + 0.5 - cz) / q; if (d < 1) tree[j * W + i] = Math.max(tree[j * W + i], (1 - d * d) * 0.5); } }
  const img = new Uint8Array(W * H * 4);
  for (let n = 0; n < W * H; n++) {
    for (let k = 0; k < 3; k++) img[n * 4 + k] = Math.min(255, Math.sqrt(Math.min(1, acc[n * 3 + k])) * 255);
    img[n * 4 + 3] = Math.max(0.16, (1 - 0.72 * Math.min(1, wide[n] * 1.15)) * (1 - 0.35 * tight[n]) * (1 - tree[n])) * 255;
  }
  lampMap.image = { data: img, width: W, height: H };
  lampMap.minFilter = THREE.LinearFilter; lampMap.magFilter = THREE.LinearFilter; lampMap.generateMipmaps = false; lampMap.needsUpdate = true;

  // Emitters.
  const PW = 1024, PH = 1434, q = W0 / PW, e = new Float32Array(PW * PH * 4);
  const dot = (x, z, r, fn) => { const cx = (x - RECT.x0) / q, cz = (z - RECT.z0) / q, k = r / q; for (let j = Math.max(0, Math.floor(cz - k)); j <= Math.min(PH - 1, Math.ceil(cz + k)); j++) for (let i = Math.max(0, Math.floor(cx - k)); i <= Math.min(PW - 1, Math.ceil(cx + k)); i++) { const d = Math.hypot(i + 0.5 - cx, j + 0.5 - cz) / k; if (d < 1) fn((j * PW + i) * 4, 1 - d * d); } };
  for (const l of lamps) { const c = col(l.c), p = l.y > 5 ? 1 : 0.35; dot(l.x, l.z, 3.0, (n, w) => { for (let k = 0; k < 3; k++) e[n + k] = Math.max(e[n + k], c[k] * w * p); }); }
  for (const p of shopGlow) dot(p.x, p.z, 3.4, (n, w) => { e[n + 3] = Math.max(e[n + 3], w * 0.8); });
  const ed = new Uint8Array(PW * PH * 4); for (let i = 0; i < ed.length; i++) ed[i] = Math.min(255, e[i] * 255);
  const t = new THREE.DataTexture(ed, PW, PH, THREE.RGBAFormat); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  ssr.uLampPlane.value = t;
}

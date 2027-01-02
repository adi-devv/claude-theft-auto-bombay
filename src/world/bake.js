// Light maps of the city: computed by bake-core.js on a worker thread while the rest of the game
// loads, then handed to the shaders that road, wall, sea and rain share.
import * as THREE from 'three';
import { RECT } from './field.js';
import { S, lampMap, ssr } from '../render/shared.js';
import { bakeMaps } from './bake-core.js';

const cache = new Map(), lin = (h) => { let v = cache.get(h); if (!v) { const c = new THREE.Color(h); cache.set(h, (v = [c.r, c.g, c.b])); } return v; };

export function bakeLight({ lamps, shopGlow, masses, treeAt }) {
  S.rect.set([RECT.x0, RECT.z0, 1 / (RECT.x1 - RECT.x0), 1 / (RECT.z1 - RECT.z0)]);
  lampMap.minFilter = THREE.LinearFilter; lampMap.magFilter = THREE.LinearFilter; lampMap.generateMipmaps = false;
  const t = ssr.uLampPlane.value = new THREE.DataTexture(new Uint8Array(4), 1, 1, THREE.RGBAFormat); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8;
  const put = (r) => { lampMap.dispose(); lampMap.image = { data: r.img, width: r.W, height: r.H }; lampMap.needsUpdate = true; t.dispose(); t.image = { data: r.ed, width: r.PW, height: r.PH }; t.needsUpdate = true; };
  const job = { RECT, shop: lin(0xffc890), lamps: lamps.map((l) => ({ x: l.x, z: l.z, y: l.y, p: l.p, c: lin(l.c) })), shopGlow: shopGlow.map((p) => ({ x: p.x, z: p.z })), masses: masses.map((m) => ({ x: m.x, z: m.z, hx: m.hx, hz: m.hz, heading: m.heading, h: m.h })), treeAt };
  try {
    const w = new Worker(new URL('./bake-core.js', import.meta.url), { type: 'module' });
    w.onmessage = (e) => { put(e.data); w.terminate(); }; w.onerror = (e) => { e.preventDefault?.(); w.terminate(); put(bakeMaps(job)); }; w.postMessage(job);
  } catch { put(bakeMaps(job)); }
}

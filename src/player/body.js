// The human body as THREE geometry. shape.js builds plain arrays; the close-up builds (about
// 24k triangles each) are made in a worker after boot so that they cost neither loading time
// nor a frame, and people use the middle build until theirs arrives.
import * as THREE from 'three';
import { outfitData, helmetData, OUTFITS } from './shape.js';
export { OUTFITS, outfitInfo } from './shape.js';
export { BONES, PARENT, JOINT, B, SLOT, THIGH, SHIN, HIP_Y, HIP_DROP, ANKLE } from './field.js';

function toGeometry(d) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(d.position, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(d.normal, 3));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(d.skinIndex, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(d.skinWeight, 4));
  g.setIndex(new THREE.BufferAttribute(d.index, 1));
  g.userData = { slots: d.slots, frac: d.frac, female: d.female };
  return g;
}
const cache = new Map(), keyOf = (name, low) => name + (low ? `:${low}` : '');

// `low`: false for close up, 3 for talking distance, 2 for the middle distance, true for the instanced crowd.
// `name` may also be an outfit description, which is not cached.
export function outfitGeometry(name, low = false) {
  if (typeof name !== 'string') return toGeometry(outfitData(name, low));
  const key = keyOf(name, low);
  let g = cache.get(key); if (!g) cache.set(key, (g = toGeometry(outfitData(name, low))));
  return g;
}
export const readyGeometry = (name, low = false) => cache.get(keyOf(name, low)) || null;
// Builds every close-up outfit in the background and reports each as it lands.
export function buildInBackground(done) {
  const todo = OUTFITS.filter((n) => !readyGeometry(n));
  const slow = () => { const n = todo.find((q) => !readyGeometry(q)); if (!n) return; outfitGeometry(n); done(n); setTimeout(slow, 900); }; // no worker: one at a time
  try {
    const w = new Worker(new URL('./shape-worker.js', import.meta.url), { type: 'module' });
    w.onmessage = (e) => { const { name, low, data } = e.data; if (!name) { w.terminate(); return; } if (!readyGeometry(name, low)) cache.set(keyOf(name, low), toGeometry(data)); if (!low) done(name); };
    w.onerror = (e) => { e.preventDefault?.(); w.terminate(); slow(); };
    w.postMessage(todo);
  } catch { slow(); }
}

export const helmetGeometry = () => toGeometry(helmetData());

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
// The worker starts with the page, not with the game: while the city is built on the main thread it
// makes the builds the first people need, which used to be a second of the loading time.
let onClose = null, failed = false, worker = null;
try {
  worker = new Worker(new URL('./shape-worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = (e) => { const { name, low, data } = e.data; if (!name) { worker.terminate(); return; } if (!readyGeometry(name, low)) cache.set(keyOf(name, low), toGeometry(data)); if (!low && name !== 'hero') onClose?.(name); };
  worker.onerror = (e) => { e.preventDefault?.(); worker.terminate(); failed = true; if (onClose) slow(); };
  worker.postMessage(OUTFITS);
} catch { failed = true; }
function slow() { const n = OUTFITS.find((q) => !readyGeometry(q)); if (!n) return; outfitGeometry(n); onClose(n); setTimeout(slow, 900); } // no worker: one at a time
// Reports every close-up outfit as it lands, and those that already have.
export function buildInBackground(done) {
  onClose = done;
  for (const n of OUTFITS) if (n !== 'hero' && readyGeometry(n)) done(n); // the hero's is made before anybody asks
  if (failed) slow();
}

export const helmetGeometry = () => toGeometry(helmetData());

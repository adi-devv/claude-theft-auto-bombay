// Starts the vehicle meshes in a worker as soon as the page loads and hands them over by type. A
// type that is asked for before it has landed (or where workers are not to be had) is built here.
import * as THREE from 'three';
import { buildModels } from './models.js';
import { SPECS } from './specs.js';

const ready = new Map(), wait = new Map(); let worker = null;
const off = () => { worker?.terminate(); worker = null; for (const f of wait.values()) f(); wait.clear(); };
function geometry(o) {
  if (!o) return null;
  const g = new THREE.BufferGeometry(); for (const n in o.a) g.setAttribute(n, new THREE.BufferAttribute(o.a[n][0], o.a[n][1]));
  g.setIndex(new THREE.BufferAttribute(o.index, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(o.s[0], o.s[1], o.s[2]), o.s[3]); return g;
}
try {
  worker = new Worker(new URL('./models.js', import.meta.url), { type: 'module' });
  worker.onmessage = (e) => { const { id, ...d } = e.data; if (!id) { off(); return; } ready.set(id, d); wait.get(id)?.(); wait.delete(id); };
  worker.onerror = (e) => { e.preventDefault?.(); off(); };
  worker.postMessage(Object.keys(SPECS));
} catch { off(); }

// Waits for the type's meshes, or for the news that they will not come.
export const modelReady = (id) => (ready.has(id) || !worker ? null : new Promise((r) => wait.set(id, r)));
export function modelOf(id) {
  const d = ready.get(id); if (!d) return buildModels(id);
  ready.delete(id); const g = {}; for (const k in d) g[k] = geometry(d[k]); return g;
}

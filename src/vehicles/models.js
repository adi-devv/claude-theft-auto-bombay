// The meshes of every vehicle type, made off the main thread (model-store.js) while the city is
// built. Nothing here touches the page, so the same code runs in the worker and out of it.
import { SHAPES, buildCar } from './cars.js';
import { FAST_LAMPS } from './fast.js';
import { buildBoat, buildYacht } from './boats.js';
import { buildAuto, buildBus, buildScooter, buildBike, BUS } from './others.js';
import { SPECS } from './specs.js';
import { HALF, M, mat } from './geo.js';
import { farCar, farAuto, farBus, farTwo } from './far.js';

const FARGLASS = mat(0x0a0e12, 0.07, 0, 0, 16); // part 16: left out of the shadow

// { body, glass, half, mid, far } as geometries; render.js says what each one is for.
export function buildModels(id) {
  const model = (lod) => (SHAPES[id] ? buildCar(SHAPES[id], lod) : { auto: buildAuto, bus: buildBus, scooter: buildScooter, bike: buildBike, boat: buildBoat, yacht: buildYacht }[id](lod));
  const made = model(0), spec = SPECS[id], body = made.body.build(), glass = made.glass.p.length ? made.glass.build(50) : null, half = model(HALF).body.build();
  const lo = model(1), L = lo.body, wx = spec.wheelW / 2; L.absorb(lo.glass, FARGLASS); L.warp = L.door = L.hide = null; L.lod = 0;
  const hub = spec.wheelVar === 2 ? mat(0xb9b2a4, 0.5, 0.4) : mat(0x9a9da2, 0.35, 0.7);
  for (const [x, z] of spec.wheelPos) {
    const R = (r, dx) => Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [x + dx, spec.wheelR + Math.cos(a) * r * spec.wheelR, z + Math.sin(a) * r * spec.wheelR]; });
    L.use(M.rubber).grid([R(0.66, -wx), R(1, -wx), R(1, wx), R(0.66, wx)], { wrap: true }); L.use(hub).grid([R(0.66, wx), R(0.01, wx)], { wrap: true }).grid([R(0.66, -wx), R(0.01, -wx)], { wrap: true });
  }
  const mid = L.build();
  const fb = SHAPES[id] ? farCar(id, SHAPES[id], spec, LAMPS[id], FARGLASS) : id === 'auto' ? farAuto(spec, FARGLASS) : id === 'bus' ? farBus(spec, FARGLASS) : id === 'scooter' || id === 'bike' ? farTwo(id, spec) : null;
  return { body, glass, half, mid, far: fb && fb.build(40) };
}

// Lamp anchor points used for flares, light pools and the player's spotlights.
const carL = (x, y, L, tx, ty) => ({ x, y, z: -L / 2 - 0.02, tx, ty, tz: L / 2 + 0.04 });
export const LAMPS = {
  ...FAST_LAMPS,
  taxi: carL(0.505, 0.66, 3.98, 0.6, 0.65), hatch: carL(0.54, 0.68, 3.6, 0.58, 0.88), sedan: carL(0.58, 0.64, 4.3, 0.56, 0.84), suv: carL(0.66, 0.86, 4.46, 0.78, 1.0), police: carL(0.66, 0.84, 4.44, 0.8, 0.97),
  sports: carL(0.58, 0.54, 4.1, 0.45, 0.76), van: carL(0.62, 0.8, 4.46, 0.76, 0.85), auto: { x: 0, y: 0.72, z: -1.28, tx: 0.47, ty: 0.62, tz: 1.34 }, bus: { x: 0.84, y: 0.82, z: -BUS.L / 2 - 0.08, tx: 0.98, ty: 0.9, tz: BUS.L / 2 + 0.04 },
  limo: carL(0.655, 0.76, 5.6, 0.77, 0.79), sedan2: carL(0.58, 0.67, 4.8, 0.62, 0.81), sedan3: carL(0.52, 0.67, 4.08, 0.64, 0.74), sports2: carL(0.66, 0.575, 4.5, 0.5, 0.74), sports3: carL(0.505, 0.57, 3.76, 0.46, 0.63),
  boat: { x: 0, y: 1.03, z: -2.64, tx: 0.62, ty: 0.5, tz: 3.06 }, yacht: { x: 0, y: 3.78, z: -2.66, tx: 1.7, ty: 1.28, tz: 8.17 },
  scooter: { x: 0, y: 0.94, z: -0.63, tx: 0, ty: 0.67, tz: 0.96 }, bike: { x: 0, y: 0.88, z: -0.7, tx: 0, ty: 0.83, tz: 0.93 },
};

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) self.onmessage = (e) => {
  for (const id of e.data) {
    const made = buildModels(id), out = { id }, give = [];
    for (const k in made) {
      const g = made[k]; if (!g) { out[k] = null; continue; }
      const o = (out[k] = { a: {}, index: g.index.array, s: [...g.boundingSphere.center, g.boundingSphere.radius] }); give.push(o.index.buffer);
      for (const n in g.attributes) { const t = g.attributes[n]; o.a[n] = [t.array, t.itemSize]; give.push(t.array.buffer); }
    }
    self.postMessage(out, give);
  }
  self.postMessage({});
};

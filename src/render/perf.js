// What keeps a frame inside 16.7 ms on an integrated GPU: draw order, shadow culling, the distant
// city in one draw, a GPU clock and the resolution governor that reads it.
import * as THREE from 'three';

// ---------- opaque draw order ----------
// three sorts opaque things by material age, which drew the city first and then covered it with
// vehicles and people, and shaded wet road that a car stood on. Cheap things that hide much go
// first and the dearest shaders last, so the depth test throws their hidden pixels away.
const LAST = { 'sb-city': 1, 'sb-road': 2, 'sb-foot': 3, 'sb-ground': 4 }; // the land lies under the roads
const rank = (m) => (m.userData.sbRank ??= LAST[m.customProgramCacheKey()] ?? 0);
export function opaqueOrder(a, b) {
  return a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || rank(a.material) - rank(b.material)
    || a.material.id - b.material.id || a.materialVariant - b.materialVariant || a.z - b.z || a.id - b.id;
}

// ---------- shadow casters ----------
// A caster is drawn only if its shadow can fall inside the picture: its bounding sphere is swept
// along the light down to the ground and tested against the four sides of the view.
const ball = new THREE.Sphere();
export class CasterFrustum extends THREE.Frustum {
  // min: smallest caster radius; view: { planes, dir, pos } shared by the cascades, null = no sweep.
  constructor(min, view) { super(); this.min = min; this.view = view; }
  intersectsObject(o) {
    const g = o.geometry;
    if (this.min > 0 && o.layers.mask !== 2) {
      if (o.isInstancedMesh || o.isSkinnedMesh) return false;
      if (!g.boundingSphere) g.computeBoundingSphere();
      if (g.boundingSphere.radius < this.min) return false;
    }
    if (!super.intersectsObject(o)) return false;
    const V = this.view;
    if (!V || o.isInstancedMesh) return true;
    const s = o.boundingSphere ?? g.boundingSphere;
    if (!s) return true;
    ball.copy(s).applyMatrix4(o.matrixWorld);
    const c = ball.center, d = V.dir, sweep = Math.min(500, Math.max(0, c.y + ball.radius + 3) / Math.max(d.y, 0.02));
    // The margin covers a turn of the camera before a cascade that is not redrawn every frame.
    const r = ball.radius + 1.5 + 0.08 * c.distanceTo(V.pos);
    for (let i = 0; i < 4; i++) {
      const p = V.planes[i], n = p.normal;
      if (p.distanceToPoint(c) + Math.max(0, -n.dot(d)) * sweep < -r) return false; // its furthest point inwards on the way down
    }
    return true;
  }
}

// ---------- the distant city ----------
// Its hundred-odd blocks share one material, so the ones in view go into one index list and one
// draw. The blocks keep their own meshes: `visible` stays the world's switch between near and far.
export function batchFar(scene) {
  const src = [];
  scene.traverse((o) => { if (o.isMesh && o.name === 'far' && o.geometry.index?.array && o.geometry.attributes.position.array) src.push(o); });
  if (src.length < 8) return null;
  const first = src[0], names = Object.keys(first.geometry.attributes);
  let nv = 0, ni = 0;
  for (const m of src) { nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; }
  const g = new THREE.BufferGeometry(), all = new Uint32Array(ni), live = new Uint32Array(ni), parts = [];
  for (const k of names) { const a = first.geometry.attributes[k]; g.setAttribute(k, new THREE.BufferAttribute(new a.array.constructor(nv * a.itemSize), a.itemSize, a.normalized)); }
  let v = 0, i = 0;
  for (const m of src) {
    const q = m.geometry, n = q.attributes.position.count, ix = q.index.array, c = q.index.count;
    for (const k of names) { const a = q.attributes[k]; g.attributes[k].array.set(a.array.subarray(0, n * a.itemSize), v * a.itemSize); }
    for (let j = 0; j < c; j++) all[i + j] = ix[j] + v;
    if (!q.boundingSphere) q.computeBoundingSphere();
    parts.push({ m, lo: i, hi: i + c, s: q.boundingSphere });
    v += n; i += c; m.layers.mask = 0;
  }
  const index = new THREE.BufferAttribute(live, 1); index.setUsage(THREE.DynamicDrawUsage);
  g.setIndex(index); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  for (const k of names) g.attributes[k].onUpload(function () { this.array = null; });
  const mesh = new THREE.Mesh(g, first.material);
  mesh.name = 'far-city'; mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.receiveShadow = true;
  first.parent.add(mesh);
  let on = new Uint8Array(parts.length), was = null;
  return function frame(view) {
    let same = !!was;
    for (let k = 0; k < parts.length; k++) {
      const p = parts[k]; on[k] = p.m.visible && view.intersectsSphere(p.s) ? 1 : 0;
      if (same && on[k] !== was[k]) same = false;
    }
    if (same) return;
    let n = 0;
    for (let k = 0; k < parts.length; k++) if (on[k]) { const p = parts[k]; live.set(all.subarray(p.lo, p.hi), n); n += p.hi - p.lo; }
    g.setDrawRange(0, n); mesh.visible = n > 0;
    index.clearUpdateRanges(); if (n) { index.addUpdateRange(0, n); index.needsUpdate = true; }
    const t = was ?? new Uint8Array(parts.length); was = on; on = t;
  };
}

// ---------- GPU clock ----------
// One timer query round each frame, read a few frames later without waiting. Null where the
// browser does not offer it.
export function gpuClock(renderer) {
  const gl = renderer.getContext(), X = gl.getExtension('EXT_disjoint_timer_query_webgl2');
  const wait = [], idle = []; let open = null;
  return {
    ok: !!X, off: false, // off: a profiler wants the timer for itself
    begin() { if (!X || this.off || wait.length > 5) return; open = idle.pop() ?? gl.createQuery(); gl.beginQuery(X.TIME_ELAPSED_EXT, open); },
    end() { if (open) { gl.endQuery(X.TIME_ELAPSED_EXT); wait.push(open); open = null; } },
    // Milliseconds of the oldest finished frame, or 0.
    read() {
      if (!wait.length || !gl.getQueryParameter(wait[0], gl.QUERY_RESULT_AVAILABLE)) return 0;
      const q = wait.shift(), ms = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6; idle.push(q); return ms;
    },
  };
}

// ---------- resolution governor ----------
// Lowers the render scale only when the GPU itself is late: a frame held up by the simulation
// gets no faster with fewer pixels. It takes the median GPU time of every 30 frames; over 14.5 ms
// twice running (or once, far over) it goes straight to the scale that should fit, and it comes
// back up only when the larger picture is forecast to fit with room to spare, so the two never
// chase each other. About half of a frame follows the pixel count; shadows and vertices do not.
export function createGovernor(clock, apply) {
  const HIGH = 14.5, AIM = 12.5, ROOM = 13, FLOOR = 0.7, PIX = 0.55;
  const gov = { scale: 1, floor: FLOOR, gpuMs: 0 };
  const ms = []; let skip = 20, calm = 0, over = 0, need = 4, raised = false;
  // Without a GPU clock: late frames, and the scale is given back if lowering it did not help.
  let late = 0, n = 0, bad = 0, grace = 180, before = -1, locked = 0;
  const step = (s) => { s = Math.round(Math.min(1, Math.max(gov.floor, s)) * 20) / 20; if (s === gov.scale) return false; gov.scale = s; ms.length = 0; skip = 8; apply(); return true; };
  function byClock() {
    const t = clock.read(); if (!t || t > 250) return;
    if (skip > 0) { skip--; return; }
    ms.push(t); if (ms.length < 30) return;
    ms.sort((a, b) => a - b); const p = ms[15]; ms.length = 0; gov.gpuMs = p;
    if (p > HIGH) {
      calm = 0; if (++over < 2 && p < 20) return;
      over = 0; if (raised) need = Math.min(120, need * 3); raised = false;
      step(Math.min(gov.scale - 0.05, gov.scale * Math.sqrt(Math.max(0, (AIM / p - 1 + PIX) / PIX))));
      return;
    }
    over = 0;
    if (gov.scale < 1 && p * (1 - PIX + PIX * ((gov.scale + 0.1) / gov.scale) ** 2) < ROOM) { if (++calm >= need) { calm = 0; raised = step(gov.scale + 0.1); } }
    else calm = 0;
  }
  function byFrames(dt) {
    if (grace > 0) { grace--; return; }
    n++; if (dt > 0.0185) late++; if (n < 45) return;
    const share = late / n; n = late = 0; if (locked > 0) { locked--; return; }
    if (before >= 0) { if (share > before * 0.7) { before = -1; locked = 80; step(1); return; } before = -1; }
    if (share > 0.08) { calm = 0; if (++bad >= 2) { bad = 0; before = share; if (raised) need = Math.min(120, need * 3); raised = false; step(gov.scale - 0.1); } }
    else { bad = 0; if (gov.scale < 1 && ++calm >= need * 3) { calm = 0; raised = step(gov.scale + 0.1); } }
  }
  gov.frame = (dt) => { if (clock.ok && !clock.off) byClock(); else if (dt > 0 && dt < 0.1) byFrames(dt); };
  return gov;
}

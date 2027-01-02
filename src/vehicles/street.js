// Street furniture that gives way. A vehicle that is quick enough knocks these over and drives on; what
// is not listed here (buildings, walls, trees, statues, lorries, ships, cranes) stops it.
// The props are CITY's instanced meshes: their colliders are taken out through G.world.colliders, and the
// instance that stood there is posed as it falls (its pool keeps its own copy of the data).
import * as THREE from 'three';

// m: weight that has to be moved (kg), v: least speed (m/s) that breaks it, c: height of its centre,
// up: how readily it leaves the ground (0 = topples about its foot), parts: [mesh name, search radius].
const KINDS = {
  bin: { m: 25, v: 2.2, c: 0.45, up: 1, parts: [['bin', 0.3]] },
  sign: { m: 40, v: 2.2, c: 0.9, up: 0.5, parts: [['plate', 0.3], ['board', 0.5]] },
  post: { m: 35, v: 2.2, c: 1.2, up: 0.3, parts: [] },
  bollard: { m: 45, v: 2.5, c: 0.4, up: 0.8, parts: [['bollard', 0.3]] },
  bench: { m: 60, v: 2.2, c: 0.4, up: 0.8, parts: [['bench', 0.3]] },
  barricade: { m: 50, v: 2.2, c: 0.6, up: 0.7, parts: [['barricade', 0.3]] },
  railing: { m: 70, v: 2.5, c: 0.55, up: 0.4, parts: [['railing', 0.4], ['garden', 0.4], ['paling', 0.4]] },
  cart: { m: 110, v: 2.5, c: 0.6, up: 0.7, parts: [['handcart', 0.3]] },
  stall: { m: 130, v: 2.5, c: 0.8, up: 0.5, parts: [['stall', 0.4], ['vada', 0.4], ['rack', 0.4], ['bags', 0.4], ['curio', 0.4], ['kiosk', 0.4], ['umbrella', 0.8], ['sign', 1.3]] },
  bikes: { m: 150, v: 2.8, c: 0.5, up: 0.3, parts: [['bikes', 0.3]] },
  cycle: { m: 20, v: 1.5, c: 0.5, up: 0.6, parts: [] }, // a parked bicycle: laid down by its own pool
  box: { m: 150, v: 4, c: 0.8, up: 0.2, parts: [['feeder', 0.3]] },
  planter: { m: 190, v: 3.5, c: 0.4, up: 0.2, parts: [['planter', 0.3], ['shrub', 1.3]] },
  cargo: { m: 200, v: 4, c: 0.6, up: 0.4, parts: [['cargo', 0.3]] },
  shelter: { m: 200, v: 5, c: 1.3, up: 0, parts: [['shelter', 2.6]] },
  lamp: { m: 190, v: 6, c: 4, up: 0, parts: [['lamp', 0.3], ['lamp2', 0.3], ['heritage', 0.3]] },
  signal: { m: 190, v: 6, c: 2, up: 0, parts: [['signal', 0.3], ['gantry', 0.3], ['disc', 1.2]] },
};
const OTHER = { m: 60, v: 2.2, c: 0.6, up: 0.5, parts: [] }; // anything else its owner marked breakable
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export function kindOf(q) {
  if (q.tag === 'planter' && q.type === 'circle') return null; // the masonry ring round a tree
  return KINDS[q.tag] || (q.breakable || q.tag === 'breakable' ? OTHER : null);
}
// Light vehicles need more speed to shift the heavy pieces.
export const minSpeed = (k, spec) => k.v * clamp(Math.sqrt(1000 / spec.mass), k.m > 100 ? 0.8 : 1, k.m > 100 ? 2 : 1.3);
// Share of its speed the vehicle loses: 5 % for a bin, 15 % for a lamp post, in an ordinary car.
export const lossOf = (k, spec) => { const f = 0.035 + k.m * 0.0006; return spec.twoWheeler ? Math.min(0.35, f * 2) : clamp(f * Math.sqrt(1100 / spec.mass), 0.02, 0.15); };

export function createStreet(G) {
  const live = [], all = [], byName = new Map(); // mesh name → { mesh, seen, recs }
  const M = new THREE.Matrix4(), A = new THREE.Matrix4(), B = new THREE.Matrix4(), Q = new THREE.Quaternion(), axis = new THREE.Vector3();
  let scanned = false;
  function meshes() {
    if (scanned) return; scanned = true;
    const want = new Set(); for (const k of Object.values(KINDS)) for (const [n] of k.parts) want.add(n);
    G.scene.traverse((o) => { if (o.isInstancedMesh && want.has(o.name) && !byName.has(o.name)) byName.set(o.name, { mesh: o, seen: -1, recs: [] }); });
  }
  const each = (e, x, z, r, fn) => { const a = e.mesh.instanceMatrix.array; for (let i = 0, n = e.mesh.count; i < n; i++) { const dx = a[i * 16 + 12] - x, dz = a[i * 16 + 14] - z; if (dx * dx + dz * dz < r * r) fn(i, a); } };

  // A fallen post is drawn from the same geometry in a material without its lit globes; its own instance is hidden.
  const dead = new Map(), DEAD = 12, deadM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.65, metalness: 0.05 });
  // The same buffers with the colour read as three numbers: the glow in the fourth means nothing here and would be a shader of its own.
  const plain = (g) => { const c = g.attributes.color; if (c?.itemSize !== 4 || !c.array) return g; const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setAttribute('color', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(c.array, 4), 3, 0, c.normalized)); q.setIndex(g.index); return q; };
  const fallen = (e) => { const d = new THREE.InstancedMesh(plain(e.mesh.geometry), deadM, DEAD); d.frustumCulled = false; d.name = 'fallen-' + e.mesh.name; d.next = 0; d.count = 0; d.visible = false; d.layers.mask = e.mesh.layers.mask; dead.set(e, d); G.scene.add(d); return d; };
  // One is made at start, hidden, so that its shader is built behind the loading screen.
  const warm = () => { meshes(); for (const e of byName.values()) if (/lamp/.test(e.mesh.name) && !dead.has(e)) { fallen(e); break; } };
  function lay(e, p, j) {
    let d = dead.get(e);
    if (!d) d = fallen(e); d.visible = true;
    p.dead ??= []; p.dead[j] ??= d.next++;
    d.setMatrixAt(p.dead[j] % DEAD, M); d.count = Math.min(DEAD, d.next); d.instanceMatrix.needsUpdate = true;
    M.makeScale(0, 0, 0).setPosition(p.x, -50, p.z);
  }
  // The glow of a lamp goes out with it: RENDER keeps every glow in one instanced quad (aPos.w = size,
  // aCol.a = 1 street lamp, 2 necklace lamp, 3 and up its reflection in the bay, at the same x and z).
  let glows = null;
  function douse(rec) {
    if (glows === null) { glows = false; G.scene.traverse((o) => { const a = o.geometry?.attributes; if (!glows && a?.aPos && a.aCol && o.renderOrder === 1010) glows = a; }); }
    if (!glows) return;
    if (!rec.glows) {
      rec.glows = []; const p = glows.aPos.array, c = glows.aCol.array;
      for (let i = 0, k = 0; k < p.length; i++, k += 4) if (p[k + 3] > 0 && c[k + 3] >= 1 && Math.abs(p[k] - rec.x) < 3.4 && Math.abs(p[k + 2] - rec.z) < 3.4 && Math.hypot(p[k] - rec.x, p[k + 2] - rec.z) < 3.4) rec.glows.push(i);
    }
    for (const i of rec.glows) { glows.aPos.array[i * 4 + 3] = 0; glows.aPos.addUpdateRange(i * 4, 4); }
    if (rec.glows.length) glows.aPos.needsUpdate = true;
  }
  // Would anything be seen to fall? Checked near the camera only: further off the pools hold no instances.
  function visible(q, k) {
    if (q.ref?.onBreak) return true;
    meshes();
    if (Math.hypot(q.x - G.camera.position.x, q.z - G.camera.position.z) > 40) return true;
    let n = 0; for (const [name, r] of k.parts) { const e = byName.get(name); if (e) each(e, q.x, q.z, r, () => n++); }
    return n > 0;
  }

  // Vehicle v strikes shape q of kind k. Call before the owner's onBreak.
  function strike(v, q, k) {
    meshes();
    const sp = Math.hypot(v.vel.x, v.vel.z) || 1, side = Math.sign((q.x - v.pos.x) * Math.cos(v.heading) + (q.z - v.pos.z) * Math.sin(v.heading)) || 1;
    const a = Math.atan2(v.vel.x, -v.vel.z) + side * (k.up ? 0.25 : 0.6), push = Math.min(sp, 24);
    const rec = { k, x: q.x, z: q.z, y0: v.gyMean ?? v.pos.y, dx: Math.sin(a), dz: -Math.cos(a), ox: 0, oz: 0, y: 0, a: 0, w: k.up ? 1.5 + push * 0.22 : 0.5 + push * 0.06, vh: push * (k.up ? 0.35 + 0.45 * k.up : 0.1), vy: k.up * (1 + push * 0.16), moved: true, parts: [] };
    for (const [name, r] of k.parts) {
      const e = byName.get(name); if (!e) continue;
      const own = !q.ref?.onBreak, s = v.speed < 0 ? -1.1 : 1.1; // otherwise its pool lays it 1.1 m along the car's nose
      const p = { e, r, own, base: [], slots: null, x: q.x, z: q.z, lx: own ? 0 : Math.sin(v.heading) * s, lz: own ? 0 : -Math.cos(v.heading) * s };
      each(e, q.x, q.z, r, (i, arr) => p.base.push(arr.slice(i * 16, i * 16 + 16)));
      rec.parts.push(p); e.recs.push({ rec, p });
    }
    live.push(rec); all.push(rec);
    if (all.length > 300) { const old = all.shift(); for (const p of old.parts) p.e.recs = p.e.recs.filter((o) => o.rec !== old); }
  }

  function step(dt) {
    for (let i = live.length - 1; i >= 0; i--) {
      const r = live[i], k = r.k; let rest = false;
      r.ox += r.dx * r.vh * dt; r.oz += r.dz * r.vh * dt;
      if (!k.up) { // a post: over it goes, faster and faster, about its foot
        r.vh *= 1 - 1.5 * dt; r.w += (9.81 / (k.c * 1.4)) * Math.sin(Math.max(0.12, r.a)) * dt; r.a += r.w * dt;
        if (r.a > 1.53) {
          r.a = 1.53; r.w = r.w > 0.7 ? -r.w * 0.18 : 0; rest = !r.w;
          if (!r.thud) { r.thud = true; G.render?.particles?.emit?.('dust', r.x + r.ox + r.dx * k.c, r.y0 + 0.3, r.z + r.oz + r.dz * k.c, { count: 5 }); }
        }
      } else {
        r.vy -= 9.81 * dt; r.y += r.vy * dt; r.a += r.w * dt;
        if (r.y <= 0) {
          r.y = 0;
          if (r.vy < -1.2) { r.vy *= -0.32; r.vh *= 0.65; r.w *= 0.6; }
          else { const flat = (Math.floor(r.a / Math.PI) + 0.5) * Math.PI; r.vy = 0; r.vh *= Math.max(0, 1 - 5 * dt); r.w = (flat - r.a) * 7; rest = r.vh < 0.05 && Math.abs(flat - r.a) < 0.01; }
        }
      }
      r.moved = true;
      if (rest) live.splice(i, 1);
    }
  }

  // Lays the falling pieces over what their pools wrote for this frame. Runs from updateMatrixWorld: after
  // every system's frame() and before anything is uploaded or drawn.
  function pose() {
    for (const e of byName.values()) {
      if (!e.recs.length) continue;
      const at = e.mesh.instanceMatrix, fresh = at.version !== e.seen; // the pool has compacted again
      for (const { rec, p } of e.recs) {
        if (fresh || !p.slots) {
          p.slots = [];
          if (!p.own) each(e, p.x + p.lx, p.z + p.lz, p.r, (i) => p.slots.push(i));
          if (!p.slots.length) each(e, p.x, p.z, p.r, (i, arr) => { p.slots.push(i); if (p.own && p.base.length < p.slots.length) p.base.push(arr.slice(i * 16, i * 16 + 16)); });
        } else if (!rec.moved) continue;
        const n = Math.min(p.slots.length, p.base.length); if (!n) continue;
        const c = rec.k.c, s = Math.sin(rec.a), fall = rec.k.up ? 0 : c * s;
        A.makeRotationFromQuaternion(Q.setFromAxisAngle(axis.set(rec.dz, 0, -rec.dx), rec.a));
        A.setPosition(rec.x + rec.ox + rec.dx * fall, rec.y0 + rec.y + c * Math.abs(Math.cos(rec.a)) + 0.22 * Math.abs(s), rec.z + rec.oz + rec.dz * fall);
        A.multiply(B.makeTranslation(-rec.x, -(rec.y0 + c), -rec.z));
        for (let j = 0; j < n; j++) { M.fromArray(p.base[j]).premultiply(A); if (rec.k === KINDS.lamp) lay(e, p, j); M.toArray(at.array, p.slots[j] * 16); at.addUpdateRange(p.slots[j] * 16, 16); }
        at.needsUpdate = true;
      }
      e.seen = at.version;
    }
    for (const r of all) { if (r.moved && r.k === KINDS.lamp) douse(r); r.moved = false; }
  }
  const hook = new THREE.Object3D(); hook.name = 'street-knock'; hook.matrixAutoUpdate = false;
  hook.updateMatrixWorld = () => { if (all.length) pose(); };
  G.scene.add(hook);
  return { strike, visible, step, warm, records: all };
}

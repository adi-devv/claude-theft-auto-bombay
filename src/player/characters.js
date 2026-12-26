// G.characters: creates people. One draw call each: a skinned mesh sharing its outfit's
// geometry buffers, with its own colour attribute. Disposed characters are pooled.
import * as THREE from 'three';
import { makeStream } from '../core/rng.js';
import { outfitGeometry, outfitInfo, OUTFITS, BONES, PARENT, JOINT, B, SLOT } from './body.js';
import { SKIN, HAIR, TOPS, BOTTOMS, swatch, traits } from './looks.js';
import { characterDetail, PRINT } from './detail.js';
import { CLIPS, POSE_LEN, evalClip, strideLength } from './clips.js';

const PANTS = BOTTOMS;
const SARIS = [[0xb3202f, 0xe0a63a], [0x0f6b5c, 0xe7c65a], [0x6a2478, 0xd9a441], [0xd9691e, 0x7a1f2a], [0x1f4e8c, 0xd7c9a0], [0xc93d6e, 0xf0d9a0], [0x3c7a35, 0xd6402f], [0xe0b02e, 0x8c2147]];
const BRIGHT = [0xc2335a, 0x2f8f86, 0xd98a2b, 0x6a5fb0, 0xe3dcc8, 0x3f7fbe, 0xb84a32, 0x7aa35a, 0xe8c9cf];
const KURTAS = [0xe9e4d6, 0xd9cdb0, 0xa9bcc8, 0xc7b0a0, 0x8a9a7c, 0xf0ede6, 0x7b6a82];
const c0 = new THREE.Color();

export function createCharacters(G) {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, side: THREE.DoubleSide });
  material.name = 'character'; material.onBeforeCompile = characterDetail; material.customProgramCacheKey = () => 'character';
  // Pushing the shadow-map depth back a little stops cloth shadowing itself.
  const depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 6 });
  const pool = new Map();
  const stats = { live: 0, created: 0 };
  let auto = 1;

  function lookFor(role, r) {
    const female = r.chance(0.42);
    switch (role) {
      case 'cop': case 'police': return 'police';
      case 'cricketer': return 'cricket';
      case 'vendor': return r.pick(['vendor', 'vendorB', 'kurtaB', 'sariB', 'vendor', 'shirtOld']);
      case 'driver': return r.pick(['shirt', 'shirtOld', 'teeB', 'kurtaB', 'officeB']);
      case 'thug': return r.pick(['thug', 'tee', 'shirtQuiff', 'thug']);
      case 'player': case 'hero': return 'hero';
      case 'mission': return r.pick(['office', 'kurta', 'thug', 'officeW']);
      default: return female ? r.pick(['sari', 'sariB', 'salwar', 'salwar', 'jeansW', 'jeansW', 'officeW']) : r.pick(['shirt', 'shirt', 'shirtQuiff', 'shirtOld', 'tee', 'teeB', 'office', 'officeB', 'kurta', 'kurtaB']);
    }
  }
  function colours(outfit, role, r, pal = {}) {
    const c = { skin: r.pick(SKIN), hair: outfit === 'shirtOld' || r.chance(0.08) ? 0x6f6a66 : r.pick(HAIR.slice(0, 5)), shoe: r.pick([0x1a1512, 0x2c2019, 0x46342a, 0x111214, 0x8f8b84]), white: 0xe6e1d8, sole: r.pick([0x1a1614, 0x2a221c, 0xd8d4ca]), belt: 0x1d1611, accent: r.pick(BRIGHT), top: r.pick(TOPS), bottom: r.pick(PANTS), cap: 0xf0ede4 };
    if (/office/.test(outfit)) { c.top = r.pick([0xe8e6df, 0xc9d6e4, 0xdfe3e8, 0xb7c6d8, 0xe6d7d2]); c.bottom = r.pick([0x23262d, 0x33343a, 0x3b3530]); c.accent = 0xb8b4a8; }
    if (/kurta/.test(outfit)) { c.top = r.pick(KURTAS); c.bottom = 0xe6e2d8; c.shoe = 0x4a3324; c.accent = 0xb99b55; }
    if (/^sari/.test(outfit)) { const s = r.pick(SARIS); c.bottom = s[0]; c.accent = s[1]; c.top = r.pick([s[1], s[0], 0x2a1d2c]); }
    if (outfit === 'salwar') { c.top = r.pick(BRIGHT); c.accent = r.pick(BRIGHT); c.bottom = r.pick([0xe8e2d4, 0x2b2933, c.accent]); }
    if (outfit === 'jeansW') { c.top = r.pick(BRIGHT); c.bottom = r.pick([0x2f4666, 0x1f2836, 0x55688a]); }
    if (outfit === 'police') { c.top = c.bottom = 0x9a7f4e; c.belt = 0x4a2717; c.cap = 0x1c2a52; c.shoe = 0x3a1d12; c.accent = 0xd9b13c; }
    if (outfit === 'cricket') { c.top = 0xf0eee6; c.bottom = 0xeceae1; c.cap = r.pick([0x1c3f7c, 0x7c1f2c, 0x1f5a3c]); c.shoe = 0xe9e7e0; }
    if (/vendor/.test(outfit)) { c.accent = r.pick([0xb8322a, 0xd8d2c0, 0x3f7a4c]); if (outfit === 'vendorB') c.bottom = r.pick([0x3f5f7a, 0x7a3b32, 0xd9d2bf, 0x4c6b46]); c.shoe = 0x5a4030; }
    if (outfit === 'thug') { c.top = r.pick([0x15161a, 0x5a1616, 0x2a2f3a, 0xd9d9d6]); c.bottom = r.pick([0x1d2330, 0x24211e]); }
    if (outfit === 'hero') { c.skin = 0xa26d4a; c.hair = 0x120e0c; c.top = 0x6b4630; c.white = 0xe4dfd2; c.bottom = 0x3a5478; c.shoe = 0xc9c3b6; c.sole = 0xe8e4da; c.belt = 0xa7a196; }
    if (/office|police/.test(outfit)) { c.sole = 0x15110e; c.shoe = r.pick([0x1a1512, 0x2c1c14, 0x111214]); }
    if (pal) {
      const p = { ...pal };
      if (role !== 'cop' && p.top !== undefined && p.bottom !== undefined) { p.top = swatch(p.top); p.bottom = swatch(p.bottom); const t = traits(p.top, p.bottom); c.skin = SKIN[t.skin]; c.hair = HAIR[t.hair]; }
      if (/^sari/.test(outfit) && p.top !== p.bottom) c.accent = p.top;
      Object.assign(c, p);
      if (/kurta/.test(outfit)) c.bottom = 0xe6e2d8;
    }
    return c;
  }

  // Print and grooming for each slot (detail.js).
  function details(outfit, r) {
    const o = outfitInfo(outfit), shirt = r.pick(['plain', 'plain', 'stripe', 'check', 'check', 'print']);
    const top = o.jacket ? 'leather' : /^office/.test(outfit) ? r.pick(['plain', 'plain', 'stripe']) : /police|cricket|vendorB|kurta|sari/.test(outfit) ? 'plain' : /salwar|jeansW/.test(outfit) ? r.pick(['print', 'plain', 'print']) : /^tee|thug/.test(outfit) ? r.pick(['plain', 'band', 'plain']) : outfit === 'vendor' ? r.pick(['check', 'plain', 'stripe']) : shirt;
    return {
      skin: o.female ? 8 : o.moustache ? 6 : Math.floor(r.range(o.beard ? 3 : 1, 6)), top: PRINT[top] + (o.collar && !o.jacket ? 8 : 0),
      bottom: PRINT[o.sari ? 'drape' : o.lungi ? 'check' : /jeans|tee|thug|hero|Quiff/.test(outfit) ? 'denim' : 'plain'], accent: outfit === 'vendor' ? PRINT.check : o.dupatta ? PRINT.print : 0,
    };
  }
  function buildMesh(outfit) {
    const own = (src) => { const g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'skinIndex', 'skinWeight']) g.setAttribute(n, src.attributes[n]); g.setIndex(src.index); g.setAttribute('color', new THREE.BufferAttribute(new Uint16Array(src.attributes.position.count * 4), 4, true)); g.userData = src.userData; return g; };
    const g = own(outfitGeometry(outfit)), mid = own(outfitGeometry(outfit, 2));
    const bones = BONES.map((n) => { const b = new THREE.Bone(); b.name = n; return b; });
    for (let i = 0; i < bones.length; i++) { const p = PARENT[i], J = JOINT[i]; if (p < 0) bones[i].position.set(...J); else { bones[i].position.set(J[0] - JOINT[p][0], J[1] - JOINT[p][1], J[2] - JOINT[p][2]); bones[p].add(bones[i]); } }
    const mesh = new THREE.SkinnedMesh(g, material);
    mesh.add(bones[0]); mesh.updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(bones));
    mesh.customDepthMaterial = depthMat; mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.5);
    mesh.boundingBox = new THREE.Box3(new THREE.Vector3(-1.2, -0.3, -1.2), new THREE.Vector3(1.2, 2.2, 1.2));
    const grips = {};
    for (const [side, bn] of [['right', B.handR], ['left', B.handL]]) { const o = new THREE.Object3D(); o.name = `grip-${side}`; o.position.set(side === 'right' ? 0.0 : -0.0, -0.085, -0.03); o.rotation.x = -Math.PI / 2; bones[bn].add(o); grips[side] = o; }
    return { mesh, bones, grips, outfit, full: g, mid };
  }

  const eul = new THREE.Euler();
  class Character {
    constructor(rig, o, r) {
      this.rig = rig; this.root = rig.mesh; this.outfit = rig.outfit; this.female = !!rig.mesh.geometry.userData.female;
      this.seedInfo = { o: r.next() * 6.28, sg: r.sign(), female: this.female, v: o.still ? 0 : Math.floor(r.next() * 6) };
      this.clip = 'idle'; this.t = r.next() * 10; this.speedMul = 1; this.fadeT = 1; this.fadeD = 0.001; this.finished = false;
      this.ctx = { speed: 0, phase: r.next(), aimPitch: 0, steer: 0, bike: false, count: 0 };
      this.from = new Float32Array(POSE_LEN); this.cur = new Float32Array(POSE_LEN); this.tgt = new Float32Array(POSE_LEN);
      const h = o.build?.height ?? (this.female ? r.range(0.9, 0.97) : r.range(0.95, 1.05)), w = o.build?.width ?? r.range(0.95, 1.1);
      this.scale = h; this.root.scale.set(h * w, h, h * w);
      this.disposed = false; this.near = !!o.near;
      this.update(0, 0);
    }
    set aimPitch(v) { this.ctx.aimPitch = v; }
    get aimPitch() { return this.ctx.aimPitch; }
    set steer(v) { this.ctx.steer = v; }
    set bike(v) { this.ctx.bike = v; }
    // Calling play() every step with the same clip is fine: it only restarts finished one-shots.
    play(name, { fade = 0.15, loop, speed = 1, restart = false } = {}) {
      const c = CLIPS[name] || CLIPS.idle;
      this.speedMul = speed;
      if (this.clip === name && !restart) { if (c.loop || c.hold || !this.finished) { if (!(name.startsWith('fire') && this.t > 0.08)) return this; } }
      this.from.set(this.cur); this.fadeT = 0; this.fadeD = Math.max(0.001, fade);
      this.clip = CLIPS[name] ? name : 'idle'; this.finished = false; this.ctx.count++;
      this.t = c.loop && !c.period ? this.seedInfo.o * 3 : 0; this.loopOverride = loop;
      return this;
    }
    update(dt, speed = 0) {
      if (!this.near && G.camera) { // full detail within about 11 m at the normal lens
        const d = this.root.position.distanceTo(G.camera.position) * Math.tan((G.camera.fov || 55) * 0.00873) * 1.92, g = this.root.geometry;
        if (d < 11 ? g !== this.rig.full : d > 12.5 && g !== this.rig.mid) this.root.geometry = d < 11 ? this.rig.full : this.rig.mid;
      }
      const x = this.ctx, c = CLIPS[this.clip];
      x.speed += (speed - x.speed) * Math.min(1, dt * 12 + (dt === 0 ? 1 : 0));
      const v = Math.max(x.speed, this.clip === 'walk' ? 0.5 : this.clip === 'run' ? 2.6 : this.clip === 'sprint' ? 5.2 : this.clip === 'flee' ? 3.4 : 0);
      x.phase = (x.phase + (v / (strideLength(v) * this.scale)) * dt) % 1;
      this.t += dt * this.speedMul;
      if (!c.loop && this.t >= c.dur) { if (this.loopOverride) this.t %= c.dur; else { this.t = c.dur; this.finished = true; } }
      evalClip(this.clip, this.t, this.seedInfo, x, this.tgt);
      let w = 1;
      if (this.fadeT < this.fadeD) { this.fadeT += dt; const u = Math.min(1, this.fadeT / this.fadeD); w = u * u * (3 - 2 * u); }
      const cur = this.cur, a = this.from, b = this.tgt;
      if (w >= 1) cur.set(b); else for (let i = 0; i < POSE_LEN; i++) cur[i] = a[i] + (b[i] - a[i]) * w;
      const bones = this.rig.bones;
      for (let i = 0; i < 17; i++) { eul.set(cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]); bones[i].quaternion.setFromEuler(eul, false); }
      const H = JOINT[0]; bones[0].position.set(H[0] + cur[51], H[1] + cur[52], H[2] + cur[53]);
    }
    hand(side = 'right') { return this.rig.grips[side === 'left' ? 'left' : 'right']; }
    setPose(px, py, pz, heading = 0) { this.root.position.set(px, py, pz); this.root.rotation.set(0, -heading, 0); }
    dispose() {
      if (this.disposed) return;
      this.disposed = true; stats.live--;
      this.root.removeFromParent();
      for (const s of ['left', 'right']) this.rig.grips[s].clear();
      let p = pool.get(this.outfit); if (!p) pool.set(this.outfit, (p = [])); p.push(this.rig);
    }
  }

  function create({ seed, role = 'civilian', build = null, palette = null, outfit = null } = {}) {
    const r = makeStream((((seed ?? auto++ * 7919) >>> 0) ^ Math.imul(G.rng.seed + 1, 2654435761)) >>> 0);
    for (let i = 0; i < 3; i++) r.next();
    let name = outfit || lookFor(role, r);
    if (role === 'civilian' && palette?.top !== undefined) { // the same person the crowd was drawing
      const t = traits(swatch(palette.top), swatch(palette.bottom));
      if (!outfitInfo(name).female) name = t.kurta ? r.pick(['kurta', 'kurtaB']) : /kurta/.test(name) ? 'shirt' : name; else if (outfit === 'sari' && r.chance(0.5)) name = 'sariB';
    }
    const det = details(name, r), col = colours(name, role, r, palette);
    const rig = pool.get(name)?.pop() || buildMesh(name);
    const lut = [];
    for (const [n, i] of Object.entries(SLOT)) { c0.set(col[n] ?? 0xff00ff); lut[i] = [c0.r * 65535, c0.g * 65535, c0.b * 65535, i * 16 + (det[n] || 0)]; }
    for (const g of [rig.full, rig.mid]) { const slots = g.userData.slots, arr = g.attributes.color.array; for (let i = 0; i < slots.length; i++) { const q = lut[slots[i]]; arr[i * 4] = q[0]; arr[i * 4 + 1] = q[1]; arr[i * 4 + 2] = q[2]; arr[i * 4 + 3] = q[3]; }
    g.attributes.color.needsUpdate = true; }
    rig.mesh.geometry = role === 'player' ? rig.full : rig.mid;
    rig.mesh.visible = true; rig.mesh.position.set(0, 0, 0); rig.mesh.quaternion.identity(); rig.mesh.name = `person-${name}`;
    stats.live++; stats.created++;
    const ch = new Character(rig, { build, still: role === 'player', near: role === 'player' }, r);
    G.scene.add(ch.root);
    return ch;
  }
  // Build every outfit up front: on demand it hitches the first time each one appears.
  const t0 = performance.now(); for (const o of OUTFITS) { outfitGeometry(o); outfitGeometry(o, 2); } stats.prebuildMs = Math.round(performance.now() - t0);
  return { create, stats, clips: Object.keys(CLIPS) };
}

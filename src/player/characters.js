// G.characters: creates people. One draw call each: a skinned mesh sharing its outfit's
// geometry buffers, with its own colour attribute. Disposed characters are pooled.
import * as THREE from 'three';
import { makeStream } from '../core/rng.js';
import { helmetGeometry, outfitGeometry, readyGeometry, buildInBackground, outfitInfo, OUTFITS, BONES, PARENT, JOINT, B, SLOT } from './body.js';
import { SKIN, HAIR, TOPS, BOTTOMS, swatch, traits, BUILD } from './looks.js';
import { characterDetail, PRINT } from './detail.js';
import { weaponGeometry } from './guns.js';
import { CLIPS, PUNCH_AT, POSE_LEN, evalClip, strideLength, stepOf, FLOOR } from './clips.js';
import { Footing, duckLegs } from './legs.js';
import { MOOD_OF_CLIP, MOOD_OF_ACT, moodOfLine, moodStep } from './mood.js';
import { eyeOf, zoomOf } from './standins.js';
import { ACTS, evalAct, FIDGETS, FIDGETS_F, IDLY } from './acts.js';

const PANTS = BOTTOMS;
const SARIS = [[0xb3202f, 0xe0a63a], [0x0f6b5c, 0xe7c65a], [0x6a2478, 0xd9a441], [0xd9691e, 0x7a1f2a], [0x1f4e8c, 0xd7c9a0], [0xc93d6e, 0xf0d9a0], [0x3c7a35, 0xd6402f], [0xe0b02e, 0x8c2147]];
const BRIGHT = [0xc2335a, 0x2f8f86, 0xd98a2b, 0x6a5fb0, 0xe3dcc8, 0x3f7fbe, 0xb84a32, 0x7aa35a, 0xe8c9cf];
const KURTAS = [0xe9e4d6, 0xd9cdb0, 0xa9bcc8, 0xc7b0a0, 0x8a9a7c, 0xf0ede6, 0x7b6a82];
const LIDS = [0xb8241f, 0x1b3f7a, 0xe4e1d8, 0x24272c, 0xd9912b, 0x2c6b4a];
const c0 = new THREE.Color(), AUX = B.aux, MOOD = B.mood;
// How far the fingers close, [knuckles, middle joints] for the right hand then the left.
const REST = [0.3, 0.42, 0.34, 0.46], CURL = {
  walk: [0.35, 0.5, 0.35, 0.5], run: [0.95, 1.1, 0.95, 1.1], sprint: [0.6, 0.8, 0.6, 0.8], flee: [0.1, 0.2, 0.1, 0.2], punch: [1.45, 1.6, 1.45, 1.6], cover: [0.6, 0.8, 0.6, 0.8], coverHigh: [0.7, 0.9, 0.7, 0.9],
  aimPistol: [1.2, 1.35, 1.0, 1.1], firePistol: [1.2, 1.35, 1.0, 1.1], aimLong: [1.2, 1.35, 1.0, 1.2], fireLong: [1.2, 1.35, 1.0, 1.2], reload: [1.2, 1.35, 0.8, 0.9], sitCar: [1.1, 1.3, 1.1, 1.3], sitBike: [1.2, 1.4, 1.2, 1.4], bat: [1.25, 1.5, 1.25, 1.5], bowl: [0.7, 0.8, 0.3, 0.4],
  handsUp: [0.02, 0.05, 0.02, 0.05], arrest: [0.3, 0.35, 0.3, 0.35], escort: [0.75, 0.85, 0.75, 0.85], hit: [0.15, 0.3, 0.15, 0.3], cower: [0.3, 0.4, 0.3, 0.4], phone: [0.9, 1.1, 0.3, 0.4], eat: [0.95, 0.9, 0.3, 0.4], talk: [0.12, 0.25, 0.2, 0.35], vend: [0.6, 0.7, 0.5, 0.6], pullOut: [1.0, 1.2, 1.0, 1.2], openDoor: [0.9, 1.1, 0.3, 0.4], hang: [1.35, 1.5, 0.25, 0.35], dead: [0.45, 0.6, 0.45, 0.6], swing: [1.35, 1.55, 1.35, 1.55], stab: [1.35, 1.55, 0.9, 1.1], throwOver: [1.1, 1.2, 0.3, 0.4], fall: [0.1, 0.2, 0.1, 0.2],
};
// Holds, in the person's own frame (metres, facing −Z): where the gun's grip is, which way the
// barrel points (yaw, pitch, on top of the aim), and the left hand in the gun's frame: palm
// centre, finger direction and palm normal. Both arms are then solved to reach it.
const HOLDS = {
  pistol: { at: [0.025, 1.485, -0.47], yaw: 0, pitch: 0, l: [-0.02, -0.052, -0.012], f: [0.42, -0.3, -0.86], n: [0.86, 0.12, 0.4], poleR: [0.75, -1, 0.1], poleL: [-0.75, -1, 0.1] },
  long: { at: [0.105, 1.43, -0.30], yaw: 0, pitch: 0, l: [0.004, 0.042, -0.25], f: [0.9, 0.16, -0.42], n: [0.12, 0.97, 0.2], poleR: [0.9, -1, 0.2], poleL: [-0.35, -1, 0.1] },
  carry: { at: [0.17, 1.06, -0.19], yaw: 0.85, pitch: -0.42, l: [0.004, 0.042, -0.245], f: [0.9, 0.16, -0.42], n: [0.12, 0.97, 0.2], poleR: [0.8, -0.6, 0.9], poleL: [-0.8, -0.8, 0.3] },
  cover: { at: [0.04, 0.84, -0.44], yaw: 0, pitch: 0.85, short: 1, l: [-0.02, -0.052, -0.012], f: [0.42, -0.3, -0.86], n: [0.86, 0.12, 0.4], poleR: [0.9, -1, 0.2], poleL: [-0.9, -1, 0.2] },
  ready: { at: [0.07, 1.3, -0.25], yaw: 0.2, pitch: 1.1, short: 1, l: [-0.02, -0.052, -0.012], f: [0.42, -0.3, -0.86], n: [0.86, 0.12, 0.4], poleR: [0.7, -1, 0.3], poleL: [-0.7, -1, 0.3] },
  coverLong: { at: [0.16, 0.74, -0.32], yaw: 0.5, pitch: 0.75, l: [0.004, 0.042, -0.25], f: [0.9, 0.16, -0.42], n: [0.12, 0.97, 0.2], poleR: [0.9, -0.8, 0.5], poleL: [-0.8, -0.8, 0.2] },
};
const HOLD_OF = { aimLong: 'long', fireLong: 'long', aimPistol: 'pistol', firePistol: 'pistol' }, CARRY = { idle: 1, walk: 1, run: 1, sprint: 1 };
const WETS = { idle: 1, walk: 1, run: 1, sprint: 0.6, talk: 1, phone: 1, flee: 0.6 }, STAND_FOR = 6.5, STANCES = [0, 2, 0, 1, 3], sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const LOOKS = { idle: 1, walk: 1, run: 1, talk: 1, phone: 1, vend: 1, sit: 1, sitGround: 1, handsUp: 1, eat: 1, lean: 1 }, NOACT = /^(dead|die|still|fall|sitCar|sitBike|clutch|crawl|cower)/, wrapA = (a) => a - Math.PI * 2 * Math.floor((a + Math.PI) / (Math.PI * 2));
const GRIP_AT = new THREE.Vector3(-0.027, -0.076, -0.036), PIVOT_Y = 1.4; // the weapon's origin in the right hand; the aim turns about shoulder height
const dV = (a, b) => new THREE.Vector3(JOINT[b][0] - JOINT[a][0], JOINT[b][1] - JOINT[a][1], JOINT[b][2] - JOINT[a][2]);
const UPPER = dV(B.armL, B.foreL), FORE = dV(B.foreL, B.handL), L1 = UPPER.length(), L2 = FORE.length(); UPPER.normalize(); FORE.normalize();
const mir = (v) => new THREE.Vector3(-v.x, v.y, v.z), UPPER_ = { [B.armL]: UPPER, [B.armR]: mir(UPPER) }, FORE_ = { [B.armL]: FORE, [B.armR]: mir(FORE) }, ARM_R = [B.armR, B.foreR, B.handR], ARM_L = [B.armL, B.foreL, B.handL];
const TURN_R = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2), PALM_L = new THREE.Vector3(0.013, -0.075, -0.004), hG = new THREE.Vector3(), hT = new THREE.Vector3(), hQ = new THREE.Quaternion(), hR = new THREE.Quaternion(), hM = new THREE.Matrix4(), qd = new THREE.Quaternion();

const POLE_R = [0.9, -1, 0.5], POLE_L = [-0.9, -1, 0.5];
const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, side: THREE.DoubleSide, blending: THREE.CustomBlending }); // blended so a person in the camera's way fades smoothly; opaque at alpha 1
material.defines = { ...material.defines, SB_SKIN: '( cSlot < 0.5 ? 0.1 : 0.0 )' }; // how far light bleeds red into skin (render/shared.js)
material.name = 'character'; material.onBeforeCompile = characterDetail; material.customProgramCacheKey = () => 'character';
material.shadowSide = THREE.BackSide; // only the far side casts: a lit face can never speckle itself with its own shadow
// A person of one triangle, for the renderer to have this shader built with (the longest in the game:
// seven seconds on a first visit) while the city goes up, long before there are people.
export function shaderSample() {
  const g = new THREE.BufferGeometry(); for (const [k, n, T, norm] of [['position', 3, Float32Array], ['normal', 3, Float32Array], ['skinIndex', 4, Uint8Array], ['skinWeight', 4, Float32Array], ['color', 4, Uint16Array, true]]) g.setAttribute(k, new THREE.BufferAttribute(new T(n * 3), n, !!norm));
  const m = new THREE.SkinnedMesh(g, material); m.bind(new THREE.Skeleton([new THREE.Bone()])); m.castShadow = m.receiveShadow = true; return m;
}
export function createCharacters(G) {
  const depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 6 });
  const pool = new Map(), fresh = { step: -1, n: 0, x: 0, z: 0, cut: 0 };
  const stats = { live: 0, created: 0 };
  let auto = 1, helmetGeo = null;

  function lookFor(role, r) {
    const female = r.chance(0.42);
    switch (role) {
      case 'cop': case 'police': return r.pick(['police', 'policeB', 'policeC', 'police', 'policeB', 'policeW']);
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
    const c = { skin: r.pick(SKIN), hair: outfit === 'shirtOld' || r.chance(0.08) ? 0x6f6a66 : r.pick(HAIR.slice(0, 5)), shoe: outfitInfo(outfit).foot === 'sandal' ? r.pick([0x1c120c, 0x2a170d, 0x0f0e0e]) : r.pick([0x1a1512, 0x2c2019, 0x46342a, 0x111214, 0x8f8b84]), white: 0xe6e1d8, sole: r.pick([0x1a1614, 0x2a221c, 0xd8d4ca]), belt: 0x1d1611, accent: r.pick(BRIGHT), top: r.pick(TOPS), bottom: r.pick(PANTS), cap: 0xf0ede4 };
    if (/office/.test(outfit)) { c.top = r.pick([0xe8e6df, 0xc9d6e4, 0xdfe3e8, 0xb7c6d8, 0xe6d7d2]); c.bottom = r.pick([0x23262d, 0x33343a, 0x3b3530]); c.accent = 0xb8b4a8; }
    if (/kurta/.test(outfit)) { c.top = r.pick(KURTAS); c.bottom = 0xe6e2d8; c.shoe = 0x21130b; c.accent = 0xb99b55; }
    if (/^sari/.test(outfit)) { const s = r.pick(SARIS); c.bottom = s[0]; c.accent = s[1]; c.top = r.pick([s[1], s[0], 0x2a1d2c]); }
    if (/^salwar/.test(outfit)) { c.top = r.pick(BRIGHT); c.accent = r.pick(BRIGHT); c.bottom = r.pick([0xe8e2d4, 0x2b2933, c.accent]); }
    if (outfit === 'salwarScarf') c.accent = r.pick([0x1d2a3a, 0x5b2333, 0x2d5a50, 0x8a6f8f, 0x2a2528, 0xb7906a]);
    if (outfit === 'shirtTurban') c.cap = r.pick([0xc4581f, 0x1d2f5c, 0x7a1626, 0xd8a63a, 0x26282c]);
    if (/^jeans/.test(outfit)) { c.top = r.pick(BRIGHT); c.bottom = r.pick([0x2f4666, 0x1f2836, 0x55688a]); }
    if (/^police/.test(outfit)) { c.top = c.bottom = 0x9a7f4e; c.belt = 0x4a2717; c.cap = 0x1c2a52; c.shoe = 0x3a1d12; c.accent = 0xd9b13c; if (outfit === 'policeC') { c.cap = 0x8f7546; c.top = c.bottom = 0xa68a57; c.belt = 0x5a2a16; } else if (outfit !== 'police') c.cap = outfit === 'policeW' ? 0x1c2a52 : 0x5a1f22; }
    if (outfit === 'cricket') { c.top = 0xf0eee6; c.bottom = 0xeceae1; c.cap = r.pick([0x1c3f7c, 0x7c1f2c, 0x1f5a3c]); c.shoe = 0xe9e7e0; }
    if (/vendor/.test(outfit)) { c.accent = r.pick([0xb8322a, 0xd8d2c0, 0x3f7a4c]); if (outfit === 'vendorB') c.bottom = r.pick([0x3f5f7a, 0x7a3b32, 0xd9d2bf, 0x4c6b46]); c.shoe = 0x1c120c; c.sole = 0x120d0a; }
    if (outfit === 'thug') { c.top = r.pick([0x15161a, 0x5a1616, 0x2a2f3a, 0xd9d9d6]); c.bottom = r.pick([0x1d2330, 0x24211e]); }
    if (outfit === 'hero') { c.skin = 0xa87350; c.hair = 0x15100d; c.top = 0x1d5a5c; c.white = 0xe4dfd2; c.bottom = 0x35496a; c.shoe = 0xc9c3b6; c.sole = 0xe8e4da; c.belt = 0xa7a196; }
    if (/office|police/.test(outfit)) { c.sole = 0x15110e; c.shoe = r.pick([0x1a1512, 0x2c1c14, 0x111214]); }
    if (pal) {
      const p = { ...pal };
      if (role !== 'cop' && p.top !== undefined && p.bottom !== undefined) { p.top = swatch(p.top); p.bottom = swatch(p.bottom); const t = traits(p.top, p.bottom); c.skin = SKIN[t.skin]; c.hair = HAIR[t.hair]; }
      if (/^sari/.test(outfit) && p.top !== p.bottom) c.accent = p.top;
      Object.assign(c, p);
      if (/kurta/.test(outfit)) c.bottom = 0xe6e2d8;
    }
    c.beard = c.hair; c.pallu = c.bottom; c.nail = c.skin; c.eye = 0xd8d0c8;
    return c;
  }

  // Print and grooming for each slot (detail.js).
  function details(outfit, r) {
    const o = outfitInfo(outfit), shirt = r.pick(['plain', 'plain', 'stripe', 'check', 'check', 'print']);
    const top = o.jacket ? 'leather' : /^office/.test(outfit) ? r.pick(['plain', 'plain', 'stripe']) : /police|cricket|vendorB|kurta|sari/.test(outfit) ? 'plain' : /salwar|jeans/.test(outfit) ? r.pick(['print', 'plain', 'print']) : /^tee|thug/.test(outfit) ? r.pick(['plain', 'band', 'plain']) : outfit === 'vendor' ? r.pick(['check', 'plain', 'stripe']) : shirt;
    return {
      hair: Math.round((o.recede || 0) * 3) + (o.female ? 8 : 0), skin: o.female ? (o.scarf || o.police ? 9 : 8) : o.moustache ? 6 : Math.floor(r.range(o.beard ? 3 : 1, 6)), top: PRINT[top] + (o.collar && !o.jacket ? 8 : 0),
      bottom: PRINT[o.sari ? 'drape' : o.lungi ? 'check' : /jeans|tee|thug|hero|Quiff/.test(outfit) ? 'denim' : 'plain'], accent: outfit === 'vendor' ? PRINT.check : o.dupatta ? PRINT.print : 0,
    };
  }
  function buildMesh(outfit) {
    const own = (src) => { const g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'skinIndex', 'skinWeight']) g.setAttribute(n, src.attributes[n]); g.setIndex(src.index); g.setAttribute('color', new THREE.BufferAttribute(new Uint16Array(src.attributes.position.count * 4), 4, true)); g.userData = src.userData; return g; };
    const mid = own(outfitGeometry(outfit, 2)), near = readyGeometry(outfit);
    const bones = BONES.map((n) => { const b = new THREE.Bone(); b.name = n; return b; }), aux = bones[AUX];
    for (const q of [aux, bones[MOOD]]) q.matrixAutoUpdate = q.matrixWorldAutoUpdate = false; // outside the hierarchy: it only carries numbers to the shader
    for (let i = 0; i < BONES.length; i++) { if (i === AUX || i === MOOD) continue; const p = PARENT[i], J = JOINT[i]; if (p < 0) bones[i].position.set(...J); else { bones[i].position.set(J[0] - JOINT[p][0], J[1] - JOINT[p][1], J[2] - JOINT[p][2]); bones[p].add(bones[i]); } }
    const mesh = new THREE.SkinnedMesh(mid, material);
    mesh.add(bones[0]); mesh.updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(bones));
    mesh.customDepthMaterial = depthMat; mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.shadowGeo = mid; // their shadow never needs the close-up build (render/index.js)
    mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.5);
    mesh.boundingBox = new THREE.Box3(new THREE.Vector3(-1.2, -0.3, -1.2), new THREE.Vector3(1.2, 2.2, 1.2));
    const grips = {};
    for (const [side, bn] of [['right', B.handR], ['left', B.handL]]) { const o = new THREE.Object3D(); o.name = `grip-${side}`; if (side === 'right') o.position.copy(GRIP_AT); else o.position.set(0, -0.085, -0.03); o.rotation.x = -Math.PI / 2; bones[bn].add(o); grips[side] = o; }
    return { mesh, bones, grips, outfit, full: near ? own(near) : null, close: null, mid, own, lut: null, painted: new Map() };
  }

  // Colours and details into a geometry's own attribute.
  function paint(rig, g) {
    const { slots, frac } = g.userData, arr = g.attributes.color.array, lut = rig.lut;
    for (let i = 0; i < slots.length; i++) { const q = lut[slots[i]]; arr[i * 4] = q[0]; arr[i * 4 + 1] = q[1]; arr[i * 4 + 2] = q[2]; arr[i * 4 + 3] = q[3] + Math.round(204 * frac[i]); }
    g.attributes.color.needsUpdate = true; rig.painted.set(g, lut);
  }

  const eul = new THREE.Euler(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), v4 = new THREE.Vector3(), v5 = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qc = new THREE.Quaternion();
  const people = new Set();
  class Character {
    constructor(rig, o, r) {
      this.rig = rig; this.root = rig.mesh; this.outfit = rig.outfit; this.female = !!rig.mesh.geometry.userData.female;
      this.seedInfo = { o: r.next() * 6.28, sg: r.sign(), female: this.female, v: o.still ? 0 : Math.floor(r.next() * 6), g: o.gait || 0, wide: /kurta|lungi|vendorB/.test(this.outfit) || o.gait === 2 };
      this.clip = 'idle'; this.t = r.next() * 10; this.speedMul = 1; this.fadeT = 1; this.fadeD = 0.001; this.finished = false;
      this.ctx = { speed: 0, phase: r.next(), aimPitch: 0, steer: 0, bike: false, count: 0 };
      this.curl = Float32Array.from(REST); this.eyeT = r.next() * 4; this.fade = 0; this.grab = 0; this.carry = null; this.remap = null; this.gripped = false; this.lastHold = null; this.holdAt = Float32Array.from([...HOLDS.carry.at, 0, 0]);
      this.from = new Float32Array(POSE_LEN); this.cur = new Float32Array(POSE_LEN); this.tgt = new Float32Array(POSE_LEN);
      const h = o.build?.height ?? (this.female ? r.range(0.9, 0.97) : r.range(0.95, 1.05)), w = o.build?.width ?? r.range(0.97, 1.05) * (o.gait === undefined ? 1 : (BUILD[o.gait] || BUILD[0]).w);
      this.mark = null; this.flex = 0; this.flexK = 1; this.jolt = 0; this.joltD = 1; this.bars = null; this.clutch = null; this.keepLid = false; this.scale = h; this.root.scale.set(h * w, h, h * w);
      { const s = this.seedInfo, q = (k) => (s.o * k) % 1, me = o.role === 'player'; s.arm = 0.85 + q(7) * 0.3; if (/^sari/.test(this.outfit)) s.short = 0.86; s.step = me ? 1 : 0.95 + q(11) * 0.1; s.asym = (q(17) - 0.5) * 0.16; s.post = me ? 0 : (q(23) - 0.5) * 0.05; } // everybody walks a little differently (clips.js gait)
      this.feet = new Footing(); this.act = null; this.actT = 0; this.actD = 1; this.nextAct = 4 + ((this.seedInfo.o * 13) % 1) * 14; this.over = new Float32Array(POSE_LEN); this.place = null;
      this.gaze = { x: 0, y: 0, z: 0, want: 0, w: 0, yaw: 0, pitch: 0 }; this.sway = { v: 0, h: NaN, f: 0, s: 0 };
      this.wet = 0; this.wetHand = 0; this.dry = false; this.standT = 0; this.duck = { hip: 0, lean: 0, gun: 0, out: 0, bend: 0 }; this.coverTop = null; this.coverSide = 0; // cover: height of its top above the ground, or which way a wall ends
      this.disposed = false; this.near = !!o.near; this.mood = { now: new Float32Array(10), name: '', t: 0, k: 1, said: 0, line: '', lineMood: '', hold: 0, fill: 0 }; moodOf(this).fill(0);
      this.update(0, 0);
    }
    set aimPitch(v) { this.ctx.aimPitch = v; }
    get aimPitch() { return this.ctx.aimPitch; }
    set steer(v) { this.ctx.steer = v; }
    set bike(v) { this.ctx.bike = v; }
    // Calling play() every step with the same clip is fine: it only restarts finished one-shots.
    play(name, { fade = 0.15, loop, speed = 1, restart = false } = {}) {
      if (this.remap) name = this.remap(name); // what they carry, or how they are hurt, changes the move (combat/people.js)
      const c = CLIPS[name] || CLIPS.idle;
      this.speedMul = speed;
      if (this.clip === name && !restart) { if (c.loop || c.hold || !this.finished) { if (!(name.startsWith('fire') && this.t > 0.08)) return this; } }
      this.from.set(this.cur); this.fadeT = 0; this.fadeD = Math.max(0.001, fade);
      this.clip = CLIPS[name] ? name : 'idle'; this.finished = false; this.ctx.count++;
      this.t = c.loop && !c.period ? this.seedInfo.o * 3 : 0; this.loopOverride = loop;
      return this;
    }
    // A small act over the current clip (acts.js); false for a name it does not know.
    gesture(name, dur = 0) { if (!ACTS[name]) return false; this.act = name; this.actT = 0; this.actD = dur || ACTS[name][0]; return true; }
    // An expression for so many seconds over whatever the face was doing (mood.js): 'smile', 'anger', 'fear', 'pain', 'sad', 'surprise', 'neutral'.
    express(name, secs = 2, k = 1) { const m = this.mood; m.name = name; m.t = secs; m.k = k; }
    // The mouth moves for so many seconds, with an expression to suit the words. Cutscenes move it themselves.
    speak(text, secs = 2.5) { this.mood.said = secs; const w = moodOfLine(text); if (w) this.express(w, secs, 0.8); }
    // Turns the head (and a little of the chest) to a point in the world; lookAt(null) lets go.
    lookAt(px, py, pz) { const g = this.gaze; if (px === null || px === undefined) { g.want = 0; return; } g.x = px; g.y = py; g.z = pz; g.want = 1; }
    // What lies over the clip: acts, the gaze, leaning into a change of pace or a bend, the feet.
    // The player's stance changes every few seconds of standing about; others have theirs from clips.js.
    stances(dt) {
      const s = this.seedInfo, idle = this.clip === 'idle' && this.ctx.speed < 0.3 && !this.carry && !this.gripped && !this.rig.grips.right.children.some((q) => q.visible) && this.wet < 0.4;
      this.standT = idle ? this.standT + dt : 0; const u = this.standT / STAND_FOR, n = Math.floor(u), f = u - n;
      s.v = STANCES[n % 5]; s.vw = sm(0, 0.13, f) * (1 - sm(0.87, 1, f)); s.sw = (s.sw ?? 1) + ((n % 2 ? -1 : 1) - (s.sw ?? 1)) * Math.min(1, dt * 2.2);
    }
    // Rain on the shoulders, and getting down behind whatever they shelter behind.
    stoop(dt) {
      const cur = this.cur, x = this.ctx, W = WETS[this.clip] || 0, still = x.speed < 0.3, armed = this.carry || this.gripped || HOLD_OF[this.clip];
      const rain = this.dry || G.world?.interiors?.inside ? 0 : sm(0.2, 0.6, G.weather?.rain || 0) * W; this.wet += (rain - this.wet) * Math.min(1, dt * 2.5);
      const hand = this.wet > 0.3 && !armed && !this.act && this.clip !== 'phone' && this.clip !== 'talk' && x.speed < 4.5 && (this.near ? Math.sin(this.eyeT * 0.55) > -0.2 : (this.seedInfo.o * 3.7) % 1 < 0.45) ? 1 : 0; this.wetHand += (hand - this.wetHand) * Math.min(1, dt * 4);
      if (this.wet > 0.01) {
        const w = this.wet * (this.act === 'umbrella' ? 0.35 : 1), h = this.wetHand * this.wet, a = armed ? 0 : w * (1 - h);
        cur[3] -= 0.15 * w; cur[6] -= 0.13 * w; cur[9] -= 0.06 * w; cur[12] -= 0.12 * w;
        const to = (b, X, z, e, ez, k) => { b *= 3; cur[b] += (X - cur[b]) * k; cur[b + 2] += (z - cur[b + 2]) * k; b += 3; cur[b] += (e - cur[b]) * k; cur[b + 2] += (ez - cur[b + 2]) * k; };
        if (still && this.clip === 'idle' && this.act !== 'umbrella') { to(B.armL, 0.42, 0.02, 1.5, 0.95, a * 0.9 + h * 0.7); to(B.armR, 0.36, -0.02, 1.62, -0.9, a * 0.9); } // arms held close
        else { cur[B.foreR * 3] += 0.35 * a; cur[B.foreL * 3] += 0.35 * a; }
        if (h > 0.01) to(B.armR, 2.25, 0.3, 1.5, -0.95, h);
      }
      const D = this.duck, aimed = HOLD_OF[this.clip], top = this.coverTop, k = Math.min(1, dt * 8); let hip = 0, lean = 0, gun = 0, bend = 0;
      if (top !== null && aimed) { // up only as far as the sights clear the top
        const at = HOLDS[aimed].at[1], y = Math.max(0.78, Math.min(at, top / this.scale - 0.02)), e = 1.63 - y - 0.045; lean = Math.max(0, Math.min(0.5, e * 0.9)); hip = Math.max(0, Math.min(0.5, e - 0.67 * (1 - Math.cos(lean)))); gun = at - y;
      } else if (top !== null && this.clip === 'cover') bend = Math.max(0, Math.min(1.05, (1.26 - top / this.scale) * 3.1));
      else if (this.coverSide && (aimed || this.clip === 'coverHigh')) hip = 0.07;
      D.hip += (hip - D.hip) * k; D.lean += (lean - D.lean) * k; D.gun += (gun - D.gun) * k; D.bend += (bend - D.bend) * k; D.out += ((this.coverSide && aimed ? this.coverSide : 0) - D.out) * k; x.side = this.coverSide || 1;
      if (D.bend > 0.005) { cur[3] -= 0.45 * D.bend; cur[6] -= 0.45 * D.bend; cur[12] += 0.35 * D.bend; }
      if (D.lean > 0.005) { cur[3] -= 0.5 * D.lean; cur[6] -= 0.5 * D.lean; cur[9] += 0.35 * D.lean; cur[12] += 0.45 * D.lean; }
      const o = D.out; if (Math.abs(o) > 0.005) { cur[5] -= 0.2 * o; cur[8] -= 0.16 * o; cur[14] += 0.24 * o; }
      if (D.hip > 0.005 || Math.abs(o) > 0.005) duckLegs(cur, D.hip, 0.15 * o, still ? 1 : 0);
    }
    layers(dt) {
      const x = this.ctx, cur = this.cur, stand = x.speed < 0.3, at = this.place || this.root.position, H = this.place ? this.place.h : -this.root.rotation.y, armed = this.carry || this.gripped || HOLD_OF[this.clip];
      if (this.clip === 'idle' && stand && !armed) {
        if ((this.nextAct -= dt) <= 0 && !this.act) { const o = this.seedInfo.o * 10 + this.ctx.count + this.eyeT; this.gesture((this.female ? FIDGETS_F : FIDGETS)[Math.floor(((o * 7.31) % 1) * 6)]); this.nextAct = this.near ? 6 + ((o * 3.7) % 1) * 6 : 9 + ((o * 3.7) % 1) * 16; }
      } else if (this.act && IDLY[this.act]) this.actT = Math.max(this.actT, this.actD - 0.25); // off again: put it away
      if (this.act) {
        this.actT += dt; const u = this.actT / this.actD, w = Math.max(0, Math.min(1, this.actT / 0.28, (this.actD - this.actT) / 0.32));
        if (u >= 1 || NOACT.test(this.clip)) this.act = null;
        else { const o = this.over, k = w * w * (3 - 2 * w); o.set(cur); evalAct(this.act, u, this.actT, o); for (let i = 0; i < 33; i++) cur[i] += (o[i] - cur[i]) * k; }
      }
      const g = this.gaze;
      if (g.want || g.w > 0.01) {
        const dx = g.x - at.x, dz = g.z - at.z, rel = wrapA(Math.atan2(dx, -dz) - H), ok = g.want && Math.abs(rel) < 2 && LOOKS[this.clip] ? 1 : 0, k = Math.min(1, dt * 6);
        g.w += (ok - g.w) * Math.min(1, dt * 5); g.yaw += (Math.max(-1.25, Math.min(1.25, rel)) - g.yaw) * k; g.pitch += (Math.max(-0.4, Math.min(0.4, Math.atan2(g.y - at.y - 1.6 * this.scale, Math.hypot(dx, dz) + 0.01))) - g.pitch) * k;
        const w = g.w; cur[7] -= g.yaw * 0.16 * w; cur[10] += (-g.yaw * 0.3 - cur[10]) * w; cur[13] += (-g.yaw * 0.5 - cur[13] * 0.8) * w; cur[12] += (g.pitch * 0.8 - cur[12] * 0.4) * w;
      }
      if (!this.near && dt > 0) { // the player's own lean is in player/index.js
        const q = this.sway; if (!(Math.abs(q.h) < 99)) q.h = H; const k = Math.min(1, dt * 6), turn = wrapA(H - q.h) / dt; q.h = H;
        q.f += (Math.max(-0.1, Math.min(0.1, ((x.speed - q.v) / dt) * 0.02)) - q.f) * k; q.s += (Math.max(-0.09, Math.min(0.09, turn * x.speed * 0.018)) - q.s) * k; q.v = x.speed;
        cur[3] -= q.f * 0.6; cur[6] -= q.f * 0.4; cur[5] -= q.s * 0.6; cur[8] -= q.s * 0.4;
      }
      this.stoop(dt);
      if (this.flex > 0) { this.flex = Math.max(0, this.flex - dt / 0.34); const f = Math.sin(Math.PI * Math.min(1, (1 - this.flex) * 0.75 + 0.25)) * this.flexK; for (const [t, s, q] of [[B.thighR, B.shinR, B.footR], [B.thighL, B.shinL, B.footL]]) { cur[t * 3] += 0.7 * f; cur[s * 3] -= 1.35 * f; cur[q * 3] += 0.65 * f; } cur[3] -= 0.22 * f; cur[6] -= 0.12 * f; cur[12] += 0.2 * f; cur[52] -= 0.2 * f; cur[B.armR * 3] += 0.3 * f; cur[B.armL * 3] += 0.3 * f; } // knees give as the feet land
      if (dt > 0) this.feet.apply(cur, this.clip, x.speed, dt, this.scale, at.x, at.z, H);
    }
    // By distance from the camera (at the normal lens): the finest build at arm's length, the full
    // face on the middle body to about 6.5 m, the middle build beyond.
    lod() {
      const c = eyeOf(G), p = this.root.position, d = Math.hypot(p.x - c.x, Math.max(0, Math.abs(p.y + 0.9 - c.y) - 0.8), p.z - c.z) * zoomOf(G), R = this.rig, g = this.root.geometry, was = g === R.mid ? 0 : g === R.close ? 1 : 2;
      const want = d < (was === 2 ? 2.1 : 1.8) && R.full ? 2 : d < (was ? 7.8 : 7) ? 1 : 0; if (want === was) return;
      const g2 = want === 2 ? R.full : R.close;
      if (want && (!g2 || R.painted.get(g2) !== R.lut)) { // a build this person has not worn yet: one a step, and never made on the spot in play
        if (fresh.step !== G.time.step) { fresh.step = G.time.step; fresh.n = 0; const cut = !!G.debugCam || Math.hypot(c.x - fresh.x, c.z - fresh.z) > 3; fresh.cut = cut ? 2 : fresh.cut - 1; fresh.x = c.x; fresh.z = c.z; }
        const cut = fresh.cut > 0; if (fresh.n > 0 && !cut) return; if (!g2 && !cut && !readyGeometry(R.outfit, 3) && (R.wait = (R.wait || 0) + 1) < 240) return;
        fresh.n++; if (!g2) R.close = R.own(outfitGeometry(R.outfit, 3)); paint(R, want === 2 ? R.full : R.close);
      }
      this.root.geometry = want === 2 ? R.full : want ? R.close : R.mid;
    }
    get detail() { const g = this.root.geometry; return g === this.rig.mid ? 'mid' : g === this.rig.close ? 'close' : 'full'; } // for the harness: 'close' and 'full' have the detailed head
    update(dt, speed = 0) {
      if (!this.near && G.camera) this.lod();
      const x = this.ctx, c = CLIPS[this.clip];
      x.speed += (speed - x.speed) * Math.min(1, dt * 12 + (dt === 0 ? 1 : 0));
      const v = Math.max(x.speed, FLOOR[this.clip] || 0);
      if (x.speed < 0.08 && this.clip === 'idle') x.phase = 0.52 + (this.seedInfo.sg > 0 ? 0 : 0.5); // from standing they set off with one foot under them
      x.phase = (x.phase + (v / (strideLength(v) * stepOf(this.seedInfo.g, v, this.seedInfo) * this.scale)) * dt) % 1;
      this.t += dt * this.speedMul;
      if (!c.loop && this.t >= c.dur) { if (this.loopOverride) this.t %= c.dur; else { this.t = c.dur; this.finished = true; } }
      if (this.near) this.stances(dt);
      evalClip(this.clip, this.t, this.seedInfo, x, this.tgt);
      let w = 1;
      if (this.fadeT < this.fadeD) { this.fadeT += dt; const u = Math.min(1, this.fadeT / this.fadeD); w = u * u * (3 - 2 * u); }
      const cur = this.cur, a = this.from, b = this.tgt;
      if (w >= 1) cur.set(b); else for (let i = 0; i < POSE_LEN; i++) cur[i] = a[i] + (b[i] - a[i]) * w;
      if (this.jolt > 0) { // a hit taken without breaking off what they are doing
        this.jolt = Math.max(0, this.jolt - dt / 0.32); const j = this.jolt * this.jolt * (3 - 2 * this.jolt), d = this.joltD; cur[3] += 0.2 * j; cur[4] += 0.24 * j * d; cur[6] += 0.16 * j; cur[7] += 0.3 * j * d; cur[9] -= 0.1 * j; cur[12] += 0.22 * j; cur[13] -= 0.3 * j * d; cur[52] -= 0.03 * j;
      }
      this.layers(dt);
      const bones = this.rig.bones;
      for (let i = 0; i < 17; i++) { eul.set(cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]); bones[i].quaternion.setFromEuler(eul, false); }
      const H = JOINT[0]; bones[0].position.set(H[0] + cur[51], H[1] + cur[52], H[2] + cur[53]);
      const to = this.gripped && (CARRY[this.clip] || this.clip === 'limp') ? CURL.stab : CURL[HOLD_OF[this.clip] || this.carry !== 'long' || !CARRY[this.clip] ? this.clip : 'aimLong'] || REST, cu = this.curl, kc = Math.min(1, dt * 11 + (dt === 0 ? 1 : 0));
      for (let i = 0; i < 4; i++) cu[i] += (to[i] - cu[i]) * kc;
      bones[B.fingR].rotation.z = -cu[0]; bones[B.tipR].rotation.z = -cu[1]; bones[B.fingL].rotation.z = cu[2]; const trig = HOLD_OF[this.clip] || this.carry === 'long' && CARRY[this.clip] ? (this.clip.startsWith('fire') && this.t < 0.12 ? 1 : 0.55) : -1; // the first finger lies along the guard and closes on the trigger
      bones[B.indR].rotation.z = trig < 0 ? -cu[0] : -0.62 * trig - 0.1; bones[B.indTipR].rotation.z = trig < 0 ? -cu[1] : -1.1 * trig; bones[B.tipL].rotation.z = cu[3];
      // `carry: 'long'` keeps a long gun across the body in both hands while standing and moving.
      { const on = this.clip === 'sitBike' || this.keepLid; if (on !== !!this.lid?.visible) this.helmet(on); }
      const hold = HOLD_OF[this.clip] || ((this.clip === 'cover' || this.clip === 'coverHigh') && this.rig.grips.right.children.some((q) => q.visible) ? (this.clip === 'coverHigh' ? (this.carry === 'long' ? 'carry' : 'ready') : this.carry === 'long' ? 'coverLong' : 'cover') : this.carry === 'long' && CARRY[this.clip] ? 'carry' : null); this.grab += ((hold ? 1 : 0) - this.grab) * Math.min(1, dt * (hold ? 13 : 9) + (dt === 0 ? 1 : 0));
      if (hold) this.lastHold = hold;
      if (this.lastHold && this.grab > 0.02) this.holdGun(HOLDS[this.lastHold], dt);
      if (this.bars && this.clip === 'sitBike') this.holdBars(Math.min(1, this.fadeT / this.fadeD));
      if (this.mark && this.clip === 'punch') this.landFist();
      if (this.clutch) this.takeHold();
      if (this.clip === 'arrest') this.handsOnHead(Math.min(1, this.fadeT / this.fadeD));
      // Eyes: a blink every few seconds, slow glances, shut when dead.
      this.eyeT += dt; const cyc = 2.4 + (this.seedInfo.o % 1) * 2.6, bl = this.eyeT % cyc, e = aux(this);
      faceStep(this, this.near || this.root.geometry !== this.rig.mid, dt);
      e[13] = /^(dead|die|still)/.test(this.clip) ? 0.9 : bl < 0.16 ? Math.sin((bl / 0.16) * Math.PI) : 0; e[14] = 0.9 * Math.sin(this.eyeT * 0.43 + this.seedInfo.o) * Math.sin(this.eyeT * 0.19);
    }
    // Puts the gun where the hold wants it and both hands on it: two-bone reach for the arms, the
    // hands turned to the grip and the fore-end, over half the twist taken by the forearm.
    holdGun(H, dt) {
      const b = this.rig.bones, root = this.root, x = this.ctx, k = this.scale, at = this.holdAt, u = Math.min(1, dt * 14 + (dt === 0 || this.grab < 0.1 ? 1 : 0)), aimed = H === HOLDS.pistol || H === HOLDS.long;
      for (let i = 0; i < 3; i++) at[i] += (H.at[i] - at[i]) * u;
      at[3] += (H.yaw - at[3]) * u; at[4] += (H.pitch - at[4]) * u;
      const p = aimed ? Math.max(-0.9, Math.min(0.9, x.aimPitch || 0)) : 0, firing = this.clip.startsWith('fire') ? Math.max(0, 1 - this.t / 0.2) : 0, kick = firing * firing, w = this.grab * this.grab * (3 - 2 * this.grab);
      root.updateMatrixWorld(true);
      const y = at[1] - PIVOT_Y, long = H !== HOLDS.pistol && !H.short, z = at[2] + (long ? 0.06 : 0.045) * kick, bob = aimed ? 0 : 0.012 * Math.sin(x.phase * 12.566) * Math.min(1, x.speed / 2), W = root.localToWorld(hG.set(at[0] + 0.3 * this.duck.out, PIVOT_Y - this.duck.gun + bob + y * Math.cos(p) - z * Math.sin(p), y * Math.sin(p) + z * Math.cos(p)));
      hQ.copy(root.quaternion).multiply(qa.setFromEuler(eul.set(p + at[4] + (long ? 0.085 : 0.24) * kick, at[3], 0, 'YXZ'))); eul.order = 'XYZ';
      // Right: fingers along the barrel, thumb up.
      hR.copy(hQ).multiply(TURN_R); hT.copy(GRIP_AT).multiplyScalar(-k).applyQuaternion(hR).add(W); this.reach(ARM_R, hT, hR, H.poleR, w);
      // Left: a frame from the finger direction and the palm normal (at rest −Y and +X).
      const F = v1.set(...H.f).normalize(), N = v2.set(...H.n); N.addScaledVector(F, -N.dot(F)).normalize(); v3.crossVectors(F, N);
      hR.setFromRotationMatrix(hM.makeBasis(N, F.negate(), v3)).premultiply(hQ); hT.set(...H.l).multiplyScalar(k).applyQuaternion(hQ).add(W).add(v4.copy(PALM_L).multiplyScalar(-k).applyQuaternion(hR)); this.reach(ARM_L, hT, hR, H.poleL, w);
    }
    // Both hands closed round a handlebar; `bars` is the right grip in the seat's frame.
    holdBars(w) {
      const root = this.root, k = this.scale, [x, y, z] = this.bars; root.updateMatrixWorld(true);
      for (const s of [1, -1]) {
        const F = v1.set(0, -0.5, -0.87), N = v2.set(0, -0.87, 0.5); v3.crossVectors(F, N);
        hR.setFromRotationMatrix(s > 0 ? hM.makeBasis(N.negate(), F.negate(), v3.negate()) : hM.makeBasis(N, F.negate(), v3)).premultiply(root.quaternion);
        hT.set(s * x, y, z).applyQuaternion(root.quaternion).add(root.position).add(v4.set(s * -0.03, -0.088, -0.004).multiplyScalar(-k).applyQuaternion(hR));
        this.reach(s > 0 ? ARM_R : ARM_L, hT, hR, [s * 0.9, -1, 0.5], w);
      }
    }
    // Hands on something in the world: `clutch` is { R, L: where the palms go, wR, wL: how firmly } (player/haul.js).
    takeHold() {
      const H = this.clutch, b = this.rig.bones; this.root.updateMatrixWorld(true);
      for (const s of [1, -1]) {
        const w = s > 0 ? H.wR : H.wL; if (!(w > 0.01)) continue;
        b[s > 0 ? B.handR : B.handL].getWorldQuaternion(hR); hT.copy(s > 0 ? H.R : H.L).add(v1.set(0, 0.085, 0).multiplyScalar(this.scale).applyQuaternion(hR));
        this.reach(s > 0 ? ARM_R : ARM_L, hT, hR, s > 0 ? POLE_R : POLE_L, w);
      }
    }
    // The knees take a landing; k by how hard it was.
    land(k = 1) { this.flex = 1; this.flexK = k; }
    // Where a blow to the face goes, and where the knuckles are (which: the arm of this punch).
    // `from`: the side of the head that faces somebody there.
    face(out = new THREE.Vector3(), from = null) {
      this.root.updateMatrixWorld(true); const h = this.rig.bones[B.head]; if (!from) return h.localToWorld(out.set(0, 0.035, -0.085));
      h.localToWorld(out.set(0, 0.035, 0.005)); const x = from.x - out.x, z = from.z - out.z, l = Math.hypot(x, z) || 1; out.x += (x / l) * 0.09 * this.scale; out.z += (z / l) * 0.09 * this.scale; return out;
    }
    fist(out = new THREE.Vector3()) { this.root.updateMatrixWorld(true); return this.rig.bones[this.ctx.count % 2 ? B.handL : B.handR].localToWorld(out.set(0, -0.085, 0)); }
    // The last of the reach of a punch: the knuckles go to the face of `mark` as it is now.
    landFist() {
      const u = this.t / CLIPS.punch.dur, a = Math.max(0, Math.min(1, (u - 0.1) / (PUNCH_AT - 0.12))), b = Math.max(0, Math.min(1, (u - 0.5) / 0.3)), w = a * a * (3 - 2 * a) * (1 - b * b * (3 - 2 * b));
      if (w < 0.01 || this.mark.disposed) return;
      const T = this.mark.face(v2, this.root.position), left = this.ctx.count % 2, s = left ? -1 : 1, arm = left ? ARM_L : ARM_R; this.root.updateMatrixWorld(true);
      const F = v1.setFromMatrixPosition(this.rig.bones[arm[0]].matrixWorld).subVectors(T, v1).normalize(), N = v3.set(0, -1, 0); N.addScaledVector(F, -N.dot(F)).normalize();
      hT.copy(T).addScaledVector(F, -0.075 * this.scale); v4.crossVectors(F, N);
      hR.setFromRotationMatrix(s > 0 ? hM.makeBasis(N.negate(), F.negate(), v4.negate()) : hM.makeBasis(N, F.negate(), v4)); this.reach(arm, hT, hR, [s * 0.8, -0.8, 0.2], w);
    }
    // Fingers laced over the crown, elbows out.
    handsOnHead(w) {
      const k = this.scale, hd = this.rig.bones[B.head]; this.root.updateMatrixWorld(true); hd.getWorldQuaternion(hQ);
      for (const s of [1, -1]) {
        const F = v1.set(-0.8 * s, 0.5, 0.12).normalize(), N = v2.set(-0.5 * s, -0.85, -0.05); N.addScaledVector(F, -N.dot(F)).normalize(); v3.crossVectors(F, N);
        hR.setFromRotationMatrix(s > 0 ? hM.makeBasis(N.negate(), F.negate(), v3.negate()) : hM.makeBasis(N, F.negate(), v3)).premultiply(hQ);
        hT.set(s * 0.118, 0.152 + (s > 0 ? 0.012 : 0), 0.028).multiplyScalar(k).applyQuaternion(hQ).add(v4.setFromMatrixPosition(hd.matrixWorld)); this.reach(s > 0 ? ARM_R : ARM_L, hT, hR, [s, 0.05, -0.25], w);
      }
    }
    // Two-bone reach: the wrist to T, the hand turned to qHand, the elbow towards pole.
    reach(arm, T, qHand, pole, w) {
      const b = this.rig.bones, root = this.root, k = this.scale;
      const turn = (rest, dir) => { qb.setFromUnitVectors(v1.copy(rest).applyQuaternion(qa), dir).multiply(qa); return qc.copy(qa).invert().multiply(qb); };
      {
        const [bA, bF, bH] = arm, A = v3.setFromMatrixPosition(b[bA].matrixWorld), a = L1 * k, c = L2 * k, D = v4.subVectors(T, A), d = Math.max(0.12, Math.min(a + c - 0.004, D.length())); D.normalize();
        const q = (a * a - c * c + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - q * q)), E = v5.set(...pole).applyQuaternion(root.quaternion); E.addScaledVector(D, -E.dot(D)).normalize();
        T.copy(A).addScaledVector(D, d); E.multiplyScalar(h).addScaledVector(D, q).add(A);
        b[B.chest].getWorldQuaternion(qa); b[bA].quaternion.slerp(turn(UPPER_[bA], D.subVectors(E, A).normalize()), w); qa.multiply(b[bA].quaternion);
        turn(FORE_[bA], D.subVectors(T, E).normalize()); // qc: the forearm without twist
        const ax = FORE_[bA]; qd.copy(qa).multiply(qc).invert().multiply(qHand); let tw = 2 * Math.atan2(qd.x * ax.x + qd.y * ax.y + qd.z * ax.z, qd.w); if (tw > Math.PI) tw -= 2 * Math.PI; else if (tw < -Math.PI) tw += 2 * Math.PI;
        qc.multiply(qd.setFromAxisAngle(ax, tw * 0.6)); b[bF].quaternion.slerp(qc, w); qa.multiply(b[bF].quaternion);
        b[bH].quaternion.slerp(qd.copy(qa).invert().multiply(qHand), w);
      }
    }
    // Anyone riding a scooter or motorbike wears one: put on with the riding pose.
    helmet(on) {
      if (!this.lid) {
        if (!on) return; helmetGeo ||= helmetGeometry();
        const g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'skinIndex', 'skinWeight']) g.setAttribute(n, helmetGeo.attributes[n]); g.setIndex(helmetGeo.index);
        const { slots } = helmetGeo.userData, a = new Uint16Array(slots.length * 4), C = [c0.set(LIDS[Math.floor(this.seedInfo.o * 7) % LIDS.length]).clone(), c0.set(0x15161a).clone()];
        for (let i = 0; i < slots.length; i++) { const q = C[slots[i] === SLOT.belt ? 1 : 0]; a.set([q.r * 65535, q.g * 65535, q.b * 65535, SLOT.belt * 16 * 256 + 26], i * 4); }
        g.setAttribute('color', new THREE.BufferAttribute(a, 4, true));
        const m = this.lid = new THREE.SkinnedMesh(g, material); m.bind(this.root.skeleton, this.root.bindMatrix); m.customDepthMaterial = depthMat; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.name = 'helmet'; this.root.add(m);
      }
      this.lid.visible = on;
    }
    // A flinch laid over whatever they are doing (1 = a bullet); dir −1/1 turns the shoulder.
    flinch(k = 1, dir = this.seedInfo.sg) { this.jolt = Math.max(this.jolt, Math.min(1, k)); this.joltD = dir; }
    hand(side = 'right') { return this.rig.grips[side === 'left' ? 'left' : 'right']; }
    setPose(px, py, pz, heading = 0) { this.root.position.set(px, py, pz); this.root.rotation.set(0, -heading, 0); }
    dispose() {
      if (this.disposed) return;
      this.disposed = true; stats.live--; people.delete(this);
      if (this.lid) { this.lid.removeFromParent(); this.lid.geometry.dispose(); this.lid = null; }
      this.root.removeFromParent();
      for (const s of ['left', 'right']) this.rig.grips[s].clear();
      let p = pool.get(this.outfit); if (!p) pool.set(this.outfit, (p = [])); p.push(this.rig);
    }
  }

  function create({ seed, role = 'civilian', build = null, palette = null, outfit = null, helmet = false } = {}) {
    const r = makeStream((((seed ?? auto++ * 7919) >>> 0) ^ Math.imul(G.rng.seed + 1, 2654435761)) >>> 0);
    for (let i = 0; i < 3; i++) r.next();
    let name = outfit || lookFor(role, r), gait = role === 'civilian' || role === 'vendor' ? (name === 'shirtOld' ? 3 : r.pick([0, 0, 1, 1, 1, 2, 3])) : role === 'player' ? undefined : 0;
    if (role === 'civilian' && palette?.top !== undefined) { // the same person the crowd was drawing
      const t = traits(swatch(palette.top), swatch(palette.bottom)); gait = t.gait;
      if (!outfitInfo(name).female) name = t.kurta ? r.pick(['kurta', 'kurtaB']) : /kurta/.test(name) ? 'shirt' : name; else if (outfit === 'sari' && r.chance(0.5)) name = 'sariB';
    }
    if (palette && role === 'civilian' && r.next() < 0.34) name = { salwar: 'salwarScarf', jeansW: 'jeansBob', shirt: 'shirtTurban', shirtOld: 'shirtBald', tee: 'teeCurl', teeB: 'teeCurl' }[name] || name; // another head on the same clothes
    if (gait === 0 && role === 'civilian' && /office/i.test(name)) gait = 4; // late for something
    const det = details(name, r), col = colours(name, role, r, palette);
    const rig = pool.get(name)?.pop() || buildMesh(name);
    const lut = rig.lut = [];
    for (const [n, i] of Object.entries(SLOT)) { c0.set(col[n] ?? 0xff00ff); lut[i] = [c0.r * 65535, c0.g * 65535, c0.b * 65535, (i * 16 + (det[n] || 0)) * 256 + 26]; }
    if (!rig.full && (role === 'player' || readyGeometry(name))) rig.full = rig.own(outfitGeometry(name));
    paint(rig, rig.mid); if (rig.full && role === 'player') paint(rig, rig.full); // the nearer builds when they are first put on
    rig.mesh.geometry = role === 'player' ? rig.full : rig.mid;
    rig.mesh.visible = true; rig.mesh.position.set(0, 0, 0); rig.mesh.quaternion.identity(); rig.mesh.name = `person-${name}`;
    stats.live++; stats.created++;
    const ch = new Character(rig, { build, still: role === 'player', gait, near: role === 'player' }, r); ch.keepLid = helmet;
    G.scene.add(ch.root); people.add(ch); aux(ch)[12] = aux(ch)[8] = 0; aux(ch)[15] = 1; features(ch, name, role === 'player', r);
    return ch;
  }
  // Another colour on one part of somebody's clothes ('top', 'bottom', 'shoe' ...), for good.
  function recolour(ch, part, hex) {
    const rig = ch?.rig, i = SLOT[part]; if (!rig?.lut || i === undefined) return false;
    c0.set(hex); const lut = rig.lut = rig.lut.slice(); lut[i] = [c0.r * 65535, c0.g * 65535, c0.b * 65535, lut[i][3]];
    for (const g of new Set([rig.mesh.geometry, rig.mid, rig.full, rig.close])) if (g?.userData?.slots) paint(rig, g);
    return true;
  }
  // The face near the camera: the expression, a mouth that moves while they speak, and at night a soft key light.
  function faceStep(ch, near, dt) {
    const M = moodOf(ch), m = ch.mood, e = aux(ch), said = m.said > 0;
    if (said) { m.said -= dt; e[15] = 1 + (near && m.said > 0.25 ? 0.5 + 0.5 * Math.sin(ch.eyeT * 21) * Math.sin(ch.eyeT * 8.3 + 1) : 0); }
    if (m.t > 0) m.t -= dt; if (m.hold > 0) m.hold -= dt;
    if (!near) { M[15] = 0; if (e[8] === m.fill) e[8] = m.fill = 0; return; }
    let want = m.t > 0 ? m.name : '', k = m.k;
    if (e[15] > 1.02 && !said) { // speaking in a scene or under a subtitle: as the words are
      const V = G.scenes?.view, line = (V?.on ? V.line : G.ui?.hud?.subtitle?.line) || ''; if (line !== m.line) { m.line = line; m.lineMood = moodOfLine(line); } m.hold = 1.4;
    }
    if (!want && ch.act && MOOD_OF_ACT[ch.act]) { want = MOOD_OF_ACT[ch.act]; k = 1; }
    if (!want && m.hold > 0 && m.lineMood) { want = m.lineMood; k = 0.85; }
    if (!want && G.scenes?.view?.choice && e[8] !== m.fill && !ch.near) want = 'ask';
    if (MOOD_OF_CLIP[ch.clip] && want !== 'pain') { want = MOOD_OF_CLIP[ch.clip]; k = 1; } if (ch.jolt > 0.15) { want = 'pain'; k = 1; }
    if (/^(dead|still)/.test(ch.clip)) { want = 'neutral'; k = 1; }
    moodStep(m.now, want, k, dt, ch.seedInfo.o, ch.eyeT); for (let i = 0; i < 9; i++) M[i] = m.now[i]; M[15] = 1;
    if (!ch.near && e[8] === m.fill) e[8] = m.fill = 0.035 * (G.time?.night ?? 0); // somebody else may have set it: a cutscene
  }
  // Their own face and build: numbers the vertex shader moves the shared meshes by (detail.js).
  function features(ch, name, hero, r) {
    const e = aux(ch), g = () => (hero ? 0 : Math.max(-1, Math.min(1, (r.next() + r.next() - 1) * 1.7))), f = ch.female;
    for (let i = 0; i < 8; i++) e[i] = g(); if (f) { e[0] = e[0] * 0.6 - 0.22; e[4] = e[4] * 0.6 - 0.15; } // a narrower jaw, softer cheeks
    e[9] = hero ? 0 : Math.max(-0.25, g() * (f ? 0.45 : 0.8)); e[10] = g() * (f ? 0.8 : 1); e[11] = hero ? 0.25 : g() - (f ? 0.3 : 0); if (name === 'policeC') e[9] = Math.max(0.3, e[9]);
  }
  // Fades people who stand between the eye and the player (dithered in the shader).
  function clearView(eye, focus, dt, on = true) {
    const dx = focus.x - eye.x, dz = focus.z - eye.z, len = Math.hypot(dx, dz) || 1, k = Math.min(1, dt * 10);
    for (const ch of people) {
      if (ch.near) continue;
      let want = 0;
      if (on) {
        const p = ch.root.position, px = p.x - eye.x, pz = p.z - eye.z, t = (px * dx + pz * dz) / len, off = Math.abs(px * dz - pz * dx) / len, y = eye.y + (focus.y - eye.y) * Math.min(1, Math.max(0, t / len)) - p.y;
        if (t > -0.4 && t < len - 0.3 && y > -0.4 && y < 2.15 * ch.scale) want = 1 - Math.min(1, Math.max(0, (off - 0.5) / 0.3));
        if (Math.hypot(px, pz) < 0.75 && y < 2.2) want = 1;
      }
      ch.fade += (want - ch.fade) * k; if (ch.fade > 0.985) ch.fade = 1; if (ch.fade < 0.01) ch.fade = 0; aux(ch)[12] = ch.fade; ch.root.renderOrder = ch.fade ? 5 : 0;
    }
  }
  // The middle builds up front: on demand they hitch the first time each one appears. The
  // close-up ones follow from a worker.
  const t0 = performance.now(); for (const o of OUTFITS) outfitGeometry(o, 2); outfitGeometry('hero'); stats.prebuildMs = Math.round(performance.now() - t0); stats.close = 1;
  buildInBackground((name) => {
    stats.close++; if (stats.close >= OUTFITS.length) stats.prebuildAll = Math.round(performance.now() - t0);
    const rigs = [...people].filter((ch) => ch.outfit === name).map((ch) => ch.rig).concat(pool.get(name) || []);
    for (const rig of rigs) if (!rig.full) rig.full = rig.own(readyGeometry(name));
  });
  const setFill = (ch, v) => { if (ch?.rig) aux(ch)[8] = v; }; // a little light of their own, for the player at night
  const setFade = (ch, v) => { if (ch?.rig) { ch.fade = Math.max(0, Math.min(0.94, v)); aux(ch)[12] = ch.fade; ch.root.renderOrder = ch.fade ? 5 : 0; } };
  return { create, recolour, stats, clearView, setFade, setFill, weaponGeometry, clips: Object.keys(CLIPS) };
}
const moodOf = (ch) => ch.rig.bones[MOOD].matrixWorld.elements;
const aux = (ch) => ch.rig.bones[AUX].matrixWorld.elements;

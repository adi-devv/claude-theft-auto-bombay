// What the stages of a job look like: a safe, crates, drawers, sight cones, a camera, a winch,
// a tiffin. Every prop is one or a few bodies of coloured boxes in the paint the hand weapons
// use, so no job adds a shader program. Built when a stage needs it, gone when the player has
// left it behind or the job ends; with no job running nothing here exists. Owner: PLAY.
import * as THREE from 'three';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (k) => k * k * (3 - 2 * k), HALF = Math.PI / 2;
const TEAK = '#6b3d20', STEEL = '#c3c8cc', BRASS = '#d9a93c', DARK = '#23282c', JUTE = '#b08d57', SLAT = '#c2955a', PLANK = '#9c7440';

// ---------- shapes ----------
// A list of boxes [x, y, z, w, h, d, colour, turnX, turnZ, glow] and cylinders { c: [x, y, z, radius,
// height, colour, turnX, turnZ], top, glow }, as one mesh. −z is the front.
const geo = (P, N, C) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return g; };
export function body(list, mat) {
  const P = [], N = [], C = [], c = new THREE.Color(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1), at = new THREE.Vector3();
  for (const it of list) {
    const r = it.c, g = (r ? new THREE.CylinderGeometry(it.top ?? r[3], r[3], r[4], 14) : new THREE.BoxGeometry(it[3], it[4], it[5])).toNonIndexed(), s = r || it;
    g.applyMatrix4(m.compose(at.set(s[0], s[1], s[2]), q.setFromEuler(e.set((r ? r[6] : it[7]) || 0, 0, (r ? r[7] : it[8]) || 0)), one));
    const a = g.attributes.position.array, b = g.attributes.normal.array; for (let i = 0; i < a.length; i++) { P.push(a[i]); N.push(b[i]); }
    c.set(r ? r[5] : it[6]).multiplyScalar((r ? it.glow : it[9]) || 1); for (let i = 0; i < a.length; i += 3) C.push(c.r, c.g, c.b); g.dispose();
  }
  const o = new THREE.Mesh(geo(P, N, C), mat); o.castShadow = o.receiveShadow = true; return o;
}

// Small things for hands and tables.
export const THING = {
  tiffin: () => [...[0, 1, 2].map((i) => ({ c: [0, 0.05 + i * 0.09, 0, 0.09, 0.08, i % 2 ? '#e2e6e8' : STEEL] })), [0.1, 0.17, 0, 0.012, 0.36, 0.03, BRASS], [-0.1, 0.17, 0, 0.012, 0.36, 0.03, BRASS], [0, 0.35, 0, 0.21, 0.02, 0.03, BRASS]],
  camera: () => [[0, 0, 0, 0.15, 0.1, 0.07, '#1b1d20'], [0, 0.065, 0, 0.06, 0.035, 0.06, STEEL], { c: [0, 0, -0.06, 0.036, 0.07, '#0d0f12', HALF] }],
  bag: () => [[0, 0, 0, 0.46, 0.3, 0.16, '#7a4a22'], [0, 0.17, 0, 0.16, 0.05, 0.03, DARK], [0, 0.02, -0.085, 0.5, 0.03, 0.01, BRASS], [0.12, 0.16, 0.02, 0.18, 0.03, 0.1, '#7fae7a', 0.2]],
  paper: () => [{ c: [0, 0, 0, 0.035, 0.42, '#e6d7ae', 0, HALF] }, [0.02, 0, 0, 0.03, 0.08, 0.08, '#8c1f2f']],
  ledger: () => [[0, 0, 0, 0.26, 0.06, 0.34, '#7c1d24'], [0.01, 0, 0, 0.25, 0.045, 0.33, '#efe5c8'], [-0.1, 0.032, 0, 0.03, 0.006, 0.34, BRASS]],
  torch: () => [{ c: [0, 0, -0.06, 0.025, 0.18, DARK, HALF] }, { c: [0, 0, -0.17, 0.045, 0.05, '#fff2c0', HALF], glow: 6 }],
  paddle: (n) => [[0, 0.14, 0, 0.03, 0.3, 0.02, TEAK], [0, 0.42, 0, 0.34, 0.3, 0.025, n % 2 ? '#c8303a' : '#1f6f8b'], [0, 0.42, 0, 0.22, 0.18, 0.035, '#f6ead2'], ...[...Array((n % 3) + 1)].map((_, i) => [-0.05 + i * 0.05, 0.42, 0, 0.022, 0.12, 0.042, DARK])],
  necklace: () => [...Array(17)].map((_, i) => { const a = -2.6 + (i / 16) * 5.2; return [Math.sin(a) * 0.15, -Math.cos(a) * 0.17, 0, 0.035, 0.035, 0.03, i % 2 ? '#ffd76a' : '#fff2c4', 0, 0, i % 2 ? 2 : 3.5]; }),
};

export function createStagecraft(G) {
  const paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.35 }), lit = [[4.2, 3, 0.9], [7, 0.7, 0.4]].map((q) => { const m = paint.clone(); m.color.setRGB(...q); return m; });
  const toys = new Set(), acts = new Set(); let stage = 0;
  const ground = (p) => p.y ?? (G.world.groundY(p.x, p.z) || 0);
  // Every prop hangs under a plain Object3D: rooms keep those when they hide the city (interiors.js).
  function toy(p, list, o = {}) {
    const root = new THREE.Object3D(); if (list) root.add(body(list, paint)); root.userData = { stage, keep: !!o.keep };
    if (p) { root.position.set(p.x, ground(p), p.z); root.rotation.y = -(p.heading || 0); }
    toys.add(root); (o.in || G.scene).add(root); return root;
  }
  const part = (root, list, x = 0, y = 0, z = 0) => { const o = new THREE.Object3D(); if (list) o.add(body(list, paint)); o.position.set(x, y, z); root.add(o); return o; };
  const bin = (o) => { if (!o) return; toys.delete(o); o.parent?.remove(o); o.traverse((q) => q.geometry?.dispose()); };
  // In somebody's right hand until dropped.
  function hold(who, name, n = 0) {
    const grip = who?.character?.rig?.grips?.right; if (!grip) return null;
    const o = toy(null, THING[name](n), { in: grip, keep: true }); if (name === 'torch') return o;
    o.rotation.x = name === 'paddle' ? -HALF : HALF; o.position.z = { tiffin: -0.36, bag: -0.19, paddle: 0 }[name] ?? -0.05; return o; // things hang; a paddle goes up with the arm
  }
  // A change over `dur` seconds, which goes on through a cutscene.
  const act = (dur, fn, end) => { acts.add({ t: 0, dur, fn, end }); fn(0); };

  // Loose pieces [shape, height] that fly and come to rest.
  function burst(p, pieces, push = { x: 0, z: 0 }, power = 3) {
    const y0 = ground(p), r = G.rng.stream('stagecraft'), side = () => r.range(-1, 1) * power * 0.5;
    const L = pieces.map(([list, up]) => ({ o: toy({ x: p.x + r.range(-0.4, 0.4), z: p.z + r.range(-0.4, 0.4), y: y0 + up }, list), v: [push.x * r.range(0.5, 1.2) + side(), r.range(1.5, power), push.z * r.range(0.5, 1.2) + side()], w: r.range(-7, 7) }));
    let last = 0;
    act(3, (k) => {
      const dt = Math.min(0.05, k * 3 - last); last = k * 3;
      for (const q of L) { const s = q.o.position; q.v[1] -= 9.8 * dt; s.x += q.v[0] * dt; s.y += q.v[1] * dt; s.z += q.v[2] * dt; if (s.y < y0 + 0.08) { s.y = y0 + 0.08; q.v[1] = Math.abs(q.v[1]) * 0.35; q.v[0] *= 0.75; q.v[2] *= 0.75; q.w *= 0.7; } q.o.rotation.x += q.w * dt; q.o.rotation.z += q.w * 0.6 * dt; }
    });
  }

  // ---------- set pieces ----------
  // A floor-standing safe: `turn(a)` the dial, `set(n)` its lamps, `open()` the door on the necklace.
  function safe(p) {
    const root = toy(p, [[0, 0.95, 0.3, 1.36, 1.5, 0.08, '#2c3a40'], [-0.64, 0.95, 0, 0.08, 1.5, 0.66, '#33434a'], [0.64, 0.95, 0, 0.08, 1.5, 0.66, '#33434a'], [0, 1.66, 0, 1.36, 0.08, 0.66, '#33434a'], [0, 0.24, 0, 1.36, 0.08, 0.66, '#33434a'], [0, 0.1, 0, 1.44, 0.2, 0.72, DARK], [0, 0.86, 0.06, 1.2, 0.03, 0.46, BRASS], [0, 1.13, 0.2, 0.52, 0.5, 0.05, '#5b1230'], [0, 0.98, 0.05, 0.34, 0.2, 0.2, '#7a1a42'], [-0.35, 0.36, 0, 0.34, 0.16, 0.3, '#d9cfa8'], [0.3, 0.38, 0, 0.4, 0.2, 0.3, '#b9ad84']], { keep: true });
    const jewel = part(root, THING.necklace(), 0, 1.2, 0.14), hinge = part(root, null, -0.6, 0.95, -0.34);
    part(hinge, [[0.6, 0, 0, 1.2, 1.4, 0.1, '#3d5058'], [0.6, 0, -0.055, 1.02, 1.22, 0.02, '#46606a'], [0.6, 0.52, -0.075, 0.6, 0.1, 0.01, BRASS], ...[-0.45, 0, 0.45].map((y) => ({ c: [0.02, y, -0.03, 0.045, 0.16, BRASS] })), ...[-0.4, 0, 0.4].map((y) => ({ c: [1.16, y, 0.03, 0.035, 0.12, STEEL, 0, HALF] }))]);
    const ticks = [...Array(20)].map((_, i) => { const a = (i / 20) * Math.PI * 2; return [Math.sin(a) * 0.145, Math.cos(a) * 0.145, -0.032, i % 5 ? 0.008 : 0.014, i % 5 ? 0.022 : 0.045, 0.006, i ? '#f6f1de' : '#ff3b2e', 0, -a]; });
    const dial = part(hinge, [{ c: [0, 0, 0, 0.18, 0.05, '#15181a', HALF] }, { c: [0, 0, -0.05, 0.065, 0.08, STEEL, HALF] }, [0, 0.04, -0.095, 0.014, 0.05, 0.01, '#ff3b2e'], ...ticks], 0.6, 0.16, -0.09), pin = part(hinge, [[0, 0, 0, 0.03, 0.06, 0.02, '#ff3b2e', 0, 0, 3]], 0.6, 0.38, -0.08);
    const wheel = part(hinge, [{ c: [0, 0, -0.02, 0.05, 0.08, BRASS, HALF] }, ...[0, 1, 2].map((i) => [0, 0, -0.06, 0.36, 0.03, 0.03, STEEL, 0, (i * Math.PI) / 3])], 0.6, -0.26, -0.08);
    const lamps = [...Array(5)].map((_, i) => part(hinge, [[0, 0, 0, 0.05, 0.05, 0.02, '#8a5a3a']], 0.4 + i * 0.1, 0.52, -0.085));
    return {
      root, jewel, turn(a) { dial.rotation.z = a; }, set(n) { lamps.forEach((o, i) => { if (i < n) { o.children[0].material = lit[0]; o.scale.setScalar(1.3); } }); },
      slip() { act(0.3, (k) => { pin.position.x = 0.6 + Math.sin(k * 25) * 0.02 * (1 - k); }); },
      open() { act(0.45, (k) => { wheel.rotation.z = k * 4; }, () => act(0.9, (k) => { hinge.rotation.y = ease(k) * 2; })); },
    };
  }
  // A side door with a lock plate and two picks at work in it.
  function door(p) {
    const root = toy(p, [[-0.62, 1.15, 0, 0.14, 2.3, 0.2, '#3b2a1c'], [0.62, 1.15, 0, 0.14, 2.3, 0.2, '#3b2a1c'], [0, 2.35, 0, 1.38, 0.14, 0.2, '#3b2a1c'], [0, 1.15, 0.07, 1.1, 2.24, 0.02, '#050505'], [0, 2.62, -0.02, 1.5, 0.3, 0.06, '#1f4b3a'], [0, 2.62, -0.055, 1.1, 0.06, 0.02, BRASS]]), hinge = part(root, null, -0.54, 0, 0);
    part(hinge, [[0.54, 1.14, 0, 1.08, 2.22, 0.07, '#2f5d4a'], [0.54, 1.65, -0.04, 0.8, 0.8, 0.02, '#274d3d'], [0.54, 0.6, -0.04, 0.8, 0.7, 0.02, '#274d3d'], [0.94, 1.1, -0.05, 0.16, 0.34, 0.03, BRASS], { c: [0.94, 1.19, -0.09, 0.035, 0.06, BRASS, HALF] }, [0.94, 1.02, -0.067, 0.02, 0.05, 0.01, '#000']]);
    const picks = [part(hinge, [[0, -0.05, -0.14, 0.012, 0.012, 0.28, '#eef2f4', 0.3], [0, -0.09, -0.29, 0.03, 0.03, 0.12, '#b3261e', 0.3]], 0.935, 1.05, -0.07), part(hinge, [[0, 0.02, -0.12, 0.012, 0.012, 0.24, '#eef2f4', -0.15], [0.03, 0.04, -0.24, 0.08, 0.02, 0.02, '#eef2f4']], 0.95, 1.01, -0.07)];
    return { root, work(t, on) { const s = on ? 1 : 0; picks[0].rotation.set(Math.sin(t * 21) * 0.09 * s, Math.sin(t * 13) * 0.14 * s, Math.sin(t * 9) * 0.5 * s); picks[1].rotation.z = Math.sin(t * 4) * 0.25 * s; }, open() { for (const q of picks) q.visible = false; act(0.7, (k) => { hinge.rotation.y = ease(k) * 1.7; }); } };
  }
  // A chest of drawers for plans and papers: `pull(k)` slides them out, `show()` is the right one.
  function drawers(p, tag = 0) {
    const root = toy(p, [[0, 0.5, 0.06, 1.16, 1.0, 0.56, TEAK], [0, 1.03, 0.02, 1.24, 0.06, 0.72, '#54301a'], [0, 1.07, 0.1, 0.42, 0.03, 0.3, ['#e6d7ae', '#8c1f2f', '#1f4b3a', '#c9b98a'][tag % 4]]]);
    const D = [0, 1, 2].map((i) => part(root, [[0, 0, 0, 1.06, 0.27, 0.04, '#8a5530'], [-0.5, -0.02, 0.2, 0.03, 0.2, 0.4, TEAK], [0.5, -0.02, 0.2, 0.03, 0.2, 0.4, TEAK], [0, -0.11, 0.2, 1, 0.02, 0.4, '#c9a878'], [0, -0.05, 0.2, 0.8, 0.08, 0.32, '#e9dfc0'], ...[-0.3, 0.3].map((x) => [x, 0, -0.03, 0.14, 0.035, 0.04, BRASS])], 0, 0.82 - i * 0.31, -0.24)), find = part(D[0], [[0, 0, 0.15, 0.6, 0.02, 0.26, '#d9b36c'], [0.2, 0.012, 0.15, 0.08, 0.012, 0.08, '#b3261e']], 0, 0.02, 0); find.visible = false; let papers = false;
    return {
      root, show() { find.visible = true; D[0].position.z = -0.62; },
      pull(k) { D.forEach((d, i) => { d.position.z = -0.24 - clamp(k * 3 - i * 0.8, 0, 1) * 0.36; }); if (k > 0.75 && !papers) { papers = true; burst(rel(p, 0, 0, -0.6), [0, 1, 2].map(() => [[[0, 0, 0, 0.3, 0.006, 0.21, '#efe5c8']], 1.1]), undefined, 2); } },
    };
  }
  // A cargo crate: the lid is levered up, then comes off.
  function crate(p, what = 0) {
    const root = toy(p, [[0, 0.06, 0, 1.16, 0.1, 0.86, PLANK], ...[0.2, 0.42, 0.64].flatMap((y) => [...[-0.55, 0.55].map((x) => [x, y, 0, 0.05, 0.18, 0.84, SLAT]), ...[-0.4, 0.4].map((z) => [0, y, z, 1.1, 0.18, 0.05, y === 0.42 ? PLANK : SLAT])]), ...[-0.55, 0.55].flatMap((x) => [-0.4, 0.4].map((z) => [x, 0.4, z, 0.1, 0.74, 0.1, PLANK])), [0, 0.42, -0.43, 0.42, 0.14, 0.01, '#2b2018'], [0, 0.36, 0, 1.02, 0.5, 0.74, JUTE], ...[...Array(10)].map((_, i) => [((i % 5) - 2) * 0.19, 0.65, i > 4 ? 0.15 : -0.15, 0.15, what === 2 ? 0.07 : 0.13, what === 2 ? 0.3 : 0.15, ['#f0a020', '#efe5c8', '#9fb7c4', '#2b2b30'][what % 4]])]);
    const lid = part(root, [[0, 0, 0, 1.2, 0.05, 0.28, SLAT], [0, 0, -0.29, 1.2, 0.05, 0.27, PLANK], [0, 0, 0.29, 1.2, 0.05, 0.27, PLANK], [-0.4, 0.035, 0, 0.09, 0.03, 0.84, PLANK], [0.4, 0.035, 0, 0.09, 0.03, 0.84, PLANK]], 0, 0.77, 0), bar = part(root, [[0, 0, -0.3, 0.035, 0.035, 0.75, '#c23b2c', 0.35]], 0.2, 0.78, -0.42); bar.visible = false;
    return { root, pull(k) { bar.visible = k > 0; bar.rotation.x = -k * 0.5 + Math.sin(k * 40) * 0.05; lid.rotation.x = k * 0.28; lid.position.y = 0.77 + k * 0.07; if (k >= 1 && !lid.userData.off) { lid.userData.off = true; bar.visible = false; act(0.7, (q) => { bar.visible = false; lid.position.set(0, 0.84 + Math.sin(q * Math.PI) * 0.5 - q * 0.42, q * 0.8); lid.rotation.x = 0.28 + q * 1.2; }); } }, show() { part(root, THING.ledger(), 0, 0.8, 0).rotation.x = -0.3; } };
  }
  // Where a watchman can see: a painted fan at his feet, amber, red when it has you.
  function cone(range, half) {
    const list = [], P = [], N = [], C = [], n = 9, strip = (a, r, w, d) => { const q = body([[0, 0, 0, w, 0.015, d, '#fff']], paint); q.position.set(Math.sin(a) * r, 0, -Math.cos(a) * r); q.rotation.y = -a; q.updateMatrix(); q.geometry.applyMatrix4(q.matrix); list.push(q.geometry); };
    for (const a of [-half, half]) strip(a, range * 0.52, 0.07, range * 0.94);
    for (const r of [0.3, 0.5, 0.7, 0.85, 1]) for (let i = 0; i < n; i++) strip(-half + ((i + 0.5) / n) * half * 2, range * r, ((range * r * half * 2) / n) * (r === 1 ? 1.02 : 0.45), r === 1 ? 0.12 : 0.06);
    for (const g of list) { P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); C.push(...g.attributes.color.array); g.dispose(); }
    const root = toy(null), m = new THREE.Mesh(geo(P, N, C), lit[0]); root.add(m);
    return { root, at(p, h, hot) { root.position.set(p.x, (G.world.groundY(p.x, p.z) || 0) + 0.07, p.z); root.rotation.y = -h; m.material = lit[hot ? 1 : 0]; } };
  }
  // A handcart under a tarpaulin, or sacks and baskets: something to be behind.
  const cover = (p, kind = 0) => toy(p, kind % 2
    ? [[-0.5, 0.3, 0, 0.7, 0.6, 0.6, JUTE], [0.35, 0.32, 0.05, 0.75, 0.64, 0.62, '#a07c48'], [-0.1, 0.88, 0, 0.8, 0.55, 0.58, '#c09a62'], { c: [0.95, 0.4, 0, 0.32, 0.8, '#8a6230'] }, { c: [0.95, 0.95, 0, 0.36, 0.3, '#a9793c'], top: 0.3 }, [-0.1, 1.25, 0, 0.62, 0.2, 0.5, '#a07c48']]
    : [[0, 0.62, 0, 2.1, 0.1, 0.95, TEAK], [0, 1.02, 0, 1.9, 0.7, 0.86, '#2f5f86'], [0, 1.42, 0, 1.6, 0.14, 0.7, '#37709d'], [0, 1.0, -0.44, 1.92, 0.05, 0.02, '#e8d9b0'], ...[-0.62, 0.62].flatMap((x) => [-0.5, 0.5].map((z) => ({ c: [x, 0.36, z, 0.36, 0.07, '#2b2018', HALF] }))), ...[-0.35, 0.35].map((z) => [1.45, 0.72, z, 1.0, 0.06, 0.06, TEAK])]);
  // A fruit stall somebody is about to run through.
  function stall(p, n = 0) {
    const col = ['#f08a1e', '#d8362c', '#7fae3a'][n % 3], root = toy(p, [[0, 0.62, 0, 1.5, 0.08, 0.8, TEAK], ...[-0.66, 0.66].flatMap((x) => [-0.32, 0.32].map((z) => [x, 0.3, z, 0.07, 0.62, 0.07, '#54301a'])), ...[...Array(15)].map((_, i) => [((i % 5) - 2) * 0.24, 0.74 + (i > 9 ? 0.13 : 0), (Math.floor(i / 5) - 1) * 0.22, 0.16, 0.16, 0.16, col]), [0, 0.42, -0.4, 1.4, 0.3, 0.02, '#e8d9b0']]), y = root.position.y;
    return { x: p.x, z: p.z, hit: false, root, crash(push) { if (this.hit) return; this.hit = true; act(0.45, (k) => { root.rotation.z = ease(k) * 1.45; root.position.y = y + Math.sin(k * Math.PI) * 0.15 + k * 0.35; }); burst(p, [...Array(14)].map((_, i) => [i < 11 ? [[0, 0, 0, 0.16, 0.16, 0.16, col]] : [[0, 0, 0, 0.7, 0.05, 0.16, TEAK]], 0.9]), push, 4); } };
  }
  // A brass sight on a tripod, which turns with the camera.
  function tripod(p) {
    const root = toy(p, [...[0, 1, 2].map((i) => { const a = (i * Math.PI * 2) / 3; return [Math.sin(a) * 0.2, 0.62, Math.cos(a) * 0.2, 0.05, 1.28, 0.05, TEAK, -Math.cos(a) * 0.3, Math.sin(a) * 0.3]; }), { c: [0, 1.25, 0, 0.15, 0.04, BRASS] }]);
    const top = part(root, [{ c: [0, 0.03, 0, 0.13, 0.03, '#f4ead0'] }, [0, 0.09, 0, 0.05, 0.12, 0.05, BRASS], { c: [0, 0.18, 0, 0.045, 0.5, BRASS, HALF] }, { c: [0, 0.18, -0.27, 0.06, 0.05, '#1b1d20', HALF] }], 0, 1.27, 0);
    return { root, aim(h) { top.rotation.y = -h - root.rotation.y; } };
  }
  // A harbour winch: the crate swings on its rope, and lands on the stack when let go in time.
  function winch(p) {
    const root = toy(p, [[0, 0.1, 0.5, 1, 0.2, 1, DARK], [0, 1.9, 0.5, 0.18, 3.6, 0.18, '#d8a02c'], [0, 3.62, -0.5, 0.14, 0.14, 2.4, '#d8a02c'], [0, 2.9, 0.05, 0.09, 1.7, 0.09, '#b98420', 0.75], { c: [0, 1, 0.3, 0.2, 0.4, STEEL, 0, HALF] }, [0.3, 1, 0.3, 0.05, 0.05, 0.5, '#b3261e', 0.4]]); let n = 0;
    const load = (y) => [[0, y, 0, 0.8, 0.4, 0.55, SLAT], [0, y + 0.2, 0, 0.7, 0.06, 0.46, '#e9f4f8'], ...[-0.22, 0, 0.22].map((x) => [x, y + 0.26, 0, 0.14, 0.08, 0.4, '#8fb0c4'])], rope = part(root, [[0, -0.9, 0, 0.03, 1.8, 0.03, '#e8dcc0'], ...load(-2.05)], 0, 3.6, -1.5);
    return { root, swing(v) { rope.rotation.z = (v - 0.5) * 1.5; }, land() { part(root, load(0.2), -1.35 - Math.floor(n / 3) * 0.9, (n % 3) * 0.48, 0.2); n++; rope.visible = false; act(0.4, () => {}, () => { rope.visible = true; }); }, slip() { burst(rel(p, 0, 0, -1.5), [...Array(6)].map(() => [[[0, 0, 0, 0.12, 0.08, 0.34, '#8fb0c4']], 1.2])); } };
  }
  // The auction floor: an awning with bulbs, the lots on ice.
  function auction(p) {
    const root = toy(p, [[0, 0.75, 0, 3, 0.1, 1, '#5f8fa3'], [0, 0.36, 0, 2.8, 0.7, 0.8, '#3d6376'], [0, 0.84, 0, 2.9, 0.1, 0.9, '#e9f6fb'], ...[-1.7, 1.7].map((x) => [x, 1.5, 0.5, 0.08, 3, 0.08, '#54301a']), ...[...Array(9)].map((_, i) => [-1.68 + i * 0.42, 3, -0.3, 0.42, 0.05, 1.8, i % 2 ? '#f3ead8' : '#c8303a', 0.18]), ...[-1.2, -0.4, 0.4, 1.2].map((x) => [x, 2.62, -0.7, 0.12, 0.16, 0.12, '#ffe0a0', 0, 0, 9]), [0, 2.5, 0.48, 2.4, 0.5, 0.05, '#12344a'], [0, 2.5, 0.45, 2.1, 0.07, 0.02, '#f6ead2']]);
    const fish = (x, c, l) => [[x, 0.95, 0, 0.13, 0.09, l, c], [x, 0.95, l * 0.58, 0.18, 0.03, 0.12, c]], leg = '#d8552c';
    const F = [part(root, [-1.05, -0.8, -0.55].flatMap((x) => fish(x, '#dfe7ea', 0.45))), part(root, [-0.15, 0.08, 0.31].flatMap((x) => fish(x, '#7fa0b6', 0.6))), part(root, [[0.95, 0.98, 0, 0.34, 0.14, 0.26, leg], ...[-1, 1].flatMap((s) => [[0.95 + s * 0.26, 1.02, -0.16, 0.14, 0.09, 0.14, '#e8683a'], ...[0, 1, 2].map((i) => [0.95 + s * 0.22, 0.95, i * 0.08, 0.16, 0.03, 0.03, leg])])])];
    return { root, lot(n, t) { F.forEach((o, i) => { o.visible = i >= n; o.position.y = i === n ? 0.16 + Math.sin(t * 3) * 0.04 : 0; }); } };
  }
  const table = (p) => toy(p, [[0, 0.7, 0, 0.9, 0.06, 0.55, '#8c1f2f'], ...[-0.38, 0.38].map((x) => [x, 0.34, 0, 0.06, 0.68, 0.45, '#54301a']), { c: [0.22, 0.79, 0.05, 0.05, 0.14, STEEL] }, [-0.2, 0.75, 0, 0.3, 0.03, 0.22, '#efe5c8']]);

  // Something carried on a vehicle.
  const onto = (v, list) => { const o = toy(null, list, { keep: true }); return { o, set(q, y, tilt = 0) { o.position.set(q.pos.x, (q.pos.y || 0) + y, q.pos.z); o.rotation.set(0, -q.heading, tilt, 'YXZ'); } }; };
  // A point in a prop's own frame.
  function rel(p, x, y, z) { const h = p.heading || 0, s = Math.sin(h), c = Math.cos(h); return { x: p.x + x * c - z * s, y: ground(p) + y, z: p.z + x * s + z * c, heading: h }; }
  // A short framed look at the thing that matters. The job waits; a key skips it.
  const cut = (c, id, at, look, dur = 1.7, fov = 34) => c.scene({ id: `cut-${id}`, skippable: true, shots: [{ dur, cam: { at, look, fov, move: 'push' }, lines: [] }] });

  return {
    toy, part, bin, hold, act, burst, safe, door, drawers, crate, cone, cover, stall, tripod, winch, auction, table, onto, cut, rel, ground,
    get size() { return toys.size; },
    update(dt) { for (const a of acts) { a.t += dt; const k = Math.min(1, a.t / a.dur); a.fn(k); if (k >= 1) { acts.delete(a); a.end?.(); } } },
    // A new stage: what earlier ones left behind, out of the way, is cleared.
    sweep(i) { stage = i; const p = G.player.pos; for (const o of [...toys]) if (!o.userData.keep && o.userData.stage < i && (o.userData.stage < i - 1 || Math.hypot(o.position.x - p.x, o.position.z - p.z) > 45)) bin(o); },
    clear() { for (const o of [...toys]) bin(o); acts.clear(); stage = 0; },
  };
}

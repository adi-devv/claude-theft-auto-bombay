// The city: builds ground, sea, railway, buildings, landmarks and street furniture from the map
// contract, registers collisions and spawn points, and streams level of detail.
import { HALTS, DECK } from './transit-halts.js';
import * as THREE from 'three';
import { createField, RECT } from './field.js';
import { Geo } from './geo.js';
import { createFacadeTextures } from './textures.js';
import { cityMaterial, shopOpen } from './materials.js';
import { noiseTex } from '../render/shared.js';
import { SHADOW_LAYER } from '../render/index.js';
import { buildRoads, buildFootpaths, buildSplat, buildLand, buildSea, buildEdges, buildRail, beachY } from './ground.js';
import { createBuildings } from './buildings.js';
import { buildLandmarks, cstShed, kalaGhoda } from './landmarks.js';
import { createProps } from './props.js';
import { bakeLight } from './bake.js';
import { planJetties, buildJetties } from './waterfront.js';
import { buildDocks } from './docks.js';
import { createShore } from './shore.js';
import { createInteriors } from './interiors.js';
import { buildHill } from './hill.js';
import { createFlood } from './flood.js';

const CH = 128;
const NEAR = 225, HEAVY = 150; // metres from the camera to a chunk's edge where full detail switches on; dense chunks later. Closer in a severe storm, whose murk hides the change and pays for the rain

export default function create(G) {
  const W = G.world, { map, roadnet, colliders } = W;
  const group = new THREE.Group(); group.name = 'city'; group.matrixAutoUpdate = false;
  const walks = [], thin = [], chunks = new Map(), stats = { buildings: 0, landmarks: 0, nearTris: 0, farTris: 0, ms: {} };
  let flood, props, city, rooms = null, tick = 0, warm = null, seenX = 1e9, seenZ = 1e9, seenK = 0;
  const free = function () { this.array = null; }; // the GPU has it; give the heap back

  const chunk = (x, z) => { const i = Math.floor(x / CH), j = Math.floor(z / CH), k = `${i},${j}`; let c = chunks.get(k); if (!c) chunks.set(k, (c = { near: new Geo(), far: new Geo(), todo: [], i, j })); return c; };
  const nearGeo = (x, z) => chunk(x, z).near, farGeo = (x, z) => chunk(x, z).far;
  // Walls, rails and quays are light enough to stay on at any distance.
  const bigEdge = new Map();
  const edgeGeo = (x, z) => { const k = `${Math.floor(x / 384)},${Math.floor(z / 384)}`; let g = bigEdge.get(k); if (!g) bigEdge.set(k, (g = new Geo())); return g; };

  function mesh(geo, { cast = false, shadowOnly = false, name = 'city' } = {}) {
    const m = new THREE.Mesh(geo, city); m.name = name; m.matrixAutoUpdate = false; m.receiveShadow = !shadowOnly; m.castShadow = cast || shadowOnly;
    if (shadowOnly) m.layers.set(SHADOW_LAYER);
    group.add(m); return m;
  }
  const build = (g) => { const b = g.build(); if (!b) return null; for (const k in b.attributes) b.attributes[k].onUpload(free); b.index.onUpload(free); b.userData.lod = g.lod; return b; };
  // Landmarks, walls and near blocks shed what is under a pixel: from about 130 m, and again from 300 m.
  const level = (m, l) => { const L = m.geometry.userData.lod; if (L && m.userData.l !== l) { m.userData.l = l; m.geometry.setDrawRange(0, L[l]); } };
  const shed = (m) => { const L = m.geometry.userData.lod; if (!L) return; thin.push(m); m.onBeforeShadow = (r, o, c, sc) => { if (sc.right > 50) m.geometry.setDrawRange(0, L[sc.right > 200 ? 0 : 1]); }; m.onAfterShadow = () => m.geometry.setDrawRange(0, L[m.userData.l ?? 2]); };
  // Full detail of one chunk, built when it is first wanted (or when nothing else is waiting).
  // A chunk takes 5 to 50 ms, so in play it is written a few buildings at a time within `budget` ms,
  // and so is the last part, sorting and measuring (Geo.stages).
  function detail(c, budget = Infinity) {
    const t = performance.now(), g = c.near, over = () => performance.now() - t > budget; c.at ??= 0; let done = false;
    while (c.at < c.todo.length && !over()) c.todo[c.at++](g);
    if (c.at >= c.todo.length) { c.last ??= g.stages(); while (!done && !over()) { const r = c.last.next(); if (r.done) { done = true; c.geo = r.value; } } }
    const ms = performance.now() - t; stats.sliceMs = Math.max(stats.sliceMs || 0, +ms.toFixed(1)); stats.detailSum = +((stats.detailSum || 0) + ms).toFixed(1);
    if (!done) return;
    c.todo = c.last = null; stats.nearTris += g.tris; c.near = null; c.detail = false; const b = c.geo; c.geo = null;
    if (b) { for (const k in b.attributes) b.attributes[k].onUpload(free); b.index.onUpload(free); b.userData.lod = g.lod; c.near = mesh(b, { name: 'near' }); c.near.visible = false; c.near.userData.tris = g.tris; shed(c.near); }
  }
  // Blocks that are not wanted yet are built in the time the browser has left over between frames.
  // What it does not get round to is done in the frame once it is close (frame() below).
  let wanted = null, asked = false; const idle = typeof requestIdleCallback === 'function' && !G.params?.manual && !G.params?.freeze;
  function spare(dl) { asked = false; const c = wanted, left = dl.timeRemaining() - 1.5; if (c?.detail && !c.ready && left > 0.5 && !dl.didTimeout) { detail(c, Math.min(4, left)); ask(); } }
  function ask() { if (!asked) { asked = true; requestIdleCallback(spare); } }
  const pause = () => new Promise((r) => setTimeout(r, 0));

  function pitches() { // cricket strips laid out on the maidans
    const P = [], add = (x, z, h) => { if (map.zoneAt(x, z)?.use === 'cricket') P.push({ x, z, heading: h }); };
    for (let z = 10; z < 260; z += 62) for (const x of [-203, -160]) add(x, z + (x < -180 ? 0 : 24), 0.06);
    add(-150, -112, 0.4); add(-98, -86, 0.4); add(-176, -186, 0.1); add(-62, -372, 0.35); add(20, -398, 0.5); add(86, -378, 0.5); add(-78, -470, 0.2); return P;
  }

  function walls() { // compound walls that close the restricted docks and the north and south ends
    const run = (ax, az, bx, bz, h, layer, col) => {
      const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 8)), hd = Math.atan2(bx - ax, -(bz - az));
      for (let i = 0; i < n; i++) { const x = ax + ((bx - ax) * (i + 0.5)) / n, z = az + ((bz - az) * (i + 0.5)) / n, l = L / n / 2; if (F.outerDist(x, z) < 1.2 || !map.isLand(x, z) || F.overlaps(x, z, 0.3, l, hd, 0.2)) continue; const r = F.railAt(x, z); if (r && r.d < r.half + 1) continue; const g = edgeGeo(x, z); g.at(x, 0, z, hd).flood(0).mat(layer, col, { seed: 6 }).box(-0.2, 0, -l, 0.2, h, l, 3, { front: false, back: false }); g.mat('plain', '#a59c8a').box(-0.3, h, -l, 0.3, h + 0.16, l, 3, { front: false, back: false, bottom: true }); g.box(-0.34, 0, -l - 0.3, 0.34, h + 0.45, -l + 0.3, 3); colliders.addBox(x, z, 0.3, l, hd, { y1: h, tag: 'wall' }); }
    };
    for (const z of map.ZONES) if (z.use === 'restricted') for (let i = 0; i < z.poly.length; i++) { const a = z.poly[i], b = z.poly[(i + 1) % z.poly.length]; run(a[0], a[1], b[0], b[1], 3.4, 'rustic', '#8a8172'); }
    run(-1318, -1046, 540, -1046, 3.6, 'plain', '#a89c86'); run(-168, 834, 176, 834, 3.6, 'plain', '#a89c86');
    const B = W.bounds, cx = (B.minX + B.maxX) / 2, cz = (B.minZ + B.maxZ) / 2, hx = (B.maxX - B.minX) / 2 + 40, hz = (B.maxZ - B.minZ) / 2 + 20;
    for (const [x, z, a, b] of [[cx, B.minZ - 9, hx, 2], [cx, B.maxZ + 9, hx, 2], [B.minX - 20, cz, 2, hz], [B.maxX + 34, cz, 2, hz], [-880, 85, 2, 780], [-1125, -694, 247, 2]]) colliders.addBox(x, z, a, b, 0, { y0: -10, y1: 200, tag: 'edge' });
  }

  function medians() {
    for (const r of roadnet.roads) {
      if (!r.median) continue; const w = r.median / 2 - 0.22, R = G.rng.stream(`median:${r.id}`);
      for (let s = r.sA + 7.2, k = 0; s < r.sB - 7.2; s += 2, k++) { const p = roadnet.sample(r, s + 1), g = edgeGeo(p.x, p.z), o = { front: s < r.sA + 9, back: s > r.sB - 9.5, top: false }; g.at(p.x, 0, p.z, p.heading).flood(0).mat('plain', k % 2 ? '#1d1d1e' : '#c99a1c', { seed: 2 }).box(-w, 0, -1.02, w, 0.24, 1.02, 3, { ...o, front: true, back: true }); g.mat('plain', '#6f675a').floor(-w, -1.02, w, 1.02, 0.24, 3); if (w > 0.5) g.mat('plain', '#4a3b2b').floor(-w + 0.22, -1.02, w - 0.22, 1.02, 0.245, 2); if (k % 13 !== 6) out.shrubs.push([p.x + R.range(-0.1, 0.1), p.z + R.range(-0.3, 0.3), R.range(0.75, 1.15)]); }
    }
  }

  // Iron railings on a knee wall round every maidan, open at gates; football goals on the two
  // northern ones.
  function maidans() {
    for (const z of map.ZONES) {
      if (z.use !== 'cricket' || !z.poly) continue; let cx = 0, cz = 0; for (const q of z.poly) { cx += q[0] / z.poly.length; cz += q[1] / z.poly.length; }
      for (let i = 0; i < z.poly.length; i++) {
        const a = z.poly[i], b = z.poly[(i + 1) % z.poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = Math.atan2(b[0] - a[0], -(b[1] - a[1])), n = Math.max(1, Math.round(L / 4)), l = L / n / 2, ix = Math.cos(h), iz = Math.sin(h), sd = (cx - a[0]) * ix + (cz - a[1]) * iz > 0 ? 1 : -1;
        for (let k = 0; k < n; k++) {
          if (k % 9 === 4) continue; const t = (k + 0.5) / n; let x = 0, y = 0, ok = false; for (const inn of [0.6, 1.6, 2.6, 3.6]) { x = a[0] + (b[0] - a[0]) * t + ix * sd * inn; y = a[1] + (b[1] - a[1]) * t + iz * sd * inn; if (F.outerDist(x, y) > 0.35) { ok = true; break; } } const r = F.railAt(x, y);
          if (!ok || F.overlaps(x, y, 0.3, l, h, 0) || F.inKeep(x, y) || (r && r.d < r.half + 1) || !map.isLand(x, y)) continue;
          const ref = {}; (F.fence ||= []).push({ pool: 'paling', x, y: 0.1, z: y, h, s: [1, 1, l / 2], ref }); // props.js hangs the panel, so that a car can take it down
          colliders.addBox(x, y, 0.16, l, h, { y1: 1.6, tag: 'railing', low: true, breakable: true, ref });
        }
      }
      if (z.id === 'oval') continue;
      for (const [dx, dz, h] of [[-34, 26, 0.3], [18, 40, 1.2]]) for (const e of [-1, 1]) { const x = cx + dx + Math.sin(h) * e * 24, y = cz + dz - Math.cos(h) * e * 24; if (F.zoneAt(x, y) !== z) continue; const g = edgeGeo(x, y).at(x, 0.1, y, h).flood(0).mat('smooth', '#f2f0ea'); for (const s of [-3, 3]) { g.cbox(s, 0, 0, 0.12, 2.4, 0.12, 2); const c = Math.cos(h), n = Math.sin(h); colliders.addCircle(x + s * c, y + s * n, 0.1, { y1: 2.4, tag: 'post' }); } g.cbox(0, 2.3, 0, 6.1, 0.12, 0.12, 2, { bottom: true }); }
    }
  }

  let F, shore;
  const out = { signs: [], shopGlow: [], beacons: [], masses: [], tetrapods: [], treeAt: [], yardTrees: [], shrubs: [], landmarkSigns: [], landmarkSigns0: [], jettyLamps: [], bollards: [], platforms: [], jets: null };

  return {
    name: 'world',
    async init() {
      let t = performance.now(); const lap = (k) => { const n = performance.now(); stats.ms[k] = Math.round(n - t); t = n; };
      G.scene.add(group);
      // What stands on Malabar Hill is laid out at street level and lifted by the lie of the land.
      const addBox = colliders.addBox, addCircle = colliders.addCircle, addGlow = G.render?.addGlow, lift = (x, z, o) => { const y = map.hillY(x, z); return y ? { ...o, y0: (o?.y0 ?? 0) > 0.6 ? o.y0 + y : o?.y0 ?? 0, y1: (o?.y1 ?? 30) + y } : o; };
      colliders.addBox = (x, z, hx, hz, rot, o) => addBox.call(colliders, x, z, hx, hz, rot, lift(x, z, o)); colliders.addCircle = (x, z, r, o) => addCircle.call(colliders, x, z, r, lift(x, z, o)); if (addGlow) G.render.addGlow = (x, y, z, ...a) => addGlow.call(G.render, x, y + map.hillY(x, z), z, ...a);
      F = createField(G); lap('field');
      const tex = createFacadeTextures(noiseTex.image.data), painted = tex.ready; city = cityMaterial(tex.facA, tex.facB); lap('textures'); await pause();
      for (const l of map.LANDMARKS) if (!l.backdrop && l.id === 'wankhede') { for (let a = 0; a < 4; a++) F.claim(l.x, l.z, 57, 24, (a * Math.PI) / 4, l.id); } else if (!l.backdrop && l.id !== 'flora_fountain') F.claim(l.x, l.z, l.w / 2 + 2, l.d / 2 + 3, (l.heading * Math.PI) / 180, l.id);
      // Forecourts, and the long views the city is known for, stay open.
      for (const l of map.LANDMARKS) { if (l.backdrop || l.id === 'wankhede') continue; const h = (l.heading * Math.PI) / 180, fx = Math.sin(h), fz = -Math.cos(h); F.keepOpen(l.x + fx * l.d / 2, l.z + fz * l.d / 2, l.x + fx * (l.d / 2 + 26), l.z + fz * (l.d / 2 + 26), l.w / 2, 0); }
      for (const [id, b, dist, r = 9, sp = 0.32] of [['cst', 228, 150], ['flora_fountain', 215, 72, 10, 0.3], ['eros', 75, 108], ['crawford', 150, 112], ['townhall', 268, 130, 7, 0.2], ['bmc', 128, 120], ['museum', 262, 80], ['highcourt', 266, 130, 30, 0.12]]) { const l = map.LANDMARKS.find((q) => q.id === id), a = (b * Math.PI) / 180; F.keepOpen(l.x + Math.sin(a) * dist, l.z - Math.cos(a) * dist, l.x, l.z, r, sp, dist); }
      const P = pitches(); W.spawnPoints.cricket = P;
      flood = createFlood(G, group, buildRoads(G, group)); buildFootpaths(G, group, F); buildFootpaths(G, group, F, 3); for (const m of group.children) if (m.name === 'footpath' || m.name === 'footpath-far') walks.push(m); lap('roads'); await pause();
      shore = createShore(map); buildLand(G, group, F, buildSplat(G, P), shore); buildSea(G, group, shore, F); lap('land'); await pause();
      out.jets = planJetties(G); out.edgeGeo = edgeGeo; buildEdges(G, edgeGeo, F, out); buildJetties(G, edgeGeo, out.jets, out); stats.shore = shore.dress(G, edgeGeo); buildRail(G, edgeGeo, nearGeo, F, out); medians(); maidans(); lap('edges');

      const L = buildLandmarks(G, F, (def, g) => {
        if (def.id === 'cst') { cstShed(g, colliders); }
        if (def.id === 'jehangir') { let best = null; for (let x = 40; x < 80; x += 2) for (let z = 218; z < 250; z += 2) { const o = F.outerDist(x, z); if (o < 0.5 || F.roadDist(x, z) < 3 || F.overlaps(x, z, 2, 3, 0, 0)) continue; const d = Math.hypot(x - 52, z - 230); if (!best || d < best[2]) best = [x, z, d]; } if (best) { out.statue = best; kalaGhoda(g, colliders, best[0], best[1], 3.6); F.claim(best[0], best[1], 5, 5, 0, 'kala_ghoda'); } }
        const b = build(g); if (!b) return; stats.landmarks++; stats.nearTris += g.tris; const m = mesh(b, { cast: !def.backdrop, name: `lm:${def.id}` }); shed(m); if (!def.backdrop) m.layers.enable(SHADOW_LAYER);
      });
      W.landmarks = L.records; for (const m of L.masses) out.masses.push({ ...m, landmark: true }); out.landmarkSigns = [...L.signs, ...out.landmarkSigns0]; lap('landmarks'); await pause();

      const bl = createBuildings(G, F, nearGeo, farGeo, out, (x, z, fn) => { chunk(x, z).todo.push(fn); }); bl.streets(); lap('streets'); await pause(); buildDocks(G, F, { nearGeo, farGeo, edgeGeo, out }); bl.blocks(); stats.sealed = bl.seal(); walls(); bl.beyond(); const hillGeo = new Geo(), towerGeo = new Geo(), hillCars = buildHill(G, F, hillGeo, towerGeo, out); for (const [g, name] of [[hillGeo, 'hill'], [towerGeo, 'lm:aasmaan']]) { stats.nearTris += g.tris; const m = mesh(build(g), { cast: true, name }); shed(m); m.layers.enable(SHADOW_LAYER); } stats.tower = out.towerTop + map.HILL_TOP; W.estates = map.ESTATES; rooms = createInteriors(G, nearGeo); rooms.place(); stats.buildings = bl.count; lap('blocks'); await pause();
      for (const c of chunks.values()) {
        c.cx = (c.i + 0.5) * CH; c.cz = (c.j + 0.5) * CH; stats.farTris += c.far.tris;
        const f = build(c.far); c.detail = !!(c.near.v || c.todo.length); if (!c.detail) c.near = null; c.far = f && mesh(f, { name: 'far' }); if (f) c.shadow = mesh(f, { shadowOnly: true, name: 'shadow' });
      }
      for (const g of bigEdge.values()) { const b = build(g); if (b) shed(mesh(b, { name: 'edge' })); } lap('mesh'); await pause();

      props = createProps(G, F, group, out); const { lamps } = props.build(); W.spawnPoints.parking.push(...hillCars); lap('props');
      for (const l of L.lamps) { lamps.push({ x: l.x, z: l.z, c: 0xfff0dc, p: 2.2, y: 30 }); G.render?.addGlow?.(l.x, l.y, l.z, 0xfff4e0, 6, { intensity: 1.5, street: true }); }
      for (const b of [...out.beacons, ...L.beacons]) G.render?.addGlow?.(b.x, b.y, b.z, 0xff2010, 1.6, { intensity: 0.9, street: true });
      bakeLight({ lamps, shopGlow: out.shopGlow, masses: out.masses, treeAt: out.treeAt }); lap('bake');

      // Sand runs on down into the bay; everything else keeps the contract's answers.
      const surf = W.surface, gy = W.groundY;
      const slope = (x, z) => x < -545 && x > -836 && z < -735 && z > -1012;
      const platform = (x, z) => { for (const f of out.platforms) { const y = f(x, z); if (y !== null) return y; } return null; };
      W.surface = (x, z) => { const s = surf(x, z); if (s !== 'road' && s !== 'footpath' && (out.jets.inside(x, z) || platform(x, z) !== null)) return 'plaza'; return s === 'water' && ((slope(x, z) && beachY(G, x, z) > -0.7) || (shore.inside(x, z) && shore.height(x, z) > -1.2 && shore.height(x, z) !== null)) ? 'sand' : s; };
      // The railway cutting is open: track bed and planted banks. Something already down there (y, its
      // feet) stays down there when it passes beneath a road or a station's deck.
      const cutting = (x, z, y) => {
        if (x < -690 || x > -270 || z > -395) return null; const r = F.railAt(x, z); if (!r || r.y > -0.02) return null;
        const low = y !== undefined && y < -1.5, core = r.rail.half, deck = (HALTS[r.rail.id] || []).some((h) => r.s >= h.deck && r.s <= h.deck + DECK); if (r.d > r.half) return deck && !low && r.d < r.half + 1.4 ? 0.12 : null;
        if (!low) { if (deck) return 0.12; if (F.outerDist(x, z) < 0) return null; }
        const bed = r.y + 0.13; if (r.d < core) return bed;
        if (F.shelf?.has(`${r.rail.id}:${Math.floor(r.s / 6)}:${r.side}`)) return low ? bed : 0.1;
        return Math.min(bed + (0.12 - bed) * ((r.d - core) / (r.half - core)), low && deck ? -0.5 : 1);
      };
      W.spawnPoints.parking = W.spawnPoints.parking.filter((p) => !(cutting(p.x, p.z) < -0.3)); // nobody parks over the tracks
      W.groundY = (x, z, y) => out.jets.inside(x, z) ? out.jets.top : platform(x, z) ?? cutting(x, z, y) ?? (slope(x, z) && surf(x, z) === 'water' ? Math.max(-2, beachY(G, x, z)) : gy(x, z) + (x < -765 ? map.hillY(x, z) : 0));
      rooms.open();
      W.landmark = (id) => W.landmarks.find((l) => l.id === id) || null;
      for (const [x, z] of [[252, 510], [262, 560], [250, 600], [274, 535], [286, 590], [246, 640], [268, 660], [300, 560]]) W.spawnPoints.boats.push({ x, z, heading: G.rng.at('boat', x, z).range(-0.6, 0.6) + 0.3 });
      stats.count = { lamps: lamps.length, signs: out.signs.length, vendors: W.spawnPoints.vendors.length, parking: W.spawnPoints.parking.length, trees: out.treeAt.length, dressed: out.dressed?.placed };
      out.signs = out.shopGlow = out.tetrapods = null;
      colliders.addBox = addBox; colliders.addCircle = addCircle; if (addGlow) G.render.addGlow = addGlow;
      await painted; lap('tiles');
    },

    update(dt) { rooms?.update(dt); },

    frame() {
      if (!props) return; rooms?.frame(); flood.frame();
      const hr = G.time.clock ?? 12; shopOpen.value = hr < 0.5 ? 0.6 : hr < 6.5 ? 0.1 : hr < 9 ? 0.6 : hr < 23 ? 1 : 0.8;
      const p = G.camera.position, pp = G.params?.cam ? p : G.player?.pos ?? p; props.frame();
      const zoom = Math.tan((G.camera.fov || 55) * 0.00873) * 1.92; // 1 at the normal lens
      const jump = Math.abs(p.x - seenX) + Math.abs(p.z - seenZ) > 12 || zoom !== seenK; // the level of a whole block can wait two frames, unless the camera leapt
      if (jump || tick % 3 === 0) { seenX = p.x; seenZ = p.z; seenK = zoom;
      for (const m of walks) { const b = m.geometry.boundingBox, d = Math.hypot(Math.max(0, b.min.x - p.x, p.x - b.max.x), Math.max(0, b.min.z - p.z, p.z - b.max.z), Math.max(0, p.y)) * zoom; m.visible = m.name === 'footpath' ? d < 170 : d >= 170; }
      for (const m of thin) { if (!m.visible || m === warm?.near) continue; const b = m.geometry.boundingBox, d = Math.hypot(Math.max(0, b.min.x - p.x, p.x - b.max.x), Math.max(0, b.min.y - p.y, p.y - b.max.y), Math.max(0, b.min.z - p.z, p.z - b.max.z)) * zoom, l = m.userData.l ?? 2, k = l < 2 ? 0.93 : 1; level(m, d > 300 * (l < 1 ? 0.93 : 1) ? 0 : d > 130 * k ? 1 : 2); }
      }
      const h = CH / 2; let next = null, nd = 1e9;
      if (warm) { warm.near.visible = !!warm.on; warm.near.frustumCulled = true; warm.near.userData.l = -1; level(warm.near, 2); warm.ready = true; warm = null; }
      for (const c of chunks.values()) {
        const dx = Math.max(0, Math.abs(p.x - c.cx) - h), dz = Math.max(0, Math.abs(p.z - c.cz) - h), d = Math.hypot(dx, dz, Math.max(0, p.y - 30)), e = Math.hypot(Math.max(0, Math.abs(pp.x - c.cx) - h), Math.max(0, Math.abs(pp.z - c.cz) - h)), lim = (c.near?.userData?.tris > 9000 ? HEAVY : NEAR) * (1 - 0.3 * G.weather.severe), on = d < (c.on ? lim + 15 : lim) || (e < 90 && d > 400);
        // Detail not yet on the GPU goes up one chunk a frame, nearest first, drawn with nothing in it.
        if ((c.detail || c.near) && !c.ready) { if (d < nd) { nd = d; next = c; } if (!(on && d < 60)) continue; if (c.detail) detail(c); c.ready = true; }
        if (on === c.on) continue; c.on = on; if (c.near) c.near.visible = on; if (c.far) c.far.visible = !on || !c.near;
      }
      wanted = next; if (next && next.detail && !next.ready) { if (!idle) detail(next, nd < 110 ? 5 : nd < NEAR + 60 ? 2.5 : 1); else { if (nd < 110) detail(next, 4); else if (nd < NEAR + 20) detail(next, 1); ask(); } } // its mesh goes up on a later frame
      else if (next && !next.detail && !next.ready) { warm = next; next.near.geometry.setDrawRange(0, 0); next.near.frustumCulled = false; next.near.visible = true; }
      if (tick++ % 20 === 0) { let sea = !map.isLand(p.x, p.z); for (let i = 0; i < 8 && !sea; i++) sea = !map.isLand(p.x + Math.sin(i * 0.785) * 60, p.z + Math.cos(i * 0.785) * 60); W.nearSea = sea; }
    },
    telemetry: () => ({ ...stats, interiors: rooms?.telemetry() }),
  };
}

// The city: builds ground, sea, railway, buildings, landmarks and street furniture from the map
// contract, registers collisions and spawn points, and streams level of detail.
import * as THREE from 'three';
import { createField, RECT } from './field.js';
import { Geo } from './geo.js';
import { createFacadeTextures } from './textures.js';
import { cityMaterial } from './materials.js';
import { noiseTex } from '../render/shared.js';
import { SHADOW_LAYER } from '../render/index.js';
import { buildRoads, buildFootpaths, buildSplat, buildLand, buildSea, buildEdges, buildRail, beachY } from './ground.js';
import { createBuildings } from './buildings.js';
import { buildLandmarks, cstShed, kalaGhoda } from './landmarks.js';
import { createProps } from './props.js';
import { bakeLight } from './bake.js';
import { planJetties, buildJetties } from './waterfront.js';

const CH = 128;
const NEAR = 225; // metres from the camera to a chunk's edge where full detail switches on

export default function create(G) {
  const W = G.world, { map, roadnet, colliders } = W;
  const group = new THREE.Group(); group.name = 'city'; group.matrixAutoUpdate = false;
  const chunks = new Map(), stats = { buildings: 0, landmarks: 0, nearTris: 0, farTris: 0, ms: {} };
  let props, city, tick = 0;
  const free = function () { this.array = null; }; // the GPU has it; give the heap back

  const chunk = (x, z) => { const i = Math.floor(x / CH), j = Math.floor(z / CH), k = `${i},${j}`; let c = chunks.get(k); if (!c) chunks.set(k, (c = { near: new Geo(), far: new Geo(), edge: new Geo(), i, j })); return c; };
  const nearGeo = (x, z) => chunk(x, z).near, farGeo = (x, z) => chunk(x, z).far;
  // Walls, rails and quays are light enough to stay on at any distance.
  const bigEdge = new Map();
  const edgeGeo = (x, z) => { const k = `${Math.floor(x / 384)},${Math.floor(z / 384)}`; let g = bigEdge.get(k); if (!g) bigEdge.set(k, (g = new Geo())); return g; };

  function mesh(geo, { cast = false, shadowOnly = false, name = 'city' } = {}) {
    const m = new THREE.Mesh(geo, city); m.name = name; m.matrixAutoUpdate = false; m.receiveShadow = !shadowOnly; m.castShadow = cast || shadowOnly;
    if (shadowOnly) m.layers.set(SHADOW_LAYER);
    group.add(m); return m;
  }
  const build = (g) => { const b = g.build(); if (!b) return null; for (const k in b.attributes) b.attributes[k].onUpload(free); b.index.onUpload(free); return b; };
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
    run(-820, -1046, 540, -1046, 3.6, 'plain', '#a89c86'); run(-168, 834, 176, 834, 3.6, 'plain', '#a89c86');
    const B = W.bounds, cx = (B.minX + B.maxX) / 2, cz = (B.minZ + B.maxZ) / 2, hx = (B.maxX - B.minX) / 2 + 40, hz = (B.maxZ - B.minZ) / 2 + 20;
    for (const [x, z, a, b] of [[cx, B.minZ - 9, hx, 2], [cx, B.maxZ + 9, hx, 2], [B.minX - 20, cz, 2, hz], [B.maxX + 34, cz, 2, hz]]) colliders.addBox(x, z, a, b, 0, { y0: -10, y1: 200, tag: 'edge' });
  }

  function docks() { // transit sheds and quay cranes behind the port walls
    for (const z of map.ZONES) {
      if (z.use !== 'restricted') continue; const xs = z.poly.map((p) => p[0]), zs = z.poly.map((p) => p[1]), R = G.rng.stream(`docks:${z.id}`), hx = 9, hz = 21;
      for (let x = Math.min(...xs) + 14; x < Math.max(...xs) - 8; x += 31) for (let y = Math.min(...zs) + 28; y < Math.max(...zs) - 18; y += 54) {
        if (![[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([a, b]) => map.zoneAt(x + a * (hx + 2), y + b * (hz + 2)) === z) || F.overlaps(x, y, hx + 1, hz + 1, 0, 0)) continue;
        F.claim(x, y, hx + 1, hz + 1, 0, 'shed'); const H = R.range(7, 10), col = R.pick(['#8d8778', '#7b8a8c', '#a07a5c', '#8a5b4a', '#6f7f78']);
        for (const g of [nearGeo(x, y), farGeo(x, y)]) { g.at(x, 0.05, y, 0).flood(0).mat(z.id === 'dockyard' ? 'rustic' : 'roller', col, { seed: 9 }).box(-hx, 0, -hz, hx, H, hz, 5, { top: false }); g.mat('roof', '#7c4a3a', { seed: 4 }).gable(-hx, -hz, hx, hz, H, 3.4, 'z', 4, true, 0.6); }
        colliders.addBox(x, y, hx, hz, 0, { y1: H + 3, tag: 'building' }); out.masses.push({ x, z: y, hx, hz, h: H, heading: 0, landmark: true });
        if (map.zoneAt(x + 19, y + 12) === z && map.zoneAt(x + 19, y - 12) === z && !F.overlaps(x + 15.5, y - 2, 3, 11, 0, 0)) stack(x + 15.5, y + 12, R);
        if (R.chance(0.35)) { const g = edgeGeo(x + 14, y - 12), Y = R.pick(['#b8862a', '#3f6f8e', '#a5452f']); g.at(x + 14, 0.05, y - 12, R.range(-0.5, 0.5)).flood(0).mat('plain', Y, { seed: 3 }); for (const [a, b] of [[-3, -3], [3, -3], [3, 3], [-3, 3]]) g.box(a - 0.3, 0, b - 0.3, a + 0.3, 17, b + 0.3, 3); g.box(-3.4, 11, -3.4, 3.4, 11.7, 3.4, 3, { bottom: true }).box(-3.6, 17, -4, 3.6, 20.5, 5, 3, { bottom: true }).box(-0.6, 20.5, -30, 0.6, 21.8, 8, 3, { bottom: true }).box(-0.35, 20.5, -0.35, 0.35, 28, 0.35, 3).box(-0.05, 9, -26.05, 0.05, 20.5, -25.95, 3); out.beacons.push({ x: x + 14, y: 28.4, z: y - 12 }); }
      }
    }
  }

  // Containers stacked two deep between the sheds.
  function stack(x, z, R) {
    const C = ['#8a3a26', '#24506e', '#7a7f80', '#2f6a4c', '#b0762a', '#5a2f3c', '#c9c4b4']; let top = 0;
    for (let c = 0; c < 2; c++) for (let row = 0; row < 3; row++) { const n = R.int(0, 3), cx = x - 1.35 + c * 2.7, cz = z - 7 + row * 6.6; for (const g of [nearGeo(x, z), farGeo(x, z)]) { g.at(cx, 0.13, cz, 0).flood(0); for (let k = 0; k < n; k++) { g.mat('container', C[(c * 3 + row * 5 + k * 2 + n) % 7], { seed: k + row }); g.wall(1.22, -3.05, -1.22, -3.05, k * 2.6, k * 2.6 + 2.56, 0.5, 1).wall(-1.22, 3.05, 1.22, 3.05, k * 2.6, k * 2.6 + 2.56, 0.5, 1).wall(-1.22, -3.05, -1.22, 3.05, k * 2.6, k * 2.6 + 2.56, 1.25, 1).wall(1.22, 3.05, 1.22, -3.05, k * 2.6, k * 2.6 + 2.56, 1.25, 1).floor(-1.22, -3.05, 1.22, 3.05, k * 2.6 + 2.56, 3); } } if (n) colliders.addBox(cx, cz, 1.22, 3.05, 0, { y1: n * 2.6, tag: 'container' }); top = Math.max(top, n); }
    if (top) out.masses.push({ x, z, hx: 2.6, hz: 9.8, h: top * 2.6, heading: 0, landmark: true });
  }

  function medians() {
    for (const r of roadnet.roads) {
      if (!r.median) continue; const w = r.median / 2 - 0.22, R = G.rng.stream(`median:${r.id}`);
      for (let s = r.sA + 7.2, k = 0; s < r.sB - 7.2; s += 2, k++) { const p = roadnet.sample(r, s + 1), g = edgeGeo(p.x, p.z), o = { front: s < r.sA + 9, back: s > r.sB - 9.5, top: false }; g.at(p.x, 0, p.z, p.heading).flood(0).mat('plain', k % 2 ? '#1d1d1e' : '#c99a1c', { seed: 2 }).box(-w, 0, -1.02, w, 0.24, 1.02, 3, { ...o, front: true, back: true }); g.mat('plain', '#6f675a').floor(-w, -1.02, w, 1.02, 0.24, 3); if (w > 0.5) g.mat('plain', '#4a3b2b').floor(-w + 0.22, -1.02, w - 0.22, 1.02, 0.245, 2); if (k % 13 !== 6) out.shrubs.push([p.x + R.range(-0.1, 0.1), p.z + R.range(-0.3, 0.3), R.range(0.75, 1.15)]); }
    }
  }

  let F;
  const out = { signs: [], shopGlow: [], beacons: [], masses: [], tetrapods: [], treeAt: [], shrubs: [], landmarkSigns: [], landmarkSigns0: [], jettyLamps: [], platforms: [], jets: null };

  return {
    name: 'world',
    async init() {
      let t = performance.now(); const lap = (k) => { const n = performance.now(); stats.ms[k] = Math.round(n - t); t = n; };
      G.scene.add(group);
      F = createField(G); lap('field');
      const tex = createFacadeTextures(noiseTex.image.data), painted = tex.ready; city = cityMaterial(tex.facA, tex.facB); lap('textures'); await pause();
      for (const l of map.LANDMARKS) if (!l.backdrop && l.id === 'wankhede') { for (let a = 0; a < 4; a++) F.claim(l.x, l.z, 57, 24, (a * Math.PI) / 4, l.id); } else if (!l.backdrop && l.id !== 'flora_fountain') F.claim(l.x, l.z, l.w / 2 + 2, l.d / 2 + 3, (l.heading * Math.PI) / 180, l.id);
      // Forecourts, and the long views the city is known for, stay open.
      for (const l of map.LANDMARKS) { if (l.backdrop || l.id === 'wankhede') continue; const h = (l.heading * Math.PI) / 180, fx = Math.sin(h), fz = -Math.cos(h); F.keepOpen(l.x + fx * l.d / 2, l.z + fz * l.d / 2, l.x + fx * (l.d / 2 + 26), l.z + fz * (l.d / 2 + 26), l.w / 2, 0); }
      for (const [id, b, dist, r = 9, sp = 0.32] of [['cst', 228, 150], ['flora_fountain', 215, 72, 10, 0.3], ['eros', 75, 108], ['crawford', 150, 112], ['townhall', 268, 130, 7, 0.2], ['bmc', 128, 120], ['museum', 262, 80], ['highcourt', 266, 130, 30, 0.12]]) { const l = map.LANDMARKS.find((q) => q.id === id), a = (b * Math.PI) / 180; F.keepOpen(l.x + Math.sin(a) * dist, l.z - Math.cos(a) * dist, l.x, l.z, r, sp, dist); }
      const P = pitches(); W.spawnPoints.cricket = P;
      buildRoads(G, group); buildFootpaths(G, group, F); lap('roads'); await pause();
      buildLand(G, group, F, buildSplat(G, P)); buildSea(G, group); lap('land'); await pause();
      out.jets = planJetties(G); buildEdges(G, edgeGeo, F, out); buildJetties(G, edgeGeo, out.jets, out); buildRail(G, edgeGeo, F, out); medians(); lap('edges');

      const L = buildLandmarks(G, F, (def, g) => {
        if (def.id === 'cst') { cstShed(g, colliders); }
        if (def.id === 'jehangir') { let best = null; for (let x = 40; x < 80; x += 2) for (let z = 218; z < 250; z += 2) { const o = F.outerDist(x, z); if (o < 0.5 || F.roadDist(x, z) < 3 || F.overlaps(x, z, 2, 3, 0, 0)) continue; const d = Math.hypot(x - 52, z - 230); if (!best || d < best[2]) best = [x, z, d]; } if (best) { kalaGhoda(g, colliders, best[0], best[1], 3.6); F.claim(best[0], best[1], 5, 5, 0, 'kala_ghoda'); } }
        const b = build(g); if (!b) return; stats.landmarks++; stats.nearTris += g.tris; const m = mesh(b, { cast: !def.backdrop, name: `lm:${def.id}` }); if (!def.backdrop) m.layers.enable(SHADOW_LAYER);
      });
      W.landmarks = L.records; for (const m of L.masses) out.masses.push({ ...m, landmark: true }); out.landmarkSigns = [...L.signs, ...out.landmarkSigns0]; lap('landmarks'); await pause();

      const bl = createBuildings(G, F, nearGeo, farGeo, out); bl.streets(); lap('streets'); await pause(); bl.blocks(); docks(); walls(); bl.beyond(); stats.buildings = bl.count; lap('blocks'); await pause();
      for (const c of chunks.values()) {
        c.cx = (c.i + 0.5) * CH; c.cz = (c.j + 0.5) * CH; stats.nearTris += c.near.tris; stats.farTris += c.far.tris;
        const n = build(c.near), f = build(c.far); c.near = n && mesh(n, { name: 'near' }); if (c.near) c.near.visible = false; c.far = f && mesh(f, { name: 'far' }); if (f) c.shadow = mesh(f, { shadowOnly: true, name: 'shadow' });
      }
      for (const g of bigEdge.values()) { const b = build(g); if (b) mesh(b, { name: 'edge' }); } lap('mesh'); await pause();

      props = createProps(G, F, group, out); const { lamps } = props.build(); lap('props');
      for (const l of L.lamps) { lamps.push({ x: l.x, z: l.z, c: 0xfff0dc, p: 2.2, y: 30 }); G.render?.addGlow?.(l.x, l.y, l.z, 0xfff4e0, 6, { intensity: 1.5, street: true }); }
      for (const b of [...out.beacons, ...L.beacons]) G.render?.addGlow?.(b.x, b.y, b.z, 0xff2010, 1.6, { intensity: 0.9, street: true });
      bakeLight({ lamps, shopGlow: out.shopGlow, masses: out.masses, treeAt: out.treeAt }); lap('bake');

      // Sand runs on down into the bay; everything else keeps the contract's answers.
      const surf = W.surface, gy = W.groundY;
      const slope = (x, z) => x < -545 && z < -735 && z > -1012;
      const platform = (x, z) => { for (const f of out.platforms) { const y = f(x, z); if (y !== null) return y; } return null; };
      W.surface = (x, z) => { const s = surf(x, z); if (s !== 'road' && s !== 'footpath' && (out.jets.inside(x, z) || platform(x, z) !== null)) return 'plaza'; return s === 'water' && slope(x, z) && beachY(G, x, z) > -0.7 ? 'sand' : s; };
      W.groundY = (x, z) => out.jets.inside(x, z) ? out.jets.top : platform(x, z) ?? (slope(x, z) && surf(x, z) === 'water' ? Math.max(-2, beachY(G, x, z)) : gy(x, z));
      W.landmark = (id) => W.landmarks.find((l) => l.id === id) || null;
      for (const [x, z] of [[252, 510], [262, 560], [250, 600], [274, 535], [286, 590], [246, 640], [268, 660], [300, 560]]) W.spawnPoints.boats.push({ x, z, heading: G.rng.at('boat', x, z).range(-0.6, 0.6) + 0.3 });
      stats.count = { lamps: lamps.length, signs: out.signs.length, vendors: W.spawnPoints.vendors.length, parking: W.spawnPoints.parking.length, trees: out.treeAt.length };
      out.signs = out.shopGlow = out.tetrapods = null;
      await painted; lap('tiles');
    },

    frame() {
      if (!props) return;
      const p = G.camera.position, pp = G.params?.cam ? p : G.player?.pos ?? p; props.frame();
      const h = CH / 2;
      for (const c of chunks.values()) {
        const dx = Math.max(0, Math.abs(p.x - c.cx) - h), dz = Math.max(0, Math.abs(p.z - c.cz) - h), d = Math.hypot(dx, dz, Math.max(0, p.y - 30)), e = Math.hypot(Math.max(0, Math.abs(pp.x - c.cx) - h), Math.max(0, Math.abs(pp.z - c.cz) - h)), on = d < (c.on ? NEAR + 15 : NEAR) || (e < 90 && d > 400);
        if (on === c.on) continue; c.on = on; if (c.near) c.near.visible = on; if (c.far) c.far.visible = !on || !c.near;
      }
      if (tick++ % 20 === 0) { let sea = !map.isLand(p.x, p.z); for (let i = 0; i < 8 && !sea; i++) sea = !map.isLand(p.x + Math.sin(i * 0.785) * 60, p.z + Math.cos(i * 0.785) * 60); W.nearSea = sea; }
    },
    telemetry: () => stats,
  };
}

// Shops on the footpaths: kiosks with painted signs, their stock and the till. Owner: PLAY.
import * as THREE from 'three';
import { mergeParts } from '../combat/geo.js';

// side: +1 right of the road's A→B direction, −1 left. f: fraction along the road.
// Respray colours, linear RGB: Irani-café green, enamel blue, brick, mustard, dusk plum, bone.
const COATS = [[0.02, 0.16, 0.09], [0.02, 0.07, 0.3], [0.3, 0.05, 0.03], [0.55, 0.28, 0.03], [0.13, 0.04, 0.16], [0.62, 0.55, 0.42]];
const SHOPS = [
  { id: 'cafe_meherzad', kind: 'food', name: 'Café Meherzad', sub: 'Irani chai · bun maska · since 1931', road: 'vn1', f: 0.62, side: 1, menu: 'irani' },
  { id: 'sulaimani', kind: 'food', name: 'Sulaimani Nights', sub: 'Chai & kheema till dawn', road: 'cc1', f: 0.62, side: -1, menu: 'irani' },
  { id: 'khara_cart', kind: 'food', name: 'Khara Pav Centre', sub: 'Vada pav, extra chutney', road: 'mg4', f: 0.12, side: 1, menu: 'street' },
  { id: 'bhaji_bay', kind: 'food', name: 'Bay Bhaji House', sub: 'Pav bhaji on the necklace', road: 'svp', f: 0.62, side: -1, menu: 'street' },
  { id: 'dosa_dn', kind: 'food', name: "Shanta's Midnight Dosa", sub: 'Ghee roast · filter kaapi', road: 'dn2', f: 0.5, side: 1, menu: 'street' },
  { id: 'umbrella_fort', kind: 'arms', name: 'Peston Umbrella Works', sub: 'Repairs. Ask for the long ones.', road: 'pm1', f: 0.45, side: 1 },
  { id: 'umbrella_colaba', kind: 'arms', name: 'Monsoon Umbrella Mart', sub: 'All calibres of rain', road: 'ab1', f: 0.55, side: 1 },
  { id: 'umbrella_nariman', kind: 'arms', name: 'Backbay Brolly Co.', sub: 'Discreet. Waterproof.', road: 'np3', f: 0.3, side: -1 },
  { id: 'garage_bosco', kind: 'garage', name: "Bosco's Body Works", sub: 'Denting · painting · forgetting', road: 'wd1', f: 0.5, side: 1 },
  { id: 'garage_ballard', kind: 'garage', name: 'Ballard Motor Clinic', sub: 'No questions, only quotations', road: 'sv1', f: 0.5, side: -1 },
  { id: 'garage_princess', kind: 'garage', name: 'Princess Panel Beaters', sub: 'Fresh paint, fresh start', road: 'ps1', f: 0.5, side: 1 },
];

const FOOD = {
  irani: [
    { id: 'bun', name: 'Bun maska & chai', note: '+35 health', price: 60, health: 35 },
    { id: 'kheema', name: 'Kheema pav, double egg', note: '+70 health', price: 180, health: 70 },
    { id: 'berry', name: 'Berry pulao, full plate', note: 'Full health', price: 420, health: 100 },
  ],
  street: [
    { id: 'vada', name: 'Vada pav', note: '+25 health', price: 20, health: 25 },
    { id: 'bhaji', name: 'Pav bhaji, extra butter', note: '+60 health', price: 140, health: 60 },
    { id: 'dosa', name: 'Mysore masala dosa', note: 'Full health', price: 260, health: 100 },
  ],
};
// Vada pav stalls: CITY draws them and lists them in spawnPoints.stalls. These street corners
// stand in, with our own kiosk, until that list exists.
const VADA = [{ id: 'vada', name: 'Vada pav', note: '+25 health', price: 20, health: 25, eat: true }];
const CORNERS = [['promenade', 'md3', 0.3, -1], ['chowpatty', 'md4', 0.86, -1], ['churchgate', 'vn1', 0.35, 1], ['cst', 'dn2', 0.88, 1], ['flora', 'mg1', 0.12, -1], ['causeway', 'cc1', 0.4, 1], ['gateway', 'pj1', 0.18, 1], ['crawford', 'dn3', 0.85, -1]];
const ARMS = [
  { id: 'pistol', name: 'Kolaba 9 pistol', note: '24 rounds included', price: 6000, weapon: 'pistol', ammo: 24 },
  { id: 'shotgun', name: 'Dockyard Pump shotgun', note: '12 shells included', price: 14000, weapon: 'shotgun', ammo: 12 },
  { id: 'rifle', name: 'Bandar Carbine rifle', note: '60 rounds included', price: 32000, weapon: 'rifle', ammo: 60 },
  { id: 'ammo_pistol', name: 'Pistol rounds × 48', note: 'Kolaba 9', price: 800, ammoFor: 'pistol', ammo: 48 },
  { id: 'ammo_shotgun', name: 'Shells × 18', note: 'Dockyard Pump', price: 950, ammoFor: 'shotgun', ammo: 18 },
  { id: 'ammo_rifle', name: 'Rifle rounds × 90', note: 'Bandar Carbine', price: 2200, ammoFor: 'rifle', ammo: 90 },
  { id: 'vest', name: 'Lined raincoat', note: 'Full armour', price: 4500, armour: 100 },
  { id: 'bat', name: 'Gully Bat', note: 'English willow, almost', price: 450, weapon: 'bat', ammo: 0 },
  { id: 'lathi', name: 'Lathi', note: 'Male bamboo, brass ends', price: 300, weapon: 'lathi', ammo: 0 },
  { id: 'revolver', name: 'Bandobast .38 revolver', note: '18 rounds included', price: 8500, weapon: 'revolver', ammo: 18 },
  { id: 'ammo_revolver', name: 'Revolver rounds × 24', note: 'Bandobast .38', price: 700, ammoFor: 'revolver', ammo: 24 },
];
const GARAGE = [
  { id: 'repair', name: 'Panel beat & repair', note: 'Vehicle back to full health', price: 1200, repair: true },
  { id: 'respray', name: 'Respray & new plates', note: 'Repairs, and clears up to 3 beacons', price: 2800, repair: true, respray: true },
];

const PAINT = {
  food: { body: 0xb5402f, trim: 0xf4e3bd, awn: [0xf4e3bd, 0x2f7d5b] },
  arms: { body: 0x3b2b52, trim: 0xd9b45a, awn: [0x2b1f3d, 0xd9b45a] },
  garage: { body: 0x1f5d63, trim: 0xf0c04c, awn: [0x1f5d63, 0xf0e6cc] },
};

export function createShops(G) {
  const net = G.world.roadnet, list = [];

  const cityStalls = (G.world.spawnPoints?.stalls || []).filter((s) => s.kind === 'vadapav');
  const corners = cityStalls.length ? [] : CORNERS.map(([id, road, f, side]) => ({ id: `vada_${id}`, kind: 'food', name: 'Vada Pav', sub: 'Garam garam · extra chutney', road, f, side, items: VADA, quick: true }));
  for (const def of [...SHOPS, ...corners]) {
    const r = net.road(def.road);
    if (!r) continue;
    const foot = def.side > 0 ? r.footR : r.footL, s = r.sA + (r.sB - r.sA) * def.f;
    const stall = net.offsetPoint(r, s, def.side * (r.half + foot - 0.75));
    const h = stall.heading + (def.side > 0 ? -Math.PI / 2 : Math.PI / 2); // faces the road
    // Walk up to food and arms; drive up to a garage.
    const at = net.offsetPoint(r, s, def.side * (def.kind === 'garage' ? r.half - 1.7 : r.half + foot - 2.15));
    list.push({
      ...def, x: at.x, z: at.z, heading: h, stall: { x: stall.x, z: stall.z }, radius: def.kind === 'garage' ? 6.5 : 1.7,
      items: def.items || def.kind === 'food' ? FOOD[def.menu] : def.kind === 'arms' ? ARMS : GARAGE,
    });
    if (def.items) list[list.length - 1].items = def.items;
  }
  cityStalls.forEach((s, i) => {
    // The customer's side is the open one: in front, else behind, else beside.
    const h = s.heading || 0;
    let at = { x: s.x, z: s.z };
    for (const t of [0, Math.PI, Math.PI / 2, -Math.PI / 2]) { const x = s.x + Math.sin(h + t) * 1.6, z = s.z - Math.cos(h + t) * 1.6; if (!G.world.colliders.blocked(x, z, 0.35) && G.world.surface(x, z) !== 'road') { at = { x, z }; break; } }
    list.push({ id: `vada_${i}`, kind: 'food', name: 'Vada Pav', sub: 'Garam garam · extra chutney', items: VADA, quick: true, drawn: true, x: at.x, z: at.z, heading: h, stall: { x: s.x, z: s.z }, radius: 2 });
  });

  // What is on the counter and the back shelf. Counter top at y 1.015, back board at z 0.48.
  function dressCounter(kind, add) {
    const T = 1.015, shelf = (y) => add({ s: [2.2, 0.04, 0.2], p: [0, y, 0.38], c: 0x6d4a2c });
    if (kind === 'food') {
      // Steel tray of vadas, a pyramid of pav, chai glasses, the kettle on its stove, snack jars.
      add({ cyl: [0.27, 0.24, 0.05, 18], p: [-0.78, T + 0.025, -0.12], c: 0xc9ced2 });
      for (let k = 0; k < 7; k++) add({ cyl: [0.05, 0.075, 0.07, 9], p: [-0.78 + (k ? Math.cos(k * 1.047) * 0.15 : 0), T + (k ? 0.085 : 0.13), -0.12 + (k ? Math.sin(k * 1.047) * 0.15 : 0)], c: k % 2 ? 0xc77a24 : 0xb5681c });
      for (let r = 0; r < 3; r++) for (let k = 0; k < 3 - r; k++) { const x = -0.42 + r * 0.07 + k * 0.14, y = T + 0.04 + r * 0.08; add({ cyl: [0.055, 0.068, 0.05, 9], p: [x, y + 0.02, -0.1], c: 0xc98a45 }); add({ cyl: [0.068, 0.066, 0.035, 9], p: [x, y - 0.018, -0.1], c: 0xf0d9a8 }); }
      for (let k = 0; k < 6; k++) { const x = 0.16 + (k % 3) * 0.1, z = -0.2 + (k > 2 ? 0.12 : 0); add({ cyl: [0.034, 0.026, 0.085, 8], p: [x, T + 0.045, z], c: 0xa9602c }); add({ cyl: [0.036, 0.034, 0.025, 8], p: [x, T + 0.098, z], c: 0xe9dcc4 }); }
      add({ cyl: [0.17, 0.19, 0.08, 14], p: [0.76, T + 0.04, 0], c: 0x26262b }); add({ cyl: [0.09, 0.155, 0.2, 14], p: [0.76, T + 0.18, 0], c: 0xb9bfc4 }); add({ cyl: [0.025, 0.09, 0.05, 12], p: [0.76, T + 0.3, 0], c: 0xd4d9dc });
      add({ cyl: [0.014, 0.024, 0.2, 7], p: [0.59, T + 0.22, 0], r: [0, 0, 0.8], c: 0xb9bfc4 }); add({ s: [0.03, 0.02, 0.2], p: [0.76, T + 0.37, 0], c: 0x26262b });
      for (const y of [1.42, 1.76]) shelf(y);
      const fill = [0xe8b04a, 0xd96a3c, 0x8a5a2b, 0xf0e2b8, 0x7ba05b, 0xb5402f, 0xe3c35a];
      for (let k = 0; k < 7; k++) { const x = -0.93 + k * 0.31; add({ cyl: [0.085, 0.085, 0.17, 10], p: [x, 1.525, 0.37], c: fill[k] }); add({ cyl: [0.07, 0.07, 0.03, 10], p: [x, 1.625, 0.37], c: 0xc23a2e }); }
      for (let k = 0; k < 10; k++) { const x = -0.96 + k * 0.213, col = [0xd8542a, 0x2d8a4e, 0xf2c230, 0x3565b0, 0xc0306a][k % 5]; add({ s: [0.16, 0.21, 0.07], p: [x, 1.885, 0.36], r: [-0.08, 0, 0], c: col }); add({ s: [0.1, 0.07, 0.075], p: [x, 1.9, 0.355], r: [-0.08, 0, 0], c: 0xf7ecd6 }); }
    } else if (kind === 'arms') {
      // Rolled umbrellas on a rail behind, crooks up; two open ones on the counter ends; a till.
      const cloth = [0x8e3b46, 0x2f4b7c, 0x1b1b22, 0x6b7a3a, 0xb8862e, 0x4c2d63, 0x1b1b22, 0x9c2f2f, 0x1f5d63];
      add({ cyl: [0.014, 0.014, 2.2, 6], p: [0, 2.02, 0.36], r: [0, 0, Math.PI / 2], c: 0xb08d57 });
      cloth.forEach((cc, k) => { const x = -0.96 + k * 0.24; add({ cyl: [0.018, 0.055, 0.5, 8], p: [x, 1.52, 0.36], r: [Math.PI, 0, 0], c: cc }); add({ cyl: [0.056, 0.03, 0.05, 8], p: [x, 1.79, 0.36], c: cc }); add({ cyl: [0.01, 0.01, 0.16, 6], p: [x, 1.88, 0.36], c: 0xb9bfc4 }); add({ cyl: [0.017, 0.017, 0.1, 6], p: [x, 1.99, 0.36], c: 0x7a4a26 }); add({ cyl: [0.017, 0.017, 0.08, 6], p: [x, 2.04, 0.325], r: [Math.PI / 2, 0, 0], c: 0x7a4a26 }); add({ cyl: [0.017, 0.017, 0.06, 6], p: [x, 2.015, 0.29], c: 0x7a4a26 }); add({ cyl: [0.004, 0.012, 0.07, 6], p: [x, 1.24, 0.36], r: [Math.PI, 0, 0], c: 0xb9bfc4 }); });
      for (const [x, a, b] of [[-0.74, 0xb5402f, 0xf4e3bd], [0.78, 0x2f4b7c, 0xd9b45a]]) { add({ cyl: [0.02, 0.3, 0.15, 8], p: [x, T + 0.27, -0.12], r: [-0.5, 0, 0], c: a }); add({ cyl: [0.3, 0.31, 0.02, 8], p: [x, T + 0.205, -0.078], r: [-0.5, 0, 0], c: b }); add({ cyl: [0.01, 0.01, 0.36, 6], p: [x, T + 0.15, -0.05], r: [-0.5, 0, 0], c: 0x7a4a26 }); }
      add({ s: [0.34, 0.14, 0.26], p: [0.02, T + 0.07, -0.05], c: 0x5a3a22 }); add({ s: [0.3, 0.12, 0.06], p: [0.02, T + 0.2, 0.03], r: [0.3, 0, 0], c: 0xb08d57 }); add({ s: [0.24, 0.05, 0.02], p: [0.02, T + 0.21, -0.005], r: [0.3, 0, 0], c: 0xf4e3bd });
    } else {
      // Paint tins with coloured lids, a stack of tyres, spanners on the board, a jerry can.
      [0xc23a2e, 0xe0a83a, 0x2f7d5b, 0x3565b0, 0xf0e6cc].forEach((cc, k) => { const x = -0.95 + (k % 3) * 0.23 + (k > 2 ? 0.115 : 0), y = T + (k > 2 ? 0.31 : 0.09); add({ cyl: [0.1, 0.1, 0.18, 14], p: [x, y, 0], c: 0xaeb4b8 }); add({ cyl: [0.102, 0.102, 0.09, 14], p: [x, y, 0], c: cc }); add({ cyl: [0.104, 0.104, 0.015, 14], p: [x, y + 0.095, 0], c: cc }); });
      for (let k = 0; k < 3; k++) { const y = T + 0.07 + k * 0.14; add({ cyl: [0.24, 0.27, 0.05, 18], p: [0.72, y + 0.04, 0], c: 0x1a1a1e }); add({ cyl: [0.27, 0.24, 0.05, 18], p: [0.72, y - 0.02, 0], c: 0x222228 }); }
      add({ cyl: [0.13, 0.13, 0.02, 14], p: [0.72, T + 0.43, 0], c: 0x8f969c }); add({ cyl: [0.05, 0.05, 0.03, 10], p: [0.72, T + 0.435, 0], c: 0x26262b });
      add({ s: [0.24, 0.3, 0.12], p: [0.2, T + 0.15, 0.05], c: 0x7a2420 }); add({ s: [0.18, 0.025, 0.03], p: [0.2, T + 0.335, 0.05], c: 0x7a2420 }); add({ cyl: [0.028, 0.028, 0.06, 8], p: [0.28, T + 0.33, 0.05], r: [0, 0, -0.5], c: 0xe0a83a });
      add({ s: [1.9, 0.62, 0.02], p: [0, 1.86, 0.47], c: 0x8a6a42 });
      for (let k = 0; k < 7; k++) { const x = -0.78 + k * 0.26, L = 0.24 + k * 0.03; add({ s: [0.028, L, 0.015], p: [x, 1.86, 0.45], c: 0xb9bfc4 }); add({ cyl: [0.034, 0.034, 0.018, 10], p: [x, 1.86 + L / 2, 0.45], r: [Math.PI / 2, 0, 0], c: 0xb9bfc4 }); add({ s: [0.06, 0.04, 0.018], p: [x, 1.86 - L / 2, 0.45], c: 0xb9bfc4 }); }
    }
  }

  // ---------- kiosks: one mesh for all bodies, one for all sign faces ----------
  function build() {
    const parts = [], signPos = [], signUv = [], signIdx = [];
    const W = 1024, ROW = 80, H = 2048;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    const F = new THREE.Matrix4(), E = new THREE.Euler(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
    list.filter((s) => !s.drawn).forEach((s, i) => {
      const p = PAINT[s.kind], g = G.world.groundY(s.stall.x, s.stall.z);
      const start = parts.length, add = (o) => parts.push(o);
      // Local frame: front faces −Z.
      add({ s: [2.3, 0.95, 0.9], p: [0, 0.475, 0.1], c: p.body });
      add({ s: [2.42, 0.07, 1.06], p: [0, 0.98, 0.06], c: p.trim });
      add({ s: [2.3, 1.3, 0.08], p: [0, 1.65, 0.52], c: p.body });
      for (const sx of [-1.13, 1.13]) add({ s: [0.07, 1.4, 0.07], p: [sx, 1.68, -0.3], c: 0x55504a });
      for (let k = 0; k < 8; k++) add({ s: [0.31, 0.05, 1.35], p: [-1.085 + k * 0.31, 2.36, -0.22], r: [-0.2, 0, 0], c: p.awn[k % 2] });
      for (let k = 0; k < 8; k++) add({ s: [0.3, 0.16, 0.03], p: [-1.085 + k * 0.31, 2.16, -0.89], c: p.awn[k % 2] });
      add({ s: [2.5, 0.6, 0.1], p: [0, 2.8, 0.14], c: 0x15111c });
      dressCounter(s.kind, add);
      // Move the local parts into the world.
      F.compose(v.set(s.stall.x, g, s.stall.z), q.setFromEuler(E.set(0, -s.heading, 0)), one);
      for (let k = start; k < parts.length; k++) parts[k].world = F.clone();
      // Sign face with a painted name.
      const y0 = i * ROW, pal = '#' + new THREE.Color(p.trim).getHexString();
      x.fillStyle = '#' + new THREE.Color(p.body).getHexString(); x.fillRect(4, y0 + 3, 508, ROW - 8);
      x.strokeStyle = pal; x.lineWidth = 3; x.strokeRect(10, y0 + 8, 496, ROW - 18);
      x.fillStyle = pal; x.textAlign = 'center'; x.textBaseline = 'middle';
      let fs = 38; do { x.font = `700 ${fs}px Bahnschrift, "Segoe UI", system-ui, sans-serif`; fs -= 1; } while (x.measureText(s.name).width > 470);
      x.fillText(s.name, 258, y0 + 32);
      x.font = '600 15px "Segoe UI", system-ui, sans-serif'; x.fillText(s.sub, 258, y0 + 58);
      const b = signPos.length / 3;
      for (const [lx, ly, u, w] of [[-1.2, 2.53, 1, 1], [1.2, 2.53, 0, 1], [1.2, 3.07, 0, 0], [-1.2, 3.07, 1, 0]]) {
        v.set(lx, ly, 0.08).applyMatrix4(F); signPos.push(v.x, v.y, v.z);
        signUv.push((4 + u * 508) / W, 1 - (y0 + 3 + w * (ROW - 8)) / H);
      }
      signIdx.push(b, b + 2, b + 1, b, b + 3, b + 2);
      G.world.colliders.addBox(s.stall.x, s.stall.z, 1.15, 0.5, s.heading, { y0: 0, y1: 1.05, low: true, tag: 'shop' });
    });
    const body = new THREE.InstancedMesh(mergeWorld(parts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }), 1); body.setMatrixAt(0, new THREE.Matrix4()); // one instance: shares the shader of other small things
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(signPos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(signUv, 2)); geo.setIndex(signIdx);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const sign = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
    body.name = 'shop-kiosks'; sign.name = 'shop-signs';
    body.receiveShadow = true;
    G.scene.add(body, sign);
  }
  function mergeWorld(parts) {
    // mergeParts works in one frame; bake each kiosk's frame afterwards by vertex range.
    const geo = mergeParts(parts), P = geo.attributes.position, N = geo.attributes.normal, v = new THREE.Vector3();
    let at = 0;
    for (const p of parts) {
      const n = p.cyl ? cylCount(p.cyl[3] || 10) : 24;
      for (let i = at; i < at + n; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(p.world); P.setXYZ(i, v.x, v.y, v.z);
        v.fromBufferAttribute(N, i).transformDirection(p.world); N.setXYZ(i, v.x, v.y, v.z);
      }
      at += n;
    }
    geo.computeBoundingSphere();
    return geo;
  }
  const cylCount = (seg) => { const g = new THREE.CylinderGeometry(1, 1, 1, seg); const n = g.attributes.position.count; g.dispose(); return n; };

  // ---------- the till ----------
  function stock(shop) {
    const p = G.player;
    return shop.items.map((def) => {
      // A friend of the heist pays for one coat of paint.
      const free = def.respray && G.missions?.run?.c.data.freeRespray, it = free ? { ...def, price: 0, note: 'On Bosco. Clears up to 3 beacons' } : def;
      let off = null;
      if (it.price > p.cash) off = 'Not enough cash';
      if (it.weapon && p.weapons[it.weapon].owned) off = 'Already yours';
      if (it.ammoFor && !p.weapons[it.ammoFor].owned) off = 'You need the weapon first';
      if (it.health && p.health >= p.maxHealth) off = 'You are full';
      if (it.health && G.playerSys?.eating?.active) off = 'Finish that one first';
      if (it.health && p.vehicle) off = 'Get out and come to the counter';
      if (it.armour && p.armour >= 100) off = 'Already wearing one';
      if (it.repair) {
        if (!p.vehicle) off = 'Bring a vehicle';
        else if (!it.respray && p.vehicle.health >= 1000) off = 'Nothing to fix';
        else if (it.respray && p.wanted > 3) off = 'Too hot. Lose them first';
        else if (it.respray && !p.wanted && p.vehicle.health >= 1000) off = 'Nobody is looking for you';
      }
      return { ...it, off };
    });
  }

  function buy(shopId, itemId) {
    const shop = list.find((s) => s.id === shopId), it = shop && stock(shop).find((q) => q.id === itemId), p = G.player;
    if (!it) return { ok: false, msg: 'Not on the menu' };
    if (it.off) { G.audio?.play?.('deny', {}); return { ok: false, msg: it.off }; }
    G.combat.money(-it.price, `shop:${shop.kind}`);
    if (it.health) { // eaten on the spot; the health follows bite by bite (player/eating.js)
      if (G.playerSys?.eating) G.playerSys.eating.start(it.health); else p.health = Math.min(p.maxHealth, p.health + it.health);
      G.events.emit('player:eat', { item: it.id });
      if (it.eat) G.stats.vadapav = (G.stats.vadapav || 0) + 1;
    }
    if (it.armour) p.armour = 100;
    if (it.weapon) G.combat.give(it.weapon, it.ammo, true);
    if (it.ammoFor) G.combat.give(it.ammoFor, it.ammo, false);
    if (it.repair && p.vehicle) {
      const v = p.vehicle;
      if (v.repair) v.repair(); else { v.health = 1000; v.onFire = false; v.fuse = 0; v.crack = 0; v.lost = 0; v.burn = 0; v.dent?.fill?.(0); }
      if (it.respray) { if (v.respray) v.respray(COATS[(G.stats.purchases || 0) % COATS.length]); else if (Array.isArray(v.paint) && !['taxi', 'police', 'bus', 'auto'].includes(v.type)) v.paint = [...COATS[(G.stats.purchases || 0) % COATS.length]]; if (G.wantedSys?.clear) G.wantedSys.clear(); else p.wanted = 0; }
    }
    G.stats.purchases = (G.stats.purchases || 0) + 1;
    G.audio?.play?.(it.repair ? 'spray' : 'cash', {});
    return { ok: true, msg: it.eat ? `Vada pav, extra chutney. +${it.health} health` : `${it.name} — thank you, come again` };
  }

  return {
    list, build, buy, stock,
    // The shop whose marker the player is standing (or parked) in.
    at(x, z, pad = 0) { for (const s of list) if (Math.hypot(s.x - x, s.z - z) < s.radius + pad) return s; return null; },
    markers: () => list.filter((s) => !s.indoor).map((s) => ({ id: `shop:${s.id}`, kind: s.quick ? 'vadapav' : s.kind, x: s.x, z: s.z, label: s.name, blip: true, radius: s.radius, shop: s.id })),
  };
}

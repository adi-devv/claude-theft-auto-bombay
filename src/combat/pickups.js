// Pickups: cash dropped by people, tiffins (health), vests, ammunition and weapons. Owner: PLAY.
import * as THREE from 'three';
import { mergeParts, PICKUP_PARTS } from './geo.js';
import { WEAPONS } from './weapons.js';

const CAP = 24, MAX = 60;
const COLOR = { cash: '#9ad17f', health: '#3ccf7a', armour: '#38b6c9', ammo: '#d8b45a', weapon: '#ff8b4a' };

export function createPickups(G, money) {
  const rng = G.rng.stream('pickups');
  const meshes = {};
  for (const kind of Object.keys(PICKUP_PARTS)) {
    // Each kind glows faintly in its own colour (white washed the notes out); one shared program.
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: COLOR[kind], emissiveIntensity: 0.06 });
    const m = new THREE.InstancedMesh(mergeParts(PICKUP_PARTS[kind]), mat, CAP);
    m.frustumCulled = false; m.count = 0; m.visible = false; m.name = `pickup-${kind}`;
    G.scene.add(m);
    meshes[kind] = m;
  }
  let nextId = 1;
  const spots = []; // permanent places that refill

  function spawn(kind, x, z, o = {}) {
    if (!PICKUP_PARTS[kind]) return null;
    if (G.pickups.length >= MAX) { const i = G.pickups.findIndex((p) => p.ttl < Infinity); if (i >= 0) G.pickups.splice(i, 1); else return null; }
    const p = { id: `pk${nextId++}`, kind, x, z, y: (o.y ?? G.world.groundY(x, z)) + 0.55, amount: o.amount ?? 0, weapon: o.weapon || null, ttl: o.ttl ?? 75, age: 0, color: COLOR[kind], spot: o.spot || null };
    G.pickups.push(p);
    return p;
  }

  function apply(p) {
    const pl = G.player;
    if (p.kind === 'cash') { money(p.amount, 'pickup'); G.ui?.toast?.(`+₹${p.amount.toLocaleString('en-IN')}`, 'cash'); }
    else if (p.kind === 'health') {
      if (pl.health >= pl.maxHealth) return false;
      pl.health = Math.min(pl.maxHealth, pl.health + (p.amount || 50)); G.ui?.toast?.('Hot tiffin — feeling better', 'good');
    } else if (p.kind === 'armour') {
      if (pl.armour >= 100) return false;
      pl.armour = Math.min(100, pl.armour + (p.amount || 100)); G.ui?.toast?.('Vest strapped on', 'good');
    } else if (p.kind === 'ammo') {
      const owned = ['pistol', 'shotgun', 'rifle'].filter((id) => pl.weapons[id].owned);
      const id = p.weapon && pl.weapons[p.weapon].owned ? p.weapon : owned.includes(pl.weapon) ? pl.weapon : owned[0];
      if (!id) return false;
      give(id, p.amount || WEAPONS[id].clip * 2, false);
      G.ui?.toast?.(`${WEAPONS[id].name} ammo +${p.amount || WEAPONS[id].clip * 2}`, 'good');
    } else if (p.kind === 'weapon') {
      give(p.weapon, p.amount || WEAPONS[p.weapon].clip * 2, true);
      G.ui?.toast?.(`Picked up the ${WEAPONS[p.weapon].name}`, 'good');
    }
    return true;
  }

  function give(id, ammo, own = true) {
    const w = G.player.weapons[id], d = WEAPONS[id];
    if (!w || d.melee) return;
    const fresh = own && !w.owned;
    if (own) w.owned = true;
    w.ammo = Math.min(d.reserve, w.ammo + ammo);
    if (fresh && w.clip <= 0) { const n = Math.min(d.clip, w.ammo); w.clip = n; w.ammo -= n; }
    if (fresh && G.player.weapon === 'fist') G.player.weapon = id;
  }

  // Refilling spots on footpaths, the same for a given seed.
  function seedSpots() {
    const net = G.world.roadnet;
    const list = [
      ['mk1', 0.35, 1, 'health'], ['dn3', 0.5, -1, 'health'], ['sbs1', 0.6, 1, 'health'], ['np3', 0.5, 1, 'health'],
      ['bp1', 0.5, 1, 'armour'], ['wd1', 0.7, -1, 'armour'], ['kd1', 0.5, 1, 'ammo'], ['ab1', 0.5, -1, 'ammo'],
      ['rk1', 0.5, 1, 'weapon', 'pistol'], ['np2', 0.6, -1, 'weapon', 'shotgun'],
    ];
    for (const [id, f, side, kind, weapon] of list) {
      const r = net.road(id);
      if (!r) continue;
      const off = side * (r.half + (side > 0 ? r.footR : r.footL) * 0.72);
      const q = net.offsetPoint(r, r.sA + (r.sB - r.sA) * f, off);
      const s = { x: q.x, z: q.z, kind, weapon, wait: 0, live: null };
      spots.push(s);
    }
  }
  seedSpots();

  G.events.on('ped:killed', ({ ped }) => {
    if (!ped?.pos) return;
    const cop = ped.role === 'cop', thug = ped.role === 'thug';
    if (rng.chance(cop ? 0.25 : 0.7)) spawn('cash', ped.pos.x + rng.range(-0.6, 0.6), ped.pos.z + rng.range(-0.6, 0.6), { amount: Math.round(rng.range(thug ? 15 : 3, thug ? 80 : 45)) * 10 });
    if (ped.armed && rng.chance(0.6)) {
      const id = typeof ped.armed === 'string' ? ped.armed : ped.weapon, w = WEAPONS[id] && !WEAPONS[id].melee ? id : 'pistol';
      spawn(G.player.weapons[w].owned ? 'ammo' : 'weapon', ped.pos.x - 0.7, ped.pos.z + 0.5, { weapon: w, amount: WEAPONS[w].clip });
    }
  });

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1);
  let collected = 0;
  return {
    spawn, give,
    get collected() { return collected; },
    update(dt) {
      const pl = G.player;
      for (const s of spots) {
        if (s.live && !G.pickups.includes(s.live)) { s.live = null; s.wait = 180; }
        if (!s.live) { s.wait -= dt; if (s.wait <= 0) s.live = spawn(s.kind, s.x, s.z, { weapon: s.weapon, ttl: Infinity, spot: s }); }
      }
      const alive = pl.mode === 'foot' || pl.mode === 'driving';
      for (let i = G.pickups.length - 1; i >= 0; i--) {
        const p = G.pickups[i];
        p.age += dt;
        if ((p.ttl -= dt) <= 0) { G.pickups.splice(i, 1); continue; }
        if (!alive || p.age < 0.4) continue;
        const dx = p.x - pl.pos.x, dz = p.z - pl.pos.z, r = pl.mode === 'driving' ? (p.kind === 'cash' ? 2.4 : 0) : 1.4;
        if (dx * dx + dz * dz < r * r && apply(p)) {
          G.pickups.splice(i, 1); collected++;
          G.stats.pickups = (G.stats.pickups || 0) + 1;
          G.audio?.play?.(p.kind === 'cash' ? 'cash' : 'pickup', {});
        }
      }
    },
    frame() {
      const count = {};
      for (const k in meshes) count[k] = 0;
      const c = G.camera.position, t = G.time.t;
      for (const p of G.pickups) {
        const dx = p.x - c.x, dz = p.z - c.z;
        if (dx * dx + dz * dz > 14400 || count[p.kind] >= CAP) continue;
        if (p.ttl < 8 && Math.sin(t * 14) < -0.3) continue; // blink before vanishing
        P.set(p.x, p.y + Math.sin(t * 2.4 + p.x) * 0.09, p.z);
        Q.setFromAxisAngle(UP, t * 1.7 + p.z);
        const k = p.kind === 'cash' ? 0.8 : 1.15;
        meshes[p.kind].setMatrixAt(count[p.kind]++, M.compose(P, Q, S.set(k, k, k)));
      }
      for (const k in meshes) { meshes[k].count = count[k]; meshes[k].visible = count[k] > 0; if (count[k]) meshes[k].instanceMatrix.needsUpdate = true; }
    },
  };
}

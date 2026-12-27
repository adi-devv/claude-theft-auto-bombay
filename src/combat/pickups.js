// Pickups: cash dropped by people, tiffins (health), vests, ammunition and weapons. Owner: PLAY.
import * as THREE from 'three';
import { mergeParts, PICKUP_PARTS } from './geo.js';
import { WEAPONS, ORDER } from './weapons.js';

const CAP = 24, MAX = 60;
const COLOR = { cash: '#9ad17f', health: '#3ccf7a', armour: '#38b6c9', ammo: '#d8b45a', weapon: '#ff8b4a' };

export function createPickups(G, money, held) {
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
    const p = { id: `pk${nextId++}`, kind, x, z, y: (o.y ?? G.world.groundY(x, z)) + (o.drop && kind !== 'armour' ? 0.045 : 0.55), drop: !!o.drop, stash: o.stash || null, amount: o.amount ?? 0, weapon: o.weapon || null, ttl: o.ttl ?? 75, age: 0, color: COLOR[kind], spot: o.spot || null };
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
      const owned = ORDER.filter((id) => !WEAPONS[id].melee && pl.weapons[id].owned);
      const id = p.weapon && pl.weapons[p.weapon].owned ? p.weapon : owned.includes(pl.weapon) ? pl.weapon : owned[0];
      if (!id) return false;
      give(id, p.amount || WEAPONS[id].clip * 2, false);
      G.ui?.toast?.(`${WEAPONS[id].name} ammo +${p.amount || WEAPONS[id].clip * 2}`, 'good');
    } else if (p.kind === 'weapon') {
      const had = pl.weapons[p.weapon].owned;
      if (had && p.drop) { // one they own already: only the ammunition is of use
        const w = WEAPONS[p.weapon], s = pl.weapons[p.weapon];
        if (w.melee) return !!p.stash;
        if (s.ammo >= w.reserve) return false;
        give(p.weapon, p.amount || 1, false); G.ui?.toast?.(`${w.name} ammo +${p.amount || 1}`, 'good');
        return true;
      }
      give(p.weapon, p.amount || WEAPONS[p.weapon].clip * 2, true);
      G.ui?.toast?.(`Picked up the ${WEAPONS[p.weapon].name}`, 'good');
    }
    return true;
  }

  function give(id, ammo, own = true) {
    const w = G.player.weapons[id], d = WEAPONS[id];
    if (!w) return;
    if (d.melee) { if (own && !w.owned) { w.owned = true; w.ammo = w.clip = 0; if (G.player.weapon === 'fist') G.player.weapon = id; } return; }
    const fresh = own && !w.owned;
    if (own) w.owned = true;
    w.ammo = Math.min(d.reserve, w.ammo + ammo);
    if (fresh && w.clip <= 0) { const n = Math.min(d.clip, w.ammo); w.clip = n; w.ammo -= n; }
    if (fresh && G.player.weapon === 'fist') G.player.weapon = id;
  }

  // Refilling spots on footpaths, the same for a given seed: vests and rounds only. Weapons and
  // money are hidden (stash.js), taken or earned; food is bought.
  function seedSpots() {
    const net = G.world.roadnet;
    const list = [
      ['bp1', 0.5, 1, 'armour'], ['wd1', 0.7, -1, 'armour'], ['kd1', 0.5, 1, 'ammo'], ['ab1', 0.5, -1, 'ammo'],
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

  let taken = null; // told of everything picked up
  function got(i, p) {
    G.pickups.splice(i, 1); collected++;
    G.stats.pickups = (G.stats.pickups || 0) + 1;
    G.audio?.play?.(p.kind === 'cash' ? 'cash' : 'pickup', {});
    G.events.emit('pickup:taken', { kind: p.kind, weapon: p.weapon, amount: p.amount });
    taken?.(p);
  }

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1);
  let collected = 0;
  return {
    spawn, give, onTake(fn) { taken = fn; },
    get collected() { return collected; },
    update(dt) {
      const pl = G.player;
      for (const s of spots) {
        if (s.live && !G.pickups.includes(s.live)) { s.live = null; s.wait = 180; }
        if (!s.live) { s.wait -= dt; if (s.wait <= 0) s.live = spawn(s.kind, s.x, s.z, { weapon: s.weapon, ttl: Infinity, spot: s }); }
      }
      const alive = pl.mode === 'foot';
      let offer = -1, od = 1.7;
      for (let i = G.pickups.length - 1; i >= 0; i--) {
        const p = G.pickups[i];
        p.age += dt;
        if ((p.ttl -= dt) <= 0) { G.pickups.splice(i, 1); continue; }
        if (!alive || p.age < 0.4) continue;
        const dx = p.x - pl.pos.x, dz = p.z - pl.pos.z, r = p.drop ? 1.1 : 1.4;
        if (p.kind === 'weapon' && p.drop && !pl.weapons[p.weapon].owned) { const d = Math.hypot(dx, dz); if (d < od) { od = d; offer = p; } continue; } // a new one is taken with a key
        if (dx * dx + dz * dz < r * r && apply(p)) got(i, p);
      }
      const M = G.missions?.prompt;
      if (offer !== -1 && !(M?.key)) {
        if (M) { M.key = 'E'; M.text = `Take the ${WEAPONS[offer.weapon].name}`; }
        if (G.input.pressed('interact') && apply(offer)) { G.player.weapon = offer.weapon; got(G.pickups.indexOf(offer), offer); }
      }
    },
    frame() {
      const count = {};
      for (const k in meshes) count[k] = 0;
      const c = G.camera.position, t = G.time.t;
      for (const p of G.pickups) {
        const dx = p.x - c.x, dz = p.z - c.z;
        if (dx * dx + dz * dz > 14400 || count[p.kind] >= CAP) continue;
        if (p.drop && p.kind === 'weapon') { if (!(p.ttl < 8 && Math.sin(t * 14) < -0.3)) held.loose(p.weapon, p.x, p.y, p.z, p.x * 7 + p.z); continue; }
        if (p.ttl < 8 && Math.sin(t * 14) < -0.3) continue; // blink before vanishing
        if (p.drop && p.kind === 'cash') { P.set(p.x, p.y, p.z); Q.setFromAxisAngle(UP, p.x * 5 + p.z * 3); } // notes lying where they fell
        else { P.set(p.x, p.y + Math.sin(t * 2.4 + p.x) * 0.09, p.z); Q.setFromAxisAngle(UP, t * 1.7 + p.z); }
        const k = p.kind === 'cash' ? (p.drop ? 0.62 : 0.8) : 1.15;
        meshes[p.kind].setMatrixAt(count[p.kind]++, M.compose(P, Q, S.set(k, p.drop && p.kind === 'cash' ? k * 0.35 : k, k)));
      }
      for (const k in meshes) { meshes[k].count = count[k]; meshes[k].visible = count[k] > 0; if (count[k]) meshes[k].instanceMatrix.needsUpdate = true; }
    },
  };
}

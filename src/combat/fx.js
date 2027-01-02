// Tracers, muzzle flashes, fireballs, wall bullet holes and the weapon meshes in people's hands.
// The first four are drawn by the renderer's particle and decal pools, so they cost no draw
// calls or shader programs of their own. Owner: RENDER (round 2).
import * as THREE from 'three';
import { mergeParts, WEAPON_PARTS } from './geo.js';

const HELD = 14;

export function createFx(G) {
  const group = new THREE.Group();
  group.name = 'combat-fx';
  G.scene.add(group);

  const emit = (kind, x, y, z, o) => G.render?.particles?.emit?.(kind, x, y, z, o);

  // --- weapons in hands ---
  const wMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.35 });
  const held = {};
  for (const id of ['pistol', 'shotgun', 'rifle']) {
    const m = new THREE.InstancedMesh(G.characters?.weaponGeometry?.(id) || mergeParts(WEAPON_PARTS[id]), wMat, HELD);
    m.frustumCulled = false; m.count = 0; m.visible = false;
    group.add(m);
    held[id] = m;
  }

  const ZERO = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), LOOK = new THREE.Matrix4(), last = new THREE.Vector3(), gunAt = new THREE.Vector3(), view = {};
  const BARREL = { pistol: 0.24, shotgun: 0.78, rifle: 0.72 };
  let kickT = 0;
  const playerAim = () => {
    if (kickT > 0) return last;
    const r = G.cameraSys?.aimRay?.(view);
    return r?.dir && !G.debugCam ? last.copy(r.dir) : last.set(Math.sin(G.player.heading), 0, -Math.cos(G.player.heading));
  };

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3();
  // The hand bone's grip frame → weapon frame. Characters may override with hand.userData.grip (Matrix4).
  const GRIP = new THREE.Matrix4().makeRotationX(-Math.PI / 2);

  return {
    group,
    tracer(x0, y0, z0, x1, y1, z1) {
      // A short streak: long bars across the screen read as lasers.
      const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, l = Math.hypot(dx, dy, dz), v = 240 / l;
      if (l < 6) return;
      const s = 3.0 / l; // start clear of the muzzle: the streak is drawn about its middle
      emit('tracer', x0 + dx * s, y0 + dy * s, z0 + dz * s, { vx: dx * v, vy: dy * v, vz: dz * v, life: Math.max(0.017, (l - 4) / 240) });
    },
    flash(x, y, z, size = 0.35, life = 0.05, color = 0xffc46b, grow = 0) {
      if (size > 1.2) return; // an explosion: the renderer's own burst opens with a flash
      // Smaller than a hand and gone in two frames; the light it throws does the rest.
      emit('muzzle', x, y, z, { size: Math.min(0.13, size * 0.38), life: 0.6 });
      if (G.rng.fx.next() < 0.5) emit('smoke', x, y, z, { count: 1, size: 0.16, life: 0.22, alpha: 0.35, color: 0x8a8780, speed: 0.4 });
      G.render?.flash?.(x, y, z, 0xffb060, 26, 0.06);
    },
    // The player's shot: aims the model and flashes at its muzzle. False when no model is in hand.
    kick(dx, dy, dz, id) {
      const p = G.player;
      last.set(dx, dy, dz); kickT = 0.35;
      if (p.mode !== 'foot' || Math.hypot(gunAt.x - p.pos.x, gunAt.z - p.pos.z) > 1.5) return false;
      const b = BARREL[id] || 0.4;
      this.flash(gunAt.x + dx * b, gunAt.y + dy * b + 0.05, gunAt.z + dz * b, id === 'shotgun' ? 0.42 : 0.26, 0.05);
      return true;
    },
    hole(x, y, z, nx, nz) {
      const r = G.rng.fx;
      G.render?.decalWall?.('bullet', x, y, z, nx, nz, 0.13 + r.next() * 0.07, r.next() * 6.28);
      emit('dust', x + nx * 0.05, y, z + nz * 0.05, { count: 2, size: 0.4, dirX: nx, dirZ: nz });
    },
    update(dt) { kickT -= dt; },
    frame() {
      // Weapons: the player's, plus armed people near the camera.
      const count = { pistol: 0, shotgun: 0, rifle: 0 };
      const put = (character, id, aimed) => {
        const m = held[id];
        if (!m || count[id] >= HELD) return;
        const hand = character?.hand?.('right');
        if (!hand || character.root?.visible === false) return;
        hand.updateWorldMatrix(true, false);
        if (hand.name.startsWith('grip')) M.copy(hand.matrixWorld); /* −Z already runs along the forearm */ else M.multiplyMatrices(hand.matrixWorld, hand.userData?.grip || GRIP);
        // While shooting, the barrel follows the bullet and not the bent wrist.
        if (aimed) { M.decompose(P, Q, S); Q.setFromRotationMatrix(LOOK.lookAt(ZERO, aimed, UP)); M.compose(P, Q, S); }
        m.setMatrixAt(count[id]++, M);
      };
      const pl = G.player;
      if (pl.weapon !== 'fist' && pl.character && pl.mode === 'foot') { put(pl.character, pl.weapon, kickT > 0 || pl.aiming ? playerAim() : null); gunAt.setFromMatrixPosition(M); }
      const c = G.camera.position;
      for (const p of G.peds) {
        if (!p.armed || !p.character || p.health <= 0) continue;
        const dx = p.pos.x - c.x, dz = p.pos.z - c.z;
        if (dx * dx + dz * dz > 3600) continue;
        put(p.character, typeof p.armed === 'string' && held[p.armed] ? p.armed : p.weapon && held[p.weapon] ? p.weapon : 'pistol');
      }
      for (const id in held) { held[id].count = count[id]; held[id].visible = count[id] > 0; if (count[id]) held[id].instanceMatrix.needsUpdate = true; }
    },
  };
}

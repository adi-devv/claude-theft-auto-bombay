// Every weapon that is in a hand, on the ground or in the air: one instanced mesh per kind, all
// with one material, drawn only while there is something to draw. Also the player's muzzle.
// Takes the place of the hand drawing in fx.js. Owner: PLAY.
import * as THREE from 'three';
import { WEAPONS, ORDER } from './weapons.js';

const CAP = 26, FAR2 = 3600;
// Which way a thing sits in the fist: turned about the hand's own x axis from "along the forearm".
const TILT = { bat: 0.75, lathi: 0.6, knife: 0.95, petrol: 1.35 };
const BARREL = { pistol: 0.24, katta: 0.24, revolver: 0.22, smg: 0.4, shotgun: 0.78, rifle: 0.72, sniper: 0.88 };

export function createHeld(G, fx) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.35 });
  const mesh = {}, n = {};
  for (const id of [...ORDER.filter((q) => q !== 'fist'), 'vadapav']) {
    const geo = G.characters?.weaponGeometry?.(id);
    if (!geo) continue;
    const m = mesh[id] = new THREE.InstancedMesh(geo, mat, CAP);
    m.name = `held-${id}`; m.frustumCulled = false; m.count = 0; m.visible = false; n[id] = 0;
    fx.group.add(m);
  }
  const M = new THREE.Matrix4(), T = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1), E = new THREE.Euler();
  const ZERO = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), LOOK = new THREE.Matrix4(), last = new THREE.Vector3(), gunAt = new THREE.Vector3(), view = {};
  const GRIP = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
  let kickT = 0;

  function put(ch, id, aimed) {
    const m = mesh[id], hand = m && n[id] < CAP ? ch?.hand?.('right') : null;
    if (!hand || ch.root?.visible === false) return;
    hand.updateWorldMatrix(true, false);
    if (hand.name.startsWith('grip')) M.copy(hand.matrixWorld); else M.multiplyMatrices(hand.matrixWorld, hand.userData?.grip || GRIP);
    if (TILT[id]) M.multiply(T.makeRotationX(TILT[id]));
    if (id === 'vadapav') M.multiply(T.makeScale(1.35, 1.35, 1.35)).multiply(T.makeTranslation(-0.01, 0, -0.075)); // between the fingertips, not in the fist
    if (aimed) { M.decompose(P, Q, S); Q.setFromRotationMatrix(LOOK.lookAt(ZERO, aimed, UP)); M.compose(P, Q, S); }
    m.setMatrixAt(n[id]++, M);
  }
  // A loose one: lying flat (roll on its side) or tumbling.
  function loose(id, x, y, z, yaw, roll = Math.PI / 2, pitch = 0, k = 1) {
    const m = mesh[id];
    if (!m || n[id] >= CAP) return;
    m.setMatrixAt(n[id]++, M.compose(P.set(x, y, z), Q.setFromEuler(E.set(pitch, yaw, roll, 'YXZ')), S.set(k, k, k)));
  }
  const playerAim = () => {
    if (kickT > 0) return last;
    const r = G.cameraSys?.aimRay?.(view);
    return r?.dir && !G.debugCam ? last.copy(r.dir) : last.set(Math.sin(G.player.heading), 0, -Math.cos(G.player.heading));
  };

  return {
    mesh, loose,
    // The player's shot: aims the model and flashes at its muzzle. False when no model is in hand.
    kick(dx, dy, dz, id) {
      const p = G.player, b = BARREL[id] || 0.4;
      last.set(dx, dy, dz); kickT = 0.35;
      if (p.mode !== 'foot' || Math.hypot(gunAt.x - p.pos.x, gunAt.z - p.pos.z) > 1.5) return false;
      fx.flash(gunAt.x + dx * b, gunAt.y + dy * b + 0.05, gunAt.z + dz * b, id === 'shotgun' || id === 'katta' ? 0.42 : 0.26, 0.05);
      return true;
    },
    update(dt) { kickT -= dt; },
    // `more` draws what is lying about or flying, between the hands and the upload.
    frame(more) {
      for (const id in n) n[id] = 0;
      const pl = G.player, c = G.camera.position;
      if (pl.character && pl.mode === 'foot' && !pl.swimming) {
        if (pl.eating) put(pl.character, 'vadapav', null);
        else if (pl.weapon !== 'fist' && !(WEAPONS[pl.weapon]?.thrown && pl.weapons[pl.weapon].clip <= 0)) {
          put(pl.character, pl.weapon, !WEAPONS[pl.weapon]?.melee && !WEAPONS[pl.weapon]?.thrown && (kickT > 0 || pl.aiming) ? playerAim() : null); gunAt.setFromMatrixPosition(M);
        }
      }
      for (const p of G.peds) {
        const id = p.weapon;
        if (!id || !p.character || p.health <= 0 || !(p.armed || WEAPONS[id]?.melee)) continue;
        const dx = p.pos.x - c.x, dz = p.pos.z - c.z;
        if (dx * dx + dz * dz < FAR2) put(p.character, mesh[id] ? id : 'pistol', null);
      }
      more?.();
      for (const id in mesh) { const m = mesh[id]; m.count = n[id]; m.visible = n[id] > 0; if (n[id]) m.instanceMatrix.needsUpdate = true; }
    },
  };
}

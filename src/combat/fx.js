// Tracers, muzzle flashes, fireballs and the weapon meshes in people's hands. Everything is
// pooled and instanced: at most 5 draw calls. Owner: PLAY.
import * as THREE from 'three';
import { mergeParts, WEAPON_PARTS } from './geo.js';

const TRACERS = 48, FLASHES = 24, HELD = 14, HOLES = 64;

const flashVS = /* glsl */`
attribute vec4 iPos; // xyz, size
attribute vec4 iCol; // rgb, spin
varying vec2 vUv; varying vec3 vCol;
void main() {
  vUv = uv * 2.0 - 1.0; vCol = iCol.rgb;
  float c = cos(iCol.a), s = sin(iCol.a);
  vec2 p = mat2(c, s, -s, c) * position.xy * iPos.w;
  vec4 mv = viewMatrix * vec4(iPos.xyz, 1.0);
  mv.xy += p;
  gl_Position = projectionMatrix * mv;
}`;
const flashFS = /* glsl */`
varying vec2 vUv; varying vec3 vCol;
void main() {
  float r = length(vUv), a = atan(vUv.y, vUv.x);
  float spikes = 0.62 + 0.38 * cos(a * 5.0);
  float f = pow(max(0.0, 1.0 - r / spikes), 1.6) + pow(max(0.0, 1.0 - r), 3.0);
  gl_FragColor = vec4(vCol * f, f);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function createFx(G) {
  const group = new THREE.Group();
  group.name = 'combat-fx';
  G.scene.add(group);

  // --- tracers ---
  const tMat = new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  const tGeo = new THREE.BoxGeometry(1, 1, 1); tGeo.translate(0, 0, -0.5);
  const tMesh = new THREE.InstancedMesh(tGeo, tMat, TRACERS);
  tMesh.frustumCulled = false; tMesh.count = 0; tMesh.visible = false;
  group.add(tMesh);
  const tracers = Array.from({ length: TRACERS }, () => ({ on: false, x: 0, y: 0, z: 0, dx: 0, dy: 0, dz: 0, len: 0, at: 0 }));
  let tNext = 0;

  // --- flashes and fireballs ---
  const plane = new THREE.PlaneGeometry(2, 2);
  const fGeo = new THREE.InstancedBufferGeometry();
  fGeo.index = plane.index; fGeo.setAttribute('position', plane.attributes.position); fGeo.setAttribute('uv', plane.attributes.uv);
  const fPos = new THREE.InstancedBufferAttribute(new Float32Array(FLASHES * 4), 4), fCol = new THREE.InstancedBufferAttribute(new Float32Array(FLASHES * 4), 4);
  fGeo.setAttribute('iPos', fPos); fGeo.setAttribute('iCol', fCol); fGeo.instanceCount = 0;
  const fMat = new THREE.ShaderMaterial({ vertexShader: flashVS, fragmentShader: flashFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const fMesh = new THREE.Mesh(fGeo, fMat);
  fMesh.frustumCulled = false; fMesh.visible = false; fMesh.renderOrder = 5;
  group.add(fMesh);
  const flashes = Array.from({ length: FLASHES }, () => ({ on: false, x: 0, y: 0, z: 0, size: 1, grow: 0, life: 0, max: 1, r: 1, g: 1, b: 1, spin: 0 }));
  let fNext = 0;

  // --- bullet holes on walls (the ground ones are WORLD's decals) ---
  const hc = document.createElement('canvas'); hc.width = hc.height = 32;
  { const g = hc.getContext('2d'), r = g.createRadialGradient(16, 16, 1, 16, 16, 15); r.addColorStop(0, 'rgba(8,6,6,1)'); r.addColorStop(0.32, 'rgba(14,11,10,.95)'); r.addColorStop(0.5, 'rgba(120,110,100,.55)'); r.addColorStop(1, 'rgba(120,110,100,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); }
  const hTex = new THREE.CanvasTexture(hc); hTex.colorSpace = THREE.SRGBColorSpace;
  const holes = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshLambertMaterial({ map: hTex, transparent: true, depthWrite: false }), HOLES);
  holes.frustumCulled = false; holes.count = 0; holes.visible = false; group.add(holes);
  let hNext = 0;

  // --- weapons in hands ---
  const wMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.35 });
  const held = {};
  for (const id of ['pistol', 'shotgun', 'rifle']) {
    const m = new THREE.InstancedMesh(mergeParts(WEAPON_PARTS[id]), wMat, HELD);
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

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), F = new THREE.Vector3(0, 0, -1), BACK = new THREE.Vector3(0, 0, 1), D = new THREE.Vector3();
  // The hand bone's grip frame → weapon frame. Characters may override with hand.userData.grip (Matrix4).
  const GRIP = new THREE.Matrix4().makeRotationX(-Math.PI / 2);

  return {
    group,
    tracer(x0, y0, z0, x1, y1, z1) {
      const t = tracers[tNext++ % TRACERS];
      const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, l = Math.hypot(dx, dy, dz);
      if (l < 2) return;
      t.on = true; t.x = x0; t.y = y0; t.z = z0; t.dx = dx / l; t.dy = dy / l; t.dz = dz / l; t.len = l; t.at = 0;
    },
    flash(x, y, z, size = 0.35, life = 0.05, color = 0xffc46b, grow = 0) {
      const f = flashes[fNext++ % FLASHES];
      f.on = true; f.x = x; f.y = y; f.z = z; f.size = size; f.grow = grow; f.life = f.max = life;
      f.r = ((color >> 16) & 255) / 255 * 2.2; f.g = ((color >> 8) & 255) / 255 * 2.2; f.b = (color & 255) / 255 * 2.2;
      f.spin = G.rng.fx.next() * 6.28;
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
      Q.setFromUnitVectors(BACK, D.set(nx, 0, nz).normalize());
      const k = 0.8 + G.rng.fx.next() * 0.5;
      holes.setMatrixAt(hNext++ % HOLES, M.compose(P.set(x + nx * 0.025, y, z + nz * 0.025), Q, S.set(k, k, k)));
      holes.count = Math.min(hNext, HOLES); holes.visible = true; holes.instanceMatrix.needsUpdate = true;
    },
    update(dt) {
      kickT -= dt;
      for (const t of tracers) if (t.on) { t.at += 320 * dt; if (t.at > t.len) t.on = false; }
      for (const f of flashes) if (f.on) { f.life -= dt; f.size += f.grow * dt; if (f.life <= 0) f.on = false; }
    },
    frame() {
      let n = 0;
      for (const t of tracers) {
        if (!t.on) continue;
        const seg = Math.min(9, t.len - t.at);
        P.set(t.x + t.dx * t.at, t.y + t.dy * t.at, t.z + t.dz * t.at);
        Q.setFromUnitVectors(F, D.set(t.dx, t.dy, t.dz));
        M.compose(P, Q, S.set(0.025, 0.025, Math.max(0.1, seg)));
        tMesh.setMatrixAt(n++, M);
      }
      tMesh.count = n; tMesh.visible = n > 0;
      if (n) tMesh.instanceMatrix.needsUpdate = true;
      n = 0;
      for (const f of flashes) {
        if (!f.on) continue;
        const k = f.life / f.max;
        fPos.setXYZW(n, f.x, f.y, f.z, f.size);
        fCol.setXYZW(n, f.r * k, f.g * k, f.b * k, f.spin);
        n++;
      }
      fGeo.instanceCount = n; fMesh.visible = n > 0;
      if (n) { fPos.needsUpdate = true; fCol.needsUpdate = true; }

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

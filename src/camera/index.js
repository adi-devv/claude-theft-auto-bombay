// G.cameraSys: chase, on-foot orbit, over-shoulder aim, bonnet and cinematic cameras.
// The rig is simulated at the fixed step (so aimRay is deterministic) and interpolated per
// frame. Yaw is a heading (0 = north, clockwise); pitch > 0 looks up.
import * as THREE from 'three';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const SENS = 0.0023;

export default function create(G) {
  const P = G.player, I = G.input;
  let forced = null;              // mode requested through setMode, null = automatic
  let mode = 'foot', cycle = 0, yaw = P.heading, pitch = -0.12, lookT = 9, offYaw = 0, offPitch = 0;
  let arm = 5, fov = 58, trauma = 0, t = 0, side = 0.4, back = false, orbit = 0;
  const piv = new THREE.Vector3().copy(P.pos), now = { p: new THREE.Vector3(), yaw: 0, pitch: 0, fov: 58 }, was = { p: new THREE.Vector3(), yaw: 0, pitch: 0, fov: 58 };
  const want = new THREE.Vector3(), dir = new THREE.Vector3(), rayO = new THREE.Vector3(), rayD = new THREE.Vector3();
  let snapNext = true, ax = 0, slowAy = 0;

  const forward = (y, p, out) => out.set(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
  const solid = (s) => !(s.type === 'circle' && s.r < 0.6) && s.y1 > 0.9 && !s.breakable; // posts and kerb rails do not push the camera
  // Longest unobstructed arm from the pivot along −dir.
  function clear(o, d, len) {
    const C = G.world.colliders;
    if (!C) return len;
    let best = len;
    const rx = -d.z, rz = d.x, rl = Math.hypot(rx, rz) || 1;
    for (const k of [0, 0.3, -0.3]) { const h = C.raycast(o.x + (rx / rl) * k, o.y, o.z + (rz / rl) * k, -d.x, -d.y, -d.z, len + 0.35, solid); if (h && h.dist - 0.35 < best) best = h.dist - 0.35; }
    return Math.max(0.35, best);
  }
  const groundClamp = (p) => { const g = (G.world.groundY(p.x, p.z) ?? 0) + 0.32; if (p.y < g) p.y = g; };

  function chase(dt, v) {
    const s = v.spec, sp = Math.abs(v.speed), look = I.look, big = s.length;
    if (look.dx || look.dy) { offYaw = wrap(offYaw + look.dx * SENS); offPitch = clamp(offPitch - look.dy * SENS, -0.5, 0.55); lookT = 0; } else lookT += dt;
    if (lookT > 1.3) { const k = 1.2 + Math.min(3, sp * 0.14); offYaw = damp(offYaw, 0, k, dt); offPitch = damp(offPitch, 0, k, dt); }
    // Follow the travel direction in a slide, the nose otherwise, and lead into the turn.
    let target = v.heading;
    if (v.speed > 4) { const drift = wrap(Math.atan2(v.vel.x, -v.vel.z) - v.heading); target += clamp(drift, -0.9, 0.9) * 0.45; }
    target += clamp(v.yawRate, -1.2, 1.2) * 0.16;
    if (v.tipped) target = yaw;
    const d = wrap(target - yaw);
    yaw = wrap(yaw + d * (1 - Math.exp(-(2.6 + Math.min(4, sp * 0.16)) * dt)));
    ax = damp(ax, v.tipped ? 0 : v.ax, 5, dt); slowAy = damp(slowAy, v.ay, 4, dt);
    const far = cycle === 1 ? 1.45 : 1;
    const len = (big * 0.72 + 3.0 + (big > 7 ? 3 : 0) + Math.min(2.4, sp * 0.05) + clamp(ax * 0.07, -0.5, 0.6)) * far, high = s.height * 0.62 + 0.55 + big * 0.04;
    want.set(v.pos.x, v.pos.y + high, v.pos.z);
    // The pivot trails very slightly: gives weight without lag.
    if (snapNext) piv.copy(want); else { piv.x = v.pos.x + (piv.x + v.vel.x * dt - v.pos.x) * Math.exp(-14 * dt); piv.z = v.pos.z + (piv.z + v.vel.z * dt - v.pos.z) * Math.exp(-14 * dt); piv.y = damp(piv.y, want.y, 9, dt); }
    const cy = yaw + offYaw + (back ? Math.PI : 0), cp = clamp(-0.155 - (big > 7 ? 0.05 : 0) + offPitch - Math.min(0.02, sp * 0.0006), -1.2, 0.35);
    forward(cy, cp, dir);
    const free = clear(piv, dir, len);
    arm = snapNext ? free : free < arm ? damp(arm, free, 22, dt) : damp(arm, free, 3.2, dt);
    now.p.copy(piv).addScaledVector(dir, -arm); groundClamp(now.p);
    now.yaw = cy; now.pitch = cp + 0.045; now.roll = clamp(slowAy * 0.0016, -0.02, 0.02);
    const f = 57 + 19 * Math.pow(clamp(sp / 48, 0, 1), 0.8);
    now.fov = snapNext ? f : damp(was.fov, f, 3, dt);
  }

  function bonnet(dt, v) {
    const s = v.spec, c = Math.cos(v.heading), sn = Math.sin(v.heading), lz = s.twoWheeler ? -0.35 : s.seat[0][2] - 0.45, y = s.twoWheeler ? 1.5 : s.seat[0][1] + 0.72;
    if (I.look.dx || I.look.dy) { offYaw = clamp(offYaw + I.look.dx * SENS, -2.2, 2.2); offPitch = clamp(offPitch - I.look.dy * SENS, -0.6, 0.6); lookT = 0; } else if ((lookT += dt) > 1.3) { offYaw = damp(offYaw, 0, 3, dt); offPitch = damp(offPitch, 0, 3, dt); }
    const lx = s.twoWheeler ? 0 : s.seat[0][0] * 0.4;
    // On the bonnet, just ahead of the windscreen, so the car's nose stays in frame.
    const fz = back ? s.hz + 0.15 : s.twoWheeler ? lz : -s.hz * (s.length > 7 ? 1.02 : 0.42), fy = s.twoWheeler ? y : s.length > 7 ? 2.0 : s.height * (back ? 0.75 : 0.86);
    now.p.set(v.pos.x + lx * c - fz * sn, v.pos.y + fy + v.pitch * -fz * 0.5, v.pos.z + lx * sn + fz * c);
    yaw = v.heading; now.yaw = v.heading + offYaw + (back ? Math.PI : 0) + v.yawRate * 0.05; now.pitch = -0.05 + v.pitch * 0.6 + offPitch; now.roll = v.roll * (s.twoWheeler ? 0.55 : 0.5); now.fov = 66 + 10 * clamp(Math.abs(v.speed) / 45, 0, 1); piv.copy(now.p); arm = 0.5;
  }

  function orbitCam(dt, aim) {
    const look = I.look;
    if (look.dx || look.dy) { const k = aim ? 0.62 : 1; yaw = wrap(yaw + look.dx * SENS * k); pitch = clamp(pitch - look.dy * SENS * k, -1.15, 0.85); lookT = 0; } else lookT += dt;
    if (aim && !I.locked) { yaw = wrap(yaw + I.axis('moveX') * 0.0); }
    // With no pointer lock (or an idle mouse) drift round behind the player as they move.
    if (!aim && P.speed > 0.7 && lookT > (I.locked ? 2.5 : 0.7)) { const d = wrap(P.heading - yaw); if (Math.abs(d) < 2.5) yaw = wrap(yaw + d * (1 - Math.exp(-(P.speed > 5 ? 1.5 : 1.0) * dt))); pitch = damp(pitch, -0.14, 1, dt); }
    const crouch = P.inCover && !aim ? 0.45 : 0, y = P.pos.y + (aim ? 1.58 : 1.5) - crouch, low = P.mode === 'dead' ? 0.6 : 0;
    side = damp(side, aim ? 0.52 : 0.28, 9, dt);
    const cy = yaw + (back && !aim ? Math.PI : 0), rx = Math.cos(cy), rz = Math.sin(cy);
    want.set(P.pos.x, y - low, P.pos.z);
    if (snapNext) piv.copy(want); else { piv.x = damp(piv.x, want.x, 22, dt); piv.z = damp(piv.z, want.z, 22, dt); piv.y = damp(piv.y, want.y, 10, dt); }
    forward(cy, pitch, dir);
    // Shoulder offset, pulled in if there is a wall beside the player.
    let so = side; const C = G.world.colliders, h = C?.raycast(piv.x, piv.y, piv.z, rx, 0, rz, side + 0.3, solid); if (h) so = Math.max(0, h.dist - 0.3);
    rayO.set(piv.x + rx * so, piv.y, piv.z + rz * so);
    const len = aim ? 1.55 : cycle === 1 ? 5.4 : cycle === 2 ? 2.6 : 3.7 + Math.min(0.7, P.speed * 0.1), free = clear(rayO, dir, len);
    arm = snapNext ? free : free < arm ? damp(arm, free, 24, dt) : damp(arm, free, aim ? 12 : 4.5, dt);
    now.p.copy(rayO).addScaledVector(dir, -arm); groundClamp(now.p);
    now.yaw = cy; now.pitch = pitch; now.roll = 0;
    const f = aim ? (P.weapon === 'rifle' ? 36 : 44) : 57 + (P.sprinting ? 6 : 0);
    now.fov = snapNext ? f : damp(was.fov, f, aim ? 14 : 6, dt);
  }

  function cinematic(dt) {
    orbit += dt * 0.12; const v = P.vehicle, r = v ? v.spec.length * 0.9 + 4 : 4.2, y = P.pos.y + (v ? v.spec.height * 0.6 : 1.1);
    piv.set(P.pos.x, y, P.pos.z); forward(orbit, -0.16, dir); arm = clear(piv, dir, r);
    now.p.copy(piv).addScaledVector(dir, -arm); groundClamp(now.p); now.yaw = orbit; now.pitch = -0.14; now.roll = 0; now.fov = 45; yaw = wrap(orbit);
  }

  const S = {
    shake(a) { trauma = Math.min(1, trauma + (a || 0)); },
    setMode(m) { const auto = !m || m === 'chase' || m === 'foot' || m === 'aim'; forced = auto ? null : m; if (m === 'cinematic') orbit = yaw; },
    // Where the crosshair points: starts beside the player's head, so nothing behind them is hit.
    aimRay(out = {}) {
      forward(now.yaw, now.pitch, rayD); out.origin = (out.origin || new THREE.Vector3()).copy(now.p).addScaledVector(rayD, Math.max(0, arm - 0.1)); out.dir = (out.dir || new THREE.Vector3()).copy(rayD);
      return out;
    },
    snap() { snapNext = true; yaw = P.heading; offYaw = offPitch = 0; pitch = -0.12; },
    get mode() { return mode; }, get yaw() { return yaw; }, get pitch() { return mode === 'aim' ? pitch : 0; }, get fov() { return now.fov; }, get position() { return now.p; },
  };

  return {
    name: 'camera',
    async init() {
      G.cameraSys = S;
      G.canvas?.addEventListener('mousedown', () => {
        if (G.time.paused || I.locked || G.debugCam) return;
        try { const p = G.canvas.requestPointerLock?.(); p?.catch?.(() => {}); } catch { /* not allowed here */ }
      });
      G.events.on('player:enterVehicle', () => { offYaw = offPitch = 0; lookT = 9; });
      G.events.on('player:exitVehicle', () => { offYaw = offPitch = 0; pitch = -0.14; arm = Math.min(arm, 5); });
    },
    update(dt) {
      t += dt; trauma = Math.max(0, trauma - dt * 1.5);
      was.p.copy(now.p); was.yaw = now.yaw; was.pitch = now.pitch; was.fov = now.fov; was.roll = now.roll || 0;
      const v = P.vehicle;
      if (I.pressed('camera')) { cycle = (cycle + 1) % 3; if (v) snapNext = cycle !== 1; }
      const lb = I.down('lookBack'); if (lb !== back) { back = lb; snapNext = true; }
      const cut = snapNext;
      if (forced === 'cinematic') { mode = 'cinematic'; cinematic(dt); }
      else if (forced === 'free') { mode = 'free'; }
      else if (v) { mode = 'chase'; if (cycle === 2) bonnet(dt, v); else chase(dt, v); }
      else { const aim = P.mode === 'foot' && P.aiming; mode = aim ? 'aim' : 'foot'; orbitCam(dt, aim); }
      if (cut || was.p.distanceToSquared(now.p) > 100) { was.p.copy(now.p); was.yaw = now.yaw; was.pitch = now.pitch; was.fov = now.fov; was.roll = now.roll || 0; snapNext = false; }
    },
    frame(alphaIn) {
      if (mode === 'free') return;
      const a = G.params.manual ? 1 : alphaIn, cam = G.camera;
      cam.position.lerpVectors(was.p, now.p, a);
      let y = was.yaw + wrap(now.yaw - was.yaw) * a, p = was.pitch + (now.pitch - was.pitch) * a, r = was.roll + ((now.roll || 0) - was.roll) * a;
      const k = trauma * trauma, T = t + a / 60;
      if (k > 1e-4) { y += k * 0.035 * Math.sin(T * 47 + 1); p += k * 0.04 * Math.sin(T * 53 + 4); r += k * 0.05 * Math.sin(T * 41 + 2); cam.position.y += k * 0.09 * Math.sin(T * 61); }
      const v = P.vehicle; if (v && v.speed > 25) { const j = (v.speed - 25) * 0.00006; p += j * Math.sin(T * 71); y += j * Math.sin(T * 59 + 2); }
      cam.rotation.set(p, -y, -r, 'YXZ');
      const f = was.fov + (now.fov - was.fov) * a;
      if (Math.abs(cam.fov - f) > 0.01) { cam.fov = f; cam.updateProjectionMatrix(); }
    },
    telemetry: () => ({ mode, cycle, yaw: +yaw.toFixed(3), pitch: +pitch.toFixed(3), arm: +arm.toFixed(2), fov: +now.fov.toFixed(1), x: +now.p.x.toFixed(2), y: +now.p.y.toFixed(2), z: +now.p.z.toFixed(2) }),
  };
}

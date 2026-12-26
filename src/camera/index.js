// G.cameraSys: chase, on-foot orbit, over-shoulder aim, bonnet, train and cinematic cameras.
// The arm is kept clear of walls and of vehicles; people in the way are faded, not avoided.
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
  let arm = 5, fov = 58, trauma = 0, t = 0, side = 0.4, back = false, orbit = 0, hid = false;
  const piv = new THREE.Vector3().copy(P.pos), now = { p: new THREE.Vector3(), yaw: 0, pitch: 0, fov: 58 }, was = { p: new THREE.Vector3(), yaw: 0, pitch: 0, fov: 58 };
  const want = new THREE.Vector3(), dir = new THREE.Vector3(), rayO = new THREE.Vector3(), rayD = new THREE.Vector3();
  let fresh = true, snapNext = true, ax = 0, slowAy = 0, frameTo = null, frameT = 0, avoid = true, wasTrain = false, offTrain = false; // offTrain: just got off, so look along the platform, clear of the coaches either side

  const forward = (y, p, out) => out.set(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
  const solid = (s) => !(s.type === 'circle' && s.r < 0.6) && s.y1 > 0.9 && !s.breakable; // posts and kerb rails do not push the camera
  // Is a point within r of the inside of a solid shape?
  const near = [];
  function inside(x, y, z, r = 0.22) {
    if (avoid) for (const v of G.vehicles) {
      if (v === P.vehicle || v.spec.twoWheeler) continue; const dx = x - v.pos.x, dz = z - v.pos.z; if (dx * dx + dz * dz > 60 || y > v.pos.y + v.spec.height + r || y < v.pos.y - 0.3) continue;
      const c = Math.cos(v.heading), s = Math.sin(v.heading); if (Math.abs(dx * c + dz * s) < v.hx + r && Math.abs(-dx * s + dz * c) < v.hz + r) return true;
    }
    const C = G.world.colliders; if (!C) return false;
    for (const s of C.query(x, z, r, near)) {
      if (!solid(s) || y < s.y0 - 0.1 || y > s.y1 + 0.15) continue;
      const dx = x - s.x, dz = z - s.z; if (s.type === 'circle') { if (Math.hypot(dx, dz) < s.r + r) return true; continue; }
      if (Math.abs(dx * s.cos + dz * s.sin) < s.hx + r && Math.abs(-dx * s.sin + dz * s.cos) < s.hz + r) return true;
    }
    return false;
  }
  // Distance along −d at which the arm would enter a vehicle (the player's own does not count).
  function carHit(o, d, len) {
    let best = len;
    for (const v of G.vehicles) {
      if (v === P.vehicle || v.spec.twoWheeler) continue;
      const ox = o.x - v.pos.x, oz = o.z - v.pos.z, far = v.radius + len; if (ox * ox + oz * oz > far * far) continue;
      const c = Math.cos(v.heading), s = Math.sin(v.heading), px = ox * c + oz * s, pz = -ox * s + oz * c, py = o.y - v.pos.y, qx = -(d.x * c + d.z * s), qz = -(-d.x * s + d.z * c), qy = -d.y;
      let t0 = 0, t1 = best, ok = true;
      for (const [p, q, lo, hi] of [[px, qx, -v.hx - 0.2, v.hx + 0.2], [pz, qz, -v.hz - 0.2, v.hz + 0.2], [py, qy, -0.2, v.spec.height + 0.2]]) {
        if (Math.abs(q) < 1e-6) { if (p < lo || p > hi) ok = false; continue; }
        const a = (lo - p) / q, b = (hi - p) / q; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
      }
      if (ok && t0 < t1 && t0 > 0) best = t0;
    }
    return best;
  }
  // Longest unobstructed arm from the pivot along −dir.
  function clear(o, d, len) {
    const C = G.world.colliders;
    if (!C) return len;
    let best = avoid ? carHit(o, d, len) : len;
    const rx = -d.z, rz = d.x, rl = Math.hypot(rx, rz) || 1;
    for (const k of [0, 0.3, -0.3]) { const h = C.raycast(o.x + (rx / rl) * k, o.y, o.z + (rz / rl) * k, -d.x, -d.y, -d.z, len + 0.35, solid); if (h && h.dist - 0.35 < best) best = h.dist - 0.35; }
    // Rays that start inside a shape miss it, so walk the end in until it is in the open.
    while (best > 0.35 && inside(o.x - d.x * best, o.y - d.y * best, o.z - d.z * best)) best -= 0.25;
    return Math.max(0.3, best);
  }
  // People standing on the line from the player out along −dir.
  function crowdOn(d, len) { let n = 0; for (const p of G.peds) { if (!p?.pos || p.vehicle) continue; const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, t = -(dx * d.x + dz * d.z); if (t > 0.3 && t < len + 0.5 && Math.abs(dx * d.z - dz * d.x) < 0.7) n++; } return n; }
  const groundClamp = (p) => { const g = (G.world.groundY(p.x, p.z) ?? 0) + 0.32; if (p.y < g) p.y = g; };

  function chase(dt, v) {
    avoid = snapNext || Math.abs(v.speed) < 3; // passing traffic does not jerk the camera about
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

  // After a teleport: look the way the player faces if there is room behind, else turn to the
  // nearest heading with a full arm.
  function openYaw(len, from = P.heading) {
    let best = from, bs = -9; avoid = true;
    rayO.set(P.pos.x, P.pos.y + 1.5, P.pos.z);
    for (let k = 0; k <= 12; k++) for (const sg of k ? [1, -1] : [1]) { const a = from + sg * k * 0.262; forward(a, -0.12, dir); const f = clear(rayO, dir, len) - k * 0.12 - crowdOn(dir, len) * 0.9; if (f > bs + 0.05) { bs = f; best = a; } if (!k && f >= len - 0.05) return a; }
    return wrap(best);
  }
  let lift = 0, sideShift = 0;
  function orbitCam(dt, aim) {
    avoid = true;
    if (fresh) { fresh = false; yaw = openYaw(3.6, P.heading + (offTrain ? Math.PI / 2 : 0)); offTrain = false; frameTo = null; }
    // Down or arrested: swing round to the nearest side with an open view of the player.
    if (P.mode === 'dead' || P.mode === 'busted') {
      if (frameTo === null || (frameT -= dt) <= 0) { frameTo = openYaw(3.4, frameTo ?? yaw); frameT = 0.7; }
      if (!I.look.dx && !I.look.dy) { yaw = wrap(yaw + wrap(frameTo - yaw) * (1 - Math.exp(-3.4 * dt))); pitch = damp(pitch, P.mode === 'dead' ? -0.42 : -0.2, 2.5, dt); }
    } else frameTo = null;
    const look = I.look;
    if (look.dx || look.dy) { const k = aim ? 0.62 : 1; yaw = wrap(yaw + look.dx * SENS * k); pitch = clamp(pitch - look.dy * SENS * k, -1.15, 0.85); lookT = 0; } else lookT += dt;
    if (aim && !I.locked) { yaw = wrap(yaw + I.axis('moveX') * 0.0); }
    // With no pointer lock (or an idle mouse) drift round behind the player as they move.
    if (!aim && !P.sitting && P.speed > 0.7 && lookT > (I.locked ? 2.5 : 0.7)) { const d = wrap(P.heading - yaw); if (Math.abs(d) < 2.5) yaw = wrap(yaw + d * (1 - Math.exp(-(P.speed > 5 ? 1.5 : 1.0) * dt))); pitch = damp(pitch, -0.14, 1, dt); }
    const crouch = P.inCover && !aim ? 0.45 : 0, y = P.pos.y + (aim ? 1.58 : 1.5) - crouch, sit = !!P.sitting, low = P.mode === 'dead' ? 0.6 : sit ? 0.72 : 0;
    side = damp(side, aim ? 0.52 : 0.28, 9, dt);
    const cy = yaw + (back && !aim ? Math.PI : 0), rx = Math.cos(cy), rz = Math.sin(cy);
    want.set(P.pos.x, y - low, P.pos.z);
    if (snapNext) piv.copy(want); else { const k = aim ? 24 : 11; piv.x = damp(piv.x, want.x, k, dt); piv.z = damp(piv.z, want.z, k, dt); piv.y = damp(piv.y, want.y, 10, dt); }
    const run = clamp(P.speed / 5.6, 0, 1);
    forward(cy, pitch, dir);
    // Shoulder offset, pulled in if there is a wall beside the player.
    let shift = 0, so = side; const C = G.world.colliders, h = C?.raycast(piv.x, piv.y, piv.z, rx, 0, rz, side + 0.3, solid); if (h) so = Math.max(0, h.dist - 0.3);
    while (so > 0 && inside(piv.x + rx * so, piv.y, piv.z + rz * so)) so = Math.max(0, so - 0.1);
    rayO.set(piv.x + rx * so, piv.y, piv.z + rz * so);
    const len = aim ? 1.55 : (sit ? 4.6 : cycle === 1 ? 5.0 : cycle === 2 ? 2.5 : 3.3) + run * 0.9;
    let free = clear(rayO, dir, len);
    // Tight on this side: look from straight behind, then over the other shoulder.
    if (!aim && free < len - 0.6) for (const alt of [0, -side]) { rayD.set(piv.x + rx * alt, piv.y, piv.z + rz * alt); if (inside(rayD.x, rayD.y, rayD.z)) continue; const f = clear(rayD, dir, len); if (f > free + 0.6) { free = f; shift = alt - so; } }
    sideShift = snapNext ? shift : damp(sideShift, shift, 6, dt); if (Math.abs(sideShift) > 0.005) { rayO.x += rx * sideShift; rayO.z += rz * sideShift; free = clear(rayO, dir, len); }
    // Backed against a wall: rise and look down over the player rather than press into them.
    if (!aim && free < 1.5) { let up = 0; for (const e of [0.35, 0.65, 0.95]) { forward(cy, pitch - e, want); const f = clear(rayO, want, len); if (f > free + 0.3) { free = f; up = e; } } lift = snapNext ? up : damp(lift, up, 7, dt); } else lift = snapNext ? 0 : damp(lift, 0, 4, dt);
    if (lift > 0.01) { forward(cy, pitch - lift, dir); free = clear(rayO, dir, len); }
    arm = snapNext || free < arm ? free : damp(arm, free, aim ? 12 : 3.2, dt); // in at once, out slowly
    now.p.copy(rayO).addScaledVector(dir, -arm); groundClamp(now.p);
    now.yaw = cy; now.pitch = pitch - lift; now.roll = 0;
    if (!aim && run > 0.05) { const w = (P.character?.ctx?.phase ?? 0) * Math.PI * 2, b = run * run; now.p.y += Math.sin(w * 2) * 0.022 * b; now.roll = Math.sin(w) * 0.0045 * b; }
    const f = aim ? (P.weapon === 'rifle' ? 36 : 44) : sit ? 62 : 55 + 11 * run * run;
    now.fov = snapNext ? f : damp(was.fov, f, aim ? 14 : 4, dt);
  }

  // Riding a local: from outside, looking back at the doorway; C goes inside, then over the roof.
  function trainCam(dt) {
    const look = I.look, H = P.heading;
    if (!wasTrain) { offYaw = offPitch = 0; }
    if (look.dx || look.dy) { offYaw = wrap(offYaw + look.dx * SENS); offPitch = clamp(offPitch - look.dy * SENS, -0.7, 0.5); }
    const view = cycle, len = view === 0 ? 4.4 : view === 1 ? 1.05 : 11, base = view === 0 ? H + Math.PI + 0.62 : view === 1 ? H + 0.3 : H + Math.PI + 0.9;
    const cy = base + offYaw, cp = clamp((view === 0 ? -0.05 : view === 1 ? -0.08 : -0.42) + offPitch, -1.2, 0.5);
    piv.set(P.pos.x, P.pos.y + (view === 2 ? 1.9 : view === 1 ? 1.62 : 1.3), P.pos.z); forward(cy, cp, dir);
    if (view === 1) { const rx = Math.cos(cy), rz = Math.sin(cy); piv.x += rx * 0.36; piv.z += rz * 0.36; }
    avoid = false; const free = view === 1 ? len : clear(piv, dir, len);
    arm = snapNext || !wasTrain || free < arm ? free : damp(arm, free, 2.5, dt);
    now.p.copy(piv).addScaledVector(dir, -arm); if (view !== 1) groundClamp(now.p);
    now.yaw = cy; now.pitch = cp; now.roll = Math.sin(t * 2.1) * 0.0025 * Math.min(1, Math.hypot(P.vel.x, P.vel.z) / 8); now.fov = view === 1 ? 66 : 54; yaw = wrap(cy);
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
    snap() { snapNext = fresh = true; yaw = P.heading; offYaw = offPitch = 0; pitch = -0.12; },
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
      const riding = P.mode === 'train';
      if (I.pressed('camera')) { cycle = (cycle + 1) % 3; if (v) snapNext = cycle !== 1; }
      const lb = I.down('lookBack'); if (lb !== back) { back = lb; snapNext = true; }
      const cut = snapNext;
      if (forced === 'cinematic') { mode = 'cinematic'; cinematic(dt); }
      else if (forced === 'free') { mode = 'free'; }
      else if (riding) { if (!wasTrain) cycle = 0; mode = 'train'; trainCam(dt); }
      else if (v) { mode = 'chase'; if (cycle === 2) bonnet(dt, v); else chase(dt, v); }
      else { const aim = P.mode === 'foot' && P.aiming; mode = aim ? 'aim' : 'foot'; orbitCam(dt, aim); }
      if (wasTrain && !riding) { cycle = 0; snapNext = fresh = offTrain = true; } wasTrain = riding;
      if (cut || riding || was.p.distanceToSquared(now.p) > 100) { was.p.copy(now.p); was.yaw = now.yaw; was.pitch = now.pitch; was.fov = now.fov; was.roll = now.roll || 0; if (cut || riding) snapNext = false; }
    },
    frame(alphaIn, frameDt = 1 / 60) {
      // Too close to show the player without filling the frame: leave the figure out.
      const rt = P.character?.root; if (rt) { const on = !G.debugCam && !P.vehicle && P.mode !== 'cutscene' && (mode === 'foot' || mode === 'aim'), hide = on && arm < 0.45; if (hide !== hid) { hid = hide; rt.visible = !hide; } G.characters?.setFade?.(P.character, on && arm < 0.85 ? 0.75 * (0.85 - arm) / 0.4 : 0); }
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
      want.set(P.pos.x, P.pos.y + (P.mode === 'dead' ? 0.4 : 1.2), P.pos.z); G.characters?.clearView?.(G.debugCam || cam.position, want, Math.min(0.1, frameDt || 1 / 60), !G.debugCam);
    },
    telemetry: () => ({ mode, cycle, yaw: +yaw.toFixed(3), pitch: +pitch.toFixed(3), arm: +arm.toFixed(2), fov: +now.fov.toFixed(1), x: +now.p.x.toFixed(2), y: +now.p.y.toFixed(2), z: +now.p.z.toFixed(2) }),
  };
}

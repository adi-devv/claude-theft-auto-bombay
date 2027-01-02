// What the wheels throw up and leave behind: tyre smoke, sand and dust, rain spray, skid marks and wet
// tracks. Every wheel is looked at on its own: how fast its contact patch is sliding over the ground
// decides everything, so a tyre that only rolls on dry tarmac makes nothing at all. Particles go into the
// renderer's pool, marks into the ribbon in render.js. Nothing is allocated while driving.
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const DT = 1 / 60, FAR = 80, SOFT = 6, DROP = 3;
const CAP = 380, CAP_OTHERS = 240; // particles alive at once: everybody, and when only the player may add more
const SKID_LIFE = 28, TRACK_LIFE = 4.5;
const SAND = [0.62, 0.49, 0.33], DIRT = [0.36, 0.29, 0.21], SMOKE = [0.60, 0.595, 0.585], WATER = [0.50, 0.53, 0.56];

export function createWheelFx(G, R, count) {
  let seed = 0x2f6e2b1;
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };

  // How many particles this wheel owes this step: the fraction is carried over, so low rates stay even.
  const due = (o, key, rate) => { const a = (o[key] || 0) + rate * DT, n = a | 0; o[key] = a - n; return n; };

  function step(v) {
    const s = v.spec, W = v.skidW, n = s.wheelPos.length, sp = Math.hypot(v.vel.x, v.vel.z);
    const cam = G.camera, dx = v.pos.x - cam.position.x, dz = v.pos.z - cam.position.z, d2 = dx * dx + dz * dz;
    if (v.tipped || v.airborne || d2 > FAR * FAR || (sp < 0.4 && v.spin < 0.02)) { for (let i = 0; i < n; i++) R.mark(W[i], 0, 0, 0, 0, 0, 0, 0); return; }
    const pool = G.render?.particles, mine = v.driver === 'player', e = cam.matrixWorldInverse.elements;
    const shown = pool?.puff && -(e[2] * v.pos.x + e[6] * v.pos.y + e[10] * v.pos.z + e[14]) > -8; // not for what is well behind the camera
    const room = shown ? clamp(((mine ? CAP : CAP_OTHERS) - pool.soft) / 60) : 0, lod = room * (d2 < 625 ? 1 : 1 - 0.65 * (Math.sqrt(d2) - 25) / (FAR - 25)), big = 1.25 - 0.25 * Math.min(1, lod);
    const c = Math.cos(v.heading), sn = Math.sin(v.heading), ct = v.ctrl, surf = v.surf, hard = surf === 'road' || surf === 'plaza' || surf === 'footpath';
    const loose = surf === 'sand' ? 1 : surf === 'grass' || surf === 'block' || surf === 'rail' ? 0.4 : 0;
    const wet = Math.max(G.weather.wetness, v.flood > 0.02 ? 1 : 0), dry = 1 - clamp(wet * 1.6), u = v.vel.x * sn - v.vel.z * c;
    const hb = !!ct.handbrake && !!v.driver, stamp = v.brk > 0.85 && Math.abs(u) > (mine ? 5 : 8) ? (s.brake >= (mine ? s.live.mu : s.mu) * 0.95 ? 0.32 : 0.14) : 0;
    // Wheelspin. The physics holds the drive at the limit of grip, so what the engine has to spare pulling away
    // is worked out here, for the look of it: a hot car lights its tyres, a taxi or an autorickshaw cannot.
    let spin = v.spin > 0.03 ? Math.min(9, v.spin * 30) : 0;
    if ((mine || v.driver === 'police') && !hb && ct.throttle > 0.6 && sp < 7 && u > -0.5 && !(v.stalled > 0)) {
      const grip = s.live.mu * 9.81 * (loose ? 0.55 : 1 - 0.3 * clamp(wet)) * (s.drive === 'a' ? 1 : s.drive === 'r' ? 0.58 : 0.5);
      spin = Math.max(spin, Math.min(9, Math.max(0, (ct.throttle * Math.min(s.a0, s.power / Math.max(sp, 1.5))) / grip - 0.95) * 26) * (1 - sp / 7));
    }
    for (let i = 0; i < n; i++) {
      const w = s.wheelPos[i], rear = w[3], st = W[i], ox = w[0] * c - w[1] * sn, oz = w[0] * sn + w[1] * c;
      const x = v.pos.x + ox, z = v.pos.z + oz, y = v.gy[(rear ? 2 : 0) + (w[0] < 0 ? 1 : 0)];
      // The velocity of this contact patch over the ground, along the wheel and across it.
      const px = v.vel.x - v.yawRate * oz, pz = v.vel.z + v.yawRate * ox, a = v.heading + (w[2] ? v.steerAngle : 0), wf = Math.sin(a), wg = -Math.cos(a);
      const along = px * wf + pz * wg, across = -px * wg + pz * wf, over = rear ? v.slipR : v.slipF;
      const powered = s.drive === 'a' || (rear ? s.drive === 'r' : s.drive === 'f');
      const turn = powered ? spin : 0, lock = rear && hb && Math.abs(u) > 2 ? Math.abs(along) : Math.abs(along) * stamp * (rear ? 0.6 : 1);
      const slide = Math.hypot(Math.abs(across) * clamp((over - 0.03) * 4), lock + turn), hot = clamp((slide - 1.3) / 9.5);

      // ---- on the ground ----
      const black = hard ? clamp((slide - 0.9) / 6) * (1 - 0.8 * clamp(wet)) : 0;
      if (black > 0.07) { R.mark(st, x, y + 0.02, z, s.wheelW * 1.25, black, SKID_LIFE, 0.5); count.marks++; }
      else if (hard && rear && wet > 0.35 && sp > 1.5 && d2 < 1600) { R.mark(st, x, y + 0.02, z, s.wheelW * 1.35, 0.46 * clamp(wet), TRACK_LIFE, 1.1); count.tracks++; }
      else R.mark(st, 0, 0, 0, 0, 0, 0, 0);
      if (lod <= 0) continue;

      // ---- in the air ----
      if (hard && dry > 0 && hot > 0.02) {
        // Rubber smoke: thick where the tyre touches, then dragged along by the car, left behind and thinned.
        for (let k = due(st, 'aS', (10 + 28 * hot + 24 * Math.min(1, sp / 16) * clamp(hot * 3)) * dry * lod); k > 0; k--) {
          const back = rnd() * DT, f = 0.08 + 0.40 * rnd(), thr = Math.min(3.2, turn * 0.5);
          pool.puff(SOFT, x + (rnd() - 0.5) * s.wheelW - px * back, y + 0.07, z + (rnd() - 0.5) * s.wheelW - pz * back,
            px * f - wf * thr + (rnd() - 0.5) * 0.9, 0.25 + rnd() * (0.45 + 0.5 * hot), pz * f - wg * thr + (rnd() - 0.5) * 0.9,
            (0.10 + 0.13 * rnd()) * big, (0.50 + 0.40 * rnd() + 0.45 * hot) * big, 0.9 + rnd() * (0.5 + 1.0 * hot), (0.10 + 0.15 * hot) * (0.8 + 0.4 * rnd()), SMOKE[0], SMOKE[1], SMOKE[2], 0.22, 1.9);
          count.smoke++;
        }
      }
      if (loose) {
        const C = surf === 'sand' ? SAND : DIRT, damp = 1 - 0.85 * clamp(wet), k0 = clamp((sp - 1.5) / 13), dig = clamp(hot + (powered ? turn * 0.12 + clamp(ct.throttle || 0) * 0.7 * clamp((11 - sp) / 6) : 0));
        for (let k = due(st, 'aD', (k0 * 22 + dig * 16) * loose * damp * (rear || powered ? 1 : 0.45) * lod); k > 0; k--) {
          const back = rnd() * DT, f = 0.12 + 0.28 * rnd(), q = Math.max(k0, dig);
          pool.puff(SOFT, x - px * back + (rnd() - 0.5) * 0.2, y + 0.08, z - pz * back + (rnd() - 0.5) * 0.2,
            px * f - wf * dig * 2.2 + (rnd() - 0.5) * 1.3, 0.35 + rnd() * (0.5 + 0.9 * q), pz * f - wg * dig * 2.2 + (rnd() - 0.5) * 1.3,
            (0.11 + 0.07 * rnd()) * big, (0.5 + 0.5 * rnd() + 0.5 * q) * big, 1.0 + rnd() * (0.5 + 0.9 * q), (0.17 + 0.20 * q) * (0.8 + 0.4 * rnd()), C[0], C[1], C[2], 0.02, 1.7);
          count.dust++;
        }
        // Grains kicked straight back by a wheel that is digging.
        if (dig > 0.08 && d2 < 900) for (let k = due(st, 'aG', dig * 60 * loose * (powered || hot > 0.1 ? 1 : 0) * lod); k > 0; k--) {
          const g = 1.5 + 3.5 * rnd() * (0.5 + dig), t = 0.7 + 0.5 * rnd();
          pool.puff(DROP, x + (rnd() - 0.5) * s.wheelW, y + 0.04, z + (rnd() - 0.5) * s.wheelW, px * 0.45 - wf * g + (rnd() - 0.5) * 1.2, 1.0 + 2.1 * rnd() * (0.5 + dig), pz * 0.45 - wg * g + (rnd() - 0.5) * 1.2,
            0.008 + 0.018 * rnd() * rnd(), 0, 0.35 + 0.35 * rnd(), 0.9, C[0] * t * 0.8, C[1] * t * 0.8, C[2] * t * 0.8, -9.8, 0.4);
          count.grit++;
        }
      } else if (hard && wet > 0.35 && sp > 3.5) {
        // Water flung up behind the tyre: a low fan of mist that grows with speed, and drops inside it.
        const q = clamp((sp - 3) / 30), m = clamp(wet) * lod, side = w[0] > 0.05 ? 1 : w[0] < -0.05 ? -1 : 0, hx = x - sn * s.wheelR * 0.75, hz = z + c * s.wheelR * 0.75;
        for (let k = due(st, 'aW', (12 + 62 * q) * m * (rear ? 1 : 0.5)); k > 0; k--) {
          const back = rnd() * DT, f = 0.42 + 0.3 * rnd(), o = side * (0.2 + 1.3 * q * rnd()) + (rnd() - 0.5) * (0.9 + 1.6 * q);
          pool.puff(SOFT, hx - px * back + (rnd() - 0.5) * s.wheelW, y + 0.06 + 0.14 * rnd(), hz - pz * back + (rnd() - 0.5) * s.wheelW, px * f + c * o, 0.4 + rnd() * (0.5 + 1.9 * q), pz * f + sn * o,
            (0.09 + 0.06 * rnd()) * big, (0.28 + 0.3 * rnd() + 0.95 * q) * big, 0.4 + 0.3 * rnd() + 0.45 * q, (0.07 + 0.10 * q) * (0.75 + 0.5 * rnd()), WATER[0], WATER[1], WATER[2], -1.1, 1.5);
          count.spray++;
        }
        if (d2 < 900) for (let k = due(st, 'aR', (10 + 34 * q) * m * (rear ? 1 : 0.5)); k > 0; k--) {
          const f = 0.35 + 0.4 * rnd(), o = side * 1.4 * q * rnd() + (rnd() - 0.5) * 1.1;
          pool.puff(DROP, hx + (rnd() - 0.5) * s.wheelW, y + 0.06, hz + (rnd() - 0.5) * s.wheelW, px * f + c * o, 0.7 + rnd() * (0.9 + 2.3 * q), pz * f + sn * o, 0.004 + 0.005 * rnd(), 0, 0.25 + 0.3 * rnd(), 0.42, 0.55, 0.6, 0.65, -9.8, 0.3);
          count.drops++;
        }
      }
    }
  }
  return { step };
}

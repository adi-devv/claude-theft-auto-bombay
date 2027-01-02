// Never jammed: what gets the player's vehicle out when it is wedged.
//  1. leanT: pushing against street furniture for a third of a second knocks it over (see statics()).
//  2. watch(): throttle or reverse held for 2 s without getting anywhere slides the vehicle to the nearest
//     clear spot. It looks further afield each time the same place catches it again.
//  3. Hold U (action `unstick`): back on the nearest lane, upright, facing along it.
const HOLD = 0.8, STILL = 2, KEY = 'KeyU';
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function createRescue(G) {
  const res = {}, near = [], stats = { freed: 0, resets: 0, refused: '' };
  let hold = 0, said = 0, hintT = -99;
  const jam = (v) => (v.jam ??= { x: v.pos.x, z: v.pos.z, still: 0, tries: 0, lx: 0, lz: 0 }); // where it last got anywhere, and how often it was freed here
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', (e) => { if (e.code === KEY && !e.repeat) G.input?.inject?.('unstick', true); });
    window.addEventListener('keyup', (e) => { if (e.code === KEY) G.input?.inject?.('unstick', false); });
  }
  const toast = (t) => G.ui?.toast?.(t, 'info');

  // Is a vehicle of this shape clear of walls, water and other vehicles here?
  function clear(v, x, z, h, slack = 0.04) {
    const s = v.spec, C = G.world.colliders, fx = Math.sin(h), fz = -Math.cos(h), y = G.world.groundY(x, z) ?? 0;
    if (y < -0.9 || Math.abs(y - v.pos.y) > 1.2) return false;
    for (const o of s.circles) {
      const cx = x - fx * o, cz = z - fz * o;
      if (G.world.surface(cx, cz) === 'water') return false;
      C.resolveCircle(cx, cz, s.hx + slack, y + 0.5, res);
      if (res.hit && !(res.shape && res.shape.y1 < y + 0.28)) return false;
    }
    for (const q of near) {
      const c = Math.cos(q.heading), n = Math.sin(q.heading);
      for (const o of s.circles) { const dx = x - fx * o - q.pos.x, dz = z - fz * o - q.pos.z, lx = Math.max(0, Math.abs(dx * c + dz * n) - q.hx), lz = Math.max(0, Math.abs(-dx * n + dz * c) - q.hz); if (lx * lx + lz * lz < s.hx * s.hx) return false; }
    }
    return true;
  }
  function gather(v, r) { near.length = 0; for (const q of G.vehicles) if (q !== v && Math.hypot(q.pos.x - v.pos.x, q.pos.z - v.pos.z) < r + q.radius + v.radius) near.push(q); }
  // Can it roll on from here, forwards or backwards?
  const run = (v, x, z, h) => { let n = 0; for (const d of [1, -1]) for (const k of [1.2, 2.6, 4.5]) { if (!clear(v, x + Math.sin(h) * k * d, z - Math.cos(h) * k * d, h, 0)) break; n++; } return n; };

  function free(v) {
    const J = jam(v); J.tries = Math.hypot(v.pos.x - J.lx, v.pos.z - J.lz) < 9 ? J.tries + 1 : 0; J.lx = v.pos.x; J.lz = v.pos.z;
    const tries = J.tries;
    const reach = 2.5 + tries * 3; gather(v, reach + 5);
    const road = G.world.roadnet?.nearest?.(v.pos.x, v.pos.z, 60), rx = road ? road.x - v.pos.x : 0, rz = road ? road.z - v.pos.z : 0, rl = Math.hypot(rx, rz) || 1;
    let best = null, bc = 1e9;
    for (let d = 0.2; d <= reach; d += d < 1.2 ? 0.25 : 0.5) if (d >= Math.min(9, tries * 1.4)) for (let a = 0; a < 16; a++) {
      const g = (a / 16) * Math.PI * 2, dx = Math.sin(g), dz = -Math.cos(g), x = v.pos.x + dx * d, z = v.pos.z + dz * d;
      for (const t of [0, 0.3, -0.3, 0.7, -0.7, 1.2, -1.2]) {
        const cost = d + Math.abs(t) * 0.7 - (0.15 + 0.15 * Math.min(4, tries)) * d * ((dx * rx + dz * rz) / rl);
        if (cost >= bc) continue;
        const h = v.heading + t; if (!clear(v, x, z, h)) continue;
        const c = cost + (6 - run(v, x, z, h)) * 0.8; if (c < bc) { bc = c; best = { x, z, h: wrap(h) }; }
      }
    }
    J.still = 0; if (!best) return tries > 1 ? toLane(v) : false;
    v.freeing = { t: 0, T: 0.35 + 0.05 * Math.hypot(best.x - v.pos.x, best.z - v.pos.z), x: v.pos.x, z: v.pos.z, h: v.heading, bx: best.x, bz: best.z, bh: wrap(best.h - v.heading) };
    stats.freed++; v.vy += 0.9;
    if (G.time.t - hintT > 60) { hintT = G.time.t; toast('Stuck? Hold U to get back on the road'); }
    return true;
  }

  function pose(v, x, z, h) {
    const y = G.world.groundY(x, z) ?? 0;
    v.pos.set(x, y, z); v.heading = wrap(h); v.vel.set(0, 0, 0); v.y = y; v.gyMean = y; v.gy.fill(y);
    Object.assign(v.prev, { x, y, z, h: v.heading, roll: 0, pitch: 0 });
    Object.assign(v, { yawRate: 0, speed: 0, vy: 0, roll: 0, rollV: 0, pitch: 0, pitchV: 0, tip: 0, tipV: 0, tipped: false, tipT: 0, righting: 0, trip: 0, sinkT: 0, sunk: false, wade: false, fyF: 0, fyR: 0, steer: 0, freshGround: true, freeing: null, surf: 'road', leanT: 0 });
  }
  // The nearest stretch of lane with room on it, keeping to the direction the vehicle was facing if it can.
  function toLane(v) {
    const RN = G.world.roadnet, q = RN.nearest(v.pos.x, v.pos.z, 400); if (!q) return false;
    gather(v, 90 + q.dist);
    const r = q.road, d0 = Math.cos(q.heading - v.heading) >= 0 ? 1 : -1, y0 = v.pos.y;
    for (let k = 0; k < 40; k++) for (const dir of r.oneway ? [1] : [d0, -d0]) {
      const s = Math.min(r.sB - 3, Math.max(r.sA + 3, q.s + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 2)), p = RN.offsetPoint(r, s, RN.laneOffset(r, dir, 0), {});
      const h = wrap(p.heading + (dir < 0 ? Math.PI : 0)); v.pos.y = G.world.groundY(p.x, p.z) ?? 0;
      const ok = clear(v, p.x, p.z, h, 0.1); v.pos.y = y0;
      if (ok) { pose(v, p.x, p.z, h); v.jam = null; stats.resets++; return true; }
    }
    return false;
  }

  function watch(v, dt) {
    if (v.spec.water || v.destroyed) return;
    const f = v.freeing, c = v.ctrl, J = jam(v);
    if (f) { // sliding clear
      f.t += dt; const k = Math.min(1, f.t / f.T), e = k * k * (3 - 2 * k);
      v.pos.x = f.x + (f.bx - f.x) * e; v.pos.z = f.z + (f.bz - f.z) * e; v.heading = wrap(f.h + f.bh * e); v.vel.set(0, 0, 0); v.yawRate = 0; v.speed = 0;
      if (k >= 1) { v.freeing = null; J.x = v.pos.x; J.z = v.pos.z; }
    }
    const push = Math.abs(c.throttle) > 0.3 && !c.handbrake && !(c.brake > 0.1) && !v.tipped && !v.sunk, sp = Math.hypot(v.vel.x, v.vel.z);
    v.leanT = push && sp < 2.2 && !f ? (v.leanT || 0) + dt : 0;
    if (Math.hypot(v.pos.x - J.x, v.pos.z - J.z) > 0.6) { J.x = v.pos.x; J.z = v.pos.z; J.still = 0; }
    else if (push && !f && (J.still += dt) > STILL) free(v);
    // Held key.
    if (!G.input?.down?.('unstick')) { hold = 0; said = 0; return; }
    if (said) return;
    const no = (G.player.wanted ?? 0) >= 3 ? 'Not with the police this close' : sp > 3 ? 'Stop first' : v.onFire ? 'It is on fire. Get out' : '';
    if (no) { said = 1; stats.refused = no; toast(no); return; }
    if ((hold += dt) >= HOLD) { said = 1; toast(toLane(v) ? 'Back on the road' : 'No road near enough'); }
  }
  return { watch, free, toLane, clear, stats };
}

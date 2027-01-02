// The player in the sea: wading in off the sand, diving from a wall or a boat, swimming, climbing out,
// and the current. Near the shore the water is calm. Past FREE metres it starts to pull outwards, and
// past GONE no swimmer makes headway: after a few seconds they are swept away and washed up, hurt, at the
// last dry place they stood. A storm brings both lines closer in. Owner: PEOPLE.
import { SEA_Y } from '../vehicles/physics.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
const ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const FREE = 45, GONE = 85, HELD = 5; // metres from land, metres, seconds out there
const DEPTH = 1.22;           // the feet hang this far under the surface
const SLOW = 1.75, FAST = 2.7;

export function createSwim(G, P, o) { // o: { ch(), gy(x, z), safe, hurt, teleport, camYaw, collide, settle() }
  const I = G.input, W = G.world, L = W.map.LAND, out = { d: 0, x: 0, z: 0 };
  let on = false, path = null, lost = 0, strokeT = 0, warned = false, pushT = 0, bob = 0;
  // Distance to land, and the way out to sea from it.
  function offshore(x, z) {
    let best = 1e18, bx = 0, bz = 0;
    for (let i = 0, j = L.length - 1; i < L.length; j = i++) {
      const ax = L[j][0], az = L[j][1], dx = L[i][0] - ax, dz = L[i][1] - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1), ex = x - ax - dx * t, ez = z - az - dz * t, d = ex * ex + ez * ez;
      if (d < best) { best = d; bx = ex; bz = ez; }
    }
    const d = Math.sqrt(best); out.d = d; out.x = d > 0.01 ? bx / d : 0; out.z = d > 0.01 ? bz / d : 0; return out;
  }
  // Where somebody hauled out is put down: a few steps in from the edge, with their back to the sea.
  function ashore(s) {
    const q = offshore(s.x, s.z), x = q.x, z = q.z;
    for (const k of [6, 4, 2.5]) { const a = s.x + x * k, b = s.z + z * k; if (!wet(a, b) && W.surface(a, b) !== 'road' && Math.abs(o.gy(a, b) - o.gy(s.x, s.z)) < 0.8 && !W.colliders.blocked(a, b, 0.6)) return { x: a, z: b, h: Math.atan2(x, -z) }; }
    return { ...s };
  }
  const wet = (x, z) => W.surface(x, z) === 'water';
  const beach = (x, z) => x < -545 && x > -836 && z < -735 && z > -1012;
  // The bed of the sea under the player: the sand runs on down past what the eye can see.
  function floor(x, z) { const g = o.gy(x, z); return g > SEA_Y - 0.35 || !wet(x, z) ? g : beach(x, z) ? Math.max(-4, Math.min(g, 1.55 - offshore(x, z).d * 0.11)) : Math.min(g, -4); }
  const spray = (x, z, n, size, up = 0.05) => G.render?.particles?.emit?.('spray', x, SEA_Y + up, z, { count: n, size, alpha: 0.4 });
  const splash = (gain, pitch) => G.audio?.play?.('splash', { x: P.pos.x, z: P.pos.z, gain, pitch });

  // Somewhere dry to stand, or open water to drop into, along a heading: the nearest within `max` metres.
  function along(h, max, dry) {
    const C = W.colliders, s = Math.sin(h), c = -Math.cos(h);
    for (let r = 0.6; r <= max; r += 0.3) {
      const x = P.pos.x + s * r, z = P.pos.z + c * r, sea = wet(x, z);
      if (dry ? sea : !sea) continue;
      const y = dry ? o.gy(x, z) : SEA_Y - DEPTH; if (dry && y < SEA_Y + 0.2) continue;
      if (!C?.blocked(x, z, 0.36, y + 0.5) && !(!dry && C?.blocked(x, z, 0.5, SEA_Y + 0.5))) return { x, z, y, r };
    }
    return null;
  }
  function begin() {
    if (on) return; on = true; P.swimming = true; lost = 0; warned = false; pushT = 0; strokeT = 0;
    P.aiming = P.inCover = P.sprinting = false; o.settle();
  }
  function leave() { on = false; P.swimming = false; lost = 0; }
  function go(kind, to, secs, high) { path = { kind, t: 0, secs, high, x0: P.pos.x, y0: P.pos.y, z0: P.pos.z, x: to.x, y: to.y, z: to.z, h0: P.heading, h: Math.atan2(to.x - P.pos.x, -(to.z - P.pos.z)) }; P.vel.set(0, 0, 0); P.speed = 0; }
  function travel(dt) { // over the wall, either way
    const q = path, ch = o.ch(); q.t += dt; const u = clamp(q.t / q.secs, 0, 1), w = q.kind === 'dive' ? u : ease(u), lift = q.kind === 'dive' ? Math.sin(Math.PI * Math.min(1, u * 1.25)) * q.high * (u < 0.8 ? 1 : 0) : Math.sin(Math.PI * Math.pow(u, 0.7)) * q.high;
    const y = q.kind === 'dive' ? q.y0 + (q.y - q.y0) * u * u : q.y0 + (q.y - q.y0) * ease(u * 1.35);
    P.pos.set(q.x0 + (q.x - q.x0) * w, y + lift, q.z0 + (q.z - q.z0) * w); P.heading = wrap(q.h0 + wrap(q.h - q.h0) * ease(u * 3)); P.speed = 0;
    ch.play(q.kind === 'dive' ? 'plunge' : 'clamber', { fade: 0.15 });
    if (u < 1) return true;
    path = null; if (q.kind === 'dive') { begin(); P.vel.set(Math.sin(q.h) * 1.6, 0, -Math.cos(q.h) * 1.6); for (let i = 0; i < 4; i++) spray(P.pos.x + Math.sin(i * 1.57) * 0.4, P.pos.z + Math.cos(i * 1.57) * 0.4, 3, 0.55, 0.2); splash(1, 0.6); }
    else { leave(); o.settle(); ch.play('idle', { fade: 0.3 }); }
    return true;
  }
  // From dry land: a jump taken towards water close by becomes a dive.
  function dive() {
    const mx = I.axis('moveX'), my = I.axis('moveY'), h = mx || my ? o.camYaw() + Math.atan2(mx, my) : P.heading, s = Math.sin(h), c = -Math.cos(h); let edge = false;
    for (let r = 0.4; r <= 2.8 && !edge; r += 0.4) edge = wet(P.pos.x + s * r, P.pos.z + c * r) && o.gy(P.pos.x + s * r, P.pos.z + c * r) < SEA_Y;
    const to = edge && along(h, 11, false); if (!to) return false;
    go('dive', to, clamp(0.55 + to.r * 0.1, 0.7, 1.5), 1.25); return true;
  }
  // Off a boat that is nowhere near land, or out of a car that has gone down.
  function into(x, z, h) { P.pos.set(x, SEA_Y - DEPTH, z); P.heading = h; P.vel.set(0, 0, 0); begin(); splash(0.8, 0.7); spray(x, z, 4, 0.5, 0.2); o.ch().play('tread', { fade: 0.2 }); }

  function swim(dt) {
    const ch = o.ch(), mx = I.axis('moveX'), my = I.axis('moveY'), moving = mx !== 0 || my !== 0, hard = moving && I.down('sprint');
    const dir = o.camYaw() + Math.atan2(mx, my), sp = moving ? (hard ? FAST : SLOW) : 0, q = offshore(P.pos.x, P.pos.z), B = W.bounds, sev = G.weather.severe || 0, near = 1 - 0.45 * sev;
    if (moving) P.heading = wrap(P.heading + clamp(wrap(dir - P.heading), -2.6 * dt, 2.6 * dt));
    const k = 1 - Math.exp(-2.2 * dt); P.vel.x += (Math.sin(P.heading) * sp - P.vel.x) * k; P.vel.z += (-Math.cos(P.heading) * sp - P.vel.z) * k;
    // The current.
    const rim = B && (P.pos.x < B.minX + 5 || P.pos.x > B.maxX - 5 || P.pos.z < B.minZ + 5 || P.pos.z > B.maxZ - 5), d = rim ? GONE : Math.max(0, q.d - (beach(P.pos.x, P.pos.z) ? 30 : 0)) / near, /* off Chowpatty the first thirty metres are only waded */ pull = clamp((d - FREE) / (GONE - FREE), 0, 1), flow = pull * pull * 4.2;
    P.current = flow; P.pos.x += (P.vel.x + q.x * flow) * dt; P.pos.z += (P.vel.z + q.z * flow) * dt;
    o.collide();
    bob += dt; P.pos.y += (SEA_Y - DEPTH + Math.sin(bob * 1.3) * (0.05 + 0.1 * sev) - pull * 0.12 - P.pos.y) * (1 - Math.exp(-5 * dt));
    P.speed = Math.hypot(P.vel.x, P.vel.z);
    ch.play(P.speed > 0.55 ? 'swim' : 'tread', { fade: 0.4 }); ch.ctx.stroke = hard ? 1.35 : 1;
    if ((strokeT -= dt) <= 0) { strokeT = moving ? (hard ? 0.55 : 0.78) : 1.9; splash(moving ? 0.34 : 0.14, 0.7 + G.rng.fx.next() * 0.25); spray(P.pos.x + Math.sin(P.heading) * 0.6, P.pos.z - Math.cos(P.heading) * 0.6, moving ? 2 : 1, 0.2); }
    if (pull > 0.05 && !warned) { warned = true; G.ui?.toast?.('The current is strong here. Turn back.', 'warn'); } else if (pull === 0) warned = false;
    lost = pull >= 1 ? lost + dt : Math.max(0, lost - dt * 2);
    if (lost > HELD) { lost = 0; const s = ashore(o.safe); leave(); o.hurt(35, null, 'fall'); G.stats.swept = (G.stats.swept || 0) + 1; G.events.emit('player:swept', {}); if (P.health > 0) { o.teleport(s.x, s.z, s.h); G.ui?.toast?.('Swept out to sea. Somebody hauled you back to shore.', 'info'); } return; }
    // Feet on the sand again, or up over the edge.
    if (floor(P.pos.x, P.pos.z) > SEA_Y - DEPTH + 0.08) { leave(); o.settle(); return; }
    const up = along(moving ? dir : P.heading, 5.6, true); P.ashore = !!up;
    if (up && (I.pressed('jump') || (pushT = moving ? pushT + dt : 0) > 0.5)) { pushT = 0; splash(0.5, 0.8); go('climb', up, clamp(0.6 + up.r * 0.2, 0.9, 1.8), 0.25); } else if (!up) pushT = 0;
  }
  return {
    floor, into, offshore,
    get on() { return on; }, get busy() { return on || !!path; }, get climb() { return on && P.ashore && !path; },
    reset() { path = null; if (on) leave(); P.current = 0; },
    // One step on foot. True: the sea has the player, and nothing else on foot applies.
    step(dt, airborne) {
      if (path) return travel(dt);
      if (on) { swim(dt); return true; }
      if (wet(P.pos.x, P.pos.z) && P.pos.y < SEA_Y - DEPTH + 0.1) { if (airborne) { splash(1, 0.6); spray(P.pos.x, P.pos.z, 6, 0.6, 0.2); } begin(); swim(dt); return true; }
      if (!airborne && I.pressed('jump') && dive()) return travel(dt);
      return false;
    },
    wading: () => clamp((SEA_Y - P.pos.y) / DEPTH, 0, 1),
  };
}

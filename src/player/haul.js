// Dragging somebody out of a vehicle. Both bodies follow one timeline written in the vehicle's own
// frame: the driver from the seat, through the door, onto the road; the player's hands stay on them
// until the throw. The driver's half keeps running if the player's is broken off.
import * as THREE from 'three';
import { B } from './body.js';

const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const GRAB = 0.24, LET_GO = 0.92;     // when the hands close, and how long after that they open
const DOWN = 1.45, LIE = 1.95, UP = 1.15;    // after the grab: on the ground, starts to get up, and for how long

// Keys: [seconds, out, up, along, turn]. `out`: 0 the seat, 1 the sill, beyond that metres + 1 from the
// vehicle's side. `up`: 0 seat height, 1 the ground. `along`: metres back from the seat. `turn`: share of the final heading.
const PATHS = {
  car: [[0, 0, 0, 0, 0], [0.2, 0.06, 0, 0, 0.1], [0.5, 0.95, 0.3, -0.04, 0.66], [0.72, 1.48, 1, 0.03, 0.86], [0.95, 2.05, 1, 0.06, 1], [1.4, 2.75, 1, 0.06, 1]],
  bike: [[0, 0, 0, 0, 0], [0.1, 0.1, -0.03, 0, 0.05], [0.34, 1.15, 0.05, 0, 0.45], [0.64, 1.8, 0.94, 0, 0.95], [0.78, 2.05, 1, 0, 1], [1.3, 2.35, 1, 0, 1]],
  high: [[0, 0, 0, 0, 0], [0.2, 0.06, 0, 0, 0.1], [0.52, 1.0, 0.1, 0, 0.7], [0.8, 1.55, 0.95, 0, 0.9], [0.95, 2.0, 1, 0, 1], [1.4, 2.75, 1, 0, 1]],
};
function at(path, t, out) {
  let i = 1; while (i < path.length - 1 && path[i][0] < t) i++;
  const a = path[i - 1], b = path[i], z = path[i + 1] || b, y = path[i - 2] || a, h = b[0] - a[0], u = clamp((t - a[0]) / h, 0, 1), u2 = u * u, u3 = u2 * u;
  for (let k = 1; k < 5; k++) { // through the keys without stopping at any of them
    const ma = i > 1 ? ((b[k] - y[k]) / (b[0] - y[0])) * h : 0, mb = z !== b ? ((z[k] - a[k]) / (z[0] - a[0])) * h : 0;
    out[k] = (2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * ma + (3 * u2 - 2 * u3) * b[k] + (u3 - u2) * mb;
  }
  return out;
}
const key = [0, 0, 0, 0, 0], v3 = new THREE.Vector3();

// The driver's half: what ai/peds.js runs while they are being pulled out. True until they are back on their feet.
export function createVictim(G, v, side, style) {
  const s = v.spec, S = s.seat[0], path = PATHS[style], gy = (x, z) => G.world.groundY(x, z) ?? 0;
  const pos = new THREE.Vector3(v.pos.x, v.pos.y, v.pos.z); let t = 0, head = v.heading, fell = null, last = null;
  // Straight out from the door, or back along the car when something stands in the way.
  const room = (deg) => {
    const a = (deg * Math.PI) / 180, c = Math.cos(head), n = Math.sin(head);
    for (const d of [0.9, 1.7]) {
      const lx = side * (v.hx + 0.95 + Math.sin(a) * d), lz = s.door[1] - Math.cos(a) * d, x = pos.x + lx * c - lz * n, z = pos.z + lx * n + lz * c;
      if (G.world.colliders?.blocked(x, z, 0.25, pos.y + 0.5)) return false;
      for (const o of G.vehicles) {
        if (o === v || Math.hypot(o.pos.x - x, o.pos.z - z) > o.radius + 0.3) continue;
        const oc = Math.cos(o.heading), on = Math.sin(o.heading), ex = x - o.pos.x, ez = z - o.pos.z;
        if (Math.abs(ex * oc + ez * on) < o.hx + 0.25 && Math.abs(-ex * on + ez * oc) < o.hz + 0.25) return false;
      }
    }
    return true;
  };
  const turn = (style === 'bike' ? 92 : room(105) ? 105 : 142) * (Math.PI / 180);
  return function haul(p, dt) {
    if (p.state !== 'pulledOut') return false; // hurt or killed on the way
    const fresh = t === 0; t += dt;
    if (t < LET_GO && !v.removed) { pos.copy(v.pos); head = v.heading; } // after that the car may go where it likes
    at(path, Math.min(t, DOWN), key);
    const sx = S[0] * side, sill = v.hx - 0.06, out = key[1] <= 1 ? sx + (sill - sx) * key[1] : sill + key[1] - 1, lz = S[2] + key[3], lx = out * side;
    const c = Math.cos(head), n = Math.sin(head), x = pos.x + lx * c - lz * n, z = pos.z + lx * n + lz * c, g = gy(x, z), y0 = pos.y + S[1] - 0.05;
    p.vel.set(0, 0, 0); p.speed = 0; p.pos.set(x, y0 + (g - y0) * key[2], z); p.y = g; p.lie = 0; p.heading = wrap(head + side * turn * key[4]);
    const ch = p.character, up = t >= LIE + UP;
    if (ch) {
      if (ch !== last) { last = ch; fell = null; ch.ctx.haul = side; ch.bike = !!s.twoWheeler; }
      const clip = t < LIE ? (style === 'bike' ? 'shovedOff' : 'hauledOut') : 'riseFront';
      if (fell !== clip) { fell = clip; p.clip = clip; ch.play(clip, { fade: fresh ? 0 : 0.12, restart: true }); }
      ch.setPose(p.pos.x, p.pos.y, p.pos.z, p.heading); ch.update(dt || 0.002, 0);
      if (up) ch.bike = false;
    }
    return !up;
  };
}

// The player's half. Where they stand (metres out from the vehicle's side, and back from the door), by seconds after `pull` starts.
const STAND = {
  car: [[0, 0.4, 0.55], [GRAB, 0.36, 0.48], [0.55, 0.44, 0.5], [0.8, 0.58, 0.58], [1.12, 0.62, 0.58], [1.46, 0.34, 0.02]],
  bike: [[0, 0.3, 0], [0.2, 0.22, 0], [0.5, 0.2, 0], [0.9, 0.3, 0]],
  high: [[0, 0.5, 0.5], [GRAB, 0.3, 0.5], [0.6, 0.38, 0.52], [0.86, 0.56, 0.6], [1.16, 0.6, 0.58], [1.5, 0.34, 0.02]],
};
export function standAt(style, t, out) {
  const P = STAND[style]; let i = 1; while (i < P.length - 1 && P[i][0] < t) i++;
  const a = P[i - 1], b = P[i]; let u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1); u = u * u * (3 - 2 * u);
  out.o = a[1] + (b[1] - a[1]) * u; out.z = a[2] + (b[2] - a[2]) * u; return out;
}
export const pullTime = (style) => STAND[style][STAND[style].length - 1][0];

// Where the two hands go: the near upper arm and the collar; before the driver is a person of
// their own, where those are on a seated one. R and L are the player's hands.
export function gripPoints(v, side, victim, R, L) {
  const ch = victim?.character; let arm = L, collar = R; if (side > 0) { arm = R; collar = L; } // the hand on the front side takes the arm
  if (ch) {
    ch.root.updateMatrixWorld(true); const b = ch.rig.bones;
    b[side > 0 ? B.armR : B.armL].localToWorld(arm.set(side * 0.04, -0.12, 0.02)); b[B.chest].localToWorld(collar.set(side * 0.17, 0.18, 0.06));
  } else {
    const S = v.spec.seat[0], c = Math.cos(v.heading), n = Math.sin(v.heading), to = (o, x, y, z) => o.set(v.pos.x + x * c - z * n, v.pos.y + y, v.pos.z + x * n + z * c);
    to(arm, S[0] + side * 0.24, S[1] + 0.34, S[2] - 0.02); to(collar, S[0] + side * 0.14, S[1] + 0.5, S[2] + 0.06);
  }
}
// The outside handle of the driver's door as it swings (hinged at its front edge).
export function handleAt(v, side, out) {
  const s = v.spec, a = v.doorAngle, x = v.hx + 0.03 + 0.76 * Math.sin(a), z = s.door[1] - 0.47 + 0.76 * Math.cos(a), c = Math.cos(v.heading), n = Math.sin(v.heading), lx = x * side;
  return out.set(v.pos.x + lx * c - z * n, v.pos.y + Math.min(0.84, s.height * 0.6), v.pos.z + lx * n + z * c);
}
export const gapTo = (ch, side, T) => { ch.root.updateMatrixWorld(true); return ch.rig.bones[side > 0 ? B.handR : B.handL].localToWorld(v3.set(0, -0.085, 0)).distanceTo(T); };

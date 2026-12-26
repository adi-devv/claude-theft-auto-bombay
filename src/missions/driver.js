// Lane paths from the road network and a driver that follows them: chase targets, tailed
// cars and race opponents. Works on a real Vehicle (writes ctrl) or, when vehicles are not
// available, on a ghost it moves itself. Owner: PLAY.
import * as THREE from 'three';
import { wrapAngle, headingOf } from '../world/roadnet.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Points along the left-hand lanes through a list of places. → [{ x, z, s, v }] (v = safe speed)
export function lanePath(net, stops, { lane = 0, grip = 7, vmax = 30 } = {}) {
  const pts = [];
  const add = (x, z) => { const q = pts[pts.length - 1]; if (!q || Math.hypot(q.x - x, q.z - z) > 1.2) pts.push({ x, z, s: 0, v: vmax }); };
  // Every road leg between the stops. A stop on a junction yields zero-length legs on some
  // side road: those are dropped, and a leg split by a stop is joined up again.
  const legs = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1], r = net.route(a.x, a.z, b.x, b.z);
    if (!r) continue;
    const s0 = net.nearest(a.x, a.z, 400), s1 = net.nearest(b.x, b.z, 400);
    r.roads.forEach(({ road, dir }, k) => {
      let from = dir > 0 ? road.sA : road.sB, to = dir > 0 ? road.sB : road.sA;
      if (k === 0) from = clamp(s0.s, road.sA, road.sB);
      if (k === r.roads.length - 1) to = clamp(s1.s, road.sA, road.sB);
      if ((to - from) * dir < 1) return;
      const last = legs[legs.length - 1];
      if (last && last.road === road && last.dir === dir) last.to = to; else legs.push({ road, dir, from, to });
    });
  }
  legs.forEach(({ road, dir, from, to }, k) => {
    const ln = Math.min(lane, road.lanes - 1), n = Math.max(1, Math.ceil(Math.abs(to - from) / 5));
    for (let j = 0; j <= n; j++) { const p = net.lane(road, dir, ln, from + ((to - from) * j) / n); add(p.x, p.z); }
    const nx = legs[k + 1];
    if (!nx || nx.road === road) return;
    const node = dir > 0 ? road.b : road.a;
    if (net.nodes.get(node)?.kind === 'signal' && pts.length) pts[pts.length - 1].stop = { node, road }; // the stop line
    if ((nx.dir > 0 ? nx.road.a : nx.road.b) === node) for (const p of net.junctionPath(node, road, dir, ln, nx.road, nx.dir, Math.min(lane, nx.road.lanes - 1))) add(p.x, p.z);
  });
  for (let i = 1; i < pts.length; i++) pts[i].s = pts[i - 1].s + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
  // Corner speeds from curvature, then a braking pass backwards.
  for (let i = 2; i < pts.length - 2; i++) {
    const a = pts[i - 2], b = pts[i], c = pts[i + 2];
    const turn = Math.abs(wrapAngle(headingOf(c.x - b.x, c.z - b.z) - headingOf(b.x - a.x, b.z - a.z)));
    const R = (c.s - a.s) / 2 / Math.max(turn, 1e-3);
    pts[i].v = Math.min(vmax, Math.max(5.5, Math.sqrt(grip * R)));
  }
  for (let i = pts.length - 2; i >= 0; i--) pts[i].v = Math.min(pts[i].v, Math.sqrt(pts[i + 1].v ** 2 + 2 * 5 * (pts[i + 1].s - pts[i].s)));
  return pts;
}

export function pathHeading(pts, i) {
  const a = pts[Math.max(0, i)], b = pts[Math.min(pts.length - 1, i + 1)];
  return headingOf(b.x - a.x, b.z - a.z);
}

// A vehicle-shaped object for when G.vehicleSys is missing.
export function ghost(type, x, z, heading) {
  return {
    ghost: true, type, pos: new THREE.Vector3(x, 0, z), heading, vel: new THREE.Vector3(), speed: 0, health: 1000, destroyed: false, hx: 0.9, hz: 2.1, radius: 2.4,
    spec: { name: type, height: 1.5, topSpeed: 30 }, ctrl: {}, tags: new Set(['mission']),
    damage(n) { this.health = Math.max(0, this.health - n); if (!this.health) this.destroyed = true; },
  };
}

export function createDriver(G, vehicle, pts, { cruise = 14, start = 0, avoid = true } = {}) {
  const d = { vehicle, pts, i: start, cruise, done: false, stuck: 0, reverse: 0, lost: 0, speedCap: Infinity, stopped: false, progress: 0, side: 0 };
  const L = pts.length;

  d.update = (dt) => {
    const v = vehicle;
    if (!v || v.destroyed || v.health <= 0) return;
    const px = v.pos.x, pz = v.pos.z;
    // Advance to the closest point ahead.
    let best = d.i, bd = Infinity;
    for (let k = d.i; k < Math.min(L, d.i + 14); k++) { const e = (pts[k].x - px) ** 2 + (pts[k].z - pz) ** 2; if (e < bd) { bd = e; best = k; } }
    d.i = best;
    d.progress = pts[best].s;
    if (best >= L - 2) d.done = true;
    let want = Math.min(d.cruise, d.speedCap, pts[best].v);
    if (d.done || d.stopped) want = 0;

    if (v.ghost) {
      v.speed += clamp(want - v.speed, -9 * dt, 5 * dt);
      let go = v.speed * dt, k = d.i;
      while (go > 0 && k < L - 1) {
        const q = pts[k + 1], dx = q.x - v.pos.x, dz = q.z - v.pos.z, l = Math.hypot(dx, dz);
        if (l <= go) { v.pos.x = q.x; v.pos.z = q.z; go -= l; k++; } else { v.pos.x += (dx / l) * go; v.pos.z += (dz / l) * go; go = 0; }
      }
      d.i = k; v.heading = pathHeading(pts, k);
      v.vel.set(Math.sin(v.heading) * v.speed, 0, -Math.cos(v.heading) * v.speed);
      return;
    }

    const c = v.ctrl, sp = v.speed || 0, look = 5 + Math.max(0, sp) * 0.55;
    let t = best;
    while (t < L - 1 && pts[t].s - pts[best].s < look) t++;
    let tx = pts[t].x, tz = pts[t].z;
    // Swing around whatever is in the way.
    if (avoid && sp > -0.5) {
      const sh = Math.sin(v.heading), ch = Math.cos(v.heading), reach = 7 + sp * 0.9;
      let push = 0;
      const dodge = (o, r) => {
        const rx = o.pos.x - px, rz = o.pos.z - pz, f = rx * sh - rz * ch, s = rx * ch + rz * sh;
        if (f < 1 || f > reach || Math.abs(s) > (v.hx || 0.9) + r + 0.5) return;
        const os = o.speed !== undefined ? (o.vel ? o.vel.x * sh - o.vel.z * ch : o.speed) : 0;
        if (os > sp - 1 && f > 6) return;
        const w = 1 - f / reach;
        push += (s >= 0 ? -1 : 1) * (0.6 + w) * ((v.hx || 0.9) + r + 0.9);
        if (w > 0.65) want = Math.min(want, Math.max(4, os));
      };
      for (const o of G.vehicles) if (o !== v) dodge(o, o.hx || 0.9);
      for (const o of G.peds) if (o.health > 0) {
        dodge(o, 0.4);
        // Slow to a crawl for somebody right in front: these drivers are crooks, not butchers.
        const rx = o.pos.x - px, rz = o.pos.z - pz, f = rx * sh - rz * ch;
        if (f > 0 && f < 5 + sp * 0.8 && Math.abs(rx * ch + rz * sh) < (v.hx || 0.9) + 0.6) want = Math.min(want, Math.max(1.9, (f - 4) * 0.9));
      }
      push = clamp(push, -3.4, 3.4);
      d.side += clamp(push - d.side, -6 * dt, 6 * dt);
      tx += ch * d.side; tz += sh * d.side;
    }
    const err = wrapAngle(headingOf(tx - px, tz - pz) - v.heading);
    if (Math.abs(err) > 0.7) want = Math.min(want, 6);
    if (Math.abs(sp) < 0.8 && want > 2) d.stuck += dt; else d.stuck = Math.max(0, d.stuck - dt * 2);
    if (d.stuck > 1.6 && d.reverse <= 0) { d.reverse = 1.3; d.stuck = 0; d.lost++; }
    // Hopelessly wedged and nobody is looking: put it back on the path.
    if (d.lost >= 3) {
      const dp = Math.hypot(G.player.pos.x - px, G.player.pos.z - pz);
      if (dp > 45 || d.lost > 6) {
        const q = pts[Math.min(L - 2, best + 3)], h = pathHeading(pts, Math.min(L - 2, best + 3));
        v.pos.x = q.x; v.pos.z = q.z; v.heading = h; v.vel?.set?.(0, 0, 0); d.lost = 0;
      }
    }
    if (d.reverse > 0) { d.reverse -= dt; c.throttle = -0.8; c.brake = 0; c.steer = -Math.sign(err || 1) * 0.8; c.handbrake = 0; return; }
    c.steer = clamp(err * 1.9, -1, 1);
    const dv = want - sp;
    c.throttle = dv > 0 ? clamp(dv * 0.5 + 0.25, 0, 1) : 0;
    c.brake = dv < -0.8 ? clamp(-dv * 0.22, 0, 1) : 0;
    c.handbrake = want === 0 && Math.abs(sp) < 1 ? 1 : 0;
    c.lights = G.time.night > 0.3;
  };
  return d;
}

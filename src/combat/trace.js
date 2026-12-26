// Hit detection: one ray against statics, vehicles (oriented boxes), people (upright
// cylinders) and the ground. No allocations on the common path. Owner: PLAY.
export function createTrace(G, dummies) {
  const out = { t: 0, kind: 'none', target: null, x: 0, y: 0, z: 0, nx: 0, ny: 1, nz: 0, head: false };

  // Upright cylinder from y0 to y1. Returns entry distance or -1.
  function cyl(ox, oy, oz, dx, dy, dz, cx, cz, r, y0, y1, max) {
    const fx = ox - cx, fz = oz - cz, a = dx * dx + dz * dz;
    if (a < 1e-8) return -1;
    const b = fx * dx + fz * dz, c = fx * fx + fz * fz - r * r, disc = b * b - a * c;
    if (disc < 0) return -1;
    const sq = Math.sqrt(disc);
    let t = (-b - sq) / a;
    if (t < 0) { if (c > 0) return -1; t = 0; }
    if (t > max) return -1;
    let y = oy + dy * t;
    if (y >= y0 && y <= y1) return t;
    // Over the top or under the feet on entry: it may still pass through the cap.
    if (Math.abs(dy) < 1e-6) return -1;
    const tc = ((y > y1 ? y1 : y0) - oy) / dy;
    return tc > t && tc <= (-b + sq) / a && tc <= max ? tc : -1;
  }

  function box(ox, oy, oz, dx, dy, dz, v, max) {
    const h = v.heading, sh = Math.sin(h), ch = Math.cos(h);
    const rx = ox - v.pos.x, rz = oz - v.pos.z;
    const lx = rx * ch + rz * sh, lz = -rx * sh + rz * ch; // +lz is behind the vehicle
    const ex = dx * ch + dz * sh, ez = -dx * sh + dz * ch;
    const hy = v.spec?.height || 1.5, y0 = v.pos.y || 0;
    let t0 = 0, t1 = max, axis = 0, sgn = 0;
    const slab = (o, d, lo, hi, ax) => {
      if (Math.abs(d) < 1e-9) return o >= lo && o <= hi;
      let a = (lo - o) / d, b = (hi - o) / d, s = -1;
      if (a > b) { const q = a; a = b; b = q; s = 1; }
      if (a > t0) { t0 = a; axis = ax; sgn = s; }
      if (b < t1) t1 = b;
      return t0 <= t1;
    };
    const hx = v.hx || 0.9, hz = v.hz || 2;
    if (!slab(lx, ex, -hx, hx, 0) || !slab(lz, ez, -hz, hz, 1) || !slab(oy, dy, y0 + 0.1, y0 + hy, 2)) return -1;
    if (t0 <= 0) return -1;
    if (axis === 0) { box.nx = sgn * ch; box.ny = 0; box.nz = sgn * sh; }
    else if (axis === 1) { box.nx = -sgn * sh; box.ny = 0; box.nz = sgn * ch; }
    else { box.nx = 0; box.ny = sgn; box.nz = 0; }
    return t0;
  }

  // ignore: a person or vehicle the ray starts inside. minT: skip dynamic hits closer than this.
  return function trace(ox, oy, oz, dx, dy, dz, max, ignore = null, minT = 0, wantPlayer = false) {
    const len = Math.hypot(dx, dy, dz) || 1;
    dx /= len; dy /= len; dz /= len;
    out.kind = 'none'; out.target = null; out.t = max; out.head = false; out.nx = 0; out.ny = 1; out.nz = 0;
    if (minT > 0) { // start further along the ray (camera behind the player)
      ox += dx * minT; oy += dy * minT; oz += dz * minT; out.t = max = max - minT;
    }
    const st = G.world.colliders.raycast(ox, oy, oz, dx, dy, dz, max);
    if (st && st.dist < out.t) { out.t = st.dist; out.kind = 'static'; out.target = st.shape; out.nx = st.nx; out.ny = 0; out.nz = st.nz; }
    if (dy < -1e-5) {
      const t = (0.02 - oy) / dy;
      if (t > 0 && t < out.t) { out.t = t; out.kind = 'ground'; out.target = null; out.nx = 0; out.ny = 1; out.nz = 0; }
    }
    for (const v of G.vehicles) {
      if (v === ignore) continue;
      const rx = v.pos.x - ox, rz = v.pos.z - oz, along = rx * dx + rz * dz, R = (v.radius || 3) + 0.5;
      if (along < -R || along > out.t + R || rx * rx + rz * rz - along * along > R * R + 4) continue;
      const t = box(ox, oy, oz, dx, dy, dz, v, out.t);
      if (t >= 0 && t < out.t) { out.t = t; out.kind = 'vehicle'; out.target = v; out.nx = box.nx; out.ny = box.ny; out.nz = box.nz; }
    }
    const person = (p, kind, h, r) => {
      const y = p.pos.y || 0, t = cyl(ox, oy, oz, dx, dy, dz, p.pos.x, p.pos.z, r, y, y + h, out.t);
      if (t >= 0 && t < out.t) { out.t = t; out.kind = kind; out.target = p; out.head = oy + dy * t > y + 1.5; out.nx = -dx; out.ny = 0; out.nz = -dz; }
    };
    for (const p of G.peds) if (p !== ignore && p.health > 0) person(p, 'ped', 1.8, (p.radius || 0.35) + 0.05);
    for (const p of dummies) if (p !== ignore && p.health > 0) person(p, 'ped', 1.8, 0.4);
    if (wantPlayer && G.player.mode === 'foot' && G.player.health > 0) person(G.player, 'player', G.player.inCover && !G.player.aiming ? 1.05 : 1.75, 0.36);
    out.x = ox + dx * out.t; out.y = oy + dy * out.t; out.z = oz + dz * out.t;
    out.t += minT;
    return out;
  };
}

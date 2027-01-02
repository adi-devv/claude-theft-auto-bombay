// Static collision world: boxes and circles in the XZ plane with a vertical extent, in a
// spatial hash. See ARCHITECTURE.md section 4.2. Pure maths (no three.js).
const CELL = 16;
const key = (cx, cz) => cx * 73856093 ^ cz * 19349663;

export function createColliders() {
  const grid = new Map();
  const shapes = new Set();
  let stamp = 0;

  function insert(shape) {
    const r = shape.bound;
    const x0 = Math.floor((shape.x - r) / CELL), x1 = Math.floor((shape.x + r) / CELL);
    const z0 = Math.floor((shape.z - r) / CELL), z1 = Math.floor((shape.z + r) / CELL);
    shape.cells = [];
    for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
      const k = key(cx, cz);
      let cell = grid.get(k);
      if (!cell) grid.set(k, (cell = []));
      cell.push(shape);
      shape.cells.push(cell);
    }
    shapes.add(shape);
    return shape;
  }

  const base = (x, z, o) => ({
    x, z, y0: o.y0 ?? 0, y1: o.y1 ?? 30, tag: o.tag || 'static', low: !!o.low,
    breakable: !!o.breakable, ref: o.ref || null, cells: null, stamp: 0,
  });

  function addBox(x, z, hx, hz, rot = 0, o = {}) {
    const s = base(x, z, o);
    s.type = 'box'; s.hx = hx; s.hz = hz; s.rot = rot;
    // rot is a heading: local +Z' (depth) axis points along the heading's forward.
    s.cos = Math.cos(rot); s.sin = Math.sin(rot);
    s.bound = Math.hypot(hx, hz);
    return insert(s);
  }

  function addCircle(x, z, r, o = {}) {
    const s = base(x, z, o);
    s.type = 'circle'; s.r = r; s.bound = r;
    return insert(s);
  }

  function remove(shape) {
    if (!shape || !shape.cells) return;
    for (const cell of shape.cells) {
      const i = cell.indexOf(shape);
      if (i >= 0) cell.splice(i, 1);
    }
    shape.cells = null;
    shapes.delete(shape);
  }

  // World → box-local. Local x = along the box's right, local z = along its forward.
  const toLocal = (s, x, z, out) => {
    const dx = x - s.x, dz = z - s.z;
    out.x = dx * s.cos + dz * s.sin;
    out.z = -dx * s.sin + dz * s.cos;
    return out;
  };
  const L = { x: 0, z: 0 };

  function query(x, z, r, out = []) {
    out.length = 0;
    stamp++;
    const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL);
    const z0 = Math.floor((z - r) / CELL), z1 = Math.floor((z + r) / CELL);
    for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
      const cell = grid.get(key(cx, cz));
      if (!cell) continue;
      for (const s of cell) {
        if (s.stamp === stamp) continue;
        s.stamp = stamp;
        const dx = x - s.x, dz = z - s.z, rr = r + s.bound;
        if (dx * dx + dz * dz <= rr * rr) out.push(s);
      }
    }
    return out;
  }

  // Penetration of a circle into one shape. Returns depth > 0 and a push-out normal, or 0.
  function penetrate(s, x, z, r, res) {
    if (s.type === 'circle') {
      const dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz), rr = r + s.r;
      if (d >= rr) return 0;
      res.nx = d > 1e-6 ? dx / d : 1; res.nz = d > 1e-6 ? dz / d : 0;
      return rr - d;
    }
    toLocal(s, x, z, L);
    const cx = Math.max(-s.hx, Math.min(s.hx, L.x)), cz = Math.max(-s.hz, Math.min(s.hz, L.z));
    let lx = L.x - cx, lz = L.z - cz, depth;
    const d2 = lx * lx + lz * lz;
    if (d2 > 1e-10) {
      const d = Math.sqrt(d2);
      if (d >= r) return 0;
      lx /= d; lz /= d; depth = r - d;
    } else {
      // Centre is inside the box: leave through the nearest face.
      const px = s.hx - Math.abs(L.x), pz = s.hz - Math.abs(L.z);
      if (px < pz) { lx = Math.sign(L.x) || 1; lz = 0; depth = px + r; }
      else { lx = 0; lz = Math.sign(L.z) || 1; depth = pz + r; }
    }
    res.nx = lx * s.cos - lz * s.sin;
    res.nz = lx * s.sin + lz * s.cos;
    return depth;
  }

  const tmp = [];
  const pr = { nx: 0, nz: 0 };

  function resolveCircle(x, z, r, y = 0.5, out = {}) {
    out.hit = false; out.nx = 0; out.nz = 0; out.depth = 0; out.shape = null;
    for (let pass = 0; pass < 3; pass++) {
      let moved = false;
      query(x, z, r, tmp);
      for (const s of tmp) {
        if (y < s.y0 || y > s.y1) continue;
        const d = penetrate(s, x, z, r, pr);
        if (d <= 0) continue;
        x += pr.nx * d; z += pr.nz * d;
        moved = true;
        if (d > out.depth) { out.depth = d; out.nx = pr.nx; out.nz = pr.nz; out.shape = s; }
        out.hit = true;
      }
      if (!moved) break;
    }
    out.x = x; out.z = z;
    return out;
  }

  function blocked(x, z, r, y = 0.5) {
    query(x, z, r, tmp);
    for (const s of tmp) {
      if (y < s.y0 || y > s.y1) continue;
      if (penetrate(s, x, z, r, pr) > 0) return true;
    }
    return false;
  }

  // Ray against the statics. Direction need not be normalised; `max` is in metres.
  // Shapes are treated as vertical prisms: the ray must be within [y0, y1] where it enters.
  function raycast(ox, oy, oz, dx, dy, dz, max = 200, filter = null) {
    const len = Math.hypot(dx, dy, dz) || 1;
    dx /= len; dy /= len; dz /= len;
    const h = Math.hypot(dx, dz);
    if (h < 1e-6) return null;
    let best = null, bestT = max;
    stamp++;
    // Walk the grid cells along the ray (coarse DDA by stepping half a cell).
    const stepLen = CELL * 0.5, steps = Math.ceil((max * h) / stepLen) + 1;
    let lastKey = null;
    for (let i = 0; i <= steps; i++) {
      const t = Math.min(max, (i * stepLen) / h);
      if (t - stepLen / h > bestT) break;
      const px = ox + dx * t, pz = oz + dz * t;
      for (let ax = -1; ax <= 1; ax++) for (let az = -1; az <= 1; az++) {
        const k = key(Math.floor(px / CELL) + ax, Math.floor(pz / CELL) + az);
        if (k === lastKey) continue;
        const cell = grid.get(k);
        if (!cell) continue;
        for (const s of cell) {
          if (s.stamp === stamp) continue;
          s.stamp = stamp;
          if (filter && !filter(s)) continue;
          let tHit = -1, nx = 0, nz = 0;
          if (s.type === 'circle') {
            const fx = ox - s.x, fz = oz - s.z;
            const a = dx * dx + dz * dz, b = 2 * (fx * dx + fz * dz), c = fx * fx + fz * fz - s.r * s.r;
            const disc = b * b - 4 * a * c;
            if (disc < 0) continue;
            tHit = (-b - Math.sqrt(disc)) / (2 * a);
            if (tHit < 0) continue;
            nx = (ox + dx * tHit - s.x) / s.r; nz = (oz + dz * tHit - s.z) / s.r;
          } else {
            toLocal(s, ox, oz, L);
            const lox = L.x, loz = L.z;
            const ldx = dx * s.cos + dz * s.sin, ldz = -dx * s.sin + dz * s.cos;
            let t0 = 0, t1 = bestT, lnx = 0, lnz = 0, ok = true;
            if (Math.abs(ldx) < 1e-9) { if (Math.abs(lox) > s.hx) ok = false; }
            else {
              let ta = (-s.hx - lox) / ldx, tb = (s.hx - lox) / ldx, sgn = -1;
              if (ta > tb) { const q = ta; ta = tb; tb = q; sgn = 1; }
              if (ta > t0) { t0 = ta; lnx = sgn; lnz = 0; }
              if (tb < t1) t1 = tb;
            }
            if (ok) {
              if (Math.abs(ldz) < 1e-9) { if (Math.abs(loz) > s.hz) ok = false; }
              else {
                let ta = (-s.hz - loz) / ldz, tb = (s.hz - loz) / ldz, sgn = -1;
                if (ta > tb) { const q = ta; ta = tb; tb = q; sgn = 1; }
                if (ta > t0) { t0 = ta; lnx = 0; lnz = sgn; }
                if (tb < t1) t1 = tb;
              }
            }
            if (!ok || t0 > t1 || t0 <= 0) continue;
            tHit = t0;
            nx = lnx * s.cos - lnz * s.sin; nz = lnx * s.sin + lnz * s.cos;
          }
          if (tHit < 0 || tHit >= bestT) continue;
          const hy = oy + dy * tHit;
          if (hy < s.y0 || hy > s.y1) continue;
          bestT = tHit;
          best = best || {};
          best.dist = tHit; best.x = ox + dx * tHit; best.y = hy; best.z = oz + dz * tHit;
          best.nx = nx; best.nz = nz; best.shape = s;
        }
      }
    }
    return best;
  }

  return { addBox, addCircle, remove, query, resolveCircle, blocked, raycast, get count() { return shapes.size; }, shapes };
}

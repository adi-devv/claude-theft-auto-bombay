// Raster fields of the city: signed distance to roads and corridors, occupancy, building
// heights. Everything that has to know "is this spot free?" asks here.
export const RECT = { x0: -900, z0: -1140, x1: 600, z1: 960 };
export const CELL = 1.5;
export const NX = Math.round((RECT.x1 - RECT.x0) / CELL) + 1, NZ = Math.round((RECT.z1 - RECT.z0) / CELL) + 1;

// The rail cutting has planted banks, not walls: how far they lean back for a track at height y.
export const bank = (y) => (y > -0.02 ? 0 : Math.min(8, -y * 1.5));

export function createField(G) {
  const { roadnet, map } = G.world;
  const road = new Float32Array(NX * NZ).fill(50); // < 0 on carriageway
  const outer = new Float32Array(NX * NZ).fill(50); // < 0 inside kerb-to-building-line corridor
  const seg = new Int32Array(NX * NZ).fill(-1); // nearest road index × 1024 + segment
  const i2 = (i, j) => j * NX + i;

  // Land that may be built on, rasterised once: no zone, no railway, no sea.
  const buildable = new Uint8Array(NX * NZ), land = new Uint8Array(NX * NZ);
  {
    const c = document.createElement('canvas'); c.width = NX; c.height = NZ;
    const x = c.getContext('2d', { willReadFrequently: true }), P = (p) => { x.beginPath(); p.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo']((a - RECT.x0) / CELL + 0.5, (b - RECT.z0) / CELL + 0.5)); };
    x.fillStyle = '#000'; x.fillRect(0, 0, NX, NZ); x.fillStyle = '#fff'; P(map.LAND); x.closePath(); x.fill();
    let d = x.getImageData(0, 0, NX, NZ).data; for (let i = 0; i < land.length; i++) land[i] = d[i * 4] > 127 ? 1 : 0;
    x.fillStyle = x.strokeStyle = '#000';
    for (const z of map.ZONES) { if (z.poly) { P(z.poly); x.closePath(); } else { x.beginPath(); x.arc((z.circle.x - RECT.x0) / CELL + 0.5, (z.circle.z - RECT.z0) / CELL + 0.5, z.circle.r / CELL, 0, 7); } x.fill(); }
    x.lineJoin = 'round'; for (const r of map.RAIL) { P(r.pts); x.lineWidth = (r.tracks * r.gauge + 6) / CELL; x.stroke(); for (let k = 0; k + 1 < r.pts.length; k++) { const y = Math.min(r.pts[k][2], r.pts[k + 1][2]); if (y > -0.02) continue; P([r.pts[k], r.pts[k + 1]]); x.lineWidth = (r.tracks * r.gauge + 6 + 2 * bank(y)) / CELL; x.stroke(); } }
    d = x.getImageData(0, 0, NX, NZ).data; for (let i = 0; i < land.length; i++) buildable[i] = d[i * 4] > 127 ? 1 : 0;
  }
  const cellAt = (x, z) => { const i = Math.round((x - RECT.x0) / CELL), j = Math.round((z - RECT.z0) / CELL); return i < 0 || j < 0 || i >= NX || j >= NZ ? -1 : j * NX + i; };
  const isLand = (x, z) => { const n = cellAt(x, z); return n >= 0 && land[n] === 1; };

  const stamp = (cx0, cz0, cx1, cz1, fn) => {
    const a = Math.max(0, Math.floor((cx0 - RECT.x0) / CELL)), b = Math.min(NX - 1, Math.ceil((cx1 - RECT.x0) / CELL));
    const c = Math.max(0, Math.floor((cz0 - RECT.z0) / CELL)), d = Math.min(NZ - 1, Math.ceil((cz1 - RECT.z0) / CELL));
    for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) fn(RECT.x0 + i * CELL, RECT.z0 + j * CELL, i2(i, j));
  };
  for (const r of roadnet.roads) {
    const fm = Math.max(r.footL, r.footR), R = r.half + fm + 9;
    for (let k = 0; k < r.pts.length - 1; k++) {
      const p = r.pts[k], q = r.pts[k + 1], dx = q.x - p.x, dz = q.z - p.z, l2 = dx * dx + dz * dz || 1, l = Math.sqrt(l2);
      stamp(Math.min(p.x, q.x) - R, Math.min(p.z, q.z) - R, Math.max(p.x, q.x) + R, Math.max(p.z, q.z) + R, (x, z, n) => {
        const t = Math.max(0, Math.min(1, ((x - p.x) * dx + (z - p.z) * dz) / l2));
        const d = Math.hypot(x - p.x - dx * t, z - p.z - dz * t);
        const side = ((x - p.x) * -dz + (z - p.z) * dx) / l; // + = right of A→B
        const a = d - r.half, b = a - (side < 0 ? r.footL : r.footR);
        if (a < road[n]) { road[n] = a; seg[n] = r.index * 1024 + k; }
        if (b < outer[n]) outer[n] = b;
      });
    }
  }
  for (const nd of roadnet.nodes.values()) {
    const R = nd.radius + 14;
    stamp(nd.x - R, nd.z - R, nd.x + R, nd.z + R, (x, z, n) => {
      const d = Math.hypot(x - nd.x, z - nd.z) - nd.radius;
      if (d < road[n]) road[n] = d;
      if (d - 3.5 < outer[n]) outer[n] = d - 3.5;
    });
  }

  // Roundabout islands are raised ground, not road; the bay side of a promenade is never road.
  for (const nd of roadnet.nodes.values()) {
    if (nd.kind !== 'roundabout') continue;
    const garden = nd.id === 'horniman' ? 2.2 : 0;
    stamp(nd.x - nd.radius, nd.z - nd.radius, nd.x + nd.radius, nd.z + nd.radius, (x, z, n) => {
      const d = Math.hypot(x - nd.x, z - nd.z);
      if (d >= nd.radius) return;
      road[n] = Math.max(d - nd.radius, nd.island - d);
      outer[n] = garden ? nd.island - garden - d : -5;
    });
  }
  {
    const seaD = new Map();
    for (const r of roadnet.roads) {
      if (r.seaSide !== 'left') continue;
      for (let k = 0; k < r.pts.length - 1; k++) {
        const p = r.pts[k], q = r.pts[k + 1], dx = q.x - p.x, dz = q.z - p.z, l2 = dx * dx + dz * dz || 1, l = Math.sqrt(l2), R = r.half + r.footL + 14;
        stamp(Math.min(p.x, q.x) - R, Math.min(p.z, q.z) - R, Math.max(p.x, q.x) + R, Math.max(p.z, q.z) + R, (x, z, n) => {
          const t = Math.max(0, Math.min(1, ((x - p.x) * dx + (z - p.z) * dz) / l2)), d = Math.hypot(x - p.x - dx * t, z - p.z - dz * t), old = seaD.get(n);
          if (!old || d < old[0]) seaD.set(n, [d, (x - p.x) * -dz + (z - p.z) * dx < 0, r.half, r.footL]);
        });
      }
    }
    const rb = roadnet.nodes.get('md_chowpatty');
    for (const [n, [d, left, half, foot]] of seaD) {
      if (!left || d < half) continue;
      const x = RECT.x0 + (n % NX) * CELL, z = RECT.z0 + Math.floor(n / NX) * CELL;
      if (Math.hypot(x - rb.x, z - rb.z) < rb.radius + 5) continue;
      road[n] = Math.max(road[n], d - half); outer[n] = d - half - foot;
    }
  }

  const sampleArr = (arr, x, z) => {
    const fx = Math.max(0, Math.min(NX - 1.001, (x - RECT.x0) / CELL)), fz = Math.max(0, Math.min(NZ - 1.001, (z - RECT.z0) / CELL));
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, n = j * NX + i;
    return (arr[n] * (1 - u) + arr[n + 1] * u) * (1 - v) + (arr[n + NX] * (1 - u) + arr[n + NX + 1] * u) * v;
  };

  // Rail corridors: distance to the centreline and track height there.
  const rails = map.RAIL.map((r) => ({ ...r, half: (r.tracks * r.gauge) / 2 + 1.6 }));
  function railAt(x, z) {
    let best = null, bd = 1e9;
    for (const r of rails) for (let k = 0; k < r.pts.length - 1; k++) {
      const [ax, az, ay] = r.pts[k], [bx, bz, by] = r.pts[k + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
      const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
      if (d < bd) { bd = d; const y = ay + (by - ay) * t; best = { rail: r, d, y, half: r.half + bank(y) }; }
    }
    return best;
  }

  // Oriented footprints already taken, in a coarse hash.
  const taken = new Map(), H = 24;
  const hk = (a, b) => a * 4096 + b;
  const cells = (o, fn) => { const r = Math.hypot(o.hx, o.hz); for (let a = Math.floor((o.x - r) / H); a <= Math.floor((o.x + r) / H); a++) for (let b = Math.floor((o.z - r) / H); b <= Math.floor((o.z + r) / H); b++) fn(hk(a + 100, b + 100)); };
  const mk = (x, z, hx, hz, heading) => ({ x, z, hx, hz, c: Math.cos(heading), s: Math.sin(heading) });
  const sat = (A, B, tol) => {
    const dx = B.x - A.x, dz = B.z - A.z;
    for (const [o, p] of [[A, B], [B, A]]) {
      for (const [ux, uz, h] of [[o.c, o.s, o.hx], [-o.s, o.c, o.hz]]) {
        const d = Math.abs(dx * ux + dz * uz), r = p.hx * Math.abs(p.c * ux + p.s * uz) + p.hz * Math.abs(-p.s * ux + p.c * uz);
        if (d >= h + r - tol) return false;
      }
    }
    return true;
  };
  const claim = (x, z, hx, hz, heading, ref) => { const o = mk(x, z, hx, hz, heading); o.ref = ref; cells(o, (k) => { let c = taken.get(k); if (!c) taken.set(k, (c = [])); c.push(o); }); return o; };
  const overlaps = (x, z, hx, hz, heading, tol = 0) => {
    const o = mk(x, z, hx, hz, heading); let hit = false;
    cells(o, (k) => { if (hit) return; const c = taken.get(k); if (c) for (const t of c) if (sat(o, t, tol)) { hit = true; return; } });
    return hit;
  };

  // Open ground kept free of ordinary buildings: forecourts and long views of landmarks.
  const keep = [];
  const keepOpen = (x, z, tx, tz, r, spread, len) => { const l = Math.hypot(tx - x, tz - z) || 1; keep.push({ x, z, fx: (tx - x) / l, fz: (tz - z) / l, r, spread, len: len ?? l }); };
  const inKeep = (x, z, tight = 1) => keep.some((k) => { const dx = x - k.x, dz = z - k.z, f = dx * k.fx + dz * k.fz; return f > -k.r && f < k.len && Math.abs(dx * -k.fz + dz * k.fx) < (k.r + Math.max(0, f) * k.spread) * tight; });

  // Can a building stand here? Samples the footprint edge and interior.
  function freeForBuilding(x, z, hx, hz, heading, clear = 0, noZones = true) {
    const c = Math.cos(heading), s = Math.sin(heading), nx = Math.max(2, Math.ceil((hx * 2) / 4)), nz = Math.max(2, Math.ceil((hz * 2) / 4));
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
      const lx = -hx + (2 * hx * i) / nx, lz = -hz + (2 * hz * j) / nz, wx = x + lx * c - lz * s, wz = z + lx * s + lz * c;
      if (sampleArr(outer, wx, wz) < clear) return false;
      const n = cellAt(wx, wz); if (n < 0 || !(noZones ? buildable : land)[n]) return false;
      for (const k of keep) { const dx = wx - k.x, dz = wz - k.z, f = dx * k.fx + dz * k.fz; if (f > -k.r && f < k.len && Math.abs(dx * -k.fz + dz * k.fx) < k.r + Math.max(0, f) * k.spread) return false; }
    }
    return true;
  }

  return {
    road, outer, i2, roadDist: (x, z) => sampleArr(road, x, z), outerDist: (x, z) => sampleArr(outer, x, z),
    keepOpen, inKeep, seg, land, buildable, isLand, cellAt, railAt, rails, claim, overlaps, freeForBuilding, footprints: taken,
  };
}

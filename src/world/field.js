// Raster fields of the city: signed distance to roads and corridors, occupancy, building
// heights. Everything that has to know "is this spot free?" asks here.
export const RECT = { x0: -1350, z0: -1140, x1: 600, z1: 960 };
export const CELL = 1.5;
export const NX = Math.round((RECT.x1 - RECT.x0) / CELL) + 1, NZ = Math.round((RECT.z1 - RECT.z0) / CELL) + 1;

// The rail cutting has planted banks, not walls: how far they lean back for a track at height y.
export const bank = (y) => (y > -0.02 ? 0 : Math.min(8, -y * 1.5));

export function createField(G) {
  const { roadnet, map } = G.world;
  // Same answer as map.zoneAt, with the zones' bounding boxes asked first.
  const zb = map.ZONES.map((z) => { const q = z.poly, c = z.circle; return q ? [z, Math.min(...q.map((p) => p[0])), Math.max(...q.map((p) => p[0])), Math.min(...q.map((p) => p[1])), Math.max(...q.map((p) => p[1]))] : [z, c.x - c.r, c.x + c.r, c.z - c.r, c.z + c.r]; });
  const zoneAt = (x, z) => { for (let i = 0; i < zb.length; i++) { const b = zb[i]; if (x < b[1] || x > b[2] || z < b[3] || z > b[4]) continue; const q = b[0]; if (q.circle ? (x - q.circle.x) ** 2 + (z - q.circle.z) ** 2 <= q.circle.r * q.circle.r : map.pointInPoly(x, z, q.poly)) return q; } return null; };
  const road = new Float32Array(NX * NZ).fill(50); // < 0 on carriageway
  const outer = new Float32Array(NX * NZ).fill(50); // < 0 inside kerb-to-building-line corridor
  const seg = new Int32Array(NX * NZ).fill(-1); // nearest road index × 1024 + segment
  const i2 = (i, j) => j * NX + i, nodeOf = new Uint8Array(NX * NZ); // 1 = a junction may be within 3 m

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
    for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) fn(RECT.x0 + i * CELL, RECT.z0 + j * CELL, j * NX + i);
  };
  for (const r of roadnet.roads) {
    const fm = Math.max(r.footL, r.footR), R = r.half + fm + 9;
    for (let k = 0, e = 0; k < r.pts.length - 1; k = e) {
      // A straight run of samples is stamped as one segment.
      const p = r.pts[k]; for (e = k + 1; e + 1 < r.pts.length && e - k < 6; e++) { const a = r.pts[k + 1], b = r.pts[e + 1], ux = a.x - p.x, uz = a.z - p.z; if (Math.abs((b.x - p.x) * uz - (b.z - p.z) * ux) > 0.02 * Math.sqrt(ux * ux + uz * uz)) break; }
      const q = r.pts[e], dx = q.x - p.x, dz = q.z - p.z, l2 = dx * dx + dz * dz || 1, l = Math.sqrt(l2);
      stamp(Math.min(p.x, q.x) - R, Math.min(p.z, q.z) - R, Math.max(p.x, q.x) + R, Math.max(p.z, q.z) + R, (x, z, n) => {
        let t = ((x - p.x) * dx + (z - p.z) * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
        const ex = x - p.x - dx * t, ez = z - p.z - dz * t, d = Math.sqrt(ex * ex + ez * ez);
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
      const d = Math.sqrt((x - nd.x) ** 2 + (z - nd.z) ** 2) - nd.radius; if (d < 6) nodeOf[n] = 1;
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
          const t = Math.max(0, Math.min(1, ((x - p.x) * dx + (z - p.z) * dz) / l2)), ex = x - p.x - dx * t, ez = z - p.z - dz * t, d = Math.sqrt(ex * ex + ez * ez), old = seaD.get(n);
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
  const railSeg = rails.flatMap((r) => { let acc = 0; return r.pts.slice(1).map((q, k) => { const p = r.pts[k], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), g = { r, ax: p[0], az: p[1], ay: p[2], dx, dz, dy: q[2] - p[2], l2: dx * dx + dz * dz, l, acc }; acc += l; return g; }); });
  function railAt(x, z) {
    let best = null, bd = 1e18, bt = 0;
    for (let i = 0; i < railSeg.length; i++) {
      const s = railSeg[i]; let t = ((x - s.ax) * s.dx + (z - s.az) * s.dz) / s.l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = x - s.ax - s.dx * t, ez = z - s.az - s.dz * t, d = ex * ex + ez * ez; if (d < bd) { bd = d; best = s; bt = t; }
    }
    if (!best) return null; const y = best.ay + best.dy * bt; return { rail: best.r, d: Math.sqrt(bd), y, half: best.r.half + bank(y), s: best.acc + best.l * bt, side: (z - best.az) * best.dx - (x - best.ax) * best.dz < 0 ? -1 : 1 };
  }

  // Nearest road segment at any distance: rings of 40 m cells outwards. Ties go to the segment
  // roadnet.nearest() would have met first, so both give the same answer.
  const RC = 40, rcell = new Map(), rk = (a, b) => (a + 500) * 1000 + b + 500;
  {
    const S = []; for (const r of roadnet.roads) for (let k = 0; k < r.pts.length - 1; k++) { const p = r.pts[k], q = r.pts[k + 1]; S.push({ r, p, q, dx: q.x - p.x, dz: q.z - p.z, a0: Math.floor(Math.min(p.x, q.x) / RC), a1: Math.floor(Math.max(p.x, q.x) / RC), b0: Math.floor(Math.min(p.z, q.z) / RC), b1: Math.floor(Math.max(p.z, q.z) / RC) }); }
    S.map((s, i) => [s, i]).sort((u, v) => u[0].a0 - v[0].a0 || u[0].b0 - v[0].b0 || u[1] - v[1]).forEach(([s], i) => { s.rank = i; s.l2 = s.dx * s.dx + s.dz * s.dz || 1; for (let a = s.a0; a <= s.a1; a++) for (let b = s.b0; b <= s.b1; b++) { const k = rk(a, b); let c = rcell.get(k); if (!c) rcell.set(k, (c = [])); c.push(s); } });
  }
  function roadAt(x, z, max = 260) { // { road, s, side } or null
    const a = Math.floor(x / RC), b = Math.floor(z / RC), edge = Math.min(x - a * RC, (a + 1) * RC - x, z - b * RC, (b + 1) * RC - z); let bd = max * max, best = null, bt = 0;
    for (let n = 0; n <= 7; n++) {
      if (n && ((n - 1) * RC + edge) ** 2 > bd) break;
      for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j += i === -n || i === n ? 1 : 2 * n || 1) {
        const c = rcell.get(rk(a + i, b + j)); if (!c) continue;
        for (let k = 0; k < c.length; k++) { const s = c[k]; let t = ((x - s.p.x) * s.dx + (z - s.p.z) * s.dz) / s.l2; t = t < 0 ? 0 : t > 1 ? 1 : t; const px = s.p.x + s.dx * t, pz = s.p.z + s.dz * t, d = (x - px) * (x - px) + (z - pz) * (z - pz); if (d < bd || (best && d === bd && s.rank < best.rank)) { bd = d; best = s; bt = t; } }
      }
    }
    return best && { road: best.r, s: best.p.s + (best.q.s - best.p.s) * bt, side: ((x - best.p.x) * -best.dz + (z - best.p.z) * best.dx) / Math.sqrt(best.l2) };
  }

  // Oriented footprints already taken, in a coarse hash.
  const taken = new Map(), H = 24;
  const hk = (a, b) => a * 4096 + b;
  const cells = (o, fn) => { const r = Math.hypot(o.hx, o.hz); for (let a = Math.floor((o.x - r) / H); a <= Math.floor((o.x + r) / H); a++) for (let b = Math.floor((o.z - r) / H); b <= Math.floor((o.z + r) / H); b++) fn(hk(a + 100, b + 100)); };
  const mk = (x, z, hx, hz, heading) => ({ x, z, hx, hz, c: Math.cos(heading), s: Math.sin(heading), r: Math.sqrt(hx * hx + hz * hz) });
  const sat = (A, B, tol) => {
    const dx = B.x - A.x, dz = B.z - A.z;
    const cc = Math.abs(A.c * B.c + A.s * B.s), sc = Math.abs(A.c * B.s - A.s * B.c);
    return Math.abs(dx * A.c + dz * A.s) < A.hx + B.hx * cc + B.hz * sc - tol && Math.abs(dz * A.c - dx * A.s) < A.hz + B.hx * sc + B.hz * cc - tol
      && Math.abs(dx * B.c + dz * B.s) < B.hx + A.hx * cc + A.hz * sc - tol && Math.abs(dz * B.c - dx * B.s) < B.hz + A.hx * sc + A.hz * cc - tol;
  };
  const claim = (x, z, hx, hz, heading, ref) => { const o = mk(x, z, hx, hz, heading); o.ref = ref; cells(o, (k) => { let c = taken.get(k); if (!c) taken.set(k, (c = [])); c.push(o); }); return o; };
  const overlaps = (x, z, hx, hz, heading, tol = 0) => {
    const o = mk(x, z, hx, hz, heading), r = o.r, a1 = Math.floor((x + r) / H), b1 = Math.floor((z + r) / H);
    for (let a = Math.floor((x - r) / H); a <= a1; a++) for (let b = Math.floor((z - r) / H); b <= b1; b++) {
      const c = taken.get(hk(a + 100, b + 100)); if (!c) continue;
      for (let i = 0; i < c.length; i++) { const t = c[i], dx = t.x - x, dz = t.z - z, q = r + t.r + Math.abs(tol) * 2; if (dx * dx + dz * dz < q * q && sat(o, t, tol)) return true; }
    }
    return false;
  };

  // Open ground kept free of ordinary buildings: forecourts and long views of landmarks.
  const keep = [];
  const keepOpen = (x, z, tx, tz, r, spread, len) => { const l = Math.hypot(tx - x, tz - z) || 1; const k = { x, z, fx: (tx - x) / l, fz: (tz - z) / l, r, spread, len: len ?? l }, w = r + k.len * spread; keep.push(k);
    k.x0 = Math.min(x - r * k.fx, x + k.len * k.fx) - w; k.x1 = Math.max(x - r * k.fx, x + k.len * k.fx) + w; k.z0 = Math.min(z - r * k.fz, z + k.len * k.fz) - w; k.z1 = Math.max(z - r * k.fz, z + k.len * k.fz) + w; }; // nothing outside this box is ever in it (tight <= 1)
  const inKeep = (x, z, tight = 1) => { for (let i = 0; i < keep.length; i++) { const k = keep[i]; if (x < k.x0 || x > k.x1 || z < k.z0 || z > k.z1) continue; const dx = x - k.x, dz = z - k.z, f = dx * k.fx + dz * k.fz; if (f > -k.r && f < k.len && Math.abs(dx * -k.fz + dz * k.fx) < (k.r + Math.max(0, f) * k.spread) * tight) return true; } return false; };

  // Can a building stand here? Samples the footprint edge and interior.
  function freeForBuilding(x, z, hx, hz, heading, clear = 0, noZones = true) {
    const c = Math.cos(heading), s = Math.sin(heading), nx = Math.max(2, Math.ceil((hx * 2) / 4)), nz = Math.max(2, Math.ceil((hz * 2) / 4));
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
      const lx = -hx + (2 * hx * i) / nx, lz = -hz + (2 * hz * j) / nz, wx = x + lx * c - lz * s, wz = z + lx * s + lz * c;
      if (sampleArr(outer, wx, wz) < clear) return false;
      const n = cellAt(wx, wz); if (n < 0 || !(noZones ? buildable : land)[n]) return false;
      if (inKeep(wx, wz)) return false;
    }
    return true;
  }

  return {
    road, outer, i2, roadDist: (x, z) => sampleArr(road, x, z), outerDist: (x, z) => sampleArr(outer, x, z),
    keepOpen, inKeep, seg, land, buildable, isLand, cellAt, railAt, roadAt, zoneAt, nodeOf, rails, claim, overlaps, freeForBuilding, footprints: taken,
  };
}

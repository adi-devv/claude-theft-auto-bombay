// Road network derived from mapdata: smoothed centrelines, lanes, junction areas, routing,
// signals. The single source of truth for where roads and lanes are. Owner: core.
// Pure maths, no three.js — runs in Node for harness/check-map.mjs.
import * as MAP from './mapdata.js';

export const LANE_W = 3.3;
export const KERB_H = 0.15;
const WIDE_1 = 3.75; // a road with one lane each way: 7.5 m kerb to kerb, taken from its footpaths
export const RING_W = 7.5; // roundabout circulating carriageway width
const KIND = {
  avenue: { speed: 60, median: 1.2, footpath: 4.5 },
  street: { speed: 45, median: 0, footpath: 3.5 },
  lane: { speed: 30, median: 0, footpath: 2.5 },
};
const SEG = 6; // target centreline sample spacing, metres
const CELL = 40;
const TAU = Math.PI * 2;

export const wrapAngle = (a) => {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
};
const lerpAngle = (a, b, t) => a + wrapAngle(b - a) * t;
export const headingOf = (dx, dz) => Math.atan2(dx, -dz);

function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

export function buildRoadnet(map = MAP) {
  const nodes = new Map();
  for (const [id, n] of Object.entries(map.NODES)) {
    nodes.set(id, { id, x: n.x, z: n.z, kind: n.kind, r: n.r || 0, name: n.name || null, links: [], radius: 0, island: 0, phases: [], phaseOffset: 0 });
  }

  const roads = [];
  const byId = new Map();
  for (const def of map.ROADS) {
    const A = nodes.get(def.a), B = nodes.get(def.b);
    if (!A || !B) throw new Error(`road ${def.id}: unknown node ${!A ? def.a : def.b}`);
    const k = KIND[def.kind] || KIND.street;
    const raw = [[A.x, A.z], ...(def.via || []), [B.x, B.z]];
    const pts = [];
    for (let i = 0; i < raw.length - 1; i++) {
      const p0 = raw[Math.max(0, i - 1)], p1 = raw[i], p2 = raw[i + 1], p3 = raw[Math.min(raw.length - 1, i + 2)];
      const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / SEG));
      for (let j = 0; j < n; j++) {
        const t = j / n;
        pts.push({ x: catmull(p0[0], p1[0], p2[0], p3[0], t), z: catmull(p0[1], p1[1], p2[1], p3[1], t), s: 0, heading: 0 });
      }
    }
    pts.push({ x: B.x, z: B.z, s: 0, heading: 0 });
    for (let i = 1; i < pts.length; i++) pts[i].s = pts[i - 1].s + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[Math.max(0, i - 1)], q = pts[Math.min(pts.length - 1, i + 1)];
      pts[i].heading = headingOf(q.x - p.x, q.z - p.z);
    }
    const median = def.median ?? k.median, laneW = def.laneW ?? (def.lanes === 1 ? WIDE_1 : LANE_W), trim = def.lanes === 1 && !def.laneW ? WIDE_1 - LANE_W : 0;
    const road = {
      id: def.id, name: def.name, a: def.a, b: def.b, kind: def.kind, lanes: def.lanes, oneway: false,
      speed: (def.speed ?? k.speed) / 3.6, speedKmh: def.speed ?? k.speed,
      median, laneW, half: def.lanes * laneW + median / 2, width: 0, footpath: (def.footpath ?? k.footpath) - trim, footL: 0, footR: 0,
      arcade: !!def.arcade, seaSide: def.seaSide || null, bridge: def.bridge || null,
      pts, length: pts[pts.length - 1].s, sA: 0, sB: 0, index: roads.length,
    };
    road.width = road.half * 2;
    // Footpath widths per side (L = left of A→B). A sea-side promenade is wider.
    road.footL = road.seaSide === 'left' && def.promenade ? def.promenade - trim : road.footpath;
    road.footR = road.seaSide === 'right' && def.promenade ? def.promenade : road.footpath;
    roads.push(road);
    byId.set(road.id, road);
    A.links.push({ road, end: 'a' });
    B.links.push({ road, end: 'b' });
  }

  // Heading pointing away from the node along a linked road.
  const armHeading = (node, link) => {
    const p = link.road.pts;
    return link.end === 'a' ? p[0].heading : wrapAngle(p[p.length - 1].heading + Math.PI);
  };

  for (const node of nodes.values()) {
    node.links.sort((l1, l2) => armHeading(node, l1) - armHeading(node, l2));
    const maxHalf = Math.max(0, ...node.links.map((l) => l.road.half));
    if (node.kind === 'roundabout') {
      node.radius = node.r;
      node.island = Math.max(2, node.r - RING_W);
    } else {
      let minGap = Math.PI;
      const hs = node.links.map((l) => armHeading(node, l));
      for (let i = 0; i < hs.length; i++) {
        const gap = Math.abs(wrapAngle(hs[(i + 1) % hs.length] - hs[i]));
        if (hs.length > 1 && gap > 0.05) minGap = Math.min(minGap, gap);
      }
      const r = maxHalf / Math.tan(Math.max(0.3, minGap / 2));
      node.radius = Math.min(Math.max(r, maxHalf + 4.5), maxHalf * 2.2 + 6);
    }
    // Signal phases: opposing arms share a green.
    const n = node.links.length;
    const ids = node.links.map((l) => l.road.id);
    if (n <= 2) node.phases = [ids];
    else if (n === 3) {
      const hs = node.links.map((l) => armHeading(node, l));
      let best = [0, 1], bestGap = 0;
      for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
        const g = Math.abs(wrapAngle(hs[i] - hs[j]));
        if (g > bestGap) { bestGap = g; best = [i, j]; }
      }
      const third = [0, 1, 2].find((i) => !best.includes(i));
      node.phases = [[ids[best[0]], ids[best[1]]], [ids[third]]];
    } else if (n === 4) node.phases = [[ids[0], ids[2]], [ids[1], ids[3]]];
    else node.phases = ids.map((id) => [id]);
    let h = 0;
    for (const c of node.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    node.phaseOffset = h % 36;
  }

  for (const road of roads) {
    road.sA = Math.min(nodes.get(road.a).radius, road.length * 0.45);
    road.sB = road.length - Math.min(nodes.get(road.b).radius, road.length * 0.45);
  }

  // Spatial hash of centreline segments.
  const grid = new Map();
  const key = (cx, cz) => cx * 73856093 ^ cz * 19349663;
  for (const road of roads) {
    for (let i = 0; i < road.pts.length - 1; i++) {
      const p = road.pts[i], q = road.pts[i + 1];
      const x0 = Math.floor(Math.min(p.x, q.x) / CELL), x1 = Math.floor(Math.max(p.x, q.x) / CELL);
      const z0 = Math.floor(Math.min(p.z, q.z) / CELL), z1 = Math.floor(Math.max(p.z, q.z) / CELL);
      for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
        const k = key(cx, cz);
        let cell = grid.get(k);
        if (!cell) grid.set(k, (cell = []));
        cell.push(road, i);
      }
    }
  }

  function sample(road, s, out = {}) {
    const pts = road.pts;
    s = Math.min(Math.max(s, 0), road.length);
    let lo = 0, hi = pts.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (pts[mid].s <= s) lo = mid; else hi = mid;
    }
    const p = pts[lo], q = pts[hi];
    const t = q.s > p.s ? (s - p.s) / (q.s - p.s) : 0;
    out.x = p.x + (q.x - p.x) * t;
    out.z = p.z + (q.z - p.z) * t;
    out.heading = lerpAngle(p.heading, q.heading, t);
    return out;
  }

  // Signed lateral offset from the centreline; + is right of A→B. Lane 0 is kerbside.
  function laneOffset(road, dir, lane) {
    const off = road.median / 2 + (road.lanes - 0.5 - lane) * road.laneW;
    return dir > 0 ? -off : off;
  }

  function offsetPoint(road, s, off, out = {}) {
    sample(road, s, out);
    out.x += Math.cos(out.heading) * off;
    out.z += Math.sin(out.heading) * off;
    return out;
  }

  function lane(road, dir, laneIdx, s, out = {}) {
    offsetPoint(road, s, laneOffset(road, dir, laneIdx), out);
    if (dir < 0) out.heading = wrapAngle(out.heading + Math.PI);
    return out;
  }

  // Polyline at a lateral offset between two stations — for meshes, kerbs, lamp rows.
  function offsetLine(road, off, from = road.sA, to = road.sB, step = SEG) {
    const out = [];
    const n = Math.max(1, Math.ceil((to - from) / step));
    for (let i = 0; i <= n; i++) {
      const s = from + ((to - from) * i) / n;
      const p = offsetPoint(road, s, off);
      p.s = s;
      out.push(p);
    }
    return out;
  }

  function nearest(x, z, maxDist = 60) {
    let best = null, bestD = maxDist * maxDist;
    const r = Math.ceil(maxDist / CELL);
    const cx0 = Math.floor(x / CELL), cz0 = Math.floor(z / CELL);
    for (let cx = cx0 - r; cx <= cx0 + r; cx++) for (let cz = cz0 - r; cz <= cz0 + r; cz++) {
      const cell = grid.get(key(cx, cz));
      if (!cell) continue;
      for (let i = 0; i < cell.length; i += 2) {
        const road = cell[i], p = road.pts[cell[i + 1]], q = road.pts[cell[i + 1] + 1];
        const dx = q.x - p.x, dz = q.z - p.z;
        const len2 = dx * dx + dz * dz || 1;
        let t = ((x - p.x) * dx + (z - p.z) * dz) / len2;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const px = p.x + dx * t, pz = p.z + dz * t;
        const d2 = (x - px) * (x - px) + (z - pz) * (z - pz);
        if (d2 < bestD) {
          bestD = d2;
          const h = headingOf(dx, dz);
          best = best || {};
          best.road = road; best.s = p.s + (q.s - p.s) * t; best.x = px; best.z = pz;
          best.side = (x - px) * Math.cos(h) + (z - pz) * Math.sin(h);
          best.heading = h;
        }
      }
    }
    if (best) best.dist = Math.sqrt(bestD);
    return best;
  }

  function nodeAt(x, z, pad = 0) {
    for (const n of nodes.values()) {
      const dx = x - n.x, dz = z - n.z, r = n.radius + pad;
      if (dx * dx + dz * dz <= r * r) return n;
    }
    return null;
  }

  // What surface() has to look at from anywhere inside one 8 m square, found the first time it is
  // asked there: the junctions within reach, and the segments that can be the nearest one. Same
  // answers as nodeAt() and nearest(x, z, 24), at a fraction of the cost: every wheel asks.
  const SQ = 8, RHO = SQ * Math.SQRT1_2 + 0.01, squares = new Map();
  function square(i, j) {
    const x = (i + 0.5) * SQ, z = (j + 0.5) * SQ, near = [], all = [], segs = []; let m = 24;
    for (const n of nodes.values()) if (Math.hypot(x - n.x, z - n.z) <= n.radius + 3.5 + RHO) near.push(n);
    const r = Math.ceil((24 + RHO) / CELL), cx0 = Math.floor(x / CELL), cz0 = Math.floor(z / CELL);
    for (let cx = cx0 - r; cx <= cx0 + r; cx++) for (let cz = cz0 - r; cz <= cz0 + r; cz++) {
      const cell = grid.get(key(cx, cz)); if (!cell) continue;
      for (let k = 0; k < cell.length; k += 2) {
        const road = cell[k], p = road.pts[cell[k + 1]], q = road.pts[cell[k + 1] + 1], dx = q.x - p.x, dz = q.z - p.z;
        let t = ((x - p.x) * dx + (z - p.z) * dz) / (dx * dx + dz * dz || 1); t = t < 0 ? 0 : t > 1 ? 1 : t;
        const d = Math.hypot(x - p.x - dx * t, z - p.z - dz * t); all.push(d, road, p, q); if (d < m) m = d;
      }
    }
    const reach = Math.min(24, m + RHO) + RHO;
    for (let k = 0; k < all.length; k += 4) if (all[k] <= reach && !segs.some((s) => s.p === all[k + 2] && s.q === all[k + 3])) { const road = all[k + 1], p = all[k + 2], q = all[k + 3], dx = q.x - p.x, dz = q.z - p.z, h = headingOf(dx, dz); segs.push({ road, p, q, dx, dz, len2: dx * dx + dz * dz || 1, c: Math.cos(h), s: Math.sin(h) }); }
    return { near, segs };
  }

  // 'road' | 'footpath' | 'plaza' (roundabout island) | null
  function surface(x, z) {
    const i = Math.floor(x / SQ), j = Math.floor(z / SQ), k = (i + 4096) * 8192 + j + 4096;
    let sq = squares.get(k); if (!sq) squares.set(k, (sq = square(i, j)));
    for (const n of sq.near) {
      const dx = x - n.x, dz = z - n.z;
      if (dx * dx + dz * dz <= n.radius * n.radius) return n.kind === 'roundabout' && Math.hypot(dx, dz) < n.island ? 'plaza' : 'road';
    }
    let best = null, bestD = 576, side = 0;
    for (const g of sq.segs) {
      let t = ((x - g.p.x) * g.dx + (z - g.p.z) * g.dz) / g.len2; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = x - g.p.x - g.dx * t, ez = z - g.p.z - g.dz * t, d2 = ex * ex + ez * ez;
      if (d2 < bestD) { bestD = d2; best = g.road; side = ex * g.c + ez * g.s; }
    }
    if (best) {
      const lat = Math.abs(side);
      if (lat <= best.half) return 'road';
      if (lat <= best.half + (side < 0 ? best.footL : best.footR)) return 'footpath';
    }
    for (const n of sq.near) { const dx = x - n.x, dz = z - n.z, r = n.radius + 3.5; if (dx * dx + dz * dz <= r * r) return 'footpath'; }
    return null;
  }
  // The long way round, kept for checking the one above.
  function surfaceSlow(x, z) {
    const n = nodeAt(x, z);
    if (n) {
      if (n.kind === 'roundabout') {
        const d = Math.hypot(x - n.x, z - n.z);
        if (d < n.island) return 'plaza';
      }
      return 'road';
    }
    const hit = nearest(x, z, 24);
    if (hit) {
      const lat = Math.abs(hit.side);
      if (lat <= hit.road.half) return 'road';
      if (lat <= hit.road.half + (hit.side < 0 ? hit.road.footL : hit.road.footR)) return 'footpath';
    }
    return nodeAt(x, z, 3.5) ? 'footpath' : null;
  }

  // Legal continuations when arriving at `nodeId` along `fromRoad`.
  function exits(nodeId, fromRoad) {
    const node = nodes.get(nodeId);
    const inLink = node.links.find((l) => l.road === fromRoad);
    const inHeading = inLink ? wrapAngle(armHeading(node, inLink) + Math.PI) : 0;
    const out = [];
    for (const l of node.links) {
      if (l.road === fromRoad) continue;
      const diff = wrapAngle(armHeading(node, l) - inHeading);
      const a = Math.abs(diff);
      out.push({ road: l.road, dir: l.end === 'a' ? 1 : -1, turn: a < 0.6 ? 'straight' : a > 2.6 ? 'uturn' : diff > 0 ? 'right' : 'left', angle: diff });
    }
    if (!out.length && inLink) out.push({ road: fromRoad, dir: inLink.end === 'a' ? 1 : -1, turn: 'uturn', angle: Math.PI });
    return out;
  }

  // Path through a junction from the end of one lane to the start of another.
  // Roundabouts are driven clockwise around the island.
  function junctionPath(nodeId, fromRoad, fromDir, fromLane, toRoad, toDir, toLane) {
    const node = nodes.get(nodeId);
    const e = lane(fromRoad, fromDir, fromLane, fromDir > 0 ? fromRoad.sB : fromRoad.sA);
    const x = lane(toRoad, toDir, toLane, toDir > 0 ? toRoad.sA : toRoad.sB);
    let pts = [];
    const ex = Math.sin(e.heading), ez = -Math.cos(e.heading), xx = Math.sin(x.heading), xz = -Math.cos(x.heading);
    // Cubic Bezier leaving p along (ax,az) and arriving at q along (bx,bz).
    const bezier = (p, ax, az, q, bx, bz, out) => {
      const chord = Math.hypot(q.x - p.x, q.z - p.z), k = chord * 0.4;
      const c1x = p.x + ax * k, c1z = p.z + az * k, c2x = q.x - bx * k, c2z = q.z - bz * k;
      const n = Math.max(3, Math.ceil(chord / 2.5));
      for (let i = out.length ? 1 : 0; i <= n; i++) {
        const t = i / n, u = 1 - t;
        out.push({
          x: u * u * u * p.x + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * q.x,
          z: u * u * u * p.z + 3 * u * u * t * c1z + 3 * u * t * t * c2z + t * t * t * q.z,
        });
      }
    };
    if (node.kind === 'roundabout') {
      // Merge onto the ring, circulate clockwise, peel off.
      const R = node.r - RING_W / 2;
      let t0 = headingOf(e.x - node.x, e.z - node.z), t1 = headingOf(x.x - node.x, x.z - node.z);
      while (t1 <= t0 + 0.2) t1 += TAU;
      const lead = Math.min(0.5, (t1 - t0) * 0.3);
      const ta = t0 + lead, tb = t1 - lead;
      const ring = (t) => ({ x: node.x + Math.sin(t) * R, z: node.z - Math.cos(t) * R });
      const A = ring(ta), B = ring(tb);
      // Clockwise tangent on the ring at angle t is (cos t, sin t).
      bezier(e, ex, ez, A, Math.cos(ta), Math.sin(ta), pts);
      const n = Math.max(1, Math.ceil(((tb - ta) * R) / 2.5));
      for (let i = 1; i <= n; i++) pts.push(ring(ta + ((tb - ta) * i) / n));
      bezier(B, Math.cos(tb), Math.sin(tb), x, xx, xz, pts);
    } else {
      bezier(e, ex, ez, x, xx, xz, pts);
    }
    let s = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[Math.max(0, i - 1)], q = pts[Math.min(pts.length - 1, i + 1)];
      pts[i].heading = headingOf(q.x - p.x, q.z - p.z);
      if (i) s += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
      pts[i].s = s;
    }
    pts[0].heading = e.heading;
    pts[pts.length - 1].heading = x.heading;
    return pts;
  }

  // Signal state for traffic arriving at a node along a road, at sim time t (seconds).
  const GREEN = 14, AMBER = 2.5, ALLRED = 1.5, PHASE = GREEN + AMBER + ALLRED;
  function signal(nodeId, road, t) {
    const node = nodes.get(nodeId);
    if (node.kind !== 'signal' || node.phases.length < 2) return 'green';
    const cyc = (t + node.phaseOffset) % (PHASE * node.phases.length);
    const idx = Math.floor(cyc / PHASE), within = cyc - idx * PHASE;
    if (!node.phases[idx].includes(road.id)) return 'red';
    return within < GREEN ? 'green' : within < GREEN + AMBER ? 'amber' : 'red';
  }

  // Shortest path along the network between two world points.
  function route(x0, z0, x1, z1) {
    const s = nearest(x0, z0, 400), e = nearest(x1, z1, 400);
    if (!s || !e) return null;
    const cut = (road, from, to) => {
      const out = [];
      const n = Math.max(1, Math.ceil(Math.abs(to - from) / SEG));
      for (let i = 0; i <= n; i++) { const p = sample(road, from + ((to - from) * i) / n); out.push({ x: p.x, z: p.z }); }
      return out;
    };
    const direct = s.road === e.road ? Math.abs(e.s - s.s) : Infinity;
    const dist = new Map(), prev = new Map(), done = new Set();
    dist.set(s.road.a, s.s); prev.set(s.road.a, null);
    dist.set(s.road.b, s.road.length - s.s); prev.set(s.road.b, null);
    for (;;) {
      let u = null, ud = Infinity;
      for (const [id, d] of dist) if (!done.has(id) && d < ud) { u = id; ud = d; }
      if (u === null) break;
      done.add(u);
      for (const l of nodes.get(u).links) {
        const v = l.end === 'a' ? l.road.b : l.road.a;
        const nd = ud + l.road.length;
        if (nd < (dist.get(v) ?? Infinity)) { dist.set(v, nd); prev.set(v, { node: u, road: l.road, dir: l.end === 'a' ? 1 : -1 }); }
      }
    }
    const viaA = (dist.get(e.road.a) ?? Infinity) + e.s, viaB = (dist.get(e.road.b) ?? Infinity) + e.road.length - e.s;
    const total = Math.min(viaA, viaB);
    if (direct <= total) return { roads: [{ road: s.road, dir: e.s >= s.s ? 1 : -1 }], points: cut(s.road, s.s, e.s), length: direct };
    if (!isFinite(total)) return null;
    const endNode = viaA <= viaB ? e.road.a : e.road.b;
    const chain = [];
    for (let n = endNode; prev.get(n); n = prev.get(n).node) chain.unshift(prev.get(n));
    const firstNode = chain.length ? chain[0].node : endNode;
    const legs = [{ road: s.road, dir: firstNode === s.road.b ? 1 : -1 }, ...chain.map((c) => ({ road: c.road, dir: c.dir })), { road: e.road, dir: endNode === e.road.a ? 1 : -1 }];
    let points = cut(s.road, s.s, firstNode === s.road.b ? s.road.length : 0);
    for (const c of chain) points = points.concat(cut(c.road, c.dir > 0 ? 0 : c.road.length, c.dir > 0 ? c.road.length : 0));
    points = points.concat(cut(e.road, endNode === e.road.a ? 0 : e.road.length, e.s));
    return { roads: legs, points, length: total };
  }

  const totalLength = roads.reduce((a, r) => a + r.length, 0);
  function randomLanePoint(rng, near) {
    for (let tries = 0; tries < 40; tries++) {
      let pick = rng.next() * totalLength, road = roads[0];
      for (const r of roads) { if ((pick -= r.length) <= 0) { road = r; break; } }
      if (road.sB - road.sA < 20) continue;
      const s = road.sA + 6 + rng.next() * (road.sB - road.sA - 12);
      const dir = rng.next() < 0.5 ? 1 : -1, laneIdx = Math.floor(rng.next() * road.lanes);
      const p = lane(road, dir, laneIdx, s);
      if (near) {
        const d = Math.hypot(p.x - near.x, p.z - near.z);
        if (d < (near.min ?? 0) || d > (near.max ?? Infinity)) continue;
      }
      return { road, dir, lane: laneIdx, s, x: p.x, z: p.z, heading: p.heading };
    }
    return null;
  }

  return {
    nodes, roads, byId, LANE_W, KERB_H, RING_W, surfaceSlow,
    road: (id) => byId.get(id),
    armHeading, sample, lane, laneOffset, offsetPoint, offsetLine, nearest, nodeAt, surface,
    exits, junctionPath, signal, route, randomLanePoint, totalLength,
  };
}

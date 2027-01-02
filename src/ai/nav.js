// Drivable navigation built on roadnet: cached junction paths, which paths cross each other,
// junction reservations, node-to-node distances and bus stops. Owner: LIFE.
import { headingTo, TAU, wrap, clamp } from './util.js';

export const STOP_GAP = 4.5; // vehicles stop this far short of the junction, clear of the zebra

export function createNav(G) {
  const net = G.world.roadnet;
  const paths = new Map(), crossing = new Map();
  let pathSeq = 0;
  const nodeState = new Map(); // id → { holders: [{ a, path }], waiters: [] }
  for (const n of net.nodes.values()) nodeState.set(n.id, { node: n, holders: [], waiters: [] });

  const laneY = (road, lane) => -Math.abs(net.laneOffset(road, 1, lane)); // travel frame, + right
  // The same street carrying on round a bend at a junction, however the angle would class it.
  const along = (from, to, angle) => from !== to && from.name === to.name && from.lanes === to.lanes && Math.abs(angle) < 1.2;
  const endNode = (road, dir) => net.nodes.get(dir > 0 ? road.b : road.a);

  // Minimum turn radius along a polyline, ignoring single-sample noise.
  function pathSpeed(pts, limit) {
    let minR = 1e9;
    for (let i = 2; i < pts.length - 2; i++) {
      const dh = Math.abs(wrap(pts[i + 2].heading - pts[i - 2].heading)), ds = pts[i + 2].s - pts[i - 2].s;
      if (dh > 0.03) minR = Math.min(minR, ds / dh);
    }
    if (pts.length < 5) {
      const dh = Math.abs(wrap(pts[pts.length - 1].heading - pts[0].heading));
      if (dh > 0.05) minR = pts[pts.length - 1].s / dh;
    }
    return clamp(Math.sqrt(2.7 * minR), 3.2, limit);
  }

  // Two lanes turning back side by side: the outer one goes a little further out, clear of the inner.
  function widen(pts) {
    const h = pts[0].heading, n = pts.length - 1;
    for (let i = 1; i < n; i++) { const k = 1.7 * Math.sin((Math.PI * i) / n); pts[i].x += Math.sin(h) * k; pts[i].z -= Math.cos(h) * k; }
    for (let i = 1; i <= n; i++) pts[i].s = pts[i - 1].s + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    for (let i = 1; i < n; i++) pts[i].heading = headingTo(pts[i + 1].x - pts[i - 1].x, pts[i + 1].z - pts[i - 1].z);
  }

  function path(from, fd, fl, to, td, tl) {
    const key = ((from.index * 2 + (fd > 0 ? 1 : 0)) * 8 + fl) * 4096 + (to.index * 2 + (td > 0 ? 1 : 0)) * 8 + tl;
    let p = paths.get(key);
    if (!p) {
      const node = endNode(from, fd);
      const pts = net.junctionPath(node.id, from, fd, fl, to, td, tl);
      if (from === to && node.kind !== 'roundabout' && from.lanes > 3 && fl < from.lanes - 1) widen(pts);
      p = { id: pathSeq++, node, st: nodeState.get(node.id), from, fd, fl, to, td, tl, pts, len: Math.max(0.5, pts[pts.length - 1].s), ring: node.kind === 'roundabout', vmax: 0 };
      p.right = wrap(pts[pts.length - 1].heading - pts[0].heading) > 0.6;
      p.left = wrap(pts[pts.length - 1].heading - pts[0].heading) < -0.6;
      if (!p.ring && along(from, to, wrap(pts[pts.length - 1].heading - pts[0].heading))) p.right = p.left = false;
      if (from === to) { p.right = true; p.left = false; } // turning back: round to the right, whatever the rounding of 180 degrees says
      p.vmax = pathSpeed(pts, Math.min(from.speed, to.speed)) * (p.ring ? 1.18 : 1); // drivers take a circle briskly
      p.a0 = headingTo(pts[0].x - node.x, pts[0].z - node.z);
      p.a1 = headingTo(pts[pts.length - 1].x - node.x, pts[pts.length - 1].z - node.z);
      p.sweep = ((p.a1 - p.a0) % TAU + TAU) % TAU;
      if (p.sweep < 0.2) p.sweep += TAU;
      paths.set(key, p);
    }
    return p;
  }

  // Sim time at which the light for `road` at a node next turns green (or `now` if it is green).
  const greens = new Map();
  function nextGreen(node, road, now) {
    const k = node.id + '|' + road.id;
    let g = greens.get(k);
    if (g === undefined || now > g + 9 || g > now + 90) {
      g = now;
      for (let i = 0; i < 180 && net.signal(node.id, road, g) !== 'green'; i++) g += 0.5;
      greens.set(k, g);
    }
    return g;
  }

  function samplePath(p, u, out) {
    const pts = p.pts;
    u = clamp(u, 0, p.len);
    let i = 1;
    while (i < pts.length - 1 && pts[i].s < u) i++;
    const a = pts[i - 1], b = pts[i], t = b.s > a.s ? (u - a.s) / (b.s - a.s) : 0;
    out.x = a.x + (b.x - a.x) * t; out.z = a.z + (b.z - a.z) * t;
    out.heading = a.heading + wrap(b.heading - a.heading) * t;
    return out;
  }

  function conflicts(p, q) {
    if (p === q || (p.from === q.from && p.fd === q.fd && p.fl === q.fl)) return false;
    const k = p.id < q.id ? p.id * 65536 + q.id : q.id * 65536 + p.id;
    let c = crossing.get(k);
    if (c === undefined) {
      c = false; // or where along each path the shared ground begins and ends
      let ep = -1, eq = -1, bp = 1e9, bq = 1e9;
      for (const a of p.pts) for (const b of q.pts) {
        const dx = a.x - b.x, dz = a.z - b.z;
        if (dx * dx + dz * dz < 2.7 * 2.7) { ep = Math.max(ep, a.s); eq = Math.max(eq, b.s); bp = Math.min(bp, a.s); bq = Math.min(bq, b.s); }
      }
      if (ep >= 0) c = p.id < q.id ? [ep, eq, bp, bq] : [eq, ep, bq, bp];
      crossing.set(k, c);
    }
    return c;
  }

  // Has somebody at `u` on p already cleared the ground it shares with q?
  function cleared(p, q, u) {
    const c = conflicts(p, q);
    return !c || u > (p.id < q.id ? c[0] : c[1]) + 1.4;
  }

  // The ground p shares with q, measured along p: { from, to }.
  const span = { from: 0, to: 0 };
  function shared(p, q) {
    const c = conflicts(p, q);
    if (!c) return null;
    const k = p.id < q.id ? 0 : 1;
    span.to = c[k]; span.from = c[k + 2];
    return span;
  }

  // All-pairs shortest road distance between nodes (Floyd–Warshall, 41 nodes).
  const ids = [...net.nodes.keys()], idx = new Map(ids.map((id, i) => [id, i])), N = ids.length;
  const D = new Float32Array(N * N).fill(1e9);
  for (let i = 0; i < N; i++) D[i * N + i] = 0;
  for (const r of net.roads) {
    const a = idx.get(r.a), b = idx.get(r.b);
    D[a * N + b] = Math.min(D[a * N + b], r.length); D[b * N + a] = Math.min(D[b * N + a], r.length);
  }
  for (let k = 0; k < N; k++) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const d = D[i * N + k] + D[k * N + j];
    if (d < D[i * N + j]) D[i * N + j] = d;
  }
  const nodeDist = (a, b) => D[idx.get(a) * N + idx.get(b)];

  // Driving distance to a goal { road, s } when entering `road` in direction `dir`.
  function costVia(road, dir, goal) {
    if (road === goal.road) return dir > 0 ? goal.s : road.length - goal.s;
    const far = dir > 0 ? road.b : road.a;
    return road.length + Math.min(nodeDist(far, goal.road.a) + goal.s, nodeDist(far, goal.road.b) + goal.road.length - goal.s);
  }

  // The same from station s on the road: a goal behind us means going right round.
  function costFrom(road, dir, s, goal) {
    const d = costVia(road, dir, goal) - (dir > 0 ? s : road.length - s);
    return d >= -3 ? d : 90 - 2 * d;
  }

  // Bus stops: one per direction on the longer multi-lane roads, on the approach side.
  const stops = [];
  const stopsOn = new Map();
  for (const r of net.roads) {
    if (r.lanes < 2 || r.sB - r.sA < 110) continue;
    for (const dir of [1, -1]) {
      const len = r.sB - r.sA, u = len * (r.length > 260 ? 0.36 : 0.45);
      const s = dir > 0 ? r.sA + u : r.sB - u;
      const side = -dir * (r.half + (dir > 0 ? r.footL : r.footR) * 0.5);
      const p = net.offsetPoint(r, s, side);
      const stop = { road: r, dir, u, x: p.x, z: p.z, heading: wrap(p.heading + (dir > 0 ? Math.PI / 2 : -Math.PI / 2)) };
      stops.push(stop);
      stopsOn.set(r.index * 2 + (dir > 0 ? 1 : 0), stop);
    }
  }

  return { net, along, path, nextGreen, samplePath, conflicts, cleared, shared, laneY, endNode, nodeState, nodeDist, costVia, costFrom, stops, stopFor: (road, dir) => stopsOn.get(road.index * 2 + (dir > 0 ? 1 : 0)) || null };
}

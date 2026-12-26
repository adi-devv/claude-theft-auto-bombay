// Node-only sanity checks for the map contract, road network and collision maths.
// No browser needed: npm run check
import * as MAP from '../src/world/mapdata.js';
import { buildRoadnet, wrapAngle } from '../src/world/roadnet.js';
import { createColliders } from '../src/core/collision.js';
import { createRng } from '../src/core/rng.js';
import { parseParams, parseTime } from '../src/core/params.js';

let failed = 0, passed = 0;
const warn = [];
const ok = (cond, msg) => { if (cond) passed++; else { failed++; console.error('  FAIL ' + msg); } };
const near = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;

const net = buildRoadnet(MAP);

// --- graph integrity ---
ok(net.roads.length === MAP.ROADS.length, 'every road built');
ok(new Set(MAP.ROADS.map((r) => r.id)).size === MAP.ROADS.length, 'road ids unique');
for (const n of net.nodes.values()) {
  ok(n.links.length >= 2, `node ${n.id} has ${n.links.length} link(s): dead ends strand traffic`);
  ok(MAP.isLand(n.x, n.z), `node ${n.id} is on land`);
  ok(n.x > MAP.BOUNDS.minX && n.x < MAP.BOUNDS.maxX && n.z > MAP.BOUNDS.minZ && n.z < MAP.BOUNDS.maxZ, `node ${n.id} inside bounds`);
}
// connected
{
  const seen = new Set(), stack = [net.nodes.keys().next().value];
  while (stack.length) {
    const id = stack.pop();
    if (seen.has(id)) continue;
    seen.add(id);
    for (const l of net.nodes.get(id).links) stack.push(l.end === 'a' ? l.road.b : l.road.a);
  }
  ok(seen.size === net.nodes.size, `road graph is connected (${seen.size}/${net.nodes.size})`);
}

// --- geometry ---
for (const r of net.roads) {
  ok(r.length > 30, `road ${r.id} is ${r.length.toFixed(0)} m long`);
  ok(r.sB - r.sA > 12, `road ${r.id} has ${(r.sB - r.sA).toFixed(0)} m of clean carriageway between its junctions`);
  let maxTurn = 0;
  for (let i = 1; i < r.pts.length; i++) {
    maxTurn = Math.max(maxTurn, Math.abs(wrapAngle(r.pts[i].heading - r.pts[i - 1].heading)));
    ok(MAP.isLand(r.pts[i].x, r.pts[i].z), `road ${r.id} stays on land at s=${r.pts[i].s.toFixed(0)}`);
  }
  if (maxTurn > 0.35) warn.push(`road ${r.id} (${r.name}) bends ${(maxTurn * 57.3).toFixed(0)}° between samples`);
  // Carriageway edges must stay on land; the sea-side footpath too.
  for (let s = r.sA; s <= r.sB; s += 10) {
    for (const side of [-1, 1]) {
      const p = net.offsetPoint(r, s, side * (r.half + (side < 0 ? r.footL : r.footR) + 0.5));
      ok(MAP.isLand(p.x, p.z), `road ${r.id} footpath on land (side ${side}, s=${s.toFixed(0)}, at ${p.x.toFixed(0)},${p.z.toFixed(0)})`);
    }
  }
}

// --- left-hand traffic ---
{
  const r = net.road('md3'); // Marine Drive, runs south→north (A→B)
  const s = (r.sA + r.sB) / 2;
  const c = net.sample(r, s), fwd = net.lane(r, 1, 0, s), back = net.lane(r, -1, 0, s);
  ok(Math.abs(wrapAngle(c.heading)) < 0.3, 'md3 heads north');
  ok(fwd.x < c.x, 'northbound lane is west (left) of the centreline');
  ok(back.x > c.x, 'southbound lane is east of the centreline');
  ok(Math.abs(Math.abs(wrapAngle(back.heading - fwd.heading)) - Math.PI) < 1e-6, 'opposing lanes face opposite ways');
  const kerb = net.lane(r, 1, 0, s), inner = net.lane(r, 1, r.lanes - 1, s);
  ok(Math.abs(kerb.x - c.x) > Math.abs(inner.x - c.x), 'lane 0 is kerbside');
  ok(near(Math.abs(net.laneOffset(r, 1, 0)), r.half - 1.65, 1e-9), 'kerb lane centre is half a lane in from the road edge');
  // Sea is on the left of northbound Marine Drive.
  const sea = net.offsetPoint(r, s, -(r.half + r.footpath + 12));
  ok(!MAP.isLand(sea.x, sea.z), 'the sea is on the left of northbound Marine Drive');
}

// --- surface queries ---
{
  const r = net.road('mg1');
  const s = (r.sA + r.sB) / 2;
  const c = net.sample(r, s), fp = net.offsetPoint(r, s, r.half + 1.5), far = net.offsetPoint(r, s, r.half + r.footpath + 3);
  ok(net.surface(c.x, c.z) === 'road', 'centreline is road');
  ok(net.surface(fp.x, fp.z) === 'footpath', 'just past the kerb is footpath');
  ok(net.surface(far.x, far.z) === null, 'beyond the footpath is not road');
  ok(net.surface(0, 0) === 'plaza', 'Flora Fountain island is plaza');
  ok(net.surface(0, 17) === 'road', 'Flora Fountain ring is road');
  const hit = net.nearest(c.x + 3, c.z, 30);
  ok(hit && hit.road === r && Math.abs(hit.s - s) < 4, 'nearest() finds the road and station');
}

// --- junctions, signals, routing ---
for (const n of net.nodes.values()) {
  for (const inL of n.links) {
    const ex = net.exits(n.id, inL.road);
    ok(ex.length >= 1, `node ${n.id}: exits from ${inL.road.id}`);
    const fromDir = inL.end === 'b' ? 1 : -1;
    for (const e of ex) {
      const path = net.junctionPath(n.id, inL.road, fromDir, 0, e.road, e.dir, 0);
      const len = path[path.length - 1].s;
      ok(path.length >= 3 && isFinite(len) && len > 1 && len < 260, `junction path ${inL.road.id}→${e.road.id} at ${n.id} (len ${len.toFixed(0)})`);
      let worst = 0;
      for (let i = 1; i < path.length; i++) worst = Math.max(worst, Math.abs(wrapAngle(path[i].heading - path[i - 1].heading)));
      if (worst > 1.0) warn.push(`junction path ${inL.road.id}→${e.road.id} at ${n.id} kinks ${(worst * 57.3).toFixed(0)}°`);
    }
  }
  if (n.kind === 'signal' && n.phases.length > 1) {
    for (let t = 0; t < 80; t += 0.5) {
      const greens = n.links.filter((l) => net.signal(n.id, l.road, t) === 'green').map((l) => l.road.id);
      const phase = n.phases.find((p) => greens.every((g) => p.includes(g)));
      ok(!!phase, `signal ${n.id} never shows conflicting greens (t=${t})`);
    }
    for (const l of n.links) {
      let sawGreen = false;
      for (let t = 0; t < 80; t += 0.5) if (net.signal(n.id, l.road, t) === 'green') sawGreen = true;
      ok(sawGreen, `signal ${n.id}: ${l.road.id} gets a green`);
    }
  }
}
// Roundabouts circulate clockwise: heading-angle about the centre must increase.
for (const id of ['flora', 'horniman', 'regal']) {
  const n = net.nodes.get(id), a = n.links[0], b = n.links[n.links.length - 1];
  const path = net.junctionPath(id, a.road, a.end === 'b' ? 1 : -1, 0, b.road, b.end === 'a' ? 1 : -1, 0);
  let cw = 0;
  for (let i = 2; i < path.length - 1; i++) cw += wrapAngle(Math.atan2(path[i].x - n.x, -(path[i].z - n.z)) - Math.atan2(path[i - 1].x - n.x, -(path[i - 1].z - n.z)));
  ok(cw > 0, `roundabout ${id} is driven clockwise (swept ${(cw * 57.3).toFixed(0)}°)`);
}
const places = Object.entries(MAP.PLACES);
for (const [id, p] of places) {
  ok(MAP.isLand(p.x, p.z), `place ${id} is on land`);
  const surf = net.surface(p.x, p.z) || MAP.zoneAt(p.x, p.z)?.surface;
  ok(!!surf, `place ${id} is on a road, footpath or open zone (got ${surf})`);
}
{
  const a = MAP.PLACES['chowpatty'], b = MAP.PLACES['taj'];
  const rt = net.route(a.x, a.z, b.x, b.z);
  ok(rt && rt.length > 1500 && rt.length < 4000, `route Chowpatty → Taj is ${rt ? rt.length.toFixed(0) : '∅'} m`);
  ok(rt && rt.points.length > 50, 'route has a drawable polyline');
  let gap = 0;
  for (let i = 1; rt && i < rt.points.length; i++) gap = Math.max(gap, Math.hypot(rt.points[i].x - rt.points[i - 1].x, rt.points[i].z - rt.points[i - 1].z));
  ok(gap < 12, `route polyline is continuous (largest gap ${gap.toFixed(1)} m)`);
  for (const [id, p] of places) ok(!!net.route(a.x, a.z, p.x, p.z), `route exists Chowpatty → ${id}`);
}

// --- landmarks and services ---
for (const l of MAP.LANDMARKS) {
  if (l.backdrop) continue;
  ok(MAP.isLand(l.x, l.z), `landmark ${l.id} is on land`);
  // Footprint corners must not sit on a carriageway.
  const h = (l.heading * Math.PI) / 180, c = Math.cos(h), s = Math.sin(h);
  if (l.id === 'flora_fountain') continue;
  for (const [ux, uz] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]]) {
    const lx = (ux * l.w) / 2, lz = (uz * l.d) / 2;
    const x = l.x + lx * c - lz * s, z = l.z + lx * s + lz * c;
    const surf = net.surface(x, z);
    if (surf === 'road') { failed++; console.error(`  FAIL landmark ${l.id} overlaps a road at ${x.toFixed(0)},${z.toFixed(0)}`); } else passed++;
    if (surf === 'footpath') warn.push(`landmark ${l.id} corner on a footpath at ${x.toFixed(0)},${z.toFixed(0)}`);
  }
}
for (const svc of [...MAP.SERVICES.hospitals, ...MAP.SERVICES.policeStations]) {
  ok(MAP.isLand(svc.x, svc.z) && net.surface(svc.x, svc.z) !== 'road', `service ${svc.id} is on land and off the carriageway`);
  ok(!!net.nearest(svc.x, svc.z, 60), `service ${svc.id} is within 60 m of a road`);
}
for (const z of MAP.ZONES) {
  const pts = z.poly || [[z.circle.x, z.circle.z]];
  for (const [x, zz] of pts) ok(MAP.isLand(x, zz) || z.use === 'beach', `zone ${z.id} vertex ${x},${zz} is on land`);
}

// --- collision maths ---
{
  const c = createColliders();
  const box = c.addBox(0, 0, 10, 5, 0, { y1: 20 });          // 20 wide (x), 10 deep (z)
  c.addCircle(40, 0, 2, { y1: 6, tag: 'lamp' });
  const rot = c.addBox(100, 100, 10, 2, Math.PI / 4, {});    // rotated 45°
  let r = c.resolveCircle(0, 5.5, 1);
  ok(r.hit && near(r.z, 6, 1e-6) && near(r.nz, 1, 1e-6), 'circle is pushed out of a box face');
  r = c.resolveCircle(0, 0.2, 1);
  ok(r.hit && Math.abs(r.z) >= 6 - 1e-6, 'circle whose centre is inside a box is ejected');
  r = c.resolveCircle(0, 30, 1);
  ok(!r.hit, 'a distant circle is untouched');
  r = c.resolveCircle(41, 0, 1);
  ok(r.hit && near(r.x, 43, 1e-6), 'circle vs circle push-out');
  ok(c.blocked(0, 0, 1) && !c.blocked(0, 20, 1), 'blocked()');
  ok(!c.blocked(0, 0, 1, 25), 'shapes have a vertical extent');
  let h = c.raycast(-50, 1, 0, 1, 0, 0, 100);
  ok(h && near(h.dist, 40, 1e-6) && near(h.nx, -1, 1e-6), 'ray hits the near box face with the right normal');
  h = c.raycast(-50, 25, 0, 1, 0, 0, 200);
  ok(!h, 'ray passes over a 20 m box and a 6 m lamp');
  h = c.raycast(20, 1, 0, 1, 0, 0, 100);
  ok(h && h.shape.tag === 'lamp' && near(h.dist, 18, 1e-6), 'ray hits a circle');
  h = c.raycast(80, 1, 100, 1, 0, 0, 100);
  ok(h && h.shape === rot, 'ray hits a rotated box');
  h = c.raycast(-50, 1, 0, 1, 0, 0, 30);
  ok(!h, 'ray respects max distance');
  h = c.raycast(-500, 1, 0, 1, 0, 0, 600);
  ok(h && near(h.dist, 490, 1e-6), 'long ray across many cells');
  c.remove(box);
  ok(!c.blocked(0, 0, 1), 'remove()');
  ok(c.query(0, 0, 200).length === 2 && c.count === 2, 'query() returns each shape once');
}

// --- determinism and params ---
{
  const a = createRng(7).stream('traffic'), b = createRng(7).stream('traffic'), d = createRng(8).stream('traffic');
  const A = [a.next(), a.next(), a.next()], B = [b.next(), b.next(), b.next()], D = [d.next(), d.next(), d.next()];
  ok(A.every((v, i) => v === B[i]), 'same seed, same stream');
  ok(A.some((v, i) => v !== D[i]), 'different seed, different stream');
  ok(createRng(7).stream('peds').next() !== createRng(7).stream('traffic').next(), 'streams are independent');
  const p = parseParams('?seed=42&pos=gateway&time=23:30&weather=rain&veh=taxi&cam=1,2,3,90,-10&manual=1');
  ok(p.seed === 42 && p.pos.place === 'gateway' && near(p.time, 23.5) && p.weather === 'rain' && p.veh === 'taxi' && p.manual, 'params parse');
  ok(near(p.cam.yaw, Math.PI / 2) && p.cam.fov === 55, 'cam parses');
  ok(near(parseTime('2'), 26) && near(parseTime('17'), 17) && near(parseTime('12'), 12) && near(parseTime('4'), 28), 'time covers the full day and wraps past midnight');
  const q = parseParams('?pos=-100.5,20,90');
  ok(q.pos.x === -100.5 && q.pos.z === 20 && near(q.pos.heading, Math.PI / 2) && q.seed === 1947, 'numeric pos and defaults');
}

const km = (net.totalLength / 1000).toFixed(2);
console.log(`\nmap: ${net.nodes.size} nodes, ${net.roads.length} roads, ${km} km of road, ${MAP.LANDMARKS.length} landmarks, ${MAP.ZONES.length} zones`);
if (warn.length) { console.log(`${warn.length} warning(s):`); for (const w of warn) console.log('  warn ' + w); }
console.log(`${passed} checks passed, ${failed} failed`);
process.exit(failed ? 1 : 0);

// In-page helpers for harness/scenarios/hill8.json (imported by its first step).
const G = window.__game.G, W = G.world, net = W.roadnet;
const H = (window.__hill = { hits: [], done: [], left: null });

// Ground a car can reach from the streets, on a 1 m grid; `slots` are reached cells of ordinary
// building ground in a passage under 3.6 m wide: places to wedge a car into.
H.reach = (r = 1.0, x0 = -720, x1 = 470, z0 = -1030, z1 = 800) => {
  const nx = x1 - x0, nz = z1 - z0, seen = new Uint8Array(nx * nz), q = [], C = W.colliders, slots = [];
  for (let j = 0; j < nz; j += 1) for (let i = 0; i < nx; i += 1) if (net.surface(x0 + i, z0 + j) === 'road') { seen[j * nx + i] = 1; q.push(j * nx + i); }
  for (let k = 0; k < q.length; k++) {
    const n = q[k], i = n % nx, j = (n / nx) | 0;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = i + a, v = j + b, m = v * nx + u; if (u < 0 || v < 0 || u >= nx || v >= nz || seen[m]) continue; if (!W.map.isLand(x0 + u, z0 + v) || C.blocked(x0 + u, z0 + v, r)) { seen[m] = 2; continue; } seen[m] = 1; q.push(m); }
  }
  // A slot: ordinary ground, reached, more than 4 m from anywhere with 3.6 m of free width.
  let open = 0; const wide = new Uint8Array(nx * nz), D = 4; for (const n of q) { const i = n % nx, j = (n / nx) | 0; if (!C.blocked(x0 + i, z0 + j, 1.8)) for (let v = Math.max(0, j - D); v <= Math.min(nz - 1, j + D); v++) for (let u = Math.max(0, i - D); u <= Math.min(nx - 1, i + D); u++) wide[v * nx + u] = 1; }
  for (const n of q) { const x = x0 + (n % nx), z = z0 + ((n / nx) | 0); if (W.surface(x, z) !== 'block') continue; open++; if (!wide[n]) slots.push([x, z]); }
  const seenAt = (x, z) => seen[Math.round(z - z0) * nx + Math.round(x - x0)] === 1;
  return { open, slots, seenAt };
};
// Clusters of slot cells, largest first.
H.clusters = (slots) => { const S = new Map(slots.map((s) => [s.join(), s])), out = []; for (const [k, s] of S) { S.delete(k); const c = [s]; for (let i = 0; i < c.length; i++) for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const t = `${c[i][0] + a},${c[i][1] + b}`; if (S.has(t)) { c.push(S.get(t)); S.delete(t); } } out.push([c.length, ...c[c.length >> 1]]); } return out.sort((a, b) => b[0] - a[0]); };

// One car down the kerb lane of every road, both ways, at 50 km/h, reporting every contact.
let car = null; const hits = [];
G.events.on('vehicle:collision', (e) => { if (e.a === car || e.b === car) { const o = e.a === car ? e.b : e.a; hits.push(e.tag || (o ? `vehicle ${o.type} by ${o.driver?.kind || o.driver} [${[...(o.tags || [])]}] ${o.speed?.toFixed(1)}` : 'static')); } });
import('/src/missions/driver.js').then(({ createDriver, lanePath }) => {
  const VS = G.vehicleSys;
  H.run = (stops, kmh = 50, o = {}) => { // [{x,z}...] → what happened on the way
    const pts = lanePath(net, stops, { vmax: kmh / 3.6 }), a = pts[0], b = pts[1], h = Math.atan2(b.x - a.x, -(b.z - a.z)), v0 = Math.min(a.v, kmh / 3.6);
    if (car) VS.despawn(car); car = VS.spawn(o.type || 'sedan', a.x, a.z, h, { driver: 'ai', tags: ['mission'] }); car.vel.set(Math.sin(h) * v0, 0, -Math.cos(h) * v0); car.speed = v0; hits.length = 0;
    const D = createDriver(G, car, pts, { cruise: kmh / 3.6, avoid: false }), hp = car.health, draw = G.render.render; G.render.render = () => {}; let top = 0, t = 0, yMax = -9, dip = 0;
    for (; t < 60 * 240 && !D.done; t++) { D.update(1 / 60); if (t % 10 === 0) for (const q of [...G.traffic.agents]) if (q.role === 'traffic') G.traffic.removeAgent(q); /* the road itself is on trial: moving traffic off, parked cars stay */ if (t % 30 === 0) { G.player.pos.set(car.pos.x, 60, car.pos.z); } window.__game.step(1); top = Math.max(top, car.speed * 3.6); yMax = Math.max(yMax, car.pos.y); dip = Math.max(dip, Math.abs(car.pos.y - W.groundY(car.pos.x, car.pos.z))); if (hits.length) break; }
    G.render.render = draw;
    return { ok: D.done && !hits.length && car.health >= hp, hits: [...new Set(hits)], top: Math.round(top), t: +(t / 60).toFixed(1), len: Math.round(pts[pts.length - 1].s), y: +yMax.toFixed(1), dip: +dip.toFixed(2), x: Math.round(car.pos.x), z: Math.round(car.pos.z) };
  };
  H.along = (r, dir) => { const s0 = Math.min(r.sA + 1, r.length / 2 - 8), s1 = Math.max(r.sB - 1, r.length / 2 + 8), a = net.lane(r, dir, 0, dir > 0 ? s0 : s1), b = net.lane(r, dir, 0, dir > 0 ? s1 : s0); const q = { id: r.id, dir, ...H.run([a, b]) }; H.done.push(q); return q; };
  H.all = (from, to) => net.roads.slice(from, to).forEach((r) => { H.along(r, 1); H.along(r, -1); });
  H.bad = () => H.done.filter((q) => !q.ok);
  H.ready = true;
});

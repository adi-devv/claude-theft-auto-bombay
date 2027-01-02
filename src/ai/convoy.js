// VIP movement: once in a long while a minister, or somebody richer, crosses the town. A police jeep with its siren
// on, black cars nose to tail, and a limousine in the middle. The lights are held for them and they do not stop.
// The cars are ordinary agents of ai/traffic.js (role 'vip') that follow the way their leader went. Owner: LIFE.
const LINE = ['police', 'suv', 'sedan2', 'limo', 'sedan2', 'suv'], BLACK = 0x08080b, STEP = 9.5;
const FIRST = [420, 720], EVERY = [780, 1300]; // seconds of play before the first, and from one to the next
const LOST = 300, LONGEST = 240;

export function createConvoy(G, nav, traffic) {
  const P = G.player, net = G.world.roadnet, rng = G.rng.stream('convoy');
  const stats = { sent: 0, passed: 0, hit: 0 };
  let cars = [], trail = null, next = rng.range(...FIRST), t = 0, still = 0, told = false, met = false, hurt = false, sum = 0;

  const quiet = () => !G.missions?.active && !P.wanted && (P.mode === 'foot' || P.mode === 'driving') && !G.world.interiors?.inside && P.pos.x < 1000 && !P.vehicle?.spec?.water;
  // Somewhere far off in the direction they are already going: a convoy does not turn back the way it came.
  function onward(a) {
    let best = null, bd = 0;
    for (let i = 0; i < 12; i++) { const q = net.randomLanePoint(rng, { x: a.x, z: a.z, min: 300, max: 1400 }); if (!q) continue; const d = (q.x - a.x) * Math.sin(a.heading) - (q.z - a.z) * Math.cos(a.heading); if (!best || d > bd) { bd = d; best = q; } if (d > 250) break; }
    return best ? { road: best.road, s: best.s } : null;
  }

  // A stretch of wide road out of sight, long enough for all of them, from where they will come past the player.
  function place() {
    const here = net.nearest(P.pos.x, P.pos.z, 220); if (!here) return null;
    const to = { road: here.road, s: here.s }, room = STEP * (LINE.length - 1) + 8; let best = null;
    for (let i = 0; i < 60; i++) {
      const q = net.randomLanePoint(rng, { x: P.pos.x, z: P.pos.z, min: 90, max: 330 }); if (!q || q.road.lanes < 2) continue;
      const r = q.road, len = r.sB - r.sA; if (len < room + 20) continue;
      const a = nav.costFrom(r, 1, q.s, to), b = nav.costFrom(r, -1, q.s, to), dir = a <= b ? 1 : -1, u = Math.min(len - 14, Math.max(room, dir > 0 ? q.s - r.sA : r.sB - q.s)), lane = r.lanes - 1;
      const spots = LINE.map((_, k) => { const w = u - k * STEP, p = net.lane(r, dir, lane, dir > 0 ? r.sA + w : r.sB - w); return { u: w, x: p.x, z: p.z, heading: p.heading }; });
      if (spots.some((p) => { const d = Math.hypot(p.x - P.pos.x, p.z - P.pos.z); return d < 80 || (d < 190 && traffic.visible(p.x, p.z)); })) continue;
      if (G.vehicles.some((v) => !v.ai?.agent && spots.some((p) => Math.hypot(v.pos.x - p.x, v.pos.z - p.z) < v.radius + 3))) continue;
      const cost = Math.min(a, b) + (r.kind === 'avenue' ? 0 : 120); if (!best || cost < best.cost) best = { cost, r, dir, lane, spots, to };
    }
    return best;
  }

  function send() {
    if (cars.length) return true;
    const at = place(); if (!at) return false;
    for (const a of [...traffic.agents]) if (a.role === 'traffic' && at.spots.some((p) => Math.hypot(a.x - p.x, a.z - p.z) < 9)) traffic.removeAgent(a);
    trail = { lead: null, way: new Map() }; const to = at.r === at.to.road ? onward(at.spots[0]) : at.to;
    LINE.forEach((type, k) => {
      const a = traffic.makeAgent(type, at.r, at.dir, at.lane, at.spots[k].u, { role: 'vip', color: type === 'police' ? 0xeef0f2 : BLACK, f: 1, trail, goal: to });
      a.v = 11; a.T = 0.62; if (!traffic.embody(a)) { traffic.removeAgent(a); return; }
      if (type === 'police') a.veh.ctrl.siren = true; a.veh.occupants = type === 'limo' ? 3 : 4; cars.push({ a, v: a.veh, type, hp: a.veh.health });
    });
    t = still = 0; told = met = hurt = false; stats.sent++; G.events.emit('convoy:sent', { cars: cars.length }); return cars.length > 0;
  }

  // Back to being ordinary cars: the traffic takes them over and clears them away in its own time.
  function end() {
    for (const c of cars) { if (c.a.dead) continue; c.a.role = 'traffic'; c.a.vip = false; c.a.trail = null; c.a.goal = null; c.a.boost = 1; if (c.v.ctrl && c.v.driver !== 'player') c.v.ctrl.siren = false; }
    cars = []; trail = null; next = rng.range(...EVERY);
  }

  function update(dt) {
    if (!cars.length) { if (quiet() && (next -= dt) <= 0 && !send()) next = 20; return; }
    t += dt; cars = cars.filter((c) => !c.a.dead && c.a.veh === c.v && !c.v.destroyed); // stolen, or wrecked: the rest drive on
    if (!cars.length) return end();
    const lead = cars[0].a; trail.lead = lead; let near = 1e9, far = 0;
    cars.forEach((c, k) => {
      const d = Math.hypot(c.a.x - P.pos.x, c.a.z - P.pos.z); near = Math.min(near, d); far = Math.max(far, d);
      // Keep together: whoever has dropped back hurries, and the front eases off for them.
      const gap = k ? Math.hypot(c.a.x - cars[k - 1].a.x, c.a.z - cars[k - 1].a.z) - STEP : 0; c.a.boost = (k ? 1 + Math.min(0.6, Math.max(0, gap - 2) * 0.06) : Math.max(0.55, Math.min(1, 1.15 - sum / 70))) * (hurt ? 1.3 : 1);
      c.gap = gap;
      if (c.v.health < c.hp - 30 && !hurt && near < 40 && (c.v.lastBy === 'player' || (P.vehicle && Math.hypot(P.vehicle.pos.x - c.v.pos.x, P.vehicle.pos.z - c.v.pos.z) < 7))) { hurt = true; stats.hit++; G.events.emit('crime', { type: 'vip', severity: 2, x: c.v.pos.x, z: c.v.pos.z, by: 'player' }); }
      c.hp = Math.min(c.hp, c.v.health) + dt * 2;
    });
    sum = cars.reduce((s, c) => s + Math.max(0, c.gap || 0), 0);
    if (near < 70 && !told) { told = true; G.ui?.toast?.(`VIP movement on ${(lead.legs[0].road || lead.legs[0].path.to).name}`, 'info'); G.events.emit('convoy:near', {}); }
    if (near < 45) met = true;
    // In the player's street: on across the town.
    if (lead.goal && lead.legs.some((l) => l.road === lead.goal.road)) { const g = onward(lead); if (g) lead.goal = g; }
    still = lead.v < 0.6 ? still + dt : 0;
    if (near > LOST || t > LONGEST || still > 22) { if (met) stats.passed++; end(); }
  }

  return { send, end, update, get cars() { return cars; }, get next() { return next; }, set next(v) { next = v; }, telemetry: () => ({ ...stats, cars: cars.length, next: Math.round(next), spread: +sum.toFixed(1) }) };
}

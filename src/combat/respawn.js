// Wasted → hospital, busted → police station. The timeline is simulated here; the UI only
// reads `down` to draw the screens. ARCHITECTURE.md section 4.4. Owner: PLAY.
export const FADE_AT = 3.6, RESPAWN_AT = 4.8, DONE_AT = 6.0;

export function createRespawn(G, money) {
  const down = { kind: null, t: 0, cost: 0, place: '', respawned: false, fade: 0, count: 0 };

  function begin(kind) {
    if (down.kind) return;
    down.kind = kind; down.t = 0; down.respawned = false; down.fade = 0; down.cost = 0; down.place = ''; down.count++;
    down.stars = G.player.wanted;
    G.stats[kind] = (G.stats[kind] || 0) + 1;
    if (!G.playerSys) G.player.mode = kind === 'busted' ? 'busted' : 'dead';
    G.audio?.play?.(kind === 'busted' ? 'busted' : 'wasted', {});
  }
  G.events.on('player:wasted', () => begin('wasted'));
  G.events.on('player:busted', () => begin('busted'));

  function nearest(list) {
    const p = G.player.pos;
    let best = null, bd = Infinity;
    for (const s of list || []) { const d = Math.hypot(s.x - p.x, s.z - p.z); if (d < bd) { bd = d; best = s; } }
    return best;
  }

  // Nearest open footpath to a point. Faces the street, turned along it when a wall behind
  // would jam the follow camera.
  function footpathNear(x, z) {
    const net = G.world.roadnet, C = G.world.colliders;
    const open = (h, px, pz, y) => { const r = C.raycast(px, y + 1.6, pz, -Math.sin(h), 0, Math.cos(h), 5); return r ? r.dist : 5; };
    const seeds = [net.nearest(x, z, 300)];
    for (let a = 0; a < 8; a++) for (const d of [35, 70]) seeds.push(net.nearest(x + Math.sin(a * 0.785) * d, z + Math.cos(a * 0.785) * d, 120));
    let best = null, bs = Infinity;
    const seen = new Set();
    for (const n of seeds) {
      if (!n || seen.has(n.road.id)) continue;
      seen.add(n.road.id);
      const r = n.road;
      for (const ds of [0, 4, -4, 8, -8, 13, -13, 19, -19, 27, -27, 36, -36]) {
        const s = n.s + ds;
        if (s < r.sA + 2 || s > r.sB - 2) continue;
        for (const side of [1, -1]) {
          const foot = side > 0 ? r.footR : r.footL;
          if (!(foot > 1)) continue;
          for (const k of [0.35, 0.55]) {
            const q = net.offsetPoint(r, s, side * (r.half + Math.max(0.9, foot * k)));
            if (G.world.surface(q.x, q.z) !== 'footpath' || C.blocked(q.x, q.z, 0.55)) continue;
            const y = G.world.groundY(q.x, q.z), face = q.heading + (side > 0 ? -Math.PI / 2 : Math.PI / 2);
            let h = face, room = -1;
            for (const t of [0, 0.6, -0.6, 1.05, -1.05]) { const o = open(face + t, q.x, q.z, y); if (o > room + 0.3) { room = o; h = face + t; } if (room >= 4.8) break; }
            // Nobody within arm's reach, nor between the player and the camera behind.
            const bx = q.x - Math.sin(h) * 2.6, bz = q.z + Math.cos(h) * 2.6;
            let crowd = 0;
            for (const p of G.peds) if (p.pos && Math.min(Math.hypot(p.pos.x - q.x, p.pos.z - q.z), Math.hypot(p.pos.x - bx, p.pos.z - bz)) < 2.6) crowd++;
            const score = Math.hypot(q.x - x, q.z - z) + (4.8 - Math.min(4.8, room)) * 15 + crowd * 30;
            if (score < bs) { bs = score; best = { x: q.x, z: q.z, heading: h, road: r.name, room }; }
          }
        }
      }
    }
    return best;
  }

  function respawn() {
    const pl = G.player, busted = down.kind === 'busted', map = G.world.map.SERVICES;
    const sp = G.world.spawnPoints || {};
    const place = nearest(busted ? (sp.policeStations?.length ? sp.policeStations : map.policeStations) : (sp.hospitals?.length ? sp.hospitals : map.hospitals)) || { x: 0, z: 30, heading: 0 };
    const base = map[busted ? 'policeStations' : 'hospitals'].find((s) => s.id === place.id) || place;
    down.place = place.name || base.name || '';
    if (busted) {
      down.cost = Math.min(pl.cash, 500 + 750 * Math.max(1, down.stars || 1));
      for (const id of ['pistol', 'shotgun', 'rifle']) Object.assign(pl.weapons[id], { owned: false, ammo: 0, clip: 0 });
      pl.weapon = 'fist';
    } else down.cost = Math.min(pl.cash, Math.max(200, Math.min(5000, Math.round(pl.cash * 0.1))));
    if (down.cost) money(-down.cost, busted ? 'fine' : 'hospital');
    const spot = footpathNear(place.x, place.z) || { x: place.x, z: place.z, heading: ((base.heading || 0) * Math.PI) / 180 };
    const { x, z, heading: h } = spot;
    if (G.world.surface(x, z) !== 'footpath') console.warn(`respawn: no footpath near ${down.place}`);
    if (G.playerSys?.respawn) G.playerSys.respawn(x, z, h);
    else { pl.vehicle = null; pl.mode = 'foot'; pl.pos.set(x, G.world.groundY(x, z), z); pl.heading = h; pl.vel.set(0, 0, 0); pl.speed = 0; }
    pl.health = pl.maxHealth; pl.armour = 0;
    if (!G.wantedSys) pl.wanted = 0;
    G.events.emit('player:respawn', { x, z, kind: down.kind });
  }

  return {
    down, footpathNear,
    update(dt) {
      if (!down.kind) return;
      down.t += dt;
      down.fade = down.t < FADE_AT ? 0 : down.t < RESPAWN_AT ? (down.t - FADE_AT) / (RESPAWN_AT - FADE_AT) : Math.max(0, 1 - (down.t - RESPAWN_AT - 0.2) / 1);
      if (!down.respawned && down.t >= RESPAWN_AT) { down.respawned = true; respawn(); }
      if (down.t >= DONE_AT) { down.kind = null; down.fade = 0; }
    },
  };
}

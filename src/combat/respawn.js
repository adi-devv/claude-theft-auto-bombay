// Wasted → hospital, busted → police station. The timeline is simulated here; the UI only
// reads `down` to draw the screens. ARCHITECTURE.md section 4.4. Owner: PLAY.
export const FADE_AT = 3.0, RESPAWN_AT = 4.2, DONE_AT = 5.4;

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

  // A standing spot just off the service's door that is inside nothing.
  function clearSpot(s) {
    let x = s.x, z = s.z;
    for (let i = 0; i < 6 && G.world.colliders.blocked(x, z, 0.6); i++) {
      const r = G.world.colliders.resolveCircle(x, z, 0.8);
      x = r.x; z = r.z;
    }
    if (G.world.colliders.blocked(x, z, 0.5)) { const n = G.world.roadnet.nearest(x, z, 200); if (n) { const o = Math.sign(n.side || 1) * (n.road.half + 1.6); const q = G.world.roadnet.offsetPoint(n.road, n.s, o); x = q.x; z = q.z; } }
    return { x, z };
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
    const { x, z } = clearSpot(place);
    const h = ((base.heading || 0) * Math.PI) / 180;
    if (G.playerSys?.respawn) G.playerSys.respawn(x, z, h);
    else { pl.vehicle = null; pl.mode = 'foot'; pl.pos.set(x, G.world.groundY(x, z), z); pl.heading = h; pl.vel.set(0, 0, 0); pl.speed = 0; }
    pl.health = pl.maxHealth; pl.armour = 0;
    if (!G.wantedSys) pl.wanted = 0;
    G.events.emit('player:respawn', { x, z, kind: down.kind });
  }

  return {
    down,
    update(dt) {
      if (!down.kind) return;
      down.t += dt;
      down.fade = down.t < FADE_AT ? 0 : down.t < RESPAWN_AT ? (down.t - FADE_AT) / (RESPAWN_AT - FADE_AT) : Math.max(0, 1 - (down.t - RESPAWN_AT - 0.2) / 1);
      if (!down.respawned && down.t >= RESPAWN_AT) { down.respawned = true; respawn(); }
      if (down.t >= DONE_AT) { down.kind = null; down.fade = 0; }
    },
  };
}

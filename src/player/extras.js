// People the player code puts on stage itself: the constable who holds an arrested player, and
// patrons on the seats of a walk-in room (G.world.interiors.inside.seats).
export function createExtras(G) {
  const P = G.player; let officer = null, room = null, patrons = [];
  const isCop = (p) => p.role === 'cop' || p.kind === 'cop' || p.type === 'cop' || p.isCop;
  function release() { officer?.dispose(); officer = null; }
  function arrest() {
    release();
    for (const p of G.peds) if (p?.pos && !p.vehicle && isCop(p) && Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z) < 1.3) return; // one is there already
    const h = P.heading, c = Math.cos(h), s = Math.sin(h), open = (k) => { const q = G.world.colliders?.raycast(P.pos.x, P.pos.y + 1, P.pos.z, c * k, 0, s * k, 1.2); return q ? q.dist : 2; }, k = open(1) >= open(-1) ? 1 : -1;
    const x = P.pos.x + c * k * 0.62 - s * 0.16, z = P.pos.z + s * k * 0.62 + c * 0.16;
    officer = G.characters.create({ role: 'cop', seed: 4711 });
    officer.setPose(x, P.pos.y, z, Math.atan2(P.pos.x - x, z - P.pos.z)); officer.play('escort', { fade: 0 });
  }
  function seat(now) {
    for (const c of patrons) c.dispose(); patrons = [];
    room = now; if (!now?.seats?.length) return;
    // Every other chair, so that the player finds a free one.
    now.seats.filter((_, i) => i % 2 === 0).slice(0, 6).forEach((q, i) => { const c = G.characters.create({ seed: 900 + i * 37 }); c.setPose(q.x, q.y ?? now.bounds.floorY + 0.45, q.z, q.heading || 0); c.play('sit', { fade: 0 }); patrons.push(c); });
  }
  return {
    arrest,
    update(dt) {
      if (officer && P.mode !== 'busted') release();
      const now = G.world.interiors?.inside || null; if (now !== room) seat(now);
      officer?.update(dt, 0); for (const c of patrons) c.update(dt, 0);
    },
  };
}

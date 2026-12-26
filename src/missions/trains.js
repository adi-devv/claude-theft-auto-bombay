// The passenger's side of the local trains: ticket, platform names, arrival toasts and the
// wording of the prompts. The trains themselves are LIFE's (`G.trains`), riding is PEOPLE's
// (`G.player.mode === 'train'`). Works, quietly, when either is missing. Owner: PLAY.
export const TICKET = 10;
const STATION = { churchgate: ['Churchgate', 'चर्चगेट'], cst: ['Chhatrapati Shivaji Terminus', 'छत्रपती शिवाजी टर्मिनस'] };

// Where the platforms are: near the walkable end of each line's platform.
export function stationsOf(map) {
  return (map.RAIL || []).filter((r) => r.platform).map((r) => {
    const [a, b] = r.pts, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, at = (s) => ({ x: a[0] + ((b[0] - a[0]) * s) / L, z: a[1] + ((b[1] - a[1]) * s) / L });
    const [name, local] = STATION[r.station] || [r.name, ''];
    return { id: r.station, line: r.name, name, local, ...at(18), end: at(Math.min(L, r.platform.to)), start: at(r.platform.from) };
  });
}

export function createTrainService(G) {
  const P = G.player, stations = stationsOf(G.world.map);
  const ride = { on: false, moved: false, still: 0, x: 0, z: 0, speed: 0, paid: 0, station: null };
  const toPlatform = (s) => {
    const dx = s.end.x - s.start.x, dz = s.end.z - s.start.z, t = Math.max(0, Math.min(1, ((P.pos.x - s.start.x) * dx + (P.pos.z - s.start.z) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(s.start.x + dx * t - P.pos.x, s.start.z + dz * t - P.pos.z);
  };
  const here = (r = 45) => stations.find((s) => toPlatform(s) < r) || null;

  function boarded() {
    Object.assign(ride, { on: true, moved: false, still: 0, x: P.pos.x, z: P.pos.z, speed: 0, station: here() });
    ride.paid = P.cash >= TICKET ? TICKET : 0;
    if (ride.paid) G.combat?.money?.(-TICKET, 'ticket');
    G.ui?.toast?.(ride.paid ? `Second class, ₹${TICKET}` : 'No change for a ticket. Avoid eye contact', ride.paid ? 'info' : 'bad');
    G.audio?.play?.(ride.paid ? 'cash' : 'deny', { gain: 0.5 });
    G.stats.trainRides = (G.stats.trainRides || 0) + 1;
  }
  function arrived() {
    const s = here();
    ride.station = s; ride.moved = false;
    G.ui?.toast?.(s ? `${s.name}${s.local ? ` · ${s.local}` : ''}` : 'End of the line. It goes back the way it came', 'good');
    G.audio?.play?.('stage', { gain: 0.5 });
  }

  return {
    stations, ride, ticket: TICKET, here,
    // The words for PEOPLE's bare "Board" and "Get off".
    label(text) {
      const s = here();
      if (/^board/i.test(text)) return `Board the ${s ? `${s.line.replace(' Line', '')} local` : 'local'} · ₹${TICKET}`;
      if (/^get off/i.test(text)) return s ? `Get off at ${s.id === 'cst' ? 'CST' : s.name}` : text;
      return text;
    },
    update(dt) {
      const on = P.mode === 'train';
      if (on && !ride.on) boarded();
      if (!on) { ride.on = false; return; }
      const v = Math.hypot(P.pos.x - ride.x, P.pos.z - ride.z) / dt;
      ride.x = P.pos.x; ride.z = P.pos.z;
      ride.speed += (v - ride.speed) * Math.min(1, dt * 4);
      if (ride.speed > 3) { if (!ride.moved) ride.station = null; ride.moved = true; ride.still = 0; }
      else if (ride.moved && ride.speed < 0.25 && (ride.still += dt) > 0.4) arrived();
    },
  };
}

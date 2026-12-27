// The passenger's side of the local trains: ticket, platform names, arrival toasts and the
// wording of the prompts. The trains themselves are LIFE's (`G.trains`), riding is PEOPLE's
// (`G.player.mode === 'train'`). Works, quietly, when either is missing. Owner: PLAY.
import { HALTS, along, DECK } from '../world/transit-halts.js';
import { STOPS } from '../world/transit-stops.js';
import { createBoards } from '../world/transit-boards.js';

export const TICKET = 10, RETURN = 15, FINE = 250;
const STATION = { churchgate: ['Churchgate', 'चर्चगेट'], cst: ['Chhatrapati Shivaji Terminus', 'छत्रपती शिवाजी टर्मिनस'] };

// Where the platforms are: near the walkable end of each line's platform.
export function stationsOf(map) {
  const ends = (map.RAIL || []).filter((r) => r.platform).map((r) => {
    const [a, b] = r.pts, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, at = (s) => ({ x: a[0] + ((b[0] - a[0]) * s) / L, z: a[1] + ((b[1] - a[1]) * s) / L });
    const [name, local] = STATION[r.station] || [r.name, ''];
    return { id: r.station, line: r.name, name, local, ...at(18), end: at(Math.min(L, r.platform.to)), start: at(r.platform.from) };
  });
  const halts = (map.RAIL || []).flatMap((r) => (HALTS[r.id] || []).map((q) => { const d = along(r, q.deck + DECK / 2), a = along(r, q.from), b = along(r, q.to), side = q.id === 'marinelines' ? -17 : 17; return { id: q.id, line: r.name, name: q.name, local: q.local, x: d.x + Math.cos(d.h) * side, z: d.z + Math.sin(d.h) * side, start: { x: a.x, z: a.z }, end: { x: b.x, z: b.z } }; }));
  return [...ends, ...halts, ...STOPS.map((s) => ({ id: s.id, line: 'Metro', metro: true, name: `${s.name} metro`, local: s.local, x: s.at[0], z: s.at[1] }))];
}

export function createTrainService(G) {
  const P = G.player, stations = stationsOf(G.world.map).filter((s) => !s.metro);
  const ride = { on: false, moved: false, still: 0, x: 0, z: 0, speed: 0, paid: 0, station: null };
  const toPlatform = (s) => {
    const dx = s.end.x - s.start.x, dz = s.end.z - s.start.z, t = Math.max(0, Math.min(1, ((P.pos.x - s.start.x) * dx + (P.pos.z - s.start.z) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(s.start.x + dx * t - P.pos.x, s.start.z + dz * t - P.pos.z);
  };
  const here = (r = 45) => stations.find((s) => toPlatform(s) < r) || null;

  // Tickets: from a window beforehand, at the door with E, or not at all. Walking in without one
  // is free until a checker works through the coach.
  let ticket = 0, check = 0; const luck = G.rng.stream('ticket-checker');
  const windows = [{ x: -303.2, z: -132.5, id: 'churchgate' }, { x: 262 - 13.8, z: -507, id: 'cst' }, ...stations.filter((s) => HALTS.western.some((q) => q.id === s.id))];
  const boards = createBoards(G, stations, windows);
  const atWindow = () => (P.mode === 'foot' ? windows.find((q) => Math.hypot(q.x - P.pos.x, q.z - P.pos.z) < 2.4) : null);
  function buy() {
    if (ticket) return G.ui?.toast?.('You already have a ticket', 'info');
    if (P.cash < RETURN) return G.ui?.toast?.(`A return is ₹${RETURN}. You are short`, 'bad');
    G.combat?.money?.(-RETURN, 'ticket'); ticket = 2; G.audio?.play?.('cash', { gain: 0.5 }); G.ui?.toast?.('Second class return: good for two rides', 'good'); G.events.emit('train:ticket', { price: RETURN });
  }
  function checker() {
    const f = Math.min(FINE, Math.max(0, P.cash)); if (f) G.combat?.money?.(-f, 'fine'); ride.fined = (ride.fined || 0) + f; ride.free = false;
    G.ui?.toast?.(f ? `Ticket checker! No ticket, fine ₹${f}` : 'Ticket checker! Nothing to take, so you get a lecture', 'bad'); G.audio?.play?.('deny', { gain: 0.6 }); G.events.emit('train:fined', { amount: f });
  }
  function boarded() {
    const how = G.trains?.aboard?.how; ride.free = false;
    Object.assign(ride, { on: true, moved: false, still: 0, x: P.pos.x, z: P.pos.z, speed: 0, station: here() });
    G.stats.trainRides = (G.stats.trainRides || 0) + 1;
    if (ticket) { ticket--; ride.paid = 0; G.ui?.toast?.(ticket ? 'Ticket in hand, one ride left on it' : 'Ticket in hand', 'info'); return; }
    if (how === 'walk') { ride.paid = 0; ride.free = true; check = luck.chance(0.35) ? luck.range(12, 40) : 1e9; G.ui?.toast?.('No ticket. Hope the checker is on another coach', 'info'); return; }
    ride.paid = P.cash >= TICKET ? TICKET : 0; ride.free = !ride.paid; check = luck.chance(0.35) ? luck.range(12, 40) : 1e9;
    if (ride.paid) G.combat?.money?.(-TICKET, 'ticket');
    G.ui?.toast?.(ride.paid ? `Second class, ₹${TICKET}` : 'No change for a ticket. Avoid eye contact', ride.paid ? 'info' : 'bad');
    G.audio?.play?.(ride.paid ? 'cash' : 'deny', { gain: 0.5 });
  }
  function arrived() {
    const s = here();
    ride.station = s; ride.moved = false;
    G.ui?.toast?.(s ? `${s.name}${s.local ? ` · ${s.local}` : ''}` : 'End of the line. It goes back the way it came', 'good');
    G.audio?.play?.('stage', { gain: 0.5 });
  }

  return {
    stations, ride, ticket: TICKET, here, windows, buy, checker,
    offer: () => (atWindow() ? { text: ticket ? 'Ticket window: you have a ticket' : `Buy a return ticket · ₹${RETURN}`, action: buy } : null), // drawn and acted on with the room doors
    get held() { return ticket; },
    // The words for PEOPLE's bare "Board" and "Get off".
    label(text) {
      const s = here();
      if (/^board/i.test(text)) return `Board the ${s ? `${s.line.replace(' Line', '')} local` : 'local'} · ${ticket ? 'ticket in hand' : `₹${TICKET}`}`;
      if (/^get off/i.test(text)) return s ? `Get off at ${s.id === 'cst' ? 'CST' : s.name}` : text;
      return text;
    },
    update(dt) {
      const on = P.mode === 'train';
      boards.update(dt);
      if (on && ride.free && (check -= dt) <= 0) checker();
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

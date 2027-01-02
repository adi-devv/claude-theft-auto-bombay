// Side job s_yacht: lift a yacht from the Gateway moorings and run it up the harbour to a
// buyer off Ballard Pier. Needs VEHICLES' `yacht` type; without it the job is simply not
// offered. ARCHITECTURE.md 12.3. Owner: PLAY.
const B = 'Bosco', K = 'Kabir', U = 'The buyer';
const GATEWAY = { x: 232, z: 540 };
// Down-harbour gates keep the run clear of the Naval dockyard wall; the last one is the buyer.
const GATES = [{ x: 372, z: 500 }, { x: 400, z: 250 }, { x: 420, z: 10 }, { x: 505, z: -130 }];
const BUYER = { x: 500, z: -262 }, ALONGSIDE = 30; // a yacht has no brakes: a wide berth and a gentle pass will do
const FEE = 18000;

export function buildYacht(G, kit) {
  const wet = (x, z) => G.world.surface(x, z) === 'water';
  const available = () => !!G.vehicleSys?.types?.yacht && wet(BUYER.x, BUYER.z);
  const byGateway = (p, r = 170) => Math.hypot(p.x - GATEWAY.x, p.z - GATEWAY.z) < r;
  const mooring = () => {
    let best = null, bd = Infinity;
    for (const m of G.world.spawnPoints?.moorings || []) { const d = Math.hypot(m.x - GATEWAY.x, m.z - GATEWAY.z); if (byGateway(m) && d < bd) { bd = d; best = m; } }
    return best;
  };
  const moored = () => {
    let best = null, bd = Infinity;
    for (const v of G.vehicles) if (v.type === 'yacht' && !v.destroyed && !v.driver && byGateway(v.pos)) { const d = Math.hypot(v.pos.x - G.player.pos.x, v.pos.z - G.player.pos.z); if (d < bd) { bd = d; best = v; } }
    return best;
  };
  const lost = (c) => !c.data.boat || c.data.boat.destroyed || c.data.boat.health <= 0 || !G.vehicles.includes(c.data.boat);
  const aboard = (c) => !!c.data.boat && G.player.vehicle === c.data.boat;

  const def = {
    id: 's_yacht', title: 'Borrowed Tide', giver: B, reward: FEE, side: true,
    start: { ...kit.kerb('pj1', 0.35, 1), radius: 2.2 },
    why: 'Bosco has a buyer for the long white yacht at the Gateway. Take it and sail it up the harbour.',
    blurb: 'Somebody else’s yacht, somebody else’s problem.',
    brief: [
      [B, 'See the long white one at the Gateway steps? Her owner thinks a padlock is a personality.'],
      [K, 'Bosco, I drive a taxi. Taxis do not float.'],
      [B, 'Same thing, wetter. A buyer is waiting off Ballard Pier. Scratches come out of your share.'],
    ],
    stages: [
      {
        goal: 'Get in the white yacht at the Gateway steps',
        enter(c) {
          c.data.boat = moored();
          const m = mooring();
          if (!c.data.boat && m) c.data.boat = c.vehicle('yacht', m, m.heading);
          if (c.data.boat) c.mark(c.data.boat, { kind: 'target', label: 'Yacht', route: false });
        },
        step(c) {
          const v = c.player.vehicle;
          if (v?.type === 'yacht') { c.data.boat = v; return true; }
          if (lost(c)) return { fail: 'The yacht sank' };
          const m = c.markers[0];
          if (m) { m.x = c.data.boat.pos.x; m.z = c.data.boat.pos.z; }
        },
      },
      {
        goal: 'Take her up the harbour to the buyer',
        timer: 270, late: 'You ran out of time and the buyer went home',
        enter(c) {
          c.data.gate = 0; c.data.away = 0; c.data.start = c.data.boat.health;
          G.events.emit('crime', { type: 'theft', severity: 2, x: c.player.pos.x, z: c.player.pos.z, by: 'player' });
          c.wanted(Math.max(2, c.player.wanted));
          c.say(B, 'Alarm! Of course there is an alarm. Straight out, then north, keep off the wall.');
          c.mark(GATES[0], { kind: 'checkpoint', label: 'Channel', radius: 9, route: false, y: 0 });
        },
        step(c, dt) {
          if (lost(c)) return { fail: 'The yacht sank' };
          const last = c.data.gate >= GATES.length;
          c.data.away = aboard(c) ? 0 : c.data.away + dt;
          if (c.data.away > 20) return { fail: 'You left the yacht and let it drift away' };
          c.objectiveText(aboard(c) ? (last && c.at(BUYER, 90) ? 'Slow down beside the buyer' : `Sail to the ${last ? 'buyer' : `next marker: ${c.data.gate + 1} of ${GATES.length}`}`) : 'Get back in the yacht (F)');
          c.bar('hull', 'Hull', c.data.boat.health / 1000, c.data.boat.health > 500 ? 'sea' : 'hibiscus');
          const at = last ? BUYER : GATES[c.data.gate];
          // Passing abeam of a gate counts: this is open water, not a slalom.
          if (!last && (c.at(at, 26) || c.dist(BUYER) < Math.hypot(at.x - BUYER.x, at.z - BUYER.z) - 20)) {
            c.data.gate++; c.unmark(); G.audio?.play?.('checkpoint', {});
            const next = GATES[c.data.gate];
            c.mark(next || BUYER, next ? { kind: 'checkpoint', label: 'Channel', radius: 9, route: false, y: 0 } : { label: 'The buyer', radius: 20, route: false, y: 0 });
            return;
          }
          if (last && aboard(c) && c.at(BUYER, ALONGSIDE) && Math.abs(c.data.boat.speed) < 5) {
            c.data.bonus = Math.round(c.data.boat.health / 1000 * 20) * 200 + (c.player.wanted ? 0 : 2000);
            return true;
          }
        },
      },
    ],
    outro: [[U, 'She is beautiful. I never saw you. I never saw her. What yacht?']],
    // Paid: hand the wheel over and step ashore on the pier road.
    after(c) {
      const p = G.combat?.footpathNear?.(470, -250), v = c.data.boat;
      if (!p) return;
      if (G.player.vehicle) G.playerSys?.exitVehicle?.(true);
      if (G.playerSys?.respawn) G.playerSys.respawn(p.x, p.z, p.heading);
      if (v && G.vehicles.includes(v)) G.vehicleSys?.despawn?.(v);
      G.ui?.toast?.('A dinghy drops you at the pier', 'info');
    },
  };
  return { def, available: () => available() && !!(moored() || mooring()) };
}

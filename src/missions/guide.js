// What to do now, where it is and how far: one answer, shared by the objective line, the
// route, the world pointer, the pause menu and the tickets. Owner: PLAY.
const CALL = { taxi: 'taxi', auto: 'auto-rickshaw', bus: 'bus', scooter: 'scooter', bike: 'motorbike', hatch: 'hatchback', sedan: 'sedan', suv: 'SUV', sports: 'sports car', van: 'van', boat: 'launch', yacht: 'yacht' };
export const callName = (v) => CALL[v?.type] || v?.spec?.name?.toLowerCase() || 'vehicle';

// What to do differently, by what went wrong. First match wins.
const ADVICE = [
  [/entry fee/i, 'Brake before the corner, not in it. A faster car helps: only first and second place pay.'],
  [/left the race|too long to finish/i, 'Stay in the vehicle and drive through every pink flag in order.'],
  [/hospital/i, 'Buy food to heal before you start, and use cover (Q) when they shoot.'],
  [/arrested/i, 'Do not stop near the police. Get out of sight until the beacons go dark.'],
  [/knock/i, 'Brake early for corners. Every knock costs a little, gentle driving costs nothing.'],
  [/too far ahead|lost him/i, 'Keep the target on the minimap, and close the gap as soon as the distance grows.'],
  [/reached Khemka/i, 'Stay within 30 m of him, or bump his car, to wear his nerve down sooner.'],
  [/saw you|spotted/i, 'Keep more than 20 m back. The suspicion meter falls when you give him room.'],
  [/damaged his car/i, 'Follow, do not touch. Leave a car or two between you.'],
  [/wrecked|sank|exploded/i, 'Hits wear a vehicle down until it burns. Slow for junctions and steer away from rammers.'],
  [/police reached/i, 'Stay calm until the lock is open: no shooting and no stolen cars before the door.'],
  [/left .* behind|drift|walked away|empty seat/i, 'Stay close: get back in the vehicle as soon as you can.'],
  [/killed/i, 'Keep people you are helping away from gunfire, and drive gently when they are near.'],
  [/time/i, 'Follow the red route on the minimap and do not stop on the way. The clock is under the objective.'],
];
export const adviceFor = (reason) => ADVICE.find(([re]) => re.test(reason))?.[1] || 'Follow the line at the top left: it always names the next step.';

export function createGuide(G, { story, jobs, yacht, side, next, done, retry }) {
  const P = G.player, view = { mode: 'idle', title: '', text: '', tip: '', dist: null, target: null };
  const straight = (m) => Math.hypot(m.x - P.pos.x, m.z - P.pos.z);
  const find = (id) => story.find((m) => m.id === id) || jobs.find((m) => m.id === id) || (yacht.def.id === id ? yacht.def : null);

  function placeOf(d) {
    if (d.place) return `at ${d.place}`;
    const n = G.world.roadnet.nearest(d.start.x, d.start.z, 60);
    return `on ${n?.road.name || 'the corner'}`;
  }
  const meet = (d) => `Meet ${d.giver} ${placeOf(d)}`;

  // The marker that matters most. `routed`: only one a road leads to.
  function pick(routed = false) {
    let best = null, bd = Infinity, any = null, ad = Infinity;
    for (const m of G.markers) {
      if (m.fixed || !m.blip || m.kind === 'waypoint') continue;
      if (m.first) return m;
      const d = straight(m);
      if (m.route !== false) { if (d < bd) { bd = d; best = m; } } else if (d < ad) { ad = d; any = m; }
    }
    if (best || G.mission.id) return best || (routed ? null : any);
    const m = next();
    if (m) return G.markers.find((q) => q.fixed && q.mission === m.id) || null;
    for (const q of G.markers) if (q.fixed && (q.mission || q.race)) { const d = straight(q); if (d < bd) { bd = d; best = q; } }
    return best;
  }

  function distance(t) {
    if (!t || G.world.interiors?.inside) return null;
    const gps = G.ui?.map?.gps;
    return gps && gps.target === t && gps.pts && !t.moving ? gps.dist : straight(t);
  }

  function nextText() {
    const m = next(), t = m ? null : pick(), d = m || (t?.mission && find(t.mission));
    if (d) return { title: d.title, text: meet(d) };
    if (t?.race) return { title: t.label, text: 'Drive to the pink flag to enter the race' };
    return { title: 'A free night', text: 'Take a taxi and press T to carry fares' };
  }

  // How to live between jobs. Health first: it does not come back by itself.
  function tip() {
    if (P.health < 60) return 'Hurt? Buy food at a cup or bun sign on the map (M)';
    if (P.vehicle && (P.vehicle.type === 'taxi' || P.vehicle.type === 'auto')) return 'Need cash? Press T to pick up a paying passenger';
    if (P.cash < 3000 || (G.stats.missionsPassed || 0) < 2) return 'Need cash? Press T in a taxi or auto, or see Esc, Missions for side jobs';
    return '';
  }

  function update() {
    const wp = G.ui?.map?.gps?.waypoint, r = retry();
    view.tip = '';
    if (G.mission.id) {
      Object.assign(view, { mode: 'job', title: G.mission.title || '', text: G.mission.objective || 'Go to the marker', target: pick() });
    } else if (P.wanted > 0) {
      Object.assign(view, { mode: 'wanted', title: 'Wanted', text: 'Lose the police: stay out of sight until the beacons go dark', target: null });
    } else if (r) {
      Object.assign(view, { mode: 'retry', title: `Job blown: ${r.def.title}`, text: 'Press E to try again', target: null });
    } else if (wp) {
      Object.assign(view, { mode: 'pin', title: wp.track ? wp.label : 'Your map pin', text: wp.goal || 'Follow the purple route', tip: tip(), target: wp });
    } else {
      const n = nextText();
      Object.assign(view, { mode: 'idle', title: `Next: ${n.title}`, text: n.text, tip: tip(), target: pick() });
    }
    view.dist = distance(view.target);
  }

  // Everything there is to do, for the pause menu.
  function board() {
    const out = [], ok = done(), n = next();
    story.forEach((m, i) => out.push({ id: m.id, group: 'story', title: m.title, reward: m.reward, state: ok.has(m.id) ? 'done' : m === n ? 'open' : 'locked', note: ok.has(m.id) ? 'Done' : m === n ? meet(m) : `Locked: finish “${story[i - 1].title}” first` }));
    for (const j of [...jobs, yacht.def]) { const open = j === yacht.def ? yacht.available() : !j.available || j.available(); out.push({ id: j.id, group: 'side', title: j.title, reward: j.reward, state: open ? 'open' : 'locked', note: open ? meet(j) : 'Locked: needs a boat at the Gateway moorings' }); }
    for (const r of side.routes) out.push({ id: `race:${r.id}`, group: 'side', title: r.name, reward: r.prize, state: 'open', note: `Race on ${r.start.road || 'the street'}. Entry ₹${side.entry}` });
    out.push({ id: 'cab', group: 'side', title: 'Taxi fares', reward: 0, state: 'open', note: 'Press T in any taxi or auto' });
    return out;
  }
  function cabs(n = 1) {
    return G.vehicles.filter((v) => (v.type === 'taxi' || v.type === 'auto') && !v.driver && !v.destroyed && v !== P.vehicle).sort((a, b) => straight(a.pos) - straight(b.pos)).slice(0, n);
  }
  // Leads the way to anything on the board. False when it cannot.
  function track(id) {
    const map = G.ui?.map; if (!map || G.mission.id) return false;
    const set = (p, label, goal) => { map.setWaypoint({ x: p.x, z: p.z, label, goal, track: true }); map.updateGps(); return true; };
    const d = find(id), r = side.routes.find((q) => `race:${q.id}` === id);
    if (d && next() === d) { map.setWaypoint(null); map.updateGps(); return true; } // the idle route already leads there
    if (d) return set(d.start, d.title, meet(d));
    if (r) return set(r.start, r.name, 'Bring a vehicle to the pink flag');
    const v = id === 'cab' && cabs()[0];
    return v ? set(v.pos, 'Taxi fares', `Get in the ${callName(v)} (F), then press T`) : false;
  }

  return { view, pick, update, board, track, nextText, cabs, straight, advice: adviceFor };
}

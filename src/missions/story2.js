// The story after the necklace: an old map, a fishing wharf and eleven blocks of ice. Built
// from the same stages as the first five jobs, and tuned to be gentler than the first.
//   Professor D'Mello  keeps the maps at the Town Hall
//   Savitri Tandel     Koli boat owner whose wharf is on the map
//   Viren Shroff       the money behind Khemka, who wants the wharf
//   Inspector Kamat    the honest one
// Owner: PLAY.

const F = 'Firoza', K = 'Kabir', D = 'Professor D’Mello', S = 'Savitri', V = 'Shroff', I = 'Inspector Kamat';

export function buildChapterTwo({ kit, cafe, home, pursuit, wrecked, S: Do, by }) {
  const { kerb, lane, roadDist, along, scene, craft } = kit, G = kit.G;
  // The wall side of a kerb place, looking back at the road.
  const inward = (p, m) => { const q = kit.kerbBy(p), l = Math.hypot(q.x - p.x, q.z - p.z) || 1, x = (q.x - p.x) / l, z = (q.z - p.z) / l; return { x: q.x + x * m, z: q.z + z * m, heading: Math.atan2(-x, z) }; };
  const inRoom = (x, z, heading = 0) => { const b = G.world.interiors.inside.bounds; return { x: (b.minX + b.maxX) / 2 + x, z, heading }; };
  const GANG = { cars: 1, type: 'suv', first: 8, rest: [4, 6], ram: 4, power: 0.3, life: 60 };

  const arrive = (c, p, text, r = 9) => (c.dist(p) < r + 14 && !c.slow ? 'Brake (S) and stop on the marker' : text);
  const board = (type, name, p) => ({
    kind: 'board', goal: `Get in the ${name}`,
    enter(c) { c.keep('car', type, p); if (c.real) c.mark(c.data.car, { kind: 'target', label: name }); },
    step(c) {
      if (wrecked(c.data.car)) return { fail: `The ${name} was wrecked` };
      c.objectiveText(c.player.vehicle && !c.riding(type) ? `Wrong vehicle. Get out (F) and take the ${name}` : `Get in the ${name}`);
      return c.riding(type);
    },
  });
  // Drive somewhere, stop for a moment. The clock, where there is one, forgives a queue.
  const stop = (type, goal, from, p, o = {}) => ({
    kind: o.kind || 'drive', chat: o.chat, goal, late: o.late, lax: o.lax, wheels: type,
    timer: o.late ? () => 110 + roadDist(from, p) / 6.5 : undefined,
    enter(c) {
      c.data.wait = 0; c.mark(p, { radius: 4, label: o.label || goal });
      if (o.wait) c.data.rider = c.person('mission', { ...kit.kerbBy(p), heading: p.heading });
      for (const [who, text] of o.lines || []) c.say(who, text);
      o.enter?.(c);
    },
    step(c, dt) {
      if (c.player.vehicle?.type === type) c.data.car = c.player.vehicle;
      if (wrecked(c.data.car)) return { fail: o.lost || 'The taxi was wrecked' };
      c.objectiveText(c.riding(type) ? (c.data.wait > 0 ? 'Hold still' : arrive(c, p, goal)) : `Get back in the ${type}`);
      const bad = o.each?.(c, dt); if (bad) return { fail: bad };
      c.data.wait = c.riding(type) && c.at(p, 9) && c.slow ? c.data.wait + dt : 0;
      if (c.data.wait > (o.hold || 1)) {
        if (o.wait && c.data.rider) { try { (c.G.pedSys?.despawn || c.G.pedSys?.remove)?.call(c.G.pedSys, c.data.rider); } catch { /* cosmetic */ } c.peds = c.peds.filter((q) => q !== c.data.rider); c.data.rider = null; }
        for (const [who, text] of o.done || []) c.say(who, text);
        o.leave?.(c);
        return true;
      }
    },
  });

  // ------------------------------------------------------------------ m6
  const hall = lane('sbs3', 0.25, 1), flora = lane('vn4', 0.35, -1), ghoda = lane('mg1', 0.6, 1), bunder = lane('csm', 0.7, 1), koli = lane('cc2', 0.45, 1);
  const sheet = (c) => c.bar('map', 'Old map, drive smoothly', c.data.sheet ?? 1, (c.data.sheet ?? 1) < 0.4 ? 'hibiscus' : 'leaf');
  const m6 = {
    id: 'm6_maproom', forgive: true, title: 'The Man from the Map Room', giver: F, reward: 20000, start: cafe, place: 'Café Meherzad',
    why: 'The ledger mentions a lost wharf. Firoza wants you to drive the Professor around to find it on his map.',
    blurb: 'Page forty-one of the ledger, and a professor who has not seen a road since the trams.',
    opening: () => scene('m6-open', cafe, F, [
      { cam: 'wide', lines: [[F, 'You turned to page forty. You did not turn to forty-one.'], [K, 'I was busy being shot at.']] },
      { cam: 'them', anim: 'point', lines: [[F, 'My grandfather’s fish bill. And a wharf nobody can find.'], [F, 'The Professor at the Town Hall might. Be nice. Traffic frightens him.']] },
    ]),
    closing: (c) => scene('m6-close', cafe, D, [
      { cam: 'wide', lines: [[D, 'More bun maska, please. Is it always this loud outside?'], [K, 'This is the quiet part, Professor.']] },
      { cam: 'them', lines: [c.picked('m6.map') === 'fake' ? [D, 'Shroff has my laundry list. In very good handwriting.'] : [D, 'He offered me a marina named after me. I get seasick.'], [K, 'Savitri is coming. Hide the good biscuits.']] },
    ]),
    blown: [[D, 'In 1911 this journey took nine minutes. By horse.'], [K, 'The horse did not have Shroff behind it.']],
    rider: (c) => (c.data.prof ? D : K),
    stages: [
      board('taxi', 'taxi', lane('vn1', 0.76, 1)),
      stop('taxi', 'Collect the Professor from the Town Hall', cafe, hall, { label: 'Town Hall', chat: [[F, 'Thirty steps up to that library. He counts them daily.'], [K, 'What does he do for excitement?'], [F, 'Counts them going down.']] }),
      Do.rummage({
        room: 'library', place: 'the Town Hall library', goal: 'Climb to the library in the Town Hall', look: 'Search the plan chests for the sheet of 1911', id: 'map', finds: 'paper', who: D, key: 'm6.manner',
        // Four plan chests between the reading tables, off the middle aisle.
        spots: () => [[-3.1, 1], [-3.1, -1], [3.8, 1], [3.8, -1]].map(([z, s], i) => ({ ...inRoom(s * 1.75, z, (-s * Math.PI) / 2), name: ['Harbour, 1880', 'Drains', 'Trams', 'Fort and bunders'][i] })),
        inside(c) { c.data.old = c.person('mission', inRoom(0.7, -4.6, Math.PI), { name: D }); c.banter([[D, 'Shh! Oh. It is only a taxi. I filed the 1911 sheet myself.'], [K, 'Wonderful. Where?'], [D, 'In a drawer.']]); },
        nothing: [[D, 'Not that one! That is the harbour before it was wet.'], [D, 'Drains. Magnificent drains. Keep looking.'], [K, 'Tram tickets. Four thousand tram tickets.'], [D, 'Warm, Mr. Sawant. Warm!']],
        lines: [[D, 'That is she! 1911. Do not breathe on her.'], [K, 'It has to go in my taxi, Professor.'], [D, 'I have not been outside in daylight since the trams stopped.']],
        choice: { prompt: 'The Professor is nervous', options: [{ id: 'kind', text: 'Promise to drive like a grandmother' }, { id: 'quick', text: 'Tell him we are being watched. Hurry!' }] },
        then(c, id) { c.data.sheet = id === 'quick' ? 0.8 : 1; c.banter(id === 'quick' ? [[D, 'Watched? By whom? Is it the Asiatic Society?']] : [[D, 'My grandmother raced tongas, Mr. Sawant.']]); },
        leave(c) { const q = c.data.old, i = c.peds.indexOf(q); if (i >= 0) c.peds.splice(i, 1); q?.remove?.(); { const P = c.player, h = P.heading; c.data.prof = c.person('mission', { x: P.pos.x + Math.cos(h) * 1.1, z: P.pos.z + Math.sin(h) * 1.1, heading: h }, { name: D }); } },
      }),
      Do.escort({ name: 'the Professor', who: 'prof', ducks: [[[D, 'What was that?'], [K, 'A pigeon, Professor.']]], enter(c) { c.banter([[D, 'That kerbstone is 1890. That one is a disgrace.']]); } }),
      stop('taxi', 'Drive the old map gently to Flora Fountain', hall, flora, { kind: 'fragile', label: 'Flora Fountain',
        chat: [[D, 'Must you use the horn?'], [K, 'It is how we say good evening.']],
        each(c) { sheet(c); if (c.data.sheet <= 0) return 'Too many knocks: the map is in pieces'; } }),
      Do.bearing({
        goal: 'Sight Flora from the pavement', name: 'the goddess Flora', at: () => by(flora), look: { x: 0, z: 0 },
        enter(c) { c.banter([[D, 'If she faces the wrong way, my sheet is upside down.']]); },
        leave(c) { c.banter([[D, 'She does! So the wharf is south. Drive, drive!'], [K, 'Now who is in a hurry?']]); },
      }),
      stop('taxi', 'Take the last bearing at Apollo Bunder', flora, bunder, { kind: 'fragile', label: 'Apollo Bunder',
        chat: [[D, 'Kala Ghoda. The horse went to the zoo. The name stayed.'], [K, 'My uncle also went to the zoo. They sent him back.']],
        each(c) { sheet(c); if (c.data.sheet <= 0) return 'Too many knocks: the map is in pieces'; } }),
      Do.bearing({
        goal: 'Sight the Gateway', name: 'the great arch', at: () => by(bunder), look: { x: 232, z: 538 },
        enter(c) { c.banter([[D, 'Before the arch, only a fishermen’s jetty stood here.']]); },
        leave(c) { c.banter([[D, 'There! A Koli wharf, granted for ever. With a seal!']]); },
      }),
      Do.talk({
        name: 'the man in the cream suit', who: V, key: 'm6.map', at: () => { const p = by(bunder), h = p.heading; return { x: p.x + Math.sin(h) * 5, z: p.z - Math.cos(h) * 5, heading: h + Math.PI }; },
        lines: [[V, 'Good evening, Professor. That sheet belongs to people who can afford it.'], [K, 'And you are?'], [V, 'The reason your café still had a wall yesterday.']],
        choice: { prompt: 'Shroff wants the map', options: [{ id: 'fake', text: 'Hand him the Professor’s laundry list, folded' }, { id: 'refuse', text: 'Tell him to buy a postcard' }] },
        then(c, id) { if (id === 'refuse') c.data.bonus = 3000; c.banter(id === 'fake' ? [[V, 'Sensible. Good night.'], [D, 'He has my SHIRTS, Mr. Sawant.']] : [[V, 'A comedian. Boys? The taxi.']]); },
      }),
      pursuit({
        goal: 'Drive the Professor to Savitri’s lane in Colaba', label: 'Savitri’s lane', to: koli, near: 16,
        gang: (c) => ({ ...GANG, cars: c.picked('m6.map') === 'refuse' ? 2 : 1, first: c.picked('m6.map') === 'refuse' ? 8 : 16 }),
        lines: [[K, 'Seat belt, Professor.'], [D, 'It is a 1964 taxi. There is barely a seat.'], [F, 'Go to Savitri! Nobody follows strangers into a Koli lane twice.']],
        timer: 240, late: 'You ran out of time and Shroff’s men closed the Causeway',
        check: (c) => (wrecked(c.data.car) ? 'They wrecked the taxi' : !c.riding('taxi') && c.dist(c.data.car) > 60 && 'You left the Professor behind'),
      }),
      stop('taxi', 'Bring the Professor to Café Meherzad', koli, home, { label: 'Café Meherzad', lax: true,
        chat: [[S, 'Whose car was that? It is wearing my cousin’s handcart.'], [S, 'That is my grandmother’s wharf. I am coming for tea. And war.']] }),
    ],
    resume: Object.fromEntries([[2, hall], [3, hall], [4, hall], [5, flora], [6, flora], [7, bunder], [8, bunder], [9, bunder], [10, koli]].map(([k, p]) => [k, (c) => { c.data.sheet = 1; if (k === 3) c.data.prof = c.person('mission', by(hall), {}); else if (k > 3) c.data.prof = {}; c.ride('car', 'taxi', p); }])),
    onCollision(c, k) { if (c.data.sheet !== undefined) { c.data.sheet -= k * 0.7; if ((c.data.gasp = (c.data.gasp || 0) + 1) % 2) c.banter([[D, ['The fold! You have deepened the FOLD!', 'That was a bus, Mr. Sawant. They are quite visible.', 'I have catalogued that noise under “regret”.'][(c.data.gasp >> 1) % 3]]]); } },
  };

  // ------------------------------------------------------------------ m7
  const auction = kerb('cc2', 0.4, 1), jetty = lane('pj1', 0.4, -1), crawford = lane('dn3', 0.62, 1), thana = lane('mg4', 0.8, 1);
  const iceBar = (c) => c.bar('ice', 'Ice left', c.data.ice, c.data.ice > 0.35 ? 'sea' : 'hibiscus');
  const m7 = {
    id: 'm7_ice', forgive: true, title: 'Eleven Blocks of Ice', giver: S, reward: 40000, start: auction,
    why: 'Savitri must sell fish tonight or lose her wharf. She needs her catch at Crawford Market before the ice melts.',
    blurb: 'If the catch does not sell tonight, the wharf is “abandoned” by morning.',
    opening: () => scene('m7-open', auction, S, [
      { cam: 'wide', anim: 'angry', lines: [[S, 'Shroff told the port nobody lands fish here any more.'], [S, 'If I sell nothing tonight, his paper becomes true.']] },
      { cam: 'me', mine: 'shrug', lines: [[K, 'So we sell some fish.'], [S, 'Four hundred kilos. Eleven blocks of ice. Across all of Fort.']] },
      { cam: 'them', anim: 'handover', lines: [[S, 'Take the van. Do not take the scenic route.']] },
    ]),
    closing: (c) => scene('m7-close', cafe, S, [
      { cam: 'wide', anim: 'laugh', lines: [[S, 'First boat tomorrow is named after your taxi. It also leaks.'], [K, 'I only came in for change of five hundred.']] },
      { cam: 'them', lines: [c.picked('m7.shroff') === 'name' ? [S, 'Shroff is being photographed. From the front and the side.'] : [S, 'Shroff is buying fish from me now. Double price.'], [S, 'Fish on the house. My fish. Firoza’s gravy.']] },
    ]),
    blown: [[S, 'You know who eats warm pomfret? Cats. Only cats.'], [K, 'The van smells of defeat. Also surmai.']],
    rider: S,
    stages: [
      board('van', 'van', lane('cc2', 0.55, 1)),
      stop('van', 'Back the van up to the harbour wall', auction, jetty, { label: 'The catch', lost: 'The van was wrecked', enter(c) { c.data.ice = 1; },
        chat: [[S, 'You drive like my third cousin.'], [K, 'Is that good?'], [S, 'He drives a boat.']] }),
      Do.timing({
        goal: 'Load the catch: press E when the bar turns green', needle: 'The winch', done: 'Crates aboard', label: 'The winch', place: 'the winch', n: 5, wide: 0.16, see: (c) => c.data.winch?.root.position, at: () => by(jetty), lax: true,
        check(c) { const k = c.data.k; if (k?.v !== undefined) c.data.winch?.swing(k.v); },
        enter(c) { c.data.ice = 1; c.data.winch = craft.winch(craft.rel(inward(jetty, 0), 0.4, 0, 2.6)); c.banter([[S, 'Wait for the swing. Then grab. Not before! NOT before!']]); },
        hit(c, n) { c.data.winch.land(); c.player.character?.gesture?.('give'); if (n === 2) c.banter([[S, 'Pomfret, surmai. And one very angry crab.']]); if (n === 4) c.banter([[K, 'The crab is loose.'], [S, 'The crab is management.']]); },
        slip(c, n) { c.data.winch.slip(); c.data.knocks = Math.min(0.3, (c.data.knocks || 0) + 0.04); if (n < 3) c.banter([[S, 'In the CRATE, Kabby! Not in the harbour!']]); },
      }),
      stop('van', 'Get the catch to Crawford Market before the ice melts', jetty, crawford, { kind: 'fragile', label: 'Crawford Market', hold: 2, chat: [[S, 'Every bump is one fish I must apologise to.'], [K, 'What do you say to them?'], [S, 'Sorry. In Marathi. They understand.']], late: 'You ran out of time and the ice melted', lost: 'The van was wrecked with the catch inside',
        enter(c) { c.data.full = c.timer; },
        // Melting is the clock made visible; knocks cost the bonus, never the job.
        each(c) { c.data.ice = Math.max(0.02, c.timer / c.data.full - (c.data.knocks || 0)); iceBar(c); },
        leave(c) { c.data.bonus = Math.round(c.data.ice * 20) * 250; },
      }),
      Do.bid({
        goal: 'Sell the catch at the auction', floor: () => inward(crawford, 1.5), at: () => { const p = craft.rel(inward(crawford, 1.5), 2.3, 0, -0.6); return { x: p.x, z: p.z }; }, lax: true,
        lots: [{ name: 'pomfret', from: 6000, yes: ['Auctioneer', 'Pomfret, gone! To the gentleman with no eyebrows.'], no: [S, 'They walked off! Greedy, Kabby. Greedy.'] }, { name: 'surmai', from: 4000, yes: ['Auctioneer', 'Surmai, sold! Do not smell it, madam, BUY it.'], no: [S, 'Half price? My grandmother is watching!'] }, { name: 'angry crab', from: 1500, yes: ['Auctioneer', 'One crab, sold! Sir, count your fingers.'], no: [K, 'Nobody wants the crab. The crab knows.'] }],
        enter(c) { c.banter([['Auctioneer', 'Fresh from the Koli wharf! WHICH wharf? THE wharf!']]); },
        leave(c) { c.data.bonus = (c.data.bonus || 0) + Math.round(c.data.takings / 10); c.banter([[S, 'A bill of sale! With today’s date!'], [V, 'Paper gets lost, madam. Boys?']]); },
      }),
      pursuit({
        goal: 'Take the bill of sale to Inspector Kamat at Azad Maidan', label: 'Inspector Kamat', to: thana, gang: GANG, near: 14,
        lines: [[S, 'An inspector at Azad Maidan reads things. To the END!'], [K, 'An honest one? Does she know?']],
        timer: 240, late: 'You ran out of time and the Inspector went home',
        check: (c) => (wrecked(c.data.car) ? 'The van was wrecked with the bill of sale inside' : !c.riding('van') && c.dist(c.data.car) > 60 && 'You left the van and the bill of sale behind'),
      }),
      Do.talk({
        name: 'Inspector Kamat', who: I, key: 'm7.shroff', at: () => by(thana), lax: true,
        lines: [[I, 'A grant from 1911. A sale from tonight. I enjoy a file.'], [I, 'Three gentlemen followed you into a police station. Whose are they?']],
        choice: { prompt: 'The Inspector is waiting', options: [{ id: 'name', text: 'Give her Viren Shroff’s name' }, { id: 'deal', text: 'Keep it quiet: Shroff can owe you one' }] },
        then(c, id) { if (id === 'deal') c.data.bonus = (c.data.bonus || 0) + 5000; c.banter(id === 'name' ? [[I, 'Finally. I bought a new pen for this.']] : [[I, 'I did not hear that. I heard you NOT say it.']]); },
      }),
      stop('van', 'Take the good news to Café Meherzad', thana, home, { label: 'Café Meherzad', lax: true, lost: 'The van was wrecked',
        chat: [[I, 'And, Mr. Sawant? Amber is not a suggestion.'], [S, 'I like her. She frightens me.']] }),
    ],
    resume: Object.fromEntries([[2, jetty], [3, jetty], [4, crawford], [5, crawford], [6, thana], [7, thana]].map(([k, p]) => [k, (c) => { c.ride('car', 'van', p); c.data.ice = 1; }])),
    onCollision(c, k) { if (c.data.ice !== undefined) c.data.knocks = Math.min(0.5, (c.data.knocks || 0) + k * 0.4); },
  };
  return [m6, m7];
}

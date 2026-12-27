// The story after the necklace: an old map, a fishing wharf and eleven blocks of ice. Built
// from the same stages as the first five jobs, and tuned to be gentler than the first.
//   Professor D'Mello  keeps the maps at the Town Hall
//   Savitri Tandel     Koli boat owner whose wharf is on the map
//   Viren Shroff       the money behind Khemka, who wants the wharf
//   Inspector Kamat    the honest one
// Owner: PLAY.

const F = 'Firoza', K = 'Kabir', D = 'Professor D’Mello', S = 'Savitri', V = 'Shroff', I = 'Inspector Kamat';

export function buildChapterTwo({ kit, cafe, home, pursuit, wrecked }) {
  const { kerb, lane, roadDist } = kit;
  const GANG = { cars: 1, type: 'suv', first: 8, rest: [4, 6], ram: 4, power: 0.3, life: 60 };

  const arrive = (c, p, text, r = 9) => (c.dist(p) < r + 14 && !c.slow ? 'Brake (S) and stop on the marker' : text);
  const board = (type, name, p) => ({
    goal: `Get in the ${name}`,
    enter(c) { c.keep('car', type, p); if (c.real) c.mark(c.data.car, { kind: 'target', label: name }); },
    step(c) {
      if (wrecked(c.data.car)) return { fail: `The ${name} was wrecked` };
      c.objectiveText(c.player.vehicle && !c.riding(type) ? `Wrong vehicle. Get out (F) and take the ${name}` : `Get in the ${name}`);
      return c.riding(type);
    },
  });
  // Drive somewhere, stop for a moment. The clock, where there is one, forgives a queue.
  const stop = (type, goal, from, p, o = {}) => ({
    goal, late: o.late, lax: o.lax, wheels: type,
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
      o.each?.(c, dt);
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
  const m6 = {
    id: 'm6_maproom', forgive: true, title: 'The Man from the Map Room', giver: F, reward: 20000, start: cafe, place: 'Café Meherzad',
    why: 'The ledger mentions a lost wharf. Firoza wants you to drive the Professor around to find it on his map.',
    blurb: 'Page forty-one of the ledger, and a professor who has not seen a road since the trams.',
    brief: [
      [F, 'You turned to page forty, Kabby. You did not turn to page forty-one.'],
      [K, 'What is on forty-one?'],
      [F, 'My grandfather’s fish bill. And a wharf that nobody can find. The Professor at the Town Hall might. Be nice, he is shy of traffic.'],
    ],
    stages: [
      board('taxi', 'taxi', lane('vn1', 0.76, 1)),
      stop('taxi', 'Collect the Professor from the Town Hall', cafe, hall, { label: 'Town Hall', wait: true,
        done: [[D, 'Is this the taxi? Good. The map is from 1911. Drive slowly, it has never been outdoors.'], [D, 'First, the fountain. If the goddess faces the wrong way, the whole sheet is upside down.']] }),
      stop('taxi', 'Stop by Flora Fountain so he can take a bearing', hall, flora, { label: 'Flora Fountain',
        done: [[D, 'She faces the way she should. So the wharf is south. Kala Ghoda next, please. I need a corner older than I am.']] }),
      stop('taxi', 'Stop at Kala Ghoda for the second bearing', flora, ghoda, { label: 'Kala Ghoda',
        done: [[D, 'The horse went to the zoo, the name stayed behind. That is how this city keeps its records.'], [K, 'And the third corner, Professor?'], [D, 'The Bunder. Before the arch, there was only a fishermen’s jetty.']] }),
      stop('taxi', 'Take the last bearing at Apollo Bunder', ghoda, bunder, { label: 'Apollo Bunder',
        done: [[D, 'There! A Koli wharf, granted for ever, with a seal. And it has the sea all to itself.'], [V, 'Good evening, Professor. That sheet belongs to people who can afford it. Drive on, taxi, and leave him here.']] }),
      pursuit({
        goal: 'Drive the Professor to Savitri’s lane in Colaba', label: 'Savitri’s lane', to: koli, gang: GANG, near: 16,
        lines: [[K, 'Seat belt, Professor.'], [D, 'It is a 1964 taxi. There is no seat belt. There is barely a seat.'], [F, 'Go to Savitri on the Causeway! Nobody follows a stranger into a Koli lane twice.']],
        timer: 240, late: 'You ran out of time and Shroff’s men closed the Causeway',
        check: (c) => (wrecked(c.data.car) ? 'They wrecked the taxi' : !c.riding('taxi') && c.dist(c.data.car) > 60 && 'You left the Professor behind'),
      }),
      stop('taxi', 'Bring the Professor to Café Meherzad', koli, home, { label: 'Café Meherzad', lax: true,
        lines: [[S, 'Whose car was that? It has my cousin’s handcart on its bonnet now. Show me this map.'], [S, 'That is my grandmother’s wharf. Tell Firoza I am coming for tea, and for a fight.']] }),
    ],
    resume: Object.fromEntries([[2, hall], [3, flora], [4, ghoda], [5, bunder], [6, koli]].map(([k, p]) => [k, (c) => c.ride('car', 'taxi', p)])),
    outro: [[D, 'I should like the bun maska again, please. Is it always this loud outside?'], [F, 'This is the quiet part of the evening, Professor.']],
  };

  // ------------------------------------------------------------------ m7
  const auction = kerb('cc2', 0.4, 1), jetty = lane('pj1', 0.4, -1), crawford = lane('dn3', 0.62, 1), thana = lane('mg4', 0.8, 1);
  const iceBar = (c) => c.bar('ice', 'Ice left', c.data.ice, c.data.ice > 0.35 ? 'sea' : 'hibiscus');
  const m7 = {
    id: 'm7_ice', forgive: true, title: 'Eleven Blocks of Ice', giver: S, reward: 40000, start: auction,
    why: 'Savitri must sell fish tonight or lose her wharf. She needs her catch at Crawford Market before the ice melts.',
    blurb: 'If the catch does not sell tonight, the wharf is “abandoned” by morning.',
    brief: [
      [S, 'Shroff has told the port that nobody lands fish here any more. If my catch misses the market tonight, his paper becomes true.'],
      [K, 'So we sell some fish.'],
      [S, 'Four hundred kilos of it, on eleven blocks of ice, across the whole of Fort. Take the van. Do not take the scenic route.'],
    ],
    stages: [
      board('van', 'van', lane('cc2', 0.55, 1)),
      stop('van', 'Load the catch at the harbour wall', auction, jetty, { label: 'The catch', hold: 2.5, lost: 'The van was wrecked',
        enter(c) { c.data.ice = 1; }, done: [[S, 'Pomfret, surmai, one very angry crab. Crawford Market, Kabby. The ice is already crying.']] }),
      stop('van', 'Get the catch to Crawford Market before the ice melts', jetty, crawford, { label: 'Crawford Market', hold: 2, late: 'You ran out of time and the ice melted', lost: 'The van was wrecked with the catch inside',
        enter(c) { c.data.full = c.timer; },
        // Melting is the clock made visible; knocks cost the bonus, never the job.
        each(c) { c.data.ice = Math.max(0.02, c.timer / c.data.full - (c.data.knocks || 0)); iceBar(c); },
        leave(c) { c.data.bonus = Math.round(c.data.ice * 20) * 250; },
        done: [[S, 'Sold! All of it! Even the crab, to a man who will regret it. Now I have a bill of sale with today’s date.'], [V, 'A bill of sale is one sheet of paper. Paper gets lost. Boys?']] }),
      pursuit({
        goal: 'Take the bill of sale to Inspector Kamat at Azad Maidan', label: 'Inspector Kamat', to: thana, gang: GANG, near: 14,
        lines: [[S, 'There is an inspector at Azad Maidan who reads things. All the way to the end! Go to her.']],
        timer: 240, late: 'You ran out of time and the Inspector went home',
        check: (c) => (wrecked(c.data.car) ? 'The van was wrecked with the bill of sale inside' : !c.riding('van') && c.dist(c.data.car) > 60 && 'You left the van and the bill of sale behind'),
      }),
      stop('van', 'Take the good news to Café Meherzad', thana, home, { label: 'Café Meherzad', lax: true, lost: 'The van was wrecked',
        lines: [[I, 'A grant from 1911, a sale from tonight, and three gentlemen who followed you into a police station. I do enjoy a complete file.'], [I, 'The wharf stays a wharf. And, Mr. Sawant? Amber is not a suggestion.']] }),
    ],
    resume: Object.fromEntries([[2, jetty], [3, crawford], [4, thana]].map(([k, p]) => [k, (c) => { c.ride('car', 'van', p); c.data.ice = 1; }])),
    onCollision(c, k) { if (c.data.ice !== undefined) c.data.knocks = Math.min(0.5, (c.data.knocks || 0) + k * 0.4); },
    outro: [[S, 'First boat back tomorrow is named after your taxi. It also leaks.'], [F, 'Sit, all of you. Fish on the house. Her house. My gravy.'], [K, 'I only came in for change of a five hundred.']],
  };
  return [m6, m7];
}

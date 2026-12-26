// The story: one monsoon night, one café, one necklace. Everybody here is fictional.
//   Kabir "Kabby" Sawant  the player, a night-shift taxi driver
//   Firoza Meherzad       runs Café Meherzad, knows everything
//   Bosco Pinto           panel beater, getaway expert, bad jokes
//   Nalini Rege           retired lock engineer
//   Tuli Khemka           property shark who wants the café flattened
// Owner: PLAY.

const F = 'Firoza', B = 'Bosco', N = 'Nalini', K = 'Kabir', T = 'Khemka';

export function buildStory(kit) {
  const { kerb, lane, node, path, roadDist } = kit;
  const cafe = kerb('vn1', 0.7, 1);

  // Shared pieces.
  const getRide = (goal = 'Get a vehicle') => ({ goal, step: (c) => c.riding() });
  const wreckedOrGone = (v) => v && (v.destroyed || v.health <= 0);

  // ------------------------------------------------------------------ m1
  const drops = [
    { p: lane('mg1', 0.42, 1), who: 'the night desk at Kala Ghoda', line: [K, 'Two kheema, one berry pulao. Hot. Mostly.'] },
    { p: lane('dn2', 0.55, 1), who: 'the arcade watchmen on D. N. Road', line: ['Watchman', 'You are early! Nobody is ever early.'] },
    { p: lane('bp1', 0.5, 1), who: 'the crane crew at Ballard Pier', line: ['Crane crew', 'Still steaming. Tell Firoza she is a national treasure.'] },
  ];
  const m1 = {
    id: 'm1_delivery', title: 'Hot Tiffin, Cold Rain', giver: F, reward: 3000, start: cafe,
    blurb: 'Three dinners, one kaali-peeli, no excuses.',
    brief: [
      [F, 'Kabby! The delivery boy has eloped. Three dinners, and the rain is coming.'],
      [K, 'I drive a taxi, Firoza aunty, not a kitchen.'],
      [F, 'Tonight you drive my kitchen. Take the kaali-peeli outside. And do NOT spill the dal.'],
    ],
    stages: [
      {
        goal: 'Get in the kaali-peeli',
        enter(c) { const p = lane('vn1', 0.76, 1); c.data.taxi = c.vehicle('taxi', p, p.heading); c.data.spill = 0; if (c.real) c.mark(c.data.taxi, { kind: 'target', label: 'Taxi' }); },
        step(c) { if (wreckedOrGone(c.data.taxi)) return { fail: 'The taxi is a write-off' }; return c.riding('taxi'); },
      },
      ...drops.map((d, i) => ({
        goal: `Deliver to ${d.who}`,
        timer: (c) => 26 + roadDist(i ? drops[i - 1].p : cafe, d.p) / 9.5 + (c.data.left || 0) * 0.5,
        late: 'Dinner went cold',
        enter(c) { c.mark(d.p, { radius: 4, label: 'Delivery' }); c.data.wait = 0; },
        step(c, dt) {
          const v = c.player.vehicle;
          if (v?.type === 'taxi') c.data.taxi = v;
          if (wreckedOrGone(c.data.taxi)) return { fail: 'The dinners are on fire' };
          c.objectiveText(c.riding('taxi') ? `Deliver to ${d.who}` : 'Get back in a taxi');
          c.bar('dal', 'Dal intact', 1 - c.data.spill, c.data.spill > 0.6 ? 'hibiscus' : 'leaf');
          if (c.data.spill >= 1) return { fail: 'You spilled the dal. All of it' };
          if (c.riding('taxi') && c.at(d.p, 7) && c.slow) c.data.wait += dt; else c.data.wait = 0;
          if (c.data.wait > 1) { c.say(...d.line); c.data.left = c.timer; return true; }
        },
      })),
      {
        goal: 'Take the empties back to Café Meherzad',
        timer: (c) => 32 + roadDist(drops[2].p, cafe) / 9.5 + (c.data.left || 0) * 0.5,
        late: 'Firoza locked up and went home',
        enter(c) { c.mark(lane('vn1', 0.7, 1), { radius: 4, label: 'Café Meherzad' }); },
        step(c) {
          if (wreckedOrGone(c.data.taxi)) return { fail: 'The taxi is a write-off' };
          if (c.data.spill >= 1) return { fail: 'You broke every plate she owns' };
          if (c.at(lane('vn1', 0.7, 1), 8) && c.slow) { c.data.bonus = Math.round((1 - c.data.spill) * 20) * 50; return true; }
        },
      },
    ],
    onCollision(c, impulse) { c.data.spill = Math.min(1, (c.data.spill || 0) + Math.min(0.3, impulse)); },
    outro: [[F, 'All three? And change from the till? Sit. Eat. I have a bigger problem than dinner.']],
  };

  // ------------------------------------------------------------------ m2
  const m2start = kerb('mc1', 0.35, 1);
  const m2path = () => path([lane('md2', 0.12, 1, 1), node('md_vn'), node('md_princess'), node('md_chowpatty'), node('mk_opera'), node('mk_marinelines'), node('metro'), node('cst'), node('dn_pm'), node('flora'), node('kalaghoda'), node('regal'), node('mc_mantralaya')], { lane: 1, vmax: 27 });
  const m2 = {
    id: 'm2_chase', title: 'Sparrow in a White Sedan', giver: B, reward: 8000, start: m2start,
    blurb: 'A courier has the café’s stolen lease. Catch the sparrow.',
    brief: [
      [B, 'See the white sedan at the signal? That is Khemka’s courier. Everyone calls him Sparrow.'],
      [K, 'What is he carrying?'],
      [B, 'Firoza’s original lease. No lease, no café. Take my bike. Try to return it as one piece.'],
    ],
    stages: [
      {
        goal: 'Get on Bosco’s bike, or any wheels',
        enter(c) {
          const p = lane('mc1', 0.42, -1), pts = m2path();
          c.vehicle('bike', p, p.heading);
          c.data.car = c.vehicle('sedan', pts[0], Math.atan2(pts[2].x - pts[0].x, -(pts[2].z - pts[0].z)), { driver: 'mission', color: 0xf2f0ea });
          c.data.drv = c.drive(c.data.car, pts, { cruise: 0 });
          c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Sparrow' });
        },
        step: (c) => c.riding() || (c.dist(c.data.car) < 25),
      },
      {
        goal: 'Run Sparrow off the road',
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Sparrow' }); c.data.press = 0; c.data.lost = 0; c.say(K, 'Pull over, Sparrow! I only want the paperwork!'); },
        step(c, dt) {
          const { car, drv } = c.data, d = c.dist(car);
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          // Keeps ahead, but never so far that the chase is hopeless.
          drv.cruise = Math.min(8 + c.t * 3, d > 110 ? 13 : d > 60 ? 18 : d < 14 ? 24 : 21);
          const near = d < 11;
          c.data.press = Math.min(1, Math.max(0, c.data.press + (near ? dt / 11 : -dt / 40)));
          const dmg = 1 - Math.max(0, car.health - 350) / 650;
          c.bar('nerve', 'Sparrow’s nerve', 1 - Math.max(c.data.press, dmg), 'hibiscus');
          c.data.lost = d > 230 ? c.data.lost + dt : 0;
          c.objectiveText(d > 170 ? 'Sparrow is getting away!' : 'Run Sparrow off the road');
          if (c.data.lost > 7) return { fail: 'Sparrow flew' };
          if (drv.done) return { fail: 'Sparrow reached Khemka’s people' };
          if (c.data.press >= 1 || dmg >= 1) { drv.stopped = true; return true; }
        },
      },
      {
        goal: 'Grab the lease from the sedan',
        timer: 60, late: 'Sparrow caught his breath and ran',
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'The lease' }); c.say('Sparrow', 'Okay, okay! Take it! I only do this for the travel allowance!'); },
        step(c) {
          const { car, drv } = c.data; drv.stopped = true;
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          if (c.dist(car) < 4.6 && Math.abs(car.speed || 0) < 2) { c.toast('Got the lease', 'good'); c.data.drv.stopped = true; return true; }
        },
      },
      {
        goal: 'Bring the lease to Café Meherzad',
        enter(c) { c.mark(cafe, { label: 'Café Meherzad' }); },
        step: (c) => c.at(cafe, 7) && c.slow,
      },
    ],
    outro: [[F, 'My grandfather’s signature. And a chutney stain. Yes, this is the real one.'], [F, 'Khemka will try again. I want to know who he pays.']],
  };

  // ------------------------------------------------------------------ m3
  const m3start = kerb('dn3', 0.72, 1);
  const meet = lane('rk1', 0.55, 1);
  const gallery = lane('mg1', 0.84, 1);
  const m3 = {
    id: 'm3_tail', title: 'Three Cars Back', giver: F, reward: 15000, start: m3start,
    blurb: 'Follow the bagman. Not too close. Not too far.',
    brief: [
      [F, 'Khemka’s bagman buys mangoes at Crawford every night. In December. Think about that.'],
      [K, 'So I follow the mangoes.'],
      [F, 'Three cars back, Kabby. If he sees you, he goes home and we learn nothing.'],
    ],
    stages: [
      {
        ...getRide('Get a vehicle and stay out of sight'),
        enter(c) {
          const p = lane('dn3', 0.62, -1); c.vehicle('hatch', p, p.heading);
          const pts = path([lane('dn3', 0.5, -1), node('cst'), node('dn_hs'), node('dn_pm'), node('sbs_pm'), node('sbs_ballard'), node('be_s'), meet], { lane: 0, vmax: 15 });
          c.data.car = c.vehicle('suv', pts[0], Math.atan2(pts[2].x - pts[0].x, -(pts[2].z - pts[0].z)), { driver: 'mission', color: 0x1b1d24 });
          c.data.drv = c.drive(c.data.car, pts, { cruise: 0 });
          c.mark(c.data.car, { kind: 'target', label: 'Bagman', beam: false });
        },
      },
      {
        goal: 'Tail the bagman',
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Bagman', beam: false }); c.data.sus = 0; c.data.lost = 0; c.data.drv.cruise = 9.5; },
        step(c, dt) {
          const { car, drv } = c.data, d = c.dist(car);
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          drv.cruise = d > 85 ? 7 : 9.5;
          const close = d < 15 ? 1 : d < 24 ? 0.35 : 0;
          c.data.sus = Math.min(1, Math.max(0, c.data.sus + (close ? close * dt / 4.5 : -dt / 14)));
          c.data.lost = d > 120 ? Math.min(1, c.data.lost + dt / 9) : Math.max(0, c.data.lost - dt / 4);
          c.bar('sus', 'Suspicion', c.data.sus, c.data.sus > 0.6 ? 'hibiscus' : 'lamp');
          c.bar('lost', 'Losing him', c.data.lost, 'sea');
          c.objectiveText(d < 24 ? 'Too close. Drop back' : d > 100 ? 'Too far. Close the gap' : 'Tail the bagman');
          if (car.destroyed || car.health < 700) return { fail: 'You were meant to follow him, not redecorate his car' };
          if (c.data.sus >= 1) return { fail: 'The bagman spotted you' };
          if (c.data.lost >= 1) return { fail: 'You lost the bagman' };
          if (drv.done) return true;
        },
      },
      {
        goal: 'Photograph the handover from a distance',
        timer: 60, late: 'The meeting is over',
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Handover', beam: false }); c.data.shots = 0; c.data.sus = 0; c.data.drv.stopped = true; c.say(T, 'The auction is Friday. By Saturday that café is a parking lot.'); },
        step(c, dt) {
          const d = c.dist(c.data.car);
          if (d < 12) c.data.sus += dt / 2.5; else c.data.sus = Math.max(0, c.data.sus - dt / 8);
          if (d >= 12 && d < 55 && c.slow) c.data.shots += dt / 7;
          c.bar('film', 'Film exposed', c.data.shots, 'leaf');
          c.objectiveText(d < 18 ? 'Back off, he will see the lens' : d > 55 ? 'Get closer to the meeting' : c.slow ? 'Hold still, keep shooting' : 'Stop the vehicle to shoot');
          if (c.data.sus >= 1) return { fail: 'Khemka waved at the camera' };
          if (c.data.shots >= 1) return true;
        },
      },
      {
        goal: 'Take the film to Nalini at Kala Ghoda',
        enter(c) { c.mark(gallery, { radius: 4, label: 'Nalini' }); },
        step: (c) => c.at(gallery, 8) && c.slow,
      },
    ],
    outro: [[N, 'That is the Lamplight Necklace on his table. He is pawning it to buy your street.'], [N, 'I designed the lock it sleeps behind. I have always regretted how good it is.']],
  };

  // ------------------------------------------------------------------ m4
  const m4start = kerb('mg1', 0.78, 1), house = kerb('kd1', 0.5, -1, 1.2), safe = lane('pj2', 0.55, -1);
  const m4 = {
    id: 'm4_heist', title: 'The Lamplight Necklace', giver: N, reward: 75000, start: m4start,
    blurb: 'Eleven seconds of silence, then a great deal of noise.',
    brief: [
      [N, 'Dubash Auction Rooms, side door. The lock takes eleven seconds if your hands are steady.'],
      [K, 'And after eleven seconds?'],
      [N, 'After that it takes every constable in Fort. Bosco has left a fast car round the corner.'],
    ],
    stages: [
      {
        goal: 'Go to the side door of the Dubash Auction Rooms',
        enter(c) { c.mark(house, { radius: 2, label: 'Side door' }); const p = lane('kd1', 0.72, 1); c.data.car = c.vehicle('sports', p, p.heading, { color: 0x8c1d2f }); c.give('pistol', 36); },
        step: (c) => c.at(house, 3) && c.player.mode !== 'driving',
      },
      {
        goal: 'Hold E to open the lock',
        enter(c) { c.data.m = c.mark(house, { radius: 2, label: 'Side door' }); c.data.lock = 0; },
        step(c, dt) {
          const here = c.at(house, 3.4) && c.player.mode !== 'driving', on = here && c.G.input.down('interact');
          if (on) { c.data.lock += dt / 11; if (Math.floor(c.data.lock * 11 / 0.55) !== Math.floor((c.data.lock - dt / 11) * 11 / 0.55)) c.G.audio?.play?.('tick', { gain: 0.5 }); }
          c.bar('lock', 'Lock', c.data.lock, 'lamp');
          c.objectiveText(here ? 'Hold E to open the lock' : 'Go back to the side door');
          if (c.player.wanted >= 2 && c.data.lock < 1) return { fail: 'The police got here before the necklace got out' };
          if (c.data.lock >= 1) { c.say(N, 'That is my girl. Now run.'); return true; }
        },
      },
      {
        goal: 'Get to Bosco’s car',
        timer: 75, late: 'Fort is sealed. You waited too long',
        enter(c) {
          c.wanted(3); c.G.audio?.play?.('alarm', { x: house.x, z: house.z });
          c.data.guards = [[2.2, 5], [-3, 6]].map(([a, b]) => c.person('thug', { x: house.x + a, z: house.z + b, heading: 0 }, { hostile: true, armed: 'pistol' }));
          if (c.real) c.mark(c.data.car, { kind: 'target', label: 'Getaway car' });
        },
        step(c) { if (wreckedOrGone(c.data.car) && !c.riding()) return { fail: 'The getaway car did not get away' }; return c.riding(); },
      },
      {
        goal: 'Lose the police',
        enter(c) { c.data.cool = 0; c.say(B, 'Take the small lanes! Or a respray, if you find a friendly garage!'); },
        step(c, dt) {
          // Without a police system the heat fades once the player is well clear of Fort.
          if (!c.G.wantedSys && c.dist(house) > 220) { c.data.cool += dt; if (c.data.cool > 6) { c.data.cool = 0; c.wanted(Math.max(0, c.player.wanted - 1)); } }
          return c.player.wanted === 0 && c.t > 1;
        },
      },
      {
        goal: 'Bring the necklace to the seafront house',
        enter(c) { c.mark(safe, { radius: 4, label: 'Safe house' }); },
        step(c) {
          c.objectiveText(c.player.wanted ? 'Lose the police first' : 'Bring the necklace to the seafront house');
          return c.at(safe, 8) && c.slow && !c.player.wanted;
        },
      },
    ],
    outro: [[N, 'Look at it. A hundred and forty lamps, like the Drive after rain.'], [B, 'Khemka just rang me. He is not a poetry person.']],
  };

  // ------------------------------------------------------------------ m5
  const m5start = kerb('cc1', 0.45, 1), shed = kerb('bp1', 0.62, 1), jetty = { x: 184, z: 520 };
  const m5 = {
    id: 'm5_finale', title: 'High Tide at Apollo Bunder', giver: B, reward: 250000, start: m5start,
    blurb: 'Khemka has Firoza’s ledger and a launch waiting at the Gateway.',
    brief: [
      [B, 'Khemka’s men lifted the café ledger. Ninety years of debts, favours and recipes.'],
      [K, 'Where?'],
      [B, 'His shed at Ballard Pier. And his launch leaves the Gateway at high tide. So, you know. Hurry.'],
    ],
    stages: [
      {
        goal: 'Reach Khemka’s shed at Ballard Pier',
        timer: () => 45 + roadDist(m5start, shed) / 9, late: 'The shed is empty. They have gone',
        enter(c) { c.give('shotgun', 18); c.give('pistol', 36); c.player.armour = 100; const p = lane('cc1', 0.52, 1); c.vehicle('sedan', p, p.heading); c.mark(shed, { radius: 4, label: 'The shed' }); },
        step: (c) => c.at(shed, 16),
      },
      {
        goal: 'Deal with Khemka’s crew',
        enter(c) {
          const at = [0.5, 0.56, 0.66, 0.72, 0.8];
          c.data.crew = at.map((f, i) => c.person('thug', kerb('bp1', f, i % 2 ? 1 : -1, 1.6), { hostile: true, armed: i === 2 ? 'shotgun' : 'pistol' }));
          c.say(T, 'It is the taxi driver! Somebody refuse him a fare!');
        },
        step(c) {
          const left = c.data.crew.filter((q) => c.alive(q));
          c.objectiveText(`Deal with Khemka’s crew · ${left.length} left`);
          c.unmark(); for (const q of left) c.mark(q, { kind: 'target', label: 'Crew', beam: false, radius: 0.8, route: false, glyph: 'person' });
          if (c.dist(shed) > 260) return { fail: 'You left the ledger behind' };
          return c.t > 0.5 && left.length === 0;
        },
      },
      {
        goal: 'Stop Khemka before he reaches the Gateway',
        enter(c) {
          const pts = path([lane('bp1', 0.9, 1), node('be_se'), node('sbs_ballard'), node('horniman'), node('sbs_liongate'), node('regal'), node('apollo_n')], { lane: 0, vmax: 24 });
          c.data.car = c.vehicle('suv', pts[0], Math.atan2(pts[2].x - pts[0].x, -(pts[2].z - pts[0].z)), { driver: 'mission', color: 0xd8c27a });
          c.data.drv = c.drive(c.data.car, pts, { cruise: 0 }); c.data.press = 0;
          c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Khemka' });
          c.say(T, 'Drive! Not that way! The OTHER sea!');
        },
        step(c, dt) {
          const { car, drv } = c.data, d = c.dist(car);
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          drv.cruise = Math.min(4 + c.t * 1.2, d > 120 ? 11 : d < 14 ? 20 : 17);
          c.data.press = Math.min(1, Math.max(0, c.data.press + (d < 11 ? dt / 13 : -dt / 50)));
          const dmg = 1 - Math.max(0, car.health - 350) / 650;
          c.bar('nerve', 'Khemka’s nerve', 1 - Math.max(c.data.press, dmg), 'hibiscus');
          if (c.data.press >= 1 || dmg >= 1 || drv.done) { drv.stopped = true; c.data.caught = !drv.done; return true; }
        },
      },
      {
        goal: 'Reach the launch at the Gateway before it sails',
        timer: (c) => 40 + roadDist(c.player.pos, jetty) / 8, late: 'The launch sailed with the ledger',
        enter(c) { c.data.drv.stopped = true; c.mark(jetty, { radius: 3.5, label: 'The launch' }); c.say(T, c.data.caught ? 'Keep the car! I still have the boat!' : 'Cast off! Cast off, you donkeys!'); },
        step: (c) => c.at(jetty, 6),
      },
      {
        goal: 'Take the ledger home to Café Meherzad',
        enter(c) { c.mark(cafe, { label: 'Café Meherzad' }); c.say(T, 'Take it! It is only recipes!'); c.say(K, 'You should have read the recipes, Tuli.'); },
        step: (c) => c.at(cafe, 7) && c.slow,
      },
    ],
    outro: [[F, 'Page forty. His grandfather’s unpaid bill, 1938. With interest, we own his building.'], [K, 'So who is flattening whom?'], [F, 'Nobody. It is a good building. Sit. Bun maska for everybody.']],
  };

  return [m1, m2, m3, m4, m5];
}

// The story: one monsoon night, one café, one necklace. Everybody here is fictional.
//   Kabir "Kabby" Sawant  the player, a night-shift taxi driver
//   Firoza Meherzad       runs Café Meherzad, knows everything
//   Bosco Pinto           panel beater, getaway expert, bad jokes
//   Nalini Rege           retired lock engineer
//   Tuli Khemka           property shark who wants the café flattened
// The jobs after the fifth are in story2.js; everybody's card is in cast.js. Owner: PLAY.
import { buildChapterTwo } from './story2.js';
import { buildChapterThree } from './story3.js';
import { createStages } from './engine.js';
import { chapterKit } from './story3-kit.js';
import { THING } from './stagecraft.js';

const HALF = Math.PI / 2, F = 'Firoza', B = 'Bosco', N = 'Nalini', K = 'Kabir', T = 'Khemka';

export function buildStory(kit) {
  const { kerb, lane, node, path, roadDist } = kit;
  const cafe = kerb('vn1', 0.7, 1), S = createStages(kit), { along, scene, craft } = kit, T3 = chapterKit(kit.G, kit, S);
  const by = (p) => ({ ...kit.kerbBy(p), heading: p.heading || 0 });

  // Shared pieces.
  const arrive = (c, p, text, r = 9) => (c.dist(p) < r + 14 && !c.slow ? 'Brake (S) and stop on the marker' : text);
  const getRide = (goal = 'Get a vehicle') => ({ kind: 'board', goal, step: (c) => c.riding() });
  const wreckedOrGone = (v) => v && (v.destroyed || v.health <= 0);
  // The lane nearest a place, for putting a job's vehicle back on the road at a checkpoint.
  const inLane = (p) => { const [r, f] = kit.near(p); return lane(r, f, 1); };
  const home = lane('vn1', 0.7, 1); // in the lane outside the café, clear of the kerb and its tree

  // Khemka's cars are on the player's tail: reach a place they will not follow to, or wreck them all.
  const pursuit = ({ goal, to, label, gang, lines = [], timer, late, check, enter, near = 14 }) => ({
    kind: 'pursuit', goal, lax: true, timer, late, wheels: true,
    enter(c) {
      const p = typeof to === 'function' ? to(c) : to;
      c.data.refuge = p; enter?.(c); c.data.gang = c.gang(typeof gang === 'function' ? gang(c) : gang); c.mark(p, { radius: 5, label });
      for (const [who, text] of lines) c.say(who, text);
    },
    step(c, dt) {
      const bad = check?.(c, dt); if (bad) return { fail: bad };
      const n = c.data.gang.live;
      c.objectiveText(n ? `${goal}. ${n} car${n > 1 ? 's' : ''} chasing you` : goal);
      if (c.at(c.data.refuge, near) || (n === 0 && c.t > 4)) { c.toast(n ? 'They will not follow you here' : 'Nobody left on your tail', 'good'); c.callOff(); return true; }
    },
  });
  // Gunmen to be dealt with; `next` text for the counter.
  const firefight = (goal, enter, o = {}) => ({
    kind: 'fight', goal, ...o, enter,
    step(c) {
      const left = c.data.crew.alive;
      c.objectiveText(`${goal}: ${left.length} left`);
      { const e = c.dist(c.data.field); if (c.data.near === c.data.field && e > 130) c.bar('field', 'Leaving the fight', e / 260, 'hibiscus', `${Math.round(e)} of 260 m`); else c.nobar('field'); }
      c.unmark(); for (const q of left) c.mark(q, { kind: 'target', label: 'Gunman', beam: false, radius: 0.8, route: false, glyph: 'person' });
      const d = c.dist(c.data.field); if (d < 70) c.data.near = c.data.field;
      if (d > 55) c.mark(c.data.field, { radius: 4, label: goal });
      if (c.data.near === c.data.field && d > 260) return { fail: o.left || 'You walked away from the fight and left it behind' };
      if (c.t > 0.5 && left.length === 0) { c.callOff(); return true; }
    },
  });

  // Steel in the doors: gunfire does a third of the harm to the car and less than half to whoever is in it.
  const plate = (car) => {
    const harm = car?.damage;
    if (harm && !car.plated) { car.plated = true; car.damage = function (n, info) { return harm.call(this, info?.kind === 'bullet' ? n * 0.15 : n, info); }; }
  };

  // Every number that sets how hard a mission is. `drive` is metres a second the clock allows for.
  const TUNE = {
    m1: { slack: 75, drive: 8, carry: 0.25, gang: { cars: 2, type: 'suv', first: 6, rest: [3, 5], ram: 6, power: 0.4 } },
    m2: { tire: 150, gang: { cars: 2, type: 'sedan2', first: 5, close: 3, ram: 3, rest: [3, 5], spread: 0.06, power: 0.35 } },
    m3: { cruise: 9.5, guest: 1000, gang: { cars: 2, type: 'suv', first: 5, rest: [3, 5], ram: 5, power: 0.5 } },
    m4: { stars: 2, vest: 40, guards: { skill: 0.04, power: 0.5 }, gang: { cars: 3, type: 'suv', first: 4, rest: [3, 5], ram: 6, power: 0.5 } },
    m5: { armour: 80, first: { skill: 0.036, power: 0.7 }, second: { skill: 0.03, power: 0.72 }, vest: 70, jetty: { skill: 0.028, power: 0.45, health: 70 }, escort: { cars: 1, type: 'suv', back: 40, first: 5, rest: [2.6, 4.2], ram: 5, power: 0.5 }, stars: 2 },
  };

  // ------------------------------------------------------------------ m1
  const drops = [
    { p: lane('mg1', 0.42, 1), who: 'the night desk at Kala Ghoda', line: [K, 'Two kheema, one berry pulao. Hot. Mostly.'] },
    { p: lane('dn2', 0.55, 1), who: 'the arcade watchmen on D. N. Road', line: ['Watchman', 'You are early! Nobody is ever early.'] },
    { p: lane('bp1', 0.5, 1), who: 'the crane crew at Ballard Pier', line: ['Crane crew', 'Still steaming. Tell Firoza she is a national treasure.'] },
  ];
  // The dinners ride on the roof rack, where everybody can see how it is going.
  const stack = (c) => {
    const v = c.data.taxi; if (!v || v.ghost) return;
    c.data.stack ||= craft.onto(v, [[0, 0.02, 0, 1.1, 0.04, 1.3, '#23282c'], ...[-0.28, 0, 0.28].flatMap((x, i) => [...Array(i === 1 ? 4 : 3)].map((_, k) => ({ c: [x, 0.12 + k * 0.15, 0, 0.13, 0.14, k % 2 ? '#e2e6e8' : '#b9c0c6'] }))), [0, 0.3, 0, 0.9, 0.03, 0.02, '#d9a93c'], [0, 0.3, 0.15, 0.95, 0.05, 0.03, '#b3261e']]);
    c.data.stack.set(v, (v.spec?.height || 1.5) + 0.02, Math.sin(c.total * 9) * 0.03 * Math.min(1, Math.abs(v.speed || 0) / 8) + (c.data.spill || 0) * 0.22);
  };
  const dinner = (i) => ({
    kind: 'fragile', goal: `Deliver to ${drops[i].who}`, wheels: 'taxi',
    chat: i ? [[K, 'A policeman with a spoon. This city has everything.']] : [[F, 'Slow on the corners! That dal took six hours.'], [K, 'The road took sixty years and look at it.']],
    // Enough for a queue, not for every red light as well.
    timer: (c) => TUNE.m1.slack + roadDist(i ? drops[i - 1].p : cafe, drops[i].p) / TUNE.m1.drive + (c.data.left || 0) * TUNE.m1.carry,
    late: 'You ran out of time and the dinner went cold',
    enter(c) { c.mark(drops[i].p, { radius: 4, label: 'Delivery' }); c.data.wait = 0; },
    step(c, dt) {
      const v = c.player.vehicle;
      if (v?.type === 'taxi') c.data.taxi = v; stack(c);
      if (wreckedOrGone(c.data.taxi)) return { fail: 'The taxi was wrecked with the dinners inside' };
      c.objectiveText(c.riding('taxi') ? arrive(c, drops[i].p, `Deliver dinner ${i + 1} of 3 to ${drops[i].who}. Drive smoothly`) : 'Get back in a taxi');
      c.bar('dal', 'Dal intact', 1 - c.data.spill, c.data.spill > 0.6 ? 'hibiscus' : 'leaf');
      if (c.data.spill >= 1) return { fail: 'Too many knocks: all the dal was spilled' };
      if (c.riding('taxi') && c.at(drops[i].p, 9) && c.slow) c.data.wait += dt; else c.data.wait = 0;
      if (c.data.wait > 1) { c.say(...drops[i].line); c.data.left = c.timer; return true; }
    },
  });
  const m1 = {
    id: 'm1_delivery', forgive: true, title: 'Hot Tiffin, Cold Rain', giver: F, reward: 3000, start: cafe, place: 'Café Meherzad',
    why: 'Firoza’s delivery boy has quit. She needs three hot dinners across town before they go cold.',
    blurb: 'Three dinners, one kaali-peeli, and somebody in the mirror.',
    opening: () => scene('m1-open', cafe, F, [
      { cam: 'wide', lines: [[F, 'Kabby! My delivery boy has eloped. With my scooter.'], [K, 'Congratulations to the scooter.']] },
      { cam: 'them', anim: 'point', lines: [[F, 'Kala Ghoda, the arcade, the crane crew. Hot, tonight, all three.'], [K, 'I drive a taxi, Firoza aunty. Not a kitchen.']] },
      { cam: 'me', anim: 'handover', mine: 'shrug', lines: [[F, 'Tonight you drive my kitchen. And do NOT spill the dal.']] },
    ]),
    closing: (c) => scene('m1-close', cafe, F, [
      { cam: 'wide', lines: [[F, 'All three? And plates I recognise? Sit. Eat.'], [K, c.data.combo > 3 ? 'The arcade watchmen want to adopt me.' : 'The arcade watchmen timed me. Harshly.']] },
      { cam: 'them', anim: 'talk', lines: [c.picked('m1.havaldar') === 'share' ? [F, 'And you fed a policeman. Good. That comes back.'] : [F, 'And the havaldar? I hear everything, Kabby.'], [F, 'Now. I have a bigger problem than dinner.']] },
    ]),
    blown: [[F, 'Kabby. The dinner had one job. You had one job.'], [K, 'Tell them it is a deconstructed thali.']],
    rider: K,
    stages: [
      {
        kind: 'board', chat: [[K, 'Dal on the back seat. Nobody brakes, nobody breathes.']], goal: 'Get in the black and yellow taxi',
        enter(c) { const p = lane('vn1', 0.76, 1); c.keep('taxi', 'taxi', p); c.data.spill = 0; if (c.real) c.mark(c.data.taxi, { kind: 'target', label: 'Taxi' }); },
        step(c) {
          if (wreckedOrGone(c.data.taxi)) return { fail: 'The taxi was wrecked' };
          c.objectiveText(c.player.vehicle && !c.riding('taxi') ? 'Wrong vehicle. Get out (F) and take the black and yellow taxi' : 'Get in the black and yellow taxi');
          return c.riding('taxi');
        },
      },
      dinner(0),
      // The constable on the corner has smelled the food.
      S.talk({
        name: 'the hungry havaldar', who: 'Havaldar Pawar', key: 'm1.havaldar', at: by(drops[0].p), lax: true,
        lines: [['Havaldar Pawar', 'No parking. Also, is that berry pulao?'], [K, 'It is evidence, sir.'], ['Havaldar Pawar', 'Then I must examine it. With a spoon.']],
        choice: { prompt: 'The havaldar is hungry', options: [{ id: 'share', text: 'Give him the spare pulao' }, { id: 'pay', text: 'Slip him ₹200 for the parking' }, { id: 'bluff', text: 'Tell him it belongs to the Commissioner' }] },
        then(c, id) {
          if (id === 'pay') c.G.combat?.money?.(-Math.min(200, c.player.cash), 'bribe');
          c.banter(id === 'share' ? [['Havaldar Pawar', 'You are a public servant. Anyone bothers you, call.']] : id === 'pay' ? [['Havaldar Pawar', 'Two hundred? In this economy? Go, go.']] : [['Havaldar Pawar', 'The Commissioner is my wife’s brother. He is vegetarian.'], [K, 'Then I should really hurry.']]);
        },
      }),
      dinner(1),
      S.combo({
        goal: 'Run five hot boxes to the arcade watchmen', tables: true, lax: true, beat: 9, timer: 100, late: 'You ran out of time and the boxes went cold',
        stops: () => [[4, 'the bookstall', 'Hot! Who let you be on time?'], [15, 'the bank door', 'Is that mango pickle? I can guard you also.'], [26, 'the shoe shop', 'Nobody has run on this footpath since 1983.'], [37, 'the chemist', 'Kheema! The chemist says no. I say yes.'], [48, 'the corner gate', 'Tell Firoza I will marry her cook.']].map(([m, name, t]) => ({ ...along('dn2', 0.55, 1, m - 48), name, line: ['Watchman', t] })),
        enter(c) { c.data.spill *= 0.7; c.banter([[K, 'Five watchmen, five boxes, two knees. Run.']]); },
        leave(c) { c.data.runs = c.data.combo * 100; },
      }),
      pursuit({
        goal: 'Dinner 3 of 3: get it to the crane crew, they will block the road', label: 'Crane crew', to: drops[2].p,
        gang: (c) => ({ ...TUNE.m1.gang, cars: c.picked('m1.havaldar') === 'share' ? 1 : 2 }),
        lines: [['Khemka’s man', 'Mr. Khemka is hungry too. Leave the taxi and walk.'], [K, 'It is a taxi, uncle. Leaving is what it does.']],
        timer: 300, late: 'You ran out of time and Khemka’s men boxed you in',
        check: (c) => (stack(c), wreckedOrGone(c.data.taxi)) ? 'They wrecked the taxi' : c.riding('taxi') ? (c.bar('dal', 'Tiffin box intact', 1 - c.data.spill, c.data.spill > 0.6 ? 'hibiscus' : 'leaf'), c.data.spill >= 1 && 'Too many knocks: every plate is broken') : c.dist(c.data.taxi) > 60 && 'You left the taxi and the tiffin box behind',
        enter: (c) => { c.data.spill *= 0.4; if (c.picked('m1.havaldar') === 'share') c.banter([['Havaldar Pawar', 'One black car stopped. Its papers are smudged. By me.']]); },
      }),
      {
        goal: 'Take the empty boxes back to Café Meherzad', lax: true, wheels: true, // the night's trouble is over
        chat: [['Crane crew', 'Still steaming! We dropped a container behind you. Oops.'], [K, 'Who sends two cars after a tiffin?'], [F, 'A man who wants my street. Come home, Kabby.']],
        enter(c) { c.mark(home, { radius: 4, label: 'Café Meherzad' }); },
        step(c) {
          stack(c); if (wreckedOrGone(c.data.taxi)) return { fail: 'The taxi was wrecked' };
          c.objectiveText(arrive(c, home, 'Take the empty boxes back to Café Meherzad', 10));
          c.bar('dal', 'Plates unbroken', 1 - c.data.spill, c.data.spill > 0.6 ? 'hibiscus' : 'leaf'); // only the bonus rides on these now
          if (c.at(home, 10) && c.slow) { c.data.bonus = Math.round((1 - c.data.spill) * 20) * 50 + (c.data.runs || 0); return true; }
        },
      },
    ],
    resume: Object.fromEntries([[2, drops[0].p], [3, drops[0].p], [4, drops[1].p], [5, drops[1].p], [6, drops[2].p]].map(([k, p]) => [k, (c, old) => { c.ride('taxi', 'taxi', p); c.data.spill = Math.min(0.4, old.spill || 0); }])),
    onCollision(c, impulse) {
      c.data.spill = Math.min(1, (c.data.spill || 0) + impulse);
      if (c.data.spill > 0.6 && !c.data.warned) { c.data.warned = true; c.banter([[K, 'Easy. That was the dal.']]); }
    },
  };

  // ------------------------------------------------------------------ m2
  const m2start = kerb('mc1', 0.35, 1);
  const m2path = () => path([lane('md2', 0.12, 1, 1), node('md_vn'), node('md_princess'), node('md_chowpatty'), node('mk_opera'), node('mk_marinelines'), node('metro'), node('cst'), node('dn_pm'), node('flora'), node('kalaghoda'), node('regal'), node('mc_mantralaya')], { lane: 1, vmax: 27 });
  const unseen = (G, v) => { const e = G.camera.matrixWorld.elements; return (v.pos.x - e[12]) * -e[8] + (v.pos.z - e[14]) * -e[10] < 0; }; // behind the camera
  const m2 = {
    id: 'm2_chase', forgive: true, title: 'Sparrow in a White Sedan', giver: B, reward: 8000, start: m2start,
    why: 'Khemka’s courier, Sparrow, has stolen the café’s lease. Bosco wants you to catch him and take it back.',
    blurb: 'A courier has the café’s stolen lease. Catch the sparrow.',
    opening: () => scene('m2-open', m2start, B, [
      { cam: 'wide', anim: 'lean', lines: [[B, 'White sedan at the signal. Khemka’s courier. Everyone calls him Sparrow.'], [K, 'Because he is small?']] },
      { cam: 'them', anim: 'point', lines: [[B, 'Because he leaves a mess everywhere. He has Firoza’s original lease.'], [K, 'No lease, no café.']] },
      { cam: 'me', anim: 'handover', lines: [[B, 'Take my bike. Return it as one piece. One, Kabby.']] },
    ]),
    closing: (c) => scene('m2-close', cafe, F, [
      { cam: 'wide', anim: 'handover', lines: [[F, 'Grandfather’s signature. And a chutney stain. Yes, the real one.'], [K, c.picked('m2.sparrow') === 'threat' ? 'Sparrow is upset with me.' : 'Sparrow sends his love. And a bill.']] },
      { cam: 'them', lines: [[F, 'Khemka will try again. I want to know who he pays.'], [F, 'And Kabby? You smell of clutch.']] },
    ]),
    blown: [[B, 'My grandmother rides faster. She is dead, Kabby.'], [K, 'Do not say one word, Bosco.']],
    stages: [
      {
        kind: 'board', goal: 'Get on Bosco’s motorbike',
        enter(c) {
          const p = lane('mc1', 0.42, -1), pts = m2path();
          c.keep('bike', 'bike', p);
          c.data.car = c.vehicle('sedan', pts[0], Math.atan2(pts[2].x - pts[0].x, -(pts[2].z - pts[0].z)), { driver: 'mission', color: 0xf2f0ea });
          c.data.drv = c.drive(c.data.car, pts, { cruise: 0 });
          if (c.real) c.mark(c.data.bike, { kind: 'target', label: 'Bosco’s bike' });
          c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Sparrow', beam: false, moving: true, route: !c.real });
        },
        step: (c) => c.riding() || (c.dist(c.data.car) < 25),
      },
      {
        kind: 'chase', lax: true, /* swapping cars in a jam is part of the job */ chat: [[B, 'Second gear sticks. Kick it. Kick it with love.'], ['Sparrow', 'Is that Bosco’s bike? You poor man!']], goal: 'Chase the white sedan and stay within 30 m', wheels: true,
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Sparrow', moving: true }); c.data.press = 0; c.data.lost = 0; c.say(K, 'Pull over, Sparrow! I only want the paperwork!'); },
        step(c, dt) {
          const { car, drv } = c.data, d = c.dist(car);
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          // Keeps ahead, but never so far that the chase is hopeless.
          drv.cruise = Math.min(8 + c.t * 2, d > 230 ? 0.8 : d > 170 ? 3 : d > 110 ? 5 : d > 60 ? 8 : d < 14 ? 15 : 13) * (c.t > TUNE.m2.tire ? Math.max(0.5, 0.8 - (c.t - TUNE.m2.tire) / 500) : 1); // and he tires, more and more
          c.data.press = Math.min(1, Math.max(0, c.data.press + (d < 14 ? dt / 10 : d < 30 ? dt / 32 : -dt / 80)));
          const dmg = 1 - Math.max(0, car.health - 350) / 650;
          c.bar('nerve', 'Sparrow’s nerve (wear it to 0)', 1 - Math.max(c.data.press, dmg), 'hibiscus');
          c.data.lost = d > 320 ? c.data.lost + dt : 0;
          if (d > 320) c.bar('lost', 'Sparrow escapes in', 1 - c.data.lost / 34, 'hibiscus', `${Math.ceil(34 - c.data.lost)} s`); else c.nobar('lost');
          c.objectiveText(d > 180 ? 'Sparrow is getting away. Catch up with the white sedan' : d > 30 ? 'Chase the white sedan and get within 30 m' : 'Stay close or bump his car until he gives up');
          if (c.data.lost > 34) return { fail: 'Sparrow got too far ahead and escaped' };
          if (drv.done) return { fail: 'Sparrow reached Khemka’s people' };
          if (c.data.press >= 1 || dmg >= 1) { drv.stopped = true; return true; }
        },
      },
      S.footchase({
        goal: 'Run and catch Sparrow', name: 'Sparrow', has: 'paper',
        stalls: (c, pts) => [1, 2, 3].map((i) => ({ ...pts[i], heading: (pts[i].heading || 0) + 0.3 * i })), oops: [['Sparrow', 'Sorry! Sorry, uncle! Put it on Khemka’s bill!'], [K, 'He is billing it to Khemka. I like him.'], ['Sparrow', 'Who puts guavas in a ROAD?']],
        leave(c) { const p = c.data.sparrow?.pos; if (p) craft.cut(c, 'sparrow', { x: p.x + 2.6, y: craft.ground({ x: p.x, z: p.z }) + 1.5, z: p.z + 2.2 }, { x: p.x, y: craft.ground({ x: p.x, z: p.z }) + 1.2, z: p.z }, 1.5); }, as: 'sparrow', lax: true, timer: 150, late: 'You ran out of time and Sparrow ran off with the lease',
        path(c) { c.data.drv.stopped = true; const [id, f] = kit.near(c.data.car.pos), up = f < 0.5 ? 1 : -1; return [0, 11, 22, 33, 44, 33, 22, 11].map((m) => along(id, f, 1, 4 + up * m)); },
        enter(c) { c.banter([['Sparrow', 'You cannot catch me! I did cross-country for St. Xavier’s!'], [K, 'He left the engine running. Such manners.']]); },
      }),
      S.talk({
        name: 'Sparrow', keep: 'sparrow', key: 'm2.sparrow', lax: true, at: (c) => ({ x: c.data.sparrow?.pos.x ?? c.data.car.pos.x, z: c.data.sparrow?.pos.z ?? c.data.car.pos.z }),
        lines: [['Sparrow', 'Stitch! Stitch! Okay, I surrender to your terrible fitness.'], [K, 'The lease.'], ['Sparrow', 'He pays me two thousand a week. You pay me with what?']],
        choice: { prompt: 'Sparrow has the lease', options: [{ id: 'free', text: 'Take it and let him run' }, { id: 'pay', text: 'Pay him ₹1,500 to change sides' }, { id: 'threat', text: 'Threaten to tell his mother' }] },
        then(c, id) {
          c.toast('Got the lease, and half of Sparrow’s vada pav: +35 health', 'good');
          c.player.health = Math.min(c.player.maxHealth || 100, c.player.health + 35); // food before the shooting starts
          if (id === 'pay') c.G.combat?.money?.(-Math.min(1500, c.player.cash), 'bribe');
          c.banter(id === 'pay' ? [['Sparrow', 'Partner! Look behind the mangoes at Crawford. That is all I say.']] : id === 'threat' ? [['Sparrow', 'Not Mummy! Take it! But Khemka hears about this.']] : [['Sparrow', 'You are a strange thief, brother. I will remember.']]);
        },
      }),
      pursuit({
        goal: 'Drive the lease to the police post', label: 'Police post', gang: (c) => ({ ...TUNE.m2.gang, cars: c.picked('m2.sparrow') === 'pay' ? 1 : 2 }),
        // The nearest one that is still a proper drive away.
        to: (c) => [lane('mg4', 0.8, 1), lane('sbs5', 0.5, 1), lane('md3', 0.75, 1), lane('cc2', 0.5, 1)].map((p) => [roadDist(c.player.pos, p), p]).sort((a, b) => Math.abs(a[0] - 900) - Math.abs(b[0] - 900))[0][1],
        lines: [['Sparrow', 'A tip, friend. Those cars are not mine. They shoot.'], [B, 'Go where the constables drink tea! Khemka hates witnesses!']],
        timer: 200, late: 'You ran out of time and they took the lease back',
      }),
      {
        goal: 'Bring the lease to Café Meherzad', lax: true, wheels: true,
        chat: [[B, 'I can hear my bike from here. She is crying.'], [K, 'That is the exhaust.'], [B, 'What have you done to the EXHAUST?']],
        timer: (c) => 420 + roadDist(c.player.pos, home) / 7, late: 'You ran out of time: the registrar has gone home',
        enter(c) { c.mark(home, { radius: 4, label: 'Café Meherzad' }); },
        step(c) { c.objectiveText(arrive(c, home, 'Bring the lease to Café Meherzad', 8)); return c.at(home, 8) && c.slow; },
      },
    ],
    resume: { 3: (c, old) => { c.data.car = old.car; c.ride('bike', 'bike', old.car ? inLane(old.car.pos) : lane('mc1', 0.42, -1)); }, 4: (c, old) => { c.data.car = old.car; c.ride('bike', 'bike', old.car ? inLane(old.car.pos) : lane('mc1', 0.42, -1)); }, 5: (c, old) => c.ride('bike', 'bike', old.refuge ? inLane(old.refuge) : home) },
  };

  // ------------------------------------------------------------------ m3
  const m3start = kerb('dn3', 0.72, 1);
  const meet = lane('rk1', 0.55, 1);
  const churchgate = inLane({ x: -300, z: -100 });
  const dutt = { ...kerb('sv1', 0.4, -1, 1), stop: lane('sv1', 0.4, -1) };
  const m3 = {
    id: 'm3_tail', forgive: true, title: 'Three Cars Back', giver: F, reward: 15000, start: m3start,
    why: 'Firoza wants to know who Khemka pays. Follow his bagman to the meeting without being seen.',
    blurb: 'Follow the bagman. Not too close. Not too far.',
    opening: (c) => scene('m3-open', m3start, F, [
      { cam: 'wide', lines: [[F, 'Khemka’s bagman buys mangoes here every night. In December.'], [K, c.picked('m2.sparrow') === 'pay' ? 'Sparrow said to look behind the mangoes.' : 'So I follow the mangoes.']] },
      { cam: 'them', anim: 'point', lines: [[F, 'Three cars back. If he sees you, we learn nothing.'], [K, 'He will see a taxi driver. Nobody sees taxi drivers.']] },
    ]),
    closing: (c) => scene('m3-close', { x: c.player.pos.x, z: c.player.pos.z, heading: c.player.heading }, N, [
      { cam: 'wide', anim: 'look-around', lines: [[N, 'Platform two. Nobody looks at anybody here. Show me.'], [N, 'That is the Lamplight Necklace on his table.'], [N, 'He is pawning it to buy your street.']] },
      { cam: 'them', lines: [[K, c.picked('m3.dutt') === 'books' ? 'And Dutt gave us both sets of books.' : 'Dutt will sleep behind a locked door tonight.'], [N, 'I built the lock it sleeps behind. I regret how good it is.']] },
    ]),
    blown: [[F, 'He saw you? You wore the yellow shirt, didn’t you.'], [K, 'He turned round. Who turns ROUND?']],
    rider: K,
    stages: [
      {
        ...getRide('Get in the parked hatchback, or any vehicle'),
        enter(c) {
          const p = lane('dn3', 0.62, -1); c.keep('hatch', 'hatch', p);
          const pts = path([lane('dn3', 0.5, -1), node('cst'), node('dn_hs'), node('dn_pm'), node('sbs_pm'), node('sbs_ballard'), node('be_s'), meet], { lane: 0, vmax: 15 });
          c.data.car = c.vehicle('suv', pts[0], Math.atan2(pts[2].x - pts[0].x, -(pts[2].z - pts[0].z)), { driver: 'mission', color: 0x1b1d24 });
          c.data.drv = c.drive(c.data.car, pts, { cruise: 0 });
          if (c.real) c.mark(c.data.hatch, { kind: 'target', label: 'Hatchback' });
          c.mark(c.data.car, { kind: 'target', label: 'Bagman', beam: false, moving: true, route: !c.real });
        },
      },
      {
        kind: 'tail', chat: [[K, 'Four dozen Alphonso. The man is a criminal and an optimist.'], [F, 'He indicates before turning. Definitely not from here.']], goal: 'Follow the black SUV: keep 20 to 110 m back', wheels: true,
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Bagman', beam: false, moving: true }); c.data.sus = 0; c.data.lost = 0; c.data.drv.cruise = TUNE.m3.cruise; },
        step(c, dt) {
          const { car, drv } = c.data, d = c.dist(car);
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          drv.cruise = d > 122 ? 0 : d > 110 ? 1 : d > 80 ? 4.5 : TUNE.m3.cruise; // he dawdles: the mangoes are heavy
          const close = d < 12 ? 1 : d < 20 ? 0.35 : 0;
          c.data.sus = Math.min(1, Math.max(0, c.data.sus + (close ? close * dt / 6 : -dt / 12)));
          c.data.lost = d > 140 ? Math.min(1, c.data.lost + dt / 30) : Math.max(0, c.data.lost - dt / 4);
          c.bar('sus', 'Suspicion', c.data.sus, c.data.sus > 0.6 ? 'hibiscus' : 'lamp');
          c.bar('lost', 'Losing him (over 140 m)', c.data.lost, 'sea');
          c.bar('gap', 'Distance, keep 20 to 110 m', d / 140, d < 20 || d > 110 ? 'hibiscus' : 'leaf', `${Math.round(d)} m`);
          c.objectiveText(d < 20 ? 'Too close. Slow down and drop back' : d > 110 ? 'Too far. Speed up and close the gap' : 'Follow the black SUV: keep 20 to 110 m back');
          if (car.destroyed || car.health < 700) return { fail: 'You damaged his car, so he knew he was followed' };
          if (c.data.sus >= 1) return { fail: 'The bagman spotted you' };
          if (c.data.lost >= 1) return { fail: 'You fell too far back and lost him' };
          if (drv.done) return true;
        },
      },
      {
        kind: 'photo', goal: 'Stop 10 to 60 m from the SUV to photograph the meeting',
        timer: 90, late: 'You ran out of time and the meeting ended',
        // Two men and a bag beside the car. The picture is only worth something while it changes hands.
        enter(c) {
          const v = c.data.car, at = { x: v.pos.x, z: v.pos.z, heading: v.heading }, a = craft.rel(at, -2.3, 0, 0.8), b = craft.rel(at, -2.3, 0, -0.7);
          c.data.m = c.mark(v, { kind: 'target', label: 'Handover', beam: false }); Object.assign(c.data, { shots: 0, sus: 0, pic: 0 }); c.data.drv.stopped = true; c.say(T, 'The auction is Friday. By Saturday that café is a parking lot.');
          c.data.pair = [c.person('mission', { ...a, heading: at.heading }, { name: T }), c.person('mission', { ...b, heading: at.heading + Math.PI }, {})]; c.data.bags = c.data.pair.map((q) => craft.hold(q, 'bag')); c.data.cam = craft.hold(c.player, 'camera');
        },
        step(c, dt) {
          const D = c.data, d = c.dist(D.car), u = c.t % 4, now = u > 1.6 && u < 3.6, ok = d >= 10 && d < 60 && c.slow && now && D.pic <= 0; D.pic -= dt; c.auto.ok = ok;
          if (d < 10) D.sus += dt / 3.5; else D.sus = Math.max(0, D.sus - dt / 8);
          if (now && !D.now) { for (const q of D.pair) q?.character?.gesture?.('give'); D.side = !D.side; } D.now = now; D.bags.forEach((o, i) => { if (o) o.visible = (i === 0) === !!D.side; });
          c.bar('film', now ? 'The bag is changing hands' : 'They are only talking', D.shots / 3, now ? 'leaf' : 'lamp', now && c.slow ? 'NOW: E' : `${D.shots} of 3`); c.bar('sus', 'Suspicion', D.sus, D.sus > 0.6 ? 'hibiscus' : 'lamp');
          c.objectiveText(d < 10 ? 'Too close. Back off to 10 m or more' : d > 60 ? 'Get within 60 m of the SUV' : c.slow ? 'Press E to take a picture when the bag changes hands' : 'Stop here to take photographs');
          if (D.sus >= 1) return { fail: 'Khemka saw you with the camera' };
          if (!c.slow || d < 10 || d >= 60 || D.pic > 0 || !c.G.input.pressed('interact')) return;
          D.pic = 0.6; c.player.character?.gesture?.('photo'); c.G.audio?.play?.(now ? 'tick' : 'deny', { gain: 0.8 });
          if (!now) { c.toast('Nothing to see yet. Wait for the bag', 'info'); return; }
          D.shots++; c.toast(`Picture ${D.shots} of 3`, 'good'); if (D.shots === 1) { const p = { x: D.car.pos.x, z: D.car.pos.z, heading: D.car.heading }; craft.cut(c, 'handover', craft.rel(p, -7.5, 1.9, -2.5), craft.rel(p, -2.3, 1.2, 0), 1.7, 30); }
          if (D.shots >= 3) { D.bags.forEach(craft.bin); craft.bin(D.cam); return true; }
        },
      },
      // The clerk is on the corner, on foot, and wants something for his trouble.
      S.talk({
        name: 'Mr. Dutt', as: 'dutt', key: 'm3.dutt', lax: true, at: dutt,
        goal: (c) => (c.dist(dutt) > 45 ? 'Drive to Khemka’s clerk, Mr. Dutt, at the corner' : 'Walk to Mr. Dutt'),
        enter(c) { c.banter([[N, 'Kabir, his clerk wants to talk. He looks like it.']]); },
        lines: [['Mr. Dutt', 'I kept both sets of books. They KNOW I kept both sets.'], [K, 'Then we should walk. Briskly.'], ['Mr. Dutt', 'The second set is under that stall. Or shall we just go?']],
        choice: { prompt: 'Mr. Dutt’s ledgers', options: [{ id: 'books', text: 'Fetch both sets of books (more money, more trouble)' }, { id: 'man', text: 'Forget the books. Save the man' }] },
        then(c, id) { if (id === 'books') { c.data.bonus = 4000; c.banter([['Mr. Dutt', 'They weigh nine kilos. Crime is mostly stationery.']]); } else c.banter([['Mr. Dutt', 'Nobody ever chose me over a ledger before.']]); },
      }),
      S.escort({ goal: 'Walk Mr. Dutt to the car', name: 'Mr. Dutt', who: 'dutt', carries: 'bag', lax: true, ducks: [[['Mr. Dutt', 'Down! That car was black!'], [K, 'It was a milk van, sir.']], [['Mr. Dutt', 'Down! That man has a newspaper!'], [K, 'He is reading it. People do.']]], enter(c) { c.banter([['Mr. Dutt', 'Not so fast. I have a desk job and a heart.'], [K, 'Pretend you are late for the 6:10 to Virar.']]); } }),
      pursuit({
        goal: 'Drive Mr. Dutt to the police post alive', label: 'Police post', to: lane('mg4', 0.8, 1), gang: (c) => ({ ...TUNE.m3.gang, cars: c.picked('m3.dutt') === 'books' ? 2 : 1 }),
        lines: [[T, 'That is my clerk! Bring me the clerk. Or the car.'], ['Mr. Dutt', 'He said “or the car”. Did you hear? OR.']],
        timer: 210, late: 'You ran out of time and they cut you off',
        enter(c) { c.data.guest = 1; c.data.car0 = c.player.vehicle; c.data.hp0 = c.player.vehicle?.health ?? 1000; },
        check(c) {
          const v = c.player.vehicle;
          if (v && v !== c.data.car0) { c.data.car0 = v; c.data.hp0 = v.health; }
          if (v) { c.data.guest -= Math.max(0, c.data.hp0 - v.health) / TUNE.m3.guest; c.data.hp0 = v.health; }
          c.bar('guest', 'Mr. Dutt’s health', c.data.guest, c.data.guest < 0.4 ? 'hibiscus' : 'leaf');
          if (c.data.guest <= 0) return 'Mr. Dutt was killed: the car took too many hits';
          if (!v && c.dist(c.data.car0) > 35) return 'You left Mr. Dutt behind';
        },
      }),
      {
        goal: 'Drive to Churchgate station', lax: true, wheels: true,
        enter(c) { c.mark(churchgate, { radius: 4, label: 'Churchgate' }); c.banter([['Mr. Dutt', 'I shall be safe here. I have audited worse.'], [N, 'They are watching every road to me, Kabir. So do not use a road.'], [K, 'Nalini-ji, I am a taxi driver.'], [N, 'Tonight you are a commuter.']]); },
        step(c) { c.objectiveText(arrive(c, churchgate, 'Drive to Churchgate station', 9)); return c.at(churchgate, 10) && c.slow; },
      },
      S.train({
        goal: 'Walk through Churchgate station to the platform', lax: true, line: 'western', from: 'churchgate', to: 'marinelines', board: 'Churchgate',
        way: [{ x: -300, z: -108 }, { x: -301.5, z: -132.5 }, { x: -300, z: -147 }, { x: -304.6, z: -152 }, { x: -304.6, z: -172 }],
        enter(c) { c.data.film = craft.hold(c.player, 'paper'); c.banter([[K, 'Twenty years of driving past this place. It has a roof.']]); },
        waiting: [[['Chai boy', 'Cutting chai! Two rupees! Three if you are a taxi driver.'], [K, 'How did you know?'], ['Chai boy', 'You are looking for the horn.']], [[N, 'Is anybody watching you?'], [K, 'A dog. He has seen nothing. He told me.']], [['Commuter', 'The slow is late.'], [K, 'How late?'], ['Commuter', 'Since 1853.']], [[K, 'Nalini-ji, what do you do on platforms all day?'], [N, 'I listen to the locks on the lockers. They gossip.']]],
        aboard: [[K, 'Everybody is asleep standing up. It is a talent.'], [N, 'First stop. Do not fall asleep with them.']], passing: [['Commuter', 'You are in the doorway, boss. The doorway is taken.'], [K, 'By whom?'], ['Commuter', 'By me. Since 1994.']],
        leave(c) { craft.bin(c.data.film); c.wanted(0); },
      }),
    ],
    resume: { 3: (c) => c.ride('hatch', 'hatch', meet), 4: (c) => { c.data.dutt = c.person('mission', dutt, {}); c.ride('hatch', 'hatch', lane('sv1', 0.75, -1)); }, 5: (c) => c.ride('hatch', 'hatch', dutt.stop), 6: (c) => c.ride('hatch', 'hatch', lane('mg4', 0.8, 1)), 7: (c) => c.ride('hatch', 'hatch', churchgate) },
  };

  // ------------------------------------------------------------------ m4
  // A step off the nearest tall wall, looking away from it.
  const wallBy = (p) => {
    let best = null; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = kit.G.world.colliders.raycast(p.x, 1.2, p.z, Math.sin(a), 0, -Math.cos(a), 18, (q) => q.type === 'box' && q.y1 - q.y0 > 5 && q.tag !== 'edge'); if (!r) continue; const d = Math.hypot(r.x - p.x, r.z - p.z), q = { x: r.x + r.nx * 1.25, z: r.z + r.nz * 1.25, heading: Math.atan2(r.nx, -r.nz) }; if ((!best || d < best.d) && !kit.G.world.colliders.blocked(q.x, q.z, 0.45)) best = { ...q, d }; }
    return best || p;
  };
  const m4start = kerb('mg1', 0.78, 1), house = wallBy(kerb('kd1', 0.5, -1, 1.2)), safe = lane('pj2', 0.55, -1), lurk = along('kd1', 0.5, -1, -13, 1.2);
  // Behind these the watchmen see nothing; the door stands against the wall nearest the marker.
  const hides = [-8.5, -4].map((m) => along('kd1', 0.5, -1, m, 1.9));
  const doorAt = () => { const h = house.heading + Math.PI, r = kit.G.world.colliders.raycast(house.x, 1.2, house.z, Math.sin(h), 0, -Math.cos(h), 9, (q) => q.type === 'box' && q.y1 - q.y0 > 3), d = Math.max(0.9, Math.min(r ? Math.hypot(r.x - house.x, r.z - house.z) : 1.8, 6) - 0.12); return { x: house.x + Math.sin(h) * d, z: house.z - Math.cos(h) * d, heading: house.heading }; };
  // The office is behind the side door: after a retry the player walks back to it and goes in.
  const byDoor = (inner) => { const st = T3.indoors('study', inner); return { ...st,
    enter(c) { c.data.out = kit.G.world.interiors?.inside?.id !== 'study'; if (!c.data.out) { st.enter(c); return; } c.data.door ||= craft.door(doorAt()); c.mark(house, { radius: 2, label: 'Side door' }); c.objectiveText('Go in by the side door'); },
    step(c, dt) { if (!c.data.out) return st.step(c, dt); c.objectiveText(c.player.vehicle ? 'Get out of the car (F) and go in by the side door' : 'Go in by the side door'); if (c.at(house, 3.4) && c.player.mode === 'foot') { c.data.out = false; c.t = 0; c.unmark(); st.enter(c); c.objectiveText('Go in by the side door'); } } }; };
  const study = (z, x = 0, h = 0) => T3.spot(x, z, h);
  const vault = (c, open) => { const v = (c.data.vault = craft.safe({ ...study(-4.1), heading: Math.PI })); if (open) { v.set(5); v.open(); } };
  const m4 = {
    id: 'm4_heist', title: 'The Lamplight Necklace', giver: N, reward: 75000, start: m4start,
    why: 'Khemka will pawn the Lamplight Necklace to buy the café’s street. Nalini wants you to steal it first.',
    blurb: 'Eleven seconds of silence, then a great deal of noise.',
    openKey: 'm4.way',
    opening: () => scene('m4-open', m4start, N, [
      { cam: 'wide', anim: 'look-around', lines: [[N, 'Dubash Auction Rooms. My lock, my safe, his necklace.'], [K, 'You kept no key?'], [N, 'I kept a grudge. It is lighter.']] },
      { cam: 'them', anim: 'point', lines: [[N, 'Bosco left a red car round the corner. Steel in the doors.'], [N, 'Two watchmen on the lane. How do you want it?']], choice: { prompt: 'How do you go in?', options: [{ id: 'quiet', text: 'The back way: past the watchmen when they look away' }, { id: 'loud', text: 'The front way: walk up like the night plumber' }] } },
      { cam: 'me', anim: 'handover', lines: [[N, 'Wear my raincoat. It is lined.']] },
    ]),
    closing: (c) => scene('m4-close', by(safe), N, [
      { cam: 'wide', lines: [[N, 'Look at it. A hundred and forty lamps.'], [K, 'Like the Drive after rain.']] },
      { cam: 'them', anim: 'laugh', lines: [c.data.clean ? [N, 'Not one slip on the tumblers. I could adopt you.'] : [N, 'You scratched my safe. We will discuss it.'], [N, 'Khemka rang Bosco. He is not a poetry person.']] },
    ]),
    blown: [[N, 'Forty years of locks. Defeated by your elbow.'], [B, 'Prison food is not bad, Kabby. It is worse.']],
    stages: [
      {
        kind: 'walk', goal: 'Walk to the lane behind the Dubash Auction Rooms',
        enter(c) { c.auto.via = lane('mg1', 0.93, -1); c.mark(lurk, { radius: 2, label: 'The lane' }); const p = lane('kd1', 0.72, 1); c.keep('car', 'sports', p, { color: 0x8c1d2f }); c.give('pistol', 36); c.player.armour = 100; },
        step: (c) => c.at(lurk, 3) && c.player.mode !== 'driving',
      },
      T3.prowl({
        goal: 'Go from cover to cover to the side door', caught: 'The watchman saw you and blew his whistle',
        check(c) { for (const m of c.data.k?.men || []) if (m.q && m.cone) { const h = m.q.heading, dx = c.player.pos.x - m.q.pos.x, dz = c.player.pos.z - m.q.pos.z, off = Math.atan2(dx, -dz) - h; m.cone.at(m.q.pos, h, Math.hypot(dx, dz) < 10 && Math.abs(Math.atan2(Math.sin(off), Math.cos(off))) < 0.65); } return c.player.wanted >= 2 && 'The police reached the door before you had the necklace'; },
        stops: () => [{ ...hides[0], name: 'the covered handcart' }, { ...hides[1], name: 'the sacks' }, { x: house.x, z: house.z, name: 'the side door' }],
        // Quiet: one man on a slow round. Loud: he has been told to look lively.
        men: (c) => [{ pts: [along('kd1', 0.5, -1, 9, 0.6), along('kd1', 0.5, -1, -9, 0.6)], speed: c.picked('m4.way') === 'loud' ? 2 : 1.5, from: 2 }, ...(c.picked('m4.way') === 'loud' ? [] : [{ pts: [along('kd1', 0.5, 1, -12), along('kd1', 0.5, 1, 10)], speed: 1.5, from: 0 }])],
        enter(c) {
          for (const m of c.data.k.men) { m.cone = craft.cone(10, 0.65); craft.hold(m.q, 'torch'); }
          hides.forEach((p, i) => craft.cover(craft.rel(p, 0, 0, -0.95), i)); c.data.door = craft.door(doorAt());
          c.banter(c.picked('m4.way') === 'loud' ? [[K, 'Plumber. Emergency. Do not ask which floor.'], ['Watchman', 'All the floors are an emergency.']] : [['Watchman', 'And then Gavaskar plays the last hour with a headache!'], [K, 'Keep talking about cricket, uncle.']]);
        },
      }),
      {
        kind: 'hold', goal: 'Stand at the door and hold E for 11 seconds',
        enter(c) { c.data.m = c.mark(house, { radius: 2, label: 'Side door' }); c.data.lock = 0; c.data.k = {}; },
        step(c, dt) {
          const here = c.at(house, 3.4) && c.player.mode !== 'driving', on = here && c.G.input.down('interact') && c.G.player.speed < 1, door = (c.data.door ||= craft.door(doorAt())); door.work(c.t, on); if (on) craft.face(c.data.k = c.data.k || {}, door.root.position); if (on && !c.data.busy) c.player.character?.gesture?.('feed'); c.data.busy = on ? ((c.data.busy || 0) + 1) % 120 : 0;
          if (on) { c.data.lock += dt / 11; if (Math.floor(c.data.lock * 11 / 0.55) !== Math.floor((c.data.lock - dt / 11) * 11 / 0.55)) c.G.audio?.play?.('tick', { gain: 0.5 }); }
          c.bar('lock', 'Lock opened', c.data.lock, 'lamp');
          c.objectiveText(here ? 'Keep holding E to open the lock' : 'Go back to the side door');
          if (c.player.wanted >= 2 && c.data.lock < 1) return { fail: 'The police reached the door before you had the necklace' };
          if (c.data.lock >= 1) { door.open(); const p = door.root.position, q = { x: p.x, z: p.z, heading: house.heading }; craft.cut(c, 'door', craft.rel(q, 1.9, 1.7, -2.4), craft.rel(q, 0.1, 1.15, 0), 1.3, 40); c.banter([[N, 'That is my girl. The lock, I mean.']]); return true; }
        },
      },
      byDoor(S.timing({
        goal: 'Turn the dial: press E each time the bar turns green', needle: 'The dial', done: 'Tumblers set', label: 'The safe', place: 'the safe', n: 5, at: () => study(-2.8), r: 2.2, see: () => study(-4.1), timer: 100, late: 'You ran out of time and the morning shift arrived',
        enter(c) { vault(c); c.data.clean = true; c.banter([[N, 'Dubash’s own office. My safe behind his ugly portrait.'], [N, 'Five tumblers. Listen for the one that sighs.']]); },
        check(c) { const k = c.data.k; if (k?.v !== undefined) { c.data.vault.turn(k.v * 5.5 * (k.n % 2 ? -1 : 1)); c.data.vault.set(k.n); if (c.auto.ok && !k.lit) c.G.audio?.play?.('tick', { gain: 0.5 }); k.lit = c.auto.ok; } },
        hit(c, n) { if (n === 3) c.banter([[N, 'Third one is shy. I named her after my sister.']]); c.data.clean = !c.data.k.miss; },
        slip(c, n) { c.data.clean = false; c.data.vault.slip(); if (n < 3) c.banter([[N, n < 2 ? 'Gently! It is a safe, not a jar of pickle.' : 'I felt that from here.']]); },
        leave(c) { if (c.data.clean) c.data.bonus = 10000; const v = c.data.vault; v.set(5); v.open(); craft.cut(c, 'safe', { ...study(-1.7, 0.75), y: 1.75 }, { ...study(-4.1), y: 1.1 }, 1.9, 38); c.banter([[K, 'Hello, necklace.'], [N, 'It is on a chain. He keeps the little key in a drawer, like a schoolboy.']]); },
      })),
      byDoor(S.rummage({
        goal: 'Find the key to the necklace’s chain', look: 'Search the office for the little key', id: 'key', finds: 'necklace', timer: 90, late: 'You ran out of time and the morning shift arrived',
        spots: () => [{ ...study(-2.6, -2.9, HALF), name: 'Letters' }, { ...study(0.2, -2.9, HALF), name: 'Unpaid bills' }, { ...study(2.7, 0.2, 0), name: 'Catalogues' }, { ...study(1.9, 3.1, -HALF), name: 'Private' }],
        nothing: [[K, 'Love letters. To himself.'], [K, 'Unpaid bills. We have something in common.'], [K, 'Auction catalogues. He has drawn moustaches on everybody.'], [K, 'A sandwich. A very old sandwich.']],
        enter(c) { if (!c.data.vault) vault(c, true); },
        leave(c) { c.banter([[K, 'Got the key. Got the necklace.'], [N, 'Under the cushion there is a small alarm. Did I say?'], [K, 'You did NOT say.']]); },
      })),
      {
        kind: 'escape', goal: 'Run to Bosco’s red sports car and get in',
        timer: 110, late: 'You ran out of time and the police sealed Fort',
        enter(c) {
          if (c.G.world.interiors?.inside) T3.go({ x: house.x, z: house.z, heading: house.heading }); plate(c.data.car); c.data.jewel = craft.hold(c.player, 'necklace');
          c.G.audio?.play?.('alarm', { x: house.x, z: house.z });
          c.data.guards = [[2.2, 5], [-3, 6], [5, 7]].slice(0, c.picked('m4.way') === 'loud' ? 3 : 2).map(([a, b]) => c.person('thug', { x: house.x + a, z: house.z + b, heading: 0 }, { hostile: true, armed: 'pistol' }));
          for (const q of c.data.guards) if (q) { q.skill = TUNE.m4.guards.skill; q.power = TUNE.m4.guards.power; }
          if (c.real) c.mark(c.data.car, { kind: 'target', label: 'Getaway car' });
        },
        // The alarm brings the beat first; the vans are half a minute behind.
        step(c) { if (c.player.wanted < 2 && c.t > 25) c.wanted(2); if (wreckedOrGone(c.data.car) && !c.riding()) return { fail: 'The getaway car was wrecked' }; if (c.riding()) craft.bin(c.data.jewel); return c.riding(); },
      },
      {
        kind: 'police', goal: 'Lose the police: drive into the garage, or stay out of sight', wheels: true,
        enter(c) {
          c.data.cool = 0; c.data.full = c.data.hot = false; c.data.freeRespray = true; // Bosco has rung ahead
          let best = null, bd = Infinity;
          for (const s of c.G.shops?.list || []) if (s.kind === 'garage') { const d = roadDist(c.player.pos, s); if (d < bd) { bd = d; best = s; } }
          if (best) c.mark(best, { kind: 'garage', label: best.name, radius: best.radius });
          c.say(B, 'Lose them in the small lanes! Or drive into the garage on your map. The respray is on me!');
        },
        step(c, dt) {
          // The night watchmen guard a door; they do not run across the city after a car.
          for (const q of c.data.guards || []) if (q && q.hostile && Math.hypot(q.pos.x - c.player.pos.x, q.pos.z - c.player.pos.z) > 22) { q.hostile = false; q.armed = false; q.state = 'return'; q.ret = null; q.persistent = q.persist = q.mission = false; }
          // Without a police system the heat fades once the player is well clear of Fort.
          if (!c.G.wantedSys && c.dist(house) > 220) { c.data.cool += dt; if (c.data.cool > 6) { c.data.cool = 0; c.wanted(Math.max(0, c.player.wanted - 1)); } }
          if (!c.data.hot) { if (c.t < 10) { if (c.player.wanted) c.wanted(0); return false; } c.data.hot = true; if (c.player.wanted < 2) c.wanted(2); return false; } // ten seconds of a head start
          if (c.player.wanted > TUNE.m4.stars) c.wanted(TUNE.m4.stars); // an officer knocked down in the crush does not bring out the whole force
          if (!c.data.full && c.t > 35 && c.player.wanted) { c.data.full = true; if (c.player.wanted < TUNE.m4.stars) c.wanted(TUNE.m4.stars); }
          if (c.player.wanted === 0 && c.t > 1) { c.callOff(); return true; }
        },
      },
      pursuit({
        goal: 'Drive past the Koli boats in Colaba to shake off Khemka’s men', label: 'The Koli boats', to: lane('cc2', 0.75, 1), gang: TUNE.m4.gang, near: 16,
        enter(c) { if (c.player.armour < TUNE.m4.vest) { c.player.armour = TUNE.m4.vest; c.toast('Bosco left a vest under the seat', 'good'); } },
        lines: [[T, 'The police lost the car? My people found it.'], [B, 'Past the Koli boats! My cousins will drop a net!']],
        // Two lots of pursuers in one street: a policeman knocked down in the crush does not bring out the whole force here either.
        check(c) { if (c.player.wanted > TUNE.m4.stars) c.wanted(TUNE.m4.stars); },
        timer: 240, late: 'You ran out of time and they reached the safe house first',
      }),
      {
        goal: 'Bring the necklace to the seafront house', lax: true, wheels: true, // fresh paint: nobody is looking for this car
        enter(c) { c.mark(safe, { radius: 4, label: 'Safe house' }); },
        step(c) {
          // Somebody knocked down on the way brings the police back: the gate shuts behind the car all the same.
          c.objectiveText(arrive(c, safe, c.player.wanted ? 'Get the necklace to the seafront house: the gate is open, the police cannot follow' : 'Bring the necklace to the seafront house', 8));
          if (c.player.wanted > TUNE.m4.stars) c.wanted(TUNE.m4.stars);
          if (!(c.at(safe, 8) && c.slow)) return false;
          if (c.player.wanted) c.wanted(0);
          return true;
        },
      },
    ],
    resume: Object.fromEntries([3, 4, 5, 6, 7, 8].map((k) => [k, (c) => { plate(c.ride('car', 'sports', k === 8 ? lane('cc2', 0.75, 1) : lane('kd1', 0.72, 1), { color: 0x8c1d2f })); c.give('pistol', 24); }])),
  };

  // ------------------------------------------------------------------ m5
  const m5start = kerb('cc1', 0.45, 1), shed = kerb('bp1', 0.62, 1), jetty = { x: 184, z: 520 };
  // Khemka's car was left in the only lane out of the Gateway: his people fetch it.
  const tow = (c) => {
    const car = c.data.car;
    if (!c.data.towed && car && c.player.vehicle !== car && (c.t > 15 || c.dist(car) > 40 || unseen(c.G, car))) { c.data.towed = true; c.vehicles.splice(c.vehicles.indexOf(car), 1); c.G.vehicleSys?.despawn?.(car); }
  };
  const m5 = {
    id: 'm5_finale', forgive: true, title: 'High Tide at Apollo Bunder', giver: B, reward: 250000, start: m5start,
    why: 'Khemka’s men stole the café’s ledger. Bosco needs it back before their boat leaves the Gateway.',
    blurb: 'Khemka has Firoza’s ledger and a launch waiting at the Gateway.',
    opening: (c) => scene('m5-open', m5start, B, [
      { cam: 'wide', anim: 'angry', lines: [[B, 'They took the café ledger. Ninety years of debts and recipes.'], [K, 'Where?']] },
      { cam: 'them', anim: 'point', lines: [[B, 'His shed at Ballard Pier. His launch sails at high tide.'], c.picked('m2.sparrow') === 'pay' || c.picked('m2.sparrow') === 'free' ? ['Sparrow', 'I left the shed door open. We are even, brother.'] : [B, 'Sparrow told them you are coming. Thanks to his mother.']] },
      { cam: 'me', anim: 'handover', lines: [[B, 'Shotgun, pistol, and a banana. Eat the banana.']] },
    ]),
    closing: (c) => scene('m5-close', cafe, F, [
      { cam: 'wide', lines: [[F, 'Page forty. His grandfather’s unpaid bill, 1938.'], [F, 'With interest, we own his building.']] },
      { cam: 'me', mine: 'laugh', lines: [[K, 'So who is flattening whom?'], [F, c.picked('m5.khemka') === 'law' ? 'The Inspector is flattening him. I sent bun maska.' : 'Nobody. It is a good building. Sit.']] },
      { cam: 'two', anim: 'laugh', lines: [[F, 'Bun maska for everybody. Bosco pays.'], [B, 'Bosco WHAT?']] },
    ]),
    blown: [[T, 'Send the café flowers. Cheap ones.'], [B, 'Cover, Kabby! It is the thing you stand BEHIND!']],
    stages: [
      {
        chat: [[B, 'He has four men there. Maybe six. I count badly.'], [K, 'You count badly or they stand badly?']], goal: 'Drive to Khemka’s shed at Ballard Pier', wheels: true,
        timer: () => 130 + roadDist(m5start, shed) / 5.5, late: 'You ran out of time and they left the shed',
        enter(c) { c.give('shotgun', 24); c.give('pistol', 120); c.player.armour = Math.max(c.player.armour, TUNE.m5.armour); const p = lane('cc1', 0.52, 1); plate(c.keep('ride', 'sedan', p) || c.data.ride); c.clear(shed, 85); c.mark(shed, { radius: 4, label: 'The shed' }); },
        step: (c) => c.at(shed, 42), // far enough out to pick your cover
      },
      firefight('Shoot Khemka’s gunmen at the shed', (c) => {
        const at = (f, dir, arm, car) => ({ ...lane('bp1', f, dir), arm, car });
        c.data.field = shed;
        c.data.crew = c.crew([at(0.5, 1, 'pistol', 'hatch'), { ...kerb('bp1', 0.57, -1, 1.6), arm: false }, at(0.62, -1, 'pistol', 'van'), at(0.7, 1, 'rifle', 'suv')], TUNE.m5.first);
        c.say(T, 'It is the taxi driver! Somebody refuse him a fare!');
        c.say(B, 'Fireworks at the docks tonight, I told the constables. Make all the noise you like. And get behind something!');
      }, { quiet: true, left: 'You walked away and left the ledger behind' }),
      firefight('More gunmen are coming. Shoot them all', (c) => {
        c.data.field = shed;
        // A tiffin and a vest on the shed step for whoever is quick, and the back room comes out shooting.
        c.G.combat?.spawnPickup?.('health', shed.x, shed.z, { amount: 45, ttl: 120 }); c.G.combat?.spawnPickup?.('armour', shed.x + 1.5, shed.z, { ttl: 120 });
        c.data.crew = c.crew([{ ...kerb('bp1', 0.8, 1, 1.6), arm: 'pistol' }, { ...lane('bp1', 0.84, -1), arm: 'rifle', car: 'suv' }, { ...kerb('bp1', 0.9, -1, 1.6), arm: 'shotgun' }, { ...lane('bp1', 0.93, 1), arm: 'pistol', car: 'hatch' }], TUNE.m5.second);
        c.say(T, 'Night shift! Up! He is only one taxi!'); c.say(B, 'There is a tiffin on the shed step. Eat, then shoot.');
      }, { quiet: true, left: 'You walked away and left the ledger behind' }),
      S.search({
        goal: 'Search the crates by the shed for the ledger', quiet: true, prop: 'crate', gap: 1.15,
        spots: () => [-14, -3, 9, 20].map((m, i) => ({ ...along('bp1', 0.62, 1, m), name: ['Mango crates', 'Office crates', 'Wet crates', 'Marked crates'][i] })),
        nothing: [[K, 'Mangoes. In December. It was never about the mangoes.'], [K, 'Brochures. “Meherzad Heights”. Swimming pool. No.'], [K, 'Fish. Old fish. Very old fish.'], [K, 'Eleven left shoes. I have questions.']],
        leave(c) { c.banter([[K, 'The ledger’s cover. Only the cover. He has the pages!'], [T, 'Looking for this, taxi? Come and read it on my boat!']]); },
      }),
      {
        kind: 'chase', goal: 'Chase Khemka’s gold SUV and stay within 30 m', lax: true, wheels: true,
        enter(c) {
          const pts = path([lane('bp1', 0.9, 1), node('be_se'), node('sbs_ballard'), node('horniman'), node('sbs_liongate'), node('regal'), node('apollo_n')], { lane: 0, vmax: 24 });
          c.data.car = c.vehicle('suv', pts[0], Math.atan2(pts[2].x - pts[0].x, -(pts[2].z - pts[0].z)), { driver: 'mission', color: 0xd8c27a });
          c.data.drv = c.drive(c.data.car, pts, { cruise: 0 }); c.data.press = 0;
          c.open(); c.clear(jetty, 40);
          c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Khemka', moving: true }); c.data.gang = c.gang(TUNE.m5.escort);
          c.say(T, 'Drive! Not that way! The OTHER sea!');
        },
        step(c, dt) {
          const { car, drv } = c.data, d = c.dist(car);
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          drv.cruise = Math.min(4 + c.t * 1.2, d > 170 ? 3.5 : d > 110 ? 8 : d > 60 ? 12 : d < 14 ? 18 : 16);
          c.data.press = Math.min(1, Math.max(0, c.data.press + (d < 14 ? dt / 11 : d < 30 ? dt / 34 : -dt / 80)));
          const dmg = 1 - Math.max(0, car.health - 350) / 650;
          c.objectiveText(d > 30 ? 'Chase Khemka’s gold SUV and get within 30 m' : 'Stay close or bump his car until he stops');
          c.bar('nerve', 'Khemka’s nerve (wear it to 0)', 1 - Math.max(c.data.press, dmg), 'hibiscus');
          if (c.data.press >= 1 || dmg >= 1 || drv.done) { drv.stopped = true; c.data.caught = !drv.done; c.callOff(); return true; }
        },
      },
      firefight('Shoot Khemka’s men on the jetty', (c) => {
        c.data.drv.stopped = true; c.data.field = jetty;
        c.player.armour = Math.max(c.player.armour, TUNE.m5.vest); c.player.health = Math.max(c.player.health, 70); c.toast('Bosco left a vest and a tiffin under the seat', 'good');
        c.data.crew = c.crew([{ x: jetty.x - 5, z: jetty.z - 5, arm: 'pistol' }, { ...lane('pj1', 0.12, 1), arm: 'rifle', car: 'hatch' }], TUNE.m5.jetty);
        c.G.combat?.spawnPickup?.('health', jetty.x - 14, jetty.z - 12, { amount: 45, ttl: 200 });
        c.say(T, c.data.caught ? 'Keep the car! I still have the boat!' : 'Cast off! Cast off, you donkeys!');
      }, { quiet: true, left: 'You ran out of time and the boat sailed with the ledger', timer: (c) => 210 + roadDist(c.player.pos, jetty) / 7, late: 'You ran out of time and the boat sailed with the ledger' }),
      S.launch({
        name: 'Khemka', who: T, key: 'm5.khemka', lax: true, home: jetty, goal: 'Take a launch and go after Khemka',
        course: [{ x: 300, z: 540 }, { x: 372, z: 500 }, { x: 410, z: 420 }, { x: 400, z: 330 }, { x: 350, z: 340 }, { x: 330, z: 430 }],
        off: [[T, 'Cast off! Full speed! Which one is full speed?'], [B, 'Take a launch, Kabby! It is like a taxi, but wet!']],
        enter(c) { c.toast('Khemka has cast off. There are motor launches at the steps', 'info'); },
        lines: [[T, 'Stop! Stop! I cannot swim! I own a marina and I CANNOT SWIM!'], [K, 'The ledger, Tuli. Then we discuss swimming.'], [T, 'Take it! And me? What happens to me?']],
        choice: { prompt: 'Khemka has nowhere to go', options: [{ id: 'law', text: 'Tow him in for the Inspector' }, { id: 'sail', text: 'Let him sail, for ₹50,000' }] },
        then(c, id) { c.data.book = craft.hold(c.player, 'ledger'); if (id === 'sail') c.data.bonus = 50000; c.banter(id === 'law' ? [[T, 'I know people!'], [K, 'So does Firoza. Hers like her.']] : [[T, 'Fifty? For THIS boat? Fine. Robbery. Fine.']]); },
        leave(c) { craft.bin(c.data.book); c.retire(c.data.k.his); },
      }),
      {
        kind: 'police', goal: 'Lose the police: drive into the garage, or stay out of sight', law: true, // these three beacons are the job, not an accident
        enter(c) {
          c.open(); c.data.towed = false; c.data.freeRespray = true; c.data.hot = false;
          // The launch's own first-aid tin: the drive home is under police fire and nothing heals on its own.
          if (c.player.health < 75) { c.player.health = 75; c.toast('You patch yourself up from the launch’s first-aid tin', 'good'); } c.player.armour = Math.max(c.player.armour, 50);
          let best = null, bd = Infinity;
          for (const g of c.G.shops?.list || []) if (g.kind === 'garage') { const d = roadDist(c.player.pos, g); if (d < bd) { bd = d; best = g; } }
          // The street by the jetty is full of cars people ran from: Bosco's is up the road, past them.
          const way = path([jetty, best || home], { lane: 1, vmax: 20 }), k = Math.max(1, way.findIndex((q) => q.s > 130)), p = way[k], b = way[Math.min(way.length - 1, k + 1)];
          c.data.garage = best; c.data.way = way.slice(0, k);
          plate(c.keep('out', 'sports', { x: p.x, z: p.z, heading: Math.atan2(b.x - p.x, -(b.z - p.z)) }, { color: 0x8c1d2f }));
          c.mark(c.data.out, { kind: 'target', label: 'Bosco’s car' });
          c.say(T, 'Inspector! That is him! What do I pay you for?'); c.say(B, 'The red car up the road, Kabby, then the garage! Fast! That inspector has three vans and a new roof to pay for!');
        },
        step(c, dt) {
          tow(c);
          // The sirens are still on the causeway: time to get back to a car.
          if (c.data.garage && c.player.vehicle) { const g = c.data.garage; c.data.garage = null; c.unmark(); c.mark(g, { kind: 'garage', label: g.name, radius: g.radius }); }
          if (!c.data.hot) { c.objectiveText(c.player.vehicle ? 'Drive to the garage. The police are on their way' : 'Get in Bosco’s red sports car before the police come'); if (c.t < 40 && !(c.riding() && (c.data.away = (c.data.away || 0) + dt) > 10)) return false; c.data.hot = true; c.wanted(Math.max(c.player.wanted, c.picked('m5.khemka') === 'law' ? 1 : TUNE.m5.stars)); c.objectiveText('Lose the police: drive into the garage, or stay out of sight'); return false; }
          if (!c.G.wantedSys) { c.data.cool = (c.data.cool || 0) + dt; if (c.data.cool > 6) c.wanted(0); }
          return c.player.wanted === 0 && c.t > 1;
        },
      },
      {
        goal: 'Take the ledger home to Café Meherzad', lax: true, wheels: true,
        enter(c) { c.mark(home, { radius: 4, label: 'Café Meherzad' }); c.say(T, 'Take it! It is only recipes!'); c.say(K, 'You should have read the recipes, Tuli.'); },
        step(c) { tow(c); c.objectiveText(c.player.wanted ? 'Lose the police first: stay out of sight' : arrive(c, home, 'Take the ledger home to Café Meherzad', 8)); return c.at(home, 8) && c.slow && !c.player.wanted; },
      },
    ],
    resume: Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((k) => [k, (c) => {
      plate(c.ride('ride', 'sedan', k < 5 ? lane('bp1', 0.3, 1) : lane('pj1', 0.45, 1)));
      c.give('shotgun', 24); c.give('pistol', 60); c.player.armour = Math.max(c.player.armour, TUNE.m5.armour);
      if (k < 5) c.clear(shed, 85); else { c.data.drv = { stopped: true }; c.data.towed = true; }
    }])),
  };

  return [m1, m2, m3, m4, m5, ...buildChapterTwo({ kit, cafe, home, pursuit, wrecked: wreckedOrGone, S, by }), ...buildChapterThree({ G: kit.G, kit, home, pursuit, wrecked: wreckedOrGone, S, by })];
}

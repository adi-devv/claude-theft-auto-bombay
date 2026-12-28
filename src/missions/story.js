// The story: one monsoon night, one café, one necklace. Everybody here is fictional.
//   Kabir "Kabby" Sawant  the player, a night-shift taxi driver
//   Firoza Meherzad       runs Café Meherzad, knows everything
//   Bosco Pinto           panel beater, getaway expert, bad jokes
//   Nalini Rege           retired lock engineer
//   Tuli Khemka           property shark who wants the café flattened
// The jobs after the fifth are in story2.js; everybody's card is in cast.js. Owner: PLAY.
import { buildChapterTwo } from './story2.js';

const F = 'Firoza', B = 'Bosco', N = 'Nalini', K = 'Kabir', T = 'Khemka';

export function buildStory(kit) {
  const { kerb, lane, node, path, roadDist } = kit;
  const cafe = kerb('vn1', 0.7, 1);

  // Shared pieces.
  const arrive = (c, p, text, r = 9) => (c.dist(p) < r + 14 && !c.slow ? 'Brake (S) and stop on the marker' : text);
  const getRide = (goal = 'Get a vehicle') => ({ goal, step: (c) => c.riding() });
  const wreckedOrGone = (v) => v && (v.destroyed || v.health <= 0);
  // The lane nearest a place, for putting a job's vehicle back on the road at a checkpoint.
  const inLane = (p) => { const [r, f] = kit.near(p); return lane(r, f, 1); };
  const home = lane('vn1', 0.7, 1); // in the lane outside the café, clear of the kerb and its tree

  // Khemka's cars are on the player's tail: reach a place they will not follow to, or wreck them all.
  const pursuit = ({ goal, to, label, gang, lines = [], timer, late, check, enter, near = 14 }) => ({
    goal, lax: true, timer, late, wheels: true,
    enter(c) {
      const p = typeof to === 'function' ? to(c) : to;
      c.data.refuge = p; enter?.(c); c.data.gang = c.gang(gang); c.mark(p, { radius: 5, label });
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
    goal, ...o, enter,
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
    m1: { slack: 60, drive: 8, carry: 0.25, gang: { cars: 2, type: 'suv', first: 6, rest: [3, 5], ram: 6, power: 0.4 } },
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
  const m1 = {
    id: 'm1_delivery', forgive: true, title: 'Hot Tiffin, Cold Rain', giver: F, reward: 3000, start: cafe, place: 'Café Meherzad',
    why: 'Firoza’s delivery boy has quit. She needs three hot dinners across town before they go cold.',
    blurb: 'Three dinners, one kaali-peeli, and somebody in the mirror.',
    brief: [
      [F, 'Kabby! The delivery boy has eloped. Three dinners, and the rain is coming.'],
      [K, 'I drive a taxi, Firoza aunty, not a kitchen.'],
      [F, 'Tonight you drive my kitchen. Take the kaali-peeli outside. And do NOT spill the dal.'],
    ],
    stages: [
      {
        goal: 'Get in the black and yellow taxi',
        enter(c) { const p = lane('vn1', 0.76, 1); c.keep('taxi', 'taxi', p); c.data.spill = 0; if (c.real) c.mark(c.data.taxi, { kind: 'target', label: 'Taxi' }); },
        step(c) {
          if (wreckedOrGone(c.data.taxi)) return { fail: 'The taxi was wrecked' };
          c.objectiveText(c.player.vehicle && !c.riding('taxi') ? 'Wrong vehicle. Get out (F) and take the black and yellow taxi' : 'Get in the black and yellow taxi');
          return c.riding('taxi');
        },
      },
      ...drops.map((d, i) => ({
        goal: `Deliver to ${d.who}`, wheels: 'taxi',
        // Enough for a queue, not for every red light as well.
        timer: (c) => TUNE.m1.slack + roadDist(i ? drops[i - 1].p : cafe, d.p) / TUNE.m1.drive + (c.data.left || 0) * TUNE.m1.carry,
        late: 'You ran out of time and the dinner went cold',
        enter(c) { c.mark(d.p, { radius: 4, label: 'Delivery' }); c.data.wait = 0; },
        step(c, dt) {
          const v = c.player.vehicle;
          if (v?.type === 'taxi') c.data.taxi = v;
          if (wreckedOrGone(c.data.taxi)) return { fail: 'The taxi was wrecked with the dinners inside' };
          c.objectiveText(c.riding('taxi') ? arrive(c, d.p, `Deliver dinner ${i + 1} of 3 to ${d.who}`) : 'Get back in a taxi');
          c.bar('dal', 'Dal intact', 1 - c.data.spill, c.data.spill > 0.6 ? 'hibiscus' : 'leaf');
          if (c.data.spill >= 1) return { fail: 'Too many knocks: all the dal was spilled' };
          if (c.riding('taxi') && c.at(d.p, 9) && c.slow) c.data.wait += dt; else c.data.wait = 0;
          if (c.data.wait > 1) { c.say(...d.line); c.data.left = c.timer; return true; }
        },
      })),
      pursuit({
        goal: 'Drive to the Azad Maidan police station to shake them off', label: 'Police station', to: lane('mg4', 0.8, 1), gang: TUNE.m1.gang,
        lines: [['Khemka’s man', 'Tell the old lady Mr. Khemka is hungry too. Leave the taxi and walk.'], [K, 'It is a taxi, uncle. Leaving is what it does.'], [F, 'Kabby? Drive to the constables at Azad Maidan. Those boys will not follow you there.']],
        timer: 210, late: 'You ran out of time and Khemka’s men boxed you in',
        check: (c) => (wreckedOrGone(c.data.taxi) ? 'They wrecked the taxi' : c.riding('taxi') ? (c.bar('dal', 'Tiffin box intact', 1 - c.data.spill, c.data.spill > 0.6 ? 'hibiscus' : 'leaf'), c.data.spill >= 1 && 'Too many knocks: every plate is broken') : c.dist(c.data.taxi) > 60 && 'You left the taxi and the tiffin box behind'),
        enter: (c) => { c.data.spill *= 0.4; }, // the food is delivered; only the plates are left to break
      }),
      {
        goal: 'Take the empty boxes back to Café Meherzad', lax: true, wheels: true, // the night's trouble is over
        enter(c) { c.mark(home, { radius: 4, label: 'Café Meherzad' }); },
        step(c) {
          if (wreckedOrGone(c.data.taxi)) return { fail: 'The taxi was wrecked' };
          c.objectiveText(arrive(c, home, 'Take the empty boxes back to Café Meherzad', 10));
          c.bar('dal', 'Plates unbroken', 1 - c.data.spill, c.data.spill > 0.6 ? 'hibiscus' : 'leaf'); // only the bonus rides on these now
          if (c.at(home, 10) && c.slow) { c.data.bonus = Math.round((1 - c.data.spill) * 20) * 50; return true; }
        },
      },
    ],
    resume: Object.fromEntries([[2, drops[0].p], [3, drops[1].p], [4, drops[2].p], [5, lane('mg4', 0.8, 1)]].map(([k, p]) => [k, (c, old) => { c.ride('taxi', 'taxi', p); c.data.spill = Math.min(0.4, old.spill || 0); }])),
    onCollision(c, impulse) {
      c.data.spill = Math.min(1, (c.data.spill || 0) + impulse);
      if (c.data.spill > 0.6 && !c.data.warned) { c.data.warned = true; c.say(K, 'Easy. That was the dal.'); }
    },
    outro: [[F, 'All three? And change from the till? Sit. Eat. I have a bigger problem than dinner.']],
  };

  // ------------------------------------------------------------------ m2
  const m2start = kerb('mc1', 0.35, 1);
  const m2path = () => path([lane('md2', 0.12, 1, 1), node('md_vn'), node('md_princess'), node('md_chowpatty'), node('mk_opera'), node('mk_marinelines'), node('metro'), node('cst'), node('dn_pm'), node('flora'), node('kalaghoda'), node('regal'), node('mc_mantralaya')], { lane: 1, vmax: 27 });
  const unseen = (G, v) => { const e = G.camera.matrixWorld.elements; return (v.pos.x - e[12]) * -e[8] + (v.pos.z - e[14]) * -e[10] < 0; }; // behind the camera
  const m2 = {
    id: 'm2_chase', forgive: true, title: 'Sparrow in a White Sedan', giver: B, reward: 8000, start: m2start,
    why: 'Khemka’s courier, Sparrow, has stolen the café’s lease. Bosco wants you to catch him and take it back.',
    blurb: 'A courier has the café’s stolen lease. Catch the sparrow.',
    brief: [
      [B, 'See the white sedan at the signal? That is Khemka’s courier. Everyone calls him Sparrow.'],
      [K, 'What is he carrying?'],
      [B, 'Firoza’s original lease. No lease, no café. Take my bike. Try to return it as one piece.'],
    ],
    stages: [
      {
        goal: 'Get on Bosco’s motorbike',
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
        goal: 'Chase the white sedan and stay within 30 m', wheels: true,
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Sparrow', moving: true }); c.data.press = 0; c.data.lost = 0; c.say(K, 'Pull over, Sparrow! I only want the paperwork!'); },
        step(c, dt) {
          const { car, drv } = c.data, d = c.dist(car);
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          // Keeps ahead, but never so far that the chase is hopeless.
          drv.cruise = Math.min(8 + c.t * 2, d > 170 ? 3 : d > 110 ? 5 : d > 60 ? 8 : d < 14 ? 15 : 13) * (c.t > TUNE.m2.tire ? 0.8 : 1); // and he tires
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
      {
        goal: 'Pull up beside the white sedan to take the lease',
        timer: 150, late: 'You ran out of time and Sparrow ran off with the lease',
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'The lease' }); c.say('Sparrow', 'Okay, okay! Take it! I only do this for the travel allowance!'); },
        step(c) {
          const { car, drv } = c.data; drv.stopped = true;
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          if (c.dist(car) < 5.5 && Math.abs(car.speed || 0) < 2) { c.toast('Got the lease', 'good'); c.data.drv.stopped = true; return true; }
        },
      },
      pursuit({
        goal: 'Drive the lease to the police post', label: 'Police post', gang: TUNE.m2.gang,
        // The nearest one that is still a proper drive away.
        to: (c) => [lane('mg4', 0.8, 1), lane('sbs5', 0.5, 1), lane('md3', 0.75, 1), lane('cc2', 0.5, 1)].map((p) => [roadDist(c.player.pos, p), p]).sort((a, b) => Math.abs(a[0] - 900) - Math.abs(b[0] - 900))[0][1],
        lines: [['Sparrow', 'Friend, a tip: those are not my friends behind you. They shoot.'], [B, 'Go where the constables drink their tea! Khemka does not like witnesses!']],
        timer: 200, late: 'You ran out of time and they took the lease back',
      }),
      {
        goal: 'Bring the lease to Café Meherzad', lax: true, wheels: true,
        timer: (c) => 420 + roadDist(c.player.pos, home) / 7, late: 'You ran out of time: the registrar has gone home',
        enter(c) { c.mark(home, { radius: 4, label: 'Café Meherzad' }); },
        step(c) { c.objectiveText(arrive(c, home, 'Bring the lease to Café Meherzad', 8)); return c.at(home, 8) && c.slow; },
      },
    ],
    resume: { 3: (c, old) => c.ride('bike', 'bike', old.car ? inLane(old.car.pos) : lane('mc1', 0.42, -1)), 4: (c, old) => c.ride('bike', 'bike', inLane(old.refuge)) },
    outro: [[F, 'My grandfather’s signature. And a chutney stain. Yes, this is the real one.'], [F, 'Khemka will try again. I want to know who he pays.']],
  };

  // ------------------------------------------------------------------ m3
  const m3start = kerb('dn3', 0.72, 1);
  const meet = lane('rk1', 0.55, 1);
  const gallery = lane('mg1', 0.84, 1);
  const dutt = { ...kerb('sv1', 0.4, -1, 1), stop: lane('sv1', 0.4, -1) };
  const m3 = {
    id: 'm3_tail', forgive: true, title: 'Three Cars Back', giver: F, reward: 15000, start: m3start,
    why: 'Firoza wants to know who Khemka pays. Follow his bagman to the meeting without being seen.',
    blurb: 'Follow the bagman. Not too close. Not too far.',
    brief: [
      [F, 'Khemka’s bagman buys mangoes at Crawford every night. In December. Think about that.'],
      [K, 'So I follow the mangoes.'],
      [F, 'Three cars back, Kabby. If he sees you, he goes home and we learn nothing.'],
    ],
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
        goal: 'Follow the black SUV: keep 20 to 110 m back', wheels: true,
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Bagman', beam: false, moving: true }); c.data.sus = 0; c.data.lost = 0; c.data.drv.cruise = TUNE.m3.cruise; },
        step(c, dt) {
          const { car, drv } = c.data, d = c.dist(car);
          c.data.m.x = car.pos.x; c.data.m.z = car.pos.z;
          drv.cruise = d > 115 ? 2.5 : d > 80 ? 6 : TUNE.m3.cruise; // he dawdles: the mangoes are heavy
          const close = d < 12 ? 1 : d < 20 ? 0.35 : 0;
          c.data.sus = Math.min(1, Math.max(0, c.data.sus + (close ? close * dt / 6 : -dt / 12)));
          c.data.lost = d > 140 ? Math.min(1, c.data.lost + dt / 15) : Math.max(0, c.data.lost - dt / 4);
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
        goal: 'Stop 10 to 60 m from the SUV to photograph the meeting',
        timer: 90, late: 'You ran out of time and the meeting ended',
        enter(c) { c.data.m = c.mark(c.data.car, { kind: 'target', label: 'Handover', beam: false }); c.data.shots = 0; c.data.sus = 0; c.data.drv.stopped = true; c.say(T, 'The auction is Friday. By Saturday that café is a parking lot.'); },
        step(c, dt) {
          const d = c.dist(c.data.car);
          if (d < 10) c.data.sus += dt / 3.5; else c.data.sus = Math.max(0, c.data.sus - dt / 8);
          if (d >= 10 && d < 60 && c.slow) c.data.shots += dt / 7;
          c.bar('film', 'Photographs taken', c.data.shots, 'leaf'); c.bar('sus', 'Suspicion', c.data.sus, c.data.sus > 0.6 ? 'hibiscus' : 'lamp');
          c.objectiveText(d < 10 ? 'Too close. Back off to 10 m or more' : d > 60 ? 'Get within 60 m of the SUV' : c.slow ? 'Hold still: taking photographs' : 'Stop here to take photographs');
          if (c.data.sus >= 1) return { fail: 'Khemka saw you with the camera' };
          if (c.data.shots >= 1) return true;
        },
      },
      {
        goal: 'Pick up Mr. Dutt, Khemka’s clerk', lax: true, wheels: true,
        timer: 110, late: 'You ran out of time and Khemka’s men found Mr. Dutt first',
        enter(c) {
          c.data.dutt = c.person('mission', { x: dutt.x, z: dutt.z, heading: dutt.heading }, {}); c.data.wait = 0;
          c.mark(dutt.stop, { radius: 4, label: 'Mr. Dutt' });
          c.say(N, 'Kabir, his clerk wants to talk. He is standing at the corner looking like a man who wants to talk.');
        },
        step(c, dt) {
          const q = c.data.dutt;
          if (q && !c.alive(q)) return { fail: 'Mr. Dutt was killed' };
          c.objectiveText(c.player.vehicle ? arrive(c, dutt.stop, 'Pick up Mr. Dutt, Khemka’s clerk') : 'Mr. Dutt will not walk. Get a vehicle first (F)');
          c.data.wait = c.riding() && c.at(dutt.stop, 9) && c.slow ? c.data.wait + dt : 0;
          if (c.data.wait > 1.2) { const i = c.peds.indexOf(q); if (i >= 0) c.peds.splice(i, 1); q?.remove?.(); c.say('Mr. Dutt', 'Drive! I kept both sets of books. They know I kept both sets of books!'); return true; }
        },
      },
      pursuit({
        goal: 'Drive Mr. Dutt to the police post alive', label: 'Police post', to: lane('mg4', 0.8, 1), gang: TUNE.m3.gang,
        lines: [[T, 'That is my clerk in that car. Bring me back my clerk. Or the car. Either.']],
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
        goal: 'Take the film to Nalini at Kala Ghoda', lax: true, wheels: true,
        enter(c) { c.mark(gallery, { radius: 4, label: 'Nalini' }); c.say('Mr. Dutt', 'I will be safe with the constables. Safer than the constables will be with me.'); },
        step(c) { c.objectiveText(arrive(c, gallery, 'Take the film to Nalini at Kala Ghoda', 8)); return c.at(gallery, 8) && c.slow; },
      },
    ],
    resume: { 3: (c) => c.ride('hatch', 'hatch', meet), 4: (c) => c.ride('hatch', 'hatch', dutt.stop), 5: (c) => c.ride('hatch', 'hatch', lane('mg4', 0.8, 1)) },
    outro: [[N, 'That is the Lamplight Necklace on his table. He is pawning it to buy your street.'], [N, 'I designed the lock it sleeps behind. I have always regretted how good it is.']],
  };

  // ------------------------------------------------------------------ m4
  const m4start = kerb('mg1', 0.78, 1), house = kerb('kd1', 0.5, -1, 1.2), safe = lane('pj2', 0.55, -1);
  const m4 = {
    id: 'm4_heist', title: 'The Lamplight Necklace', giver: N, reward: 75000, start: m4start,
    why: 'Khemka will pawn the Lamplight Necklace to buy the café’s street. Nalini wants you to steal it first.',
    blurb: 'Eleven seconds of silence, then a great deal of noise.',
    brief: [
      [N, 'Dubash Auction Rooms, side door. The lock takes eleven seconds if your hands are steady.'],
      [K, 'And after eleven seconds?'],
      [N, 'After that it takes every constable in Fort. Bosco has left a fast car round the corner, with steel in the doors. Wear my raincoat. It is lined.'],
    ],
    stages: [
      {
        goal: 'Walk to the side door of the Dubash Auction Rooms',
        enter(c) { c.mark(house, { radius: 2, label: 'Side door' }); const p = lane('kd1', 0.72, 1); c.keep('car', 'sports', p, { color: 0x8c1d2f }); c.give('pistol', 36); c.player.armour = 100; },
        step: (c) => c.at(house, 3) && c.player.mode !== 'driving',
      },
      {
        goal: 'Stand at the door and hold E for 11 seconds',
        enter(c) { c.data.m = c.mark(house, { radius: 2, label: 'Side door' }); c.data.lock = 0; },
        step(c, dt) {
          const here = c.at(house, 3.4) && c.player.mode !== 'driving', on = here && c.G.input.down('interact');
          if (on) { c.data.lock += dt / 11; if (Math.floor(c.data.lock * 11 / 0.55) !== Math.floor((c.data.lock - dt / 11) * 11 / 0.55)) c.G.audio?.play?.('tick', { gain: 0.5 }); }
          c.bar('lock', 'Lock opened', c.data.lock, 'lamp');
          c.objectiveText(here ? 'Keep holding E to open the lock' : 'Go back to the side door');
          if (c.player.wanted >= 2 && c.data.lock < 1) return { fail: 'The police reached the door before you had the necklace' };
          if (c.data.lock >= 1) { c.say(N, 'That is my girl. Now run.'); return true; }
        },
      },
      {
        goal: 'Run to Bosco’s red sports car and get in',
        timer: 110, late: 'You ran out of time and the police sealed Fort',
        enter(c) {
          plate(c.data.car);
          c.G.audio?.play?.('alarm', { x: house.x, z: house.z });
          c.data.guards = [[2.2, 5], [-3, 6]].map(([a, b]) => c.person('thug', { x: house.x + a, z: house.z + b, heading: 0 }, { hostile: true, armed: 'pistol' }));
          for (const q of c.data.guards) if (q) { q.skill = TUNE.m4.guards.skill; q.power = TUNE.m4.guards.power; }
          if (c.real) c.mark(c.data.car, { kind: 'target', label: 'Getaway car' });
        },
        // The alarm brings the beat first; the vans are half a minute behind.
        step(c) { if (c.player.wanted < 2 && c.t > 25) c.wanted(2); if (wreckedOrGone(c.data.car) && !c.riding()) return { fail: 'The getaway car was wrecked' }; return c.riding(); },
      },
      {
        goal: 'Lose the police: drive into the garage, or stay out of sight', wheels: true,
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
          if (!c.data.hot) { if (c.t < 10) return false; c.data.hot = true; if (c.player.wanted < 2) c.wanted(2); return false; } // ten seconds of a head start
          if (c.player.wanted > TUNE.m4.stars) c.wanted(TUNE.m4.stars); // an officer knocked down in the crush does not bring out the whole force
          if (!c.data.full && c.t > 35 && c.player.wanted) { c.data.full = true; if (c.player.wanted < TUNE.m4.stars) c.wanted(TUNE.m4.stars); }
          if (c.player.wanted === 0 && c.t > 1) { c.callOff(); return true; }
        },
      },
      pursuit({
        goal: 'Drive past the Koli boats in Colaba to shake off Khemka’s men', label: 'The Koli boats', to: lane('cc2', 0.75, 1), gang: TUNE.m4.gang, near: 16,
        enter(c) { if (c.player.armour < TUNE.m4.vest) { c.player.armour = TUNE.m4.vest; c.toast('Bosco left a vest under the seat', 'good'); } },
        lines: [[T, 'The police could not find the car. My people can. Fresh paint does not fool a painter.'], [B, 'Take them past the Koli boats at Colaba! My cousins will drop a net across the road!']],
        timer: 240, late: 'You ran out of time and they reached the safe house first',
      }),
      {
        goal: 'Bring the necklace to the seafront house', lax: true, wheels: true, // fresh paint: nobody is looking for this car
        enter(c) { c.mark(safe, { radius: 4, label: 'Safe house' }); },
        step(c) {
          // Somebody knocked down on the way brings the police back: the gate shuts behind the car all the same.
          c.objectiveText(arrive(c, safe, c.player.wanted ? 'Get the necklace to the seafront house: the gate is open, the police cannot follow' : 'Bring the necklace to the seafront house', 8));
          if (!(c.at(safe, 8) && c.slow)) return false;
          if (c.player.wanted) c.wanted(0);
          return true;
        },
      },
    ],
    resume: Object.fromEntries([3, 4, 5].map((k) => [k, (c) => { plate(c.ride('car', 'sports', k === 5 ? lane('cc2', 0.75, 1) : lane('kd1', 0.72, 1), { color: 0x8c1d2f })); c.give('pistol', 24); }])),
    outro: [[N, 'Look at it. A hundred and forty lamps, like the Drive after rain.'], [B, 'Khemka just rang me. He is not a poetry person.']],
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
    brief: [
      [B, 'Khemka’s men lifted the café ledger. Ninety years of debts, favours and recipes.'],
      [K, 'Where?'],
      [B, 'His shed at Ballard Pier. And his launch leaves the Gateway at high tide. So, you know. Hurry.'],
    ],
    stages: [
      {
        goal: 'Drive to Khemka’s shed at Ballard Pier', wheels: true,
        timer: () => 90 + roadDist(m5start, shed) / 7, late: 'You ran out of time and they left the shed',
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
      {
        goal: 'Chase Khemka’s gold SUV and stay within 30 m', lax: true, wheels: true,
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
      {
        goal: 'Run to the boat at the end of the jetty', lax: true,
        timer: (c) => 60 + roadDist(c.player.pos, jetty) / 7, late: 'You ran out of time and the boat sailed with the ledger',
        enter(c) { c.mark(jetty, { radius: 3.5, label: 'The launch' }); },
        step: (c) => c.at(jetty, 6),
      },
      {
        goal: 'Lose the police: drive into the garage, or stay out of sight', law: true, // these three beacons are the job, not an accident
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
          if (!c.data.hot) { c.objectiveText(c.player.vehicle ? 'Drive to the garage. The police are on their way' : 'Get in Bosco’s red sports car before the police come'); if (c.t < 40 && !(c.riding() && (c.data.away = (c.data.away || 0) + dt) > 10)) return false; c.data.hot = true; c.wanted(Math.max(c.player.wanted, TUNE.m5.stars)); c.objectiveText('Lose the police: drive into the garage, or stay out of sight'); return false; }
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
    resume: Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((k) => [k, (c) => {
      plate(c.ride('ride', 'sedan', k < 4 ? lane('bp1', 0.3, 1) : lane('pj1', 0.45, 1)));
      c.give('shotgun', 24); c.give('pistol', 60); c.player.armour = Math.max(c.player.armour, TUNE.m5.armour);
      if (k < 4) c.clear(shed, 85); else { c.data.drv = { stopped: true }; c.data.towed = true; }
    }])),
    outro: [[F, 'Page forty. His grandfather’s unpaid bill, 1938. With interest, we own his building.'], [K, 'So who is flattening whom?'], [F, 'Nobody. It is a good building. Sit. Bun maska for everybody.']],
  };

  return [m1, m2, m3, m4, m5, ...buildChapterTwo({ kit, cafe, home, pursuit, wrecked: wreckedOrGone })];
}

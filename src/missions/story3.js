// Chapter three, on Malabar Hill: a wedding, a colonel's safe and the house in the sky.
//   m8_wedding   Pinky Lalwani's job at Firdaus Bagh: lift a necklace before the wrong uncle does
//   m9_colonel   Nalini's job at Kadamba: papers in a safe she built, a dog, and Sparrow
//   m10_aasmaan  the deed to Kabir's own lane, on the service floor of Aasmaan House
// What is chosen comes back: m8.necklace and m9.sparrow and m9.medal all matter in m10.
// Places come from the map's ESTATES by id; stage kinds from engine.js and story3-kit.js. Owner: PLAY.
import { setTime } from '../core/state.js';
import { estate, chapterKit } from './story3-kit.js';

const F = 'Firoza', B = 'Bosco', N = 'Nalini', K = 'Kabir', V = 'Savitri', P = 'Pinky', D = 'Dadi', M = 'Bunty', U = 'Mahesh Uncle', X = 'Sparrow', C = 'Colonel', A = 'Ira', R = 'Rajvansh', W = 'Watchman', G4 = 'Gate desk';

export function buildChapterThree({ G, kit, home, pursuit, wrecked, S: Do, by }) {
  const { lane, scene } = kit, T = chapterKit(G, kit, Do), HALF = Math.PI / 2;
  const bagh = estate(G, 'mansion_6'), kadamba = estate(G, 'mansion_1'), sagar = estate(G, 'mansion_2'), tower = estate(G, 'aasmaan');
  // The lane in front of an estate's gate, on the side a car coming up the hill arrives on.
  const outside = (e) => { const p = e.at(e.gx, -e.hz - 4), [id, f] = kit.near(p); return lane(id, f, 1); };
  const foot = lane('wk1', 0.2, 1), beach = lane('wk1', 0.04, -1);
  const arrive = (c, p, text) => (c.dist(p) < 24 && !c.slow ? 'Brake (S) and stop on the marker' : text);
  const clock = (h) => { if (Math.abs(G.time.hours - h) > 0.4) setTime(G, h); };
  const wide = (p, h, look) => ({ at: { x: p.x, y: (G.world.groundY(p.x, p.z) || 0) + h, z: p.z }, look, fov: 46, move: 'pan' });

  const board = (type, name, p, o = {}) => ({
    kind: 'board', goal: `Get in ${name}`, ...o,
    enter(c) { c.keep('car', type, p, o.paint); if (c.real) c.mark(c.data.car, { kind: 'target', label: 'Your car' }); },
    step(c) { if (wrecked(c.data.car)) return { fail: 'The car was wrecked before it moved' }; c.objectiveText(c.player.vehicle && !c.riding(type) ? 'Wrong vehicle. Get out (F)' : `Get in ${name}`); return c.riding(type); },
  });
  const walk = (o) => ({ kind: 'walk', ...o, enter(c) { c.mark(o.to(c), { radius: 1.8, label: o.label }); o.enter?.(c); }, step(c) { c.objectiveText(T.out(o.goal)); if (c.at(o.to(c), 2.2) && c.player.mode === 'foot') { o.leave?.(c); return true; } } });
  // Hold E somewhere for a while.
  const work = (o) => ({ kind: 'hold', ...o,
    enter(c) { c.data.work = 0; c.mark(o.at(c), { radius: 1.8, label: o.label }); o.enter?.(c); },
    step(c, dt) { const here = T.near(c, o.at(c), 2.6); if (here && G.input.down('interact')) c.data.work += dt / o.secs; c.bar('work', o.bar, c.data.work, 'lamp'); c.objectiveText(T.out(here ? o.goal : o.away)); if (c.data.work >= 1) { T.sfx('stage'); o.leave?.(c); return true; } } });
  const fed = (c, text) => { c.player.health = Math.min(100, c.player.health + 50); c.toast(text, 'good'); };

  // ------------------------------------------------------------------ m8: the wedding
  const gate8 = outside(bagh), truck = lane('wk1', 0.55, 1, 1);
  // The wedding on the lawn: a mandap, garlands, a table of food, and people who came for it.
  const party = (c) => {
    if (c.data.party) return; c.data.party = true; T.mandap(bagh.at(13, -7.4, Math.PI), bagh.at(-6.5, -3.6));
    for (const [x, z, f] of [[-8, -17, 0.4], [-7, -15.6, 3.4], [3, -5.2, 1], [15, -10.6, 2.6], [16.4, -9.8, -1.2], [4.4, -12.6, 0], [24, -9, -1.6], [5.6, -21, 2]]) c.person('mission', bagh.at(x, z, f), {});
  };
  const m8 = {
    id: 'm8_wedding', forgive: true, title: 'Nine Lakhs of Marigolds', giver: P, reward: 45000, start: by(foot), place: 'Walkeshwar Road',
    why: 'Pinky Lalwani has a groom, no driver, and a necklace that will vanish tonight unless Kabir steals it first.',
    blurb: 'A wedding on the hill. Everybody is dancing, and one uncle is not.',
    opening: () => { clock(19.4); return scene('m8-open', by(foot), P, [
      { cam: 'wide', anim: 'phone', lines: [[P, 'Six hundred guests, four elephants cancelled, and my driver has dengue.'], [K, 'I only stopped to buy a nariyal pani.']] },
      { cam: 'them', lines: [[P, 'You have a licence and a clean collar. You are the groom’s driver.'], [K, 'The collar is a loan.']] },
      { cam: 'me', mine: 'shrug', lines: [[P, 'One more thing. The bride’s necklace gets stolen tonight.'], [K, 'By whom?'], [P, 'By her uncle. Unless you do it first.']] },
      { cam: 'two', anim: 'point', lines: [[P, 'He swaps it for glass, then blames the staff. My staff.'], [P, 'Find out where he keeps it. Smile. Eat something.']] },
    ]); },
    closing: (c) => scene('m8-close', by(beach), c.picked('m8.necklace') === 'sell' ? P : D, c.picked('m8.necklace') === 'sell' ? [
      { cam: 'wide', anim: 'angry', lines: [[P, 'The old lady is wearing marigolds to the reception.'], [K, 'They suit her.'], [P, 'She asked for your taxi number, Kabir. By heart.']] },
      { cam: 'me', mine: 'look-around', lines: [[K, 'That is either a blessing or a warrant.']] },
    ] : [
      { cam: 'wide', anim: 'laugh', lines: [[D, 'My husband stole this for me in 1961. Family tradition.'], [K, 'He went back for the box?'], [D, 'He went back for ME.']] },
      { cam: 'them', anim: 'handover', lines: [[D, 'Take the laddoos. Take the blessing. The blessing is heavier.'], [D, 'Mahesh drinks with the Rajvansh boy. Remember that name.']] },
    ]),
    blown: [[P, 'I once lost a horse at a reception. This is worse.'], [K, 'Weddings. Nobody leaves with what they brought.']],
    stages: [
      board('sports4', 'the groom’s car', foot, { paint: { color: 0xefe6d0 } }),
      {
        kind: 'procession', goal: 'Lead the baraat up Walkeshwar Road at walking pace', wheels: true, lax: true,
        enter(c) { c.data.band = 1; c.mark(gate8, { radius: 4, label: 'Firdaus Bagh' }); c.banter([['Groom', 'Slowly. My cousins are dancing on the bonnet.'], [K, 'That was a cousin? I thought it was a garland.'], ['Groom', 'Do I look nervous?'], [K, 'You are wearing your shoes on the wrong feet.'], [M, 'Driver saab! Bunty Brass Band does NOT do trotting!'], ['Groom', 'Her uncle hates me. He smiles with only his teeth.']]); },
        step(c, dt) {
          if (wrecked(c.data.car)) return { fail: 'The groom’s car was wrecked' };
          const v = Math.abs(c.player.vehicle?.speed || 0), fast = v > 9.5; c.data.band = Math.min(1, Math.max(0, c.data.band + (fast ? -dt / 9 : dt / 14)));
          c.bar('band', fast ? 'The band is falling behind' : 'The baraat together', c.data.band, c.data.band < 0.4 ? 'hibiscus' : 'leaf', `${Math.round(v * 3.6)} of 34 km/h`);
          if (c.data.band <= 0) return { fail: 'You left the whole baraat behind on the hill' };
          if (G.time.step % 260 === 0) T.rocket(c.player.pos, G.time.step / 260);
          c.objectiveText(fast ? 'Slower! The band is on foot' : arrive(c, gate8, 'Lead the baraat up the hill, slower than 34 km/h')); return c.riding() && c.at(gate8, 9) && c.slow;
        },
      },
      T.meet({
        name: 'the man with the guest list', who: G4, key: 'm8.gate', at: () => bagh.at(bagh.gx + 1.6, -bagh.hz - 1.8), quiet: true,
        lines: [[G4, 'Name?'], [K, 'Driver.'], [G4, 'Three hundred names. I see a Dr. Iver. I see no Driver.']],
        choice: { prompt: 'The guest list', options: [{ id: 'bluff', text: '“Dr. Iver. Heart specialist. Do you have pain?”' }, { id: 'bribe', text: 'Fold ₹2,000 into a wedding invitation' }, { id: 'uniform', text: 'Borrow a jacket from Bunty’s brass band' }] },
        then(c, id) {
          if (id === 'bribe') { c.player.cash = Math.max(0, c.player.cash - 2000); G.ui?.toast?.('−₹2,000', 'cash'); }
          c.banter(id === 'bluff' ? [[G4, 'Now that you say it, Doctor, a little. On the stairs.'], [K, 'Take the lift. Two weeks.']] : id === 'bribe' ? [[G4, 'Ah. Four gentlemen from the Reserve Bank. Welcome.']] : [[G4, 'Band goes round the side. Try to be in tune.']]);
        },
      }),
      T.when((c) => c.picked('m8.gate') === 'uniform', work({ goal: 'Hold E to button up a jacket made for a tuba player', away: 'Get a band jacket from the crate by the gate', bar: 'Buttons', secs: 3, label: 'Band jackets', at: () => bagh.at(bagh.gx - 2.4, -bagh.hz - 2), quiet: true, enter: (c) => c.banter([[M, 'Epaulettes! Stand straight! You are a CLARINET now.']]) })),
      walk({
        goal: 'Walk up the drive as if you were born here', label: 'The drive', to: () => bagh.at(bagh.gx, -5.5), quiet: true,
        enter: (c) => { party(c); c.banter([['Auntie', 'Beta! You have grown!'], [K, 'I have, auntie. Mostly sideways.']]); },
      }),
      Do.sneak({
        goal: 'Cross the lawn to the catering table without the guards studying your face', label: 'Catering', to: () => bagh.at(-5.5, -6.5), quiet: true, caught: 'The guards asked you for the bride’s middle name',
        watch: (c) => [{ ...bagh.at(-9, -15.5), face: bagh.h + HALF, period: 9 }, { ...bagh.at(3, -14.5), face: bagh.h - HALF, period: c.picked('m8.gate') === 'bribe' ? 12 : 8 }].slice(0, c.picked('m8.gate') === 'bluff' ? 2 : 1),
        enter: (c) => c.banter([[K, 'Rule one of weddings: carry a plate. Nobody stops a plate.']]),
      }),
      T.overhear({
        quiet: true,
        groups: () => [
          { ...bagh.at(-2, -12), name: 'the two aunties', lines: [['Auntie', 'Satlada. Seven strings. Older than the Municipality.'], ['Other auntie', 'And honester. Where is it now?'], ['Auntie', 'Mahesh is “keeping it safe”. In his coat!'], ['Other auntie', 'Mahesh could not keep a goldfish safe.']] },
          { ...bagh.at(19, -11), name: 'the caterers', lines: [['Cook', 'The uncle ordered a glass one from Zaveri Bazaar.'], ['Helper', 'For a joke?'], ['Cook', 'For nine lakhs. Some joke.'], ['Helper', 'He keeps patting his left pocket. Like it might cry.']] },
          { ...bagh.at(20.5, -18.5), name: 'the uncle’s drivers', lines: [['Driver', 'He goes to Aasmaan House tonight, after the fireworks.'], ['Other driver', 'To the Rajvansh boy? Again cards?'], ['Driver', 'Paying a debt. He swaps it when the rockets go up.'], ['Other driver', 'Everybody looks up. Even God looks up.']] },
        ],
        enter: (c) => c.banter([[P, 'In your ear, Kabir. Do not wave. Just listen.']]),
      }),
      {
        kind: 'listen', quiet: true, goal: 'Watch the uncle', // the plan, with the man himself in the frame
        enter(c) {
          c.data.uncle = c.person('mission', bagh.at(8, -10), { name: U }); const you = bagh.at(5, -8.6);
          c.scene({ id: 'm8-mid', skippable: true, end: you, shots: [
            { fade: 'in', cam: { at: `wide:${U}`, look: U, fov: 44, move: 'orbit' }, actors: [{ who: U, at: bagh.at(8, -10), anim: 'look-around' }, { who: 'player', at: you, face: U }], lines: [[P, 'Left inside pocket. He is sweating through the silk.'], [K, 'So when he looks up, I look in.']] },
            { cam: { at: `close:${U}`, move: 'push' }, actors: [{ who: U, anim: 'phone' }], lines: [[U, 'Yes, yes, tonight. Tell your father’s people the debt is closed.'], [U, 'The old woman? She cannot tell gold from ghee.']] },
            { cam: { at: 'close:player', move: 'handheld' }, actors: [{ who: 'player', anim: 'shrug' }], lines: [[K, 'Now I am stealing it on principle.']] },
          ] });
        },
        step: () => true,
      },
      Do.timing({
        goal: 'He looks up at each rocket: press E when the bar turns green', needle: 'His eyes', done: 'Pocket', label: 'Mahesh Uncle', place: 'the uncle, close behind him', n: 3, wide: 0.15, r: 3.2, at: () => bagh.at(8, -8.6), quiet: true,
        enter(c) { c.data.nerve = 0; c.banter([['Everybody', 'Oooooh!']]); if (!c.data.uncle || !c.alive(c.data.uncle)) c.data.uncle = c.person('mission', bagh.at(8, -10), { name: U }); },
        check(c) { if (G.time.step % 70 === 0) T.rocket(bagh.at(4, -4), G.time.step / 70); return c.data.nerve >= 5 && 'The uncle caught your hand in his pocket'; },
        hit(c, n) { T.rocket(bagh.at(8, 0), n); c.banter(n === 1 ? [[K, 'Button.'], [U, 'What a green one! That is a lakh, that one!']] : n === 2 ? [[K, 'Tissue. Tissue. Boiled sweet. Tissue.']] : [[K, 'Seven strings. Good evening, madam.']]); },
        slip(c, n) { c.data.nerve = n; if (n < 4) c.banter([[U, ['Who is pushing?', 'Is that a hand?', 'This is raw silk, whoever you are!'][n - 1]]]); },
      }),
      T.meet({
        name: 'the old lady by the porch', who: D, at: () => bagh.at(-3.5, -3.4), quiet: true, goal: 'An old lady by the porch is waving you over',
        lines: [[D, 'You have quick hands and terrible shoes.'], [K, 'Madam, I am only the clarinet.'], [D, 'That is my necklace. I let Mahesh carry it. I wanted to see.'], [D, 'Get it off this hill before he sues a waiter. Then we talk.']],
      }),
      Do.combo({
        goal: 'Run', beat: 9, quiet: true, timer: 60, late: 'You ran out of time and Mahesh locked the gate',
        stops: () => [{ ...bagh.at(bagh.gx, -5.5), name: 'the drive', line: [U, 'My pocket. MY POCKET! Close the gate!'] }, { ...bagh.at(bagh.gx, -bagh.hz - 2.5), name: 'the gate', line: [G4, 'Goodnight, Doctor! Mind the band!'] }],
      }),
      {
        kind: 'escape', goal: 'Get in the car', timer: 60, late: 'You ran out of time and Mahesh’s men reached the car', lax: true,
        enter(c) { fed(c, 'You ate a paneer tikka on the way out'); if (c.real) c.mark(c.data.car, { kind: 'target', label: 'The groom’s car' }); c.banter([[M, 'Driver saab! My truck is stuck across the road! Sorry! SORRY!']]); },
        step(c) { if (wrecked(c.data.car)) return { fail: 'The getaway car was wrecked' }; return c.riding(); },
      },
      pursuit({
        goal: 'Get down Walkeshwar Road, round the band’s truck', label: 'Chowpatty', to: beach, near: 12,
        gang: (c) => ({ cars: c.picked('m8.gate') === 'bribe' ? 1 : 2, type: 'suv', first: 9, rest: [4, 6], ram: 4, power: 0.3, life: 70 }),
        enter(c) { c.vehicle('van', truck, truck.heading + 1.15, { color: 0xc8303a }); c.clear(truck, 14); },
        lines: [[M, 'Keep LEFT of the truck! Mind the tuba!'], [K, 'Which one is the tuba?'], [M, 'The one that sounds like you are reversing over it!'], [U, 'Two crores round your neck, driver! Stop!']],
        timer: 200, late: 'You ran out of time and Mahesh’s men closed the hill road',
        check: (c) => wrecked(c.data.car) && 'They wrecked the groom’s car',
      }),
      {
        ...T.meet({
          name: 'Dadi, on the sea wall', who: D, key: 'm8.necklace', at: () => by(beach), lax: true, goal: 'Dadi got here first. Walk over',
          lines: [[D, 'I took the lift, a taxi and a shortcut. You took your time.'], [K, 'There was a tuba.'], [D, 'A man on the phone offers you sixty thousand. I offer laddoos.']],
          choice: { prompt: 'The seven strings', options: [{ id: 'return', text: 'Put it back round her neck' }, { id: 'sell', text: 'Sell it. Laddoos do not pay the loan' }] },
          then(c, id) { if (id === 'sell') c.data.bonus = 60000; c.banter(id === 'sell' ? [[D, 'Hm. My husband would have sold it too. Then come back crying.']] : [[D, 'Careful. The clasp bites. So do I.']]); },
        }),
      },
    ],
    resume: Object.fromEntries([2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((k) => [k, (c) => {
      c.data.band = 1; if (k > 3 && k < 11) party(c); if (k === 13) { c.ride('car', 'sports4', beach, { color: 0xefe6d0 }); return; }
      c.ride('car', 'sports4', gate8, { color: 0xefe6d0 }); if (k === 5) T.go(bagh.at(bagh.gx, -5.5)); if (k > 5 && k < 11) T.go(bagh.at(-5.5, -6.5));
    }])),
  };

  // ------------------------------------------------------------------ m9: the Colonel's safe
  const door9 = sagar.at(sagar.gx, -sagar.hz - 4, Math.PI);
  const wall9 = kadamba.at(-23.5, 1, Math.PI), wallOut = kadamba.at(-11, kadamba.hz + 2.2, Math.PI);
  // Round the outside of the wall to Savitri's fish van, in the lane past the east corner.
  const van9 = (() => { const p = kadamba.at(-34, -kadamba.hz - 5), [id, f] = kit.near(p); return lane(id, f, 1); })(), kerb9 = by(van9);
  const window9 = () => kadamba.at(-10.2, 9);
  const m9 = {
    id: 'm9_colonel', title: 'The Colonel Sleeps at Ten', giver: N, reward: 60000, start: door9, place: 'Sagar Mahal, Malabar Hill',
    why: 'Nalini built the safe in Kadamba. Papers inside it could empty Kabir’s own lane in Dhobi Talao.',
    blurb: 'A safe from 1971, a dog called Brigadier, and a window with a bad latch.',
    opening: (c) => { clock(16.2); return scene('m9-open', door9, N, [
      { cam: 'wide', lines: [[N, 'Colonel Sorabji. Kadamba. I built his safe in 1971.'], [K, 'And tonight you want to visit it.'], [N, 'My knees do not climb. Yours do.']] },
      { cam: 'them', anim: 'handover', lines: [[N, 'Rajvansh keeps papers there. The buying-up of Dhobi Talao.'], [K, 'My Dhobi Talao? The tailor’s shop?'], [N, 'Your whole lane, Kabir. Signed by people who died in 1950.']] },
      { cam: 'me', anim: 'point', lines: [[N, 'First, look. From next door. Three photographs.'], c.picked('m8.necklace') === 'return' ? [N, 'Dadi Wadhwani rang ahead. The neighbours will let you in.'] : [N, 'Smile at the gardener. You have no friends up here yet.']] },
    ]); },
    closing: (c) => scene('m9-close', kerb9, V, [
      { cam: 'wide', anim: 'laugh', lines: [[V, 'You smell of dog and old paper. Get in the van!'], [K, 'It smells of surmai.'], [V, 'Then nobody will notice the dog.']] },
      { cam: 'them', lines: [[K, 'Forty names. Every one a neighbour. Every one “sold”.'], [V, 'And the real deed?'], [K, 'It says here: Aasmaan House. Service floor.']] },
      { cam: 'me', mine: 'look-around', lines: [c.picked('m9.medal') === 'take' ? [K, 'I have a dead man’s medal in my pocket. It is heavy.'] : [K, 'The Colonel’s medal is still on his desk. I slept through nothing.'], [V, 'Philosophy later. The van is on a no-parking.']] },
    ]),
    blown: [[N, 'In my day burglars brought a sandwich. For the dog.'], [K, 'The dog and I have unfinished business.']],
    stages: [
      T.meet({
        name: 'the gardener', who: 'Gardener', key: 'm9.garden', at: () => sagar.at(sagar.gx - 0.8, -sagar.hz + 3.5), quiet: true,
        lines: [['Gardener', 'Deliveries at the back. Thieves also at the back.'], [K, 'I am neither. I am here about the view.']],
        choice: { prompt: 'The gardener leans on his rake', options: [{ id: 'bees', text: '“Bee inspection. Have you been stung? You will be.”' }, { id: 'truth', text: '“That dog next door. Is he as bad as he looks?”' }] },
        then(c, id) { c.banter(id === 'bees' ? [['Gardener', 'BEES? I am going on my tea. Till Thursday.']] : [['Gardener', 'Brigadier? Kheema. Three handfuls and he would sell the house.']]); },
      }),
      T.snap({
        goal: 'Go to the corner of the terrace and look over the wall', quiet: true, at: () => sagar.at(-25, 2),
        shots: () => [
          { ...kadamba.at(kadamba.gx, -kadamba.hz), name: 'the gate', line: [N, 'Good. Gate locked at ten. He locks it himself.'] },
          { ...kadamba.at(-11, 1), name: 'the dog', line: [N, 'Heavens. Is that a dog or a sofa?'] },
          { ...kadamba.at(-8, 9), name: 'the study window', line: [N, 'There. That latch was bad in 1971. He never listens.'] },
        ],
      }),
      {
        kind: 'listen', quiet: true, goal: 'Wait for dark',
        enter(c) { // ten hours in one cut
          const p = kadamba.at(-28, -4, Math.PI), q = kadamba.at(-29.6, -4);
          T.go(p); clock(25.2);
          c.scene({ id: 'm9-mid', skippable: true, end: p, shots: [
            { fade: 'in', cam: { at: 'wide:player', look: 'player', move: 'pull' }, actors: [{ who: 'player', at: p, anim: 'look-around' }], lines: [[K, 'One in the morning. Half a kilo of kheema. My mother would be proud.']] },
            { cam: { at: 'close:player', move: 'push' }, actors: [{ who: 'player', anim: 'phone' }, { who: N, at: q, anim: 'talk' }], lines: [[N, 'The wall has one bad stone. I noticed it in 1971.'], [K, 'Did you fix anything in 1971?'], [N, 'The safe, Kabir. I fixed the safe.']] },
          ] });
        },
        step: () => true,
      },
      Do.search({
        goal: 'Find the loose stone in the wall', quiet: true, at: null,
        spots: () => [-10, -1, 9].map((z, i) => ({ ...kadamba.at(-27.2, z), name: ['By the drain', 'Under the creeper', 'Behind the bins'][i] })),
        nothing: [[K, 'A drain. A very thorough drain.'], [K, 'Something in this creeper has teeth.'], [K, 'Bins. The rich throw away whole chairs.']],
        leave(c) { T.go(wall9); c.banter([[K, 'And over. Quiet knees. Good knees.']]); },
      }),
      T.dog({
        name: 'Brigadier', quiet: true, at: () => kadamba.at(-11, 1, Math.PI + HALF),
        enter: (c) => c.banter([[K, 'Hello, sir. Permission to approach, sir.']]),
        fed: (c, n) => c.banter([[[K, 'One for you. Not the hand. The KHEEMA.']], [[K, 'Two. We are becoming acquainted.']], [[K, 'Three. At ease, Brigadier.']]][n - 1]),
      }),
      Do.sneak({
        goal: 'Slip along the side of the house to the study window', label: 'Study window', to: window9, quiet: true, caught: 'The watchman’s torch found you',
        watch: () => [{ ...kadamba.at(-13.4, 17), face: kadamba.h, period: 9 }, { ...kadamba.at(-1.5, -7), face: kadamba.h - HALF, period: 10 }],
        enter: (c) => c.banter([[W, 'Brigadier? Why are you smiling, Brigadier?'], ['Other watchman', 'Dogs do not smile. You need tea.']]),
      }),
      work({ goal: 'Hold E to work the bad latch', away: 'Go back to the study window', bar: 'The latch', secs: 5, label: 'Study window', at: window9, quiet: true, enter: (c) => c.banter([[N, 'Lift, then left, then apologise to it.']]) }),
      T.indoors('study', {
        kind: 'listen', quiet: true, goal: 'Somebody is already in here',
        enter(c) {
          const met = c.picked('m2.sparrow');
          c.scene({ id: 'm9-sparrow', skippable: true, end: T.spot(0.8, 1.6), shots: [
            { fade: 'in', cam: { at: 'over:player', look: X, move: 'push' }, actors: [{ who: X, at: T.spot(-0.6, -2.4, Math.PI), anim: 'look-around', face: 'player' }, { who: 'player', at: T.spot(0.8, 1.6), face: X }], lines: [[X, 'Before you shout: I was here first.'], [K, 'Sparrow?'], [X, met === 'pay' ? 'You paid me fairly once. It was confusing.' : 'You owe me a white sedan, taxi man.']] },
            { cam: { at: `two:player,${X}`, move: 'orbit' }, actors: [{ who: X, anim: 'shrug' }], lines: [[X, 'Two nights I have listened to this safe. It only hums.'], [K, 'It hums for the lady who built it.'], [X, 'So. Half each? Or my two friends outside come in?']],
              choice: { prompt: 'Sparrow is between you and the safe', options: [{ id: 'deal', text: 'Half each. And you hold the torch' }, { id: 'fight', text: 'Call your friends. I have had a long day' }] } },
          ] }, 'm9.sparrow', (q, id) => q.banter(id === 'fight' ? [[X, 'Boys! Mind the vase!']] : [[X, 'Deal. I am an excellent torch.']]));
        },
        step: () => true,
      }),
      T.when((c) => c.picked('m9.sparrow') === 'fight', T.indoors('study', {
        kind: 'fight', quiet: true, goal: 'Knock out Sparrow’s two friends, one at a time. Left mouse punches',
        enter(c) { fed(c, 'You found the Colonel’s brandy and a cheese sandwich'); c.data.field = T.spot(0, 0); c.data.crew = c.crew([T.spot(-3.4, 1)], { health: 45 }); c.data.next = 1; c.banter([['Friend', 'Is this a fight? Nobody told me shoes off.']]); },
        step(c) { if (c.data.next && c.t > 0.5 && !c.data.crew.alive.length) { c.data.next = 0; fed(c, 'The cheese sandwich had a second half'); c.data.crew = c.crew([T.spot(3.6, 2.6)], { health: 45 }); c.banter([['Other friend', 'I was only holding the bag. Now I am annoyed.']]); return; }
          const left = c.data.crew.alive; c.objectiveText(`Knock out Sparrow’s friends (left mouse): ${left.length + c.data.next} left`); c.unmark(); for (const q of left) c.mark(q, { kind: 'target', label: 'Friend', beam: false, radius: 0.8, route: false, glyph: 'person' }); if (c.t > 0.5 && !left.length) { c.callOff(); c.banter([[X, 'Fine! FINE. I will hold the torch.']]); return true; } },
      })),
      T.indoors('study', Do.timing({
        goal: 'Listen to the dial: press E when the bar turns green', needle: 'The dial', done: 'Tumblers', label: 'The safe', place: 'the safe', n: 5, wide: 0.14, r: 2.6, at: () => T.spot(0, -3.1), quiet: true,
        check: (c) => c.data.k.miss >= 7 && 'The dial jammed and the Colonel’s bell rang',
        enter: (c) => c.banter([[N, 'She was my second. Be polite to her.'], [X, 'She talks about safes like my mother talks about sons.']]),
        hit(c, n) { if (n === 2) c.banter([[X, 'How do you know where to stop?'], [K, 'It sighs. Shh.']]); if (n === 4) c.banter([[N, 'One more. She always saves one.']]); },
        slip(c, n) { if (n < 5) c.banter([[N, ['Do not FORCE her.', 'That was the 1974 model, Kabir. Think.', 'My crossword is less stubborn.', 'Breathe out, then turn.'][n - 1]]]); },
      })),
      T.indoors('study', T.call({
        who: N, key: 'm9.medal', quiet: true, goal: 'Papers first. Then the desk',
        lines: [[K, 'Dhobi Talao. Forty signatures. My father’s name is here.'], [N, 'Your father signed nothing. He could not even sign for milk.'], [K, 'There is a medal on the desk. Real gold.']],
        choice: { prompt: 'The Colonel’s medal', options: [{ id: 'leave', text: 'Leave it. He earned it' }, { id: 'take', text: 'Take it. So did I' }] },
        then(c, id) { if (id === 'take') c.data.bonus = 15000; c.banter(id === 'take' ? [[X, 'Even I left that. EVEN I.']] : [[X, 'Soft. I like it. Do not tell people.']]); },
      })),
      {
        kind: 'listen', quiet: true, goal: 'A light goes on',
        enter(c) {
          const p = kadamba.at(-11, 13, Math.PI), q = kadamba.at(-11, 9.4, Math.PI); T.go(p);
          c.scene({ id: 'm9-colonel', skippable: true, end: p, shots: [
            { fade: 'in', cam: { at: `wide:${C}`, look: C, move: 'push' }, actors: [{ who: C, at: q, face: 'player', anim: 'angry' }, { who: 'player', at: p, face: C }], lines: [[C, 'HALT! Who goes there? Friend or bridge partner?'], [K, 'Gas inspection, Colonel.'], [C, 'At half past one? Splendid. Discipline at last.']] },
            { cam: { at: `over:player`, look: C, move: 'handheld' }, actors: [{ who: C, anim: 'point' }], lines: [[C, 'One moment. We have no gas.'], [C, 'BRIGADIER! Seize him! ... Why is he wagging?']] },
          ] });
        },
        step: () => true,
      },
      work({ goal: 'Hold E to climb the back wall', away: 'Run (Shift) to the back wall', bar: 'Over the wall', secs: 1.4, label: 'Back wall', at: () => kadamba.at(-11, kadamba.hz - 1.7), quiet: true, timer: 45, late: 'The watchmen reached the wall before you', enter: (c) => c.banter([[W, 'Thief! Or a guest! Stop, whichever!']]), leave: () => T.go(wallOut) }),
      Do.combo({
        goal: 'Run', beat: 9, quiet: true, timer: 75, late: 'The torches caught up with you among the trees',
        stops: () => [[-28.6, kadamba.hz + 2, 'the corner', [K, 'He threw a SLIPPER. It had a crest on it.']], [-28.8, 2, 'the creeper', [X, 'Left! No. MY left!']], [-28.8, -kadamba.hz + 2, 'the lane', [W, 'Colonel, he went that way! No, that is the postbox!']]].map(([x, z, name, line]) => ({ ...kadamba.at(x, z), name, line })).concat({ ...kerb9, name: 'the fish van', line: [V, 'Kabby! Stop admiring nature!'] }),
        enter: (c) => { c.vehicle('van', van9); },
      }),
    ],
    resume: {
      ...Object.fromEntries([4, 5, 6].map((k) => [k, () => { clock(25.2); T.go(k === 6 ? window9() : wall9); }])),
      ...Object.fromEntries([7, 9, 10].map((k) => [k, () => { clock(25.2); T.go(window9()); }])),
      11: () => { clock(25.5); T.go(kadamba.at(-11, 13)); }, 12: () => { clock(25.5); T.go(kadamba.at(-11, 13)); }, 13: () => { clock(25.5); T.go(wallOut); },
    },
  };

  // ------------------------------------------------------------------ m10: Aasmaan House
  const start10 = lane('wk1', 0.3, 1), gate10 = outside(tower), service = () => tower.at(18.4, 8);
  const sand = () => { for (const [x, z] of [[-640, -935], [-622, -878], [-660, -935], [-600, -900], [-650, -870]]) if (G.world.surface(x, z) === 'sand') return { x, z, heading: 0 }; return { ...beach }; };
  const ends = () => ({ ...sand() });
  const ally = (c) => c.picked('m10.ira') === 'truth';
  const m10 = {
    id: 'm10_aasmaan', forgive: true, title: 'Nothing Above Us', giver: B, reward: 180000, start: by(start10), place: 'Walkeshwar Road',
    why: 'The true deed to Kabir’s lane is in the vault of Aasmaan House. Bosco has a guest’s supercar and a valet’s cap.',
    blurb: 'A hundred and seventy metres of somebody else’s money.',
    opening: (c) => { clock(27.6); return scene('m10-open', by(start10), B, [
      { cam: 'wide', anim: 'point', lines: [[B, 'Garuda V10. A guest left it with me for polishing.'], [K, 'And the guest?'], [B, 'Asleep in a flowerpot. It was that kind of party.']] },
      { cam: 'them', anim: 'handover', lines: [[B, 'Tonight you are the valet. Here. Cap. It has nits.'], [K, 'Lovely.'], [B, 'One scratch on her and they will look at your face.']] },
      { cam: 'me', lines: [c.picked('m9.sparrow') === 'deal' ? [B, 'Your Sparrow left a parcel on the roof. Orange and red. Do not ask.'] : [B, 'There is a banner on the roof. Big. Strong. Just saying.'], [B, 'The deed is on the service floor. Then it is yours to improvise.']] },
    ]); },
    closing: (c) => scene('m10-close', ends(), F, [
      { cam: 'wide', anim: 'laugh', lines: [[F, 'I brought bun maska to a crime scene. Look at us.'], [K, { glide: 'I flew, Firoza. Badly. But I flew.', car: 'I borrowed his car. He has others.', talk: 'We talked. He read page one. He sat down.' }[c.picked('m10.out')] || 'It is done.']] },
      { cam: 'them', anim: 'handover', lines: [[F, 'Forty families, still asleep. They will never know.'], [K, 'Good. My mother would charge me rent.']] },
      { cam: 'me', mine: 'lean', lines: [ally(c) ? [K, 'His daughter posted the forged ones to every newspaper.'] : [K, 'His cameras have me from nine angles. My best is the left.'], c.picked('m8.necklace') === 'return' ? [F, 'And Dadi told the whole hill you are her nephew.'] : [F, 'Dadi is asking who sold her necklace. Eat quickly.']] },
    ]),
    blown: [[B, 'You fell out of the tallest house in Bombay? STYLISH.'], [K, 'Next time I use the front door. I will ring.']],
    stages: [
      board('super1', 'the guest’s Garuda', start10),
      {
        kind: 'fragile', goal: 'Deliver the Garuda to Aasmaan House without a scratch', wheels: 'super1', lax: true,
        enter(c) { c.data.paint = 1; c.mark(gate10, { radius: 4, label: 'Aasmaan House' }); c.banter([[K, 'Six hundred horses, and all of them are watching me.'], [B, 'Do not touch the red button.'], [K, 'Which red button?'], [B, 'Good. That is the spirit.'], [K, 'It lights up like eight houses that hate each other.']]); },
        step(c) {
          if (c.player.vehicle?.type === 'super1') c.data.car = c.player.vehicle; if (wrecked(c.data.car)) return { fail: 'The Garuda was wrecked' };
          c.bar('paint', 'Paintwork', c.data.paint, c.data.paint < 0.4 ? 'hibiscus' : 'leaf'); if (c.data.paint <= 0) return { fail: 'Too many scratches: no valet drives like that' };
          c.objectiveText(arrive(c, gate10, 'Drive the Garuda up to Aasmaan House, gently')); return c.riding('super1') && c.at(gate10, 9) && c.slow;
        },
      },
      T.meet({
        name: 'the gate desk', who: G4, key: 'm10.gate', at: () => tower.at(tower.gx + 2, -tower.hz - 2), quiet: true,
        lines: [[G4, 'Valets do not get out. Valets park.'], [K, 'The owner is asleep in a flowerpot. I have his keys.'], [G4, 'Which flowerpot?']],
        choice: { prompt: 'The gate desk is waiting', options: [{ id: 'keys', text: '“The expensive one. He was singing. Shall I wake him?”' }, { id: 'colonel', text: '“Colonel Sorabji sent me about the gas.”' }] },
        then(c, id) { const known = id === 'colonel' && c.picked('m9.medal') === 'leave'; c.data.calm = id === 'keys' || known; c.banter(id === 'keys' ? [[G4, 'God, no. Not the singing. Staff entrance, right side.']] : known ? [[G4, 'He spoke of you! The honest gas man. Go, go.']] : [[G4, 'The Colonel was robbed of a medal. I am watching you.']]); },
      }),
      walk({
        goal: 'Walk in through the gate with the champagne crate', label: 'The forecourt', to: () => tower.at(tower.gx, -28.5), quiet: true,
        enter: (c) => c.banter([[G4, 'Lift with the knees, valet.']]),
      }),
      walk({
        goal: 'Cross the forecourt with the champagne crate', label: 'Past the fountain', to: () => tower.at(18.5, -30), quiet: true,
        enter: (c) => c.banter([[K, 'Crate on the shoulder. Face behind the crate. Invisible.'], ['Footman', 'You! Is that the good champagne?'], [K, 'It is the champagne for people who ask.']]),
      }),
      Do.sneak({
        goal: 'Reach the service door while the footmen look away', label: 'Service door', to: service, quiet: true, caught: 'A footman asked to see your gloves. You have no gloves',
        watch: (c) => [{ ...tower.at(25.5, -12), face: tower.h + Math.PI, period: 9 }, { ...tower.at(28.5, 12), face: tower.h - HALF, period: 11 }].slice(0, c.data.calm === false ? 2 : 1),
      }),
      T.indoors('aasmaan_in', T.cameras({
        goal: 'Walk down the corridor and keep off the cameras’ spots', label: 'The lounge', quiet: true, to: () => T.spot(0, -1.5),
        spots: () => [[20, 5], [13, 4.4], [6, 5.6]].map(([z, period]) => ({ ...T.spot(0, z), period })),
        enter: (c) => c.banter([[K, 'A corridor longer than my street. For the mops.'], [N, 'The cameras sweep. Wait, then walk. Like a mother-in-law.']]),
      })),
      T.indoors('aasmaan_in', {
        ...T.meet({
          name: 'the woman on the sofa', who: A, key: 'm10.ira', quiet: true, at: () => T.spot(2.2, -4.6, -HALF), goal: 'Somebody is sitting where staff do not sit',
          lines: [[A, 'You are not staff. Staff never look at the ceiling.'], [K, 'It is a lot of ceiling.'], [A, 'Ira Rajvansh. I live here. Forty-one lifts and no milk.'], [A, 'Tell me something interesting. Or I press this button.']],
          choice: { prompt: 'Ira’s thumb is on the button', options: [{ id: 'truth', text: 'Tell her about the forty families' }, { id: 'joke', text: '“I am the milkman. You have forty-one lifts.”' }, { id: 'threat', text: '“Press it. See who comes first.”' }] },
          then(c, id) {
            c.banter(id === 'truth' ? [[A, 'He told me that lane was empty.'], [K, 'My mother lives in it. She is very full.'], [A, 'Then take it. I never liked that vault.']] : id === 'joke' ? [[A, 'Ha! Five minutes, milkman. Then I get bored again.']] : [[A, 'Oh, you are the boring kind.'], ['Loudspeaker', 'Security to the service floor. Security.']]);
          },
        }),
      }),
      T.indoors('aasmaan_in', Do.timing({
        goal: 'The vault: press E when the bar turns green', needle: 'The bolts', done: 'Bolts drawn', label: 'The vault', place: 'the vault door', r: 3, wide: 0.13, quiet: true, at: () => T.spot(-3.2, -4.4),
        get n() { return ally(G.missions?.run?.c || { picked: () => null }) ? 3 : 5; }, // Ira has drawn two of them
        check: (c) => (c.picked('m10.ira') === 'threat' && c.t > 60 ? 'Security reached the vault before you opened it' : c.data.k.miss >= 7 && 'The vault sealed itself for the night'),
        enter: (c) => c.banter([[N, 'Not one of mine. Swiss. No sense of humour.']]),
        hit(c, n) { if (n === 2) c.banter([[N, 'Listen under the hum. There is always a hum.']]); },
        slip(c, n) { if (n < 4) c.banter([[N, ['Swiss! They do not forgive.', 'Less wrist. More prayer.', 'I heard that. All of Zurich heard that.'][n - 1]]]); },
      })),
      T.indoors('aasmaan_in', {
        kind: 'listen', quiet: true, goal: 'Open the vault',
        enter(c) {
          fed(c, 'A silver tray outside the vault: canapés. You ate nine');
          c.scene({ id: 'm10-mid', skippable: true, end: T.spot(0, -6.4), shots: [
            { fade: 'in', cam: { at: 'close:player', move: 'push' }, actors: [{ who: 'player', at: T.spot(-2.6, -4.4, -HALF), anim: 'look-around', face: T.spot(-5, -4.4) }], lines: [[K, 'Paintings. Bullion. A signed cricket bat. And one brown envelope.'], [K, '“Dhobi Talao, 1938.” Forty thumbprints. One is my grandfather’s.']] },
            { cam: { at: 'over:player', look: A, move: 'handheld' }, actors: [{ who: A, at: T.spot(1.4, -4.8, -HALF), face: 'player', anim: 'point' }, { who: 'player', face: A }], sfx: 'alarm', lines: [[A, 'That noise is my father. He heard the vault in his sleep.'], [K, 'Which way is out?'], [A, 'Down is guards. Up is the sky.']] },
          ] });
        },
        step: () => true,
      }),
      T.indoors('aasmaan_in', T.climb({
        goal: 'Run (Shift) up the long stair to the helipad', label: 'Roof door', quiet: true, timer: 70, late: 'You ran out of time and they locked the roof door', to: () => T.spot(0, -28.4),
        men: (c) => [[-2, 14], [2, 17], [0, 21], [1.5, 24]].slice(0, c.picked('m10.ira') === 'threat' ? 4 : 2).map(([x, z]) => T.spot(x, z)),
        enter: (c) => c.banter([['Guard', 'Stop! Those stairs were just polished!'], [K, 'A hundred and seventy metres of stairs. I drive a TAXI.']]),
      })),
      {
        kind: 'listen', quiet: true, goal: 'The helipad',
        enter(c) {
          clock(6.35); const q = T.roof(true), h = Math.atan2(sand().x - q.x, -(sand().z - q.z)), at = (f, s, g = 0) => ({ x: q.x + Math.sin(h) * f + Math.cos(h) * s, z: q.z - Math.cos(h) * f + Math.sin(h) * s, heading: h + g });
          T.go(at(2, 0)); const cam = at(-9, 3.5), high = at(-19, -9), t = ally(c);
          c.scene({ id: 'm10-roof', skippable: true, end: at(3, 0), shots: [
            { fade: 'in', dur: 4.5, cam: { at: { x: high.x, y: q.y + 7, z: high.z }, look: 'player', fov: 60, move: 'push' }, actors: [{ who: 'player', at: at(2, 0), face: at(9, 0), anim: 'look-around' }], lines: [[K, 'So this is what they were buying. The whole morning.']] },
            { cam: { at: { x: cam.x, y: q.y + 2.1, z: cam.z }, look: 'player', fov: 42 }, actors: [{ who: R, at: at(-3.4, 0.5), face: 'player', anim: 'talk' }, { who: 'player', face: R }], lines: [[R, 'Good morning. You are standing on my view.'], [K, 'It goes all the way to my mother’s window.'], [R, 'Not for long. Name a price. Everybody does.']] },
            { cam: { at: 'over:player', look: R, move: 'push' }, actors: [{ who: R, anim: 'point' }, ...(t ? [{ who: A, at: at(-3, -2.6), face: 'player', anim: 'lean' }] : [])], lines: t ? [[A, 'He told me it was empty, Papa. YOU told me it was empty.'], [R, 'Go inside, Ira.'], [A, 'I have been inside for twenty-six years.']] : [[R, 'There are nine men on the stairs. There is one of you.'], [K, 'I noticed. I counted twice.']],
              choice: { prompt: 'The edge, the garage lift, or the man', options: [{ id: 'glide', text: c.picked('m9.sparrow') === 'deal' ? 'Sparrow’s parcel. It has straps. Jump' : 'That banner has ropes. Jump' }, { id: 'car', text: 'Snatch his keys and take the garage lift' }, { id: 'talk', text: t ? 'Let his daughter finish her sentence' : 'Hold the deed over the edge and negotiate' }] } },
          ] }, 'm10.out', (r, id) => { if (id === 'car') { T.roof(false); T.go(tower.at(-28, -2)); } });
        },
        step: () => true,
      },
      T.when((c) => c.picked('m10.out') === 'glide', T.glide({
        goal: 'Glide to Chowpatty beach', label: 'Chowpatty', quiet: true, to: sand,
        enter: (c) => c.banter([[K, 'I have made a MISTAKE!'], [R, 'He JUMPED? Nobody jumps! It is in the lease!'], [B, 'I can see you from the garage! Bend your KNEES!'], [K, 'Marine Drive. The Fort. Every pothole. Look at you, Bombay.'], [K, 'Lift, please. Wind, uncle, a little lift.']]),
      })),
      T.when((c) => c.picked('m10.out') === 'car', {
        kind: 'board', goal: 'Get in Rajvansh’s Vajra', quiet: true,
        enter(c) { c.keep('car', 'super3', tower.at(-20, -12, Math.PI + 0.5)); c.mark(c.data.car, { kind: 'target', label: 'The Vajra' }); c.banter([[K, 'Fourteen cars. He will not miss one. He will miss this one.']]); },
        step: (c) => c.riding('super3'),
      }),
      T.when((c) => c.picked('m10.out') === 'car', pursuit({
        goal: 'Take the Vajra down the hill to Chowpatty', label: 'Chowpatty', to: beach, near: 12, gang: { cars: 2, type: 'suv', first: 8, rest: [3, 5], ram: 5, power: 0.4, life: 70 },
        lines: [[R, 'Not the VAJRA! Shoot AROUND it!'], [K, 'He loves this car. Finally, a weakness.']], timer: 200, late: 'You ran out of time and they closed the hill road', check: (c) => wrecked(c.data.car) && 'The Vajra was wrecked',
      })),
      T.when((c) => c.picked('m10.out') === 'talk', Do.timing({
        goal: 'Hold his eye: press E when he wavers and the bar turns green', needle: 'His nerve', done: 'Points made', label: 'Rajvansh', place: 'Rajvansh', n: 4, r: 4, quiet: true, get wide() { return ally(G.missions?.run?.c || { picked: () => null }) ? 0.18 : 0.12; },
        at: () => { const q = T.pad(); return { x: q.x, z: q.z }; },
        check(c) { T.keepOn(); return c.data.k.miss >= 5 && 'He stopped listening and the nine men came up'; },
        enter(c) { T.roof(true); const q = T.pad(); c.person('mission', { x: q.x + 1.7, z: q.z + 0.4, heading: -HALF }, { name: R }); if (ally(c)) c.person('mission', { x: q.x + 1.4, z: q.z - 1.8, heading: -HALF }, { name: A }); },
        hit(c, n) { c.banter([[[K, 'Forty thumbprints, sir. Yours is not one of them.']], [[R, 'Paper burns.'], [K, 'Photographs do not. Ask Nalini.']], [[R, 'What does a taxi driver want with a lane?'], [K, 'To go home to it.']], ally(c) ? [[A, 'Papa. Let him have it. Come and have breakfast.'], [R, '... Is there milk?']] : [[R, 'Take the service lift. Before I wake up properly.']]][n - 1]); },
        slip(c, n) { if (n < 4) c.banter([[R, ['I bought a lighthouse last week. I do not blink.', 'You are boring me at a height.', 'Nine men, driver.'][n - 1]]]); },
        leave() { T.roof(false); T.go(by(beach)); },
      })),
      walk({ goal: 'Walk to Firoza on the sand', label: 'Firoza', to: ends, lax: true, enter: (c) => c.banter([[F, 'Is that you, or did a circus fall down?']]) }),
    ],
    onCollision(c, k) { if (c.data.paint !== undefined && c.player.vehicle?.type === 'super1') { c.data.paint -= k * 1.4; if ((c.data.ouch = (c.data.ouch || 0) + 1) < 4) c.banter([[B, ['I FELT that. In my wallet.', 'She is Italian-ish! She bruises!', 'Tell them it is a pattern.'][c.data.ouch - 1]]]); } },
    resume: {
      2: (c) => { clock(27.6); c.data.paint = 1; c.ride('car', 'super1', gate10); },
      ...Object.fromEntries([3, 4, 5, 6, 7, 8, 9, 10].map((k) => [k, () => { clock(27.8); T.go(k < 6 ? tower.at(-14, -40) : service()); }])),
      11: () => { T.go(service()); }, 16: () => { T.go(ends()); }, // a blown escape goes back to the roof, where the choice is made again
    },
  };
  return [m8, m9, m10];
}

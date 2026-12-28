// Side jobs that run on the mission engine and can be taken again and again: a tiffin round,
// a sightseeing fare and the last launch across the harbour. Owner: PLAY.
const R = 'Raghu', O = 'Odile', T = 'Tony';

export function buildJobs(G, kit) {
  const { kerb, lane, roadDist } = kit;
  const wrecked = (v) => v && (v.destroyed || v.health <= 0);

  // ---------- Dabba Dash: five doors, any order, one clock ----------
  const doors = [
    { p: lane('vn4', 0.5, 1), who: 'the share brokers', line: 'Extra pickle? He remembered!' },
    { p: lane('mg1', 0.5, 1), who: 'the gallery guard', line: 'I have been looking at a painting of mangoes since ten.' },
    { p: lane('mg2', 0.45, 1), who: 'the museum ticket desk', line: 'Two rotis short. Tell my wife I noticed.' },
    { p: lane('mc4', 0.45, -1), who: 'the college warden', line: 'Quick, before the hostel smells it.' },
    { p: lane('mc2', 0.5, -1), who: 'the ministry clerk', line: 'Sign here. And here. In triplicate.' },
  ];
  const dabbaStart = kerb('vn3', 0.35, 1);
  const lap = doors.reduce((s, d, i) => s + roadDist(i ? doors[i - 1].p : dabbaStart, d.p), 0);
  const dabba = {
    id: 'j_dabba', kind: 'dabba', side: true, forgive: true, title: 'Dabba Dash', giver: R, reward: 1800, why: 'Raghu’s cycle has a puncture. Five people are waiting for lunch: deliver to all five, in any order.', start: { ...dabbaStart, radius: 2.2 },
    stages: [
      { kind: 'board', enter(c) { c.talk({ who: R, lines: [[R, 'Puncture! Five lunches! In this trade nobody is late. Nobody!']], choice: { prompt: 'Raghu’s round', options: [{ id: 'plain', text: 'Just the five tiffins' }, { id: 'race', text: 'Bet him ₹500 you beat his record' }] } }, 'dabba.bet'); }, goal: 'Get in any vehicle: press F beside one', step: (c) => c.riding() },
      {
        goal: 'Deliver five tiffins, in any order', wheels: true, timer: (c) => (80 + lap / 6.5) * (c.picks['dabba.bet'] === 'race' ? 0.85 : 1), late: 'You ran out of time with tiffins still in the car',
        enter(c) { c.data.left = doors.map((d) => ({ ...d, m: c.mark(d.p, { label: `Tiffin: ${d.who}`, radius: 3.5, beam: false, route: false }) })); c.data.near = null; },
        step(c) {
          let best = null, bd = Infinity;
          for (const d of c.data.left) { const e = c.dist(d.p); if (e < bd) { bd = e; best = d; } }
          // The nearest door is the one the map leads to; it changes only when another is clearly closer.
          const cur = c.data.near;
          if (!cur || !c.data.left.includes(cur) || bd < c.dist(cur.p) - 40) { c.data.near = best; for (const d of c.data.left) { d.m.route = d.m.beam = d === best; } }
          c.objectiveText(`Slow down at the marker: tiffin for ${c.data.near.who}. ${c.data.left.length} left`);
          if (bd < 9 && Math.abs(c.player.speed || 0) < 4) {
            c.unmark(best.m); c.data.left.splice(c.data.left.indexOf(best), 1);
            c.say(best.who[0].toUpperCase() + best.who.slice(1), best.line); G.audio?.play?.('checkpoint', {});
            if (!c.data.left.length) { c.data.bonus = Math.round(c.timer / 5) * 50 + (c.picks['dabba.bet'] === 'race' ? 500 : 0); return true; }
          }
        },
      },
    ],
    outro: [[R, 'Five out of five! I will tell people you are my nephew.']],
  };

  // ---------- The Scenic Fare: landmarks named as they go by ----------
  const sights = [
    { p: lane('mg2', 0.5, -1), name: 'The museum at Kala Ghoda', line: 'Opened in 1922, dome and all. The garden is where you hide from the school trips.' },
    { p: lane('mg1', 0.35, -1), name: 'Rajabai Clock Tower', line: 'Over there, above the trees. 1878. It used to play hymns. Now it plays the hour, mostly on time.' },
    { p: lane('dn1', 0.2, 1), name: 'Flora Fountain', line: 'She is the Roman goddess of flowers. She has watched every traffic jam since the 1860s.' },
    { p: lane('dn2b', 0.6, 1), name: 'The terminus', line: 'Gargoyles, peacocks, three million people a day. And one clean bench, if you know where.' },
    { p: lane('mg4', 0.85, 1), name: 'Metro Cinema', line: 'Art Deco, 1938. My parents met in the balcony. They were watching different films.' },
    { p: lane('md3', 0.6, -1), name: 'The Queen’s Necklace', line: 'And that is the whole bay, wearing its jewellery. No charge for this part.' },
  ];
  const plain = (n) => n.replace(/ \(.*\)/, '');
  const scenic = {
    id: 'j_sights', kind: 'sights', side: true, forgive: true, title: 'The Scenic Fare', giver: O, reward: 1500, why: 'Odile and Bruno have one evening in the city. Drive them past six sights, gently.', start: { ...kerb('csm', 0.45, 1), radius: 2.2 },
    stages: [
      { kind: 'board', enter(c) { c.talk({ who: O, lines: [[O, 'Monsieur! One evening, two cameras, no guidebook. Bruno gets seasick.']], choice: { prompt: 'The tour', options: [{ id: 'truth', text: 'Tell them the real history' }, { id: 'tall', text: 'Tell them the better stories' }] } }, 'sights.tale'); }, goal: 'Get in a car for your guests (no two-wheelers)', step: (c) => c.riding() && !c.player.vehicle?.spec?.twoWheeler && !c.player.vehicle?.spec?.water },
      {
        goal: 'Drive your guests past the sights', wheels: true,
        enter(c) { c.data.i = 0; c.data.mood = 1; c.data.seen = new Set(); c.data.t = 0; c.mark(sights[0].p, { label: sights[0].name, radius: 5 }); },
        step(c, dt) {
          const v = c.player.vehicle, i = c.data.i, at = sights[i], last = i === sights.length - 1;
          if (wrecked(v)) return { fail: 'The car was wrecked' };
          c.data.away = v ? 0 : (c.data.away || 0) + dt; if (c.data.away > 25) return { fail: 'You left your guests behind' };
          if (c.data.mood <= 0) return { fail: 'Too many knocks: your guests got out' };
          c.objectiveText(!v ? 'Get back in the car' : last ? 'Stop on Marine Drive to finish the tour' : `Drive past ${at.name.replace(/^The /, 'the ')}`);
          c.bar('mood', `Sights named ${c.data.seen.size} · guests’ mood`, c.data.mood, c.data.mood > 0.4 ? 'leaf' : 'hibiscus');
          // Anything famous that slides past the window gets its name called out, with the side it is on.
          if ((c.data.t -= dt) <= 0 && v) {
            c.data.t = 0.5;
            for (const l of G.world.map.LANDMARKS) {
              const dx = l.x - v.pos.x, dz = l.z - v.pos.z;
              if (c.data.seen.has(l.id) || dx * dx + dz * dz > 80 * 80) continue;
              const s = dx * Math.cos(v.heading) + dz * Math.sin(v.heading);
              c.data.seen.add(l.id); c.data.t = 2.5; c.toast(`On your ${s > 0 ? 'right' : 'left'}: ${plain(l.name)}`, 'good');
              break;
            }
          }
          if (v && c.at(at.p, last ? 10 : 20) && (!last || c.slow)) {
            c.say(i % 2 ? O : 'Kabir', i % 2 ? `Bruno, look! ${at.name}!` : c.picks['sights.tale'] === 'tall' ? `${at.name}. Haunted. By a landlord.` : at.line); if (i % 2) c.say('Kabir', at.line);
            c.unmark(); c.data.i++; G.audio?.play?.('checkpoint', {});
            if (last) { c.data.bonus = (c.picks['sights.tale'] === 'tall' ? 400 : 0) + c.data.seen.size * 100 + Math.round(c.data.mood * 10) * 100; return true; }
            c.mark(sights[i + 1].p, { label: sights[i + 1].name, radius: 5 });
          }
        },
      },
    ],
    onCollision(c, k) { if (c.data.mood !== undefined) c.data.mood -= k * 1.2; },
    outro: [[O, 'Magnifique. Bruno only screamed twice.']],
  };

  // ---------- The Last Launch: bring the harbour crews ashore ----------
  const GATE = { x: 232, z: 540 };
  const calls = [{ x: 372, z: 500, who: 'the dredger crew', line: 'Eleven days on a dredger. Is there still land?' }, { x: 400, z: 330, who: 'the lightship keeper', line: 'I brought the cat. The cat is not optional.' }];
  const berth = () => G.vehicles.filter((v) => v.type === 'boat' && !v.destroyed && !v.driver && Math.hypot(v.pos.x - GATE.x, v.pos.z - GATE.z) < 170).sort((a, b) => Math.hypot(a.pos.x - G.player.pos.x, a.pos.z - G.player.pos.z) - Math.hypot(b.pos.x - G.player.pos.x, b.pos.z - G.player.pos.z))[0] || null;
  const launch = {
    id: 'j_launch', kind: 'ferry', side: true, forgive: true, title: 'The Last Launch', giver: T, reward: 2600, why: 'Tony’s knee is bad. Take his boat out, collect two crews from the harbour and bring them back.', start: { ...kerb('pj1', 0.12, 1), radius: 2.2 },
    available: () => calls.every((p) => G.world.surface(p.x, p.z) === 'water') && !!G.vehicleSys?.types?.boat && (G.world.spawnPoints?.moorings || []).some((m) => Math.hypot(m.x - GATE.x, m.z - GATE.z) < 170),
    stages: [
      {
        goal: 'Get in the motor launch at the Gateway steps', quiet: true, // Tony’s own boat: no theft
        kind: 'board',
        enter(c) {
          c.talk({ who: T, lines: [[T, 'My knee says no boats tonight. Two crews are still out there.']], choice: { prompt: 'Tony’s fare', options: [{ id: 'fair', text: 'Charge the crews the usual' }, { id: 'free', text: 'Bring them home free: they talk well of you' }] } }, 'launch.fare');
          c.data.boat = berth();
          const m = (G.world.spawnPoints?.moorings || []).filter((q) => Math.hypot(q.x - GATE.x, q.z - GATE.z) < 170).sort((a, b) => c.dist(a) - c.dist(b))[0];
          if (!c.data.boat && m) c.data.boat = c.vehicle('boat', m, m.heading);
          if (c.data.boat) c.mark(c.data.boat, { kind: 'target', label: 'Launch', route: false });
        },
        step(c) {
          const v = c.player.vehicle;
          if (v?.type === 'boat') { c.data.boat = v; c.data.dock = { x: v.pos.x, z: v.pos.z }; return true; }
          if (!c.data.boat || wrecked(c.data.boat) || !G.vehicles.includes(c.data.boat)) return { fail: 'The launch sank' };
          const m = c.markers[0]; if (m) { m.x = c.data.boat.pos.x; m.z = c.data.boat.pos.z; }
        },
      },
      ...[...calls, null].map((p, i) => ({
        goal: p ? `Collect ${p.who}` : 'Bring everyone back to the Gateway', late: 'You ran out of time and the last train left without them',
        timer: (c) => (i ? c.data.left : 200),
        enter(c) { c.data.to = p || c.data.dock; c.data.away = 0; c.mark(c.data.to, { label: p ? p.who : 'Gateway steps', radius: 9, route: false, y: 0 }); },
        step(c, dt) {
          const b = c.data.boat, aboard = c.player.vehicle === b;
          if (wrecked(b) || !G.vehicles.includes(b)) return { fail: 'The launch sank' };
          c.data.away = aboard ? 0 : c.data.away + dt; if (c.data.away > 25) return { fail: 'You left the launch and let it drift away' };
          c.data.left = c.timer;
          const close = c.at(c.data.to, 24);
          c.objectiveText(!aboard ? 'Get back in the launch (F)' : close ? 'Slow down beside the marker' : p ? `Collect ${p.who}` : 'Bring everyone back to the Gateway');
          if (aboard && close && Math.abs(b.speed) < 5) { if (p) c.say(p.who[0].toUpperCase() + p.who.slice(1), p.line); else c.data.bonus = Math.round(c.timer / 10) * 100 + (c.picks['launch.fare'] === 'free' ? 0 : 300); return true; }
        },
      })),
    ],
    outro: [[T, 'Both crews and a cat. The cat was not on my list, so the cat travels free.']],
  };
  return [dabba, scenic, launch];
}

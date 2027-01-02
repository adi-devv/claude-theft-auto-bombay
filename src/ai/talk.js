// Talking to people in the street: who can be talked to, what can be said to whom, what comes of
// it. One conversation at a time. The choices are drawn by src/ui/talk.js; peds.js holds the
// person still (state 'chat'). G opens it; 1-6, or the arrows and Enter, choose; walking off ends it.
import { PLACES } from '../world/mapdata.js';
import { headingTo, wrap } from './util.js';

const REACH = 2.3, KEY = 'KeyG';
const NAMES = { constable: 'Constable', vendor: 'Stallholder', taxi: 'Taxi driver', gang: 'Local tough', beggar: 'Old man', tourist: 'Tourist' };
const LINES = {
  morning: ['Morning, boss. The kali-peeli queue is already past the signal.', 'Up early? Then you get the good pav. After nine it is all rubber.', 'Subah subah the whole city smells of coffee and diesel. I like it.'],
  day: ['Garmi is too much, na? Stay on the shady side of the road.', 'My tiffin went to the wrong office. Somebody in Fort is enjoying my bhindi.', 'Three meetings today, and all three could have been one phone call.'],
  evening: ['Evening breeze has come. Whole of Bombay will be on the wall now.', 'One hour to reach home, minimum. So I walk slowly and pretend it is exercise.', 'Best time, this. Even the crows calm down.'],
  night: ['Late, yaar. Last local does not wait for anyone.', 'Night is the only time this road can breathe.', 'If you are hungry, find the bhurji cart. If you are not hungry, find it anyway.'],
  rain: ['Umbrella is useless here. The rain comes sideways, like my landlord.', 'Two drops and the tracks go under. Every single year, surprise!', 'Kanda bhaji weather, boss. Nothing else matters.'],
  sea: ['High tide tonight. Sit too close and you will be washed for free.', 'I come and tell the sea my problems. It has never once interrupted.', 'Look at the lights bending round. They can keep their hill stations.'],
  cricket: ['That boy at the maidan bowled three bouncers in a row. His own uncle was batting!', 'We needed nine off six. Nine! Do not ask me about it.', 'My knee is gone, but my cover drive? Still first class.'],
  traffic: ['They dug up the road to fix the road they dug up.', 'In this city the horn is not rude. It is punctuation.', 'Green light means go. Red light means go, but look worried.'],
};
const GREET = ['Kasa kay? All well?', 'Namaskar. Busy day?', 'Hello ji. Got a minute?', 'Kya chal raha hai?'];
const PRAISE = ['That colour suits you, by the way.', 'You have a kind face. Rare at this hour.', 'Whoever ironed that, give them a raise.'], PRAISED = ['Arre, stop it! ...No, go on.', 'Thank you, boss. My day is made.', 'Flattery? In this humidity? Bless you.'];
const INSULT = ['You walk like a buffalo in a china shop.', 'Is that your face or did a bus stop there?', 'Even the pigeons are avoiding you.'], HURT = ['Badtameez! Who raised you?', 'Mind your tongue. I will remember this face.', 'Chal, hatt! Go shout at the sea.'];
const SULK = ['You? I have nothing to say to you.', 'I remember you. Keep walking.', 'First learn manners, then come and talk.'];

export function createTalk(G, S, stats) {
  const P = G.player, rng = G.rng.stream('talk'), keys = [], memory = new WeakMap();
  let voiced = null; // the reply on its way: lips and hands start when its caption does
  let ped = null, options = [], sel = 0, kind = '', reply = null, replyT = 0, prompt = null, near = null, closing = 0, bragT = 0, fightT = -99, prev = null, menu = 'main', said = 0;
  const pick = (a) => a[Math.floor(rng.next() * a.length)], who = (p) => p.slot || p; // a stall keeper stays the same person
  const mind = (p) => { let m = memory.get(who(p)); if (!m) memory.set(who(p), (m = { mood: 0, met: 0, off: 0, free: false, gave: 0, robbed: false })); return m; };
  const me = (t) => G.ui?.subtitle?.('Kabir', t, 2.4), name = (p) => p.name || NAMES[kindOf(p)] || (p.look?.female ? 'Woman' : 'Man');
  const them = (t, act, wait = 1.3) => { reply = { t, act }; replyT = wait; };
  const pay = (d, why) => G.combat?.money?.(d, why);
  const armed = () => P.weapon !== 'fist';
  G.events.on('weapon:fired', () => { fightT = G.time.t; }); G.events.on('player:damaged', () => { fightT = G.time.t; });
  // While a conversation is open its keys belong to it, not to the weapons or the controls.
  if (typeof window !== 'undefined') window.addEventListener('keydown', (e) => {
    if (e.repeat || G.ui?.menu) return;
    if (!ped) { if (e.code === KEY) keys.push('open'); return; }
    const n = /^(?:Digit|Numpad)([1-6])$/.exec(e.code), k = n ? +n[1] : e.code === 'ArrowUp' ? 'up' : e.code === 'ArrowDown' ? 'down' : e.code === 'Enter' || e.code === KEY || e.code === 'KeyE' ? 'ok' : null;
    if (k === null) return;
    keys.push(k); e.stopImmediatePropagation(); e.preventDefault();
  }, true);

  function kindOf(p) {
    if (p.role === 'cop') return 'constable';
    if (p.role === 'thug' || p.hostile) return 'gang';
    if (p.role === 'vendor') return 'vendor';
    if (p.role === 'driver') return 'taxi';
    if (p.role !== 'civilian') return 'anyone';
    if (p.kindT !== undefined) return p.kindT;
    let k = 'anyone';
    const at = (id, r) => Math.hypot(PLACES[id].x - p.pos.x, PLACES[id].z - p.pos.z) < r;
    for (const v of G.vehicles) if (v.type === 'taxi' && !v.driver && Math.hypot(v.pos.x - p.pos.x, v.pos.z - p.pos.z) < 4.5 && !p.look.female) k = 'taxi';
    if (k === 'anyone' && p.seed % 5 === 0 && (at('gateway', 95) || at('taj', 80) || at('promenade', 160) || at('marine-drive', 160))) k = 'tourist';
    else if (k === 'anyone' && p.seed % 13 === 0 && !p.look.female && !p.mate) k = 'beggar';
    return (p.kindT = k);
  }
  const FREE = { walk: 1, stroll: 1, slot: 1, idle: 1, chat: 1, return: 1, cricket: 0 };
  function fighting() {
    if (G.time.t - fightT < 6 || P.wanted > 2 || P.health <= 0) return true;
    for (const p of G.peds) if (!p.dead && p.hostile && p.role !== 'cop' && Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z) < 25) return true;
    return false;
  }
  const canTalk = (p) => !p.dead && !p.gone && !p.vehicle && (FREE[p.state] || (p.role === 'cop' && p.state === 'hunt' && P.wanted < 3)) && !(p.role === 'mission' || p.mission);
  function find() {
    let best = null, bs = 1e9; const fx = Math.sin(P.heading), fz = -Math.cos(P.heading);
    for (const p of G.peds) {
      const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, d = Math.hypot(dx, dz);
      if (d > REACH || d < 0.05 || Math.abs(p.pos.y - P.pos.y) > 1.2 || !canTalk(p)) continue;
      const f = (dx * fx + dz * fz) / d; if (f < 0.45 && d > 0.8) continue;
      const s = d - f; if (s < bs) { bs = s; best = p; }
    }
    return best;
  }

  // ---------- what can be said ----------
  const opt = (id, text) => ({ id, text });
  function fill() {
    menu = 'main'; sel = 0; const m = mind(ped), cost = 400 * Math.max(1, P.wanted);
    const T = opt('threat', armed() ? 'Threaten' : 'Act tough');
    if (kind === 'vendor') options = [opt('ask', "What's good today?"), opt('haggle', 'Haggle'), opt('buy', 'Buy'), opt('way', 'Ask the way'), opt('news', "What's going on?"), T];
    else if (kind === 'constable') options = [opt('greet', 'Greet'), opt('way', 'Ask the way'), ...(P.wanted > 0 ? [opt('bribe', `Slip him ₹${cost}`)] : [opt('news', "What's going on?")]), opt('insult', 'Insult')];
    else if (kind === 'taxi') options = [opt('way', 'Ask the way'), opt('roads', 'Talk about the roads'), opt('news', "What's going on?"), opt('insult', 'Insult'), T];
    else if (kind === 'beggar') options = [opt('give', 'Give ₹10'), opt('greet', 'Greet'), opt('news', "What's going on?"), opt('insult', 'Insult')];
    else if (kind === 'gang') options = [opt('greet', 'Greet'), opt('news', "What's going on?"), opt('insult', 'Insult'), T];
    else options = [opt('greet', 'Small talk'), opt('way', 'Ask the way'), opt('news', "What's going on?"), kind === 'tourist' ? opt('photo', 'Offer to take a photo') : opt('praise', 'Compliment'), opt('insult', 'Insult'), T];
    if (m.robbed) options = [opt('greet', 'Greet'), T];
  }
  function smallTalk() {
    const h = G.time.clock ?? 12, p = ped.pos, sea = Math.hypot(p.x + 490, p.z + 260) < 260 || Math.hypot(p.x - 174, p.z - 522) < 90;
    if (G.weather.rain > 0.25) return pick(LINES.rain);
    const r = rng.next();
    if (sea && r < 0.45) return pick(LINES.sea);
    if (r < 0.62) return pick(LINES.cricket);
    if (r < 0.76) return pick(LINES.traffic);
    return pick(h < 5 ? LINES.night : h < 11 ? LINES.morning : h < 17 ? LINES.day : h < 21.5 ? LINES.evening : LINES.night);
  }
  const dist = (q) => Math.hypot(q.x - P.pos.x, q.z - P.pos.z);
  function bearing(q) { const a = wrap(headingTo(q.x - P.pos.x, q.z - P.pos.z)); return ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][(Math.round(a / (Math.PI / 4)) + 8) % 8]; }
  function rumour() {
    const list = [], C = G.combat?.stash;
    for (const s of C?.spots || []) if (!C.found.has(s.id)) list.push({ x: s.x, z: s.z, label: 'Rumour: hidden goods', t: 'Boys were hiding something there last night. Heavy, wrapped in a gunny bag.', w: 0.7 });
    for (const m of G.markers) if (m.fixed && m.x !== undefined && (m.mission || m.race)) list.push({ x: m.x, z: m.z, label: m.label || (m.race ? 'Rumour: a race' : 'Rumour: work'), t: m.race ? 'Fast cars, loud boys, cash on the bonnet. Go and see.' : 'Somebody there is looking for a person who does not ask questions.', w: 1 });
    for (const s of G.shops?.list || []) list.push({ x: s.x, z: s.z, label: s.name || 'Shop', t: s.kind === 'arms' ? 'That shop sells more than it puts in the window.' : `${s.name || 'That place'}? Decent people. Tell them I sent you.`, w: 1.6 });
    let b = null, bd = 1e9;
    for (const q of list) { const d = dist(q); if (d < 25) continue; const v = d * q.w * rng.range(0.6, 1.5); if (v < bd) { bd = v; b = q; } }
    return b;
  }
  const mark = (q) => G.ui?.setWaypoint?.({ x: q.x, z: q.z, label: q.label });
  function places() {
    const L = Object.values(PLACES).map((q) => ({ x: q.x, z: q.z, label: q.name, d: dist(q) })).filter((q) => q.d > 70).sort((a, b) => a.d - b.d).slice(0, 5);
    menu = 'way'; sel = 0; options = L.map((q) => ({ id: 'go', text: q.label, to: q })); options.push(opt('back', 'Never mind'));
  }
  const cross = (m, n) => { m.mood = Math.max(-3, Math.min(3, m.mood + n)); };
  function anger(m, line) {
    const b = ped.brave;
    if (kind === 'gang' || (b > 0.8 && kind !== 'vendor' && kind !== 'beggar')) { them(line, 'scold', 0.7); bragT = 1.8; const p = ped; closing = 1.7; p.afterChat = 'fight'; } else them(line, 'scold');
  }
  function threat(m) {
    const p = ped, b = p.brave;
    p.mind = 'threatened';
    if (!armed()) { me('You know who I am?'); if (b > 0.7 || kind === 'gang') return anger(m, 'Come on then, hero!'); them(b < 0.3 ? 'I want no trouble, bhai.' : 'With those arms? Go and eat something first.', b < 0.3 ? 'shrug' : 'no'); cross(m, -1); return; }
    me('Quiet. Wallet. Slowly.');
    cross(m, -3);
    if (kind === 'gang' || b > 0.78) { them('You picked the wrong person!', 'scold', 0.5); p.afterChat = 'fight'; closing = 1.3; return; }
    if (b < 0.5) {
      const n = m.robbed ? 0 : Math.max(20, Math.min(400, Math.round(((G.combat?.people?.purse?.(p) ?? 80) * 0.7) / 10) * 10));
      p.purse = 0; m.robbed = true; p.handsT = 2.6; p.clip = '';
      them(n ? 'Le lo, take it! Just do not shoot!' : 'You already took everything!', 'give', 0.9); if (n) { reply.pay = n; } p.afterChat = 'flee'; closing = 3.2;
    } else if (b < 0.64) { them('Police! POLICE!', 'startle', 0.4); reply.crime = true; p.afterChat = 'flee'; closing = 1.1; } else { them('Bachao! Help!', 'startle', 0.3); p.afterChat = 'flee'; closing = 0.8; }
  }
  function choose(i) {
    const c = options[i]; if (!ped || !c || closing || reply) return false;
    sel = i; const m = mind(ped), my = P.character, cold = m.mood <= -1 && !['threat', 'insult', 'give', 'bribe', 'back'].includes(c.id);
    my?.gesture?.({ insult: 'scold', threat: 'point', give: 'give', bribe: 'give', way: 'shrug', photo: 'photo', praise: 'talkB' }[c.id] || (rng.next() < 0.5 ? 'talkA' : 'talkB'));
    stats.talks = (stats.talks || 0) + 1; said++;
    G.events.emit('talk:choice', { ped, id: c.id, kind, refused: cold });
    if (cold) { me(c.id === 'greet' ? pick(GREET) : `${c.text}`); them(m.robbed ? 'You robbed me! Stay away!' : pick(SULK), 'no'); if (c.id !== 'go') closing = 3; return true; }
    switch (c.id) {
      case 'greet': me(pick(GREET)); if (kind === 'gang') { anger(m, 'Who said you could stand here?'); break; } them(kind === 'constable' ? (P.wanted ? 'Your face is familiar. Too familiar.' : pick(['Move along nicely, and we are friends.', 'Eleven hours on my feet and one cutting chai. Greet the chai.', 'Helmet, licence, papers. Oh, you are walking? Good man.'])) : kind === 'beggar' ? 'Bhagwan bhala kare, beta. The knees are bad but the gossip is good.' : m.mood > 0 ? `Arre, my friend! ${smallTalk()}` : smallTalk(), m.met ? 'talkB' : rng.next() < 0.3 ? 'namaste' : 'talkA'); break;
      case 'praise': me(pick(PRAISE)); them(pick(PRAISED), 'namaste'); cross(m, 1); break;
      case 'insult': me(pick(INSULT)); cross(m, -2); if (kind === 'constable') { them('Say that again at the chowki. Go on.', 'scold'); break; } anger(m, pick(HURT)); break;
      case 'threat': threat(m); break;
      case 'way': me(kind === 'taxi' ? 'Boss, which way for...' : 'Excuse me, how do I get to...'); places(); return true;
      case 'back': fill(); return true;
      case 'go': { const q = c.to; me(`${q.label}?`); mark(q); them(`${q.label}? Go ${bearing(q)}, about ${Math.max(50, Math.round(q.d / 50) * 50)} metres. ${pick(['Ask again at the signal.', 'You cannot miss it. Everybody does.', 'Walk, do not take a cab. They will show you the whole city.'])}`, 'point'); G.events.emit('talk:route', q); fill(); break; }
      case 'news': { me('Anything happening around here?'); if (kind === 'gang' && m.mood < 1) { anger(m, 'You ask a lot of questions.'); break; } const q = rumour(); if (!q) { them('Nothing. Even the crows are bored.', 'shrug'); break; } mark(q); them(`${m.gave ? 'For you, beta, free: ' : ''}${q.t} I will show you on the map.`, 'point'); G.events.emit('talk:rumour', q); break; }
      case 'ask': me("What's good today?"); them(pick(['Vada pav, straight from the oil. The green chutney has opinions.', 'Everything is good. The fresh thing is better.', 'Take the one from the back. The front ones are for tourists.']), 'talkB'); break;
      case 'haggle': me('That is the tourist price, bhau. Tell me the real one.'); if (m.off) them('I already cut it! You want my shirt too?', 'no'); else if (ped.brave < 0.75 || m.mood > 0) { m.off = 5; them('Fine, fine. Five rupees less, and do not tell the queue.', 'nod'); } else them('Fixed price. Like the sunrise.', 'no'); break;
      case 'buy': {
        const s = (G.shops?.list || []).find((q) => Math.hypot(q.x - ped.pos.x, q.z - ped.pos.z) < 6 && q.kind === 'food');
        if (s && !m.off && G.ui?.openShop) { const id = s.id; end('shop'); G.ui.openShop(id); return true; }
        const cost = 20 - m.off; me('One vada pav, extra chutney.');
        if (P.cash < cost) them('Credit is over. It died with my father.', 'no'); else if (G.playerSys?.eating?.active) them('Finish that one first!', 'no'); else { pay(-cost, 'vada pav'); G.audio?.play?.('coins', { gain: 0.5 }); m.off = 0; cross(m, 1); them('Careful, garam hai!', 'give', 0.8); closing = 1.6; ped.afterChat = 'feed'; }
        break;
      }
      case 'roads': me('How are the roads today?'); them(pick(LINES.traffic), 'talkB'); break;
      case 'give': if (P.cash < 10) { me('Sorry baba, empty pockets.'); them('Then keep the good wishes. Also free.', 'namaste'); break; } pay(-10, 'charity'); me('Take, baba. Have a chai.'); m.gave++; cross(m, 2); them('Jeete raho, beta. Come and ask me what I hear. No charge.', 'namaste'); break;
      case 'photo': me('Shall I take one of you with that behind?'); if (m.gave) { them('We have forty already! But thank you!', 'nod'); break; } m.gave = 1; cross(m, 1); them('Oh, brilliant! Here, for your trouble.', 'wave', 2.8); reply.pay = 30 + Math.floor(rng.next() * 5) * 10; reply.why = 'photo tip'; break;
      case 'bribe': {
        const cost = 400 * Math.max(1, P.wanted); me('Chai-pani, saheb. For the family.');
        if (P.cash < cost) { them('With what? Come back when you have pockets.', 'no'); break; }
        if (P.wanted > 2) { them('Too late for chai-pani!', 'no'); break; }
        if (m.mood < 0 || rng.next() < (P.wanted > 1 ? 0.3 : 0.15) && !api.sure) { pay(-Math.round(cost / 2), 'bribe refused'); them('Bribing an officer? I will keep this as evidence.', 'scold', 0.9); G.police?.wanted?.set?.(Math.min(5, P.wanted + 1)); closing = 1.8; break; }
        pay(-cost, 'bribe'); const n = P.wanted - 1; if (n <= 0) G.police?.wanted?.clear?.(); else G.police?.wanted?.set?.(n);
        them('I saw nothing. It was very dark. At any hour.', 'nod', 0.9); ped.afterChat = 'calm'; fill(); break;
      }
    }
    m.met++;
    return true;
  }

  // ---------- the course of it ----------
  function start(p) {
    if (ped || !p || !canTalk(p) || P.mode !== 'foot') return false;
    if (fighting()) { G.ui?.toast?.('Nobody stops to chat in the middle of this', 'info'); G.events.emit('talk:refused', { ped: p, why: 'combat' }); return false; }
    ped = p; kind = kindOf(p); prev = p.state === 'chat' ? 'walk' : p.state; closing = 0; reply = null; said = 0; p.afterChat = null;
    p.state = 'chat'; p.partner = 'player'; p.chatT = 60; p.clip = ''; P.talking = true;
    fill(); G.events.emit('talk:start', { ped: p, kind });
    return true;
  }
  function end(why = 'left') {
    if (!ped) return;
    const p = ped, a = p.afterChat; ped = null; options = []; P.talking = false; P.character?.lookAt?.(null); p.afterChat = null; p.partner = null; reply = null; closing = 0; keys.length = 0;
    if (p.state === 'chat') {
      p.state = prev === 'slot' && !p.slot ? 'return' : prev; p.handsT = 0; p.clip = ''; if (p.slot) p.tx = p.slot.heading;
      if (a === 'flee') S.startFlee(p, P.pos.x, P.pos.z); else if (a === 'fight') { if (p.slot) { p.slot.ped = null; p.slot = null; p.seatY = 0; } p.state = 'fight'; p.t = 12; } else if (a === 'calm' && prev === 'hunt' && !P.wanted) p.state = 'return';
      if (a === 'feed') G.playerSys?.eating?.start?.(25);
    }
    G.events.emit('talk:end', { ped: p, why });
  }
  function lips() {
    const { e, p, r } = voiced, c = p.character, up = !e || G.ui.hud.subtitle === e;
    if (!c || p.dead || (e && e.done)) { voiced = null; return; }
    if (up && !voiced.on) { voiced.on = true; c.gesture?.(r.act); c.speak?.(r.t, Math.min(3.2, 0.8 + r.t.length * 0.05)); if (!e) voiced = null; } else if (up && e.v?.mode === 'words') c.mood.said = e.v.begun && !e.v.done ? 0.4 : Math.min(c.mood.said, 0.05);
  }
  function update(dt) {
    if (voiced) lips();
    if (!ped) {
      if (G.time.step % 6 === 0) { near = P.mode === 'foot' && !P.sitting && !P.eating && !P.aiming && P.speed < 5 && !G.ui?.menu ? find() : null; prompt = near ? { key: 'G', text: kindOf(near) === 'anyone' ? 'Talk' : `Talk to the ${NAMES[kindOf(near)].toLowerCase()}` } : null; }
      if (keys.length) { keys.length = 0; const p = P.mode === 'foot' && !P.sitting ? find() : null; if (p) { near = null; prompt = null; start(p); } }
      return;
    }
    const p = ped, I = G.input, dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, d = Math.hypot(dx, dz);
    if (p.dead || p.gone || p.state !== 'chat' || P.mode !== 'foot' || P.health <= 0) return end('broken');
    if (d > 3.4 || (I.axis('moveX') || I.axis('moveY') || I.pressed('jump') || I.pressed('enterExit') || I.pressed('fire'))) return end('left');
    p.chatT = 60; p.tx = headingTo(-dx, -dz);
    const w = wrap(headingTo(dx, dz) - P.heading); P.heading = wrap(P.heading + Math.max(-5 * dt, Math.min(5 * dt, w)));
    p.character?.lookAt?.(P.pos.x, P.pos.y + 1.62, P.pos.z); P.character?.lookAt?.(p.pos.x, p.pos.y + 1.58 * (p.scale || 1), p.pos.z);
    if (reply && (replyT -= dt) <= 0) {
      const r = reply; reply = null; const e = G.ui?.subtitle?.(name(p), r.t, 3.4) || null; if (e) e.ped = p; voiced = { e, p, r, on: false }; if (/^(give|point)$/.test(r.act)) G.audio?.play?.(r.pay ? 'notes' : 'cloth', { x: p.pos.x, z: p.pos.z, gain: 0.5 }); G.events.emit('talk:line', { ped: p, text: r.t });
      if (r.pay) pay(r.pay, r.why || 'robbery'); if (r.why === undefined && (r.pay || r.crime)) G.events.emit('crime', { type: 'robbery', severity: 1, x: p.pos.x, z: p.pos.z, by: 'player' });
    }
    if (closing && (closing -= dt) <= 0) return end('over');
    while (keys.length && ped) { const k = keys.shift(); if (k === 'up') sel = (sel + options.length - 1) % options.length; else if (k === 'down') sel = (sel + 1) % options.length; else if (k !== 'open') choose(k === 'ok' ? sel : k - 1); }
  }
  const api = {
    start, choose, end, update, mind, kindOf, find, sure: false, // sure: a bribe never backfires (tests)
    get active() { return !!ped; }, get ped() { return ped; }, get kind() { return kind; }, get options() { return options; }, get sel() { return sel; }, get prompt() { return ped ? null : prompt; }, get busy() { return !!reply || !!closing; }, get name() { return ped ? name(ped) : ''; }, get menu() { return menu; },
  };
  return api;
}

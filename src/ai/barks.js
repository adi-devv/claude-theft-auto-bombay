// The street talks (G.barks): people near the player say a short line when something happens to
// them or near them, and talk among themselves when nothing does. The lines are in lines.js, the
// voices in audio/voice.js. Up to three captions, each over its speaker's head. Nothing is said
// during a cutscene, over a job's dialogue or in the middle of a conversation (talk.js).
// Cheap by design: everybody is looked at once in twelve steps, and only for what can apply.
import { PLACES, ZONES, pointInPoly } from '../world/mapdata.js';
import { traitsOf } from '../player/looks.js';
import { REACT, WARES, MUTTER, PLACE, HOUR, SKY, PHONE, TALKS } from './lines.js';

const EVERY = 12, AGAIN = 320, HEAR = 26, CHAT = 13; // steps between looks round; seconds before a line may come back; metres
// What matters more, seconds before the same thing is remarked on again, and how far off it is remarked on.
const WHEN = {
  carhit: [3, 1, 30], punched: [3, 1.2, 20], carjacked: [3, 1, 20], shots: [3, 2.6, 34], explosion: [3, 3, 60], copshoot: [3, 5, 34], gundrawn: [3, 4, 13], scraped: [3, 3, 25], bumped: [3, 1.6, 3], nearmiss: [3, 2.5, 9],
  copwarn: [2, 5, 32], copcall: [2, 9, 34], coplost: [2, 8, 40], npccrash: [2, 5, 26], carfire: [2, 7, 28], pavement: [2, 4, 13], wrongway: [2, 6, 20], redlight: [2, 6, 26], horned: [2, 2.5, 12], stuckbehind: [2, 7, 16], onroad: [2, 5, 20], boatstolen: [2, 6, 45], bought: [2, 2, 8], sitdown: [2, 6, 4.5], stare: [2, 9, 2], busboard: [2, 8, 10],
  theftseen: [1, 5, 20], fightseen: [1, 5, 15], body: [1, 8, 9], crashseen: [1, 6, 22], sprint: [1, 9, 6], wanted: [1, 8, 24], rainstart: [1, 9, 20], thunder: [1, 14, 20], trainboard: [1, 6, 16], hurt: [1, 14, 9],
};
const LABEL = { constable: 'Constable', hawker: 'Hawker', taxi: 'Taxi driver', auto: 'Auto driver', bus: 'Bus driver', rider: 'Rider', driver: 'Driver', tough: 'Local tough', tourist: 'Tourist', uncle: 'Uncle', aunty: 'Aunty', student: 'Student', office: 'Office worker', fisherman: 'Fisherman', cricketer: 'Cricketer', passenger: 'Passenger' };
const SELLS = { vadapav: 'Vada pav seller', chai: 'Chai seller', bhel: 'Bhel seller', juice: 'Juice seller', paan: 'Paan seller', curios: 'Curio seller', balloons: 'Balloon seller', toys: 'Toy seller', news: 'Paper seller', goods: 'Hawker' };
const CALM = { walk: 1, stroll: 1, slot: 1, idle: 1, chat: 1, return: 1, cricket: 1 }, MUTE = { fall: 1, hit: 1, dead: 1 };
const byPlayer = (G, by) => by === 'player' || by === G.player;

export function createBarks(G, S, stats) {
  const P = G.player, rng = G.rng.stream('barks'), col = G.world.colliders, net = G.world.roadnet;
  const used = new Map(), last = {}, log = [], by = (stats.barks = {});
  const slots = [0, 1, 2].map(() => ({ on: false, el: null, tag: null, box: null, ped: null, veh: null, pri: 0, t: 0, h: 0, line: '', trig: '', say: null, voiced: false, mood: '', x: 0, y: 0, w: 0, tall: 0, shown: false }));
  const waiting = Array.from({ length: 6 }, () => ({ on: false, t: 0, trig: '', ped: null, veh: null, pri: 0, who: '' }));
  const pair = { on: false, a: null, b: null, lines: null, i: 0, gap: 0, slot: null, key: '' };
  const bodies = [], keys = [], api = { on: true, stats: { spoken: 0, reactions: 0, ambient: 0, exchanges: 0, by, places: {} }, log, ms: 0, react, place: 'street', used, slots, pair, choose, ambient, chatter: true };
  let ambT = 4, now = 0, lastRed = null, leg = null, legDir = 0, wrongT = 0, idleT = 0, stareT = 0, stared = null, wasSat = false, wet = G.weather.rain > 0.2, quietT = 0, fx = 0, fz = -1, W = 960, H = 540, em = 10, frames = 0, root = null, ms = 0;

  // ---------- who they are ----------
  function wareOf(p) {
    if (p.ware) return p.ware;
    let k = '', bd = 4; const sp = G.world.spawnPoints;
    for (const l of [sp.stalls, sp.vendors]) for (const s of l || []) { const d = Math.hypot(s.x - p.pos.x, s.z - p.pos.z); if (s.kind && d < bd) { bd = d; k = s.kind; } }
    k = k === 'vada-pav' ? 'vadapav' : k; return (p.ware = k === 'customer' || WARES[k] ? k : p.seed % 7 === 0 ? 'news' : 'goods');
  }
  function kindOf(p) {
    if (p.bark) return p.bark;
    const f = p.look?.female;
    if (p.role === 'cop') return (p.bark = 'constable'); if (p.role === 'cricketer') return (p.bark = 'cricketer');
    if (p.role === 'thug' || p.hostile) return 'tough'; if (p.role === 'driver') return (p.bark = 'driver');
    if (p.role === 'vendor' && wareOf(p) !== 'customer') return (p.bark = 'hawker');
    const k = p.role === 'civilian' ? G.talk?.kindOf?.(p) : 'anyone'; if (k === 'taxi' || k === 'tourist') return (p.bark = k); if (k === 'beggar') return (p.bark = 'uncle');
    const g = p.look ? traitsOf(p.look).gait : 0, at = placeOf(p.pos.x, p.pos.z), h = G.time.clock;
    if (g === 3) return (p.bark = f ? 'aunty' : 'uncle'); if (g === 2 && f) return (p.bark = 'aunty');
    if (!f && p.seed % 2 && ((at === 'colaba' && p.pos.x < -40) || (at === 'gateway' && p.pos.x > 205))) return (p.bark = 'fisherman');
    if (h > 7.5 && h < 21 && p.seed % 3 && /fort|ballard|churchgate|cst/.test(at)) return (p.bark = 'office');
    return (p.bark = p.seed % 5 < 2 ? 'student' : 'any');
  }
  const kindOfCar = (v) => (v.driver === 'police' || v.tags?.has?.('police') ? 'constable' : v.type === 'taxi' || v.type === 'auto' || v.type === 'bus' ? v.type : v.spec?.twoWheeler ? 'rider' : 'driver');
  function nameOf(p, k) { return p.name || (k === 'hawker' ? SELLS[wareOf(p)] || 'Hawker' : LABEL[k]) || (p.look?.female ? 'Woman' : 'Man'); }
  const near = (id, x, z, r) => { const q = PLACES[id]; return !!q && Math.hypot(q.x - x, q.z - z) < r; };
  const inZone = (id, x, z) => { const q = ZONES.find((o) => o.id === id); return !!q?.poly && pointInPoly(x, z, q.poly); };
  function placeOf(x, z) {
    if (x < -850 && z < -690) return 'hill'; if (inZone('chowpatty', x, z) || near('chowpatty', x, z, 70)) return 'chowpatty';
    for (const id of ['oval', 'cross', 'azad']) if (inZone(id, x, z)) return 'maidan';
    if (near('gateway', x, z, 95)) return 'gateway'; if (near('churchgate', x, z, 80) || (x > -335 && x < -262 && z > -400 && z < -60)) return 'churchgate';
    if (near('cst', x, z, 110) || (x > 205 && x < 330 && z > -720 && z < -430)) return 'cst'; if (near('crawford', x, z, 110)) return 'market';
    if (x < -430 && net.nearest(x, z, 34)?.road.name === 'Marine Drive') return 'marine';
    if (x > 310 && z > -420 && z < -110) return 'ballard'; if (z > 400 && x > -140 && x < 175) return 'colaba'; if (x > -70 && x < 320 && z > -370 && z < 400) return 'fort';
    return 'street';
  }

  // ---------- choosing words ----------
  const fresh = (l) => { const t = used.get(l); return t === undefined || now - t > AGAIN; };
  function choose(list) { if (!list?.length) return ''; const n = list.length, o = Math.floor(rng.next() * n); for (let i = 0; i < n; i++) { const l = list[(o + i) % n]; if (fresh(typeof l === 'string' ? l : l[0])) return l; } return ''; }
  const reply = (trig, k) => { const R = REACT[trig]; if (!R) return ''; const own = R[k]; return (own && rng.next() < 0.6 && choose(own)) || choose(R.any) || choose(own); };

  // ---------- who speaks ----------
  const facing = (x, z) => { const e = G.camera.matrixWorld.elements, dx = x - e[12], dz = z - e[14]; return (dx * fx + dz * fz) / (Math.hypot(dx, dz) || 1); };
  const clear = (x, y, z) => { const e = G.camera.matrixWorld.elements; let dx = x - e[12], dy = y - e[13], dz = z - e[14]; const d = Math.hypot(dx, dy, dz); return d < 5 || !col.raycast(e[12], e[13], e[14], dx / d, dy / d, dz / d, d - 1, tall); };
  const tall = (s) => !s.low;
  const may = (p, hush, afar) => !p.dead && !p.gone && (p.character || afar) && !p.mission && p.role !== 'mission' && !MUTE[p.state] && now - (p.saidT ?? -99) > hush;
  function witness(x, z, r, not, cops, far = 0) {
    let b = null, bs = 1e9;
    for (const p of G.peds) {
      if (!may(p, cops ? 2 : 7, true) || p === not || (p.role === 'cop') !== !!cops || (p.hostile && !cops)) continue;
      const d = Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z); if (d > HEAR + (cops ? 10 : far) || Math.hypot(p.pos.x - x, p.pos.z - z) > r) continue;
      let taken = false; for (const q of waiting) if (q.on && q.ped === p) taken = true; for (const q of slots) if (q.on && q.ped === p) taken = true; if (taken) continue;
      const s = d + (facing(p.pos.x, p.pos.z) > 0.5 ? 0 : 14) + (p.character ? 0 : 6); if (s < bs) { bs = s; b = p; }
    }
    return b;
  }
  // Something has happened. `o`: { ped | veh: the one who speaks, x, z: where, n: how many, wait, not }.
  function react(trig, o = {}) {
    const w = WHEN[trig]; if (!api.on || !w || now < 0.5 || now - (last[trig] ?? -99) < w[1] || quiet()) return false;
    const x = o.x ?? P.pos.x, z = o.z ?? P.pos.z; let some = false;
    for (let i = 0; i < (o.n || 1); i++) {
      const veh = i ? null : o.veh || null, p = veh ? null : (!i && o.ped) || witness(x, z, w[2], o.not || null, o.cops, o.far);
      if (!veh && !p) break; if (p && (p.gone || p.dead)) break;
      if (Math.hypot((veh || p).pos.x - P.pos.x, (veh || p).pos.z - P.pos.z) > HEAR + Math.max(10, o.far || 0)) break;
      let q = null; for (const c of waiting) if (!c.on) { q = c; break; } if (!q) break;
      q.on = true; q.late = 0; q.t = (o.wait ?? 0.15) + i * 0.9 + rng.next() * 0.25; q.trig = trig; q.ped = p; q.veh = veh; q.pri = w[0]; q.who = o.who || ''; some = true;
    }
    if (some) last[trig] = now;
    return some;
  }

  // ---------- saying it ----------
  function build() {
    root = G.ui?.hud?.el; if (!root) return false;
    for (const s of slots) { s.el = document.createElement('div'); s.el.className = 'bark'; s.box = document.createElement('div'); s.box.appendChild(document.createElement('b')); s.box.appendChild(document.createTextNode('')); s.el.appendChild(s.box); root.insertBefore(s.el, root.firstChild); }
    return true;
  }
  function show(ped, veh, line, trig, pri, mood, act, label) {
    let s = null; for (const q of slots) if (!q.on) { s = q; break; }
    if (!s) { for (const q of slots) if (q.pri < pri && (!s || q.pri < s.pri || (q.pri === s.pri && q.t < s.t))) s = q; if (!s) return null; close(s, true); }
    const k = ped ? kindOf(ped) : kindOfCar(veh), who = label || (ped ? nameOf(ped, k) : LABEL[k]), at = ped || veh, secs = Math.max(1.8, 1.1 + line.length * 0.052);
    Object.assign(s, { on: true, ped, veh, pri, t: secs, age: 0, line, trig, who, mood, voiced: false, say: null }); used.set(line, now);
    if (root || build()) { s.box.firstChild.textContent = who; s.box.lastChild.nodeValue = line; s.el.classList.toggle('loud', pri > 0); s.w = 0; }
    s.say = G.voice?.say({ text: line, who, rank: pri > 0 ? 1 : 0, ped, key: ped ? null : veh, seed: ped ? undefined : veh.id * 7919, female: ped ? undefined : veh.id % 5 === 0, abroad: k === 'tourist', x: at.pos.x, z: at.pos.z, secs: secs * 0.8 }) || null;
    if (ped) {
      ped.saidT = now; const c = ped.character;
      if (c) { c.speak?.(line, secs - 0.4); if (mood) c.express?.(mood, secs, 0.9); if (act && !c.act && CALM[ped.state] && !(ped.slot?.kind || '').startsWith('sit')) c.gesture?.(act); if (pri > 1) c.lookAt?.(P.pos.x, P.pos.y + 1.5, P.pos.z); }
    }
    const A = api.stats; A.spoken++; by[trig] = (by[trig] || 0) + 1; if (pri) A.reactions++; else { A.ambient++; A.places[api.place] = (A.places[api.place] || 0) + 1; }
    log.push({ t: +now.toFixed(1), trig, who, kind: k, id: ped ? ped.id : `v${veh.id}`, line, place: api.place }); if (log.length > 240) log.shift();
    return s;
  }
  function close(s, cut) { if (!s.on) return; s.on = false; s.pri = 0; if (cut) { s.say?.stop(); const m = s.ped?.character?.mood; if (m) m.said = Math.min(m.said, 0.1); } s.say = null; s.ped = s.veh = null; if (s.shown) { s.shown = false; s.el.classList.remove('on'); } }
  function silence() { for (const s of slots) close(s, true); for (const q of waiting) q.on = false; pair.on = false; ambT = Math.max(ambT, 3); G.voice?.hush?.(1); }
  // Somebody with more right to be heard is talking, or there is no street here.
  function quiet() { const C = G.scenes; return !!(C?.view?.on || C?.active || C?.talking || G.ui?.hud?.speaking || G.talk?.active || G.world.interiors?.inside || P.health <= 0 || G.combat?.down?.kind); }

  function speaking(dt) {
    for (const s of slots) {
      if (!s.on) continue;
      const p = s.ped; s.t -= dt; s.age += dt;
      if ((p && (p.gone || p.dead)) || (s.veh && s.veh.destroyed && s.trig !== 'carjacked')) { close(s, true); continue; }
      const h = s.say; if (h && h.mode === 'words' && p?.character?.mood) p.character.mood.said = h.begun && !h.done ? 0.4 : Math.min(p.character.mood.said, 0.05); // lips with the voice
      if (h && h.mode === 'words') { if (!h.done && s.age < 2.5 + s.line.length * 0.12) s.t = Math.max(s.t, 0.35); else if (h.how === 'ended' && s.age > 1.1) s.t = Math.min(s.t, 0.5); }
      if (s.t <= 0) close(s, false);
    }
    for (const q of waiting) {
      if (!q.on || (q.t -= dt) > 0) continue;
      q.on = false; const p = q.ped; if (p && (p.gone || p.dead)) continue;
      if (p && MUTE[p.state] && q.trig !== 'carhit' && q.trig !== 'punched') { q.on = true; q.t = 0.3; if ((q.late = (q.late || 0) + 1) > 6) { q.on = false; q.late = 0; } continue; }
      const R = REACT[q.trig], line = reply(q.trig, p ? kindOf(p) : kindOfCar(q.veh)); if (!line) continue;
      if (pair.on) { pair.on = false; if (pair.slot?.on && pair.slot.pri === 0) close(pair.slot, true); } else for (const s of slots) if (s.on && !s.pri && q.pri > 1) close(s, true);
      show(p, q.veh, line, q.trig, q.pri, R.mood, R.act, q.who); ambT = Math.max(ambT, 4.5);
    }
  }

  // ---------- nobody's doing but their own ----------
  function hourKey() { const h = G.time.clock; return h < 4.5 || h >= 22 ? 'night' : h < 10.5 ? 'morning' : h < 16.8 ? 'day' : h < 20.5 ? 'evening' : 'night'; }
  function chatters(a) { // the one they are with
    if (a.role === 'vendor' || a.role === 'cop') return null;
    const q = a.state === 'chat' ? a.partner : a.mate; if (q && q !== 'player' && q !== a && !q.gone && may(q, 20) && Math.hypot(q.pos.x - a.pos.x, q.pos.z - a.pos.z) < 2.4) return q;
    if (a.state !== 'slot' && a.state !== 'stroll' && a.state !== 'idle') return null;
    for (const o of G.peds) if (o !== a && o.state === a.state && o.role === a.role && may(o, 20) && Math.hypot(o.pos.x - a.pos.x, o.pos.z - a.pos.z) < (a.state === 'stroll' ? 1.9 : 2.7) && (a.state !== 'stroll' || Math.cos(a.heading - o.heading) > 0.8)) return o;
    return null;
  }
  function topic(a, b) { // what these two would talk about, here and now
    const k = kindOf(a), j = kindOf(b), old = (q) => q === 'uncle' || q === 'aunty', sky = G.weather, h = hourKey(), sit = (a.slot?.kind || '').startsWith('sit'); keys.length = 0;
    if (sky.rain > 0.3) keys.push('rain', 'rain', 'rain'); else if (G.calendar?.season === 'summer' && h === 'day') keys.push('heat');
    if (old(k) && old(j)) keys.push('elder', 'elder'); else if (k === j && (k === 'office' || k === 'student' || k === 'fisherman')) keys.push(k, k); else if (!old(k) && !old(j) && a.look?.female !== b.look?.female && (sit || api.place === 'marine')) keys.push('couple', 'couple');
    if (TALKS[api.place]) keys.push(api.place, api.place, api.place); if (h === 'night' || h === 'morning') keys.push(h); keys.push('walk', 'walk');
    for (let i = 0; i < 5; i++) { const q = keys[Math.floor(rng.next() * keys.length)], l = choose(TALKS[q]); if (l) { pair.key = q; return l; } }
    return null;
  }
  function converse(a, b, lines) { Object.assign(pair, { on: true, a, b, lines, i: 0, gap: 0, slot: null }); last.pair = now; api.stats.exchanges++; }
  function stepPair(dt) {
    if (pair.slot?.on && pair.slot.line === pair.lines[pair.i - 1]) return;
    if ((pair.gap -= dt) > 0) return;
    const { a, b } = pair; if (pair.i >= pair.lines.length || a.gone || b.gone || a.dead || b.dead || !CALM[a.state] || !CALM[b.state] || Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z) > 4 || Math.hypot(a.pos.x - P.pos.x, a.pos.z - P.pos.z) > 19) { pair.on = false; return; }
    const p = pair.i % 2 ? b : a, o = p === a ? b : a; o.character?.lookAt?.(p.pos.x, p.pos.y + 1.5, p.pos.z); p.character?.lookAt?.(o.pos.x, o.pos.y + 1.5, o.pos.z);
    const l = pair.lines[pair.i]; pair.slot = show(p, null, l, 'exchange', 0, '', pair.i % 2 ? 'talkB' : 'talkA'); if (!pair.slot) { pair.on = false; return; } pair.i++; pair.gap = 0.3;
  }
  function murmur(p) {
    const k = kindOf(p), wetNow = G.weather.rain > 0.3, r = rng.next(); let l = '';
    if (k === 'hawker') return (r < 0.8 && choose(WARES[wareOf(p)])) || choose(wetNow ? SKY.rain : PLACE[api.place]);
    if (k === 'cricketer') return choose(MUTTER.cricketer);
    if (p.clip === 'phone' || p.character?.act === 'call') l = choose(PHONE);
    if (!l && wetNow && r < 0.6) l = choose(G.weather.kind === 'storm' && r < 0.3 ? SKY.storm : SKY.rain);
    if (!l && r < 0.45) l = choose(MUTTER[k]); if (!l && r < 0.8) l = choose(PLACE[api.place] || PLACE.street);
    if (!l && !wetNow) l = (r > 0.92 && choose(SKY[G.calendar?.season])) || choose(HOUR[hourKey()]);
    return l || (r > 0.9 ? choose(PHONE) : '') || choose(PLACE.street);
  }
  function ambient() {
    if (pair.on || !api.on || quiet() || (P.vehicle && P.speed > 7)) return false;
    for (const s of slots) if (s.on) return false; if (G.voice?.busy?.(0)) return false;
    let b = null, bs = 1e9; const two = now - (last.pair ?? -99) > 14; // it is time two people talked
    for (const p of G.peds) {
      if (!may(p, 50) || !CALM[p.state] || p.hostile || p.partner === 'player') continue;
      const d = Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z), far = p.role === 'cricketer' ? 34 : p.role === 'vendor' ? 17 : CHAT; if (d > far || facing(p.pos.x, p.pos.z) < 0.72) continue;
      const s = (d / far) * 0.7 + rng.next() - (two && d < CHAT && chatters(p) ? 1 : 0); if (s < bs) { bs = s; b = p; }
    }
    if (!b || !clear(b.pos.x, b.pos.y + 1.6, b.pos.z)) return false;
    const o = two ? chatters(b) : null, t = o && topic(b, o);
    if (t) { converse(b, o, t); return true; }
    const l = murmur(b); return !!l && !!show(b, null, l, b.role === 'vendor' && kindOf(b) === 'hawker' ? 'wares' : 'ambient', 0, '', null);
  }

  // ---------- what is noticed by looking ----------
  function look() {
    const v = P.vehicle, foot = P.mode === 'foot', sp = Math.abs(v ? v.speed || 0 : P.speed || 0), dt = EVERY / 60, x = P.pos.x, z = P.pos.z; now = G.time.t;
    if (G.time.step % 60 < EVERY) api.place = placeOf(x, z);
    { const e = G.camera.matrixWorld.elements, l = Math.hypot(e[8], e[10]) || 1; fx = -e[8] / l; fz = -e[10] / l; }
    const rain = G.weather.rain; if (!wet && rain > 0.2) { wet = true; react('rainstart', { n: 2 }); } else if (wet && rain < 0.05) wet = false;
    if (P.sitting && !wasSat) { G.audio?.play?.('cloth', { gain: 0.6 }); last.sat = now; } if (P.sitting && last.sat && now - last.sat > 1.2) { last.sat = 0; const a = witness(x, z, 5, null), b = a && !pair.on && !quiet() && rng.next() < 0.3 ? chatters(a) : null, l = b && choose(TALKS.sit); if (l) converse(a, b, l); else react('sitdown'); } wasSat = !!P.sitting;
    if (quiet()) return;
    // People round the player: one pass.
    let close5 = 0, cop = null, cd = 34; stared = null; let sd = 2.7;
    const hx = Math.sin(P.heading), hz = -Math.cos(P.heading), pointed = foot && P.aiming && P.weapon !== 'fist';
    for (const p of G.peds) {
      const dx = p.pos.x - x, dz = p.pos.z - z; if (dx > 34 || dx < -34 || dz > 34 || dz < -34 || p.dead) continue;
      const d = Math.hypot(dx, dz);
      if (p.role === 'cop') { if (P.wanted && d < cd && p.state === 'hunt' && !p.vehicle && may(p, 9)) { cd = d; cop = p; } }
      if (d < 5.5) close5++;
      if (v && !v.spec?.water && sp > 6 && d < 8 && p.dodgeT > 0 && p.role !== 'cop' && may(p, 8) && (dx * v.vel.x + dz * v.vel.z) < 4 * sp) react('nearmiss', { ped: p, wait: 0.1 });
      if (foot && d < sd && sp < 0.3 && CALM[p.state] && p.partner !== 'player' && p.speed < 0.3 && dx * hx + dz * hz > d * (d < 1.5 ? 0.75 : 0.95)) { sd = d; stared = p; }
    }
    if (pointed) react('gundrawn', { n: 2 });
    if (foot && sp > 4.4 && close5 >= 3) react('sprint');
    if (stared && foot && !P.sitting && !P.aiming) { if ((stareT += dt) > 4) { stareT = -6; react('stare', { ped: stared }); } } else stareT = Math.max(0, stareT - dt);
    if (cop) react(P.wanted > 2 ? 'copshoot' : cop.sees ? 'copwarn' : 'copcall', { ped: cop });
    // A body in the street is remarked on by whoever comes near it.
    for (let i = bodies.length; i--;) { const b = bodies[i]; if (b.gone || now - b.barkT > 90) bodies.splice(i, 1); else if (now - b.barkT > 3.5) react('body', { x: b.pos.x, z: b.pos.z }); }
    // At the wheel.
    if (v && !v.spec?.water && P.mode === 'driving') {
      const on = net.surface(v.pos.x, v.pos.z), q = net.nearest(v.pos.x, v.pos.z, 26);
      if (on !== 'road' && sp > 2.5) react('pavement'); // only the people it bothers are near enough to speak
      if (on === 'road' && q && q.s > q.road.sA && q.s < q.road.sB) {
        const along = Math.cos(v.heading - q.heading), dir = along > 0 ? 1 : -1, off = q.side; leg = q.road; legDir = dir;
        const wrong = sp > 5 && Math.abs(along) > 0.8 && Math.abs(off) > 1.2 && off * net.laneOffset(q.road, dir, 0) < 0 && !v.siren;
        wrongT = wrong ? wrongT + dt : 0; if (wrongT > 1) { const o = ahead(v, 32); react('wrongway', o ? { veh: o } : {}); }
      } else if (leg && sp > 4) { const n = net.nodeAt(v.pos.x, v.pos.z); if (n && n.id !== lastRed) { lastRed = n.id; if (n.kind === 'signal' && (n.links || []).some((l) => l.road === leg) && net.signal(n.id, leg, now) === 'red') react('redlight', { n: 2 }); leg = null; } }
      if (on === 'road') lastRed = net.nodeAt(v.pos.x, v.pos.z) ? lastRed : null;
      idleT = sp < 1.2 && on === 'road' ? idleT + dt : 0;
      if (idleT > 4.5 && !(leg && red(leg, legDir))) { let o = null; const s = Math.sin(v.heading), c = Math.cos(v.heading); for (const w of G.vehicles) { if (w === v || w.driver !== 'ai' || Math.abs(w.speed) > 1.5) continue; const dx = w.pos.x - v.pos.x, dz = w.pos.z - v.pos.z, b = -(dx * s - dz * c), side = Math.abs(dx * c + dz * s); if (b > 2 && b < 15 && side < 1.9 && Math.cos(w.heading - v.heading) > 0.7) { o = w; break; } } if (o) { idleT = 1; react('stuckbehind', { veh: o }); } }
    } else { wrongT = idleT = 0; leg = null; }
  }
  const red = (r, dir) => net.signal(dir > 0 ? r.b : r.a, r, now) !== 'green';
  function ahead(v, r) { // somebody coming the other way
    const s = Math.sin(v.heading), c = Math.cos(v.heading); let b = null, bd = r;
    for (const w of G.vehicles) { if (w === v || w.driver !== 'ai') continue; const dx = w.pos.x - v.pos.x, dz = w.pos.z - v.pos.z, d = Math.hypot(dx, dz); if (d < bd && dx * s - dz * c > d * 0.5) { bd = d; b = w; } }
    return b;
  }

  // ---------- what the game announces ----------
  const ev = G.events, driven = (v) => v && (v.driver === 'ai' || v.driver === 'police');
  ev.on('ped:hit', ({ ped, by: who, weapon }) => {
    if (!ped || ped.dead || ped.health <= 0) return;
    if (weapon === 'vehicle') { react('carhit', { ped, wait: 1.5 }); react('crashseen', { x: ped.pos.x, z: ped.pos.z, not: ped, wait: 0.8 }); } else if (weapon === 'fist' || G.combat?.weapons?.[weapon]?.melee) { react('punched', { ped, wait: 0.25 }); if (byPlayer(G, who)) react('fightseen', { x: ped.pos.x, z: ped.pos.z, not: ped, wait: 1.1 }); }
  });
  ev.on('ped:killed', ({ ped }) => { if (ped) { ped.barkT = G.time.t; bodies.push(ped); if (bodies.length > 6) bodies.shift(); } });
  ev.on('player:damaged', ({ by: who, kind }) => { if (who?.isPed && kind === 'melee') react('fightseen', { not: who, wait: 0.6 }); if (P.health > 0 && P.health < 35) react('hurt', { wait: 1.5 }); });
  ev.on('vehicle:stolen', ({ vehicle, victim }) => { if (victim) react('carjacked', { ped: victim, wait: 0.5 }); react('theftseen', { x: vehicle?.pos.x, z: vehicle?.pos.z, not: victim, wait: 1.4 }); });
  ev.on('crime', (e) => { if (e.type === 'theft') react(P.vehicle?.spec?.water ? 'boatstolen' : 'theftseen', { x: e.x, z: e.z, wait: 0.7 }); });
  ev.on('vehicle:collision', ({ a, b, dv = 0, x, z }) => {
    if (!b) { if (a?.driver === 'player' && dv > 3) react('crashseen', { x, z, wait: 0.7 }); return; }
    const mine = a.driver === 'player' ? b : b.driver === 'player' ? a : null;
    if (mine) { if (driven(mine)) react('scraped', { veh: mine, wait: 0.4 }); if (dv > 2.5) react('crashseen', { x, z, wait: 1.5 }); } else if (driven(a) && driven(b)) { react('npccrash', { veh: a, wait: 0.3 }); const q = waiting.find((c) => !c.on); if (q && last.npccrash === now) Object.assign(q, { on: true, t: 2, trig: 'npccrash', ped: null, veh: b, pri: 2, who: '' }); if (dv > 1.5) react('crashseen', { x, z, wait: 3.2 }); }
  });
  ev.on('weapon:fired', (e) => { if (e.weapon && e.weapon !== 'fist' && !G.combat?.weapons?.[e.weapon]?.melee) react('shots', { x: e.x, z: e.z, n: 2, wait: 0.35 }); });
  ev.on('explosion', (e) => react('explosion', { x: e.x, z: e.z, n: 3, wait: 0.5 }));
  ev.on('vehicle:fire', ({ vehicle: v }) => react('carfire', { x: v?.pos.x, z: v?.pos.z, wait: 0.5 }));
  ev.on('lightning', (e) => { if ((e.delay ?? 9) < 4) react('thunder', { wait: 0.3 + (e.delay || 0) }); });
  ev.on('wanted:changed', ({ stars, prev }) => { if (stars > prev) { react('wanted', { wait: 1.2 }); react('copcall', { cops: true, wait: 0.3 }); } else if (!stars) react('coplost', { cops: true, wait: 0.5 }); });
  ev.on('vehicle:horn', ({ vehicle: v }) => {
    if (!v?.pos) return; const own = v === P.vehicle;
    if (!own) { if (P.mode === 'foot' && v.driver === 'ai' && v.ai?.agent?.gapPed === P) react('onroad', { veh: v }); return; }
    if (now - (last.horned ?? -99) < WHEN.horned[1]) return;
    const s = Math.sin(v.heading), c = Math.cos(v.heading); let b = null, bd = 12, car = false;
    for (const p of G.peds) { if (!may(p, 8) || p.role === 'cop') continue; const dx = p.pos.x - v.pos.x, dz = p.pos.z - v.pos.z, f = dx * s - dz * c; if (f > 0 && f < bd && Math.abs(dx * c + dz * s) < 4.5) { bd = f; b = p; } }
    if (!b) { b = ahead(v, 13); car = !!b; } if (b) react('horned', car ? { veh: b, wait: 0.5 } : { ped: b, wait: 0.4 });
  });
  ev.on('cash:changed', ({ delta, reason }) => { if (delta < 0 && reason === 'shop:food') { G.audio?.play?.('coins', { gain: 0.5 }); let b = null, bd = 8; for (const p of G.peds) if (p.role === 'vendor' && may(p, 2) && wareOf(p) !== 'customer') { const d = Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z); if (d < bd) { bd = d; b = p; } } if (b) react('bought', { ped: b, wait: 0.4 }); } });
  ev.on('player:eat', () => G.audio?.play?.('wrapper', { gain: 0.6 }));
  ev.on('player:enterVehicle', ({ vehicle: v }) => { if (v?.type === 'bus') react('busboard', { veh: v, who: 'Passenger', wait: 1.2 }); else if (v?.spec?.water && !v.tags?.has?.('owned') && !v.tags?.has?.('mission')) react('boatstolen', { wait: 0.8, far: 22 }); });
  ev.on('train:boarded', () => react('trainboard', { n: 2, wait: 0.5 }));
  for (const n of ['interior:enter', 'interior:exit']) ev.on(n, () => G.audio?.play?.('door_wood', { gain: 0.5 }));

  // Somebody was shouldered (manners.js): the thump, and what they think of it.
  api.bumped = (p) => { G.audio?.play?.('shoulder', { x: p.pos.x, z: p.pos.z, gain: 0.8 }); return react('bumped', { ped: p, wait: 0.1 }); };

  api.update = (dt) => {
    const t0 = performance.now(); now = G.time.t;
    if (G.ui?.settings?.street === false && G.voice && !G.voice.set.on) { if (api.stats.off !== true) silence(); api.stats.off = true; return; } api.stats.off = false; // neither shown nor spoken
    if (G.time.step % EVERY === 5) look();
    if (quiet()) { if (quietT === 0) silence(); quietT = 0.8; } else if (quietT > 0) quietT = Math.max(0, quietT - dt);
    else if (api.on) { speaking(dt); if (pair.on) stepPair(dt); else if (api.chatter && (ambT -= dt) <= 0) ambT = ambient() ? rng.range(4.5, 9) : 1; }
    ms += (performance.now() - t0 - ms) * 0.02; api.ms = ms;
  };
  // Every picture: the captions sit over the heads they belong to.
  const shownBox = [];
  api.frame = () => {
    shownBox.length = 0; let any = false; for (const s of slots) if (s.on) any = true;
    if (!any || !root) return;
    const caps = G.ui.settings?.street !== false;
    if (frames++ % 90 === 0) { W = root.clientWidth; H = root.clientHeight; em = parseFloat(getComputedStyle(root).fontSize) || 10; }
    const e = G.camera.matrixWorld.elements, pr = G.camera.projectionMatrix.elements, rx = e[0], ry = e[1], rz = e[2], ux = e[4], uy = e[5], uz = e[6];
    for (const s of slots) {
      if (!s.on) continue;
      const q = s.ped || s.veh, up = s.ped ? (s.ped.slot?.kind === 'sit' ? 1.45 + (s.ped.slot.seatY || 0) : s.ped.slot?.kind === 'sitGround' ? 1.15 : 1.98 * (s.ped.scale || 1)) : s.veh.type === 'bus' ? 3.1 : 1.9;
      const dx = q.pos.x - e[12], dy = q.pos.y + up - e[13], dz = q.pos.z - e[14], vx = dx * rx + dy * ry + dz * rz, vy = dx * ux + dy * uy + dz * uz, vz = -(dx * e[8] + dy * e[9] + dz * e[10]), behind = vz < 0.4;
      let on = caps && (!behind || s.pri > 1); // somebody behind the camera is heard; only what was meant for the player is also shown
      if (on) {
        if (!s.w) { s.w = s.box.offsetWidth || 1; s.tall = s.box.offsetHeight || 1; }
        const hw = s.w / 2 + em * 0.6; let x = behind ? (vx < 0 ? 0 : W) : (0.5 + (vx * pr[0]) / vz / 2) * W, y = behind ? H * 0.62 : (0.5 - (vy * pr[5]) / vz / 2) * H;
        if (!behind && s.pri < 2 && (x < 0 || x > W || y < 0)) on = false;
        x = Math.max(hw, Math.min(W - hw, x)); y = Math.max(s.tall + em * 5.5, Math.min(H - em * 9, y));
        for (const b of shownBox) if (Math.abs(b.x - x) < (b.w + s.w) / 2 + 4 && y > b.y - b.tall - 4 && y - s.tall < b.y + 4) y = b.y - b.tall - 6;
        for (const r of G.ui.hud.rects) if (x + hw > r.left && x - hw < r.right && y > r.top && y - s.tall < r.bottom) { if (r.left > W / 2) x = r.left - hw; else if (r.right < W / 2) x = r.right + hw; else y = r.top - 4; }
        if (on) { s.x = x; s.y = y; shownBox.push(s); s.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
      }
      if (on !== s.shown) { s.shown = on; s.el.classList.toggle('on', on); }
    }
  };
  api.telemetry = () => ({ on: api.on, captions: G.ui?.settings?.street !== false, place: api.place, ms: +ms.toFixed(4), ...api.stats, by: { ...by }, showing: slots.filter((s) => s.on && s.shown).map((s) => `${s.who}: ${s.line}`), saying: slots.filter((s) => s.on).map((s) => `${s.who}: ${s.line}`) });
  api.kindOf = kindOf; api.quiet = quiet; api.silence = silence; api.nameOf = nameOf;
  return api;
}

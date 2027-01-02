// The heads-up display. DOM writes happen only when a value changes. Owner: PLAY.
import { C, svg } from './glyphs.js';
import { createHints } from './hints.js';
import { metres } from './pointer.js';
import { castOf } from '../missions/cast.js';
import { motion, metrics, swap, morph, enter, counter, NORM, ENTER } from './motion.js';

export const rupees = (n) => Math.round(n).toLocaleString('en-IN');
export const clockText = (h) => { const m = Math.floor(h * 60) % 1440, hh = Math.floor(m / 60); return `${hh % 12 || 12}:${String(m % 60).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`; };
const WEATHER = { clear: 'Clear', haze: 'Haze', rain: 'Rain', storm: 'Storm' };
const HEAT = ['', 'Beat constable', 'Patrol vans out', 'Nakabandi', 'Flying squad', 'Every road closed'];
const VEH = { auto: 'Auto-rickshaw', taxi: 'Kaali-peeli', bus: 'City bus', scooter: 'Scooter', bike: 'Motorcycle', hatch: 'Hatchback', sedan: 'Sedan', suv: 'SUV', sports: 'Sports coupé', boat: 'Motor launch', yacht: 'Motor yacht', police: 'Police jeep', van: 'Delivery van' };
const MARATHI = { nariman: 'नरीमन पॉइंट', marine: 'मरीन ड्राइव्ह', chowpatty: 'गिरगाव चौपाटी', churchgate: 'चर्चगेट', fort: 'फोर्ट', kalaghoda: 'काळा घोडा', ballard: 'बॅलार्ड इस्टेट', cst: 'छत्रपती शिवाजी टर्मिनस', crawford: 'क्रॉफर्ड मार्केट', dhobitalao: 'धोबी तलाव', colaba: 'कुलाबा', apollo: 'अपोलो बंदर' };
const TONE = { lamp: C.lamp, hibiscus: C.hibiscus, sea: C.sea, leaf: C.leaf };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const vehicleName = (v) => (v ? VEH[v.type] || v.spec?.name || v.type : '');

export function createHud(G, root, map) {
  const el = document.createElement('div');
  el.className = 'hud';
  const beacon = '<svg viewBox="0 0 24 21"><path fill="currentColor" d="M3.500 14.500a8.500 10 0 0 1 17 0z"/><path class="rim" d="M3.500 14.500a8.500 10 0 0 1 17 0z"/><path fill="#f7ecd6" d="M1.500 16h21v3.500h-21z"/><path fill="#ffffff66" d="M7 12.500a5 6 0 0 1 4-5.500l.400 1.300a4 4.800 0 0 0-2.900 4.200z"/></svg>';
  el.innerHTML = `
    <div class="hurt"></div><div class="faint"><i></i></div><div class="from"></div>
    <div class="tl"><div class="job"><div class="name"></div><div class="obj"></div><div class="row"><small class="clk"></small><div class="timer"></div><div class="far"></div></div><div class="bars"></div><div class="foot"><div class="toasts"></div><div class="hints"></div><div class="tip"></div></div></div></div>
    <div class="tr sh"><div class="cash"><small>₹</small><span></span></div><div class="clock"></div><div class="heat"><div class="lamps">${`<span class="lp">${beacon}${beacon.replace('<svg', '<svg class="blue"')}</span>`.repeat(5)}</div><p></p></div><div class="delta"></div></div>
    <div class="bl"><div class="place sh"><h2></h2><p></p></div><div class="place road"><span class="plate"></span></div>
      <div class="mapbox"><canvas class="mini"></canvas><div class="sill"><span class="h">${svg('cross')}<b></b></span><span class="a">${svg('shield')}<b></b></span></div></div></div>
    <div class="br"><div class="fan sh"><canvas></canvas><div class="v"></div><div class="r"></div></div>
      <div class="gun"><div><div class="n"></div><div class="w"></div><div class="rl"></div></div><div class="ic"></div></div></div>
    <div class="dial"></div>
    <div class="aside"><div class="whois"></div></div>
    <div class="bc"><div class="plaque"></div><div class="prompt"><kbd></kbd><span></span></div><div class="sub"></div></div>
    <div class="xh"><u></u><i></i><i></i><i></i><i></i></div><div class="hm"></div><div class="count sh"></div>`;
  root.appendChild(el);
  const $ = (s) => el.querySelector(s);
  const ui = {
    job: $('.job'), name: $('.job .name'), obj: $('.job .obj'), timer: $('.job .timer'), far: $('.job .far'), bars: $('.job .bars'), clk: $('.job .clk'), tip: $('.job .tip'), toasts: $('.toasts'), whois: $('.whois'), dial: $('.dial'), plaque: $('.plaque'),
    cash: $('.cash span'), delta: $('.delta'), clock: $('.clock'), heat: $('.heat'), heatText: $('.heat p'), lamps: [...el.querySelectorAll('.heat .lp')],
    district: $('.place'), dName: $('.place h2'), dLocal: $('.place p'), road: $('.place.road'), plate: $('.plate'),
    gun: $('.gun'), gunIcon: $('.gun .ic'), gunN: $('.gun .n'), gunW: $('.gun .w'), gunR: $('.gun .rl'),
    fan: $('.fan'), fanC: $('.fan canvas'), fanV: $('.fan .v'), fanR: $('.fan .r'), mini: $('.mini'), hp: $('.sill .h'), hpN: $('.sill .h b'), arN: $('.sill .a b'), ar: $('.sill .a'),
    prompt: $('.prompt'), pKey: $('.prompt kbd'), pText: $('.prompt span'), sub: $('.sub'), xh: $('.xh'), xi: [...el.querySelectorAll('.xh i')], hm: $('.hm'), hurt: $('.hurt'), faint: $('.faint'), from: $('.from'), count: $('.count'),
  };
  const hints = createHints(G, $('.hints')), bc = $('.bc'), aside = $('.aside'), mapbox = $('.mapbox'), tr = $('.tr');
  // Write-if-changed helpers.
  const memo = new Map();
  // Things that change often and never move a panel; anything else has the layout looked at again.
  const STILL = new Set(['cash', 'clock', 'timer', 'timerLow', 'far', 'rel', 'gap', 'hm', 'hmk', 'hurtA', 'hurt', 'from', 'ar', 'hp', 'hpLow', 'hpHit', 'faint', 'cool', 'fan']);
  let dirty = true; motion.changed = () => { dirty = true; };
  // A transition that ends may have taken its element out of the layout.
  root.addEventListener('transitionend', (e) => { if (e.target.parentNode?.classList.contains('bark')) return; /* they hang over heads, in nobody's way */ if (e.propertyName === 'display' || e.propertyName === 'opacity') dirty = true; });
  const put = (k, v, fn) => { const was = memo.get(k); if (was !== v) { memo.set(k, v); fn(v, was); if (!STILL.has(k)) dirty = true; } };
  const text = (e, k, v) => put(k, v, () => { e.textContent = v; });
  const words = (e, k, v, shown) => put(k, v, () => swap(e, () => { e.textContent = v; }, shown)); // the old words out, the new ones in
  const cash = counter((n) => { ui.cash.textContent = rupees(n); });
  let gunShown = null, gunIs = null, tuned = 0;
  const clip = counter((n) => { ui.gunN.firstChild.textContent = n; }), spare = counter((n) => { ui.gunN.lastChild.textContent = n; });
  const cls = (e, k, name, on) => put(k, !!on, () => e.classList.toggle(name, !!on));

  // ---------- queues, advanced by the simulation clock ----------
  const subs = []; let sub = null;
  const toasts = [];
  let deltaSum = 0, deltaT = 0;
  let dialT = 0, dialFull = false, whoT = 0, place = null;
  const cards = []; let gunAt = -9;
  // The first time somebody speaks: their name and trade, once per saved game.
  function introduce(who) { const p = castOf(who); if (!p || G.stats[`met_${p.name}`]) return; G.stats[`met_${p.name}`] = 1; if (!p.you) cards.push(p); } // nobody needs telling who they are themselves
  const callout = { district: null, road: null, roadT: 0, roadCand: null, dT: 0, rT: 0, x: 0, z: 0 };

  function fmtTimer(t) { const s = Math.max(0, t); return s < 10 ? s.toFixed(1) : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; }

  let sized = -1;
  const api = {
    el, toasts, callout, hints, bc, aside, rects: [], hold: false,
    // Is anything using the one contextual slot (the poster at the top, the dial, or the foot of the screen)?
    get context() { return api.hold || (dialT > 0 && !!G.player.vehicle) || !!sub || whoT > 0 || !!memo.get('prompt') || !!memo.get('plaque') || !!G.talk?.active || !!G.scenes?.talking; },
    get waiting() { return !!sub || !!subs.length || !!api.prompt(); }, get subtitle() { return sub; }, get speaking() { return !!sub || !!subs.length; },
    // The entry it returns is `done` once it has been read, cleared or dropped.
    say(who, line, dur) { const e = { who, line, t: dur || Math.max(2.2, 1.3 + line.length * 0.052), done: false }; subs.push(e); if (subs.length > 9) subs.shift().done = true; return e; },
    clearSubs() { for (const q of subs) q.done = true; if (sub) { sub.done = true; sub.v?.stop(); } subs.length = 0; sub = null; },
    get panel() { return !!memo.get('jobOn'); },
    toast(msg, kind = 'info') {
      const old = toasts.find((q) => q.msg === msg);
      if (old) { old.t = 3.5; return; }
      const d = document.createElement('div');
      d.className = `toast ${kind}`; d.textContent = msg;
      toasts.push({ d, msg, kind, t: 3.6, up: false });
      while (toasts.length > 5) toasts.shift().d.remove();
    },
    cashChanged(delta) { if (!delta) return; deltaSum = deltaT > 0 && Math.sign(deltaSum) === Math.sign(delta) ? deltaSum + delta : delta; deltaT = 1.8; ui.delta.textContent = `${deltaSum > 0 ? '+' : '−'}₹${rupees(Math.abs(deltaSum))}`; ui.delta.className = 'delta'; void ui.delta.offsetWidth; ui.delta.className = `delta on${deltaSum < 0 ? ' neg' : ''}`; },
    // The radio dial: the station and its neighbours, or the whole band when the picker is open.
    dial(full = false) { dialFull = full; dialT = full ? 9 : 2.6; api.drawDial(); },
    dialOff() { dialT = 0; dialFull = false; },
    get dialOpen() { return dialT > 0 && dialFull; },
    get dialUp() { return dialT > 0; },
    drawDial() {
      const R = G.audio?.radio; if (!R) return;
      const all = [{ id: null, name: 'Off', style: 'engine and rain' }, ...R.stations], at = Math.max(0, all.findIndex((s) => s.id === R.id)), n = all.length;
      const rows = dialFull ? all : [all[(at + n - 1) % n], all[at], all[(at + 1) % n]];
      ui.dial.classList.toggle('full', dialFull); dirty = true;
      const step = ((at - tuned + n + (n >> 1)) % n) - (n >> 1), slid = !dialFull && step && dialT > 0; tuned = at;
      morph(ui.dial, `${rows.map((s) => `<div class="${s === all[at] ? 'sel' : ''}"><b>${esc(s.name)}</b><small>${esc(s.style)}</small></div>`).join('')}<p><kbd>,</kbd><kbd>.</kbd> tune <kbd>N</kbd> ${dialFull ? 'close' : 'all'} <kbd>0</kbd> off</p>`);
      if (slid) for (const r of ui.dial.querySelectorAll('div')) enter(r, 0, Math.sign(step) * 1.2); // the band slides by one
    },
    get place() { return place; }, get card() { return whoT > 0 ? ui.whois.textContent : null; },
    count(t) { ui.count.textContent = t; ui.count.classList.remove('go'); void ui.count.offsetWidth; ui.count.classList.add('go'); },

    update(dt) {
      hints.update(dt);
      // While a ticket or a job card is up the speech waits its turn: one thing to read at a time.
      const held = api.hold || (dialT > 0 && dialFull); cls(bc, 'bcHeld', 'held', api.hold || (dialT > 0 && !!G.player.vehicle)); cls(aside, 'asideHeld', 'held', api.hold || (dialT > 0 && !!G.player.vehicle));
      // A line said aloud (G.voice) keeps its caption until it has been said, and not much longer.
      if (sub) {
        const v = sub.v; if (sub.t > 0 && !held) { sub.t -= dt; if (v?.mode === 'words') { if (G.voice.holding(sub.line)) sub.t = Math.max(sub.t, 0.4); else if (v.how === 'ended') sub.t = Math.min(sub.t, 0.7); } }
        if (sub.t <= 0) { sub.done = true; v?.stop(); sub = null; }
      }
      if (!sub && subs.length) { sub = subs.shift(); introduce(sub.who); }
      if (sub && !held && sub.v === undefined) sub.v = G.voice?.say({ text: sub.line, who: sub.who, rank: 2, ped: sub.ped, secs: sub.t * 0.85 }) || null;
      if (whoT > 0) { if (!held) whoT -= dt; if (whoT <= 0) ui.whois.classList.remove('on'); } else if (cards.length) { const p = cards.shift(); whoT = 4.2; ui.whois.innerHTML = `<b>${esc(p.name)}</b><small>${esc(p.role)}</small>`; ui.whois.style.borderColor = p.color; ui.whois.classList.add('on'); }
      dialT = Math.max(0, dialT - dt); cls(ui.dial, 'dialOn', 'on', dialT > 0 && !!G.player.vehicle && !api.hold);
      // Indoors the room is the place; on a train, the station is.
      const room = G.world.interiors?.inside || null, train = G.player.mode === 'train' && !room;
      const was = place; place = room ? room.name : train ? G.missions?.trains?.ride?.station?.name || (was && was !== 'x' ? was : 'Local train') : null;
      cls(el, 'indoors', 'indoors', !!room);
      if (place !== was) { if (place) { callout.district = callout.road = callout.roadCand = null; callout.rT = 0; callout.dT = 5; const now = place; swap(ui.district, () => { ui.dName.textContent = now; ui.dLocal.textContent = ''; }, !!memo.get('dOn')); } else { callout.x = 1e9; } }
      let pq = null; if (room) { let bd = 1.8; for (const q of room.plaques || []) { const d = Math.hypot(q.x - G.player.pos.x, q.z - G.player.pos.z); if (d < bd) { bd = d; pq = q; } } }
      put('plaque', pq, (_, was) => { ui.plaque.classList.toggle('on', !!pq); if (pq) { const q = pq; swap(ui.plaque, () => { ui.plaque.innerHTML = `<b>${esc(q.title)}</b><p>${esc(q.text)}</p>`; }, !!was); } });
      const slots = 1; // one notice at a time, at the foot of the job panel, in place of its tip
      if (toasts.length > slots && toasts[0].up && toasts[0].t > 1.5) toasts[0].t = 1.5;
      for (let i = 0; i < toasts.length; i++) { const q = toasts[i]; if (!q.up && i < slots) { q.up = true; dirty = true; ui.toasts.appendChild(q.d); } else if (q.up && i >= slots) { q.up = false; dirty = true; q.d.remove(); } }
      for (let i = toasts.length - 1; i >= 0; i--) { const q = toasts[i]; if (!q.up) continue; q.t -= dt; if (q.t < 0.2 && !q.out) { q.out = true; q.d.classList.add('out'); } if (q.t <= 0) { q.d.remove(); dirty = true; toasts.splice(i, 1); } }
      deltaT = Math.max(0, deltaT - dt);
      // Place names wait until nothing else wants reading, the street after the district.
      const quiet = !api.context; if (quiet) { if (callout.dT > 0) callout.dT = Math.max(0, callout.dT - dt); else callout.rT = Math.max(0, callout.rT - dt); }
      // Indoors there is no map and no street, so the name of the room stays up beside a plaque or a prompt; only a ticket hides it.
      cls(ui.district, 'dOn', 'on', room ? !api.hold : quiet && callout.dT > 0); cls(ui.road, 'rOn', 'on', quiet && callout.rT > 0 && !callout.dT && !place);
      cls(ui.job, 'note', 'note', toasts.some((q) => q.up)); cls(ui.job, 'teach', 'teach', hints.up.length > 0);
      // A jump (teleport, respawn, restarted job): forget the old street at once and read the new one.
      const at = G.player.pos, jumped = Math.hypot(at.x - callout.x, at.z - callout.z) > 12;
      callout.x = at.x; callout.z = at.z;
      if (jumped) { callout.road = callout.roadCand = null; callout.rT = 0; if (!place) callout.dT = 0; }
      if (!place && (jumped || G.time.step % 15 === 0)) {
        // Where are we? Districts by nearest centre with some stickiness, roads once settled on one.
        const p = G.player.pos;
        let best = null, bd = Infinity, cur = Infinity;
        for (const d of G.world.map.DISTRICTS) { const e = Math.hypot(d.x - p.x, d.z - p.z); if (e < bd) { bd = e; best = d; } if (d.id === callout.district) cur = e; }
        if (best && best.id !== callout.district && (jumped || bd < cur - 25)) { callout.district = best.id; callout.dT = 5; swap(ui.district, () => { ui.dName.textContent = best.name; ui.dLocal.textContent = MARATHI[best.id] || ''; }, !!memo.get('dOn')); }
        // The road you are on, not the nearest one across a corner; and never the district's name over again.
        const n = G.world.roadnet.nearest(p.x, p.z, 22), name = n?.road.name || null, same = name === G.world.map.DISTRICTS.find((d) => d.id === callout.district)?.name;
        if (name !== callout.roadCand) { callout.roadCand = name; callout.roadT = 0; } else callout.roadT += 0.25;
        if (jumped) callout.roadT = 1;
        if (!name && callout.roadT > 0.7) { callout.road = null; callout.rT = 0; }
        if (name && name !== callout.road && callout.roadT > 0.7) { callout.road = name; callout.rT = 0; ui.plate.textContent = name; } /* the road name now sits under the map; the blue plate would say it twice */
      }
    },

    // Per rendered frame, throttled by the caller to 15 Hz. `dt` is the time since the last call.
    draw(dt, heading) {
      const p = G.player, M = G.mission, em = metrics().em;
      // money, clock, heat
      cash.set(p.cash);
      put('clock', `${clockText(G.time.clock)}|${G.weather.kind}`, () => morph(ui.clock, `${clockText(G.time.clock)}<em>${WEATHER[G.weather.kind] || ''}</em>`));
      cls(ui.heat, 'heatOn', 'on', p.wanted > 0);
      // Lamps light one after another; when the last one goes the whole row fades as it stood.
      put('stars', p.wanted, (n, was = 0) => { if (!n) return; ui.lamps.forEach((l, i) => { if (i >= was && i < n) l.style.setProperty('--d', `${((i - was) * 0.09).toFixed(2)}s`); l.classList.toggle('lit', i < n); }); swap(ui.heatText, () => { ui.heatText.textContent = HEAT[n] || ''; }, was > 0); });
      cls(ui.heat, 'cool', 'cool', G.wantedSys?.searching || G.wantedSys?.cooling);

      // the job
      // Only while a job is on: before one starts the street is the player's own.
      const gd = G.missions?.guide?.view, busy = !!M.objective;
      const jobWas = !!memo.get('jobOn'), jobOn = busy || hints.up.length > 0 || toasts.length > 0; cls(ui.job, 'jobOn', 'on', jobOn);
      if (jobOn || motion.posed) { // a panel on its way out keeps its words
        words(ui.name, 'jobName', busy ? M.title || '' : '', jobWas && busy && !!memo.get('jobName')); words(ui.obj, 'jobObj', busy ? M.objective : '', jobWas && busy && !!memo.get('jobObj'));
        const has = busy && M.state?.hasTimer;
        text(ui.clk, 'clk', has ? M.state.clock || 'Time left' : '');
        text(ui.timer, 'timer', has ? fmtTimer(M.timer) : '');
        cls(ui.timer, 'timerLow', 'low', has && M.timer < 10 && !String(M.id).startsWith('race'));
        text(ui.far, 'far', busy && gd?.target && gd.dist !== null ? `${metres(gd.dist)} away` : '');
        const bars = (busy && M.state?.bars) || [];
        put('bars', bars.map((b) => `${b.label}${Math.round(b.value * 100)}${b.tone}${b.note || ''}`).join('|'), () => { morph(ui.bars, bars.map((b) => `<div class="bar"><span>${esc(b.label)}<em>${esc(b.note || `${Math.round(b.value * 100)}%`)}</em></span><i><b style="transform:scaleX(${b.value.toFixed(3)});background:${TONE[b.tone] || C.lamp}"></b></i></div>`).join('')); });
      }

      // weapon
      const gunUp = !api.hold && (p.weapon !== 'fist' || (gunAt > 3 && G.time.t - gunAt < 2.5)); // bare hands need no panel
      put('gun', p.weapon, (v) => { gunAt = G.time.t; swap(ui.gun, () => { gunShown = v; }, !!memo.get('gunOn')); });
      const w = gunShown || p.weapon, s = p.weapons[w], W = G.combat?.weapons?.[w], gun = w !== 'fist', same = gunIs === w; // while the last one fades it is still the last one's panel
      if (!same) { gunIs = w; ui.gunIcon.innerHTML = svg(w); ui.gunN.innerHTML = gun ? '<span></span><small></small>' : ''; dirty = true; }
      cls(ui.gun, 'gunOn', 'on', gunUp || (!api.hold && memo.get('gun') !== 'fist'));
      if (gun) { clip.set(s.clip, !same); spare.set(s.ammo, !same); } cls(ui.gunN, 'ammoLow', 'low', gun && s.clip <= (W?.clip || 10) * 0.25);
      text(ui.gunW, 'gunW', G.combat?.reloading ? 'Reloading' : W?.name || '');
      const st = G.combat?.state, rel = st && st.reload > 0 ? 1 - st.reload / st.reloadMax : 0;
      put('rel', rel.toFixed(2), () => { ui.gunR.style.transform = `scaleX(${rel})`; });

      // vitals
      const hp = Math.ceil(p.health);
      text(ui.hpN, 'hp', String(hp)); cls(ui.hp, 'hpLow', 'low', hp < 30);
      put('ar', Math.ceil(p.armour), (a) => { ui.arN.textContent = String(a); ui.ar.style.opacity = a > 0 ? 1 : 0.35; });


      // subtitles and prompt
      put('sub', sub ? `${sub.who}|${sub.line}` : '', (_, was) => { ui.sub.classList.toggle('on', !!sub); if (sub) { const h = `${sub.who ? `<b style="color:${castOf(sub.who)?.color || ''}">${esc(sub.who)}</b>` : ''}${esc(sub.line)}`; swap(ui.sub, () => { ui.sub.innerHTML = h; }, !!was); } });
      const pr = api.prompt();
      put('prompt', pr ? `${pr.key}|${pr.text}` : '', (_, was) => { ui.prompt.classList.toggle('on', !!pr); if (pr) swap(ui.prompt, () => { ui.pKey.textContent = pr.key; ui.pText.textContent = pr.text; }, !!was); });

      // speed fan
      const v = p.vehicle;
      const rode = !!memo.get('fanOn'); cls(ui.fan, 'fanOn', 'on', !!v);
      if (v) { words(ui.fanV, 'veh', vehicleName(v), rode); words(ui.fanR, 'radio', G.audio?.radio?.id ? G.audio.radio.name : '', rode); const kmh = Math.round(Math.abs(v.speed || 0) * 3.6), M = metrics(); put('fan', kmh + 1000 * M.stamp + (v.spec?.topSpeed || 40) / 1000, () => drawFan(v, em)); }

      // The map is as many pixels as its box, so one canvas pixel is one screen pixel.
      const dpr = Math.min(2, window.devicePixelRatio || 1), now = metrics().stamp * 10 + dpr;
      if (now !== sized) { const side = mapbox.clientWidth, cw = Math.round(side * dpr); if (cw) { sized = now; if (ui.mini.width !== cw || ui.mini.height !== cw) { ui.mini.width = ui.mini.height = cw; ui.mini.style.width = ui.mini.style.height = `${side}px`; map.stir(); } } }
      if (dirty) fit();
    },

    // The minimap turns with the view, so the caller draws it more often than the panels.
    mini(dt, heading) { dt = map.moved(heading, dt); if (!dt) return; const w = ui.mini.width; map.drawMini(ui.mini.getContext('2d'), w, w, w / 16, heading, dt); },

    // Fast-moving things, every rendered frame.
    fast(dt = 1 / 60) {
      cash.tick(dt); clip.tick(dt); spare.tick(dt); if (dirty) fit();
      const p = G.player, cb = G.combat, t = G.time.t;
      const aim = p.weapon !== 'fist' && ((p.aiming && p.mode === 'foot') || (p.mode === 'driving' && G.input.down('fire')) || (p.mode === 'foot' && t - (api.firedAt || -9) < 0.6));
      cls(ui.xh, 'xh', 'on', aim);
      if (aim) {
        const gap = Math.min(4, 0.55 + (cb?.spread || 0) * 34);
        put('gap', gap.toFixed(1), () => ui.xi.forEach((e, i) => { e.style.transform = `rotate(${i * 90}deg) translateY(${gap}em)`; }));
      }
      const h = cb?.hit, hk = h ? Math.max(0, 1 - (t - h.t) / (h.kill ? 0.5 : 0.34)) : 0;
      put('hm', hk.toFixed(2), (v) => { ui.hm.style.opacity = v; });
      if (hk > 0) cls(ui.hm, 'hmk', 'kill', h.kill);
      const u = cb?.hurt, k = u ? Math.max(0, 1 - (t - u.t) / 1.1) : 0;
      cls(ui.faint, 'faint', 'on', p.health > 0 && p.health < 25);
      cls(ui.hurt, 'hurtA', 'steel', k > 0 && u.armour);
      put('hurt', (p.health <= 0 ? 0 : k * Math.min(1, 0.45 + (u?.amount || 0) / 35)).toFixed(2), (v) => { ui.hurt.style.opacity = v; });
      cls(ui.hp, 'hpHit', 'hit', k > 0.6);
      put('from', u && u.angle !== null && k > 0 ? k.toFixed(2) : '0', (v) => { ui.from.style.opacity = v; if (+v) ui.from.style.transform = `rotate(${(u.angle - api.camHeading())}rad)`; });
    },
    prompt: () => null,
    camHeading: () => 0,
  };

  // The layout: every panel has its slot, and where a small window makes two slots meet, the one
  // lower in this list gives way. What is left is what the world pointer must keep clear of.
  const slotsOf = () => [...(api.posters || []), ui.dial, ui.job, mapbox, tr, ui.sub, ui.whois, ui.prompt, ui.plaque, api.sayEl, api.askEl, ui.fan, ui.gun, ui.road, ui.district];
  const stood = new Map(); let jobH = 0;
  // Runs only after something changed. What has to shift to make room slides there from where it stood.
  function fit() {
    dirty = false;
    const R = api.rects; R.length = 0; const seen = [], foot = motion.posed || motion.reduced ? 0 : bc.offsetHeight, moves = [];
    if (foot) for (const e of bc.children) { const y = e.offsetParent ? e.offsetTop - foot : null, was = stood.get(e); stood.set(e, y); if (y !== null && was !== null && was !== undefined && Math.abs(y - was) > 1) moves.push(e, was - y); }
    const h = memo.get('jobOn') ? ui.job.offsetHeight : 0;
    for (const e of slotsOf()) if (e) { const r = e.getBoundingClientRect(); if (r.width > 1 && r.height > 1) seen.push([e, r]); }
    for (const [e, r] of seen) {
      const held = (bc.contains(e) || aside.contains(e)) && bc.classList.contains('held'), off = held || (e.classList.contains('place') && !e.classList.contains('on'));
      const hit = !off && R.some((q) => r.left < q.right - 1 && r.right > q.left + 1 && r.top < q.bottom - 1 && r.bottom > q.top + 1);
      if (hit !== e.classList.contains('yield')) e.classList.toggle('yield', hit);
      if (!hit && !off) R.push(r);
    }
    for (let i = 0; i < moves.length; i += 2) moves[i].animate([{ transform: `translateY(${moves[i + 1]}px)` }, { transform: 'none' }], { duration: NORM, easing: ENTER });
    if (h && jobH && h !== jobH && !motion.posed && !motion.reduced) ui.job.animate([{ transform: `scaleY(${(jobH / h).toFixed(3)})` }, { transform: 'none' }], { duration: NORM, easing: ENTER, pseudoElement: '::before' });
    jobH = h;
  }

  // Speed as a fan of rays, like a sunburst over a Deco doorway.
  function drawFan(v, em) {
    const dpr = Math.min(2, window.devicePixelRatio || 1), c = ui.fanC, W = Math.round(14 * em * dpr), H = Math.round(8 * em * dpr);
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const kmh = Math.abs(v.speed || 0) * 3.6, top = (v.spec?.topSpeed || 40) * 3.6, f = Math.min(1, kmh / top), e = em * dpr, g = c.getContext('2d');
    g.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H - e * 0.5, N = 27;
    for (let i = 0; i < N; i++) {
      const a = Math.PI + (Math.PI * (i + 0.5)) / N, on = i / N < f, major = i % 3 === 1;
      const r0 = e * 4.1, r1 = e * (major ? 6.7 : 6.1), hw = e * 0.17;
      g.save(); g.translate(cx, cy); g.rotate(a);
      g.fillStyle = C.ink + 'cc'; g.fillRect(r0 - e * 0.1, -hw - e * 0.1, r1 - r0 + e * 0.2, hw * 2 + e * 0.2);
      g.fillStyle = on ? (i / N > 0.82 ? C.hibiscus : C.lamp) : '#f7ecd640';
      g.beginPath(); g.moveTo(r0, -hw * 0.55); g.lineTo(r1, -hw); g.lineTo(r1, hw); g.lineTo(r0, hw * 0.55); g.fill(); g.restore();
    }
    g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = C.ink + 'd0';
    g.font = `700 ${e * 3.3}px ${map.FONT}`; g.lineWidth = e * 0.4; g.textBaseline = 'alphabetic';
    const s = String(Math.round(kmh));
    g.strokeText(s, cx, cy - e * 0.95); g.fillStyle = C.cream; g.fillText(s, cx, cy - e * 0.95);
    g.font = `600 ${e * 1.05}px ${map.FONT}`; g.lineWidth = e * 0.3; g.strokeText('km/h', cx, cy + e * 0.1); g.fillStyle = C.dim; g.fillText('km/h', cx, cy + e * 0.1);
  }
  return api;
}

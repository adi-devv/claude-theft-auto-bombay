// The heads-up display. DOM writes happen only when a value changes. Owner: PLAY.
import { C, svg } from './glyphs.js';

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
    <div class="hurt"></div><div class="from"></div>
    <div class="tl"><div class="job"><div class="name"></div><div class="obj"></div><div class="row"><div class="timer"></div><div class="far"></div></div><div class="bars"></div></div><div class="toasts" style="display:flex;flex-direction:column;gap:.4em"></div></div>
    <div class="tr sh"><div class="cash"><small>₹</small><span></span></div><div class="clock"></div><div class="heat"><div class="lamps">${beacon.repeat(5)}</div><p></p></div><div class="delta"></div></div>
    <div class="bl"><div class="place sh"><h2></h2><p></p></div><div class="place road"><span class="plate"></span></div>
      <div class="mapbox"><canvas class="mini"></canvas><div class="sill"><span class="h">${svg('cross')}<b></b></span><span class="a">${svg('shield')}<b></b></span></div></div></div>
    <div class="br"><div class="fan sh"><canvas></canvas><div class="v"></div><div class="r"></div></div>
      <div class="gun"><div><div class="n"></div><div class="w"></div><div class="rl"></div></div><div class="ic"></div></div></div>
    <div class="bc"><div class="prompt"><kbd></kbd><span></span></div><div class="sub"></div></div>
    <div class="xh"><u></u><i></i><i></i><i></i><i></i></div><div class="hm"></div><div class="count sh"></div>`;
  root.appendChild(el);
  const $ = (s) => el.querySelector(s);
  const ui = {
    job: $('.job'), name: $('.job .name'), obj: $('.job .obj'), timer: $('.job .timer'), far: $('.job .far'), bars: $('.job .bars'), toasts: $('.toasts'),
    cash: $('.cash span'), delta: $('.delta'), clock: $('.clock'), heat: $('.heat'), heatText: $('.heat p'), lamps: [...el.querySelectorAll('.heat svg')],
    district: $('.place'), dName: $('.place h2'), dLocal: $('.place p'), road: $('.place.road'), plate: $('.plate'),
    gun: $('.gun'), gunIcon: $('.gun .ic'), gunN: $('.gun .n'), gunW: $('.gun .w'), gunR: $('.gun .rl'),
    fan: $('.fan'), fanC: $('.fan canvas'), fanV: $('.fan .v'), fanR: $('.fan .r'), mini: $('.mini'), hp: $('.sill .h'), hpN: $('.sill .h b'), arN: $('.sill .a b'), ar: $('.sill .a'),
    prompt: $('.prompt'), pKey: $('.prompt kbd'), pText: $('.prompt span'), sub: $('.sub'), xh: $('.xh'), xi: [...el.querySelectorAll('.xh i')], hm: $('.hm'), hurt: $('.hurt'), from: $('.from'), count: $('.count'),
  };
  // Write-if-changed helpers.
  const memo = new Map();
  const put = (k, v, fn) => { if (memo.get(k) !== v) { memo.set(k, v); fn(v); } };
  const text = (e, k, v) => put(k, v, () => { e.textContent = v; });
  const cls = (e, k, name, on) => put(k, !!on, () => e.classList.toggle(name, !!on));

  // ---------- queues, advanced by the simulation clock ----------
  const subs = []; let sub = null;
  const toasts = [];
  let deltaSum = 0, deltaT = 0;
  const callout = { district: null, road: null, roadT: 0, roadCand: null, dT: 0, rT: 0, x: 0, z: 0 };

  function fmtTimer(t) { const s = Math.max(0, t); return s < 10 ? s.toFixed(1) : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; }

  const api = {
    el, toasts, callout, get subtitle() { return sub; },
    say(who, line, dur) { subs.push({ who, line, t: dur || Math.max(2.2, 1.3 + line.length * 0.052) }); if (subs.length > 9) subs.shift(); },
    clearSubs() { subs.length = 0; sub = null; },
    toast(msg, kind = 'info') {
      const old = toasts.find((q) => q.msg === msg);
      if (old) { old.t = 3.5; return; }
      const d = document.createElement('div');
      d.className = `toast ${kind}`; d.textContent = msg;
      toasts.push({ d, msg, kind, t: 3.6, up: false });
      while (toasts.length > 5) toasts.shift().d.remove();
    },
    cashChanged(delta) { if (!delta) return; deltaSum = deltaT > 0 && Math.sign(deltaSum) === Math.sign(delta) ? deltaSum + delta : delta; deltaT = 1.8; ui.delta.textContent = `${deltaSum > 0 ? '+' : '−'}₹${rupees(Math.abs(deltaSum))}`; ui.delta.className = 'delta'; void ui.delta.offsetWidth; ui.delta.className = `delta on${deltaSum < 0 ? ' neg' : ''}`; },
    count(t) { ui.count.textContent = t; ui.count.classList.remove('go'); void ui.count.offsetWidth; ui.count.classList.add('go'); },

    update(dt) {
      if (sub) { sub.t -= dt; if (sub.t <= 0) sub = null; }
      if (!sub && subs.length) sub = subs.shift();
      // At the wheel only one notice shows at a time, at the top centre; on foot up to three stack.
      const wheel = !!G.player.vehicle, room = wheel ? 1 : 3;
      cls(ui.toasts, 'toastsTop', 'top', wheel);
      if (toasts.length > room && toasts[0].up && toasts[0].t > 1.5) toasts[0].t = 1.5;
      for (let i = 0; i < toasts.length; i++) { const q = toasts[i]; if (!q.up && i < room) { q.up = true; ui.toasts.appendChild(q.d); } else if (q.up && i >= room) { q.up = false; q.d.remove(); } }
      for (let i = toasts.length - 1; i >= 0; i--) { const q = toasts[i]; if (!q.up) continue; q.t -= dt; if (q.t < 0.3) q.d.classList.add('out'); if (q.t <= 0) { q.d.remove(); toasts.splice(i, 1); } }
      deltaT = Math.max(0, deltaT - dt);
      callout.dT = Math.max(0, callout.dT - dt); callout.rT = Math.max(0, callout.rT - dt);
      // A jump (teleport, respawn, restarted job): forget the old street at once and read the new one.
      const at = G.player.pos, jumped = Math.hypot(at.x - callout.x, at.z - callout.z) > 12;
      callout.x = at.x; callout.z = at.z;
      if (jumped) { callout.road = callout.roadCand = null; callout.rT = callout.dT = 0; }
      if (jumped || G.time.step % 15 === 0) {
        // Where are we? Districts by nearest centre with some stickiness, roads once settled on one.
        const p = G.player.pos;
        let best = null, bd = Infinity, cur = Infinity;
        for (const d of G.world.map.DISTRICTS) { const e = Math.hypot(d.x - p.x, d.z - p.z); if (e < bd) { bd = e; best = d; } if (d.id === callout.district) cur = e; }
        if (best && best.id !== callout.district && (jumped || bd < cur - 25)) { callout.district = best.id; callout.dT = 5; ui.dName.textContent = best.name; ui.dLocal.textContent = MARATHI[best.id] || ''; }
        const n = G.world.roadnet.nearest(p.x, p.z, 22), name = n?.road.name || null;
        if (name !== callout.roadCand) { callout.roadCand = name; callout.roadT = 0; } else callout.roadT += 0.25;
        if (jumped) callout.roadT = 1;
        if (!name && callout.roadT > 0.7) { callout.road = null; callout.rT = 0; }
        if (name && name !== callout.road && callout.roadT > 0.7) { callout.road = name; callout.rT = 4.2; ui.plate.textContent = name; }
      }
    },

    // Per rendered frame, throttled by the caller to 15 Hz. `dt` is the time since the last call.
    draw(dt, heading) {
      const p = G.player, M = G.mission, em = parseFloat(getComputedStyle(root).fontSize);
      // money, clock, heat
      text(ui.cash, 'cash', rupees(p.cash));
      put('clock', `${clockText(G.time.clock)}|${G.weather.kind}`, () => { ui.clock.innerHTML = `${clockText(G.time.clock)}<em>${WEATHER[G.weather.kind] || ''}</em>`; });
      cls(ui.heat, 'heatOn', 'on', p.wanted > 0);
      put('stars', p.wanted, (n) => { ui.lamps.forEach((l, i) => l.classList.toggle('lit', i < n)); ui.heatText.textContent = HEAT[n] || ''; });
      cls(ui.heat, 'cool', 'cool', G.wantedSys?.searching || G.wantedSys?.cooling);

      // the job
      cls(ui.job, 'jobOn', 'on', !!M.objective);
      if (M.objective) {
        text(ui.name, 'jobName', M.title || ''); text(ui.obj, 'jobObj', M.objective);
        const has = M.state?.hasTimer;
        text(ui.timer, 'timer', has ? fmtTimer(M.timer) : '');
        cls(ui.timer, 'timerLow', 'low', has && M.timer < 10 && !String(M.id).startsWith('race'));
        const t = map.gps.target;
        text(ui.far, 'far', t && map.gps.dist > 12 ? (map.gps.dist > 950 ? `${(map.gps.dist / 1000).toFixed(1)} km` : `${Math.round(map.gps.dist / 10) * 10} m`) : '');
        const bars = M.state?.bars || [];
        put('bars', bars.map((b) => `${b.label}${Math.round(b.value * 100)}${b.tone}`).join('|'), () => { ui.bars.innerHTML = bars.map((b) => `<div class="bar"><span>${esc(b.label)}</span><i><b style="transform:scaleX(${b.value.toFixed(3)});background:${TONE[b.tone] || C.lamp}"></b></i></div>`).join(''); });
      }

      // weapon
      const w = p.weapon, s = p.weapons[w], W = G.combat?.weapons?.[w], gun = w !== 'fist';
      put('gun', w, () => { ui.gunIcon.innerHTML = svg(w); });
      put('ammo', gun ? `${s.clip}/${s.ammo}` : '-', () => { ui.gunN.innerHTML = gun ? `${s.clip}<small>${s.ammo}</small>` : ''; ui.gunN.classList.toggle('low', gun && s.clip <= (W?.clip || 10) * 0.25); });
      text(ui.gunW, 'gunW', G.combat?.reloading ? 'Reloading' : W?.name || '');
      const st = G.combat?.state, rel = st && st.reload > 0 ? 1 - st.reload / st.reloadMax : 0;
      put('rel', rel.toFixed(2), () => { ui.gunR.style.transform = `scaleX(${rel})`; });

      // vitals
      const hp = Math.ceil(p.health);
      text(ui.hpN, 'hp', String(hp)); cls(ui.hp, 'hpLow', 'low', hp < 30);
      put('ar', Math.ceil(p.armour), (a) => { ui.arN.textContent = String(a); ui.ar.style.opacity = a > 0 ? 1 : 0.35; });

      // place names
      cls(ui.district, 'dOn', 'on', callout.dT > 0); cls(ui.road, 'rOn', 'on', callout.rT > 0);

      // subtitles and prompt
      put('sub', sub ? `${sub.who}|${sub.line}` : '', () => { ui.sub.classList.toggle('on', !!sub); if (sub) ui.sub.innerHTML = `${sub.who ? `<b>${esc(sub.who)}</b>` : ''}${esc(sub.line)}`; });
      const pr = api.prompt();
      put('prompt', pr ? `${pr.key}|${pr.text}` : '', () => { ui.prompt.classList.toggle('on', !!pr); if (pr) { ui.pKey.textContent = pr.key; ui.pText.textContent = pr.text; } });

      // speed fan
      const v = p.vehicle;
      cls(ui.fan, 'fanOn', 'on', !!v);
      if (v) { text(ui.fanV, 'veh', vehicleName(v)); text(ui.fanR, 'radio', G.audio?.radio?.id ? G.audio.radio.name : ''); drawFan(v, em); }

      const dpr = Math.min(2, window.devicePixelRatio || 1), c = ui.mini, cw = Math.round(18 * em * dpr), chh = Math.round(19.6 * em * dpr);
      if (c.width !== cw || c.height !== chh) { c.width = cw; c.height = chh; }
      map.drawMini(c.getContext('2d'), cw, chh, em * dpr, heading, dt);
    },

    // Fast-moving things, every rendered frame.
    fast() {
      const p = G.player, cb = G.combat, t = G.time.t;
      const aim = p.weapon !== 'fist' && ((p.aiming && p.mode === 'foot') || (p.mode === 'driving' && G.input.down('fire')) || (p.mode === 'foot' && t - (api.firedAt || -9) < 0.6));
      cls(ui.xh, 'xh', 'on', aim);
      if (aim) {
        const gap = Math.min(4, 0.55 + (cb?.spread || 0) * 34);
        put('gap', gap.toFixed(1), () => ui.xi.forEach((e, i) => { e.style.transform = `rotate(${i * 90}deg) translateY(${gap}em)`; }));
      }
      const h = cb?.hit, hk = h ? Math.max(0, 1 - (t - h.t) / (h.kill ? 0.5 : 0.34)) : 0;
      put('hm', hk.toFixed(1), (v) => { ui.hm.style.opacity = v; });
      if (hk > 0) cls(ui.hm, 'hmk', 'kill', h.kill);
      const u = cb?.hurt, k = u ? Math.max(0, 1 - (t - u.t) / 1.1) : 0;
      const lowPulse = p.health > 0 && p.health < 25 ? 0.35 + 0.15 * Math.sin(t * 5) : 0;
      cls(ui.hurt, 'hurtA', 'steel', k > 0 && u.armour);
      put('hurt', (p.health <= 0 ? 0 : Math.max(k * Math.min(1, 0.45 + (u?.amount || 0) / 35), lowPulse)).toFixed(2), (v) => { ui.hurt.style.opacity = v; });
      cls(ui.hp, 'hpHit', 'hit', k > 0.6);
      put('from', u && u.angle !== null && k > 0 ? k.toFixed(1) : '0', (v) => { ui.from.style.opacity = v; if (+v) ui.from.style.transform = `rotate(${(u.angle - api.camHeading())}rad)`; });
    },
    prompt: () => null,
    camHeading: () => 0,
  };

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

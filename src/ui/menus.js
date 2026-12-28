// Pause menu, full-screen map, shop panel and title screen. Owner: PLAY.
import { C, KIND, svg } from './glyphs.js';
import { rupees, clockText, vehicleName } from './hud.js';
import { CAST } from '../missions/cast.js';
import { toQuery } from '../core/params.js';

const SETTINGS_KEY = 'sobo-nights.settings.v1';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function createMenus(G, root, map, hud) {
  const mk = (cls) => { const d = document.createElement('div'); d.className = `menu ${cls}`; root.appendChild(d); return d; };
  const pause = mk('pause'), full = mk('full'), shopEl = mk('shopm'), title = mk('title');
  let open = null, sel = 0, tab = 'night', shopId = null, items = [], msg = '', ourRelease = false;

  const settings = { volume: 0.8, radio: 0.7, sfx: 0.9, quality: G.params.q };
  const store = () => (G.params.nosave ? null : (() => { try { return window.localStorage; } catch { return null; } })());
  try { Object.assign(settings, JSON.parse(store()?.getItem(SETTINGS_KEY) || '{}')); settings.quality = G.params.q; } catch { /* first run */ }
  function applySettings() { G.audio?.setVolumes?.(settings.volume, settings.radio, settings.sfx); try { store()?.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* private mode */ } }

  // ---------- open / close ----------
  function show(which) {
    open = which; sel = 0; msg = ''; if (G.audio?.radio) G.audio.radio.preview = false;
    for (const [n, e] of [['pause', pause], ['map', full], ['shop', shopEl], ['title', title]]) e.classList.toggle('on', n === which);
    hud.el.classList.toggle('dimmed', !!which); root.classList.toggle('menu-open', !!which);
    hud.el.style.opacity = which ? 0 : '';
    const was = G.time.paused;
    G.time.paused = !!which;
    if (which && !was) G.events.emit('game:paused', {}); else if (!which && was) G.events.emit('game:resumed', {});
    if (which) { ourRelease = true; G.input.releaseLock?.(); } else { ourRelease = false; if (!G.params.manual && !G.params.mute) G.input.requestLock?.(); }
    if (which === 'pause') { tab = 'night'; drawPause(); }
    if (which === 'map') { fitMap(); drawMap(); }
    if (which === 'shop') drawShop();
  }
  const close = () => show(null);
  const click = () => G.audio?.play?.('ui', { gain: 0.5 });

  // ---------- pause ----------
  const NAV = [
    ['resume', 'Resume'], ['missions', 'Missions'], ['map', 'Map'], ['night', 'Tonight'], ['controls', 'Controls'], ['settings', 'Settings'], ['people', 'People'], ['radio', 'Radio'], ['save', 'Save night'], ['load', 'Load night'], ['link', 'Copy scene link'],
  ];
  // Everything there is to do, and the way to it. Keys 1 to 9 work the same buttons.
  let ways = [];
  function missionsPane() {
    const M = G.missions, list = M?.board?.() || [], v = M?.guide?.view, busy = !!G.mission.id;
    ways = busy ? [] : list.filter((q) => q.state === 'open').slice(0, 9);
    const row = (q) => { const i = ways.indexOf(q); return `<div class="mrow ${q.state}"><div><b>${esc(q.title)}${q.reward && q.state !== 'done' ? ` · ₹${rupees(q.reward)}` : ''}</b><small>${esc(q.note)}</small></div>${i >= 0 ? `<button class="opt" data-way="${q.id}"><kbd>${i + 1}</kbd> Set route</button>` : ''}</div>`; };
    return `<h2>Missions</h2><p class="nowdo"><small>${esc(v?.title || '')}</small>${esc(v?.text || '')}</p>${msg || busy ? `<p class="note">${esc(msg || 'Finish the current job to set a route to another.')}</p>` : ''}
      <div class="cols two"><div><p class="cap">Story</p>${list.filter((q) => q.group === 'story').map(row).join('')}</div><div><p class="cap">Side jobs and cash</p>${list.filter((q) => q.group === 'side').map(row).join('')}</div></div>`;
  }
  function way(id) { if (!id) return; click(); msg = G.missions.track(id) ? 'Route set. Follow the coloured line on the minimap.' : 'No free taxi nearby. Look for a black and yellow one on the street.'; G.missions.guide.update(); drawPause(); }
  const KEYS = [
    ['On foot', [['W A S D', 'Walk'], ['Shift', 'Sprint'], ['Space', 'Jump'], ['Q', 'Take cover'], ['F', 'Enter or leave a vehicle'], ['E', 'Buy, eat, pick up, board a train'], ['G', 'Talk to someone nearby'], ['1–6', 'Choose what to say']]],
    ['Fighting', [['Left mouse / Ctrl', 'Punch or fire'], ['Right mouse', 'Aim'], ['1 2 3 4 / wheel', 'Choose a weapon'], ['R', 'Reload']]],
    ['Driving', [['W S A D', 'Throttle, brake, steer'], ['Space', 'Handbrake'], ['H', 'Horn'], ['L', 'Headlights'], ['R or .', 'Next radio station'], [',', 'Previous station'], ['N / 0', 'All stations / radio off'], ['T', 'Meter down (taxi, auto)'], ['Hold U', 'Stuck? Back to the road']]],
    ['Anywhere', [['C', 'Camera'], ['B', 'Look back'], ['M', 'Map'], ['Esc / P', 'Pause']]],
  ];
  function sceneUrl() {
    const p = G.player;
    return `${location.origin}${location.pathname}?${toQuery({ seed: G.params.seed, pos: { x: p.pos.x, z: p.pos.z, heading: p.heading }, time: G.time.clock, weather: G.weather.kind, date: G.calendar.live ? G.calendar.date.key : null, drift: !G.weather.pinned })}`;
  }
  function drawPause() {
    const s = G.stats, p = G.player;
    const panes = {
      missions: missionsPane,
      night: () => `<h2>${clockText(G.time.clock)} in ${esc(G.world.map.DISTRICTS.find((d) => d.id === hud.callout.district)?.name || 'South Bombay')}</h2><p class="note">${G.calendar.date.text} · ${G.calendar.name}</p><div class="cols"><table>
        <tr><td>Cash in hand</td><td>₹${rupees(p.cash)}</td></tr><tr><td>Earned so far</td><td>₹${rupees(s.earned || 0)}</td></tr>
        <tr><td>Road covered</td><td>${((s.distance || 0) / 1000).toFixed(1)} km</td></tr><tr><td>Fares carried</td><td>${s.fares || 0}</td></tr>
        <tr><td>Side jobs done</td><td>${(s.jobs || 0) + (s.yachts || 0)}</td></tr><tr><td>Races won</td><td>${s.racesWon || 0} of ${s.races || 0}</td></tr><tr><td>Hospital visits</td><td>${s.wasted || 0}</td></tr><tr><td>Nights in the lock-up</td><td>${s.busted || 0}</td></tr></table>
        <table>${(G.missions?.list || []).map((m) => { const d = G.missions.done().includes(m.id), n = G.missions.next === m.id; return `<tr><td style="color:${d ? C.leaf : n ? C.lamp : C.dim}">${d || n ? esc(m.title) : 'Not yet'}</td><td>${d ? 'Done' : n ? `See ${esc(m.giver)}` : ''}</td></tr>`; }).join('')}</table></div>`,
      controls: () => `<h2>Controls</h2><div class="cols keymap">${KEYS.map(([h, rows]) => `<div><p class="cap">${h}</p><table>${rows.map(([k, t]) => `<tr><td><kbd>${k}</kbd></td><td>${t}</td></tr>`).join('')}</table></div>`).join('')}</div>`,
      settings: () => `<h2>Settings</h2>${[['volume', 'Volume'], ['radio', 'Radio'], ['sfx', 'Street and engines']].map(([k, n]) => `<div class="set"><label for="s-${k}">${n}</label><input id="s-${k}" data-set="${k}" type="range" min="0" max="1" step="0.05" value="${settings[k]}"></div>`).join('')}
        <div class="set"><label>Picture quality</label>${['low', 'med', 'high'].map((q) => `<button class="opt ${settings.quality === q ? 'sel' : ''}" data-q="${q}">${{ low: 'Low', med: 'Medium', high: 'High' }[q]}</button>`).join('')}</div><div class="set"><label>Scenes seen before</label>${[['0', 'Play'], ['1', 'Skip']].map(([k, n]) => `<button class="opt ${!!G.stats.skipSeen === (k === '1') ? 'sel' : ''}" data-seen="${k}">${n}</button>`).join('')}</div><p class="note">Changing the picture quality reloads the night at the same place and time. Save first to keep your progress.</p>`,
      people: () => `<h2>People</h2><div class="people">${CAST.map((q) => { const known = q.you || !q.after || s[`met_${q.name}`] || G.missions?.done().includes(q.after); return `<div class="${known ? '' : 'no'}" style="border-color:${q.color}"><b>${esc(q.name)}</b><small>${esc(q.role)}${known ? '' : ' · not met yet'}</small><p>${esc(q.bio)}</p></div>`; }).join('')}</div>`,
      radio: () => `<h2>Radio</h2><div class="band">${[{ id: '', name: 'Off', style: 'engine and rain' }, ...(G.audio?.radio?.stations || [])].map((q) => `<button class="opt ${(G.audio?.radio?.id || '') === q.id ? 'sel' : ''}" data-st="${q.id}">${esc(q.name)}<small>${esc(q.style)}</small></button>`).join('')}</div><p class="note">Plays in any vehicle. At the wheel: <kbd>,</kbd> and <kbd>.</kbd> tune, <kbd>N</kbd> lists every station, <kbd>0</kbd> is off.</p>`,
      link: () => `<h2>Scene link</h2><p class="url">${esc(sceneUrl())}</p><p class="note">${msg || 'Opens the same street, hour, weather and seed.'}</p>`,
      save: () => `<h2>Save night</h2><p class="note">${msg}</p>`,
      load: () => `<h2>Load night</h2><p class="note">${msg}</p>`,
    };
    if (G.audio?.radio) G.audio.radio.preview = tab === 'radio';
    const el = document.activeElement?.dataset?.set;
    pause.innerHTML = `<div class="bg"></div><nav><p class="brand">SoBo<span>Nights</span></p>${NAV.map(([id, n], i) => `<button data-nav="${id}" class="${i === sel ? 'sel' : ''}">${n}</button>`).join('')}</nav><div class="pane">${(panes[tab] || panes.night)()}</div>`;
    if (el) pause.querySelector(`[data-set="${el}"]`)?.focus();
  }
  function act(id) {
    click();
    sel = Math.max(0, NAV.findIndex((n) => n[0] === id)); msg = '';
    if (id === 'resume') return close();
    if (id === 'map') return show('map');
    if (id === 'save') msg = G.missions?.active ? 'Finish or fail the current job first.' : G.save?.save() ? 'Saved. The city will keep your place.' : 'Saving is switched off for this session.';
    if (id === 'load') { if (G.save?.load()) { hud.toast('Night loaded', 'good'); return close(); } msg = 'No saved night found.'; }
    if (id === 'link') copyLink();
    tab = id; drawPause();
  }
  function copyLink() {
    const u = sceneUrl(), ok = () => { msg = 'Copied. Paste it anywhere.'; if (open === 'pause' && tab === 'link') drawPause(); };
    api.lastLink = u;
    try { navigator.clipboard.writeText(u).then(ok, () => { msg = 'Select the link above to copy it.'; if (open === 'pause') drawPause(); }); } catch { msg = 'Select the link above to copy it.'; }
  }
  pause.addEventListener('click', (e) => {
    const n = e.target.closest('[data-nav]'), q = e.target.closest('[data-q]'), st = e.target.closest('[data-st]'), w = e.target.closest('[data-way]');
    if (w) return way(w.dataset.way);
    if (st) { st.dataset.st ? G.audio?.radio?.set(st.dataset.st) : G.audio?.radio?.off(); drawPause(); }
    if (n) act(n.dataset.nav);
    const seen = e.target.closest('[data-seen]'); if (seen) { G.stats.skipSeen = +seen.dataset.seen; drawPause(); return; }
    if (q) { settings.quality = q.dataset.q; applySettings(); const u = new URL(sceneUrl()); u.searchParams.set('q', settings.quality); if (G.render?.setQuality) { G.render.setQuality(settings.quality); drawPause(); } else location.href = u.toString(); }
  });
  pause.addEventListener('input', (e) => { const k = e.target.dataset?.set; if (k) { settings[k] = +e.target.value; applySettings(); } });

  // ---------- map ----------
  full.innerHTML = `<div class="bg"></div><canvas class="fullmap"></canvas><div class="legend"><h2>South Bombay</h2>${[
    ['mission', 'Story mission'], ['objective', 'Mission step'], ['chase', 'Moving target'], ['target', 'Vehicle or person'], ['checkpoint', 'Next race flag'], ['cab', 'Free taxi: carry fares'], ['fare', 'Passenger'], ['door', 'Building to enter'], ['race', 'Street race'], ['food', 'Food and chai'], ['vadapav', 'Vada pav, ₹20'], ['boat', 'Boat job'], ['dabba', 'Tiffin round'], ['sights', 'Sightseeing fare'], ['ferry', 'Harbour launch'], ['arms', 'Umbrella shop'], ['garage', 'Garage'], ['station', 'Local trains, ₹10'], ['hospital', 'Hospital'], ['police', 'Police station'], ['waypoint', 'Your pin or route'],
  ].map(([k, n]) => `<div><img alt="" src="${map.iconUrl(k)}">${n}</div>`).join('')}</div><div class="keys"><kbd>Click</kbd>set or clear a waypoint<kbd>Drag</kbd>move<kbd>Wheel</kbd>zoom<kbd>M</kbd>close</div>`;
  const cv = full.querySelector('canvas');
  const dpr = () => Math.min(2, window.devicePixelRatio || 1);
  const size = () => { const r = dpr(); cv.width = Math.round(root.clientWidth * r); cv.height = Math.round(root.clientHeight * r); };
  function fitMap() { size(); map.fit(cv.width, cv.height); }
  function limit() {
    const v = map.view, hw = cv.width / 2 / v.zoom, hh = cv.height / 2 / v.zoom;
    v.zoom = Math.min(3.5 * dpr(), Math.max(Math.min(cv.width / 1700, cv.height / 1880), v.zoom));
    const cl = (x, a, b) => (a > b ? (a + b) / 2 : Math.min(b, Math.max(a, x)));
    v.x = cl(v.x, -860 + hw * 0.5, 520 - hw * 0.5); v.z = cl(v.z, -1040 + hh * 0.8, 830 - hh * 0.8);
  }
  function drawMap() { map.updateGps(); map.drawFull(cv.getContext('2d'), cv.width, cv.height, parseFloat(getComputedStyle(root).fontSize) * dpr()); }
  let drag = null;
  cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; });
  cv.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy); if (drag.moved > 5) { map.view.x -= (dx * dpr()) / map.view.zoom; map.view.z -= (dy * dpr()) / map.view.zoom; limit(); drawMap(); } });
  cv.addEventListener('pointerup', (e) => {
    if (drag && drag.moved <= 5) {
      const w = map.toWorld(e.clientX * dpr(), e.clientY * dpr()), cur = map.gps.waypoint;
      const [sx, sy] = cur ? map.toScreen(cur.x, cur.z) : [-1e4, 0];
      if (cur && Math.hypot(sx - e.clientX * dpr(), sy - e.clientY * dpr()) < 22) map.setWaypoint(null);
      else { const n = G.world.roadnet.nearest(w.x, w.z, 120); map.setWaypoint(n ? { x: n.x, z: n.z } : null); }
      click(); drawMap();
    }
    drag = null;
  });
  cv.addEventListener('wheel', (e) => { const a = map.toWorld(e.clientX * dpr(), e.clientY * dpr()); map.view.zoom *= e.deltaY < 0 ? 1.18 : 0.85; limit(); const b = map.toWorld(e.clientX * dpr(), e.clientY * dpr()); map.view.x += a.x - b.x; map.view.z += a.z - b.z; limit(); drawMap(); e.preventDefault(); }, { passive: false });

  // ---------- shop ----------
  function openShop(id) { shopId = id; show('shop'); }
  function drawShop() {
    const s = G.shops.list.find((q) => q.id === shopId);
    if (!s) return close();
    items = G.shops.stock(s);
    const v = G.player.vehicle;
    shopEl.innerHTML = `<div class="bg"></div><div class="shop"><header style="background:${KIND[s.kind].color}"><h2>${esc(s.name)}</h2><p>${esc(s.sub)}</p></header><ul>${items.map((it, i) => `<li data-i="${i}" class="${i === sel ? 'sel' : ''} ${it.off ? 'no' : ''}"><kbd>${i + 1}</kbd><div><b>${esc(it.name)}</b><small>${esc(it.off || it.note)}</small></div><span class="p">₹${rupees(it.price)}</span></li>`).join('')}</ul>
      <footer><span>${esc(msg) || (s.kind === 'garage' ? esc(v ? `${vehicleName(v)}, ${Math.round((v.health || 0) / 10)}% sound` : 'No vehicle on the ramp') : `Health ${Math.ceil(G.player.health)} · Armour ${Math.ceil(G.player.armour)}`)}</span><span>Cash <b>₹${rupees(G.player.cash)}</b></span></footer>
      <footer><span><kbd>1–${items.length}</kbd> buy &nbsp; <kbd>Esc</kbd> leave</span></footer></div>`;
  }
  function buy(i) { const it = items[i]; if (!it) return; sel = i; const r = G.shops.buy(shopId, it.id); msg = r.msg; drawShop(); return r; }
  shopEl.addEventListener('click', (e) => { const li = e.target.closest('li'); if (li) buy(+li.dataset.i); });

  // ---------- title ----------
  const strand = (() => { // the lamp string, a long catenary like the bay road
    let d = ''; for (let i = 0; i <= 46; i++) { const t = i / 46, x = t * 1600, y = 640 + Math.sin(t * Math.PI) * 130 - t * 60, r = 3 + 3.5 * Math.sin(t * Math.PI); d += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(r * 3).toFixed(1)}" fill="${C.lamp}" opacity=".16"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#ffd58a"/>`; }
    return `<svg class="strand" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${d}</svg>`;
  })();
  let titleItems = [];
  function openTitle() {
    const has = G.save?.peek?.();
    titleItems = [...(has ? [['continue', 'Continue']] : []), ['new', has ? 'New night' : 'Start the night'], ['keys', 'Controls']];
    show('title'); drawTitle();
  }
  function drawTitle() {
    title.innerHTML = `<div class="sky"></div><div class="rays"></div>${strand}<div class="c"><h1>SoBo <span>Nights</span></h1><p class="tag">One taxi, one café, and the whole of South Bombay, day and night.</p><div class="go">${titleItems.map(([id, n], i) => `<button data-t="${id}" class="${i === sel ? 'sel' : ''}">${n}</button>`).join('')}</div></div><p class="foot">Headphones recommended. Every person, business and radio station here is fictional.</p>`;
  }
  function titleAct(id) {
    G.audio?.unlock?.(); click();
    if (id === 'keys') { show('pause'); tab = 'controls'; sel = NAV.findIndex((q) => q[0] === 'controls'); return drawPause(); }
    close();
    if (id === 'continue') G.save.load();
    api.started = true;
  }
  title.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) titleAct(b.dataset.t); });

  // ---------- keys inside menus ----------
  window.addEventListener('keydown', (e) => {
    if (!open) return;
    const k = e.code, n = open === 'pause' ? NAV.length : open === 'shop' ? items.length : open === 'title' ? titleItems.length : 0;
    const slider = e.target?.dataset?.set;
    if (open === 'map') {
      const d = 60 * dpr() / map.view.zoom, m = { ArrowUp: [0, -d], ArrowDown: [0, d], ArrowLeft: [-d, 0], ArrowRight: [d, 0], KeyW: [0, -d], KeyS: [0, d], KeyA: [-d, 0], KeyD: [d, 0] }[k];
      if (m) { map.view.x += m[0]; map.view.z += m[1]; limit(); drawMap(); }
      if (k === 'Equal' || k === 'NumpadAdd') { map.view.zoom *= 1.2; limit(); drawMap(); }
      if (k === 'Minus' || k === 'NumpadSubtract') { map.view.zoom /= 1.2; limit(); drawMap(); }
      return;
    }
    if (slider && (k === 'ArrowLeft' || k === 'ArrowRight')) return;
    const mv = k === 'ArrowDown' || k === 'KeyS' || (open === 'title' && k === 'ArrowRight') ? 1 : k === 'ArrowUp' || k === 'KeyW' || (open === 'title' && k === 'ArrowLeft') ? -1 : 0;
    if (mv && n) { sel = (sel + mv + n) % n; click(); open === 'pause' ? drawPause() : open === 'shop' ? drawShop() : drawTitle(); e.preventDefault(); }
    if (open === 'pause' && tab === 'missions' && /^Digit[1-9]$/.test(k)) return way(ways[+k.slice(5) - 1]?.id);
    if (k === 'Enter' && e.target?.dataset?.way) return;
    if (k === 'Enter' || k === 'NumpadEnter') { open === 'pause' ? act(NAV[sel][0]) : open === 'shop' ? buy(sel) : titleAct(titleItems[sel][0]); e.preventDefault(); }
    if (open === 'shop' && /^Digit[1-9]$/.test(k)) buy(+k.slice(5) - 1);
  });
  // Esc leaves pointer lock before the page sees the key: treat that as "pause".
  document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && !ourRelease && !open && document.hasFocus() && !G.debugCam) show('pause'); });
  window.addEventListener('resize', () => { if (open === 'map') { size(); limit(); drawMap(); } });

  const api = {
    settings, applySettings, get open() { return open; }, get tab() { return tab; }, show, close, openShop, openTitle, act, buy, drawMap, sceneUrl, started: false, lastLink: null, cv,
    // Called every simulation step, also while paused.
    update() {
      const I = G.input;
      if (I.pressed('pause')) { click(); if (open === 'title') return; open ? close() : show('pause'); if (!open && !api.started && title.dataset.was) api.started = true; } else if (I.pressed('map')) { if (open === 'map') { click(); close(); } else if (!open) { click(); show('map'); } }
    },
  };
  return api;
}

// UI: HUD, minimap, menus, banners. All DOM and canvas-2D inside #ui. Owner: PLAY.
// Contract: ARCHITECTURE.md section 4.3 (G.ui).
import * as THREE from 'three';
import { CSS } from './style.js';
import { createMap } from './map.js';
import { createHud, rupees, vehicleName } from './hud.js';
import { createMenus } from './menus.js';
import { createPointer } from './pointer.js';
import { createTalkList } from './talk.js';
import { createSceneUI, SCENE_CSS } from './scene.js';
import { motion, MOTION_CSS } from './motion.js';

export default function create(G) {
  const root = document.getElementById('ui');
  let warm = null;
  let film, say, pointer, card, cardT = 0, cardE = null, map, hud, menus, ticket, down, fade;
  let visible = true, acc = 1, gpsT = 0, ticketT = 0, ticketOut = false, draws = 0;
  const banners = []; let lastBanner = null;
  const dir = new THREE.Vector3();
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // The heading the map is turned to: the camera's, or the player's under the free camera.
  function mapHeading() {
    if (!G.debugCam) { G.camera.getWorldDirection(dir); if (Math.hypot(dir.x, dir.z) > 0.25) return Math.atan2(dir.x, -dir.z); }
    return G.player.heading;
  }

  function banner(b) { banners.push(b); }
  function showBanner(b) {
    lastBanner = b; hud.dialOff();
    const no = String(1000 + (G.rng.hash(b.title + (G.stats.missionsPassed || 0)) % 9000));
    // At the wheel the ticket is a slip in the corner, not a poster over the road.
    ticket.className = `ticket on ${b.ok ? '' : 'bad'} ${G.player.vehicle ? 'slip' : ''}`; motion.changed();
    ticket.innerHTML = `<div class="paper"><div class="stub">SoBo Nights<br>No. ${no}</div><div class="body"><h1>${esc(b.head)}</h1><h3>${esc(b.title)}</h3>${b.rows?.length ? `<table>${b.rows.map(([a, c]) => `<tr><td>${esc(a)}</td><td>${esc(c)}</td></tr>`).join('')}</table>` : `<p style="font-size:1.3em;margin:0;max-width:15em;font-weight:600">${esc(b.text || '')}</p>`}${b.tip ? `<p class="tip">${esc(b.tip)}</p>` : ''}${b.next ? `<p class="next">${b.next}</p>` : ''}<div class="stamp">${b.stamp}</div></div></div>`;
    ticketT = b.ok ? 7 : 8; ticketOut = false;
  }

  // A job begins: its name, then who wants what and why, then the first thing to do.
  function showCard(e) {
    const obj = G.mission.objective;
    card.innerHTML = `<h1>${esc(e.title)}</h1>${e.why ? `<p>${esc(e.why)}</p>` : ''}${obj ? `<p class="first"><b>First</b> ${esc(obj)}</p>` : ''}`;
    card.className = 'start on'; cardT = 7.5; motion.changed();
  }
  const cardOff = () => { if (cardT > 0 || cardE) { cardT = 0; cardE = null; card.className = 'start'; } };

  // Metres from the player to a vehicle's hull, so a long boat or bus can be boarded anywhere along it.
  function reach(v) {
    const p = G.player.pos, dx = p.x - v.pos.x, dz = p.z - v.pos.z, c = Math.cos(v.heading), s = Math.sin(v.heading);
    return Math.hypot(Math.max(0, Math.abs(dx * c + dz * s) - (v.hx || 0.9)), Math.max(0, Math.abs(dx * s - dz * c) - (v.hz || 2)));
  }
  function prompt() {
    const p = G.player;
    if (menus.open || !['foot', 'driving', 'train'].includes(p.mode) || G.combat?.down?.kind) return null;
    const m = G.missions?.prompt;
    const own = G.playerSys?.prompt; // sitting, boarding and leaving a train: PEOPLE's
    if (m?.key && m.action) return m;
    if (own?.text) return { key: own.key || 'E', text: G.missions?.trains?.label(own.text) || own.text };
    if (m?.key) return m;
    if (G.talk?.active || G.scenes?.view?.talk) return null;
    if (G.talk?.prompt) return G.talk.prompt;
    if (p.mode === 'foot' && !p.inCover && !p.aiming && G.vehicleSys?.nearest) {
      let v = null;
      try { v = G.vehicleSys.nearest(p.pos.x, p.pos.z, 14, (q) => !q.destroyed && Math.abs(q.speed || 0) < 6 && reach(q) < (q.spec?.water ? 5 : 1.9)); } catch { v = null; }
      if (v) return { key: 'F', text: `${v.driver ? 'Take' : 'Enter'} ${vehicleName(v).toLowerCase()}` };
    }
    return null;
  }

  return {
    name: 'ui',
    async init() {
      const st = document.createElement('style'); st.textContent = CSS + SCENE_CSS + MOTION_CSS; motion.posed = !!G.params.manual; root.classList.toggle('posed', motion.posed); document.head.appendChild(st);
      map = createMap(G); map.build();
      hud = createHud(G, root, map); hud.prompt = prompt; hud.camHeading = mapHeading;
      ticket = document.createElement('div'); ticket.className = 'ticket'; ticket.style.pointerEvents = 'none'; root.appendChild(ticket);
      card = document.createElement('div'); card.className = 'start'; root.appendChild(card);
      pointer = createPointer(G, hud.el, hud); say = createTalkList(G, hud.aside); film = createSceneUI(G, root, hud.aside); hud.sayEl = say.el; hud.askEl = film.chat; hud.posters = [ticket, card];
      down = document.createElement('div'); down.className = 'down'; root.appendChild(down);
      fade = document.createElement('div'); fade.className = 'fade'; root.appendChild(fade);
      menus = createMenus(G, root, map, hud);

      G.ui = {
        toast: (t, k) => hud.toast(t, k),
        objective: (t) => { if (t && !G.mission.id) G.mission.objective = t; },
        subtitle: (who, t, d) => (t === undefined ? hud.say('', who) : hud.say(who, t, d)),
        clearSubtitles: () => hud.clearSubs(),
        count: (t) => hud.count(t), dial: (full) => hud.dial(!!full || hud.dialOpen), hud,
        setHudVisible(on) { visible = !!on; hud.el.classList.toggle('off', !on); ticket.style.visibility = card.style.visibility = down.style.visibility = on ? '' : 'hidden'; if (!on) menus.open === 'title' && menus.close(); },
        get hudVisible() { return visible; },
        openShop: menus.openShop, openMap: () => menus.show('map'), openPause: () => menus.show('pause'), close: menus.close, menus, map, setWaypoint: map.setWaypoint,
        get menu() { return menus.open; }, settings: menus.settings, banner,
      };

      // Radio keys: , and . tune down and up, N opens the whole band, 0 is off.
      window.addEventListener('keydown', (e) => {
        const R = G.audio?.radio; if (!R || menus.open || e.repeat || !G.player.vehicle) return;
        if (e.code === 'Comma') R.prev(); else if (e.code === 'Period') R.next(); else if (e.code === 'Digit0') R.off();
        else if (e.code === 'KeyN') hud.dialOpen ? hud.dialOff() : hud.dial(true);
      });
      const ev = G.events;
      ev.on('vehicle:fire', ({ vehicle }) => { if (vehicle === G.player.vehicle) hud.toast('The engine is on fire. Get out!', 'bad'); });
      ev.on('cash:changed', ({ delta }) => hud.cashChanged(delta));
      ev.on('weapon:fired', ({ by }) => { if (by === 'player') hud.firedAt = G.time.t; });
      ev.on('mission:passed', (e) => banner({ ok: true, head: e.side ? 'Paid out' : 'Job done', title: e.title, stamp: 'PAID', rows: [...(e.note ? [['Result', e.note]] : []), [e.side ? 'Prize' : 'Fee', `₹${rupees(e.reward)}`], ...(e.bonus ? [['Bonus', `₹${rupees(e.bonus)}`]] : [])] }));
      // A new job on the board: the last one's ticket is put away.
      ev.on('mission:started', (e) => { if (map.gps.waypoint) map.setWaypoint(null); gpsT = 0; cardE = e; banners.length = 0; if (ticketT > 0) { ticketT = 0; ticket.classList.remove('on'); } });
      ev.on('mission:failed', (e) => banner({ ok: false, head: 'Job blown', title: e.title, text: e.reason, tip: e.tip, next: e.retry ? '<kbd>E</kbd> Try again' : '', stamp: 'VOID' }));
      for (const q of ['mission:passed', 'mission:failed']) ev.on(q, cardOff);

      // The title screen is for people: anything automated or posed goes straight in.
      const P = G.params;
      if (P.manual || P.cam || !P.hud || P.mute || P.mission) menus.started = true;
      else menus.openTitle();
      menus.applySettings();
      // The browser builds a shader for each kind of overlay (masks, glows, a greyed-out picture) the first time it is
      // shown: the first hit taken froze the game for most of a second. Each is shown once over the loading screen, too faint to see.
      warm = document.createElement('div'); warm.style.cssText = 'position:fixed;inset:0;z-index:11;pointer-events:none;overflow:hidden';
      warm.innerHTML = '<div class="hurt"></div><div class="hurt steel"></div><div class="from" style="transform:rotate(.4rad)"></div><div class="hm"></div><div class="fade"></div><div style="position:absolute;inset:0"><div class="down on" style="animation:none"><div class="wash" style="animation:none"></div></div></div><div class="ticket on" style="display:block;animation:none">.</div>';
      for (const e of warm.children) e.style.opacity = '.01'; document.body.append(warm);
    },
    update(dt) {
      menus.update();
      say.update(visible && !menus.open);
      if (G.time.paused) return;
      film.update(); if (film.on) return; // tickets, notices and queued lines wait for the scene to end
      hud.hold = cardT > 0 || !!cardE || ticketT > 0;
      hud.update(dt);
      // Read long enough, and something else is waiting: the poster comes down early.
      if (cardT > 0 && cardT < 4 && hud.waiting) cardT = dt; if (ticketT > 0.4 && ticketT < 3 && hud.waiting) ticketT = 0.4;
      if (cardE) { const e = cardE; cardE = null; showCard(e); }
      if (cardT > 0 && (cardT -= dt) <= 0) card.className = 'start';
      if (!ticketT && banners.length && !G.combat?.down?.kind) showBanner(banners.shift());
      if (ticketT > 0) {
        ticketT -= dt;
        if (ticketT < 0.4 && !ticketOut) { ticketOut = true; ticket.classList.add('out'); }
        if (ticketT <= 0) { ticketT = 0; ticket.classList.remove('on'); }
      }
      if ((gpsT -= dt) <= 0) { gpsT = 0.8; map.updateGps(); }
    },
    frame(alpha, frameDt) {
      if (warm) { warm.remove(); warm = null; }
      const D = G.combat?.down;
      const kind = D?.kind && !D.respawned ? D.kind : null;
      if (down.dataset.k !== String(kind)) {
        down.dataset.k = String(kind); if (kind) down.className = `down on ${kind}`; else down.classList.remove('on'); hud.el.classList.toggle('hush', !!kind);
        if (kind) down.innerHTML = `<div class="wash"></div><div class="flash"></div><div class="txt sh"><h1>${kind === 'busted' ? 'Nabbed' : 'Out cold'}</h1><p>${kind === 'busted' ? 'The constable has your name, your weapons and your snacks.' : 'Somebody has called an ambulance. It is stuck in traffic.'}</p></div>`;
      }
      const f = (D?.kind ? D.fade : 0).toFixed(2);
      if (fade.dataset.o !== f) { fade.style.transition = +f < +(fade.dataset.o || 0) - 0.15 ? 'opacity var(--slow)' : 'none'; fade.dataset.o = f; fade.style.opacity = f; } // follows the event; one cut short still lifts in a third of a second
      menus.frame();
      if (!visible || menus.open || film.on) return;
      hud.fast(frameDt); pointer.frame(); G.barks?.frame();
      acc += frameDt;
      if (acc >= 1 / 15 || G.params.manual) { hud.draw(Math.min(acc, 0.5), mapHeading()); acc = acc >= 2 / 15 ? 0 : acc % (1 / 15); draws++; }
      hud.mini(Math.min(frameDt, 0.5), mapHeading()); // with the view, and only when the picture would differ
    },
    telemetry() {
      return {
        film: !!film?.on, panel: !!hud?.panel, hints: hud?.hints.up, pointer: pointer ? { ...pointer.state } : null, start: cardT > 0 ? card.textContent : null, line: G.mission.objective || G.missions?.guide?.view.text || '', card: hud?.card, place: hud?.place, dial: hud?.dialUp ? (hud.dialOpen ? 'full' : 'near') : null, slip: ticket?.classList.contains('slip') && ticketT > 0, visible, menu: menus?.open || null, tab: menus?.tab, draws, objective: G.mission.objective, subtitle: hud?.subtitle ? `${hud.subtitle.who}: ${hud.subtitle.line}` : null, toasts: hud?.toasts.filter((t) => t.up).map((t) => t.msg), district: hud?.callout.district, road: hud?.callout.road,
        gps: map?.gps.target ? { x: Math.round(map.gps.target.x), z: Math.round(map.gps.target.z), dist: Math.round(map.gps.dist), points: map.gps.pts?.length || 0 } : null, banner: lastBanner ? { head: lastBanner.head, title: lastBanner.title } : null, prompt: hud ? prompt()?.text || null : null,
      };
    },
  };
}

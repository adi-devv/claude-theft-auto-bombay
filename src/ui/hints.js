// First-time key hints. A hint shows when its moment comes, at most three times, and never
// again once the player has done it. The tally lives in G.stats, so the save remembers it.
// Nothing here takes input: it only watches. Owner: PLAY.
import { motion } from './motion.js';

const DONE = 9, SHOWS = 3, STAY = 11, REST = 30;

export function createHints(G, el) {
  const P = G.player, down = (a) => G.input.down(a);
  const foot = () => P.mode === 'foot', drive = () => P.mode === 'driving' && !!P.vehicle;
  const gun = () => P.weapon !== 'fist', armed = () => ['pistol', 'shotgun', 'rifle'].some((w) => P.weapons[w]?.owned);
  const fight = () => (G.missions?.run?.c.data.crew?.alive.length || 0) > 0;
  const nearJobCar = () => foot() && G.markers.some((m) => m.of?.spec && !m.moving && Math.hypot(m.x - P.pos.x, m.z - P.pos.z) < 14);
  let played = 0;
  const keys = new Set(), menus = new Set();
  window.addEventListener('keydown', (e) => keys.add(e.code));
  G.events.on('game:paused', () => menus.add(G.ui?.menu));
  const LIST = [
    { id: 'walk', keys: ['W', 'A', 'S', 'D'], text: 'Walk', when: foot, did: () => foot() && (down('forward') || down('back') || down('left') || down('right')) },
    { id: 'run', keys: ['Shift'], text: 'Hold to run', when: foot, did: () => foot() && down('sprint') },
    { id: 'look', keys: ['Mouse'], text: 'Look around', when: foot, did: () => Math.abs(G.input.look?.dx || 0) > 2 },
    { id: 'enter', keys: ['F'], text: 'Get in, once beside the vehicle', when: nearJobCar, did: drive },
    { id: 'gas', keys: ['W'], text: 'Drive', when: drive, did: () => drive() && down('forward') },
    { id: 'steer', keys: ['A', 'D'], text: 'Steer', when: drive, did: () => drive() && (down('left') || down('right')) },
    { id: 'brake', keys: ['S'], text: 'Brake, then reverse', when: drive, did: () => drive() && down('back') },
    { id: 'hand', keys: ['Space'], text: 'Handbrake', when: drive, did: () => drive() && down('handbrake') },
    { id: 'horn', keys: ['H'], text: 'Horn', when: drive, did: () => drive() && down('horn') },
    { id: 'leave', keys: ['F'], text: 'Get out', when: drive, did: () => drive() && down('enterExit') },
    { id: 'radio', keys: [',', '.'], text: 'Change radio station', when: drive, did: () => drive() && (keys.has('Comma') || keys.has('Period') || keys.has('KeyN') || down('radio')) },
    { id: 'draw', keys: ['2', '3', '4'], text: 'Draw a gun', when: () => foot() && armed() && !gun(), did: gun },
    { id: 'aim', keys: ['Right mouse'], text: 'Aim', when: () => foot() && gun(), did: () => foot() && gun() && down('aim') },
    { id: 'fire', keys: ['Left mouse'], text: 'Fire', when: () => foot() && gun(), did: () => gun() && down('fire') },
    { id: 'reload', keys: ['R'], text: 'Reload', when: () => foot() && gun(), did: () => foot() && gun() && down('reload') },
    { id: 'cover', keys: ['Q'], text: 'Take cover by a wall or car', when: () => foot() && (gun() || fight()), did: () => foot() && down('cover') },
    { id: 'map', keys: ['M'], text: 'City map', when: () => played > 25, did: () => menus.has('map') },
    { id: 'pause', keys: ['Esc'], text: 'Pause, missions, controls', when: () => played > 25, did: () => menus.has('pause') },
    { id: 'camera', keys: ['C'], text: 'Change view: first person, far, close', when: () => played > 40, did: () => down('camera') },
  ];
  const rows = () => (G.mission.id ? ((G.mission.state?.bars?.length || 0) > 1 ? 2 : 3) : 4); // the column must stop short of the place name
  const rest = new Map(), up = []; // up: { h, t, out }
  const key = (h) => `hint_${h.id}`, tally = (h) => G.stats[key(h)] || 0;
  let drawn = '';

  function draw() {
    const s = up.map((u) => u.h.id + (u.out ? '!' : '')).join();
    if (s === drawn) return;
    drawn = s; motion.changed();
    // Each hint keeps its own element, so the others stand still when one comes or goes.
    for (const u of up) {
      if (!u.el) { u.el = document.createElement('div'); u.el.innerHTML = `${u.h.keys.map((k) => `<kbd>${k}</kbd>`).join('')}<span>${u.h.text}</span>`; el.appendChild(u.el); }
      u.el.classList.toggle('ok', u.out);
    }
  }
  return {
    get up() { return up.filter((u) => !u.out).map((u) => u.h.id); },
    update(dt) {
      if (foot() || drive()) played += dt;
      const quiet = !!G.combat?.down?.kind || !G.mission.id; // keys are taught on the job
      for (const h of LIST) {
        if (tally(h) >= DONE || !h.did()) continue;
        G.stats[key(h)] = DONE;
        const u = up.find((q) => q.h === h); if (u) { u.out = true; u.t = 0.7; }
      }
      keys.clear(); menus.clear();
      for (let i = up.length - 1; i >= 0; i--) {
        const u = up[i];
        if ((u.t -= dt) <= 0 || quiet || (!u.out && !u.h.when())) { up.splice(i, 1); rest.set(u.h.id, REST); u.el?.remove(); }
        else if (u.t < 0.2) u.el?.classList.add('bye');
      }
      for (const [k, t] of rest) { if (t > dt) rest.set(k, t - dt); else rest.delete(k); }
      if (!quiet) for (const h of LIST) {
        if (up.length >= rows()) break;
        if (tally(h) >= SHOWS || rest.has(h.id) || up.some((u) => u.h === h) || !h.when()) continue;
        G.stats[key(h)] = tally(h) + 1; up.push({ h, t: STAY, out: false });
      }
      draw();
    },
  };
}

// What the Malabar Hill missions need beside the story: places on the estates, doors into the
// private rooms, a roof to stand on, a dog, a canopy, fireworks, and stage kinds of their own.
// Nothing here costs anything while no mission of that chapter runs. Owner: PLAY.
import * as THREE from 'three';

const ROOMS = ['study', 'kadamba_in', 'aasmaan_in'], RAD = Math.PI / 180, TAU = Math.PI * 2;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// A place on an estate in the compound's own frame: x to the right, z from the gate (−hz) to the
// back wall (+hz); `face` 0 looks out of the gate. Without the estate: the foot of the hill.
export function estate(G, id) {
  const list = G.world.map?.ESTATES || G.world.estates || [], e = list.find((q) => q.id === id) || list[0] || { id, name: id, x: -950, z: -1003, heading: 0, hx: 25, hz: 25, gx: -17, front: 0 };
  const h = e.heading * RAD, C = Math.cos(h), S = Math.sin(h);
  return { ...e, h, at: (x, z, face = 0) => ({ x: e.x + x * C - z * S, z: e.z + x * S + z * C, heading: wrap(h + face) }) };
}

// ---------- shapes: one body of coloured boxes, in the paint the hand weapons use ----------
const paint = () => (paint.m ||= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.35 }));
function shape(list) {
  const P = [], N = [], C = [], c = new THREE.Color(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (const [x, y, z, w, h, d, col, rx = 0, rz = 0] of list) {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); g.applyMatrix4(m.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(rx, 0, rz)), new THREE.Vector3(1, 1, 1)));
    P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); c.set(col); for (let i = 0; i < g.attributes.position.count; i++) C.push(c.r, c.g, c.b);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  const o = new THREE.Mesh(g, paint()); o.castShadow = true; return o;
}

export function chapterKit(G, kit, Do) {
  const P = G.player, things = new Set(), up = { pad: null, door: null }; let hooked = false;
  const toy = (o) => { things.add(o); G.scene.add(o); return o; };
  const bin = (o) => { if (!o) return; things.delete(o); G.scene.remove(o); o.traverse?.((q) => q.geometry?.dispose?.()); };
  // Whatever the chapter changed is put back when a job ends, however it ends.
  function tidy() {
    for (const o of [...things]) bin(o);
    const high = up.pad && Math.abs(P.pos.y - up.pad.y) < 30; up.pad = null;
    if (P.mode === 'cutscene' && !G.scenes?.active) P.mode = 'foot';
    const I = G.world.interiors, room = I?.inside; if (I) for (let i = I.list.length - 1; i >= 0; i--) if (I.list[i].private) I.list.splice(i, 1);
    if (room && ROOMS.includes(room.id) && up.door && P.health > 0) G.playerSys?.teleport?.(up.door.x, up.door.z, up.door.heading); // these rooms have no door of their own
    if (high && P.health > 0) { const g = estate(G, 'aasmaan').at(-14, -42); G.playerSys?.teleport?.(g.x, g.z, g.heading); }
  }
  function hook() {
    if (hooked) return; hooked = true;
    const W = G.world, base = W.groundY; W.groundY = (x, z, y) => (up.pad && (x - up.pad.x) ** 2 + (z - up.pad.z) ** 2 < 112 ? up.pad.y : base(x, z, y));
    for (const e of ['mission:failed', 'mission:passed']) G.events.on(e, tidy);
  }

  // The helipad: eight houses, eight garden floors and the crown above the street (hill.js).
  function pad() { const p = estate(G, 'aasmaan').at(4, 9); return { ...p, y: (G.world.map.hillY?.(p.x, p.z) || 0) + 0.13 + 178.8 }; }
  const roof = (on) => { hook(); up.pad = on ? pad() : null; return up.pad; };
  const keepOn = () => { const q = up.pad; if (!q) return; const dx = P.pos.x - q.x, dz = P.pos.z - q.z, d = Math.hypot(dx, dz); if (d > 9.4) { P.pos.x = q.x + (dx / d) * 9.4; P.pos.z = q.z + (dz / d) * 9.4; } };

  // ---------- private rooms ----------
  const spot = (x, z, heading = 0) => { const b = G.world.interiors?.inside?.bounds; return { x: (b ? (b.minX + b.maxX) / 2 : 0) + x, z, heading }; };
  const text = (st, c) => (typeof st.goal === 'function' ? st.goal(c) : st.goal);
  // A stage inside a room: goes in first if the player is not there yet (a checkpoint, a door).
  const indoors = (id, st) => ({
    ...st,
    enter(c) { hook(); c.data.in = G.world.interiors?.inside?.id === id; if (c.data.in) { st.enter?.(c); return; } c.objectiveText('Go in'); c.mark(P.pos.clone(), { route: false, blip: false, beam: false }); },
    step(c, dt) {
      if (c.data.in) return st.step(c, dt);
      const I = G.world.interiors; if (!I) return { fail: 'The door would not open' };
      if (I.inside?.id === id && c.t > 0.8) {
        const i = I.list.findIndex((q) => q.private); if (i >= 0) I.list.splice(i, 1);
        I.inside.door.x = -1e6; c.data.in = true; c.unmark(); c.objective = ''; st.enter?.(c); if (!c.objective) c.objectiveText(text(st, c)); return;
      }
      if (I.inside || I.list.some((q) => q.private)) { if (c.t > 6) return { fail: 'The door would not open' }; return; }
      if (P.vehicle) G.playerSys?.exitVehicle?.(true); if (P.wanted) c.wanted(0);
      G.ui?.clearSubtitles?.(); up.door = { x: P.pos.x, z: P.pos.z, heading: P.heading }; I.list.push({ id, name: '', private: true, door: { x: 1e6, z: 1e6, heading: 0 } }); I.enter(id);
    },
  });
  const go = (p) => { G.ui?.clearSubtitles?.(); if (P.vehicle) G.playerSys?.exitVehicle?.(true); G.playerSys?.teleport?.(p.x, p.z, p.heading || 0); };

  // A stage that only happens if something was decided earlier.
  const when = (ok, st) => ({ ...st, timer: undefined, get kind() { const c = G.missions?.run?.c; return c && !ok(c) ? 'skipped' : st.kind; },
    enter(c) { c.data.off = !ok(c); if (c.data.off) { c.kinds[c.kinds.length - 1] = 'skipped'; c.objectiveText('…'); return; } if (st.timer) c.timer = typeof st.timer === 'function' ? st.timer(c) : st.timer; st.enter?.(c); },
    step: (c, dt) => (c.data.off ? true : st.step(c, dt)) });

  // Somebody of the cast to walk up to and talk with.
  const meet = (o) => { const key = `_${o.who}`, st = Do.talk({ ...o, keep: key }); return { ...st, enter(c) { if (!c.alive(c.data[key])) c.data[key] = c.person('mission', o.at(c), { name: o.who }); st.enter(c); } }; };
  // A voice in the ear: the player only has to listen, and perhaps to answer.
  const call = (o) => ({ ...o, kind: 'listen', enter(c) { o.enter?.(c); c.talk({ who: o.who, lines: typeof o.lines === 'function' ? o.lines(c) : o.lines, choice: o.choice }, o.key, o.then); }, step: (c) => !c.talking });

  const sfx = (id, gain = 0.6, at) => G.audio?.play?.(id, at ? { ...at, gain } : { gain });
  const COLS = [0xff5a3c, 0xffd04a, 0x58e07a, 0x5ab4ff, 0xff6fc8, 0xffffff];
  // One shell bursting over a place.
  function rocket(p, n) {
    const r = Math.random, x = p.x + (r() - 0.5) * 46, z = p.z + (r() - 0.5) * 46, y = (G.world.groundY(p.x, p.z) || 0) + 30 + r() * 16, E = G.render?.particles;
    const c = new THREE.Color(COLS[n % COLS.length]).multiplyScalar(9), color = [c.r, c.g, c.b];
    E?.emit?.('embers', x, y, z, { count: 60, speed: 3.2, size: 7, life: 1.3, color, up: 0 }); E?.emit?.('sparks', x, y, z, { count: 26, speed: 2.2, size: 8, life: 2.4, color, up: 0 }); E?.emit?.('flashball', x, y, z, { size: 7, life: 1.4 });
    sfx('explosion', 0.18, { x, y, z });
  }

  // ---------- stages ----------
  const near = (c, p, r) => (c.auto.here = c.at(p, r) && P.mode === 'foot');
  const out = (t) => (P.vehicle ? 'Get out of the vehicle (F)' : t);
  const kind = (o, k, enter, step) => ({ ...o, kind: k, enter(c) { c.data.k = {}; enter(c, c.data.k); o.enter?.(c); }, step(c, dt) { const bad = o.check?.(c, dt); if (bad) return { fail: bad }; const r = step(c, dt, c.data.k); if (r === true) o.leave?.(c); return r; } });

  // Stand close enough to hear people, not so close that they stop talking.
  const overhear = (o) => kind(o, 'overhear',
    (c, k) => {
      k.n = 0; k.t = 0; k.hush = 0; k.set = o.groups(c);
      k.set.forEach((g, i) => { for (const s of [-1, 1]) c.person('mission', { x: g.x + s * 0.6, z: g.z, heading: (s * Math.PI) / -2 }, {}); g.m = c.mark(g, { radius: 3.4, label: g.name, glyph: 'person', route: !i }); });
    },
    (c, dt, k) => {
      const g = k.set[k.n], d = c.dist(g), full = g.lines.length * 2.6, here = d < 5 && d > 1.9 && P.mode === 'foot'; k.hush = d <= 1.9 ? 1.5 : Math.max(0, k.hush - dt);
      if (k.hush > 0) k.t = Math.max(0, k.t - dt * 0.5); else if (here) { const i = Math.floor(k.t / 2.6); if ((g.said ?? -1) < i && g.lines[i]) { g.said = i; c.banter([g.lines[i]]); } k.t += dt; }
      c.bar('ear', k.hush > 0 ? 'They have gone quiet' : 'Overheard', k.t / full, k.hush > 0 ? 'hibiscus' : 'leaf', `${k.n} of ${k.set.length}`);
      c.objectiveText(out(k.hush > 0 ? 'Too close. Step back and admire the flowers' : here ? 'Stand still and listen' : `Drift near ${g.name}, but not too near`));
      if (k.t < full) return;
      sfx('checkpoint'); c.unmark(g.m); k.n++; k.t = 0; if (k.n >= k.set.length) return true; k.set[k.n].m.route = true;
    });

  // Frame a thing in the viewfinder and hold E: several from one spot.
  const snap = (o) => kind(o, 'snap',
    (c, k) => { k.p = o.at(c); k.list = o.shots(c); k.n = 0; k.t = 0; c.mark(k.p, { radius: 2, label: 'A good view' }); },
    (c, dt, k) => {
      const s = k.list[k.n], here = near(c, k.p, 3), e = G.camera.matrixWorld.elements, off = wrap(Math.atan2(s.x - P.pos.x, -(s.z - P.pos.z)) - Math.atan2(-e[8], e[10])), on = here && Math.abs(off) < 0.12;
      c.auto.look = here ? s : null; k.t = on && G.input.down('interact') ? k.t + dt : Math.max(0, k.t - dt * 2);
      c.bar('aim', `Lens: ${s.name}`, 1 - Math.abs(off) / Math.PI, on ? 'leaf' : 'lamp', on ? 'in frame' : `${Math.round(Math.abs(off) / RAD)}° ${off > 0 ? 'right' : 'left'}`); c.bar('hold', 'Hold steady', k.t / 1.2, 'sea', `${k.n} of ${k.list.length}`);
      c.objectiveText(out(!here ? o.goal : on ? 'Hold E to take the picture' : `Look at ${s.name} with the mouse`));
      if (k.t < 1.2) return; k.t = 0; k.n++; sfx('tick', 0.7); if (s.line) c.banter([s.line]); return k.n >= k.list.length;
    });

  // A guard dog: loud if rushed, a friend for ever after three helpings.
  function dogAt(p) {
    const B = '#8a5a2c', D = '#5d3a1b', g = toy(new THREE.Group()), leg = (x, z) => { const o = shape([[0, -0.2, 0, 0.1, 0.42, 0.11, B], [0, -0.4, -0.03, 0.11, 0.07, 0.16, D]]); o.position.set(x, 0.43, z); g.add(o); return o; };
    g.add(shape([[0, 0.55, 0.02, 0.3, 0.32, 0.72, B], [0, 0.6, -0.3, 0.33, 0.36, 0.26, B], [0, 0.42, 0.05, 0.24, 0.1, 0.55, '#c79a62'], [0, 0.78, -0.45, 0.17, 0.32, 0.2, B, -0.5], [0, 0.72, 0.45, 0.06, 0.06, 0.34, D, -0.7], [0, 0.7, -0.43, 0.24, 0.05, 0.22, '#b3261e', -0.5]]));
    const head = shape([[0, 0.02, -0.04, 0.23, 0.22, 0.24, B], [0, -0.03, -0.22, 0.13, 0.12, 0.2, '#c79a62'], [0, 0.02, -0.32, 0.06, 0.05, 0.04, '#15100c'], [-0.13, 0.05, 0, 0.04, 0.2, 0.12, D, 0, -0.35], [0.13, 0.05, 0, 0.04, 0.2, 0.12, D, 0, 0.35], [-0.065, 0.07, -0.165, 0.035, 0.035, 0.02, '#120d09'], [0.065, 0.07, -0.165, 0.035, 0.035, 0.02, '#120d09']]);
    head.position.set(0, 0.98, -0.56); g.add(head); const legs = [leg(-0.1, -0.28), leg(0.1, -0.28), leg(-0.1, 0.3), leg(0.1, 0.3)], d = { g, x: p.x, z: p.z, h: p.heading || 0, run: 0, eat: 0, to: null };
    d.update = (dt, speed = 2.4) => {
      const t = d.to, l = t ? Math.hypot(t.x - d.x, t.z - d.z) : 0; let v = 0;
      if (l > 0.35) { v = Math.min(speed, l * 3); d.h += clamp(wrap(Math.atan2(t.x - d.x, -(t.z - d.z)) - d.h), -5 * dt, 5 * dt); d.x += ((t.x - d.x) / l) * v * dt; d.z += ((t.z - d.z) / l) * v * dt; }
      d.run += v * dt * 5; legs.forEach((o, i) => { o.rotation.x = Math.sin(d.run + (i % 3 ? Math.PI : 0)) * Math.min(0.7, v * 0.22); });
      head.rotation.x = d.eat > 0 ? -0.9 + Math.sin(G.time.t * 14) * 0.12 : 0; head.position.y = d.eat > 0 ? 0.52 : 0.98; g.position.set(d.x, G.world.groundY(d.x, d.z) || 0, d.z); g.rotation.y = -d.h;
    };
    d.update(0); return d;
  }
  const dog = (o) => kind(o, 'dog',
    (c, k) => { const p = o.at(c), d = (k.d = c.data.dog = dogAt(p)); k.n = o.start?.(c) || 0; k.mad = 0; k.cool = 0; k.m = c.mark({ x: d.x, z: d.z }, { kind: 'target', label: o.name, route: true, radius: 1, beam: false }); },
    (c, dt, k) => {
      const d = k.d, r = Math.hypot(d.x - P.pos.x, d.z - P.pos.z), quick = P.speed > 4, eating = d.eat > 0; d.eat = Math.max(0, d.eat - dt); k.cool -= dt;
      k.mad = clamp(k.mad + (eating ? -0.4 : r < 3.2 ? 0.7 : r < 9 && quick ? 0.55 : r < 9 ? 0.05 : -0.2) * dt, 0, 1);
      if (!eating) d.h += clamp(wrap(Math.atan2(P.pos.x - d.x, -(P.pos.z - d.z)) - d.h), -3 * dt, 3 * dt);
      d.update(dt); k.m.x = d.x; k.m.z = d.z; const ok = r < 7.5 && !eating && k.cool <= 0 && P.mode === 'foot'; c.auto.ok = ok; c.auto.here = r < 8;
      c.bar('growl', eating ? `${o.name} is eating` : 'Growl', k.mad, k.mad > 0.5 ? 'hibiscus' : 'lamp'); c.bar('fed', 'Friendship', k.n / 3, 'leaf', `${k.n} of 3`);
      c.objectiveText(out(eating ? 'Good. Let him eat' : ok ? 'Press E to throw some kheema' : `Walk, do not run, towards ${o.name}`));
      if (k.mad >= 1) { sfx('dog', 1, { x: d.x, z: d.z, y: 1 }); return { fail: `${o.name} barked and woke the whole house` }; }
      if (k.n >= 3 && !eating) return true;
      if (ok && G.input.pressed('interact')) { k.n++; k.cool = 0.4; d.eat = 2.2; d.to = { x: d.x + (P.pos.x - d.x) * 0.2, z: d.z + (P.pos.z - d.z) * 0.2 }; sfx('checkpoint'); o.fed?.(c, k.n); }
    });

  // Spots of a camera's sight sweep the floor of a corridor: cross while they look at the wall.
  const cameras = (o) => kind(o, 'cameras',
    (c, k) => { k.p = o.to(c); k.sus = 0; k.men = o.spots(c).map((s, i) => ({ ...s, i, m: c.mark({ x: s.x, z: s.z }, { kind: 'target', label: 'Camera', beam: false, route: false, blip: false, radius: 1.5 }) })); c.mark(k.p, { radius: 1.6, label: o.label }); },
    (c, dt, k) => {
      let seen = false, wait = false; const p = P.pos;
      for (const s of k.men) {
        const w = (t) => Math.sin((t * TAU) / s.period + s.i * 1.7) * 3.6, x = s.x + w(c.t); s.m.x = x; if (Math.hypot(p.x - x, p.z - s.z) < 1.75) seen = true;
        const ahead = p.z - s.z; // the way on is towards −z
        if (ahead > 1.6 && ahead < 3.8) for (let q = 0; q <= 1.4; q += 0.1) if (Math.abs(s.x + w(c.t + q) - p.x) < 1.95 && Math.abs(ahead - q * 4.5) < 2) wait = true;
      }
      k.sus = clamp(k.sus + (seen ? dt / 0.9 : -dt / 5), 0, 1); c.auto.go = !wait;
      c.bar('sus', seen ? 'The camera has you' : 'The desk downstairs', k.sus, k.sus > 0.5 ? 'hibiscus' : 'lamp', seen ? 'watching' : 'dozing'); c.objectiveText(seen ? 'Get off the camera’s spot on the floor' : o.goal);
      if (k.sus >= 1) return { fail: 'A camera caught you and the lift was locked' }; return near(c, k.p, 2);
    });

  // Watchmen on their rounds: go from one dark place to the next while they walk away. In a dark
  // place nobody sees you. Each guard's walk is a fixed there-and-back, so the wait can be learned.
  const beat = (m, t) => { // where a guard is, and which way he looks, `t` seconds in
    const [a, b] = m.pts, L = Math.hypot(b.x - a.x, b.z - a.z), T = L / m.speed + 1.6, u = (((t + (m.from || 0)) % (2 * T)) + 2 * T) % (2 * T), back = u > T, w = Math.min(1, ((back ? u - T : u) * m.speed) / L), p = back ? b : a, q = back ? a : b;
    return { x: p.x + (q.x - p.x) * w, z: p.z + (q.z - p.z) * w, h: Math.atan2(q.x - p.x, -(q.z - p.z)) };
  };
  const sees = (g, h, p) => { const dx = p.x - g.x, dz = p.z - g.z, d = Math.hypot(dx, dz); return d < 10 && Math.abs(wrap(Math.atan2(dx, -dz) - h)) < 0.65 ? 1.15 - d / 14 : 0; };
  const prowl = (o) => kind(o, 'prowl',
    (c, k) => {
      k.stops = o.stops(c); k.n = 0; k.t = 0; k.sus = 0; k.last = { x: P.pos.x, z: P.pos.z }; k.men = o.men(c);
      for (const m of k.men) { const s = beat(m, 0); m.q = c.person('mission', { x: s.x, z: s.z, heading: s.h }, {}); m.m = c.mark({ x: s.x, z: s.z }, { kind: 'target', label: 'Watchman', beam: false, route: false, glyph: 'person', radius: 0.8 }); }
      k.m = c.mark(k.stops[0], { radius: 1.6, label: k.stops[0].name });
    },
    (c, dt, k) => {
      const s = k.stops[k.n], dark = (p) => [k.last, ...k.stops.slice(0, k.n + 1)].some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 1.9), hid = dark(P.pos); let seen = 0;
      for (const m of k.men) {
        const to = beat(m, c.t + 0.5); if (m.q && !c.alive(m.q)) return { fail: 'You hurt a watchman and the whole house heard' };
        c.walkPed(m.q, to, m.speed); const at = m.q?.pos || to; m.m.x = at.x; m.m.z = at.z; if (!hid) seen = Math.max(seen, sees(at, to.h, P.pos));
      }
      k.sus = clamp(k.sus + (seen ? (seen * dt) / 1.7 : -dt / 5), 0, 1);
      const L = Math.hypot(s.x - P.pos.x, s.z - P.pos.z); let bad = 0; for (let q = 0; q < L / 4; q += 0.25) { const u = (q * 4) / Math.max(0.1, L), p = { x: P.pos.x + (s.x - P.pos.x) * u, z: P.pos.z + (s.z - P.pos.z) * u }; if (!dark(p)) for (const m of k.men) { const b = beat(m, c.t + q); bad += sees(b, b.h, p) * 0.25; } }
      c.auto.go = !hid || bad < 0.45; const here = near(c, s, 1.9), hold = s.hold && here;
      c.bar('sus', seen ? 'A torch is on you' : hid ? 'In the dark' : 'Suspicion', k.sus, k.sus > 0.5 ? 'hibiscus' : 'lamp', `${k.n} of ${k.stops.length}`);
      if (s.hold) c.bar('job', s.bar, k.t / s.hold, 'sea'); else c.nobar('job');
      c.objectiveText(out(seen ? 'Get into a dark place before the meter fills' : hold ? s.text : bad >= 0.45 ? `Wait. A torch will cross the way to ${s.name}` : `Now: go to ${s.name}`));
      if (k.sus >= 1) return { fail: o.caught };
      if (!here) return; if (s.hold) { if (G.input.down('interact')) k.t += dt; if (k.t < s.hold) return; }
      sfx('checkpoint'); if (s.line) c.banter([s.line]); k.t = 0; k.n++; c.unmark(k.m); if (k.n >= k.stops.length) return true; k.m = c.mark(k.stops[k.n], { radius: 1.6, label: k.stops[k.n].name });
    });

  // An old house at night: some boards creak, running is loud, and the hall clock covers both while it strikes.
  const CH = 9, creep = (o) => kind(o, 'creep',
    (c, k) => { k.p = o.to(c); k.noise = 0; k.boards = o.boards(c); for (const b of k.boards) c.mark(b, { kind: 'target', label: 'Creaky board', beam: false, route: false, blip: false, radius: 0.9 }); c.mark(k.p, { radius: 1.5, label: o.label }); },
    (c, dt, k) => {
      const u = c.t % CH, loud = u > CH - 3.6, left = loud ? CH - u : 0, z = P.pos.z, on = k.boards.some((b) => Math.abs(z - b.z) < 0.8), v = P.speed; if (loud && !k.was) sfx('tick', 1); if (loud && G.time.step % 45 === 0) sfx('tick', 0.9); k.was = loud;
      const loudly = !loud && ((on && v > 0.4) || v > 3.6); k.noise = clamp(k.noise + (loudly ? dt / (on ? 0.6 : 1.1) : -dt / 5), 0, 1);
      const ahead = k.boards.some((b) => z - b.z > 0.8 && z - b.z < 1.7); c.auto.go = on || !ahead || left > 1.9;
      c.bar('noise', loudly ? 'The boards are complaining' : 'Noise', k.noise, k.noise > 0.5 ? 'hibiscus' : 'lamp'); c.bar('clock', loud ? 'The clock is striking: cross NOW' : 'The hall clock', loud ? left / 3.6 : u / (CH - 3.6), loud ? 'leaf' : 'sea', loud ? 'NOW' : 'wait');
      c.objectiveText(on || ahead ? (loud ? 'Cross the creaky board now' : 'Creaky board. Wait for the clock to strike') : o.goal);
      if (k.noise >= 1) return { fail: o.caught }; return near(c, k.p, 1.8);
    });

  // Hold E and let go in the green: wheels, levers, a lift with opinions.
  const crank = (o) => kind(o, 'crank',
    (c, k) => { k.p = o.at(c); k.n = 0; k.v = 0; k.miss = 0; k.lock = true; c.mark(k.p, { radius: 1.8, label: o.label }); },
    (c, dt, k) => {
      const n = typeof o.n === 'function' ? o.n(c) : o.n, here = near(c, k.p, 2.8), w = o.wide || 0.09, mid = 0.62 + 0.26 * Math.sin(k.n * 2.3 + 0.5), ok = Math.abs(k.v - mid) < w, down = here && G.input.down('interact');
      c.auto.hold = here && !k.lock && k.v < mid; if (k.lock) { if (!G.input.down('interact')) k.lock = false; } else if (down && k.v < 1) k.v += dt * (0.42 + k.n * 0.05);
      c.bar('pull', o.pull, k.v, ok ? 'leaf' : 'lamp', ok ? 'LET GO' : `stop at ${Math.round(mid * 100)}`); c.bar('count', o.done, k.n / n, 'sea', `${k.n} of ${n}`); c.objectiveText(here ? o.goal : `Go back to ${o.place}`);
      if (k.lock || !(k.v > 0) || (down && k.v < 1)) return; k.lock = true; k.v = 0;
      if (ok) { k.n++; sfx('checkpoint'); o.hit?.(c, k.n); } else { k.miss++; sfx('deny'); o.slip?.(c, k.miss); } return k.n >= n;
    });

  // Bunty's truck across a lane: a body on the van with drums, brass and marigolds.
  function bandTruck(v) {
    const Y = '#ffd23f', O = '#ff7a1f', L = [[0, 1.35, 0.35, 2.3, 1.9, 3.9, '#c8303a'], [0, 2.36, 0.35, 2.5, 0.14, 4.1, Y], [1.17, 1.5, 0.35, 0.05, 0.8, 3, '#fff3d0'], [-1.17, 1.5, 0.35, 0.05, 0.8, 3, '#fff3d0']];
    for (const [x, z, c] of [[-0.5, -0.7, '#2f6fd0'], [0.55, 0.3, '#2f9b56'], [-0.45, 1.4, '#d03a8a']]) L.push([x, 2.85, z, 0.85, 0.85, 0.85, c], [x, 3.3, z, 0.95, 0.07, 0.95, '#f6ead2']);
    for (let i = 0; i < 16; i++) for (const x of [-1.24, 1.24]) L.push([x, 2.25 - Math.abs(Math.sin(i * 0.6)) * 0.35, -1.5 + i * 0.25, 0.16, 0.16, 0.2, i % 2 ? O : Y]);
    L.push([0.5, 3.3, 1.7, 0.16, 1.1, 0.16, '#d9a93c', 0.4], [0.5, 3.95, 1.45, 0.9, 0.7, 0.3, '#d9a93c', 0.4]);
    const o = toy(shape(L)); o.position.copy(v.pos); return () => { o.position.set(v.pos.x, v.pos.y ?? 0, v.pos.z); o.position.y = G.world.groundY(v.pos.x, v.pos.z) || 0; o.rotation.y = -v.heading; };
  }

  // Up a stair with people behind you.
  const climb = (o) => kind(o, 'climb',
    (c, k) => { k.p = o.to(c); c.auto.via = o.via?.(c) || null; c.mark(k.p, { radius: 1.8, label: o.label }); k.crew = c.crew(o.men(c), { health: 60 }); k.z0 = P.pos.z; },
    (c, dt, k) => { const left = Math.abs(P.pos.z - k.p.z); c.bar('up', 'To the roof', 1 - left / Math.max(1, Math.abs(k.z0 - k.p.z)), 'sea', `${Math.max(0, Math.round(left))} m`); c.objectiveText(o.goal); if (near(c, k.p, 2.2)) { c.callOff(); return true; } });

  // Off a roof under a canopy: A and D steer, W dives, S slows.
  function wing() {
    const L = []; for (let i = -5; i <= 5; i++) { const a = i * 0.17; L.push([Math.sin(a) * 4.6, Math.cos(a) * 4.6 - 0.4, 0, 0.86, 0.09, 2.1, i % 2 ? '#ffb347' : '#c8303a', 0, -a]); if (i % 2) L.push([Math.sin(a) * 2.4, 0.4 + Math.cos(a) * 1.9, 0.1, 0.014, 3.6, 0.014, '#d8d2c4', 0, -a * 1.15]); }
    // The harness: two risers, a strap round the chest, a board to sit on.
    for (const x of [-0.2, 0.2]) L.push([x * 1.2, 0.3, 0.02, 0.045, 0.75, 0.03, '#2a2d33', 0, x * 0.25], [x, -0.42, 0.16, 0.05, 0.75, 0.03, '#2a2d33']); L.push([0, -0.68, -0.14, 0.46, 0.06, 0.42, '#2a2d33'], [0, -0.3, 0.22, 0.38, 0.5, 0.1, '#c8303a']);
    return shape(L);
  }
  // A wedding in one piece: the mandap with its marigolds, and a table that groans.
  function mandap(p, q) {
    const O = '#ff9a1f', Y = '#ffd23f', L = [], T = [];
    L.push([0, 0.15, 0, 5, 0.3, 4, '#8c1f2f'], [0, 3.35, 0, 5.2, 0.22, 4.2, '#f6ead2'], [0, 3.62, 0, 3.6, 0.32, 2.8, '#d9b36c'], [0, 0.75, 1.1, 2.2, 0.9, 0.7, '#d9b36c']);
    for (const x of [-2.3, 2.3]) for (const z of [-1.8, 1.8]) { L.push([x, 1.8, z, 0.2, 3.1, 0.2, '#f6ead2']); for (let i = 0; i < 9; i++) L.push([x, 0.6 + i * 0.33, z, 0.34, 0.15, 0.34, i % 2 ? O : Y]); }
    for (const z of [-2.1, 2.1]) for (let i = 0; i <= 24; i++) { const u = i / 24, s = Math.abs(Math.sin(u * Math.PI * 3)); L.push([-2.5 + u * 5, 3.2 - s * 0.5, z, 0.2, 0.17, 0.17, i % 2 ? O : Y]); }
    T.push([0, 0.42, 0, 4.6, 0.84, 1, '#f3ead8'], [0, 0.86, 0, 4.8, 0.05, 1.15, '#8c1f2f']); for (let i = 0; i < 7; i++) T.push([-2 + i * 0.66, 0.98, 0.05, 0.44, 0.18, 0.52, '#d4c9b4'], [-2 + i * 0.66, 1.08, 0.05, 0.36, 0.06, 0.42, ['#d0451b', '#e3b23c', '#4f7a34', '#f1e6cc'][i % 4]]);
    for (const [o, a] of [[shape(L), p], [shape(T), q]]) { toy(o); o.position.set(a.x, (G.world.groundY(a.x, a.z) || 0) + 0.05, a.z); o.rotation.y = -a.heading; }
  }
  const glide = (o) => kind(o, 'glide',
    (c, k) => {
      const q = pad(), t = (k.to = o.to(c)); up.pad = null; k.h = Math.atan2(t.x - q.x, -(t.z - q.z)); k.x = q.x + Math.sin(k.h) * 11; k.z = q.z - Math.cos(k.h) * 11; k.y = q.y + 1; k.v = 9; k.bank = 0; k.y0 = k.y; k.kites = 0; k.turn = o.turn?.(c) || 0.75;
      k.g = toy(wing()); c.mark(t, { radius: 9, label: o.label });
      k.air = [[0.22, -26], [0.42, 24], [0.62, -18], [0.8, 14]].map(([u, s]) => { const x = k.x + (t.x - k.x) * u + Math.cos(k.h) * s, z = k.z + (t.z - k.z) * u + Math.sin(k.h) * s; return { x, z, m: c.mark({ x, z }, { y: k.y0 * (1 - u * 0.86), kind: 'target', label: 'Kite', route: false, beam: false, radius: 4 }) }; });
    },
    (c, dt, k) => {
      const I = G.input, s = (I.down('right') ? 1 : 0) - (I.down('left') ? 1 : 0), f = (I.down('forward') ? 1 : 0) - (I.down('back') ? 1 : 0), d = Math.hypot(k.to.x - k.x, k.to.z - k.z), g = G.world.groundY(k.x, k.z) || 0;
      k.bank += (s - k.bank) * Math.min(1, dt * 2.5); k.h += k.bank * k.turn * dt; k.v += (13 + f * 4 - k.v) * Math.min(1, dt); const up0 = k.y - (G.world.groundY(k.to.x, k.to.z) || 0), sink = d < 34 ? clamp(up0 / 1.3, 5, 16) : clamp(up0 / (d / 13 + 1.5), 2, 9) * (1 + f * 0.18); // over the beach it comes down, whichever way it points
      k.x += Math.sin(k.h) * k.v * dt; k.z -= Math.cos(k.h) * k.v * dt; k.y -= sink * dt;
      for (const a of [...k.air]) if (Math.hypot(a.x - k.x, a.z - k.z) < 13) { k.air.splice(k.air.indexOf(a), 1); c.unmark(a.m); k.kites++; c.data.bonus = (c.data.bonus || 0) + 2500; sfx('checkpoint'); if (k.kites === 1) c.banter([['Kabir', 'Kai po che! Somebody’s kite. Sorry, somebody.']]); }
      P.mode = 'cutscene'; P.pos.set(k.x, Math.max(g, k.y), k.z); P.heading = wrap(k.h); P.vel.set(0, 0, 0); P.speed = 0; if (P.character) { P.character.play?.('glide', { fade: 0.25 }); if (P.character.ctx) P.character.ctx.steer = k.bank; } k.g.position.set(k.x, P.pos.y + 1.5, k.z); k.g.rotation.set(0.08 - f * 0.12, -k.h, -k.bank * 0.4, 'YXZ');
      c.bar('high', 'Height', (k.y - g) / 200, 'sea', `${Math.max(0, Math.round(k.y - g))} m`); c.objectiveText(`${o.goal}: A and D steer, W dives, S slows`);
      if (k.y > g + 0.1) return;
      bin(k.g); P.character?.play?.('idle', { fade: 0.3 }); if (P.character?.ctx) P.character.ctx.steer = 0; P.mode = 'foot'; G.playerSys?.teleport?.(k.x, k.z, P.heading); if (d > 60) return { fail: 'You came down in the wrong place and the police were quicker' }; c.data.kites = k.kites; return true;
    });

  return { mandap, hook, roof, keepOn, pad, spot, indoors, go, when, meet, call, sfx, rocket, overhear, snap, dog, cameras, climb, glide, near, out, prowl, creep, crank, bandTruck };
}

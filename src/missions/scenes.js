// Cutscenes and conversations: G.scenes. Missions describe shots, lines and choices; this file
// casts the actors, moves them, speaks for them and says where the camera is. The camera itself
// (kept out of walls) is camera/index.js `direct`; what is drawn over the picture is ui/scene.js.
//
//   play(spec) → handle, talk({ who, lines, choice?, onEnd? }) → handle, banter(lines), skip(), active
//   shot = { dur?, cam?, actors?, lines?, choice?, sfx?, fade? } as in the round 8 brief. More:
//   cam left out        coverage by itself: a two-shot, then over the listener's shoulder, line by line
//   cam.keep            stay on the listener (else over/close shots turn to whoever speaks)
//   cam.at              also 'close:<actor>' and 'out:<actor>' (their car from outside)
//   actor.seat          a seat number in the player's vehicle; actor.at.y a height of its own
//   shot.if             plays only if this id was chosen earlier in the scene
//   spec.end            { x, z, heading }: where the player stands afterwards (left out: where they were)
//   lookOf(name)        what G.characters.create wants for a cast member. People spawned with
//                       { name: 'Bosco' } wear it too, and play their own part in scenes and talks.
//   skip()              goes to the next question if one is still to come; skip(true) ends at once
// ?scenes=1 plays everything in full under the harness; ?choice=<id> names the option picked there.
import * as THREE from 'three';
import { castOf } from './cast.js';
import { B } from '../player/field.js';

const LOOKS = {
  Firoza: { seed: 311, outfit: 'salwar', palette: { top: 0x2f7a5a, bottom: 0xe8e2d4, accent: 0xe0b04a, skin: 0xb98560, hair: 0x17110d } },
  Bosco: { seed: 527, outfit: 'shirtOld', palette: { top: 0x3f6f8c, bottom: 0x3a3631, skin: 0x8a5a3c, hair: 0x77716c }, build: { height: 1.0, width: 1.09 } },
  Nalini: { seed: 733, outfit: 'sariB', palette: { top: 0x4b2d63, bottom: 0x7d5aa6, accent: 0xd9c27a, skin: 0xa87350, hair: 0x8b8682 } },
  Khemka: { seed: 941, outfit: 'officeB', palette: { top: 0x5a1a22, bottom: 0x1f2026, skin: 0xb07d58, hair: 0x14100e }, build: { height: 1.01, width: 1.1 } },
  'Professor D’Mello': { seed: 1153, outfit: 'shirtBald', palette: { top: 0xd9cdb0, bottom: 0x5a4a3a, skin: 0x9a6a48, hair: 0xb8b2aa } },
  Savitri: { seed: 1367, outfit: 'sari', palette: { top: 0xc8452e, bottom: 0x127a72, accent: 0xe7c65a, skin: 0x7d4f34, hair: 0x15100d } },
  Shroff: { seed: 1571, outfit: 'office', palette: { top: 0xefeae0, bottom: 0xd8d0c0, skin: 0xc49470, hair: 0x2a2320 } },
  'Inspector Kamat': { seed: 1787, outfit: 'policeW', role: 'cop' },
  Pinky: { seed: 1901, outfit: 'salwar', palette: { top: 0xd0337a, bottom: 0x2a2440, accent: 0xf2c14e, skin: 0xb27a55, hair: 0x120d0b } },
  Dadi: { seed: 2017, outfit: 'sariB', palette: { top: 0x8c1f2f, bottom: 0xe9dcc0, accent: 0xe0b04a, skin: 0xa9754f, hair: 0xd8d4cc } },
  'Mahesh Uncle': { seed: 2129, outfit: 'officeB', palette: { top: 0x3b2a5e, bottom: 0xe6dcc6, skin: 0xa87048, hair: 0x1a1512 }, build: { height: 0.98, width: 1.12 } },
  Sparrow: { seed: 2237, outfit: 'shirtOld', palette: { top: 0x23282c, bottom: 0x1c1f24, skin: 0x7f5236, hair: 0x100c0a }, build: { height: 0.96, width: 0.92 } },
  Colonel: { seed: 2341, outfit: 'shirtBald', palette: { top: 0x9fb4c8, bottom: 0x9fb4c8, skin: 0xb98a68, hair: 0xe6e2da } },
  Ira: { seed: 2459, outfit: 'salwar', palette: { top: 0x14504f, bottom: 0x101a1c, accent: 0xcfd8d2, skin: 0xb98a66, hair: 0x0f0c0b } },
  Rajvansh: { seed: 2579, outfit: 'office', palette: { top: 0x17191d, bottom: 0x17191d, skin: 0xb48560, hair: 0x6d6862 }, build: { height: 1.03, width: 1.02 } },
};
const ACT = { point: 'point', shrug: 'shrug', laugh: 'laugh', angry: 'scold', handover: 'give', 'look-around': 'lookAround' };
const CLIP = { phone: 'phone', lean: 'lean' };
const TALKS = ['talkA', 'talkB', 'talkA', 'nod', 'talkB'];
const DIGITS = ['weapon1', 'weapon2', 'weapon3', 'weapon4'];
const EDGE = 0.45; // seconds of a fade
const wrap = (a) => a - Math.PI * 2 * Math.floor((a + Math.PI) / (Math.PI * 2));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (u) => u * u * (3 - 2 * u);
const toward = (a, b) => Math.atan2(b.x - a.x, -(b.z - a.z));
const lineTime = (s) => Math.max(1.7, 1.0 + s.length * 0.055);
const isYou = (who) => who === 'player' || who === 'Kabir';
const keyOf = (who) => (isYou(who) ? 'player' : who);
const nameOf = (who) => (who === 'player' ? 'Kabir' : who);
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

export function createScenes(G) {
  const P = G.player, I = G.input, q = new URLSearchParams(typeof location === 'undefined' ? '' : location.search), full = q.get('scenes') === '1';
  if (q.get('autoskip') === '1') G.params.autoskip = true;
  if (q.get('choice')) G.params.choice = q.get('choice');
  // Scripted runs do not wait for people to finish speaking.
  const auto = () => !full && !!(G.params.manual || G.params.autoskip || (G.params.mute && G.params.nosave));
  const lookOf = (who) => { if (isYou(who)) return { seed: 77, role: 'player', build: { height: 1.02, width: 1 } }; const l = LOOKS[who]; return l ? { role: 'mission', ...l } : null; };
  const colorOf = (who) => castOf(nameOf(who))?.color || '#ffd58a';

  let run = null, talk = null, id = 0;
  const waiting = [], chats = [], left = new Map(); // left: actors still standing about after their scene
  const view = { on: false, who: '', line: '', color: '', choice: null, hold: 0, canSkip: false, fade: 0, talk: null };
  const v = new THREE.Vector3();

  // ---------- keys: while a scene runs they belong to it ----------
  const raw = { down: I.down, pressed: I.pressed, released: I.released, axis: I.axis }, stale = new Set();
  const taken = (a) => (run && !run.auto ? a !== 'pause' : stale.has(a) || (!!talk && !talk.auto && (talk.choosing ? DIGITS.includes(a) : a === 'interact')));
  I.down = (a) => !taken(a) && raw.down(a);
  I.pressed = (a) => !taken(a) && raw.pressed(a);
  I.released = (a) => !taken(a) && raw.released(a);
  I.axis = (n) => (run && !run.auto ? 0 : raw.axis(n));
  let enter = false;
  if (typeof window !== 'undefined') window.addEventListener('keydown', (e) => {
    if (!run || run.auto || G.ui?.menu) return;
    if (e.code === 'Enter' && !e.repeat) enter = true;
    if (/^(Enter|KeyM|KeyN|KeyG|Comma|Period|Digit0)$/.test(e.code)) { e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);
  // Whatever is still held when the scene ends does nothing until it is pressed afresh.
  const letGo = () => { for (const a of ['interact', 'jump', 'handbrake', 'fire', ...DIGITS]) if (raw.down(a)) stale.add(a); };
  function digit() { for (let k = 0; k < 4; k++) if (raw.pressed(DIGITS[k])) return k; return -1; }

  // ---------- actors ----------
  const ground = (x, z) => { const R = G.world.interiors?.inside?.bounds; return R && x > R.minX && x < R.maxX && z > R.minZ && z < R.maxZ ? R.floorY : G.world.groundY(x, z) ?? 0; };
  const pedOf = (who, far = 60) => { let b = null, bd = far; for (const p of G.peds) if (p.name === who && !p.dead && !p.gone) { const d = Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z); if (d < bd) { bd = d; b = p; } } return b; };
  const blocked = (x, z) => !!G.world.colliders?.blocked?.(x, z, 0.3);
  function open(x, z) { // the nearest free spot
    if (!blocked(x, z)) return { x, z };
    for (let r = 0.4; r < 2.6; r += 0.4) for (let k = 0; k < 8; k++) { const X = x + Math.sin(k * 0.785) * r, Z = z - Math.cos(k * 0.785) * r; if (!blocked(X, Z)) return { x: X, z: Z }; }
    return { x, z };
  }
  // Where somebody without a mark stands: a pace and a half before the player, or at the driver's window.
  function beside(n) {
    const w = P.vehicle, h = w ? w.heading : P.heading, base = w ? h + Math.PI / 2 : h, r = w ? (w.hx || 0.8) + 0.75 : 1.5;
    for (const a of [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 2.4, -2.4, Math.PI]) {
      const k = base + a + n * 0.75, x = P.pos.x + Math.sin(k) * r, z = P.pos.z - Math.cos(k) * r;
      if (!blocked(x, z)) return { x, z, heading: k + Math.PI };
    }
    return { x: P.pos.x + Math.sin(base) * r, z: P.pos.z - Math.cos(base) * r, heading: base + Math.PI };
  }
  function cast(name, spec = null) {
    const who = keyOf(name); let a = run.actors.get(who); if (a) return a;
    const you = who === 'player', stayed = left.get(who), ped = you ? null : pedOf(who);
    a = { who, you, ch: null, own: true, ped, x: 0, z: 0, y: null, h: 0, to: null, face: null, anim: 'idle', fresh: false, sit: false, seat: null, speed: 0, pace: 0, n: 0, wait: 0, mute: true, mouth: 0, head: new THREE.Vector3(), base: null };
    if (you && P.vehicle && !spec?.at) { a.ch = P.character; a.own = false; a.seat = 0; }
    if (stayed) { left.delete(who); Object.assign(a, { ch: stayed.ch, x: stayed.x, z: stayed.z, h: stayed.h }); }
    a.ch ||= G.characters.create(lookOf(who) || { seed: hash(who), role: 'mission' });
    if (!stayed) {
      const s = you ? { x: P.pos.x, z: P.pos.z, heading: P.heading } : ped ? { x: ped.pos.x, z: ped.pos.z, heading: ped.heading } : spec?.at || beside([...run.actors.values()].filter((o) => !o.you).length);
      a.x = s.x; a.z = s.z; a.h = s.heading || 0;
    }
    if (a.own) a.ch.play('idle', { fade: 0 });
    const e = faceOf(a.ch); a.base = [e[7], e[5]];
    run.actors.set(who, a); place(a); return a;
  }
  // The numbers that shape a face (player/detail.js): 7 the chin, 5 the lips, 15 how far the mouth is open.
  const faceOf = (ch) => ch.rig.bones[B.aux].matrixWorld.elements;
  function say(ch, base, open) { const e = faceOf(ch); e[15] = 1 + open; e[7] = base[0] + open * 1.1; e[5] = base[1] + open * 0.5; }
  const chatter = (t, k) => clamp(0.42 + 0.4 * Math.sin(t * 17 + k) + 0.34 * Math.sin(t * 11.3 + k * 2) - 0.35 * Math.max(0, Math.sin(t * 2.9)), 0, 1);

  function place(a) {
    if (a.seat !== null) {
      const w = P.vehicle; if (!w?.mesh) return;
      if (a.own) { const s = w.spec.seat[a.seat] || w.spec.seat[1] || w.spec.seat[0]; a.ch.root.position.set(s[0], s[1] - 0.05, s[2]).applyMatrix4(w.mesh.matrix); a.ch.root.quaternion.copy(w.mesh.quaternion); }
      a.x = a.ch.root.position.x; a.z = a.ch.root.position.z;
    } else a.ch.setPose(a.x, (a.y ?? ground(a.x, a.z)) + (a.sit ? 0.45 : 0), a.z, a.h);
    a.ch.face(a.head);
  }
  function mark(s) {
    const a = cast(s.who, s);
    if (s.at) { const o = s.at.seat || s.anim === 'sit' || s.anim === 'lean' ? s.at : open(s.at.x, s.at.z); a.x = o.x; a.z = o.z; a.y = s.at.y ?? null; a.h = s.at.heading ?? a.h; a.to = null; }
    if (s.seat !== undefined && P.vehicle && !a.you) a.seat = s.seat; else if ((s.at || s.walkTo) && a.own) a.seat = null;
    if (s.walkTo && a.own) a.to = { x: s.walkTo.x, z: s.walkTo.z };
    if (s.face !== undefined) a.face = typeof s.face === 'string' ? keyOf(s.face) : s.face;
    a.anim = s.anim || 'idle'; a.fresh = true;
    // Sitting needs something to sit on; without it, the ground.
    a.sit = a.anim === 'sit' && (!!s.at?.seat || s.at?.y !== undefined || (G.world.colliders?.query?.(a.x, a.z, 0.9, []) || []).some((c) => { const h = c.y1 - ground(a.x, a.z); return h > 0.3 && h < 1.1; }));
    if (s.at) place(a);
    return a;
  }
  // Whom somebody faces when nothing else is said: the nearest of the others.
  const other = (a) => { let b = null, bd = 9; for (const o of run.actors.values()) if (o !== a) { const d = Math.hypot(o.x - a.x, o.z - a.z); if (d < bd) { bd = d; b = o; } } return b; };
  const faced = (a) => { const f = a.face; return !f ? other(a) : typeof f === 'string' ? run.actors.get(f) || other(a) : f; };

  function act(a, dt) {
    const r = run, talks = r.speaker === a.who, ch = a.ch; let sp = 0;
    ch.nextAct = 99; // no idle fidgets in the middle of somebody's line
    if (a.to && a.seat === null) {
      const dx = a.to.x - a.x, dz = a.to.z - a.z, d = Math.hypot(dx, dz); a.pace ||= clamp(d / Math.max(1, r.dur * 0.75), 1.05, 3.4);
      if (d < 0.06) { a.to = null; a.pace = 0; } else { sp = Math.min(a.pace, d * 3 + 0.3); const k = Math.min(1, (sp * dt) / d); a.x += dx * k; a.z += dz * k; a.h = wrap(a.h + clamp(wrap(Math.atan2(dx, -dz) - a.h), -6 * dt, 6 * dt)); }
    }
    a.speed += (sp - a.speed) * Math.min(1, dt * 10);
    const f = faced(a);
    if (!a.to && a.seat === null && f && a.anim !== 'lean' && !a.sit) a.h = wrap(a.h + clamp(wrap(toward(a, f) - a.h), -3.5 * dt, 3.5 * dt));
    if (a.own) ch.play(a.seat !== null ? (a.seat ? 'sit' : 'sitCar') : a.speed > 0.25 ? (a.speed > 2.6 ? 'run' : 'walk') : a.anim === 'sit' ? (a.sit ? 'sit' : 'sitGround') : CLIP[a.anim] || 'idle', { fade: 0.25 });
    // Eyes on whoever is speaking, or on the person spoken to.
    const s = !talks && r.speaker ? r.actors.get(r.speaker) : null, g = s || (f?.head ? f : null);
    if (a.anim === 'look-around' && !talks) ch.lookAt(null); else if (g) ch.lookAt(g.head.x, g.head.y, g.head.z); else if (f) ch.lookAt(f.x, a.head.y, f.z); else ch.lookAt(null);
    // Hands: the act asked for, then talking hands; a listener nods now and then.
    if (talks && a.mute) a.wait = Math.min(a.wait, 0.15);
    a.mute = !talks;
    if ((a.wait -= dt) <= 0 && a.speed < 0.5 && !ch.act) {
      const named = ACT[a.anim];
      if (a.fresh && named) { ch.gesture(named); a.wait = 0.5; }
      else if (talks) { ch.gesture(a.anim === 'angry' ? 'scold' : a.anim === 'laugh' && a.n % 2 ? 'laugh' : TALKS[(a.n + a.who.length) % 5]); a.n++; a.wait = 0.25 + (a.n % 3) * 0.3; }
      else if (r.speaker && a.n++ % 2) { ch.gesture(a.n % 6 === 4 ? 'tilt' : 'nod'); a.wait = 2.2 + (a.n % 4) * 0.6; } else a.wait = 1.4;
      a.fresh = false;
    }
    if (a.own) { place(a); ch.update(dt, a.speed); }
    const want = talks && r.lineT < r.lineDur - 0.35 ? chatter(r.t, a.who.length) : 0; a.mouth += (want - a.mouth) * Math.min(1, dt * 24); say(ch, a.base, a.mouth);
    G.characters.setFill?.(ch, 0.012 + 0.045 * (G.time.night ?? 0));
    ch.face(a.head);
  }

  // ---------- the camera ----------
  // A set-up is a function giving where the lens is and what it looks at, for people who may move.
  const rig = { ex: 0, ey: 0, ez: 0, lx: 0, ly: 0, lz: 0, fov: 40, free: false, cut: false, cast: [] };
  const put = (o, ex, ey, ez, lx, ly, lz, fov, free = false) => { o.ex = ex; o.ey = ey; o.ez = ez; o.lx = lx; o.ly = ly; o.lz = lz; o.fov = fov; o.free = free; return o; };
  const lens = (h, d, lo = 18, hi = 46) => clamp((2 * Math.atan(h / 2 / d) * 180) / Math.PI, lo, hi); // the angle that shows h metres at d
  // The camera stays on one side of the line between two people, whichever shoulder it is over.
  function side(a, b) { const [m, n] = a.who < b.who ? [a, b] : [b, a], d = Math.hypot(n.x - m.x, n.z - m.z) || 1; return { x: -(n.z - m.z) / d, z: (n.x - m.x) / d }; }
  const S = {
    over: (a, b, k) => Object.assign((o) => {
      const A = a.head, T = b.head, d = Math.hypot(T.x - A.x, T.z - A.z) || 1, ux = (A.x - T.x) / d, uz = (A.z - T.z) / d, n = side(a, b), s = k % 2 ? -1 : 1, out = [0.44, 0.62, 0.95][k >> 1], back = [0.62, 0.45, 0.1][k >> 1];
      const ex = A.x + ux * back + n.x * s * out, ez = A.z + uz * back + n.z * s * out; return put(o, ex, Math.max(A.y, T.y - 0.25) + 0.07, ez, T.x + n.x * s * 0.1, T.y - 0.09, T.z + n.z * s * 0.1, lens(0.98, Math.hypot(T.x - ex, T.z - ez)));
    }, { who: [b] }),
    two: (a, b, k) => Object.assign((o) => {
      const A = a.head, T = b.head, mx = (A.x + T.x) / 2, mz = (A.z + T.z) / 2, n = side(a, b), d = Math.hypot(A.x - T.x, A.z - T.z), t = [0.22, -0.3, 0.75, -0.8][k >> 1], s = k % 2 ? -1 : 1, c = Math.cos(t), z = Math.sin(t), nx = (n.x * c - n.z * z) * s, nz = (n.x * z + n.z * c) * s;
      const r = clamp((d + 0.85) * 1.05, 1.9, 4.5), y = (A.y + T.y) / 2; return put(o, mx + nx * r, y - 0.03, mz + nz * r, mx, y - 0.17, mz, clamp((2 * Math.atan(((d + 1.25) / 2 / r) * 0.5625) * 180) / Math.PI, 26, 48));
    }, { who: [a, b] }),
    close: (a, k) => Object.assign((o) => { const A = a.head, t = a.h + [0.42, -0.42, 0.15, 0.8, -0.8, 1.25, -1.25][k], r = 1.75; return put(o, A.x + Math.sin(t) * r, A.y + 0.02, A.z - Math.cos(t) * r, A.x, A.y - 0.07, A.z, lens(0.8, r)); }, { who: [a] }),
    wide: (a, k, far = 7.5) => (o) => { const A = a.head, t = a.h + 0.6 + [0, -1.2, 0.8, -2, 1.6, 2.5, -2.8][k % 7], r = k > 6 ? far * 0.6 : far; return put(o, A.x + Math.sin(t) * r, A.y + 0.75, A.z - Math.cos(t) * r, A.x, A.y - 0.55, A.z, 40); },
    // From over the dashboard, back at whoever drives and whoever rides.
    dash: (a, k) => (o) => { const w = P.vehicle, s = w.spec.seat[0], T = a.head, sx = s[0] > 0 ? -1 : 1; v.set(s[0] + sx * (k ? 0.12 : 0.34), s[1] + 0.66, s[2] - 0.7).applyMatrix4(w.mesh.matrix); return put(o, v.x, v.y, v.z, T.x, T.y - 0.06, T.z, 58, true); },
    car: (w, k) => (o) => { const t = w.heading + [0.62, -0.62, 1.1, -1.1, 2.4, -2.4][k], r = (w.spec.length || 4) * 0.62 + 2.6; return put(o, w.pos.x + Math.sin(t) * r, w.pos.y + 1.35, w.pos.z - Math.cos(t) * r, w.pos.x, w.pos.y + (w.spec.height || 1.5) * 0.55, w.pos.z, 42); },
  };
  const actorNamed = (n) => run.actors.get(keyOf(n)) || cast(n);
  const lead = () => run.actors.get(run.speaker) || [...run.actors.values()].find((a) => !a.you) || actorNamed('player');
  // Every way of taking the shot, best first.
  function setups(cam) {
    const list = [], at = cam.at, many = (n, f) => { for (let k = 0; k < n; k++) list.push(f(k)); return list; };
    const L = cam.look, aim = !L ? null : typeof L === 'string' ? actorNamed(L) : { point: true, head: { x: L.x, y: L.y ?? ground(L.x, L.z) + 1.3, z: L.z } };
    if (at && typeof at === 'object') { const t = aim || lead(); return many(1, () => (o) => put(o, at.x, at.y ?? ground(at.x, at.z) + 1.6, at.z, t.head.x, t.head.y - (t.point ? 0 : 0.08), t.head.z, 40)); }
    const [kind, rest = ''] = String(at || '').split(/:(.*)/), names = rest.split(',').map((s) => s.trim()).filter(Boolean), a = names[0] ? actorNamed(names[0]) : lead();
    const f = faced(a), b = names[1] ? actorNamed(names[1]) : aim && !aim.point ? aim : f?.head ? f : other(a);
    if (kind === 'over' && b && b !== a) { many(6, (k) => S.over(a, b, k)); return many(7, (k) => S.close(b, k)); }
    if (kind === 'two' && b && b !== a) return many(8, (k) => S.two(a, b, k));
    if (kind === 'wide') return many(14, (k) => S.wide(a, k));
    if (kind === 'car' || kind === 'out') {
      const w = a.seat !== null ? P.vehicle : null; if (!w) return many(7, (k) => S.wide(a, k, 4));
      return kind === 'car' && !w.spec.twoWheeler && !w.spec.water && !['orbit', 'pan'].includes(cam.move) ? many(2, (k) => S.dash(a, k)) : many(6, (k) => S.car(w, k));
    }
    return many(7, (k) => S.close(a, k));
  }
  // The shot that suits the line, for scenes that leave the camera to us.
  function cover() {
    const A = [...run.actors.values()], s = run.actors.get(run.speaker), b = s && other(s);
    if (P.vehicle && run.actors.get('player')?.seat === 0) return s && s.seat === null ? { at: `close:${s.who}` } : { at: 'car:player' };
    if (A.length < 2) return { at: `close:${A[0]?.who || 'player'}`, move: 'push' };
    if (!b || (run.i === 0 && run.line <= 0) || run.line % 5 === 4) return { at: `two:${A[0].who},${(other(A[0]) || A[1]).who}`, move: 'push' };
    return { at: `over:${b.who}`, look: s.who, move: 'push' };
  }
  // A shot over a shoulder turns round when the listener answers. `cam.keep` holds it on the one who listens.
  function turned(cam) {
    const m = /^(over|close):([^,]+)/.exec(typeof cam.at === 'string' ? cam.at : ''), s = run.actors.get(run.speaker); if (!m || !s || cam.keep) return cam;
    const a = actorNamed(m[2].trim()), b = m[1] === 'close' ? a : typeof cam.look === 'string' ? actorNamed(cam.look) : other(a);
    return !b || b === s ? cam : m[1] === 'close' ? { ...cam, at: `close:${s.who}`, look: undefined } : { ...cam, at: `over:${b.who}`, look: s.who };
  }
  // Whose faces a set-up has to show: both for two people side by side, the one faced otherwise.
  const seen = (f) => (f.who || []).map((a) => a.head);
  function frame(cam) {
    run.cam = cam; const list = setups(cam); let best = list[0], bs = -9, near = typeof cam.at === 'object';
    for (let k = 0; bs < 0.9; k++) {
      // No room for the shot asked for: come in closer.
      if (k === list.length) { if (bs > 0.7 || near) break; near = true; const a = lead(), b = other(a); if (b) for (let i = 0; i < 8; i++) list.push(S.two(a, b, i)); for (let i = 0; i < 7; i++) list.push(S.close(a, i)); }
      const o = list[k](rig); o.faces = seen(list[k]); let s = (o.free ? 1 : G.cameraSys?.sight?.(o) ?? 1) - k * 0.012;
      if (!o.free) for (const a of run.actors.values()) if (a.seat === null && Math.hypot(a.head.x - o.ex, a.head.z - o.ez) < 0.4) s -= 1;
      if (s > bs) { bs = s; best = list[k]; }
    }
    run.set = best; run.setT = 0; run.cut = true; rig.faces = null;
    // Nobody stands right before the lens at a cut: they are behind it.
    const o = best(rig); if (o.free) return; const d = Math.hypot(o.lx - o.ex, o.lz - o.ez) || 1, ux = (o.lx - o.ex) / d, uz = (o.lz - o.ez) / d;
    for (const p of G.peds) {
      if (p.mission || p.vehicle || p.dead) continue; const x = p.pos.x - o.ex, z = p.pos.z - o.ez, f = x * ux + z * uz;
      if (p.persistent || p.slot) { if (p.character?.root?.visible && f > -0.3 && f < d + 2.2 && Math.abs(x * uz - z * ux) < 0.6 + f * 0.5 && ![...run.actors.values()].some((a) => a.ch === p.character)) { p.character.root.visible = false; run.hidden.push(p.character.root); } continue; } // a constable at his post, a vendor at his stall: out of the picture until it is over
      if (f > -0.3 && f < Math.min(d, 3.2) && Math.abs(x * uz - z * ux) < 0.5 + f * 0.7 && !blocked(o.ex - ux * 1.8, o.ez - uz * 1.8)) { p.pos.x = o.ex - ux * 1.8 + uz * (p.id % 3 - 1) * 0.6; p.pos.z = o.ez - uz * 1.8 - ux * (p.id % 3 - 1) * 0.6; }
    }
  }
  function shoot(dt) {
    const o = run.set(rig), m = run.cam.move, u = ease(clamp(run.setT / Math.max(2, run.setDur || run.dur), 0, 1)), t = run.t; run.setT += dt;
    if (m === 'push' || m === 'pull') { const k = (m === 'push' ? u : 1 - u) * 0.16; o.ex += (o.lx - o.ex) * k; o.ey += (o.ly - o.ey) * k; o.ez += (o.lz - o.ez) * k; }
    if (m === 'orbit' || (m === 'pan' && !o.free)) {
      const w = (u - 0.5) * (m === 'orbit' ? 0.5 : 0.2), c = Math.cos(w), s = Math.sin(w), x = o.ex - o.lx, z = o.ez - o.lz;
      if (m === 'orbit') { o.ex = o.lx + x * c - z * s; o.ez = o.lz + x * s + z * c; } else { o.lx = o.ex - (x * c - z * s); o.lz = o.ez - (x * s + z * c); }
    }
    if (m !== 'none') { const k = (m === 'handheld' ? 2.6 : 0.7) * Math.min(1, o.fov / 40); o.ex += k * 0.006 * Math.sin(t * 1.3); o.ey += k * (0.005 * Math.sin(t * 1.9 + 1) + 0.002 * Math.sin(t * 4.7)); o.lx += k * 0.007 * Math.sin(t * 1.1 + 2); o.ly += k * 0.006 * Math.sin(t * 1.7); o.lz += k * 0.007 * Math.sin(t * 0.9 + 4); }
    if (run.cam.fov) o.fov = run.cam.fov;
    // An operator follows a moving head with a little weight.
    const L = run.look; if (run.cut) L.set(o.lx, o.ly, o.lz); else { const k = 1 - Math.exp(-7 * dt); L.x += (o.lx - L.x) * k; L.y += (o.ly - L.y) * k; L.z += (o.lz - L.z) * k; } o.lx = L.x; o.ly = L.y; o.lz = L.z;
    o.cut = run.cut; run.cut = false; o.cast.length = 0; for (const a of run.actors.values()) o.cast.push(a.ch);
    G.cameraSys?.direct?.(o);
  }

  // ---------- the course of a scene ----------
  const handleFor = (spec) => ({ id: spec.id || `scene${++id}`, done: false, result: null, onEnd: spec.onEnd });
  const pickAuto = (c) => (c.options.find((o) => o.id === G.params.choice) || c.options[0])?.id ?? null;
  function finish(h) { if (h.done) return; h.done = true; try { h.onEnd?.(h.result); } catch (err) { G.errors.push(`scene ${h.id}: ${err.stack || err}`); } }

  function play(spec) {
    const h = handleFor(spec); h.spec = spec;
    if (run) waiting.push(h); else begin(h);
    return h;
  }
  function begin(h) {
    const spec = h.spec, quick = auto() || ['dead', 'busted'].includes(P.mode);
    run = { h, spec, auto: quick, t: 0, i: -1, shot: null, actors: new Map(), speaker: null, line: -1, lineT: 0, lineDur: 0, dur: 0, st: 0, look: new THREE.Vector3(), hold: 0, used: false, choosing: null, sel: 0, over: false, hidden: [], keep: null };
    if (quick) return;
    const w = P.vehicle, k = run.keep = { mode: P.mode, pos: P.pos.clone(), heading: P.heading, vel: P.vel.clone(), speed: P.speed, wanted: P.wanted, health: P.health, armour: P.armour, vehicle: w, zones: [] };
    if (w) k.car = { pos: w.pos.clone(), vel: w.vel.clone(), heading: w.heading, speed: w.speed };
    if (P.mode !== 'train') P.mode = 'cutscene';
    P.vel.set(0, 0, 0); P.speed = 0; P.aiming = false; P.character?.lookAt?.(null);
    if (talk) endTalk(); chats.length = 0; G.ui?.clearSubtitles?.();
    view.on = true; G.events.emit('scene:start', { id: h.id });
    next();
    if (run?.h === h && G.stats.skipSeen && G.stats[`seen_${h.id}`]) skip();
  }
  function next() {
    const r = run, list = r.spec.shots || [];
    do r.i++; while (r.i < list.length && list[r.i].if !== undefined && list[r.i].if !== r.h.result);
    const s = r.shot = list[r.i]; if (!s) return end();
    r.st = 0; r.line = -1; r.speaker = null; r.choosing = null; r.over = false; view.who = view.line = '';
    for (const a of r.actors.values()) { a.pace = 0; if (!['sit', 'lean', 'phone'].includes(a.anim)) a.anim = 'idle'; }
    const L = s.lines || []; r.dur = Math.max(s.dur || 0, L.reduce((n, l) => n + lineTime(l[1]) + 0.12, 0)) || (s.choice ? 0.4 : 2.6);
    for (const a of s.actors || []) mark(a);
    for (const [who] of L) if (isYou(who) || pedOf(who) || left.has(who) || castOf(who)) cast(who);
    if (!r.actors.size && !s.cam) cast('player');
    if (!r.keep.zones.length) try {
      const c = [...r.actors.values()][0]; r.keep.zones.push('scene:you', 'scene');
      if (!P.vehicle) G.traffic?.keepClear?.('scene:you', P.pos.x, P.pos.z, 5);
      if (c) G.traffic?.keepClear?.('scene', c.x, c.z, 7);
    } catch { /* optional */ }
    hush(); if (s.sfx) G.audio?.play?.(s.sfx, {});
    r.coverNow = !s.cam; r.setDur = r.dur;
    if (L.length) speak(0);
    if (s.cam) frame(turned(s.cam)); else if (!L.length) frame(cover());
    if (s.fade === 'in') view.fade = 1;
  }
  function speak(n) {
    const r = run, l = r.shot.lines[n]; r.line = n; r.lineT = 0; r.lineDur = lineTime(l[1]); r.speaker = keyOf(l[0]);
    view.who = nameOf(l[0]); view.line = l[1]; view.color = colorOf(l[0]);
    if (r.coverNow) { r.setDur = r.lineDur; frame(cover()); }
    else if (n) { const c = turned(r.shot.cam); if (c.at !== run.cam.at || c.look !== run.cam.look) { r.setDur = r.lineDur; frame(c); } }
  }
  // Passers-by keep out of the picture; the people the actors play are put away meanwhile.
  function hush() {
    const r = run, A = [...r.actors.values()], root = P.character?.root;
    if (root && r.actors.get('player')?.own !== false && (!P.vehicle || r.actors.has('player'))) root.visible = false;
    for (const a of A) if (a.ped?.character) { const o = a.ped.character.root; o.visible = false; if (!r.hidden.includes(o)) r.hidden.push(o); }
    for (const p of G.peds) {
      if (p.mission || p.persistent || p.slot || p.vehicle || p.dead) continue;
      for (const a of A) {
        const dx = p.pos.x - a.x, dz = p.pos.z - a.z, d = Math.hypot(dx, dz); if (d > 1.9 || Math.abs(p.pos.y - a.head.y) > 3) continue;
        const x = a.x + (d > 0.01 ? dx / d : 1) * 1.95, z = a.z + (d > 0.01 ? dz / d : 0) * 1.95; if (!blocked(x, z)) { p.pos.x = x; p.pos.z = z; }
      }
    }
  }
  function pin() { // nothing in the street moves the player or their car
    const k = run.keep, w = k.vehicle; P.pos.copy(k.pos); P.heading = k.heading; P.vel.set(0, 0, 0); P.speed = 0; P.health = k.health; P.armour = k.armour;
    if (w && !w.destroyed) { w.pos.x = k.car.pos.x; w.pos.z = k.car.pos.z; w.heading = k.car.heading; w.vel.x = w.vel.z = 0; w.speed = 0; w.yawRate = 0; if (w.ctrl) { w.ctrl.throttle = 0; w.ctrl.steer = 0; } }
    const m = G.missions?.run; if (m?.c && !m.c.held && m.c.timer !== null) m.c.timer += G.time.dt || 1 / 60; // the clock of a job waits too
  }
  function end() {
    const r = run, k = r.keep; run = null;
    if (k) {
      letGo(); view.on = false; view.who = view.line = ''; view.choice = null; view.hold = 0; if (r.last === 'out') view.fade = 1;
      for (const z of k.zones) try { G.traffic?.release?.(z); } catch { /* optional */ }
      for (const o of r.hidden) o.visible = true;
      if (P.character?.root) P.character.root.visible = true;
      for (const a of r.actors.values()) {
        say(a.ch, a.base, 0); G.characters.setFill?.(a.ch, 0); a.ch.lookAt(null);
        if (!a.own) { a.ch.act = null; continue; }
        if (a.ped && !a.ped.gone && a.ped.mission && a.seat === null) { a.ped.pos.x = a.x; a.ped.pos.z = a.z; a.ped.heading = a.h; }
        if (a.you || a.ped || a.seat !== null) a.ch.dispose(); else left.set(a.who, { ch: a.ch, x: a.x, z: a.z, y: a.y, h: a.h, sit: a.sit, anim: a.anim, t: 0 });
      }
      if (P.mode === 'cutscene') P.mode = k.mode;
      P.pos.copy(k.pos); P.heading = k.heading; P.vel.copy(k.vel); P.speed = k.speed;
      const w = k.vehicle; if (w && !w.destroyed && P.vehicle === w) { w.pos.x = k.car.pos.x; w.pos.z = k.car.pos.z; w.heading = k.car.heading; w.vel.copy(k.car.vel); w.speed = k.car.speed; }
      if (P.wanted !== k.wanted) G.wantedSys?.set?.(k.wanted);
      const e = r.spec.end; if (e) { if (P.vehicle) G.playerSys?.exitVehicle?.(true); G.playerSys?.teleport?.(e.x, e.z, e.heading ?? P.heading); }
      G.cameraSys?.direct?.(null); G.stats[`seen_${r.h.id}`] = 1;
      G.events.emit('scene:end', { id: r.h.id, result: r.h.result });
    }
    finish(r.h);
    if (!run && waiting.length) begin(waiting.shift());
  }
  function settle(from = 0) { for (const s of (run.spec.shots || []).slice(Math.max(0, from))) if (s.choice && run.h.result === null) run.h.result = pickAuto(s.choice); }
  // To the next question if one is still to come, or to the end. `force`: past the question too.
  function skip(force = false) {
    if (!run) return false;
    if (run.auto) { settle(); end(); return true; }
    if (run.spec.skippable === false && !force) return false;
    const list = run.spec.shots || [], asks = (k) => list[k].choice && !(k === run.i && run.over) && (list[k].if === undefined || list[k].if === run.h.result);
    if (!run.choosing && !force) for (let k = run.i; k < list.length; k++) if (asks(k)) { while (run.i < k) next(); ask(); return true; }
    if (run.choosing || force) settle(run.over ? run.i + 1 : run.i);
    end(); return true;
  }
  function ask() { const r = run; r.speaker = null; r.line = (r.shot.lines || []).length; view.who = view.line = ''; r.choosing = r.shot.choice; r.sel = 0; view.choice = { ...r.choosing, sel: 0 }; }
  function choose(k) {
    const o = (run?.choosing || talk?.choosing)?.options[k]; if (!o) return false;
    G.audio?.play?.('ui', {});
    if (run?.choosing) { run.h.result = o.id; run.choosing = null; run.over = true; view.choice = null; run.dur = run.st + 0.25; run.actors.get('player')?.ch.gesture('nod'); }
    else { talk.h.result = o.id; talk.choosing = null; letGo(); if (P.mode === 'foot') P.character?.gesture?.('nod'); endTalk(); }
    return true;
  }

  function step(dt) {
    const r = run, key = enter; enter = false; I.look.dx = I.look.dy = I.look.wheel = 0;
    r.t += dt; r.st += dt; pin();
    if (G.combat?.down?.kind || P.mode === 'dead' || P.mode === 'busted') return end();
    if (G.time.step % 6 === 0) hush();
    const L = r.shot.lines || [], can = r.spec.skippable !== false;
    // Space: a tap goes on, a long press leaves the scene.
    let tap = false;
    if (raw.down('jump')) { if (!r.used && can && (r.hold += dt) > 0.85) { r.hold = 0; r.used = true; view.hold = 0; skip(); return; } } else { tap = raw.released('jump') && !r.used; r.hold = 0; r.used = false; }
    view.canSkip = can; view.hold = clamp((r.hold - 0.12) / 0.7, 0, 1);
    const on = r.t > 0.2 && (tap || key || raw.pressed('interact') || raw.pressed('fire'));
    if (r.choosing) {
      const n = r.choosing.options.length, d = digit();
      if (raw.pressed('forward') || raw.pressed('left')) r.sel = (r.sel + n - 1) % n;
      if (raw.pressed('back') || raw.pressed('right')) r.sel = (r.sel + 1) % n;
      view.choice.sel = r.sel;
      if (d >= 0 && d < n) choose(d); else if (key || raw.pressed('interact') || (I.locked && raw.pressed('fire'))) choose(r.sel);
    } else if (r.line >= 0 && r.line < L.length) {
      r.lineT += dt; if (r.lineT >= r.lineDur && G.voice?.holding(view.line)) { r.lineDur += dt; r.dur += dt; } // not cut off in the middle of a word
      if (r.lineT >= r.lineDur + 0.12 || (on && r.lineT > 0.12)) { if (r.line + 1 < L.length) speak(r.line + 1); else { r.line = L.length; r.speaker = null; view.who = view.line = ''; if (on) r.dur = r.st; } }
    } else if (r.shot.choice && !r.over) ask();
    else if (r.st >= r.dur || on) { r.last = r.shot.fade; next(); if (run !== r) return; }
    const rest = r.dur - r.st;
    view.fade = r.shot.fade === 'out' && !r.choosing && r.line >= (r.shot.lines || []).length - 1 && rest < EDGE ? clamp(1 - rest / EDGE, view.fade, 1) : Math.max(0, view.fade - dt / EDGE);
    for (const a of r.actors.values()) act(a, dt);
    shoot(dt);
  }

  // ---------- talking in play ----------
  function startTalk(spec) {
    const h = handleFor(spec), t = { h, spec, auto: auto(), i: -1, e: null, choosing: null, t: 0, ped: null, was: '', phone: false };
    if (t.auto) { for (const l of spec.lines || []) G.ui?.subtitle?.(nameOf(l[0]), l[1]); if (spec.choice) h.result = pickAuto(spec.choice); }
    if (talk || (run && !run.auto)) chats.push(t); else openTalk(t);
    return h;
  }
  function openTalk(t) {
    talk = t; if (t.auto) return;
    const p = pedOf(t.spec.who, 9);
    if (p && !p.hostile && ['idle', 'walk', 'stroll', 'return', 'chat'].includes(p.state)) { t.ped = p; t.was = p.state === 'chat' ? 'idle' : p.state; p.state = 'chat'; p.partner = 'player'; p.chatT = 60; p.clip = ''; }
    if (!p && !left.has(t.spec.who) && P.mode === 'foot' && P.weapon === 'fist') t.phone = true; // nobody there: it is a call
  }
  function endTalk() {
    const t = talk; if (!t) return; talk = null; view.talk = null;
    if (t.e) t.e.t = 0;
    if (t.ped?.state === 'chat') { t.ped.state = t.was; t.ped.partner = null; t.ped.clip = ''; t.ped.character?.lookAt?.(null); }
    P.character?.lookAt?.(null); if (t.phone && P.character?.act === 'call') P.character.actD = P.character.actT + 0.3;
    if (chats.length) openTalk(chats.shift());
    finish(t.h);
  }
  function stepTalk(dt) {
    const t = talk; t.t += dt;
    if (t.auto) { if (t.t > 0.08) endTalk(); return; }
    if (P.mode === 'dead' || P.mode === 'busted') { t.h.onEnd = null; return endTalk(); }
    const p = t.ped, L = t.spec.lines || [];
    if (p) {
      p.chatT = 60; p.tx = toward(p.pos, P.pos); if (p.state !== 'chat' || p.dead) t.ped = null;
      if (P.mode === 'foot' && Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z) < 5) P.character?.lookAt?.(p.pos.x, p.pos.y + 1.55, p.pos.z);
      p.character?.lookAt?.(P.pos.x, P.pos.y + (P.vehicle ? 1.1 : 1.6), P.pos.z);
    }
    if (t.phone && P.mode === 'foot' && P.character && P.speed < 6 && P.character.act !== 'call') P.character.gesture('call');
    if (t.choosing) { const d = digit(); if (d >= 0) choose(d); return; }
    if (t.e && !t.e.done) { if (raw.pressed('interact') && G.ui?.hud?.subtitle === t.e) t.e.t = 0; return; }
    if (++t.i < L.length) { t.e = G.ui?.hud?.say?.(nameOf(L[t.i][0]), L[t.i][1], lineTime(L[t.i][1])) || { done: true }; return; }
    if (t.spec.choice) { t.choosing = t.spec.choice; view.talk = t.spec.choice; return; }
    letGo(); endTalk();
  }
  function banter(lines) { if (!lines?.length || (run && !run.auto)) return; for (const l of typeof lines[0] === 'string' ? [lines] : lines) G.ui?.subtitle?.(nameOf(l[0]), l[1], lineTime(l[1])); }
  // Whoever a subtitle belongs to is seen to say it: lips and hands.
  let lipsOf = null, lipsBase = null, gestT = 0;
  function lips(dt) {
    const s = G.ui?.hud?.subtitle, who = s?.who || null, ch = !who ? null : isYou(who) ? P.character : pedOf(who, 25)?.character || left.get(who)?.ch || null;
    if (ch !== lipsOf || ch?.disposed) { if (lipsOf && !lipsOf.disposed) say(lipsOf, lipsBase, 0); lipsOf = ch; if (ch) { const e = faceOf(ch); lipsBase = [e[7], e[5]]; } gestT = 0.1; }
    if (!ch) return;
    say(ch, lipsBase, s.t > 0.35 ? chatter(G.time.t, who.length) : 0);
    if ((gestT -= dt) <= 0 && !ch.act && !(ch === P.character && (P.mode !== 'foot' || P.aiming || P.inCover || P.speed > 2))) { ch.gesture(TALKS[Math.floor(G.time.t * 1.7) % 5]); gestT = 0.5; }
  }
  // Those left standing after a scene, until nobody is looking.
  function linger(dt) {
    for (const [who, a] of left) {
      a.t += dt; const dx = a.x - P.pos.x, dz = a.z - P.pos.z, d = Math.hypot(dx, dz), e = G.camera.matrixWorld.elements, behind = (a.x - e[12]) * e[8] + (a.z - e[14]) * e[10] > 1;
      if (pedOf(who) || d > 45 || (behind && d > 9 && a.t > 4) || a.t > 90) { a.ch.dispose(); left.delete(who); continue; }
      a.ch.play(a.anim === 'sit' ? (a.sit ? 'sit' : 'sitGround') : CLIP[a.anim] || 'idle', { fade: 0.3 });
      if (a.anim !== 'sit' && a.anim !== 'lean' && d < 5 && d > 0.3) { a.h = wrap(a.h + clamp(wrap(toward(a, P.pos) - a.h), -2.5 * dt, 2.5 * dt)); a.ch.lookAt(P.pos.x, P.pos.y + 1.5, P.pos.z); } else a.ch.lookAt(null);
      a.ch.setPose(a.x, (a.y ?? ground(a.x, a.z)) + (a.sit ? 0.45 : 0), a.z, a.h); a.ch.update(dt, 0);
    }
  }

  const api = {
    play, talk: startTalk, banter, skip, choose, lookOf, view,
    get active() { return run ? run.h : null; }, get talking() { return talk ? talk.h : null; },
    // Everything called off: a loaded game, an abandoned job.
    clear() { waiting.length = chats.length = 0; if (talk) { talk.h.onEnd = null; endTalk(); } if (run) { run.h.onEnd = null; run.spec = { ...run.spec, end: null }; end(); } },
    // For the harness: where each actor's face is in the picture (−1..1), how far off, and what it does.
    faces() { G.camera.updateMatrixWorld(); return run ? [...run.actors.values()].map((a) => { a.ch.face(v); const d = v.distanceTo(G.camera.position); v.project(G.camera); return { who: nameOf(a.who), x: +v.x.toFixed(2), y: +v.y.toFixed(2), front: v.z < 1, d: +d.toFixed(2), mouth: +a.mouth.toFixed(2), act: a.ch.act, clip: a.ch.clip, detail: a.ch.detail }; }) : []; },
    get state() { return run ? { id: run.h.id, shot: run.i, line: run.line, speaker: run.speaker, choosing: !!run.choosing, auto: run.auto } : null; },
    update(dt) {
      if (stale.size) for (const a of stale) if (!raw.down(a)) stale.delete(a);
      if (run && !run.auto) { step(dt); return; }
      if (run && (run.t += dt) > 0.08) { settle(); end(); }
      if (view.fade > 0) view.fade = Math.max(0, view.fade - dt / EDGE);
      if (talk) stepTalk(dt); else if (chats.length) openTalk(chats.shift());
      if (lipsOf || G.ui?.hud?.subtitle) lips(dt);
      if (left.size) linger(dt);
    },
  };
  G.scenes = api;
  G.events.on('mission:failed', () => { chats.length = 0; if (talk && !talk.auto) { talk.h.onEnd = null; endTalk(); } });
  return api;
}

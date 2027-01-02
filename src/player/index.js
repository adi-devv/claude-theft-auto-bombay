// G.playerSys: on-foot control, entering and leaving vehicles, driving input, and the poses
// for aiming, cover, melee, being hit, wasted and busted. Contract: sections 4.3 and 4.4.
import { createExtras } from './extras.js';
import * as THREE from 'three';
import { createCharacters } from './characters.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
const ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const R = 0.32;                       // player collision radius
const GRIPS = { scooter: [0.267, 0.993, -0.315], bike: [0.31, 1.043, -0.345] }; // the right handlebar grip, in the vehicle's frame
const WALK = 1.4, RUN = 3.05, SPRINT = 6.95, AIM = 1.4, COVER = 1.3; // 5, 11 and 25 km/h
import { LONG, WEAPONS } from '../combat/weapons.js';
import { createEating } from './eating.js';
import { createSwim } from './swim.js';
import { GRAB, LET_GO, createVictim, standAt, pullTime, gripPoints, handleAt, gapTo } from './haul.js';

export default function create(G) {
  const P = G.player, I = G.input;
  let ch = null, seq = null, down = null;
  let vy = 0, airborne = false, holdT = 0, punchT = 0, fireT = 0, reloadT = 0, jumpCd = 0, windT = 0, mark = null, lightState = null, fallFrom = 0, coverShape = null, walkKey = false, seat = null, sitCd = 0;
  const lean = { f: 0, s: 0, pf: 0, ps: 0 }; // body lean into acceleration and turns, radians
  const safe = { x: P.pos.x, z: P.pos.z, h: P.heading, t: 0 };
  const prev = { x: P.pos.x, y: 0, z: P.pos.z, h: P.heading };
  const stage = { x: 0, y: 0, z: 0, h: 0 }; // where the figure's feet are worked out
  const vis = { h: P.heading };       // heading as drawn
  const res = {}, found = [], tmp = new THREE.Vector3(), q4 = new THREE.Quaternion(), eul = new THREE.Euler(0, 0, 0, 'YXZ');
  const counters = { enters: 0, exits: 0, pullOuts: 0, bails: 0 };
  const gy = (x, z, y = P.pos.y) => G.world.groundY(x, z, y) ?? 0; // y: on the tracks under a bridge, or on the bridge
  const clutch = { R: new THREE.Vector3(), L: new THREE.Vector3(), wR: 0, wL: 0 }, spot = { o: 0, z: 0 }; // where the hands are kept while somebody is dragged out
  const syncPrev = () => { prev.x = P.pos.x; prev.y = P.pos.y; prev.z = P.pos.z; prev.h = P.heading; vis.h = P.heading; lean.f = lean.s = lean.pf = lean.ps = 0; };
  const hurt = (amount, by, kind) => { if (G.combat?.damagePlayer) G.combat.damagePlayer(amount, { by, kind }); else if (!P.god) P.health = Math.max(0, P.health - amount); };
  const arm = () => WEAPONS[P.weapon] || WEAPONS.fist, gun = () => !arm().melee && !arm().thrown && P.weapons[P.weapon]?.owned; // a gun, not a stick or a bottle
  const eating = createEating(G); let loading = false;
  const swim = createSwim(G, P, { ch: () => ch, gy, safe, hurt, teleport: (x, z, h) => teleport(x, z, h), camYaw: () => camYaw(), collide: () => collide(), settle() { vy = 0; airborne = false; windT = punchT = reloadT = 0; mark = null; lean.f = lean.s = 0; } });

  // ---------- on foot ----------
  function collide(skip = null) {
    const C = G.world.colliders;
    if (C) { C.resolveCircle(P.pos.x, P.pos.z, R, P.pos.y + 0.5, res); if (res.hit) { P.pos.x = res.x; P.pos.z = res.z; const vn = P.vel.x * res.nx + P.vel.z * res.nz; if (vn < 0) { P.vel.x -= vn * res.nx; P.vel.z -= vn * res.nz; } } }
    for (const v of G.vehicles) {
      if (v === skip) continue;
      const dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, rr = v.radius + R;
      if (dx * dx + dz * dz > rr * rr || Math.abs(P.pos.y - v.pos.y) > 1.2) continue;
      const c = Math.cos(v.heading), s = Math.sin(v.heading), lx = dx * c + dz * s, lz = -dx * s + dz * c, ox = v.hx + R - Math.abs(lx), oz = v.hz + R - Math.abs(lz);
      if (ox <= 0 || oz <= 0) continue;
      const px = ox < oz ? Math.sign(lx || 1) * ox : 0, pz = ox < oz ? 0 : Math.sign(lz || 1) * oz;
      P.pos.x += px * c - pz * s; P.pos.z += px * s + pz * c;
    }
    for (const p of G.peds) {
      if (!p?.pos || p.state === 'dead' || p.health <= 0 || p.vehicle) continue;
      const dx = P.pos.x - p.pos.x, dz = P.pos.z - p.pos.z, d2 = dx * dx + dz * dz, rr = R + (p.radius || 0.3) * 0.8;
      if (d2 < rr * rr && d2 > 1e-6 && Math.abs(p.pos.y - P.pos.y) < 1.5) { const d = Math.sqrt(d2), k = (rr - d) * 0.6; P.pos.x += (dx / d) * k; P.pos.z += (dz / d) * k; }
    }
    const b = G.world.bounds; if (b && P.pos.x > b.minX - 60 && P.pos.x < b.maxX + 60) { P.pos.x = clamp(P.pos.x, b.minX, b.maxX); P.pos.z = clamp(P.pos.z, b.minZ, b.maxZ); }
  }

  function vertical(dt) {
    const g = swim.floor(P.pos.x, P.pos.z), d = g - P.pos.y;
    if (airborne || d < -0.45) {
      if (!airborne) { airborne = true; vy = 0; fallFrom = P.pos.y; }
      vy -= 13 * dt; P.pos.y += vy * dt;
      if (P.pos.y <= g) { const drop = fallFrom - g; P.pos.y = g; airborne = false; vy = 0; ch.land(clamp(0.65 + drop * 0.2, 0.65, 1.3)); if (drop > 2.4) { const n = Math.round(Math.pow(drop - 2, 1.35) * 7); knock(clamp(drop * 0.12, 0.2, 1.4)); hurt(n, null, 'fall'); G.audio?.play?.('thud', { x: P.pos.x, z: P.pos.z, gain: clamp(drop * 0.16, 0.4, 1) }); G.stats.falls = (G.stats.falls || 0) + 1; G.events.emit('player:fell', { drop, damage: n }); } }
    } else P.pos.y += clamp(d, -4 * dt, 5 * dt); // kerbs and steps
  }

  const camYaw = () => (typeof G.cameraSys?.yaw === 'number' ? G.cameraSys.yaw : P.heading);

  function foot(dt) {
    if (down) return downed(dt);
    if (seat) return seated(dt);
    if (swim.step(dt, airborne)) { api.prompt = swim.climb ? { key: 'Space', text: 'Climb out' } : null; near = null; if (swim.on && I.pressed('enterExit')) tryEnter(); return; }
    const own = !!G.cameraSys?.first; // seen from the player's own eyes the body faces where they look
    const mx = I.axis('moveX'), my = I.axis('moveY'), moving = mx !== 0 || my !== 0;
    punchT -= dt; fireT -= dt; reloadT -= dt; jumpCd -= dt;
    P.aiming = !!gun() && (I.down('aim') || fireT > 0);
    P.sprinting = moving && (!own || my > 0) && I.down('sprint') && !P.aiming && !P.inCover;
    holdT = moving ? holdT + dt : 0;
    let sp = !moving ? 0 : P.aiming ? AIM : P.inCover ? COVER : P.sprinting ? SPRINT : walkKey || holdT < 0.16 ? WALK : RUN;
    const deep = Math.max(G.world.floodDepth?.(P.pos.x, P.pos.z) || 0, P.pos.y < -1.55 && G.world.surface(P.pos.x, P.pos.z) === 'water' ? swim.wading() : 0); if (deep > 0.05) sp *= 1 - 0.72 * Math.min(1, (deep - 0.05) / 0.4); // wading
    if (P.talking) sp = 0; if (punchT > 0) sp *= 0.25; if (eating.active) sp = Math.min(sp, WALK * 0.7); if (reloadT > 0) sp = Math.min(sp, RUN * 0.7);
    const dir = camYaw() + Math.atan2(mx, my), was = Math.hypot(P.vel.x, P.vel.z), h0 = P.heading;
    let v = was;
    if (P.aiming || P.inCover || airborne || own) { // strafing: the body faces the aim, the feet go anywhere
      const tx = Math.sin(dir) * sp, tz = -Math.cos(dir) * sp, acc = (airborne ? (moving && was < 3 ? 12 : 2.5) : moving ? 9 : 11) * dt, dx = tx - P.vel.x, dz = tz - P.vel.z, dl = Math.hypot(dx, dz);
      if (dl > acc) { P.vel.x += (dx / dl) * acc; P.vel.z += (dz / dl) * acc; } else { P.vel.x = tx; P.vel.z = tz; }
      const want = P.aiming || own ? camYaw() : Math.hypot(P.vel.x, P.vel.z) > 0.25 ? Math.atan2(P.vel.x, -P.vel.z) : P.heading, rate = (P.aiming || own ? 14 : 8) * dt;
      P.heading = wrap(P.heading + clamp(wrap(want - P.heading) * Math.min(1, dt * 14), -rate, rate));
    } else { // momentum: speed along the way the body is going, which can only turn so fast
      let go = was > 0.3 ? Math.atan2(P.vel.x, -P.vel.z) : P.heading;
      const d = moving ? wrap(dir - go) : 0, back = Math.abs(d) > 2.1 && was > 1.6;
      if (back) v = Math.max(0, v - 10.5 * dt); // plant and brake before turning round
      else {
        const rate = (was < 0.6 ? 9.5 : 8.5 - 4.6 * Math.min(1, was / SPRINT)) * dt;
        go = wrap(go + clamp(d * Math.min(1, dt * 13), -rate, rate));
        const target = sp * (1 - 0.45 * Math.min(1, Math.abs(d) / 1.4));
        if (v < target) v = Math.min(target, v + (P.sprinting ? 7.2 : 4.9) * (1 - 0.62 * v / Math.max(sp, 0.1)) * Math.min(1, 0.35 + holdT * 5) * dt);
        else v = Math.max(target, v - (moving ? 4.5 : 5.2 + 1.1 * v) * dt);
      }
      P.vel.x = Math.sin(go) * v; P.vel.z = -Math.cos(go) * v;
      const want = v > 0.05 ? go : P.heading; P.heading = wrap(P.heading + clamp(wrap(want - P.heading), -12 * dt, 12 * dt));
    }
    v = Math.hypot(P.vel.x, P.vel.z);
    const k = 1 - Math.exp(-6 * dt), turn = wrap(P.heading - h0) / dt;
    lean.f += (clamp((v - was) / dt * 0.016, -0.12, 0.09) * (P.aiming ? 0.3 : 1) - lean.f) * k; lean.s += (clamp(turn * v * 0.0075, -0.13, 0.13) - lean.s) * k;
    if (I.pressed('jump') && !airborne && jumpCd <= 0 && !P.inCover) { windT = 0.12; jumpCd = 0.95; ch.play('jump', { fade: 0.05, restart: true }); }
    else if (windT > 0 && (windT -= dt) <= 0 && !airborne) { airborne = true; vy = moving && lowBy() ? 5 : 4.4; fallFrom = P.pos.y; } // off the ground once the knees have bent
    P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt;
    collide(); vertical(dt);
    v = Math.hypot(P.pos.x - prev.x, P.pos.z - prev.z) / dt; P.speed = v; // what was really covered
    cover(); lunge(dt);
    if (I.pressed('fire') && !gun() && punchT <= 0 && !airborne && (arm().melee || P.weapons[P.weapon].clip > 0)) {
      const w = arm(); punchT = w.interval;
      if (w.thrown) { P.heading = camYaw(); ch.play('throwOver', { fade: 0.06, restart: true }); } else { if (!moving && !own) faceTarget(); mark = w.id === 'fist' ? aimBlow(w) : null; ch.mark = mark?.character || null; ch.play(w.swing, { fade: 0.06, restart: true, speed: w.id === 'lathi' ? 1.05 : 1 }); }
    }
    const busyLoading = gun() && !!G.combat?.reloading;
    if (busyLoading && !loading) { reloadT = arm().reload; ch.play('reload', { fade: 0.12, restart: true, speed: 1.3 / reloadT }); } else if (!busyLoading && loading) reloadT = Math.min(reloadT, 0.05);
    loading = busyLoading; ch.gripped = !!(arm().melee && P.weapon !== 'fist') || !!arm().thrown;
    ch.aimPitch = G.cameraSys?.pitch ?? 0; ch.carry = gun() && LONG[P.weapon] ? 'long' : null;
    // Clip selection; one-shots run to their end.
    const one = windT > 0 || punchT > 0 || reloadT > 0 || airborne || (ch.clip === 'hit' && !ch.finished) || (ch.clip.startsWith('fire') && !ch.finished) || (eating.active && ch.clip === 'eat');
    if (!one) {
      if (P.aiming) ch.play(LONG[P.weapon] ? 'aimLong' : 'aimPistol', { fade: P.inCover ? 0.26 : 0.14 });
      else if (P.inCover) ch.play(coverEnd ? 'coverHigh' : 'cover', { fade: 0.28 });
      else ch.play(v < 0.3 ? 'idle' : v < 2.1 ? 'walk' : v < 4.2 ? 'run' : 'sprint', { fade: v < 0.3 ? 0.36 : 0.26 });
    }
    if (I.pressed('enterExit') && !airborne) tryEnter();
    offerSeat();
    if (!airborne && G.time.t - safe.t > 0.5 && G.world.surface(P.pos.x, P.pos.z) !== 'water') { safe.t = G.time.t; safe.x = P.pos.x; safe.z = P.pos.z; safe.h = P.heading; }
  }

  // ---------- sitting on walls and benches ----------
  // Where one would sit on a collider: the nearest point along it, looking at the water if
  // there is any on either side, else away from a bench's back (its heading).
  function seatOn(s) {
    const c = Math.cos(s.rot), n = Math.sin(s.rot), dx = P.pos.x - s.x, dz = P.pos.z - s.z, lx = dx * c + dz * n, lz = -dx * n + dz * c, along = s.hx > s.hz, wall = s.tag !== 'bench';
    const qx = along ? clamp(lx, -s.hx + 0.3, s.hx - 0.3) : 0, qz = along ? 0 : clamp(lz, -s.hz + 0.3, s.hz - 0.3);
    if (Math.hypot(lx - clamp(lx, -s.hx, s.hx), lz - clamp(lz, -s.hz, s.hz)) > 1.3) return null;
    const x = s.x + qx * c - qz * n, z = s.z + qx * n + qz * c, h = along ? s.rot : s.rot + Math.PI / 2;
    const wet = (a, m) => { for (const d of m) if (G.world.surface(x + Math.sin(a) * d, z - Math.cos(a) * d) === 'water') return d; return 1e3; };
    const reach = wall ? [1.5, 3, 5, 8, 12, 18] : [6, 12, 20, 30, 45], a = wet(h, reach), b = wet(h + Math.PI, reach);
    const face = a < b ? h : b < a ? h + Math.PI : wall ? Math.atan2(x - P.pos.x, -(z - P.pos.z)) : h, g = gy(P.pos.x, P.pos.z);
    return { x: x + Math.sin(face) * 0.06, z: z - Math.cos(face) * 0.06, y: !wall && s.y1 > g + 0.62 ? g + 0.38 : s.y1, face: wrap(face), wall };
  }
  let near = null;
  let boardable = null;
  function offerSeat() {
    const M = G.missions?.prompt; sitCd -= 1 / 60;
    if (offerTrain(M)) { near = null; return; }
    if (G.time.step % 6 === 0) {
      near = null; let bd = 9; const C = G.world.colliders;
      if (C && P.mode === 'foot' && !airborne && !P.aiming && P.speed < 4.5) for (const s of C.query(P.pos.x, P.pos.z, 1.35, found)) { if (s.type !== 'box' || !(s.tag === 'parapet' || s.tag === 'bench' || s.tag === 'seawall')) continue; const q = seatOn(s); if (!q || q.y - P.pos.y > 1.05) continue; const d = Math.hypot(q.x - P.pos.x, q.z - P.pos.z); if (d < bd) { bd = d; near = q; } }
    }
    api.prompt = near && !(M?.key) ? { key: 'E', text: 'Sit' } : M?.text === 'Sit' && near ? api.prompt : null;
    if (M && !M.action) { if (near && !M.key) { M.key = 'E'; M.text = 'Sit'; } else if (!near && M.text === 'Sit') M.key = M.text = ''; }
    if (near && I.pressed('interact') && !M?.action && sitCd <= 0) {
      seat = { ...near, t: 0, up: 0, fx: P.pos.x, fy: P.pos.y, fz: P.pos.z, fh: P.heading }; near = null; api.prompt = null; if (M?.text === 'Sit') M.key = M.text = '';
      P.sitting = true; P.inCover = P.aiming = P.sprinting = false; P.vel.set(0, 0, 0); ch.play('sit', { fade: 0.55 });
    }
  }
  // ---------- local trains ---------- (G.trains is LIFE's; it carries the player while aboard)
  function offerTrain(M) {
    const T = G.trains;
    if (!T?.nearestBoardable) return false;
    if (G.time.step % 6 === 0) boardable = P.mode === 'foot' && !airborne && !P.aiming ? T.nearestBoardable(P.pos.x, P.pos.z, 3) : null;
    if (!boardable) return false;
    api.prompt = M?.key && M.action ? null : { key: 'E', text: 'Board' };
    if (I.pressed('interact') && !(M?.key && M.action) && T.board?.(boardable)) { boardable = null; api.prompt = null; P.inCover = P.sprinting = false; P.vel.set(0, 0, 0); P.speed = 0; lean.f = lean.s = 0; ch.play('hang', { fade: 0.35 }); syncPrev(); }
    return true;
  }
  function riding() {
    const T = G.trains, tr = P.train;
    ch.play(G.cameraSys?.trainView === 1 ? 'sit' : 'hang', { fade: 0.3 }); P.speed = 0; P.aiming = P.inCover = P.sprinting = false;
    const open = !!(tr && tr.doorsOpen);
    api.prompt = open ? { key: 'E', text: 'Get off' } : null;
    if (open && (I.pressed('interact') || I.pressed('enterExit')) && T?.alight?.()) { api.prompt = null; if (P.mode === 'train') P.mode = 'foot'; ch.play('idle', { fade: 0.25 }); syncPrev(); }
    if (!T || !tr) { P.mode = 'foot'; api.prompt = null; ch.play('idle'); }
  }
  function seated(dt) {
    const s = seat; s.t += dt; P.vel.set(0, 0, 0); P.speed = 0; P.aiming = P.sprinting = false; lean.f *= 0.85; lean.s *= 0.85;
    if (!s.up && s.t > 0.5 && (I.axis('moveX') || I.axis('moveY') || I.pressed('jump') || I.pressed('interact') || I.pressed('enterExit'))) { s.up = 1; s.t = 0; ch.play('idle', { fade: 0.45 }); }
    const w = s.up ? 1 - ease(s.t / 0.55) : ease(s.t / 0.6), hop = Math.sin(Math.PI * w) * 0.12;
    P.pos.set(s.fx + (s.x - s.fx) * w, s.fy + (s.y - s.fy) * w + hop, s.fz + (s.z - s.fz) * w); P.heading = wrap(s.fh + wrap(s.face - s.fh) * w);
    if (!s.up && s.t > 0.6) { ch.play('sit'); if (P.health > 0 && P.health < 65) P.health = Math.min(65, P.health + 1.5 * dt); } // sitting down for a rest helps a little; the rest has to be eaten
    if (s.up && s.t >= 0.55) { leaveSeat(); P.pos.y = gy(P.pos.x, P.pos.z); }
  }
  function leaveSeat() { seat = null; P.sitting = false; sitCd = 0.4; vy = 0; airborne = false; }

  function faceTarget() {
    let best = 2.4, bh = null;
    for (const p of G.peds) { if (!p?.pos || p.state === 'dead') continue; const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, d = Math.hypot(dx, dz); if (d < best) { best = d; bh = Math.atan2(dx, -dz); } }
    if (bh !== null && Math.abs(wrap(bh - P.heading)) < 2) P.heading = bh;
  }

  // Who a bare-handed blow will reach (combat/index.js picks the same way when it lands), and the step
  // in that takes the fist there. Stops short of anything solid.
  function aimBlow(w) {
    let best = null, bd = w.range; const fx = Math.sin(P.heading), fz = -Math.cos(P.heading);
    for (const p of G.peds) { if (!(p.health > 0)) continue; const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, d = Math.hypot(dx, dz); if (d < bd && (d < 0.5 || (dx * fx + dz * fz) / d > Math.cos(w.arc))) { bd = d; best = p; } }
    return best;
  }
  function lunge(dt) {
    if (!mark) return; const left = punchT - (arm().interval - 0.1), dx = mark.pos.x - P.pos.x, dz = mark.pos.z - P.pos.z, d = Math.hypot(dx, dz);
    if (left <= -dt || punchT <= 0 || d < 0.1) { if (punchT <= 0) mark = null; return; }
    P.heading = wrap(P.heading + wrap(Math.atan2(dx, -dz) - P.heading) * 0.4);
    const gap = d - 0.66, s = gap > 0 ? Math.min(gap, (gap * dt) / Math.max(dt, left)) : 0, x = P.pos.x + (dx / d) * s, z = P.pos.z + (dz / d) * s;
    if (s > 0 && !G.world.colliders?.blocked(x, z, 0.25, P.pos.y + 0.5)) { P.pos.x = x; P.pos.z = z; collide(); }
  }

  const COVER_GAP = 0.68;
  let coverEnd = 0;
  // A wall or pillar taller than a person, close by and near one of its ends: which way that end is
  // (−1 left, 1 right, for somebody facing where the camera does); 0 when there is none.
  function corner() {
    const C = G.world.colliders; if (!C) return 0; C.query(P.pos.x, P.pos.z, 0.8, found);
    for (const s of found) {
      if (s.low || !s.hx || !s.hz || s.y1 < P.pos.y + 1.7 || (s.y0 || 0) > P.pos.y + 0.8) continue;
      const c = Math.cos(s.rot || 0), n = Math.sin(s.rot || 0), dx = P.pos.x - s.x, dz = P.pos.z - s.z, lx = dx * c + dz * n, lz = -dx * n + dz * c, ex = Math.abs(lx) - s.hx, ez = Math.abs(lz) - s.hz;
      const along = ez > ex, l = along ? lx : lz, h = along ? s.hx : s.hz; if (h - Math.abs(l) > 1.1 || Math.min(ex, ez) > 0 || Math.max(ex, ez) > 0.85) continue;
      const e = Math.sign(l) || 1, wx = along ? c * e : -n * e, wz = along ? n * e : c * e, yaw = camYaw(), d = wx * Math.cos(yaw) + wz * Math.sin(yaw);
      if (Math.abs(d) > 0.3 && !C.blocked?.(P.pos.x + wx * 1.4, P.pos.z + wz * 1.4, 0.2)) return Math.sign(d);
    }
    return 0;
  }
  // How high the shelter is where the player is: a car is lower at its bonnet and boot.
  function coverTop(s, v) {
    if (s) return s.y1 - P.pos.y; if (!v) return null;
    const c = Math.cos(v.heading), n = Math.sin(v.heading), lz = -(P.pos.x - v.pos.x) * n + (P.pos.z - v.pos.z) * c, H = v.spec.height || 1.45;
    return (v.y || 0) - P.pos.y + (H < 1.75 && Math.abs(lz) > v.hz * 0.52 ? H * 0.66 : H);
  }
  // Cover: crouch behind a `low` collider within reach, or stand in behind the corner of a tall one.
  function cover() {
    ch.coverTop = null; ch.coverSide = coverEnd = 0; coverStep(); if (!P.inCover) return;
    const s = lowBy(), v = s ? null : nearVehicle(); ch.coverTop = coverTop(s, v); if (ch.coverTop === null || ch.coverTop > 1.75) { coverEnd = ch.coverSide = corner(); if (coverEnd) ch.coverTop = null; }
  }
  const lowBy = () => { const C = G.world.colliders; if (!C) return null; C.query(P.pos.x, P.pos.z, 1.0, found); return found.find((s) => s.low && s.y1 > P.pos.y + 0.4) || null; };
  function coverStep() {
    const near = () => lowBy() || nearVehicle() || corner() || null;
    if (I.pressed('cover')) { if (P.inCover) P.inCover = false; else { coverShape = near(); P.inCover = !!coverShape; } }
    else if (P.inCover && (P.sprinting || I.pressed('jump') || !near())) P.inCover = false;
    if (!P.inCover) return; // knees, elbows and a leaning trunk need more room than somebody walking past
    const v = nearVehicle(); if (!v) return;
    const c = Math.cos(v.heading), s = Math.sin(v.heading), dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, lx = dx * c + dz * s, lz = -dx * s + dz * c, ox = v.hx + COVER_GAP - Math.abs(lx), oz = v.hz + COVER_GAP - Math.abs(lz);
    if (ox <= 0 || oz <= 0) return; const px = ox < oz ? Math.sign(lx || 1) * Math.min(ox, 0.03) : 0, pz = ox < oz ? 0 : Math.sign(lz || 1) * Math.min(oz, 0.03);
    P.pos.x += px * c - pz * s; P.pos.z += px * s + pz * c; collide();
  }
  const nearVehicle = () => { const v = G.vehicleSys?.nearest?.(P.pos.x, P.pos.z, 1.0, (q) => Math.abs(q.speed) < 0.5 && !q.spec.twoWheeler); return v || null; };

  function offSeat() { P.pos.set(seat.fx, seat.fy, seat.fz); leaveSeat(); }
  // Knocked down: slide, lie, get up.
  function knock(time = 0.6, vx = 0, vz = 0, up = 0) { if (P.mode === 'dead' || P.mode === 'busted') return; if (seat) offSeat(); down = { t: 0, lie: 0.75 + time, up: false }; P.vel.x = vx; P.vel.z = vz; if (up) { airborne = true; vy = up; fallFrom = P.pos.y; } P.inCover = P.aiming = false; ch.play('fall', { fade: 0.1, restart: true }); }
  function downed(dt) {
    down.t += dt; const k = Math.max(0, 1 - (airborne ? 0.2 : 3.6) * dt); P.vel.x *= k; P.vel.z *= k;
    P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt; collide(); vertical(dt);
    P.speed = Math.hypot(P.vel.x, P.vel.z);
    if (!down.up && down.t > down.lie && P.speed < 1.2 && P.health > 0) { down.up = true; down.t0 = down.t; ch.play('getUp', { fade: 0.15, restart: true }); }
    if (down.up && down.t - down.t0 > 1.1) { down = null; P.vel.set(0, 0, 0); }
  }

  // ---------- vehicles ----------
  function tryEnter() {
    let v = G.vehicleSys?.nearest?.(P.pos.x, P.pos.z, 3.6, (q) => !q.spec.water && !q.destroyed && !q.sunk && Math.abs(q.speed) < 7);
    if (!v) { let bd = 5; for (const q of G.vehicles) if (q.spec.water && !q.destroyed && !q.sunk && Math.abs(q.speed) < 4) { const d = hullDist(q, P.pos.x, P.pos.z); if (d < bd) { bd = d; v = q; } } } // boats: 5 m from the hull
    if (!v) return;
    if (v.tipped) { if (Math.hypot(v.vel.x, v.vel.z) < 1) { v.right(); ch.play('pullOut', { restart: true }); punchT = 0.8; } return; }
    enterVehicle(v);
  }
  const doorSide = (v) => Math.sign(v.spec.door?.[0]) || 1;
  const hullDist = (v, x, z) => { const c = Math.cos(v.heading), s = Math.sin(v.heading), dx = x - v.pos.x, dz = z - v.pos.z, lx = Math.abs(dx * c + dz * s) - v.hx, lz = Math.abs(-dx * s + dz * c) - v.hz; return Math.hypot(Math.max(0, lx), Math.max(0, lz)); };
  // Nearest dry, open spot within `max` metres of a boat's hull.
  function shoreSpot(v, max = 8) {
    const C = G.world.colliders, dry = (x, z) => G.world.surface(x, z) !== 'water' && gy(x, z) > -0.4 && !C?.blocked(x, z, R, gy(x, z) + 0.5);
    let best = null, bd = 1e9;
    for (let r = 1; r < v.hz + max; r += 0.75) for (let k = 0, n = Math.max(8, Math.ceil(r * 3)); k < n; k++) { const a = (k / n) * Math.PI * 2, x = v.pos.x + Math.sin(a) * r, z = v.pos.z + Math.cos(a) * r, d = hullDist(v, x, z); if (d < max && d < bd && dry(x, z)) { bd = d; best = { x, z, side: 0 }; } }
    return best;
  }

  function enterVehicle(v, instant = false) {
    if (!v || v.destroyed || v.removed) return false;
    if (P.vehicle && P.vehicle !== v) exitVehicle(true);
    if (seq?.v && seq.v !== v) seq.v.doorTarget = 0;
    down = null; P.inCover = P.aiming = P.sprinting = false;
    if (instant) { if (v.driver && v.driver !== 'player') v.driver = null; seq = null; return board(v); }
    if (P.mode !== 'foot') return false;
    if (seat) offSeat();
    if (v.spec.water) { if (v.driver && v.driver !== 'player') return false; if ((v.tags.has('parked') || v.tags.has('moored')) && !v.tags.has('mission') && !v.tags.has('owned')) G.events.emit('crime', { type: 'theft', severity: 1, x: v.pos.x, z: v.pos.z, by: 'player' }); seq = null; return board(v); }
    P.mode = 'entering';
    seq = { kind: 'enter', v, phase: 'walk', t: 0, total: 0, side: doorSide(v), style: v.spec.twoWheeler ? 'bike' : v.spec.seat[0][1] > 0.95 ? 'high' : 'car', out: false, victim: null, from: null };
    return true;
  }
  function board(v) {
    swim.reset();
    P.mode = 'driving'; P.vehicle = v; v.driver = 'player'; v.occupants = Math.max(1, v.occupants); v.wake(); v.doorTarget = 0; v.ai.playerTook = true;
    Object.assign(v.ctrl, { throttle: 0, brake: 0, steer: 0, handbrake: false, horn: false, indicator: 0 });
    v.tags.delete('parked');
    lightState = null; seq = null;
    ch.bike = v.spec.twoWheeler; ch.play(v.spec.twoWheeler ? 'sitBike' : 'sitCar', { fade: 0.12 });
    syncToVehicle(); counters.enters++;
    G.events.emit('player:enterVehicle', { vehicle: v });
    return true;
  }

  function doorPoint(v, side, out) { const c = Math.cos(v.heading), s = Math.sin(v.heading), lx = side * Math.abs(v.spec.door[0]), lz = v.spec.door[1]; return out.set(v.pos.x + lx * c - lz * s, 0, v.pos.z + lx * s + lz * c); }

  function entering(dt) {
    const v = seq.v, s = v.spec; seq.t += dt; seq.total += dt;
    if (v.destroyed || v.removed || v.sunk) { cancelEnter(); return; }
    v.ctrl.throttle = 0; v.ctrl.brake = 1; v.ctrl.steer = 0; // hold it while we climb in
    const side = seq.side, D = doorPoint(v, side, tmp), face = v.heading - side * Math.PI / 2;
    // With somebody at the wheel the player stands behind the door's edge, clear of its swing and of whoever comes out.
    const aside = seq.style !== 'bike' && ((v.driver && v.driver !== 'player') || seq.out), tx = aside ? v.hx + 0.4 : Math.abs(s.door[0]), tz = s.door[1] + (aside ? 0.55 : 0);
    const put = (o, x, z) => { const c = Math.cos(v.heading), n = Math.sin(v.heading); o.x = v.pos.x + x * side * c - z * n; o.z = v.pos.z + x * side * n + z * c; return o; };
    if (aside) put(D, tx, tz);
    if (seq.phase === 'walk') {
      if (I.pressed('jump') || (seq.total > 0.4 && (I.pressed('forward') || I.pressed('back') || I.pressed('left') || I.pressed('right')))) { cancelEnter(); return; }
      if (Math.hypot(v.vel.x, v.vel.z) > 6) { cancelEnter(); return; }
      // Walk round the body rather than through it.
      const c = Math.cos(v.heading), sn = Math.sin(v.heading), dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, lx = dx * c + dz * sn, lz = -dx * sn + dz * c;
      let gx = side * tx, gz = tz;
      if (lx * side < v.hx + 0.1) { const end = lz - tz * 0.3 < 0 ? -1 : 1; if (Math.abs(lz) < v.hz + 0.42) { gx = Math.sign(lx || -side) * Math.max(Math.abs(lx), v.hx + 0.42); gz = end * (v.hz + 0.6); } else { gx = side * (v.hx + 0.5); gz = end * (v.hz + 0.6); } }
      const wx = v.pos.x + gx * c - gz * sn, wz = v.pos.z + gx * sn + gz * c, ex = wx - P.pos.x, ez = wz - P.pos.z, d = Math.hypot(ex, ez), dd = Math.hypot(D.x - P.pos.x, D.z - P.pos.z);
      const sp = Math.min(dd > 1.6 ? RUN : 2.0, d / dt), hd = Math.atan2(ex, -ez);
      P.vel.x += ((ex / (d || 1)) * sp - P.vel.x) * 0.25; P.vel.z += ((ez / (d || 1)) * sp - P.vel.z) * 0.25;
      P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt; collide(v); vertical(dt);
      P.speed = Math.hypot(P.vel.x, P.vel.z); P.heading = wrap(P.heading + clamp(wrap((dd < 0.5 ? face : hd) - P.heading), -9 * dt, 9 * dt));
      ch.play(P.speed > 2.5 ? 'run' : 'walk', { fade: 0.15 });
      if (dd < 0.28 || seq.t > 5) { next('open'); if (s.hasDoor) ch.play('openDoor', { fade: 0.12, restart: true }); }
      return;
    }
    // From here on the player is glued to the door frame of the (possibly rolling) car.
    P.vel.set(0, 0, 0); P.speed = 0;
    if (seq.phase === 'open') {
      P.pos.x += (D.x - P.pos.x) * 0.25; P.pos.z += (D.z - P.pos.z) * 0.25; P.heading = wrap(P.heading + wrap(face - P.heading) * 0.25);
      if (seq.t > 0.16 && s.hasDoor) v.doorTarget = 1.15;
      if (aside && s.hasDoor) { const w = Math.min(1, seq.t / 0.12) * (1 - ease((seq.t - 0.27) / 0.14)), R = side > 0; handleAt(v, side, R ? clutch.R : clutch.L); clutch.wR = R ? w : 0; clutch.wL = R ? 0 : w; ch.clutch = clutch; }
      if (seq.t > (s.hasDoor ? 0.42 : 0.08)) { if (v.driver && v.driver !== 'player') { next('pull'); ch.ctx.haul = side; ch.ctx.low = clamp((0.5 - s.seat[0][1]) * 3, 0, 0.6); ch.play(seq.style === 'bike' ? 'shove' : 'haul', { fade: 0.12, restart: true }); } else sitDown(); }
    } else if (seq.phase === 'pull') {
      const st = seq.style, held = st === 'bike' ? 0.2 : LET_GO, k0 = Math.exp(-5 * dt); v.vel.x *= k0; v.vel.z *= k0; v.yawRate *= k0; // nobody is on the pedals
      standAt(st, seq.t, spot); put(D, v.hx + spot.o, s.door[1] + spot.z); const ks = Math.min(1, 0.25 + seq.t * 4);
      P.pos.x += (D.x - P.pos.x) * ks; P.pos.z += (D.z - P.pos.z) * ks;
      { const up = st === 'high' ? 0.42 * ease(seq.t / 0.22) * (1 - ease((seq.t - 0.62) / 0.3)) : 0; P.pos.y = gy(P.pos.x, P.pos.z) + up; } // up on the step of a high cab
      const q = seq.victim?.character ? seq.victim.pos : null, past = seq.t - GRAB - held, aim = past < 0.04 && st !== 'bike' ? (q ? Math.atan2(q.x - P.pos.x, -(q.z - P.pos.z)) : v.heading + wrap(face - v.heading) * 0.72) : face;
      P.heading = wrap(P.heading + clamp(wrap(aim - P.heading) * 0.3, -8 * dt, 8 * dt));
      gripPoints(v, side, seq.victim, clutch.R, clutch.L); clutch.wR = clutch.wL = past > 0 ? Math.max(0, 1 - past / 0.14) : ease(seq.t / (GRAB * 0.9)); ch.clutch = clutch;
      if (seq.t >= GRAB && !seq.out) {
        seq.out = true; counters.pullOuts++;
        const role = v.driver === 'police' ? 'cop' : 'driver', S = v.seatWorld(0, new THREE.Vector3()), to = st === 'bike' ? -side : side;
        v.driver = null; v.occupants = Math.max(0, v.occupants - 1); v.hideDriver = false;
        let victim = null; try { victim = G.pedSys?.spawn?.(role, S.x, S.z, v.heading, { state: 'pulledOut', vehicle: v, haul: createVictim(G, v, to, st) }) || null; victim?.haul?.(victim, 0); } catch (e) { G.errors.push(`pull-out spawn: ${e.message}`); }
        seq.victim = victim;
        G.events.emit('vehicle:stolen', { vehicle: v, victim });
        G.events.emit('crime', { type: 'carjack', severity: role === 'cop' ? 3 : 2, x: v.pos.x, z: v.pos.z, by: 'player' });
        v.tags.add('stolen');
      }
      if (seq.t >= pullTime(st)) { seq.from = P.pos.clone(); sitDown(); }
    } else if (seq.phase === 'sit') {
      const w = ease(seq.t / 0.6), S = v.seatWorld(0, tmp), D2 = doorPoint(v, side, new THREE.Vector3()), g = gy(D2.x, D2.z); if (seq.from && Math.hypot(v.vel.x, v.vel.z) < 0.3) { D2.x = seq.from.x; D2.z = seq.from.z; }
      P.pos.set(D2.x + (S.x - D2.x) * w, g + (S.y - g) * w, D2.z + (S.z - D2.z) * w); P.heading = wrap(face + wrap(v.heading - face) * w);
      if (seq.t > 0.42) v.doorTarget = 0;
      if (seq.t >= 0.62) { if (v.tags.has('parked') && !v.tags.has('mission') && !v.tags.has('owned')) G.events.emit('crime', { type: 'theft', severity: 1, x: v.pos.x, z: v.pos.z, by: 'player' }); board(v); }
    }
  }
  const next = (p) => { seq.phase = p; seq.t = 0; };
  function sitDown() { next('sit'); ch.bike = seq.v.spec.twoWheeler; ch.play('enterCar', { fade: 0.1, restart: true }); }
  function cancelEnter() { if (seq?.v) { seq.v.doorTarget = 0; } seq = null; P.mode = 'foot'; P.pos.y = gy(P.pos.x, P.pos.z); vy = 0; airborne = false; ch.play('idle'); }

  // Where to put the player when leaving: driver's side, else passenger side, else behind.
  function exitSpot(v) {
    if (v.spec.water) return shoreSpot(v, 8) || { x: safe.x, z: safe.z, side: 0 };
    const C = G.world.colliders, c = Math.cos(v.heading), s = Math.sin(v.heading), side = doorSide(v), dx = Math.abs(v.spec.door[0]), dz = v.spec.door[1];
    const free = (x, z) => { if (C?.blocked(x, z, R * 0.9, v.pos.y + 0.5)) return false; if (G.world.surface(x, z) === 'water') return false; for (const o of G.vehicles) if (o !== v && Math.hypot(o.pos.x - x, o.pos.z - z) < o.radius + 0.3) { const ex = x - o.pos.x, ez = z - o.pos.z, oc = Math.cos(o.heading), os = Math.sin(o.heading); if (Math.abs(ex * oc + ez * os) < o.hx + R && Math.abs(-ex * os + ez * oc) < o.hz + R) return false; } return true; };
    for (const [lx, lz, sd] of [[side * dx, dz, side], [-side * dx, dz, -side], [side * dx, v.hz + 0.6, side], [0, v.hz + 0.7, 0], [0, -v.hz - 0.7, 0]]) { const x = v.pos.x + lx * c - lz * s, z = v.pos.z + lx * s + lz * c; if (free(x, z)) return { x, z, side: sd }; }
    return { x: v.pos.x - s * -(v.hz + 0.8), z: v.pos.z + c * (v.hz + 0.8), side: 0 };
  }
  function release(v, bailed) {
    v.driver = null; v.occupants = Math.max(0, v.occupants - 1);
    Object.assign(v.ctrl, { throttle: 0, brake: 0, steer: 0, handbrake: false, horn: false });
    P.vehicle = null; counters.exits++; if (bailed) counters.bails++;
    G.events.emit('player:exitVehicle', { vehicle: v, bailed: !!bailed });
  }
  function exitVehicle(instant = false) {
    const v = P.vehicle;
    if (!v) { if (P.mode === 'entering') cancelEnter(); return false; }
    if (instant) { const e = exitSpot(v); release(v, false); v.doorTarget = 0; P.mode = 'foot'; P.pos.set(e.x, gy(e.x, e.z), e.z); P.vel.set(0, 0, 0); P.speed = 0; vy = 0; airborne = false; seq = null; ch.play('idle', { fade: 0 }); syncPrev(); return true; }
    if (P.mode !== 'driving') return false;
    const sp = Math.hypot(v.vel.x, v.vel.z);
    if (v.spec.water) { const e = shoreSpot(v, 8); if (sp > 4) { G.ui?.toast?.('Slow down first', 'info'); return false; } if (!e) return overboard(v); const dx = e.x - v.pos.x, dz = e.z - v.pos.z; exitVehicle(true); P.heading = wrap(Math.atan2(dx, -dz)); syncPrev(); return true; }
    if (sp > 5 && !v.tipped) { bail(v, sp); return true; }
    P.mode = 'exiting'; seq = { kind: 'exit', v, phase: 'brake', t: 0 };
    return true;
  }
  // Over the side into open water: a boat nowhere near land, or a car that has gone under.
  function overboard(v) {
    const c = Math.cos(v.heading), s = Math.sin(v.heading), C = G.world.colliders, side = [1, -1].find((k) => !C?.blocked(v.pos.x + c * k * (v.hx + 0.8), v.pos.z + s * k * (v.hx + 0.8), R, -1)) || 1, x = v.pos.x + c * side * (v.hx + 0.8), z = v.pos.z + s * side * (v.hx + 0.8);
    release(v, false); v.doorTarget = 0; P.mode = 'foot'; P.speed = 0; seq = null; swim.into(x, z, wrap(v.heading + side * Math.PI / 2)); syncPrev(); return true;
  }
  function bail(v, sp) {
    windT = 0;     const e = exitSpot(v), c = Math.cos(v.heading), s = Math.sin(v.heading), side = e.side || doorSide(v), vx = v.vel.x, vz = v.vel.z;
    if (v.spec.hasDoor && side === doorSide(v)) { v.doorAngle = 0.6; v.doorTarget = 0.25; }
    release(v, true);
    P.pos.set(e.x + c * side * 0.35, gy(e.x, e.z) + 0.1, e.z + s * side * 0.35);
    P.vel.set(vx * 0.72 + c * side * 2.4, 0, vz * 0.72 + s * side * 2.4); P.heading = Math.atan2(P.vel.x, -P.vel.z); vy = 1.2; airborne = false;
    P.mode = 'exiting'; seq = { kind: 'bail', v, phase: 'roll', t: 0 };
    ch.play('bail', { fade: 0.05, restart: true, speed: 0.85 }); syncPrev();
    if (sp > 9) hurt(Math.min(45, (sp - 8) * 2.6), v, 'fall');
    G.cameraSys?.shake?.(0.25);
  }
  function exiting(dt) {
    const v = seq.v; seq.t += dt;
    if (seq.kind === 'bail') {
      const k = Math.max(0, 1 - 1.9 * dt); P.vel.x *= k; P.vel.z *= k; P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt; collide(v); P.pos.y = Math.max(gy(P.pos.x, P.pos.z), P.pos.y - 2 * dt);
      P.speed = Math.hypot(P.vel.x, P.vel.z);
      if (seq.t > 0.2 && seq.t < 0.8 && G.time.step % 4 === 0) G.render?.particles?.emit?.('dust', P.pos.x, P.pos.y + 0.1, P.pos.z, { count: 1 });
      if (seq.t >= 1.2) { seq = null; P.mode = 'foot'; P.vel.multiplyScalar(0.4); }
      return;
    }
    if (seq.phase === 'brake') {
      if (P.vehicle !== v) { P.mode = 'foot'; seq = null; return; }
      Object.assign(v.ctrl, { throttle: 0, brake: 1, steer: 0, handbrake: true });
      if (Math.hypot(v.vel.x, v.vel.z) < 0.5 || seq.t > 2.5) {
        const e = exitSpot(v); seq.spot = e; seq.phase = 'out'; seq.t = 0; if (v.spec.hasDoor && e.side === doorSide(v)) v.doorTarget = 1.15; ch.bike = v.spec.twoWheeler; ch.play('exitCar', { fade: 0.08, restart: true });
        release(v, false);
        v.seatWorld(0, seq.from = new THREE.Vector3()); if (v.tipped) seq.from.y = P.pos.y + 0.3;
      }
      return;
    }
    if (seq.phase === 'out') {
      const w = ease((seq.t - 0.06) / 0.55), e = seq.spot, g = gy(e.x, e.z), f = seq.from;
      P.pos.set(f.x + (e.x - f.x) * w, f.y + (g - f.y) * w, f.z + (e.z - f.z) * w); P.vel.set(0, 0, 0); P.speed = 0;
      const outH = e.side ? v.heading + e.side * Math.PI / 2 : v.heading; P.heading = wrap(v.heading + wrap(outH - v.heading) * w * 0.8);
      if (seq.t >= 0.64) { v.doorTarget = 0; seq = null; P.mode = 'foot'; vy = 0; airborne = false; ch.play('idle', { fade: 0.2 }); }
    }
  }

  function driving() {
    const v = P.vehicle, c = v?.ctrl;
    if (!v || v.removed) { P.mode = 'foot'; P.vehicle = null; return; }
    v.driver = 'player';
    const y = I.axis('throttle');
    if (v.tipped) {
      Object.assign(c, { throttle: 0, brake: 0, steer: 0, handbrake: false });
      if (!v.righting && v.tipT > 1.1 && Math.hypot(v.vel.x, v.vel.z) < 0.8 && (y || I.axis('steer'))) v.right(); // rock it back onto its wheels
    } else {
      c.steer = I.axis('steer'); c.handbrake = I.down('handbrake');
      if (y > 0) { if (v.speed < -1) { c.throttle = 0; c.brake = 1; } else { c.throttle = 1; c.brake = 0; } }
      else if (y < 0) { if (v.speed > 0.9) { c.throttle = 0; c.brake = 1; } else { c.throttle = -1; c.brake = 0; } }
      else { c.throttle = 0; c.brake = 0; }
    }
    c.indicator = 0;
    const siren = v.type === 'police';
    if (I.pressed('horn')) { if (siren) c.siren = !c.siren; G.events.emit('vehicle:horn', { vehicle: v }); }
    c.horn = !siren && I.down('horn');
    if (I.pressed('headlights')) lightState = !(lightState ?? v.lightsOn);
    c.lights = lightState;
    P.aiming = P.inCover = P.sprinting = false;
    if (v.spec.twoWheeler) { const s = v.spec.seat[0], g = GRIPS[v.type] || GRIPS.scooter; ch.bars = [g[0], g[1] - s[1] + 0.05, g[2] - s[2]]; }
    ch.steer = v.steer; ch.play(v.spec.twoWheeler ? 'sitBike' : 'sitCar');
    if (v.sunk && v.sinkT > 1.8) { overboard(v); hurt(10, null, 'fall'); return; }
    if (v.surf !== 'water' && G.time.t - safe.t > 0.5) { safe.t = G.time.t; safe.x = P.pos.x; safe.z = P.pos.z; safe.h = P.heading; }
    if (I.pressed('enterExit')) exitVehicle();
  }

  // Called by the vehicle system after it has integrated.
  function syncToVehicle() {
    const v = P.vehicle;
    if (!v) return;
    P.pos.copy(v.pos); P.vel.copy(v.vel); P.heading = v.heading; P.speed = v.speed;
  }

  // Thrown from a bike or out of an exploding car.
  function throwOff(force = 8) {
    const v = P.vehicle;
    if (!v) return;
    const vx = v.vel.x, vz = v.vel.z, h = v.heading;
    release(v, true); seq = null; P.mode = 'foot';
    P.pos.set(v.pos.x + Math.sin(h) * 0.6, v.pos.y + 0.5, v.pos.z - Math.cos(h) * 0.6);
    knock(0.8, vx * 0.6 + Math.sin(h) * force * 0.45, vz * 0.6 - Math.cos(h) * force * 0.45, 2.6 + force * 0.12);
    syncPrev();
  }
  let runT = -9;
  function hitByVehicle(v, sp) {
    if (P.mode !== 'foot' || down || G.time.t - runT < 0.9) return;
    runT = G.time.t;
    hurt(clamp((sp - 2.2) * 5, 2, 110), v, 'runover'); G.cameraSys?.shake?.(0.5);
    if (sp > 3.5) knock(0.5, v.vel.x * 0.85, v.vel.z * 0.85, 1.5 + sp * 0.12);
    const k = 1 - Math.min(0.3, 80 / v.spec.mass); v.vel.x *= k; v.vel.z *= k;
    G.events.emit('vehicle:collision', { a: v, b: null, impulse: 80 * sp, x: P.pos.x, z: P.pos.z });
  }

  // ---------- services ----------
  function teleport(x, z, heading = P.heading) {
    if (P.mode === 'entering' || (P.mode === 'exiting' && !P.vehicle)) { if (seq?.v) seq.v.doorTarget = 0; seq = null; P.mode = 'foot'; }
    if (P.mode === 'exiting') { P.mode = 'driving'; seq = null; }
    const y = gy(x, z, 99), v = P.vehicle;
    if (v) { v.pos.set(x, y, z); v.y = y; v.vy = 0; v.vel.set(0, 0, 0); v.heading = heading; v.yawRate = 0; v.speed = 0; v.gy.fill(y); v.gyMean = y; v.freshGround = true; v.tip = v.tipV = v.roll = v.rollV = 0; v.tipped = false; v.righting = 0; v.sunk = false; v.sinkT = 0; for (const w of v.skidW) w.on = false; Object.assign(v.prev, { x, y, z, h: heading, roll: 0, pitch: 0 }); }
    if (seat) leaveSeat(); P.pos.set(x, y, z); P.vel.set(0, 0, 0); P.speed = 0; P.heading = wrap(heading); vy = 0; airborne = false; down = null; P.inCover = false; swim.reset();
    safe.x = x; safe.z = z; safe.h = heading; syncPrev(); G.cameraSys?.snap?.();
  }
  function respawn(x, z, heading = 0) {
    if (P.vehicle) exitVehicle(true);
    seq = null; down = null; P.mode = 'foot'; P.aiming = P.inCover = P.sprinting = false; punchT = fireT = reloadT = windT = 0; mark = null;
    if (!G.combat && P.health <= 0) P.health = P.maxHealth;
    teleport(x, z, heading); ch.root.visible = true; ch.play('idle', { fade: 0, restart: true });
  }

  const extras = createExtras(G);
  function stop(mode, clip) {
    if (P.mode === mode) return; swim.reset();
    if (P.vehicle) exitVehicle(true); else if (seq?.v) seq.v.doorTarget = 0;
    if (seat) offSeat(); seq = null; down = null; P.mode = mode; P.aiming = P.inCover = P.sprinting = false; P.vel.set(0, 0, 0); P.speed = 0;
    ch.play(clip, { fade: 0.18, restart: true });
  }

  const ofPlayer = (by) => by === 'player' || by === P || by === ch || by?.character === ch;

  const api = { swim, teleport, enterVehicle, exitVehicle, respawn, throwOff, hitByVehicle, syncToVehicle, knock, eating, prompt: null, haulInfo: () => (ch.clutch ? { R: clutch.wR > 0.9 ? +gapTo(ch, 1, clutch.R).toFixed(2) : null, L: clutch.wL > 0.9 ? +gapTo(ch, -1, clutch.L).toFixed(2) : null } : null) };

  return {
    name: 'player',
    async init() {
      G.characters = createCharacters(G);
      ch = G.characters.create({ seed: 77, role: 'player', build: { height: 1.02, width: 1.0 } });
      P.character = ch;
      P.pos.y = gy(P.pos.x, P.pos.z); syncPrev();
      G.playerSys = api; P.sitting = false;
      // Hold left Alt to walk (not a core action; the default pace is a jog).
      const alt = (on) => (e) => { if (e.code === 'AltLeft') { walkKey = on; e.preventDefault(); } };
      globalThis.addEventListener?.('keydown', alt(true)); globalThis.addEventListener?.('keyup', alt(false)); globalThis.addEventListener?.('blur', () => { walkKey = false; });
      G.events.on('player:wasted', () => stop('dead', 'dead'));
      G.events.on('player:busted', () => { stop('busted', 'arrest'); extras.arrest(); });
      G.events.on('player:damaged', (e) => { const n = e?.amount ?? 5; if (P.mode !== 'foot' || down || P.health <= 0 || n < 1 || seat) return; const armed = P.aiming || fireT > 0 || punchT > 0 || reloadT > 0; if (armed || n <= 3) ch.flinch(Math.min(1, 0.45 + n / 25), G.time.step & 1 ? -1 : 1); else if (ch.clip !== 'hit') ch.play('hit', { fade: 0.05, restart: true }); });
      G.events.on('weapon:fired', (e) => { if (P.mode !== 'foot' || !ofPlayer(e?.by) || e.weapon === 'fist' || e.class === 'thrown') return; fireT = 0.7; ch.play(LONG[e.weapon] ? 'fireLong' : 'firePistol', { fade: 0.03, restart: true }); });
    },
    update(dt) {
      eating.update(dt); ch.clutch = null;
      if (P.mode !== 'driving' || !P.vehicle) { prev.x = P.pos.x; prev.y = P.pos.y; prev.z = P.pos.z; prev.h = P.heading; lean.pf = lean.f; lean.ps = lean.s; if (P.mode !== 'foot' || down) lean.f = lean.s = 0; }
      if (P.mode !== 'foot' && P.mode !== 'train') api.prompt = null;
      switch (P.mode) {
        case 'foot': foot(dt); break;
        case 'entering': if (seq) entering(dt); else P.mode = 'foot'; break;
        case 'exiting': if (seq) exiting(dt); else P.mode = 'foot'; break;
        case 'driving': driving(dt); break;
        case 'train': riding(); break;
        case 'dead': case 'busted': vertical(dt); break;
        default: // 'cutscene': whoever set it moves the player
          if (P.vehicle) driving(dt);
      }
      stage.x = P.pos.x; stage.y = P.pos.y; stage.z = P.pos.z; stage.h = P.heading; ch.place = P.mode === 'foot' ? stage : null;
      ch.ctx.dir = P.mode === 'foot' && (P.aiming || P.inCover || G.cameraSys?.first) && P.speed > 0.3 ? wrap(Math.atan2(P.vel.x, -P.vel.z) - P.heading) : 0;
      ch.update(dt, P.mode === 'driving' ? 0 : P.speed); extras.update(dt);
    },
    frame(alphaIn) {
      const alpha = G.params.manual ? 1 : alphaIn, v = P.vehicle;
      if (v && (P.mode === 'driving' || P.mode === 'exiting' || P.mode === 'cutscene')) {
        // Seated: ride the (interpolated) body, so the figure leans and pitches with it.
        G.vehicleSys?.renderer?.poseMesh?.(v, alpha);
        const s = v.spec.seat[0];
        ch.root.position.set(s[0], s[1] - 0.05, s[2]).applyMatrix4(v.mesh.matrix); ch.root.quaternion.copy(v.mesh.quaternion);
        return;
      }
      if (P.mode === 'train') {
        const R = G.trains?.figure?.(G.params.manual ? 1 : alphaIn) || { x: P.pos.x, y: P.pos.y, z: P.pos.z, h: P.heading }; ch.root.position.set(R.x, R.y, R.z); ch.root.rotation.set(0, -R.h, 0);
        if (ch.clip === 'sit') { // the window seat just past the doorway (coach frame: x across, z along)
          const side = (G.trains?.aboard?.x ?? 1) < 0 ? -1 : 1, h = R.h - side * Math.PI / 2, c = Math.cos(h), n = Math.sin(h), x = side * 0.36, z = 1.25;
          ch.root.position.x += x * c - z * n; ch.root.position.z += x * n + z * c; ch.root.position.y += 0.46; ch.root.rotation.y = -(h + Math.PI);
        }
        return;
      }
      const x = prev.x + (P.pos.x - prev.x) * alpha, y = prev.y + (P.pos.y - prev.y) * alpha, z = prev.z + (P.pos.z - prev.z) * alpha, h = prev.h + wrap(P.heading - prev.h) * alpha;
      const dv = Math.hypot(P.pos.x - prev.x, P.pos.z - prev.z) > 3;
      eul.set(-(lean.pf + (lean.f - lean.pf) * alpha), -h, -(lean.ps + (lean.s - lean.ps) * alpha)); q4.setFromEuler(eul);
      if (dv) ch.root.position.copy(P.pos); else ch.root.position.set(x, y, z);
      ch.root.quaternion.copy(q4);
    },
    telemetry: () => ({ mode: P.mode, phase: seq?.phase ?? null, clip: ch?.clip, down: !!down, airborne, y: +P.pos.y.toFixed(2), aiming: P.aiming, inCover: P.inCover, sitting: !!P.sitting, swimming: !!P.swimming, offshore: P.swimming ? +swim.offshore(P.pos.x, P.pos.z).d.toFixed(1) : 0, characters: G.characters?.stats.live ?? 0, ...counters }),
  };
}

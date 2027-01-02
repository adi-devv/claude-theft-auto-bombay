// Combat: weapons, shots, melee, explosions, damage to the player, pickups, respawn. Owner: PLAY.
// Contract: ARCHITECTURE.md sections 4.3 and 4.4.
import * as THREE from 'three';
import { WEAPONS, ORDER } from './weapons.js';
import { createFx } from './fx.js';
import { createPickups } from './pickups.js';
import { createRespawn } from './respawn.js';
import { createTrace } from './trace.js';
import { createHeld } from './held.js';
import { createPeople } from './people.js';
import { createStash } from './stash.js';
import { createThrown, createScope } from './thrown.js';

const NEW_GAME_CASH = 60; // three vada pav; the rest has to be earned

export default function create(G) {
  const rng = G.rng.stream('combat');
  const dummies = []; // stand-in people when LIFE's peds are not available
  const trace = createTrace(G, dummies);
  let fx, pickups, respawn, dummyMesh, held, people, stash, thrown, scope;
  for (const id of ORDER) G.player.weapons[id] ||= { owned: false, ammo: 0, clip: 0 };
  G.player.cash = Math.min(G.player.cash, NEW_GAME_CASH);

  const st = { cooldown: 0, reload: 0, reloadMax: 0, bloom: 0, melee: 0, meleeHit: false, combo: 0, sinceHurt: 99, crimeT: 0, heat: 0 };
  const count = { shots: 0, hits: 0, kills: 0, melee: 0, explosions: 0, damageTaken: 0, npcShots: 0 };
  const hit = { t: -9, kill: false, kind: '' };
  const hurt = { t: -9, angle: 0, amount: 0, armour: false, kind: '' };
  const kick = { pitch: 0, yaw: 0 }; // recoil still to be handed back to the camera
  const aim = { origin: new THREE.Vector3(), dir: new THREE.Vector3() };
  const V = new THREE.Vector3(), D = new THREE.Vector3(), O = new THREE.Vector3();
  const blasts = [];

  const isPlayer = (s) => s === 'player' || s === G.player;

  function money(delta, reason) {
    const p = G.player;
    p.cash = Math.max(0, Math.round(p.cash + delta));
    if (delta > 0) G.stats.earned = (G.stats.earned || 0) + Math.round(delta);
    G.events.emit('cash:changed', { cash: p.cash, delta: Math.round(delta), reason });
  }

  const particles = (kind, x, y, z, o) => { try { G.render?.particles?.emit?.(kind, x, y, z, o); } catch { /* cosmetic only */ } };
  const decal = (kind, x, z, rot, size, o) => { try { G.render?.decal?.(kind, x, z, rot, size, o); } catch { /* cosmetic only */ } };

  function crime(type, severity, x, z, victim) { G.events.emit('crime', { type, severity, x, z, by: 'player', ped: victim }); }

  // ---------- damage ----------
  // However many guns are firing, bullets take health no faster than this many points a second:
  // a crossfire hurts and keeps hurting, but there is always time to get behind something.
  const GUARD = { fresh: 13, half: 6, low: 3, burst: 1.3 }; // above 50 health, 25-50, under 25; seconds of it that can land at once
  const guard = { left: GUARD.fresh * GUARD.burst, t: 0 };
  function guarded(amount) {
    // At five stars the law shoots to kill: the cap is 2.5 times higher (dead within about 8 s in the open).
    const h = G.player.health, rate = (h > 50 ? GUARD.fresh : h > 25 ? GUARD.half : GUARD.low) * (G.player.wanted >= 5 ? 2.5 : 1);
    guard.left = Math.min(rate * GUARD.burst, guard.left + (G.time.t - guard.t) * rate); guard.t = G.time.t;
    const k = Math.min(amount, Math.max(0, guard.left)); guard.left -= k;
    return k;
  }
  function damagePlayer(amount, { by = null, kind = 'bullet', x, z } = {}) {
    const p = G.player;
    if (kind === 'melee' && people) amount = people.blow(by, amount);
    if (!(amount > 0) || p.god || p.health <= 0 || respawn.down.kind || p.mode === 'dead' || p.mode === 'busted' || p.mode === 'cutscene') return 0;
    if (p.inCover && kind === 'bullet') amount *= 0.3;
    if (p.mode === 'driving' && kind === 'bullet') amount *= 0.55;
    if (kind === 'bullet' && G.player.vehicle && G.player.vehicle.spec?.wheels !== 2) amount *= G.player.vehicle.plated ? 0.15 : 0.6; // doors stop some of it, steel in the doors more
    if (kind === 'bullet' && by && typeof by === 'object' && !(amount = guarded(amount))) return 0;
    let soaked = false;
    if (p.armour > 0 && kind !== 'fall' && kind !== 'fire') {
      const soak = Math.min(p.armour, amount * 0.75); soaked = soak > amount * 0.5;
      p.armour = Math.max(0, p.armour - soak); amount -= soak;
    }
    p.health = Math.max(0, p.health - amount);
    count.damageTaken += amount;
    st.sinceHurt = 0; hurt.kind = kind; hurt.armour = soaked;
    const sx = x ?? by?.pos?.x, sz = z ?? by?.pos?.z;
    hurt.t = G.time.t; hurt.amount = amount;
    hurt.angle = sx === undefined || kind === 'crash' || kind === 'fall' ? null : // a knock in the car has no attacker to point at
      Math.atan2(sx - p.pos.x, -(sz - p.pos.z));
    if (kind === 'bullet' || kind === 'melee') particles('blood', p.pos.x, p.pos.y + 1.2, p.pos.z, { count: 6 });
    G.cameraSys?.shake?.(Math.min(0.6, 0.08 + amount * 0.018));
    // The view is knocked away from the blow, so the direction is felt as well as drawn.
    if (sx !== undefined && p.mode === 'foot' && p.health > 0 && amount > 3) {
      const side = Math.sign((sx - p.pos.x) * Math.cos(p.heading) + (sz - p.pos.z) * Math.sin(p.heading)) || 1;
      look(-side * Math.min(26, 6 + amount * 0.7), Math.min(16, amount * 0.5));
    }
    if (amount > 1) G.audio?.play?.(soaked ? 'armour' : 'hurt', { gain: Math.min(1, 0.55 + amount * 0.015) });
    G.events.emit('player:damaged', { amount, by, kind });
    if (p.health <= 0) { p.health = 0; G.events.emit('player:wasted', { by, kind }); }
    return amount;
  }

  // Camera kicks go through the same path as the mouse, and most of each kick is handed back.
  function look(dx, dy) { G.input.injectLook?.(dx, dy); kick.yaw -= dx * 0.7; kick.pitch -= dy * 0.7; }
  // Recoil: a sharp climb of 2-4 degrees (pixels at 0.0023 rad each), nearly all of it handed back.
  function recoil(dx, dy) { G.input.injectLook?.(dx, dy); kick.yaw -= dx * 0.85; kick.pitch -= dy * 0.92; }
  function settle(dt) {
    if (Math.abs(kick.yaw) + Math.abs(kick.pitch) < 0.05) { kick.yaw = kick.pitch = 0; return; }
    const k = 1 - Math.exp(-9 * dt), dx = kick.yaw * k, dy = kick.pitch * k;
    kick.yaw -= dx; kick.pitch -= dy; G.input.injectLook?.(dx, dy);
  }

  function damagePed(p, amount, info) {
    const before = p.health;
    if (p.role === 'cop' && info.by?.role === 'cop') return; // a colleague's stray round does nothing (LIFE's rule)
    if (before > 0) amount = people.before(p, amount, info);
    if (p.damage) p.damage(amount, info); else p.health = Math.max(0, p.health - amount);
    const dead = before > 0 && !(p.health > 0);
    if (before > 0) people.after(p, amount, info, before);
    if (isPlayer(info.by)) {
      hit.t = G.time.t; hit.kill = dead; hit.kind = 'ped';
      if (before > 0) G.audio?.play?.(dead ? 'hitkill' : 'hitmark', { gain: 0.5 });
      count.hits++; if (dead) { count.kills++; G.stats.kills = (G.stats.kills || 0) + 1; }
    }
  }

  // ---------- one shot (all shooters) ----------
  function fire(shooter, weaponId, origin, dir, opts = {}) {
    const w = WEAPONS[weaponId];
    if (!w || w.melee || w.thrown) return null;
    if (shooter?.role === 'cop' && shooter.vehicle) return null; // the police get out before they shoot
    const mine = isPlayer(shooter), by = mine ? 'player' : shooter;
    const ignore = mine ? G.player.vehicle : shooter?.vehicle || shooter;
    let dx = dir.x, dy = dir.y, dz = dir.z;
    const L = Math.hypot(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
    const spread = (w.spread + (opts.bloom || 0)) * (opts.spreadMul || 1) * (mine ? 1 : 1.6);
    const h = Math.hypot(dx, dz) || 1e-4, rx = -dz / h, rz = dx / h; // right of the aim
    let last = null, struck = null;
    if (!mine && shooter) people.spent(shooter, weaponId);
    if (!(mine && held.kick(dx, dy, dz, weaponId))) fx.flash(origin.x + dx * 0.25, origin.y + dy * 0.25, origin.z + dz * 0.25, weaponId === 'shotgun' ? 0.62 : 0.4, 0.055);
    for (let i = 0; i < w.pellets; i++) {
      const a = rng.next() * 6.2832, r = Math.sqrt(rng.next()) * spread;
      const sx = Math.cos(a) * r, sy = Math.sin(a) * r;
      const px = dx + rx * sx, py = dy + sy, pz = dz + rz * sx;
      const t = trace(origin.x, origin.y, origin.z, px, py, pz, w.range, ignore, 0, !mine);
      const fall = t.t <= w.falloff ? 1 : Math.max(0.3, 1 - (t.t - w.falloff) / (w.range - w.falloff));
      if (i < 3) fx.tracer(origin.x, origin.y, origin.z, t.x, t.y, t.z);
      impact(t, w, w.dmg * fall * (opts.damageMul || 1), by, px, pz, mine, i);
      last = t;
      if (t.kind === 'ped' || t.kind === 'vehicle' || t.kind === 'player') struck = t.target;
    }
    if (mine) count.shots++; else count.npcShots++;
    G.events.emit('weapon:fired', { by, weapon: weaponId, class: w.class, x: origin.x, y: origin.y, z: origin.z, dir: { x: dx, y: dy, z: dz } });
    G.audio?.play?.(weaponId, { x: origin.x, z: origin.z, weapon: weaponId, class: w.class });
    // LIFE raises its own gunfire report from weapon:fired; only stand in when it is absent.
    if (mine && !G.wantedSys && st.crimeT <= 0) { st.crimeT = 1.2; crime('gunfire', w.noise, G.player.pos.x, G.player.pos.z); }
    return { kind: last.kind, target: struck, x: last.x, y: last.y, z: last.z };
  }

  function impact(t, w, dmg, by, dx, dz, mine, i) {
    if (t.kind === 'none') return;
    const { x, y, z, kind, target, nx, nz } = t;
    if (kind === 'ped') {
      if (t.head) dmg *= 2.1;
      const head = t.head;
      if (fx.blood) fx.blood(x, y, z, dx, dz, head); else particles('blood', x, y, z, { count: head ? 14 : 9, dx, dz, dirX: dx, dirZ: dz });
      damagePed(target, dmg, { by, weapon: w.id, x, z, dirX: dx, dirZ: dz, head, hit: { x, y, z, dx, dz, head } });
      if (i < 2) G.audio?.play?.('flesh', { x, z });
    } else if (kind === 'player') {
      damagePlayer(dmg * 0.4, { by, kind: 'bullet', x: by?.pos?.x, z: by?.pos?.z });
    } else if (kind === 'vehicle') {
      const v = target;
      if (!v.damage) particles('sparks', x, y, z, { count: 5, nx, nz });
      const amt = (w.vdmg / w.dmg) * dmg * (mine ? 1 : by?.gang ? 0.15 : 0.4); // a parked car beside a gunfight should smoke, not go off at once
      if (v.damage) v.damage(amt, { by, x, z, kind: 'bullet' }); else v.health = Math.max(0, (v.health ?? 1000) - amt);
      if (v === G.player.vehicle && !mine && rng.chance(0.4)) damagePlayer(dmg * 0.4, { by, kind: 'bullet', x: by?.pos?.x, z: by?.pos?.z });
      if (mine) { hit.t = G.time.t; hit.kill = false; hit.kind = 'vehicle'; count.hits++; }
      if (i < 2) G.audio?.play?.('metal', { x, z });
    } else {
      particles(kind === 'ground' ? 'dust' : 'sparks', x, y, z, { count: 4, nx, nz });
      if (fx.puff) fx.puff(x, y, z, nx, nz); else particles('dust', x, y, z, { count: kind === 'ground' ? 3 : 4, nx, nz });
      if (kind === 'ground') decal('bullet', x, z, rng.next() * 6, 0.16); else fx.hole(x, y, z, nx, nz);
      if (i < 1) G.audio?.play?.('ricochet', { x, z, gain: 0.5 });
    }
    G.events.emit('weapon:impact', { x, y, z, surface: kind === 'static' ? target?.tag || 'static' : kind });
  }

  // ---------- explosions ----------
  function explode(x, y, z, radius = 7, by = null) {
    if (blasts.length < 12) blasts.push({ x, y, z, radius, by, wait: blasts.length ? 0.12 * blasts.length : 0 });
  }

  function detonate(b) {
    const { x, z, radius, by } = b, y = b.y || 0.5, mine = isPlayer(by);
    count.explosions++;
    G.events.emit('explosion', { x, y, z, radius, by });
    fx.flash(x, y + 1, z, radius * 0.55, 0.42, 0xff9a3c, radius * 1.3);
    fx.flash(x, y + 1.4, z, radius * 0.9, 0.16, 0xfff2cc, 4);
    particles('fire', x, y + 0.8, z, { count: 26, size: radius * 0.35, speed: 7, radius });
    particles('smoke', x, y + 1.4, z, { count: 18, size: radius * 0.5, speed: 3, radius });
    particles('debris', x, y + 1, z, { count: 18, speed: 13 });
    particles('sparks', x, y + 1, z, { count: 24, speed: 16 });
    decal('scorch', x, z, rng.next() * 6.28, radius * 0.8);
    G.audio?.play?.('explosion', { x, z });
    const fall = (px, pz) => { const d = Math.hypot(px - x, pz - z); return d >= radius ? 0 : Math.pow(1 - d / radius, 0.8); };
    for (const list of [G.peds, dummies]) for (const p of [...list]) {
      const k = p.health > 0 ? fall(p.pos.x, p.pos.z) : 0;
      if (k > 0) { const d = Math.hypot(p.pos.x - x, p.pos.z - z) || 1; damagePed(p, 190 * k, { by, weapon: 'explosion', x, z, dirX: (p.pos.x - x) / d, dirZ: (p.pos.z - z) / d }); }
    }
    for (const v of [...G.vehicles]) {
      if (v.destroyed) continue;
      const k = fall(v.pos.x, v.pos.z);
      if (k > 0) { if (v.damage) v.damage(1100 * k, { by, x, z, kind: 'explosion' }); else v.health = Math.max(0, v.health - 1100 * k); }
    }
    const pl = G.player, k = fall(pl.pos.x, pl.pos.z);
    if (k > 0) damagePlayer(140 * k, { by, kind: 'explosion', x, z });
    const far = Math.hypot(pl.pos.x - x, pl.pos.z - z);
    G.cameraSys?.shake?.(Math.max(0, 1.4 * (1 - far / 70)));
    if (mine) crime('explosion', 3, x, z);
  }

  // ---------- the player's own trigger ----------
  function weaponSelect(id) {
    const p = G.player;
    if (!p.weapons[id]?.owned || p.weapon === id) return false;
    p.weapon = id; st.reload = 0; st.bloom = 0; st.cooldown = Math.max(st.cooldown, 0.25);
    G.audio?.play?.('switch', { gain: 0.5 });
    return true;
  }
  function cycle(d) {
    let i = ORDER.indexOf(G.player.weapon);
    for (let n = 0; n < ORDER.length; n++) { i = (i + d + ORDER.length) % ORDER.length; if (G.player.weapons[ORDER[i]].owned) return weaponSelect(ORDER[i]); }
    return false;
  }
  function startReload() {
    const p = G.player, w = WEAPONS[p.weapon], s = p.weapons[p.weapon];
    if (!w || w.melee || st.reload > 0 || s.clip >= w.clip || s.ammo <= 0) return false;
    st.reload = st.reloadMax = w.reload;
    G.audio?.play?.('reload', { gain: 0.6 });
    return true;
  }

  // Origin and direction of the player's shot. The camera ray picks the point aimed at, the
  // bullet then leaves from the hand, so what the crosshair covers is what gets hit.
  function solveAim(w) {
    const p = G.player, driving = p.mode === 'driving';
    // The body keeps its aiming pose for a moment after a hip shot; only the button means a deliberate aim.
    const aiming = p.aiming && G.input.down('aim');
    let ray = null;
    if (!G.debugCam) { try { ray = G.cameraSys?.aimRay?.(aim); } catch { ray = null; } }
    const ok = ray && ray.origin && ray.dir && Number.isFinite(ray.dir.x) && (ray.dir.x || ray.dir.z);
    let ax, ay, az, bx, by, bz;
    const chest = (p.pos.y || 0) + (driving ? 1.15 : 1.42);
    if (ok) { bx = ray.dir.x; by = ray.dir.y; bz = ray.dir.z; } else { bx = Math.sin(p.heading); by = 0; bz = -Math.cos(p.heading); }
    // Nearest target inside a small cone: strong without a mouse aim, gentle hip-fire help with it.
    const cone = aiming ? (ok ? 0.02 : 0.2) : driving ? 0.3 : ok ? 0.07 : 0.26;
    const yaw = Math.atan2(bx, -bz);
    let best = null, bs = Infinity;
    const consider = (q, bias) => {
      if (!(q.health > 0)) return;
      const ex = q.pos.x - p.pos.x, ez = q.pos.z - p.pos.z, d = Math.hypot(ex, ez);
      if (d > w.range || d < 0.4) return;
      let a = Math.abs(Math.atan2(ex, -ez) - yaw); if (a > Math.PI) a = Math.PI * 2 - a;
      const lim = cone + 0.4 / d;
      if (a > lim) return;
      const s = d * (0.3 + a / lim) * bias;
      if (s < bs) { bs = s; best = q; }
    };
    if (!aiming || !ok) {
      for (const q of G.peds) consider(q, q.hostile || q.role === 'thug' ? 0.4 : q.role === 'cop' && p.wanted ? 0.5 : 1);
      for (const q of dummies) consider(q, 0.6);
      if (driving) for (const v of G.vehicles) if (v !== p.vehicle && !v.destroyed && (v.driver === 'police' || v.tags?.has?.('mission'))) consider(v, 0.8);
    }
    if (aiming && ok) {
      // Aiming: the bullet bends to a person the crosshair is within half a metre of.
      const pull = (q) => {
        if (!(q.health > 0)) return;
        const ex = q.pos.x - ray.origin.x, ez = q.pos.z - ray.origin.z, ey = (q.pos.y || 0) + 1.1 - ray.origin.y, t = ex * bx + ey * by + ez * bz;
        if (t < 1 || t > w.range) return;
        const off = Math.hypot(ex - bx * t, ez - bz * t), up = Math.abs(ey - by * t);
        if (off < 0.55 && off > 0.24 && up < 0.95 && t < bs) { bs = t; best = q; }
      };
      for (const q of G.peds) pull(q);
      for (const q of dummies) pull(q);
    }
    if (best) { ax = best.pos.x; ay = (best.pos.y || 0) + (best.spec ? 0.8 : 1.2); az = best.pos.z; }
    else if (ok) {
      const back = Math.hypot(ray.origin.x - p.pos.x, ray.origin.z - p.pos.z);
      const t = trace(ray.origin.x, ray.origin.y, ray.origin.z, bx, by, bz, w.range + back, p.vehicle, back * 0.98);
      ax = t.x; ay = t.y; az = t.z;
      if (driving && !aiming) { ax = p.pos.x + Math.sin(yaw) * 40; ay = chest; az = p.pos.z - Math.cos(yaw) * 40; }
    } else { ax = p.pos.x + bx * w.range; ay = chest; az = p.pos.z + bz * w.range; }
    D.set(ax - p.pos.x, ay - chest, az - p.pos.z).normalize();
    O.set(p.pos.x + D.x * 0.55, chest + D.y * 0.4, p.pos.z + D.z * 0.55);
    if (driving) {
      const v = p.vehicle, h = v.heading, side = Math.sign(D.x * Math.cos(h) + D.z * Math.sin(h)) || 1, off = (v.hx || 0.9) + 0.15;
      O.set(p.pos.x + Math.cos(h) * off * side, chest, p.pos.z + Math.sin(h) * off * side);
    } else {
      // From the gun hand, a little to the right.
      O.x += -D.z * 0.18; O.z += D.x * 0.18;
    }
    D.set(ax - O.x, ay - O.y, az - O.z).normalize();
    return best;
  }

  function trigger(dt) {
    const p = G.player, I = G.input, w = WEAPONS[p.weapon], s = p.weapons[p.weapon];
    if (st.reload > 0 && (st.reload -= dt) <= 0) {
      st.reload = 0;
      const n = Math.min(w.clip - s.clip, s.ammo);
      s.clip += n; s.ammo -= n;
      G.audio?.play?.('reloaded', { gain: 0.6 });
    }
    if ((p.mode !== 'foot' && p.mode !== 'driving') || p.swimming) return;
    const drive = p.mode === 'driving';
    // Several weapons share a number key: again for the next one.
    for (let k = 1; k <= 4; k++) if (I.pressed(`weapon${k}`)) {
      const list = ORDER.filter((id) => WEAPONS[id].slot === k && p.weapons[id].owned), at = list.indexOf(p.weapon);
      if (list.length) weaponSelect(list[(at + 1) % list.length]);
    }
    if (I.look.wheel) cycle(I.look.wheel > 0 ? 1 : -1);
    if (!drive && I.pressed('reload')) startReload();

    const held_ = I.down('fire'), now = I.pressed('fire');
    if (w.melee) {
      if (drive) return;
      if (now && st.melee <= 0 && st.cooldown <= 0) { st.melee = w.interval; st.meleeHit = false; st.cooldown = w.interval; G.audio?.play?.('swing', { gain: 0.5, weapon: w.id, class: w.class }); }
      if (st.melee > 0) {
        st.melee -= dt;
        if (!st.meleeHit && st.melee <= w.interval - w.windup) { st.meleeHit = true; punch(w); }
      }
      return;
    }
    if (w.thrown) {
      if (drive) return;
      if (now && s.clip > 0 && st.melee <= 0 && st.cooldown <= 0) { st.melee = w.interval; st.meleeHit = false; st.cooldown = w.interval; G.audio?.play?.('swing', { gain: 0.4 }); }
      else if (now && s.clip <= 0 && s.ammo <= 0) { G.audio?.play?.('empty', {}); G.ui?.toast?.(`No ${w.name} left`, 'bad'); }
      if (st.melee > 0) {
        st.melee -= dt;
        if (!st.meleeHit && st.melee <= w.interval - w.windup) { st.meleeHit = true; solveAim(w); s.clip--; count.shots++; thrown.toss('player', w.id, O, D); }
      } else if (s.clip <= 0 && s.ammo > 0) startReload();
      return;
    }
    if (!held_ || st.cooldown > 0 || st.reload > 0) return;
    if (s.clip <= 0) {
      if (!startReload() && now) { G.audio?.play?.('empty', {}); if (s.ammo <= 0) G.ui?.toast?.(`Out of ${w.name} ammo`, 'bad'); }
      return;
    }
    solveAim(w);
    s.clip--; st.cooldown = w.interval;
    // A settled, aimed first round goes where the crosshair is.
    const settled = p.aiming && st.bloom < 1e-3 && p.speed < 3 && w.pellets === 1;
    fire('player', p.weapon, O, D, { bloom: st.bloom + (p.aiming ? 0 : 0.006) + (p.speed > 3 && !drive ? 0.01 : 0), spreadMul: drive ? w.carSpread : settled ? 0.15 : 1 });
    st.bloom = Math.min(w.bloomMax, st.bloom + w.bloom);
    G.cameraSys?.shake?.(w.shake);
    if (!drive) recoil((rng.next() - 0.5) * w.recoil * 0.45, -w.recoil * (p.aiming ? 1 : 1.2));
    if (s.clip <= 0 && s.ammo > 0) startReload();
  }

  function punch(w) {
    const p = G.player, fx0 = Math.sin(p.heading), fz0 = -Math.cos(p.heading);
    count.melee++;
    let best = null, bd = w.range;
    for (const list of [G.peds, dummies]) for (const q of list) {
      if (!(q.health > 0)) continue;
      const dx = q.pos.x - p.pos.x, dz = q.pos.z - p.pos.z, d = Math.hypot(dx, dz);
      if (d < bd && (d < 0.5 || (dx * fx0 + dz * fz0) / d > Math.cos(w.arc))) { bd = d; best = q; }
    }
    if (best) {
      st.combo = (st.combo + 1) % 3;
      const heavy = st.combo === 0, dx = best.pos.x - p.pos.x, dz = best.pos.z - p.pos.z, d = Math.hypot(dx, dz) || 1;
      damagePed(best, w.dmg * (heavy ? 1.9 : 1) * (0.9 + rng.next() * 0.2), { by: 'player', weapon: w.id, x: p.pos.x, z: p.pos.z, dirX: w.id === 'fist' ? fx0 : dx / d, dirZ: w.id === 'fist' ? fz0 : dz / d, heavy, part: w.id === 'bat' && heavy ? 'head' : 'body' });
      G.audio?.play?.(w.id === 'knife' ? 'flesh' : 'punch', { x: best.pos.x, z: best.pos.z, weapon: w.id, class: w.class });
      if (w.id !== 'fist') particles('blood', best.pos.x - (dx / d) * 0.2, (best.pos.y || 0) + (heavy ? 1.6 : 1.25), best.pos.z - (dz / d) * 0.2, { count: w.id === 'knife' ? 9 : 5, dirX: dx / d, dirZ: dz / d });
      G.cameraSys?.shake?.((heavy ? 0.2 : 0.08) + w.push * 0.03);
      return;
    }
    for (const v of G.vehicles) {
      const d = Math.hypot(v.pos.x - p.pos.x, v.pos.z - p.pos.z);
      if (d < (v.radius || 2.5) + 0.7 && trace(p.pos.x, 1, p.pos.z, fx0, 0, fz0, 1.6).target === v) {
        v.damage?.(w.vdmg, { by: 'player', x: p.pos.x + fx0, z: p.pos.z + fz0, kind: 'melee' });
        G.audio?.play?.('metal', { x: v.pos.x, z: v.pos.z, gain: 0.6 });
        return;
      }
    }
  }

  // A stand-in person: capsule figure with health, used only when LIFE cannot provide a ped.
  function spawnDummy(x, z, o = {}) {
    const d = { id: `dummy${count.shots}-${dummies.length}-${G.time.step}`, role: o.role || 'thug', hostile: !!o.hostile, armed: o.armed || null, dummy: true, pos: new THREE.Vector3(x, G.world.groundY(x, z), z), heading: o.heading || 0, health: o.health ?? 100, radius: 0.35, fireT: rng.range(1, 2.4), state: 'idle' };
    d.damage = (amount, info) => {
      if (d.health <= 0) return;
      d.health = Math.max(0, d.health - amount);
      G.events.emit('ped:hit', { ped: d, by: info.by, weapon: info.weapon, amount });
      if (d.health <= 0) { d.state = 'dead'; d.deadT = 0; G.events.emit('ped:killed', { ped: d, by: info.by, weapon: info.weapon }); }
    };
    dummies.push(d);
    return d;
  }
  function updateDummies(dt) {
    for (let i = dummies.length - 1; i >= 0; i--) {
      const d = dummies[i], p = G.player;
      if (d.health <= 0) { if ((d.deadT += dt) > 12 || d.remove) dummies.splice(i, 1); continue; }
      if (d.remove) { dummies.splice(i, 1); continue; }
      const dx = p.pos.x - d.pos.x, dz = p.pos.z - d.pos.z, dist = Math.hypot(dx, dz);
      if (d.hostile && d.armed && dist < 45 && p.health > 0) {
        d.heading = Math.atan2(dx, -dz);
        if ((d.fireT -= dt) <= 0) {
          d.fireT = rng.range(0.9, 2.2);
          O.set(d.pos.x + (dx / dist) * 0.6, 1.4, d.pos.z + (dz / dist) * 0.6);
          fire(d, d.armed === true ? 'pistol' : d.armed, O, V.set(dx + rng.range(-1.2, 1.2), -0.3, dz + rng.range(-1.2, 1.2)));
        }
      }
    }
  }
  function frameDummies() {
    if (!dummies.length) { if (dummyMesh) dummyMesh.visible = false; return; }
    if (!dummyMesh) {
      const g = new THREE.CapsuleGeometry(0.3, 1.15, 4, 10); g.translate(0, 0.88, 0);
      dummyMesh = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: 0xb4573a }), 24);
      dummyMesh.frustumCulled = false; G.scene.add(dummyMesh);
    }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(1, 1, 1);
    let n = 0;
    for (const d of dummies) if (n < 24) { Q.setFromEuler(E.set(d.health > 0 ? 0 : Math.PI / 2, -d.heading, 0)); M.compose(d.pos, Q, S); dummyMesh.setMatrixAt(n++, M); }
    dummyMesh.count = n; dummyMesh.visible = true; dummyMesh.instanceMatrix.needsUpdate = true;
  }

  return {
    name: 'combat',
    async init() {
      fx = createFx(G);
      held = createHeld(G, fx); scope = createScope(G);
      pickups = createPickups(G, money, held);
      people = createPeople(G, { spawnPickup: pickups.spawn, crime, decal, particles });
      thrown = createThrown(G, { trace, damagePed, damagePlayer, particles, decal, crime, dummies });
      stash = createStash(G, { spawnPickup: pickups.spawn, people }); pickups.onTake(stash.take); stash.sync();
      respawn = createRespawn(G, money);
      G.combat = {
        weapons: WEAPONS, order: ORDER, fire, explode, damagePlayer, money, spawnDummy, dummies,
        footpathNear: respawn.footpathNear, people, stash, thrown, held, arm: people.arm,
        get scoped() { return scope.on; },
        select: weaponSelect, reload: startReload, trace,
        give: pickups.give, spawnPickup: pickups.spawn,
        state: st, hit, hurt, down: respawn.down, counters: count,
        get reloading() { return st.reload > 0; },
        get spread() { const w = WEAPONS[G.player.weapon]; return w.melee || w.thrown ? 0 : w.spread + st.bloom + (G.player.aiming ? 0 : 0.006); },
      };
    },
    update(dt) {
      const p = G.player;
      st.cooldown = Math.max(0, st.cooldown - dt);
      st.crimeT = Math.max(0, st.crimeT - dt);
      st.bloom = Math.max(0, st.bloom - dt * 0.09);
      respawn.update(dt);
      if (respawn.down.kind) kick.yaw = kick.pitch = 0; else settle(dt);
      if (!respawn.down.kind) trigger(dt);
      for (let i = blasts.length - 1; i >= 0; i--) if ((blasts[i].wait -= dt) <= 0) detonate(blasts.splice(i, 1)[0]);
      // Health does not come back by itself: it is eaten (player/eating.js) or picked up.
      st.sinceHurt += dt;
      for (const id of ORDER) { const w = WEAPONS[id], s = p.weapons[id]; if (s.clip > w.clip && (w.clip < 12 || w.thrown) && id !== 'shotgun') s.clip = w.clip; }
      people.update(dt); thrown.update(dt); held.update(dt); scope.update(); stash.update(dt);
      updateDummies(dt);
      pickups.update(dt);
      fx.update(dt);
    },
    frame() { held.frame(() => { pickups.frame(); for (const b of thrown.air) held.loose(b.id, b.x, b.y, b.z, b.t * 3, 0, b.t * 13); }); frameDummies(); scope.frame(); },
    telemetry() {
      const w = G.player.weapon, s = G.player.weapons[w];
      return { ...count, weapon: w, clip: s.clip === Infinity ? null : s.clip, ammo: s.ammo === Infinity ? null : s.ammo, reloading: st.reload > 0, down: respawn.down.kind, downs: respawn.down.count, pickups: G.pickups.length, collected: pickups.collected, dummies: dummies.length, people: people.stats, thrown: thrown.stats, found: stash.found.size, hidden: stash.spots.length };
    },
  };
}

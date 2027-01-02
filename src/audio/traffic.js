// Which vehicles are heard and what they are doing: hands the fixed pool of voices to the nearest
// vehicles, reads revs, load, slip and damage off them, and plays their one-shots (starters, doors,
// air brakes, impacts). Read only: nothing here touches a vehicle. Owner: PLAY.
import { hornFor, voiceFor } from './engines.js';

const RANGE = 75, FIRE_HP = 90; // FIRE_HP: health at which vehicles/index.js sets a car alight
// Seconds from turning the key to the engine catching.
const CATCH = { petrol: 0.5, oldpetrol: 1.05, diesel: 0.75, bus: 1.25, sport: 0.33, kick: 0.42, button: 0.28, boat: 0.6 };
const DOOR = { tin: ['door_tin', 1], light: ['door_shut', 1.2], solid: ['door_shut', 1], heavy: ['door_shut', 0.84] };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);

export function createTraffic(G, { play, ear, quiet, bustle, radioOn }) {
  const memos = new WeakMap(), near = [], free = [], res = {};
  const heard = { crash: 0, bump: 0, tap: 0 };
  const s = { rpm: 0, load: 0, slip: 0, speed: 0, horn: false, siren: 0, gain: 0, pan: 0, far: 0, wet: 0, gear: 1, on: 1, dop: 1, dmg: 0, misfire: 0, fire: 0, brake: 0, own: false };
  const rig = { speed: 0, wet: 0, surf: 'road', open: 0, scrape: 0, gain: 0, air: false, big: 0, wash: false };
  let pool = null, crashT = -9, tapT = -9, joint = 0, scrape = 0, turn = 0;

  // What is remembered about a vehicle: is its engine running, since when; door; was it moving.
  function memo(v) {
    let q = memos.get(v);
    if (!q) memos.set(v, (q = { on: v.driver === 'ai' || v.driver === 'police' || !!v.tags?.has?.('traffic'), at: -9, last: G.time.t, open: false, moving: false, ping: 0, dop: 1 }));
    return q;
  }
  const sound = (v) => voiceFor(v.type, v.spec).engine;
  const at = (v, o) => ({ x: v.pos.x, z: v.pos.z, ...o });

  function rpmOf(v) {
    if (Number.isFinite(v.rpm)) return clamp(v.rpm);
    const f = Math.min(1, Math.abs(v.speed || 0) / (v.spec?.topSpeed || 35)), g = (f * 4.999) % 1; // no gearbox on this one: fake the steps
    return Math.min(1, 0.12 + (f < 0.2 ? f * 4 : 0.3 + g * 0.55));
  }

  function update(A, dt) {
    pool = A.voices; turn++;
    const t = G.time.t, mine = G.player.vehicle, hush = quiet(), ev = (mine || G.player).vel;
    near.length = free.length = 0;
    for (const v of G.vehicles) {
      const d = Math.hypot(v.pos.x - ear.x, v.pos.z - ear.z), siren = v.ctrl?.siren, own = v === mine;
      if (d > RANGE * (siren ? 3 : 1) && !own) continue;
      const q = memo(v);
      if (v.driver) { q.last = t; if (v.driver !== 'player' && !q.on) { q.on = true; q.at = -9; } } else if (q.on && t - q.last > 2.5) q.on = false;
      if (d < 30 && v.spec?.hasDoor && !v.destroyed) door(v, q);
      const burning = v.onFire && !v.destroyed;
      if (!v.destroyed && (own || q.on || burning || Math.abs(v.speed || 0) > 1)) near.push({ v, q, d, own, burning, loud: own ? -100 : siren ? d * 0.4 : (v.spec?.mass || 0) > 4000 ? d * 0.8 : d });
    }
    near.sort((a, b) => a.loud - b.loud); if (near.length > pool.length) near.length = pool.length;
    // Keep voices on their vehicles; hand the free ones to newcomers.
    for (let i = 0; i < pool.length; i++) { const c = pool[i]; c.i = i; if (c.vehicle && near.some((n) => n.v === c.vehicle)) continue; if (c.vehicle) c.silence(); c.vehicle = null; free.push(c); }
    for (const n of near) {
      const { v, q, d, own } = n;
      let c = pool.find((k) => k.vehicle === v);
      if (!c) { c = free.pop(); if (!c) continue; c.vehicle = v; c.setType(v.type, v.spec); } else if (!own && d > 30 && (turn + c.i) & 1) continue; // far ones take turns
      const ctl = v.ctrl || {}, thr = ctl.throttle || 0, sp = Math.abs(v.speed || 0), range = ctl.siren ? RANGE * 3 : RANGE, fresh = t - q.at;
      const old = !!sound(v).putter; // the auto sounds as it did in rounds 1 to 5, loudness included
      s.own = own; s.gear = v.gear ?? 1; s.speed = sp; s.slip = clamp(Math.abs(v.slip || 0)); s.wet = G.weather.wetness; s.horn = !!ctl.horn;
      s.rpm = rpmOf(v); s.load = (s.gear === -1 ? Math.abs(thr) : clamp(thr)) * (v.shiftT > 0 && !old ? 0.25 : 1);
      s.brake = Math.max(ctl.brake || 0, thr < 0 && (v.speed || 0) > 1 ? -thr : 0);
      s.on = q.on && fresh >= 0 ? 1 : 0;
      if (own && fresh >= 0 && fresh < 1.2) { const k = Math.exp(-fresh * 4); s.rpm = Math.max(s.rpm, 0.14 + 0.42 * k); s.load = Math.max(s.load, 0.5 * k); } // it catches with a flare
      s.dmg = clamp((650 - (v.health ?? 1000)) / 500); s.misfire = v.misfire || 0;
      s.fire = n.burning ? clamp(1 - v.health / FIRE_HP, 0.02, 1) : 0;
      s.siren = ctl.siren ? (d < 25 ? 2 : 1) : 0;
      s.gain = (own ? 0.62 : ((mine ? 0.36 : old ? 0.8 : 0.6) / (1 + d / 9)) * Math.max(0, 1 - d / range)) * (mine && radioOn() && !(own && old) ? 0.42 : 1) * hush; s.far = own ? 0 : Math.min(1, d / range);
      const dx = v.pos.x - ear.x, dz = v.pos.z - ear.z;
      s.pan = own || d < 2 ? 0 : ((dx * ear.rx + dz * ear.rz) / d) * 0.8;
      // Doppler: the pitch falls as the gap opens. A little more than physics gives, so a pass is noticed.
      let dop = 1;
      if (!own && d > 3 && v.vel && ev) dop = clamp(343 / (343 + 1.7 * (((v.vel.x - ev.x) * dx + (v.vel.z - ev.z) * dz) / d)), 0.8, 1.25);
      s.dop = q.dop += (dop - q.dop) * 0.3;
      c.update(s, t);
      if (sp > 3) q.moving = true; else if (sp < 0.5 && q.moving) { q.moving = false; if (sound(v).air) play('airbrake', at(v, { gain: 0.55 })); }
      if (s.fire && (q.ping -= dt) <= 0) { q.ping = 0.5 - 0.43 * s.fire; play('hotping', at(v, { gain: 0.35 + 0.4 * s.fire, pitch: 0.9 + 0.7 * s.fire })); }
    }
    if (A.rig) { drive(A.rig, mine, hush, dt); trains(A.rig, hush, dt); }
  }

  function door(v, q) {
    const body = DOOR[sound(v).body] || DOOR.solid;
    if (!q.open && v.doorTarget > 0.5) { q.open = true; play('door_open', at(v, { gain: 0.7, pitch: body[1] })); }
    else if (q.open && !v.doorTarget && v.doorAngle < 0.08) { q.open = false; play(body[0], at(v, { gain: 0.85, pitch: body[1] })); }
  }

  // Sliding along a wall: a circle a hand wider than the body still touches it, and the car is moving past.
  function grinding(v) {
    const C = G.world.colliders, sp = v.spec, vel = v.vel;
    if (v.tipped) return clamp(Math.hypot(vel.x, vel.z) / 10);
    if (!C || !sp?.circles || Math.hypot(vel.x, vel.z) < 2) return 0;
    const fx = Math.sin(v.heading), fz = -Math.cos(v.heading), n = sp.circles.length;
    for (const i of n > 2 ? [0, n >> 1, n - 1] : [0, n - 1]) {
      C.resolveCircle(v.pos.x - fx * sp.circles[i], v.pos.z - fz * sp.circles[i], sp.hx + 0.1, v.pos.y + 0.5, res);
      if (res.hit && !(res.shape && res.shape.y1 < v.pos.y + 0.28)) { const along = Math.abs(vel.z * res.nx - vel.x * res.nz); if (along > 1.5) return clamp(0.25 + along / 16); }
    }
    return 0;
  }
  function drive(R, v, hush) {
    if (!v || v.destroyed) { rig.speed = rig.scrape = scrape = 0; rig.gain = 0; R.drive(rig); return; }
    const g = grinding(v); scrape = g > scrape ? g : Math.max(g, scrape - 0.25);
    rig.speed = Math.abs(v.speed || 0); rig.wet = G.weather.wetness; rig.surf = v.surf; rig.air = !!v.airborne; rig.wash = !!v.spec?.water; rig.plain = !!sound(v).putter;
    rig.open = v.spec?.twoWheeler || v.spec?.wheels === 3 || v.spec?.water ? 1 : 0; rig.big = v.spec?.mass > 3000 ? 1 : 0; rig.scrape = scrape < 0.1 ? 0 : scrape; rig.gain = hush;
    R.drive(rig);
  }
  function trains(R, hush, dt) {
    let bd = 1e9, bt = null, bx = 0, bz = 0;
    const P = G.player.pos;
    for (const tr of G.trains?.list || []) {
      if (!Number.isFinite(tr.x) || Math.abs((tr.y || 0) - P.y) > 14) continue;
      const fx = Math.sin(tr.heading || 0), fz = -Math.cos(tr.heading || 0), half = (tr.cars || 1) * 8.5, k = clamp((ear.x - tr.x) * fx + (ear.z - tr.z) * fz, -half, half), x = tr.x + fx * k, z = tr.z + fz * k, d = Math.hypot(x - ear.x, z - ear.z);
      if (d < bd) { bd = d; bt = tr; bx = x; bz = z; }
    }
    if (!bt || bd > 160) { R.train(999, 0, 0, 0); return; }
    const sp = Math.abs(bt.speed || 0), inside = G.player.mode === 'train';
    R.train(inside ? 5 : bd, sp, bd < 2 ? 0 : (((bx - ear.x) * ear.rx + (bz - ear.z) * ear.rz) / bd) * 0.8, (inside ? 0.45 : 0.7) * (inside ? 1 : hush));
    if ((joint += sp * dt) > 13) { joint %= 13; if (sp > 1) play('rail', { x: bx, z: bz, gain: inside ? 0.35 : 0.8, pitch: 0.92 + sp * 0.008 }); }
  }

  function enter({ vehicle: v }) {
    if (!v) return;
    const q = memo(v), e = sound(v), t = G.time.t;
    if (e.body === 'bus') play('airdoor', { gain: 0.6 }); else if (v.spec?.twoWheeler) play('stand', { gain: 0.6 });
    if (!q.on || t < q.at) { q.on = true; q.at = t + CATCH[e.start]; play(`start_${e.start}`, { gain: 0.6, pitch: 1 }); }
    q.last = t;
  }
  function leave({ vehicle: v, bailed }) {
    if (!v) return;
    const q = memo(v), e = sound(v);
    if (e.body === 'bus') play('airdoor', at(v, { gain: 0.6 })); else if (v.spec?.twoWheeler) play('stand', at(v, { gain: 0.6, pitch: 0.85 }));
    if (bailed || v.destroyed) return; // nobody turned the key: it runs on until it stops
    if (q.on) play('engine_off', at(v, { gain: 0.6, pitch: clamp((1200 / (v.spec?.mass || 1200)) ** 0.25, 0.6, 1.6) }));
    q.on = false;
  }
  // One impact, one sound: a tap, a crunch or a crash by how much speed was lost; lower and with a
  // boom for heavy things; glass when it was hard enough to break it.
  function collision({ a, b, x, z, impulse, broke, dv, tag }) {
    const t = G.time.t, P = G.player, jolt = dv ?? Math.max((impulse || 0) / (a?.spec?.mass || 1200), b ? (impulse || 0) / (b.spec?.mass || 1200) : 0), mine = !!P.vehicle && (a === P.vehicle || b === P.vehicle);
    const o = { x: x ?? a?.pos.x, z: z ?? a?.pos.z }, m = Math.max(a?.spec?.mass || 0, b?.spec?.mass || 0) || 1200, pitch = clamp((1250 / m) ** 0.2, 0.62, 1.5);
    if (!mine && Math.hypot((o.x ?? 0) - P.pos.x, (o.z ?? 0) - P.pos.z) > 70) return;
    if (!broke && jolt < 3) { // only the driver hears a nudge
      if (mine && jolt > 1.1 && t - Math.max(tapT, crashT) > 0.35) { tapT = t; heard.tap++; play('tap', { ...o, pitch, gain: 0.25 + 0.15 * jolt }); }
      return;
    }
    if (t - crashT < (mine ? 0.35 : 0.8)) return;
    crashT = t;
    const gain = clamp(0.25 + Math.max(Math.abs(a?.speed || 0), Math.abs(b?.speed || 0)) * 0.03 + jolt * 0.03), hard = jolt > 5;
    heard[hard ? 'crash' : 'bump']++;
    play(hard ? 'crash' : 'bump', { ...o, pitch, gain });
    if (broke) { if (/lamp|pole|sign|signal|bollard|rail|post|light/.test(tag || '')) play('clang', { ...o, gain: gain * 0.7 }); return; }
    if (!hard) play('crunch', { ...o, pitch, gain: gain * 0.7 });
    if (jolt > 9 || (m > 4000 && hard)) play('thud', { ...o, pitch, gain });
    if (jolt > 6.5 && !(a?.spec?.twoWheeler && !b)) play('glass', { ...o, gain: gain * 0.7 });
  }
  function honk({ vehicle: v }) { // a held horn is the voice's job when the vehicle has one
    if (v && v !== G.player.vehicle && !pool?.some((c) => c.vehicle === v)) play(hornFor(v.type, v.spec), at(v, { gain: 0.45 + 0.4 * bustle() }));
  }

  return {
    update, heard,
    listen(ev) {
      ev.on('player:enterVehicle', enter); ev.on('player:exitVehicle', leave);
      ev.on('vehicle:collision', collision); ev.on('vehicle:horn', honk);
      ev.on('bus:halt', ({ x, z }) => play('airdoor', { x, z, gain: 0.7 }));
    },
    list: () => (pool || []).map((c) => ({ type: c.vehicle ? c.type : null, cls: c.cls, vehicle: c.vehicle?.type || null, id: c.vehicle?.id ?? null, own: c.own, gain: +c.gain.toFixed(3), slip: +c.slip.toFixed(2), fire: +c.fire.toFixed(2), dop: +c.dop.toFixed(3), on: c.vehicle ? memo(c.vehicle).on && G.time.t >= memo(c.vehicle).at : false })),
  };
}

// What people carry, how a hit changes them, how they go down and what they leave behind.
// LIFE's peds.js runs their minds; this works on the same records from outside: it is told of
// every wound (wound), and follows the wounded and the dead (update). Owner: PLAY.
import { WEAPONS } from './weapons.js';

const LAST_WORDS = 6;      // how many people may be dying slowly at once
const BODY_FOR = 60;       // seconds a body is followed
const head = (x, z) => Math.atan2(x, -z);

export function createPeople(G, { spawnPickup, crime, decal, particles }) {
  const rng = G.rng.stream('people-arms');
  const known = new WeakSet(), hurt = [], down = [];
  const stats = { legs: 0, arms: 0, heads: 0, disarmed: 0, dying: 0, calls: 0, drops: 0, stained: 0, mended: 0 };
  const oneHand = (id) => WEAPONS[id] && !WEAPONS[id].melee && WEAPONS[id].hands === 1;

  // Melee arms are carried in `weapon` with `armed` false: LIFE then closes in and strikes.
  function arm(p, id, ammo) {
    const w = WEAPONS[id];
    p.weapon = w ? id : null; p.armed = w && !w.melee ? id : false;
    p.mag = w && !w.melee ? ammo ?? rng.int(Math.max(1, Math.ceil(w.clip * 0.5)), Math.max(2, Math.ceil(w.clip * 1.5))) : 0;
  }
  function meet(p) {
    known.add(p);
    if (p.role === 'cop' && !p.unit && p.armed === 'pistol') arm(p, 'lathi'); // the constable on his beat
    else if (p.weapon) arm(p, p.weapon);
  }
  // The character's moves follow what is in the hand and how they are hurt.
  function dress(p) {
    const ch = p.character;
    if (!ch || ch.armsFor === p) return;
    ch.armsFor = p;
    ch.remap = (name) => {
      const w = WEAPONS[p.weapon];
      if (p.dead) return name === 'dead' && p.deathClip ? p.deathClip : name;
      if (name === 'hit' && p.struck) return 'batHit';
      if (name === 'punch' && w?.melee) return w.swing;
      if (oneHand(p.weapon)) { if (name === 'aimLong') return 'aimPistol'; if (name === 'fireLong') return 'firePistol'; }
      if (p.limp && (name === 'walk' || name === 'run' || name === 'flee')) return 'limp';
      return name;
    };
    ch.gripped = !!WEAPONS[p.weapon]?.melee;
    if (p.dead) { const c = p.stillClip || p.deathClip || 'dead'; ch.play(c, { fade: 0 }); ch.t = 9; } // seen again after a while: already on the ground
  }

  // Where it struck: 'head' | 'legs' | 'arm' | 'body'.
  function place(p, hit) {
    if (!hit) return 'body';
    if (hit.head) return 'head';
    const y = hit.y - (p.pos.y || 0);
    if (y < 0.82) return 'legs';
    const off = Math.abs((hit.x - p.pos.x) * hit.dz - (hit.z - p.pos.z) * hit.dx);
    return y > 0.95 && y < 1.5 && off > 0.24 ? 'arm' : 'body';
  }

  // Before the damage is dealt: how much it really is, and how they would fall from it.
  function before(p, amount, info) {
    const w = WEAPONS[info.weapon], at = info.part = info.part || place(p, info.hit), gun = w && !w.melee && !w.thrown;
    if (at === 'head' && gun && (w.dmg >= 17 || amount > 12)) amount = Math.max(amount, p.health + 1); // nobody walks away from that
    else if (at === 'legs') amount *= 0.65;
    else if (at === 'arm') amount *= 0.75;
    const dx = info.dirX || 0, dz = info.dirZ || 0, face = Math.sin(p.heading) * dx - Math.cos(p.heading) * dz; // >0: struck from behind
    const d = p.fallDir = face > 0.25 ? -1 : 1;
    p.deathClip = info.weapon === 'explosion' || info.weapon === 'shotgun' || info.weapon === 'sniper' ? 'dieThrown'
      : at === 'head' ? (w?.melee ? 'dieFlat' : 'dieDrop') : info.weapon === 'bat' || info.weapon === 'lathi' ? 'dieFlat'
        : at === 'arm' || (gun && p.seed % 4 === 0) ? 'dieSpin' : p.seed % 3 ? 'dead' : 'dieDrop';
    if (!(w || info.weapon === 'explosion')) p.deathClip = null; // cars and the rest: LIFE's own fall
    p.fallTo = dx || dz ? head(-dx * d, -dz * d) : p.heading;
    p.struck = info.weapon === 'bat' || info.weapon === 'lathi'; // doubled up by a stick, not thrown back by a fist
    if (p.character?.ctx) p.character.ctx.fall = d;
    dress(p);
    return amount;
  }

  // After it: the push, the limp, the dropped gun.
  function after(p, amount, info, was) {
    const w = WEAPONS[info.weapon], at = info.part, push = info.weapon === 'explosion' ? 6 : w?.push || 1, dx = info.dirX || 0, dz = info.dirZ || 0;
    if (at === 'head') stats.heads++; else if (at === 'legs') stats.legs++; else if (at === 'arm') stats.arms++;
    if (p.dead || p.health <= 0) {
      if (!(was > 0) || !p.vel) return;
      const k = push * 1.25; p.vel.x = dx * k; p.vel.z = dz * k;
      return;
    }
    if (!p.vel) return;
    p.vel.x += dx * push * 0.7; p.vel.z += dz * push * 0.7;
    if (!w || w.thrown) return;
    if (at === 'legs' && !w.melee) {
      if (!p.limp) { p.limp = true; hurt.push(p); }
      if (p.state !== 'fall') { // the leg goes from under them; they get up slower than they went down
        p.after = p.role === 'cop' || p.hostile ? 'hunt' : 'flee'; p.state = 'fall'; p.t = 1.5; p.clip = 'fall'; p.character?.play?.('fall', { fade: 0.08, restart: true });
      }
    } else if ((at === 'arm' && rng.chance(0.6)) || (w.melee && info.heavy && rng.chance(0.5))) disarm(p, dx, dz);
  }
  function disarm(p, dx, dz) {
    if (!p.weapon || !WEAPONS[p.weapon]) return;
    drop(p, dx * 0.9, dz * 0.9); stats.disarmed++;
    p.weapon = null; p.armed = false; if (p.character) p.character.gripped = false;
  }
  function drop(p, ox, oz) {
    const id = WEAPONS[p.weapon] ? p.weapon : 'pistol';
    spawnPickup('weapon', p.pos.x + ox, p.pos.z + oz, { weapon: id, amount: WEAPONS[id].melee ? 0 : Math.max(1, p.mag ?? WEAPONS[id].clip), ttl: 90, drop: true });
    stats.drops++;
  }

  // Money by who they were, always the same for the same person.
  function purse(p) {
    if (p.purse !== undefined) return p.purse;
    const k = ((p.seed || 7) % 97) / 97;
    if (p.role === 'thug') return Math.round((180 + k * 620) / 10) * 10;
    if (p.role === 'cop') return Math.round((80 + k * 240) / 10) * 10;
    if (p.role === 'driver' || p.role === 'vendor') return Math.round((60 + k * 180) / 10) * 10;
    return k < 0.2 ? 0 : Math.round((10 + k * 110) / 10) * 10;
  }

  G.events.on('ped:killed', ({ ped: p, by, weapon }) => {
    if (!p?.pos) return;
    const a = rng.range(0, 6.28), cash = purse(p);
    if (cash) spawnPickup('cash', p.pos.x + Math.sin(a) * 0.75, p.pos.z + Math.cos(a) * 0.75, { amount: cash, ttl: 45, drop: true });
    if (p.weapon && WEAPONS[p.weapon] && p.weapon !== 'fist') drop(p, Math.sin(a + 2.2) * 0.95, Math.cos(a + 2.2) * 0.95);
    if (p.dummy) return;
    p.weapon = null; p.armed = false; if (p.character) p.character.gripped = false;
    const slow = p.deathClip && p.deathClip !== 'dieFlat' && weapon !== 'explosion' && p.deathClip !== 'dieDrop' && p.seed % 5 < 3 && down.filter((q) => q.last > 0).length < LAST_WORDS;
    if (down.length > 24) down.shift();
    down.push({ p, t: 0, last: slow ? 3 + (p.seed % 30) / 10 : 0, stage: 0, crawl: p.fallDir < 0 });
    if (slow) stats.dying++;
    if (by === 'player' || by === G.player) witness(p);
  });

  // Somebody who saw it stops at a distance and rings the police: more heat unless they are stopped.
  function witness(dead) {
    if (down.calling && !down.calling.p.dead && down.calling.t > 0) return;
    let best = null, bd = 42;
    for (const q of G.peds) {
      if (q === dead || q.dead || q.role !== 'civilian' || q.state === 'fall' || q.hostile || q.mission) continue;
      const d = Math.hypot(q.pos.x - dead.pos.x, q.pos.z - dead.pos.z);
      if (d > 9 && d < bd) { bd = d; best = q; }
    }
    if (best) down.calling = { p: best, t: 6.5, x: dead.pos.x, z: dead.pos.z };
  }
  function ring(dt) {
    const c = down.calling;
    if (!c) return;
    if (c.p.dead || c.p.gone || !G.peds.includes(c.p) || c.p.state === 'fall' || c.p.state === 'hit') { down.calling = null; return; }
    c.t -= dt;
    if (c.t < 3.4 && c.p.state !== 'idle') { c.p.state = 'idle'; c.p.idleClip = 'phone'; c.p.edge = null; }
    if (c.t < 3.4) { c.p.tx = head(c.x - c.p.pos.x, c.z - c.p.pos.z); }
    if (c.t <= 0) { stats.calls++; down.calling = null; c.p.idleClip = null; crime('report', 2, c.x, c.z, c.p); c.p.flee?.(c.x, c.z); }
  }

  // A walker whose footpath sum comes out as NaN hands it to everyone who steps round them, and a
  // whole police line stops dead. Whoever it reaches is put back where they last stood.
  function sound(p) {
    const q = p.stood || (p.stood = { x: p.pos.x, z: p.pos.z });
    if (Number.isFinite(p.pos.x + p.pos.z + p.vel.x + p.vel.z + p.heading)) { q.x = p.pos.x; q.z = p.pos.z; return; }
    p.pos.set(q.x, G.world.groundY(q.x, q.z), q.z); p.y = p.pos.y; p.vel.set(0, 0, 0); p.ax = p.az = p.dx = p.dz = 0; p.phase = 0; p.amp = 0; p.speed = 0; p.tx = undefined;
    if (!Number.isFinite(p.heading)) p.heading = 0;
    if (p.state === 'walk') { p.edge = null; p.ret = null; p.state = 'return'; }
    stats.mended++;
  }

  let step = 0;
  return {
    stats, arm, before, after, purse, disarm,
    // A blow by somebody with a stick or a blade hurts more than a fist.
    blow: (by, amount) => (WEAPONS[by?.weapon]?.melee ? amount * (WEAPONS[by.weapon].dmg / 21) : amount),
    // A shot by somebody else: their magazine runs down, and an SMG goes in bursts.
    spent(p, id) {
      if (p.mag > 1) p.mag--;
      if (id === 'smg') { p.burst = p.burst > 0 ? p.burst - 1 : 4; p.shotT = p.burst > 0 ? 0.09 : 0.9 + rng.next() * 0.7; }
      else if (id === 'katta') p.shotT = 2.2 + rng.next() * 0.9;
      else if (id === 'sniper') p.shotT = 2.4;
    },
    update(dt) {
      step++;
      for (const p of G.peds) {
        sound(p);
        if (!known.has(p)) meet(p);
        if (p.character && p.character.armsFor !== p) dress(p);
        // A few of those who hit back do it with what they had in the bag.
        if (p.state === 'fight' && !p.weapon && p.role === 'civilian' && !p.checked) { p.checked = true; if (p.seed % 3 === 0) { arm(p, p.seed % 2 ? 'knife' : 'bat'); if (p.character) p.character.gripped = true; } }
      }
      for (let i = hurt.length - 1; i >= 0; i--) {
        const p = hurt[i];
        if (p.dead || p.gone) { hurt.splice(i, 1); continue; }
        if (p.state !== 'fall') { p.vel.x *= 0.86; p.vel.z *= 0.86; }
        if ((step + p.id) % 90 === 0) decal('blood', p.pos.x, p.pos.z, p.id, 0.22);
      }
      for (let i = down.length - 1; i >= 0; i--) {
        const d = down[i], p = d.p; d.t += dt;
        if (p.gone || d.t > BODY_FOR) { down.splice(i, 1); continue; }
        if (d.t < 0.25 && p.deathClip) { let a = p.fallTo - p.heading; a = Math.atan2(Math.sin(a), Math.cos(a)); p.heading += a * Math.min(1, dt * 14); }
        if (d.stage === 0 && d.t > 1.15) {
          d.stage = 1;
          decal('blood', p.pos.x, p.pos.z, p.id, d.last ? 0.7 : 1.25); stats.stained++;
          if (d.last) { const c = d.crawl ? 'crawl' : 'clutch'; p.stillClip = d.crawl ? 'stillFace' : 'stillBack'; if (p.character) p.character.play(c, { fade: 0.45 }); G.audio?.play?.('hurt', { x: p.pos.x, z: p.pos.z, gain: 0.5 }); p.crying = true; }
        } else if (d.stage === 1 && d.last) {
          if (d.crawl) { const x = p.pos.x + Math.sin(p.heading) * 0.24 * dt, z = p.pos.z - Math.cos(p.heading) * 0.24 * dt; if (!G.world.colliders.blocked(x, z, 0.35)) { p.pos.x = x; p.pos.z = z; } }
          if (d.t > 1.15 + d.last) { d.stage = 2; p.crying = false; if (p.character) p.character.play(p.stillClip, { fade: 0.9 }); decal('blood', p.pos.x, p.pos.z, p.id + 1, 1.3); }
        }
      }
      ring(dt);
    },
  };
}

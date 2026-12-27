// What people in the street do about each other and about what goes on round them: friends stop and
// greet, somebody hails a cab or takes a selfie, a horn makes them jump, a shoulder makes them
// scold, a drawn gun puts hands up, rain brings umbrellas out. Cheap: only people with full bodies
// near the player, a few at a time. Owner: LIFE/PEOPLE.
import * as THREE from 'three';
import { headingTo, wrap } from './util.js';
import { PLACES } from '../world/mapdata.js';

const TALKS = ['talkA', 'talkB', 'nod', 'talkA', 'shrug', 'talkB'];
const SCOLD = ['Dekh ke chalo, yaar!', 'Oye! Footpath is for everybody!', 'Arre! My foot, my foot!', 'Aunty is walking here!', 'What is this, a kabaddi match?'];
// The inside of the cloth as faces of its own, so that it needs no shader of its own.
function twoSided(g) {
  const p = g.attributes.position.array, q = g.attributes.normal.array, n = p.length, P = new Float32Array(n * 2), N = new Float32Array(n * 2); P.set(p); N.set(q);
  for (let i = 0; i < n; i += 9) for (let v = 0; v < 3; v++) for (let k = 0; k < 3; k++) { P[n + i + v * 3 + k] = p[i + (2 - v) * 3 + k]; N[n + i + v * 3 + k] = -q[i + (2 - v) * 3 + k]; }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.deleteAttribute('uv'); return g;
}
export function createManners(G, S, stats) {
  const P = G.player, rng = G.rng.stream('manners'), brollies = [];
  let tick = 0, noise = null, noiseT = 0, scoldT = 0, geo = null, mat = null;
  const pairs = stats.chats = 0; stats.greets = stats.startled = stats.shoved = stats.hands = 0; void pairs;
  const FREE = { walk: 1, stroll: 1 };
  const free = (p) => p.character && FREE[p.state] && !p.mission && !p.hostile && p.role !== 'cop' && !(p.edge?.type === 2);
  const act = (p, n, d) => p.character?.gesture?.(n, d);

  function chat(a, b, t) {
    for (const [p, q] of [[a, b], [b, a]]) { p.was = p.state; p.state = 'chat'; p.partner = q; p.chatT = t; p.sayT = p === a ? 0.2 : 1.4; p.clip = ''; }
    act(a, rng.chance(0.4) ? 'wave' : 'shake'); act(b, a.character.act === 'wave' ? 'wave' : 'shake'); a.sayT = 2; b.sayT = 4; stats.chats++; stats.greets++;
  }
  // Called by peds.js for everyone in state 'chat'.
  function stepChat(p, dt, play) {
    p.dx = p.dz = 0; p.ax = p.az = 0; p.chatT -= dt;
    if (p.handsT > 0) { p.handsT -= dt; play(p, 'handsUp'); } else if (!(p.slot && p.slot.kind.startsWith('sit'))) play(p, 'idle');
    const q = p.partner;
    if (q === 'player') return;
    if (p.chatT <= 0 || !q || q.dead || q.gone || q.state !== 'chat') { p.partner = null; p.state = p.was || 'return'; p.clip = ''; if (q && q.partner === p) { q.partner = null; if (q.state === 'chat') { q.state = q.was || 'return'; q.clip = ''; } act(p, 'wave'); } p.character?.lookAt?.(null); return; }
    p.tx = headingTo(q.pos.x - p.pos.x, q.pos.z - p.pos.z); p.character?.lookAt?.(q.pos.x, q.pos.y + 1.55, q.pos.z);
    if ((p.sayT -= dt) <= 0) { p.sayT = rng.range(3, 5.5); act(p, rng.pick(TALKS)); if (q.sayT < 2.4) q.sayT += 2.4; }
  }

  // ---------- umbrellas ----------
  function brolly() {
    if (!geo) {
      const top = new THREE.ConeGeometry(0.5, 0.2, 8, 1, true); top.translate(0, 0.62, 0); const rod = new THREE.CylinderGeometry(0.009, 0.009, 0.85, 5); rod.translate(0, 0.26, 0);
      const a = twoSided(top.toNonIndexed()), b = rod.toNonIndexed(), n = a.attributes.position.count, m = b.attributes.position.count, g = new THREE.BufferGeometry();
      for (const k of ['position', 'normal']) { const f = new Float32Array((n + m) * 3); f.set(a.attributes[k].array); f.set(b.attributes[k].array, n * 3); g.setAttribute(k, new THREE.BufferAttribute(f, 3)); }
      const c = new Float32Array((n + m) * 3).fill(0.03); for (let i = 0; i < n * 3; i++) c[i] = 0.028; g.setAttribute('color', new THREE.BufferAttribute(c, 3)); geo = g;
      mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0 });
    }
    const m = new THREE.Mesh(geo, mat); m.castShadow = false; m.name = 'umbrella'; return m;
  }
  function rain() {
    const wet = G.weather.rain > 0.25 && !G.world.interiors?.inside;
    for (let i = brollies.length - 1; i >= 0; i--) { const b = brollies[i], p = b.p; if (!wet || p.gone || p.dead || !p.character || p.character !== b.c || !(FREE[p.state] || p.state === 'chat' || p.state === 'return')) { b.m.removeFromParent(); if (b.c.act === 'umbrella') b.c.act = null; brollies.splice(i, 1); p.brolly = null; } }
    if (!wet) return;
    for (const p of S.peds) {
      if (!free(p) || p.brolly || p.armed) continue;
      if (p.seed % 5 < 3 && brollies.length < 8) { const m = brolly(); m.position.set(0, 0, 0); p.character.hand('left').add(m); m.rotation.set(Math.PI / 2, 0, 0); p.brolly = m; brollies.push({ p, m, c: p.character }); act(p, 'umbrella', 1e6); } else if (p.seed % 5 === 3 && p.character.act !== 'shield') { act(p, 'shield', 8); p.pace = Math.max(p.pace, 1.9); }
    }
  }
  function poseBrollies() { // upright, whatever the arm does
    for (const b of brollies) { const h = b.m.parent; if (!h) continue; h.updateWorldMatrix(true, false); h.getWorldQuaternion(qa); b.m.quaternion.copy(qa.invert()); }
  }
  const qa = new THREE.Quaternion();

  // ---------- frights ----------
  G.events.on('vehicle:horn', (e) => {
    const v = e.vehicle; if (!v?.pos) return;
    const own = v === P.vehicle || v.driver === 'player';
    noise = { x: v.pos.x, y: v.pos.y + 1, z: v.pos.z }; noiseT = own ? 1.6 : 0.8;
    const c = Math.cos(v.heading), s = Math.sin(v.heading);
    for (const p of S.peds) {
      if (!p.character || p.dead || p.role === 'cop' || p.hostile || !(FREE[p.state] || p.state === 'chat' || p.state === 'slot')) continue;
      const dx = p.pos.x - v.pos.x, dz = p.pos.z - v.pos.z, f = dx * s - dz * c, r = dx * c + dz * s;
      if (f < -1 || f > (own ? 11 : 6) || Math.abs(r) > (own ? 4.5 : 2.2)) continue;
      act(p, 'startle'); p.sayT = Math.max(p.sayT, 1.2); stats.startled++; p.startledAt = G.time.t;
      if (!p.slot && Math.abs(r) < v.hx + 1.6) { const k = r >= 0 ? 1 : -1; p.dodgeT = 0.28; p.ddx = c * k * 0.6; p.ddz = s * k * 0.6; }
    }
  });
  G.events.on('weapon:fired', (e) => { noise = { x: e.x ?? P.pos.x, y: P.pos.y + 1.4, z: e.z ?? P.pos.z }; noiseT = 3; });

  function update(dt) {
    tick++; noiseT -= dt; scoldT -= dt;
    if (brollies.length) poseBrollies();
    if (tick % 10 === 3) for (const p of S.peds) {
      const c = p.character; if (!c || p.dead || p.state === 'chat') continue;
      const dx = p.pos.x - P.pos.x, dz = p.pos.z - P.pos.z, d = Math.hypot(dx, dz);
      // Where they look: a bang or a horn, a loud car, the player close by, whoever they walk with.
      if (noiseT > 0 && Math.hypot(noise.x - p.pos.x, noise.z - p.pos.z) < 40) c.lookAt(noise.x, noise.y, noise.z);
      else if (P.vehicle && P.speed > 14 && d < 26) c.lookAt(P.pos.x, P.pos.y + 1, P.pos.z);
      else if (P.mode === 'foot' && d < 3.6 && (p.seed + Math.floor(G.time.t / 3)) % 3) c.lookAt(P.pos.x, P.pos.y + 1.6, P.pos.z);
      else if (p.mate && !p.mate.gone && (p.id + Math.floor(G.time.t / 4)) % 3 === 0) c.lookAt(p.mate.pos.x, p.mate.pos.y + 1.55, p.mate.pos.z);
      else c.lookAt(null);
      if (p.role === 'cop' && !p.elite && !P.wanted && p.speed > 0.3 && p.speed < 1.6 && !c.act && c.clip === 'walk' && p.seed % 2) act(p, 'behind', 8);
      if (P.mode !== 'foot' || p.role === 'cop' || p.hostile || p.mission || p.role === 'mission') continue;
      // Shouldered by somebody running.
      if (d < 0.85 && P.speed > 2.6 && FREE[p.state] && !(G.time.t - (p.shovedAt ?? -9) < 4)) {
        p.shovedAt = G.time.t; stats.shoved++; act(p, 'stumble'); p.dodgeT = 0.22; p.ddx = (dx / (d || 1)) * 0.5; p.ddz = (dz / (d || 1)) * 0.5; p.scoldT = 0.9;
      }
      // A gun pointed their way.
      if (P.aiming && d < 9 && (FREE[p.state] || p.state === 'slot') && (dx * Math.sin(P.heading) - dz * Math.cos(P.heading)) > d * 0.94) {
        stats.hands++;
        if (p.brave < 0.6 && !p.slot) { p.was = p.state; p.state = 'chat'; p.partner = p; p.handsT = 9; p.chatT = 9; p.clip = ''; p.tx = headingTo(-dx, -dz); p.gunT = 0; } else S.startFlee(p, P.pos.x, P.pos.z);
      }
    }
    for (const p of S.peds) {
      if (p.partner === p && p.state === 'chat') { // hands up until the gun goes down
        p.tx = headingTo(P.pos.x - p.pos.x, P.pos.z - p.pos.z); if (!P.aiming) p.gunT += dt; if (p.gunT > 0.8 || p.chatT < 0.1) { p.partner = null; p.handsT = 0; p.state = p.was || 'return'; S.startFlee(p, P.pos.x, P.pos.z); }
      }
      if (p.scoldT > 0 && (p.scoldT -= dt) <= 0 && FREE[p.state]) { p.pauseT = 1.8; p.pauseClip = 'idle'; p.tx = headingTo(P.pos.x - p.pos.x, P.pos.z - p.pos.z); if (p.state === 'stroll') { p.t = 1.8; p.rest = 'idle'; } act(p, 'scold'); if (scoldT <= 0) { scoldT = 8; G.ui?.subtitle?.(p.look?.female ? 'Woman' : 'Man', rng.pick(SCOLD), 2); } }
    }
    if (tick % 40 === 7) rain();
    if (tick % 30 === 11) social();
  }
  function social() {
    let n = 0; const list = S.peds.filter(free); for (const p of S.peds) if (p.state === 'chat' && p.partner && p.partner !== 'player') n++;
    if (n < 6 && !(G.weather.rain > 0.4)) for (const p of list) {
      if (p.brolly || G.time.t < (p.chatCool ?? 6 + (p.id % 9))) continue;
      const q = list.find((o) => o !== p && !o.brolly && G.time.t > (o.chatCool ?? 0) && Math.abs(o.pos.y - p.pos.y) < 0.5 && Math.hypot(o.pos.x - p.pos.x, o.pos.z - p.pos.z) < 1.7 && Math.hypot(o.pos.x - p.pos.x, o.pos.z - p.pos.z) > 0.6);
      if (!q) continue;
      p.chatCool = q.chatCool = G.time.t + 45; if (rng.chance(0.55)) { chat(p, q, rng.range(8, 18)); return; }
    }
    const p = list.length ? rng.pick(list) : null; if (!p || p.character.act || p.brolly) return;
    const still = p.pauseT > 0 || (p.state === 'stroll' && p.t > 0), at = (id, r) => Math.hypot(PLACES[id].x - p.pos.x, PLACES[id].z - p.pos.z) < r;
    if (still && at('gateway', 90)) act(p, rng.pick(['selfie', 'photo', 'feed'])); else if (still && (at('promenade', 200) || at('chowpatty', 150))) act(p, 'selfie');
    else if (p.edge?.type === 0 && !p.pauseT && !p.mate && rng.chance(0.12)) { const e = p.edge, r = e.road; p.pauseT = 3; p.pauseClip = 'idle'; p.tx = wrap(p.heading + (e.side * e.dir > 0 ? -1.4 : 1.4)); void r; act(p, 'hail'); }
  }
  return { update, stepChat, chat, brollies };
}

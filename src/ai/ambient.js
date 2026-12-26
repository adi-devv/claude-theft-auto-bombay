// Ambient life: harbour boats and the Elephanta launch, fishing boats in the bay and birds that
// scatter; it also runs the local trains (trains.js). Everything is instanced.
// Trains and boats are pure functions of simulation time, so any URL shows the same scene.
// Owner: LIFE.
import * as THREE from 'three';
import { createTrains } from './trains.js';
import { GeoBuilder, Instances, clamp, wrap, headingTo, TAU } from './util.js';

export function createAmbient(G, traffic, peds) {
  const rng = G.rng.stream('ambient'), P = G.player, focus = traffic.focus;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.65, metalness: 0.05 });
  const matD = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide });
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const seaY = (() => { const y = G.world.groundY(-900, 0); return isFinite(y) && y < -0.3 ? y : -1.6; })();

  // ---------- shapes ----------
  function smallBoat() { // wooden country craft: upswept bow, thwarts, a canopy on posts
    const b = new GeoBuilder();
    b.box(2.0, 1.0, 5.6, 0, 0.35, 0.3, 0xffffff, { tx: 1.2, tz: 1.08 });
    b.box(1.3, 1.1, 2.0, 0, 0.55, -3.3, 0xffffff, { tx: 0.55, tz: 1.1, sz: -0.5 });
    b.box(1.9, 0.06, 5.2, 0, 0.72, 0.3, 0x7a5a3a);
    b.box(2.45, 0.14, 6.0, 0, 0.86, 0.3, 0xc8421e, { tx: 1, tz: 1 });
    b.box(1.95, 0.16, 5.4, 0, 0.88, 0.3, 0x5b432c);
    for (const x of [-0.95, 0.95]) for (const z of [-0.8, 2.4]) b.box(0.07, 1.5, 0.07, x, 1.65, z, 0x8a7a60);
    b.box(2.3, 0.08, 3.8, 0, 2.42, 0.8, 0x2f6fa8, { tx: 0.86, tz: 0.96 });
    b.box(0.34, 0.6, 0.26, 0.2, 1.25, 2.9, 0xb0a890); b.box(0.2, 0.22, 0.2, 0.2, 1.66, 2.9, 0x6a4530);
    return b.build();
  }
  function launch() { // two-deck passenger launch
    const b = new GeoBuilder();
    b.box(4.6, 1.5, 15, 0, 0.4, 0.6, 0xf2f0ea, { tx: 1.1, tz: 1.03 });
    b.box(3.0, 1.6, 3.4, 0, 0.6, -8.0, 0xf2f0ea, { tx: 0.5, tz: 1.15, sz: -0.7 });
    b.box(5.1, 0.24, 15.6, 0, 1.0, 0.6, 0x1d4e8a);
    b.box(4.2, 1.7, 10.5, 0, 2.05, 1.4, 0x1a242c); b.box(4.5, 0.2, 12, 0, 2.95, 1.2, 0xf2f0ea);
    for (const x of [-2, 2]) for (const z of [-3.6, -0.6, 2.4, 5.4]) { b.box(0.14, 1.8, 0.14, x, 2.05, z, 0xf2f0ea); b.box(0.1, 1.7, 0.1, x, 3.9, z, 0xf2f0ea); }
    b.box(4.7, 0.14, 11.4, 0, 4.8, 1.0, 0xd8892a);
    for (const x of [-2.15, 2.15]) b.box(0.08, 0.5, 11.4, x, 3.3, 1.2, 0x1d4e8a);
    b.box(2.2, 1.6, 2.2, 0, 3.8, -3.6, 0xf2f0ea); b.box(2.24, 0.6, 1.9, 0, 4.1, -3.75, 0x10181e);
    b.box(0.12, 2.2, 0.12, 0, 5.9, -2.6, 0xdddddd);
    for (let i = 0; i < 9; i++) b.box(0.4, 0.8, 0.3, (i % 3 - 1) * 1.2, 3.45, -1.4 + Math.floor(i / 3) * 2.4, [0xb3122e, 0xe6c040, 0x35507a, 0xf2efe6][i % 4]);
    return b.build();
  }
  const unit = () => new GeoBuilder().box(1, 1, 1, 0, 0, 0, 0xffffff).build();
  const boats = new Instances(G.scene, smallBoat(), mat, 26, { colors: true });
  const ferries = new Instances(G.scene, launch(), mat, 5);
  const lamps = new Instances(G.scene, unit(), glow, 260, { colors: true });
  const birdB = new Instances(G.scene, new GeoBuilder().box(0.1, 0.1, 0.24, 0, 0.1, 0.02, 0xffffff, { tx: 0.6, tz: 0.8 }).box(0.07, 0.07, 0.09, 0, 0.18, -0.13, 0xffffff).box(0.07, 0.02, 0.14, 0, 0.11, 0.19, 0xffffff).build(), matD, 90, { colors: true });
  const wing = new GeoBuilder();
  wing.quad([0.02, 0, -0.08], [0.02, 0, 0.09], [0.34, 0, 0.07], [0.34, 0, -0.02], [1, 1, 1]);
  const birdW = new Instances(G.scene, wing.build(), matD, 180, { colors: true });

  // ---------- boats ----------
  const fleet = [];
  // Real boats lie at the moorings: keep the painted ones out of their way.
  const moorings = G.world.spawnPoints.moorings || [];
  const water = (x, z) => G.world.surface(x, z) === 'water' && !moorings.some((m) => Math.hypot(m.x - x, m.z - z) < 20);
  function boatAt(x, z, kind, o) { fleet.push({ x, z, kind, h: rng.range(0, TAU), ph: rng.range(0, TAU), c: rng.pick([[0.55, 0.5, 0.42], [0.1, 0.22, 0.42], [0.5, 0.09, 0.06], [0.75, 0.73, 0.66], [0.06, 0.3, 0.26]]), ...o }); }
  const given = G.world.spawnPoints.boats || [];
  for (const b of given) if (fleet.length < 12 && water(b.x, b.z)) boatAt(b.x, b.z, 'small', { h: b.heading || 0 });
  for (let i = 0; i < 60 && fleet.length < 14; i++) { // moored off the Gateway
    const x = rng.range(244, 340), z = rng.range(490, 700);
    if (water(x, z) && !fleet.some((f) => Math.hypot(f.x - x, f.z - z) < 11)) boatAt(x, z, 'small', { h: 0.3 + rng.range(-0.4, 0.4) });
  }
  for (let i = 0; i < 40 && fleet.length < 22; i++) { // fishing boats working the bay
    const x = rng.range(-1000, -640), z = rng.range(-620, 200);
    if (water(x, z)) boatAt(x, z, 'small', { roam: rng.range(18, 60), sp: rng.range(0.6, 1.5) });
  }
  // The launch runs out from the Gateway steps, round the harbour and back.
  const LOOP = [[262, 540], [300, 520], [380, 470], [480, 440], [640, 470], [720, 600], [600, 720], [430, 700], [320, 620], [268, 566]];
  for (const q of LOOP) for (let i = 0; i < 6; i++) for (const m of moorings) {
    const dx = q[0] - m.x, dz = q[1] - m.z, d = Math.hypot(dx, dz) || 1;
    if (d < 26) { q[0] += (dx / d) * (26 - d) + 1.5; q[1] += (dz / d) * (26 - d); }
  }
  const loop = new THREE.CatmullRomCurve3(LOOP.map(([x, z]) => new THREE.Vector3(x, 0, z)), true);
  const loopLen = loop.getLength(), pt = new THREE.Vector3(), tn = new THREE.Vector3();
  const LAUNCHES = [{ o: 0, v: 5.2 }, { o: 0.36, v: 5.2 }, { o: 0.71, v: 5.2 }];

  function drawBoats(t, night) {
    boats.begin(); ferries.begin();
    for (const f of fleet) {
      let x = f.x, z = f.z, h = f.h + Math.sin(t * 0.13 + f.ph) * 0.12;
      if (f.roam) { const a = f.ph + (t * f.sp) / f.roam; x += Math.cos(a) * f.roam; z += Math.sin(a) * f.roam; h = a + Math.PI; }
      const y = seaY + 0.12 + Math.sin(t * 0.9 + f.ph) * 0.11, i = boats.add(x, y, z, h, 1, 1, 1, Math.sin(t * 0.8 + f.ph) * 0.03, Math.sin(t * 1.1 + f.ph * 2) * 0.05);
      if (i >= 0) boats.color(i, f.c[0], f.c[1], f.c[2]);
      if (night) lamp(x, y + 2.7, z, h, 0.16, 0.16, 0.16, 2.6, 1.9, 0.9);
    }
    for (const l of LAUNCHES) {
      const u = (l.o + (t * l.v) / loopLen) % 1;
      loop.getPointAt(u, pt); loop.getTangentAt(u, tn);
      const h = headingTo(tn.x, tn.z), y = seaY + 0.2 + Math.sin(t * 0.7 + l.o * 9) * 0.1;
      ferries.add(pt.x, y, pt.z, h, 1, 1, 1, Math.sin(t * 0.7 + l.o * 9) * 0.015, Math.sin(t * 0.9 + l.o * 5) * 0.03);
      if (night) for (let k = -3; k <= 3; k += 2) { const ox = -Math.sin(h) * k * 1.6, oz = Math.cos(h) * k * 1.6; lamp(pt.x + ox, y + 2.85, pt.z + oz, h, 4.55, 0.1, 0.12, 2.4, 1.9, 1.1); lamp(pt.x + ox, y + 4.7, pt.z + oz, h, 4.72, 0.08, 0.1, 2.0, 0.5 + (k & 2) * 0.5, 0.3); }
    }
    boats.end(); ferries.end();
  }
  function lamp(x, y, z, h, sx, sy, sz, r, g, b) { const i = lamps.add(x, y, z, h, sx, sy, sz); if (i >= 0) lamps.color(i, r, g, b); }

  // ---------- birds ----------
  const flocks = [];
  function addFlock(x, z, n, kind) {
    const f = { x, z, kind, air: 0, birds: [], r: kind === 'crow' ? 5 : 4.2 };
    for (let i = 0; i < n; i++) f.birds.push({ ox: rng.gauss() * f.r * 0.5, oz: rng.gauss() * f.r * 0.5, h: rng.range(0, TAU), y: 0, ph: rng.range(0, TAU), up: rng.range(5, 13), w: rng.range(0.55, 0.95), R: rng.range(5, 13), k: 0 });
    flocks.push(f);
  }
  function buildBirds() {
    const net = G.world.roadnet, blocked = (x, z) => G.world.colliders.blocked(x, z, 1) || G.world.surface(x, z) === 'water' || net.surface(x, z) === 'road';
    const put = (x, z, n, kind) => { for (let i = 0; i < 12; i++) { const a = x + rng.range(-5, 5) * (i / 4), b = z + rng.range(-5, 5) * (i / 4); if (!blocked(a, b)) { addFlock(a, b, n, kind); return; } } };
    put(188, 530, 16, 'pigeon'); put(180, 555, 12, 'pigeon'); put(5, 9, 9, 'pigeon'); put(-285, -98, 9, 'pigeon'); put(222, -440, 11, 'pigeon'); put(205, 20, 7, 'crow');
    put(-180, 200, 7, 'crow'); put(-60, -390, 7, 'crow'); put(-660, -880, 9, 'crow'); put(120, -735, 8, 'crow'); put(40, 420, 6, 'pigeon');
    for (const r of net.roads) if (r.seaSide) for (let s = r.sA + 40; s < r.sB; s += 95) { const p = net.offsetPoint(r, s, -(r.half + r.footL * 0.6)); put(p.x, p.z, rng.int(4, 8), rng.chance(0.6) ? 'crow' : 'pigeon'); }
  }
  const alarm = (x, z, r) => { for (const f of flocks) if (Math.hypot(f.x - x, f.z - z) < r) lift(f); };
  const lift = (f) => { if (f.air <= 0) scattered++; f.air = Math.max(f.air, rng.range(9, 14)); };
  let scattered = 0;
  G.events.on('weapon:fired', (e) => { if (e.weapon !== 'fist') alarm(e.x ?? P.pos.x, e.z ?? P.pos.z, 70); });
  G.events.on('explosion', (e) => alarm(e.x, e.z, 140));
  function stepBirds(dt) {
    const step = G.time.step;
    for (let i = 0; i < flocks.length; i++) {
      const f = flocks[i];
      if ((step + i) % 10 === 0) {
        if (f.air > 0) { if (Math.hypot(P.pos.x - f.x, P.pos.z - f.z) > 8) f.air -= dt * 10; }
        else {
          if (Math.hypot(P.pos.x - f.x, P.pos.z - f.z) < f.r + 2.5 && (P.speed > 1 || P.vehicle)) lift(f);
          else for (const p of G.peds) if (p.state === 'flee' && Math.hypot(p.pos.x - f.x, p.pos.z - f.z) < f.r + 1) { lift(f); break; }
        }
      }
      if (Math.abs(f.x - focus.x) + Math.abs(f.z - focus.z) > 260) continue;
      for (const b of f.birds) b.k = clamp(b.k + (f.air > 0 ? dt * 0.55 : -dt * 0.22), 0, 1);
    }
  }
  function drawBirds(t) {
    birdB.begin(); birdW.begin();
    for (const f of flocks) {
      const d = Math.min(Math.hypot(f.x - focus.x, f.z - focus.z), Math.hypot(f.x - focus.cx, f.z - focus.cz));
      if (d > 130) continue;
      const cr = f.kind === 'crow' ? 1.35 : 1, col = f.kind === 'crow' ? 0.012 : 0.2, gy = f.gy ?? (f.gy = G.world.groundY(f.x, f.z));
      for (const b of f.birds) {
        const e = b.k * b.k * (3 - 2 * b.k), a = b.ph + t * b.w;
        let x = f.x + b.ox, z = f.z + b.oz, y = gy, h = b.h, pitch = 0;
        if (e > 0) { x += (f.x + Math.cos(a) * b.R * 1.6 - x) * e; z += (f.z + Math.sin(a) * b.R * 1.6 - z) * e; y += b.up * e; h = wrap(b.h + wrap(a + Math.PI - b.h) * Math.min(1, e * 3)); }
        else { const hop = Math.sin(t * 0.7 + b.ph * 3); if (hop > 0.6) pitch = -0.6 * Math.max(0, Math.sin(t * 9 + b.ph)); x += Math.sin(t * 0.1 + b.ph) * 0.8; z += Math.cos(t * 0.13 + b.ph) * 0.8; }
        let i = birdB.add(x, y, z, h, cr, cr, cr, pitch);
        if (i >= 0) birdB.color(i, col, col * 1.04, col * 1.15);
        if (e > 0.02) {
          const fl = Math.sin(t * 17 + b.ph * 5) * 0.85;
          i = birdW.add(x, y + 0.13 * cr, z, h, cr, cr, cr, 0, -fl); if (i >= 0) birdW.color(i, col * 1.2, col * 1.2, col * 1.3);
          i = birdW.add(x, y + 0.13 * cr, z, h, -cr, cr, cr, 0, fl); if (i >= 0) birdW.color(i, col * 1.2, col * 1.2, col * 1.3);
        }
      }
    }
    birdB.end(); birdW.end();
  }

  const trains = createTrains(G, traffic, peds, mat);
  buildBirds();
  return {
    update(dt) { trains.update(); stepBirds(dt); },
    frame() {
      const t = G.time.t, night = G.time.night > 0.3;
      lamps.begin();
      drawBoats(t, night); trains.draw(night, lamp); drawBirds(t);
      lamps.end();
    },
    telemetry: () => ({ boats: fleet.length, launches: LAUNCHES.length, ...trains.telemetry(), flocks: flocks.length, scattered }),
  };
}

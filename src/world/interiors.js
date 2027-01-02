// Walk-in rooms (ARCHITECTURE.md 16.2). Doors stand on real buildings; the rooms themselves are far
// off the map, built the first time they are entered and never drawn from the street.
import * as THREE from 'three';
import { CAFE_ROOM } from './rooms.js';
import LIBRARY from './rooms-library.js';
import MUSEUM from './rooms-museum.js';
import AQUARIUM from './rooms-aquarium.js';
import { METRO, entranceSigns } from './rooms-metro.js';
import PRIVATE from './rooms-private.js';
import { HOME, wear } from './room-home.js';
import { roomMaterial } from './room-kit.js';

const ROOMS = [CAFE_ROOM, LIBRARY, MUSEUM, AQUARIUM, ...METRO, ...PRIVATE, HOME]; // `share`: rooms that are one place under several names
const FAR = 4000, GAP = 220, REACH = 2.1, OFF = FAR - GAP / 2;

export function createInteriors(G, nearGeo) {
  const W = G.world, C = W.colliders, P = G.player, built = new Map();
  let cur = null, fade = 0, plan = null, veil = null, shown = -1, wait = 0, start = null;
  const api = { list: [], inside: null, enter: (id) => go(id), exit: () => go(null) };

  // The front of a building: look from an open spot towards it, then stand just outside the wall.
  function door(d) {
    let best = null; const [x, z, deg, spread = 0, of = null] = d, h = (deg * Math.PI) / 180, dx = Math.sin(h), dz = -Math.cos(h), rx = Math.cos(h), rz = Math.sin(h);
    for (let k = 0; k <= spread; k += 1.5) for (const s of k ? [1, -1] : [1]) {
      const hit = C.raycast(x + rx * k * s, 1.4, z + rz * k * s, dx, 0, dz, 90, (q) => q.type === 'box' && (of ? q.ref?.id === of : q.y1 - q.y0 > 5 && q.tag !== 'edge')); if (!hit || hit.nx * dx + hit.nz * dz > -0.6) continue;
      for (let o = 0.7; o < 16; o += 0.4) {
        const px = hit.x + hit.nx * o, pz = hit.z + hit.nz * o, s = W.surface(px, pz); if (s === 'road' || s === 'water') break; if (C.blocked(px, pz, 0.45, 0.6)) continue;
        const c = o + k * 0.12; if (!best || c < best.c) best = { c, x: px, z: pz, heading: Math.atan2(hit.nx, -hit.nz), wx: hit.x, wz: hit.z }; break;
      }
    }
    return best;
  }

  function place() { // before the street's detail is built, once every collider is in
    ROOMS.forEach((r, i) => {
      r.at = r.share ? ROOMS.findIndex((q) => q.share === r.share) : i; if (r.private) return; const d = r.site ? r.site(G) : door(r.door); if (!d) { console.warn(`interiors: no door for ${r.id}`); return; }
      api.list.push({ id: r.id, name: r.name, kind: r.kind, door: { x: +d.x.toFixed(2), z: +d.z.toFixed(2), heading: +d.heading.toFixed(4) } });
      r.front?.(nearGeo(d.wx, d.wz).at(d.wx, W.groundY(d.x, d.z), d.wz, d.heading).flood(0)); // merged into the street's own mesh
    });
  }
  function open() { // after the city has settled its ground
    const gy = W.groundY, sf = W.surface; W.groundY = (x, z, y) => (x > OFF ? cur?.def.rise?.(x, z) ?? 0 : gy(x, z, y)); W.surface = (x, z) => (x > OFF ? 'plaza' : sf(x, z));
    veil = document.createElement('div'); veil.style.cssText = 'position:fixed;inset:0;background:#050403;opacity:0;pointer-events:none;z-index:40;display:none'; document.body.appendChild(veil);
    G.events.on('game:loaded', () => wear(G, G.stats.shirt || 0, true)); // they come back in what they had on
    entranceSigns(G); W.interiors = api; const q = new URLSearchParams(location.search).get('inside'); if (q && api.list.some((l) => l.id === q)) start = q;
  }

  function make(id) {
    const def = ROOMS.find((r) => r.id === id), key = def.share || id; if (built.has(key)) { const b = built.get(key); b.arrive?.(id); return b; }
    const ox = FAR + def.at * GAP, m = roomMaterial(), u = m.uniforms, r = def.build(m, G), [w, d, h] = def.size, K = def.light;
    u.uOrg.value.set(ox, 0, 0); u.uMin.value.set(-w / 2, 0, -d / 2); u.uMax.value.set(w / 2, h, d / 2); u.uAmb.value.set(K.ambient).multiplyScalar(K.level ?? 1); u.uWall.value.set(K.wall); u.uLow.value.set(K.low);
    K.lamps.slice(0, 8).forEach(([x, y, z, col, k, fall = 0.18], i) => { u.uLampP.value[i].set(x, y, z, fall); u.uLampC.value[i].set(col).multiplyScalar(k); });
    (K.windows || []).slice(0, 4).forEach((q, i) => u.uWinP.value[i].set(...q));
    const g = new THREE.Group(); g.name = `room:${id}`; g.position.set(ox, 0, 0); g.visible = false;
    const mesh = new THREE.Mesh(r.kit.build(), m); mesh.frustumCulled = false; g.add(mesh); for (const e of r.extra || []) g.add(e); G.scene.add(g);
    const box = (x, z, hx, hz, o) => C.addBox(ox + x, z, hx, hz, o?.rot || 0, { y0: -1, y1: h, tag: 'room', ...o });
    box(-w / 2 - 1, 0, 1, d / 2 + 2); box(w / 2 + 1, 0, 1, d / 2 + 2); box(0, -d / 2 - 1, w / 2 + 2, 1); box(0, d / 2 + 1, w / 2 + 2, 1);
    for (const s of r.kit.solids) box(s.x, s.z, s.hx, s.hz, { rot: s.rot, y1: s.y1, tag: s.tag || 'room', low: s.y1 < 1.3 });
    const abs = (q) => ({ ...q, x: ox + q.x }), dx = ox;
    const info = { id, name: def.name, bounds: { minX: ox - w / 2, maxX: ox + w / 2, minZ: -d / 2, maxZ: d / 2, floorY: 0, ceilY: h }, door: { x: dx, z: d / 2 - 0.5 } };
    if (def.counter) info.counter = { x: ox + def.counter[0], z: def.counter[1] };
    if (def.plaques) info.plaques = def.plaques.map(abs);
    if (r.kit.seats.length) info.seats = r.kit.seats.map(abs);
    const b = { def, g, u, info, at: { x: ox + def.entry[0], z: def.entry[1] }, tick: r.tick, update: r.update, arrive: r.arrive, crowd: r.crowd }; built.set(key, b); b.arrive?.(id); return b;
  }

  function go(id, now = false) {
    if (plan || (id ? api.inside : !api.inside) || P.mode !== 'foot') return false;
    if (id && !api.list.some((l) => l.id === id)) return false;
    if (id && P.wanted > 0) { G.ui?.toast?.('Nobody will let you in with the police after you', 'bad'); return false; }
    plan = { id }; if (now) { swap(); plan = null; } return true;
  }
  // The lights go down, something is done, and they come up again in the same room.
  api.rest = (call) => { if (plan || !cur) return false; plan = { id: cur.info.id, call }; return true; };
  function leave() { const b = cur; b.g.visible = false; cur = null; api.inside = null; hook(false); return b.info; }
  function swap() {
    if (plan.call) { const f = plan.call; plan.done = true; wait = 0.9; f(); return; }
    const id = plan.id; plan.done = true; wait = 0.3;
    if (id) { cur = make(id); cur.g.visible = true; api.inside = cur.info; hook(true); G.playerSys?.teleport?.(cur.at.x, cur.at.z, 0); G.events.emit('interior:enter', { id, name: cur.info.name }); }
    else { const i = leave(), d = api.list.find((l) => l.id === i.id).door; G.playerSys?.teleport?.(d.x, d.z, d.heading); G.events.emit('interior:exit', { id: i.id, name: i.name }); }
  }

  // Indoors only the room and the people in it are drawn, under the room's own light. This runs as
  // the scene is about to be drawn, after every other system has had its say, and is undone after.
  const hidden = [], lights = [], save = { sky: new THREE.Color(), ground: new THREE.Color(), key: new THREE.Color(), pos: new THREE.Vector3(), cast: 1, env: 1, sun: null, on: false }, above = new THREE.Vector3(18, 60, 26);
  let roots = null;
  const keeps = (o) => o === cur.g || o.type === 'Object3D' || o.name.startsWith('person-') || o.renderOrder === 985 || roots.has(o) || (cur.crowd && o.name.startsWith('crowd')); // 985: contact shadows
  function before() {
    if (!cur || save.on) return; save.on = true;
    const e = 1, L = cur.def.light.people || {}; save.sun = null;
    roots = new Set([P.character?.root]); for (const p of G.peds) roots.add(p.character?.root);
    for (const o of G.scene.children) {
      if (!o.isLight) { if (o.visible && !keeps(o)) { hidden.push(o); o.visible = false; } continue; }
      if (o.isPointLight) continue; lights.push(o, o.intensity);
      if (o.isHemisphereLight) { save.sky.copy(o.color); save.ground.copy(o.groundColor); o.color.set(L.up || '#fff0d8'); o.groundColor.set(L.down || '#9a7c5c'); o.intensity = (L.fill ?? 1.5) * e; }
      else if (o.isDirectionalLight && !save.sun) { save.sun = o; save.key.copy(o.color); save.pos.copy(o.position); save.cast = o.shadow.intensity; o.color.set(L.key || '#ffe2b8'); o.position.copy(o.target.position).add(above); o.updateMatrixWorld(); o.intensity = (L.power ?? 1.1) * e; o.shadow.intensity = 0; }
      else o.intensity = 0;
    }
    save.env = G.scene.environmentIntensity; G.scene.environmentIntensity = Math.min(save.env, 0.1 * e);
  }
  function after() {
    if (!save.on) return; save.on = false;
    for (const o of hidden) o.visible = true; hidden.length = 0;
    for (let i = 0; i < lights.length; i += 2) { const o = lights[i]; o.intensity = lights[i + 1]; if (o.isHemisphereLight) { o.color.copy(save.sky); o.groundColor.copy(save.ground); } } lights.length = 0;
    if (save.sun) { const s = save.sun; s.color.copy(save.key); s.position.copy(save.pos); s.updateMatrixWorld(); s.shadow.intensity = save.cast; } G.scene.environmentIntensity = save.env;
  }
  let was = null;
  function hook(on) { const S = G.scene; if (on && !was) { was = [S.onBeforeRender, S.onAfterRender]; S.onBeforeRender = before; S.onAfterRender = after; } else if (!on && was) { after(); [S.onBeforeRender, S.onAfterRender] = was; was = null; } }

  const near = (q, r) => (P.pos.x - q.x) ** 2 + (P.pos.z - q.z) ** 2 < r * r;
  function update(dt) {
    if (!W.interiors) return;
    if (start && P.mode === 'foot') { const id = start; start = null; go(id, true); }
    if (!plan && cur && P.pos.x < OFF) { const i = leave(); G.events.emit('interior:exit', { id: i.id, name: i.name }); } // moved out by a mission, a hospital or a load
    else if (!plan && !cur && P.mode === 'foot' && P.pos.x > OFF && Math.abs(P.pos.z) < 600) { /* the rooms stand in a row near z = 0; far-off test pads are not indoors */ const r = ROOMS[Math.round((P.pos.x - FAR) / GAP)], l = api.list.find((q) => q.id === r?.id); if (l && !go(l.id, true)) G.playerSys?.teleport?.(l.door.x, l.door.z, l.door.heading); } // a save made indoors
    if (plan) {
      P.vel.set(0, 0, 0);
      if (!plan.done) { fade = Math.min(1, fade + dt / 0.28); if (fade >= 1) swap(); } else if ((wait -= dt) <= 0) { fade = Math.max(0, fade - dt / 0.4); if (fade <= 0) plan = null; }
      return;
    }
    const live = cur?.update?.(dt, api, cur); // a room with machinery of its own; may offer an action
    // The prompt goes through the same line the shops use; whatever PLAY offers here comes first.
    const M = G.missions?.prompt; if (P.mode !== 'foot' || P.aiming || P.sitting || (M?.key && M.action)) return;
    const offer = live || (!cur && G.missions?.trains?.offer?.());
    if (offer) { if (M) { M.key = 'E'; M.text = offer.text; M.action = offer.action; } if (G.input.pressed('interact')) offer.action(); return; }
    let text = null, id = null;
    if (cur) { if (near(cur.info.door, 1.9)) text = `Leave ${cur.info.name}`; } else for (const l of api.list) if (near(l.door, REACH)) { text = `Enter ${l.name}`; id = l.id; break; }
    if (!text) return; if (M) { M.key = 'E'; M.text = text; M.action = () => go(id); }
    if (G.input.pressed('interact') && go(id) && M) { M.key = M.text = ''; M.action = null; }
  }
  function frame() {
    if (!W.interiors) return;
    if (fade !== shown) { shown = fade; veil.style.opacity = fade.toFixed(3); veil.style.display = fade > 0 ? 'block' : 'none'; }
    if (!cur) return; const u = cur.u, hr = G.time.clock ?? 12;
    u.uTime.value = G.time.t % 3600; u.uDay.value = Math.min(1, Math.max(0, (hr - 5.8) / 1.6)) * Math.min(1, Math.max(0, (19.2 - hr) / 1.4)); u.uGrey.value = Math.max(G.weather.rain, G.weather.haze * 0.4); cur.tick?.(G.time.t);
  }
  return { place, open, update, frame, telemetry: () => ({ rooms: api.list.length, inside: api.inside?.id || null, built: built.size }) };
}

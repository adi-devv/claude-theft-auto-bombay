// Petrol bombs in the air and the fire they leave, and the sniper's scope. Owner: PLAY.
import { WEAPONS } from './weapons.js';

export function createThrown(G, { trace, damagePed, damagePlayer, particles, decal, crime, dummies }) {
  const air = [], fires = [], GRAV = 9.8;
  const stats = { thrown: 0, fires: 0, burnt: 0 };

  function toss(by, id, o, d) {
    if (air.length > 5) air.shift();
    const w = WEAPONS[id], lift = 0.24; // a little above where one looks
    air.push({ by, id, x: o.x, y: o.y, z: o.z, vx: d.x * w.speed, vy: (d.y + lift) * w.speed, vz: d.z * w.speed, t: 0 });
    stats.thrown++;
    G.events.emit('weapon:fired', { by, weapon: id, class: w.class, x: o.x, y: o.y, z: o.z, dir: { x: d.x, y: d.y, z: d.z } });
    G.audio?.play?.(id, { x: o.x, z: o.z, weapon: id, class: w.class });
  }
  function burst(b, x, z) {
    const w = WEAPONS[b.id];
    if (fires.length > 3) fires.shift();
    fires.push({ x, z, y: G.world.groundY(x, z), r: w.burnR, t: w.burn, tick: 0, puff: 0, by: b.by, w });
    stats.fires++;
    G.events.emit('weapon:impact', { x, y: 0.2, z, surface: 'glass', weapon: b.id });
    G.events.emit('fire:started', { x, z, radius: w.burnR, seconds: w.burn, by: b.by });
    particles('fire', x, 0.4, z, { count: 16, size: 0.9, speed: 3, radius: w.burnR }); particles('sparks', x, 0.4, z, { count: 8 });
    decal('scorch', x, z, x, w.burnR * 1.1);
    G.render?.flash?.(x, 1, z, 0xff8a30, 40, 0.3);
    G.pedSys?.scare?.(x, z, w.hear, 1);
    if (b.by === 'player') crime('arson', 3, x, z);
  }

  return {
    toss, air, fires, stats,
    update(dt) {
      for (let i = air.length - 1; i >= 0; i--) {
        const b = air[i], x = b.x, y = b.y, z = b.z; b.t += dt; b.vy -= GRAV * dt;
        const l = Math.hypot(b.vx, b.vy, b.vz) * dt, hit = trace(x, y, z, b.vx, b.vy, b.vz, l, b.t < 0.15 ? b.by === 'player' ? G.player.vehicle : b.by : null);
        b.x = hit.x; b.y = hit.y; b.z = hit.z;
        if (hit.kind === 'none' && b.t < 5) { if ((b.t * 60 | 0) % 4 === 0) particles('fire', b.x, b.y, b.z, { count: 1, size: 0.14, speed: 0.3 }); continue; }
        air.splice(i, 1);
        burst(b, b.x - Math.sign(b.vx) * Math.min(0.3, Math.abs(b.vx) * 0.02), b.z - Math.sign(b.vz) * Math.min(0.3, Math.abs(b.vz) * 0.02));
      }
      for (let i = fires.length - 1; i >= 0; i--) {
        const f = fires[i]; f.t -= dt;
        if (f.t <= 0) { fires.splice(i, 1); continue; }
        const k = Math.min(1, f.t / 2), R = f.r * (0.6 + 0.4 * k);
        if ((f.puff -= dt) <= 0) {
          f.puff = 0.07; const a = G.rng.fx.next() * 6.28, q = Math.sqrt(G.rng.fx.next()) * R;
          particles('fire', f.x + Math.sin(a) * q, f.y + 0.25, f.z + Math.cos(a) * q, { count: 2, size: 0.45 + 0.35 * k, speed: 1.1 });
          if (G.rng.fx.next() < 0.2) particles('smoke', f.x, f.y + 1.2, f.z, { count: 1, size: 0.8, speed: 0.8 });
        }
        if ((f.tick -= dt) > 0) continue;
        f.tick = 0.4;
        const inside = (p) => Math.hypot(p.x - f.x, p.z - f.z) < R + 0.3;
        for (const list of [G.peds, dummies]) for (const p of [...list]) if (p.health > 0 && inside(p.pos)) { stats.burnt++; damagePed(p, f.w.dmg, { by: f.by, weapon: 'petrol', part: 'body', x: f.x, z: f.z, dirX: 0, dirZ: 0 }); }
        for (const v of [...G.vehicles]) if (!v.destroyed && Math.hypot(v.pos.x - f.x, v.pos.z - f.z) < R + (v.hx || 0.9)) v.damage?.(f.w.vdmg, { by: f.by, x: f.x, z: f.z, kind: 'fire' });
        if (G.player.mode === 'foot' && inside(G.player.pos)) damagePlayer(5, { by: f.by, kind: 'fire', x: f.x, z: f.z });
      }
    },
  };
}

// Down the scope: a narrow lens, a black ring, and a slower mouse.
export function createScope(G) {
  let el = null, on = false, sent = { x: 0, y: 0 };
  return {
    get on() { return on; },
    update() {
      const p = G.player, w = WEAPONS[p.weapon];
      on = !!w?.scope && p.mode === 'foot' && G.input.down('aim') && p.aiming && !G.debugCam && !(G.combat?.reloading);
      const L = G.input.look, rx = L.dx - sent.x, ry = L.dy - sent.y;
      sent.x = on ? -0.74 * rx : 0; sent.y = on ? -0.74 * ry : 0;
      if (sent.x || sent.y) G.input.injectLook?.(sent.x, sent.y);
    },
    frame() {
      const ch = G.player.character;
      const zoom = on ? Math.tan((G.camera.fov || 50) * 0.00873) / Math.tan(WEAPONS[G.player.weapon].scope * 0.00873) : 1; // the camera owns fov, so the lens is its zoom
      if (Math.abs(G.camera.zoom - zoom) > 0.01) { G.camera.zoom = zoom; G.camera.updateProjectionMatrix(); }
      if (ch?.root && ch.scoped !== on) { ch.scoped = on; ch.root.visible = !on; }
      if (on && !el) {
        el = document.createElement('div'); el.className = 'scope';
        el.style.cssText = 'position:fixed;inset:0;z-index:4;pointer-events:none;background:linear-gradient(#0c0a08,#0c0a08) 50% 50%/1.5px 74vh no-repeat,linear-gradient(#0c0a08,#0c0a08) 50% 50%/74vh 1.5px no-repeat,linear-gradient(#0c0a08,#0c0a08) 50% calc(50% + 24vh)/5px 26vh no-repeat,radial-gradient(circle at 50% 50%,transparent 0,transparent 36.4vh,rgba(120,84,30,.55) 36.6vh,#090807 38vh)';
        document.body.appendChild(el);
      }
      if (el) el.style.display = on ? '' : 'none';
    },
  };
}

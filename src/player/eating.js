import * as THREE from 'three';
// Eating something bought at a stall: about two seconds of it in the hand, walking slowly at
// most, health coming back over the seconds after each bite. Breaking off loses what is left.
const TIME = 2.1, FULL = 2.8; // seconds it takes here, and the length of the 'eat' clip

export function createEating(G) {
  const P = G.player;
  let t = 0, worth = 0, owed = 0;
  let snack = null; // a bun with a fried potato ball in it, smaller after each bite
  function show(on, left = 1) {
    if (!on) { if (snack) snack.visible = false; return; }
    if (!snack) {
      const part = (r, y, sy, c) => { const g = new THREE.SphereGeometry(r, 10, 7).toNonIndexed(); g.scale(1, sy, 1); g.translate(0, y, 0); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
      const L = [part(0.043, 0.02, 0.55, [0.62, 0.3, 0.09]), part(0.037, 0.003, 0.5, [0.55, 0.29, 0.03]), part(0.043, -0.016, 0.4, [0.78, 0.58, 0.32])], g = new THREE.BufferGeometry();
      for (const k of ['position', 'normal', 'color']) { const n = L.reduce((q, p) => q + p.attributes[k].array.length, 0), f = new Float32Array(n); let at = 0; for (const p of L) { f.set(p.attributes[k].array, at); at += p.attributes[k].array.length; } g.setAttribute(k, new THREE.BufferAttribute(f, 3)); }
      snack = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })); snack.name = 'vada-pav'; snack.position.set(-0.02, 0, 0.03);
    }
    const h = P.character?.hand?.('right'); if (h && snack.parent !== h) h.add(snack);
    snack.visible = true; const k = 0.45 + 0.55 * left; snack.scale.set(k, 1, 1);
  }
  const api = {
    get active() { return t > 0; },
    get owed() { return owed; },
    start(health) {
      if (t > 0) return false;
      t = TIME; worth = health; P.eating = true;
      if (P.mode === 'foot') P.character?.play?.('eat', { fade: 0.15, loop: false, restart: true, speed: FULL / TIME });
      return true;
    },
    stop() { t = 0; worth = 0; P.eating = false; if (P.character?.clip === 'eat') P.character.play('idle', { fade: 0.2 }); },
    update(dt) {
      show(t > 0 && P.mode === 'foot', t / TIME);
      if (t > 0) {
        const I = G.input;
        if (P.mode !== 'foot' || P.health <= 0 || ['fire', 'aim', 'jump', 'enterExit', 'sprint'].some((a) => I.pressed(a))) api.stop();
        else { const k = Math.min(dt, t) / TIME; owed += worth * k; t -= dt; if (t <= 1e-6) { t = 0; P.eating = false; } }
      }
      if (P.health <= 0) owed = 0;
      if (owed > 0) { // swallowed: about a quarter of it a second
        const give = Math.min(owed, Math.max(9, worth * 0.3) * dt); owed = owed - give < 1e-6 ? 0 : owed - give;
        P.health = Math.min(P.maxHealth, P.health + give);
      }
    },
  };
  G.events.on('player:damaged', (e) => { if (t > 0 && (e?.amount ?? 0) > 3) api.stop(); });
  G.events.on('player:respawn', () => { owed = 0; if (t > 0) api.stop(); });
  return api;
}

// Full characters standing in, close to the camera, for people who are otherwise drawn cheaply:
// the instanced crowd (platforms, coaches, the metro) and the figures built into vehicles.
// The crowd offers each person with take(); vehicles are looked through here. Whoever is not
// offered again in the next frame goes back to the cheap figure.
import * as THREE from 'three';

const IN = 6.6, OUT = 7.4, MAX = 18, PER_FRAME = 3, POSES = ['idle', 'sit', 'idle', 'cower', 'hang', 'talk']; // by crowd.js POSE
// The bars, as player/index.js holds them; a bus's passengers sit where vehicles/others.js puts them.
const GRIPS = { scooter: [0.268, 0.994, -0.313], bike: [0.312, 1.043, -0.343] };
const BUS = []; for (const y of [1.1, 2.89]) for (const [x, z] of [[-0.8, -1.4], [0.62, -0.4], [-0.6, 0.6], [0.9, 1.6], [-0.9, 2.6], [0.7, -2.4]]) BUS.push([x, y, z]);
const hex = (c) => new THREE.Color(c[0], c[1], c[2]).getHex(THREE.LinearSRGBColorSpace);
const v3 = new THREE.Vector3();
// Where the picture is taken from: a camera set by hand counts from the step it is set in.
export const eyeOf = (G) => G.debugCam || G.camera?.position || G.player.pos;
export const zoomOf = (G) => Math.tan((G.debugCam?.fov || G.camera?.fov || 55) * 0.00873) * 1.92;

export function createStandIns(G) {
  const live = [], rest = [], hidden = new Set();
  let made = 0, missed = 0, zoom = 1, last = 0, cut = true, ex = 0, ez = 0;
  const far = (x, y, z) => { const c = eyeOf(G); return Math.hypot(x - c.x, Math.max(0, Math.abs(y - c.y) - 0.6), z - c.z) * zoom; };
  function find(key, seat, x, z) {
    let b = null, bd = 9; // the same look may be in two coaches: the nearest one
    for (const e of live) if (e.key === key && e.seat === seat && !e.seen) { const d = (e.x - x) ** 2 + (e.z - z) ** 2; if (d < bd || seat >= 0) { b = e; bd = d; } }
    return b;
  }
  function claim(key, seat, kind, x, y, z, opts) {
    const e = find(key, seat, x, z), d = far(x, y, z);
    if (d > (e ? OUT : IN)) return null;
    if (e) { e.seen = true; e.x = x; e.z = z; return e; }
    // Anybody within 5.2 m is made at once; further off a few a frame, up to a limit.
    if (!G.characters?.create || live.length >= (d < 5.2 ? MAX + 20 : MAX) || (made >= PER_FRAME && !cut && d > 5.2)) { if (d < 5) missed++; return null; }
    made++;
    const ch = G.characters.create(opts()), n = { key, seat, kind, ch, x, z, seen: true };
    ch.root.castShadow = false; live.push(n); return n; // the crowd's figures cast none either
  }
  // One of the crowd; true when a full character is drawn instead.
  function take(x, y, z, heading, scale, look, pose) {
    const e = claim(look, -1, 'crowd', x, y + 1.3, z, () => {
      const seed = Math.floor((look.top[0] * 7919 + look.top[2] * 104729 + look.bottom[1] * 1299709 + scale * 15485863) * 10) >>> 0, f = look.female;
      return { build: { height: scale }, seed, role: look.uniform ? 'cop' : 'civilian', outfit: look.uniform ? null : look.skirt ? 'sari' : f ? (seed % 2 ? 'salwar' : 'jeansW') : null, palette: look.uniform ? null : { top: hex(look.top), bottom: hex(look.bottom) } };
    });
    if (!e) return false; e.ch.dry = true; // platforms and coaches have a roof
    e.ch.setPose(x, pose === 1 ? y + 0.74 * scale : y, z, heading); e.ch.play(POSES[pose] || 'idle', { fade: 0.2 });
    return true;
  }
  const OLD = { auto: 'shirtOld', bus: 'shirt' }, KHAKI = { top: 0x9a8350, bottom: 0x6d6148 };
  function seats(v) {
    const S = v.spec, two = !!S.twoWheeler, M = v.mesh.matrix;
    const put = (i, s, clip, role) => {
      v3.set(s[0], s[1] - 0.05, s[2]).applyMatrix4(M);
      const e = claim(v, i, i ? 'passenger' : 'driver', v3.x, v3.y + 0.6, v3.z, () => ({
        seed: v.id * 131 + i * 17 + 5, role, build: { height: two ? 0.98 : 0.93, width: 0.96 },
        outfit: (!i && OLD[v.type]) || null, palette: !i && role === 'driver' && /^(auto|bus|taxi)$/.test(v.type) ? KHAKI : null,
      }));
      if (!e) return false;
      const c = e.ch; v3.set(s[0], s[1] - 0.05, s[2]).applyMatrix4(M); c.root.position.copy(v3); c.root.quaternion.copy(v.mesh.quaternion); c.bike = two; c.steer = v.steer || 0;
      if (two && !i) { const g = GRIPS[v.type] || GRIPS.scooter; c.bars = [g[0], g[1] - s[1] + 0.05, g[2] - s[2]]; }
      c.play(clip, { fade: 0 }); return true;
    };
    let driver = false, all = false;
    if (v.driver && v.driver !== 'player') driver = put(0, S.seat[0], two ? 'sitBike' : 'sitCar', v.driver === 'police' ? 'cop' : 'driver');
    if (!v.destroyed && !two && v.occupants > (v.driver ? 1 : 0)) {
      const one = S.seat.find((q) => q[2] > 0.5 && (v.type === 'auto' ? q[0] > 0 : q[0] < 0)), L = v.type === 'bus' ? BUS : one ? [one] : [];
      if (L.some((s) => { v3.set(s[0], s[1], s[2]).applyMatrix4(M); return far(v3.x, v3.y + 0.6, v3.z) < (v.hidePass ? OUT : IN); })) {
        // The built-in passengers go all at once, so a bus hands everybody over: near ones in full, the rest to the crowd.
        const got = L.map((s, i) => put(i + 1, s, 'sit', 'civilian')); all = L.length > 1 || got[0];
        if (L.length > 1) L.forEach((s, i) => { if (got[i]) return; v3.set(s[0], s[1] - 0.05, s[2]).applyMatrix4(M); rest.push([v3.x, v3.y - 0.7, v3.z, v.heading, v.id + i]); });
      }
    }
    show(v, driver, all);
  }
  function show(v, driver, all) {
    if (driver || v._stand) v.hideDriver = driver;
    v._stand = driver; v.hidePass = all; if (driver || all) hidden.add(v); else hidden.delete(v);
  }
  return {
    live, rest, take,
    begin() { made = missed = 0; rest.length = 0; zoom = zoomOf(G); const c = eyeOf(G); cut = Math.hypot(c.x - ex, c.z - ez) > 3; ex = c.x; ez = c.z; /* a cut: everybody at once */ for (const e of live) e.seen = false; },
    vehicles() {
      const c = eyeOf(G);
      for (const v of G.vehicles) if (v.mesh && !v.spec.water && !v.fallback) { if (Math.hypot(v.pos.x - c.x, v.pos.z - c.z) * zoom < OUT + v.spec.radius) seats(v); else if (hidden.has(v)) show(v, false, false); }
      for (const v of hidden) if (v.removed) hidden.delete(v);
    },
    end() {
      const dt = Math.min(0.1, Math.max(0, G.time.t - last)); last = G.time.t;
      for (let i = live.length - 1; i >= 0; i--) { const e = live[i]; if (e.seen) e.ch.update(dt, 0); else { e.ch.root.castShadow = true; e.ch.dispose(); live.splice(i, 1); } }
    },
    get missed() { return missed; }, // people within 5 m still drawn the cheap way this frame
    // For the harness: everybody drawn this way, how far from the camera and with which build.
    report: () => live.map((e) => ({ kind: e.kind, type: e.key.type || null, d: +far(e.x, e.ch.root.position.y + (e.seat < 0 ? 1.3 : 0.6), e.z).toFixed(2), detail: e.ch.detail })),
  };
}

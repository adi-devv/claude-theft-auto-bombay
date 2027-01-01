// Renderer: HDR pipeline, day cycle lighting, three fitted shadow cascades, weather, effects.
// Contract: ARCHITECTURE.md sections 3, 4.3 (WORLD → everyone) and 8.
import * as THREE from 'three';
import { S, ssr, lampMap } from './shared.js';
import { createSky } from './sky.js';
import { createPost } from './post.js';
import { createGlows, createParticles, createDecals, createRain, createContacts } from './effects.js';
import { opaqueOrder, CasterFrustum, batchFar, gpuClock, createGovernor } from './perf.js';

// Layer 1 holds the merged static shadow casters: the sun sees them, the camera never does.
export const SHADOW_LAYER = 1;

const CASCADES = [
  { r: 24, ahead: 17, size: 2048, back: 420, every: 1, soft: 1.6, bias: -0.00004, nbias: 0.035 },
  { r: 96, ahead: 74, size: 2048, back: 480, every: 2, soft: 1.4, bias: -0.00008, nbias: 0.14 },
  { r: 420, ahead: 330, size: 2048, back: 560, every: 0, soft: 1.3, bias: -0.00016, nbias: 0.55 },
];

const people = import('../player/characters.js'); people.catch(() => {}); // asked for at once, used at the end of init()

export default function create(G) {
  let renderer, sky, post, glows, particles, decals, rain, contacts, frameNo = 0;
  const suns = [], swapped = [], small = [], one = [];
  const q = G.params.q;
  const dprCap = { low: 1, med: 1.25, high: 1.5 }[q];
  const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.25);
  const head = new THREE.SpotLight(0xfff0d8, 0, 90, 0.62, 0.9, 1.35);
  const flash = new THREE.PointLight(0xffa050, 0, 45, 1.8);
  const flashState = { t: 0, dur: 1, power: 0 };
  const ambient = new THREE.Color();
  const v = new THREE.Vector3(), fwd = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  const fxLight = { sunV: new THREE.Vector3(), sunC: new THREE.Color(), fl: new THREE.Vector4(), w: 1, h: 1 };
  let warmed = false, loadMs = 0;
  const lastDir = new THREE.Vector3(0, 1, 0);
  let wall = null, surfT = 1; // surf(): points along the sea wall, seconds to the next burst
  const bolt = { next: 3, t: 9, power: 0, az: 0, a: 0, lit: false };
  // The light that casts the shadows this frame: sun or moon, or a lightning strike.
  const key = { dir: new THREE.Vector3(0, 1, 0), color: new THREE.Color(), power: 0 };
  const strike = (b) => (b < 0.62 ? Math.exp(-b * 15) + (b > 0.10 ? 0.75 * Math.exp(-(b - 0.10) * 18) : 0) + (b > 0.23 ? 0.5 * Math.exp(-(b - 0.23) * 11) : 0) : 0);
  const lastFar = { x: 1e9, z: 1e9, d: new THREE.Vector3(), f: new THREE.Vector3(), age: 0 };

  // Dynamic resolution (perf.js). Off for frozen and hand-stepped captures, whose frame intervals
  // say nothing about the GPU.
  let clock, gov = { scale: 1 }, weak = false, far = null;
  const view = { planes: null, dir: key.dir, pos: null, f: new THREE.Frustum(), m: new THREE.Matrix4() };
  function govern(dt) {
    if (!warmed || G.params?.freeze || G.params?.manual || document.hidden) return;
    gov.frame(dt);
  }

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap), full = w * h * dpr * dpr;
    // A window much larger than 960 x 540 may be drawn at less than 70% on a GPU that needs it.
    gov.floor = Math.max(0.45, Math.min(0.7, Math.sqrt((960 * 540) / full)));
    renderer.setPixelRatio(dpr * gov.scale);
    renderer.setSize(w, h, false);
    G.camera.aspect = w / h;
    G.camera.updateProjectionMatrix();
    post.resize(renderer.domElement.width, renderer.domElement.height, weak && full > 1.1e6 ? 2 : null);
  }

  // How fast is this GPU? A fixed job behind the loading screen, timed once. A weak one starts at
  // the scale that should hold 60 fps in its window instead of dropping to it in play.
  function probe() {
    gov.probeMs = post.probe(); weak = gov.probeMs > 18; // about 32 on Radeon integrated graphics, 10 or less on a GTX 1650
    if (!weak || G.params.freeze || G.params.manual) return;
    const px = renderer.domElement.width * renderer.domElement.height;
    if (px > 6.5e5) { gov.scale = Math.max(gov.floor, Math.round(Math.sqrt(6.5e5 / px) * 20) / 20); }
    resize();
  }

  function fitCascade(i) {
    const c = CASCADES[i], L = suns[i], cam = L.shadow.camera, d = key.dir;
    G.camera.getWorldDirection(fwd);
    fwd.y *= 0.35; if (fwd.lengthSq() < 0.01) fwd.set(0, 0, -1); fwd.normalize();
    // Looking down from high up, the ground being looked at is what needs the shadow.
    v.copy(G.camera.position).addScaledVector(fwd, c.ahead);
    v.y = Math.min(v.y, c.r * 0.45);
    // Snap to whole texels in light space so edges do not crawl.
    right.crossVectors(THREE.Object3D.DEFAULT_UP, d).normalize(); up.crossVectors(d, right);
    const texel = (c.r * 2) / c.size, a = v.dot(right), b = v.dot(up);
    v.addScaledVector(right, Math.round(a / texel) * texel - a).addScaledVector(up, Math.round(b / texel) * texel - b);
    L.target.position.copy(v);
    L.position.copy(v).addScaledVector(d, c.back);
    cam.left = -c.r; cam.right = c.r; cam.top = c.r; cam.bottom = -c.r; cam.near = 1; cam.far = c.back + c.r * 1.6;
    cam.updateProjectionMatrix();
    L.updateMatrixWorld(); L.target.updateMatrixWorld();
    L.shadow.needsUpdate = true;
  }

  function updateShadows() {
    for (let i = 0; i < 3; i++) {
      suns[i].intensity = i === 0 ? key.power : 0;
      suns[i].color.copy(key.color);
    }
    suns[0].position.copy(suns[0].target.position).addScaledVector(key.dir, CASCADES[0].back);
    fitCascade(0);
    const turned = frameNo > 3 && lastDir.dot(key.dir) < 0.99; lastDir.copy(key.dir); // a strike moves the light at once
    if (frameNo % 2 === 0 || turned) fitCascade(1); // the three maps take turns, also at boot
    G.camera.getWorldDirection(fwd);
    const p = G.camera.position, L = lastFar;
    const moved = Math.hypot(p.x - L.x, p.z - L.z) > 30 || L.d.dot(key.dir) < 0.99995 || L.f.dot(fwd) < 0.93;
    if (moved && frameNo % 2 === 1 && frameNo > 1 && !turned) {
      fitCascade(2); G.camera.getWorldDirection(fwd);
      L.x = p.x; L.z = p.z; L.d.copy(key.dir); L.f.copy(fwd);
    }
  }

  // Extra light baked into the lamp map: floodlit landmarks, kiosks, anything that glows. It
  // reaches the ground, people, vehicles and smoke, at night only, and costs nothing a frame.
  // Requests are kept until the world has baked its lamps, then stamped in together.
  const spills = [];
  function spillLight(x, z, { hx = 0, hz = 0, heading = 0, reach = 15, color = 0xffc890, power = 0.3 } = {}) { spills.push({ x, z, hx, hz, c: Math.cos(heading), s: Math.sin(heading), reach, color: new THREE.Color(color), power }); }
  function stampSpills() {
    const { data, width: W, height: H } = lampMap.image;
    if (!spills.length || W < 2) return;
    const [x0, z0, iw, ih] = S.rect, px = 1 / iw / W, pz = 1 / ih / H;
    for (const l of spills.splice(0)) {
      const R = Math.hypot(l.hx, l.hz) + l.reach, rgb = [l.color.r, l.color.g, l.color.b];
      const i0 = Math.max(0, Math.floor((l.x - R - x0) / px)), i1 = Math.min(W - 1, Math.ceil((l.x + R - x0) / px)), j0 = Math.max(0, Math.floor((l.z - R - z0) / pz)), j1 = Math.min(H - 1, Math.ceil((l.z + R - z0) / pz));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const dx = x0 + (i + 0.5) * px - l.x, dz = z0 + (j + 0.5) * pz - l.z;
        const d = Math.hypot(Math.max(0, Math.abs(dx * l.c + dz * l.s) - l.hx), Math.max(0, Math.abs(-dx * l.s + dz * l.c) - l.hz));
        if (d >= l.reach) continue;
        // The lit thing itself is only touched lightly (it glows already), and light that is
        // there already is topped up, not doubled.
        const w = (1 - d / l.reach) ** 2 * l.power * (d > 0 || l.hx === 0 ? 1 : 0.2), n = (j * W + i) * 4;
        for (let k = 0; k < 3; k++) { const e = (data[n + k] / 255) ** 2; data[n + k] = Math.min(255, Math.sqrt(Math.max(e, rgb[k] * w + e * 0.35)) * 255); }
      }
    }
    lampMap.needsUpdate = true;
  }
  const FLOODLIT = { gateway: 0.5, taj: 0.42, cst: 0.46, bmc: 0.4, rajabai: 0.36, highcourt: 0.28, museum: 0.34, flora_fountain: 0.08, townhall: 0.3, crawford: 0.26, eros: 0.34, regal_cinema: 0.34, churchgate: 0.26 };

  // While the other systems load, hand every new material to the driver as soon as it is in the
  // scene: the browser compiles programs on its own threads and the first frame finds them ready.
  let seen = 0, sample = null; // sample: stands in for the people, who come last and whose shader takes longest
  const every = (f) => { G.scene.traverse(f); if (sample) f(sample); };
  // Asking the driver anything makes this thread wait until it has done all it was given. A fence
  // can be looked at without waiting, so nothing is asked before the last batch is through.
  let fence = null;
  const mark = () => { const gl = renderer.getContext(); if (fence) gl.deleteSync(fence); fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); };
  const idle = () => { if (!fence) return true; const gl = renderer.getContext(); if (gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED) return false; gl.deleteSync(fence); fence = null; return true; };
  function precompile() {
    const mats = new Set();
    every((o) => { if (o.material) for (const m of [].concat(o.material)) mats.add(m); });
    const t0 = performance.now();
    if (mats.size !== seen) { seen = mats.size; dress(); compileAll(); mark(); }
    // Whatever has been compiled by now; not while the city is being uploaded, which would have to queue behind it.
    else if (G.systems.world?.ok && idle()) { firstDraws(); mark(); }
    loadMs += performance.now() - t0;
  }
  // Tell the light patch which pixels of a person are skin (detail.js names its slot cSlot). Done
  // before the first compile, or the longest shader in the game is built twice.
  function dress() {
    every((o) => {
      const m = o.material;
      if (m) for (const n of [].concat(m)) sky.adopt(n);
      if (m?.name !== 'character' || m.userData.sbSkin || m.defines?.SB_SKIN) return;
      const own = m.onBeforeCompile; m.userData.sbSkin = true;
      m.onBeforeCompile = (sh, r) => { own.call(m, sh, r); if (/\bcSlot\s*=/.test(sh.fragmentShader)) sh.fragmentShader = '#define SB_SKIN ( cSlot < 0.5 ? 1.0 : 0.0 )\n' + sh.fragmentShader; };
    });
  }
  // A compiled program is not a finished one: the driver builds the real thing at the first draw,
  // and that froze the game for up to two seconds whenever something new came into view (the first
  // skid mark, the first lamp post knocked over). So each kind of material is drawn once, as one
  // triangle, into the real targets while the loading screen is up; the driver works on it in its
  // own process while the city is being built.
  const drawn = new Set();
  let waiting = 0; // kinds whose program the driver has not finished
  function firstDraws() {
    waiting = 0;
    const pick = [], progs = [], hide = [], kin = new Map(), geos = new Map(), undo = [];
    G.scene.traverse((o) => {
      if (!(o.isMesh || o.isPoints || o.isLine) || !o.material || o.name === 'far') return; // batchFar() still needs the arrays of 'far'
      for (const m of [].concat(o.material)) {
        const k = `${m.uuid}|${o.isInstancedMesh ? (o.instanceColor ? 2 : 1) : 0}|${o.isSkinnedMesh ? 1 : 0}|${o.receiveShadow ? 1 : 0}|${o.castShadow ? 1 : 0}`;
        if (drawn.has(k) || !o.geometry?.attributes.position?.count) continue;
        const P = renderer.properties.get(m).currentProgram; if (!P || !P.isReady()) { waiting++; continue; }
        drawn.add(k); progs.push(P); if (!pick.includes(o)) pick.push(o);
      }
    });
    if (!pick.length) return;
    for (const P of progs) { P.getUniforms(); P.getAttributes(); } // these wait for the driver: all of them before the first draw, not one behind each
    // The same for textures: the walls' array is many megabytes and would wait behind every draw before it.
    const tex = (t) => { if (t?.isTexture && !t.isRenderTargetTexture && t.version > 0 && t.image) renderer.initTexture(t); };
    for (const o of pick) for (const m of [].concat(o.material)) { for (const k in m) tex(m[k]); const u = renderer.properties.get(m).uniforms; for (const k in u) tex(u[k]?.value); }
    const chosen = new Set(pick);
    G.scene.traverse((o) => { if (!chosen.has(o) && (o.isMesh || o.isPoints || o.isLine || o.isSprite)) { hide.push(o, o.layers.mask); o.layers.mask = 0; } });
    for (const o of pick) {
      for (let p = o; p; p = p.parent) if (!kin.has(p)) { kin.set(p, p.visible); p.visible = true; }
      undo.push([o, o.layers.mask, o.frustumCulled, o.count]); o.layers.mask = 1; o.frustumCulled = false; if (o.isInstancedMesh && !o.count) o.count = 1;
      const g = o.geometry; if (geos.has(g)) continue;
      geos.set(g, [g.drawRange.start, g.drawRange.count, g.instanceCount]); g.setDrawRange(0, 3); if (g.isInstancedBufferGeometry && !(g.instanceCount > 0)) g.instanceCount = 1;
    }
    G.scene.environment = sky.envMap; G.camera.updateMatrixWorld(); fitCascade(0); fitCascade(1);
    const swept = suns.map((L) => L.shadow._frustum.view); for (const L of suns) L.shadow._frustum.view = null;
    try { post.render(G.scene, G.camera, { exposure: 1, wet: 0, night: 0, time: 0, ssrOn: false }); }
    finally {
      suns.forEach((L, i) => { L.shadow._frustum.view = swept[i]; });
      for (const [g, [s, c, n]] of geos) { g.setDrawRange(s, c); if (g.isInstancedBufferGeometry) g.instanceCount = n; }
      for (const [o, m, f, n] of undo) { o.layers.mask = m; o.frustumCulled = f; if (o.isInstancedMesh) o.count = n; }
      for (const [o, was] of kin) o.visible = was;
      for (let i = 0; i < hide.length; i += 2) hide[i].layers.mask = hide[i + 1];
    }
  }
  const asked = new Set(); // what the driver has been given, by everything a program depends on
  function compileAll() {
    const fresh = [];
    every((o) => {
      if (!o.material) return; let add = false;
      for (const m of [].concat(o.material)) { const k = `${m.uuid}|${m.version}|${o.isInstancedMesh ? (o.instanceColor ? 2 : 1) : 0}|${o.isSkinnedMesh ? 1 : 0}|${o.receiveShadow ? 1 : 0}|${o.geometry ? Object.keys(o.geometry.attributes).join() : ''}`; if (!asked.has(k)) { asked.add(k); add = true; } }
      if (add) fresh.push(o);
    });
    if (!fresh.length) return;
    G.scene.environment = sky.envMap;
    const rt = renderer.getRenderTarget();
    renderer.setRenderTarget(post.target);
    renderer.compile({ traverseVisible() {}, traverse(f) { for (const o of fresh) f(o); } }, G.camera, G.scene);
    renderer.setRenderTarget(rt);
  }

  // First frame, behind the loading screen: compile everything the scene holds, shown or not, so
  // the first explosion or shower does not stall on a shader.
  function warmUp() {
    warmed = true; const t0 = performance.now(); glows.necklace(G.world); far = batchFar(G.scene);
    for (const l of G.world.landmarks ?? []) if (FLOODLIT[l.id] && l.w) spillLight(l.x, l.z, { hx: l.w / 2, hz: l.d / 2, heading: ((l.heading ?? 0) * Math.PI) / 180, reach: 26, color: 0xffb978, power: FLOODLIT[l.id] });
    sample = null; dress(); compileAll();
    loadMs += performance.now() - t0;
  }

  // The last thing before the first frame: wait for the driver here, behind the loading screen, and
  // not in the first seconds of play. Without blocking, and not for ever: on a machine so busy that
  // the driver is still at it after `most` ms, the game starts and the rest comes as it is seen.
  async function settle(most = 6000) {
    const t0 = performance.now(), nap = () => new Promise((r) => setTimeout(r, 12));
    if (!warmed) { G.camera.updateMatrixWorld(); warmUp(); }
    for (let calm = 0; calm < 2 && performance.now() - t0 < most; await nap()) if (idle()) { const n = drawn.size; firstDraws(); mark(); calm = waiting || drawn.size > n ? 0 : calm + 1; }
    warmStats = { kinds: drawn.size, left: waiting, ms: Math.round(performance.now() - t0) };
  }
  let warmStats = null;

  // Headlights: a real spot for the player's vehicle; the road shader draws the nearest ten.
  const near = [];
  function updateHeadlights() {
    const A = ssr.uVehA.value, B = ssr.uVehB.value, cp = G.camera.position;
    const pv = G.player.vehicle, dark = S.b[2] > 0.3 || G.weather.rain > 0.3;
    near.length = 0;
    for (const ve of G.vehicles) {
      if (!ve.pos || ve.destroyed) continue;
      const lit = ve.ctrl?.lights ?? (dark && ve.driver);
      if (!lit) continue;
      ve._d2 = (ve.pos.x - cp.x) ** 2 + (ve.pos.z - cp.z) ** 2;
      if (ve._d2 < 12000) near.push(ve);
    }
    near.sort((a, b) => a._d2 - b._d2);
    for (let i = 0; i < 10; i++) {
      const ve = near[i];
      if (!ve) { B[i].z = 0; continue; }
      const h = ve.heading;
      A[i].set(ve.pos.x, ve.pos.z, Math.sin(h), -Math.cos(h));
      const k = Math.max(0.01, (ve === pv ? 4.2 : 2.8) * (ve.lampK ?? 1)); // lampK: what broken headlamps leave; strength of the pool on the road; the tail glow keeps its own level
      B[i].set(ve.hz ?? (ve.spec?.length ?? 4) / 2, ve.hx ?? 0.8, k, (ve.ctrl?.brake > 0.05 ? 2.2 : 1) / k);
    }
    const on = pv && !pv.destroyed && !pv.spec?.water && (pv.ctrl?.lights ?? dark);
    head.intensity = on ? 210 * (pv.lampK ?? 1) * Math.max(0.12, S.b[2]) : 0;
    if (on) {
      const h = pv.heading, sx = Math.sin(h), sz = -Math.cos(h), l = pv.hz ?? 2;
      head.position.set(pv.pos.x + sx * l, pv.pos.y + 0.75, pv.pos.z + sz * l);
      head.target.position.set(pv.pos.x + sx * (l + 24), pv.pos.y - 0.15, pv.pos.z + sz * (l + 24));
      head.target.updateMatrixWorld();
    }
  }

  return {
    name: 'render',
    async init() {
      const t0 = performance.now();
      renderer = new THREE.WebGLRenderer({ canvas: G.canvas, antialias: false, powerPreference: 'high-performance', reversedDepthBuffer: true, stencil: false });
      renderer.toneMapping = THREE.NoToneMapping; // the composite pass does it, and the sRGB curve
      renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      // A caster may name a lighter build for its shadow (userData.shadowGeo: same bones, same pose).
      const drawShadows = renderer.shadowMap.render;
      renderer.shadowMap.render = (lights, scene, cam) => {
        for (const o of scene.children) if (o.userData.shadowGeo && o.geometry !== o.userData.shadowGeo) swapped.push(o, o.geometry), (o.geometry = o.userData.shadowGeo);
        for (const L of lights) {
          // Bicycles, sacks and the like are drawn unculled, so the size test never sees them: past
          // the first cascade their shadow is a smudge that costs as much as the thing itself.
          if (L === suns[1] && L.shadow.needsUpdate) for (const top of scene.children) for (const o of top.isGroup && top.visible ? top.children : [top]) { if (!o.isInstancedMesh || !o.castShadow || !o.visible) continue; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); if (o.geometry.boundingSphere.radius < 2.2) { small.push(o); o.castShadow = false; } }
          one[0] = L; drawShadows.call(renderer.shadowMap, one, scene, cam);
          for (const o of small) o.castShadow = true; small.length = 0;
        }
        for (let i = 0; i < swapped.length; i += 2) swapped[i].geometry = swapped[i + 1];
        swapped.length = 0;
      };
      renderer.setOpaqueSort(opaqueOrder);
      clock = gpuClock(renderer); gov = createGovernor(clock, resize);
      renderer.setClearColor(0x000000, 1);
      renderer.autoClear = true;
      sky = createSky(G, renderer);
      post = createPost(renderer, q);
      glows = createGlows(G);
      particles = createParticles(G);
      decals = createDecals(G);
      contacts = createContacts(G);
      rain = createRain(G, q);
      G.scene.fog = new THREE.FogExp2(0x888888, 0.001);
      G.scene.background = null;

      CASCADES.forEach((c, i) => {
        const L = new THREE.DirectionalLight(0xffffff, 1);
        L.castShadow = true;
        const size = q === 'low' ? c.size / 2 : c.size;
        c.size = size;
        L.shadow.mapSize.set(size, size);
        L.shadow.bias = c.bias; L.shadow.normalBias = c.nbias; L.shadow.radius = c.soft;
        L.shadow.autoUpdate = false;
        L.shadow._frustum = new CasterFrustum(i === 1 ? 1.25 : 0, i < 2 ? view : null) /* cascade 1 skips people and small props; cascade 2 only sees layer 1 */;
        L.shadow.camera.layers.mask = i === 2 ? 2 : 3;
        G.scene.add(L, L.target);
        suns.push(L);
      });
      G.scene.add(hemi, head, head.target, flash);

      G.render = {
        renderer, clock, quality: q, envMap: null, sky, SHADOW_LAYER,
        render, settle,
        info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, glows: glows.count, particles: particles.count }),
        // opts.spill = metres: the lamp also lights the ground, people and vehicles around it.
        addGlow(x, y, z, color, size, opts) {
          if (opts?.spill) spillLight(x, z, { reach: opts.spill, color, power: opts.spillPower ?? 0.4 });
          return glows.add(x, y, z, color, size, opts);
        },
        particles: particles, // emit(kind, x, y, z, opts) and puff(...)
        decal: (kind, x, z, rot, size, len) => decals.add(kind, x, z, rot, size, len),
        // The same decals on a wall with outward normal (nx, nz).
        decalWall: (kind, x, y, z, nx, nz, size, rot) => decals.wall(kind, x, y, z, nx, nz, size, rot),
        spillLight,
        // A brief real light: explosions, muzzle flashes. One pooled lamp, strongest wins.
        flash(x, y, z, color = 0xffa050, power = 300, dur = 0.25) {
          const f = flashState;
          if (f.t < f.dur && f.power * (1 - f.t / f.dur) > power) return;
          flash.position.set(x, y, z); flash.color.set(color); Object.assign(f, { t: 0, dur, power });
        },
      };
      window.addEventListener('resize', resize);
      resize();
      probe();
      sky.refreshEnv(true);
      loadMs += performance.now() - t0;
      try { sample = (await people).shaderSample(); precompile(); } catch (e) { console.warn('render: early compile', e); }
      const early = setInterval(() => { if (warmed) clearInterval(early); else try { precompile(); } catch (e) { clearInterval(early); console.warn('render: early compile', e); } }, 120);
      G.events.on('explosion', (e) => { G.render.flash(e.x, (e.y ?? 0) + 2, e.z, 0xff8a3a, 2600, 1.1); });
    },

    update(dt) {
      surf(dt);
      // Lightning is part of the simulation clock so a seed replays it.
      bolt.t += dt;
      if (G.weather.kind === 'storm' && G.weather.rain > 0.7) {
        bolt.next -= dt;
        if (bolt.next <= 0) {
          const r = G.rng.stream('lightning');
          bolt.next = r.range(5, 16) * (1 - 0.45 * G.weather.severe); bolt.t = 0; bolt.power = r.range(0.4, 1); bolt.az = (bolt.power * 977.13) % 1; // no extra draw: seeds replay as before
          // Where it struck: the same bearing the sky draws it at, as far off as the thunder is late.
          const delay = r.range(0.35, 5), e = G.camera.matrixWorld.elements;
          const az = Math.atan2(-e[8], e[10]) + (bolt.az < 0.5 ? -1 : 1) * (0.08 + ((bolt.az * 2) % 1) * 0.42), far = delay * 343;
          G.events.emit('lightning', { power: bolt.power, delay, bearing: az, x: G.camera.position.x + Math.sin(az) * far, z: G.camera.position.z - Math.cos(az) * far });
        }
      }
    },

    telemetry: () => (renderer ? { quality: q, scale: +gov.scale.toFixed(2), gpuMs: +(gov.gpuMs ?? 0).toFixed(1), probeMs: +(gov.probeMs ?? 0).toFixed(1), weak, glows: glows.count, particles: particles.count, contacts: contacts.count, loadMs: Math.round(loadMs), warm: warmStats, exposure: +sky.exposure.toFixed(2), sunEl: +((Math.asin(sky.sunDir.y) * 180) / Math.PI).toFixed(1), lamps: +S.b[2].toFixed(2), windows: +S.c[3].toFixed(2), light: +sky.lightIntensity.toFixed(2), reversedDepth: renderer.state.buffers.depth.getReversed(), size: [renderer.domElement.width, renderer.domElement.height] } : {}),
  };

  // Monsoon swell breaking on the Marine Drive tetrapods: a burst of spray every second or two
  // somewhere along the stretch of wall near the viewer.
  function surf(dt) {
    const sev = G.weather.severe, swell = Math.max(S.d[1], 1.35 * sev); if (swell < 0.35 || (surfT -= dt) > 0 || G.world?.interiors?.inside) return;
    const R = G.rng.stream('surf'), c = G.camera.position; surfT = R.range(0.5, 1.7) / swell;
    if (!wall) { // points along the parapet, with the seaward normal
      wall = []; const net = G.world.roadnet;
      for (const r of net.roads) if (r.seaSide && r.id.startsWith('md')) { const l = net.offsetLine(r, -(r.half + r.footL), 0, r.length, 5); for (let i = 1; i < l.length; i++) { const dx = l[i].x - l[i - 1].x, dz = l[i].z - l[i - 1].z, k = Math.hypot(dx, dz) || 1; wall.push([l[i].x, l[i].z, dz / k, -dx / k]); } }
    }
    let best = null;
    for (let i = 0; i < 14 && wall.length; i++) { const p = wall[Math.floor(R.next() * wall.length)], d = Math.hypot(p[0] - c.x, p[1] - c.z); if (d < 130 && (!best || d < best[4])) best = [...p, d]; }
    if (!best) return;
    let [x, z, ox, oz] = best; if (G.world.map.isLand(x + ox * 9, z + oz * 9)) { ox = -ox; oz = -oz; }
    const k = swell * R.range(0.6, 1.15);
    for (let i = 0; i < 7; i++) { const t = (i - 3) * 0.8; particles.emit('surf', x + ox * 4.5 - oz * t, -0.5, z + oz * 4.5 + ox * t, { count: 8, layer: 1, size: 1.8 * k, up: (6.4 - Math.abs(i - 3) * 0.9) * k, speed: 0.6 + sev * 0.9, dirX: -ox * 1.5 * sev, dirZ: -oz * 1.5 * sev, life: 2.1 + sev * 0.5, alpha: 2.0, color: 0xdedbd2, off: 0.9 }); }
  }

  function render(frameDt) {
    const W = G.weather, cam = G.camera;
    frameNo++;
    govern(frameDt);
    sky.update();
    // In a walk-in room (ARCHITECTURE 16.2) the street's weather, sky light and fog stop at the door.
    const room = !!G.world?.interiors?.inside;
    S.a[0] = G.time.t % 3600; S.a[1] = G.time.night; S.a[2] = W.wetness; S.a[3] = W.rain;
    if (room) { S.a[1] = S.a[2] = S.a[3] = S.b[0] = S.b[2] = S.b[3] = S.c[0] = S.c[1] = S.c[2] = 0; }
    // Lightning is a distant shadow-casting light, not a rise in brightness everywhere. Levels
    // are divided by the exposure so that a strike looks as strong at midnight as at noon.
    const expo = room ? 1 : sky.exposure;
    const zap = room ? 0 : strike(bolt.t) * (0.55 + 0.45 * bolt.power) / sky.exposure;
    S.b[1] = zap * 0.22;
    key.dir.copy(sky.lightDir); key.color.copy(sky.lightColor); key.power = room ? 0 : sky.lightIntensity;
    if (!bolt.lit && zap > 0.02) { // strikes land somewhere ahead and to one side of the viewer
      cam.getWorldDirection(fwd);
      bolt.a = Math.atan2(fwd.x, -fwd.z) + (bolt.az < 0.5 ? -1 : 1) * (0.08 + ((bolt.az * 2) % 1) * 0.42);
    }
    bolt.lit = zap > 0.02;
    if (bolt.lit) {
      const s = Math.sin(bolt.a), c = -Math.cos(bolt.a);
      key.dir.set(s * 0.64, 0.77, c * 0.64); key.color.setRGB(0.66, 0.78, 1); key.power = Math.max(zap * 14, sky.lightIntensity * 0.4);
      sky.bolt.set(s, c, bolt.az, zap);
    } else sky.bolt.w = 0;
    G.scene.fog.color.copy(sky.horizon); G.scene.fog.density = S.b[0];
    hemi.color.copy(sky.hemiSky); hemi.groundColor.copy(sky.hemiGround); { const k = sky.lightIntensity * Math.max(0, sky.sunDir.y) * 0.085; hemi.groundColor.r += sky.lightColor.r * k; hemi.groundColor.g += sky.lightColor.g * k * 0.92; hemi.groundColor.b += sky.lightColor.b * k * 0.78; } // sunlit streets light the walls in shade
    hemi.intensity = 0.9; G.scene.environmentIntensity = room ? 0 : 1;
    if (room) { hemi.color.setRGB(1.0, 0.93, 0.82); hemi.groundColor.setRGB(0.52, 0.44, 0.36); hemi.intensity = 2.2; }
    ambient.copy(sky.hemiSky).multiplyScalar(1.6).lerp(sky.horizon, 0.3);
    ambient.r += sky.lightColor.r * sky.lightIntensity * 0.12; ambient.g += sky.lightColor.g * sky.lightIntensity * 0.12; ambient.b += sky.lightColor.b * sky.lightIntensity * 0.12;
    const f = flashState;
    if (f.t < f.dur) { f.t += frameDt; flash.intensity = f.power * Math.max(0, 1 - f.t / f.dur) ** 2 * Math.min(1, 1 / sky.exposure); } else flash.intensity = 0;
    const paused = G.time.paused;
    glows.frame(cam, renderer.domElement.height);
    cam.updateMatrixWorld();
    if (!warmed) warmUp();
    if (spills.length) stampSpills();
    fxLight.sunV.copy(key.dir).transformDirection(cam.matrixWorldInverse);
    fxLight.sunC.copy(key.color).multiplyScalar(key.power * 0.30);
    fxLight.self = Math.min(1, 1 / sky.exposure);
    fxLight.fl.set(flash.position.x, flash.position.y, flash.position.z, Math.min(12, flash.intensity * 0.012));
    fxLight.w = renderer.domElement.width; fxLight.h = renderer.domElement.height;
    particles.frame(paused ? 0 : Math.min(frameDt, 0.1), ambient, cam, fxLight);
    decals.frame();
    contacts.frame(cam);
    rain.frame(ambient);
    updateHeadlights();
    view.f.setFromProjectionMatrix(view.m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse), cam.coordinateSystem, cam.reversedDepth);
    view.planes = view.f.planes; view.pos = cam.position;
    far?.(view.f);
    updateShadows();
    cam.layers.disable(SHADOW_LAYER);
    if (G.scene.environment !== sky.envMap || frameNo % 30 === 0) sky.refreshEnv();
    clock.begin();
    post.render(G.scene, cam, { exposure: expo, wet: room ? 0 : W.wetness, night: room ? 0 : G.time.night, time: G.time.t, aoTaps: W.severe > 0.5 ? 4 : gov.scale < 1 || W.rain > 0.2 ? 5 : 8, ssrOn: !room && q !== 'low' && (W.wetness > 0.05 || !!G.world.nearSea) });
    clock.end();
  }
}

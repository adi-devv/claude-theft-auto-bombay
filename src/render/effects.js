// Pooled, instanced transparent effects: glow sprites, particles, ground decals, rain and
// splashes. One draw call each.
import * as THREE from 'three';
import { globalUniforms, GLOBAL_GLSL, noiseTex, ssr } from './shared.js';

const quad = () => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
};
const dyn = (arr, n) => { const a = new THREE.InstancedBufferAttribute(arr, n); a.setUsage(THREE.DynamicDrawUsage); return a; };
const range = (attr, lo, hi) => { attr.clearUpdateRanges(); attr.addUpdateRange(lo * attr.itemSize, (hi - lo) * attr.itemSize); attr.needsUpdate = true; };
const tmpC = new THREE.Color();

// ---------- glows ----------
export function createGlows(G, capacity = 3072) {
  const pos = new Float32Array(capacity * 4), col = new Float32Array(capacity * 4);
  const g = quad(), aP = dyn(pos, 4), aC = dyn(col, 4);
  g.setAttribute('aPos', aP); g.setAttribute('aCol', aC);
  g.instanceCount = 0;
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    uniforms: { ...globalUniforms(), uPx: { value: 0.002 } },
    vertexShader: GLOBAL_GLSL + /* glsl */`
      attribute vec4 aPos, aCol; uniform float uPx; varying vec2 vP; varying vec3 vC;
      void main() {
        vP = position.xy;
        vec4 mv = viewMatrix * vec4( aPos.xyz, 1.0 );
        float dist = length( mv.xyz );
        float lamp = aCol.a > 0.5 ? uLamp : 1.0;           // a = 1: street furniture, lit at dusk
        float size = aPos.w * ( 1.0 + sbB.w * 0.35 + uRain * 0.4 );
        float far = step( 0.5, aCol.a ) * smoothstep( 120.0, 420.0, dist );
        size = max( size, dist * uPx * mix( 2.6, 4.6, far ) );
        vC = aCol.rgb * lamp * ( 1.0 + far * 1.4 ) * exp( - sbB.x * dist * 0.75 );
        mv.xyz *= 1.0 - min( 0.5, 0.55 / dist );            // pull in front of the fitting itself
        mv.xy += position.xy * size;
        gl_Position = projectionMatrix * mv;
        if ( aPos.w <= 0.0 || lamp <= 0.0 || dist < 0.6 ) gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 );
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; varying vec3 vC;
      void main() {
        float r = length( vP );
        if ( r > 1.0 ) discard;
        float f = 1.0 - r;
        float core = exp( - r * r * 90.0 ) * 3.0, halo = f * f * f * 0.20 + exp( - r * 9.0 ) * 0.55;
        gl_FragColor = vec4( vC * ( core + halo ) * smoothstep( 0.0, 0.25, f ), 1.0 );
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 1010; mesh.matrixAutoUpdate = false;
  G.scene.add(mesh);
  const free = [];
  let top = 0, lo = 1e9, hi = -1;
  const dirty = (i) => { if (i < lo) lo = i; if (i >= hi) hi = i + 1; };
  class Glow {
    constructor(i) { this.i = i; this._size = 0; this._on = true; }
    set(x, y, z) { const k = this.i * 4; pos[k] = x; pos[k + 1] = y; pos[k + 2] = z; dirty(this.i); return this; }
    setColor(c, intensity = 1) { tmpC.set(c); const k = this.i * 4; col[k] = tmpC.r * intensity; col[k + 1] = tmpC.g * intensity; col[k + 2] = tmpC.b * intensity; dirty(this.i); return this; }
    setSize(s) { this._size = s; pos[this.i * 4 + 3] = this._on ? s : 0; dirty(this.i); return this; }
    get visible() { return this._on; }
    set visible(v) { v = !!v; if (v === this._on) return; this._on = v; pos[this.i * 4 + 3] = v ? this._size : 0; dirty(this.i); }
    remove() { if (this.i < 0) return; pos[this.i * 4 + 3] = 0; dirty(this.i); free.push(this.i); this.i = -1; }
  }
  return {
    // street = true: follows the street-lamp switch (on from dusk).
    add(x, y, z, color = 0xffffff, size = 1, { intensity = 1, street = false } = {}) {
      const i = free.length ? free.pop() : top < capacity ? top++ : -1;
      if (i < 0) return null;
      const h = new Glow(i);
      col[i * 4 + 3] = street ? 1 : 0;
      h.set(x, y, z).setColor(color, intensity).setSize(size);
      return h;
    },
    frame(camera, height) {
      m.uniforms.uPx.value = Math.tan((camera.fov * Math.PI) / 360) / height;
      g.instanceCount = top;
      mesh.visible = top > 0;
      if (hi > lo) { range(aP, lo, hi); range(aC, lo, hi); lo = 1e9; hi = -1; }
    },
    get count() { return top - free.length; },
  };
}

// ---------- particles ----------
// Four billowing puffs, 128² each: rg = surface normal, b = crevice shading, a = density.
function makePuffTexture() {
  const C = 128, N = C * 2, out = new Uint8Array(N * N * 4), src = noiseTex.image.data;
  let s = 977;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) | 0; return (s >>> 0) / 4294967296; };
  const fbm = (x, y, ch) => src[(((y & 255) << 8) + (x & 255)) * 4 + ch] / 255;
  const h = new Float32Array(C * C), a = new Float32Array(C * C);
  for (let cell = 0; cell < 4; cell++) {
    h.fill(0); a.fill(0);
    for (let b = 0; b < 26; b++) {
      const an = rnd() * 6.283, rr = Math.sqrt(rnd()) * 0.52, r = 0.16 + rnd() * 0.22, cx = Math.cos(an) * rr, cy = Math.sin(an) * rr, cz = (0.55 - rr) * 0.8 * rnd();
      for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) {
        const i = y * C + x, w = (fbm(x + cell * 61, y * 1 + cell * 37, 0) - 0.5) * 0.22;
        const dx = (x + 0.5) / C * 2 - 1 - cx + w, dy = (y + 0.5) / C * 2 - 1 - cy - w, d2 = (dx * dx + dy * dy) / (r * r);
        if (d2 >= 1) continue;
        const z = cz + r * Math.sqrt(1 - d2);
        h[i] = Math.max(h[i], z); a[i] += (1 - d2) * (1 - d2) * 0.9;
      }
    }
    const ox = (cell & 1) * C, oy = (cell >> 1) * C;
    for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) {
      const i = y * C + x, H = (X, Y) => h[Math.min(C - 1, Math.max(0, Y)) * C + Math.min(C - 1, Math.max(0, X))];
      const gx = (H(x - 2, y) - H(x + 2, y)) * 9, gy = (H(x, y - 2) - H(x, y + 2)) * 9, l = 1 / Math.hypot(gx, gy, 1);
      const r = Math.hypot((x + 0.5) / C * 2 - 1, (y + 0.5) / C * 2 - 1), rim = Math.min(1, Math.max(0, (0.97 - r) / 0.3));
      const det = 0.62 + 0.76 * fbm(x * 2 + cell * 40, y * 2, 1), o = ((oy + y) * N + ox + x) * 4;
      out[o] = (gx * l * 0.5 + 0.5) * 255; out[o + 1] = (gy * l * 0.5 + 0.5) * 255;
      out[o + 2] = Math.min(1, 0.35 + h[i] * 1.1) * 255;
      out[o + 3] = Math.min(1, Math.min(1, a[i]) * det) * rim * rim * (3 - 2 * rim) * 255;
    }
  }
  const t = new THREE.DataTexture(out, N, N, THREE.RGBAFormat);
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

// add: 0 = lit by sun, sky and lamps, 1 = self-lit.
// shape: 0 puff, 1 streak, 2 shard, 3 droplet, 4 muzzle star, 5 round flash
const KINDS = {
  smoke: { n: 3, life: [1.6, 3.0], size: [0.35, 0.7], grow: 0.95, speed: [0.3, 1.0], up: 1.3, grav: 0.35, drag: 0.9, color: [0.12, 0.112, 0.105], alpha: 0.6, add: 0, shape: 0 },
  fire: { n: 4, life: [0.4, 0.95], size: [0.35, 0.7], grow: 0.35, speed: [0.3, 1.2], up: 2.2, grav: 1.7, drag: 1.5, color: [1, 1, 1], alpha: 0.95, add: 1, shape: 0 },
  sparks: { n: 10, life: [0.25, 0.7], size: [0.010, 0.020], grow: 0, speed: [3, 9], up: 2.0, grav: -9, drag: 0.5, color: [16.0, 7.0, 1.8], alpha: 1, add: 1, shape: 1 },
  embers: { n: 8, life: [1.0, 2.6], size: [0.012, 0.028], grow: 0, speed: [1.5, 5], up: 5, grav: -1.4, drag: 0.9, color: [11.0, 3.4, 0.6], alpha: 1, add: 1, shape: 1 },
  dust: { n: 3, life: [0.7, 1.7], size: [0.22, 0.5], grow: 0.9, speed: [0.4, 1.4], up: 0.5, grav: 0.1, drag: 1.4, color: [0.36, 0.30, 0.225], alpha: 0.34, add: 0, shape: 0 },
  spray: { n: 3, life: [0.3, 0.7], size: [0.18, 0.4], grow: 1.4, speed: [1.0, 3.0], up: 1.4, grav: -5, drag: 1.2, color: [0.46, 0.50, 0.54], alpha: 0.26, add: 0, shape: 0 },
  debris: { n: 8, life: [0.9, 2.0], size: [0.025, 0.085], grow: 0, speed: [2.5, 8], up: 3.5, grav: -9.8, drag: 0.15, color: [0.17, 0.155, 0.14], alpha: 1, add: 0, shape: 2 },
  blood: { n: 7, life: [0.35, 0.8], size: [0.008, 0.024], grow: 0, speed: [1.0, 3.4], up: 1.3, grav: -9.8, drag: 0.5, color: [0.17, 0.006, 0.006], alpha: 0.95, add: 0, shape: 3 },
  mist: { n: 2, life: [0.22, 0.45], size: [0.07, 0.14], grow: 0.5, speed: [0.3, 1.0], up: 0.3, grav: -1.5, drag: 2.5, color: [0.20, 0.010, 0.010], alpha: 0.5, add: 0, shape: 0 },
  'rain-splash': { n: 4, life: [0.12, 0.28], size: [0.006, 0.013], grow: 0, speed: [0.6, 1.6], up: 1.3, grav: -9.8, drag: 0.2, color: [0.6, 0.66, 0.72], alpha: 0.5, add: 0, shape: 3 },
  // Used by combat/fx.js: exact velocities, no scatter.
  tracer: { n: 1, life: [1, 1], size: [0.016, 0.016], grow: 0, speed: [1, 1], up: 0, grav: 0, drag: 0, color: [13.0, 8.0, 3.0], alpha: 0.9, add: 1, shape: 1 },
  muzzle: { n: 1, life: [0.05, 0.05], size: [1, 1], grow: 0, speed: [0, 0], up: 0, grav: 0, drag: 0, color: [14.0, 7.5, 2.6], alpha: 1, add: 1, shape: 4 },
  flashball: { n: 1, life: [0.12, 0.12], size: [1, 1], grow: 0, speed: [0, 0], up: 0, grav: 0, drag: 0, color: [9.0, 5.0, 2.0], alpha: 1, add: 1, shape: 5 },
};

export function createParticles(G, capacity = 1600) {
  const N = capacity;
  // Simulated state, then the sorted copies the GPU sees.
  const P = new Float32Array(N * 4), Cl = new Float32Array(N * 4), Ms = new Float32Array(N * 4), vel = new Float32Array(N * 3), spin = new Float32Array(N);
  const life = new Float32Array(N), max = new Float32Array(N), base = new Float32Array(N), grow = new Float32Array(N), grav = new Float32Array(N), drag = new Float32Array(N), alpha = new Float32Array(N), floor = new Float32Array(N);
  const ALL = [[P, 4], [Cl, 4], [Ms, 4], [vel, 3], [spin, 1], [life, 1], [max, 1], [base, 1], [grow, 1], [grav, 1], [drag, 1], [alpha, 1], [floor, 1]];
  const uP = new Float32Array(N * 4), uC = new Float32Array(N * 4), uM = new Float32Array(N * 4), uV = new Float32Array(N * 3), key = new Float32Array(N), order = [];
  const g = quad(), A = [dyn(uP, 4), dyn(uC, 4), dyn(uM, 4), dyn(uV, 3)];
  g.setAttribute('aPos', A[0]); g.setAttribute('aCol', A[1]); g.setAttribute('aMisc', A[2]); g.setAttribute('aVel', A[3]);
  g.instanceCount = 0;
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: {
      ...globalUniforms(), uPuff: { value: makePuffTexture() }, uLight: { value: new THREE.Color(1, 1, 1) }, uPrev: ssr.uPrev, uRes: { value: new THREE.Vector2() },
      uSunV: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color() }, uFl: { value: new THREE.Vector4() },
    },
    vertexShader: GLOBAL_GLSL + /* glsl */`
      attribute vec4 aPos, aCol, aMisc; attribute vec3 aVel; uniform vec3 uLight; uniform vec4 uFl;
      varying vec2 vP; varying vec4 vC; varying vec4 vM; varying vec4 vR; varying float vFog;
      void main() {
        float shape = floor( aMisc.y ), seed = fract( aMisc.y );
        vP = position.xy; vM = vec4( seed, shape, aMisc.z, aMisc.w );
        vec4 mv = viewMatrix * vec4( aPos.xyz, 1.0 );
        float c = cos( aMisc.x ), s = sin( aMisc.x ), soft = aPos.w;
        vec2 q;
        if ( shape == 1.0 || shape == 3.0 ) {
          vec2 d = ( viewMatrix * vec4( aVel, 0.0 ) ).xy; float sp = length( d ); d = sp > 0.01 ? d / sp : vec2( 1.0, 0.0 );
          float wid = max( aPos.w, - mv.z * 0.0009 );
          q = d * position.x * ( wid + sp * ( shape == 1.0 ? 0.018 : 0.010 ) ) + vec2( -d.y, d.x ) * position.y * wid;
        } else {
          vec2 e = position.xy;
          if ( shape == 2.0 ) e.y *= 0.25 + 0.75 * abs( cos( aMisc.x * 1.7 + seed * 6.0 ) );
          q = mat2( c, s, -s, c ) * e * aPos.w;
        }
        mv.xy += q;
        vR = vec4( c, s, soft, - mv.z );
        vec3 lamp = texture2D( sbLampMap, ( aPos.xz - sbRect.xy ) * sbRect.zw ).rgb;
        vec3 fd = uFl.xyz - aPos.xyz;
        vec3 lit = uLight + lamp * lamp * uLamp * 1.6 + uLamp * vec3( 0.075, 0.058, 0.045 ) + uFlash + vec3( 1.0, 0.42, 0.13 ) * uFl.w / ( 3.0 + dot( fd, fd ) );
        vC = vec4( aCol.rgb * mix( lit, vec3( 1.0 ), aMisc.z ), aCol.a );
        vFog = exp( - sbB.x * length( mv.xyz ) );
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uPuff, uPrev; uniform vec2 uRes; uniform vec3 uSunV, uSunC, uLight;
      varying vec2 vP; varying vec4 vC; varying vec4 vM; varying vec4 vR; varying float vFog;
      void main() {
        float r = length( vP ), a, age = vM.w, cover = 1.0; vec3 col = vC.rgb;
        if ( vM.y < 0.5 ) {
          vec4 t = texture2D( uPuff, ( clamp( vP * 0.5 + 0.5, 0.01, 0.99 ) + floor( vec2( vM.x * 2.0, fract( vM.x * 2.0 ) * 2.0 ) ) ) * 0.5 );
          vec2 n2 = t.rg * 2.0 - 1.0; n2 = mat2( vR.x, vR.y, - vR.y, vR.x ) * n2;
          vec3 n = vec3( n2, sqrt( max( 0.0, 1.0 - dot( n2, n2 ) ) ) );
          if ( vM.z > 0.5 ) {
            // Flame: hot where dense and young; it breaks up from the thin parts as it cools.
            float cut = age * 0.62, heat = clamp( t.a * 1.25 - age * 0.95 + 0.12 * t.b, 0.0, 1.0 );
            a = smoothstep( cut, cut + 0.40, t.a );
            col *= mix( vec3( 0.55, 0.055, 0.008 ), vec3( 3.6, 1.05, 0.13 ), smoothstep( 0.05, 0.45, heat ) );
            col = mix( col, vec3( 9.0, 5.2, 1.9 ) * vC.rgb, smoothstep( 0.45, 1.0, heat ) );
            col *= ( 0.45 + 0.75 * t.b ) * 0.42;
            cover = 0.62;
          } else {
            float cut = age * 0.38;
            a = smoothstep( cut, cut + 0.62, t.a );
            float wrap = clamp( dot( n, uSunV ) * 0.6 + 0.4, 0.0, 1.0 );
            vec3 alb = vC.rgb / max( uLight, vec3( 1e-3 ) );
            col = vC.rgb * ( 0.62 + 0.38 * n.y ) * ( 0.45 + 0.75 * t.b ) + alb * uSunC * wrap * wrap * ( 0.35 + 0.65 * t.b );
          }
          // Melt into whatever the sprite cuts through instead of showing a hard line.
          if ( uRes.x > 1.0 ) a *= clamp( ( texture2D( uPrev, gl_FragCoord.xy / uRes ).a - vR.w ) / ( vR.z * 0.55 + 0.02 ), 0.0, 1.0 );
          a *= smoothstep( 0.25, 1.1, vR.w );
        } else if ( vM.y < 1.5 ) {
          a = exp( - vP.y * vP.y * 5.0 ) * smoothstep( -1.0, 0.8, vP.x ) * smoothstep( 1.0, 0.8, vP.x ) * smoothstep( 1.0, 0.8, abs( vP.y ) ); cover = 0.1;
        } else if ( vM.y < 2.5 ) {
          // Broken shard: an uneven polygon, one flat tone per tumble.
          float an = atan( vP.y, vP.x ) + vM.x * 6.0, k = 6.2832 / ( 3.0 + floor( vM.x * 3.0 ) );
          float ed = cos( mod( an, k ) - k * 0.5 ) * r / ( 0.52 + 0.3 * sin( an * 1.3 + vM.x * 20.0 ) ), w = fwidth( ed ) + 1e-3;
          a = 1.0 - smoothstep( 1.0 - w, 1.0, ed );
          col *= 0.55 + 0.9 * abs( vR.x ) + 0.25 * vP.y;
        } else if ( vM.y < 3.5 ) {
          a = smoothstep( 1.0, 0.55, r );
          col *= 0.7 + 1.6 * smoothstep( 0.45, 0.0, length( vP - vec2( 0.2, 0.35 ) ) );
        } else if ( vM.y < 4.5 ) {
          // Muzzle star: a hot core, a few uneven gas jets, a soft halo.
          float an = atan( vP.y, vP.x ), j = 0.5 + 0.5 * cos( an * 5.0 + vM.x * 6.0 ) * cos( an * 2.0 + vM.x * 11.0 );
          float reach = 0.30 + 0.62 * j * j;
          a = pow( max( 0.0, 1.0 - r / reach ), 1.5 ) + 0.35 * exp( - r * r * 9.0 ) * smoothstep( 1.0, 0.7, r ); cover = 0.0;
          col = mix( col, vec3( 18.0, 14.0, 9.0 ), smoothstep( 0.30, 0.0, r ) );
        } else { a = exp( - r * r * 5.5 ) * smoothstep( 1.0, 0.6, r ); cover = 0.0; }
        a *= vC.a * vFog;
        if ( a < 0.003 ) discard;
        gl_FragColor = vec4( col * a, a * cover );
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 1005; mesh.matrixAutoUpdate = false;
  G.scene.add(mesh);
  let live = 0;
  const R = G.rng.fx, byDepth = (a, b) => key[b] - key[a];
  const move = (a, b) => { for (const [arr, n] of ALL) for (let i = 0; i < n; i++) arr[a * n + i] = arr[b * n + i]; };
  function emit(kind, x, y, z, o = {}) {
    const K = KINDS[kind];
    if (!K) return;
    const count = Math.min(o.count ?? K.n, 80);
    const dir = o.dir, dx = o.dirX ?? dir?.x ?? 0, dy = o.dirY ?? dir?.y ?? 0, dz = o.dirZ ?? dir?.z ?? 0;
    const spread = o.spread ?? 1, scale = o.size ?? o.scale ?? 1, exact = o.vx !== undefined;
    const burst = K.shape === 0 && scale > 1.2 && count > 8; // an explosion rather than a trickle
    if (o.color !== undefined) tmpC.set(o.color);
    for (let c = 0; c < count; c++) {
      let i = live;
      if (live < N) live++; else i = Math.floor(R.next() * N);
      const a = R.next() * Math.PI * 2, e = R.next(), sp = R.range(K.speed[0], K.speed[1]) * (o.speed ?? 1);
      const s = Math.sqrt(1 - e * e) * spread, off = burst ? scale * 0.45 * R.next() : 0.08 * scale;
      vel[i * 3] = exact ? o.vx : Math.cos(a) * s * sp + dx * sp; vel[i * 3 + 1] = exact ? o.vy : e * K.up * (o.up ?? 1) * (burst ? 1.6 : 1) + dy * sp; vel[i * 3 + 2] = exact ? o.vz : Math.sin(a) * s * sp + dz * sp;
      P[i * 4] = exact ? x : x + Math.cos(a) * off; P[i * 4 + 1] = y + (burst ? off * e : 0); P[i * 4 + 2] = exact ? z : z + Math.sin(a) * off;
      life[i] = 0; max[i] = R.range(K.life[0], K.life[1]) * (o.life ?? 1) * (burst && !K.add ? 1.7 : 1);
      base[i] = R.range(K.size[0], K.size[1]) * scale; grow[i] = o.grow ?? K.grow * scale; grav[i] = K.grav; drag[i] = burst ? K.drag + 1.8 : K.drag;
      alpha[i] = K.alpha * (o.alpha ?? 1); spin[i] = K.shape === 0 ? R.range(-0.5, 0.5) : R.range(-9, 9);
      floor[i] = K.shape === 0 || exact ? -100 : Math.min(y, (G.world?.groundY?.(x, z) ?? 0) + 0.03);
      const j = 0.8 + R.next() * 0.4, k = o.color !== undefined ? (K.add ? 2.6 : 1) : 0;
      Cl[i * 4] = (k ? tmpC.r * k : K.color[0]) * j; Cl[i * 4 + 1] = (k ? tmpC.g * k : K.color[1]) * j; Cl[i * 4 + 2] = (k ? tmpC.b * k : K.color[2]) * j;
      Ms[i * 4] = R.next() * 6.28; Ms[i * 4 + 1] = K.shape + R.next() * 0.98; Ms[i * 4 + 2] = K.add;
    }
    // Companions that callers never have to ask for.
    if (kind === 'blood') emit('mist', x, y, z, { count: Math.min(4, 1 + count / 4 | 0), dirX: dx, dirY: dy, dirZ: dz });
    else if (kind === 'fire' && burst) emit('embers', x, y, z, { count: 26, speed: 1.6 });
  }
  return {
    emit,
    // light = sky ambient; o = { sunV, sunC, fl, w, h } from the renderer.
    frame(dt, light, cam, o) {
      const u = m.uniforms; u.uLight.value.copy(light); u.uSunV.value.copy(o.sunV); u.uSunC.value.copy(o.sunC); u.uFl.value.copy(o.fl); u.uRes.value.set(o.w, o.h);
      const wx = G.weather.wind * 1.6, e = cam.matrixWorldInverse.elements;
      for (let i = 0; i < live; i++) {
        const t = life[i] / max[i];
        if (t >= 1) { live--; if (i < live) { move(i, live); i--; } continue; } // tested before ageing, so a one-frame flash is always seen
        const k = Math.max(0, 1 - drag[i] * dt), p = i * 4, v = i * 3, puff = Ms[p + 1] < 1;
        P[p + 3] = Math.max(0.004, base[i] + grow[i] * life[i] * (1 - 0.3 * t));
        Cl[p + 3] = alpha[i] * (puff ? Math.min(1, t * (Ms[p + 2] ? 14 : 7) + 0.15) * (1 - t * t) : 1 - t * t * t);
        Ms[p + 3] = t;
        life[i] += dt;
        vel[v] = vel[v] * k + (puff ? wx * dt : 0); vel[v + 1] = vel[v + 1] * k + grav[i] * dt; vel[v + 2] *= k;
        if (life[i] > dt * 1.01 || !Ms[p + 2]) { P[p] += vel[v] * dt; P[p + 1] += vel[v + 1] * dt; P[p + 2] += vel[v + 2] * dt; }
        if (P[p + 1] < floor[i]) { P[p + 1] = floor[i]; vel[v] *= 0.5; vel[v + 2] *= 0.5; vel[v + 1] *= -0.3; spin[i] *= 0.4; }
        Ms[p] += spin[i] * dt;
      }
      g.instanceCount = live; mesh.visible = live > 0;
      if (!live) return;
      order.length = live;
      for (let i = 0; i < live; i++) { const p = i * 4; order[i] = i; key[i] = -(e[2] * P[p] + e[6] * P[p + 1] + e[10] * P[p + 2] + e[14]); }
      order.sort(byDepth); // far to near: smoke in front really covers the fire behind it
      for (let n = 0; n < live; n++) {
        const i = order[n];
        for (let c = 0; c < 4; c++) { uP[n * 4 + c] = P[i * 4 + c]; uC[n * 4 + c] = Cl[i * 4 + c]; uM[n * 4 + c] = Ms[i * 4 + c]; }
        for (let c = 0; c < 3; c++) uV[n * 3 + c] = vel[i * 3 + c];
      }
      for (const a of A) range(a, 0, live);
    },
    get count() { return live; },
  };
}

// ---------- decals (multiplied over whatever is underneath, so they need no lighting) ----------
const DECAL = { skid: 0, scorch: 1, blood: 2, bullet: 3, oil: 4 };
export function createDecals(G, capacity = 640) {
  const a = new Float32Array(capacity * 4), b = new Float32Array(capacity * 4), n = new Float32Array(capacity * 2);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, -0.5, -0.5, 0, 0.5, 0.5, 0, 0.5, 0.5, 0, -0.5], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = dyn(a, 4), B = dyn(b, 4), Nw = dyn(n, 2);
  g.setAttribute('aA', A); g.setAttribute('aB', B); g.setAttribute('aN', Nw);
  g.instanceCount = 0;
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
    uniforms: { ...globalUniforms(), uNoise: { value: noiseTex } },
    vertexShader: /* glsl */`
      attribute vec4 aA, aB; attribute vec2 aN; varying vec2 vP; varying vec2 vK;
      void main() {
        vP = position.xz * 2.0; vK = vec2( aB.x, aB.w );
        float c = cos( aA.w ), s = sin( aA.w ); vec2 q = position.xz * aB.yz; q = vec2( q.x * c - q.y * s, q.x * s + q.y * c );
        vec3 w = aA.xyz + ( dot( aN, aN ) > 0.1 ? vec3( - aN.y * q.x, q.y, aN.x * q.x ) : vec3( q.x, 0.0, q.y ) ); // aN set: on a wall facing aN
        gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uNoise; varying vec2 vP; varying vec2 vK;
      void main() {
        float n = texture2D( uNoise, vP * 0.21 + vK.y ).r, f = texture2D( uNoise, vP * 0.9 + vK.y ).g, r = length( vP ), an = atan( vP.y, vP.x );
        vec3 c = vec3( 1.0 ); float a = 0.0;
        if ( vK.x < 0.5 ) { a = smoothstep( 1.0, 0.55, abs( vP.x ) ) * smoothstep( 1.0, 0.8, abs( vP.y ) ) * ( 0.35 + 0.5 * f ); c = vec3( 0.28 ); }
        else if ( vK.x < 1.5 ) {
          // Scorch: sooty heart, rays thrown outwards.
          float ray = texture2D( uNoise, vec2( an * 0.60 + vK.y * 3.0, 0.13 + vK.y ) ).g;
          a = smoothstep( 1.0, 0.10, r * ( 1.25 - 0.55 * ray ) + ( n - 0.5 ) * 0.7 ) * ( 0.72 + 0.4 * f ) * smoothstep( 1.0, 0.85, r ); c = vec3( 0.10, 0.09, 0.085 );
        } else if ( vK.x < 2.5 ) {
          float e = r + ( n - 0.5 ) * 0.9; a = smoothstep( 0.70, 0.60, e );
          vec2 cl = floor( vP * 7.0 ); float h = fract( sin( dot( cl + vK.y * 50.0, vec2( 12.9898, 78.233 ) ) ) * 43758.5 );
          a = max( a, smoothstep( 0.42 * h, 0.42 * h - 0.12, length( fract( vP * 7.0 ) - 0.5 ) ) * step( 0.72, h ) * smoothstep( 0.98, 0.8, r ) );
          c = mix( vec3( 0.36, 0.025, 0.02 ), vec3( 0.22, 0.012, 0.012 ), smoothstep( 0.6, 0.2, e ) );
        } else if ( vK.x < 3.5 ) {
          // Bullet hole: dark pit inside a pale chipped rim (values above 1 brighten).
          float ch = 0.62 + 0.30 * cos( an * 3.0 + vK.y * 40.0 ) * cos( an * 5.0 + vK.y * 17.0 );
          float chip = smoothstep( ch, ch - 0.14, r ), pit = smoothstep( 0.34, 0.22, r );
          gl_FragColor = vec4( mix( mix( vec3( 1.0 ), vec3( 1.42, 1.38, 1.30 ) * ( 0.75 + 0.45 * f ), chip ), vec3( 0.07 ), pit ), 1.0 );
          return;
        } else { a = smoothstep( 1.0, 0.4, r + ( n - 0.5 ) ) * 0.6; c = vec3( 0.3 ); }
        gl_FragColor = vec4( mix( vec3( 1.0 ), c, clamp( a, 0.0, 1.0 ) ), 1.0 );
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 990; mesh.matrixAutoUpdate = false;
  G.scene.add(mesh);
  let head = 0, count = 0, dirty = false;
  function put(k, x, y, z, rot, sx, sz, nx, nz) {
    const i = head; head = (head + 1) % capacity; count = Math.min(capacity, count + 1);
    a.set([x, y, z, rot], i * 4); b.set([k, sx, sz, (i * 0.173) % 1], i * 4); n[i * 2] = nx; n[i * 2 + 1] = nz;
    dirty = true;
    return i;
  }
  return {
    add(kind, x, z, rot = 0, size = 1, len = null) {
      const k = DECAL[kind] ?? (/blood/.test(kind) ? 2 : /scorch|burn/.test(kind) ? 1 : /bullet|hole/.test(kind) ? 3 : 0);
      const sx = Array.isArray(size) ? size[0] : k === 0 ? Math.min(0.24, size) : size, sz = Array.isArray(size) ? size[1] : len ?? size;
      return put(k, x, (G.world?.groundY?.(x, z) ?? 0) + 0.012, z, rot, sx, sz, 0, 0);
    },
    // On an upright surface whose outward normal is (nx, nz).
    wall(kind, x, y, z, nx, nz, size = 0.2, rot = 0) {
      const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
      return put(DECAL[kind] ?? 3, x + nx * 0.02, y, z + nz * 0.02, rot, size, size, nx, nz);
    },
    frame() {
      mesh.visible = count > 0; g.instanceCount = count;
      if (dirty) { A.needsUpdate = true; B.needsUpdate = true; Nw.needsUpdate = true; dirty = false; }
    },
  };
}

// ---------- rain ----------
export function createRain(G, quality) {
  const N = { low: 1400, med: 2600, high: 4200 }[quality] || 2600, M = { low: 250, med: 500, high: 900 }[quality] || 500;
  const s = G.rng.fx;
  // Streaks (uMode 0) and splashes (uMode 1) share one program.
  const VS = GLOBAL_GLSL + /* glsl */`
    attribute vec4 aS; uniform float uWind, uMode; uniform vec3 uAmb; varying vec2 vP; varying vec4 vC; varying float vT;
    float h1( float n ) { return fract( sin( n * 91.17 ) * 43758.5453 ); }
    void main() {
      vP = position.xy; vec4 mv;
      if ( uMode < 0.5 ) {
        vT = -1.0;
        vec3 box = vec3( 34.0, 20.0, 34.0 );
        vec3 v = vec3( uWind * 5.5, -13.0 - aS.w * 4.0, uWind * 2.0 );
        vec3 p = mod( aS.xyz * box + v * uTime - cameraPosition, box ) - box * 0.5 + cameraPosition;
        mv = viewMatrix * vec4( p, 1.0 );
        vec3 d = normalize( ( viewMatrix * vec4( v, 0.0 ) ).xyz );
        vec2 dir = length( d.xy ) > 0.01 ? normalize( d.xy ) : vec2( 0.0, 1.0 );
        float dist = - mv.z, len = 0.42, wid = 0.005 + dist * 0.00085;
        mv.xyz += d * position.y * len; mv.xy += vec2( -dir.y, dir.x ) * position.x * wid;
        vec3 lamp = texture2D( sbLampMap, ( p.xz - sbRect.xy ) * sbRect.zw ).rgb;
        lamp *= lamp * smoothstep( 13.0, 7.0, p.y ); lamp = mix( vec3( dot( lamp, vec3( 0.4, 0.4, 0.2 ) ) ), lamp, 0.55 );
        vC = vec4( uAmb * 2.2 + mix( 0.06, 0.09, uLamp ) + lamp * uLamp * 3.0 + uFlash, 1.0 );
        vC.a = smoothstep( 1.2, 4.5, dist ) * smoothstep( 17.0, 9.0, dist ) * step( aS.w, uRain * 1.05 ) * step( 0.0, p.y );
      } else {
        float per = 0.28 + aS.w * 0.12, k = uTime / per + aS.z * 7.0, slot = floor( k ); vT = fract( k );
        vec2 r = vec2( h1( slot * 1.31 + aS.x * 113.0 ), h1( slot * 2.17 + aS.y * 71.0 ) );
        vec2 box = vec2( 30.0 );
        vec2 xz = mod( r * box - cameraPosition.xz, box ) - box * 0.5 + cameraPosition.xz;
        mv = viewMatrix * vec4( xz.x, 0.03, xz.y, 1.0 );
        float sz = 0.02 + 0.075 * vT;
        mv.x += position.x * sz; mv.y += position.y * 0.32 * sz;
        vec3 lamp = texture2D( sbLampMap, ( xz - sbRect.xy ) * sbRect.zw ).rgb;
        vC = vec4( uAmb * 1.3 + lamp * lamp * uLamp * 1.6 + uFlash, step( aS.w, uRain * 1.2 ) * smoothstep( 16.0, 8.0, - mv.z ) );
      }
      gl_Position = vC.a <= 0.0 ? vec4( 2.0, 2.0, 2.0, 1.0 ) : projectionMatrix * mv;
    }`;
  const FS = /* glsl */`
    varying vec2 vP; varying vec4 vC; varying float vT;
    void main() {
      float a, k = 0.35;
      if ( vT < -0.5 ) a = ( 1.0 - vP.x * vP.x ) * ( 1.0 - vP.y * vP.y ) * vC.a * 0.46;
      else {
        float r = length( vP ), ring = smoothstep( 0.26, 0.0, abs( r - 0.72 ) ) + smoothstep( 0.35, 0.0, r ) * step( vT, 0.35 );
        a = ring * ( 1.0 - vT ) * vC.a * 0.32; k = 0.3;
      }
      if ( a < 0.005 ) discard;
      gl_FragColor = vec4( vC.rgb * a, a * k );
    }`;
  const mk = (n, mode) => {
    const g = quad(), seed = new Float32Array(n * 4);
    for (let i = 0; i < seed.length; i++) seed[i] = s.next();
    g.setAttribute('aS', new THREE.InstancedBufferAttribute(seed, 4));
    g.instanceCount = n;
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { ...globalUniforms(), uWind: { value: 0 }, uMode: { value: mode }, uAmb: { value: new THREE.Color() } },
      vertexShader: VS, fragmentShader: FS,
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.visible = false; mesh.renderOrder = 1020;
    G.scene.add(mesh);
    return mesh;
  };
  const streaks = mk(N, 0), splash = mk(M, 1);
  return {
    frame(light) {
      const on = G.weather.rain > 0.02;
      streaks.visible = on; splash.visible = on;
      if (!on) return;
      for (const m of [streaks, splash]) { m.material.uniforms.uWind.value = G.weather.wind; m.material.uniforms.uAmb.value.copy(light).multiplyScalar(0.5); }
    },
  };
}

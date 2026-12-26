// Pooled, instanced transparent effects: glow sprites, particles, ground decals, rain and
// splashes. One draw call each.
import * as THREE from 'three';
import { globalUniforms, GLOBAL_GLSL, noiseTex } from './shared.js';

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
// additive: 0 = lit smoke-like, 1 = self-lit. shape: 0 puff, 1 spark streak, 2 chip, 3 drop
const KINDS = {
  smoke: { n: 3, life: [1.4, 2.8], size: [0.35, 0.7], grow: 1.5, speed: [0.3, 1.0], up: 1.3, grav: 0.35, drag: 0.9, color: [0.11, 0.105, 0.10], alpha: 0.42, add: 0, shape: 0 },
  fire: { n: 4, life: [0.35, 0.8], size: [0.35, 0.75], grow: 0.2, speed: [0.3, 1.2], up: 2.4, grav: 1.5, drag: 0.8, color: [7.0, 2.1, 0.35], alpha: 0.75, add: 1, shape: 0 },
  sparks: { n: 10, life: [0.25, 0.7], size: [0.025, 0.05], grow: -0.02, speed: [3, 9], up: 2.0, grav: -9, drag: 0.3, color: [9.0, 4.2, 1.1], alpha: 1, add: 1, shape: 1 },
  dust: { n: 3, life: [0.6, 1.5], size: [0.25, 0.55], grow: 1.1, speed: [0.4, 1.4], up: 0.5, grav: 0.1, drag: 1.4, color: [0.34, 0.28, 0.21], alpha: 0.26, add: 0, shape: 0 },
  spray: { n: 3, life: [0.3, 0.7], size: [0.18, 0.4], grow: 1.4, speed: [1.0, 3.0], up: 1.4, grav: -5, drag: 1.2, color: [0.42, 0.46, 0.50], alpha: 0.20, add: 0, shape: 0 },
  debris: { n: 8, life: [0.8, 1.8], size: [0.05, 0.14], grow: 0, speed: [2.5, 8], up: 3.5, grav: -9.8, drag: 0.15, color: [0.10, 0.095, 0.09], alpha: 1, add: 0, shape: 2 },
  blood: { n: 7, life: [0.35, 0.8], size: [0.04, 0.10], grow: 0.05, speed: [1.0, 3.2], up: 1.2, grav: -9.8, drag: 0.5, color: [0.20, 0.006, 0.006], alpha: 0.9, add: 0, shape: 2 },
  'rain-splash': { n: 4, life: [0.12, 0.28], size: [0.02, 0.045], grow: 0.03, speed: [0.6, 1.6], up: 1.3, grav: -9.8, drag: 0.2, color: [0.6, 0.66, 0.72], alpha: 0.5, add: 0, shape: 2 },
};

export function createParticles(G, capacity = 1400) {
  const N = capacity;
  const aPos = new Float32Array(N * 4), aCol = new Float32Array(N * 4), aMisc = new Float32Array(N * 4), aVel = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3), life = new Float32Array(N), max = new Float32Array(N), base = new Float32Array(N), grow = new Float32Array(N), grav = new Float32Array(N), drag = new Float32Array(N), alpha = new Float32Array(N), floor = new Float32Array(N);
  const g = quad(), A = [dyn(aPos, 4), dyn(aCol, 4), dyn(aMisc, 4), dyn(aVel, 3)];
  g.setAttribute('aPos', A[0]); g.setAttribute('aCol', A[1]); g.setAttribute('aMisc', A[2]); g.setAttribute('aVel', A[3]);
  g.instanceCount = 0;
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { ...globalUniforms(), uNoise: { value: noiseTex }, uLight: { value: new THREE.Color(1, 1, 1) } },
    vertexShader: GLOBAL_GLSL + /* glsl */`
      attribute vec4 aPos, aCol, aMisc; attribute vec3 aVel; uniform vec3 uLight;
      varying vec2 vP; varying vec4 vC; varying vec3 vM; varying float vFog;
      void main() {
        vP = position.xy; vM = aMisc.xyz;
        vec4 mv = viewMatrix * vec4( aPos.xyz, 1.0 );
        vec2 q;
        if ( aMisc.y > 0.5 && aMisc.y < 1.5 ) {
          vec2 d = ( viewMatrix * vec4( aVel, 0.0 ) ).xy; float s = length( d ); d = s > 0.01 ? d / s : vec2( 1.0, 0.0 );
          q = d * position.x * ( aPos.w + s * 0.022 ) + vec2( -d.y, d.x ) * position.y * aPos.w;
        } else {
          float c = cos( aMisc.x ), s = sin( aMisc.x );
          q = mat2( c, s, -s, c ) * position.xy * aPos.w;
        }
        mv.xy += q;
        vec3 lamp = texture2D( sbLampMap, ( aPos.xz - sbRect.xy ) * sbRect.zw ).rgb;
        vec3 lit = uLight + lamp * lamp * uLamp * 1.6 + uFlash;
        vC = vec4( aCol.rgb * mix( lit, vec3( 1.0 ), aMisc.z ), aCol.a );
        vFog = exp( - sbB.x * length( mv.xyz ) );
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uNoise; varying vec2 vP; varying vec4 vC; varying vec3 vM; varying float vFog;
      void main() {
        float r = length( vP ), a;
        if ( vM.y < 0.5 ) {
          float n = texture2D( uNoise, vP * 0.16 + vM.x * 0.37 ).r;
          a = smoothstep( 1.0, 0.15, r + ( n - 0.5 ) * 0.9 );
        } else if ( vM.y < 1.5 ) a = ( 1.0 - abs( vP.y ) ) * smoothstep( -1.0, 0.9, vP.x ) * smoothstep( 1.0, 0.85, vP.x );
        else a = step( abs( vP.x ) + abs( vP.y ) * 0.7, 0.8 );
        a *= vC.a * vFog;
        if ( a < 0.004 ) discard;
        gl_FragColor = vec4( vC.rgb * a, a * ( 1.0 - vM.z * 0.85 ) );
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 1005; mesh.matrixAutoUpdate = false;
  G.scene.add(mesh);
  let live = 0;
  const R = G.rng.fx;
  const move = (a, b) => { // copy slot b into slot a
    for (const [arr, n] of [[aPos, 4], [aCol, 4], [aMisc, 4], [aVel, 3], [vel, 3], [life, 1], [max, 1], [base, 1], [grow, 1], [grav, 1], [drag, 1], [alpha, 1], [floor, 1]]) for (let i = 0; i < n; i++) arr[a * n + i] = arr[b * n + i];
  };
  return {
    emit(kind, x, y, z, o = {}) {
      const K = KINDS[kind];
      if (!K) return;
      const count = Math.min(o.count ?? K.n, 80);
      const dir = o.dir, dx = o.dirX ?? dir?.x ?? 0, dy = o.dirY ?? dir?.y ?? 0, dz = o.dirZ ?? dir?.z ?? 0;
      const spread = o.spread ?? 1, scale = o.size ?? o.scale ?? 1;
      if (o.color !== undefined) tmpC.set(o.color);
      for (let c = 0; c < count; c++) {
        let i = live;
        if (live < N) live++; else i = Math.floor(R.next() * N);
        const a = R.next() * Math.PI * 2, e = R.next(), sp = R.range(K.speed[0], K.speed[1]) * (o.speed ?? 1);
        const s = Math.sqrt(1 - e * e) * spread;
        vel[i * 3] = Math.cos(a) * s * sp + dx * sp; vel[i * 3 + 1] = e * K.up * (o.up ?? 1) + dy * sp; vel[i * 3 + 2] = Math.sin(a) * s * sp + dz * sp;
        aPos[i * 4] = x + Math.cos(a) * 0.08 * scale; aPos[i * 4 + 1] = y; aPos[i * 4 + 2] = z + Math.sin(a) * 0.08 * scale;
        life[i] = 0; max[i] = R.range(K.life[0], K.life[1]) * (o.life ?? 1);
        base[i] = R.range(K.size[0], K.size[1]) * scale; grow[i] = K.grow * scale; grav[i] = K.grav; drag[i] = K.drag;
        alpha[i] = K.alpha * (o.alpha ?? 1);
        floor[i] = K.shape === 0 ? -100 : Math.min(y, (G.world?.groundY?.(x, z) ?? 0) + 0.03);
        const j = 0.8 + R.next() * 0.4;
        aCol[i * 4] = (o.color !== undefined ? tmpC.r : K.color[0]) * j; aCol[i * 4 + 1] = (o.color !== undefined ? tmpC.g : K.color[1]) * j; aCol[i * 4 + 2] = (o.color !== undefined ? tmpC.b : K.color[2]) * j;
        aMisc[i * 4] = R.next() * 6.28; aMisc[i * 4 + 1] = K.shape; aMisc[i * 4 + 2] = K.add; aMisc[i * 4 + 3] = R.range(-1, 1);
      }
    },
    frame(dt, light) {
      m.uniforms.uLight.value.copy(light);
      const wx = G.weather.wind * 1.6;
      for (let i = 0; i < live; i++) {
        life[i] += dt;
        const t = life[i] / max[i];
        if (t >= 1) { live--; if (i < live) { move(i, live); i--; } continue; }
        const k = Math.max(0, 1 - drag[i] * dt), p = i * 4, v = i * 3, puff = aMisc[p + 1] === 0;
        vel[v] = vel[v] * k + (puff ? wx * dt : 0); vel[v + 1] = vel[v + 1] * k + grav[i] * dt; vel[v + 2] *= k;
        aPos[p] += vel[v] * dt; aPos[p + 1] += vel[v + 1] * dt; aPos[p + 2] += vel[v + 2] * dt;
        if (aPos[p + 1] < floor[i]) { aPos[p + 1] = floor[i]; vel[v] *= 0.5; vel[v + 2] *= 0.5; vel[v + 1] *= -0.3; }
        aPos[p + 3] = Math.max(0.01, base[i] + grow[i] * life[i]);
        aCol[p + 3] = alpha[i] * Math.min(1, t * 8) * (1 - t) * (2 - t) * 0.9;
        aMisc[p] += aMisc[p + 3] * dt;
        aVel[v] = vel[v]; aVel[v + 1] = vel[v + 1]; aVel[v + 2] = vel[v + 2];
      }
      g.instanceCount = live; mesh.visible = live > 0;
      if (live) for (const a of A) range(a, 0, live);
    },
    get count() { return live; },
  };
}

// ---------- ground decals (multiplied over whatever is underneath, so they need no lighting) ----------
const DECAL = { skid: 0, scorch: 1, blood: 2, bullet: 3, oil: 4 };
export function createDecals(G, capacity = 512) {
  const a = new Float32Array(capacity * 4), b = new Float32Array(capacity * 4);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, -0.5, -0.5, 0, 0.5, 0.5, 0, 0.5, 0.5, 0, -0.5], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = dyn(a, 4), B = dyn(b, 4);
  g.setAttribute('aA', A); g.setAttribute('aB', B);
  g.instanceCount = 0;
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
    uniforms: { ...globalUniforms(), uNoise: { value: noiseTex } },
    vertexShader: /* glsl */`
      attribute vec4 aA, aB; varying vec2 vP; varying vec2 vK;
      void main() {
        vP = position.xz * 2.0; vK = vec2( aB.x, aB.w );
        float c = cos( aA.w ), s = sin( aA.w ); vec2 q = position.xz * aB.yz;
        vec3 w = vec3( aA.x + q.x * c - q.y * s, aA.y, aA.z + q.x * s + q.y * c );
        gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uNoise; varying vec2 vP; varying vec2 vK;
      void main() {
        float n = texture2D( uNoise, vP * 0.21 + vK.y ).r, f = texture2D( uNoise, vP * 0.9 + vK.y ).g, r = length( vP );
        vec3 c = vec3( 1.0 ); float a = 0.0;
        if ( vK.x < 0.5 ) { a = smoothstep( 1.0, 0.6, abs( vP.x ) ) * smoothstep( 1.0, 0.8, abs( vP.y ) ) * ( 0.45 + 0.4 * f ); c = vec3( 0.25 ); }
        else if ( vK.x < 1.5 ) { a = smoothstep( 1.0, 0.25, r + ( n - 0.5 ) * 0.8 ); c = vec3( 0.10, 0.09, 0.085 ); }
        else if ( vK.x < 2.5 ) { a = smoothstep( 0.72, 0.62, r + ( n - 0.5 ) * 0.9 ); c = vec3( 0.30, 0.02, 0.02 ); }
        else if ( vK.x < 3.5 ) { a = smoothstep( 1.0, 0.3, r ); c = vec3( 0.12 ); }
        else { a = smoothstep( 1.0, 0.4, r + ( n - 0.5 ) ) * 0.6; c = vec3( 0.3 ); }
        gl_FragColor = vec4( mix( vec3( 1.0 ), c, a ), 1.0 );
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 990; mesh.matrixAutoUpdate = false;
  G.scene.add(mesh);
  let head = 0, count = 0, dirty = false;
  return {
    add(kind, x, z, rot = 0, size = 1, len = null) {
      const i = head; head = (head + 1) % capacity; count = Math.min(capacity, count + 1);
      const k = DECAL[kind] ?? (/blood/.test(kind) ? 2 : /scorch|burn/.test(kind) ? 1 : /bullet|hole/.test(kind) ? 3 : 0);
      const sx = Array.isArray(size) ? size[0] : k === 0 ? Math.min(0.24, size) : size, sz = Array.isArray(size) ? size[1] : len ?? size;
      a.set([x, (G.world?.groundY?.(x, z) ?? 0) + 0.012, z, rot], i * 4); b.set([k, sx, sz, (i * 0.173) % 1], i * 4);
      dirty = true;
      return i;
    },
    frame() {
      mesh.visible = count > 0; g.instanceCount = count;
      if (dirty) { A.needsUpdate = true; B.needsUpdate = true; dirty = false; }
    },
  };
}

// ---------- rain ----------
export function createRain(G, quality) {
  const N = { low: 1400, med: 2600, high: 4200 }[quality] || 2600, M = { low: 250, med: 500, high: 900 }[quality] || 500;
  const s = G.rng.fx;
  const mk = (n, vs, fs) => {
    const g = quad(), seed = new Float32Array(n * 4);
    for (let i = 0; i < seed.length; i++) seed[i] = s.next();
    g.setAttribute('aS', new THREE.InstancedBufferAttribute(seed, 4));
    g.instanceCount = n;
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { ...globalUniforms(), uWind: { value: 0 }, uAmb: { value: new THREE.Color() } },
      vertexShader: GLOBAL_GLSL + vs, fragmentShader: fs,
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.visible = false; mesh.renderOrder = 1020;
    G.scene.add(mesh);
    return mesh;
  };
  const streaks = mk(N, /* glsl */`
    attribute vec4 aS; uniform float uWind; uniform vec3 uAmb; varying vec2 vP; varying vec4 vC;
    void main() {
      vP = position.xy;
      vec3 box = vec3( 34.0, 20.0, 34.0 );
      vec3 v = vec3( uWind * 5.5, -13.0 - aS.w * 4.0, uWind * 2.0 );
      vec3 p = mod( aS.xyz * box + v * uTime - cameraPosition, box ) - box * 0.5 + cameraPosition;
      vec4 mv = viewMatrix * vec4( p, 1.0 );
      vec3 d = normalize( ( viewMatrix * vec4( v, 0.0 ) ).xyz );
      vec2 dir = length( d.xy ) > 0.01 ? normalize( d.xy ) : vec2( 0.0, 1.0 );
      float dist = - mv.z, len = 0.42, wid = 0.005 + dist * 0.00085;
      mv.xyz += d * position.y * len; mv.xy += vec2( -dir.y, dir.x ) * position.x * wid;
      vec3 lamp = texture2D( sbLampMap, ( p.xz - sbRect.xy ) * sbRect.zw ).rgb;
      lamp *= lamp * smoothstep( 13.0, 7.0, p.y ); lamp = mix( vec3( dot( lamp, vec3( 0.4, 0.4, 0.2 ) ) ), lamp, 0.55 );
      vC = vec4( uAmb * 2.2 + mix( 0.06, 0.09, uLamp ) + lamp * uLamp * 3.0 + uFlash, 1.0 );
      vC.a = smoothstep( 1.2, 4.5, dist ) * smoothstep( 17.0, 9.0, dist ) * step( aS.w, uRain * 1.05 ) * step( 0.0, p.y );
      gl_Position = vC.a <= 0.0 ? vec4( 2.0, 2.0, 2.0, 1.0 ) : projectionMatrix * mv;
    }`, /* glsl */`
    varying vec2 vP; varying vec4 vC;
    void main() {
      float a = ( 1.0 - vP.x * vP.x ) * ( 1.0 - vP.y * vP.y ) * vC.a * 0.46;
      gl_FragColor = vec4( vC.rgb * a, a * 0.35 );
    }`);
  const splash = mk(M, /* glsl */`
    attribute vec4 aS; uniform vec3 uAmb; varying vec2 vP; varying vec4 vC; varying float vT;
    float h1( float n ) { return fract( sin( n * 91.17 ) * 43758.5453 ); }
    void main() {
      vP = position.xy;
      float per = 0.28 + aS.w * 0.12, k = uTime / per + aS.z * 7.0, slot = floor( k ); vT = fract( k );
      vec2 r = vec2( h1( slot * 1.31 + aS.x * 113.0 ), h1( slot * 2.17 + aS.y * 71.0 ) );
      vec2 box = vec2( 30.0 );
      vec2 xz = mod( r * box - cameraPosition.xz, box ) - box * 0.5 + cameraPosition.xz;
      vec3 p = vec3( xz.x, 0.03 + position.y * 0.0, xz.y );
      vec4 mv = viewMatrix * vec4( p, 1.0 );
      float sz = 0.02 + 0.075 * vT;
      mv.x += position.x * sz; mv.y += position.y * 0.32 * sz;
      vec3 lamp = texture2D( sbLampMap, ( xz - sbRect.xy ) * sbRect.zw ).rgb;
      vC = vec4( uAmb * 1.3 + lamp * lamp * uLamp * 1.6 + uFlash, step( aS.w, uRain * 1.2 ) * smoothstep( 16.0, 8.0, - mv.z ) );
      gl_Position = vC.a <= 0.0 ? vec4( 2.0, 2.0, 2.0, 1.0 ) : projectionMatrix * mv;
    }`, /* glsl */`
    varying vec2 vP; varying vec4 vC; varying float vT;
    void main() {
      float r = length( vP ), ring = smoothstep( 0.26, 0.0, abs( r - 0.72 ) ) + smoothstep( 0.35, 0.0, r ) * step( vT, 0.35 );
      float a = ring * ( 1.0 - vT ) * vC.a * 0.32;
      if ( a < 0.01 ) discard;
      gl_FragColor = vec4( vC.rgb * a, a * 0.3 );
    }`);
  return {
    frame(light) {
      const on = G.weather.rain > 0.02;
      streaks.visible = on; splash.visible = on;
      if (!on) return;
      for (const m of [streaks, splash]) { m.material.uniforms.uWind.value = G.weather.wind; m.material.uniforms.uAmb.value.copy(light).multiplyScalar(0.5); }
    },
  };
}

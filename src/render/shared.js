// Uniforms shared by every lit material in the game, and the ShaderChunk patches that read
// them. Importing this module patches three.js once, before any material is compiled, so
// vehicles, characters and props made by other areas get the same cascaded shadows, distance
// haze, street-lamp light and canyon occlusion as the city without knowing about it.
import * as THREE from 'three';

// Typed arrays are passed by reference through UniformsUtils.clone, so one write reaches
// every material.
export const S = {
  a: new Float32Array(4), // time, night, wetness, rain
  b: new Float32Array([0.0006, 0, 0, 0]), // fog density, lightning flash, lamp level 0..1, haze
  c: new Float32Array(4), // sun in-scatter colour rgb, window-light level 0..1
  rect: new Float32Array(4), // lamp map: minX, minZ, 1/width, 1/depth
};

const px = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
px.needsUpdate = true;
export const lampMap = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
lampMap.needsUpdate = true;
lampMap.clone = () => lampMap;

const GLOBAL = {
  sbA: { value: S.a }, sbB: { value: S.b }, sbC: { value: S.c }, sbRect: { value: S.rect },
  sbLampMap: { value: lampMap },
};
export const globalUniforms = () => ({ ...GLOBAL });
Object.assign(THREE.ShaderLib.standard.uniforms, GLOBAL);
Object.assign(THREE.ShaderLib.physical.uniforms, GLOBAL);

export const GLOBAL_GLSL = /* glsl */`
uniform vec4 sbA; uniform vec4 sbB; uniform vec4 sbC; uniform vec4 sbRect;
uniform sampler2D sbLampMap;
#define uTime sbA.x
#define uNight sbA.y
#define uWet sbA.z
#define uRain sbA.w
#define uFlash sbB.y
#define uLamp sbB.z
#define uWindows sbC.w
`;

const C = THREE.ShaderChunk;

// ---------- cascaded sun shadow: three directional lights, only the first one shades ----------
C.shadowmap_pars_fragment += /* glsl */`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 3
bool sbInside( vec4 c ) { return c.x > 0.01 && c.x < 0.99 && c.y > 0.01 && c.y < 0.99 && c.z > 0.0 && c.z < 1.0; }
float sbSunShadow() {
  float s = 1.0;
  if ( sbInside( vDirectionalShadowCoord[ 0 ] ) ) s = getShadow( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, 1.0, directionalLightShadows[ 0 ].shadowBias, directionalLightShadows[ 0 ].shadowRadius, vDirectionalShadowCoord[ 0 ] );
  else if ( sbInside( vDirectionalShadowCoord[ 1 ] ) ) s = getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, 1.0, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] );
  else if ( sbInside( vDirectionalShadowCoord[ 2 ] ) ) s = getShadow( directionalShadowMap[ 2 ], directionalLightShadows[ 2 ].shadowMapSize, 1.0, directionalLightShadows[ 2 ].shadowBias, directionalLightShadows[ 2 ].shadowRadius, vDirectionalShadowCoord[ 2 ] );
  return s;
}
#endif
`;
{
  const src = C.lights_fragment_begin;
  const i0 = src.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )');
  const i1 = src.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )');
  if (i0 < 0 || i1 < 0) throw new Error('three.js lights chunk changed: cascade patch does not apply');
  C.lights_fragment_begin = src.slice(0, i0) + /* glsl */`
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  DirectionalLight directionalLight = directionalLights[ 0 ];
  getDirectionalLightInfo( directionalLight, directLight );
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 3
  if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) directLight.color *= sbSunShadow();
  #endif
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
` + src.slice(i1);
}

// ---------- globals for every MeshStandard/Physical material ----------
C.lights_physical_pars_fragment = GLOBAL_GLSL + /* glsl */`
vec3 sbWorldPos( vec3 vp ) { return ( vec4( - vp, 0.0 ) * viewMatrix ).xyz + cameraPosition; }
float sbOcc = 1.0;
vec3 sbLampIrr = vec3( 0.0 );
` + C.lights_physical_pars_fragment;

// Street lamps are baked top-down into sbLampMap (rgb = irradiance, a = sky visibility).
C.lights_fragment_maps += /* glsl */`
#ifdef STANDARD
{
  vec3 sbP = sbWorldPos( vViewPosition );
  vec4 sbL = texture2D( sbLampMap, ( sbP.xz - sbRect.xy ) * sbRect.zw );
  vec3 sbN = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
  sbOcc = mix( sbL.a, 1.0, smoothstep( 0.0, 34.0, sbP.y ) );
  irradiance *= sbOcc;
  #if defined( RE_IndirectSpecular )
  radiance *= mix( 0.25, 1.0, sbOcc );
  #endif
  float sbH = 1.0 - smoothstep( 5.0, 13.0, sbP.y ) * 0.86;
  sbLampIrr = sbL.rgb * sbL.rgb * uLamp * 5.0 * sbH * ( 0.5 + 0.5 * max( sbN.y, 0.0 ) + 0.22 * abs( sbN.x ) );
  irradiance += sbLampIrr;
  irradiance += vec3( 0.75, 0.85, 1.0 ) * uFlash * ( 1.4 + sbN.y );
}
#endif
`;

// ---------- distance haze ----------
C.fog_fragment = /* glsl */`
#ifdef USE_FOG
  #if defined( STANDARD )
    float sbDist = length( vViewPosition );
    // Haze thins with height, so towers and high views stay clear.
    float sbYw = sbWorldPos( vViewPosition ).y, sbYa = max( min( cameraPosition.y, sbYw ), 0.0 ), sbYb = max( max( cameraPosition.y, sbYw ), sbYa + 1.0 );
    float fogFactor = 1.0 - exp( - sbB.x * sbDist * ( exp( - sbYa / 170.0 ) - exp( - sbYb / 170.0 ) ) * 170.0 / ( sbYb - sbYa ) );
    vec3 sbFogCol = fogColor;
    #if NUM_DIR_LIGHTS > 0
      float sbMu = max( dot( - vViewPosition / sbDist, directionalLights[ 0 ].direction ), 0.0 );
      sbFogCol += sbC.rgb * ( pow( sbMu, 5.0 ) * 0.55 + pow( sbMu, 40.0 ) * 0.5 );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, sbFogCol, fogFactor );
  #elif defined( FOG_EXP2 )
    float fogFactor = 1.0 - exp( - fogDensity * vFogDepth );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #endif
#endif
`;

// ---------- tiling noise used by the sky, ground, road, sea and facades ----------
// r = fbm, g = finer fbm, b = cellular, a = white noise. 256², seamless.
export function makeNoiseTexture(size = 256) {
  const N = size, out = new Uint8Array(N * N * 4);
  let s = 12345;
  const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0; let t = s ^ (s >>> 13); t = Math.imul(t, 3266489917); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
  const lattice = (n) => { const a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = rnd(); return a; };
  const add = (dst, n, amp) => {
    const l = lattice(n), k = n / N;
    for (let y = 0; y < N; y++) {
      const fy = y * k, y0 = Math.floor(fy), ty = fy - y0, sy = ty * ty * (3 - 2 * ty), r0 = (y0 % n) * n, r1 = ((y0 + 1) % n) * n;
      for (let x = 0; x < N; x++) {
        const fx = x * k, x0 = Math.floor(fx), tx = fx - x0, sx = tx * tx * (3 - 2 * tx), c0 = x0 % n, c1 = (x0 + 1) % n;
        const a = l[r0 + c0] + (l[r0 + c1] - l[r0 + c0]) * sx, b = l[r1 + c0] + (l[r1 + c1] - l[r1 + c0]) * sx;
        dst[y * N + x] += (a + (b - a) * sy) * amp;
      }
    }
  };
  const norm = (a) => { let lo = 1e9, hi = -1e9; for (const v of a) { if (v < lo) lo = v; if (v > hi) hi = v; } for (let i = 0; i < a.length; i++) a[i] = (a[i] - lo) / (hi - lo); return a; };
  const f = new Float32Array(N * N), g = new Float32Array(N * N), c = new Float32Array(N * N);
  add(f, 4, 1); add(f, 8, 0.5); add(f, 16, 0.25); add(f, 32, 0.13); add(f, 64, 0.07);
  add(g, 16, 1); add(g, 32, 0.6); add(g, 64, 0.4); add(g, 128, 0.3);
  const pts = Array.from({ length: 96 }, () => [rnd() * N, rnd() * N]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let d1 = 1e9, d2 = 1e9;
    for (const p of pts) {
      let dx = Math.abs(p[0] - x), dy = Math.abs(p[1] - y);
      if (dx > N / 2) dx = N - dx; if (dy > N / 2) dy = N - dy;
      const d = dx * dx + dy * dy;
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    c[y * N + x] = Math.sqrt(d2) - Math.sqrt(d1);
  }
  norm(f); norm(g); norm(c);
  for (let i = 0; i < N * N; i++) { out[i * 4] = f[i] * 255; out[i * 4 + 1] = g[i] * 255; out[i * 4 + 2] = c[i] * 255; out[i * 4 + 3] = rnd() * 255; }
  const t = new THREE.DataTexture(out, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
export const noiseTex = makeNoiseTexture();

// Screen-space reflection inputs: last frame's half-resolution colour (rgb) and view depth (a).
export const ssr = {
  uPrev: { value: px }, uPrevVP: { value: new THREE.Matrix4() }, uSSR: { value: 0 },
  uLampPlane: { value: px }, // rgb = lamp heads seen from below, a = shopfront glow
  uVehA: { value: Array.from({ length: 10 }, () => new THREE.Vector4()) }, // x, z, dirX, dirZ
  uVehB: { value: Array.from({ length: 10 }, () => new THREE.Vector4()) }, // half length, half width, on, tail
};

// Reflection helpers for wet roads and the sea. P world position, V from eye to P, N world normal.
export const REFLECT_GLSL = /* glsl */`
uniform sampler2D uPrev; uniform mat4 uPrevVP; uniform float uSSR;
uniform sampler2D uLampPlane;
float sbIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
// March the reflected ray through last frame's depth. rgb = colour, a = confidence.
vec4 sbTrace( vec3 P, vec3 R, float rough ) {
  if ( uSSR < 0.5 ) return vec4( 0.0 );
  float jit = sbIGN( gl_FragCoord.xy );
  float t = 0.25 + jit * 0.25, prevT = 0.0;
  for ( int i = 0; i < SSR_STEPS; i ++ ) {
    vec4 c = uPrevVP * vec4( P + R * t, 1.0 );
    if ( c.w < 0.2 ) return vec4( 0.0 );
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if ( uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 ) return vec4( 0.0 );
    float d = textureLod( uPrev, uv, 0.0 ).a;
    if ( d < c.w && c.w - d < ( t - prevT ) * 2.6 + 0.4 ) {
      float lo = prevT, hi = t;
      for ( int k = 0; k < 4; k ++ ) {
        float m = 0.5 * ( lo + hi );
        vec4 q = uPrevVP * vec4( P + R * m, 1.0 );
        vec2 u2 = q.xy / q.w * 0.5 + 0.5;
        if ( textureLod( uPrev, u2, 0.0 ).a < q.w ) { hi = m; uv = u2; } else lo = m;
      }
      vec2 e = smoothstep( vec2( 0.0 ), vec2( 0.09 ), uv ) * smoothstep( vec2( 0.0 ), vec2( 0.09 ), 1.0 - uv );
      vec3 col = textureLod( uPrev, uv, clamp( rough * 14.0 * sqrt( hi / ( hi + 6.0 ) ), 0.0, 5.0 ) ).rgb;
      return vec4( min( col, vec3( 8.0 ) ), e.x * e.y );
    }
    prevT = t;
    t = t * 1.34 + 0.12;
  }
  return vec4( 0.0 );
}
// Lamp heads live on a horizontal plane ~8.6 m up: intersect the reflected ray with it and
// look the city's lamps up in a top-down map. Several pitch-perturbed rays make the streak.
vec3 sbLampStreak( vec3 P, vec3 V, vec3 N, float rough ) {
  vec3 sum = vec3( 0.0 );
  vec3 side = normalize( vec3( V.x, 0.0, V.z ) + 1e-5 );
  vec2 pq = vec2( 0.0 ), pq2 = vec2( 0.0 ); bool has = false;
  for ( int i = 0; i < 9; i ++ ) {
    float k = float( i ) / 8.0 * 2.0 - 1.0;
    vec3 n = normalize( N + side * k * rough * 1.1 );
    vec3 r = reflect( V, n );
    if ( r.y < 0.02 ) { has = false; continue; }
    float t = ( 8.6 - P.y ) / r.y;
    if ( t > 420.0 ) { has = false; continue; }
    vec2 q = P.xz + r.xz * t;
    float t2 = ( 3.6 - P.y ) / r.y;
    vec2 q2 = P.xz + r.xz * t2;
    if ( ! has ) { has = true; pq = q; pq2 = q2; continue; }
    // Each step covers a strip of the lamp plane: filter along it, so streaks stay smooth.
    vec2 g = q - pq, g2 = q2 - pq2, ac = vec2( - side.z, side.x ) * ( 1.6 + t * 0.012 );
    vec4 e = textureGrad( uLampPlane, ( ( q + pq ) * 0.5 - sbRect.xy ) * sbRect.zw, g * sbRect.zw, ac * sbRect.zw );
    float shop = textureGrad( uLampPlane, ( ( q2 + pq2 ) * 0.5 - sbRect.xy ) * sbRect.zw, g2 * sbRect.zw, ac * sbRect.zw ).a;
    pq = q; pq2 = q2;
    float w = 1.0 - abs( k ) * 0.75;
    sum += ( e.rgb * 9.0 + vec3( 1.0, 0.72, 0.42 ) * shop * 0.8 ) * w * exp( - sbB.x * t );
  }
  return sum / 8.0 * uLamp;
}
`;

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
  d: new Float32Array([0, 0, 1 / 170, 0]), // season: foliage -1 parched .. 1 lush, swell, 1 / scale height of the haze (m), stars
  rect: new Float32Array(4), // lamp map: minX, minZ, 1/width, 1/depth
};

const px = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
px.needsUpdate = true;
export const lampMap = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
lampMap.needsUpdate = true;
lampMap.clone = () => lampMap;

const GLOBAL = {
  sbA: { value: S.a }, sbB: { value: S.b }, sbC: { value: S.c }, sbSeason: { value: S.d }, sbRect: { value: S.rect },
  sbLampMap: { value: lampMap },
};
export const globalUniforms = () => ({ ...GLOBAL });
Object.assign(THREE.ShaderLib.standard.uniforms, GLOBAL);
Object.assign(THREE.ShaderLib.physical.uniforms, GLOBAL);

export const GLOBAL_GLSL = /* glsl */`
uniform vec4 sbA; uniform vec4 sbB; uniform vec4 sbC; uniform vec4 sbSeason; uniform vec4 sbRect;
uniform sampler2D sbLampMap;
#define uTime sbA.x
#define uNight sbA.y
#define uWet sbA.z
#define uRain sbA.w
#define uFlash sbB.y
#define uSevere clamp( ( sbA.w - 0.62 ) * 2.6316, 0.0, 1.0 )
#define uLamp sbB.z
#define uWindows sbC.w
`;

// Raw GLSL3 materials: three keys an ordinary ShaderMaterial's program by the scene's light count
// and the output colour space, so one shader drawn in two places became two programs.
const RAW_VS = 'precision highp float; precision highp int; precision highp sampler2D;\n#define attribute in\n#define varying out\n#define texture2D texture\nin vec3 position; uniform mat4 modelViewMatrix, projectionMatrix, viewMatrix; uniform vec3 cameraPosition;\n';
const RAW_FS = 'precision highp float; precision highp int; precision highp sampler2D;\n#define varying in\n#define texture2D texture\nlayout(location = 0) out highp vec4 pc_fragColor;\n#define gl_FragColor pc_fragColor\nuniform vec3 cameraPosition;\n';
export const rawMaterial = (name, vs, fs, uniforms, extra = {}) => new THREE.RawShaderMaterial({ name, glslVersion: THREE.GLSL3, vertexShader: RAW_VS + vs, fragmentShader: RAW_FS + fs, uniforms, toneMapped: false, ...extra });

const C = THREE.ShaderChunk;

// ---------- cascaded sun shadow: three directional lights, only the first one shades ----------
C.shadowmap_pars_fragment += /* glsl */`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 3
bool sbInside( vec4 c ) { return c.x > 0.01 && c.x < 0.99 && c.y > 0.01 && c.y < 0.99 && c.z > 0.0 && c.z < 1.0; }
// Fixed tent filter (four bilinear taps, weights of a 3 x 3 tent; nine taps cost rain its 60 fps). The stock filter turns its taps
// by a per-pixel noise, which shows as dotted hatching on skin and cloth.
float sbTent( sampler2DShadow m, vec2 size, float bias, vec4 c ) {
  #ifdef USE_REVERSED_DEPTH_BUFFER
  float z = c.z - bias;
  #else
  float z = c.z + bias;
  #endif
  vec2 uv = c.xy * size, b = floor( uv + 0.5 ), st = uv + 0.5 - b, px = 1.0 / size; b = ( b - 0.5 ) * px;
  vec2 w0 = 3.0 - 2.0 * st, w1 = 1.0 + 2.0 * st, o0 = ( ( 2.0 - st ) / w0 - 1.0 ) * px, o1 = ( st / w1 + 1.0 ) * px;
  return ( w0.x * w0.y * texture( m, vec3( b + o0, z ) ) + w1.x * w0.y * texture( m, vec3( b + vec2( o1.x, o0.y ), z ) )
    + w0.x * w1.y * texture( m, vec3( b + vec2( o0.x, o1.y ), z ) ) + w1.x * w1.y * texture( m, vec3( b + o1, z ) ) ) / 16.0;
}
float sbSunShadow() {
  float s = 1.0;
  if ( sbInside( vDirectionalShadowCoord[ 0 ] ) ) s = sbTent( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowBias, vDirectionalShadowCoord[ 0 ] );
  else if ( sbInside( vDirectionalShadowCoord[ 1 ] ) ) s = sbTent( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowBias, vDirectionalShadowCoord[ 1 ] );
  else if ( sbInside( vDirectionalShadowCoord[ 2 ] ) ) s = sbTent( directionalShadowMap[ 2 ], directionalLightShadows[ 2 ].shadowMapSize, directionalLightShadows[ 2 ].shadowBias, vDirectionalShadowCoord[ 2 ] );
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
  #ifdef STANDARD
  sbSunC = directLight.color; // after its shadow
  #endif
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
` + src.slice(i1);
  const spot = 'getSpotLightInfo( spotLight, geometryPosition, directLight );';
  if (!C.lights_fragment_begin.includes(spot)) throw new Error('three.js lights chunk changed: headlight knee does not apply');
  // A wall a few metres from the bonnet keeps its relief: the beam saturates instead of clipping.
  C.lights_fragment_begin = C.lights_fragment_begin.replace(spot, spot + '\n directLight.color /= 1.0 + 0.16 * max( directLight.color.r, directLight.color.g );');
}

// ---------- globals for every MeshStandard/Physical material ----------
C.lights_physical_pars_fragment = GLOBAL_GLSL + /* glsl */`
vec3 sbWorldPos( vec3 vp ) { return ( vec4( - vp, 0.0 ) * viewMatrix ).xyz + cameraPosition; }
float sbOcc = 1.0;
vec3 sbLampIrr = vec3( 0.0 ), sbSunC = vec3( 0.0 );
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
  #if defined( SSR_STEPS ) || defined( L_PANEL )
    #if defined( RE_IndirectSpecular )
    radiance *= mix( 0.25, 1.0, sbOcc );
    #endif
    #ifdef L_PANEL
    irradiance *= mix( 0.55, 1.0, smoothstep( 0.0, 3.2, sbP.y ) ); // the foot of a wall sees half the sky
    #endif
  #else
  {
    // People, vehicles and props stand close to the ground: what faces down sees little sky.
    float sbLow = 1.0 - smoothstep( 0.0, 1.3, sbP.y );
    irradiance *= 1.0 - sbLow * ( 0.62 * clamp( 0.45 - 0.55 * sbN.y, 0.0, 1.0 ) );
    #if defined( RE_IndirectSpecular ) && defined( USE_ENVMAP )
    // The environment map is open sky. In a street the lower part of it is really house fronts
    // and road, which is what draws the dark horizon line along paint and glass.
    vec3 sbCity = irradiance * vec3( 0.105, 0.098, 0.088 ) + sbSunC * 0.012;
    float sbHz = mix( 0.62, 0.07, smoothstep( 0.15, 1.0, sbOcc ) );
    vec3 sbR = transformNormalByInverseViewMatrix( reflect( - geometryViewDir, geometryNormal ), viewMatrix );
    float sbW = 0.05 + material.roughness * 0.5, sbSk = sbHz * ( 0.86 + 0.14 * sin( atan( sbR.x, sbR.z ) * 9.0 + floor( sbP.z * 0.06 ) ) );
    radiance = mix( sbCity * ( sbR.y < 0.0 ? 0.75 : 1.0 ), radiance * mix( 0.55, 1.0, sbOcc ), smoothstep( sbSk - sbW, sbSk + sbW, sbR.y ) );
    #ifdef USE_CLEARCOAT
      vec3 sbR2 = transformNormalByInverseViewMatrix( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix );
      sbSk = sbHz * ( 0.86 + 0.14 * sin( atan( sbR2.x, sbR2.z ) * 9.0 + floor( sbP.z * 0.06 ) ) );
      clearcoatRadiance = mix( sbCity * ( sbR2.y < 0.0 ? 0.75 : 1.0 ), clearcoatRadiance * mix( 0.6, 1.0, sbOcc ), smoothstep( sbSk - 0.05, sbSk + 0.05, sbR2.y ) );
    #endif
    #endif
  }
  #endif
  float sbH = 1.0 - smoothstep( 5.0, 13.0, sbP.y ) * 0.86;
  vec3 sbLc = sbL.rgb * sbL.rgb * uLamp * 5.0 * sbH;
  sbLampIrr = sbLc * ( 0.5 + 0.5 * max( sbN.y, 0.0 ) + 0.22 * abs( sbN.x ) );
  #if ! defined( SSR_STEPS ) && ! defined( L_PANEL ) && defined( RE_Direct )
  {
    // People, vehicles and props (the ground and the facades set the defines above): the slope of
    // the lamp map says where the lamp stands, so it can light them from a side, with a highlight.
    vec2 sbLu = ( sbP.xz - sbRect.xy ) * sbRect.zw, sbLo = 4.0 * sbRect.zw;
    vec3 sbK = vec3( 0.5, 0.4, 0.1 );
    float sbGx = dot( texture2D( sbLampMap, sbLu + vec2( sbLo.x, 0.0 ) ).rgb - texture2D( sbLampMap, sbLu - vec2( sbLo.x, 0.0 ) ).rgb, sbK );
    float sbGz = dot( texture2D( sbLampMap, sbLu + vec2( 0.0, sbLo.y ) ).rgb - texture2D( sbLampMap, sbLu - vec2( 0.0, sbLo.y ) ).rgb, sbK );
    vec2 sbG = vec2( sbGx, sbGz ) / ( dot( sbL.rgb, sbK ) + 0.04 ) * 2.2;
    sbG /= max( 1.0, length( sbG ) / 1.5 );
    directLight.direction = normalize( ( viewMatrix * vec4( sbG.x, 1.0, sbG.y, 0.0 ) ).xyz );
    directLight.color = sbLc * 1.5; directLight.visible = true;
    RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    sbLampIrr = sbLc * ( 0.42 + 0.16 * sbN.y );
    // Bounce from lit streets and the glowing sky: warm from below and the sides, cool from above.
    float sbFz = 1.0 - max( dot( geometryNormal, geometryViewDir ), 0.0 );
    #ifdef SB_SKIN
    {
      // Skin: light bleeds red past the edge of the shadow, and a faint sheen at grazing angles.
      float sbSkn = SB_SKIN, sbNl = dot( geometryNormal, directionalLights[ 0 ].direction );
      reflectedLight.directDiffuse += sbSkn * material.diffuseContribution * sbSunC * RECIPROCAL_PI * vec3( 0.42, 0.10, 0.035 ) * smoothstep( 0.0, 0.10, sbNl ) * smoothstep( 0.62, 0.10, sbNl );
      reflectedLight.indirectSpecular += sbSkn * irradiance * 0.035 * sbFz * sbFz * sbFz;
      sbFz *= 1.0 - sbSkn;
      // People are read against dark ground: a soft key from beside the camera and a cool rim.
      float sbNv = max( dot( geometryNormal, normalize( geometryViewDir + vec3( -0.55, 0.65, 0.0 ) ) ), 0.0 ), sbRm = 1.0 - max( dot( geometryNormal, geometryViewDir ), 0.0 );
      irradiance += uLamp * ( vec3( 0.62, 0.50, 0.40 ) * sbNv );
      reflectedLight.indirectSpecular += uLamp * vec3( 0.050, 0.062, 0.085 ) * sbRm * sbRm * sbRm * ( 0.6 + 0.4 * sbN.y );
    }
    #endif
    // Cloth and other rough dielectrics catch a soft fringe of light at the silhouette.
    reflectedLight.indirectDiffuse += irradiance * material.diffuseContribution * sbFz * sbFz * sbFz * 0.30 * smoothstep( 0.68, 0.85, material.roughness );
    irradiance += uLamp * ( mix( vec3( 0.62, 0.44, 0.29 ), vec3( 0.30, 0.34, 0.46 ), 0.5 + 0.5 * sbN.y ) * ( 0.62 + 0.38 * max( dot( geometryNormal, geometryViewDir ), 0.0 ) ) + 0.55 * sqrt( sbLc ) * vec3( 0.5, 0.42, 0.32 ) );
  }
  #else
  irradiance += uLamp * vec3( 0.105, 0.085, 0.075 ) * sbH;
  // Open ground (the maidans) sits under the glow of the whole city, and is not black.
  irradiance += uLamp * vec3( 0.20, 0.19, 0.17 ) * max( sbN.y, 0.0 ) * sbOcc * sbH;
  #endif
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
    float fogFactor = 1.0 - exp( - sbB.x * sbDist * ( exp( - sbYa * sbSeason.z ) - exp( - sbYb * sbSeason.z ) ) / ( sbSeason.z * ( sbYb - sbYa ) ) );
    vec3 sbFogCol = fogColor;
    if ( sbA.w > 0.62 ) { // sheets of rain sweeping through: the murk thickens and thins
      vec3 sbFp = sbWorldPos( vViewPosition );
      fogFactor = clamp( fogFactor * ( 1.0 + 0.16 * uSevere * ( sin( sbFp.x * 0.052 + sbFp.z * 0.021 + sbYw * 0.045 - sbA.x * 2.3 ) + sin( sbFp.z * 0.067 - sbFp.x * 0.017 + sbYw * 0.03 + sbA.x * 1.5 ) ) ), 0.0, 1.0 );
    }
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
// The same arrays under a second name: the road shader already declares uVehA/uVehB itself.
ssr.uRfA = { value: ssr.uVehA.value }; ssr.uRfB = { value: ssr.uVehB.value };

// Reflection helpers for wet roads and the sea. P world position, V from eye to P, N world normal.
export const REFLECT_GLSL = /* glsl */`
uniform sampler2D uPrev; uniform mat4 uPrevVP; uniform float uSSR;
uniform sampler2D uLampPlane;
uniform vec4 uRfA[ 10 ]; uniform vec4 uRfB[ 10 ];
// Kept for the materials that call it: reflections are resolved in the shader, not dithered.
float sbIGN( vec2 p ) { return 0.5; }
// Soft screen-space reflection: walk the ray through blurred copies of last frame and gather
// what it passes with smooth weights. No dither, no holes; where nothing is found a falls to 0
// and the environment map shows. rgb = colour, a = confidence.
// Eight widening steps, four texels of the half-resolution depth's second mip each: at most 40
// fetches, 32 of them unfiltered. SSR_STEPS stays the switch that says "this material reflects".
#if SSR_STEPS > 10
#define SB_TRACE 6
#else
#define SB_TRACE SSR_STEPS
#endif
vec4 sbTrace( vec3 P, vec3 R, float rough ) {
  if ( uSSR < 0.5 ) return vec4( 0.0 );
  // Paving joints and ripples finer than a pixel would sparkle: settle to a flat mirror far away.
  vec3 fv = P - cameraPosition; float fd = length( fv ); fv /= max( fd, 1e-3 );
  R = normalize( mix( R, vec3( fv.x, max( - fv.y, 0.015 ), fv.z ), mix( 0.72, 0.96, smoothstep( 3.0, 22.0, fd ) ) ) );
  vec4 acc = vec4( 0.0 );
  float t = 0.7, prevT = 0.0;
  vec2 lodSize = vec2( textureSize( uPrev, 2 ) );
  for ( int i = 0; i < SB_TRACE; i ++ ) {
    vec4 c = uPrevVP * vec4( P + R * t, 1.0 );
    if ( c.w < 0.3 || ( i > 3 && uSevere > 0.5 && fd > 14.0 ) ) break; // a storm's murk hides the far end of the ray, and the saving pays for the rain
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    vec2 e = smoothstep( vec2( 0.0 ), vec2( 0.14 ), uv ) * smoothstep( vec2( 0.0 ), vec2( 0.14 ), 1.0 - uv );
    float edge = e.x * e.y;
    if ( edge <= 0.0 ) break;
    float st = t - prevT;
    // Four depth texels, each tested on its own and the answers blended (as a shadow map is
    // filtered): testing a blended depth draws every silhouette along the texel grid.
    vec2 q = uv * lodSize - 0.5, fq = fract( q ); ivec2 iq = ivec2( floor( q ) ), mq = ivec2( lodSize ) - 1;
    fq = fq * fq * ( 3.0 - 2.0 * fq );
    vec4 dz = c.w - vec4( texelFetch( uPrev, clamp( iq, ivec2( 0 ), mq ), 2 ).a, texelFetch( uPrev, clamp( iq + ivec2( 1, 0 ), ivec2( 0 ), mq ), 2 ).a,
      texelFetch( uPrev, clamp( iq + ivec2( 0, 1 ), ivec2( 0 ), mq ), 2 ).a, texelFetch( uPrev, clamp( iq + ivec2( 1 ), ivec2( 0 ), mq ), 2 ).a );
    vec4 wq = smoothstep( vec4( 0.0 ), vec4( st * 0.5 + 0.15 ), dz ) * smoothstep( vec4( st * 3.5 + 3.0 ), vec4( st * 1.5 + 1.0 ), dz );
    float w = mix( mix( wq.x, wq.y, fq.x ), mix( wq.z, wq.w, fq.x ), fq.y ) * edge;
    if ( w > 0.0 ) {
      vec3 col = min( textureLod( uPrev, uv, clamp( 2.6 + rough * 3.0 + log2( 1.0 + t * 0.12 ), 2.6, 4.6 ) ).rgb, vec3( 5.0 ) );
      acc += vec4( col, 1.0 ) * w * ( 1.0 - acc.a );
      if ( acc.a > 0.97 ) break;
    }
    prevT = t; t = t * 2.15 + 0.4;
  }
  return vec4( acc.rgb / max( acc.a, 1e-3 ), acc.a * 0.85 );
}
// Head and tail lamps of the nearest vehicles, mirrored in a wet surface as long soft streaks.
vec3 sbVehStreak( vec3 P, vec3 V, float rough ) {
  vec3 sum = vec3( 0.0 );
  float vh = max( length( V.xz ), 1e-3 ), slope = max( - V.y, 0.0 ) / vh; vec2 rh = V.xz / vh;
  for ( int i = 0; i < 10; i ++ ) {
    vec4 A = uRfA[ i ], B = uRfB[ i ];
    if ( B.z <= 0.0 ) break; // sorted nearest first, so the rest are off too
    for ( int k = 0; k < 2; k ++ ) {
      float sgn = k == 0 ? 1.0 : -1.0;
      vec2 dl = A.xy + A.zw * B.x * sgn - P.xz;
      float along = dot( dl, rh );
      if ( along < 0.3 || along > 70.0 ) continue;
      float face = smoothstep( 0.05, 0.5, - dot( A.zw * sgn, dl ) / max( length( dl ), 0.1 ) );
      float side = abs( abs( dot( dl, vec2( - rh.y, rh.x ) ) ) - B.y * 0.72 * abs( dot( A.zw, rh ) ) );
      float ws = 0.10 + along * ( 0.005 + rough * 0.035 ), dv = ( slope - 0.72 / along ) / ( 0.10 + rough * 0.7 + 0.5 / along );
      float g = exp( - side * side / ( ws * ws ) - dv * dv ) * face * smoothstep( 70.0, 25.0, along ) / ( 1.0 + along * 0.05 );
      if ( g < 0.004 ) continue;
      // Only a lamp that can be seen has a streak: look for it in last frame's depth.
      vec4 lc = uPrevVP * vec4( A.x + A.z * B.x * sgn, 0.72, A.y + A.w * B.x * sgn, 1.0 );
      vec2 lu = lc.xy / max( lc.w, 0.1 ) * 0.5 + 0.5, le = smoothstep( vec2( -0.02 ), vec2( 0.06 ), lu ) * smoothstep( vec2( -0.02 ), vec2( 0.06 ), 1.0 - lu );
      g *= le.x * le.y * step( 0.1, lc.w ) * smoothstep( 1.2, 0.0, lc.w - B.x * 0.5 - 1.0 - textureLod( uPrev, lu, 0.0 ).a );
      sum += ( k == 0 ? vec3( 1.0, 0.84, 0.60 ) * 3.4 : vec3( 1.0, 0.05, 0.025 ) * 1.5 * min( B.w * B.z, 2.2 ) ) * g;
    }
  }
  return sum;
}
// The beams of the nearest vehicles on whatever lies in front of them (road, kerb, footpath, turf)
// and the glow of their tail lamps behind.
vec3 sbPools( vec3 P ) {
  vec3 hl = vec3( 0.0 );
  for ( int i = 0; i < 10; i ++ ) {
    vec4 B = uRfB[ i ];
    if ( B.z <= 0.0 ) break; // nearest first: the rest are off
    vec2 rel = P.xz - uRfA[ i ].xy, dr = uRfA[ i ].zw;
    float f = dot( rel, dr ) - B.x; if ( f > 45.0 || f < - 2.0 * B.x - 9.0 ) continue;
    float s = dot( rel, vec2( - dr.y, dr.x ) ), fp = max( f, 0.0 );
    float wd = 0.55 + fp * 0.27, q = min( max( abs( s ) - B.y * 0.55, 0.0 ) / wd, 5.0 );
    hl += vec3( 1.0, 0.87, 0.64 ) * B.z * smoothstep( 0.1, 3.0, fp ) * exp( - fp * 0.055 ) * smoothstep( 45.0, 30.0, fp ) * exp( - q * q * 1.7 ) * 0.36;
    float bk = - f - 2.0 * B.x;
    if ( bk > - 0.2 ) hl += vec3( 1.0, 0.05, 0.02 ) * B.z * smoothstep( - 0.2, 0.5, bk ) * exp( - max( bk, 0.0 ) * 0.75 ) * exp( - min( s * s, 40.0 ) * 0.45 ) * 0.42 * B.w;
  }
  return hl;
}
// Lamp heads live on a horizontal plane ~8.6 m up: intersect the reflected ray with it and
// look the city's lamps up in a top-down map. Several pitch-perturbed rays make the streak.
vec3 sbLampStreak( vec3 P, vec3 V, vec3 N, float rough ) {
  if ( uLamp < 0.01 ) return vec3( 0.0 );
  N = normalize( mix( N, vec3( 0.0, 1.0, 0.0 ), smoothstep( 3.0, 22.0, distance( P, cameraPosition ) ) * 0.9 ) );
  vec3 sum = vec3( 0.0 );
  vec3 side = normalize( vec3( V.x, 0.0, V.z ) + 1e-5 );
  // Six strips of the lamp plane, and three (each two strips long) of the shopfront plane.
  vec2 pq = vec2( 0.0 ), pq2 = vec2( 0.0 ), ac = vec2( - side.z, side.x ); bool has = false, has2 = false;
  for ( int i = 0; i < 7; i ++ ) {
    float k = float( i ) / 6.0 * 2.0 - 1.0; bool even = ( i & 1 ) == 0;
    vec3 r = reflect( V, normalize( N + side * k * rough * 1.1 ) );
    float t = ( 8.6 - P.y ) / max( r.y, 1e-4 );
    if ( r.y < 0.02 || t > 420.0 ) { has = false; has2 = false; continue; }
    vec2 q = P.xz + r.xz * t, wide = ac * ( 1.6 + t * 0.012 ) * sbRect.zw;
    float w = exp( - sbB.x * t );
    // Each step covers a strip of the plane: filter along it, so streaks stay smooth.
    if ( has ) sum += textureGrad( uLampPlane, ( ( q + pq ) * 0.5 - sbRect.xy ) * sbRect.zw, ( q - pq ) * sbRect.zw, wide ).rgb * 9.0 * w * ( 1.0 - abs( k - 0.1667 ) * 0.75 );
    pq = q; has = true;
    if ( even ) {
      vec2 q2 = P.xz + r.xz * ( 3.6 - P.y ) / r.y;
      if ( has2 ) sum += vec3( 1.6, 1.152, 0.672 ) * textureGrad( uLampPlane, ( ( q2 + pq2 ) * 0.5 - sbRect.xy ) * sbRect.zw, ( q2 - pq2 ) * sbRect.zw, wide ).a * w * ( 1.0 - abs( k - 0.3333 ) * 0.75 );
      pq2 = q2; has2 = true;
    }
  }
  return ( sum / 6.0 + sbVehStreak( P, V, rough ) ) * uLamp;
}
`;

// Sea surface slope with no visible tiling, for whoever owns the sea material: eight directional
// swells of unrelated lengths, each fading out before it is finer than a pixel. d = distance.
export const SEA_GLSL = /* glsl */`
vec2 sbSeaSlope( vec2 p, float t, float d ) {
  vec2 s = vec2( 0.0 ); float a = 0.4, L = 37.0;
  vec2 q = p + 6.0 * sin( p.yx * vec2( 0.021, 0.0173 ) + t * 0.05 );
  for ( int i = 0; i < 8; i ++ ) {
    a += 2.39996; float k = 6.2832 / L; vec2 dir = vec2( cos( a ), sin( a ) );
    float amp = 0.085 * smoothstep( 1.0, 0.15, d * 0.004 / L );
    s += dir * cos( dot( dir, q ) * k + t * sqrt( 9.8 * k ) + float( i ) * 1.7 ) * amp;
    L *= 0.633;
  }
  return s;
}`;

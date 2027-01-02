// City materials: MeshStandardMaterial with procedural world-space shading injected.
import * as THREE from 'three';
import { noiseTex, ssr, REFLECT_GLSL } from '../render/shared.js';
import { LAYERS } from './textures.js';

const noise = { uNoise: { value: noiseTex } };

// Builds a patched standard material. Snippets see: vWp (world position), sbWn (geometric world
// normal), and write sbRough, sbMetal, sbEmis, sbN (world-space shading normal), diffuseColor.
function std(key, { vPars = '', vMain = '', pars = '', color, normal = '', end = '', uniforms = {}, defines = {}, ...params }) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, ...params });
  Object.assign(m.defines ??= {}, defines);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, noise, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWp; varying vec3 vGn;\n${vPars}`)
      .replace('#include <project_vertex>', `${vMain}
        #include <project_vertex>
        #ifdef USE_INSTANCING
          vWp = ( modelMatrix * instanceMatrix * vec4( transformed, 1.0 ) ).xyz; vGn = mat3( modelMatrix ) * mat3( instanceMatrix ) * objectNormal;
        #else
          vWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz; vGn = mat3( modelMatrix ) * objectNormal;
        #endif`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>\nuniform sampler2D uNoise; varying vec3 vWp; varying vec3 vGn;\n${pars}`)
      .replace('#include <map_fragment>', `float sbRough = roughness, sbMetal = metalness; vec3 sbEmis = vec3( 0.0 );
        vec3 sbWn = normalize( vGn ) * ( gl_FrontFacing ? 1.0 : -1.0 ); vec3 sbN = sbWn; vec3 sbV = normalize( vWp - cameraPosition ); float sbD = distance( vWp, cameraPosition );
        ${color}`)
      .replace('#include <color_fragment>', '')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( sbRough, 0.035, 1.0 );')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = sbMetal;')
      .replace('#include <normal_fragment_maps>', `${normal}\n normal = normalize( ( viewMatrix * vec4( sbN, 0.0 ) ).xyz );`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += sbEmis;')
      .replace('#include <opaque_fragment>', `${end}\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => key;
  return m;
}

const WET_END = /* glsl */`
  if ( uRain > 0.62 && sbWn.y > 0.5 ) { // drops bouncing off the ground stand over it as a skirt of spray, driven along by the gusts
    float bn = texture2D( uNoise, vWp.xz * 0.043 - uTime * vec2( 0.42, 0.18 ) ).g, bv = clamp( 1.0 + sbV.y, 0.0, 1.0 );
    outgoingLight += uSevere * smoothstep( 0.38, 0.72, bn ) * bv * bv * bv * smoothstep( 4.0, 22.0, sbD ) * ( fogColor * 0.42 + sbPools( vWp ) * 0.06 );
  }
  outgoingLight += sbPools( vWp ) * ( diffuseColor.rgb + 0.012 + 0.02 * uWet ) * mix( 0.25, 1.0, uLamp );
  if ( sbWetMask > 0.01 ) {
    float ndv = clamp( dot( - sbV, sbN ), 0.0, 1.0 );
    float F = ( 0.025 + 0.975 * pow( 1.0 - ndv, 5.0 ) ) * sbWetMask;
    float g = sbIGN( gl_FragCoord.xy + 3.0 ) * 2.0 - 1.0;
    vec3 Nr = normalize( sbN + normalize( vec3( sbV.x, 0.0, sbV.z ) + 1e-5 ) * g * sbRough * 0.20 );
    vec3 R = reflect( sbV, Nr ); R.y = max( R.y, 0.015 );
    vec4 hit = sbTrace( vWp + vec3( 0.0, 0.04, 0.0 ), R, sbRough );
    vec3 st = sbLampStreak( vWp, sbV, normalize( sbN + vec3( 0.0, 1.2, 0.0 ) ), sbRough * 0.55 + 0.09 );
    vec3 sp = reflectedLight.indirectSpecular;
    outgoingLight += mix( st * F, hit.rgb * F * 1.15 - sp * 0.9, hit.a );
  }
`;
const SSR_DEF = { SSR_STEPS: 18 };

// ---------- road ----------
// aRa = lateral offset, distance past end A, distance to end B, half width
// aRb = lanes, median, signal at A, signal at B (0/1; 2 = no markings at all)
export function roadMaterial() {
  return std('sb-road', {
    uniforms: ssr, defines: SSR_DEF,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    vPars: 'attribute vec4 aRa, aRb; varying vec4 vRa, vRb;', vMain: 'vRa = aRa; vRb = aRb;',
    pars: /* glsl */`
      varying vec4 vRa, vRb;
      ${REFLECT_GLSL}
      float sbLine( float x, float w, float fw ) { return smoothstep( w * 0.5 + fw, w * 0.5 - fw * 0.5, abs( x ) ); }
      float sbWetMask;`,
    color: /* glsl */`
      vec2 p = vWp.xz;
      vec4 n0 = texture2D( uNoise, p * 0.011 ), n1 = texture2D( uNoise, p * 0.083 + 0.31 ), n2 = texture2D( uNoise, p * 0.71 );
      float base = 0.066 + ( n0.r - 0.5 ) * 0.040 + ( n1.g - 0.5 ) * 0.030;
      float det = smoothstep( 60.0, 8.0, sbD );
      base *= 1.0 + ( n2.a - 0.5 ) * 0.9 * det + ( n2.g - 0.5 ) * 0.35;
      vec3 col = vec3( base ) * vec3( 1.0, 0.985, 0.95 );
      // Utility cuts and tar patches, laid square to the road rather than to the map.
      vec2 rp = vRb.z < 1.5 && vRa.y > -50.0 ? vRa.xy : p;
      vec2 pg = rp / vec2( 2.9, 7.3 ), pc = floor( pg ), pf = fract( pg ); float ph = fract( sin( dot( pc, vec2( 12.9898, 78.233 ) ) + vRa.w ) * 43758.5453 );
      vec2 pe = smoothstep( vec2( 0.0 ), vec2( 0.03, 0.012 ), pf - vec2( 0.10, 0.12 ) ) * smoothstep( vec2( 0.0 ), vec2( 0.03, 0.012 ), vec2( 0.40 + ph * 0.45, 0.25 + ph * 0.6 ) - pf );
      float patchM = step( 0.88, ph ) * pe.x * pe.y;
      col = mix( col, vec3( 0.043 ) * ( 0.8 + 0.4 * n2.g ), patchM * 0.55 * ( 1.0 - 0.6 * uWet ) );
      // Hairline crazing: cells a hand wide, in worn spots only, gone within ten metres.
      float crackD = smoothstep( 9.0, 2.5, sbD );
      if ( crackD > 0.0 ) {
        float cr = smoothstep( 0.075, 0.0, texture2D( uNoise, p * 0.43 + n1.rg * 0.03 ).b ) * smoothstep( 0.54, 0.70, n1.r * 0.6 + n0.g * 0.45 );
        col *= 1.0 - cr * 0.45 * crackD;
      }
      // Oil drips where traffic waits.
      col *= 1.0 - 0.35 * smoothstep( 0.72, 0.90, texture2D( uNoise, p * 0.137 + 0.4 ).g ) * smoothstep( 0.35, 0.7, n0.r );
      sbRough = 0.93 - n1.r * 0.12;
      // Lane geometry.
      float lat = vRa.x, al = abs( lat ), hw = vRa.w, fw = max( fwidth( lat ), 0.004 ), fs = max( fwidth( vRa.y ), 0.004 );
      float sA = vRa.y, sB = vRa.z, on = step( 0.0, sA ) * step( 0.0, sB ) * step( vRb.z, 1.5 );
      float inner = vRb.y * 0.5, laneP = ( al - inner ) / 3.3;
      // Tyre polish and oil down each lane.
      float lx = fract( laneP ) - 0.5;
      col *= 1.0 + on * ( 0.18 * exp( - pow( ( abs( lx ) - 0.24 ) * 9.0, 2.0 ) ) - 0.22 * exp( - lx * lx * 90.0 ) * n0.g );
      float paint = 0.0;
      float endOff = 6.6;
      float body = step( vRb.z > 0.6 ? endOff : 2.2, sA ) * step( vRb.w > 0.6 ? endOff : 2.2, sB );
      for ( int i = 1; i < 4; i ++ ) {
        if ( float( i ) >= vRb.x ) break;
        paint = max( paint, sbLine( al - inner - float( i ) * 3.3, 0.15, fw ) * step( fract( sA / 6.0 ), 0.5 ) * body );
      }
      paint = max( paint, sbLine( al - hw + 0.28, 0.11, fw ) * body );
      // White throughout, as Indian roads are marked: solid beside a median or between two-lane
      // halves, broken down the middle of a two-way street.
      if ( vRb.y > 0.0 ) paint = max( paint, sbLine( al - inner - 0.16, 0.13, fw ) * body );
      else if ( vRb.x > 1.5 ) paint = max( paint, sbLine( al, 0.16, fw ) * body );
      else paint = max( paint, sbLine( al, 0.13, fw ) * step( fract( sA / 5.0 ), 0.55 ) * body );
      // Stop lines and zebras at signals. Left-hand traffic: arriving lanes are on the left.
      float zeb = step( 0.32, fract( ( lat + 0.2 ) / 1.05 ) );
      float zfw = 1.0 - smoothstep( 0.25, 0.9, fw );
      zeb = mix( 0.66, zeb, zfw );
      float nearHw = step( al, hw - 0.35 );
      // 1 = signal (zebra, solid stop line), 0.7 = roundabout (zebra, broken line), 0.5 = give way.
      float dash = step( 0.4, fract( lat ) );
      if ( vRb.z > 0.6 ) paint = max( paint, zeb * nearHw * step( 1.0, sA ) * step( sA, 4.2 ) );
      if ( vRb.z > 0.4 ) paint = max( paint, sbLine( sA - ( vRb.z > 0.6 ? 5.6 : 1.3 ), vRb.z > 0.9 ? 0.45 : 0.28, fs ) * step( 0.0, lat ) * nearHw * ( vRb.z > 0.9 ? 1.0 : dash ) );
      if ( vRb.w > 0.6 ) paint = max( paint, zeb * nearHw * step( 1.0, sB ) * step( sB, 4.2 ) );
      if ( vRb.w > 0.4 ) paint = max( paint, sbLine( sB - ( vRb.w > 0.6 ? 5.6 : 1.3 ), vRb.w > 0.9 ? 0.45 : 0.28, fs ) * step( lat, 0.0 ) * nearHw * ( vRb.w > 0.9 ? 1.0 : dash ) );
      // Straight arrows in each arriving lane, and a yellow box across the middle of a signal junction.
      {
        float u = lx * 3.3, va = sA - 9.0, vb = sB - 9.0;
        float ar = max( step( abs( u ), 0.09 ) * step( 1.2, va ) * step( va, 4.2 ), step( 0.0, va ) * step( abs( u ), min( va, 1.4 ) * 0.36 ) * step( va, 1.4 ) ) * step( 0.9, vRb.z ) * step( 0.0, lat );
        float br = max( step( abs( u ), 0.09 ) * step( 1.2, vb ) * step( vb, 4.2 ), step( 0.0, vb ) * step( abs( u ), min( vb, 1.4 ) * 0.36 ) * step( vb, 1.4 ) ) * step( 0.9, vRb.w ) * step( lat, 0.0 );
        paint = max( paint, max( ar, br ) * nearHw * step( 0.0, laneP ) * zfw );
      }
      float ybox = 0.0;
      if ( vRb.z > 1.5 && vRb.x > 2.5 ) {
        vec2 q = vRa.xy; float hb = min( vRa.w * 0.62, 11.0 ), e = max( abs( q.x ), abs( q.y ) ), f2 = max( length( fwidth( q ) ), 0.004 );
        float di = min( abs( fract( ( q.x + q.y ) / 2.9 ) - 0.5 ), abs( fract( ( q.x - q.y ) / 2.9 ) - 0.5 ) ) * 2.05;
        ybox = max( sbLine( e - hb, 0.2, f2 ), ( 1.0 - smoothstep( 0.075, 0.075 + f2, di ) ) * step( e, hb ) ) * ( 1.0 - smoothstep( 60.0, 130.0, sbD ) );
      }
      float wear = smoothstep( 0.18, 0.62, n1.g * 0.6 + n2.g * 0.5 ) * 0.9;
      col = mix( col, vec3( 0.60, 0.59, 0.56 ), paint * on * wear ); col = mix( col, vec3( 0.62, 0.42, 0.05 ), ybox * wear * 0.9 );
      sbRough = mix( sbRough, 0.65, paint * on );
      // Grit collects at the kerb.
      float gut = on * smoothstep( 1.1, 0.0, hw - al );
      col = mix( col, vec3( 0.085, 0.074, 0.058 ), gut * 0.55 );
      // Potholes (ground.js lays a fan over each): a crumbled lip, then a pit down to the stones.
      float pit = 0.0, lip = 0.0, deep = vRb.z > 5.0 ? smoothstep( 0.0, 0.07, vWp.y ) : 0.0; vec2 pn = vec2( 0.0 );
      if ( vRb.z > 3.5 && vRb.z < 5.0 ) {
        float r0 = length( vRa.xy ) / vRa.w, q = r0 * 2.0 + ( n1.g - 0.5 ) * 0.5 + ( texture2D( uNoise, p * 0.34 ).g - 0.5 ) * 0.7;
        float rim = smoothstep( 1.0, 0.84, r0 ); pit = smoothstep( 1.04, 0.90, q ) * rim; lip = smoothstep( 1.75, 1.05, q ) * rim;
        col = mix( col, vec3( 0.150, 0.130, 0.102 ) * ( 0.40 + 1.2 * n2.a ), lip * 0.85 ); col = mix( col, vec3( 0.20, 0.185, 0.16 ), step( 0.80, texture2D( uNoise, p * 2.3 ).a ) * smoothstep( 1.95, 1.2, q ) * rim * 0.7 * det ); // loose stones
        col = mix( col, vec3( 0.050, 0.039, 0.028 ) * ( 0.25 + 1.3 * n2.g ), pit ); col *= 1.0 - 0.75 * smoothstep( 0.62, 0.90, q ) * pit;
        pn = - vRa.xy / max( length( vRa.xy ), 0.01 ) * smoothstep( 0.60, 0.86, q ) * smoothstep( 1.06, 0.94, q ) * 1.1 * rim;
      }
      // Water.
      float pud = smoothstep( 0.50, 0.70, n0.r * 0.75 + n1.r * 0.32 + gut * 0.18 );
      pud = clamp( pud * uWet * 1.35, 0.0, 1.0 );
      float run = 0.0;
      if ( uRain > 0.62 ) { run = on * uSevere * smoothstep( 1.5, 0.5, hw - al ) * smoothstep( 0.30, 0.52, texture2D( uNoise, vec2( lat * 0.9, sA * 0.13 - uTime * 0.55 ) ).g + 0.1 ); pud = max( pud, run ); } // running down the gutter
      pud = max( pud, max( pit * smoothstep( 0.3, 0.9, uWet ), deep ) );
      col *= mix( 1.0, 0.30, uWet * ( 0.78 + 0.22 * pud ) );
      sbRough = mix( sbRough, 0.24 - n1.r * 0.09, uWet ); sbRough = mix( sbRough, 0.05, pud );
      col = mix( col, vec3( 0.088, 0.066, 0.042 ), run * 0.5 ); col = mix( col, vec3( 0.135, 0.100, 0.060 ), pit * uWet * 0.9 ); col = mix( col, vec3( 0.075, 0.064, 0.048 ) * ( 0.5 + n2.a ), ( lip - pit ) * uWet * 0.7 );
      if ( deep > 0.0 ) { // standing floodwater: brown, opaque, with scum and litter drifting on it
        vec2 fl = p + uTime * vec2( 0.045, 0.02 ); float sc = smoothstep( 0.60, 0.74, texture2D( uNoise, fl * 0.061 ).g * 0.7 + texture2D( uNoise, fl * 0.31 ).g * 0.3 ), li = smoothstep( 0.885, 0.90, texture2D( uNoise, fl * 0.83 ).r ) * smoothstep( 40.0, 10.0, sbD );
        col = mix( col, mix( vec3( 0.112, 0.083, 0.050 ) * ( 0.82 + 0.36 * n0.g ), vec3( 0.170, 0.148, 0.112 ), sc * 0.45 ), deep ); col = mix( col, mix( vec3( 0.34, 0.33, 0.30 ), vec3( 0.05, 0.07, 0.02 ), step( 0.5, n1.a ) ), li * deep * 0.8 );
        sbRough = mix( sbRough, 0.09 + 0.10 * uRain + 0.25 * sc, deep );
      }
      sbWetMask = max( uWet * mix( 0.82, 1.0, pud ) * ( 1.0 - 0.35 * pit - 0.55 * max( lip - pit, 0.0 ) ), deep ); // muddy water and grit shine less
      diffuseColor.rgb = col;
      float bump = mix( 0.10, 0.012, max( uWet, deep ) ) * det;
      vec2 e = vec2( 0.035, 0.0 );
      vec2 gr = vec2( texture2D( uNoise, ( p + e.xy ) * 0.71 ).g - n2.g, texture2D( uNoise, ( p + e.yx ) * 0.71 ).g - n2.g );
      // Raindrop ripples in standing water.
      if ( uRain > 0.02 ) {
        for ( int k = 0; k < 2; k ++ ) {
          vec2 q = p * ( 1.6 + float( k ) * 0.7 ) + float( k ) * 3.7, c = floor( q ), f = fract( q ) - 0.5;
          float r = fract( sin( dot( c, vec2( 41.3, 289.1 ) ) ) * 4758.54 ), t = fract( uTime * 1.4 + r ), d = length( f );
          gr += f / ( d + 0.02 ) * sin( ( d - t * 0.5 ) * 46.0 ) * smoothstep( 0.07, 0.0, abs( d - t * 0.5 ) ) * ( 1.0 - t ) * 0.09 * pud * uRain * smoothstep( 20.0, 3.0, sbD ) / max( bump * 9.0, 0.12 );
        }
      }
      sbN = normalize( vec3( - gr.x * bump * 2.6 + pn.x * ( 1.0 - pud ), 1.0, - gr.y * bump * 2.6 + pn.y * ( 1.0 - pud ) ) );`,
    end: /* glsl */`
      ${WET_END}`,
  });
}

// ---------- footpaths and kerbs. aKerb = distance from kerb edge, station along the road ----------
export function footpathMaterial() {
  return std('sb-foot', {
    uniforms: ssr, defines: SSR_DEF,
    vPars: 'attribute vec2 aKerb; varying vec2 vKb;', vMain: 'vKb = aKerb;',
    pars: `varying vec2 vKb; ${REFLECT_GLSL} float sbWetMask;`,
    color: /* glsl */`
      vec2 p = vWp.xz;
      vec4 n0 = texture2D( uNoise, p * 0.017 ), n1 = texture2D( uNoise, p * 0.19 );
      // Interlocking paviours, slightly mismatched where they were relaid.
      vec2 q = p / vec2( 0.42, 0.21 ); q.x += 0.5 * mod( floor( q.y ), 2.0 );
      vec2 c = floor( q ), f = fract( q ); float r = fract( sin( dot( c, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
      float fwq = max( fwidth( q.y ), fwidth( q.x ) ), det = 1.0 - smoothstep( 0.10, 0.45, fwq );
      float joint = 1.0 - smoothstep( 0.0, 0.10, min( min( f.x, 1.0 - f.x ) * 2.0, min( f.y, 1.0 - f.y ) ) );
      vec3 grey = vec3( 0.235, 0.225, 0.205 ), red = vec3( 0.245, 0.115, 0.080 );
      // A red course runs along the kerb; the field is grey, with lengths relaid in other batches.
      vec4 n3 = texture2D( uNoise, vec2( p.x * 0.8 - p.y * 0.6, p.x * 0.6 + p.y * 0.8 ) * 0.0063 );
      vec3 col = mix( grey, mix( vec3( 0.215, 0.180, 0.140 ), red, 0.35 ), smoothstep( 0.50, 0.56, n3.r ) * 0.6 );
      col = mix( col, red, step( 0.34, vKb.x ) * step( vKb.x, 0.95 ) );
      col *= 0.80 + 0.35 * n0.r + ( r - 0.5 ) * 0.24 * det;
      col *= 1.0 - joint * 0.55 * det;
      // Paan stains, damp, dust.
      col = mix( col, vec3( 0.12, 0.035, 0.022 ), smoothstep( 0.80, 0.93, n1.r ) * 0.35 );
      col *= 1.0 - 0.35 * smoothstep( 0.55, 0.8, n0.g );
      // Years of digging: trenches filled with cement or tar, sunken stones, grime, spit and oil.
      vec2 pg = vec2( vKb.y / 7.3, vKb.x / 1.7 ), pi = floor( pg ), pq = fract( pg ); float ph = fract( sin( dot( pi, vec2( 41.7, 263.3 ) ) ) * 9137.3 ), pe = 0.10 + 0.30 * fract( ph * 7.13 );
      float patchy = step( 0.70, ph ) * step( pe, pq.x + ( n1.g - 0.5 ) * 0.12 ) * step( pq.x + ( n1.r - 0.5 ) * 0.10, pe + 0.25 + 0.3 * fract( ph * 3.7 ) ) * step( 0.95, vKb.x );
      col = mix( col, ( fract( ph * 13.0 ) > 0.45 ? vec3( 0.285, 0.270, 0.240 ) : vec3( 0.070, 0.067, 0.063 ) ) * ( 0.66 + 0.7 * n1.g ), patchy * 0.9 ); joint *= 1.0 - patchy;
      col *= 1.0 - 0.72 * step( 0.985, r ) * det * ( 1.0 - patchy );
      col = mix( col, vec3( 0.105, 0.088, 0.066 ), smoothstep( 0.50, 0.74, n1.g * 0.55 + n3.g * 0.5 ) * 0.55 );
      col *= 1.0 - 0.45 * smoothstep( 0.62, 0.70, texture2D( uNoise, p * 0.47 + 0.31 ).r ) * smoothstep( 60.0, 15.0, sbD );
      sbRough = 0.86;
      // Kerb stones, painted in black and yellow blocks.
      float kerb = step( vKb.x, 0.24 );
      if ( kerb > 0.5 ) {
        float s = vKb.y / 1.0, fs = fwidth( s ), alt = mix( 0.5, step( 0.5, fract( s * 0.5 ) ), 1.0 - smoothstep( 0.3, 1.0, fs ) );
        col = mix( vec3( 0.032 ), vec3( 0.55, 0.40, 0.07 ), alt ) * ( 0.72 + 0.4 * n1.r );
        col = mix( col, vec3( 0.20, 0.19, 0.17 ), smoothstep( 0.42, 0.72, n1.g ) * 0.75 );
        col *= 1.0 - 0.5 * ( 1.0 - smoothstep( 0.0, 0.03, min( fract( s ), 1.0 - fract( s ) ) ) ) * ( 1.0 - smoothstep( 0.1, 0.4, fs ) );
        sbRough = 0.7;
      }
      float pud = smoothstep( 0.55, 0.72, n0.r * 0.8 + n1.r * 0.25 ) * uWet;
      col *= mix( 1.0, 0.42, uWet );
      sbRough = mix( sbRough, 0.36, uWet ); sbRough = mix( sbRough, 0.08, pud );
      sbWetMask = step( 0.5, sbWn.y ) * uWet * mix( 0.38, 0.95, pud );
      diffuseColor.rgb = col;
      if ( sbWn.y > 0.5 ) {
        vec2 g = vec2( f.x < 0.5 ? -1.0 : 1.0, f.y < 0.5 ? -1.0 : 1.0 ) * joint * 0.22 * det * ( 1.0 - kerb ) + ( n1.rg - 0.5 ) * 0.05 * ( 1.0 - pud ) * smoothstep( 40.0, 10.0, sbD );
        sbN = normalize( vec3( g.x, 1.0, g.y ) );
      }`,
    end: WET_END,
  });
}

// ---------- everything else underfoot, chosen by a top-down splat map ----------
export function groundMaterial(splat, rect) {
  return std('sb-ground', {
    uniforms: { ...ssr, uSplat: { value: splat }, uSplatRect: { value: rect } }, defines: SSR_DEF,
    pars: `uniform sampler2D uSplat; uniform vec4 uSplatRect; ${REFLECT_GLSL} float sbWetMask;`,
    color: /* glsl */`
      vec2 p = vWp.xz;
      vec4 n0 = texture2D( uNoise, p * 0.009 ), n1 = texture2D( uNoise, p * 0.07 + 0.2 ), n2 = texture2D( uNoise, p * 0.62 );
      vec2 suv = ( p - uSplatRect.xy ) * uSplatRect.zw;
      vec4 S = texture2D( uSplat, suv + ( n1.rg - 0.5 ) * 0.0010 );
      float det = smoothstep( 90.0, 12.0, sbD );
      // The same noise turned and rescaled twice: no period survives the product.
      vec2 q1 = mat2( 0.788, 0.616, -0.616, 0.788 ) * p, q2 = mat2( 0.391, -0.920, 0.920, 0.391 ) * p;
      vec4 m0 = texture2D( uNoise, q1 * 0.0037 + 0.13 ), m1 = texture2D( uNoise, q2 * 0.0291 + 0.57 );
      float yard = smoothstep( 0.3, 0.7, min( S.g, S.b ) ); S.g *= 1.0 - yard; S.b *= 1.0 - yard;
      // Compounds and forecourts: concrete bays, old tarmac and swept earth run into each other.
      vec2 sl = p / 3.0, sc = floor( sl ), sf = fract( sl ); float sj = ( 1.0 - smoothstep( 0.0, 0.010, min( min( sf.x, 1.0 - sf.x ), min( sf.y, 1.0 - sf.y ) ) ) ) * smoothstep( 40.0, 8.0, sbD ), sr = fract( sin( dot( sc, vec2( 12.99, 78.23 ) ) ) * 43758.5 );
      vec3 conc = vec3( 0.172, 0.158, 0.135 ) * ( 0.72 + n0.r * 0.4 + ( n1.g - 0.5 ) * 0.3 + ( sr - 0.5 ) * 0.16 ) * ( 1.0 - sj * 0.35 );
      vec3 tarm = vec3( 0.078, 0.075, 0.070 ) * ( 0.75 + 0.35 * m1.r + 0.5 * ( n2.g - 0.5 ) + 0.5 * ( n2.a - 0.5 ) * det );
      vec3 dust = vec3( 0.200, 0.158, 0.112 ) * ( 0.75 + 0.3 * n1.r + 0.35 * ( n2.g - 0.5 ) );
      float tm = max( smoothstep( 0.47, 0.53, m0.r * 0.72 + m1.g * 0.28 + ( n2.g - 0.5 ) * 0.05 ), yard );
      // Open squares and forecourts: worn stone flags in staggered courses. Bare tar here read as a black slab beside the paviours.
      vec2 fq = p / vec2( 1.2, 0.8 ); fq.x += 0.5 * mod( floor( fq.y ), 2.0 ); vec2 fc = floor( fq ), ff = fract( fq ); float fr = fract( sin( dot( fc, vec2( 12.99, 78.23 ) ) ) * 43758.5 );
      float fj = ( 1.0 - smoothstep( 0.0, 0.022, min( min( ff.x, 1.0 - ff.x ), min( ff.y, 1.0 - ff.y ) ) ) ) * smoothstep( 45.0, 10.0, sbD );
      vec3 flag = mix( vec3( 0.200, 0.180, 0.150 ), vec3( 0.165, 0.160, 0.150 ), step( 0.55, fr ) ) * ( 0.76 + 0.34 * n0.r + ( n1.g - 0.5 ) * 0.22 + ( fr - 0.5 ) * 0.16 * det + ( n2.g - 0.5 ) * 0.22 * det ) * ( 1.0 - fj * 0.45 );
      vec3 col = mix( mix( conc, flag, tm ), tarm, yard ); // only the dock aprons are bare tar
      col = mix( col, dust, smoothstep( 0.60, 0.78, m1.r * 0.62 + n1.g * 0.40 ) * mix( 0.65, 0.3, yard ) );
      // Oil, betel and drain stains.
      col *= 1.0 - 0.38 * smoothstep( 0.66, 0.86, texture2D( uNoise, q1 * 0.113 ).g ) * mix( 0.7, 1.0, yard );
      sbRough = 0.92;
      // Plaza: polished basalt and sandstone slabs.
      vec2 pl = p / 1.5; vec2 pc = floor( pl ), pf = fract( pl ); float pr = fract( sin( dot( pc, vec2( 12.99, 78.23 ) ) ) * 43758.5 );
      float pj = ( 1.0 - smoothstep( 0.0, 0.016, min( min( pf.x, 1.0 - pf.x ), min( pf.y, 1.0 - pf.y ) ) ) ) * det;
      vec3 plaza = mix( vec3( 0.25, 0.225, 0.185 ), vec3( 0.145, 0.142, 0.140 ), step( 0.5, fract( ( pc.x + pc.y ) * 0.5 ) ) * 0.28 ) * ( 0.8 + 0.3 * n0.r + ( pr - 0.5 ) * 0.15 ) * ( 1.0 - pj * 0.5 );
      col = mix( col, plaza, S.b ); sbRough = mix( sbRough, 0.72, S.b );
      // Maidan: green in the wet season, worn to red earth where people play.
      float worn = smoothstep( 0.60, 0.80, m0.g * 0.40 + m1.r * 0.42 + n1.r * 0.22 );
      vec4 n3 = texture2D( uNoise, q2 * 2.3 ); float gdet = smoothstep( 40.0, 6.0, sbD );
      vec3 grass = mix( vec3( 0.040, 0.092, 0.016 ), vec3( 0.092, 0.132, 0.030 ), smoothstep( 0.25, 0.8, n1.g * 0.35 + m1.g * 0.35 + m0.r * 0.3 ) ) * ( 1.0 + ( ( n2.g - 0.5 ) * 0.26 + ( n3.a - 0.5 ) * 0.34 ) * gdet + ( texture2D( uNoise, q1 * 6.1 ).g - 0.5 ) * 0.8 * smoothstep( 16.0, 3.0, sbD ) + ( texture2D( uNoise, vec2( q1.x * 15.0, q1.y * 5.0 ) ).a - 0.5 ) * 0.9 * smoothstep( 9.0, 2.0, sbD ) );
      grass = mix( grass, vec3( 0.150, 0.138, 0.045 ), smoothstep( 0.45, 0.75, m0.g * 0.35 + m1.r * 0.6 ) * 0.4 ); // drier swathes
      grass = mix( grass, vec3( 0.205, 0.130, 0.076 ) * ( 0.8 + 0.35 * n2.r ), worn * 0.82 );
      // The mower's last passes, clover and coarse clumps, and earth showing where the outfield is thin.
      float mow = sin( ( p.x * 0.94 + p.y * 0.34 ) * 0.78 + ( m1.r - 0.5 ) * 1.2 ); grass *= 1.0 + 0.13 * smoothstep( -0.35, 0.35, mow ) * smoothstep( 0.35, 0.6, m0.r + 0.1 ) * ( 1.0 - worn );
      float clump = smoothstep( 0.56, 0.66, n2.r * 0.6 + n1.g * 0.4 ); grass *= mix( vec3( 1.0 ), vec3( 0.66, 0.80, 0.62 ), clump * 0.75 );
      float bare = smoothstep( 0.52, 0.74, n1.g * 0.40 + m1.g * 0.42 + n2.g * 0.18 ); grass = mix( grass, vec3( 0.190, 0.122, 0.072 ) * ( 0.7 + 0.6 * n2.g ), bare * 0.55 );
      float gm = smoothstep( 0.35, 0.65, S.r + ( n2.g - 0.5 ) * 0.35 );
      // The season: straw by May, thick and green in the rains.
      grass = mix( grass, ( sbSeason.x < 0.0 ? vec3( 0.200, 0.156, 0.074 ) : vec3( 0.036, 0.112, 0.016 ) ) * ( 0.75 + 0.5 * n2.g ), abs( sbSeason.x ) * 0.6 );
      col = mix( col, grass, gm ); sbRough = mix( sbRough, 0.97, gm );
      // Sand and beaten pitches.
      vec3 sand = vec3( 0.36, 0.275, 0.175 ) * ( 0.78 + 0.3 * n1.r + 0.24 * ( n2.a - 0.5 ) * det );
      float sm = smoothstep( 0.2, 0.8, S.g );
      float wetSand = smoothstep( 0.05, -0.9, vWp.y ); vec2 tn = vec2( 0.0 );
      if ( p.y < -735.0 && S.g > 0.1 ) { // Chowpatty: trodden hollows, wheel tracks, litter, and the wrack the last tide left
        float tread = 0.0, sdet = smoothstep( 42.0, 6.0, sbD ) * S.g;
        for ( int k = 0; k < 2; k ++ ) {
          vec2 fp = ( k == 0 ? q1 : q2 ) * ( 1.5 + 0.4 * float( k ) ), fi = floor( fp ), fu = fract( fp ) - 0.5; float h1 = fract( sin( dot( fi, vec2( 127.1, 311.7 ) ) ) * 43758.5 ), an = h1 * 6.283, ca = cos( an ), sa = sin( an );
          fu += vec2( h1 - 0.5, fract( h1 * 17.0 ) - 0.5 ) * 0.4; float dd = length( vec2( fu.x * ca - fu.y * sa, fu.x * sa + fu.y * ca ) * vec2( 1.0, 2.1 ) ), on = step( 0.25, h1 );
          tread = max( tread, smoothstep( 0.27, 0.12, dd ) * on ); tn += fu * smoothstep( 0.05, 0.0, abs( dd - 0.2 ) ) * on;
        }
        tn *= 2.2 * sdet;
        sand *= 0.90 + 0.24 * m1.r - 0.20 * smoothstep( 0.45, 0.75, m0.g * 0.5 + n1.g * 0.5 ); sand *= 1.0 - 0.20 * tread * sdet;
        float tw = dot( p, vec2( 0.79, 0.61 ) ) + 5.0 * sin( dot( p, vec2( -0.61, 0.79 ) ) * 0.045 ) + m1.g * 3.0, tf = abs( fract( tw / 23.0 ) * 23.0 - 11.5 );
        sand *= 1.0 - 0.30 * smoothstep( 0.16, 0.07, abs( tf - 0.75 ) ) * smoothstep( 110.0, 30.0, sbD );
        float bit = smoothstep( 0.87, 0.90, texture2D( uNoise, q1 * 1.37 ).r ) * smoothstep( 34.0, 8.0, sbD ); sand = mix( sand, mix( vec3( 0.46, 0.45, 0.42 ), vec3( 0.13, 0.09, 0.05 ), step( 0.5, n2.r ) ), bit * 0.8 );
        float tide = vWp.y + 0.28 + ( n1.r - 0.5 ) * 0.30; sand = mix( sand, vec3( 0.085, 0.068, 0.040 ), smoothstep( 0.07, 0.015, abs( tide ) ) * smoothstep( 0.35, 0.55, n2.g ) * 0.85 );
      } else { // elsewhere the foreshore under the walls is black rock and harbour mud, green where the tide reaches
        vec3 mud = mix( vec3( 0.128, 0.098, 0.066 ), vec3( 0.062, 0.052, 0.040 ), smoothstep( 0.42, 0.60, n2.g * 0.5 + n1.r * 0.5 ) ) * ( 0.7 + 0.6 * n2.a );
        mud = mix( mud, vec3( 0.040, 0.055, 0.020 ), smoothstep( -0.5, -1.2, vWp.y ) * smoothstep( 0.4, 0.6, n1.g ) * 0.7 ); sand = mix( sand, mud, smoothstep( 0.02, -0.08, vWp.y ) );
      }
      sand *= mix( 1.0, 0.42, wetSand );
      col = mix( col, sand, sm ); sbRough = mix( sbRough, mix( 0.98, 0.25, wetSand ), sm );
      // Track ballast.
      float peb = texture2D( uNoise, p * 1.9 ).a; float pb2 = texture2D( uNoise, q1 * 3.7 ).g; vec3 bal = mix( vec3( 0.050, 0.040, 0.032 ), vec3( 0.235, 0.205, 0.172 ), smoothstep( 0.32, 0.70, mix( 0.5, peb * 0.5 + pb2 * 0.5, max( det, 0.35 ) ) ) ) * ( 0.75 + 0.5 * n1.r );
      bal = mix( bal, vec3( 0.150, 0.088, 0.050 ), smoothstep( 0.45, 0.75, m1.g ) * 0.45 ); // rust and brake dust
      bal = mix( bal, vec3( 0.060, 0.105, 0.026 ) * ( 0.6 + 0.8 * n2.g ), smoothstep( 0.60, 0.72, m1.r * 0.6 + n1.g * 0.42 ) * 0.85 ); // weeds between the sidings
      col = mix( col, bal, 1.0 - S.a );
      float soft = max( max( gm, sm ), 1.0 - S.a );
      float pud = smoothstep( 0.56, 0.72, n0.r * 0.8 + n1.r * 0.28 ) * uWet * ( 1.0 - soft * 0.55 );
      col *= mix( 1.0, 0.55, uWet );
      sbRough = mix( sbRough, mix( 0.38, 0.8, soft ), uWet ); sbRough = mix( sbRough, 0.07, pud );
      sbWetMask = uWet * mix( 0.35 * ( 1.0 - soft ), 0.95, pud );
      diffuseColor.rgb = col;
      vec2 e = vec2( 0.04, 0.0 );
      vec2 gr = vec2( texture2D( uNoise, ( p + e.xy ) * 0.62 ).g - n2.g, texture2D( uNoise, ( p + e.yx ) * 0.62 ).g - n2.g ) * mix( mix( 0.6, 2.6, 1.0 - S.a ) * det, 0.35 * gdet, gm ) * ( 1.0 - pud );
      sbEmis += col * gm * uNight * vec3( 0.030, 0.036, 0.048 ); // a lawn under a city sky is never black
      sbN = normalize( sbWn + vec3( tn.x - gr.x, 0.0, tn.y - gr.y ) );`,
    end: WET_END,
  });
}

// ---------- the sea ----------
export function seaMaterial(coast, rect) {
  return std('sb-sea', {
    uniforms: { ...ssr, uCoast: { value: coast }, uCoastRect: { value: rect } }, defines: SSR_DEF,
    pars: `uniform sampler2D uCoast; uniform vec4 uCoastRect; ${REFLECT_GLSL}
      float sbLost, sbHgt;
      // One wind sea from 74 m swell down to hand-wide ripples: sharp crests, flat troughs, each wave
      // dragged along by the longer ones under it, so no two crests match. A wave fades out before
      // it is finer than a pixel and its slope goes into sbLost, which widens the reflection.
      // fw = metres a pixel covers. sbHgt = height of the swell, about -1..1.
      vec2 sbSea( vec2 p, vec2 bend, float t, float fw, float gust ) {
        vec2 p0 = p; p += bend;
        vec2 s = vec2( 0.0 ); float L = 74.0; sbLost = 0.0; sbHgt = 0.0;
        float grp = 0.55 + 0.9 * clamp( bend.x / 24.0 + 0.5, 0.0, 1.0 ); // swell comes in sets
        for ( int i = 0; i < 12; i ++ ) {
          if ( i == 4 ) p = p0 + ( p - p0 - bend ) * 0.5 + bend * 0.12;
          float fi = float( i ), an = 0.62 + ( i < 3 ? 0.34 : 1.35 ) * sin( fi * 2.39996 + 0.9 ), k = 6.2832 / L;
          float st = i < 3 ? 0.072 : i < 7 ? 0.105 : 0.120 * gust, keep = 1.0 - smoothstep( 0.16, 0.55, fw / L );
          sbLost += st * st * ( 1.0 - keep * keep );
          if ( keep > 0.0 ) {
            vec2 dir = vec2( cos( an ), sin( an ) ); float x = dot( dir, p ) * k + t * sqrt( 9.8 * k ) + fi * 1.7, w = exp( sin( x ) - 1.0 ), d = w * cos( x );
            s += dir * d * st * ( i < 4 ? grp : 1.0 ) * 1.9 * keep; p += dir * d * L * 0.022;
            if ( i < 4 ) sbHgt += ( w - 0.47 ) * keep * ( i < 2 ? 0.6 : 0.35 );
          }
          L *= 0.633;
        }
        return s;
      }`,
    color: /* glsl */`
      vec2 p = vWp.xz, dpx = dFdx( p ), dpy = dFdy( p );
      vec2 coastRG = texture2D( uCoast, ( p - uCoastRect.xy ) * uCoastRect.zw ).rg;
      if ( coastRG.g > 0.75 ) discard; // well inland: nothing of the sea shows in the rail cutting
      vec2 cr = abs( ( p - uCoastRect.xy ) * uCoastRect.zw - 0.5 );
      float shore = mix( coastRG.r * 60.0, 60.0, smoothstep( 0.44, 0.50, max( cr.x, cr.y ) ) ); // metres from land; open sea beyond the raster
      float far = smoothstep( 40.0, 900.0, sbD );
      // Cat's paws: patches of ruffled and smooth water some hundred metres across.
      vec2 g1 = mat2( 0.788, 0.616, -0.616, 0.788 ) * p, g2 = mat2( 0.391, -0.920, 0.920, 0.391 ) * p;
      float gust = texture2D( uNoise, g1 * vec2( 0.0011, 0.0026 ) + uTime * 0.0006 ).r * 0.6 + texture2D( uNoise, g2 * 0.0061 - uTime * 0.0011 ).r * 0.4;
      gust = smoothstep( 0.30, 0.66, gust );
      // The swell bends round noise, so its crests are neither straight nor evenly spaced.
      vec2 bend = ( texture2D( uNoise, p * 0.0047 + uTime * 0.0004 ).rg - 0.5 ) * 30.0;
      float lx = length( dpx ), ly = length( dpy ), fw = sqrt( min( lx, ly ) * max( lx, ly ) );
      vec2 w = sbSea( p, bend, uTime, fw, 0.45 + 0.8 * gust + uRain * 0.4 + max( sbSeason.y, uSevere ) * 0.5 ) * mix( 0.55, 1.0, smoothstep( 0.0, 30.0, shore ) ) * ( 1.0 + uRain * 0.35 + max( sbSeason.y, uSevere * 1.3 ) * 0.55 );
      sbN = normalize( vec3( w.x, 1.0, w.y ) );
      vec3 deep = vec3( 0.010, 0.027, 0.031 ), shallow = vec3( 0.052, 0.072, 0.058 );
      deep = mix( deep, vec3( 0.034, 0.038, 0.032 ), sbSeason.y * 0.6 ); // the monsoon stirs up the silt
      vec3 col = mix( shallow, deep, smoothstep( 0.0, 48.0, shore + ( gust - 0.5 ) * 16.0 ) );
      col *= 0.92 + 0.20 * gust + sbHgt * 0.42; // light comes through the crests, troughs are dark
      // Foam: lace left by breaking wavelets at the wall, the rocks and the jetties, thinning out seaward,
      // and here and there a crest that breaks in open water.
      vec2 fp = p; vec4 f1 = texture2D( uNoise, fp * 0.063 + uTime * 0.007 ), f2 = texture2D( uNoise, g2 * 0.21 - uTime * 0.013 );
      float reach = 2.0 + 9.0 * f1.r * f1.r + 1.6 * sin( uTime * 0.8 + f1.g * 9.0 + p.y * 0.05 ) + max( sbSeason.y, uSevere * 1.3 ) * ( 5.0 + 12.0 * f1.r * f1.r ), lace = smoothstep( 0.42, 0.06, f2.b * ( 0.55 + 0.9 * f1.g ) );
      float foam = smoothstep( reach, reach * 0.15, shore ) * mix( lace, 1.0, 0.5 * smoothstep( 2.4, 0.2, shore ) ) * ( 0.35 + 0.65 * f2.g );
      foam += smoothstep( 0.42, 0.75, sbHgt * ( 0.35 + 0.9 * gust ) ) * lace * f1.g * ( 0.25 + uRain + 0.9 * max( sbSeason.y, uSevere * 1.3 ) ) * ( 1.0 - smoothstep( 0.12, 0.6, fw ) );
      foam = clamp( foam, 0.0, 0.9 );
      col = mix( col, vec3( 0.44, 0.48, 0.48 ), foam );
      diffuseColor.rgb = col;
      sbRough = clamp( 0.07 + sqrt( sbLost ) * 0.85, 0.07, 0.42 ) + foam * 0.5;`,
    end: /* glsl */`
      {
        // Mean Fresnel of a rough sea: waves too small to see still turn their faces to the eye, so
        // the far water never becomes a flat mirror and meets the sky softly.
        float ndv = clamp( dot( - sbV, sbN ), 0.0, 1.0 ), sg = sqrt( sbLost ) * 0.32;
        float F = ( 0.02 + 0.98 * pow( 1.0 - ndv, 5.0 * exp( - 2.69 * sg ) ) / ( 1.0 + 22.7 * pow( sg + 1e-4, 1.5 ) ) ) * ( 1.0 - foam );
        #ifdef USE_ENVMAP
          // The sky it mirrors, taken above the roof line that the shared map draws round the horizon.
          vec3 Rs = reflect( sbV, sbN ); Rs.y = abs( Rs.y ) * 0.85 + 0.20 + sg * 0.4;
          vec3 sky = textureLod( envMap, envMapRotation * normalize( Rs ), roughnessToMip( 0.12 + sbRough * 0.7 ) ).rgb * envMapIntensity;
          // Whatever stands beyond the bay - skyline, its lights, the glow of the sun - is mirrored from
          // last frame's picture with one look-up: at that range only the direction matters.
          if ( uSSR > 0.5 ) {
            vec3 Rf = reflect( sbV, normalize( vec3( w.x * 0.30, 1.0, w.y * 0.30 ) ) ); Rf.y = max( Rf.y, 0.004 );
            vec4 fc = uPrevVP * vec4( vWp + Rf * 900.0, 1.0 );
            if ( fc.w > 1.0 ) {
              vec2 fu = fc.xy / fc.w * 0.5 + 0.5, fe = smoothstep( vec2( 0.0 ), vec2( 0.10 ), fu ) * smoothstep( vec2( 0.0 ), vec2( 0.10 ), 1.0 - fu );
              vec4 fs = textureLod( uPrev, fu, 1.6 );
              sky = mix( sky, min( fs.rgb, vec3( 5.0 ) ), fe.x * fe.y * smoothstep( 140.0, 320.0, fs.a ) );
            }
          }
          sky *= clamp( 1.0 + sbHgt * 0.32, 0.7, 1.4 ); outgoingLight += sky * F * 0.92 - reflectedLight.indirectSpecular;
        #endif
        // Lamps: the look-up gives a smooth streak; only the wave faces that lean the right way carry
        // it, which breaks it into glints, and it dies away from the shore.
        if ( uLamp > 0.01 ) {
          vec2 vh = normalize( sbV.xz + 1e-5 ); float lean = dot( w, vh ), cross_ = dot( w, vec2( - vh.y, vh.x ) );
          float glint = smoothstep( 0.015, 0.11, abs( lean + 0.03 ) ) * smoothstep( 0.17, 0.03, abs( cross_ ) );
          glint = mix( glint * 1.7, 0.42, smoothstep( 0.6, 6.0, fw ) ) * ( 0.7 + 0.5 * f2.g );
          if ( glint > 0.03 ) outgoingLight += sbLampStreak( vWp, sbV, normalize( sbN + vec3( 0.0, 1.2, 0.0 ) ), 0.10 ) * F * glint * mix( 1.15, 0.45, smoothstep( 8.0, 60.0, shore ) );
        }
        if ( sbD < 170.0 ) {
          vec3 R = reflect( sbV, normalize( sbN + vec3( 0.0, 1.1, 0.0 ) ) ); R.y = max( R.y, 0.02 );
          vec4 hit = sbTrace( vWp + vec3( w.x, 0.1, w.y ), R, 0.12 );
          float k = hit.a * smoothstep( 170.0, 90.0, sbD ) * ( 0.62 + 0.38 * smoothstep( -0.10, 0.10, w.x + w.y ) );
          #ifdef USE_ENVMAP
          outgoingLight = mix( outgoingLight, outgoingLight + ( hit.rgb - sky * 0.92 ) * F, k );
          #endif
        }
        // The float target keeps six bits a channel: a grain of one step hides the edges of a slow gradient.
        outgoingLight *= 1.0 + ( fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) * 0.045;
      }`,
  });
}

// ---------- buildings and landmarks ----------
// uv = bays × floors. aData = layer, seed, lit chance (0-255), flood (colour 3 bits | level 5 bits)
export const shopOpen = { value: 1 }; // share of shops with their lights on: 1 in the evening, a few after midnight
// The window opening of each facade tile, in tile units: x0, y0, x1, y1, then the arch (spring, radius,
// centre offset; radius 0 = square head) and how many metres the glass sits behind the wall face.
const OPENINGS = {
  deco: [0.12, 0.30, 0.88, 0.78, 0, 0, 0, 0.34], decobalcony: [0.16, 0.02, 0.84, 0.80, 0, 0, 0, 0.30], shutter: [0.34, 0.20, 0.66, 0.78, 0, 0, 0, 0.26], sash: [0.29, 0.20, 0.71, 0.80, 0, 0, 0, 0.42],
  archwin: [0.27, 0.16, 0.73, 0.83, 0.60, 0.23, 0, 0.38], gothic: [0.19, 0.12, 0.81, 1, 0.56, 0.558, 0.248, 0.40], verandah: [0.14, 0.25, 0.86, 1, 0.52, 0.612, 0.252, 1.1],
  ribbon: [0.008, 0.36, 0.992, 0.80, 0, 0, 0, 0.36], grid: [0.11, 0.13, 0.89, 0.89, 0, 0, 0, 0.55], office: [0.14, 0.32, 0.86, 0.80, 0, 0, 0, 0.32], modern: [0.10, 0.26, 0.62, 0.80, 0, 0, 0, 0.30],
  chawl: [0.05, 0.31, 0.95, 0.86, 0, 0, 0, 0.9], grille: [0.20, 0.28, 0.80, 0.78, 0, 0, 0, 0.24],
};
const f3 = (v) => v.toFixed(3);
const openingGlsl = Object.entries(OPENINGS).map(([k, o]) => `if ( layer == ${LAYERS[k]}.0 ) { oR = vec4( ${o.slice(0, 4).map(f3)} ); oA = vec3( ${o.slice(4, 7).map(f3)} ); oD = ${f3(o[7])}; }`).join('\n      else ');
export function cityMaterial(facA, facB) {
  return std('sb-city', {
    uniforms: { uFacA: { value: facA }, uFacB: { value: facB }, uShopOpen: shopOpen }, vertexColors: true, defines: { L_PANEL: `${LAYERS.panel}.0`, L_CLOCK: `${LAYERS.clock}.0`, L_SHOP: `${LAYERS.shop}.0`, L_ASHLAR: `${LAYERS.ashlar}.0`, L_RUSTIC: `${LAYERS.rustic}.0`, L_BANDED: `${LAYERS.banded}.0`, L_BRICK: `${LAYERS.brick}.0`, L_ROOF: `${LAYERS.roof}.0` },
    vPars: `attribute vec2 uv2f; attribute vec4 aData; varying vec2 vFu; varying vec4 vDt; uniform float uShopOpen;
      float h21( vec2 p, float s ) { vec3 q = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) + s * 0.0713 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }`,
    // Lit chance 1 or 2 is a flag: stock put out only while its shop is open, a shutter down only while it is shut.
    vMain: 'vFu = uv2f; vDt = aData; if ( aData.z > 0.5 && aData.z < 2.5 ) { bool open = h21( vec2( floor( aData.y + 0.5 ), 3.0 ), 1.0 ) <= uShopOpen; if ( open == ( aData.z > 1.5 ) ) transformed = vec3( 0.0, -50.0, 0.0 ); }',
    pars: /* glsl */`
      uniform highp sampler2DArray uFacA, uFacB; uniform float uShopOpen; varying vec2 vFu; varying vec4 vDt;
      bool sbIn( vec2 p, vec4 r, vec3 a ) { return p.x > r.x && p.x < r.z && p.y > r.y && ( a.y > 0.0 ? ( p.y < a.x || length( vec2( abs( p.x - ( r.x + r.z ) * 0.5 ) + a.z, p.y - a.x ) ) < a.y ) : p.y < r.w ); }
      float h21( vec2 p, float s ) { vec3 q = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) + s * 0.0713 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
      vec3 sbFlood( float id ) {
        return id < 0.5 ? vec3( 1.0, 0.60, 0.26 ) : id < 1.5 ? vec3( 1.0, 0.86, 0.66 ) : id < 2.5 ? vec3( 1.0, 0.42, 0.16 ) : id < 3.5 ? vec3( 0.36, 0.52, 1.0 ) : id < 4.5 ? vec3( 0.95, 0.30, 0.62 ) : id < 5.5 ? vec3( 0.30, 0.95, 0.62 ) : id < 6.5 ? vec3( 1.0, 0.82, 0.56 ) : vec3( 0.85, 0.92, 1.0 );
      }`,
    color: /* glsl */`
      float layer = floor( vDt.x + 0.5 ), seed = floor( vDt.y + 0.5 ), lit = vDt.z / 255.0;
      float fl = floor( vDt.w + 0.5 ), flId = floor( fl / 32.0 ), flLv = ( fl - flId * 32.0 ) / 31.0;
      // Plain stone and brick: every building cuts its blocks to its own size and starts its courses
      // at its own height, so the sheet never lines up from one front to the next.
      bool masonry = layer >= L_ASHLAR && layer <= L_BANDED; vec2 fu = vFu;
      if ( masonry ) fu = vFu * ( 0.82 + 0.46 * h21( vec2( seed, 7.0 ), 1.0 ) ) + vec2( h21( vec2( seed, 11.0 ), 1.0 ), h21( vec2( seed, 13.0 ), 1.0 ) ) * 4.0;
      // Windows are holes: the eye's ray goes through the opening to the frame set back in the wall, or
      // stops on a jamb, the sill or the head. The sun is traced back out the same way for its shadow.
      vec4 oR = vec4( 0.0 ); vec3 oA = vec3( 0.0 ), rvN = vec3( 0.0 ); float oD = 0.0, rv = 0.0, sunOut = 0.0;
      ${openingGlsl}
      vec2 gx = dFdx( fu ), gy = dFdy( fu ); float fwf = max( abs( gx.x ) + abs( gy.x ), abs( gx.y ) + abs( gy.y ) );
      vec3 fT = abs( sbWn.y ) > 0.97 ? vec3( 1.0, 0.0, 0.0 ) : normalize( cross( vec3( 0.0, 1.0, 0.0 ), sbWn ) ), fB = cross( sbWn, fT );
      vec2 pw = vec2( dot( vWp, fT ), dot( vWp, fB ) ), px = dFdx( pw ), py = dFdy( pw );
      vec2 perM = clamp( vec2( length( vec2( gx.x, gy.x ) ) / max( length( vec2( px.x, py.x ) ), 1e-5 ), length( vec2( gx.y, gy.y ) ) / max( length( vec2( px.y, py.y ) ), 1e-5 ) ), 0.05, 2.0 );
      float dp = oD * ( 1.0 - smoothstep( 0.07, 0.20, fwf ) );
      if ( dp > 0.01 && sbIn( fract( fu ), oR, oA ) ) {
        vec2 c0 = fract( fu ), go = vec2( dot( sbV, fT ), dot( sbV, fB ) ) * perM * dp / max( - dot( sbV, sbWn ), 0.04 ), at = c0 + go; float tz = 1.0;
        if ( ! sbIn( at, oR, oA ) ) {
          float lo = 0.0, hi = 1.0; for ( int i = 0; i < 7; i ++ ) { float m = ( lo + hi ) * 0.5; if ( sbIn( c0 + go * m, oR, oA ) ) lo = m; else hi = m; }
          tz = lo; at = c0 + go * lo; rv = 1.0; vec2 ed = c0 + go * hi;
          rvN = ed.y <= oR.y ? fB : ed.x <= oR.x ? fT : ed.x >= oR.z ? - fT : oA.y > 0.0 ? normalize( - fB * ( ed.y - oA.x ) - fT * ( ed.x - 0.5 * ( oR.x + oR.z ) ) ) : - fB;
        }
        fu += at - c0;
        #if NUM_DIR_LIGHTS > 0
          vec3 sl = inverseTransformDirection( directionalLights[ 0 ].direction, viewMatrix ); float sn = dot( sl, sbWn );
          if ( sn > 0.02 && ! sbIn( at + vec2( dot( sl, fT ), dot( sl, fB ) ) * perM * dp * tz / sn, oR, oA ) ) sunOut = 1.0;
        #endif
      }
      vec4 ta = textureGrad( uFacA, vec3( fu, layer ), gx, gy ), tb = textureGrad( uFacB, vec3( fu, layer ), gx, gy );
      if ( rv > 0.5 ) { ta = vec4( 0.80, 0.80, 0.79, 0.0 ); tb = vec4( 0.5, 0.5, 0.88, 0.0 ); }
      vec2 wc = floor( fu ); float leaf = h21( wc + 71.0, seed );
      if ( oD > 0.0 && oD < 0.8 && tb.a > 0.5 && fwf < 0.5 ) {
        // Tenants differ: some leaves are shut, some blinds are half down.
        vec2 q = ( fract( fu ) - oR.xy ) / ( oR.zw - oR.xy ); float hc = h21( wc + 83.0, seed ), fine2 = smoothstep( 0.05, 0.012, fwf ); bool tall = layer != ${LAYERS.ribbon}.0 && layer != ${LAYERS.grid}.0; vec3 cover = vec3( -1.0 );
        if ( tall && leaf < 0.15 ) cover = ( hc < 0.35 ? vec3( 0.10, 0.17, 0.12 ) : hc < 0.6 ? vec3( 0.16, 0.095, 0.055 ) : hc < 0.8 ? vec3( 0.11, 0.17, 0.21 ) : vec3( 0.36, 0.33, 0.27 ) ) * mix( 1.0, 0.55 + 0.6 * fract( q.y * 26.0 ), fine2 );
        else if ( leaf < 0.42 && q.y > 0.30 + 0.55 * hc ) cover = mix( vec3( 0.42, 0.37, 0.27 ), vec3( 0.46, 0.45, 0.41 ), step( 0.5, fract( hc * 7.0 ) ) ) * ( 0.8 + 0.2 * fine2 * cos( q.y * 90.0 ) );
        if ( cover.x >= 0.0 ) { ta = vec4( cover, 1.0 ); tb = vec4( 0.5, 0.5, 0.75, 0.0 ); }
      }
      float glass = tb.a, age = h21( vec2( seed, 23.0 ), 1.0 );
      vec3 tint = vColor.rgb;
      // Fifty monsoons: soot streaks from ledges, damp at the base, sun-bleached patches.
      float wall = 1.0 - smoothstep( 0.55, 0.85, abs( sbWn.y ) );
      vec2 wu = vec2( vWp.x * 0.7 + vWp.z * 0.7, vWp.y );
      float st = texture2D( uNoise, vec2( ( vWp.x + vWp.z ) * 0.115 + ( vWp.x - vWp.z ) * 0.021, vWp.y * 0.013 + seed * 0.13 ) ).g;
      float bl = texture2D( uNoise, wu * 0.021 + seed * 0.071 ).r, fi = texture2D( uNoise, wu * 0.23 ).r;
      float dirt = wall * ( smoothstep( 0.47, 0.77, st ) * 0.48 + smoothstep( 0.52, 0.82, bl ) * 0.30 );
      dirt += wall * exp( - max( vWp.y, 0.0 ) * 0.75 ) * 0.42 * ( 0.5 + fi );
      dirt *= ( 0.45 + 1.0 * age ) * ( 1.0 - ta.a ) * ( 1.0 - 0.55 * step( 0.72, max( max( tint.r, tint.g ), tint.b ) * 0.98 ) + 0.25 );
      // Repainted, sun-bleached and damp patches: a wall is several tints, not one.
      float pa = texture2D( uNoise, wu * vec2( 0.047, 0.031 ) + seed * 0.37 ).g, pb = texture2D( uNoise, wu * 0.0095 + seed * 0.19 ).r;
      vec3 patches = mix( vec3( 1.0 ), vec3( 1.13, 1.06, 0.94 ), smoothstep( 0.50, 0.56, pa ) ) * mix( vec3( 1.0 ), vec3( 0.84, 0.86, 0.84 ), smoothstep( 0.50, 0.66, pb ) );
      vec3 col = ta.rgb * mix( tint * mix( vec3( 1.0 ), patches, wall ), vec3( 1.0 ), ta.a );
      if ( wall > 0.5 && ta.a < 0.5 && ( oD > 0.0 || layer < 0.5 ) && flLv <= 0.0 ) {
        // One man's paint does not match the last man's: squared-off repairs, and render fallen to the brick on old fronts.
        vec2 rp = vec2( dot( vWp, fT ), vWp.y ) / vec2( 4.7, 3.1 ) + seed * 0.317, rc = floor( rp ), rf = fract( rp ); float ra = h21( rc, seed + 5.0 ), rb = h21( rc + 9.0, seed + 5.0 );
        vec2 r0 = vec2( 0.05 + 0.35 * rb, 0.08 + 0.3 * ra ), r1 = r0 + vec2( 0.25 + 0.3 * ra, 0.2 + 0.4 * rb ), wob = ( texture2D( uNoise, wu * 0.9 ).rg - 0.5 ) * 0.03;
        float inR = step( 0.70, ra ) * step( 0.25, age ) * step( r0.x, rf.x + wob.x ) * step( rf.x + wob.x, r1.x ) * step( r0.y, rf.y + wob.y ) * step( rf.y + wob.y, r1.y );
        col *= mix( vec3( 1.0 ), rb < 0.5 ? vec3( 1.16, 1.14, 1.10 ) : vec3( 0.80, 0.81, 0.84 ), inR * 0.8 * ( 1.0 - smoothstep( 0.2, 0.7, fwf ) ) );
        bool stucco = layer == ${LAYERS.shutter}.0 || layer == ${LAYERS.chawl}.0 || layer == ${LAYERS.grille}.0 || layer == ${LAYERS.modern}.0;
        float fall = ! stucco ? 0.0 : smoothstep( 0.685, 0.70, texture2D( uNoise, wu * vec2( 0.055, 0.07 ) + seed * 0.53 ).g + ( fi - 0.5 ) * 0.04 ) * step( 0.55, age ) * ( 1.0 - rv );
        vec2 bq = vec2( dot( vWp, fT ) / 0.24, vWp.y / 0.085 ); bq.x += 0.5 * mod( floor( bq.y ), 2.0 ); vec2 bf = fract( bq );
        float bj = mix( step( 0.08, bf.x ) * step( 0.16, bf.y ), 0.8, smoothstep( 0.3, 1.0, fwidth( bq.y ) ) );
        col = mix( col, mix( vec3( 0.33, 0.29, 0.24 ), vec3( 0.30, 0.125, 0.075 ) * ( 0.75 + 0.5 * h21( floor( bq ), 2.0 ) ), bj ), fall );
      }
      if ( rv > 0.5 ) col *= 0.80;
      float det = smoothstep( 26.0, 3.0, sbD ), stone = 0.0;
      if ( masonry ) {
        // Every block gets its own shade and grain, keyed to the wall and not to the tile.
        vec2 gd = layer == L_RUSTIC ? vec2( 2.0, 5.0 ) : layer == L_BRICK ? vec2( 8.0, 28.0 ) : vec2( 4.0, 8.0 );
        vec2 q = fu * gd; float rw = floor( q.y ); q.x += mod( rw, 2.0 ) * 0.5; float bh = h21( vec2( floor( q.x ), rw ), seed + 3.0 ), b2 = h21( vec2( rw, floor( q.x ) ), seed + 11.0 );
        float res = 1.0 - smoothstep( 0.4, 1.3, max( fwidth( q.x ), fwidth( q.y ) ) ); stone = res;
        col *= 1.0 + ( ( bh - 0.5 ) * 0.42 + step( 0.9, b2 ) * -0.18 ) * res; col = mix( col, col * vec3( 1.10, 0.98, 0.84 ), b2 * 0.55 * res );
        // The quarry changed between fronts and between lifts of the same front.
        float h1 = h21( vec2( seed, 17.0 ), 1.0 ), lift = h21( vec2( floor( vWp.y / 2.3 + h1 * 3.0 ), seed ), 5.0 );
        col *= mix( vec3( 1.12, 1.03, 0.90 ), vec3( 0.86, 0.90, 0.95 ), h1 ) * ( 0.90 + 0.20 * lift );
        if ( wall > 0.5 && flLv <= 0.0 ) { // plinth and string courses, dressed smooth and paler, each with its shadow line
          float sp = 3.7 + 0.9 * h21( vec2( seed, 19.0 ), 1.0 ), y = vWp.y - 0.8 - 0.7 * h1, fw = fwidth( vWp.y ) + 0.01, fine = smoothstep( 0.35, 0.1, fw );
          float m = y < 1.6 ? y : mod( y, sp ), under = y < 1.6 ? min( y, 0.02 ) : m - sp;
          float band = smoothstep( - fw, fw, m ) * ( 1.0 - smoothstep( 0.24 - fw, 0.24 + fw, m ) ) * fine;
          col = mix( col, tint * vec3( 0.86, 0.82, 0.76 ), band * 0.8 );
          col *= 1.0 - 0.45 * smoothstep( - 0.14 - fw, - 0.02, under ) * step( under, 0.0 ) * fine - 0.24 * step( y, 0.0 );
        }
      }
      // Fine grain and hairline weathering that only resolves within a few metres.
      if ( det > 0.0 && ta.a < 0.9 ) {
        vec2 gp = vec2( vWp.x * 0.83 + vWp.z * 0.71, vWp.y ) + ( abs( sbWn.y ) > 0.6 ? vec2( 0.0, vWp.z ) : vec2( 0.0 ) );
        vec4 g1 = texture2D( uNoise, gp * 1.37 ), g2 = texture2D( uNoise, gp * 0.31 + 0.17 );
        col *= 1.0 + det * ( 1.0 - ta.a ) * ( ( g1.g - 0.5 ) * 0.30 + ( g1.a - 0.5 ) * 0.14 + ( g2.r - 0.5 ) * 0.22 );
      }
      col *= mix( vec3( 1.0 ), vec3( 0.42, 0.38, 0.33 ), clamp( dirt, 0.0, 0.85 ) );
      if ( sbWn.y > 0.6 ) col *= 0.75 + 0.45 * fi;
      sbRough = tb.b;
      vec3 T = abs( sbWn.y ) > 0.97 ? vec3( 1.0, 0.0, 0.0 ) : normalize( cross( vec3( 0.0, 1.0, 0.0 ), sbWn ) );
      vec3 Bt = cross( sbWn, T );
      vec2 nx = tb.xy * 2.0 - 1.0;
      sbN = normalize( T * nx.x + Bt * nx.y + sbWn * sqrt( max( 0.05, 1.0 - dot( nx, nx ) ) ) );
      if ( rv > 0.5 ) sbN = normalize( rvN + sbWn * 0.15 );
      col *= 1.0 - 0.52 * sunOut * ( 1.0 - uLamp );
      vec2 cell = floor( oD > 0.0 ? fu : vFu ), cf = fract( oD > 0.0 ? fu : vFu );
      float fwu = max( fwidth( vFu.x ), fwidth( vFu.y ) );
      if ( glass > 0.02 ) {
        float on, id = h21( cell, seed );
        float bright;
        vec3 lc;
        if ( layer == L_PANEL ) { sbEmis = tint * glass * ( 0.25 + 2.6 * uLamp ) * ( lit > 0.75 ? 1.0 : step( h21( vec2( seed, 3.0 ), 1.0 ), uShopOpen ) ); col = tint * 0.6; }
        else if ( layer == L_CLOCK ) { sbEmis = vec3( 1.0, 0.86, 0.58 ) * glass * 0.95 * uLamp; }
        else {
          // Which rooms are lit, and by what: tungsten, tube light, a television.
          float lvl = lit * uWindows;
          bool shop = layer > L_SHOP - 0.5 && layer < L_SHOP + 9.5; if ( shop ) lvl *= step( h21( vec2( seed, 3.0 ), 1.0 ), uShopOpen );
          on = step( id, lvl );
          float k = h21( cell + 17.0, seed );
          lc = k < 0.64 ? vec3( 1.0, 0.60, 0.27 ) : k < 0.86 ? vec3( 0.88, 0.95, 0.84 ) : k < 0.95 ? vec3( 1.0, 0.76, 0.46 ) : vec3( 0.42, 0.62, 1.0 );
          float kb = h21( cell + 31.0, seed ); bright = shop ? 0.52 + 0.62 * kb * kb : 0.15 + 0.32 * kb;
          // Interior: ray through the pane into a room box, plus curtains.
          vec3 shade = vec3( 0.8 );
          float near = 1.0 - smoothstep( 0.10, 0.45, fwu );
          if ( near > 0.0 && ! shop ) {
            vec3 v = vec3( dot( sbV, T ), dot( sbV, Bt ), - dot( sbV, sbWn ) ); v.z = max( v.z, 0.06 );
            vec3 o = vec3( cf, 0.0 );
            vec3 tm = vec3( v.x > 0.0 ? ( 1.0 - o.x ) / v.x : - o.x / min( v.x, -1e-3 ), v.y > 0.0 ? ( 1.0 - o.y ) / v.y : - o.y / min( v.y, -1e-3 ), 0.9 / v.z );
            float tt = min( tm.x, min( tm.y, tm.z ) );
            vec3 hit = o + v * tt;
            // Each surface has its own light level and darkens into the corners, so the box reads as a room.
            bool wallB = tt == tm.z, flat2 = ! wallB && tt == tm.y; vec2 hb = wallB ? hit.xy : flat2 ? hit.xz : hit.zy;
            float ao = smoothstep( -0.05, 0.30, min( min( hb.x, 1.0 - hb.x ), min( hb.y, ( flat2 || ! wallB ? 1.02 : 1.0 ) - hb.y ) ) );
            float room = ( wallB ? 0.95 : flat2 ? ( v.y > 0.0 ? 0.46 : 0.22 ) : 0.52 ) * ( 0.38 + 0.62 * ao );
            if ( flat2 && v.y > 0.0 ) { vec2 fp = hit.xz - vec2( 0.5, 0.42 ); float fa = atan( fp.y, fp.x ) * 1.5 + seed; room *= 1.0 - 0.75 * step( length( fp ), 0.26 ) * max( step( length( fp ), 0.045 ), step( 0.90, abs( cos( fa ) ) ) ); } // ceiling fan
            if ( wallB ) room *= 1.0 - 0.72 * step( hit.y, 0.26 + 0.34 * h21( floor( vec2( hit.x * 4.0, 1.0 ) ) + cell * 7.0, seed ) );
            float cur = step( 0.45, h21( cell + 5.0, seed ) ) * step( abs( cf.x - 0.5 ) , 0.5 ) * step( 0.30 - 0.22 * h21( cell + 9.0, seed ), abs( cf.x - 0.5 ) );
            // Painted walls, a tube or a bulb, a picture or a calendar, and curtain cloth: no two rooms match.
            float hw = h21( cell + 41.0, seed ), hc = h21( cell + 53.0, seed ), hp = h21( cell + 61.0, seed );
            vec3 paint = hw < 0.3 ? vec3( 1.0, 0.94, 0.80 ) : hw < 0.5 ? vec3( 0.66, 0.92, 0.80 ) : hw < 0.7 ? vec3( 1.0, 0.76, 0.66 ) : hw < 0.85 ? vec3( 0.68, 0.82, 1.0 ) : vec3( 1.0, 0.86, 0.52 );
            vec3 cloth = hc < 0.3 ? vec3( 0.95, 0.42, 0.26 ) : hc < 0.55 ? vec3( 0.98, 0.86, 0.62 ) : hc < 0.75 ? vec3( 0.36, 0.60, 0.62 ) : vec3( 0.92, 0.62, 0.22 );
            vec3 rc = mix( paint, vec3( 1.0 ), 0.25 ) * room;
            if ( tt == tm.z ) {
              vec2 b = hit.xy;
              rc *= mix( 1.0, 0.30, step( abs( b.x - 0.25 - 0.5 * hp ), 0.09 ) * step( abs( b.y - 0.62 ), 0.10 ) );
              rc += 1.8 * step( abs( b.x - 0.5 ), 0.24 ) * step( abs( b.y - 0.86 ), 0.022 ) * step( 0.5, hp );
            }
            rc = mix( rc, cloth * ( 0.42 + 0.20 * sin( cf.x * 70.0 ) ) * ( 0.7 + 0.5 * cf.y ), cur );
            shade = mix( shade, rc, near );
            // Curtains and a dim room show in an unlit window too, so a dark pane is not a black hole.
            col = mix( col, mix( paint * 0.05 * room, cloth * ( 0.15 + 0.03 * sin( cf.x * 70.0 ) ), cur ), near * ( 1.0 - on ) * step( 0.5, glass ) );
          }
          vec3 em = lc * bright * shade * on;
          // Past the point where rooms resolve, use the average so towers do not sparkle.
          vec3 avg = vec3( 1.0, 0.72, 0.42 ) * 0.36 * lvl;
          em = mix( em, avg, smoothstep( 0.55, 1.6, fwu ) );
          if ( shop ) em = em * ( ta.rgb * 2.4 + 0.08 ) + ta.rgb * step( 0.9, lit ) * 0.10 * uShopOpen; // tubes burn all day at the back
          sbEmis = em * glass * 1.25;
        }
        sbRough = mix( sbRough, 0.07, step( 0.6, glass ) );
        sbMetal = 0.0;
      }
      // Floodlighting from below: strongest near the lamps, warm on stone.
      if ( flLv > 0.0 ) {
        float up = 0.62 - 0.38 * sbN.y, sh = 0.75 + 0.5 * dot( sbN, sbWn ) - 0.45;
        sbEmis += col * sbFlood( flId ) * flLv * uLamp * up * sh * ( 1.0 - glass * 0.85 ) * 1.05;
      }
      col *= mix( 1.0, 0.72, uWet * ( 1.0 - glass ) );
      sbRough = mix( sbRough, sbRough * 0.62, uWet * ( 1.0 - glass ) );
      diffuseColor.rgb = col;`,
    end: /* glsl */`
      // Glass gets a stronger sky reflection than a bare dielectric so facades read at dusk.
      outgoingLight += reflectedLight.indirectSpecular * smoothstep( 0.6, 0.95, tb.a ) * ( layer == L_PANEL ? 0.0 : 1.6 );`,
  });
}

// ---------- props: vertex colour, aMat = roughness, metal, emissive, street-lit switch ----------
export function propMaterial() {
  return std('sb-prop', {
    vertexColors: true,
    vPars: 'attribute vec4 aMat; varying vec4 vMt;', vMain: 'vMt = aMat;',
    pars: 'varying vec4 vMt;',
    color: /* glsl */`
      float n = texture2D( uNoise, vWp.xz * 0.31 + vWp.y * 0.17 ).r;
      vec3 vc = vColor.rgb;
      diffuseColor.rgb = vc * ( 0.78 + 0.4 * n ) * mix( 1.0, 0.7, uWet );
      sbRough = mix( vMt.x, vMt.x * 0.55, uWet ); sbMetal = vMt.y;
      sbEmis = vc * vMt.z * 14.0 * mix( 1.0, uLamp, vMt.w );`,
  });
}

export function foliageMaterial(tex) {
  const m = std('sb-leaf', {
    side: THREE.DoubleSide, vertexColors: true, map: tex, alphaTest: 0.36, alphaToCoverage: true,
    vPars: 'attribute vec4 aMat; varying vec4 vMt;',
    vMain: /* glsl */`vMt = aMat;
      #ifdef USE_INSTANCING
        vec3 ip = ( instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
        float sw = sin( sbTime.x * 1.3 + ip.x * 0.37 + ip.z * 0.21 + transformed.y * 0.35 ) * ( 0.25 + sbTime.y );
        transformed.xz += sw * aMat.x * 0.11 * vec2( 1.0, 0.6 );
      #endif`,
    pars: 'varying vec4 vMt;',
    color: /* glsl */`
      if ( vMt.y > 0.5 ) { vec4 tx = texture2D( map, vMapUv ); diffuseColor.rgb = tx.rgb * vColor.rgb; 
        // Mips thin a leaf out; give the cover back so crowns stay full in the distance.
        vec2 du = dFdx( vMapUv ) * vec2( 1024.0, 512.0 ), dv = dFdy( vMapUv ) * vec2( 1024.0, 512.0 ); float lod = max( 0.0, 0.5 * log2( max( max( dot( du, du ), dot( dv, dv ) ), 1e-6 ) ) );
        vec3 gN = normalize( cross( dFdx( vWp ), dFdy( vWp ) ) );
        diffuseColor.a = min( 1.0, tx.a * ( 1.0 + 0.28 * lod ) ) * mix( smoothstep( 0.06, 0.26, abs( dot( gN, sbV ) ) ), 1.0, vMt.z ); }
      else { float n = texture2D( uNoise, vWp.xy * 0.6 + vWp.z ).g; diffuseColor.rgb = vColor.rgb * ( 0.6 + 0.8 * n ); }
      if ( vMt.y > 0.5 ) diffuseColor.rgb = sbSeason.x < 0.0 ? mix( diffuseColor.rgb, dot( diffuseColor.rgb, vec3( 0.33 ) ) * vec3( 1.32, 1.12, 0.62 ), - sbSeason.x * 0.42 ) : diffuseColor.rgb * mix( vec3( 1.0 ), vec3( 0.80, 1.14, 0.72 ), sbSeason.x );
      sbRough = 0.82; sbN = vMt.y > 0.5 ? normalize( vGn ) : sbWn;`,
    end: /* glsl */`
      // Light through the leaves.
      #if NUM_DIR_LIGHTS > 0
      if ( vMt.y > 0.5 ) outgoingLight += diffuseColor.rgb * vec3( 1.05, 1.0, 0.6 ) * directionalLights[ 0 ].color * 0.045;
      if ( vMt.y > 0.5 ) outgoingLight += diffuseColor.rgb * vec3( 1.1, 1.0, 0.5 ) * directionalLights[ 0 ].color * pow( max( dot( normalize( - vViewPosition ), directionalLights[ 0 ].direction ), 0.0 ), 3.0 ) * 0.22;
      #endif`,
  });
  const time = { value: new THREE.Vector2() };
  const obc = m.onBeforeCompile;
  // The sun's shadow is looked up at the skin of the crown, not on the card: a tilted card striped itself.
  m.onBeforeCompile = (sh, r) => { obc(sh, r); sh.uniforms.sbTime = time; sh.vertexShader = sh.vertexShader.replace('#include <common>', 'uniform vec2 sbTime;\n#include <common>').replace('#include <shadowmap_vertex>', '#ifdef USE_SHADOWMAP\n worldPosition.xyz += normalize( vGn ) * aMat.w;\n#endif\n#include <shadowmap_vertex>'); };
  m.userData.time = time;
  return m;
}

// Signboards: an atlas cell per instance, back-lit at night.
export function signMaterial(tex, key = 'sb-sign') {
  return std(key, {
    vPars: 'attribute vec4 aCell; attribute vec2 uv2f; varying vec2 vSu; varying float vSf;', vMain: 'vSu = aCell.xy + uv2f * aCell.zw; vSf = normal.z;',
    uniforms: { uSign: { value: tex } },
    pars: 'uniform sampler2D uSign; varying vec2 vSu; varying float vSf;',
    color: /* glsl */`
      vec3 tx = texture2D( uSign, vSu ).rgb;
      float face = step( 0.5, abs( vSf ) );
      diffuseColor.rgb = mix( vec3( 0.10 ), tx * 0.8, face );
      sbRough = 0.45;
      sbEmis = tx * face * uLamp * 0.62;`,
  });
}

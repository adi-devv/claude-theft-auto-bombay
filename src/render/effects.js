// Pooled, instanced transparent effects: glow sprites, particles, ground decals, rain and
// splashes. One draw call each, and one shader program for all of them (uFx says which).
import * as THREE from 'three';
import { globalUniforms, GLOBAL_GLSL, noiseTex, rawMaterial, ssr } from './shared.js';

const quad = () => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
};
const dyn = (arr, n) => { const a = new THREE.InstancedBufferAttribute(arr, n); a.setUsage(THREE.DynamicDrawUsage); return a; };
const range = (attr, lo, hi) => { attr.clearUpdateRanges(); attr.addUpdateRange(lo * attr.itemSize, (hi - lo) * attr.itemSize); attr.needsUpdate = true; };
const tmpC = new THREE.Color();

// ---------- the shared program ----------
// uFx: 0 glows, 1 particles, 2 decals, 3 rain streaks, 4 splashes, 5 contact shade. Meshes use only the attributes
// their kind needs: aPos, aCol, aMisc and aVel mean different things to each.
const FX_VS = GLOBAL_GLSL + /* glsl */`
  attribute vec4 aPos, aCol, aMisc; attribute vec3 aVel;
  uniform float uFx, uPx, uWind, uSelf; uniform vec3 uLight; uniform vec4 uFl;
  varying vec2 vP; varying vec4 vC; varying vec4 vM; varying vec4 vR; varying float vFog;
  float h1( float n ) { return fract( sin( n * 91.17 ) * 43758.5453 ); }
  void main() {
    vP = position.xy; vC = vec4( 1.0 ); vM = vec4( 0.0 ); vR = vec4( 0.0 ); vFog = 1.0;
    if ( uFx < 0.5 ) {
      vec4 mv = viewMatrix * vec4( aPos.xyz, 1.0 );
      float dist = length( mv.xyz );
      if ( aCol.a > 2.5 ) {
        // A promenade lamp's reflection in the bay: glints on the wave faces from the shore towards the
        // eye, gathered round the mirror point. aCol.a - 3 = which way the sea is, aPos.w = how far off.
        float an = ( aCol.a - 3.0 ) * 6.2832; vec2 to = cameraPosition.xz - aPos.xz; float D = length( to ); to /= max( D, 0.1 );
        float face = dot( to, vec2( cos( an ), sin( an ) ) ), s0 = aPos.w / max( face, 0.12 );
        float mir = D * 6.2 / ( 6.2 + max( cameraPosition.y + 1.5, 1.0 ) );
        float len = min( mix( D * 0.55, min( 16.0 + D * 0.15, 80.0 ), smoothstep( 5.0, 35.0, cameraPosition.y ) ), max( mir * 1.5 - s0, 16.0 ) ), k = position.y * 0.5 + 0.5, wid = max( 1.0 + D * 0.0032, D * uPx * 3.4 ) * ( 0.75 + 0.75 * k );
        len = min( len, D * 0.80 - s0 );
        vec2 g = aPos.xz + to * ( s0 + len * k ) + vec2( - to.y, to.x ) * position.x * wid;
        vR = vec4( g, max( 0.7, D * 0.0052 ), 0.0 );
        vP = vec2( position.x, k ); vM = vec4( 1.0, len * k, aPos.x + aPos.z, 0.0 );
        vC.rgb = aCol.rgb * uLamp * smoothstep( 0.10, 0.35, face ) * exp( - sbB.x * D * 0.75 );
        gl_Position = len < 4.0 || face < 0.10 || uLamp <= 0.0 ? vec4( 2.0, 2.0, 2.0, 1.0 ) : projectionMatrix * viewMatrix * vec4( g.x, aPos.y, g.y, 1.0 );
        return;
      }
      float neck = step( 1.5, aCol.a );                   // the Queen's Necklace: reads as a chain a mile off
      float lamp = aCol.a > 0.5 ? uLamp : 1.0;           // a = 1: street furniture, lit at dusk
      float size = aPos.w * ( 1.0 + sbB.w * 0.35 + uRain * 0.4 );
      float far = step( 0.5, aCol.a ) * smoothstep( 120.0 - 70.0 * neck, 420.0 - 200.0 * neck, dist );
      size = max( size, dist * uPx * mix( 2.6 + neck * 2.4, 4.6 + neck * 4.4, far ) );
      vC.rgb = aCol.rgb * lamp * ( 1.0 + far * ( 1.4 + neck * 3.2 ) ) * exp( - sbB.x * dist * 0.75 );
      mv.xyz *= 1.0 - min( 0.5, 0.55 / dist );            // pull in front of the fitting itself
      mv.xy += position.xy * size;
      gl_Position = projectionMatrix * mv;
      if ( aPos.w <= 0.0 || lamp <= 0.0 || dist < 0.6 ) gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 );
    } else if ( uFx < 1.5 ) {
      float shape = floor( aMisc.y ), seed = fract( aMisc.y );
      vM = vec4( seed, shape, aMisc.z, aMisc.w );
      vec4 mv = viewMatrix * vec4( aPos.xyz, 1.0 );
      float c = cos( aMisc.x ), s = sin( aMisc.x ), soft = aPos.w;
      vec2 q;
      if ( shape == 1.0 || shape == 3.0 ) {
        vec2 d = ( viewMatrix * vec4( aVel, 0.0 ) ).xy; float sp = length( d ); d = sp > 0.01 ? d / sp : vec2( 1.0, 0.0 );
        float fast = step( 150.0, length( aVel ) ), wid = max( aPos.w, - mv.z * mix( 0.0009, 0.0016, fast ) ), v3 = max( length( aVel ), 0.01 );
        q = d * position.x * ( wid + min( v3 * ( shape == 1.0 ? 0.018 : 0.010 ), mix( 1.25, 2.6, fast ) ) * sp / v3 ) + vec2( -d.y, d.x ) * position.y * wid;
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
      vC = vec4( aCol.rgb * mix( lit, vec3( uSelf ), aMisc.z ), aCol.a );
      if ( shape == 1.0 ) vC.a *= smoothstep( 0.6, 4.0, - mv.z ); // a streak past the eye is a blur, not a bar
      vFog = exp( - sbB.x * length( mv.xyz ) );
      gl_Position = projectionMatrix * mv;
    } else if ( uFx < 2.5 ) {
      vM.xy = vec2( aCol.x, aCol.w );
      float c = cos( aPos.w ), s = sin( aPos.w ); vec2 q = position.xy * 0.5 * aCol.yz; q = vec2( q.x * c - q.y * s, q.x * s + q.y * c );
      vec3 w = aPos.xyz + ( dot( aMisc.xy, aMisc.xy ) > 0.1 ? vec3( - aMisc.y * q.x, q.y, aMisc.x * q.x ) : vec3( q.x, 0.0, q.y ) ); // aMisc set: on a wall facing it
      gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
    } else if ( uFx > 4.5 ) {
      // Contact shade: aPos = centre + heading, aCol = half width, half length, strength, softness.
      vM = aCol; vec2 q = position.xy * ( aCol.xy + aCol.w ); vR.xy = q;
      float c = cos( aPos.w ), s = sin( aPos.w );
      gl_Position = projectionMatrix * viewMatrix * vec4( aPos.x + c * q.x + s * q.y, aPos.y, aPos.z + s * q.x - c * q.y, 1.0 );
    } else {
      vec4 mv;
      if ( uFx < 3.5 ) {
        vM.x = -1.0;
        vec3 box = vec3( 34.0, 20.0, 34.0 );
        vec3 v = vec3( 1.1 + uWind * 4.5, -13.0 - aPos.w * 4.0, uWind * 2.0 ); // uFl: how far the wind has carried the rain, and how severe the storm is
        vec3 p = mod( aPos.xyz * box + vec3( uFl.x, v.y * uTime, uFl.z ) - cameraPosition, box ) - box * 0.5 + cameraPosition;
        mv = viewMatrix * vec4( p, 1.0 );
        vec3 d = normalize( ( viewMatrix * vec4( v, 0.0 ) ).xyz );
        vec2 dir = length( d.xy ) > 0.01 ? normalize( d.xy ) : vec2( 0.0, 1.0 );
        float dist = - mv.z, len = ( 0.36 + 0.22 * aPos.w ) * ( 1.0 + 1.1 * uFl.w ), wid = ( 0.0022 + dist * 0.00095 ) * ( 1.0 + 0.35 * uFl.w );
        mv.xyz += d * position.y * len; mv.xy += vec2( -dir.y, dir.x ) * position.x * wid;
        vec3 lamp = texture2D( sbLampMap, ( p.xz - sbRect.xy ) * sbRect.zw ).rgb;
        lamp *= lamp * smoothstep( 13.0, 7.0, p.y ); lamp = mix( vec3( dot( lamp, vec3( 0.4, 0.4, 0.2 ) ) ), lamp, 0.55 );
        vC = vec4( uLight * 1.7 + mix( 0.05, 0.06, uLamp ) + lamp * uLamp * 1.5 + uFlash, 1.0 ); vC.rgb *= 1.0 + 0.5 * uFl.w;
        vC.a = smoothstep( 1.5, 5.5, dist ) * smoothstep( 17.0, 10.0, dist ) * step( aPos.w, uRain * 1.05 ) * step( 0.0, p.y );
      } else {
        float per = 0.28 + aPos.w * 0.12, k = uTime / per + aPos.z * 7.0, slot = floor( k ); vM.x = fract( k );
        vec2 r = vec2( h1( slot * 1.31 + aPos.x * 113.0 ), h1( slot * 2.17 + aPos.y * 71.0 ) );
        vec2 box = vec2( 30.0 );
        vec2 xz = mod( r * box - cameraPosition.xz, box ) - box * 0.5 + cameraPosition.xz;
        mv = viewMatrix * vec4( xz.x, 0.03, xz.y, 1.0 );
        float sz = ( 0.025 + 0.10 * vM.x ) * ( 1.0 + 0.7 * uFl.w );
        mv.x += position.x * sz; mv.y += ( position.y * 0.32 + uFl.w * ( position.y * 0.45 + 0.4 ) ) * sz; // heavy drops throw up a crown
        vec3 lamp = texture2D( sbLampMap, ( xz - sbRect.xy ) * sbRect.zw ).rgb;
        vC = vec4( uLight * 1.3 + lamp * lamp * uLamp * 1.6 + uFlash, step( aPos.w, uRain * 1.2 ) * smoothstep( 16.0, 8.0, - mv.z ) );
      }
      gl_Position = vC.a <= 0.0 ? vec4( 2.0, 2.0, 2.0, 1.0 ) : projectionMatrix * mv;
    }
  }`;
const FX_FS = GLOBAL_GLSL + /* glsl */`
  uniform sampler2D uPuff, uPrev, uNoise; uniform vec2 uRes; uniform vec3 uSunV, uSunC, uLight; uniform float uFx;
  varying vec2 vP; varying vec4 vC; varying vec4 vM; varying vec4 vR; varying float vFog;
  void main() {
    if ( uFx < 0.5 && vM.x > 0.5 ) {
      // Broken by the waves: patches of the water's own noise, sized to stay a few pixels tall.
      vec2 q = vR.xy / vR.z; float n1 = texture2D( uNoise, q * 0.037 + uTime * vec2( 0.031, -0.022 ) ).g, n2 = texture2D( uNoise, q.yx * 0.083 - uTime * vec2( 0.043, 0.029 ) ).g;
      float e = 1.0 - abs( vP.x + ( n1 - 0.5 ) * 1.5 * ( 0.35 + vP.y ) ), cut = 0.37 + 0.18 * vP.y;
      float gl = smoothstep( cut, cut + 0.13, n1 * 0.5 + n2 * 0.5 );
      gl_FragColor = vec4( vC.rgb * smoothstep( 0.0, 0.7, e ) * gl * 0.80 * smoothstep( 0.0, 0.05, vP.y ) * pow( 1.0 - vP.y, 1.6 ), 1.0 );
    } else if ( uFx < 0.5 ) {
      float r = length( vP );
      if ( r > 1.0 ) discard;
      float f = 1.0 - r;
      float core = exp( - r * r * 90.0 ) * 3.0, halo = f * f * f * 0.20 + exp( - r * 9.0 ) * 0.55;
      gl_FragColor = vec4( vC.rgb * ( core + halo ) * smoothstep( 0.0, 0.25, f ), 1.0 );
    } else if ( uFx < 1.5 ) {
      float r = length( vP ), a, age = vM.w, cover = 1.0; vec3 col = vC.rgb;
      if ( vM.y > 5.5 ) {
        // Haze off a tyre: no outline and no lumps, only a fading ball that noise eats into as it ages.
        if ( r > 1.0 ) discard;
        float nz = texture2D( uNoise, vP * 0.10 + vM.x * 7.3 ).g * 0.65 + texture2D( uNoise, vP * 0.27 + vM.x * 3.1 ).g * 0.35, f = 1.0 - r;
        a = smoothstep( 0.0, 0.95, f + ( nz - 0.5 ) * ( 0.5 + 0.9 * age ) ) * smoothstep( 0.0, 0.5, f );
        vec2 n2 = mat2( vR.x, vR.y, - vR.y, vR.x ) * vP * 0.8; vec3 n = vec3( n2, sqrt( max( 0.0, 1.0 - dot( n2, n2 ) ) ) );
        float wrap = clamp( dot( n, uSunV ) * 0.45 + 0.55, 0.0, 1.0 );
        col = vC.rgb * ( 0.80 + 0.20 * n.y ) + vC.rgb / max( uLight, vec3( 1e-3 ) ) * uSunC * wrap * 0.55;
        if ( uRes.x > 1.0 ) a *= clamp( ( textureLod( uPrev, gl_FragCoord.xy / uRes, 0.0 ).a - vR.w ) / ( vR.z * 0.8 + 0.03 ), 0.0, 1.0 );
        a *= smoothstep( 0.3, 1.6, vR.w );
      } else if ( vM.y < 0.5 ) {
        vec4 t = texture2D( uPuff, ( clamp( vP * 0.5 + 0.5, 0.01, 0.99 ) + floor( vec2( vM.x * 2.0, fract( vM.x * 2.0 ) * 2.0 ) ) ) * 0.5 );
        vec2 n2 = t.rg * 2.0 - 1.0; n2 = mat2( vR.x, vR.y, - vR.y, vR.x ) * n2;
        vec3 n = vec3( n2, sqrt( max( 0.0, 1.0 - dot( n2, n2 ) ) ) );
        if ( vM.z > 0.5 ) {
          // Flame: hot where dense and young; it breaks up from the thin parts as it cools.
          // Levels stay under white so that the billows keep their shading; uSelf holds them
          // there when the exposure opens up at night.
          // Two octaves of rolling noise tear every billow into tongues with sooty gaps between.
          vec2 nu = vP * 0.16 * vR.x + vP.yx * 0.16 * vec2( - vR.y, vR.y ) + vM.x * 7.3 + vec2( 0.0, - age * 0.10 );
          float nz = texture2D( uNoise, nu ).g * 0.62 + texture2D( uNoise, nu * 2.9 + 0.37 ).g * 0.38, tear = ( nz - 0.5 ) * 2.2;
          float cut = age * 0.70 + 0.04, bil = t.b * ( 0.80 + 0.20 * n.y ) * ( 0.62 + 0.76 * nz ), heat = clamp( t.a * 0.55 + bil * 0.55 + tear * 0.42 - age * 1.15 + 0.02, 0.0, 1.0 );
          a = smoothstep( cut, cut + 0.52, t.a + tear * 0.34 ) * smoothstep( 0.0, 0.10, t.a );
          vec3 fl = mix( vec3( 0.055, 0.010, 0.004 ), vec3( 1.15, 0.17, 0.016 ), smoothstep( 0.10, 0.46, heat ) );
          fl = mix( fl, vec3( 3.2, 1.05, 0.15 ), smoothstep( 0.42, 0.76, heat ) );
          fl = mix( fl, vec3( 9.0, 5.6, 2.2 ), smoothstep( 0.72, 1.0, heat ) );
          col *= fl * ( 0.25 + 0.95 * bil );
          cover = 0.90;
        } else {
          float cut = age * 0.38, big = smoothstep( 0.25, 0.8, vR.z );
          vec2 nu = vP * 0.15 * vR.x + vP.yx * 0.15 * vec2( - vR.y, vR.y ) + vM.x * 5.1; float nz = texture2D( uNoise, nu ).g * 0.65 + texture2D( uNoise, nu * 3.1 ).g * 0.35;
          a = smoothstep( cut, cut + 0.80, t.a + ( nz - 0.5 ) * 0.75 * big ) * smoothstep( 0.0, 0.12, t.a );
          t.b *= mix( 1.0, 0.55 + 0.9 * nz, big );
          float wrap = clamp( dot( n, uSunV ) * 0.6 + 0.4, 0.0, 1.0 );
          vec3 alb = vC.rgb / max( uLight, vec3( 1e-3 ) );
          col = vC.rgb * ( 0.62 + 0.38 * n.y ) * ( 0.45 + 0.75 * t.b ) + alb * uSunC * wrap * wrap * ( 0.35 + 0.65 * t.b );
        }
        // Melt into whatever the sprite cuts through instead of showing a hard line.
        if ( uRes.x > 1.0 ) a *= clamp( ( textureLod( uPrev, gl_FragCoord.xy / uRes, 0.0 ).a - vR.w ) / ( vR.z * 0.55 + 0.02 ), 0.0, 1.0 );
        a *= smoothstep( 0.25, 1.1, vR.w );
      } else if ( vM.y < 1.5 ) {
        a = exp( - vP.y * vP.y * 5.0 ) * smoothstep( -1.0, 0.9, vP.x ) * smoothstep( 1.0, 0.9, vP.x ) * smoothstep( 1.0, 0.8, abs( vP.y ) ); cover = 0.1;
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
        col = mix( col, vec3( 13.0, 10.0, 6.0 ), smoothstep( 0.30, 0.0, r ) );
      } else {
        a = 0.45 * exp( - r * r * 5.5 ) * smoothstep( 1.0, 0.6, r ) * ( 1.0 - age * age ); cover = 0.0;
        if ( uRes.x > 1.0 ) a *= clamp( ( textureLod( uPrev, gl_FragCoord.xy / uRes, 0.0 ).a - vR.w ) / ( vR.z * 0.6 + 0.02 ), 0.0, 1.0 );
      }
      a *= vC.a * vFog;
      if ( a < 0.003 ) discard;
      gl_FragColor = vec4( col * a, a * cover );
    } else if ( uFx < 2.5 ) {
      float n = texture2D( uNoise, vP * 0.21 + vM.y ).r, f = texture2D( uNoise, vP * 0.9 + vM.y ).g, r = length( vP ), an = atan( vP.y, vP.x );
      vec3 c = vec3( 1.0 ); float a = 0.0;
      if ( vM.x < 0.5 ) { a = smoothstep( 1.0, 0.55, abs( vP.x ) ) * smoothstep( 1.0, 0.8, abs( vP.y ) ) * ( 0.35 + 0.5 * f ); c = vec3( 0.28 ); }
      else if ( vM.x < 1.5 ) {
        // Scorch: sooty heart, rays thrown outwards.
        float ray = texture2D( uNoise, vec2( an * 0.60 + vM.y * 3.0, 0.13 + vM.y ) ).g;
        a = smoothstep( 1.0, 0.10, r * ( 1.25 - 0.55 * ray ) + ( n - 0.5 ) * 0.7 ) * ( 0.72 + 0.4 * f ) * smoothstep( 1.0, 0.85, r ); c = vec3( 0.10, 0.09, 0.085 );
      } else if ( vM.x < 2.5 ) {
        float e = r + ( n - 0.5 ) * 0.9; a = smoothstep( 0.70, 0.60, e );
        vec2 cl = floor( vP * 7.0 ); float h = fract( sin( dot( cl + vM.y * 50.0, vec2( 12.9898, 78.233 ) ) ) * 43758.5 );
        a = max( a, smoothstep( 0.42 * h, 0.42 * h - 0.12, length( fract( vP * 7.0 ) - 0.5 ) ) * step( 0.72, h ) * smoothstep( 0.98, 0.8, r ) );
        c = mix( vec3( 0.36, 0.025, 0.02 ), vec3( 0.22, 0.012, 0.012 ), smoothstep( 0.6, 0.2, e ) );
      } else if ( vM.x < 3.5 ) {
        // Bullet hole: dark pit inside a pale chipped rim (values above 1 brighten).
        float ch = 0.62 + 0.30 * cos( an * 3.0 + vM.y * 40.0 ) * cos( an * 5.0 + vM.y * 17.0 );
        float chip = smoothstep( ch, ch - 0.14, r ), pit = smoothstep( 0.34, 0.22, r );
        gl_FragColor = vec4( mix( mix( vec3( 1.0 ), vec3( 1.42, 1.38, 1.30 ) * ( 0.75 + 0.45 * f ), chip ), vec3( 0.07 ), pit ), 1.0 );
        return;
      } else { a = smoothstep( 1.0, 0.4, r + ( n - 0.5 ) ) * 0.6; c = vec3( 0.3 ); }
      gl_FragColor = vec4( mix( vec3( 1.0 ), c, clamp( a, 0.0, 1.0 ) ), 1.0 );
    } else if ( uFx > 4.5 ) {
      float e = length( max( abs( vR.xy ) - vM.xy * 0.86, 0.0 ) ) / ( vM.w + min( vM.x, vM.y ) * 0.14 );
      gl_FragColor = vec4( vec3( 1.0 - vM.z * ( 1.0 - smoothstep( 0.0, 1.0, e ) ) ), 1.0 );
    } else {
      float a, k = 0.35;
      if ( vM.x < -0.5 ) a = ( 1.0 - vP.x * vP.x ) * ( 1.0 - vP.y * vP.y ) * vC.a * 0.26;
      else {
        float r = length( vP ), ring = smoothstep( 0.26, 0.0, abs( r - 0.72 ) ) + smoothstep( 0.35, 0.0, r ) * step( vM.x, 0.35 );
        a = ring * ( 1.0 - vM.x ) * vC.a * 0.17; k = 0.3;
      }
      if ( a < 0.005 ) discard;
      gl_FragColor = vec4( vC.rgb * a, a * k );
    }
  }`;
const fxMaterial = (kind, uniforms, extra) => rawMaterial('fx', FX_VS, FX_FS, {
  ...globalUniforms(), uFx: { value: kind }, uPx: { value: 0.002 }, uWind: { value: 0 }, uSelf: { value: 1 }, uLight: { value: new THREE.Color(1, 1, 1) }, uFl: { value: new THREE.Vector4() },
  uPuff: { value: null }, uPrev: { value: null }, uNoise: { value: noiseTex }, uRes: { value: new THREE.Vector2() }, uSunV: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color() }, ...uniforms,
}, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, ...extra });

// ---------- glows ----------
export function createGlows(G, capacity = 3072) {
  const pos = new Float32Array(capacity * 4), col = new Float32Array(capacity * 4);
  const g = quad(), aP = dyn(pos, 4), aC = dyn(col, 4);
  g.setAttribute('aPos', aP); g.setAttribute('aCol', aC);
  g.instanceCount = 0;
  const m = fxMaterial(0, {}, { blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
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
    // Marine Drive's promenade lamps become the necklace, each with its reflection in the bay.
    necklace(W) {
      if (!W?.map) return;
      const sea = (x, z) => !W.map.isLand(x, z);
      const n = top;
      for (let i = 0; i < n; i++) {
        const k = i * 4, x = pos[k], y = pos[k + 1], z = pos[k + 2];
        if (col[k + 3] !== 1 || Math.abs(y - 4.6) > 0.3 || x > -200 || z > 420) continue;
        let best = null;
        for (let a = 0; a < 24; a++) for (let d = 6; d <= 44; d += 2) { const t = (a / 24) * Math.PI * 2; if (sea(x + Math.cos(t) * d, z + Math.sin(t) * d)) { if (!best || d < best.d) best = { d, sx: 0, sz: 0 }; if (d <= best.d + 4) { best.sx += Math.cos(t); best.sz += Math.sin(t); } break; } }
        if (!best) continue;
        col[k + 3] = 2;
        const j = top < capacity ? top++ : -1; if (j < 0) return;
        const m = j * 4, an = (Math.atan2(best.sz, best.sx) / (Math.PI * 2) + 1) % 1;
        pos[m] = x; pos[m + 1] = -1.3 /* the sea stands at -1.55 */; pos[m + 2] = z; pos[m + 3] = best.d + 3;
        col[m] = 1.5; col[m + 1] = 0.98; col[m + 2] = 0.46; col[m + 3] = 3 + Math.min(0.999, an);
      }
      lo = 0; hi = top;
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
  surf: { n: 3, life: [0.3, 0.7], size: [0.18, 0.4], grow: 1.4, speed: [1.0, 3.0], up: 1.4, grav: -5, drag: 1.2, color: [0.46, 0.50, 0.54], alpha: 0.26, add: 0, shape: 0 }, // the sea breaking on the wall (index.js)
  // Used by combat/fx.js: exact velocities, no scatter. Tracer streaks are 5 m long, others 2.5 m at most.
  tracer: { n: 1, life: [1, 1], size: [0.022, 0.022], grow: 0, speed: [1, 1], up: 0, grav: 0, drag: 0, color: [34.0, 19.0, 7.0], alpha: 0.95, add: 1, shape: 1 },
  muzzle: { n: 1, life: [0.05, 0.05], size: [1, 1], grow: 0, speed: [0, 0], up: 0, grav: 0, drag: 0, color: [14.0, 7.5, 2.6], alpha: 1, add: 1, shape: 4 },
  flashball: { n: 1, life: [0.12, 0.12], size: [1, 1], grow: 0, speed: [0, 0], up: 0, grav: 0, drag: 0, color: [9.0, 5.0, 2.0], alpha: 1, add: 1, shape: 5 },
};

export function createParticles(G, capacity = 1600) {
  const N = capacity;
  // Simulated state, then the sorted copies the GPU sees.
  const P = new Float32Array(N * 4), Cl = new Float32Array(N * 4), Ms = new Float32Array(N * 4), vel = new Float32Array(N * 3), spin = new Float32Array(N);
  const life = new Float32Array(N), max = new Float32Array(N), base = new Float32Array(N), grow = new Float32Array(N), grav = new Float32Array(N), drag = new Float32Array(N), alpha = new Float32Array(N), floor = new Float32Array(N), trail = new Float32Array(N), haze = new Uint8Array(N); // haze: 1 = a soft puff off a tyre
  const ALL = [[P, 4], [Cl, 4], [Ms, 4], [vel, 3], [spin, 1], [life, 1], [max, 1], [base, 1], [grow, 1], [grav, 1], [drag, 1], [alpha, 1], [floor, 1], [trail, 1], [haze, 1]];
  const uP = new Float32Array(N * 4), uC = new Float32Array(N * 4), uM = new Float32Array(N * 4), uV = new Float32Array(N * 3), order = new Uint16Array(N), slot = new Uint16Array(N), BINS = 512, bin = new Uint16Array(BINS + 1);
  const g = quad(), A = [dyn(uP, 4), dyn(uC, 4), dyn(uM, 4), dyn(uV, 3)];
  g.setAttribute('aPos', A[0]); g.setAttribute('aCol', A[1]); g.setAttribute('aMisc', A[2]); g.setAttribute('aVel', A[3]);
  g.instanceCount = 0;
  const m = fxMaterial(1, { uPuff: { value: makePuffTexture() }, uPrev: ssr.uPrev }, { blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 1005; mesh.matrixAutoUpdate = false;
  G.scene.add(mesh);
  let live = 0, soft = 0, ms = 0; const trails = [];
  const R = G.rng.fx;
  const move = (a, b) => { for (let q = 0; q < ALL.length; q++) { const arr = ALL[q][0], n = ALL[q][1]; for (let i = 0; i < n; i++) arr[a * n + i] = arr[b * n + i]; } };
  // One particle, everything given, nothing allocated: for what is made every step (vehicles/wheelfx.js).
  // shape 6 is a soft puff that grows by `grow` over its life and drifts off with the wind; 3 is a drop or a grain.
  function puff(shape, x, y, z, vx, vy, vz, size, more, secs, a, r, g, b, gr, dr) {
    if (live >= N) return;
    const i = live++, p = i * 4, v = i * 3, hz = shape === 6 ? 1 : 0;
    P[p] = x; P[p + 1] = y; P[p + 2] = z; vel[v] = vx; vel[v + 1] = vy; vel[v + 2] = vz;
    life[i] = 0; max[i] = secs; base[i] = size; grow[i] = more; grav[i] = gr; drag[i] = dr; trail[i] = 0; alpha[i] = a; haze[i] = hz; soft += hz;
    spin[i] = hz ? (R.next() - 0.5) * 0.7 : 0; floor[i] = hz ? -100 : y - 0.03;
    Cl[p] = r; Cl[p + 1] = g; Cl[p + 2] = b; Ms[p] = R.next() * 6.28; Ms[p + 1] = shape + R.next() * 0.98; Ms[p + 2] = 0;
  }
  // An explosion, drawn in layers: a white-hot core, many small tongues of flame thrown up and
  // out, black smoke that rolls up through them, a skirt of dust, embers, and burning wreckage
  // trailing smoke. Callers ask for a large burst of 'fire' and get all of it.
  function blast(x, y, z, r) {
    const k = r / 7, L = (o) => ({ layer: true, ...o });
    emit('flashball', x, y + 0.9 * k, z, L({ size: 3.4 * k, life: 1.6, grow: 5 * k }));
    emit('fire', x, y + 0.2, z, L({ count: 22, size: 3.0 * k, speed: 3.6 * k, up: 1.7, life: 1.25, off: 1.2 * k, drag: 2.4 }));
    emit('fire', x, y + 0.6 * k, z, L({ count: 34, size: 1.7 * k, speed: 9 * k, up: 3.0, life: 1.35, off: 1.7 * k, drag: 2.6 }));
    emit('smoke', x, y + k, z, L({ count: 26, size: 2.8 * k, speed: 4.2 * k, up: 3.0, life: 1.5, off: 1.5 * k, drag: 1.2, color: 0x2b2825, alpha: 1.45, grow: 1.1 * k }));
    emit('dust', x, y - 0.4, z, L({ count: 18, size: 1.6 * k, speed: 7 * k, up: 0.3, life: 1.2, off: 1.2 * k, drag: 2.2, alpha: 0.8 }));
    emit('embers', x, y, z, L({ count: 46, speed: 2.2 * k }));
    emit('debris', x, y, z, L({ count: 12, size: 1.7, speed: 1.6 * k, up: 2.0, color: 0x15120f, life: 1.4, trail: 1 }));
  }
  function emit(kind, x, y, z, o = {}) {
    const K = KINDS[kind];
    if (!K) return;
    if (kind === 'fire' && !o.layer && (o.count ?? 0) > 16 && (o.size ?? 1) > 1.2) return blast(x, y, z, o.radius ?? 7);
    if (kind === 'smoke' && !o.layer && (o.count ?? 0) > 12 && (o.size ?? 1) > 1.2) return; // the blast brought its own
    const count = Math.min(o.count ?? K.n, 80);
    const dir = o.dir, dx = o.dirX ?? dir?.x ?? 0, dy = o.dirY ?? dir?.y ?? 0, dz = o.dirZ ?? dir?.z ?? 0;
    const spread = o.spread ?? 1, scale = o.size ?? o.scale ?? 1, exact = o.vx !== undefined;
    const burst = !o.layer && K.shape === 0 && scale > 1.2 && count > 8; // an explosion rather than a trickle
    if (o.color !== undefined) tmpC.set(o.color);
    for (let c = 0; c < count; c++) {
      let i = live;
      if (live < N) live++; else i = Math.floor(R.next() * N);
      if (haze[i]) { haze[i] = 0; soft--; } // the slot of another one, or left over
      const a = R.next() * Math.PI * 2, e = R.next(), sp = R.range(K.speed[0], K.speed[1]) * (o.speed ?? 1);
      const s = Math.sqrt(1 - e * e) * spread, off = o.off ? o.off * R.next() : burst ? scale * 0.45 * R.next() : 0.08 * scale;
      vel[i * 3] = exact ? o.vx : Math.cos(a) * s * sp + dx * sp; vel[i * 3 + 1] = exact ? o.vy : e * K.up * (o.up ?? 1) * (burst ? 1.6 : 1) + dy * sp; vel[i * 3 + 2] = exact ? o.vz : Math.sin(a) * s * sp + dz * sp;
      P[i * 4] = exact ? x : x + Math.cos(a) * off; P[i * 4 + 1] = y + (burst || o.off ? off * e : 0); P[i * 4 + 2] = exact ? z : z + Math.sin(a) * off;
      life[i] = 0; max[i] = R.range(K.life[0], K.life[1]) * (o.life ?? 1) * (burst && !K.add ? 1.7 : 1);
      base[i] = R.range(K.size[0], K.size[1]) * scale; grow[i] = o.grow ?? K.grow * scale; grav[i] = K.grav; drag[i] = o.drag ?? (burst ? K.drag + 1.8 : K.drag); trail[i] = o.trail ?? 0;
      alpha[i] = K.alpha * (o.alpha ?? 1); spin[i] = K.shape === 0 ? R.range(-0.5, 0.5) : R.range(-9, 9);
      floor[i] = K.shape === 0 || exact ? -100 : Math.min(y, (G.world?.groundY?.(x, z) ?? 0) + 0.03);
      const j = 0.8 + R.next() * 0.4, k = o.color !== undefined ? (K.add ? 2.6 : 1) : 0;
      Cl[i * 4] = (k ? tmpC.r * k : K.color[0]) * j; Cl[i * 4 + 1] = (k ? tmpC.g * k : K.color[1]) * j; Cl[i * 4 + 2] = (k ? tmpC.b * k : K.color[2]) * j;
      Ms[i * 4] = R.next() * 6.28; Ms[i * 4 + 1] = K.shape + R.next() * 0.98; Ms[i * 4 + 2] = K.add;
    }
    // Companions that callers never have to ask for.
    if (kind === 'blood') emit('mist', x, y, z, { count: Math.min(4, 1 + count / 4 | 0), dirX: dx, dirY: dy, dirZ: dz });
  }
  return {
    emit, puff,
    get soft() { return soft; }, get ms() { return ms; },
    // light = sky ambient; o = { sunV, sunC, fl, w, h } from the renderer.
    frame(dt, light, cam, o) {
      if (!live) { mesh.visible = false; g.instanceCount = 0; return; }
      const t0 = performance.now(), u = m.uniforms; u.uLight.value.copy(light); u.uSunV.value.copy(o.sunV); u.uSunC.value.copy(o.sunC); u.uFl.value.copy(o.fl); u.uRes.value.set(o.w, o.h); u.uSelf.value = o.self;
      const wx = G.weather.wind * 1.6, bx = 0.35 + G.weather.wind * 2.6, bz = G.weather.wind * 1.2, e = cam.matrixWorldInverse.elements;
      for (let i = 0; i < live; i++) {
        const t = life[i] / max[i];
        if (t >= 1) { live--; if (haze[i]) { haze[i] = 0; soft--; } if (i < live) { move(i, live); i--; } continue; } // tested before ageing, so a one-frame flash is always seen
        const k = Math.max(0, 1 - drag[i] * dt), p = i * 4, v = i * 3, puff = Ms[p + 1] < 1;
        if (haze[i]) { // slows down to the speed of the wind, spreads fast at first, and thins out as it spreads
          const q = 1 - t;
          P[p + 3] = base[i] + grow[i] * (1 - q * q * q); Cl[p + 3] = alpha[i] * Math.min(1, 0.45 + t * 9) * q * Math.sqrt(q); Ms[p + 3] = t; Ms[p] += spin[i] * dt; life[i] += dt;
          vel[v] = bx + (vel[v] - bx) * k; vel[v + 1] = vel[v + 1] * k + grav[i] * dt; vel[v + 2] = bz + (vel[v + 2] - bz) * k;
          P[p] += vel[v] * dt; P[p + 1] += vel[v + 1] * dt; P[p + 2] += vel[v + 2] * dt;
          continue;
        }
        P[p + 3] = Math.max(0.004, base[i] + grow[i] * life[i] * (1 - 0.3 * t));
        Cl[p + 3] = alpha[i] * (puff ? Math.min(1, Ms[p + 2] ? t * 14 + 0.5 : t * 7 + 0.15) * (1 - t * t) : 1 - t * t * t);
        Ms[p + 3] = t;
        life[i] += dt;
        vel[v] = vel[v] * k + (puff ? wx * dt : 0); vel[v + 1] = vel[v + 1] * k + grav[i] * dt; vel[v + 2] *= k;
        if (life[i] > dt * 1.01 || !Ms[p + 2]) { P[p] += vel[v] * dt; P[p + 1] += vel[v + 1] * dt; P[p + 2] += vel[v + 2] * dt; }
        if (P[p + 1] < floor[i]) { P[p + 1] = floor[i]; vel[v] *= 0.5; vel[v + 2] *= 0.5; vel[v + 1] *= -0.3; spin[i] *= 0.4; }
        Ms[p] += spin[i] * dt;
        if (trail[i] && t < 0.75 && dt > 0 && trails.length < 48 && Math.hypot(vel[v], vel[v + 1], vel[v + 2]) > 1.5) trails.push(P[p], P[p + 1], P[p + 2], t);
      }
      for (let i = 0; i < trails.length; i += 4) {
        emit('smoke', trails[i], trails[i + 1], trails[i + 2], { count: 1, size: 0.36, speed: 0.3, up: 0.3, life: 0.32, color: 0x2e2a26, alpha: 0.9 });
        if (trails[i + 3] < 0.35) emit('fire', trails[i], trails[i + 1], trails[i + 2], { count: 1, size: 0.34, speed: 0.3, life: 0.4 });
      }
      trails.length = 0;
      g.instanceCount = live; mesh.visible = live > 0;
      if (!live) return;
      // Far to near, so smoke in front really covers the fire behind it: a counting sort over depth on a log scale.
      bin.fill(0);
      for (let i = 0; i < live; i++) { const p = i * 4, d = -(e[2] * P[p] + e[6] * P[p + 1] + e[10] * P[p + 2] + e[14]), b = d <= 0 ? BINS - 1 : Math.max(0, BINS - 1 - (Math.log2(1 + d) * 60 | 0)); slot[i] = b; bin[b + 1]++; }
      for (let b = 0; b < BINS; b++) bin[b + 1] += bin[b];
      for (let i = 0; i < live; i++) order[bin[slot[i]]++] = i;
      for (let n = 0; n < live; n++) {
        const i = order[n];
        for (let c = 0; c < 4; c++) { uP[n * 4 + c] = P[i * 4 + c]; uC[n * 4 + c] = Cl[i * 4 + c]; uM[n * 4 + c] = Ms[i * 4 + c]; }
        for (let c = 0; c < 3; c++) uV[n * 3 + c] = vel[i * 3 + c];
      }
      for (const a of A) range(a, 0, live);
      ms = performance.now() - t0;
    },
    get count() { return live; },
  };
}

// ---------- decals (multiplied over whatever is underneath, so they need no lighting) ----------
const DECAL = { skid: 0, scorch: 1, blood: 2, bullet: 3, oil: 4 };
export function createDecals(G, capacity = 640) {
  const a = new Float32Array(capacity * 4), b = new Float32Array(capacity * 4), n = new Float32Array(capacity * 2);
  const g = quad(), A = dyn(a, 4), B = dyn(b, 4), Nw = dyn(n, 2);
  g.setAttribute('aPos', A); g.setAttribute('aCol', B); g.setAttribute('aMisc', Nw);
  g.instanceCount = 0;
  const m = fxMaterial(2, {}, { polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide, forceSinglePass: true, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor });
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

// ---------- contact shade ----------
// A soft dark patch under every vehicle and person near the camera: one draw call. It says
// "this stands on the ground" in open shade, at night and in rain, where there is no sun shadow.
export function createContacts(G, capacity = 160) {
  const a = new Float32Array(capacity * 4), b = new Float32Array(capacity * 4);
  const g = quad(), A = dyn(a, 4), B = dyn(b, 4);
  g.setAttribute('aPos', A); g.setAttribute('aCol', B); g.instanceCount = 0;
  const m = fxMaterial(5, {}, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide, forceSinglePass: true, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 985; mesh.matrixAutoUpdate = false;
  G.scene.add(mesh);
  let n = 0; const under = new WeakMap();
  const put = (c, p, heading, hx, hz, k, soft, far) => {
    if (n >= capacity) return;
    const d = Math.hypot(p.x - c.x, p.z - c.z);
    if (d > far) return;
    // The ground under a thing is looked up again only once it has moved a hand's width.
    let e = under.get(p); if (!e) under.set(p, (e = { x: 1e9, z: 0, y: 0 }));
    if (Math.abs(p.x - e.x) + Math.abs(p.z - e.z) > 0.12) { e.x = p.x; e.z = p.z; e.y = G.world?.groundY?.(p.x, p.z) ?? 0; }
    const y = e.y;
    k *= Math.min(1, (1 - d / far) * 3) * Math.max(0, 1 - Math.max(0, p.y - y) / 1.2);
    if (k < 0.02) return;
    const i = n++ * 4;
    a[i] = p.x; a[i + 1] = y + 0.016; a[i + 2] = p.z; a[i + 3] = heading; b[i] = hx; b[i + 1] = hz; b[i + 2] = k; b[i + 3] = soft;
  };
  return {
    frame(cam) {
      const c = cam.position; n = 0;
      for (const v of G.vehicles) if (v.pos && !v.spec?.water) { const two = v.spec?.twoWheeler; put(c, v.pos, v.heading ?? 0, two ? 0.16 : v.hx ?? 0.8, v.hz ?? 2, two ? 0.6 : 0.80, two ? 0.3 : 0.55, 90); }
      const pl = G.player; if (pl.mode === 'foot') put(c, pl.pos, 0, 0.15, 0.15, 0.62, 0.36, 90);
      for (const p of G.peds) if (p.pos && !p.vehicle) put(c, p.pos, 0, 0.15, 0.15, 0.62, 0.36, 60);
      mesh.visible = n > 0; g.instanceCount = n;
      if (n) { range(A, 0, n); range(B, 0, n); }
    },
    get count() { return n; },
  };
}

// ---------- rain ----------
export function createRain(G, quality) {
  const N = { low: 1400, med: 2600, high: 2400 }[quality] || 2600, HEAVY = Math.round(N * 1.5), M = { low: 250, med: 500, high: 420 }[quality] || 500;
  const s = G.rng.fx;
  const mk = (n, kind) => {
    const g = quad(), seed = new Float32Array(n * 4);
    for (let i = 0; i < seed.length; i++) seed[i] = s.next();
    g.setAttribute('aPos', new THREE.InstancedBufferAttribute(seed, 4));
    g.instanceCount = n;
    const m = fxMaterial(kind, {}, { side: THREE.DoubleSide, forceSinglePass: true, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.visible = false; mesh.renderOrder = 1020;
    G.scene.add(mesh);
    return mesh;
  };
  const streaks = mk(HEAVY, 3), splash = mk(M, 4), pair = [streaks, splash], drift = { x: 0, z: 0, t: 0 };
  return {
    frame(light) {
      const on = G.weather.rain > 0.02;
      streaks.visible = on; splash.visible = on;
      if (!on) return;
      // A storm's wind comes in gusts. The distance it has carried the rain is summed, so a gust never makes the drops jump.
      streaks.geometry.instanceCount = G.weather.severe > 0 ? HEAVY : N;
      const W = G.weather, t = G.time.t, sev = W.severe, wind = W.wind * (1 + sev * (0.75 + 0.45 * Math.sin(t * 0.7) + 0.3 * Math.sin(t * 1.9 + 1.3))), dt = Math.min(0.1, Math.max(0, t - drift.t));
      drift.t = t; drift.x = (drift.x + (1.1 + wind * 4.5) * dt) % 34; drift.z = (drift.z + wind * 2 * dt) % 34;
      for (const m of pair) { m.material.uniforms.uFl.value.set(drift.x, 0, drift.z, sev); m.material.uniforms.uWind.value = wind; m.material.uniforms.uLight.value.copy(light).multiplyScalar(0.5); }
    },
  };
}

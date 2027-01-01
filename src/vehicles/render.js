// Vehicle rendering, four levels of detail, each one InstancedMesh per *type* whatever the traffic:
//   0 near   the full body, its glass, separate wheels: the player's own and the FULL_MAX nearest within LOD_FULL metres
//   1 close  the same car with half the segments (same panels, lamps, cabin, glass, turning wheels), out to LOD_CLOSE
//   2 mid    about 1500 triangles, wheels and windows baked in; also casts the shadow of near, close and mid
//   3 far    about 250 triangles (far.js), beyond LOD_MID or past the MID_MAX nearest.
// A vehicle outside the picture only casts its shadow. Damage, lamps, the open door, occupants and char are per-instance attributes read by the shader.
import * as THREE from 'three';
import { SHAPES, FLOOR, buildCar } from './cars.js';
import { FAST_LAMPS } from './fast.js';
import { buildBoat, buildYacht } from './boats.js';
import { buildAuto, buildBus, buildScooter, buildBike, buildWheel, BUS } from './others.js';
import { SPECS } from './specs.js';
import { FOLK, occupantOf } from '../player/occupant.js';
import { SKIN, lin } from '../player/looks.js';
import { SEA_Y } from './physics.js';
import { HALF, M, mat } from './geo.js';
import { farCar, farAuto, farBus, farTwo } from './far.js';
import { buildSignAtlas, SIGNS } from './signs.js';

const CAP = 72, LOD_FULL = 9, LOD_CLOSE = 32, LOD_MID = 58, FULL_MAX = 2, CLOSE_MAX = 24, MID_MAX = 18;
const FARGLASS = mat(0x0a0e12, 0.07, 0, 0, 16); // part 16: left out of the shadow
// How deep a dent looks for a stored one: a single hard crash (0.2) already shows, a brush with a dustbin hardly does.
const shown = (d) => { if (!(d > 0)) return 0; const t = Math.min(1, d / 0.14); return Math.min(1, Math.sqrt(d)) * t * t * (3 - 2 * t); };
const pack = (d, at) => Math.round(shown(d) * 200) + 0.5 + 0.45 * Math.max(-1, Math.min(1, at || 0));
// vbend() of the shader, for the few things that are placed on the body from here. D is the packed iDent.
const tri = (x) => Math.abs(x - Math.floor(x) - 0.5) * 2, c01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x), ss = (a, b, x) => { const t = c01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function bend(s, D, out) {
  const { x, y, z } = out, ux = x / s.hx, uy = y / s.height, uz = z / s.hz, d = D.map((q) => Math.floor(q) * 0.005), a = D.map((q) => (q - Math.floor(q) - 0.5) / 0.45);
  const e = [c01((-uz - 0.3) / 0.68), c01((uz - 0.34) / 0.68)], l = [0, 1].map((i) => 1 - (0.25 + 0.45 * Math.abs(a[i])) * ss(0.2, 1.3, Math.abs(ux - a[i])));
  const w0 = d[0] * e[0] ** 1.5 * l[0], w1 = d[1] * e[1] ** 1.5 * l[1], ends = w0 + w1, side = (i, u) => d[i] * ss(0.3, 0.72, u) * Math.exp(-(((uz - a[i]) * 2.1) ** 2));
  const f = [0, 1].map((i) => d[i] * (1 - Math.abs(e[i] * 2 - 1)) * l[i]), n = tri(x * 1.9 + y * 1.3 + 0.2) * tri(z * 1.7 - y * 1.1 + x * 0.6), lid = ss(0.34, 0.46, uy) * (1 - ss(0.62, 0.76, uy)) * (s.height <= 2.6 ? 1 : 0);
  out.z = z + (w0 - w1) * Math.min(s.hz * 0.34, 0.72) * (0.8 + 0.4 * tri(x * 1.6 + 0.3));
  out.y = y + lid * (Math.min(0.36, s.hz * 0.17) * (f[0] + 0.7 * f[1]) * (0.75 + 0.5 * tri(x * 1.1 + 0.15)) + (n - 0.3) * 0.14 * ends - 0.05 * ends);
  out.x = x + Math.sign(x) * ss(0.45, 0.72, Math.abs(ux)) * (n - 0.25) * 0.14 * ends + (side(2, -ux) - side(3, ux)) * 0.34 * (0.7 + 0.6 * tri(z * 1.4 + y * 0.9)) * (1 - 0.6 * ss(0.6, 0.85, uy));
  return out;
}
const dyn = (n, k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; };

const FOLK_LIN = FOLK.map((h) => new THREE.Vector3(...lin(h))), SKIN_LIN = SKIN.map((h) => new THREE.Vector3(...lin(h)));
const VERT_PARS = /* glsl */`
attribute vec4 aMat; attribute vec3 aDoor;
attribute vec3 iPaint; attribute vec4 iDent; attribute vec4 iState; attribute vec4 iLamp;
uniform vec3 uHalf; uniform vec3 uSunW;
varying vec4 vMatv; varying vec3 vPaintC; varying vec3 vLocal; varying vec4 vStateV; varying vec4 vLampV; varying float vDent;
float vtri( float x ) { return abs( fract( x ) - 0.5 ) * 2.0; }
// iDent holds front, rear, left and right: the depth in 1/200ths, and in the fraction where along that side the blow landed.
vec2 dentE( vec3 u ) { return clamp( vec2( - u.z - 0.3, u.z - 0.34 ) / 0.68, 0.0, 1.0 ); } // 0 at the cabin, 1 at the end of the nose or tail
vec2 dentL( vec3 u, vec4 a ) { return 1.0 - ( 0.25 + 0.45 * abs( a.xy ) ) * smoothstep( 0.2, 1.3, abs( u.x - a.xy ) ); }
vec4 dentW( vec3 p ) {
  vec4 d = floor( iDent ) * 0.005, a = ( fract( iDent ) - 0.5 ) / 0.45; vec3 u = p / uHalf;
  vec2 e = dentE( u ), r = ( u.z - a.zw ) * 2.1;
  return d * vec4( e * sqrt( e ) * dentL( u, a ), smoothstep( 0.3, 0.72, vec2( - u.x, u.x ) ) * exp( - r * r ) );
}
// Bent metal: the end pushed in, the bonnet or boot lid folded up over it, the wings buckled, a flank stove in.
// bend() in this file is the same sum for number plates, lamps and wheels: keep the two alike.
vec3 vbend( vec3 p ) {
  vec4 w = dentW( p ); vec3 u = p / uHalf;
  vec4 d = floor( iDent ) * 0.005, a = ( fract( iDent ) - 0.5 ) / 0.45;
  vec2 f = d.xy * ( 1.0 - abs( dentE( u ) * 2.0 - 1.0 ) ) * dentL( u, a );
  float n = vtri( p.x * 1.9 + p.y * 1.3 + 0.2 ) * vtri( p.z * 1.7 - p.y * 1.1 + p.x * 0.6 ), ends = w.x + w.y;
  float lid = smoothstep( 0.34, 0.46, u.y ) * ( 1.0 - smoothstep( 0.62, 0.76, u.y ) ) * step( uHalf.y, 2.6 );
  vec3 q = p;
  q.z += ( w.x - w.y ) * min( uHalf.z * 0.34, 0.72 ) * ( 0.8 + 0.4 * vtri( p.x * 1.6 + 0.3 ) );
  q.y += lid * ( min( 0.36, uHalf.z * 0.17 ) * ( f.x + 0.7 * f.y ) * ( 0.75 + 0.5 * vtri( p.x * 1.1 + 0.15 ) ) + ( n - 0.3 ) * 0.14 * ends - 0.05 * ends );
  q.x += sign( p.x ) * smoothstep( 0.45, 0.72, abs( u.x ) ) * ( n - 0.25 ) * 0.14 * ends;
  q.x += ( w.z - w.w ) * 0.34 * ( 0.7 + 0.6 * vtri( p.z * 1.4 + p.y * 0.9 ) ) * ( 1.0 - 0.6 * smoothstep( 0.6, 0.85, u.y ) );
  return q;
}
bool vgone() {
  float part = aMat.w, f = floor( iState.x + 0.5 );
  if ( part > 8.5 && part < 9.5 ) return mod( f, 2.0 ) < 0.5;
  if ( part > 9.5 && part < 10.5 ) return mod( floor( f / 2.0 ), 2.0 ) < 0.5;
  if ( part > 10.5 && part < 11.5 ) return mod( floor( f / 4.0 ), 2.0 ) > 0.5;
  if ( part > 11.5 && part < 12.5 ) return mod( floor( f / 8.0 ), 2.0 ) > 0.5;
  return false;
}
bool vbent() { return dot( iDent, vec4( 1.0 ) ) > 3.0 && ! ( aMat.w > 8.5 && aMat.w < 10.5 ); } // people stay in one piece
vec3 vdeform( vec3 p ) {
  if ( vbent() ) p = vbend( p );
  if ( aDoor.z > 0.5 && iState.w > 0.001 ) {
    float c = cos( iState.w ), s = sin( iState.w ); vec2 q = p.xz - aDoor.xy;
    p.xz = aDoor.xy + vec2( q.x * c + q.y * s, -q.x * s + q.y * c );
  }
  float hf = floor( iState.x + 0.5 ); // a bumper hanging by one end
  if ( aMat.w > 10.5 && aMat.w < 11.5 && mod( floor( hf / 16.0 ), 2.0 ) > 0.5 ) { float k = smoothstep( -0.9, 1.0, p.x / uHalf.x * ( fract( iDent.x ) < 0.5 ? -1.0 : 1.0 ) ); p.y -= 0.3 * k; p.z -= 0.14 * k; }
  if ( aMat.w > 11.5 && aMat.w < 12.5 && mod( floor( hf / 32.0 ), 2.0 ) > 0.5 ) { float k = smoothstep( -0.9, 1.0, p.x / uHalf.x * ( fract( iDent.y ) < 0.5 ? -1.0 : 1.0 ) ); p.y -= 0.3 * k; p.z += 0.14 * k; }
  if ( vgone() ) p = vec3( 0.0, 0.5, 0.0 );
  return p;
}
`;
const VERT_NORMAL = /* glsl */`
#include <beginnormal_vertex>
{
  if ( vbent() && dot( objectNormal, objectNormal ) > 0.5 ) { // the normal of the bent surface: bend two short steps along the panel and cross them
    vec3 t0 = normalize( abs( objectNormal.y ) < 0.9 ? vec3( objectNormal.z, 0.0, - objectNormal.x ) : vec3( 0.0, - objectNormal.z, objectNormal.y ) ), t1 = cross( objectNormal, t0 ), b0 = vbend( position );
    vec3 bn = cross( vbend( position + t0 * 0.03 ) - b0, vbend( position + t1 * 0.03 ) - b0 ); if ( dot( bn, bn ) > 1e-9 ) objectNormal = normalize( bn );
  }
  if ( aDoor.z > 0.5 && iState.w > 0.001 ) { float c = cos( iState.w ), s = sin( iState.w ); objectNormal.xz = vec2( objectNormal.x * c + objectNormal.z * s, -objectNormal.x * s + objectNormal.z * c ); }
}`;
const VERT_POS = /* glsl */`
vec3 transformed = vdeform( position );
vMatv = aMat; vPaintC = iPaint; vLocal = position; vStateV = iState; vLampV = iLamp; { vec4 wd = dentW( position ); vDent = min( 1.0, wd.x + wd.y + wd.z + wd.w ); }
{ // glass cracks at the end that was hit, and at the other only when the whole car is battered
  float cf = floor( iDent.x ), cr = floor( iDent.y ), cm = max( cf, cr );
  if ( cm > 20.0 ) vStateV.y = max( iState.y * mix( cf, cr, smoothstep( -0.1, 0.1, position.z / uHalf.z ) ) / cm, iState.y - 0.55 );
}
`;
// The people built into the body wear what their full selves do (player/occupant.js): above the ten flag bits
// iState.x carries the driver's shirt (5 bits) and skin (3), then the passenger's shirt (5; 31 leaves it alone).
const FOLK_PARS = `uniform vec3 uFolk[ ${FOLK.length} ]; uniform vec3 uSkins[ ${SKIN.length} ];\n`;
const VERT_FOLK = VERT_POS + /* glsl */`
{
  float fk = floor( iState.x / 1024.0 ); vStateV.x = iState.x - fk * 1024.0;
#ifdef USE_COLOR
  if ( aMat.w > 8.5 && aMat.w < 10.5 ) {
    bool cloth = abs( aMat.y - 0.85 ) < 0.008, bare = abs( aMat.y - 0.6 ) < 0.008, drv = aMat.w < 9.5;
    float top = drv ? mod( fk, 32.0 ) : floor( fk / 256.0 );
    if ( cloth && top < ${FOLK.length}.0 - 0.5 ) vColor.rgb = uFolk[ int( top + 0.5 ) ];
    else if ( bare && drv ) vColor.rgb = uSkins[ int( mod( floor( fk / 32.0 ), 8.0 ) + 0.5 ) ];
  }
#endif
}
`;
const DEPTH_POS = VERT_POS + /* glsl */`
if ( aMat.w > 15.5 ) transformed = vec3( 0.0, 0.5, 0.0 );
transformed *= vec3( 0.94, 0.975, 0.98 ); // cast from just inside the skin
`;
// Panels are wound either way, so offset the shadow lookup along whichever normal faces the sun.
const VERT_SHADOW = /* glsl */`
if ( dot( transformedNormal, ( viewMatrix * vec4( uSunW, 0.0 ) ).xyz ) < 0.0 ) transformedNormal = - transformedNormal;
#include <shadowmap_vertex>`;
const FRAG_PARS = /* glsl */`
uniform float uNightV; uniform float uWetV; uniform vec3 uHalf;
varying vec4 vMatv; varying vec3 vPaintC; varying vec3 vLocal; varying vec4 vStateV; varying vec4 vLampV; varying float vDent;
float fh( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float fn( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( fh( i ), fh( i + vec2( 1, 0 ) ), f.x ), mix( fh( i + vec2( 0, 1 ) ), fh( i + 1.0 ), f.x ), f.y ); }
// Folds too fine for the mesh: ridges of crushed sheet metal, in metres of height.
float fold( vec3 p, float k ) { vec2 q = vec2( p.x + p.y * 0.6, p.z + p.y * 0.8 ); float a = 1.0 - abs( 2.0 * fn( q * vec2( 3.3, 4.6 ) + 3.0 ) - 1.0 ), b = 1.0 - abs( 2.0 * fn( q.yx * vec2( 9.0, 7.0 ) + 11.0 ) - 1.0 ); return k * ( a * a * 0.045 + b * b * 0.012 ); }
`;

// What polished paint and glass see: the sharp sky with its clouds, a stepped skyline, the sunlit road.
// Goes in after the shared lighting, so it replaces the blurred environment for these surfaces.
const mirror = (normal, out) => /* glsl */`
#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
{
  vec3 mR = transformDirectionByInverseViewMatrix( reflect( - geometryViewDir, ${normal} ), viewMatrix ), mP = sbWorldPos( vViewPosition );
  float mOpen = smoothstep( 0.15, 1.0, sbOcc ), mA = atan( mR.x, mR.z ) * 7.0 + mP.z * 0.05 + mP.x * 0.05, mB = fh( vec2( floor( mA ), 3.0 ) );
  float mH = mix( 0.40, 0.045, mOpen ) * ( 0.45 + 1.1 * mB ) + 0.1 * uNightV * mB, mW = max( 0.012, fwidth( mR.y ) );
  vec3 mSky = textureLod( envMap, envMapRotation * normalize( vec3( mR.x, max( mR.y, 0.2 ), mR.z ) ), 0.0 ).rgb * envMapIntensity;
  vec2 mC = mR.xz / ( max( mR.y, 0.0 ) + 0.22 );
  float mN = fn( mC * vec2( 3.1, 3.7 ) + 7.0 ) * 0.62 + fn( mC * vec2( 8.3, 9.1 ) ) * 0.38;
  mN = mix( mN, 0.5, smoothstep( 0.05, 0.3, max( fwidth( mC.x ), fwidth( mC.y ) ) ) ); // clouds squeezed small by a tight curve would only sparkle
  mSky *= mix( 0.5, 1.6, smoothstep( 0.36, 0.66, mN ) ) * mix( 1.15, 0.75, smoothstep( 0.1, 0.8, mR.y ) );
  vec3 mRoad = irradiance * vec3( 0.05, 0.049, 0.047 ) + sbSunC * 0.012, mWall = mRoad * ( 0.35 + 0.6 * fh( vec2( floor( mA ), 8.0 ) ) );
  // By night the skyline is lit windows and lamps, run together where they are too small to draw.
  vec2 mG = vec2( mA * 5.0, mR.y * 55.0 ), mI = fract( mG ); float mL = max( fwidth( mR.y ) * 55.0, fwidth( mR.x ) * 25.0 );
  float mWin = step( 0.62, fh( floor( mG ) + 11.0 ) ) * step( 0.25, mI.x ) * step( 0.3, mI.y );
  mWall += uNightV * vec3( 1.0, 0.64, 0.32 ) * 0.9 * mix( mWin, 0.2, smoothstep( 0.4, 1.2, mL ) );
  mRoad = mix( mRoad, mSky * 0.45, exp( mR.y * 22.0 ) * 0.6 ); // the far road is hazy and shines
  ${out} = mix( mR.y < 0.0 ? mRoad : mWall, mSky, smoothstep( mH - mW, mH + mW, mR.y ) );
}
#endif`;

export function createVehicleRenderer(G) {
  const uniforms = { uNightV: { value: 0 }, uWetV: { value: 0 }, uSunW: { value: new THREE.Vector3(0, 1, 0) } };
  const built = {};
  const types = {};

  const patch = (mt, half, glass) => {
    mt.onBeforeCompile = (sh) => {
      sh.uniforms.uHalf = { value: half }; sh.uniforms.uNightV = uniforms.uNightV; sh.uniforms.uWetV = uniforms.uWetV; sh.uniforms.uSunW = uniforms.uSunW;
      sh.uniforms.uFolk = { value: FOLK_LIN }; sh.uniforms.uSkins = { value: SKIN_LIN };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + FOLK_PARS + VERT_PARS)
        .replace('#include <beginnormal_vertex>', VERT_NORMAL).replace('#include <begin_vertex>', VERT_FOLK).replace('#include <shadowmap_vertex>', VERT_SHADOW);
      let f = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_PARS);
      if (!glass) {
        f = f.replace('#include <color_fragment>', /* glsl */`
          diffuseColor.rgb = mix( vColor.rgb, vPaintC, vMatv.x );
          // Clean paint; a soft veil of road dust low down, and the body darkening towards the road.
          float dirt = ( 1.0 - smoothstep( 0.18, 0.62, vLocal.y ) ) * 0.3 * ( 0.75 + 0.25 * fn( vLocal.xz * 1.7 ) ) * ( 1.0 - uWetV * 0.6 ) * step( 0.5, vMatv.x + 0.3 );
          float gls = step( 15.5, vMatv.w ); // windows baked into the middle and far bodies
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.13, 0.10, 0.075 ), dirt ) * mix( 0.62, 1.0, smoothstep( 0.08, 0.6, vLocal.y ) );
          // Knocks: paint scraped off along the panel in fine parallel scratches, down to grey primer and bright steel, and
          // cracked open along the folds; the hollows between them are dark.
          float scuff = 0.0, bare = 0.0;
          if ( vDent > 0.03 && vMatv.x > 0.5 ) {
            vec2 sp = abs( vLocal.x ) > uHalf.x * 0.72 ? vLocal.zy : vec2( vLocal.x, vLocal.y + vLocal.z * 0.7 );
            float k = smoothstep( 0.03, 0.55, vDent ), px = fwidth( sp.y ), s1 = fn( vec2( sp.x * 1.4, sp.y * 60.0 + sp.x * 3.0 ) ), s2 = fn( vec2( sp.x * 3.7 + 5.0, sp.y * 150.0 - sp.x * 6.0 ) );
            float band = smoothstep( 0.62 - 0.3 * k, 0.8 - 0.2 * k, fn( vec2( sp.x * 1.1 + 2.0, sp.y * 6.0 ) ) ); // where something dragged along it
            float scr = mix( smoothstep( 0.5, 0.72, s1 * 0.6 + s2 * 0.4 ), 0.3, smoothstep( 0.006, 0.02, px ) );
            vec2 q = vec2( vLocal.x + vLocal.y * 0.6, vLocal.z + vLocal.y * 0.8 ); float rg = 1.0 - abs( 2.0 * fn( q * vec2( 3.3, 4.6 ) + 3.0 ) - 1.0 );
            float split = smoothstep( 0.96, 0.99, rg ) * smoothstep( 0.55, 1.0, k ) * s1 * smoothstep( 0.35, 0.65, fn( vLocal.zx * 2.3 + vLocal.y ) );
            scuff = band * k * 0.55; bare = max( band * scr * k, split );
            diffuseColor.rgb *= 1.0 - 0.5 * k * ( 1.0 - smoothstep( 0.1, 0.75, rg ) );
            diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 0.55 + vec3( 0.045 ), scuff );
            diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.40, 0.39, 0.38 ), bare * 0.85 );
          }
          float knock = clamp( vDent, 0.0, 1.0 ) * vMatv.x;
          float grime = vStateV.z > 0.0 ? fn( vLocal.xz * 5.0 + vLocal.y * 3.0 ) * 0.6 + fn( vLocal.zy * 17.0 ) * 0.4 : 0.0;
          float burnt = clamp( vStateV.z * ( 0.75 + 0.6 * grime ), 0.0, 1.0 );
          diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( 0.012 ), vec3( 0.075, 0.035, 0.018 ), grime * grime ), burnt );`)
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix( clamp( vMatv.y + 0.24 * vMatv.x + dirt * 0.5 + knock * 0.16 - bare * 0.12, 0.05, 1.0 ), 0.95, burnt );')
        .replace('#include <clearcoat_normal_fragment_begin>', /* glsl */`
          #include <clearcoat_normal_fragment_begin>
          {
            vec3 dpx = dFdx( vLocal ), dpy = dFdy( vLocal ), sx = dFdx( - vViewPosition ), sy = dFdy( - vViewPosition );
            if ( vDent > 0.03 && vMatv.x > 0.5 ) {
              float h0 = fold( vLocal, vDent ), hx = fold( vLocal + dpx, vDent ) - h0, hy = fold( vLocal + dpy, vDent ) - h0;
              vec3 r1 = cross( sy, normal ), r2 = cross( normal, sx ); float det = dot( sx, r1 );
              vec3 fnm = abs( det ) * normal - sign( det ) * ( hx * r1 + hy * r2 ); if ( abs( det ) > 1e-12 ) normal = normalize( fnm );
              #ifdef USE_CLEARCOAT
              clearcoatNormal = normal;
              #endif
            }
          }`)
          .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = max( vMatv.z, bare * 0.55 ) * ( 1.0 - burnt );')
          .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoatF0 = vec3( 0.10 + 0.08 * gls ); material.clearcoat *= max( max( vMatv.x, gls ), smoothstep( 0.42, 0.34, vMatv.y ) * ( 1.0 - vMatv.z ) ) * ( 1.0 - burnt ) * ( 1.0 - dirt * 0.7 ) * ( 1.0 - 0.45 * knock ) * ( 1.0 - scuff ) * ( 1.0 - bare ) * ( 1.0 - smash );')
          .replace('#include <lights_fragment_maps>', mirror('geometryClearcoatNormal', 'clearcoatRadiance') + '\nif ( vMatv.z > 0.8 && vMatv.y < 0.2 ) radiance = mix( radiance, clearcoatRadiance, 0.85 );')
          .replace('#include <emissivemap_fragment>', /* glsl */`
          float smash = 0.0;
          {
            float part = floor( vMatv.w + 0.5 ); vec3 e = vec3( 0.0 );
            // Moulded lenses: fine ribs that vanish with distance, and a bright filament behind them.
            vec2 lp = vLocal.xy * vec2( 85.0, 130.0 ); float lf = 1.0 - smoothstep( 0.25, 0.9, fwidth( lp.x ) + fwidth( lp.y ) );
            float lens = mix( 0.72, ( 0.5 + 0.5 * abs( sin( lp.x ) ) ) * ( 0.62 + 0.38 * abs( sin( lp.y ) ) ), lf );
            if ( part > 1.5 && part < 5.5 ) diffuseColor.rgb *= 0.55 + 0.6 * lens;
            float rev = step( 5.0, vLampV.y ), tl = vLampV.y - rev * 10.0;
            if ( part == 1.0 ) e = vec3( 1.0, 0.93, 0.8 ) * 7.0 * vLampV.x;
            else if ( part == 2.0 ) e = vec3( 1.0, 0.008, 0.006 ) * tl * mix( 0.85, 2.6, uNightV ) * lens;
            else if ( part == 3.0 ) e = vec3( 1.0, 0.3, 0.02 ) * 2.6 * lens * step( vLampV.z, -0.5 ) + vec3( 1.0, 0.3, 0.02 ) * 2.6 * lens * step( 1.5, vLampV.z );
            else if ( part == 4.0 ) e = vec3( 1.0, 0.3, 0.02 ) * 2.6 * lens * step( 0.5, vLampV.z );
            else if ( part == 5.0 ) e = vec3( 0.9 ) * 2.5 * rev;
            else if ( part == 6.0 ) e = vec3( 1.0, 0.03, 0.05 ) * 9.0 * step( 0.5, vLampV.w ) * step( vLampV.w, 1.5 );
            else if ( part == 7.0 ) e = vec3( 0.05, 0.12, 1.0 ) * 11.0 * step( 1.5, vLampV.w );
            else if ( part == 8.0 ) e = mix( vec3( 1.0, 0.8, 0.5 ), diffuseColor.rgb, 0.6 ) * 0.55 * uNightV * mod( floor( vStateV.x + 0.5 ), 2.0 );
            else if ( part == 15.0 || part == 10.0 && vLocal.y > 1.0 ) e = diffuseColor.rgb * vec3( 1.0, 0.82, 0.58 ) * 0.5 * uNightV * mod( floor( vStateV.x + 0.5 ), 2.0 );
            // Smashed lamps: a dark hole with a few splinters left in it, and no light.
            if ( part > 0.5 && part < 5.5 ) {
              float side = floor( vStateV.x + 0.5 ) / ( vLocal.z < 0.0 ? 64.0 : 256.0 ), out1 = vLocal.x < 0.0 ? mod( floor( side ), 2.0 ) : mod( floor( side * 0.5 ), 2.0 );
              if ( out1 > 0.5 ) { e = vec3( 0.0 ); diffuseColor.rgb *= 0.05 + 0.5 * step( 0.8, fn( vLocal.xy * 34.0 ) ); roughnessFactor = 0.8; metalnessFactor = 0.0; smash = 1.0; }
            }
            totalEmissiveRadiance += e * mix( 2.0, 1.0, uNightV ) * ( 1.0 - burnt ); // lamps have to beat the sun by day
          }`)
          // Street lamps and the car's own beam must glint, not white the panel out.
          .replace('#include <opaque_fragment>', 'outgoingLight = min( outgoingLight, totalEmissiveRadiance + vec3( mix( 4.0, 0.75, uNightV ) ) );\n#include <opaque_fragment>');
      } else {
        f = f.replace('#include <lights_fragment_maps>', mirror('geometryNormal', 'radiance')).replace('#include <opaque_fragment>', /* glsl */`
          // Tinted pane with the sky lying on it: the reflection is added whole, not thinned by the pane's opacity.
          float fr = 0.13 + 0.87 * pow( 1.0 - abs( dot( normalize( normal ), normalize( vViewPosition ) ) ), 4.0 );
          float ga = mix( diffuseColor.a, 1.0, fr );
          outgoingLight = ( outgoingLight * diffuseColor.a * ( 1.0 - fr ) + radiance * fr ) / ga; diffuseColor.a = ga;
          outgoingLight = min( outgoingLight, vec3( mix( 4.0, 0.32, uNightV ) ) );
          if ( vStateV.y > 0.02 ) {
            bool flank = abs( vLocal.x ) > uHalf.x * 0.62 && abs( vLocal.z ) < uHalf.z * 0.55; // side pane, else a screen
            vec2 q = flank ? vec2( vLocal.z - 0.2 * sign( vLocal.x ), vLocal.y - 1.12 ) : vec2( vLocal.x - 0.24 * sign( vLocal.z ), ( vLocal.y - 1.14 ) * 1.3 );
            float cr = length( q ), ca = atan( q.y, q.x ) * 13.0 / 6.28318 + ( fn( q * 7.0 ) - 0.5 ) * 0.5, aw = max( 0.0022, fwidth( q.x ) + fwidth( q.y ) );
            float cell = floor( ca ), reach = ( 0.16 + 1.1 * fh( vec2( cell, 5.0 ) ) ) * ( 0.35 + vStateV.y );
            float ray = ( 1.0 - smoothstep( 0.0026, 0.0026 + aw, abs( fract( ca ) - 0.5 ) * cr * 0.483 ) ) * step( cr, reach );
            float rk = pow( cr, 0.75 ) * 9.0 + fh( vec2( cell, 2.0 ) ) * 0.7, rid = floor( rk + 0.5 );
            float ringL = ( 1.0 - smoothstep( 0.0026, 0.0026 + aw, abs( rk - rid ) * 0.12 ) ) * step( fh( vec2( cell, rid ) ), 0.62 ) * step( cr, 0.12 + 0.4 * vStateV.y );
            float star = 1.0 - smoothstep( 0.02, 0.05 + 0.03 * vStateV.y, cr + ( fn( q * 60.0 ) - 0.5 ) * 0.03 ), ln = max( max( ray, ringL ) * min( 1.0, 0.012 / aw + 0.4 ), star * 0.6 );
            float cl = clamp( length( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse ) * 4.0, 0.0, 1.0 );
            outgoingLight = mix( outgoingLight, vec3( 0.62, 0.68, 0.70 ) * ( 0.18 + 0.82 * cl ) * ( 1.0 - 0.55 * uNightV ), ln * 0.85 ); diffuseColor.a = max( diffuseColor.a, ln * 0.8 );
            if ( vStateV.y > 0.8 && cr < 0.6 && fh( vec2( cell + 7.0, rid ) ) < ( vStateV.y - 0.8 ) * 3.0 ) discard; // shards gone
          }
          if ( vStateV.z > 0.3 ) discard;
          #include <opaque_fragment>`);
      }
      sh.fragmentShader = f;
    };
    mt.customProgramCacheKey = () => (glass ? 'veh-glass' : 'veh-body');
    return mt;
  };

  function buildType(id) {
    const model = (lod) => (SHAPES[id] ? buildCar(SHAPES[id], lod) : { auto: buildAuto, bus: buildBus, scooter: buildScooter, bike: buildBike, boat: buildBoat, yacht: buildYacht }[id](lod));
    const made = model(0);
    const spec = SPECS[id], half = new THREE.Vector3(spec.hx, spec.height, spec.hz);
    const bodyG = made.body.build(), glassG = made.glass.p.length ? made.glass.build(50) : null;
    const inst = () => ({ paint: dyn(CAP, 3), dent: dyn(CAP, 4), state: dyn(CAP, 4), lamp: dyn(CAP, 4), m: null });
    const T = { id, spec, nn: 0, nc: 0, nm: 0, iM: 0, iN: 0, iC: 0, iS: 0, iF: 0, near: inst(), close: inst(), mid: inst(), far: inst(), tris: bodyG.index.count / 3 };
    const wire = (g, I = T.near) => { g.setAttribute('iPaint', I.paint); g.setAttribute('iDent', I.dent); g.setAttribute('iState', I.state); g.setAttribute('iLamp', I.lamp); };
    wire(bodyG);
    // One material per type only because the half-extents differ; the program is shared.
    const bodyM = patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.2, roughness: 0.4, metalness: 0, side: THREE.DoubleSide }), half, false);
    T.body = new THREE.InstancedMesh(bodyG, bodyM, CAP);
    T.body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    T.near.m = T.body.instanceMatrix; T.body.receiveShadow = true; T.body.frustumCulled = false; T.body.count = 0; T.body.visible = false; T.body.name = `veh-${id}`;
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 6 });
    dm.onBeforeCompile = (sh) => { sh.uniforms.uHalf = { value: half }; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS).replace('#include <begin_vertex>', DEPTH_POS); };
    dm.customProgramCacheKey = () => 'veh-depth';
    G.scene.add(T.body);
    const hb = model(HALF).body.build(); wire(hb, T.close); T.halfTris = hb.index.count / 3;
    const hm = T.half = new THREE.InstancedMesh(hb, bodyM, CAP); T.close.m = hm.instanceMatrix; hm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    hm.receiveShadow = true; hm.frustumCulled = false; hm.count = 0; hm.visible = false; hm.name = `veh-${id}-close`;
    G.scene.add(hm);
    // The middle mesh. Its instances are the mid ones first, then those nearer or outside the picture, so the
    // camera draws only the first group and the shadow pass draws both.
    const lo = model(1), L = lo.body, wx = spec.wheelW / 2; L.absorb(lo.glass, FARGLASS); L.warp = L.door = L.hide = null; L.lod = 0;
    const hub = spec.wheelVar === 2 ? mat(0xb9b2a4, 0.5, 0.4) : mat(0x9a9da2, 0.35, 0.7);
    for (const [x, z] of spec.wheelPos) {
      const R = (r, dx) => Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [x + dx, spec.wheelR + Math.cos(a) * r * spec.wheelR, z + Math.sin(a) * r * spec.wheelR]; });
      L.use(M.rubber).grid([R(0.66, -wx), R(1, -wx), R(1, wx), R(0.66, wx)], { wrap: true }); L.use(hub).grid([R(0.66, wx), R(0.01, wx)], { wrap: true }).grid([R(0.66, -wx), R(0.01, -wx)], { wrap: true });
    }
    const loG = L.build(); wire(loG, T.mid); T.midTris = loG.index.count / 3;
    const low = T.low = new THREE.InstancedMesh(loG, bodyM, CAP); T.mid.m = low.instanceMatrix; low.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    low.customDepthMaterial = dm; low.castShadow = true; low.receiveShadow = true; low.frustumCulled = false; low.count = 0; low.visible = false; low.name = `veh-${id}-mid`;
    low.onBeforeShadow = () => { low.count = T.iS; }; low.onAfterShadow = () => { low.count = T.nm; };
    G.scene.add(low);
    // The far mesh: out of reach of the first shadow cascade, the only one vehicles cast into.
    const fb = SHAPES[id] ? farCar(id, SHAPES[id], spec, LAMPS[id], FARGLASS) : id === 'auto' ? farAuto(spec, FARGLASS) : id === 'bus' ? farBus(spec, FARGLASS) : id === 'scooter' || id === 'bike' ? farTwo(id, spec) : null;
    const farG = fb ? fb.build(40) : loG.clone(); wire(farG, T.far); T.farTris = farG.index.count / 3;
    const fm = T.farM = new THREE.InstancedMesh(farG, bodyM, CAP); T.far.m = fm.instanceMatrix; fm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    fm.receiveShadow = true; fm.frustumCulled = false; fm.count = 0; fm.visible = false; fm.name = `veh-${id}-far`;
    G.scene.add(fm);
    if (glassG) {
      wire(glassG);
      const gm = patch(new THREE.MeshStandardMaterial({ color: 0x0a1613, roughness: 0.05, metalness: 0, transparent: true, opacity: id === 'auto' || id === 'bus' ? 0.2 : 0.44, side: THREE.DoubleSide, forceSinglePass: true, depthWrite: false, envMapIntensity: 1.6 }), half, true);
      T.glass = new THREE.InstancedMesh(glassG, gm, CAP);
      T.glass.instanceMatrix = T.body.instanceMatrix;
      T.glass.frustumCulled = false; T.glass.count = 0; T.glass.visible = false; T.glass.renderOrder = 5; T.glass.name = `veh-${id}-glass`;
      G.scene.add(T.glass);
    }
    if (SHAPES[id]) spec.floorY = SHAPES[id].sill + FLOOR; // height of the cabin floor, for seating figures
    types[id] = T; built[id] = true;
    return T;
  }

  // ---- wheels: one instanced mesh per pattern (steel, alloy, heavy, spoked), near and close vehicles only ----
  const WCAP = (CLOSE_MAX + FULL_MAX + 1) * 4, NW = 5;
  const wheelM = new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1.2, side: THREE.DoubleSide });
  wheelM.onBeforeCompile = (sh) => {
    sh.uniforms.uSunW = uniforms.uSunW;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uSunW; attribute float iVar; attribute vec4 aMat; varying vec3 vWM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWM = vec3( aMat.y, aMat.z, iVar );').replace('#include <shadowmap_vertex>', VERT_SHADOW);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWM;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= 1.0 - vWM.z * 0.85;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = max( vWM.x, vWM.z );').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vWM.y * ( 1.0 - vWM.z );');
  };
  const wheels = [...buildWheel(), ...buildWheel(true)].map((g, i) => { // the second five are for the close level
    const iVar = dyn(WCAP, 1); g.setAttribute('iVar', iVar);
    const w = new THREE.InstancedMesh(g, wheelM, WCAP); w.iVar = iVar; w.n = 0;
    w.instanceMatrix.setUsage(THREE.DynamicDrawUsage); w.receiveShadow = true; w.frustumCulled = false; w.count = 0; w.visible = false; w.name = `veh-wheels-${i}`;
    G.scene.add(w); return w;
  });

  // ---- signs: number plates, livery lettering, route boards ----
  const SCAP = 320;
  const atlas = buildSignAtlas(G);
  const signG = new THREE.PlaneGeometry(1, 1);
  const iUV = dyn(SCAP, 4), iGlow = dyn(SCAP, 1); signG.setAttribute('iUV', iUV); signG.setAttribute('iGlow', iGlow);
  const signM = new THREE.MeshStandardMaterial({ map: atlas.texture, roughness: 0.45, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, alphaTest: 0.4 });
  signM.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 iUV; attribute float iGlow; varying float vGl;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv = iUV.xy + uv * iUV.zw; vGl = iGlow;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGl;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vGl;');
  };
  const signs = new THREE.InstancedMesh(signG, signM, SCAP);
  signs.instanceMatrix.setUsage(THREE.DynamicDrawUsage); signs.frustumCulled = false; signs.count = 0; signs.receiveShadow = true; signs.name = 'veh-signs';
  G.scene.add(signs);

  // ---- lamp flares, and light pools on the road ----
  const GCAP = 420;
  const glowG = new THREE.InstancedBufferGeometry();
  glowG.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); glowG.setIndex([0, 1, 2, 0, 2, 3]);
  const gA = dyn(GCAP, 4), gB = dyn(GCAP, 4), gC = dyn(GCAP, 2);
  glowG.setAttribute('iA', gA); glowG.setAttribute('iB', gB); glowG.setAttribute('iC', gC);
  const glowM = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    vertexShader: /* glsl */`
      attribute vec4 iA, iB; attribute vec2 iC; varying vec2 vP; varying vec3 vC; varying float vK;
      void main() {
        vP = position.xy; vK = iB.w; vC = iB.rgb;
        if ( iB.w < 0.5 ) {
          vec4 mv = viewMatrix * vec4( iA.xyz, 1.0 ); float d = length( mv.xyz );
          vec2 tc = normalize( cameraPosition.xz - iA.xz ); float f = max( 0.0, dot( tc, iC ) );
          vC *= 0.12 + 0.88 * f * f * f; vC *= exp( -d * 0.0022 );
          mv.xyz *= 1.0 - min( 0.4, 0.3 / d ); mv.xy += position.xy * iA.w * ( 1.0 + d * 0.006 ) * ( 0.5 + 0.5 * f ) * clamp( d / 10.0, 0.2, 1.0 );
          gl_Position = projectionMatrix * mv;
        } else {
          vec2 fwd = iC, rt = vec2( -iC.y, iC.x ); vec2 q = rt * position.x * iA.w * 0.42 + fwd * ( position.y + 1.0 ) * iA.w;
          vec3 w = vec3( iA.x + q.x, iA.y, iA.z + q.y ); gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
        }
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vP; varying vec3 vC; varying float vK;
      void main() {
        float a;
        if ( vK < 0.5 ) { float r = length( vP ); if ( r > 1.0 ) discard; float f = 1.0 - r; a = exp( -r * r * 60.0 ) * 2.0 + f * f * f * 0.35; }
        else {
          // Dipped beam: two overlapping lobes, brightest a few metres out, with a hard cut-off that kicks up to the left (kerb side).
          float y = vP.y * 0.5 + 0.5, w = 0.2 + y * 0.72, x = vP.x;
          float l1 = ( x - 0.13 ) / w, l2 = ( x + 0.13 ) / w, cut = 0.86 + 0.12 * smoothstep( 0.05, -0.6, x ) - 0.10 * x * x;
          a = ( exp( -l1 * l1 * 4.6 ) + exp( -l2 * l2 * 4.6 ) ) * smoothstep( 0.02, 0.30, y ) * 1.25 * exp( -y * 1.5 ) * ( 1.0 - smoothstep( cut - 0.34, cut, y ) ) * smoothstep( 1.0, 0.75, abs( x ) );
          if ( vK > 1.5 ) a = exp( -x * x * 3.0 ) * smoothstep( 0.0, 0.1, y ) * pow( max( 1.0 - y, 0.0 ), 1.6 );
        }
        gl_FragColor = vec4( vC * a, 1.0 );
      }`,
  });
  // Pools are a second draw of the same program with a multiplying blend: result = road × (1 + light).
  // They brighten the tarmac, paint and kerbs that are there and cannot read as fog.
  const PCAP = 160, poolG = new THREE.InstancedBufferGeometry();
  poolG.setAttribute('position', glowG.attributes.position); poolG.setIndex(glowG.index);
  const pA = dyn(PCAP, 4), pB = dyn(PCAP, 4), pC = dyn(PCAP, 2);
  poolG.setAttribute('iA', pA); poolG.setAttribute('iB', pB); poolG.setAttribute('iC', pC);
  const poolM = glowM.clone(); poolM.blendSrc = THREE.DstColorFactor; poolM.blendDst = THREE.OneFactor;
  const pools = new THREE.Mesh(poolG, poolM); pools.frustumCulled = false; pools.renderOrder = 990; pools.name = 'veh-pools'; poolG.instanceCount = 0;
  G.scene.add(pools);
  const glow = new THREE.Mesh(glowG, glowM); glow.frustumCulled = false; glow.renderOrder = 1008; glow.name = 'veh-glow'; glowG.instanceCount = 0;
  G.scene.add(glow);

  // ---- skid ribbons ----
  const KN = 1400;
  const skP = new Float32Array(KN * 12), skA = new Float32Array(KN * 16), skI = []; // skA: strength, when laid, for how long, which edge
  for (let i = 0; i < KN; i++) skI.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
  const skG = new THREE.BufferGeometry();
  const skPA = new THREE.BufferAttribute(skP, 3).setUsage(THREE.DynamicDrawUsage), skAA = new THREE.BufferAttribute(skA, 4).setUsage(THREE.DynamicDrawUsage);
  skG.setAttribute('position', skPA); skG.setAttribute('aA', skAA); skG.setIndex(skI);
  const skM = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 } },
    transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5,
    blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
    vertexShader: 'attribute vec4 aA; uniform float uT; varying vec2 vA; varying vec2 vQ; void main(){ vA = vec2( aA.x * ( 1.0 - smoothstep( 0.25, 1.0, ( uT - aA.y ) / aA.z ) ), aA.w ); vQ = position.xz; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }',
    // Soft at the edges, faintly ribbed by the tread, and patchy where the road is rough.
    fragmentShader: 'varying vec2 vA; varying vec2 vQ; void main(){ float e = 1.0 - smoothstep( 0.35, 1.0, abs( vA.y ) ), g = 0.84 + 0.10 * cos( vA.y * 11.0 ) + 0.10 * sin( vQ.x * 9.0 + 3.0 * sin( vQ.y * 5.0 ) ) * sin( vQ.y * 11.0 ); gl_FragColor = vec4( vec3( 1.0 - 0.66 * vA.x * e * g ), 1.0 ); }',
  });
  const skids = new THREE.Mesh(skG, skM); skids.frustumCulled = false; skids.renderOrder = 989; skids.name = 'veh-skids'; skids.visible = false;
  G.scene.add(skids);
  let skHead = 0, skLo = 1e9, skHi = -1, skCount = 0, skEnd = 0; // skEnd: when the last mark will have faded
  // Extends the mark of one wheel: `w` metres wide, dark as `strength`, gone after `secs`. `last` is that
  // wheel's own record. The newest piece is stretched to the tyre every step and a fresh one begun after
  // `piece` metres, so the mark always reaches the contact patch. Strength 0 lifts the wheel.
  function mark(last, x, y, z, w, strength, secs, piece) {
    if (strength <= 0) { if (last.on) { last.on = false; if (last.slot >= 0) { const q = last.slot * 16; skA[q + 8] = skA[q + 12] = 0; touch(last.slot); } } return; }
    if (!last.on) { last.on = true; last.x = x; last.z = z; last.a = 0; last.h = false; last.slot = -1; return; }
    const dx = x - last.x, dz = z - last.z, d = Math.hypot(dx, dz);
    if (d < 0.06) return;
    if (d > 4) { last.on = false; last.slot = -1; return; }
    const nx = (-dz / d) * w * 0.5, nz = (dx / d) * w * 0.5, a = last.a + (Math.min(1, strength) - last.a) * 0.6, t = G.time.t;
    if (!last.h) { last.lx = last.x - nx; last.lz = last.z - nz; last.rx = last.x + nx; last.rz = last.z + nz; last.h = true; }
    if (last.slot < 0) { last.slot = skHead; skHead = (skHead + 1) % KN; skCount = Math.min(KN, skCount + 1); last.t = t; }
    const o = last.slot * 12, q = last.slot * 16;
    skP[o] = last.lx; skP[o + 1] = y; skP[o + 2] = last.lz; skP[o + 3] = last.rx; skP[o + 4] = y; skP[o + 5] = last.rz; skP[o + 6] = x - nx; skP[o + 7] = y; skP[o + 8] = z - nz; skP[o + 9] = x + nx; skP[o + 10] = y; skP[o + 11] = z + nz;
    for (let k = 0; k < 4; k++) { skA[q + k * 4] = k < 2 ? last.a : a; skA[q + k * 4 + 1] = k < 2 ? last.t : t; skA[q + k * 4 + 2] = secs; skA[q + k * 4 + 3] = k & 1 ? 1 : -1; }
    touch(last.slot); skEnd = Math.max(skEnd, t + secs);
    if (d >= piece) { last.lx = x - nx; last.lz = z - nz; last.rx = x + nx; last.rz = z + nz; last.x = x; last.z = z; last.a = a; last.t = t; last.slot = -1; }
  }
  const touch = (i) => { if (i < skLo) skLo = i; if (i >= skHi) skHi = i + 1; };

  // The player's real headlight (a spot) belongs to RENDER; see updateHeadlights in src/render.
  // ---- boat wakes: one sheet per boat, as wide as the V. The shader draws the two arms as broken,
  // feathered crests on wandering lines, the churned water astern and thin lace between them ----
  const WN = 1100, wkP = new Float32Array(WN * 12), wkA = new Float32Array(WN * 12), wkB = new Float32Array(WN * 12), wkI = [];
  for (let i = 0; i < WN; i++) wkI.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
  const wkG = new THREE.BufferGeometry(), [wkPA, wkAA, wkBA] = [wkP, wkA, wkB].map((a) => new THREE.BufferAttribute(a, 3).setUsage(THREE.DynamicDrawUsage));
  wkG.setAttribute('position', wkPA); wkG.setAttribute('aW', wkAA); wkG.setAttribute('aV', wkBA); wkG.setIndex(wkI);
  const wkM = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide, uniforms: { uNightV: uniforms.uNightV },
    // aW: metres across, strength, age 0..1; aV: half width of the V, metres along, half beam of the boat
    vertexShader: 'attribute vec3 aW, aV; varying vec3 vW, vV; varying vec2 vQ; void main(){ vW = aW; vV = aV; vQ = position.xz; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }',
    fragmentShader: /* glsl */`
      uniform float uNightV; varying vec3 vW, vV; varying vec2 vQ;
      float h2( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float ns( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h2( i ), h2( i + vec2( 1, 0 ) ), f.x ), mix( h2( i + vec2( 0, 1 ) ), h2( i + 1.0 ), f.x ), f.y ); }
      void main() {
        float g = vW.z, m = abs( vW.x ), sd = vW.x < 0.0 ? 3.7 : 0.0, s = vV.y;
        float wob = ( ns( vec2( s * 0.16, sd ) ) - 0.5 ) * ( 0.5 + 3.2 * g ) + ( ns( vec2( s * 0.55, sd + 9.0 ) ) - 0.5 ) * ( 0.3 + 1.4 * g );
        float d = m - ( vV.x - 1.2 ) + wob, aw = 0.32 + 1.5 * g;
        // Steep on the outside, trailing off inwards; crests lie at an angle across the arm, one behind another.
        float arm = d > 0.0 ? exp( -d * d / ( aw * aw * 0.35 ) ) : exp( d / ( 0.7 + 4.2 * g ) );
        float crest = 0.5 + 0.5 * sin( s * 1.25 - m * 1.7 + ns( vQ * 0.35 ) * 4.0 ); crest *= crest;
        arm *= mix( 0.85, 0.05 + 1.05 * crest * ( 0.35 + ns( vec2( s * 0.3, sd + 20.0 ) ) ), min( 1.0, 0.25 + g * 7.0 ) );
        arm = min( arm, mix( 1.0, 0.22, smoothstep( 0.02, 0.16, g ) ) ); // old crests are threads of foam, never solid patches
        float hw = vV.z * ( 0.85 + 4.5 * g ), c = ( vW.x + ( ns( vec2( s * 0.22, 40.0 ) ) - 0.5 ) * ( 0.4 + 2.4 * g ) ) / hw;
        float wash = exp( -c * c * 1.6 ) * pow( 1.0 - g, 5.0 ) * ( 0.45 + 0.8 * ns( vec2( s * 0.6, vW.x * 0.8 ) ) );
        float inner = ( 1.0 - smoothstep( vV.x - 1.6, vV.x - 0.6, m ) ) * ( 0.12 + 0.5 * pow( 1.0 - g, 6.0 ) ) * ( 1.0 - g );
        float k = vW.y * max( max( arm * pow( 1.0 - g, 1.6 ), wash * 0.95 ), inner ); if ( k < 0.01 ) discard;
        vec2 r1 = mat2( 0.8, 0.6, -0.6, 0.8 ) * vQ, r2 = mat2( 0.45, 0.893, -0.893, 0.45 ) * vQ;
        float web = 1.0 - abs( ns( r1 * 1.2 + 2.6 * vec2( ns( r2 * 0.9 ), ns( vQ * 0.8 + 5.0 ) ) ) * 2.0 - 1.0 ); // threads of foam round cells of clear water
        float n = web * web * 0.45 + ns( r2 * 4.3 ) * 0.3 + ns( vQ * 7.7 + 3.0 * ns( r2 * 2.0 ) ) * 0.25;
        float lace = smoothstep( 0.0, 0.5, k * 1.25 + n * 0.75 - 0.74 );
        gl_FragColor = vec4( mix( vec3( 0.72, 0.80, 0.83 ), vec3( 0.035, 0.045, 0.06 ), uNightV ), min( 0.85, lace * ( 0.35 + 0.65 * k ) + k * 0.12 ) );
      }`,
  });
  const wakes = new THREE.Mesh(wkG, wkM); wakes.frustumCulled = false; wakes.renderOrder = 988; wakes.name = 'veh-wakes'; wakes.visible = false;
  G.scene.add(wakes);
  const trails = new Map(), LIFE = 11;
  function trail(v, t) {
    let T = trails.get(v);
    if (Math.abs(v.speed) < 1.0) { if (T) T.gap = true; return; }
    if (!T) trails.set(v, (T = { hx: v.hx, n: [], gap: false, v }));
    const s = Math.sin(v.heading), c = Math.cos(v.heading), x = v.mesh.position.x + s * v.hz * 0.45, z = v.mesh.position.z - c * v.hz * 0.45, L = T.n[T.n.length - 1];
    if (L && Math.hypot(x - L.x, z - L.z) < 1.5) return;
    T.n.push({ x, z, rx: c, rz: s, t, sp: Math.abs(v.speed), s: (T.s = ((T.s || 0) + (L ? Math.hypot(x - L.x, z - L.z) : 0)) % 4000), k: Math.min(1, Math.abs(v.speed) / (v.spec.topSpeed * 0.55)), gap: T.gap }); T.gap = false;
    if (T.n.length > 80) T.n.shift();
  }
  const ACROSS = [-1, -0.5, 0, 0.5, 1];
  function drawTrails(t) {
    let o = 0; const y = SEA_Y + 0.08;
    for (const [v, T] of trails) {
      while (T.n.length && (t - T.n[0].t > LIFE || t < T.n[0].t)) T.n.shift();
      if (!T.n.length || v.removed) { trails.delete(v); continue; }
      for (const q of T.n) { const a = Math.max(0, t - q.t); q.g = Math.min(1, a / LIFE); q.w = T.hx * 0.7 + 1.2 + q.sp * a * 0.26; }
      for (let i = 1; i < T.n.length && o + 4 <= WN; i++) {
        const A = T.n[i - 1], B = T.n[i]; if (B.gap) continue;
        for (let b = 0; b < 4; b++) {
          const a0 = ACROSS[b] * A.w, a1 = ACROSS[b + 1] * A.w, b0 = ACROSS[b] * B.w, b1 = ACROSS[b + 1] * B.w, n = o * 12;
          wkP.set([A.x + A.rx * a0, y, A.z + A.rz * a0, A.x + A.rx * a1, y, A.z + A.rz * a1, B.x + B.rx * b0, y, B.z + B.rz * b0, B.x + B.rx * b1, y, B.z + B.rz * b1], n);
          wkA.set([a0, A.k, A.g, a1, A.k, A.g, b0, B.k, B.g, b1, B.k, B.g], n); wkB.set([A.w, A.s, T.hx, A.w, A.s, T.hx, B.w, B.s, T.hx, B.w, B.s, T.hx], n); o++;
        }
      }
    }
    wakes.visible = o > 0; if (!o) return false;
    wkG.setDrawRange(0, o * 6); for (const a of [wkPA, wkAA, wkBA]) { a.clearUpdateRanges(); a.addUpdateRange(0, o * 12); a.needsUpdate = true; }
    return true;
  }

  const m4 = new THREE.Matrix4(), mW = new THREE.Matrix4(), mL = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), p3 = new THREE.Vector3(), s3 = new THREE.Vector3(1, 1, 1), off = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  const frustum = new THREE.Frustum(), pv = new THREE.Matrix4(), sph = new THREE.Sphere(), col = new THREE.Color();

  const lerpA = (a, b, t) => { let d = b - a; if (d > Math.PI) d -= Math.PI * 2; else if (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
  const vis = [], PD = [0.5, 0.5, 0.5, 0.5], q2 = new THREE.Quaternion();
  let nS = 0, nG = 0, nP = 0;
  const addPool = (x, y, z, size, r, g, b, kind, dx, dz) => { if (nP >= PCAP) return; const i = nP++; pA.array.set([x, y, z, size], i * 4); pB.array.set([r, g, b, kind], i * 4); pC.array[i * 2] = dx; pC.array[i * 2 + 1] = dz; };
  const addGlow = (x, y, z, size, r, g, b, kind, dx, dz) => { if (nG >= GCAP) return; const i = nG++; gA.array.set([x, y, z, size], i * 4); gB.array.set([r, g, b, kind], i * 4); gC.array[i * 2] = dx; gC.array[i * 2 + 1] = dz; };

  // Writes v.mesh from the interpolated state. Returns nothing; v._base holds the unsprung frame.
  function poseMesh(v, alpha) {
    const s = v.spec, L = v.prev;
    const x = L.x + (v.pos.x - L.x) * alpha, y = L.y + (v.pos.y - L.y) * alpha, z = L.z + (v.pos.z - L.z) * alpha, h = lerpA(L.h, v.heading, alpha);
    const roll = L.roll + (v.roll - L.roll) * alpha, pitch = L.pitch + (v.pitch - L.pitch) * alpha;
    // Pivot: roll centre just above the axles; the outer wheel when tipping over.
    const tip = v.tip || 0, py = s.twoWheeler ? 0 : 0.28, px = tip ? Math.sign(tip) * s.hx * 0.9 * Math.min(1, Math.abs(tip) * 4) : 0;
    e.set(pitch, -h, -(roll + v.gRoll * (s.twoWheeler ? 0 : 1))); q.setFromEuler(e);
    off.set(px, py, 0).applyQuaternion(q);
    e.set(0, -h, 0); p3.set(px, py, 0).applyEuler(e);
    v.mesh.position.set(x + p3.x - off.x, y + p3.y - off.y, z + p3.z - off.z); v.mesh.quaternion.copy(q);
    v.mesh.updateMatrix(); v.mesh.updateMatrixWorld(true);
    const mBase = v._base ||= new THREE.Matrix4();
    if (s.twoWheeler || v.tipped || Math.abs(tip) > 0.02) mBase.copy(v.mesh.matrix);
    else { e.set(v.gPitch, -h, -v.gRoll); q.setFromEuler(e); mBase.compose(p3.set(x, v.gyVis = y, z), q, one); }
  }

  function frame(alpha) {
    const cam = G.camera, night = G.time.night, t = G.time.t;
    uniforms.uNightV.value = Math.min(1, night * 1.3); uniforms.uWetV.value = G.weather.wetness;
    // The free camera is applied after every system's frame: take it now, or the first frame after a cut picks its detail from the old place.
    // The same for the game's own camera, which moves after this: at speed, over a slow frame, its last place is far behind.
    const dc = G.debugCam, eye = dc ? null : G.cameraSys?.eye?.(); if (eye) { cam.position.copy(eye.p); cam.rotation.set(eye.pitch, -eye.yaw, 0, 'YXZ'); if (Math.abs(cam.fov - eye.fov) > 0.01) { cam.fov = eye.fov; cam.updateProjectionMatrix(); } }
    if (dc) { cam.position.set(dc.x, dc.y, dc.z); cam.rotation.set(dc.pitch, -dc.yaw, 0, 'YXZ'); if (cam.fov !== dc.fov) { cam.fov = dc.fov; cam.updateProjectionMatrix(); } }
    cam.updateMatrixWorld(); pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); frustum.setFromProjectionMatrix(pv);
    const C = cam.position;
    for (const k in types) { const T = types[k]; T.nn = T.nc = T.nm = T.iM = T.iF = T.iN = T.iC = T.iS = 0; }
    for (const w of wheels) w.n = 0;
    if (G.render?.sky?.lightDir) uniforms.uSunW.value.copy(G.render.sky.lightDir);
    nS = nG = nP = vis.length = 0;
    for (const v of G.vehicles) {
      poseMesh(v, alpha);
      const P = v.mesh.position, d2 = (P.x - C.x) ** 2 + (P.z - C.z) ** 2;
      sph.center.copy(P); sph.center.y += 1; sph.radius = v.spec.radius + 1.5;
      const own = v === G.player.vehicle; v._in = own || frustum.intersectsSphere(sph);
      if ((d2 > 520 * 520 || (d2 > 900 && !v._in)) && !own) { v._lod = 3; continue; }
      v._vd = v === G.player.vehicle ? -1 : d2 / (1 + v.spec.radius * 0.12); // big things keep their detail longer
      vis.push(v);
    }
    vis.sort((a, b) => a._vd - b._vd);
    let nNear = 0, nClose = 0, nMid = 0;
    for (const v of vis) { // the limits stretch a little for a vehicle already at that level, so nothing flickers on the line
      const T = types[v.type] || buildType(v.type), was = v._lod, d = v._vd;
      if (!v._in) { v._lod = 3; continue; }
      v._lod = d < 0 || nNear < FULL_MAX && d < (LOD_FULL * (was === 0 ? 1.2 : 1)) ** 2 ? 0 : nClose < CLOSE_MAX && d < (LOD_CLOSE * (was <= 1 ? 1.1 : 1)) ** 2 ? 1 : nMid < MID_MAX && d < (LOD_MID * (was <= 2 ? 1.08 : 1)) ** 2 ? 2 : 3;
      if (v._lod === 0) { if (d >= 0) nNear++; T.nn++; } else if (v._lod === 1) { nClose++; T.nc++; } else if (v._lod === 2) { nMid++; T.nm++; }
    }
    for (const k in types) { const T = types[k]; T.iS = T.nm; }
    for (const v of vis) {
      const T = types[v.type], d2 = v._vd, near = v._in && d2 < 90 * 90, A = v.dentAt, D = PD; for (let i = 0; i < 4; i++) D[i] = pack(v.dent[i], A && A[i]);
      const bent = D[0] + D[1] + D[2] + D[3] > 5;
      const ownDriver = v.driver && v.driver !== 'player';
      let bits = (ownDriver ? 1 : 0) + (!v.destroyed && v.occupants > (v.driver ? 1 : 0) ? 2 : 0) + (v.lost & 1 ? 4 : 0) + (v.lost & 2 ? 8 : 0) + (v.lost & 8 ? 16 : 0) + (v.lost & 16 ? 32 : 0) + (v.lost & 36 ? 64 : 0) + (v.lost & 68 ? 128 : 0) + (v.lost & 128 ? 256 : 0) + (v.lost & 256 ? 512 : 0);
      if (v.driver === 'player') bits += 0; if (v.hideDriver) bits &= ~1; if (v.hidePass) bits &= ~2; // drawn as full characters close to the camera (player/standins.js)
      if (bits & 3) bits += 1024 * ((bits & 1 ? occupantOf(G, v).code : 0) + 256 * (bits & 2 && v.type !== 'bus' ? occupantOf(G, v, 1).code % 32 : 31));
      const on = v.lightsOn && !v.destroyed, blink = (t * 1.5 + v.id * 0.37) % 1 < 0.5;
      const head = on && !(v.lost & 4) && (v.lost & 96) !== 96 ? 1 : 0, tail = v.destroyed ? 0 : (on ? 0.3 : 0) + (v.braking ? 0.9 : 0) + (v.speed < -0.4 && v.driver ? 10 : 0);
      const ind = v.destroyed || !blink ? 0 : v.hazard ? 2 : v.indicator || 0;
      const siren = v.ctrl.siren && !v.destroyed ? ((t * 6) % 2 < 1 ? 1 : 2) * ((t * 24) % 2 < 1.35 ? 1 : 0) : 0;
      const put = (I, i) => { v.mesh.matrix.toArray(I.m.array, i * 16); I.paint.array.set(v.paint, i * 3); I.dent.array.set(D, i * 4); I.state.array.set([bits, v.crack, v.burn, v.doorAngle], i * 4); I.lamp.array.set([head, tail, ind, siren], i * 4); };
      // The glass is one mesh for near and close, so the near buffers hold the near ones first and the close ones after them.
      if (!v._in) put(T.mid, T.iS++);
      else if (v._lod === 0) { put(T.near, T.iN++); put(T.mid, T.iS++); }
      else if (v._lod === 1) { if (T.glass) put(T.near, T.nn + T.iC); put(T.close, T.iC++); put(T.mid, T.iS++); }
      else if (v._lod === 2) put(T.mid, T.iM++); else if (T.iF < CAP) put(T.far, T.iF++);

      // Wheels.
      const s = v.spec, steer = v.steerAngle || 0, wm = wheels[s.wheelVar + (v._lod ? NW : 0)];
      if (v._in && v._lod < 2) for (let k = 0; k < s.wheelPos.length && wm.n < WCAP; k++) {
        const w = s.wheelPos[k];
        const ang = w[3] ? v.wheelAngR : v.wheelAng;
        const left = w[0] < -0.05; e.set(left ? ang : -ang, (w[2] ? -steer : 0) + (left ? Math.PI : 0), 0); q.setFromEuler(e); // the modelled face looks outwards on both sides
        const camber = v.destroyed ? 0.05 : 0; p3.set(w[0], s.wheelR - camber, w[1]);
        if (bent && !s.twoWheeler) { // pushed back with the corner it stands in, and knocked out of line
          bend(s, D, p3); const k = Math.min(0.3, Math.abs(p3.z - w[1]) * 1.6); p3.set(w[0], s.wheelR - camber, w[1] + (p3.z - w[1]) * 0.7);
          if (k > 0.03) { e.set(0, 0, (left ? -1 : 1) * k * 0.6); q.premultiply(q2.setFromEuler(e)); e.set(0, (left ? 1 : -1) * k, 0); q.premultiply(q2.setFromEuler(e)); }
        }
        mL.compose(p3, q, s3.set(s.wheelW, s.wheelR, s.wheelR));
        mW.multiplyMatrices(v._base, mL); mW.toArray(wm.instanceMatrix.array, wm.n * 16); wm.iVar.array[wm.n++] = v.destroyed ? 1 : 0;
      }
      // Signs.
      if (near && v.burn < 0.5) for (const sg of SIGNS[v.type] || []) {
        if (nS >= SCAP) break;
        if ((sg.part === 1 && v.lost & 1) || (sg.part === 2 && v.lost & 2)) continue;
        const uv = atlas.uv(sg.k, v);
        e.set(sg.rx || 0, sg.ry || 0, 0); q.setFromEuler(e); p3.set(sg.x, sg.y, sg.z);
        if (bent) { bend(s, D, p3); const i = sg.part === 1 && v.lost & 8 ? 0 : sg.part === 2 && v.lost & 16 ? 1 : -1; if (i >= 0) { const sd = D[i] % 1 < 0.5 ? -1 : 1, k = ss(-0.9, 1, (sg.x / s.hx) * sd); p3.y -= 0.3 * k; p3.z += (i ? 0.14 : -0.14) * k; e.set(0, 0, -sd * 0.2); q.premultiply(q2.setFromEuler(e)); } }
        mL.compose(p3, q, s3.set(sg.w, sg.h, 1));
        mW.multiplyMatrices(v.mesh.matrix, mL); mW.toArray(signs.instanceMatrix.array, nS * 16); iUV.array.set(uv, nS * 4); iGlow.array[nS] = (sg.glow || 0) * night * (v.driver ? 1 : 0) + (on ? 0.08 : 0); nS++;
      }
      // Flares and pools.
      const LP = LAMPS[v.type], me = v.mesh.matrix.elements;
      const fxx = -me[8], fzz = -me[10], W = (x, y, z) => { p3.set(x, y, z); if (bent) bend(s, D, p3); p3.applyMatrix4(v.mesh.matrix); return p3; }, L = v.lost, one1 = (L & 100) ? 0.55 : 1; // one lamp left: about half the light
      if (head) {
        const k = 0.35 + 0.65 * night;
        for (const sx of LP.x ? [1, -1] : [0]) { if (L & (sx < 0 ? 32 : 64)) continue; const w = W(sx * LP.x, LP.y, LP.z); addGlow(w.x, w.y, w.z, 0.46, 1.3 * k, 1.08 * k, 0.76 * k, 0, fxx, fzz); }
        if (night > 0.15 && !v.tipped && !s.water) { const w = W(0, 0, LP.z - 0.5), dp = Math.hypot(C.x - w.x, C.z - w.z), a = one1 * (LP.x ? 1.0 : 0.8) * night * (v === G.player.vehicle ? 0.9 : 0.75 + 0.25 * Math.min(1, Math.max(0, (dp - 45) / 50))); /* the nearest have a real lamp */ addPool(w.x, (v.gyMean ?? 0) + 0.04, w.z, LP.x ? 10.5 : 7.5, a, a * 0.84, a * 0.56, 1, fxx, fzz); }
      }
      if (!v.destroyed && (tail % 10) > 0.2) { const k = Math.min(1.2, tail % 10); for (const sx of LP.tx ? [1, -1] : [0]) { if (L & (sx < 0 ? 128 : 256)) continue; const w = W(sx * LP.tx, LP.ty, LP.tz); addGlow(w.x, w.y, w.z, 0.32 + 0.35 * k, 0.9 * k, 0.05 * k, 0.03 * k, 0, -fxx, -fzz); } }
      if (ind) for (const sd of [1, -1]) if (ind === 2 || ind === sd) { // indicators: amber at both ends of the side
        const hx = LP.x ? LP.x + 0.06 : 0.3, tx = LP.tx || 0.12; let w; if (!(L & (sd < 0 ? 32 : 64))) { w = W(sd * hx, LP.y - 0.08, LP.z); addGlow(w.x, w.y, w.z, 0.42, 1.1, 0.42, 0.03, 0, fxx, fzz); }
        if (L & (sd < 0 ? 128 : 256)) continue;
        w = W(sd * tx, LP.ty - 0.06, LP.tz); addGlow(w.x, w.y, w.z, 0.42, 1.1, 0.42, 0.03, 0, -fxx, -fzz);
      }
      if (siren) { const w = W(siren === 1 ? 0.38 : -0.38, 2.0, -0.08); const r = siren === 1; const tcx = C.x - w.x, tcz = C.z - w.z, l = Math.hypot(tcx, tcz) || 1; addGlow(w.x, w.y, w.z, 1.5, r ? 2.0 : 0.12, 0.1, r ? 0.12 : 2.6, 0, tcx / l, tcz / l); if (night > 0.2) for (const dd of [1, -1]) addPool(w.x, (v.gyMean ?? 0) + 0.04, w.z, 6, r ? 1.2 * night : 0.03, 0.03, r ? 0.03 : 1.5 * night, 2, fzz * dd, -fxx * dd); }
      if (s.water) trail(v, t);
    }
    let calls = 0;
    const sync = (I, n) => { for (const a of [I.m, I.paint, I.dent, I.state, I.lamp]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } };
    let tris = 0;
    for (const k in types) {
      const T = types[k], n = T.iN, h = T.iC, g = n + h; T.body.count = n; T.body.visible = n > 0; T.half.count = h; T.half.visible = h > 0; if (T.glass) { T.glass.count = g; T.glass.visible = g > 0; }
      T.low.count = T.nm; T.low.visible = T.iS > 0; T.farM.count = T.iF; T.farM.visible = T.iF > 0;
      if (n) calls++; if (g && T.glass) calls++; if (T.glass ? g : n) sync(T.near, T.glass ? g : n); if (h) { calls++; sync(T.close, h); } if (T.nm) calls++; if (T.iS) sync(T.mid, T.iS); if (T.iF) { calls++; sync(T.far, T.iF); }
      tris += n * T.tris + h * T.halfTris + T.nm * T.midTris + T.iF * T.farTris;
    }
    const flush = (mesh, n, attrs) => { mesh.visible = n > 0; if (mesh.isInstancedMesh) mesh.count = n; if (n) { calls++; for (const a of attrs) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } } };
    for (const w of wheels) { flush(w, w.n, [w.instanceMatrix, w.iVar]); tris += w.n * w.geometry.index.count / 3; } flush(signs, nS, [signs.instanceMatrix, iUV, iGlow]); glowG.instanceCount = nG; flush(glow, nG, [gA, gB, gC]); poolG.instanceCount = nP; flush(pools, nP, [pA, pB, pC]);
    if (drawTrails(t)) calls++;
    if (skCount && G.time.t > skEnd) skCount = 0; // all faded: no draw call until the next one
    if (skHi > skLo) { for (const a of [skPA, skAA]) { a.clearUpdateRanges(); a.addUpdateRange(skLo * 4 * a.itemSize, (skHi - skLo) * 4 * a.itemSize); a.needsUpdate = true; } skLo = 1e9; skHi = -1; }
    skM.uniforms.uT.value = G.time.t; skids.visible = skCount > 0; if (skCount) calls++;
    stats.calls = calls; stats.drawn = vis.length; stats.near = nNear; stats.close = nClose; stats.mid = nMid; stats.tris = tris;
  }
  const stats = { calls: 0, drawn: 0, near: 0, close: 0, mid: 0, tris: 0 };

  return { frame, mark, stats, buildType, types, plateIndex: atlas.count, poseMesh };
}

// Lamp anchor points used for flares, light pools and the player's spotlights.
const carL = (x, y, L, tx, ty) => ({ x, y, z: -L / 2 - 0.02, tx, ty, tz: L / 2 + 0.04 });
export const LAMPS = {
  ...FAST_LAMPS,
  taxi: carL(0.505, 0.66, 3.98, 0.6, 0.65), hatch: carL(0.54, 0.68, 3.6, 0.58, 0.88), sedan: carL(0.58, 0.64, 4.3, 0.56, 0.84), suv: carL(0.66, 0.86, 4.46, 0.78, 1.0), police: carL(0.66, 0.84, 4.44, 0.8, 0.97),
  sports: carL(0.58, 0.54, 4.1, 0.45, 0.76), van: carL(0.62, 0.8, 4.46, 0.76, 0.85), auto: { x: 0, y: 0.72, z: -1.28, tx: 0.47, ty: 0.62, tz: 1.34 }, bus: { x: 0.84, y: 0.82, z: -BUS.L / 2 - 0.08, tx: 0.98, ty: 0.9, tz: BUS.L / 2 + 0.04 },
  sedan2: carL(0.58, 0.67, 4.8, 0.62, 0.81), sedan3: carL(0.52, 0.67, 4.08, 0.64, 0.74), sports2: carL(0.66, 0.575, 4.5, 0.5, 0.74), sports3: carL(0.505, 0.57, 3.76, 0.46, 0.63),
  boat: { x: 0, y: 1.03, z: -2.64, tx: 0.62, ty: 0.5, tz: 3.06 }, yacht: { x: 0, y: 3.78, z: -2.66, tx: 1.7, ty: 1.28, tz: 8.17 },
  scooter: { x: 0, y: 0.94, z: -0.63, tx: 0, ty: 0.67, tz: 0.96 }, bike: { x: 0, y: 0.88, z: -0.7, tx: 0, ty: 0.83, tz: 0.93 },
};


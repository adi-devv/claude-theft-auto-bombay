// Sky dome, day cycle and the environment map derived from it.
import * as THREE from 'three';
import { S, noiseTex, globalUniforms, GLOBAL_GLSL, rawMaterial } from './shared.js';

const V3 = THREE.Vector3;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// hours, zenith, mid sky (~25°), horizon, sun-side glow, exposure
const KEYS = [
  [5.0, [0.0050, 0.0095, 0.0330], [0.018, 0.022, 0.050], [0.064, 0.046, 0.056], [0, 0, 0], 2.2],
  [5.6, [0.013, 0.027, 0.090], [0.058, 0.060, 0.130], [0.20, 0.115, 0.125], [0.20, 0.075, 0.055], 2.0],
  [6.1, [0.030, 0.062, 0.175], [0.155, 0.145, 0.225], [0.50, 0.270, 0.205], [0.75, 0.27, 0.13], 1.55],
  [6.6, [0.056, 0.115, 0.280], [0.290, 0.265, 0.330], [0.78, 0.480, 0.320], [1.05, 0.46, 0.18], 1.22],
  [7.4, [0.084, 0.180, 0.410], [0.340, 0.420, 0.540], [0.84, 0.690, 0.520], [0.85, 0.52, 0.27], 0.96],
  [9.0, [0.072, 0.200, 0.530], [0.250, 0.440, 0.740], [0.68, 0.740, 0.790], [0.48, 0.40, 0.30], 0.88],
  [12.5, [0.055, 0.185, 0.560], [0.210, 0.440, 0.820], [0.62, 0.750, 0.880], [0.32, 0.32, 0.30], 0.84],
  [15.2, [0.074, 0.200, 0.520], [0.260, 0.440, 0.720], [0.74, 0.720, 0.690], [0.54, 0.40, 0.26], 0.88],
  [17.0, [0.105, 0.215, 0.44], [0.33, 0.44, 0.58], [0.86, 0.68, 0.47], [0.95, 0.50, 0.18], 0.92],
  [17.7, [0.085, 0.165, 0.36], [0.36, 0.37, 0.45], [0.92, 0.55, 0.30], [1.15, 0.45, 0.12], 1.04],
  [18.3, [0.048, 0.092, 0.235], [0.27, 0.205, 0.28], [0.80, 0.34, 0.17], [1.25, 0.34, 0.08], 1.28],
  [18.7, [0.026, 0.052, 0.155], [0.135, 0.115, 0.215], [0.50, 0.205, 0.16], [0.80, 0.19, 0.06], 1.62],
  [19.1, [0.013, 0.028, 0.095], [0.060, 0.066, 0.150], [0.215, 0.110, 0.125], [0.30, 0.080, 0.035], 2.05],
  [19.6, [0.0062, 0.0125, 0.046], [0.024, 0.030, 0.072], [0.080, 0.052, 0.066], [0.06, 0.020, 0.012], 2.4],
  [20.4, [0.0030, 0.0054, 0.0175], [0.0095, 0.0115, 0.0265], [0.042, 0.030, 0.031], [0, 0, 0], 2.65],
  [27.5, [0.0028, 0.0050, 0.0165], [0.0085, 0.0105, 0.0245], [0.038, 0.028, 0.030], [0, 0, 0], 2.65],
  [29.0, [0.0050, 0.0095, 0.0330], [0.018, 0.022, 0.050], [0.064, 0.046, 0.056], [0, 0, 0], 2.2],
];

export function createSky(G, renderer) {
  const dayUniforms = {
    ...globalUniforms(),
    uZen: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHor: { value: new THREE.Color() },
    uGlow: { value: new THREE.Color() }, uSun: { value: new V3() }, uMoon: { value: new V3() },
    uSunCol: { value: new THREE.Color() }, uCloud: { value: 0 }, uGrey: { value: 0 }, uDay: { value: 0 }, uNoise: { value: noiseTex },
    uMurk: { value: new THREE.Vector4() }, // a severe storm's grey-out: the haze colour and how much of it
    uBolt: { value: new THREE.Vector4(0, -1, 0, 0) }, // lightning: direction x, z, seed, strength
  };
  const reversed = renderer.state.buffers.depth.getReversed();
  const make = (env) => rawMaterial('sky', /* glsl */`
      varying vec3 vDir; uniform float uEnv;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * mat4( mat3( modelViewMatrix ) ) * vec4( position, 1.0 );
        gl_Position = p;
        if ( uEnv < 0.5 ) {
          ${reversed ? 'gl_Position.z = 0.0;' : 'gl_Position.z = gl_Position.w * 0.9999999;'}
        }
      }`, GLOBAL_GLSL + /* glsl */`
      uniform vec4 uBolt, uMurk;
      uniform vec3 uZen, uMid, uHor, uGlow, uSun, uMoon, uSunCol; uniform float uCloud, uGrey, uEnv, uDay; uniform sampler2D uNoise;
      varying vec3 vDir;
      float hash( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
      void main() {
        vec3 d = normalize( vDir );
        float h = max( d.y, 0.0 );
        float mu = dot( d, uSun ), sunSide = 0.5 + 0.5 * dot( normalize( d.xz + 1e-5 ), normalize( uSun.xz ) );
        vec3 col = mix( uHor, uMid, smoothstep( 0.0, 0.26, h ) );
        col = mix( col, uZen, smoothstep( 0.10, 0.85, h ) );
        // Opposite the sun the horizon is cooler and dustier.
        float band = exp( - h * 7.0 );
        col = mix( col, mix( uMid, uZen, 0.25 ) * 1.05 + vec3( 0.02, 0.006, 0.012 ) * uGlow.r, band * ( 1.0 - sunSide ) * 0.62 );
        // Sun-side scatter, stretched along the horizon.
        vec3 sd = normalize( vec3( d.x, d.y * 2.1, d.z ) );
        float m2 = max( dot( sd, normalize( vec3( uSun.x, uSun.y * 2.1, uSun.z ) ) ), 0.0 );
        col += uGlow * ( pow( m2, 5.0 ) * 0.42 + pow( m2, 28.0 ) * 0.65 );
        col = mix( col, vec3( dot( col, vec3( 0.33 ) ) ) * vec3( 0.86, 0.95, 1.08 ), uGrey );
        if ( uEnv < 0.5 ) {
          // Stars, thinned by the city glow.
          if ( uNight > 0.5 && h > 0.05 ) {
            vec3 g = floor( d * 190.0 ); float r = hash( g );
            vec3 f = fract( d * 190.0 ) - 0.5;
            col += vec3( 0.75, 0.85, 1.0 ) * step( 0.9965 - 0.0080 * sbSeason.w, r ) * smoothstep( 0.32, 0.05, length( f ) ) * ( uNight - 0.5 ) * 0.5 * smoothstep( 0.05, 0.5, h ) * ( 1.0 - uGrey ) * ( 1.0 + 1.1 * sbSeason.w ) * ( 0.3 + r * fract( r * 991.0 ) );
          }
          // Moon.
          float mm = dot( d, uMoon );
          float disc = smoothstep( 0.99984, 0.99989, mm );
          vec2 mc = ( d - uMoon * mm ).xz * 90.0;
          float mare = texture2D( uNoise, mc * 0.24 + 0.3 ).r;
          float mv = smoothstep( 0.25, 0.8, uNight ) * ( 1.0 - uGrey );
          col += ( disc * ( 0.75 + 0.45 * mare ) * vec3( 0.95, 0.93, 0.86 ) * 1.1 + pow( max( mm, 0.0 ), 900.0 ) * vec3( 0.10, 0.12, 0.16 ) + pow( max( mm, 0.0 ), 40.0 ) * vec3( 0.010, 0.013, 0.020 ) ) * mv;
          // Sun disc.
          float sm = max( dot( d, uSun ), 0.0 ), sdisc = smoothstep( 0.99970, 0.99996, sm );
          col += uSunCol * ( sdisc * 14.0 + pow( sm, 2600.0 ) * 3.2 + pow( sm, 420.0 ) * 0.75 + pow( sm, 70.0 ) * 0.16 ) * smoothstep( -0.012, 0.004, d.y ) * ( 1.0 - uGrey );
        }
        // Clouds: two octaves of one tiling noise on a curved ceiling, lit from the sun side.
        if ( h > 0.004 ) {
          vec2 uv = d.xz / ( h + 0.16 );
          vec2 drift = vec2( uTime * 0.0011, uTime * 0.0005 );
          float n = texture2D( uNoise, uv * 0.075 + drift ).r * 0.62 + texture2D( uNoise, uv * 0.23 + drift * 2.2 ).r * 0.26 + texture2D( uNoise, uv * 0.8 - drift ).g * 0.14;
          float cov = mix( 0.60, 0.30, uCloud );
          float c = smoothstep( cov, cov + 0.26, n );
          float n2 = texture2D( uNoise, uv * 0.075 + drift + normalize( uSun.xz ) * 0.018 ).r;
          float edge = clamp( ( n - n2 ) * 3.2 + 0.45, 0.0, 1.0 );
          vec3 lit = uGlow * ( 0.35 + 0.85 * pow( max( m2, 0.0 ), 2.0 ) ) + uHor * 0.62 + uMid * 0.35;
          lit += uSunCol * uDay * 0.34;
          vec3 dark = mix( uMid, uZen, 0.35 ) * 0.75 + uHor * 0.16;
          lit = mix( lit, vec3( dot( lit, vec3( 0.33 ) ) ) * vec3( 0.92, 0.97, 1.05 ), uGrey );
          dark = mix( dark, vec3( dot( dark, vec3( 0.33 ) ) ) * vec3( 0.88, 0.95, 1.08 ), uGrey );
          vec3 cc = mix( dark, lit, edge * mix( 0.9, 0.35, uGrey ) );
          cc += vec3( 0.030, 0.019, 0.012 ) * uNight * ( 0.35 + 0.65 * exp( - h * 4.0 ) ); // sodium glow under the cloud base
          col = mix( col, cc, c * min( mix( 0.72, 0.95, uCloud ), 0.97 ) * smoothstep( 0.004, 0.10, h ) );
        }
        col *= 1.0 - 0.45 * uGrey * uDay; // rain cloud by day is dark cloud
        col = mix( col, uMurk.rgb, uMurk.w * ( 0.30 + 0.70 * exp( - max( d.y, 0.0 ) * 4.5 ) ) ); // rain hides the sky from the horizon up
        if ( uBolt.w > 0.001 && uEnv < 0.5 ) {
          // The cloud lights up round the strike, and the channel itself drops out of it.
          vec2 az2 = normalize( d.xz + 1e-5 ); float ca = dot( az2, uBolt.xy ), sa = az2.x * uBolt.y - az2.y * uBolt.x;
          float cl = texture2D( uNoise, d.xz / ( h + 0.25 ) * 0.09 ).r, hot = max( ca, 0.0 );
          col += vec3( 0.62, 0.72, 1.0 ) * uBolt.w * ( 0.10 + 1.6 * pow( hot, 10.0 ) * exp( - h * 1.6 ) ) * ( 0.25 + 1.5 * cl * cl );
          if ( ca > 0.6 && h < 0.62 ) {
            float s0 = uBolt.z, y = h;
            float px = ( texture2D( uNoise, vec2( y * 0.55 + s0, s0 ) ).r - 0.5 ) * 0.34 + ( texture2D( uNoise, vec2( y * 2.7, s0 + 0.4 ) ).g - 0.5 ) * 0.07;
            px += ( texture2D( uNoise, vec2( y * 8.0, s0 + 0.2 ) ).g - 0.5 ) * 0.022;
            float wd = 0.0010 + 0.0030 * y, m1 = abs( sa - px ), ch = exp( - m1 * m1 / ( wd * wd ) ), gl = exp( - m1 * 60.0 ) + 0.35 * exp( - m1 * 14.0 );
            // Forks: each leaves the channel lower down, to one side or the other, thins and dies out.
            for ( int i = 0; i < 5; i ++ ) {
              float fi = float( i ), top = 0.47 - fi * 0.075 - 0.04 * fract( s0 * 7.3 + fi * 0.37 ), dn = top - y, len = 0.10 + 0.13 * fract( s0 * 13.1 + fi * 0.61 );
              if ( dn < 0.0 || dn > len ) continue;
              float bx = px + ( fract( fi * 0.5 + s0 * 3.0 ) < 0.5 ? -1.0 : 1.0 ) * dn * ( 0.5 + 0.6 * fract( s0 * 5.7 + fi * 0.43 ) ) + ( texture2D( uNoise, vec2( y * 3.4 + fi * 0.17, s0 + 0.7 ) ).g - 0.5 ) * 0.10 * smoothstep( 0.0, 0.04, dn );
              float mb = abs( sa - bx ), wb = wd * 0.6, fd = 1.0 - dn / len;
              ch += 0.5 * fd * exp( - mb * mb / ( wb * wb ) ); gl += 0.35 * fd * exp( - mb * 90.0 );
            }
            col += ( vec3( 0.86, 0.90, 1.0 ) * ch * 15.0 + vec3( 0.42, 0.50, 1.0 ) * gl * 1.5 ) * uBolt.w * smoothstep( 0.62, 0.45, y );
          }
        }
        if ( uEnv > 0.5 ) {
          // What the city itself contributes to reflections: dark street below, a warm lit band at the horizon.
          vec3 ground = mix( uHor * 0.17 + uMid * 0.07, vec3( 0.022, 0.016, 0.011 ), uNight );
          float az = atan( d.x, d.z );
          float sky = smoothstep( -0.02, 0.05, d.y - 0.10 - 0.07 * sin( az * 5.0 ) * sin( az * 3.0 + 1.0 ) );
          vec3 blocks = mix( uMid * 0.30 + uHor * 0.10, vec3( 0.014, 0.012, 0.013 ), uNight );
          float win = step( 0.72, hash( vec3( floor( az * 22.0 ), floor( d.y * 46.0 ), 3.0 ) ) );
          blocks += vec3( 1.0, 0.62, 0.30 ) * win * uWindows * 0.55 * smoothstep( -0.03, 0.03, d.y );
          col = mix( mix( ground, blocks, smoothstep( -0.06, 0.02, d.y ) ), col, sky );
        } else {
          // Below the horizon: the haze colour, so gaps in the sea never show a seam.
          col = mix( col, col * 0.7, smoothstep( 0.0, -0.1, d.y ) );
        }
        // One step of the float target's six-bit mantissa: no bands across a slow evening gradient.
        if ( uEnv < 0.5 ) col *= 1.0 + ( fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) * 0.035;
        gl_FragColor = vec4( col, 1.0 );
      }`,
  { ...dayUniforms, uEnv: { value: env ? 1 : 0 } }, { side: THREE.BackSide, depthWrite: false, depthTest: !env });

  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), make(false));
  dome.frustumCulled = false;
  dome.renderOrder = 900; // after the opaque city: hidden sky costs nothing
  dome.matrixAutoUpdate = false;
  G.scene.add(dome);

  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), make(true)));
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null, envKey = null;

  // three.js ignores material.envMapIntensity for a scene-wide environment, so a material that
  // sets one gets the same map as its own (same shader program) and the number then counts.
  const envMats = new Set();
  const sky = {
    adopt(m) { if (m?.isMeshStandardMaterial && m.envMapIntensity !== 1 && !m.envMap && sky.envMap) { envMats.add(m); m.envMap = sky.envMap; } },
    sunDir: new V3(), moonDir: new V3(), lightDir: new V3(), lightColor: new THREE.Color(), lightIntensity: 0,
    exposure: 1, horizon: new THREE.Color(), envMap: null, hemiSky: new THREE.Color(), hemiGround: new THREE.Color(),
    update, bolt: dayUniforms.uBolt.value,
    // Rebuilds the environment map when the sky has changed enough to see. Returns true if it did.
    refreshEnv(force = false) {
      const key = `${Math.round(G.time.hours * 6)}|${Math.round(G.weather.haze * 5)}|${Math.round(G.weather.rain * 4)}|${Math.round(G.weather.cloud * 5)}|${G.calendar.live ? G.calendar.doy : 0}`;
      if (!force && key === envKey) return false;
      envKey = key;
      const next = pmrem.fromScene(envScene, 0, 0.1, 100, { size: 256 });
      const old = envRT;
      envRT = next;
      sky.envMap = next.texture;
      G.scene.environment = next.texture;
      for (const m of envMats) m.envMap = next.texture;
      old?.dispose();
      if (G.render) G.render.envMap = next.texture;
      return true;
    },
  };
  const u = dayUniforms;
  const setCol = (c, a, b, t) => c.setRGB(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t));
  const setDir = (v, azDeg, elDeg) => {
    const a = (azDeg * Math.PI) / 180, e = (elDeg * Math.PI) / 180;
    return v.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
  };

  const greyC = new THREE.Color();
  // Summer dust: every sky colour slides towards a pale, warm grey of its own brightness.
  const dusty = (c, k) => { const l = (c.r * 0.3 + c.g * 0.5 + c.b * 0.2) * 1.45; c.r = lerp(c.r, l * 1.08, k); c.g = lerp(c.g, l, k); c.b = lerp(c.b, l * 0.88, k); };
  function update() {
    const h = G.time.solar, W = G.weather, cal = G.calendar, Y = cal.at; // Y: the season's numbers, all zero without one
    let i = 0;
    while (i < KEYS.length - 2 && h >= KEYS[i + 1][0]) i++;
    const A = KEYS[i], B = KEYS[i + 1], t = clamp01((h - A[0]) / (B[0] - A[0]));
    setCol(u.uZen.value, A[1], B[1], t); setCol(u.uMid.value, A[2], B[2], t);
    setCol(u.uHor.value, A[3], B[3], t); setCol(u.uGlow.value, A[4], B[4], t);
    sky.exposure = lerp(A[5], B[5], t);
    if (Y.dust) { dusty(u.uZen.value, Y.dust * 0.55); dusty(u.uMid.value, Y.dust * 0.85); dusty(u.uHor.value, Y.dust * 0.5); }
    if (Y.gold) { u.uZen.value.multiplyScalar(1 - 0.16 * Y.gold); u.uMid.value.r *= 1 - 0.14 * Y.gold; u.uHor.value.r *= 1 + 0.05 * Y.gold; u.uHor.value.b *= 1 - 0.06 * Y.gold; }
    // Up over the harbour at 06:15, high in the south at 12:30, down into the Back Bay at 18:45;
    // in a season earlier or later, further round and higher or lower (core/season.js).
    const hn = h < 12 ? h + 24 : h; // night hours without the 29 -> 5 jump
    setDir(sky.sunDir, Y.az + (h - 6.25) * ((360 - 2 * Y.az) / 12.5), Math.max(-60, cal.sunEl(h)));
    // With the calendar running the moon rises over the harbour at dusk and sets in the bay at dawn.
    if (cal.live) setDir(sky.moonDir, 100 + (hn - 18.2) * 13.2, 56 * Math.sin((Math.PI * (hn - 18.2)) / 12.2));
    else setDir(sky.moonDir, 128 + (hn - 19) * 9, 34 + 14 * Math.sin((hn - 19) * 0.3));
    u.uSun.value.copy(sky.sunDir); u.uMoon.value.copy(sky.moonDir);
    const grey = clamp01(Math.max(W.rain * 0.95, W.cloud * 0.76)), cloud = Math.min(1.25, Math.max(clamp01(0.25 + W.haze * 0.35 + W.rain * 0.75), W.cloud ? 0.2 + W.cloud * 1.1 : 0));
    u.uGrey.value = grey * 0.85; u.uCloud.value = cloud;
    const sev = W.severe || 0;
    if (sev > 0) { // the cloud comes down: one dark grey from the roofs up
      const k = 0.55 * sev, d = 1 - 0.42 * sev * smooth(0.05, 0.4, sky.sunDir.y); u.uZen.value.lerp(u.uMid.value, k); u.uHor.value.lerp(u.uMid.value, k * 0.6);
      u.uZen.value.multiplyScalar(d); u.uMid.value.multiplyScalar(d); u.uHor.value.multiplyScalar(d); u.uGlow.value.multiplyScalar(1 - 0.8 * sev);
    }
    const el = sky.sunDir.y;
    const sunUp = smooth(-0.012, 0.10, el);
    const lo = smooth(0, 0.3, el), hi = smooth(0.25, 0.75, el);
    u.uSunCol.value.setRGB(1, lerp(lerp(0.34, 0.74, lo), 0.93, hi), lerp(lerp(0.07, 0.42, lo), 0.82, hi));
    if (Y.dust) { const k = Y.dust * hi * 0.7, c = u.uSunCol.value; c.g = lerp(c.g, 0.98, k); c.b = lerp(c.b, 0.94, k); } // hard and white overhead
    if (Y.gold) { u.uSunCol.value.g *= 1 - 0.07 * Y.gold; u.uSunCol.value.b *= 1 - 0.22 * Y.gold; }
    u.uDay.value = smooth(0.05, 0.4, el);
    // One shadowed light: the sun until it is down, then the moon.
    if (h > 6.1 && h < 18.95) {
      const s = sky.sunDir;
      sky.lightDir.set(s.x, Math.max(s.y, 0.085), s.z).normalize();
      sky.lightColor.copy(u.uSunCol.value);
      sky.lightIntensity = 6.4 * sunUp * (1 - grey * 0.9) * (1 - W.haze * 0.25) * (1 + 0.30 * u.uDay.value) * (1 + 0.16 * Y.dust);
    } else {
      sky.lightDir.copy(sky.moonDir); if (cal.live) { sky.lightDir.y = Math.max(sky.lightDir.y, 0.25); sky.lightDir.normalize(); }
      sky.lightColor.setRGB(0.50, 0.66, 1.0);
      sky.lightIntensity = 0.30 * smooth(19.0, 20.0, hn) * (1 - smooth(29.3, 30, hn)) * (1 - grey * 0.7);
    }
    // Haze takes the horizon colour; the in-scatter term gives it the sun's side.
    const hor = sky.horizon.copy(u.uHor.value).lerp(u.uMid.value, 0.45);
    if (grey > 0) { const l = (hor.r + hor.g + hor.b) / 3; hor.lerp(greyC.setRGB(l * 0.86, l * 0.95, l * 1.08), grey * 0.85); hor.multiplyScalar(1 - 0.4 * grey * u.uDay.value); }
    S.c[0] = u.uGlow.value.r * (1 - grey); S.c[1] = u.uGlow.value.g * (1 - grey); S.c[2] = u.uGlow.value.b * (1 - grey);
    S.c[3] = smooth(17.9, 19.4, hn) * (1 - 0.55 * smooth(24.5, 27, hn)) * (1 - smooth(29.6, 30.6, hn));
    const mist = cal.mist(h) * (1 - clamp01(W.rain * 2)); // lies low: denser, with a scale height of some 25 m instead of 170
    S.b[0] = 0.00022 + W.haze * W.haze * 0.0021 + W.rain * 0.0010 + sev * 0.0072 + Y.dust * 0.00030 + W.cloud * 0.00025 + mist * 0.0034;
    S.d[0] = Y.green; S.d[1] = Y.swell * (0.7 + 0.3 * W.cloud); S.d[2] = 1 / lerp(lerp(170, 24, mist), 520, sev); u.uMurk.value.set(hor.r, hor.g, hor.b, sev * 0.94); /* rain is as thick at the rooftops */ S.d[3] = Y.stars * (1 - W.haze * 0.6);
    S.b[2] = Math.max(smooth(18.15, 18.75, hn) * (1 - smooth(30.0, 30.5, hn)), h > 7 && h < 18 ? 0.85 * smooth(0.25, 0.7, sev) : 0); if (sev > 0 && h > 6 && h < 19) S.c[3] = Math.max(S.c[3], 0.5 * sev); // storms trip the lamps by day
    S.b[3] = W.haze;
    sky.hemiSky.copy(u.uMid.value); sky.hemiGround.copy(u.uHor.value).multiplyScalar(0.35);
  }
  update();
  return sky;
}

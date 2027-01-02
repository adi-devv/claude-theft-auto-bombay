// HDR pipeline: scene → MSAA float target → half-res copy (colour + view depth, also the
// source for next frame's wet-road reflections) → ambient occlusion → bloom mips → composite.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { rawMaterial, ssr } from './shared.js';

const VS = 'in vec2 uv; out vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';

// Every pass is a branch of one program. Lookups name their mip level, so the branches are real.
const fs = (reversed) => /* glsl */`
  in vec2 vUv;
  uniform sampler2D tCol, tDepth, tHalf, tBloom, tAO;
  uniform float uPass, uLod, uExposure, uAmt, uAO, uTime, uNightG, uBloom; uniform vec2 uTexel, uNF, uProj;
  // D3D's compiler folds !(x >= 0) into x < 0 and lets NaN through, so look at the exponent bits.
  bool finite3( vec3 c ) { uvec3 e = floatBitsToUint( c ) & uvec3( 0x7f800000u ); return e.x != 0x7f800000u && e.y != 0x7f800000u && e.z != 0x7f800000u; }
  vec4 ok( vec3 c ) { return finite3( c ) ? vec4( c, 1.0 ) : vec4( 0.0 ); }
  float vz( float d ) {
    ${reversed ? 'return uNF.x * uNF.y / ( uNF.x + d * ( uNF.y - uNF.x ) );' : 'return uNF.x * uNF.y / ( uNF.y - d * ( uNF.y - uNF.x ) );'}
  }
  vec3 P( vec2 uv ) { float z = textureLod( tHalf, uv, 0.0 ).a; return vec3( ( uv * 2.0 - 1.0 ) * uProj * z, z ); }
  vec3 aces( vec3 c ) {
    const mat3 A = mat3( 0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777 );
    const mat3 B = mat3( 1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602 );
    c = A * c; c = ( c * ( c + 0.0245786 ) - 0.000090537 ) / ( c * ( 0.983729 * c + 0.4329510 ) + 0.238081 );
    return clamp( B * c, 0.0, 1.0 );
  }
  void copyPass() {
    vec2 o = uTexel * 0.5;
    vec3 a = textureLod( tCol, vUv + vec2( -o.x, -o.y ), 0.0 ).rgb, b = textureLod( tCol, vUv + vec2( o.x, -o.y ), 0.0 ).rgb;
    vec3 c = textureLod( tCol, vUv + vec2( -o.x, o.y ), 0.0 ).rgb, d = textureLod( tCol, vUv + vec2( o.x, o.y ), 0.0 ).rgb;
    // Average only the valid texels: a stray NaN must reach neither the bloom nor the reflections.
    vec4 s4 = ok( a ) + ok( b ) + ok( c ) + ok( d );
    vec3 s = s4.rgb / max( s4.a, 1.0 );
    gl_FragColor = vec4( min( s, vec3( 60.0 ) ), min( vz( textureLod( tDepth, vUv, 0.0 ).r ), 60000.0 ) );
  }
  void aoPass() {
    vec3 p = P( vUv );
    if ( p.z > 160.0 ) { gl_FragColor = vec4( 1.0 ); return; }
    vec3 l = p - P( vUv - vec2( uTexel.x, 0.0 ) ), r = P( vUv + vec2( uTexel.x, 0.0 ) ) - p;
    vec3 d = p - P( vUv - vec2( 0.0, uTexel.y ) ), u = P( vUv + vec2( 0.0, uTexel.y ) ) - p;
    vec3 dx = abs( l.z ) < abs( r.z ) ? l : r, dy = abs( d.z ) < abs( u.z ) ? d : u;
    vec3 n = normalize( cross( dy, dx ) );
    // Sixteen rotations in a 4 x 4 tile: the composite averages exactly one tile, so no grid is left.
    ivec2 b = ivec2( gl_FragCoord.xy ) & 3; int bx = b.x ^ b.y;
    float ang = float( ( ( bx & 1 ) << 3 ) | ( ( b.y & 1 ) << 2 ) | ( bx & 2 ) | ( b.y >> 1 ) ) / 16.0 * 6.2832;
    // Taps bunch towards the middle: tight under kerbs and tyres, wide at the foot of a wall.
    float R = 1.7 + p.z * 0.014, occ = 0.0; int taps = int( uAmt );
    vec2 rad = R / ( p.z * uProj );
    rad = min( rad, vec2( 0.20 ) );
    for ( int i = 0; i < taps; i ++ ) {
      float f = ( float( i ) + 0.6 ) / uAmt, a = ang + float( i ) * 2.39996;
      vec3 q = P( vUv + vec2( cos( a ), sin( a ) ) * rad * f * sqrt( f ) * 0.5 ) - p;
      float len = length( q ) + 1e-4;
      float k = min( len / R, 1.0 );
      occ += max( dot( q / len, n ) - 0.10, 0.0 ) * ( 1.0 - k * k );
    }
    float ao = clamp( 1.0 - occ * 2.9 / uAmt, 0.12, 1.0 );
    gl_FragColor = vec4( mix( ao, 1.0, smoothstep( 90.0, 160.0, p.z ) ) );
  }
  void bloomPass() {
    vec2 o = uTexel;
    vec3 c = textureLod( tCol, vUv, uLod ).rgb;
    vec3 k = textureLod( tCol, vUv + o, uLod ).rgb + textureLod( tCol, vUv - o, uLod ).rgb + textureLod( tCol, vUv + vec2( o.x, -o.y ), uLod ).rgb + textureLod( tCol, vUv + vec2( -o.x, o.y ), uLod ).rgb;
    vec3 s;
    if ( uPass > 3.5 ) {
      s = c * 0.25 + k * 0.0625 + ( textureLod( tCol, vUv + vec2( o.x, 0.0 ), uLod ).rgb + textureLod( tCol, vUv - vec2( o.x, 0.0 ), uLod ).rgb + textureLod( tCol, vUv + vec2( 0.0, o.y ), uLod ).rgb + textureLod( tCol, vUv - vec2( 0.0, o.y ), uLod ).rgb ) * 0.125;
      s *= uAmt;
    } else {
      s = c * 0.5 + k * 0.125;
      if ( uPass < 2.5 ) { // keep only what is brighter than a sunlit wall: lamps, windows, the sun
        s *= uExposure;
        float l = max( s.r, max( s.g, s.b ) );
        s *= smoothstep( 0.95, 2.6, l );
        s = s / ( 1.0 + l * 0.055 );
      }
    }
    gl_FragColor = vec4( s, 1.0 );
  }
  void outPass() {
    vec3 c = textureLod( tCol, vUv, 0.0 ).rgb;
    if ( ! finite3( c ) ) c = textureLod( tHalf, vUv, 0.0 ).rgb;
    if ( uAO > 0.5 ) {
      // Depth-aware 4 x 4 box over the half-resolution occlusion: four bilinear taps, each set on a
      // corner between texels so that it averages four of them.
      vec2 mid = floor( vUv / uTexel + 0.5 ) * uTexel;
      float ao = 0.0, ws = 0.0, z0 = textureLod( tHalf, vUv, 0.0 ).a;
      for ( int i = 0; i < 4; i ++ ) {
        vec2 o = vec2( i == 0 || i == 3 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0 ) * uTexel;
        float z = textureLod( tHalf, mid + o, 0.0 ).a, w = 1.0 / ( 0.02 + abs( z - z0 ) / z0 );
        ao += textureLod( tAO, mid + o, 0.0 ).r * w; ws += w;
      }
      ao /= ws;
      c *= mix( ao, 1.0, smoothstep( 1.1, 4.0, max( c.r, c.g ) * uExposure ) );
    }
    c = c * uExposure + textureLod( tBloom, vUv, 0.0 ).rgb * uBloom;
    vec2 q = vUv - 0.5;
    c *= 1.0 - dot( q, q ) * 0.42;
    // After dark a bright thing keeps its colour: everything above a mid grey is squeezed under a
    // ceiling by its strongest channel, so lit road, lamp glass and tube signs never clip to white.
    float hot = max( c.r, max( c.g, c.b ) ), lid = 0.30 + 0.75 * ( 1.0 - exp( - ( hot - 0.30 ) / 1.15 ) );
    if ( hot > 0.30 ) c *= mix( 1.0, lid / hot, uNightG );
    c = aces( c * 1.32 );
    // Grade: warm highlights, teal in the night shadows, a little more contrast.
    float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
    c = mix( vec3( l ), c, 1.10 );
    c += mix( vec3( -0.002, 0.003, 0.009 ), vec3( -0.006, 0.004, 0.012 ), uNightG ) * ( 1.0 - smoothstep( 0.0, 0.35, l ) );
    c *= mix( vec3( 1.0 ), vec3( 1.03, 1.0, 0.95 ), smoothstep( 0.3, 0.9, l ) );
    c = clamp( c, 0.0, 1.0 );
    c = mix( c * 12.92, 1.055 * pow( max( c, 1e-5 ), vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) );
    float g = fract( sin( dot( gl_FragCoord.xy + fract( uTime ) * 61.0, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    c += ( g - 0.5 ) * mix( 0.010, 0.020, uNightG );
    gl_FragColor = vec4( c, 1.0 );
  }
  void main() {
    if ( uPass < 0.5 ) copyPass(); else if ( uPass < 1.5 ) aoPass(); else if ( uPass < 4.5 ) bloomPass(); else outPass();
  }`;

export function createPost(renderer, quality) {
  const Q = { low: { samples: 0, ao: false, mips: 4 }, med: { samples: 2, ao: true, mips: 5 }, high: { samples: 4, ao: true, mips: 5 } }[quality] || {};
  const reversed = renderer.state.buffers.depth.getReversed();
  let w = 0, h = 0, main, half, aoRT, chain = [];
  let first = true, wantSamples = null;

  const FS = fs(reversed), v2 = () => ({ value: new THREE.Vector2() });
  // uPass: 0 half-res copy, 1 occlusion, 2 bloom threshold, 3 bloom down, 4 bloom up, 5 composite.
  // Each material leaves the textures it does not read at null: one may be its own target.
  const mat = (pass, extra = {}) => rawMaterial('post', VS, FS, {
    uPass: { value: pass }, uLod: { value: 0 }, tCol: { value: null }, tDepth: { value: null }, tHalf: { value: null }, tBloom: { value: null }, tAO: { value: null },
    uTexel: v2(), uNF: v2(), uProj: v2(), uExposure: { value: 1 }, uAmt: { value: 1 }, uAO: { value: 0 }, uTime: { value: 0 }, uNightG: { value: 0 }, uBloom: { value: 0.16 },
  }, { depthTest: false, depthWrite: false, ...extra });
  const copyM = mat(0), aoM = mat(1), outM = mat(5);
  const downM = mat(3, { transparent: true, blending: THREE.NoBlending });
  const upM = mat(4, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });

  const fsq = new FullScreenQuad(copyM);
  const pass = (m, rt, clear = false) => {
    fsq.material = m;
    renderer.setRenderTarget(rt);
    const ac = renderer.autoClear; renderer.autoClear = clear;
    fsq.render(renderer);
    renderer.autoClear = ac;
  };
  const hdr = (W, H, o = {}) => new THREE.WebGLRenderTarget(W, H, { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });

  function resize(W, H, samples = null) {
    if (W === w && H === h && samples === wantSamples) return;
    wantSamples = samples;
    w = W; h = H;
    for (const t of [main, half, aoRT, ...chain]) t?.dispose();
    main = hdr(w, h, { depthBuffer: true, samples: samples === null ? Q.samples : Math.min(samples, Q.samples) });
    main.depthTexture = new THREE.DepthTexture(w, h, reversed ? THREE.FloatType : THREE.UnsignedIntType);
    const hw = Math.max(1, w >> 1), hh = Math.max(1, h >> 1);
    half = new THREE.WebGLRenderTarget(hw, hh, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false });
    aoRT = Q.ao ? new THREE.WebGLRenderTarget(hw, hh, { type: THREE.UnsignedByteType, format: THREE.RedFormat, depthBuffer: false }) : null;
    chain = [];
    for (let i = 0; i < Q.mips; i++) chain.push(hdr(Math.max(2, hw >> (i + 1)), Math.max(2, hh >> (i + 1))));
    first = true;
  }

  const vp = new THREE.Matrix4();
  return {
    resize,
    get target() { return main; },
    // Milliseconds for a fixed job: the occlusion pass with 48 taps over 960 x 540, eight times (few
    // heavy passes, so that it is the GPU that is timed and not the calls).
    probe() {
      const t = [0, 1].map(() => new THREE.WebGLRenderTarget(960, 540, { type: THREE.UnsignedByteType, depthBuffer: false })), px = new Uint8Array(4);
      const run = (n) => { const t0 = performance.now(); for (let i = 0; i < n; i++) pass(aoM, t[i & 1]); renderer.readRenderTargetPixels(t[(n - 1) & 1], 0, 0, 1, 1, px); return performance.now() - t0; };
      renderer.setRenderTarget(half); renderer.clear();
      aoM.uniforms.uAmt.value = 48; aoM.uniforms.tHalf.value = half.texture; aoM.uniforms.uTexel.value.set(1 / 960, 1 / 540); aoM.uniforms.uProj.value.set(1, 0.56);
      const ac = renderer.getClearColor(new THREE.Color()), aa = renderer.getClearAlpha();
      renderer.setClearColor(0x000000, 12); renderer.setRenderTarget(half); renderer.clear(); renderer.setClearColor(ac, aa); // a flat wall twelve metres off
      run(2); const ms = Math.min(run(8), run(8));
      for (const x of t) x.dispose(); renderer.setRenderTarget(null); first = true;
      return ms;
    },
    render(scene, camera, { exposure, wet, night, time, ssrOn, aoTaps = 8 }) {
      ssr.uSSR.value = ssrOn && !first ? 1 : 0;
      renderer.setRenderTarget(main);
      renderer.render(scene, camera);
      // Half-res copy.
      copyM.uniforms.tCol.value = main.texture; copyM.uniforms.tDepth.value = main.depthTexture;
      copyM.uniforms.uTexel.value.set(1 / w, 1 / h); copyM.uniforms.uNF.value.set(camera.near, camera.far);
      pass(copyM, half);
      ssr.uPrev.value = half.texture;
      vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      ssr.uPrevVP.value.copy(vp);
      first = false;
      if (Q.ao) {
        aoM.uniforms.uAmt.value = aoTaps; aoM.uniforms.tHalf.value = half.texture; aoM.uniforms.uTexel.value.set(1 / half.width, 1 / half.height);
        const t = Math.tan((camera.fov * Math.PI) / 360);
        aoM.uniforms.uProj.value.set(t * camera.aspect, t);
        pass(aoM, aoRT);
      }
      let src = half;
      downM.uniforms.uExposure.value = exposure;
      for (let i = 0; i < chain.length; i++) {
        downM.uniforms.tCol.value = src.texture; downM.uniforms.uPass.value = i ? 3 : 2; downM.uniforms.uLod.value = i ? 0 : 1; // the first source is mipped
        downM.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
        pass(downM, chain[i]);
        src = chain[i];
      }
      for (let i = chain.length - 1; i > 0; i--) {
        upM.uniforms.tCol.value = chain[i].texture; upM.uniforms.uTexel.value.set(1 / chain[i].width, 1 / chain[i].height);
        upM.uniforms.uAmt.value = 0.92;
        pass(upM, chain[i - 1]);
      }
      const o = outM.uniforms;
      o.tCol.value = main.texture; o.tBloom.value = chain[0].texture; o.tAO.value = aoRT?.texture ?? null; o.tHalf.value = half.texture;
      o.uAO.value = Q.ao ? 1 : 0; o.uExposure.value = exposure; o.uTime.value = time % 10; o.uNightG.value = night;
      o.uBloom.value = 0.15 + night * 0.05 + wet * 0.03;
      o.uTexel.value.set(1 / half.width, 1 / half.height);
      pass(outM, null);
    },
  };
}

// HDR pipeline: scene → MSAA float target → half-res copy (colour + view depth, also the
// source for next frame's wet-road reflections) → ambient occlusion → bloom mips → composite.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { ssr } from './shared.js';

const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
const mat = (fragmentShader, uniforms, extra = {}) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });

// D3D's compiler folds !(x >= 0) into x < 0 and lets NaN through, so look at the exponent bits.
const FINITE = 'bool finite3( vec3 c ) { uvec3 e = floatBitsToUint( c ) & uvec3( 0x7f800000u ); return e.x != 0x7f800000u && e.y != 0x7f800000u && e.z != 0x7f800000u; }';

export function createPost(renderer, quality) {
  const Q = { low: { samples: 0, ao: false, mips: 4 }, med: { samples: 2, ao: true, mips: 5 }, high: { samples: 4, ao: true, mips: 5 } }[quality] || {};
  const reversed = renderer.state.buffers.depth.getReversed();
  let w = 0, h = 0, main, half, aoRT, chain = [];
  let first = true;

  const copyM = mat(/* glsl */`
    varying vec2 vUv; uniform sampler2D tCol, tDepth; uniform vec2 uTexel, uNF;
    float vz( float d ) {
      ${reversed ? 'return uNF.x * uNF.y / ( uNF.x + d * ( uNF.y - uNF.x ) );' : 'return uNF.x * uNF.y / ( uNF.y - d * ( uNF.y - uNF.x ) );'}
    }
    ${FINITE} vec4 ok( vec3 c ) { return finite3( c ) ? vec4( c, 1.0 ) : vec4( 0.0 ); }
    void main() {
      vec2 o = uTexel * 0.5;
      vec3 a = texture2D( tCol, vUv + vec2( -o.x, -o.y ) ).rgb, b = texture2D( tCol, vUv + vec2( o.x, -o.y ) ).rgb;
      vec3 c = texture2D( tCol, vUv + vec2( -o.x, o.y ) ).rgb, d = texture2D( tCol, vUv + vec2( o.x, o.y ) ).rgb;
      // Average only the valid texels: a stray NaN must reach neither the bloom nor the reflections.
      vec4 s4 = ok( a ) + ok( b ) + ok( c ) + ok( d );
      vec3 s = s4.rgb / max( s4.a, 1.0 );
      gl_FragColor = vec4( min( s, vec3( 60.0 ) ), min( vz( texture2D( tDepth, vUv ).r ), 60000.0 ) );
    }`, { tCol: { value: null }, tDepth: { value: null }, uTexel: { value: new THREE.Vector2() }, uNF: { value: new THREE.Vector2() } });

  const aoM = mat(/* glsl */`
    varying vec2 vUv; uniform sampler2D tHalf; uniform vec2 uTexel, uProj;
    vec3 P( vec2 uv ) { float z = textureLod( tHalf, uv, 0.0 ).a; return vec3( ( uv * 2.0 - 1.0 ) * uProj * z, z ); }
    void main() {
      vec3 p = P( vUv );
      if ( p.z > 160.0 ) { gl_FragColor = vec4( 1.0 ); return; }
      vec3 l = p - P( vUv - vec2( uTexel.x, 0.0 ) ), r = P( vUv + vec2( uTexel.x, 0.0 ) ) - p;
      vec3 d = p - P( vUv - vec2( 0.0, uTexel.y ) ), u = P( vUv + vec2( 0.0, uTexel.y ) ) - p;
      vec3 dx = abs( l.z ) < abs( r.z ) ? l : r, dy = abs( d.z ) < abs( u.z ) ? d : u;
      vec3 n = normalize( cross( dy, dx ) );
      float ang = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2832;
      float R = 0.75 + p.z * 0.012, occ = 0.0;
      vec2 rad = R / ( p.z * uProj );
      rad = min( rad, vec2( 0.12 ) );
      for ( int i = 0; i < 8; i ++ ) {
        float f = ( float( i ) + 0.5 ) / 8.0, a = ang + float( i ) * 2.39996;
        vec3 q = P( vUv + vec2( cos( a ), sin( a ) ) * rad * f * 0.5 ) - p;
        float len = length( q ) + 1e-4;
        occ += max( dot( q / len, n ) - 0.12, 0.0 ) * smoothstep( R * 1.6, 0.0, len );
      }
      float ao = clamp( 1.0 - occ * 0.30, 0.0, 1.0 );
      gl_FragColor = vec4( mix( ao, 1.0, smoothstep( 90.0, 160.0, p.z ) ) );
    }`, { tHalf: { value: null }, uTexel: { value: new THREE.Vector2() }, uProj: { value: new THREE.Vector2() } });

  const downM = mat(/* glsl */`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFirst, uExposure;
    void main() {
      vec2 o = uTexel;
      vec3 s = texture2D( tSrc, vUv ).rgb * 0.5;
      s += texture2D( tSrc, vUv + o ).rgb * 0.125 + texture2D( tSrc, vUv - o ).rgb * 0.125;
      s += texture2D( tSrc, vUv + vec2( o.x, -o.y ) ).rgb * 0.125 + texture2D( tSrc, vUv + vec2( -o.x, o.y ) ).rgb * 0.125;
      if ( uFirst > 0.5 ) { // keep only what is brighter than a sunlit wall: lamps, windows, the sun
        s *= uExposure;
        float l = max( s.r, max( s.g, s.b ) );
        s *= smoothstep( 0.95, 2.6, l );
        s = s / ( 1.0 + l * 0.055 );
      }
      gl_FragColor = vec4( s, 1.0 );
    }`, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uFirst: { value: 0 }, uExposure: { value: 1 } });

  const upM = mat(/* glsl */`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uAmt;
    void main() {
      vec2 o = uTexel;
      vec3 s = texture2D( tSrc, vUv ).rgb * 0.25;
      s += ( texture2D( tSrc, vUv + vec2( o.x, 0.0 ) ).rgb + texture2D( tSrc, vUv - vec2( o.x, 0.0 ) ).rgb + texture2D( tSrc, vUv + vec2( 0.0, o.y ) ).rgb + texture2D( tSrc, vUv - vec2( 0.0, o.y ) ).rgb ) * 0.125;
      s += ( texture2D( tSrc, vUv + o ).rgb + texture2D( tSrc, vUv - o ).rgb + texture2D( tSrc, vUv + vec2( o.x, -o.y ) ).rgb + texture2D( tSrc, vUv + vec2( -o.x, o.y ) ).rgb ) * 0.0625;
      gl_FragColor = vec4( s * uAmt, 1.0 );
    }`, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uAmt: { value: 1 } },
  { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });

  const outM = mat(/* glsl */`
    varying vec2 vUv; uniform sampler2D tCol, tBloom, tAO, tHalf; uniform float uExposure, uAO, uTime, uNightG, uBloom; uniform vec2 uHalfTexel;
    ${FINITE}
    vec3 aces( vec3 c ) {
      const mat3 A = mat3( 0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777 );
      const mat3 B = mat3( 1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602 );
      c = A * c; c = ( c * ( c + 0.0245786 ) - 0.000090537 ) / ( c * ( 0.983729 * c + 0.4329510 ) + 0.238081 );
      return clamp( B * c, 0.0, 1.0 );
    }
    void main() {
      vec3 c = texture2D( tCol, vUv ).rgb;
      if ( ! finite3( c ) ) c = texture2D( tHalf, vUv ).rgb;
      if ( uAO > 0.5 ) {
        // Depth-aware 4-tap upsample of the half-resolution occlusion.
        float ao = 0.0, ws = 0.0, z0 = texture2D( tHalf, vUv ).a;
        for ( int i = 0; i < 4; i ++ ) {
          vec2 o = vec2( i == 0 || i == 3 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0 ) * uHalfTexel;
          float z = texture2D( tHalf, vUv + o ).a, w = 1.0 / ( 0.02 + abs( z - z0 ) / z0 );
          ao += texture2D( tAO, vUv + o ).r * w; ws += w;
        }
        ao /= ws;
        c *= mix( ao, 1.0, smoothstep( 0.6, 3.0, max( c.r, c.g ) * uExposure ) );
      }
      c = c * uExposure + texture2D( tBloom, vUv ).rgb * uBloom;
      vec2 q = vUv - 0.5;
      c *= 1.0 - dot( q, q ) * 0.42;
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
    }`, { tCol: { value: null }, tBloom: { value: null }, tAO: { value: null }, tHalf: { value: null }, uExposure: { value: 1 }, uAO: { value: 0 }, uTime: { value: 0 }, uNightG: { value: 0 }, uBloom: { value: 0.16 }, uHalfTexel: { value: new THREE.Vector2() } });

  const fsq = new FullScreenQuad(copyM);
  const pass = (m, rt, clear = false) => {
    fsq.material = m;
    renderer.setRenderTarget(rt);
    const ac = renderer.autoClear; renderer.autoClear = clear;
    fsq.render(renderer);
    renderer.autoClear = ac;
  };
  const hdr = (W, H, o = {}) => new THREE.WebGLRenderTarget(W, H, { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });

  function resize(W, H) {
    if (W === w && H === h) return;
    w = W; h = H;
    for (const t of [main, half, aoRT, ...chain]) t?.dispose();
    main = hdr(w, h, { depthBuffer: true, samples: Q.samples });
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
    render(scene, camera, { exposure, wet, night, time, ssrOn }) {
      ssr.uSSR.value = ssrOn && !first ? 1 : 0;
      renderer.setRenderTarget(main);
      renderer.render(scene, camera);
      // Half-res copy.
      copyM.uniforms.tCol.value = main.texture; copyM.uniforms.tDepth.value = main.depthTexture;
      copyM.uniforms.uTexel.value.set(1 / w, 1 / h); copyM.uniforms.uNF.value.set(camera.near, camera.far);
      half.texture.generateMipmaps = ssrOn;
      pass(copyM, half);
      ssr.uPrev.value = half.texture;
      vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      ssr.uPrevVP.value.copy(vp);
      first = false;
      if (Q.ao) {
        aoM.uniforms.tHalf.value = half.texture; aoM.uniforms.uTexel.value.set(1 / half.width, 1 / half.height);
        const t = Math.tan((camera.fov * Math.PI) / 360);
        aoM.uniforms.uProj.value.set(t * camera.aspect, t);
        pass(aoM, aoRT);
      }
      let src = half;
      downM.uniforms.uExposure.value = exposure;
      for (let i = 0; i < chain.length; i++) {
        downM.uniforms.tSrc.value = src.texture; downM.uniforms.uFirst.value = i ? 0 : 1;
        downM.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
        pass(downM, chain[i]);
        src = chain[i];
      }
      for (let i = chain.length - 1; i > 0; i--) {
        upM.uniforms.tSrc.value = chain[i].texture; upM.uniforms.uTexel.value.set(1 / chain[i].width, 1 / chain[i].height);
        upM.uniforms.uAmt.value = 0.92;
        pass(upM, chain[i - 1]);
      }
      const o = outM.uniforms;
      o.tCol.value = main.texture; o.tBloom.value = chain[0].texture; o.tAO.value = aoRT?.texture ?? null; o.tHalf.value = half.texture;
      o.uAO.value = Q.ao ? 1 : 0; o.uExposure.value = exposure; o.uTime.value = time % 10; o.uNightG.value = night;
      o.uBloom.value = 0.15 + night * 0.05 + wet * 0.03;
      o.uHalfTexel.value.set(1 / half.width, 1 / half.height);
      pass(outM, null);
    },
  };
}

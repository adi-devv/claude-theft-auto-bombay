// Vehicle rendering. Every vehicle type is one InstancedMesh for the body and one for the
// glass, so the cost is two draw calls per *type* on screen, whatever the traffic. Damage,
// lamps, the open door, occupants and char are per-instance attributes read by the shader.
import * as THREE from 'three';
import { SHAPES, FLOOR, buildCar } from './cars.js';
import { buildBoat, buildYacht } from './boats.js';
import { buildAuto, buildBus, buildScooter, buildBike, buildWheel, BUS } from './others.js';
import { SPECS } from './specs.js';
import { SEA_Y } from './physics.js';
import { buildSignAtlas, SIGNS } from './signs.js';

const CAP = 48;
const dyn = (n, k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; };

const VERT_PARS = /* glsl */`
attribute vec4 aMat; attribute vec3 aDoor;
attribute vec3 iPaint; attribute vec4 iDent; attribute vec4 iState; attribute vec4 iLamp;
uniform vec3 uHalf;
varying vec4 vMatv; varying vec3 vPaintC; varying vec3 vLocal; varying vec4 vStateV; varying vec4 vLampV;
float vhash( vec3 p ) { return fract( sin( dot( floor( p * 7.0 ), vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5 ); }
float vnoise( vec3 p ) { return sin( p.x * 9.0 + p.y * 5.0 ) * sin( p.z * 8.0 - p.y * 7.0 + p.x * 3.0 ); }
vec4 dentW( vec3 p ) {
  return vec4( smoothstep( uHalf.z * 0.25, uHalf.z, -p.z ), smoothstep( uHalf.z * 0.35, uHalf.z, p.z ),
    smoothstep( uHalf.x * 0.45, uHalf.x, -p.x ) * ( 1.0 - 0.6 * abs( p.z ) / uHalf.z ), smoothstep( uHalf.x * 0.45, uHalf.x, p.x ) * ( 1.0 - 0.6 * abs( p.z ) / uHalf.z ) ) * iDent;
}
bool vgone() {
  float part = aMat.w, f = floor( iState.x + 0.5 );
  if ( part > 8.5 && part < 9.5 ) return mod( f, 2.0 ) < 0.5;
  if ( part > 9.5 && part < 10.5 ) return mod( floor( f / 2.0 ), 2.0 ) < 0.5;
  if ( part > 10.5 && part < 11.5 ) return mod( floor( f / 4.0 ), 2.0 ) > 0.5;
  if ( part > 11.5 && part < 12.5 ) return mod( floor( f / 8.0 ), 2.0 ) > 0.5;
  return false;
}
vec3 vdeform( vec3 p ) {
  vec4 w = dentW( p );
  float n = vnoise( p ), h = 0.55 + 0.45 * vnoise( p * 1.7 + 3.0 );
  float amt = min( uHalf.z * 0.22, 0.5 );
  p.z += ( w.x - w.y ) * amt * h;
  p.y += ( w.x * smoothstep( 0.45, 0.9, p.y ) * 0.16 + w.y * 0.07 ) * ( 0.4 + 0.6 * n ) ;
  p.x += w.z * 0.24 * h - w.w * 0.24 * h;
  p += vec3( n, n * 0.6, -n ) * 0.035 * ( w.x + w.y + w.z + w.w );
  if ( aDoor.z > 0.5 && iState.w > 0.001 ) {
    float c = cos( iState.w ), s = sin( iState.w ); vec2 q = p.xz - aDoor.xy;
    p.xz = aDoor.xy + vec2( q.x * c + q.y * s, -q.x * s + q.y * c );
  }
  if ( vgone() ) p = vec3( 0.0, 0.5, 0.0 );
  return p;
}
`;
const VERT_NORMAL = /* glsl */`
#include <beginnormal_vertex>
{
  vec4 w0 = dentW( position ); float dsum = min( 1.4, w0.x + w0.y + w0.z + w0.w );
  objectNormal = normalize( objectNormal + dsum * 0.55 * vec3( vnoise( position * 1.9 ), vnoise( position.yzx * 2.3 ), vnoise( position.zxy * 2.1 ) ) );
  if ( aDoor.z > 0.5 && iState.w > 0.001 ) { float c = cos( iState.w ), s = sin( iState.w ); objectNormal.xz = vec2( objectNormal.x * c + objectNormal.z * s, -objectNormal.x * s + objectNormal.z * c ); }
}`;
const VERT_POS = /* glsl */`
vec3 transformed = vdeform( position );
vMatv = aMat; vPaintC = iPaint; vLocal = position; vStateV = iState; vLampV = iLamp;
`;
const FRAG_PARS = /* glsl */`
uniform float uNightV; uniform float uWetV;
varying vec4 vMatv; varying vec3 vPaintC; varying vec3 vLocal; varying vec4 vStateV; varying vec4 vLampV;
float fh( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float fn( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( fh( i ), fh( i + vec2( 1, 0 ) ), f.x ), mix( fh( i + vec2( 0, 1 ) ), fh( i + 1.0 ), f.x ), f.y ); }
`;

export function createVehicleRenderer(G) {
  const uniforms = { uNightV: { value: 0 }, uWetV: { value: 0 } };
  const built = {};
  const types = {};

  const patch = (mt, half, glass) => {
    mt.onBeforeCompile = (sh) => {
      sh.uniforms.uHalf = { value: half }; sh.uniforms.uNightV = uniforms.uNightV; sh.uniforms.uWetV = uniforms.uWetV;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS)
        .replace('#include <beginnormal_vertex>', VERT_NORMAL).replace('#include <begin_vertex>', VERT_POS);
      let f = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_PARS);
      if (!glass) {
        f = f.replace('#include <color_fragment>', /* glsl */`
          diffuseColor.rgb = mix( vColor.rgb, vPaintC, vMatv.x );
          float grime = fn( vLocal.xz * 5.0 + vLocal.y * 3.0 ) * 0.6 + fn( vLocal.zy * 17.0 ) * 0.4;
          float dirt = ( 1.0 - smoothstep( 0.25, 0.75, vLocal.y ) ) * 0.4 * grime * ( 1.0 - uWetV * 0.6 );
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.13, 0.10, 0.075 ), dirt * step( 0.5, vMatv.x + 0.3 ) );
          float burnt = clamp( vStateV.z * ( 0.75 + 0.6 * grime ), 0.0, 1.0 );
          diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( 0.012 ), vec3( 0.075, 0.035, 0.018 ), grime * grime ), burnt );`)
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix( clamp( vMatv.y + dirt * 0.5, 0.05, 1.0 ), 0.95, burnt );')
          .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMatv.z * ( 1.0 - burnt );')
          .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= vMatv.x * ( 1.0 - burnt ) * ( 1.0 - dirt );')
          .replace('#include <emissivemap_fragment>', /* glsl */`
          {
            float part = floor( vMatv.w + 0.5 ); vec3 e = vec3( 0.0 );
            float rev = step( 5.0, vLampV.y ), tl = vLampV.y - rev * 10.0;
            if ( part == 1.0 ) e = vec3( 1.0, 0.93, 0.8 ) * 7.0 * vLampV.x;
            else if ( part == 2.0 ) e = vec3( 1.0, 0.012, 0.01 ) * tl * 4.2;
            else if ( part == 3.0 ) e = vec3( 1.0, 0.36, 0.03 ) * 4.5 * step( vLampV.z, -0.5 ) + vec3( 1.0, 0.36, 0.03 ) * 4.5 * step( 1.5, vLampV.z );
            else if ( part == 4.0 ) e = vec3( 1.0, 0.36, 0.03 ) * 4.5 * step( 0.5, vLampV.z );
            else if ( part == 5.0 ) e = vec3( 0.9 ) * 2.5 * rev;
            else if ( part == 6.0 ) e = vec3( 1.0, 0.03, 0.05 ) * 9.0 * step( 0.5, vLampV.w ) * step( vLampV.w, 1.5 );
            else if ( part == 7.0 ) e = vec3( 0.05, 0.12, 1.0 ) * 11.0 * step( 1.5, vLampV.w );
            else if ( part == 8.0 ) e = vec3( 1.0, 0.8, 0.5 ) * 1.6 * uNightV * mod( vStateV.x, 2.0 );
            else if ( part == 15.0 || part == 10.0 && vLocal.y > 1.0 ) e = diffuseColor.rgb * vec3( 1.0, 0.82, 0.58 ) * 0.5 * uNightV * mod( vStateV.x, 2.0 );
            totalEmissiveRadiance += e * mix( 2.6, 1.0, uNightV ) * ( 1.0 - burnt ); // lamps have to beat the sun by day
          }`);
      } else {
        f = f.replace('#include <opaque_fragment>', /* glsl */`
          float fr = pow( 1.0 - abs( dot( normalize( normal ), normalize( vViewPosition ) ) ), 3.0 );
          diffuseColor.a = mix( diffuseColor.a, 0.92, fr );
          if ( vStateV.y > 0.02 ) {
            vec2 q = vec2( vLocal.x * 2.2 + vLocal.z * 2.2, vLocal.y * 3.2 ); float best = 9.0, sec = 9.0; vec2 ip = floor( q );
            for ( int i = -1; i <= 1; i ++ ) for ( int j = -1; j <= 1; j ++ ) { vec2 c = ip + vec2( i, j ); vec2 o = c + vec2( fh( c ), fh( c + 9.1 ) ) - q; float d = length( o ); if ( d < best ) { sec = best; best = d; } else if ( d < sec ) sec = d; }
            float ln = ( 1.0 - smoothstep( 0.0, 0.05, sec - best ) ) * step( fh( ip + 3.0 ), vStateV.y * 1.3 );
            outgoingLight = mix( outgoingLight, vec3( 0.55, 0.6, 0.62 ) * ( 0.25 + 0.75 * length( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse ) * 4.0 ), ln * 0.8 ); diffuseColor.a = max( diffuseColor.a, ln * 0.85 );
            if ( vStateV.y > 0.8 && fh( ip ) < ( vStateV.y - 0.8 ) * 3.0 ) discard;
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
    const made = SHAPES[id] ? buildCar(SHAPES[id]) : { auto: buildAuto, bus: buildBus, scooter: buildScooter, bike: buildBike, boat: buildBoat, yacht: buildYacht }[id]();
    const spec = SPECS[id], half = new THREE.Vector3(spec.hx, spec.height, spec.hz);
    const bodyG = made.body.build(), glassG = made.glass.p.length ? made.glass.build(50) : null;
    const T = { id, spec, n: 0, paint: dyn(CAP, 3), dent: dyn(CAP, 4), state: dyn(CAP, 4), lamp: dyn(CAP, 4), tris: bodyG.index.count / 3 };
    const wire = (g) => { g.setAttribute('iPaint', T.paint); g.setAttribute('iDent', T.dent); g.setAttribute('iState', T.state); g.setAttribute('iLamp', T.lamp); };
    wire(bodyG);
    // One material per type only because the half-extents differ; the program is shared.
    const bodyM = patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.06, roughness: 0.4, metalness: 0, side: THREE.DoubleSide }), half, false);
    T.body = new THREE.InstancedMesh(bodyG, bodyM, CAP);
    T.body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    T.body.castShadow = true; T.body.receiveShadow = true; T.body.frustumCulled = false; T.body.count = 0; T.body.visible = false; T.body.name = `veh-${id}`;
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 6 });
    dm.onBeforeCompile = (sh) => { sh.uniforms.uHalf = { value: half }; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS).replace('#include <begin_vertex>', VERT_POS); };
    dm.customProgramCacheKey = () => 'veh-depth';
    T.body.customDepthMaterial = dm;
    G.scene.add(T.body);
    if (glassG) {
      wire(glassG);
      const gm = patch(new THREE.MeshStandardMaterial({ color: 0x070b0d, roughness: 0.05, metalness: 0, transparent: true, opacity: id === 'auto' || id === 'bus' ? 0.22 : 0.5, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.3 }), half, true);
      T.glass = new THREE.InstancedMesh(glassG, gm, CAP);
      T.glass.instanceMatrix = T.body.instanceMatrix;
      T.glass.frustumCulled = false; T.glass.count = 0; T.glass.visible = false; T.glass.renderOrder = 5; T.glass.name = `veh-${id}-glass`;
      G.scene.add(T.glass);
    }
    if (SHAPES[id]) spec.floorY = SHAPES[id].sill + FLOOR; // height of the cabin floor, for seating figures
    types[id] = T; built[id] = true;
    return T;
  }

  // ---- wheels: one instanced mesh, four variants ----
  const WCAP = 220;
  const wheelParts = buildWheel();
  const wheelG = mergeParts(wheelParts);
  const iVar = dyn(WCAP, 1); wheelG.setAttribute('iVar', iVar);
  const wheelVert = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aVar; attribute float iVar; attribute vec4 aMat; varying vec3 vWM;').replace('#include <begin_vertex>', 'float wBurn = step( 9.5, iVar ); vWM = vec3( aMat.y, aMat.z, wBurn ); vec3 transformed = abs( aVar - mod( iVar, 10.0 ) ) < 0.5 ? position : vec3( 0.0 );'); };
  const wheelM = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide });
  wheelM.onBeforeCompile = (sh) => { wheelVert(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWM;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= 1.0 - vWM.z * 0.85;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = max( vWM.x, vWM.z );').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vWM.y * ( 1.0 - vWM.z );'); };
  const wheels = new THREE.InstancedMesh(wheelG, wheelM, WCAP);
  const wdm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 6 }); wdm.onBeforeCompile = wheelVert; wdm.customProgramCacheKey = () => 'veh-wheel-depth';
  wheels.customDepthMaterial = wdm;
  wheels.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  wheels.castShadow = true; wheels.receiveShadow = true; wheels.frustumCulled = false; wheels.count = 0; wheels.name = 'veh-wheels';
  G.scene.add(wheels);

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
          a = ( exp( -l1 * l1 * 4.6 ) + exp( -l2 * l2 * 4.6 ) ) * smoothstep( 0.02, 0.42, y ) * ( 0.5 + 1.0 * ( 1.0 - y ) ) * ( 1.0 - smoothstep( cut - 0.10, cut, y ) ) * smoothstep( 1.0, 0.75, abs( x ) );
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
  const skP = new Float32Array(KN * 12), skA = new Float32Array(KN * 4), skI = [];
  for (let i = 0; i < KN; i++) skI.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
  const skG = new THREE.BufferGeometry();
  const skPA = new THREE.BufferAttribute(skP, 3).setUsage(THREE.DynamicDrawUsage), skAA = new THREE.BufferAttribute(skA, 1).setUsage(THREE.DynamicDrawUsage);
  skG.setAttribute('position', skPA); skG.setAttribute('aA', skAA); skG.setIndex(skI);
  const skM = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5,
    blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
    vertexShader: 'attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }',
    fragmentShader: 'varying float vA; void main(){ gl_FragColor = vec4( vec3( 1.0 - 0.62 * vA ), 1.0 ); }',
  });
  const skids = new THREE.Mesh(skG, skM); skids.frustumCulled = false; skids.renderOrder = 989; skids.name = 'veh-skids'; skids.visible = false;
  G.scene.add(skids);
  let skHead = 0, skDirty = false, skCount = 0;
  // Extends the mark of one wheel. `last` is a per-wheel scratch object.
  function skid(last, x, y, z, w, strength) {
    if (strength < 0.08) { last.on = false; return; }
    if (!last.on) { last.on = true; last.x = x; last.z = z; last.a = 0; last.h = false; return; }
    const dx = x - last.x, dz = z - last.z, d = Math.hypot(dx, dz);
    if (d < 0.28) return;
    if (d > 4) { last.on = false; return; }
    const nx = (-dz / d) * w * 0.5, nz = (dx / d) * w * 0.5, o = skHead * 12, a = Math.min(1, strength);
    if (!last.h) { last.lx = last.x - nx; last.lz = last.z - nz; last.rx = last.x + nx; last.rz = last.z + nz; }
    skP.set([last.lx, y, last.lz, last.rx, y, last.rz, x - nx, y, z - nz, x + nx, y, z + nz], o);
    skA.set([last.a, last.a, a, a], skHead * 4);
    last.lx = x - nx; last.lz = z - nz; last.rx = x + nx; last.rz = z + nz; last.h = true; last.x = x; last.z = z; last.a = a;
    skHead = (skHead + 1) % KN; skCount = Math.min(KN, skCount + 1); skDirty = true;
  }

  // The player's real headlight (a spot) belongs to RENDER; see updateHeadlights in src/render.
  // ---- boat wakes: the skid program again, with negative wear, which brightens instead of darkening ----
  const WN = 900, wkP = new Float32Array(WN * 12), wkA = new Float32Array(WN * 4), wkI = [];
  for (let i = 0; i < WN; i++) wkI.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
  const wkG = new THREE.BufferGeometry(), wkPA = new THREE.BufferAttribute(wkP, 3).setUsage(THREE.DynamicDrawUsage), wkAA = new THREE.BufferAttribute(wkA, 1).setUsage(THREE.DynamicDrawUsage);
  wkG.setAttribute('position', wkPA); wkG.setAttribute('aA', wkAA); wkG.setIndex(wkI);
  const wakes = new THREE.Mesh(wkG, skM); wakes.frustumCulled = false; wakes.renderOrder = 988; wakes.name = 'veh-wakes'; wakes.visible = false;
  G.scene.add(wakes);
  const trails = new Map(), LIFE = 9;
  function trail(v, t) {
    let T = trails.get(v);
    if (Math.abs(v.speed) < 1.2) { if (T) T.gap = true; return; }
    if (!T) trails.set(v, (T = { hx: v.hx, n: [], gap: false }));
    const s = Math.sin(v.heading), c = Math.cos(v.heading), x = v.mesh.position.x - s * v.hz * 0.92, z = v.mesh.position.z + c * v.hz * 0.92, L = T.n[T.n.length - 1];
    if (L && Math.hypot(x - L.x, z - L.z) < 0.5 + v.hx * 0.35) return;
    const j = (a) => { const q = Math.sin(x * 12.9 + z * 78.2 + a * 37.7) * 43758.5; return q - Math.floor(q); }; // churn: no two metres of foam alike
    T.n.push({ j: [0.35 + j(1), 0.25 + 1.1 * j(2), 0.25 + 1.1 * j(3)], w: 0.7 + 0.6 * j(4), x, z, rx: c, rz: s, t, k: Math.min(1, Math.abs(v.speed) / (v.spec.topSpeed * 0.6)), gap: T.gap }); T.gap = false;
    if (T.n.length > 44) T.n.shift();
  }
  function drawTrails(t) {
    let o = 0; const y = SEA_Y + 0.07;
    for (const [v, T] of trails) {
      while (T.n.length && (t - T.n[0].t > LIFE || t < T.n[0].t)) T.n.shift();
      if (!T.n.length) { trails.delete(v); continue; }
      for (let i = 1; i < T.n.length && o + 6 <= WN; i++) {
        const A = T.n[i - 1], B = T.n[i]; if (B.gap) continue;
        const f = (q) => { const g = (t - q.t) / LIFE; return [g, q.k * (1 - g) * (1 - g)]; }, [ga, fa] = f(A), [gb, fb] = f(B);
        // Turbulent centre band, then the two diverging arms; each is a pair of quads feathered to nothing at the edges.
        for (const [n, off, spread, w0, w1, k] of [[0, 0, 0, T.hx * 0.75, T.hx * 1.5, 4.2], [1, T.hx * 0.8, 7, 0.45, 1.5, 2.4], [2, -T.hx * 0.8, -7, 0.45, 1.5, 2.4]]) {
          const ca = off + spread * ga, cb = off + spread * gb, wa = (w0 + (w1 - w0) * ga) * A.w, wb = (w0 + (w1 - w0) * gb) * B.w;
          for (const e of [-1, 1]) {
            wkP.set([A.x + A.rx * ca, y, A.z + A.rz * ca, A.x + A.rx * (ca + e * wa), y, A.z + A.rz * (ca + e * wa), B.x + B.rx * cb, y, B.z + B.rz * cb, B.x + B.rx * (cb + e * wb), y, B.z + B.rz * (cb + e * wb)], o * 12);
            wkA.set([-k * fa * A.j[n], 0, -k * fb * B.j[n], 0], o * 4); o++;
          }
        }
      }
    }
    wakes.visible = o > 0; if (!o) return false;
    wkG.setDrawRange(0, o * 6); for (const [a, n] of [[wkPA, o * 12], [wkAA, o * 4]]) { a.clearUpdateRanges(); a.addUpdateRange(0, n); a.needsUpdate = true; }
    return true;
  }

  const m4 = new THREE.Matrix4(), mW = new THREE.Matrix4(), mL = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), p3 = new THREE.Vector3(), s3 = new THREE.Vector3(1, 1, 1), off = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  const frustum = new THREE.Frustum(), pv = new THREE.Matrix4(), sph = new THREE.Sphere(), col = new THREE.Color();
  const mBase = new THREE.Matrix4();
  const lerpA = (a, b, t) => { let d = b - a; if (d > Math.PI) d -= Math.PI * 2; else if (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
  let nW = 0, nS = 0, nG = 0, nP = 0;
  const addPool = (x, y, z, size, r, g, b, kind, dx, dz) => { if (nP >= PCAP) return; const i = nP++; pA.array.set([x, y, z, size], i * 4); pB.array.set([r, g, b, kind], i * 4); pC.array[i * 2] = dx; pC.array[i * 2 + 1] = dz; };
  const addGlow = (x, y, z, size, r, g, b, kind, dx, dz) => { if (nG >= GCAP) return; const i = nG++; gA.array.set([x, y, z, size], i * 4); gB.array.set([r, g, b, kind], i * 4); gC.array[i * 2] = dx; gC.array[i * 2 + 1] = dz; };

  // Writes v.mesh from the interpolated state. Returns nothing; mBase holds the unsprung frame.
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
    if (s.twoWheeler || v.tipped || Math.abs(tip) > 0.02) mBase.copy(v.mesh.matrix);
    else { e.set(v.gPitch, -h, -v.gRoll); q.setFromEuler(e); mBase.compose(p3.set(x, v.gyVis = y, z), q, one); }
  }

  function frame(alpha) {
    const cam = G.camera, night = G.time.night, t = G.time.t;
    uniforms.uNightV.value = Math.min(1, night * 1.3); uniforms.uWetV.value = G.weather.wetness;
    cam.updateMatrixWorld(); pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); frustum.setFromProjectionMatrix(pv);
    const C = cam.position;
    for (const k in types) types[k].n = 0;
    nW = nS = nG = nP = 0;
    for (const v of G.vehicles) {
      poseMesh(v, alpha);
      const P = v.mesh.position, d2 = (P.x - C.x) ** 2 + (P.z - C.z) ** 2;
      sph.center.copy(P); sph.center.y += 1; sph.radius = v.spec.radius + 1.5;
      if (d2 > 520 * 520 || (d2 > 900 && !frustum.intersectsSphere(sph))) { if (v !== G.player.vehicle) continue; }
      const T = types[v.type] || buildType(v.type), i = T.n;
      if (i >= CAP) continue;
      T.n++;
      const near = d2 < 130 * 130;
      v.mesh.matrix.toArray(T.body.instanceMatrix.array, i * 16);
      T.paint.array.set(v.paint, i * 3);
      const D = v.dent; T.dent.array.set(D, i * 4);
      const ownDriver = v.driver && v.driver !== 'player';
      let bits = (ownDriver ? 1 : 0) + (!v.destroyed && v.occupants > (v.driver ? 1 : 0) ? 2 : 0) + (v.lost & 1 ? 4 : 0) + (v.lost & 2 ? 8 : 0);
      if (v.driver === 'player') bits += 0; if (v.hideDriver) bits &= ~1;
      T.state.array.set([bits, v.crack, v.burn, v.doorAngle], i * 4);
      const on = v.lightsOn && !v.destroyed, blink = (t * 1.5 + v.id * 0.37) % 1 < 0.5;
      const head = on && !(v.lost & 4) ? 1 : 0, tail = v.destroyed ? 0 : (on ? 0.3 : 0) + (v.braking ? 0.9 : 0) + (v.speed < -0.4 && v.driver ? 10 : 0);
      const ind = v.destroyed || !blink ? 0 : v.hazard ? 2 : v.indicator || 0;
      const siren = v.ctrl.siren && !v.destroyed ? ((t * 6) % 2 < 1 ? 1 : 2) * ((t * 24) % 2 < 1.35 ? 1 : 0) : 0;
      T.lamp.array.set([head, tail, ind, siren], i * 4);

      // Wheels.
      const s = v.spec, steer = v.steerAngle || 0;
      for (let k = 0; k < s.wheelPos.length && nW < WCAP; k++) {
        const w = s.wheelPos[k];
        const ang = w[3] ? v.wheelAngR : v.wheelAng;
        e.set(-ang, w[2] ? -steer : 0, 0); q.setFromEuler(e);
        const camber = v.destroyed ? 0.05 : 0;
        mL.compose(p3.set(w[0], s.wheelR - camber, w[1]), q, s3.set(s.wheelW, s.wheelR, s.wheelR));
        mW.multiplyMatrices(mBase, mL); mW.toArray(wheels.instanceMatrix.array, nW * 16); iVar.array[nW] = s.wheelVar + (v.destroyed ? 10 : 0); nW++;
      }
      // Signs.
      if (near && v.burn < 0.5) for (const sg of SIGNS[v.type] || []) {
        if (nS >= SCAP) break;
        if ((sg.part === 1 && v.lost & 1) || (sg.part === 2 && v.lost & 2)) continue;
        const uv = atlas.uv(sg.k, v);
        e.set(sg.rx || 0, sg.ry || 0, 0); q.setFromEuler(e); mL.compose(p3.set(sg.x, sg.y, sg.z + (sg.z < 0 ? D[0] : -D[1]) * 0.3), q, s3.set(sg.w, sg.h, 1));
        mW.multiplyMatrices(v.mesh.matrix, mL); mW.toArray(signs.instanceMatrix.array, nS * 16); iUV.array.set(uv, nS * 4); iGlow.array[nS] = (sg.glow || 0) * night * (v.driver ? 1 : 0) + (on ? 0.08 : 0); nS++;
      }
      // Flares and pools.
      const LP = LAMPS[v.type], me = v.mesh.matrix.elements;
      const fxx = -me[8], fzz = -me[10], W = (x, y, z) => { p3.set(x, y, z).applyMatrix4(v.mesh.matrix); return p3; };
      if (head) {
        const k = 0.35 + 0.65 * night;
        for (const sx of LP.x ? [1, -1] : [0]) { const w = W(sx * LP.x, LP.y, LP.z); addGlow(w.x, w.y, w.z, 0.46, 1.3 * k, 1.08 * k, 0.76 * k, 0, fxx, fzz); }
        if (night > 0.15 && !v.tipped && !s.water) { const w = W(0, 0, LP.z - 0.5), a = (LP.x ? 0.85 : 0.7) * night; addPool(w.x, (v.gyMean ?? 0) + 0.04, w.z, LP.x ? 10.5 : 7.5, a, a * 0.84, a * 0.56, 1, fxx, fzz); }
      }
      if (!v.destroyed && (tail % 10) > 0.2) { const k = Math.min(1.2, tail % 10); for (const sx of LP.tx ? [1, -1] : [0]) { const w = W(sx * LP.tx, LP.ty, LP.tz); addGlow(w.x, w.y, w.z, 0.32 + 0.35 * k, 0.9 * k, 0.05 * k, 0.03 * k, 0, -fxx, -fzz); } }
      if (ind) for (const sd of [1, -1]) if (ind === 2 || ind === sd) { // indicators: amber at both ends of the side
        const hx = LP.x ? LP.x + 0.06 : 0.3, tx = LP.tx || 0.12; let w = W(sd * hx, LP.y - 0.08, LP.z); addGlow(w.x, w.y, w.z, 0.42, 1.1, 0.42, 0.03, 0, fxx, fzz);
        w = W(sd * tx, LP.ty - 0.06, LP.tz); addGlow(w.x, w.y, w.z, 0.42, 1.1, 0.42, 0.03, 0, -fxx, -fzz);
      }
      if (siren) { const w = W(siren === 1 ? 0.36 : -0.36, 1.95, -0.1); const r = siren === 1; const tcx = C.x - w.x, tcz = C.z - w.z, l = Math.hypot(tcx, tcz) || 1; addGlow(w.x, w.y, w.z, 2.2, r ? 2.6 : 0.15, 0.12, r ? 0.15 : 3.2, 0, tcx / l, tcz / l); if (night > 0.2) for (const dd of [1, -1]) addPool(w.x, (v.gyMean ?? 0) + 0.04, w.z, 6, r ? 3.2 * night : 0.05, 0.05, r ? 0.05 : 4 * night, 2, fzz * dd, -fxx * dd); }
      if (s.water) trail(v, t);
    }
    let calls = 0;
    for (const k in types) {
      const T = types[k]; T.body.count = T.n; T.body.visible = T.n > 0; if (T.glass) { T.glass.count = T.n; T.glass.visible = T.n > 0; }
      if (T.n) { calls += T.glass ? 2 : 1; for (const a of [T.body.instanceMatrix, T.paint, T.dent, T.state, T.lamp]) { a.clearUpdateRanges(); a.addUpdateRange(0, T.n * a.itemSize); a.needsUpdate = true; } }
    }
    const flush = (mesh, n, attrs) => { mesh.visible = n > 0; if (mesh.isInstancedMesh) mesh.count = n; if (n) { calls++; for (const a of attrs) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } } };
    flush(wheels, nW, [wheels.instanceMatrix, iVar]); flush(signs, nS, [signs.instanceMatrix, iUV, iGlow]); glowG.instanceCount = nG; flush(glow, nG, [gA, gB, gC]); poolG.instanceCount = nP; flush(pools, nP, [pA, pB, pC]);
    if (drawTrails(t)) calls++;
    if (skDirty) { skPA.needsUpdate = true; skAA.needsUpdate = true; skDirty = false; }
    skids.visible = skCount > 0; if (skCount) calls++;
    stats.calls = calls; stats.drawn = nW ? Object.values(types).reduce((a, T) => a + T.n, 0) : 0;
  }
  const stats = { calls: 0, drawn: 0 };

  return { frame, skid, stats, buildType, types, plateIndex: atlas.count, poseMesh };
}

// Lamp anchor points used for flares, light pools and the player's spotlights.
const carL = (x, y, L, tx, ty) => ({ x, y, z: -L / 2 - 0.02, tx, ty, tz: L / 2 + 0.04 });
export const LAMPS = {
  taxi: carL(0.505, 0.66, 3.98, 0.6, 0.65), hatch: carL(0.54, 0.68, 3.6, 0.58, 0.88), sedan: carL(0.58, 0.64, 4.3, 0.56, 0.84), suv: carL(0.66, 0.86, 4.46, 0.78, 1.0), police: carL(0.66, 0.86, 4.46, 0.78, 1.0),
  sports: carL(0.58, 0.54, 4.1, 0.45, 0.76), van: carL(0.62, 0.8, 4.46, 0.76, 0.85), auto: { x: 0, y: 0.72, z: -1.28, tx: 0.47, ty: 0.62, tz: 1.34 }, bus: { x: 0.84, y: 0.82, z: -BUS.L / 2 - 0.08, tx: 0.98, ty: 0.9, tz: BUS.L / 2 + 0.04 },
  sedan2: carL(0.58, 0.67, 4.8, 0.62, 0.81), sedan3: carL(0.52, 0.67, 4.08, 0.64, 0.74), sports2: carL(0.66, 0.575, 4.5, 0.5, 0.74), sports3: carL(0.505, 0.57, 3.76, 0.46, 0.63),
  boat: { x: 0, y: 1.03, z: -2.64, tx: 0.62, ty: 0.5, tz: 3.06 }, yacht: { x: 0, y: 3.78, z: -2.66, tx: 1.7, ty: 1.28, tz: 8.17 },
  scooter: { x: 0, y: 0.94, z: -0.63, tx: 0, ty: 0.67, tz: 0.96 }, bike: { x: 0, y: 0.88, z: -0.7, tx: 0, ty: 0.83, tz: 0.93 },
};

function mergeParts(parts) {
  const names = Object.keys(parts[0].attributes), g = new THREE.BufferGeometry();
  let nv = 0; const idx = [];
  for (const p of parts) { for (const i of p.index.array) idx.push(i + nv); nv += p.attributes.position.count; }
  for (const n of names) { const k = parts[0].attributes[n].itemSize, a = new Float32Array(nv * k); let o = 0; for (const p of parts) { a.set(p.attributes[n].array, o); o += p.attributes[n].array.length; } g.setAttribute(n, new THREE.BufferAttribute(a, k)); }
  g.setIndex(idx);
  return g;
}

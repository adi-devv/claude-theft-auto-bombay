// World-space markers: a lamp-ray rosette on the ground, a floating icon tile and, for the
// current objective, a string of light above it. Three instanced draw calls
// sharing one shader program: `uKind` says which of the three is being drawn. Owner: PLAY.
import * as THREE from 'three';
import { drawGlyph, GLYPH, KIND } from '../ui/glyphs.js';

const MAX = 48, GRID = 5, CELL = 128;
const NAMES = Object.keys(GLYPH);

function iconAtlas() {
  const c = document.createElement('canvas');
  c.width = c.height = GRID * CELL;
  const x = c.getContext('2d');
  NAMES.forEach((n, i) => {
    const cx = (i % GRID + 0.5) * CELL, cy = (Math.floor(i / GRID) + 0.5) * CELL;
    // Red channel = tile body, green = glyph; colours are applied in the shader.
    const r = CELL * 0.4, k = CELL * 0.13;
    x.fillStyle = '#f00';
    x.beginPath();
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const a = [cx + sx * r, cy + sy * (r - k)], b = [cx + sx * (r - k), cy + sy * (r - k)], d = [cx + sx * (r - k), cy + sy * r];
      const seq = sx * sy > 0 ? [a, b, d] : [d, b, a];
      for (const p of seq) x.lineTo(p[0], p[1]);
    }
    x.closePath(); x.fill();
    x.fillStyle = '#ff0';
    drawGlyph(x, n, cx, cy, CELL * 0.5);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4;
  return t;
}

function geometry(base, attrs) {
  const g = new THREE.InstancedBufferGeometry();
  g.index = base.index;
  g.setAttribute('position', base.attributes.position); g.setAttribute('uv', base.attributes.uv);
  for (const [n, a] of Object.entries(attrs)) g.setAttribute(n, a);
  g.instanceCount = 0;
  return g;
}

const OUT = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';

export function createMarkerVisuals(G) {
  const iPos = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); // xyz, radius
  const iCol = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); // rgb, tile
  const uniforms = { uTime: { value: 0 }, uNight: { value: 0 }, uMap: { value: iconAtlas() } };
  // Blending and offsets are render state, so these materials all compile to the same program.
  const material = (kind, more) => new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uKind: { value: kind } }, transparent: true, depthWrite: false, ...more,
    vertexShader: `attribute vec4 iPos, iCol; uniform float uTime, uNight; uniform int uKind; varying vec2 vP; varying vec3 vC; varying float vA;
      void main(){ vC = iCol.rgb; vA = 1.0;
        if (uKind == 0) { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * vec4(iPos.xyz + vec3(position.x, 0.06, position.z) * iPos.w * 1.25, 1.0); }
        else if (uKind == 1) { float n = floor(iCol.a + 0.5);
          vP = (vec2(mod(n, ${GRID}.0), ${GRID - 1}.0 - floor(n / ${GRID}.0)) + uv) / ${GRID}.0;
          vec4 mv = viewMatrix * vec4(iPos.x, iPos.y + 2.5 + sin(uTime * 2.0 + iPos.x) * 0.08, iPos.z, 1.0);
          float s = 0.4 * clamp(-mv.z / 20.0, 0.8, 4.2); vA = smoothstep(6.5, 13.0, -mv.z); // gone before it can fill the view
          mv.y += max(0.0, s - 0.4) * 1.4;
          mv.xy += position.xy * s; gl_Position = projectionMatrix * mv; }
        else { vP = uv; vec4 mv0 = viewMatrix * vec4(iPos.xyz, 1.0); vec4 mv = viewMatrix * vec4(iPos.x, iPos.y + 0.1 + position.y * 34.0 * clamp(-mv0.z / 90.0, 1.0, 2.4), iPos.z, 1.0);
          vA = smoothstep(7.0, 24.0, -mv.z); mv.x += position.x * mix(1.7, 0.8, uNight) * clamp(-mv.z / 60.0, 0.4, 7.0); gl_Position = projectionMatrix * mv; } }`,
    fragmentShader: `uniform sampler2D uMap; uniform float uTime, uNight; uniform int uKind; varying vec2 vP; varying vec3 vC; varying float vA;
      void main(){
        float r = length(vP), w = fwidth(r) * 1.2; vec2 t = texture2D(uMap, vP).rg;
        if (uKind == 0) { float a = atan(vP.y, vP.x);
          float rim = smoothstep(0.80 - w, 0.80, r) * (1.0 - smoothstep(0.86, 0.86 + w, r));
          float beads = smoothstep(0.35, 0.0, length(vec2((fract(a / 6.28318 * 20.0 + uTime * 0.35) - 0.5) * r * 6.28318 / 20.0, r - 0.94)) * 9.0);
          float rays = step(0.5, fract(a / 6.28318 * 12.0 - uTime * 0.06)) * smoothstep(0.25, 0.8, r) * (1.0 - step(0.8, r)) * 0.22;
          float f = rim + beads * 1.4 + rays;
          if (f < 0.01) discard;
          gl_FragColor = vec4(vC * f * mix(1.0, 0.8, uNight), f); }
        else if (uKind == 1) { if (t.r < 0.4 || vA < 0.01) discard;
          gl_FragColor = vec4(mix(vC * 1.05, vec3(0.012, 0.008, 0.02), smoothstep(0.4, 0.6, t.g)), smoothstep(0.35, 0.6, t.r) * vA); }
        else { float x = abs(vP.x - 0.5) * 2.0, bead = fract(vP.y * 14.0 - uTime * 0.5) - 0.5;
          float lamp = smoothstep(0.42, 0.0, length(vec2(x, bead * 1.6)));
          float f = (lamp * 0.35 + smoothstep(0.42, 0.26, x) * 0.62 + smoothstep(1.0, 0.3, x) * 0.2) * pow(1.0 - vP.y, mix(0.35, 0.7, uNight)) * vA;
          // A dark edge inside the glow keeps the shaft legible against a bright sky.
          float rim = smoothstep(0.3, 0.42, x) * (1.0 - smoothstep(0.55, 0.8, x)) * (1.0 - uNight) * 0.85;
          gl_FragColor = vec4(vC * mix(1.0, 0.25, rim) * (1.0 + uNight * 0.5), min(0.9, f + rim * 0.75 * vA * (1.0 - vP.y))); }
        ${OUT} }`,
  });

  const flat = new THREE.PlaneGeometry(2, 2); flat.rotateX(-Math.PI / 2);
  const ringGeo = geometry(flat, { iPos, iCol });
  const ring = new THREE.Mesh(ringGeo, material(0, { blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  const tilePlane = new THREE.PlaneGeometry(2, 2);
  const tileGeo = geometry(tilePlane, { iPos, iCol });
  const tile = new THREE.Mesh(tileGeo, material(1));
  const bPos = new THREE.InstancedBufferAttribute(new Float32Array(4 * 4), 4), bCol = new THREE.InstancedBufferAttribute(new Float32Array(4 * 4), 4);
  const beamPlane = new THREE.PlaneGeometry(1, 1); beamPlane.translate(0, 0.5, 0);
  const beamGeo = geometry(beamPlane, { iPos: bPos, iCol: bCol });
  const beam = new THREE.Mesh(beamGeo, material(2, { depthTest: false })); // seen over the rooftops: it is a guide, not a lamp
  for (const m of [ring, tile, beam]) { m.frustumCulled = false; m.visible = false; G.scene.add(m); }
  ring.renderOrder = 2; beam.renderOrder = 3; tile.renderOrder = 4;

  const col = new THREE.Color();
  return {
    frame() {
      const cam = G.camera.position;
      uniforms.uTime.value = G.time.t; uniforms.uNight.value = G.time.night;
      let n = 0, b = 0;
      const hide = !G.params.hud || !!G.scenes?.view.on;
      if (!hide) for (const m of G.markers) {
        if (m.world === false || n >= MAX) continue;
        const dx = m.x - cam.x, dz = m.z - cam.z, d2 = dx * dx + dz * dz;
        const main = m.beam;
        if (d2 > (main ? 1e7 : 14400)) continue;
        const y = m.y ?? G.world.groundY(m.x, m.z);
        col.set(m.color || KIND[m.kind]?.color || '#ffffff');
        iPos.setXYZW(n, m.x, y, m.z, m.radius || 2);
        iCol.setXYZW(n, col.r, col.g, col.b, Math.max(0, NAMES.indexOf(m.glyph || KIND[m.kind]?.glyph || 'target')));
        n++;
        if (main && b < 4 && d2 > 49) { bPos.setXYZW(b, m.x, y, m.z, 1); bCol.setXYZW(b, col.r, col.g, col.b, 0); b++; }
      }
      // Dropped money and weapons get a small ring to catch the eye, without a tile. Hidden finds do not.
      let g = n;
      if (!hide) for (const p of G.pickups) {
        if (!p.drop || p.stash || g >= MAX || (p.kind !== 'cash' && p.kind !== 'weapon') || (p.x - cam.x) ** 2 + (p.z - cam.z) ** 2 > 2500) continue;
        col.set(p.kind === 'cash' ? '#9ad17f' : '#ff8b4a');
        iPos.setXYZW(g, p.x, G.world.groundY(p.x, p.z), p.z, 0.5 + Math.sin(G.time.t * 3 + p.x) * 0.06); iCol.setXYZW(g, col.r, col.g, col.b, 0); g++;
      }
      ringGeo.instanceCount = g; tileGeo.instanceCount = n; ring.visible = g > 0; tile.visible = n > 0; n = g;
      beamGeo.instanceCount = b; beam.visible = b > 0;
      if (n) { iPos.needsUpdate = true; iCol.needsUpdate = true; }
      if (b) { bPos.needsUpdate = true; bCol.needsUpdate = true; }
    },
  };
}

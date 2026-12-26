// ROUND-0 STUB. The WORLD builder replaces this file in round 1 with the real renderer:
// PBR lighting, cascaded shadows, sky, fog, weather, bloom and tone mapping.
// Contract: ARCHITECTURE.md sections 3, 4.3 (WORLD → everyone) and 8.
import * as THREE from 'three';

export default function create(G) {
  let renderer;
  return {
    name: 'render',
    stub: true,
    async init() {
      renderer = new THREE.WebGLRenderer({ canvas: G.canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      const resize = () => {
        const w = window.innerWidth, h = window.innerHeight;
        renderer.setSize(w, h, false);
        G.camera.aspect = w / h;
        G.camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', resize);
      resize();
      G.scene.background = new THREE.Color(0x1a2233);
      G.scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x30281c, 1.6));
      const sun = new THREE.DirectionalLight(0xffd2a0, 2.2);
      sun.position.set(-300, 220, 120);
      G.scene.add(sun);
      G.render = {
        renderer,
        quality: G.params.q,
        envMap: null,
        render: () => renderer.render(G.scene, G.camera),
        info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }),
        addGlow: () => null,
        particles: { emit() {} },
        decal: () => null,
      };
    },
    update() {},
  };
}

// ROUND-0 STUB. The DRIVE builder replaces this file in round 1 with the chase, on-foot,
// aim and cinematic cameras. This placeholder is a fixed bird's-eye view over the player
// so the diagnostic map can be seen. Contract: ARCHITECTURE.md section 4.3.
export default function create(G) {
  return {
    name: 'camera',
    stub: true,
    async init() {
      G.cameraSys = { shake() {}, setMode() {}, aimRay: () => null, mode: 'stub' };
    },
    update() {},
    frame() {
      const p = G.player.pos;
      G.camera.position.set(p.x, 260, p.z + 190);
      G.camera.lookAt(p.x, 0, p.z);
    },
  };
}

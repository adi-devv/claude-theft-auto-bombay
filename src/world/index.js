// ROUND-0 STUB. The WORLD builder replaces this file in round 1 with the real city.
// What is here is a flat diagnostic view of the map contract (mapdata + roadnet) so the
// harness has something to capture: land, zones, road ribbons, junction discs, lane
// direction ticks and landmark massing blocks. None of it is game art.
import * as THREE from 'three';

export default function create(G) {
  const { map, roadnet } = G.world;
  const group = new THREE.Group();
  let marker;

  const flat = (color, y) => new THREE.MeshLambertMaterial({ color, polygonOffset: true, polygonOffsetFactor: -y, polygonOffsetUnits: -y });

  function polyMesh(poly, color, y) {
    const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
    const g = new THREE.ShapeGeometry(shape);
    g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, flat(color, y));
    m.position.y = y * 0.02;
    return m;
  }

  function buildRoads() {
    const road = [], foot = [], tick = [];
    const quad = (arr, a, b, c, d) => arr.push(a.x, 0, a.z, c.x, 0, c.z, b.x, 0, b.z, b.x, 0, b.z, c.x, 0, c.z, d.x, 0, d.z);
    for (const r of roadnet.roads) {
      const L = roadnet.offsetLine(r, -r.half, 0, r.length), R = roadnet.offsetLine(r, r.half, 0, r.length);
      const FL = roadnet.offsetLine(r, -r.half - r.footL, r.sA, r.sB), FR = roadnet.offsetLine(r, r.half + r.footR, r.sA, r.sB);
      for (let i = 0; i < L.length - 1; i++) quad(road, L[i], R[i], L[i + 1], R[i + 1]);
      for (let i = 0; i < FL.length - 1; i++) quad(foot, FL[i], FR[i], FL[i + 1], FR[i + 1]);
      // Lane direction ticks: a short dash every 24 m on each lane, drawn nearer its tail,
      // so left-hand traffic is visible from above.
      for (const dir of [1, -1]) for (let ln = 0; ln < r.lanes; ln++) {
        for (let s = r.sA + 8; s < r.sB - 8; s += 24) {
          const p = roadnet.lane(r, dir, ln, s), f = { x: Math.sin(p.heading), z: -Math.cos(p.heading) }, w = { x: Math.cos(p.heading) * 0.25, z: Math.sin(p.heading) * 0.25 };
          const a = { x: p.x - w.x, z: p.z - w.z }, b = { x: p.x + w.x, z: p.z + w.z };
          const tip = { x: p.x + f.x * 5, z: p.z + f.z * 5 };
          tick.push(a.x, 0, a.z, b.x, 0, b.z, tip.x, 0, tip.z);
        }
      }
    }
    const mk = (arr, color, y) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -y, polygonOffsetUnits: -y }));
      m.position.y = y * 0.02;
      return m;
    };
    group.add(mk(foot, 0x8d8a82, 3), mk(road, 0x2b2d31, 4), mk(tick, 0xe8c85a, 6));
    for (const n of roadnet.nodes.values()) {
      const disc = new THREE.Mesh(new THREE.CircleGeometry(n.radius, 32), new THREE.MeshBasicMaterial({ color: n.kind === 'signal' ? 0x3a3d44 : 0x303238, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(n.x, 0.1, n.z);
      group.add(disc);
      if (n.kind === 'roundabout') {
        const isl = new THREE.Mesh(new THREE.CylinderGeometry(n.island, n.island, 0.6, 32), new THREE.MeshLambertMaterial({ color: 0x4f7a4a }));
        isl.position.set(n.x, 0.3, n.z);
        group.add(isl);
      }
    }
  }

  return {
    name: 'world',
    stub: true,
    async init() {
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshLambertMaterial({ color: 0x1d4458 }));
      sea.rotation.x = -Math.PI / 2;
      sea.position.y = -1.5;
      group.add(sea, polyMesh(map.LAND, 0x6f6a5f, 1));
      const zoneColor = { grass: 0x4f7a4a, sand: 0xcdb98a, plaza: 0x9a958a, rail: 0x4a4038 };
      for (const z of map.ZONES) {
        const poly = z.poly || Array.from({ length: 32 }, (_, i) => [z.circle.x + Math.cos((i / 32) * Math.PI * 2) * z.circle.r, z.circle.z + Math.sin((i / 32) * Math.PI * 2) * z.circle.r]);
        group.add(polyMesh(poly, zoneColor[z.surface] || 0x777777, 2));
      }
      buildRoads();
      for (const rl of map.RAIL) {
        const pts = rl.pts.map(([x, z, y]) => new THREE.Vector3(x, y + 0.6, z));
        group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xff8844 })));
      }
      for (const l of map.LANDMARKS) {
        const box = new THREE.Mesh(new THREE.BoxGeometry(l.w, l.h, l.d), new THREE.MeshLambertMaterial({ color: l.backdrop ? 0x2f3a33 : 0xc9a46a }));
        box.position.set(l.x, l.h / 2, l.z);
        box.rotation.y = -(l.heading * Math.PI) / 180;
        group.add(box);
        // A small dark wedge on the facade side shows which way the landmark faces.
        const nose = new THREE.Mesh(new THREE.BoxGeometry(l.w * 0.3, l.h * 0.5, 3), new THREE.MeshLambertMaterial({ color: 0x5a3a22 }));
        nose.position.set(0, -l.h * 0.25, -l.d / 2 - 1.5);
        box.add(nose);
      }
      marker = new THREE.Mesh(new THREE.ConeGeometry(4, 14, 12), new THREE.MeshBasicMaterial({ color: 0xff3355 }));
      group.add(marker);
      G.scene.add(group);
      G.world.landmarks = map.LANDMARKS;
    },
    update() {
      marker.position.set(G.player.pos.x, 9, G.player.pos.z);
    },
    telemetry: () => ({ roads: roadnet.roads.length, nodes: roadnet.nodes.size, roadKm: +(roadnet.totalLength / 1000).toFixed(2) }),
  };
}

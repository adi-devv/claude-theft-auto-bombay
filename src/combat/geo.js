// Merges simple primitives into one vertex-coloured geometry (one draw call per prop). Owner: PLAY.
import * as THREE from 'three';

// parts: [{ s:[w,h,d] | cyl:[rTop,rBottom,h,seg], p:[x,y,z], r:[rx,ry,rz], c:0xrrggbb }]
export function mergeParts(parts) {
  const pos = [], nor = [], col = [], idx = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  const one = new THREE.Vector3(1, 1, 1), at = new THREE.Vector3();
  for (const p of parts) {
    const g = p.cyl ? new THREE.CylinderGeometry(p.cyl[0], p.cyl[1], p.cyl[2], p.cyl[3] || 10) : new THREE.BoxGeometry(p.s[0], p.s[1], p.s[2]);
    const r = p.r || [0, 0, 0];
    m.compose(at.fromArray(p.p), q.setFromEuler(e.set(r[0], r[1], r[2])), one);
    g.applyMatrix4(m);
    c.set(p.c);
    const base = pos.length / 3, P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i++) {
      pos.push(P.getX(i), P.getY(i), P.getZ(i));
      nor.push(N.getX(i), N.getY(i), N.getZ(i));
      col.push(c.r, c.g, c.b);
    }
    for (let i = 0; i < g.index.count; i++) idx.push(base + g.index.getX(i));
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.setIndex(idx);
  return out;
}

const STEEL = 0x3a3f47, DARK = 0x17191d, WOOD = 0x7a4a26, BRASS = 0xc9a24a;

// Weapon models: grip at the origin, muzzle toward −Z.
export const WEAPON_PARTS = {
  pistol: [
    { s: [0.035, 0.045, 0.22], p: [0, 0.055, -0.07], c: STEEL },
    { s: [0.028, 0.02, 0.17], p: [0, 0.028, -0.055], c: DARK },
    { s: [0.034, 0.12, 0.05], p: [0, -0.025, 0.012], r: [-0.22, 0, 0], c: WOOD },
    { s: [0.012, 0.03, 0.05], p: [0, 0.0, -0.045], c: DARK },
  ],
  shotgun: [
    { cyl: [0.016, 0.016, 0.62, 8], p: [0, 0.07, -0.46], r: [Math.PI / 2, 0, 0], c: STEEL },
    { cyl: [0.017, 0.017, 0.46, 8], p: [0, 0.032, -0.38], r: [Math.PI / 2, 0, 0], c: DARK },
    { s: [0.05, 0.05, 0.17], p: [0, 0.032, -0.36], c: WOOD },
    { s: [0.045, 0.085, 0.22], p: [0, 0.045, -0.06], c: DARK },
    { s: [0.04, 0.09, 0.32], p: [0, -0.005, 0.19], r: [-0.16, 0, 0], c: WOOD },
  ],
  rifle: [
    { s: [0.045, 0.08, 0.34], p: [0, 0.05, -0.1], c: DARK },
    { cyl: [0.013, 0.013, 0.36, 8], p: [0, 0.06, -0.43], r: [Math.PI / 2, 0, 0], c: STEEL },
    { s: [0.05, 0.055, 0.2], p: [0, 0.055, -0.32], c: WOOD },
    { s: [0.03, 0.17, 0.06], p: [0, -0.06, -0.12], r: [0.24, 0, 0], c: STEEL },
    { s: [0.04, 0.08, 0.26], p: [0, 0.025, 0.19], r: [-0.1, 0, 0], c: WOOD },
    { s: [0.03, 0.1, 0.04], p: [0, -0.03, 0.01], r: [-0.2, 0, 0], c: DARK },
    { s: [0.012, 0.03, 0.02], p: [0, 0.11, -0.24], c: DARK },
  ],
};

// Pickup models, centred on the origin, about 0.45 m across.
export const PICKUP_PARTS = {
  cash: [
    { s: [0.36, 0.09, 0.2], p: [0, 0, 0], c: 0x3f7d3a }, { s: [0.37, 0.1, 0.05], p: [0, 0, 0], c: 0xe0a63a },
    { s: [0.34, 0.08, 0.19], p: [0.03, 0.085, 0.02], r: [0, 0.4, 0], c: 0x4f8f48 },
  ],
  // A steel tiffin with a green cross band.
  health: [
    { cyl: [0.16, 0.16, 0.13, 16], p: [0, -0.1, 0], c: 0xdfe5ea }, { cyl: [0.16, 0.16, 0.13, 16], p: [0, 0.05, 0], c: 0xdfe5ea },
    { cyl: [0.17, 0.17, 0.02, 16], p: [0, -0.025, 0], c: 0x2fae66 }, { cyl: [0.1, 0.16, 0.06, 16], p: [0, 0.145, 0], c: 0x2fae66 },
    { s: [0.02, 0.36, 0.05], p: [0.18, 0.03, 0], c: 0x8a939c }, { s: [0.02, 0.36, 0.05], p: [-0.18, 0.03, 0], c: 0x8a939c }, { s: [0.38, 0.02, 0.05], p: [0, 0.22, 0], c: 0x8a939c },
  ],
  armour: [
    { s: [0.36, 0.38, 0.16], p: [0, -0.02, 0], c: 0x24596b }, { s: [0.1, 0.14, 0.14], p: [0.13, 0.22, 0], c: 0x1b3f4c }, { s: [0.1, 0.14, 0.14], p: [-0.13, 0.22, 0], c: 0x1b3f4c },
    { s: [0.12, 0.1, 0.03], p: [0.09, -0.08, 0.09], c: 0x3f8ea3 }, { s: [0.12, 0.1, 0.03], p: [-0.09, -0.08, 0.09], c: 0x3f8ea3 }, { s: [0.3, 0.05, 0.03], p: [0, 0.06, 0.09], c: 0xf0e2bd },
  ],
  ammo: [
    { s: [0.34, 0.2, 0.2], p: [0, 0, 0], c: 0x5d6b3a }, { s: [0.36, 0.04, 0.22], p: [0, 0.11, 0], c: 0x434e2a }, { s: [0.12, 0.03, 0.03], p: [0, 0.15, 0], c: DARK },
    ...[-0.1, -0.03, 0.04, 0.11].map((x) => ({ cyl: [0.018, 0.022, 0.12, 6], p: [x, 0.02, 0.115], c: BRASS })),
  ],
  weapon: [
    { s: [0.62, 0.05, 0.2], p: [0, -0.12, 0], c: 0x8a5a2e }, { s: [0.5, 0.06, 0.05], p: [0, 0.05, 0], c: STEEL },
    { s: [0.05, 0.14, 0.05], p: [-0.12, -0.02, 0], r: [0, 0, 0.25], c: WOOD }, { s: [0.2, 0.09, 0.045], p: [-0.2, 0.02, 0], c: WOOD },
  ],
};

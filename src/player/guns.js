// Weapon models for the hands: pistol, pump shotgun and carbine, each one vertex-coloured
// geometry with the grip at the origin and the muzzle toward −Z. Side profiles are extruded with
// a bevel. Combat draws them (G.characters.weaponGeometry(id)); all three share one material.
import * as THREE from 'three';

const STEEL = 0x3b4048, BLUED = 0x23272d, BLACK = 0x101215, WOOD = 0x7c431f, WOOD2 = 0x5e3016, BRIGHT = 0x8d939b;

function builder() {
  const pos = [], nor = [], col = [], c = new THREE.Color();
  const push = (g, hex) => {
    const n = g.index ? g.toNonIndexed() : g, P = n.attributes.position.array, N = n.attributes.normal.array; c.set(hex);
    for (let i = 0; i < P.length; i++) { pos.push(P[i]); nor.push(N[i]); }
    for (let i = 0; i < P.length; i += 3) col.push(c.r, c.g, c.b);
  };
  return {
    // A closed side profile [[z, y], …], `w` thick across x; `hole` is a second profile cut out of it.
    side(pts, w, hex, { x = 0, bevel = 0.003, hole = null } = {}) {
      const S = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));
      if (hole) S.holes.push(new THREE.Path(hole.map((p) => new THREE.Vector2(p[0], p[1]))));
      const b = Math.min(bevel, w * 0.45), g = new THREE.ExtrudeGeometry(S, { depth: w - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 4 });
      g.translate(0, 0, -(w - 2 * b) / 2); g.rotateY(-Math.PI / 2); g.translate(x, 0, 0); push(g, hex); return this;
    },
    // A tube along the barrel between z0 (front) and z1.
    tube(r, z0, z1, y, hex, { x = 0, r2 = r, seg = 14 } = {}) { const g = new THREE.CylinderGeometry(r, r2, Math.abs(z1 - z0), seg); g.rotateX(-Math.PI / 2); g.translate(x, y, (z0 + z1) / 2); push(g, hex); return this; },
    box(w, h, d, x, y, z, hex) { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); push(g, hex); return this; },
    done() {
      const g = new THREE.BufferGeometry(), idx = []; for (let i = 0; i < pos.length / 3; i++) idx.push(i);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
    },
  };
}
// Trigger guard (a loop) and trigger, from z0 forward to z1 under y1.
function guard(b, z0, z1, y0, y1) {
  b.side([[z0, y1], [z0, y0 + 0.012], [z0 - 0.01, y0], [z1 + 0.014, y0], [z1, y0 + 0.014], [z1, y1]], 0.011, BLUED, { bevel: 0.0015, hole: [[z0 - 0.005, y1 - 0.002], [z0 - 0.005, y0 + 0.014], [z0 - 0.012, y0 + 0.005], [z1 + 0.016, y0 + 0.005], [z1 + 0.005, y0 + 0.016], [z1 + 0.005, y1 - 0.002]] });
  b.side([[z0 - 0.016, y1], [z0 - 0.022, y1 - 0.012], [z0 - 0.018, y0 + 0.009], [z0 - 0.023, y0 + 0.009], [z0 - 0.029, y1 - 0.012], [z0 - 0.026, y1]], 0.006, BRIGHT, { bevel: 0.001 });
}

const MAKE = {
  pistol(b) {
    b.side([[0.048, 0.036], [0.05, 0.062], [0.044, 0.071], [-0.158, 0.071], [-0.166, 0.062], [-0.166, 0.036]], 0.027, STEEL, { bevel: 0.0045 }); // slide
    b.side([[0.05, 0.038], [0.042, 0.02], [-0.07, 0.018], [-0.08, 0.022], [-0.15, 0.024], [-0.154, 0.038]], 0.025, BLUED); // frame
    b.side([[-0.008, 0.024], [0.04, 0.024], [0.05, 0.004], [0.064, -0.078], [0.018, -0.086], [0.004, -0.03]], 0.027, BLUED, { bevel: 0.006 }); // grip
    b.side([[0.002, 0.012], [0.037, 0.01], [0.055, -0.068], [0.022, -0.074], [0.01, -0.03]], 0.034, WOOD, { bevel: 0.005 });
    b.side([[0.014, -0.082], [0.066, -0.074], [0.068, -0.083], [0.012, -0.092]], 0.029, BLACK, { bevel: 0.002 }); // magazine
    guard(b, -0.008, -0.07, -0.016, 0.022);
    for (let i = 0; i < 6; i++) b.box(0.0282, 0.022, 0.0022, 0, 0.053, 0.04 - i * 0.0058, BLACK);
    b.box(0.003, 0.014, 0.042, 0.0128, 0.06, -0.05, BLACK).tube(0.0075, -0.169, -0.15, 0.056, BLACK).tube(0.0062, -0.168, -0.14, 0.033, BLUED);
    b.box(0.004, 0.007, 0.009, 0, 0.0745, -0.152, BLACK).box(0.006, 0.007, 0.007, 0.007, 0.0745, 0.036, BLACK).box(0.006, 0.007, 0.007, -0.007, 0.0745, 0.036, BLACK);
    b.side([[0.05, 0.044], [0.058, 0.066], [0.066, 0.064], [0.058, 0.04]], 0.008, BRIGHT, { bevel: 0.001 }); // hammer
  },
  shotgun(b) {
    b.side([[0.0, 0.052], [-0.03, 0.078], [-0.2, 0.078], [-0.21, 0.066], [-0.21, 0.018], [-0.06, 0.012], [-0.01, 0.018]], 0.036, STEEL, { bevel: 0.006 }); // receiver
    b.side([[-0.012, 0.056], [-0.012, 0.018], [0.03, -0.018], [0.09, -0.038], [0.235, -0.078], [0.242, 0.036], [0.08, 0.03], [0.035, 0.04]], 0.036, WOOD, { bevel: 0.012 }); // stock
    b.side([[0.235, -0.08], [0.253, -0.08], [0.259, 0.036], [0.24, 0.038]], 0.036, BLACK, { bevel: 0.005 });
    b.tube(0.0125, -0.77, -0.2, 0.064, BLUED).tube(0.0145, -0.775, -0.758, 0.064, STEEL).tube(0.0125, -0.64, -0.2, 0.033, BLUED).tube(0.0142, -0.655, -0.632, 0.033, STEEL);
    b.box(0.012, 0.05, 0.014, 0, 0.048, -0.615, BLUED);
    b.tube(0.0235, -0.42, -0.23, 0.034, WOOD, { r2: 0.0225 }); for (let i = 0; i < 9; i++) b.tube(0.0248, -0.408 + i * 0.019, -0.399 + i * 0.019, 0.034, WOOD2); // pump
    b.box(0.004, 0.02, 0.07, 0.018, 0.055, -0.11, BLACK).box(0.004, 0.006, 0.006, 0, 0.0805, -0.76, 0xc9a24a);
    guard(b, -0.02, -0.095, -0.018, 0.018);
  },
  rifle(b) {
    b.side([[0.055, 0.03], [0.055, 0.082], [0.04, 0.094], [-0.13, 0.094], [-0.15, 0.084], [-0.15, 0.024], [0.03, 0.02]], 0.036, STEEL, { bevel: 0.006 }); // receiver
    b.side([[0.05, 0.03], [0.05, 0.076], [0.12, 0.066], [0.238, 0.056], [0.24, -0.05], [0.215, -0.05], [0.1, 0.016]], 0.034, WOOD, { bevel: 0.01 }); // stock
    b.side([[0.236, -0.054], [0.252, -0.054], [0.252, 0.056], [0.236, 0.058]], 0.036, BLACK, { bevel: 0.004 });
    b.side([[-0.012, 0.026], [0.03, 0.026], [0.062, -0.07], [0.022, -0.08]], 0.028, WOOD2, { bevel: 0.007 }); // grip
    b.side([[-0.065, 0.03], [-0.125, 0.03], [-0.132, -0.03], [-0.155, -0.088], [-0.19, -0.14], [-0.143, -0.166], [-0.102, -0.108], [-0.076, -0.045]], 0.024, BLACK, { bevel: 0.004 }); // curved magazine
    b.side([[-0.15, 0.028], [-0.15, 0.07], [-0.33, 0.066], [-0.34, 0.03], [-0.25, 0.02]], 0.04, WOOD, { bevel: 0.01 }); // handguard
    b.side([[-0.16, 0.074], [-0.16, 0.098], [-0.31, 0.096], [-0.31, 0.074]], 0.028, WOOD, { bevel: 0.009 });
    b.tube(0.0085, -0.66, -0.15, 0.05, BLUED).tube(0.0095, -0.46, -0.31, 0.085, BLUED).tube(0.013, -0.705, -0.655, 0.05, BLACK, { r2: 0.0105 });
    b.box(0.018, 0.05, 0.018, 0, 0.066, -0.455, STEEL).side([[-0.618, 0.045], [-0.606, 0.105], [-0.592, 0.105], [-0.585, 0.045]], 0.014, BLUED, { bevel: 0.002 }); // gas block, front sight
    b.box(0.018, 0.012, 0.05, 0, 0.1, -0.13, BLACK).box(0.016, 0.007, 0.007, 0.025, 0.07, -0.05, BRIGHT).box(0.003, 0.016, 0.07, 0.0182, 0.075, -0.045, BLACK);
    guard(b, -0.012, -0.064, -0.012, 0.024);
  },
};
// Round 6: things to hit with, the country-made and police guns, and what is thrown or eaten.
const PALE = 0xd9b77c, CANE = 0xb98a4a, RUBBER = 0x1f3f7a, RUST = 0x5b4334, GLASS = 0x3f6b2e, RAG = 0xd8cdb4;
Object.assign(MAKE, {
  bat(b) { // a gully cricket bat: flat face, ridge behind, taped handle
    b.tube(0.017, -0.24, 0.1, 0, RUBBER, { seg: 10 }).tube(0.0195, 0.09, 0.105, 0, BLACK, { seg: 10 });
    b.side([[-0.22, -0.012], [-0.3, -0.02], [-0.8, -0.02], [-0.815, 0], [-0.8, 0.018], [-0.62, 0.032], [-0.3, 0.016], [-0.22, 0.012]], 0.106, PALE, { bevel: 0.008 });
    b.box(0.108, 0.043, 0.05, 0, 0.002, -0.7, 0x9c2f2f).box(0.108, 0.046, 0.012, 0, 0.004, -0.58, RAG);
  },
  lathi(b) { b.tube(0.0145, -0.92, 0.2, 0, CANE, { seg: 9 }).tube(0.017, -0.95, -0.9, 0, BRIGHT, { seg: 9 }).tube(0.0165, 0.17, 0.215, 0, BRIGHT, { seg: 9 }).tube(0.0168, -0.07, 0.07, 0, BLACK, { seg: 9 }); for (let i = 0; i < 4; i++) b.tube(0.0165, -0.25 - i * 0.16, -0.243 - i * 0.16, 0, 0x8a6030, { seg: 9 }); },
  knife(b) { // a koyta: broad blade, heavy toward the end
    b.side([[0.06, -0.016], [0.062, 0.014], [-0.055, 0.014], [-0.055, -0.014]], 0.024, WOOD2, { bevel: 0.005 });
    b.side([[-0.05, 0.012], [-0.05, -0.016], [-0.1, -0.03], [-0.24, -0.058], [-0.3, -0.045], [-0.315, 0.0], [-0.29, 0.018], [-0.12, 0.016]], 0.005, 0xc4cad0, { bevel: 0.0018 });
    b.box(0.027, 0.034, 0.008, 0, -0.001, -0.052, BRIGHT);
  },
  katta(b) { // one iron pipe on a bent frame, taped grip
    b.tube(0.0145, -0.2, 0.02, 0.05, RUST).tube(0.0165, -0.205, -0.188, 0.05, BLUED).tube(0.0185, -0.03, 0.03, 0.05, RUST);
    b.side([[0.03, 0.05], [0.02, 0.022], [-0.1, 0.028], [-0.1, 0.04]], 0.018, RUST, { bevel: 0.003 });
    b.side([[-0.006, 0.03], [0.038, 0.034], [0.066, -0.03], [0.07, -0.078], [0.03, -0.084], [0.014, -0.03]], 0.028, BLACK, { bevel: 0.007 });
    b.side([[0.036, 0.045], [0.052, 0.076], [0.062, 0.072], [0.052, 0.04]], 0.009, BRIGHT, { bevel: 0.001 }); guard(b, -0.004, -0.06, -0.014, 0.026);
  },
  revolver(b) {
    b.side([[0.034, 0.03], [0.03, 0.074], [-0.066, 0.076], [-0.075, 0.064], [-0.075, 0.018], [-0.01, 0.016]], 0.02, BLUED, { bevel: 0.004 });
    b.tube(0.0215, -0.055, -0.008, 0.046, STEEL, { seg: 12 }).tube(0.009, -0.19, -0.07, 0.062, BLUED).tube(0.006, -0.17, -0.07, 0.042, BLUED).box(0.008, 0.007, 0.1, 0, 0.074, -0.125, BLUED).box(0.004, 0.012, 0.014, 0, 0.079, -0.178, BLACK);
    b.side([[0.0, 0.026], [0.034, 0.036], [0.056, 0.0], [0.066, -0.07], [0.024, -0.08], [0.012, -0.03]], 0.031, WOOD, { bevel: 0.009 });
    b.side([[0.026, 0.05], [0.044, 0.084], [0.054, 0.08], [0.04, 0.044]], 0.008, BRIGHT, { bevel: 0.001 }); guard(b, -0.006, -0.062, -0.014, 0.022);
  },
  smg(b) {
    b.tube(0.02, -0.21, 0.07, 0.062, BLUED).tube(0.0225, 0.055, 0.075, 0.062, STEEL).tube(0.0165, -0.33, -0.21, 0.062, STEEL).tube(0.0085, -0.37, -0.33, 0.062, BLACK);
    for (let i = 0; i < 4; i++) b.tube(0.0175, -0.232 - i * 0.025, -0.224 - i * 0.025, 0.062, BLACK);
    b.side([[0.03, 0.046], [-0.17, 0.046], [-0.17, 0.028], [0.03, 0.022]], 0.022, BLACK, { bevel: 0.003 });
    b.side([[-0.115, 0.034], [-0.158, 0.034], [-0.168, -0.15], [-0.126, -0.152]], 0.021, STEEL, { bevel: 0.003 });
    b.side([[-0.008, 0.03], [0.034, 0.03], [0.058, -0.07], [0.02, -0.078]], 0.028, WOOD2, { bevel: 0.006 });
    b.box(0.012, 0.012, 0.19, 0.012, 0.03, 0.155, BLUED).box(0.012, 0.012, 0.19, -0.012, 0.03, 0.155, BLUED).box(0.03, 0.11, 0.014, 0, -0.005, 0.25, BLUED).box(0.006, 0.016, 0.006, 0, 0.088, -0.31, BLACK).box(0.02, 0.012, 0.012, 0, 0.087, 0.03, BLACK); guard(b, -0.01, -0.068, -0.012, 0.026);
  },
  sniper(b) { // an old bolt-action with a brass-ringed scope
    b.side([[-0.01, 0.058], [-0.01, 0.02], [0.03, -0.02], [0.1, -0.03], [0.28, -0.07], [0.288, 0.04], [0.1, 0.03], [0.04, 0.044]], 0.036, WOOD, { bevel: 0.011 });
    b.side([[0.0, 0.058], [0.0, 0.014], [-0.2, 0.012], [-0.55, 0.03], [-0.56, 0.056], [-0.2, 0.062]], 0.04, WOOD, { bevel: 0.011 }).side([[0.28, -0.073], [0.296, -0.073], [0.3, 0.04], [0.284, 0.042]], 0.036, BRIGHT, { bevel: 0.004 });
    b.tube(0.0155, -0.2, 0.03, 0.068, STEEL).tube(0.0098, -0.86, -0.2, 0.064, BLUED, { r2: 0.012 }).tube(0.0145, -0.57, -0.55, 0.056, STEEL).box(0.03, 0.034, 0.07, 0, 0.0, -0.09, BLACK).box(0.004, 0.02, 0.012, 0, 0.08, -0.84, BLACK);
    b.tube(0.0135, -0.19, 0.05, 0.118, BLACK).tube(0.019, -0.25, -0.18, 0.118, BLACK, { r2: 0.014 }).tube(0.0165, 0.04, 0.085, 0.118, BLACK).tube(0.0155, -0.14, -0.128, 0.118, 0xc9a24a).tube(0.0155, 0.0, 0.012, 0.118, 0xc9a24a);
    b.box(0.012, 0.034, 0.012, 0, 0.092, -0.134, STEEL).box(0.012, 0.034, 0.012, 0, 0.092, 0.006, STEEL).box(0.035, 0.007, 0.007, 0.026, 0.066, 0.005, BRIGHT).box(0.014, 0.014, 0.014, 0.046, 0.058, 0.005, BRIGHT); guard(b, -0.012, -0.066, -0.018, 0.02);
  },
  petrol(b) { b.tube(0.036, -0.12, 0.05, 0, GLASS, { seg: 12 }).tube(0.014, -0.185, -0.12, 0, GLASS, { r2: 0.036, seg: 12 }).tube(0.013, -0.225, -0.185, 0, GLASS, { seg: 10 }).box(0.074, 0.074, 0.05, 0, 0, -0.02, RAG).tube(0.012, -0.265, -0.215, 0, RAG, { r2: 0.016, seg: 7 }).box(0.03, 0.008, 0.07, 0.012, -0.018, -0.22, RAG); },
  vadapav(b) { b.tube(0.03, -0.075, -0.055, 0.0, 0xc98a45, { r2: 0.046, seg: 12 }).tube(0.046, -0.055, -0.035, 0, 0xd9a05c, { seg: 12 }).tube(0.049, -0.037, -0.02, 0, 0x8a4a14, { seg: 12 }).tube(0.047, -0.021, -0.014, 0, 0x4f8f48, { seg: 12 }).tube(0.046, -0.014, 0.006, 0, 0xf0d9a8, { r2: 0.042, seg: 12 }).box(0.1, 0.075, 0.012, 0, -0.01, 0.012, RAG); },
});
const cache = {};
export function weaponGeometry(id) { if (!MAKE[id]) return null; if (!cache[id]) { const b = builder(); MAKE[id](b); cache[id] = b.done(); } return cache[id]; }

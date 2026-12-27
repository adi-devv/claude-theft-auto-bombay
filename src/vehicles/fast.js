// Round 6 bodies: three sports cars (coupé, open tourer, muscle car) and three mid-engined supercars.
// Shape descriptions for buildCar() in cars.js, with everything these six need besides the shapes:
// lamp anchors, number plates and paints. Makers and models are invented.
import { M, PART, mat, withPart, lerp } from './geo.js';

const P = PART, CARBON = mat(0x15171a, 0.42, 0.3), DARK = mat(0x0a0b0d, 0.6, 0.2), BRASS = mat(0xb08d3a, 0.35, 0.8);

// Front: splitter, lower intakes and slim lamps. o: { in: [x0, x1, y0, y1] outer intakes, mid: [half, y0, y1], lamp: [x0, x1, y, h, rise] }
function front(k, o) {
  const { face, rect, HW } = k, [x0, x1, y0, y1] = o.in, [l0, l1, ly, lh, rise] = o.lamp;
  face(-1, rect(-HW * 0.84, k.sill - 0.015, HW * 0.84, k.sill + 0.02), 0.07, withPart(CARBON, P.BUMPER_F), 10);
  if (o.mid) face(-1, [[-o.mid[0], o.mid[1]], [o.mid[0], o.mid[1]], [o.mid[0] * 0.86, o.mid[2]], [-o.mid[0] * 0.86, o.mid[2]]], 0.006, DARK, 6);
  for (const s of [1, -1]) {
    face(-1, [[s * x0, y0], [s * x1, y0 + 0.01], [s * x1, y1], [s * (x0 + 0.1), y1 - 0.02]], 0.006, DARK, 4);
    if (!k.lod) for (const t of [0.35, 0.7]) face(-1, rect(s * (x0 + 0.06), lerp(y0, y1, t), s * x1, lerp(y0, y1, t) + 0.01), 0.014, CARBON, 3);
    face(-1, [[s * (l0 - 0.012), ly - 0.014], [s * (l1 + 0.012), ly + rise - 0.014], [s * (l1 + 0.012), ly + rise + lh + 0.012], [s * (l0 - 0.012), ly + lh + 0.012]], 0.006, DARK, 4);
    face(-1, [[s * l0, ly], [s * l1, ly + rise], [s * l1, ly + rise + lh], [s * l0, ly + lh]], 0.014, M.head, 4);
    face(-1, [[s * l0, ly - 0.024], [s * l1, ly + rise - 0.024], [s * l1, ly + rise - 0.01], [s * l0, ly - 0.01]], 0.015, s > 0 ? M.indR : M.indL, 4);
  }
}
// Tail: dark panel, lamps, finned diffuser. o: { panel: [half, y0, y1], tail: [x0, x1, y, h], pipes: [[x, y, r]...] }
function rear(k, o) {
  const { b, face, rect, z1 } = k, [w, y0, y1] = o.panel, [t0, t1, ty, th] = o.tail;
  face(1, rect(-w, y0, w, y1), 0.006, DARK, 8);
  face(1, rect(-w * 0.86, k.sill + 0.02, w * 0.86, k.sill + 0.2), 0.012, withPart(CARBON, P.BUMPER_R), 8);
  if (!k.lod) for (const x of [-0.45, -0.22, 0, 0.22, 0.45]) b.use(CARBON).box(x, k.sill + 0.08, z1 - 0.04, 0.014, 0.17, 0.24);
  for (const s of [1, -1]) {
    face(1, rect(s * t0, ty, s * t1, ty + th), 0.018, M.tail, 5);
    face(1, rect(s * (t1 - 0.2), ty - 0.036, s * t1, ty - 0.012), 0.016, s > 0 ? M.indR : M.indL, 2);
    if (!k.lod) face(1, rect(s * (t1 - 0.32), ty - 0.036, s * (t1 - 0.22), ty - 0.012), 0.016, M.rev, 1);
  }
  if (!k.lod) for (const [x, y, r] of o.pipes) { b.use(M.chrome).ring(x, y, z1 + 0.026, r, 0.011, 12); b.use(M.black).lampDisc(x, y, z1 + 0.018, r, 0, 1, 10); }
}
const intake = (k, z, y, dz, dy) => { for (const s of [1, -1]) { k.sidePatch(z, y, dz, dy, DARK, s, 0.022); if (!k.lod) k.sidePatch(z + dz, y - 0.01, 0.035, dy + 0.02, CARBON, s, 0.03); } };
const louvres = (k, z0, z1, n, w) => { if (!k.lod) for (let i = 0; i < n; i++) { const z = lerp(z0, z1, (i + 0.5) / n); k.b.use(CARBON).box(0, k.deck(z) + 0.034, z, w, 0.018, ((z1 - z0) / n) * 0.62, { rx: 0.16 }); } };
const skirts = (k) => { for (const s of [1, -1]) k.b.use(CARBON).box(s * (k.HW * 0.945), k.sill - 0.03, (k.zF + k.zR) / 2, 0.07, 0.025, k.zR - k.zF - 2 * k.archR - 0.08); };
function bigWing(k, z, y, w, chord, tilt, mt) {
  k.wing(0, y, z, w, chord, 0.018, tilt);
  for (const s of [1, -1]) { k.b.use(mt || M.paint).box(s * w * 0.5, y - 0.02, z, 0.014, 0.13, chord * 1.05); const d = k.deck(z - 0.12); k.b.use(CARBON).box(s * w * 0.3, (d + y) / 2, z - 0.03, 0.02, y - d + 0.04, 0.13); }
}
const line = (y, drop, zc) => (z) => y - drop * Math.max(0, z - zc) ** 2;
const section = [[0, 0.94], [0.2, 0.965], [0.46, 0.955], [0.72, 1], [1, 0.95]];

export const FAST = {
  // Front-engined fastback coupé, low and narrow-hipped.
  sports4: {
    L: 4.3, W: 1.86, sill: 0.16, zF: -1.3, zR: 1.22, wheelR: 0.325, archR: 0.37, cladRows: 1, lip: 0.02, section, crown: 0.025, bonnetBulge: 0.02,
    deck: [[-2.15, 0.52], [-1.85, 0.66], [-1.3, 0.79], [-0.7, 0.82], [0.4, 0.84], [1.1, 0.9], [1.7, 0.88], [2.15, 0.82]],
    plan: [[-2.15, 0.74], [-1.8, 0.92], [-1.3, 0.985], [-0.4, 0.945], [0.4, 0.95], [1.2, 1], [1.75, 0.95], [2.15, 0.78]],
    bowF: 0.3, bowR: 0.2, leanF: 0.5, leanR: 0.2, bumperY: 0.42, shoulder: 0.1,
    seatX: 0.37, seatY: 0.33, seatZ: 0.22, rearSeat: false, seatMat: mat(0x2a2d33, 0.6),
    cabin: { lines: [[-0.84, -0.04, 'p'], [-0.56, 0.04, 'w'], [0.64, 0.5, 'k'], [0.72, 0.6, 'w'], [1.12, 0.78, 'p'], [1.86, 0.92]], roofY: line(1.17, 0.07, 0.25), roofHW: 0.53, crown: 0.04, bowF: 0.17, bowR: 0.14, bulge: 0.035 },
    seams: [-0.56, 0.68], handles: [0.48], handleY: 0.69, mirrorZ: -0.42, mirrorY: 0.1,
    detail(k) {
      front(k, { mid: [0.42, 0.22, 0.37], in: [0.5, 0.72, 0.22, 0.36], lamp: [0.38, 0.68, 0.45, 0.05, 0.02] });
      rear(k, { panel: [0.72, 0.6, 0.72], tail: [0.12, 0.7, 0.655, 0.035], pipes: [[-0.52, 0.29, 0.045], [0.52, 0.29, 0.045]] }); skirts(k);
      k.wing(0, k.deck(1.98) + 0.05, 2.0, 1.36, 0.22, 0.014, 0.22);
    },
  },
  // Open grand tourer with the hood folded away.
  sports5: {
    L: 4.52, W: 1.9, sill: 0.18, zF: -1.42, zR: 1.3, wheelR: 0.34, archR: 0.385, lip: 0.018, open: true, crown: 0.035, bonnetBulge: 0.028, section,
    deck: [[-2.26, 0.58], [-2.0, 0.72], [-1.4, 0.83], [-0.7, 0.86], [0.6, 0.87], [1.3, 0.92], [1.9, 0.89], [2.26, 0.82]],
    plan: [[-2.26, 0.76], [-1.9, 0.92], [-1.4, 0.985], [-0.4, 0.95], [0.5, 0.955], [1.3, 1], [1.85, 0.95], [2.26, 0.76]],
    bowF: 0.26, bowR: 0.2, leanF: 0.3, leanR: 0.26, bumperY: 0.44, shoulder: 0.11,
    seatX: 0.38, seatY: 0.38, seatZ: 0.28, rearSeat: false, seatMat: mat(0xc9b592, 0.55),
    cabin: { lines: [[-0.72, -0.22, 'p'], [-0.52, -0.14, 'x'], [0.72, 0.7, 'x'], [1.0, 0.9]], roofY: () => 1.22, roofHW: 0.6, crown: 0.03, bowF: 0.15, bowR: 0, bulge: 0.02 },
    seams: [-0.52, 0.72], handles: [0.54], handleY: 0.73, mirrorZ: -0.42, mirrorY: 0.11,
    detail(k) {
      front(k, { mid: [0.46, 0.28, 0.45], in: [0.56, 0.74, 0.26, 0.38], lamp: [0.46, 0.7, 0.5, 0.075, 0.01] });
      rear(k, { panel: [0.7, 0.62, 0.72], tail: [0.34, 0.68, 0.645, 0.055], pipes: [[-0.56, 0.32, 0.042], [-0.44, 0.32, 0.042], [0.44, 0.32, 0.042], [0.56, 0.32, 0.042]] });
      const ch = k.cabHW(0.9), { b } = k;
      if (!k.lod) for (const s of [1, -1]) b.use(M.steel).tube([[s * 0.38 - 0.19, 0.86, 0.86], [s * 0.38 - 0.15, 1.12, 0.89], [s * 0.38 + 0.15, 1.12, 0.89], [s * 0.38 + 0.19, 0.86, 0.86]], 0.02, 7);
      b.use(mat(0x3a1d16, 0.85)).loft([{ x: 0, y: 0.89, z: 0.94, w: ch * 0.95, h: 0.03, e: 3 }, { x: 0, y: 0.93, z: 1.08, w: ch * 0.97, h: 0.07, e: 3 }, { x: 0, y: 0.92, z: 1.3, w: ch * 0.92, h: 0.055, e: 3 }, { x: 0, y: 0.91, z: 1.42, w: ch * 0.82, h: 0.02, e: 3 }], { seg: 16 }); // folded hood
    },
  },
  // Muscle: long square bonnet with a scoop, short boot, high waist.
  sports6: {
    L: 4.74, W: 1.92, sill: 0.21, zF: -1.45, zR: 1.33, wheelR: 0.355, archR: 0.405, lip: 0.022, crown: 0.02, bonnetBulge: 0.03, flare: 0.035,
    deck: [[-2.37, 0.78], [-2.2, 0.86], [-1.4, 0.92], [-0.7, 0.95], [0.6, 0.96], [1.2, 1.0], [1.9, 0.99], [2.37, 0.95]],
    plan: [[-2.37, 0.88], [-2.1, 0.95], [-1.4, 0.985], [-0.4, 0.95], [0.5, 0.955], [1.3, 1], [2.0, 0.97], [2.37, 0.88]],
    section: [[0, 0.93], [0.22, 0.965], [0.5, 0.985], [0.74, 1], [1, 0.955]],
    bowF: 0.12, bowR: 0.1, leanF: -0.12, leanR: 0.1, bumperY: 0.5, shoulder: 0.08,
    seatX: 0.4, seatY: 0.46, seatZ: 0.26, rearSeatZ: 1.02, seatMat: mat(0x17181b, 0.65),
    cabin: { lines: [[-0.66, 0.0, 'p'], [-0.46, 0.08, 'w'], [0.78, 0.62, 'k'], [0.9, 0.76, 'w'], [1.22, 0.98, 'p'], [1.84, 1.12]], roofY: line(1.32, 0.05, 0.3), roofHW: 0.57, crown: 0.035, bowF: 0.12, bowR: 0.08, bulge: 0.03 },
    seams: [-0.46, 0.84], handles: [0.62], handleY: 0.78, mirrorZ: -0.34, mirrorY: 0.1,
    detail(k) {
      const { b, face, rect } = k;
      face(-1, rect(-0.8, 0.53, 0.8, 0.74), 0.006, DARK, 8); if (!k.lod) for (const y of [0.58, 0.63, 0.68]) face(-1, rect(-0.44, y, 0.44, y + 0.012), 0.014, CARBON, 6);
      face(-1, rect(-0.84, 0.3, 0.84, 0.5), 0.05, withPart(M.paint, P.BUMPER_F), 10); face(-1, rect(-0.5, 0.31, 0.5, 0.42), 0.056, withPart(DARK, P.BUMPER_F), 6);
      face(-1, rect(-0.82, 0.22, 0.82, 0.26), 0.09, withPart(CARBON, P.BUMPER_F), 8);
      for (const s of [1, -1]) {
        b.use(M.chrome).ring(s * 0.64, 0.635, k.z0 - 0.02, 0.078, 0.01, 18).use(M.head).lampDisc(s * 0.64, 0.635, k.z0 - 0.018, 0.074, 0.02, -1, 16);
        face(-1, rect(s * 0.62, 0.42, s * 0.8, 0.455), 0.058, s > 0 ? M.indR : M.indL, 2);
        for (const x of [0.36, 0.52, 0.68]) face(1, rect(s * x, 0.7, s * (x + 0.12), 0.86), 0.018, M.tail, 1);
        face(1, rect(s * 0.2, 0.72, s * 0.32, 0.78), 0.016, s > 0 ? M.indR : M.indL, 1);
        b.use(CARBON).box(s * 0.17, k.deck(-1.2) + 0.03, -1.2, 0.18, 0.05, 1.5, { rx: 0.03 }); // bonnet stripes stand a little proud
      }
      face(1, rect(-0.82, 0.3, 0.82, 0.54), 0.05, withPart(M.paint, P.BUMPER_R), 10); face(1, rect(-0.62, 0.23, 0.62, 0.32), 0.056, withPart(CARBON, P.BUMPER_R), 6);
      b.use(DARK).box(0, k.deck(-1.0) + 0.08, -1.0, 0.44, 0.11, 0.62, { taperTop: 0.8 });
      if (!k.lod) for (const x of [-0.56, 0.56]) { b.use(M.chrome).ring(x, 0.27, k.z1 + 0.07, 0.05, 0.012, 12); b.use(M.black).lampDisc(x, 0.27, k.z1 + 0.06, 0.05, 0, 1, 10); }
      k.wing(0, k.deck(2.2) + 0.09, 2.22, 1.5, 0.2, 0.018, 0.12); for (const s of [1, -1]) b.use(M.paint).box(s * 0.6, k.deck(2.2) + 0.05, 2.22, 0.04, 0.09, 0.12);
    },
  },
  // Wedge-nosed V10 with an engine bay under slats.
  super1: {
    L: 4.46, W: 2.0, sill: 0.13, zF: -1.36, zR: 1.3, wheelR: 0.345, archR: 0.39, cladRows: 1, lip: 0.02, flare: 0.034, section, crown: 0.018,
    deck: [[-2.23, 0.47], [-1.95, 0.56], [-1.36, 0.73], [-0.9, 0.76], [0.2, 0.79], [0.9, 0.9], [1.5, 0.91], [2.23, 0.85]],
    plan: [[-2.23, 0.8], [-1.85, 0.93], [-1.36, 0.985], [-0.5, 0.92], [0.2, 0.935], [1.1, 1], [1.8, 0.985], [2.23, 0.9]],
    bowF: 0.42, bowR: 0.1, leanF: 0.8, leanR: 0.1, bumperY: 0.36, shoulder: 0.09,
    seatX: 0.38, seatY: 0.28, seatZ: -0.06, rearSeat: false, seatMat: mat(0x1b1c20, 0.6),
    cabin: { lines: [[-1.2, -0.3, 'p'], [-0.92, -0.2, 'w'], [0.36, 0.2, 'k'], [0.46, 0.34, 'p'], [1.32, 0.5]], roofY: line(1.1, 0.05, 0), roofHW: 0.52, crown: 0.035, bowF: 0.24, bowR: 0.06, bulge: 0.035 },
    seams: [-0.92, 0.4], handles: [], handleY: 0.62, mirrorZ: -0.72, mirrorY: 0.12,
    detail(k) {
      front(k, { in: [0.3, 0.82, 0.17, 0.31], lamp: [0.42, 0.76, 0.345, 0.03, 0.03] });
      rear(k, { panel: [0.84, 0.54, 0.76], tail: [0.4, 0.82, 0.66, 0.03], pipes: [[-0.12, 0.44, 0.055], [0.12, 0.44, 0.055]] });
      intake(k, 0.5, 0.36, 0.32, 0.34); louvres(k, 1.38, 2.05, 5, 0.9); skirts(k); bigWing(k, 1.98, 1.13, 1.66, 0.3, 0.14);
    },
  },
  // Round-hipped flyer: roof scoop, twin buttresses, low active spoiler.
  super2: {
    L: 4.56, W: 1.99, sill: 0.13, zF: -1.38, zR: 1.34, wheelR: 0.35, archR: 0.395, lip: 0.022, flare: 0.042, crown: 0.035, section: [[0, 0.92], [0.22, 0.95], [0.5, 0.97], [0.76, 1], [1, 0.93]],
    deck: [[-2.28, 0.5], [-1.95, 0.64], [-1.38, 0.8], [-0.85, 0.77], [0.2, 0.8], [1.0, 0.94], [1.6, 0.93], [2.28, 0.8]],
    plan: [[-2.28, 0.7], [-1.9, 0.9], [-1.38, 0.985], [-0.4, 0.9], [0.3, 0.92], [1.25, 1], [1.8, 0.96], [2.28, 0.78]],
    bowF: 0.36, bowR: 0.24, leanF: 0.5, leanR: 0.3, bumperY: 0.4, shoulder: 0.13,
    seatX: 0.37, seatY: 0.29, seatZ: -0.02, rearSeat: false, seatMat: mat(0x8a3a1c, 0.55),
    cabin: { lines: [[-1.12, -0.26, 'p'], [-0.86, -0.16, 'w'], [0.42, 0.24, 'k'], [0.52, 0.4, 'p'], [1.5, 0.6]], roofY: line(1.12, 0.05, 0), roofHW: 0.5, crown: 0.05, bowF: 0.24, bowR: 0.1, bulge: 0.045, },
    seams: [-0.86, 0.46], handles: [], handleY: 0.62, mirrorZ: -0.68, mirrorY: 0.12,
    detail(k) {
      front(k, { mid: [0.4, 0.17, 0.27], in: [0.48, 0.74, 0.17, 0.33], lamp: [0.42, 0.62, 0.36, 0.06, 0.012] });
      rear(k, { panel: [0.7, 0.5, 0.68], tail: [0.44, 0.66, 0.57, 0.06], pipes: [[-0.3, 0.38, 0.05], [-0.18, 0.38, 0.05], [0.18, 0.38, 0.05], [0.3, 0.38, 0.05]] });
      intake(k, 0.56, 0.44, 0.34, 0.3); louvres(k, 1.56, 2.0, 3, 0.7); skirts(k);
      k.b.use(CARBON).loft([{ x: 0, y: 1.17, z: 0.16, w: 0.17, h: 0.045, e: 3 }, { x: 0, y: 1.16, z: 0.5, w: 0.15, h: 0.06, e: 3 }, { x: 0, y: 1.02, z: 1.1, w: 0.08, h: 0.04, e: 3 }], { seg: 10 }); // air scoop over the engine
      k.wing(0, k.deck(2.1) + 0.1, 2.1, 1.5, 0.24, 0.016, 0.2); for (const s of [1, -1]) k.b.use(CARBON).box(s * 0.45, k.deck(2.05) + 0.05, 2.08, 0.03, 0.12, 0.1);
    },
  },
  // The fastest: a long-tailed hypercar with a fin, open rear corners and a full-width lamp.
  super3: {
    L: 4.72, W: 2.06, sill: 0.115, zF: -1.42, zR: 1.38, wheelR: 0.36, archR: 0.4, cladRows: 2, lip: 0.018, flare: 0.05, section, crown: 0.02,
    deck: [[-2.36, 0.46], [-2.05, 0.56], [-1.42, 0.79], [-0.95, 0.72], [0.1, 0.75], [0.9, 0.9], [1.5, 0.94], [2.36, 0.84]],
    plan: [[-2.36, 0.84], [-1.95, 0.95], [-1.42, 0.985], [-0.5, 0.87], [0.2, 0.88], [1.2, 1], [1.9, 0.99], [2.36, 0.92]],
    bowF: 0.5, bowR: 0.08, leanF: 0.9, leanR: 0.06, bumperY: 0.34, shoulder: 0.1,
    seatX: 0.36, seatY: 0.26, seatZ: -0.12, rearSeat: false, seatMat: mat(0x20242c, 0.6),
    cabin: { lines: [[-1.26, -0.36, 'p'], [-0.98, -0.26, 'w'], [0.3, 0.12, 'k'], [0.42, 0.28, 'p'], [1.5, 0.5]], roofY: line(1.07, 0.05, -0.1), roofHW: 0.48, crown: 0.04, bowF: 0.28, bowR: 0.08, bulge: 0.05, },
    seams: [-0.98, 0.36], handles: [], handleY: 0.58, mirrorZ: -0.8, mirrorY: 0.13, mirrorMat: CARBON,
    detail(k) {
      front(k, { mid: [0.3, 0.15, 0.24], in: [0.36, 0.86, 0.15, 0.29], lamp: [0.5, 0.84, 0.33, 0.022, 0.035] });
      rear(k, { panel: [0.9, 0.42, 0.74], tail: [0, 0.88, 0.69, 0.022], pipes: [[-0.09, 0.54, 0.06], [0.09, 0.54, 0.06]] });
      intake(k, 0.46, 0.3, 0.42, 0.42); louvres(k, 1.56, 2.2, 4, 0.8); skirts(k);
      k.b.use(BRASS); for (const s of [1, -1]) k.sidePatch(-0.8, 0.2, 1.1, 0.018, BRASS, s, 0.008);
      k.b.use(CARBON).box(0, 1.03, 1.35, 0.016, 0.2, 1.3, { taperTop: 0.9 }); bigWing(k, 2.14, 1.13, 1.84, 0.34, 0.16, CARBON);
    },
  },
};

const carL = (x, y, L, tx, ty) => ({ x, y, z: -L / 2 - 0.02, tx, ty, tz: L / 2 + 0.04 });
export const FAST_LAMPS = {
  sports4: carL(0.53, 0.485, 4.1, 0.5, 0.67), sports5: carL(0.58, 0.545, 4.36, 0.52, 0.67), sports6: carL(0.64, 0.635, 4.7, 0.58, 0.78),
  super1: carL(0.6, 0.375, 4.1, 0.62, 0.675), super2: carL(0.52, 0.4, 4.3, 0.55, 0.6), super3: carL(0.68, 0.36, 4.3, 0.6, 0.7),
};
const pl = (yf, L, yr) => [{ k: 'plate', x: 0, y: yf, z: -L / 2 - 0.016, ry: Math.PI, w: 0.42, h: 0.095 }, { k: 'plate', x: 0, y: yr, z: L / 2 + 0.024, w: 0.42, h: 0.095 }];
export const FAST_SIGNS = { sports4: pl(0.3, 4.3, 0.52), sports5: pl(0.36, 4.52, 0.52), sports6: pl(0.37, 4.84, 0.44), super1: pl(0.24, 4.46, 0.6), super2: pl(0.22, 4.56, 0.6), super3: pl(0.195, 4.72, 0.45) };
export const FAST_PAINTS = {
  sports4: [0x0f6fc4, 0xd8d9d6, 0xc7331a, 0x22252a, 0x6b7f2a], sports5: [0x7a1022, 0xe6e2d6, 0x123a63, 0x0f5247, 0xb4b8bc], sports6: [0xd4580c, 0x17191c, 0x1c4fa0, 0x8d1216, 0x5d6b2c],
  super1: [0x7dc412, 0xf2c200, 0xf06a0a, 0xe9eaec], super2: [0xd3120f, 0x0a5fd0, 0xf3b408, 0x18a59a], super3: [0x5b1fb0, 0xf04a08, 0x12b0d8, 0x1a1c20],
};

// Boats: a small motor launch and a motor yacht. y = 0 is the waterline, −Z the bow.
import { Builder, HALF, M, PART, mat, withPart, curve, lerp } from './geo.js';
import { person } from './cars.js';

const GEL = mat(0xe9ebe8, 0.28), TEAK = mat(0x8a5a30, 0.62), TEAK2 = mat(0x6d4524, 0.62), BOOT = mat(0x7a1614, 0.5), VINYL = mat(0xd9cfb8, 0.6), SMOKED = mat(0x06080a, 0.06, 0.15), ROPE = mat(0xc2ab7c, 0.95), TYRE = mat(0x0f0f10, 0.9), LAMP = mat(0xfff2d0, 0.3, 0, 0, PART.INTERIOR);
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n));

// Hull skin from plan (half beam), sheer (deck edge height) and keel depth curves.
function hull(b, { z0, z1, beam, sheer, keel, flare = 0.8, stripe = 0.16, band, n = 22 }) {
  const Z = range(0, 1, n).map((t) => lerp(z0, z1, t ** 1.35)); // finer towards the bow
  const row = (z, s) => {
    const w = beam(z), h = sheer(z), k = keel(z), wl = w * flare;
    return [[0, -k, z], [s * wl * 0.55, -k * 0.72, z], [s * wl * 0.92, -k * 0.18, z], [s * lerp(wl, w, 0.12), 0.05, z], [s * lerp(wl, w, 0.35), stripe, z], [s * lerp(wl, w, 0.75), h * 0.62, z], [s * w * 0.995, h - 0.1, z], [s * (w + 0.03), h - 0.085, z], [s * (w + 0.03), h, z], [s * (w - 0.09), h + 0.01, z]];
  };
  for (const s of [1, -1]) b.grid(Z.map((z) => row(z, s)), { pick: (i, j) => (j < 3 ? BOOT : j === 3 ? GEL : j < 6 ? M.paint : j < 8 ? band || M.trim : GEL) });
  const r = row(z1, 1), l = row(z1, -1); b.use(M.paint); // transom
  for (let j = 0; j < r.length - 2; j++) b.quad(l[j], r[j], r[j + 1], l[j + 1]);
  return Z;
}

export function buildBoat(lod = 0) {
  const b = new Builder(lod), g = new Builder(lod); if (lod === HALF) lod = 0;
  const beam = curve([[-3.2, 0.03], [-2.9, 0.3], [-2.3, 0.66], [-1.4, 0.93], [0, 1.04], [3.0, 0.96]]), sheer = curve([[-3.2, 0.98], [-1.5, 0.78], [0.5, 0.66], [3.0, 0.66]]), keel = curve([[-3.2, -0.3], [-2.7, 0.12], [-1.5, 0.34], [3, 0.34]]);
  const Z = hull(b, { z0: -3.2, z1: 3.0, beam, sheer, keel, band: TEAK });
  // Foredeck, cockpit coaming, sole and inner sides.
  const dk = Z.filter((z) => z < -0.75).concat(-0.75);
  b.use(GEL).grid(dk.map((z) => { const w = beam(z) - 0.08; return [-1, -0.6, 0, 0.6, 1].map((u) => [u * w, sheer(z) + 0.01 + 0.09 * (1 - u * u), z]); }));
  b.use(TEAK).grid(dk.filter((z) => z > -2.7).map((z) => { const w = beam(z) * 0.42; return [-1, 0, 1].map((u) => [u * w, sheer(z) + 0.075 + 0.04 * (1 - u * u), z]); }));
  const ck = range(-0.75, 2.86, 10);
  for (const s of [1, -1]) b.use(GEL).grid(ck.map((z) => [[s * (beam(z) - 0.09), sheer(z) + 0.01, z], [s * (beam(z) - 0.13), sheer(z) - 0.03, z], [s * (beam(z) - 0.17), 0.14, z]]));
  for (let i = 0; i < 14; i++) { const x = -0.84 + i * 0.12; b.use(i % 2 ? TEAK : TEAK2).quad([x, 0.145, -0.75], [x + 0.12, 0.145, -0.75], [x + 0.12, 0.145, 2.86], [x, 0.145, 2.86]); }
  b.use(GEL).quad([-0.92, 0.14, -0.75], [0.92, 0.14, -0.75], [0.92, 0.88, -0.75], [-0.92, 0.88, -0.75]).quad([-0.86, 0.14, 2.86], [0.86, 0.14, 2.86], [0.86, 0.67, 2.86], [-0.86, 0.67, 2.86]);
  // Wrap-round screen.
  const scr = (t, n = 10) => range(-1, 1, n).map((u) => [u * lerp(0.9, 0.78, t), lerp(0.84, 1.24, t), lerp(-0.86, -0.46, t) + 0.62 * Math.abs(u) ** 2.6]);
  g.grid([scr(0.06), scr(0.94)]); b.use(M.chrome).tube(scr(1), 0.016, 5); b.tube(scr(0), 0.014, 5);
  for (const i of [3, 5, 7]) b.tube([scr(0)[i], scr(1)[i]], 0.009, 4);
  // Dash, wheel, seats, stern bench.
  b.use(TEAK).box(0, 0.74, -0.52, 1.6, 0.2, 0.4, { nx: 4 }); b.use(M.black).box(0.36, 0.86, -0.36, 0.4, 0.08, 0.06, { rx: -0.5 });
  for (const x of [0.26, 0.37, 0.48]) b.use(M.chrome).lampDisc(x, 0.88, -0.32, 0.036, 0.005, 1, 10);
  b.use(M.black).ring(0.36, 0.84, -0.16, 0.17, 0.014, 18, 5); b.use(M.chrome).box(0.36, 0.84, -0.18, 0.3, 0.025, 0.02).box(0.36, 0.84, -0.18, 0.025, 0.3, 0.02);
  for (const s of [1, -1]) { b.use(VINYL).loft([{ x: s * 0.36, y: 0.38, z: 0.45, w: 0.25, h: 0.25, e: 4 }, { x: s * 0.36, y: 0.5, z: 0.45, w: 0.26, h: 0.26, e: 4 }], { axis: 'y', seg: 14 }); b.box(s * 0.36, 0.76, 0.72, 0.5, 0.5, 0.1, { rx: 0.14, taperTop: 0.86 }); b.use(M.steel).tube([[s * 0.36, 0.14, 0.45], [s * 0.36, 0.4, 0.45]], 0.05, 8); }
  b.use(VINYL).box(0, 0.42, 1.95, 1.6, 0.16, 0.5, { nx: 5 }).box(0, 0.68, 2.25, 1.6, 0.42, 0.11, { nx: 5, rx: 0.14 }); b.use(GEL).box(0, 0.25, 1.95, 1.55, 0.2, 0.44);
  // Outboard, cleats, rail, fenders, lamps.
  b.use(mat(0x15181c, 0.25)).loft([{ x: 0, y: 0.72, z: 3.24, w: 0.16, h: 0.2, e: 3 }, { x: 0, y: 0.92, z: 3.26, w: 0.19, h: 0.26, e: 3 }, { x: 0, y: 1.12, z: 3.28, w: 0.17, h: 0.24, e: 3 }, { x: 0, y: 1.2, z: 3.28, w: 0.1, h: 0.14, e: 3 }], { axis: 'y', seg: 14 });
  b.use(M.steel).box(0, 0.6, 3.06, 0.28, 0.32, 0.12); b.use(M.trim).loft([{ x: 0, y: 0.72, z: 3.24, w: 0.07, h: 0.11 }, { x: 0, y: -0.4, z: 3.3, w: 0.05, h: 0.09 }], { axis: 'y', seg: 8 });
  for (const s of [1, -1]) {
    b.use(M.chrome).tube([[s * 0.14, sheer(-2.9) + 0.05, -2.92], [s * 0.42, sheer(-2.3) + 0.3, -2.4], [s * 0.74, sheer(-1.5) + 0.3, -1.5], [s * 0.86, sheer(-1) + 0.03, -1.0]], 0.013, 5).box(s * 0.92, sheer(2.6) + 0.04, 2.6, 0.03, 0.04, 0.16);
    b.use(M.trim).loft([{ x: s * 1.1, y: 0.18, z: 1.4, w: 0.03, h: 0.03 }, { x: s * 1.1, y: 0.25, z: 1.4, w: 0.085, h: 0.085 }, { x: s * 1.1, y: 0.52, z: 1.4, w: 0.085, h: 0.085 }, { x: s * 1.1, y: 0.6, z: 1.4, w: 0.03, h: 0.03 }], { axis: 'y', seg: 9 });
    b.use(M.tail).box(s * 0.62, 0.5, 3.02, 0.13, 0.05, 0.03);
  }
  b.use(M.head).lampDisc(0, 1.03, -2.6, 0.06, 0.03, -1, 10); b.use(M.chrome).tube([[0, 0.9, -2.55], [0, 1.03, -2.56]], 0.012, 5);
  b.use(ROPE); for (let i = 0; i < 3; i++) { const a = range(0, 6.283, 12).map((t) => [-0.45 + Math.cos(t) * (0.17 - i * 0.04), 0.17 + i * 0.02, 2.45 + Math.sin(t) * (0.17 - i * 0.04)]); b.tube(a, 0.016, 4, false); }
  person(b, 0.36, 0.55, 0.48, PART.DRIVER, 0.92, true, { shirt: 0x24405e });
  return { body: b, glass: g };
}

export function buildYacht(lod = 0) {
  const b = new Builder(lod), g = new Builder(lod); if (lod === HALF) lod = 0;
  const beam = curve([[-9.2, 0.04], [-8.6, 0.55], [-7, 1.42], [-4.5, 2.12], [-1, 2.42], [4, 2.4], [8.1, 2.12]]), sheer = curve([[-9.2, 2.45], [-6, 2.12], [-2, 1.82], [3, 1.6], [8.1, 1.5]]), keel = curve([[-9.2, -0.9], [-8, 0.2], [-5, 0.8], [8.1, 0.75]]);
  const Z = hull(b, { z0: -9.2, z1: 8.1, beam, sheer, keel, flare: 0.86, stripe: 0.34, n: 30 });
  // Decks: moulded foredeck, teak side decks and cockpit.
  b.use(GEL).grid(Z.filter((z) => z < -2.6).concat(-2.6).map((z) => { const w = beam(z) - 0.1; return [-1, -0.6, 0, 0.6, 1].map((u) => [u * w, sheer(z) - 0.02 + 0.16 * (1 - u * u), z]); }));
  b.use(TEAK).grid(range(-2.6, 8.1, 14).map((z) => { const w = beam(z) - 0.06; return [-1, -0.5, 0, 0.5, 1].map((u) => [u * w, Math.min(sheer(z) - 0.03, 1.55), z]); }));
  // Portlights in the topsides.
  for (const s of [1, -1]) for (const z of [-5.6, -4.4, -3.2, -2, 0.4, 1.6]) { b.use(SMOKED).box(s * (lerp(beam(z) * 0.86, beam(z), 0.72) + 0.012), 1.04, z, 0.03, 0.2, 0.72); }
  // Superstructure: deckhouse, raked and rounded, with a dark glass band.
  const house = (y0, y1, list, mt, pick) => { b.use(mt); const T = list.length; const rows = list.map(([t, z0, z1, w, e = 4]) => { const row = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = 2 / e; row.push([Math.sign(c) * Math.abs(c) ** k * w, lerp(y0, y1, t), lerp(z0, z1, 0.5) + Math.sign(s) * Math.abs(s) ** k * (z1 - z0) / 2]); } return row; }); b.grid(rows, { wrap: true, pick }); const top = rows[T - 1], cx = [0, lerp(y0, y1, list[T - 1][0]) + 0.03, (list[T - 1][1] + list[T - 1][2]) / 2]; b.use(GEL); for (let i = 0; i < 28; i++) b.tri(cx, top[i], top[(i + 1) % 28]); };
  house(1.5, 2.95, [[0, -4.6, 4.3, 1.92], [0.26, -4.35, 4.3, 1.9], [0.3, -4.28, 4.28, 1.87], [0.8, -3.0, 4.0, 1.74], [0.84, -2.95, 4.05, 1.78], [1, -2.75, 4.2, 1.78]], GEL, (i) => (i === 2 ? SMOKED : GEL));
  // Window mullions.
  for (const s of [1, -1]) for (const z of [-1.7, -0.3, 1.1, 2.5]) b.use(GEL).box(s * 1.815, 2.29, z, 0.05, 0.76, 0.09, { rz: s * 0.17 });
  // Flybridge deck, coaming, overhang on two posts above the cockpit.
  b.use(TEAK).box(0, 2.99, 1.4, 3.3, 0.03, 6.2); b.use(GEL).box(0, 2.93, 4.7, 3.5, 0.1, 2.2, { nx: 4 });
  for (const s of [1, -1]) { b.use(GEL).grid(range(-2.6, 3.4, 8).map((z) => { const h = lerp(3.62, 3.2, (z + 2.6) / 6); return [[s * 1.8, 2.94, z], [s * 1.76, h, z], [s * 1.68, h, z], [s * 1.62, 2.98, z]]; })); b.use(M.steel).tube([[s * 1.6, 1.5, 5.6], [s * 1.62, 2.9, 5.6]], 0.035, 7); }
  b.use(GEL).grid([range(-1, 1, 10).map((u) => [u * 1.78, 2.94, -2.62 - 0.35 * (1 - u * u)]), range(-1, 1, 10).map((u) => [u * 1.74, 3.62, -2.35 - 0.3 * (1 - u * u)]), range(-1, 1, 10).map((u) => [u * 1.64, 3.62, -2.25 - 0.28 * (1 - u * u)]), range(-1, 1, 10).map((u) => [u * 1.6, 2.98, -2.1 - 0.25 * (1 - u * u)])]);
  g.grid([range(-1, 1, 10).map((u) => [u * 1.7, 3.62, -2.32 - 0.3 * (1 - u * u)]), range(-1, 1, 10).map((u) => [u * 1.55, 3.98, -1.95 - 0.26 * (1 - u * u)])]);
  b.use(M.chrome).tube(range(-1, 1, 10).map((u) => [u * 1.55, 3.98, -1.95 - 0.26 * (1 - u * u)]), 0.014, 5);
  // Helm, seats, sun pad.
  b.use(GEL).box(0.7, 3.36, -1.5, 1.0, 0.74, 0.5, { taperTop: 0.9 }); b.use(M.black).box(0.7, 3.76, -1.42, 0.8, 0.05, 0.36, { rx: 0.35 }); b.use(M.chrome).ring(0.7, 3.62, -1.1, 0.2, 0.014, 18, 5).box(0.7, 3.62, -1.12, 0.36, 0.025, 0.02);
  for (const s of [1, -1]) { b.use(GEL).box(s * 0.7, 3.08, -0.5, 0.42, 0.18, 0.42); b.use(VINYL).box(s * 0.7, 3.14, -0.5, 0.56, 0.12, 0.54).box(s * 0.7, 3.46, -0.2, 0.54, 0.6, 0.12, { rx: 0.12, taperTop: 0.85 }); }
  b.use(VINYL).box(0, 3.14, 2.6, 2.9, 0.26, 1.3, { nx: 5 }).box(0, 3.4, 3.25, 2.9, 0.36, 0.16, { nx: 5 }).box(0, 1.76, 6.75, 3.1, 0.4, 0.7, { nx: 5 }).box(0, 2.1, 7.15, 3.1, 0.42, 0.18, { nx: 5 });
  b.use(TEAK).box(0, 1.95, 5.6, 1.3, 0.05, 0.75); b.use(M.steel).tube([[0, 1.55, 5.6], [0, 1.94, 5.6]], 0.05, 8);
  // Saloon doors, radar arch, mast, domes.
  b.use(SMOKED).box(0, 2.2, 4.27, 2.4, 1.24, 0.03); b.use(M.chrome).box(0, 2.2, 4.3, 0.04, 1.24, 0.03);
  { const A = [[-1.74, 3.0, 1.7], [-1.66, 4.05, 2.4], [-1.36, 4.46, 2.65], [0, 4.58, 2.72], [1.36, 4.46, 2.65], [1.66, 4.05, 2.4], [1.74, 3.0, 1.7]]; b.grid([...A.map(([x, y, z], i) => { const nx = [-1, -0.94, -0.55, 0, 0.55, 0.94, 1][i] * 0.09, ny = [0, 0.4, 0.84, 1, 0.84, 0.4, 0][i] * 0.09; return [[x + nx, y + ny, z - 0.3], [x + nx, y + ny, z + 0.34], [x - nx, y - ny, z + 0.3], [x - nx, y - ny, z - 0.26]]; })], { wrap: true }); }
  b.use(GEL).sphere(0.75, 4.86, 2.7, 0.27, 0.27, 0.27, 14, 9).sphere(-0.75, 4.8, 2.7, 0.2, 0.2, 0.2, 12, 8).box(0, 4.82, 2.7, 1.0, 0.09, 0.14); b.use(M.steel).tube([[0, 4.6, 2.75], [0, 5.6, 2.9]], 0.03, 6); b.use(LAMP).sphere(0, 5.6, 2.9, 0.055, 0.06, 0.055, 8, 6);
  // Cabin and cockpit lamps: small and warm.
  for (const s of [1, -1]) for (const z of [4.6, 5.6]) b.use(LAMP).box(s * 1.0, 2.87, z, 0.14, 0.02, 0.14);
  // Guard rails, anchor, stern: swim platform, steps, lamps.
  for (const s of [1, -1]) {
    const R = [-8.9, -8, -6.8, -5.4, -4, -2.6, -1.2, 0.2, 1.6], P = (z, h) => [s * Math.max(0.05, beam(z) - 0.1), sheer(z) + h, z];
    b.use(M.chrome).tube(R.map((z) => P(z, 0.72)), 0.018, 5).tube(R.map((z) => P(z, 0.38)), 0.01, 4); for (const z of R) b.tube([P(z, 0), P(z, 0.72)], 0.014, 5);
    b.use(M.tail).box(s * 1.7, 1.28, 8.13, 0.24, 0.07, 0.04); b.use(GEL).box(s * 1.75, 0.8, 8.35, 0.6, 0.7, 0.5); b.use(TEAK).box(s * 1.75, 1.16, 8.35, 0.58, 0.03, 0.48);
    for (const z of [-3, 1.5, 5]) b.use(TYRE).loft([{ x: s * (beam(z) + 0.13), y: 0.55, z, w: 0.05, h: 0.05 }, { x: s * (beam(z) + 0.13), y: 0.68, z, w: 0.14, h: 0.14 }, { x: s * (beam(z) + 0.13), y: 1.2, z, w: 0.14, h: 0.14 }, { x: s * (beam(z) + 0.13), y: 1.32, z, w: 0.05, h: 0.05 }], { axis: 'y', seg: 9 });
  }
  b.use(GEL).box(0, 0.42, 8.7, 4.1, 0.14, 1.2, { nx: 5 }); b.use(TEAK).box(0, 0.5, 8.7, 3.95, 0.03, 1.1);
  b.use(M.steel).box(0, 2.42, -9.15, 0.16, 0.1, 0.6).tube([[0, 2.36, -9.4], [0, 1.95, -9.32]], 0.035, 6).box(0, 1.95, -9.3, 0.5, 0.08, 0.1);
  b.use(M.head).lampDisc(0, 3.78, -2.62, 0.1, 0.03, -1, 12); b.use(M.steel).box(0, 3.7, -2.5, 0.1, 0.16, 0.16);
  person(b, 0.7, 3.24, -0.46, PART.DRIVER, 0.95, true, { shirt: 0xe4e6e8 });
  return { body: b, glass: g };
}

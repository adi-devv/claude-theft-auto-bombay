// Lofted car bodies: one parametric builder, shaped by profile curves per type.
// Model space: −Z forward, +X right (driver side), y = 0 at the road.
import { Builder, M, PART, mat, withPart, curve, lerp, clamp, sstep } from './geo.js';

export const FLOOR = 0.035; // cabin floor above the sill; spec.floorY tells the PEOPLE side where feet may go
// Builds { body, glass } Builders. `p` is the shape description (see SHAPES below).
export function buildCar(p) {
  const { L, W, sill, zF, zR, wheelR } = p;
  const archR = p.archR || wheelR + 0.07;
  const z0 = -L / 2, z1 = L / 2, HW = W / 2;
  const deck = curve(p.deck), plan = curve(p.plan);
  const hw = (z) => HW * plan(z);
  const shoulder = p.shoulder ?? 0.07;
  const crown = p.crown ?? 0.03;
  // Side cross-section: tucked at the sill, widest at the character line, easing in to the shoulder.
  const prof = p.section || [[0, 0.93], [0.22, 0.975], [0.55, 1.0], [0.72, 0.995], [1, 0.955]];
  const sec = curve(prof);
  const yTopSide = (z) => deck(z) - shoulder;
  const sideX = (z, y) => hw(z) * sec(clamp((y - sill) / Math.max(0.05, yTopSide(z) - sill), 0, 1));
  const arch = (z) => {
    let y = sill;
    for (const a of [zF, zR]) { const d = Math.abs(z - a); if (d < archR) y = Math.max(y, wheelR + Math.sqrt(archR * archR - d * d) * (p.archFlat ?? 1)); }
    return y;
  };
  // Nose and tail bow outwards in plan and lean back above the bumper line.
  const bowF = p.bowF ?? 0.16, bowR = p.bowR ?? 0.1, leanF = p.leanF ?? 0.25, leanR = p.leanR ?? 0.2, yb = p.bumperY ?? 0.55;
  const warp = (x, y, z) => {
    const u = clamp(x / HW, -1, 1), u2 = u * u;
    const kf = 1 - sstep(z0 - 0.05, z0 + 0.75, z), kr = sstep(z1 - 0.6, z1 + 0.05, z);
    if (kf > 0) z += kf * (bowF * u2 * (0.6 + 0.4 * u2) + leanF * Math.max(0, y - yb) + 0.12 * Math.max(0, yb - 0.2 - y));
    if (kr > 0) z -= kr * (bowR * u2 * (0.6 + 0.4 * u2) + leanR * Math.max(0, y - yb) + 0.12 * Math.max(0, yb - 0.2 - y));
    return [x, y, z];
  };

  const b = new Builder(), g = new Builder();
  b.warp = g.warp = warp;
  const cab = p.cabin;
  const paint = M.paint, roofMat = p.roofMat || paint;
  const doorZ0 = cab.lines[1][0], doorZ1 = cab.lines[2][0];
  const hinge = [HW * 0.97, doorZ0];

  // ---- stations ----
  const st = new Set([z0, z0 + 0.05, z0 + 0.14, z0 + 0.3, z1 - 0.3, z1 - 0.12, z1 - 0.04, z1, cab.lines[0][0], cab.lines[cab.lines.length - 1][0], doorZ0, doorZ1]);
  for (const a of [zF, zR]) for (let i = 0; i <= 12; i++) st.add(a - Math.cos((i / 12) * Math.PI) * archR);
  for (let z = z0 + 0.45; z < z1 - 0.4; z += 0.26) { if (Math.abs(z - zF) > archR + 0.05 && Math.abs(z - zR) > archR + 0.05 && Math.abs(z - doorZ0) > 0.08 && Math.abs(z - doorZ1) > 0.08) st.add(z); }
  const S = [...st].sort((a, c) => a - c).filter((z, i, a) => i === 0 || z - a[i - 1] > 1e-4);
  const T = [0, 0.1, 0.3, 0.55, 0.78, 1];
  const inCabin = (z) => z > cab.lines[0][0] + 1e-3 && z < cab.lines[cab.lines.length - 1][0] - 1e-3;
  const cabHW = (z) => hw(z) * 0.955 - shoulder * 0.9; // where the glasshouse meets the shoulder

  const column = (z, sx) => {
    const lo = arch(z), hi = yTopSide(z), out = [];
    for (const t of T) { const y = lerp(lo, Math.max(hi, lo + 0.01), t); out.push([sx * sideX(z, y), y, z]); }
    const xs = sideX(z, hi), xi = cabHW(z);
    out.push([sx * lerp(xs, xi, 0.3), hi + shoulder * 0.62, z], [sx * lerp(xs, xi, 0.68), hi + shoulder * 0.93, z], [sx * xi, hi + shoulder, z]);
    return out;
  };
  const NS = T.length + 3;
  for (const sx of [1, -1]) {
    for (let i = 0; i < S.length - 1; i++) {
      const a = column(S[i], sx), c = column(S[i + 1], sx);
      const isDoor = sx > 0 && S[i] >= doorZ0 - 1e-4 && S[i + 1] <= doorZ1 + 1e-4;
      b.door = isDoor ? hinge : null;
      for (let j = 0; j < NS - 1; j++) {
        const low = j < (p.cladRows || 0);
        b.use(low ? M.trim : p.twoTone && j < 3 ? p.twoTone : paint).quad(a[j], c[j], c[j + 1], a[j + 1]);
        if (isDoor) { // inner door card
          const q = (v) => [v[0] - 0.05, v[1], v[2]];
          b.use(M.interior).quad(q(a[j]), q(c[j]), q(c[j + 1]), q(a[j + 1]));
        }
      }
    }
  }
  b.door = null;
  // ---- decks (bonnet, boot) ----
  const D = [-1, -0.92, -0.72, -0.4, 0, 0.4, 0.72, 0.92, 1];
  const bulge = p.bonnetBulge || 0;
  const deckRow = (z) => D.map((u) => {
    const front = z < cab.lines[0][0] ? 1 : 0;
    const ridge = front && bulge ? bulge * Math.max(0, 1 - Math.abs(Math.abs(u) - 0.55) / 0.25) * sstep(z0, z0 + 0.4, z) : 0;
    return [u * cabHW(z), deck(z) + crown * (1 - u * u) + ridge, z];
  });
  for (let i = 0; i < S.length - 1; i++) {
    if (inCabin((S[i] + S[i + 1]) / 2)) continue;
    b.use(paint).grid([deckRow(S[i]), deckRow(S[i + 1])]);
  }
  // ---- nose and tail caps: join left and right end columns ----
  for (const [z, front] of [[z0, true], [z1, false]]) {
    const col = column(z, 1), U = [-1, -0.8, -0.5, -0.2, 0.2, 0.5, 0.8, 1];
    const rows = col.map((q, j) => U.map((u) => [u * q[0], q[1] + (j === col.length - 1 ? crown * (1 - u * u) : 0), z]));
    b.use(paint).grid(rows);
    b.use(M.black).quad([-col[0][0], sill, z], [col[0][0], sill, z], [col[0][0] * 0.96, sill, z + (front ? 0.5 : -0.5)], [-col[0][0] * 0.96, sill, z + (front ? 0.5 : -0.5)]);
  }
  // ---- wheel wells and arch lips ----
  for (const a of [zF, zR]) for (const sx of [1, -1]) {
    const inner = HW - 0.42, rows = [[], []], lip = [[], [], []];
    const start = Math.asin(clamp((sill - wheelR) / archR, -0.98, 0.98));
    for (let i = 0; i <= 14; i++) {
      const th = start + (Math.PI - 2 * start) * (i / 14), z = a + Math.cos(th) * archR, y = wheelR + Math.sin(th) * archR * (p.archFlat ?? 1);
      const x = sideX(z, y);
      rows[0].push([sx * (x - 0.004), y, z]); rows[1].push([sx * inner, y, z]);
      const o = p.lip ?? 0.012, z2 = a + Math.cos(th) * (archR + 0.045), y2 = wheelR + Math.sin(th) * (archR + 0.045) * (p.archFlat ?? 1);
      lip[0].push([sx * (x - 0.02), y, z]); lip[1].push([sx * (x + o), y, z]); lip[2].push([sx * (sideX(z2, y2) + 0.001), y2, z2]);
    }
    b.use(M.black).grid(rows);
    b.use(p.clad ? M.trim : paint).grid(lip);
    b.use(M.black).box(sx * inner, wheelR + archR * 0.3, a, 0.02, archR * 1.5, archR * 2);
  }
  // Floor pan.
  b.use(M.black).box(0, sill - 0.015, (z0 + z1) / 2, W * 0.86, 0.09, L * 0.9);

  // ---- interior tub ----
  const cz0 = cab.lines[0][0], cz1 = cab.lines[cab.lines.length - 1][0], belt = deck((cz0 + cz1) / 2), ihw = cabHW(0) - 0.05;
  const seatY = p.seatY, seatZ = p.seatZ, seatX = p.seatX;
  b.use(M.interior);
  const fy = sill + FLOOR; b.quad([-ihw, fy, cz0], [ihw, fy, cz0], [ihw, fy, cz1], [-ihw, fy, cz1]);
  b.quad([-ihw, sill, cz0], [-ihw, belt, cz0], [-ihw, belt, cz1], [-ihw, sill, cz1]);
  b.quad([ihw, sill, doorZ1], [ihw, belt, doorZ1], [ihw, belt, cz1], [ihw, sill, cz1]);
  b.box(0, belt - 0.13, cz0 + 0.22, ihw * 2, 0.26, 0.44, { nx: 4 });               // dashboard
  b.quad([-ihw, belt - 0.02, cz1 - 0.35], [ihw, belt - 0.02, cz1 - 0.35], [ihw, belt - 0.01, cz1], [-ihw, belt - 0.01, cz1]);
  const smt = p.seatMat || M.seat;
  for (const sx of [1, -1]) {
    b.use(smt).box(sx * seatX, seatY - 0.07, seatZ, 0.48, 0.14, 0.5);
    b.box(sx * seatX, seatY + 0.27, seatZ + 0.27, 0.46, 0.6, 0.11, { rx: 0.18, taperTop: 0.88 });
    if (!p.old) b.box(sx * seatX, seatY + 0.66, seatZ + 0.35, 0.24, 0.16, 0.08, { rx: 0.15 });
  }
  if (p.rearSeat !== false) { const rz = p.rearSeatZ ?? seatZ + 0.95; b.use(smt).box(0, seatY - 0.05, rz, ihw * 1.8, 0.16, 0.48); b.box(0, seatY + 0.25, rz + 0.27, ihw * 1.8, 0.56, 0.12, { rx: 0.2 }); }
  // Steering wheel.
  b.use(M.black);
  { const wz = seatZ - 0.42, wy = seatY + 0.33, rows = []; for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI * 2, r = 0.18, cx = Math.cos(a) * r, cy = Math.sin(a) * r; rows.push([[seatX + cx, wy + cy * 0.92, wz - cy * 0.36], [seatX + cx * 0.86, wy + cy * 0.8, wz - cy * 0.3]]); } b.grid(rows); b.box(seatX, wy, wz, 0.3, 0.04, 0.03); }
  // Driver bust (collapsed by the shader when nobody is at the wheel) and a rear passenger.
  if (!p.noDriver) {
    person(b, seatX, seatY, seatZ + 0.06, PART.DRIVER, 0.92, true);
    if (p.rearSeat !== false) person(b, -seatX, seatY, (p.rearSeatZ ?? seatZ + 0.95) + 0.05, PART.PASSENGER, 0.9, false);
  }

  // ---- glasshouse ----
  const LN = cab.lines, rY = (z) => cab.roofY(z), rHW = cab.roofHW, nL = LN.length;
  const baseP = (zb, sx) => [sx * cabHW(zb), deck(zb) - 0.004, zb];
  const roofP = (zr, sx) => [sx * rHW, rY(zr), zr];
  const bulgeX = cab.bulge ?? 0.025;
  const side = (ln, t, sx, inset = 0) => { const A = baseP(ln[0], sx), B = roofP(ln[1], sx); return [lerp(A[0], B[0], t) + sx * (Math.sin(Math.PI * t) * bulgeX - inset), lerp(A[1], B[1], t), lerp(A[2], B[2], t)]; };
  const mixL = (a, c, s) => [lerp(a[0], c[0], s), lerp(a[1], c[1], s)];
  const TV = [0, 0.05, 0.35, 0.65, 0.9, 1];
  for (const sx of [1, -1]) for (let i = 0; i < nL - 1; i++) {
    if (p.open && i > 0) break;
    const A = LN[i], C = LN[i + 1], win = LN[i][2] === 'w';
    const door = sx > 0 && i === 1;
    b.door = g.door = door ? hinge : null;
    const strip = (l0, l1, t0, t1, mt, inset = 0, B = b) => { if (mt) B.use(mt); const ts = TV.filter((t) => t > t0 && t < t1); const arr = [t0, ...ts, t1]; for (let k = 0; k < arr.length - 1; k++) B.quad(side(l0, arr[k], sx, inset), side(l1, arr[k], sx, inset), side(l1, arr[k + 1], sx, inset), side(l0, arr[k + 1], sx, inset)); };
    if (!win) { strip(A, C, 0, 1, LN[i][2] === 'k' ? M.black : roofMat); continue; }
    // Window: rubber border, painted header, glass set slightly in.
    const wdt = C[0] - A[0], e = Math.min(0.035 / Math.max(0.2, wdt), 0.2);
    const l0 = mixL(A, C, e), l1 = mixL(A, C, 1 - e);
    const fr = p.chromeTrim ? M.chrome : M.black;
    strip(A, C, 0, 0.05, fr); strip(A, C, 0.93, 1, roofMat);
    strip(A, l0, 0.05, 0.93, fr); strip(l1, C, 0.05, 0.93, fr);
    strip(l0, l1, 0.05, 0.93, null, 0.012, g);
  }
  b.door = g.door = null;
  // Windscreen and rear window.
  const screen = (ln, bow, dir) => {
    const X = [-1, -0.94, -0.6, -0.2, 0.2, 0.6, 0.94, 1], Y = [0, 0.06, 0.35, 0.65, 0.93, 1];
    const pt = (u, t, ins) => { const q = side(ln, t, 1, 0); return [u * q[0], q[1] + (crown * (1 - t) + cab.crown * t) * (1 - u * u), q[2] + dir * (bow * (1 - u * u) - ins)]; };
    for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Y.length - 1; j++) {
      const edge = i === 0 || i === X.length - 2 || j === 0 || j === Y.length - 2;
      const B = edge ? b : g, ins = edge ? 0 : 0.008;
      if (edge) b.use(j === Y.length - 2 && !p.old ? roofMat : p.chromeTrim ? M.chrome : M.black);
      B.quad(pt(X[i], Y[j], ins), pt(X[i + 1], Y[j], ins), pt(X[i + 1], Y[j + 1], ins), pt(X[i], Y[j + 1], ins));
    }
    return pt;
  };
  const bw = cab.bowF ?? 0.1, br = cab.bowR ?? 0.06;
  const wpt = screen(LN[0], bw, -1); if (!p.open) screen(LN[nL - 1], br, 1);
  // Wipers.
  b.use(M.black);
  for (const [u0, u1] of [[-0.75, -0.15], [0.05, 0.7]]) { const a = wpt(u0, 0.07, -0.012), c = wpt(u1, 0.16, -0.012); b.tube([a, c], 0.007, 4); }
  // Roof.
  if (!p.open) {
    const zr0 = LN[0][1], zr1 = LN[nL - 1][1], rows = [], n = 9;
    const U = [-1, -0.93, -0.78, -0.4, 0, 0.4, 0.78, 0.93, 1];
    for (let i = 0; i <= n; i++) {
      const t = i / n, zz = lerp(zr0, zr1, t);
      rows.push(U.map((u) => { const e = 1 - u * u; const bowZ = lerp(-bw, br, t) * e * Math.abs(2 * t - 1); return [u * rHW, rY(zz) + cab.crown * (1 - Math.abs(u) ** 2.6) + (cab.lift || 0) * Math.sin(Math.PI * t) * (1 - Math.abs(u) ** 4), zz + bowZ]; }));
    }
    b.use(roofMat).grid(rows);
    if (p.rails) for (const sx of [1, -1]) { const x = sx * rHW * 0.86; b.use(M.steel).tube([[x, rY(zr0) + 0.05, zr0 + 0.2], [x, rY(0) + cab.crown * 0.5 + 0.075, zr0 + 0.4], [x, rY(0) + cab.crown * 0.5 + 0.075, zr1 - 0.35], [x, rY(zr1) + 0.05, zr1 - 0.15]], 0.017, 5); }
  }

  // ---- surface-following helpers ----
  const sidePatch = (z, y, dz, dy, mt, sx, off = 0.004) => {
    b.use(mt); const n = Math.max(1, Math.ceil(dz / 0.3)), m = Math.max(1, Math.ceil(dy / 0.16));
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const P = (u, v) => { const zz = z + dz * u, yy = y + dy * v; return [sx * (sideX(zz, yy) + off), yy, zz]; }; b.quad(P(i / n, j / m), P((i + 1) / n, j / m), P((i + 1) / n, (j + 1) / m), P(i / n, (j + 1) / m)); }
  };
  const seam = (z, sx) => sidePatch(z - 0.005, Math.max(arch(z), sill) + 0.03, 0.01, yTopSide(z) - sill - 0.03, M.black, sx, 0.003);
  const nearDoor = (z) => (z >= doorZ0 - 1e-3 && z <= doorZ1 + 1e-3);
  for (const sx of [1, -1]) {
    for (const z of p.seams) { b.door = sx > 0 && nearDoor(z) ? hinge : null; seam(z, sx); }
    for (const z of p.handles) { b.door = sx > 0 && nearDoor(z) ? hinge : null; const y = p.handleY; b.use(p.old ? M.chrome : p.handleMat || paint).box(sx * (sideX(z, y) + 0.018), y, z, 0.022, 0.026, 0.15); }
    b.door = null;
    if (p.beltTrim) for (let z = z0 + 0.35; z < z1 - 0.3; z += 0.25) { b.door = sx > 0 && z >= doorZ0 && z + 0.25 <= doorZ1 ? hinge : null; sidePatch(z, p.beltTrim, Math.min(0.25, z1 - 0.3 - z), 0.02, M.chrome, sx, 0.006); }
    b.door = null;
    // Mirrors on the A-pillar base.
    const mz = p.mirrorZ, my = deck(mz) + (p.mirrorY ?? 0.09), mx = cabHW(mz);
    if (p.old) { b.use(M.chrome).tube([[sx * (mx - 0.02), my - 0.1, mz], [sx * (mx + 0.1), my, mz]], 0.008, 4); b.lampDisc(sx * (mx + 0.13), my + 0.02, mz, 0.065, -0.02, -1, 10); b.use(M.steel).lampDisc(sx * (mx + 0.13), my + 0.02, mz + 0.005, 0.06, 0.004, 1, 10); }
    else { b.use(p.mirrorMat || paint).loft([{ x: sx * (mx + 0.14), y: my, z: mz - 0.07, w: 0.06, h: 0.04 }, { x: sx * (mx + 0.15), y: my, z: mz - 0.03, w: 0.1, h: 0.065, e: 3 }, { x: sx * (mx + 0.15), y: my, z: mz + 0.05, w: 0.105, h: 0.07, e: 3 }], { seg: 10 }); b.use(M.chrome).box(sx * (mx + 0.15), my, mz + 0.054, 0.17, 0.1, 0.004); b.use(M.black).box(sx * (mx + 0.04), my - 0.03, mz, 0.1, 0.03, 0.05); }
  }
  // Panels on the nose (dir −1) and tail (dir +1) that follow the warp.
  const face = (dir, corners, depth, mt, n = 6) => { // corners: [[x,y]*4] BL, BR, TR, TL
    b.use(mt); const z = dir < 0 ? z0 : z1, zz = z + dir * depth, [bl, brr, tr, tl] = corners;
    const P = (u, v, d) => { const x = lerp(lerp(bl[0], brr[0], u), lerp(tl[0], tr[0], u), v), y = lerp(lerp(bl[1], brr[1], u), lerp(tl[1], tr[1], u), v); return [x, y, d]; };
    for (let i = 0; i < n; i++) { const a = i / n, c = (i + 1) / n; b.quad(P(a, 0, zz), P(c, 0, zz), P(c, 0.5, zz), P(a, 0.5, zz)); b.quad(P(a, 0.5, zz), P(c, 0.5, zz), P(c, 1, zz), P(a, 1, zz)); b.quad(P(a, 0, z), P(c, 0, z), P(c, 0, zz), P(a, 0, zz)); b.quad(P(a, 1, zz), P(c, 1, zz), P(c, 1, z), P(a, 1, z)); }
    b.quad(P(0, 0, z), P(0, 0, zz), P(0, 1, zz), P(0, 1, z)); b.quad(P(1, 0, zz), P(1, 0, z), P(1, 1, z), P(1, 1, zz));
  };
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  p.detail?.({ b, g, M, face, rect, sidePatch, sideX, hw, deck, z0, z1, HW, cabHW, lerp, mat, withPart, PART, roofY: rY, roofHW: rHW });
  return { body: b, glass: g };
}

// Simplified seated figure (upper body, arms on the wheel) for drivers seen through glass.
export function person(b, x, y, z, part, s = 1, arms = true, colors = {}) {
  const shirt = mat(colors.shirt ?? (part === PART.DRIVER ? 0x9c958a : 0x5d6f86), 0.85, 0, 0, part), skin = mat(colors.skin ?? 0x7a4f33, 0.6, 0, 0, part), hair = mat(0x15100d, 0.7, 0, 0, part);
  const k = s;
  b.use(shirt).loft([{ x, y: y + 0.02, z, w: 0.17 * k, h: 0.12 * k }, { x, y: y + 0.2 * k, z: z + 0.02, w: 0.17 * k, h: 0.11 * k }, { x, y: y + 0.42 * k, z: z + 0.05, w: 0.215 * k, h: 0.115 * k }, { x, y: y + 0.52 * k, z: z + 0.06, w: 0.19 * k, h: 0.09 * k }, { x, y: y + 0.58 * k, z: z + 0.06, w: 0.06 * k, h: 0.055 * k }], { axis: 'y', seg: 10 });
  b.use(skin).tube([[x, y + 0.56 * k, z + 0.06], [x, y + 0.66 * k, z + 0.04]], 0.05 * k, 7);
  b.sphere(x, y + 0.75 * k, z + 0.02, 0.078 * k, 0.108 * k, 0.095 * k, 10, 8);
  b.use(hair).sphere(x, y + 0.78 * k, z + 0.035, 0.087 * k, 0.103 * k, 0.1 * k, 10, 5, 0, 0.56);
  if (arms) for (const sx of [1, -1]) { b.use(shirt).tube([[x + sx * 0.2 * k, y + 0.48 * k, z + 0.05], [x + sx * 0.24 * k, y + 0.26 * k, z - 0.08]], 0.05 * k, 6); b.use(skin).tube([[x + sx * 0.24 * k, y + 0.26 * k, z - 0.08], [x + sx * 0.15 * k, y + 0.36 * k, z - 0.36]], [0.042 * k, 0.034 * k], 6); }
}

// ---------------------------------------------------------------------------------------
// Shapes. lines: [zBase, zRoof, kind] from the windscreen backwards; kind of the span that
// STARTS at the line: 'p' pillar, 'w' window, 'k' black pillar.
const roof = (y, drop = 0, zc = 0) => (z) => y - drop * Math.max(0, z - zc) ** 2;
const headM = M.head;
const GRILLE = mat(0x101114, 0.5, 0.3);
const slats = (k, x, y0, y1, n, mt, t = 0.014) => { for (let i = 0; i < n; i++) { const y = lerp(y0, y1, (i + 0.5) / n); k.face(-1, k.rect(-x, y - t / 2, x, y + t / 2), 0.03, mt, 6); } };

export const SHAPES = {
  // Kaali-peeli: narrow upright three-box saloon with round lamps and chrome bumpers.
  taxi: {
    L: 3.96, W: 1.5, sill: 0.27, zF: -1.17, zR: 1.17, wheelR: 0.3, archR: 0.345, old: true, chromeTrim: true,
    deck: [[-1.98, 0.8], [-1.75, 0.88], [-1.2, 0.93], [-0.72, 0.965], [0.9, 0.97], [1.3, 0.95], [1.75, 0.9], [1.98, 0.82]],
    plan: [[-1.98, 0.88], [-1.7, 0.96], [-0.9, 1], [1.0, 1], [1.65, 0.96], [1.98, 0.86]],
    section: [[0, 0.93], [0.25, 0.97], [0.6, 1], [0.85, 0.99], [1, 0.965]],
    shoulder: 0.085, crown: 0.06, bowF: 0.1, bowR: 0.08, leanF: 0.06, leanR: 0.12, lip: 0.02,
    seatX: 0.33, seatY: 0.55, seatZ: 0.0, rearSeatZ: 0.8,
    cabin: { lines: [[-0.74, -0.42, 'p'], [-0.62, -0.34, 'w'], [0.24, 0.24, 'p'], [0.3, 0.3, 'w'], [0.98, 0.78, 'p'], [1.24, 0.98]], roofY: roof(1.4, 0.03, 0.1), roofHW: 0.56, crown: 0.075, lift: 0.015, bulge: 0.02, bowF: 0.1, bowR: 0.09 },
    roofMat: mat(0xf0b400, 0.34, 0), seams: [-0.62, 0.27, 0.95], handles: [0.14, 0.82], handleY: 0.8, beltTrim: 0.7, mirrorZ: -0.6, mirrorY: 0.12,
    detail(k) {
      const { b, face, rect, z0, z1 } = k, chrome = M.chrome;
      face(-1, rect(-0.36, 0.5, 0.36, 0.76), 0.014, chrome); face(-1, rect(-0.335, 0.52, 0.335, 0.745), 0.018, GRILLE); slats(k, 0.335, 0.53, 0.735, 6, chrome, 0.013);
      face(-1, rect(-0.012, 0.5, 0.012, 0.76), 0.036, chrome, 1);
      for (const s of [1, -1]) {
        b.use(chrome).lampDisc(s * 0.505, 0.66, z0 - 0.012, 0.115, 0.012, -1, 18); b.use(chrome).ring(s * 0.505, 0.66, z0 - 0.012, 0.105, 0.016, 18); b.use(headM).lampDisc(s * 0.505, 0.66, z0 - 0.026, 0.092, 0.035, -1, 16);
        b.use(s > 0 ? M.indR : M.indL).lampDisc(s * 0.5, 0.485, z0 - 0.01, 0.042, 0.022, -1, 10);
        face(1, rect(s * 0.6 - 0.05, 0.56, s * 0.6 + 0.05, 0.72), 0.03, M.tail, 1); face(1, rect(s * 0.6 - 0.05, 0.72, s * 0.6 + 0.05, 0.79), 0.03, s > 0 ? M.indR : M.indL, 1);
        face(1, rect(s * 0.6 - 0.062, 0.545, s * 0.6 + 0.062, 0.805), 0.018, chrome, 1);
      }
      for (const [dir, z, pt] of [[-1, z0 - 0.09, PART.BUMPER_F], [1, z1 + 0.08, PART.BUMPER_R]]) {
        const cm = withPart(chrome, pt);
        b.use(cm).box(0, 0.4, z, 1.46, 0.1, 0.035, { nx: 10, ny: 2 }); b.box(0, 0.4, z + dir * 0.012, 1.42, 0.045, 0.03, { nx: 10 });
        for (const s of [1, -1]) { b.box(s * 0.42, 0.42, z + dir * 0.03, 0.05, 0.17, 0.05); b.box(s * 0.715, 0.4, z - dir * 0.13, 0.03, 0.1, 0.26); }
      }
      // Roof carrier and TAXI box.
      const ry = k.roofY(0) + 0.115;
      b.use(M.steel); for (const x of [-0.42, 0.42]) b.tube([[x, ry, -0.12], [x, ry, 0.72]], 0.013, 4);
      for (let z = -0.08; z < 0.72; z += 0.13) b.tube([[-0.42, ry, z], [0.42, ry, z]], 0.009, 4);
      for (const x of [-0.42, 0.42]) for (const z of [-0.08, 0.68]) b.tube([[x, ry - 0.09, z], [x, ry, z]], 0.012, 4);
      b.use(mat(0xffe9a0, 0.5, 0, 0, PART.INTERIOR)).box(0, ry + 0.02, -0.24, 0.42, 0.13, 0.1);
      // Fare meter outside the left A-pillar.
      b.use(M.black).box(-0.66, 1.07, -0.66, 0.1, 0.14, 0.1); b.use(mat(0xd01818, 0.5)).box(-0.66, 1.17, -0.66, 0.09, 0.05, 0.02);
      b.use(M.steel).tube([[0.35, 0.3, z1 - 0.1], [0.35, 0.3, z1 + 0.06]], 0.024, 7);
    },
  },

  hatch: {
    L: 3.72, W: 1.66, sill: 0.24, zF: -1.2, zR: 1.23, wheelR: 0.295, archR: 0.35,
    deck: [[-1.86, 0.7], [-1.6, 0.83], [-1.2, 0.92], [-0.86, 0.97], [0.8, 1.03], [1.5, 1.05], [1.86, 1.0]],
    plan: [[-1.86, 0.84], [-1.5, 0.96], [-0.9, 1], [1.1, 1], [1.6, 0.96], [1.86, 0.88]],
    bowF: 0.2, bowR: 0.1, leanF: 0.45, leanR: 0.1, shoulder: 0.06, cladRows: 1,
    seatX: 0.37, seatY: 0.55, seatZ: 0.0, rearSeatZ: 0.86,
    cabin: { lines: [[-0.92, -0.28, 'p'], [-0.7, -0.2, 'w'], [0.28, 0.24, 'k'], [0.36, 0.32, 'w'], [1.15, 1.02, 'p'], [1.74, 1.42]], roofY: roof(1.46, 0.05, 0), roofHW: 0.6, crown: 0.05, bowF: 0.14, bowR: 0.08 },
    seams: [-0.7, 0.32, 1.12], handles: [0.16, 1.0], handleY: 0.84, mirrorZ: -0.62,
    detail(k) { modernFace(k, { grille: [0.34, 0.6, 0.7], lamp: [0.4, 0.66, 0.6, 0.76], tail: [0.5, 0.72, 0.66, 0.98], bump: 0.42 }); spoiler(k, 1.45, 1.42, 1.0); },
  },

  sedan: {
    L: 4.42, W: 1.74, sill: 0.23, zF: -1.36, zR: 1.3, wheelR: 0.31, archR: 0.365,
    deck: [[-2.21, 0.68], [-1.95, 0.8], [-1.5, 0.88], [-0.95, 0.955], [0.8, 1.0], [1.5, 1.02], [2.0, 1.01], [2.21, 0.96]],
    plan: [[-2.21, 0.82], [-1.8, 0.95], [-1.0, 1], [1.2, 1], [1.85, 0.95], [2.21, 0.85]],
    bowF: 0.24, bowR: 0.14, leanF: 0.45, leanR: 0.16, shoulder: 0.06, chromeTrim: true, bonnetBulge: 0.012,
    seatX: 0.38, seatY: 0.5, seatZ: 0.0, rearSeatZ: 0.88,
    cabin: { lines: [[-1.02, -0.32, 'p'], [-0.78, -0.24, 'w'], [0.26, 0.22, 'k'], [0.34, 0.3, 'w'], [1.12, 0.86, 'p'], [1.72, 1.08]], roofY: roof(1.4, 0.06, 0.1), roofHW: 0.6, crown: 0.055, bowF: 0.16, bowR: 0.12 },
    seams: [-0.78, 0.3, 1.1], handles: [0.12, 0.98], handleY: 0.83, mirrorZ: -0.68, handleMat: M.chrome,
    detail(k) { modernFace(k, { grille: [0.38, 0.56, 0.69], chromeG: true, lamp: [0.43, 0.69, 0.57, 0.71], tail: [0.4, 0.74, 0.72, 0.9], bump: 0.4 }); },
  },

  suv: {
    L: 4.5, W: 1.86, sill: 0.33, zF: -1.38, zR: 1.38, wheelR: 0.37, archR: 0.44, clad: true, cladRows: 1, rails: true, lip: 0.03,
    deck: [[-2.25, 0.98], [-2.05, 1.08], [-1.4, 1.14], [-1.0, 1.17], [1.0, 1.2], [2.1, 1.2], [2.25, 1.16]],
    plan: [[-2.25, 0.9], [-1.95, 0.97], [-1.0, 1], [1.5, 1], [2.05, 0.97], [2.25, 0.92]],
    bowF: 0.13, bowR: 0.07, leanF: 0.14, leanR: 0.05, bumperY: 0.7, shoulder: 0.06, bonnetBulge: 0.022,
    seatX: 0.42, seatY: 0.74, seatZ: 0.0, rearSeatZ: 0.92,
    cabin: { lines: [[-1.1, -0.52, 'p'], [-0.86, -0.42, 'w'], [0.26, 0.26, 'k'], [0.34, 0.34, 'w'], [1.12, 1.12, 'k'], [1.22, 1.2, 'w'], [1.86, 1.72, 'p'], [2.16, 1.98]], roofY: roof(1.76, 0.012, 0.4), roofHW: 0.7, crown: 0.045, bowF: 0.11, bowR: 0.05 },
    seams: [-0.86, 0.3, 1.16], handles: [0.12, 1.0], handleY: 1.02, mirrorZ: -0.76, mirrorMat: M.trim,
    detail(k) { modernFace(k, { grille: [0.48, 0.74, 0.96], bars: 5, chromeG: true, lamp: [0.53, 0.8, 0.78, 0.94], tail: [0.72, 0.85, 0.8, 1.12], bump: 0.52, skid: true }); },
  },

  police: {
    L: 4.5, W: 1.84, sill: 0.33, zF: -1.38, zR: 1.38, wheelR: 0.37, archR: 0.44, clad: true, cladRows: 1, lip: 0.03,
    deck: [[-2.25, 0.98], [-2.05, 1.08], [-1.4, 1.13], [-1.0, 1.16], [1.0, 1.18], [2.1, 1.18], [2.25, 1.15]],
    plan: [[-2.25, 0.92], [-1.95, 0.98], [-1.0, 1], [1.5, 1], [2.05, 0.98], [2.25, 0.94]],
    bowF: 0.1, bowR: 0.05, leanF: 0.1, leanR: 0.03, bumperY: 0.7, shoulder: 0.055,
    seatX: 0.42, seatY: 0.74, seatZ: 0.0, rearSeatZ: 0.92,
    cabin: { lines: [[-1.06, -0.62, 'p'], [-0.86, -0.52, 'w'], [0.26, 0.26, 'k'], [0.34, 0.34, 'w'], [1.12, 1.12, 'k'], [1.22, 1.2, 'w'], [1.94, 1.86, 'p'], [2.18, 2.08]], roofY: roof(1.78, 0.006, 0.4), roofHW: 0.74, crown: 0.04, bowF: 0.09, bowR: 0.03 },
    seams: [-0.86, 0.3, 1.16], handles: [0.12, 1.0], handleY: 1.0, mirrorZ: -0.76, mirrorMat: M.trim, handleMat: M.trim,
    detail(k) {
      const { b, sidePatch, PART: P } = k;
      modernFace(k, { grille: [0.46, 0.76, 0.96], bars: 6, lamp: [0.52, 0.8, 0.78, 0.94], tail: [0.72, 0.85, 0.76, 1.08], bump: 0.52, skid: true });
      // Blue-over-yellow livery stripe along both sides, across the seams.
      const hinge = [k.HW * 0.97, -0.86];
      for (const s of [1, -1]) for (const [y, h, c] of [[0.8, 0.13, 0x123a9c], [0.935, 0.045, 0xf2c21a]]) for (const [a, c1, d] of [[-1.98, -1.83, 0], [-0.93, -0.86, 0], [-0.86, 0.26, 1], [0.26, 0.93, 0], [1.83, 2.05, 0]]) { b.door = s > 0 && d ? hinge : null; sidePatch(a, y, c1 - a, h, mat(c, 0.35), s, 0.004); }
      b.door = null;
      const y = k.roofY(-0.2) + 0.05;
      b.use(M.black).box(0, y + 0.035, -0.1, 1.16, 0.045, 0.24);
      b.use(M.steel).box(0, y + 0.09, -0.1, 0.24, 0.085, 0.2);
      b.use(mat(0xb01018, 0.18, 0, 0, P.SIREN_A)).box(0.36, y + 0.1, -0.1, 0.46, 0.105, 0.21, { taperTop: 0.92 });
      b.use(mat(0x1030b8, 0.18, 0, 0, P.SIREN_B)).box(-0.36, y + 0.1, -0.1, 0.46, 0.105, 0.21, { taperTop: 0.92 });
      // Bull bar, aerial.
      b.use(withPart(M.trim, P.BUMPER_F)); for (const s of [1, -1]) b.tube([[s * 0.3, 0.5, k.z0 - 0.1], [s * 0.3, 0.98, k.z0 - 0.2]], 0.026, 6);
      b.tube([[-0.55, 0.62, k.z0 - 0.12], [-0.5, 0.96, k.z0 - 0.2], [0.5, 0.96, k.z0 - 0.2], [0.55, 0.62, k.z0 - 0.12]], 0.026, 6);
      b.use(M.black).tube([[0.5, 1.8, 1.7], [0.5, 2.55, 1.95]], 0.006, 4);
    },
  },

  sports: {
    L: 4.38, W: 1.92, sill: 0.17, zF: -1.32, zR: 1.27, wheelR: 0.335, archR: 0.38, cladRows: 1, lip: 0.02,
    deck: [[-2.19, 0.5], [-1.9, 0.63], [-1.32, 0.77], [-0.8, 0.8], [0.2, 0.83], [0.95, 0.9], [1.4, 0.93], [2.0, 0.91], [2.19, 0.87]],
    plan: [[-2.19, 0.76], [-1.8, 0.93], [-1.3, 0.985], [-0.6, 0.95], [0.2, 0.95], [1.1, 1], [1.7, 0.98], [2.19, 0.86]],
    section: [[0, 0.95], [0.18, 0.965], [0.45, 0.955], [0.72, 1.0], [1, 0.95]],
    bowF: 0.34, bowR: 0.14, leanF: 0.7, leanR: 0.12, bumperY: 0.4, shoulder: 0.09, crown: 0.02, bonnetBulge: 0.03,
    seatX: 0.38, seatY: 0.32, seatZ: 0.12, rearSeat: false, seatMat: mat(0x7c1512, 0.6),
    cabin: { lines: [[-0.98, -0.1, 'p'], [-0.66, 0.0, 'w'], [0.5, 0.42, 'k'], [0.58, 0.5, 'w'], [1.0, 0.72, 'p'], [1.62, 0.84]], roofY: roof(1.13, 0.06, 0.2), roofHW: 0.54, crown: 0.045, bowF: 0.2, bowR: 0.16, bulge: 0.04 },
    seams: [-0.66, 0.54], handles: [0.34], handleY: 0.7, mirrorZ: -0.5, mirrorY: 0.11,
    detail(k) {
      const { b, face, rect, z1, sidePatch, PART: P } = k;
      face(-1, [[-0.5, 0.24], [0.5, 0.24], [0.62, 0.42], [-0.62, 0.42]], 0.004, GRILLE); slats(k, 0.52, 0.26, 0.4, 3, M.trim, 0.012);
      face(-1, rect(-0.78, 0.165, 0.78, 0.2), 0.07, withPart(M.trim, P.BUMPER_F), 10);
      for (const s of [1, -1]) {
        face(-1, [[s * 0.36, 0.475], [s * 0.67, 0.5], [s * 0.67, 0.585], [s * 0.34, 0.53]], 0.006, headM, 4);
        face(-1, [[s * 0.36, 0.45], [s * 0.67, 0.475], [s * 0.67, 0.492], [s * 0.36, 0.466]], 0.007, s > 0 ? M.indR : M.indL, 4);
        face(-1, [[s * 0.56, 0.26], [s * 0.68, 0.27], [s * 0.68, 0.4], [s * 0.62, 0.39]], 0.005, GRILLE, 2);
        face(1, [[s * 0.1, 0.735], [s * 0.78, 0.735], [s * 0.78, 0.775], [s * 0.1, 0.765]], 0.012, M.tail, 5);
        face(1, [[s * 0.5, 0.69], [s * 0.76, 0.69], [s * 0.76, 0.72], [s * 0.5, 0.72]], 0.01, s > 0 ? M.indR : M.indL, 2);
        for (const x of [0.42, 0.56]) { b.use(M.chrome).ring(s * x, 0.3, z1 + 0.03, 0.045, 0.012, 12); b.use(M.black).lampDisc(s * x, 0.3, z1 + 0.02, 0.045, 0.0, 1, 10); }
        sidePatch(0.62, 0.42, 0.24, 0.3, GRILLE, s, 0.004);
        b.use(M.black).box(s * 0.62, 1.03, 1.86, 0.03, 0.2, 0.12, { rx: 0.2 });
      }
      face(1, rect(-0.7, 0.2, 0.7, 0.42), 0.012, M.trim, 8); for (const x of [-0.3, -0.1, 0.1, 0.3]) b.use(M.trim).box(x, 0.24, z1 - 0.02, 0.015, 0.16, 0.2);
      b.use(M.paint).box(0, 1.13, 1.9, 1.56, 0.025, 0.26, { nx: 6, rx: 0.12 }); for (const s of [1, -1]) b.box(s * 0.78, 1.1, 1.9, 0.02, 0.14, 0.28);
    },
  },

  van: {
    L: 4.5, W: 1.72, sill: 0.32, zF: -1.55, zR: 1.35, wheelR: 0.31, archR: 0.37, cladRows: 1,
    deck: [[-2.25, 0.92], [-2.1, 1.02], [-1.75, 1.12], [-1.4, 1.16], [2.25, 1.16]],
    plan: [[-2.25, 0.88], [-2.0, 0.96], [-1.4, 1], [2.0, 1], [2.25, 0.96]],
    bowF: 0.12, bowR: 0.03, leanF: 0.2, leanR: 0.01, bumperY: 0.6, shoulder: 0.05,
    seatX: 0.4, seatY: 0.76, seatZ: -0.72, rearSeat: false,
    cabin: { lines: [[-1.72, -1.02, 'p'], [-1.42, -0.94, 'w'], [-0.42, -0.42, 'p'], [2.2, 2.14]], roofY: () => 1.82, roofHW: 0.72, crown: 0.05, bowF: 0.12, bowR: 0.02, bulge: 0.04 },
    seams: [-1.42, -0.42, 0.85], handles: [-0.54, -0.28], handleY: 0.98, mirrorZ: -1.34, mirrorMat: M.trim, handleMat: M.trim,
    detail(k) {
      const { b, z1 } = k;
      modernFace(k, { grille: [0.4, 0.66, 0.84], lamp: [0.5, 0.74, 0.7, 0.88], tail: [0.72, 0.82, 0.62, 1.0], bump: 0.46 });
      b.use(M.black).box(0, 0.98, z1 + 0.006, 0.012, 1.1, 0.01); b.use(M.trim).box(0.08, 0.95, z1 + 0.02, 0.05, 0.14, 0.03);
      for (const s of [1, -1]) for (const y of [1.36, 1.5, 1.64]) b.use(M.paint).box(s * (k.HW * 0.95 - 0.05), y, 0.9, 0.05, 0.025, 2.2);
    },
  },

  // Long, low executive car: fast roofline, upright chrome grille, full-width tail lamp.
  sedan2: {
    L: 4.9, W: 1.86, sill: 0.21, zF: -1.6, zR: 1.42, wheelR: 0.35, archR: 0.395, lip: 0.018,
    deck: [[-2.45, 0.74], [-2.2, 0.85], [-1.7, 0.92], [-0.95, 0.985], [0.7, 1.02], [1.7, 1.04], [2.2, 1.02], [2.45, 0.95]],
    plan: [[-2.45, 0.84], [-2.1, 0.94], [-1.4, 0.99], [0, 0.985], [1.3, 1], [2.0, 0.96], [2.45, 0.84]],
    section: [[0, 0.93], [0.2, 0.965], [0.5, 0.98], [0.76, 1], [0.86, 0.985], [1, 0.95]],
    bowF: 0.2, bowR: 0.16, leanF: 0.18, leanR: 0.22, shoulder: 0.075, chromeTrim: true, bonnetBulge: 0.026,
    seatX: 0.4, seatY: 0.5, seatZ: 0.04, rearSeatZ: 1.0, seatMat: mat(0x8d6a48, 0.55),
    cabin: { lines: [[-1.0, -0.2, 'p'], [-0.72, -0.1, 'w'], [0.36, 0.32, 'k'], [0.44, 0.4, 'w'], [1.36, 1.0, 'p'], [2.02, 1.12]], roofY: roof(1.41, 0.07, 0.15), roofHW: 0.61, crown: 0.055, bowF: 0.18, bowR: 0.16, bulge: 0.035 },
    seams: [-0.72, 0.4, 1.32], handles: [0.24, 1.2], handleY: 0.84, mirrorZ: -0.6, handleMat: M.chrome,
    detail(k) {
      const { b, face, rect, z1, PART: P } = k;
      face(-1, [[-0.3, 0.38], [0.3, 0.38], [0.36, 0.74], [-0.36, 0.74]], 0.02, M.chrome); face(-1, [[-0.275, 0.4], [0.275, 0.4], [0.335, 0.72], [-0.335, 0.72]], 0.024, GRILLE);
      for (let i = -5; i <= 5; i++) face(-1, [[i * 0.05 - 0.007, 0.4], [i * 0.05 + 0.007, 0.4], [i * 0.06 + 0.007, 0.72], [i * 0.06 - 0.007, 0.72]], 0.034, M.chrome, 1);
      for (const s of [1, -1]) {
        face(-1, [[s * 0.43, 0.6], [s * 0.77, 0.63], [s * 0.77, 0.75], [s * 0.43, 0.7]], 0.01, M.black, 5);
        for (const x of [0.51, 0.65]) { b.use(M.chrome).ring(s * x, 0.668, k.z0 - 0.018, 0.043, 0.008, 14); b.use(headM).lampDisc(s * x, 0.668, k.z0 - 0.02, 0.04, 0.02, -1, 12); }
        face(-1, [[s * 0.43, 0.705], [s * 0.77, 0.755], [s * 0.77, 0.772], [s * 0.43, 0.72]], 0.016, headM, 4);
        face(-1, [[s * 0.43, 0.585], [s * 0.77, 0.612], [s * 0.77, 0.628], [s * 0.43, 0.6]], 0.016, s > 0 ? M.indR : M.indL, 4);
        face(-1, [[s * 0.44, 0.3], [s * 0.76, 0.33], [s * 0.72, 0.46], [s * 0.48, 0.42]], 0.014, GRILLE, 3);
        face(1, rect(s * 0.42, 0.76, s * 0.8, 0.86), 0.02, M.tail, 4); face(1, rect(s * 0.56, 0.72, s * 0.8, 0.757), 0.02, s > 0 ? M.indR : M.indL, 2); face(1, rect(s * 0.42, 0.72, s * 0.555, 0.757), 0.02, M.rev, 2);
        face(1, rect(s * 0.46, 0.27, s * 0.7, 0.33), 0.06, M.chrome, 2); face(1, rect(s * 0.48, 0.28, s * 0.68, 0.32), 0.066, M.black, 2);
      }
      face(1, rect(-0.42, 0.835, 0.42, 0.858), 0.02, M.tail, 6);
      face(-1, rect(-0.74, 0.25, 0.74, 0.29), 0.05, withPart(M.trim, P.BUMPER_F), 10); face(-1, rect(-0.42, 0.29, 0.42, 0.36), 0.02, withPart(GRILLE, P.BUMPER_F), 6);
      face(1, rect(-0.78, 0.34, 0.78, 0.56), 0.045, withPart(M.paint, P.BUMPER_R), 10); face(1, rect(-0.74, 0.24, 0.74, 0.345), 0.05, withPart(M.trim, P.BUMPER_R), 8);
    },
  },

  // Three square boxes: an eighties saloon that refuses to die.
  sedan3: {
    L: 4.08, W: 1.62, sill: 0.25, zF: -1.28, zR: 1.14, wheelR: 0.28, archR: 0.325, archFlat: 0.96, cladRows: 1, lip: 0.008,
    deck: [[-2.04, 0.83], [-1.9, 0.875], [-1.2, 0.905], [-0.86, 0.92], [0.9, 0.95], [1.3, 0.965], [1.95, 0.955], [2.04, 0.93]],
    plan: [[-2.04, 0.95], [-1.8, 0.985], [-1.0, 1], [1.4, 1], [1.85, 0.985], [2.04, 0.95]],
    section: [[0, 0.955], [0.2, 0.985], [0.5, 1], [0.74, 1], [1, 0.975]],
    bowF: 0.06, bowR: 0.05, leanF: 0.12, leanR: 0.08, shoulder: 0.04, crown: 0.015, bumperY: 0.6,
    seatX: 0.35, seatY: 0.49, seatZ: 0.0, rearSeatZ: 0.84, seatMat: mat(0x3f4650, 0.9),
    cabin: { lines: [[-0.86, -0.4, 'p'], [-0.72, -0.34, 'w'], [0.24, 0.22, 'k'], [0.31, 0.29, 'w'], [1.0, 0.82, 'p'], [1.34, 1.06]], roofY: roof(1.375, 0.012, 0.2), roofHW: 0.59, crown: 0.03, bowF: 0.07, bowR: 0.05, bulge: 0.01 },
    seams: [-0.72, 0.27, 0.98], handles: [0.12, 0.84], handleY: 0.8, beltTrim: 0.56, mirrorZ: -0.62, mirrorMat: M.trim, handleMat: M.trim,
    detail(k) {
      const { b, face, rect, z0, z1, PART: P } = k;
      face(-1, rect(-0.75, 0.56, 0.75, 0.78), 0.008, M.black, 8); slats(k, 0.36, 0.58, 0.76, 5, M.trim, 0.012); b.use(M.chrome).box(0, 0.67, z0 - 0.03, 0.09, 0.05, 0.02);
      for (const s of [1, -1]) {
        face(-1, rect(s * 0.4, 0.58, s * 0.64, 0.76), 0.022, M.chrome, 2); face(-1, rect(s * 0.412, 0.592, s * 0.628, 0.748), 0.03, headM, 3); face(-1, rect(s * 0.65, 0.58, s * 0.74, 0.76), 0.024, s > 0 ? M.indR : M.indL, 2);
        face(1, rect(s * 0.42, 0.62, s * 0.74, 0.86), 0.012, M.black, 3); face(1, rect(s * 0.56, 0.635, s * 0.73, 0.845), 0.024, M.tail, 2); face(1, rect(s * 0.43, 0.745, s * 0.55, 0.845), 0.024, s > 0 ? M.indR : M.indL, 2); face(1, rect(s * 0.43, 0.635, s * 0.55, 0.735), 0.024, M.rev, 2);
        for (const [z, d, pt] of [[z0, -1, P.BUMPER_F], [z1, 1, P.BUMPER_R]]) b.use(withPart(M.trim, pt)).box(s * 0.795, 0.44, z - d * 0.12, 0.04, 0.13, 0.36);
      }
      for (const [z, d, pt] of [[z0 - 0.05, -1, P.BUMPER_F], [z1 + 0.05, 1, P.BUMPER_R]]) { b.use(withPart(M.trim, pt)).box(0, 0.44, z, 1.6, 0.14, 0.1, { nx: 10, ny: 2 }); b.use(withPart(M.chrome, pt)).box(0, 0.475, z + d * 0.052, 1.5, 0.014, 0.008, { nx: 8 }); }
      b.use(M.black).tube([[-0.4, 1.4, 0.7], [-0.4, 2.0, 0.95]], 0.005, 4); b.use(M.steel).tube([[0.45, 0.27, z1 - 0.1], [0.45, 0.27, z1 + 0.05]], 0.022, 7);
    },
  },

  // Front-engined grand tourer: endless bonnet, cabin over the rear axle, tapering fastback.
  sports2: {
    L: 4.66, W: 1.94, sill: 0.18, zF: -1.52, zR: 1.3, wheelR: 0.355, archR: 0.4, cladRows: 1, lip: 0.022,
    deck: [[-2.33, 0.6], [-2.1, 0.73], [-1.5, 0.86], [-0.7, 0.9], [0.4, 0.92], [1.2, 0.97], [1.9, 0.95], [2.33, 0.86]],
    plan: [[-2.33, 0.78], [-2.0, 0.92], [-1.5, 0.985], [-0.5, 0.945], [0.4, 0.95], [1.3, 1], [1.85, 0.96], [2.33, 0.78]],
    section: [[0, 0.93], [0.2, 0.96], [0.48, 0.965], [0.74, 1], [1, 0.94]],
    bowF: 0.32, bowR: 0.24, leanF: 0.22, leanR: 0.3, bumperY: 0.44, shoulder: 0.1, crown: 0.035, bonnetBulge: 0.045,
    seatX: 0.39, seatY: 0.4, seatZ: 0.3, rearSeat: false, seatMat: mat(0xc9b28c, 0.6),
    cabin: { lines: [[-0.62, 0.14, 'p'], [-0.34, 0.24, 'w'], [0.84, 0.72, 'k'], [0.92, 0.8, 'w'], [1.36, 1.0, 'p'], [2.12, 1.1]], roofY: roof(1.255, 0.1, 0.35), roofHW: 0.55, crown: 0.045, bowF: 0.2, bowR: 0.2, bulge: 0.045 },
    seams: [-0.34, 0.88], handles: [0.72], handleY: 0.76, mirrorZ: -0.2, mirrorY: 0.1, handleMat: M.chrome,
    detail(k) {
      const { b, face, rect, z0, z1, sidePatch, PART: P } = k;
      face(-1, [[-0.34, 0.28], [0.34, 0.28], [0.5, 0.52], [-0.5, 0.52]], 0.012, M.chrome); face(-1, [[-0.325, 0.292], [0.325, 0.292], [0.48, 0.508], [-0.48, 0.508]], 0.016, GRILLE); slats(k, 0.4, 0.3, 0.5, 5, M.steel, 0.008);
      face(-1, rect(-0.76, 0.2, 0.76, 0.235), 0.06, withPart(M.trim, P.BUMPER_F), 10);
      for (const s of [1, -1]) {
        b.use(M.black).lampDisc(s * 0.66, 0.575, z0 - 0.006, 0.105, 0.012, -1, 18); b.use(M.chrome).ring(s * 0.66, 0.575, z0 - 0.012, 0.1, 0.009, 18); b.use(headM).lampDisc(s * 0.66, 0.575, z0 - 0.018, 0.078, 0.035, -1, 16);
        face(-1, rect(s * 0.6, 0.4, s * 0.74, 0.43), 0.012, s > 0 ? M.indR : M.indL, 2);
        for (const x of [0.4, 0.6]) { b.use(M.chrome).ring(s * x, 0.74, z1 + 0.006, 0.07, 0.009, 16); b.use(M.tail).lampDisc(s * x, 0.74, z1 + 0.004, 0.064, 0.02, 1, 14); }
        face(1, rect(s * 0.34, 0.61, s * 0.66, 0.64), 0.014, s > 0 ? M.indR : M.indL, 3);
        for (const x of [0.46, 0.58]) { b.use(M.chrome).ring(s * x, 0.3, z1 + 0.02, 0.046, 0.012, 12); b.use(M.black).lampDisc(s * x, 0.3, z1 + 0.012, 0.045, 0, 1, 10); }
        sidePatch(-0.98, 0.5, 0.3, 0.16, GRILLE, s, 0.004); sidePatch(-0.98, 0.57, 0.32, 0.014, M.chrome, s, 0.01); // gill behind the front wheel
      }
      face(1, rect(-0.72, 0.22, 0.72, 0.42), 0.012, M.trim, 8);
      b.use(M.paint).box(0, k.deck(2.2) + 0.03, 2.22, 1.3, 0.022, 0.18, { nx: 6, rx: -0.2 });
    },
  },

  // Open two-seater.
  sports3: {
    L: 3.86, W: 1.74, sill: 0.2, zF: -1.18, zR: 1.15, wheelR: 0.305, archR: 0.35, lip: 0.016, open: true,
    deck: [[-1.93, 0.56], [-1.7, 0.69], [-1.15, 0.8], [-0.6, 0.83], [0.5, 0.84], [1.1, 0.88], [1.6, 0.85], [1.93, 0.75]],
    plan: [[-1.93, 0.72], [-1.6, 0.9], [-1.15, 0.985], [-0.2, 0.95], [0.4, 0.955], [1.15, 1], [1.6, 0.93], [1.93, 0.72]],
    section: [[0, 0.92], [0.22, 0.96], [0.5, 0.99], [0.72, 1], [1, 0.93]],
    bowF: 0.3, bowR: 0.26, leanF: 0.22, leanR: 0.24, bumperY: 0.42, shoulder: 0.11, crown: 0.04, bonnetBulge: 0.02,
    seatX: 0.35, seatY: 0.36, seatZ: 0.36, rearSeat: false, seatMat: mat(0x9a4a22, 0.55),
    cabin: { lines: [[-0.5, -0.12, 'p'], [-0.38, -0.05, 'x'], [0.72, 0.7, 'x'], [0.98, 0.9]], roofY: () => 1.17, roofHW: 0.56, crown: 0.03, bowF: 0.14, bowR: 0, bulge: 0.02 },
    seams: [-0.38, 0.72], handles: [0.56], handleY: 0.7, mirrorZ: -0.3, mirrorY: 0.11, handleMat: M.chrome,
    detail(k) {
      const { b, face, rect, z0, z1, PART: P } = k;
      face(-1, [[-0.34, 0.27], [0.34, 0.27], [0.4, 0.42], [-0.4, 0.42]], 0.01, GRILLE); slats(k, 0.36, 0.28, 0.41, 2, M.chrome, 0.01); face(-1, rect(-0.6, 0.2, 0.6, 0.235), 0.05, withPart(M.trim, P.BUMPER_F), 8);
      for (const s of [1, -1]) {
        face(-1, [[s * 0.4, 0.52], [s * 0.6, 0.53], [s * 0.6, 0.63], [s * 0.42, 0.6]], 0.008, M.black, 3); b.use(headM).lampDisc(s * 0.505, 0.57, z0 - 0.016, 0.044, 0.02, -1, 12); face(-1, [[s * 0.41, 0.605], [s * 0.6, 0.635], [s * 0.6, 0.648], [s * 0.42, 0.617]], 0.012, headM, 3);
        face(-1, rect(s * 0.44, 0.43, s * 0.6, 0.455), 0.01, s > 0 ? M.indR : M.indL, 2);
        b.use(M.chrome).ring(s * 0.46, 0.63, z1 + 0.004, 0.066, 0.008, 14); b.use(M.tail).lampDisc(s * 0.46, 0.63, z1 + 0.002, 0.06, 0.02, 1, 14); b.use(s > 0 ? M.indR : M.indL).lampDisc(s * 0.3, 0.63, z1 + 0.002, 0.036, 0.014, 1, 10);
        b.use(M.chrome).ring(s * 0.4, 0.28, z1 + 0.02, 0.04, 0.012, 12);
        b.use(M.steel).tube([[s * 0.35 - 0.2, 0.82, 0.86], [s * 0.35 - 0.18, 1.06, 0.88], [s * 0.35 - 0.09, 1.15, 0.89], [s * 0.35 + 0.09, 1.15, 0.89], [s * 0.35 + 0.18, 1.06, 0.88], [s * 0.35 + 0.2, 0.82, 0.86]], 0.02, 7); // roll hoops
      }
      face(1, rect(-0.6, 0.24, 0.6, 0.38), 0.01, M.trim, 6);
      const ch = k.cabHW(0.9); b.use(mat(0x14110f, 0.85)).loft([{ x: 0, y: 0.86, z: 0.92, w: ch * 0.94, h: 0.03, e: 3 }, { x: 0, y: 0.89, z: 1.04, w: ch * 0.96, h: 0.06, e: 3 }, { x: 0, y: 0.88, z: 1.24, w: ch * 0.9, h: 0.05, e: 3 }, { x: 0, y: 0.87, z: 1.34, w: ch * 0.8, h: 0.02, e: 3 }], { seg: 16 }); // folded hood
    },
  },
};

function spoiler(k, z, y, w) { k.b.use(M.paint).box(0, y + 0.03, z + 0.06, w, 0.03, 0.22, { nx: 6, rx: 0.15 }); k.b.use(M.tail).box(0, y + 0.01, z + 0.16, 0.24, 0.018, 0.02); }

// Lamps, grille, bumpers and exhaust shared by the modern shapes.
function modernFace(k, o) {
  const { b, face, rect, z0, z1, HW, PART: P } = k;
  const [gx, gy0, gy1] = o.grille, [lx0, lx1, ly0, ly1] = o.lamp, [tx0, tx1, ty0, ty1] = o.tail;
  if (o.chromeG) face(-1, rect(-gx - 0.015, gy0 - 0.015, gx + 0.015, gy1 + 0.015), 0.012, M.chrome);
  face(-1, rect(-gx, gy0, gx, gy1), 0.017, GRILLE); slats(k, gx * 0.97, gy0, gy1, o.bars || 3, o.chromeG ? M.chrome : M.trim, 0.013);
  b.use(M.chrome).lampDisc(0, (gy0 + gy1) / 2, z0 - 0.034, 0.045, 0.008, -1, 12);
  for (const s of [1, -1]) {
    const hl = [[s * lx0, ly0 + 0.02], [s * lx1, ly0 + 0.03], [s * lx1, ly1 + 0.03], [s * lx0, ly1 - 0.02]];
    face(-1, hl.map(([x, y]) => [x + (Math.abs(x) === lx0 ? -s : s) * 0.012, y + (y > (ly0 + ly1) / 2 ? 0.012 : -0.012)]), 0.008, M.black, 5);
    face(-1, hl, 0.018, headM, 5);
    b.use(M.chrome).lampDisc(s * lerp(lx0, lx1, 0.42), (ly0 + ly1) / 2 + 0.01, z0 - 0.02, Math.min(0.05, (ly1 - ly0) * 0.36), 0.012, -1, 12);
    face(-1, [[s * lx0, ly0 - 0.005], [s * lx1, ly0 + 0.005], [s * lx1, ly0 + 0.028], [s * lx0, ly0 + 0.018]], 0.02, s > 0 ? M.indR : M.indL, 4);
    const ym = lerp(ty0, ty1, 0.32), yi = lerp(ty0, ty1, 0.16);
    face(1, rect(s * tx0, ym, s * tx1, ty1), 0.022, M.tail, 3); face(1, rect(s * tx0, yi, s * tx1, ym), 0.02, s > 0 ? M.indR : M.indL, 3); face(1, rect(s * tx0, ty0, s * tx1, yi), 0.02, M.rev, 3);
  }
  // Bumpers: separate skins that can be torn off.
  const hwF = HW * 0.86, y = o.bump;
  face(-1, rect(-hwF, y - 0.13, hwF, y + 0.05), 0.05, withPart(M.paint, P.BUMPER_F), 10);
  face(-1, rect(-hwF * 0.72, y - 0.1, hwF * 0.72, y - 0.005), 0.056, withPart(GRILLE, P.BUMPER_F), 8);
  for (const s of [1, -1]) { b.use(withPart(M.head, P.HEAD)).lampDisc(s * hwF * 0.84, y - 0.05, z0 - 0.055, 0.035, 0.01, -1, 10); }
  face(1, rect(-hwF, y - 0.13, hwF, y + 0.07), 0.05, withPart(M.paint, P.BUMPER_R), 10);
  face(1, rect(-hwF * 0.8, y - 0.14, hwF * 0.8, y - 0.03), 0.056, withPart(M.trim, P.BUMPER_R), 8);
  for (const s of [1, -1]) face(1, rect(s * hwF * 0.86 - 0.06, y + 0.0, s * hwF * 0.86 + 0.06, y + 0.025), 0.056, M.tail, 1);
  if (o.skid) { face(-1, rect(-0.45, y - 0.19, 0.45, y - 0.11), 0.06, withPart(M.steel, P.BUMPER_F), 6); face(1, rect(-0.45, y - 0.19, 0.45, y - 0.12), 0.06, withPart(M.steel, P.BUMPER_R), 6); }
  b.use(M.steel).tube([[-0.45, y - 0.16, z1 - 0.12], [-0.45, y - 0.16, z1 + 0.03]], 0.028, 8);
}

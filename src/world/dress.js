// What fills Bombay's open ground: a parked two-wheeler here and there, handcarts, newspaper kiosks,
// feeder pillars, police barricades, tree surrounds people sit on, lorries, goods under tarpaulin.
// The last pass walks every open yard and forecourt and leaves no bare paving wider than a street.
import { PG } from './pg.js';
import { RECT, CELL, NX, NZ } from './field.js';

function scooter(g, x, col, seat = '#1c1a1a', bike = false) { // nose to −Z
  const T = '#17181a', r = bike ? 0.29 : 0.25, t = (a, b, p, q = p, n = 6) => g.tube([x + a[0], a[1], a[2]], [x + b[0], b[1], b[2]], p, q, n);
  for (const z of [-0.62, 0.60]) for (const s of [-1, 1]) { g.mat(T, 0.85); if (s > 0) t([-0.045, r, z], [0.045, r, z], r, r, 11); s > 0 ? t([0.045, r, z], [0.055, r, z], r, r * 0.58, 11) : t([-0.055, r, z], [-0.045, r, z], r * 0.58, r, 11); g.mat('#a4a8aa', 0.4, 0.6); s > 0 ? t([0.052, r, z], [0.062, r, z], r * 0.6, 0.001, 8) : t([-0.062, r, z], [-0.052, r, z], 0.001, r * 0.6, 8); }
  if (bike) {
    g.mat(col, 0.35, 0.1); t([0, 0.76, -0.36], [0, 0.8, -0.16], 0.09, 0.14, 8); t([0, 0.8, -0.16], [0, 0.74, 0.14], 0.14, 0.08, 8); g.box(x - 0.1, 0.52, 0.12, x + 0.1, 0.7, 0.42); g.mat(seat, 0.8).box(x - 0.12, 0.72, 0.1, x + 0.12, 0.81, 0.78); g.mat(col, 0.4); t([0, 0.62, 0.42], [0, 0.72, 0.92], 0.07, 0.04); t([0, 0.58, -0.86], [0, 0.62, -0.5], 0.05, 0.07);
    g.mat('#5c6062', 0.4, 0.8).box(x - 0.12, 0.26, -0.18, x + 0.12, 0.56, 0.16); t([0.15, 0.27, -0.1], [0.17, 0.33, 0.86], 0.03, 0.045); t([0, 0.3, 0.6], [0, 0.66, 0.3], 0.03);
  } else {
    g.mat(col, 0.3, 0.05); t([0, 0.5, 0.04], [0, 0.55, 0.3], 0.1, 0.2, 9); t([0, 0.55, 0.3], [0, 0.56, 0.62], 0.2, 0.19, 9); t([0, 0.56, 0.62], [0, 0.6, 0.9], 0.19, 0.06, 9); g.box(x - 0.17, 0.27, -0.4, x + 0.17, 0.33, 0.2); t([0, 0.47, -0.82], [0, 0.55, -0.62], 0.05, 0.1, 7); t([0, 0.55, -0.62], [0, 0.46, -0.4], 0.1, 0.08, 7);
    const P = [[0.17, 0.3, -0.36], [0.21, 0.56, -0.42], [0.13, 0.9, -0.34]], m = (p) => [x - p[0], p[1], p[2]], w = (p) => [x + p[0], p[1], p[2]], c = (i, d) => [x, P[i][1], P[i][2] - d]; for (let i = 0; i < 2; i++) for (const [a, b, d, e] of [[w(P[i]), c(i, 0.09), c(i + 1, 0.09), w(P[i + 1])], [c(i, 0.09), m(P[i]), m(P[i + 1]), c(i + 1, 0.09)]]) g.quad(a, b, d, e).quad(b, a, e, d);
    t([0, 0.88, -0.38], [0, 1.03, -0.33], 0.08, 0.1, 8); g.mat(seat, 0.8).box(x - 0.13, 0.73, 0.06, x + 0.13, 0.8, 0.46).box(x - 0.11, 0.76, 0.46, x + 0.11, 0.84, 0.84);
  }
  g.mat('#6d7274', 0.4, 0.7); for (const s of bike ? [-0.07, 0.07] : [0.06]) t([s, r, -0.62], [s * 0.6, 0.92, -0.37], 0.022); t([-0.33, 1.02, -0.26], [0, 1.04, -0.33], 0.016, 0.016, 5); t([0, 1.04, -0.33], [0.33, 1.02, -0.26], 0.016, 0.016, 5); for (const s of [-1, 1]) t([s * 0.2, 1.03, -0.3], [s * 0.3, 1.2, -0.33], 0.008, 0.008, 3), g.box(x + s * 0.3 - 0.05, 1.17, -0.345, x + s * 0.3 + 0.05, 1.25, -0.33);
  g.mat('#f0eee4', 0.15); t([0, 0.96, -0.47], [0, 0.96, -0.38], 0.065, 0.085, 9); t([0, 0.96, -0.475], [0, 0.96, -0.47], 0.001, 0.065, 9); g.mat('#a31d14', 0.3).box(x - 0.07, 0.62, 0.89, x + 0.07, 0.69, 0.94); g.mat('#e6e3d6', 0.6).box(x - 0.1, 0.44, 0.9, x + 0.1, 0.54, 0.915);
}

// A roadster bicycle, nose to −Z, its bottom bracket over the origin. Shared with the people riding
// them (ai/cyclists.js), who turn the crank themselves.
export function bicycle(g) {
  const two = (a, b, c, d) => g.quad(a, b, c, d).quad(b, a, d, c), R = 0.34;
  for (const z of [-0.6, 0.5]) {
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.2832, b = ((i + 1) / 14) * 6.2832, p = (x, r, t) => [x, R + Math.cos(t) * r, z + Math.sin(t) * r]; g.mat('#1a1a1b', 0.85); for (const s of [-1, 1]) two(p(s * 0.018, R, a), p(s * 0.018, R, b), p(s * 0.014, R - 0.045, b), p(s * 0.014, R - 0.045, a)); two(p(-0.018, R, a), p(-0.018, R, b), p(0.018, R, b), p(0.018, R, a)); }
    g.mat('#a4a8aa', 0.4, 0.6); for (let i = 0; i < 6; i++) { const t = (i / 6) * 3.1416, c = Math.cos(t) * 0.3, s = Math.sin(t) * 0.3, w = 0.005; two([0, R - c, z - s - w], [0, R - c, z - s + w], [0, R + c, z + s + w], [0, R + c, z + s - w]); } g.tube([-0.045, R, z], [0.045, R, z], 0.025, 0.025, 5);
  }
  const t = (a, b, r = 0.016) => g.tube(a, b, r, r, 5); g.mat('#c9ccce', 0.4, 0.15);
  t([0, 0.3, 0], [0, 0.86, 0.19]); t([0, 0.82, 0.17], [0, 0.86, -0.38]); t([0, 0.3, 0], [0, 0.74, -0.41], 0.018); t([0, 0.68, -0.43], [0, 0.96, -0.35], 0.02);
  for (const s of [-0.05, 0.05]) { t([s, 0.34, 0.5], [s * 0.6, 0.3, 0], 0.01); t([s, 0.34, 0.5], [s * 0.5, 0.8, 0.17], 0.01); t([s, 0.34, -0.6], [s * 0.6, 0.7, -0.43], 0.012); }
  g.mat('#b4b8ba', 0.3, 0.7); t([0, 0.94, -0.35], [0, 1.03, -0.34]); t([-0.13, 1.03, -0.36], [0.13, 1.03, -0.36], 0.012); for (const s of [-1, 1]) { t([s * 0.13, 1.03, -0.36], [s * 0.25, 1.0, -0.24], 0.012); g.mat('#1c1b1a', 0.9); t([s * 0.25, 1.0, -0.25], [s * 0.26, 0.99, -0.13], 0.018); g.mat('#b4b8ba', 0.3, 0.7); }
  g.mat('#3a2418', 0.7).box(-0.09, 0.88, 0.14, 0.09, 0.94, 0.34).box(-0.03, 0.88, 0.02, 0.03, 0.93, 0.14); g.mat('#8c9092', 0.5, 0.5).box(-0.07, 0.72, 0.3, 0.07, 0.735, 0.72); for (const s of [-0.07, 0.07]) t([s, 0.34, 0.5], [s, 0.72, 0.62], 0.007);
  g.mat('#5c6062', 0.6, 0.4).box(0.055, 0.25, -0.1, 0.07, 0.37, 0.5); g.mat('#a31d14', 0.3).box(-0.03, 0.62, 0.84, 0.03, 0.67, 0.86); return g;
}
export function crank(g, y) { // chainwheel, arms and pedals about (0, y, 0), one arm straight up
  g.mat('#8f9496', 0.4, 0.7).tube([0.045, y, 0], [0.055, y, 0], 0.09, 0.09, 9).tube([0.056, y, 0], [0.057, y, 0], 0.09, 0.001, 9).box(0.065, y, -0.012, 0.08, y + 0.165, 0.012).box(-0.08, y - 0.165, -0.012, -0.065, y, 0.012); g.mat('#1c1b1a', 0.9).box(0.07, y + 0.15, -0.045, 0.17, y + 0.178, 0.045).box(-0.17, y - 0.178, -0.045, -0.07, y - 0.15, 0.045); return g;
}

export const DRESS = {
  scoot() { const g = new PG(); scooter(g, 0, '#dedad2'); return g.build(); },
  moto() { const g = new PG(); scooter(g, 0, '#d2cec6', '#2a1e18', true); return g.build(); },
  cycle() { return crank(bicycle(new PG()), 0.3).build(); },
  erick() { // e-rickshaw: a narrow tin body on three small wheels, flat canopy, two benches face to face
    const g = new PG(), W = '#e6e8e0', C = '#1d8f5c'; for (const [x, z] of [[0, -1.12], [-0.44, 0.82], [0.44, 0.82]]) { g.mat('#17181a', 0.9).tube([x - 0.05, 0.23, z], [x + 0.05, 0.23, z], 0.23, 0.23, 10).tube([x + 0.05, 0.23, z], [x + 0.056, 0.23, z], 0.23, 0.11, 10).tube([x - 0.056, 0.23, z], [x - 0.05, 0.23, z], 0.11, 0.23, 10); g.mat('#a8acae', 0.4, 0.6).tube([x + 0.056, 0.23, z], [x + 0.066, 0.23, z], 0.12, 0.001, 7).tube([x - 0.066, 0.23, z], [x - 0.056, 0.23, z], 0.001, 0.12, 7); }
    g.mat('#3a3d40', 0.7, 0.3).box(-0.48, 0.34, -0.95, 0.48, 0.42, 1.32); g.mat(C, 0.4, 0.1).box(-0.34, 0.42, -1.3, 0.34, 0.98, -1.12).box(-0.46, 0.42, -1.12, 0.46, 0.62, -1.02).box(-0.1, 0.3, -1.36, 0.1, 0.5, -1.0).box(-0.5, 0.42, 1.24, 0.5, 1.0, 1.32); for (const s of [-1, 1]) g.box(s * 0.49 - 0.015, 0.42, -0.1, s * 0.49 + 0.015, 0.82, 0.3).box(s * 0.49 - 0.015, 0.42, 0.78, s * 0.49 + 0.015, 0.95, 1.3);
    g.mat(W, 0.5).box(-0.35, 0.72, -1.315, 0.35, 0.8, -1.3).box(-0.55, 1.74, -1.28, 0.55, 1.8, 1.4); g.mat(C, 0.5).box(-0.56, 1.66, -1.3, 0.56, 1.75, -1.26).box(-0.56, 1.66, 1.38, 0.56, 1.75, 1.42); for (const s of [-1, 1]) g.box(s * 0.55 - 0.012, 1.67, -1.28, s * 0.55 + 0.012, 1.75, 1.4);
    g.mat('#c4c8ca', 0.35, 0.7); for (const s of [-0.47, 0.47]) { g.tube([s, 0.5, 1.28], [s, 1.74, 1.28], 0.018, 0.018, 5).tube([s, 0.42, 0.02], [s, 1.74, 0.02], 0.018, 0.018, 5).tube([s * 0.75, 0.95, -1.2], [s, 1.74, -1.1], 0.018, 0.018, 5); } g.tube([0, 0.9, -1.1], [0, 1.06, -0.95], 0.02, 0.02, 5).tube([-0.3, 1.06, -0.93], [0.3, 1.06, -0.93], 0.014, 0.014, 5);
    g.mat('#6f1f24', 0.75).box(-0.3, 0.62, -0.72, 0.3, 0.74, -0.36).box(-0.45, 0.66, 0.0, 0.45, 0.76, 0.34).box(-0.45, 0.66, 0.86, 0.45, 0.76, 1.22).box(-0.45, 0.8, 1.16, 0.45, 1.18, 1.24).box(-0.45, 0.8, -0.04, 0.45, 1.12, 0.02); g.mat('#4a4d50', 0.7, 0.2).box(-0.28, 0.42, -0.7, 0.28, 0.62, -0.38).box(-0.42, 0.42, 0.04, 0.42, 0.66, 0.3).box(-0.42, 0.42, 0.9, 0.42, 0.66, 1.2);
    g.mat('#dfe8ea', 0.1, 0.1).quad([0.33, 0.98, -1.22], [-0.33, 0.98, -1.22], [-0.42, 1.66, -1.14], [0.42, 1.66, -1.14]).quad([-0.33, 0.98, -1.2], [0.33, 0.98, -1.2], [0.42, 1.66, -1.12], [-0.42, 1.66, -1.12]); g.mat('#f2efdc', 0.15).tube([0, 0.66, -1.35], [0, 0.66, -1.3], 0.075, 0.09, 8).tube([0, 0.66, -1.351], [0, 0.66, -1.35], 0.001, 0.075, 8); g.mat('#a31d14', 0.3).box(-0.45, 0.6, 1.32, -0.33, 0.7, 1.34).box(0.33, 0.6, 1.32, 0.45, 0.7, 1.34); g.mat('#e8c02c', 0.6).box(-0.2, 0.5, 1.32, 0.2, 0.6, 1.33); return g.build();
  },
  handcart() { // haath-gaadi: long plank bed on two tall wheels, half loaded with sacks
    const g = new PG(); g.mat('#6b4a2c', 0.9); for (let i = 0; i < 5; i++) g.box(-0.56 + i * 0.23, 0.72, -1.5, -0.36 + i * 0.23, 0.77, 1.3); g.mat('#54381f', 0.9).box(-0.6, 0.62, -2.3, -0.52, 0.72, 1.3).box(0.52, 0.62, -2.3, 0.6, 0.72, 1.3).box(-0.6, 0.62, -2.3, 0.6, 0.7, -2.22).box(-0.6, 0.64, 0.9, 0.6, 0.72, 1.0);
    for (const x of [-0.7, 0.7]) { g.mat('#2a2522', 0.9).tube([x - 0.04, 0.55, 0], [x + 0.04, 0.55, 0], 0.55, 0.55, 14); g.mat('#8a5a30', 0.85).tube([x - 0.05, 0.55, 0], [x + 0.05, 0.55, 0], 0.46, 0.46, 12); g.mat('#4a3a2c', 0.8).tube([x - 0.07, 0.55, 0], [x + 0.07, 0.55, 0], 0.1, 0.1, 8); } g.box(0.3, 0, -1.9, 0.36, 0.64, -1.84);
    for (const [x, y, z, r] of [[-0.25, 0.92, -0.6, 0.19], [0.24, 0.92, -0.55, 0.2], [-0.24, 0.92, 0.35, 0.2], [0.25, 0.92, 0.4, 0.19], [0, 1.26, -0.1, 0.19]]) g.mat(r > 0.195 ? '#b79c6c' : '#a78a5a', 0.95).tube([x, y, z - 0.42], [x, y, z], r * 0.72, r, 8).tube([x, y, z], [x, y, z + 0.42], r, r * 0.72, 8); return g.build();
  },
  kiosk() { // newspaper, paan and recharge stall in painted sheet steel
    const g = new PG(); g.mat('#235a86', 0.55, 0.2).box(-1.15, 0, -0.35, 1.15, 0.95, 0.85).box(-1.15, 0.95, 0.75, 1.15, 2.35, 0.85).box(-1.15, 0.95, -0.35, -1.05, 2.35, 0.75).box(1.05, 0.95, -0.35, 1.15, 2.35, 0.75); g.mat('#d8d2c0', 0.7).box(-1.45, 2.35, -1.0, 1.45, 2.45, 0.95); g.mat('#c4301f', 0.6).box(-1.45, 2.2, -1.02, 1.45, 2.46, -0.97); g.mat('#b9b5aa', 0.35, 0.7).box(-1.2, 0.95, -0.55, 1.2, 1.0, 0.1);
    const C = ['#d8d2c4', '#c0342a', '#e0b23a', '#2c6a8a', '#3a7a4a', '#e8e0d0', '#b04a7a']; for (let i = 0; i < 9; i++) g.mat(C[(i * 3) % 7], 0.8).box(-1.08 + i * 0.245, 1.0, -0.5, -0.88 + i * 0.245, 1.03 + (i % 4) * 0.025, -0.2); for (let j = 0; j < 2; j++) for (let i = 0; i < 9; i++) g.mat(C[(i * 5 + j * 2) % 7], 0.7).box(-1.02 + i * 0.23, 1.32 + j * 0.42, 0.68, -0.83 + i * 0.23, 1.62 + j * 0.42, 0.74);
    for (let i = 0; i < 7; i++) g.mat(C[(i * 2 + 1) % 7], 0.6).box(-1.0 + i * 0.3, 1.82, -0.36, -0.88 + i * 0.3, 2.3, -0.33); for (let i = 0; i < 5; i++) g.mat(C[(i * 3 + 1) % 7], 0.75).box(-1.05 + i * 0.44, 0.25, -0.39, -0.7 + i * 0.44, 0.82, -0.35); g.mat('#fff0c8', 0.4, 0, 0.6, 1).box(-0.5, 2.28, 0.1, 0.5, 2.33, 0.16); return g.build();
  },
  katta() { // whitewashed ring seat round a tree, red band
    const g = new PG(), N = 10; for (let i = 0; i < N; i++) { const a = (i / N) * 6.2832, b = ((i + 1) / N) * 6.2832, p = (r, y, t) => [Math.sin(t) * r, y, Math.cos(t) * r]; g.mat('#c9beaa', 0.9).quad(p(1.5, 0, a), p(1.5, 0, b), p(1.5, 0.34, b), p(1.5, 0.34, a)); g.mat('#9c3526', 0.85).quad(p(1.56, 0.34, a), p(1.56, 0.34, b), p(1.56, 0.48, b), p(1.56, 0.48, a)); g.mat('#b8ae9a', 0.8).quad(p(1.56, 0.48, a), p(1.56, 0.48, b), p(1.0, 0.48, b), p(1.0, 0.48, a)); g.mat('#4a3727', 1).quad(p(1.0, 0.42, a), p(1.0, 0.42, b), [0, 0.46, 0], [0, 0.46, 0]); } return g.build();
  },
  feeder() { // electricity feeder pillars and a junction box on a plinth
    const g = new PG(); g.mat('#8f897c', 0.95).box(-1.0, 0, -0.35, 1.0, 0.22, 0.35); g.mat('#6f8078', 0.55, 0.3).box(-0.9, 0.22, -0.28, 0.25, 1.62, 0.28); g.mat('#7c8d85', 0.5, 0.3).box(-0.95, 1.62, -0.33, 0.3, 1.7, 0.33); g.mat('#4c5a54', 0.6, 0.3).box(-0.34, 0.26, -0.29, -0.31, 1.58, -0.28); for (let i = 0; i < 5; i++) g.box(-0.8, 1.2 + i * 0.07, -0.3, -0.42, 1.23 + i * 0.07, -0.28).box(-0.22, 1.2 + i * 0.07, -0.3, 0.16, 1.23 + i * 0.07, -0.28); g.mat('#e0b21c', 0.6).box(-0.72, 0.78, -0.3, -0.5, 1.02, -0.28); g.mat('#a31d14', 0.6).box(-0.12, 0.8, -0.3, 0.1, 0.92, -0.28);
    g.mat('#a8a496', 0.6, 0.2).box(0.42, 0.22, -0.2, 0.88, 1.15, 0.2); for (const [x, y, c] of [[0.45, 0.4, '#e6dcc0'], [0.62, 0.62, '#d88a2c'], [0.5, 0.8, '#c9d8dc']]) g.mat(c, 0.8).box(x, y, -0.205, x + 0.2, y + 0.24, -0.2); return g.build();
  },
  barricade() { // yellow police barricades, two abreast
    const g = new PG(); for (const [o, z] of [[-1.05, 0.08], [1.05, -0.1]]) { g.mat('#d8ab1a', 0.5, 0.2); for (const x of [-0.95, 0.95]) g.tube([o + x, 0, z], [o + x, 1.22, z], 0.03, 0.03, 5).tube([o + x, 0.05, z - 0.36], [o + x, 0.05, z + 0.36], 0.025, 0.025, 5); g.box(o - 0.95, 1.18, z - 0.025, o + 0.95, 1.23, z + 0.025).box(o - 0.95, 0.28, z - 0.02, o + 0.95, 0.32, z + 0.02); g.mat('#d8ab1a', 0.55, 0.1).box(o - 0.92, 0.66, z - 0.02, o + 0.92, 1.12, z + 0.02); g.mat('#a31d14', 0.6); for (let i = 0; i < 5; i++) g.box(o - 0.86 + i * 0.37, 0.68, z - 0.026, o - 0.66 + i * 0.37, 0.76, z + 0.026); g.mat('#16325c', 0.6).box(o - 0.6, 0.84, z - 0.027, o + 0.6, 1.04, z + 0.027); g.mat('#8a8f92', 0.5, 0.5); for (let i = 0; i < 7; i++) g.box(o - 0.8 + i * 0.26, 0.32, z - 0.01, o - 0.78 + i * 0.26, 0.66, z + 0.01); } return g.build();
  },
  cargo() { // crates, drums, sacks and a roped tarpaulin
    const g = new PG(); g.mat('#8a6a42', 0.9).box(-1.3, 0, -1.0, 0.1, 0.12, 0.3).box(-1.2, 0.12, -0.92, -0.5, 0.78, -0.25).box(-0.44, 0.12, -0.9, 0.05, 0.66, -0.3); g.mat('#a07e50', 0.9).box(-1.05, 0.78, -0.85, -0.35, 1.3, -0.3); g.mat('#6a4c2a', 0.9); for (const y of [0.3, 0.55]) g.box(-1.21, y, -0.93, -0.49, y + 0.05, -0.92);
    for (const [x, z, c] of [[0.55, -0.72, '#2c4a6a'], [1.08, -0.6, '#4a5a5c'], [0.8, -0.18, '#8a3a26'], [1.3, -0.1, '#4a4d50']]) { g.mat(c, 0.55, 0.3).tube([x, 0, z], [x, 0.88, z], 0.27, 0.27, 10).tube([x, 0.88, z], [x, 0.881, z], 0.27, 0.001, 10); g.mat('#2a2c2e', 0.6, 0.4).tube([x, 0.42, z], [x, 0.46, z], 0.28, 0.28, 10); }
    for (const [x, y, z] of [[-0.9, 0.18, 0.75], [-0.3, 0.18, 0.8], [0.3, 0.18, 0.72], [-0.6, 0.48, 0.76], [0.02, 0.48, 0.78]]) g.mat(y > 0.3 ? '#b89c6a' : '#c8b088', 0.95).tube([x - 0.33, y, z], [x, y, z], 0.13, 0.2, 7).tube([x, y, z], [x + 0.33, y, z], 0.2, 0.13, 7);
    g.mat('#33607e', 0.75).quad([1.35, 0, 0.2], [0.55, 0.62, 0.3], [0.55, 0.62, 1.0], [1.35, 0, 1.15]).quad([1.35, 0, 1.15], [0.55, 0.62, 1.0], [0.55, 0.62, 0.3], [1.35, 0, 0.2]).box(0.5, 0, 0.3, 0.9, 0.6, 1.0); return g.build();
  },
  lorry() { // Bharat-style carrier: painted cab, crown board, timber body
    const g = new PG(); g.mat('#17181a', 0.9); for (const x of [-0.98, 0.98]) for (const z of [-2.35, 1.4, 2.3]) g.tube([x - 0.16, 0.48, z], [x + 0.16, 0.48, z], 0.48, 0.48, 11); g.mat('#9a9c96', 0.6, 0.4); for (const x of [-1.15, 1.15]) for (const z of [-2.35, 1.4, 2.3]) g.tube([x - 0.01, 0.48, z], [x + 0.01, 0.48, z], 0.2, 0.2, 8); g.mat('#2a2c2e', 0.8).box(-0.6, 0.55, -3.1, 0.6, 0.85, 3.3);
    g.mat('#d8661a', 0.45).box(-1.15, 0.7, -3.35, 1.15, 1.62, -1.75).box(-1.15, 2.35, -3.25, 1.15, 2.62, -1.75).box(-1.15, 1.62, -1.85, 1.15, 2.35, -1.75); for (const x of [-1.1, 1.1]) for (const z of [-3.2, -1.9]) g.box(x - 0.05, 1.62, z - 0.06, x + 0.05, 2.36, z + 0.06); g.mat('#1b2328', 0.1, 0.2).box(-1.06, 1.62, -3.2, 1.06, 2.35, -1.9); g.mat('#e8c02c', 0.5).box(-1.1, 2.62, -3.3, 1.1, 3.0, -3.1); g.mat('#1f6a46', 0.5).box(-0.9, 2.69, -3.32, 0.9, 2.93, -3.29); g.mat('#c9ccc8', 0.3, 0.7).box(-0.75, 0.95, -3.4, 0.75, 1.45, -3.34); g.mat('#17181a', 0.7).box(-1.2, 0.5, -3.5, 1.2, 0.75, -3.3); g.mat('#f0ecd8', 0.2).box(-1.05, 1.0, -3.4, -0.82, 1.22, -3.34).box(0.82, 1.0, -3.4, 1.05, 1.22, -3.34);
    g.mat('#7a4a26', 0.85).box(-1.22, 0.95, -1.6, 1.22, 1.08, 3.4); for (const s of [-1, 1]) { g.mat('#a8622c', 0.8).box(s * 1.2 - 0.03, 1.08, -1.6, s * 1.2 + 0.03, 2.2, 3.4); g.mat('#23608a', 0.6).box(s * 1.24 - 0.012, 1.3, -1.5, s * 1.24 + 0.012, 1.55, 3.3); g.mat('#e8c02c', 0.6).box(s * 1.24 - 0.012, 1.85, -1.5, s * 1.24 + 0.012, 1.95, 3.3); g.mat('#4a3018', 0.85); for (let i = 0; i < 5; i++) g.box(s * 1.25 - 0.04, 1.0, -1.6 + i * 1.22, s * 1.25 + 0.04, 2.26, -1.5 + i * 1.22); } g.mat('#a8622c', 0.8).box(-1.2, 1.08, -1.63, 1.2, 2.5, -1.57).box(-1.2, 1.08, 3.37, 1.2, 2.2, 3.43); g.mat('#e8c02c', 0.6).box(-0.9, 1.4, 3.43, 0.9, 1.7, 3.45); g.mat('#a31d14', 0.4).box(-1.15, 0.8, 3.42, -0.9, 0.95, 3.46).box(0.9, 0.8, 3.42, 1.15, 0.95, 3.46);
    g.mat('#6e6a5a', 0.95).box(-1.12, 1.08, -1.5, 1.12, 2.05, 3.2); g.mat('#5a6a4a', 0.9).quad([1.16, 2.1, -1.5], [0, 2.75, -1.4], [0, 2.75, 3.1], [1.16, 2.1, 3.2]).quad([0, 2.75, -1.4], [-1.16, 2.1, -1.5], [-1.16, 2.1, 3.2], [0, 2.75, 3.1]).quad([-1.16, 2.1, 3.2], [1.16, 2.1, 3.2], [0, 2.75, 3.1], [0, 2.75, 3.1]).quad([1.16, 2.1, -1.5], [-1.16, 2.1, -1.5], [0, 2.75, -1.4], [0, 2.75, -1.4]); return g.build();
  },
  railing() { // steel pedestrian barrier, 3 m
    const g = new PG(); g.mat('#c9a227', 0.55, 0.3); for (const x of [-1.5, 1.5]) g.box(x - 0.04, 0, -0.04, x + 0.04, 1.08, 0.04); g.mat('#3a3d40', 0.5, 0.5).box(-1.5, 0.98, -0.025, 1.5, 1.03, 0.025).box(-1.5, 0.18, -0.025, 1.5, 0.23, 0.025); for (let i = 1; i < 12; i++) g.box(-1.5 + i * 0.25 - 0.01, 0.2, -0.01, -1.5 + i * 0.25 + 0.01, 1.0, 0.01); return g.build();
  },
  garden() { // Horniman Circle: an iron panel, 2.9 m, along x
    const g = new PG(); g.mat('#2b332c', 0.5, 0.4); for (const y of [0.25, 1.35]) g.box(-1.45, y, -0.03, 1.45, y + 0.07, 0.03); for (let i = 0; i < 12; i++) { const u = -1.32 + i * 0.24; g.box(u - 0.025, 0, -0.025, u + 0.025, 1.65, 0.025); } return g.build();
  },
  paling(far = false) { // round the maidans: a knee wall, iron bars, a stone pier at one end; 4 m along z
    const g = new PG(); g.mat('#a09682', 0.95).box(-0.16, 0, -2, 0.16, 0.5, 2); g.mat('#2f4a3a', 0.5, 0.4).box(-0.025, 1.45, -2, 0.025, 1.51, 2); if (!far) g.box(-0.02, 0.62, -2, 0.02, 0.66, 2);
    for (let u = -1.86, d = far ? 0.72 : 0.27; u < 2; u += d) g.box(-0.016, 0.5, u - 0.016, 0.016, 1.62, u + 0.016); g.mat('#b3a88f', 0.95).box(-0.24, 0, -2.2, 0.24, 1.75, -1.8); return g.build();
  },
  span() { // cables and festival bunting across a street; unit half-width on x, hung at y = 0
    const g = new PG(), sag = (t, d) => -d * (1 - t * t), C = ['#c4301f', '#e0a21c', '#2f7a4a', '#e8e0cc', '#24507c', '#b84a7a']; g.mat('#1c1c1e', 0.8);
    for (const [z, d, y] of [[0.25, 0.7, 0.5], [0.4, 0.95, 0.62], [0.32, 0.55, 0.9], [0, 0.8, 0]]) for (let i = 0; i < 8; i++) { const a = -1 + i / 4, b = a + 0.25, p = [a, y + sag(a, d), z], q = [b, y + sag(b, d), z], e = 0.014; g.quad([p[0], p[1] - e, z], [q[0], q[1] - e, z], [q[0], q[1] + e, z], [p[0], p[1] + e, z]).quad([q[0], q[1] - e, z], [p[0], p[1] - e, z], [p[0], p[1] + e, z], [q[0], q[1] + e, z]); }
    for (let i = 0; i < 30; i++) { const t = -0.97 + (i / 29) * 1.94, y = sag(t, 0.8), w = 0.017; g.mat(C[i % 6], 0.85); const a = [t - w, y, 0], b = [t + w, y, 0], c = [t, y - 0.42, 0]; g.quad(b, a, c, c).quad(a, b, c, c); } return g.build();
  },
};

// Fills open ground. `api` hands over the prop pools and the checks the rest of the street uses.
export function dressOpenGround(G, F, out, api) {
  const { pools, clash, take, loose, lampAt, vendor, plant, cellOf, skip, SIGN, park } = api, { map, roadnet, colliders, spawnPoints } = G.world, stats = { placed: 0 };
  const quiet = [...Object.values(map.PLACES), ...map.SERVICES.hospitals, ...map.SERVICES.policeStations, { x: 184, z: 520 }, ...spawnPoints.parking, ...spawnPoints.moorings];
  const near = new Map(), nk = (a, b) => (a + 2000) * 8192 + b + 2000; // the quiet spots in a 4.5 m hash
  for (const q of quiet) { const k = nk(Math.floor(q.x / 4.5), Math.floor(q.z / 4.5)), c = near.get(k); if (c) c.push(q); else near.set(k, [q]); }
  const hush = (x, z) => { const a = Math.floor(x / 4.5), b = Math.floor(z / 4.5); for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) { const c = near.get(nk(i, j)); if (c) for (const q of c) if (Math.abs(q.x - x) < 4.5 && Math.abs(q.z - z) < 4.5) return true; } return false; };
  const heading = (x, z) => { const k = F.seg[F.cellAt(x, z)]; if (!(k >= 0)) return 0; const r = roadnet.roads[k >> 10], p = r.pts[k & 1023], q = r.pts[(k & 1023) + 1]; return Math.atan2(q.x - p.x, -(q.z - p.z)); };
  const box = (x, z, hx, hz, h, y1, tag, o) => colliders.addBox(x, z, hx, hz, h, { y1, tag, low: y1 < 1.5, ...o });
  const tint = (R, a) => ({ tint: [1.05 - R.next() * a, 1.05 - R.next() * a, 1.05 - R.next() * a] });
  const PUT = {
    park(x, z, h, y, R) { park(x, z, h, y, R); take(x, z, 1.9); }, // clutter.js: a two-wheeler or three at most, a bicycle, a cart, an e-rickshaw
    handcart(x, z, h, y) { pools.handcart.add(x, y, z, h); box(x, z, 0.75, 1.6, h, 1.2, 'cart'); take(x, z, 1.7); },
    kiosk(x, z, h, y, R) { pools.kiosk.add(x, y, z, h, 1, tint(R, 0.4)); box(x, z, 1.2, 0.8, h, 2.4, 'stall'); take(x, z, 1.9); vendor(x, z, h, R.pick(['paan', 'chai', 'juice']), y); const c = Math.cos(h), s = Math.sin(h); pools.sign.add(x + 1.02 * s, y + 2.68, z - 1.02 * c, h, [2.3, 0.5, 0.5], { cell: cellOf(R.pick(SIGN)) }); },
    tree(x, z, h, y, R) { pools.katta.add(x, y, z, h); colliders.addCircle(x, z, 1.5, { y1: 0.5, tag: 'planter', low: true }); plant(R.chance(0.6) ? 'neem' : 'rain', x, z, R.range(0.75, 1.0), y + 0.3, true); take(x, z, 1.9); },
    feeder(x, z, h, y) { pools.feeder.add(x, y, z, h); box(x, z, 1.0, 0.36, h, 1.7, 'box'); take(x, z, 1.2); },
    barricade(x, z, h, y) { const id = pools.barricade.add(x, y, z, h); box(x, z, 2.05, 0.25, h, 1.2, 'barricade', { breakable: true, ref: loose(['barricade', id]) }); take(x, z, 2.0); },
    cargo(x, z, h, y, R) { pools.cargo.add(x, y, z, h, 1, tint(R, 0.35)); box(x, z, 1.35, 1.0, h, 1.2, 'cargo'); take(x, z, 1.7); },
    lorry(x, z, h, y, R) { pools.lorry.add(x, y, z, h, 1, tint(R, 0.4)); box(x, z, 1.25, 3.45, h, 3, 'lorry'); take(x, z, 3.6); },
    planter(x, z, h, y, R) { const ids = [['planter', pools.planter.add(x, y - 0.03, z, h)]], c = Math.cos(h), s = Math.sin(h); for (const o of [-1.1, 0, 1.1]) ids.push(['shrub', pools.shrub.add(x + o * c, y + 0.33, z + o * s, x * 7.3 + o, R.range(0.6, 0.85))]); box(x, z, 1.7, 0.5, h, 0.9, 'planter', { breakable: true, ref: loose(...ids) }); take(x, z, 1.7); },
    bench(x, z, h, y) { pools.bench.add(x, y, z, h); box(x, z, 0.95, 0.25, h, 0.62, 'bench', { ref: { heading: h } }); take(x, z, 1.2); },
    lamp(x, z, h) { lampAt(x, z, 0, 'heritage', [0], 4.6, 0xffe2b8, 1.1); },
    umbrella(x, z, h, y) { pools.umbrella.add(x, y, z, h); take(x, z, 1.3); pools.bench.add(x, y, z + 0.9, 0); box(x, z + 0.9, 0.95, 0.25, 0, 0.62, 'bench', { ref: { heading: 0 } }); },
  };
  const MIX = {
    yard: ['park', 'planter', 'bench', 'tree', 'tree', 'tree', 'cargo', 'cargo', 'handcart', 'feeder', 'planter', 'kiosk', 'lorry', 'handcart', 'lamp', 'bench'],
    plaza: ['tree', 'tree', 'planter', 'planter', 'bench', 'lamp', 'park', 'bench', 'barricade', 'umbrella', 'kiosk', 'planter', 'tree'],
    axis: ['planter', 'planter', 'planter', 'bench', 'barricade', 'umbrella', 'park', 'planter', 'lamp'],
    dock: ['cargo', 'cargo', 'lorry', 'lorry', 'lorry', 'handcart', 'feeder', 'lorry', 'cargo'],
    crowd: ['planter', 'bench', 'umbrella', 'barricade'],
  };
  const S = 2.4, B = map.BOUNDS;
  const FILL = { dock: 5.6, crowd: 5.6, other: 4.1 };
  // Dock aprons work through the night under twin sodium masts.
  for (let z = map.BOUNDS.minZ + 12; z < map.BOUNDS.maxZ; z += 30) for (let x = 300; x < 530; x += 30) for (const [dx, dz] of [[0, 0], [8, 0], [-8, 0], [0, 9], [0, -9], [13, 6], [-13, -6]]) {
    const u = x + dx, v = z + dz; if (F.zoneAt(u, v)?.use !== 'restricted' || !F.isLand(u, v) || F.outerDist(u, v) < 2 || clash(u, v, 1.5) || colliders.blocked(u, v, 2)) continue;
    lampAt(u, v, 0, 'lamp2', [-2.5, 2.5], 9.76); break;
  }
  // Everything within reach of a building is out before any costlier question is asked.
  const mask = new Uint8Array(NX * NZ);
  for (const m of out.masses) {
    const c = Math.cos(m.heading), s = Math.sin(m.heading), a = m.hx + 2.8, b = m.hz + 2.8, r = Math.hypot(a, b);
    const j0 = Math.max(0, Math.floor((m.z - r - RECT.z0) / CELL)), j1 = Math.min(NZ - 1, (m.z + r - RECT.z0) / CELL), i0 = Math.max(0, Math.floor((m.x - r - RECT.x0) / CELL)), i1 = Math.min(NX - 1, (m.x + r - RECT.x0) / CELL);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = RECT.x0 + i * CELL - m.x, dz = RECT.z0 + j * CELL - m.z; if (Math.abs(dx * c + dz * s) < a && Math.abs(-dx * s + dz * c) < b) mask[j * NX + i] = 1; }
  }
  // Two sweeps on offset grids: the second catches gaps the first one's steps straddled.
  for (const off of [0, S / 2]) for (let gz = B.minZ + off; gz < B.maxZ; gz += S) for (let gx = B.minX + off; gx < B.maxX + 40; gx += S) {
    const n = F.cellAt(gx, gz); if (n < 0 || mask[n] || !F.land[n]) continue; const od = F.outerDist(gx, gz); if (od < 1.6 || skip(gx, gz)) continue;
    const zn = F.zoneAt(gx, gz), dock = zn?.use === 'restricted'; if (zn && zn.surface !== 'plaza' && !dock) continue;
    if (zn && (zn.use === 'fountain' || zn.use === 'stadium')) continue; const crowd = zn?.use === 'crowd', room = dock ? FILL.dock : crowd ? FILL.crowd : FILL.other;
    if (dock && gx > 530) continue; // crane tracks stay clear
    const rl = F.railAt(gx, gz); if (rl && rl.d < rl.half + 2.4) continue; if (!F.isLand(gx + 4, gz) || !F.isLand(gx - 4, gz) || !F.isLand(gx, gz + 4)) continue;
    if (clash(gx, gz, 2.9) || out.jets.inside(gx, gz, 4) || colliders.blocked(gx, gz, room) || hush(gx, gz) || (out.statue && Math.hypot(gx - out.statue[0], gz - out.statue[1]) < 9)) continue;
    const R = G.rng.at('dress', gx, gz), axis = F.inKeep(gx, gz, 0.6), keep = axis || F.inKeep(gx, gz), mix = MIX[dock ? 'dock' : crowd ? 'crowd' : axis ? 'axis' : keep ? 'plaza' : 'yard'], x = gx + R.range(-0.4, 0.4), z = gz + R.range(-0.4, 0.4);
    let k = R.pick(mix); if (k === 'lorry' && colliders.blocked(x, z, 4.6)) k = dock ? 'cargo' : 'park'; if (k === 'kiosk' && od > 14) k = 'park';
    PUT[k](x, z, (dock ? 0 : heading(gx, gz)) + (dock ? Math.PI * R.int(0, 1) : Math.round(R.range(0, 3)) * (Math.PI / 2)) + R.range(-0.06, 0.06), 0.13, R); stats.placed++;
  }
  return stats;
}

// The birds of ambient.js: a standing pigeon (or crow, by its colour and size) as one small smooth
// mesh, and a wing for when it flies. Tints multiply the bird's own colour. Owner: LIFE.
import { GeoBuilder, TAU } from './util.js';

const N = 7, R = [ // rings from the bill to the tail: z, y, half-width, half-height, tint
  [-0.183, 0.191, 0.002, 0.002, [0.35, 0.33, 0.3]], [-0.156, 0.196, 0.008, 0.008, [0.5, 0.48, 0.45]], [-0.143, 0.201, 0.021, 0.022, [0.8, 0.84, 0.9]], [-0.118, 0.202, 0.024, 0.027, [0.72, 0.78, 0.88]], [-0.1, 0.183, 0.026, 0.031, [0.42, 0.72, 0.6]],
  [-0.078, 0.152, 0.043, 0.046, [0.62, 0.5, 0.72]], [-0.035, 0.126, 0.058, 0.057, [0.95, 0.92, 1]], [0.025, 0.117, 0.057, 0.052, [1.15, 1.15, 1.15]], [0.085, 0.113, 0.038, 0.032, [1.1, 1.1, 1.1]], [0.13, 0.11, 0.022, 0.012, [0.8, 0.8, 0.8]],
];
export function birdBody() {
  const g = new GeoBuilder();
  const at = (r, k) => { const a = ((k % N) / N) * TAU; return [Math.cos(a) * r[2], r[1] + Math.sin(a) * r[3], r[0] - Math.sin(a) * r[3] * 0.25]; };
  for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < N; k++) g.quad(at(R[i], k + 1), at(R[i], k), at(R[i + 1], k), at(R[i + 1], k + 1), R[i + (i > 3 ? 1 : 0)][4]);
  const round = g.p.length;
  for (const s of [1, -1]) { // folded wings along the flanks, two dark bars across them, the tips over the tail
    const q = (a, b, c, d, t) => { const P = [a, b, c, d].map((v) => [v[0] * s, v[1], v[2]]); if (s < 0) P.reverse(); g.quad(...P, t); };
    const pale = [1.2, 1.2, 1.22], dark = [0.25, 0.25, 0.28], leg = [2.6, 0.9, 0.8];
    q([0.046, 0.152, 0.03], [0.066, 0.108, 0.03], [0.066, 0.12, -0.055], [0.05, 0.155, -0.06], pale); q([0.041, 0.145, 0.05], [0.061, 0.106, 0.05], [0.066, 0.108, 0.03], [0.046, 0.152, 0.03], dark);
    q([0.034, 0.138, 0.075], [0.053, 0.106, 0.075], [0.061, 0.106, 0.05], [0.041, 0.145, 0.05], pale); q([0.008, 0.122, 0.16], [0.012, 0.117, 0.165], [0.053, 0.106, 0.075], [0.034, 0.138, 0.075], dark);
    q([0.018, 0, -0.008], [0.026, 0, -0.008], [0.026, 0.08, 0], [0.018, 0.08, 0], leg); q([0.018, 0.004, 0.012], [0.026, 0.004, 0.012], [0.034, 0.004, -0.035], [0.01, 0.004, -0.035], leg);
    q([0.0225, 0, -0.012], [0.0225, 0, -0.004], [0.0225, 0.08, 0.006], [0.0225, 0.08, -0.006], leg); q([0.0215, 0, -0.004], [0.0215, 0, -0.012], [0.0215, 0.08, -0.006], [0.0215, 0.08, 0.006], leg); // seen from the side
    q([0.0245, 0.211, -0.128], [0.0255, 0.204, -0.128], [0.0245, 0.204, -0.136], [0.0235, 0.211, -0.136], [0.1, 0.05, 0.03]); // the eye
  }
  g.quad([-0.038, 0.1, 0.215], [0.038, 0.1, 0.215], [0.018, 0.118, 0.11], [-0.018, 0.118, 0.11], [0.85, 0.85, 0.88]); g.quad([-0.036, 0.098, 0.235], [0.036, 0.098, 0.235], [0.038, 0.1, 0.215], [-0.038, 0.1, 0.215], [0.2, 0.2, 0.22]);
  // One normal for each place on the rings: a rounded breast, not a faceted one.
  const geo = g.build(), p = geo.attributes.position.array, n = geo.attributes.normal.array, sum = new Map(), key = (i) => `${Math.round(p[i] * 2e4)},${Math.round(p[i + 1] * 2e4)},${Math.round(p[i + 2] * 2e4)}`;
  for (let i = 0; i < round; i += 3) { const k = key(i), q = sum.get(k) || sum.set(k, [0, 0, 0]).get(k); for (let a = 0; a < 3; a++) q[a] += n[i + a]; }
  for (let i = 0; i < round; i += 3) { const q = sum.get(key(i)), l = Math.hypot(...q) || 1; for (let a = 0; a < 3; a++) n[i + a] = q[a] / l; }
  return geo;
}
// One wing, spread to +X: the arm, then dark flight feathers swept back to a point.
export function birdWing() {
  const g = new GeoBuilder(), arm = [1.05, 1.05, 1.05], tip = [0.5, 0.5, 0.52];
  g.quad([0.02, 0, -0.075], [0.02, 0, 0.075], [0.15, 0.004, 0.07], [0.15, 0.012, -0.095], arm); g.quad([0.15, 0.012, -0.095], [0.15, 0.004, 0.07], [0.25, 0, 0.055], [0.26, 0.006, -0.055], arm);
  g.quad([0.26, 0.006, -0.055], [0.25, 0, 0.055], [0.33, -0.004, 0.06], [0.36, 0, 0.035], tip); g.quad([0.15, 0.004, 0.07], [0.02, 0, 0.075], [0.03, -0.002, 0.1], [0.15, 0.002, 0.098], tip);
  return g.build();
}

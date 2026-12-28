// Small acts laid over whatever a person is doing: a look at the phone, a hand across the brow, a
// wave, a shrug. Each writes only the joints it moves; characters.js fades them in and out.
import { B } from './field.js';
const { sin, PI, max } = Math;
let P = null;
const set = (b, x, y = 0, z = 0) => { P[b * 3] = x; P[b * 3 + 1] = y; P[b * 3 + 2] = z; }, add = (b, x, y = 0, z = 0) => { P[b * 3] += x; P[b * 3 + 1] += y; P[b * 3 + 2] += z; };
const R = (x, z, e, ez = 0, h = 0) => { set(B.armR, x, 0, z); set(B.foreR, e, 0, ez); set(B.handR, h); }, L = (x, z, e, ez = 0, h = 0) => { set(B.armL, x, 0, -z); set(B.foreL, e, 0, -ez); set(B.handL, h); };
// name: [seconds, f(u 0…1, seconds so far)]
export const ACTS = {
  phoneLook: [5.5, (u, t) => { R(0.5, -0.05, 1.55, -0.35, 0.1 + 0.05 * sin(t * 9)); set(B.head, -0.42, 0.06 * sin(t * 0.9)); add(B.neck, -0.12); }],
  brow: [2.2, (u) => { R(1.35, 0.42, 2.25, -0.75, 0.2); set(B.head, 0.02, 0.35 * sin(u * PI * 2 - 1.2), 0.08); }],
  scratch: [2.0, (u, t) => { R(1.5, 0.75, 2.3, -0.2 + 0.06 * sin(t * 26), 0.3); set(B.head, -0.12, 0.1, -0.14); }],
  watch: [2.1, () => { L(0.62, -0.02, 1.5, -0.85); set(B.head, -0.36, 0.18); add(B.neck, -0.08); }],
  collar: [2.4, (u, t) => { const w = 0.08 * sin(t * 5); R(0.55 + w, 0.18, 2.35, -0.55); L(0.55 - w, 0.18, 2.35, -0.55); set(B.head, 0.1, 0.12 * sin(t * 2.4)); }],
  dupatta: [2.4, (u) => { const w = sin(u * PI); R(0.55 + 0.5 * w, 0.1 + 0.2 * w, 1.9 + 0.3 * w, -1.1 + 0.6 * w); set(B.head, -0.14, 0.32 * w); }],
  neck: [2.6, (u) => { const w = sin(u * PI * 2); set(B.head, 0.05, 0.1 * w, 0.3 * w); add(B.chest, 0.05, 0.06 * w); add(B.armR, -0.1, 0, 0.08); add(B.armL, -0.1, 0, -0.08); }],
  // Between people.
  wave: [1.7, (u, t) => { R(2.35, 0.42, 0.75, 0.28 * sin(t * 13)); add(B.head, 0.06); }],
  namaste: [1.8, () => { R(0.62, 0.12, 1.95, -0.72, 0.35); L(0.62, 0.12, 1.95, -0.72, 0.35); add(B.head, -0.24); add(B.chest, -0.08); }],
  shake: [1.8, (u, t) => { R(0.72 + 0.05 * sin(t * 11), -0.02, 0.62 + 0.1 * sin(t * 11)); add(B.spine, -0.06); }],
  give: [1.5, () => { R(0.95, 0.02, 0.5, 0, 0.2); add(B.head, -0.14); }],
  point: [2.2, (u, t) => { R(1.5, 0.3, 0.12 + 0.05 * sin(t * 4)); add(B.chest, 0, -0.16); }],
  shrug: [1.4, (u) => { R(0.32, 0.36, 1.5, 0.55, -0.4); L(0.32, 0.36, 1.5, 0.55, -0.4); set(B.head, 0.05, 0, 0.16 * sin(u * PI)); }],
  talkA: [2.4, (u, t) => { R(0.5 + 0.16 * sin(t * 4.1), 0.12, 1.35 + 0.28 * sin(t * 5.3), -0.12, -0.2); add(B.head, 0.07 * sin(t * 6.1), 0.05 * sin(t * 2.2)); }],
  talkB: [2.6, (u, t) => { const g = sin(t * 3.4); R(0.42 + 0.1 * g, 0.16, 1.45 + 0.2 * g, 0.12, -0.25); L(0.42 - 0.08 * g, 0.16, 1.4 - 0.2 * g, 0.12, -0.25); add(B.head, 0.05 * sin(t * 5), 0, 0.05 * g); }],
  nod: [1.2, (u, t) => add(B.head, -0.16 * max(0, sin(t * 10)))],
  no: [1.4, (u, t) => add(B.head, 0, 0.3 * sin(t * 9))],
  scold: [2.2, (u, t) => { R(1.05, 0.12, 1.25 + 0.22 * sin(t * 12), -0.05, 0.1); set(B.armL, -0.3, 0, -0.55); set(B.foreL, 0.6, 0, 1.2); add(B.spine, -0.09); add(B.head, -0.05, 0.08 * sin(t * 6)); }],
  photo: [2.8, (u, t) => { R(1.12, 0.1, 1.28, -0.35); L(1.12, 0.1, 1.28, -0.35); set(B.head, 0.02 + 0.03 * sin(t * 2)); }],
  selfie: [4.0, (u, t) => { R(1.7, 0.22, 0.22, 0, 0.3); set(B.head, 0.12, -0.25 + 0.12 * sin(t * 1.6), 0.14); add(B.chest, 0, -0.12); }],
  hail: [2.6, (u, t) => { R(2.1 + 0.18 * sin(t * 7), 0.35, 0.3); add(B.spine, -0.06); }],
  feed: [2.2, (u) => { const w = max(0, sin(u * PI * 2)); L(0.45, 0, 1.45, 0.3); R(0.55 + 0.6 * w, 0.2, 1.1 - 0.6 * w); set(B.head, -0.35); add(B.spine, -0.12); }],
  read: [9, (u, t) => { R(0.72, 0.12, 1.3, -0.3); L(0.72, 0.12, 1.3, -0.3); set(B.head, -0.3, 0.12 * sin(t * 0.7)); }],
  shield: [3.0, () => { R(2.3, 0.25, 1.35, -0.9); L(2.1, 0.25, 1.35, -0.9); add(B.head, -0.22); add(B.spine, -0.12); }], // hands over the head against the rain
  umbrella: [1e6, () => { L(0.62, 0.02, 1.5, 0.15, 0.1); }],
  behind: [6.0, () => { R(-0.42, 0.14, 0.35, -0.75); L(-0.42, 0.14, 0.35, -0.75); }], // clasped behind the back
  laugh: [2.3, (u, t) => { const w = sin(u * PI), s = sin(t * 19) * w; add(B.spine, 0.1 * w + 0.03 * s); add(B.chest, 0.04 * w + 0.03 * s); add(B.head, 0.2 * w + 0.03 * s, 0.1 * w); R(0.5, 0.05, 1.75 + 0.05 * s, -0.75); L(0.15 + 0.05 * s, 0.1, 0.5); }],
  lookAround: [4.2, (u) => { const w = sin(u * PI * 2); set(B.head, 0.03, 0.75 * w); add(B.chest, 0, 0.22 * w); add(B.spine, 0, 0.12 * w); }],
  tilt: [1.8, (u) => { const w = sin(u * PI); add(B.head, -0.05 * w, 0.08 * w, 0.16 * w); }], // the Bombay yes
  call: [60, (u, t) => { R(0.75, 0.35, 2.35, -0.3); set(B.head, -0.05 + 0.03 * sin(t * 2.3), -0.12, 0.14); }], // the phone at the ear
  startle: [0.9, (u) => { const w = sin(u * PI); R(1.1 * w, 0.5 * w, 1.7 * w); L(1.0 * w, 0.55 * w, 1.6 * w); add(B.spine, 0.16 * w); add(B.chest, 0.08 * w); }],
  stumble: [0.8, (u) => { const w = sin(u * PI); R(-0.5 * w, 0.7 * w, 0.6); L(0.7 * w, 0.8 * w, 0.7); add(B.spine, -0.3 * w, 0, 0.16 * w); add(B.head, 0.12 * w); }],
};
export const evalAct = (name, u, t, pose) => { P = pose; ACTS[name][1](u, t); };
export const FIDGETS = ['phoneLook', 'brow', 'scratch', 'watch', 'collar', 'neck'], FIDGETS_F = ['phoneLook', 'brow', 'dupatta', 'watch', 'dupatta', 'neck'], IDLY = Object.fromEntries([...FIDGETS, ...FIDGETS_F].map((n) => [n, 1]));

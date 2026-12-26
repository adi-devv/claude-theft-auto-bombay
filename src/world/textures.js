// Procedural facade tiles. Each tile is one bay × one floor, painted as a height field with
// albedo, roughness and a glass mask, then packed into two texture arrays:
//   A (sRGB) = albedo rgb, a = 1 where the building tint must not apply (wood, metal, glass)
//   B (linear) = normal xy, roughness, glass (panes that can light up at night)
import * as THREE from 'three';

const N = 256;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export const LAYERS = {};
const painters = [];
const layer = (name, fn) => { LAYERS[name] = painters.length; painters.push(fn); };

class Tile {
  constructor(noise) {
    this.n = noise;
    this.h = new Float32Array(N * N); this.c = new Float32Array(N * N * 3); this.ro = new Float32Array(N * N); this.gl = new Float32Array(N * N); this.un = new Float32Array(N * N);
  }
  noise(x, y, ch = 0) { const i = ((((y * N) | 0) & 255) * 256 + (((x * N) | 0) & 255)) * 4 + ch; return this.n[i] / 255; }
  fill(col = [0.86, 0.86, 0.86], ro = 0.85, grain = 0.06, hAmp = 0.02) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, f = this.n[i * 4] / 255 - 0.5, g = this.n[i * 4 + 1] / 255 - 0.5, w = this.n[i * 4 + 3] / 255 - 0.5;
      const k = 1 + f * grain * 2 + g * grain + w * grain * 0.6;
      this.c[i * 3] = col[0] * k; this.c[i * 3 + 1] = col[1] * k; this.c[i * 3 + 2] = col[2] * k;
      this.ro[i] = clamp(ro + g * 0.1); this.h[i] = (g * 0.6 + w * 0.3) * hAmp; this.gl[i] = 0; this.un[i] = 0;
    }
    return this;
  }
  // d(x, y) < 0 inside. o: h (absolute height), dh (added), col, mul, ro, gl, un, bev (bevel width)
  shape(x0, y0, x1, y1, d, o) {
    const ax = Math.max(0, Math.floor(x0 * N) - 2), bx = Math.min(N - 1, Math.ceil(x1 * N) + 2), ay = Math.max(0, Math.floor(y0 * N) - 2), by = Math.min(N - 1, Math.ceil(y1 * N) + 2);
    for (let py = ay; py <= by; py++) for (let px = ax; px <= bx; px++) {
      const x = (px + 0.5) / N, y = (py + 0.5) / N, dd = d ? d(x, y) : Math.max(x0 - x, x - x1, y0 - y, y - y1);
      const a = clamp(0.5 - dd * N);
      if (a <= 0) continue;
      const i = py * N + px;
      if (o.h !== undefined) { const b = o.bev ? a * clamp(-dd / o.bev) : a; this.h[i] += (o.h - this.h[i]) * b; }
      if (o.dh !== undefined) { const b = o.bev ? a * clamp(-dd / o.bev) : a; this.h[i] += o.dh * b; }
      const g = 1 + (this.n[i * 4 + 1] / 255 - 0.5) * (o.grain ?? 0.12);
      if (o.col) for (let k = 0; k < 3; k++) this.c[i * 3 + k] += (o.col[k] * g - this.c[i * 3 + k]) * a;
      if (o.mul !== undefined) for (let k = 0; k < 3; k++) this.c[i * 3 + k] *= 1 + (o.mul - 1) * a;
      if (o.ro !== undefined) this.ro[i] += (o.ro - this.ro[i]) * a;
      if (o.gl !== undefined) this.gl[i] += (o.gl - this.gl[i]) * a;
      if (o.un !== undefined) this.un[i] += (o.un - this.un[i]) * a;
    }
    return this;
  }
  rect(x0, y0, x1, y1, o) { return this.shape(x0, y0, x1, y1, null, o); }
  // Arched opening: k = 0.5 round, 1 pointed, larger = lancet.
  arch(cx, y0, w, spring, k, o, grow = 0) {
    const hw = w / 2 + grow, R = w * k + grow, off = w * k - w / 2, top = spring + Math.sqrt(Math.max(0, R * R - off * off));
    const d = (x, y) => { const ax = Math.abs(x - cx); return Math.max(y0 - grow - y, y < spring ? ax - hw : Math.hypot(ax + off, y - spring) - R); };
    this.shape(cx - hw, y0 - grow, cx + hw, top, d, o);
    return this;
  }
  circle(cx, cy, r, o) { return this.shape(cx - r, cy - r, cx + r, cy + r, (x, y) => Math.hypot(x - cx, y - cy) - r, o); }
  glass(x0, y0, x1, y1) { return this.rect(x0, y0, x1, y1, { h: -0.10, col: [0.055, 0.065, 0.075], ro: 0.08, gl: 1, un: 1, grain: 0.3 }); }
  // Courses of ashlar: joints cut into the height field, block-to-block tone.
  ashlar(rows, per, depth = 0.02, tone = 0.12, jw = 0.006) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, u = (x + 0.5) / N, v = (y + 0.5) / N, r = Math.floor(v * rows), s = u * per + (r % 2) * 0.5, c = Math.floor(s) % per;
      const fy = Math.min(v * rows - r, 1 - (v * rows - r)) / rows, fx = Math.min(s - Math.floor(s), 1 - (s - Math.floor(s))) / per;
      const j = sstep(jw * 0.4, jw * 1.6, Math.min(fx, fy)), t = 1 + (((Math.sin((r * 12.98 + c * 78.23) * 43.7) * 43758.5) % 1) * tone);
      const k = t * (0.76 + 0.24 * j);
      this.c[i * 3] *= k; this.c[i * 3 + 1] *= k; this.c[i * 3 + 2] *= k; this.h[i] -= (1 - j) * depth;
    }
    return this;
  }
  pack(outA, outB, off, strength) {
    const h = this.h, at = (x, y) => h[((y + N) % N) * N + ((x + N) % N)];
    // Cheap occlusion: how far below the local average this texel sits.
    const blur = new Float32Array(N * N), t = new Float32Array(N * N), R = 9;
    for (let y = 0; y < N; y++) { let s = 0; for (let x = -R; x <= R; x++) s += at(x, y); for (let x = 0; x < N; x++) { t[y * N + x] = s / (2 * R + 1); s += at(x + R + 1, y) - at(x - R, y); } }
    for (let x = 0; x < N; x++) { let s = 0; for (let y = -R; y <= R; y++) s += t[((y + N) % N) * N + x]; for (let y = 0; y < N; y++) { blur[y * N + x] = s / (2 * R + 1); s += t[((y + R + 1) % N) * N + x] - t[((y - R + N) % N) * N + x]; } }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, k = off + i * 4;
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength, dy = (at(x, y + 1) - at(x, y - 1)) * strength, l = 1 / Math.hypot(dx, dy, 1);
      const ao = clamp(1 - (blur[i] - h[i]) * 3.6, 0.35, 1.08) * (this.gl[i] > 0.5 ? 1 : 1);
      outA[k] = clamp(this.c[i * 3] * ao) * 255; outA[k + 1] = clamp(this.c[i * 3 + 1] * ao) * 255; outA[k + 2] = clamp(this.c[i * 3 + 2] * ao) * 255; outA[k + 3] = clamp(this.un[i]) * 255;
      outB[k] = (-dx * l * 0.5 + 0.5) * 255; outB[k + 1] = (-dy * l * 0.5 + 0.5) * 255; outB[k + 2] = clamp(this.ro[i], 0.04, 1) * 255; outB[k + 3] = clamp(this.gl[i]) * 255;
    }
  }
}

const WOOD = [0.30, 0.19, 0.11], GREEN = [0.16, 0.27, 0.20], WHITE = [0.88, 0.87, 0.83], DARK = [0.05, 0.05, 0.055], METAL = [0.52, 0.53, 0.54];
const FR = (col = WHITE, ro = 0.55) => ({ h: -0.05, col, ro, un: 1, gl: 0 });
// Window with frame, mullions (nx × ny panes) and a recess.
function win(t, x0, y0, x1, y1, nx = 2, ny = 2, frame = WHITE, fw = 0.014) {
  t.rect(x0, y0, x1, y1, { h: -0.12, mul: 0.5 });
  t.rect(x0 + 0.004, y0 + 0.004, x1 - 0.004, y1 - 0.004, FR(frame));
  const pw = (x1 - x0 - fw) / nx, ph = (y1 - y0 - fw) / ny;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) t.glass(x0 + fw + i * pw, y0 + fw + j * ph, x0 + (i + 1) * pw, y0 + (j + 1) * ph);
}
function louvres(t, x0, y0, x1, y1, col, n = 14) {
  t.rect(x0, y0, x1, y1, { h: 0.02, col, ro: 0.6, un: 1, gl: 0 });
  for (let i = 0; i < n; i++) { const y = y0 + 0.012 + ((y1 - y0 - 0.024) * i) / n; t.rect(x0 + 0.012, y, x1 - 0.012, y + ((y1 - y0) / n) * 0.42, { h: -0.015, mul: 0.55 }); }
}
function rail(t, y0, y1, col, step = 0.045, w = 0.010) {
  for (let x = step / 2; x < 1; x += step) t.rect(x - w / 2, y0, x + w / 2, y1, { h: 0.06, col, ro: 0.5, un: 1, gl: 0 });
  t.rect(0, y1 - 0.016, 1, y1 + 0.006, { h: 0.09, col, ro: 0.5, un: 1, gl: 0 });
}

// ---- plain surfaces ----
layer('plain', (t) => t.fill([0.88, 0.88, 0.88], 0.86, 0.10, 0.018));
layer('smooth', (t) => t.fill([0.93, 0.93, 0.93], 0.42, 0.03, 0.004));
layer('ashlar', (t) => t.fill([0.80, 0.80, 0.80], 0.88, 0.20, 0.035).ashlar(8, 4, 0.03, 0.14));
layer('rustic', (t) => { t.fill([0.78, 0.78, 0.78], 0.92, 0.26, 0.05).ashlar(5, 2, 0.09, 0.12, 0.014); });
layer('brick', (t) => t.fill([0.80, 0.80, 0.80], 0.9, 0.2, 0.03).ashlar(28, 8, 0.02, 0.2, 0.003));
layer('banded', (t) => { // polychrome stone: buff with red-stone courses
  t.fill([0.84, 0.82, 0.78], 0.88, 0.18, 0.03);
  for (const y of [0.0, 0.5]) t.rect(0, y, 1, y + 0.125, { col: [0.50, 0.24, 0.17], un: 0.85 });
  t.ashlar(8, 4, 0.025, 0.12);
});
layer('concrete', (t) => { t.fill([0.74, 0.74, 0.73], 0.9, 0.16, 0.02); for (const y of [0, 0.5]) t.rect(0, y, 1, y + 0.012, { h: -0.03, mul: 0.7 }); for (const x of [0.25, 0.75]) t.circle(x, 0.25, 0.012, { h: -0.03, mul: 0.5 }).circle(x, 0.75, 0.012, { h: -0.03, mul: 0.5 }); });
layer('roof', (t) => { t.fill([0.56, 0.54, 0.51], 0.93, 0.36, 0.04); for (const p of [0.02, 0.35, 0.68]) t.rect(p, 0, p + 0.012, 1, { h: 0.03, mul: 0.75 }); t.rect(0, 0.5, 1, 0.512, { h: 0.03, mul: 0.75 }); });
layer('tiles', (t) => { // Mangalore clay tiles, 6 courses
  t.fill([0.62, 0.29, 0.18], 0.85, 0.3, 0.03);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x, u = (x / N) * 8, v = (y / N) * 6, r = Math.floor(v), fu = (u + (r % 2) * 0.5) % 1, fv = v - r;
    t.h[i] = 0.10 * Math.sin(fu * Math.PI) + 0.10 * (1 - fv); const k = 0.62 + 0.38 * Math.sin(Math.min(1, fu * 1.3) * Math.PI) - 0.35 * sstep(0.86, 1, fv) + (Math.sin((r * 7.1 + Math.floor(u + (r % 2) * 0.5) * 3.7) * 91.7) * 0.10);
    for (let c = 0; c < 3; c++) t.c[i * 3 + c] *= k; t.un[i] = 0.25;
  }
});
layer('ribs', (t) => { // dome shell: ribs run up the tile
  t.fill([0.86, 0.86, 0.86], 0.7, 0.16, 0.02);
  t.rect(0, 0, 0.09, 1, { h: 0.16, bev: 0.03, mul: 1.06 }); t.rect(0.91, 0, 1, 1, { h: 0.16, bev: 0.03, mul: 1.06 });
  for (const y of [0.25, 0.5, 0.75, 1.0]) t.rect(0, y - 0.012, 1, y, { dh: -0.03, mul: 0.8 });
});
layer('metal', (t) => t.fill([0.72, 0.73, 0.75], 0.38, 0.06, 0.004));
layer('steps', (t) => { t.fill([0.84, 0.84, 0.83], 0.8, 0.12, 0.02); for (let i = 0; i < 4; i++) t.rect(0, i / 4, 1, i / 4 + 0.03, { mul: 0.62, h: -0.05 }); });
layer('void', (t) => { t.fill([0.05, 0.045, 0.04], 0.95, 0.2, 0); for (let i = 0; i < N * N; i++) t.un[i] = 1; });
layer('panel', (t) => { t.fill([0.95, 0.95, 0.95], 0.5, 0.01, 0); for (let i = 0; i < N * N; i++) { t.gl[i] = 1; t.un[i] = 0; } }); // back-lit box: glows in the tint colour

// ---- Art Deco (Marine Drive) ----
layer('deco', (t) => {
  t.fill([0.90, 0.90, 0.90], 0.8, 0.08, 0.012);
  win(t, 0.12, 0.30, 0.88, 0.78, 4, 2, [0.82, 0.80, 0.74]);
  t.rect(0.12, 0.62, 0.88, 0.635, FR([0.82, 0.80, 0.74]));
  t.rect(0.04, 0.82, 0.96, 0.87, { h: 0.12, bev: 0.012 }).rect(0.07, 0.24, 0.93, 0.285, { h: 0.08, bev: 0.01 });
  t.rect(0, 0.10, 1, 0.12, { dh: 0.03 }).rect(0, 0.15, 1, 0.17, { dh: 0.03 });
});
layer('decobalcony', (t) => {
  t.fill([0.90, 0.90, 0.90], 0.8, 0.08, 0.012);
  win(t, 0.16, 0.02, 0.84, 0.80, 4, 3, [0.78, 0.74, 0.66]);
  t.rect(0.08, 0.84, 0.92, 0.90, { h: 0.12, bev: 0.012 });
});
// ---- Victorian / Edwardian Fort ----
layer('archwin', (t) => {
  t.fill([0.84, 0.83, 0.81], 0.88, 0.16, 0.025).ashlar(8, 4, 0.02, 0.10);
  t.arch(0.5, 0.16, 0.46, 0.60, 0.5, { h: 0.10, bev: 0.012, mul: 1.08 }, 0.07);
  t.arch(0.5, 0.16, 0.46, 0.60, 0.5, { h: -0.12, col: WHITE, ro: 0.55, un: 1 });
  const g = (x0, y0, x1, y1) => t.shape(x0, y0, x1, y1, (x, y) => Math.max(x0 - x, x - x1, y0 - y, y < 0.60 ? y - y1 : Math.hypot(x - 0.5, y - 0.60) - 0.215), { h: -0.14, col: [0.055, 0.065, 0.075], ro: 0.08, gl: 1, un: 1 });
  for (const [a, b] of [[0.285, 0.492], [0.508, 0.715]]) { g(a, 0.175, b, 0.385); g(a, 0.40, b, 0.59); g(a, 0.61, b, 0.84); }
  t.rect(0.22, 0.10, 0.78, 0.15, { h: 0.16, bev: 0.012, mul: 1.05 });
  t.rect(0.465, 0.82, 0.535, 0.94, { h: 0.18, bev: 0.01, mul: 1.05 });
});
layer('shutter', (t) => {
  t.fill([0.88, 0.87, 0.85], 0.87, 0.12, 0.018);
  t.rect(0.18, 0.14, 0.82, 0.84, { h: 0.06, bev: 0.01, mul: 1.06 });
  win(t, 0.34, 0.20, 0.66, 0.78, 2, 3, WHITE);
  louvres(t, 0.215, 0.20, 0.335, 0.78, GREEN); louvres(t, 0.665, 0.20, 0.785, 0.78, GREEN);
  t.rect(0.14, 0.85, 0.86, 0.91, { h: 0.15, bev: 0.014, mul: 1.04 }).rect(0.18, 0.10, 0.82, 0.145, { h: 0.12, bev: 0.012 });
});
layer('sash', (t) => { // Ballard Estate
  t.fill([0.80, 0.80, 0.79], 0.88, 0.16, 0.025).ashlar(8, 4, 0.03, 0.10);
  t.rect(0.22, 0.14, 0.78, 0.86, { h: 0.07, bev: 0.012, mul: 1.06 });
  win(t, 0.29, 0.20, 0.71, 0.80, 2, 4, [0.80, 0.79, 0.74]);
  t.rect(0.46, 0.80, 0.54, 0.93, { h: 0.14, bev: 0.012, mul: 1.05 }).rect(0.20, 0.10, 0.80, 0.145, { h: 0.14, bev: 0.012 });
});
// ---- Gothic ----
layer('gothic', (t) => {
  t.fill([0.82, 0.82, 0.82], 0.9, 0.2, 0.035).ashlar(8, 4, 0.03, 0.14);
  t.arch(0.5, 0.10, 0.62, 0.56, 0.9, { h: 0.10, bev: 0.012, col: [0.82, 0.78, 0.68], un: 0.55 }, 0.06);
  t.arch(0.5, 0.12, 0.62, 0.56, 0.9, { h: -0.10, mul: 0.55 });
  for (const cx of [0.35, 0.65]) { t.arch(cx, 0.14, 0.23, 0.50, 1, { h: -0.13, col: [0.055, 0.06, 0.07], ro: 0.08, gl: 1, un: 1 }); t.rect(cx - 0.006, 0.14, cx + 0.006, 0.62, FR([0.5, 0.45, 0.38])); t.rect(cx - 0.115, 0.36, cx + 0.115, 0.375, FR([0.5, 0.45, 0.38])); }
  t.circle(0.5, 0.80, 0.085, { h: -0.13, col: [0.055, 0.06, 0.07], ro: 0.08, gl: 1, un: 1 });
  t.rect(0.485, 0.12, 0.515, 0.66, { h: 0.04, col: [0.80, 0.76, 0.66], un: 0.5, gl: 0, bev: 0.008, ro: 0.8 });
  t.rect(0, 0.02, 1, 0.07, { h: 0.10, bev: 0.012, mul: 1.05 });
});
layer('verandah', (t) => { // deep arcaded gallery
  t.fill([0.84, 0.83, 0.81], 0.88, 0.18, 0.03).ashlar(8, 4, 0.025, 0.12);
  t.arch(0.5, 0.04, 0.72, 0.52, 0.85, { h: 0.09, bev: 0.012, col: [0.84, 0.80, 0.70], un: 0.5 }, 0.065);
  t.arch(0.5, 0.04, 0.72, 0.52, 0.85, { h: -0.30, col: [0.12, 0.10, 0.085], ro: 0.9, un: 1, gl: 0.42 });
  rail(t, 0.04, 0.24, [0.74, 0.71, 0.63], 0.072, 0.026);
  t.rect(0.02, 0.50, 0.13, 0.55, { h: 0.13, bev: 0.01, mul: 1.08 }).rect(0.87, 0.50, 0.98, 0.55, { h: 0.13, bev: 0.01, mul: 1.08 });
});
layer('rose', (t) => {
  t.fill([0.82, 0.82, 0.82], 0.9, 0.18, 0.03).ashlar(10, 5, 0.02, 0.12);
  t.circle(0.5, 0.5, 0.46, { h: 0.12, bev: 0.02, col: [0.84, 0.80, 0.70], un: 0.5 }).circle(0.5, 0.5, 0.39, { h: -0.10, col: [0.60, 0.56, 0.48], un: 0.8 });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832; t.circle(0.5 + Math.cos(a) * 0.275, 0.5 + Math.sin(a) * 0.275, 0.068, { h: -0.14, col: i % 2 ? [0.10, 0.06, 0.14] : [0.05, 0.08, 0.16], ro: 0.1, gl: 1, un: 1 }); }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832 + 0.26; t.circle(0.5 + Math.cos(a) * 0.12, 0.5 + Math.sin(a) * 0.12, 0.045, { h: -0.14, col: [0.12, 0.07, 0.05], ro: 0.1, gl: 1, un: 1 }); }
});
layer('jali', (t) => {
  t.fill([0.80, 0.78, 0.72], 0.88, 0.18, 0.03);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const x = (i + 0.5) / 7, y = (j + 0.5) / 7, s = 0.052; t.shape(x - s, y - s, x + s, y + s, (u, v) => Math.max(Math.abs(u - x), Math.abs(v - y), (Math.abs(u - x) + Math.abs(v - y)) * 0.74) - s, { h: -0.2, col: [0.06, 0.05, 0.045], ro: 0.9, un: 1, gl: 0.3 }); }
});
layer('clock', (t) => { // back-lit dial, tinted by nothing
  t.fill([0.95, 0.94, 0.90], 0.4, 0.02, 0);
  for (let i = 0; i < N * N; i++) { t.gl[i] = 1; t.un[i] = 1; }
  const K = { col: [0.03, 0.03, 0.035], gl: 0, un: 1, ro: 0.5 };
  t.shape(0, 0, 1, 1, (x, y) => 0.43 - Math.hypot(x - 0.5, y - 0.5), { ...K, col: [0.30, 0.26, 0.20], h: 0.1 });
  const hand = (a, l, w) => { const c = Math.sin(a), s = Math.cos(a); t.shape(0, 0, 1, 1, (x, y) => { const u = (x - 0.5) * c + (y - 0.5) * s, v = Math.abs((x - 0.5) * s - (y - 0.5) * c); return Math.max(-0.05 - u, u - l, v - w); }, K); };
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832, c = Math.sin(a), s = Math.cos(a); t.shape(0, 0, 1, 1, (x, y) => { const u = (x - 0.5) * c + (y - 0.5) * s, v = Math.abs((x - 0.5) * s - (y - 0.5) * c); return Math.max(0.33 - u, u - 0.405, v - (i % 3 ? 0.009 : 0.017)); }, K); }
  hand(5.45, 0.22, 0.020); hand(1.85, 0.33, 0.012); t.circle(0.5, 0.5, 0.035, K);
});
// ---- Nariman Point and post-war ----
layer('ribbon', (t) => {
  t.fill([0.84, 0.84, 0.83], 0.82, 0.10, 0.015);
  t.rect(0, 0.36, 1, 0.80, { h: -0.10, col: [0.30, 0.30, 0.30], ro: 0.5, un: 1 });
  t.glass(0.012, 0.375, 0.488, 0.785); t.glass(0.512, 0.375, 0.988, 0.785);
  t.rect(0, 0.80, 1, 0.84, { h: 0.10, bev: 0.01 }).rect(0, 0.31, 1, 0.355, { h: 0.06, bev: 0.01 });
});
layer('grid', (t) => { // deep precast egg-crate
  t.fill([0.86, 0.86, 0.85], 0.86, 0.10, 0.015);
  t.rect(0.11, 0.13, 0.89, 0.89, { h: -0.30, bev: 0.05, mul: 0.62 });
  t.rect(0.17, 0.19, 0.83, 0.84, FR([0.35, 0.34, 0.32])); t.glass(0.185, 0.36, 0.49, 0.825); t.glass(0.51, 0.36, 0.815, 0.825);
  t.rect(0.185, 0.205, 0.815, 0.345, { h: -0.12, col: [0.40, 0.42, 0.44], un: 1, ro: 0.5 });
});
layer('curtain', (t) => { t.fill([0.32, 0.33, 0.34], 0.4, 0.04, 0); for (let i = 0; i < N * N; i++) t.un[i] = 1; t.glass(0.018, 0.20, 0.49, 0.985); t.glass(0.51, 0.20, 0.982, 0.985); t.rect(0.018, 0.015, 0.982, 0.185, { h: -0.04, col: [0.16, 0.18, 0.20], ro: 0.18, un: 0.6 }); });
layer('bronze', (t) => { t.fill([0.24, 0.17, 0.11], 0.35, 0.04, 0); for (let i = 0; i < N * N; i++) t.un[i] = 1; t.rect(0.02, 0.02, 0.98, 0.98, { h: -0.05, col: [0.20, 0.125, 0.07], ro: 0.12, gl: 0.9, un: 1 }); t.rect(0.49, 0, 0.51, 1, FR([0.25, 0.18, 0.12])); t.rect(0, 0.30, 1, 0.33, FR([0.25, 0.18, 0.12])); });
layer('office', (t) => {
  t.fill([0.86, 0.86, 0.85], 0.85, 0.10, 0.016);
  win(t, 0.14, 0.32, 0.86, 0.80, 3, 1, [0.62, 0.63, 0.64]);
  t.rect(0.08, 0.83, 0.92, 0.88, { h: 0.12, bev: 0.012 });
  t.rect(0.60, 0.33, 0.82, 0.46, { h: 0.10, bev: 0.02, col: [0.78, 0.78, 0.76], ro: 0.6, un: 1, gl: 0 });
  for (let i = 0; i < 6; i++) t.rect(0.62, 0.345 + i * 0.018, 0.74, 0.352 + i * 0.018, { mul: 0.45 });
});
// ---- Colaba, Girgaon, Crawford: chawls and mixed blocks ----
layer('chawl', (t) => { // timber verandah with a dark, lit gallery behind
  t.fill([0.80, 0.77, 0.70], 0.88, 0.2, 0.02);
  t.rect(0.05, 0.06, 0.95, 0.86, { h: -0.25, col: [0.13, 0.10, 0.075], ro: 0.9, un: 1, gl: 0.38 });
  louvres(t, 0.30, 0.10, 0.44, 0.70, WOOD, 16); louvres(t, 0.56, 0.10, 0.70, 0.70, WOOD, 16);
  rail(t, 0.06, 0.30, [0.34, 0.24, 0.16], 0.05, 0.016);
  t.rect(0, 0, 0.045, 0.9, { h: 0.08, col: WOOD, un: 1, ro: 0.7 }).rect(0.955, 0, 1, 0.9, { h: 0.08, col: WOOD, un: 1, ro: 0.7 });
  t.rect(0, 0.86, 1, 0.91, { h: 0.10, col: [0.36, 0.25, 0.16], un: 1, bev: 0.01 }).rect(0, 0, 1, 0.055, { h: 0.12, bev: 0.01, col: [0.62, 0.58, 0.50] });
});
layer('grille', (t) => { // boxed window grille, a/c, washing
  t.fill([0.84, 0.84, 0.82], 0.9, 0.2, 0.022);
  win(t, 0.20, 0.28, 0.80, 0.78, 3, 1, [0.55, 0.42, 0.28]);
  for (let x = 0.20; x <= 0.80; x += 0.05) t.rect(x - 0.004, 0.27, x + 0.004, 0.79, { h: 0.12, col: [0.40, 0.39, 0.36], un: 1, gl: 0, ro: 0.5 });
  for (const y of [0.28, 0.44, 0.62, 0.78]) t.rect(0.19, y - 0.004, 0.81, y + 0.004, { h: 0.12, col: [0.40, 0.39, 0.36], un: 1, gl: 0, ro: 0.5 });
  t.rect(0.14, 0.81, 0.86, 0.86, { h: 0.14, bev: 0.012 });
  const cl = [[0.62, 0.20, 0.18], [0.80, 0.76, 0.68], [0.20, 0.34, 0.52], [0.76, 0.56, 0.16], [0.28, 0.44, 0.32]];
  cl.forEach((c, i) => t.rect(0.22 + i * 0.115, 0.10 + (i % 2) * 0.04, 0.31 + i * 0.115, 0.265, { h: 0.05, col: c, un: 1, ro: 0.95, bev: 0.01 }));
});
layer('modern', (t) => {
  t.fill([0.88, 0.88, 0.87], 0.86, 0.12, 0.014);
  win(t, 0.10, 0.26, 0.62, 0.80, 2, 1, [0.70, 0.71, 0.72]);
  t.rect(0.06, 0.82, 0.66, 0.86, { h: 0.12, bev: 0.01 });
  win(t, 0.74, 0.50, 0.90, 0.78, 1, 1, [0.70, 0.71, 0.72]);
  t.rect(0.71, 0.24, 0.93, 0.40, { h: 0.12, bev: 0.02, col: [0.80, 0.80, 0.78], un: 1, ro: 0.6 }).circle(0.80, 0.32, 0.055, { mul: 0.45 });
  t.rect(0.69, 0, 0.70, 1, { h: 0.05, col: [0.55, 0.53, 0.50], un: 1 });
});
// ---- ground floors ----
layer('shop', (t) => { // glazed shopfront with stock on shelves
  t.fill([0.55, 0.54, 0.52], 0.7, 0.1, 0.01);
  t.rect(0.04, 0.03, 0.96, 0.78, { h: -0.12, col: [0.20, 0.15, 0.10], ro: 0.3, gl: 0.95, un: 1 });
  const S = [[0.70, 0.28, 0.20], [0.84, 0.66, 0.28], [0.26, 0.44, 0.60], [0.86, 0.84, 0.78], [0.36, 0.55, 0.34], [0.60, 0.30, 0.50]];
  let k = 3;
  for (const y of [0.16, 0.34, 0.52]) { t.rect(0.07, y - 0.012, 0.60, y, { col: [0.5, 0.42, 0.3], gl: 0.8, un: 1 }); for (let x = 0.08; x < 0.58; x += 0.045) { k = (k * 7 + 3) % 31; t.rect(x, y, x + 0.034, y + 0.05 + (k % 5) * 0.018, { col: S[k % 6], gl: 0.75, un: 1, ro: 0.5 }); } }
  t.rect(0.64, 0.03, 0.655, 0.78, FR(METAL)).rect(0.93, 0.03, 0.945, 0.78, FR(METAL)).rect(0.30, 0.03, 0.31, 0.78, FR(METAL));
  t.rect(0.02, 0.0, 0.98, 0.035, { h: 0.05, col: [0.35, 0.34, 0.33], un: 1 }).rect(0, 0.80, 1, 0.97, { h: 0.08, bev: 0.01, col: [0.30, 0.29, 0.28], un: 0.7 });
});
const front = (t, back) => { t.fill([0.55, 0.54, 0.52], 0.7, 0.1, 0.01); t.rect(0.03, 0.03, 0.97, 0.79, { h: -0.14, col: back, ro: 0.4, gl: 0.95, un: 1 }); };
const frame = (t) => { t.rect(0.02, 0, 0.98, 0.035, { h: 0.05, col: [0.35, 0.34, 0.33], un: 1, gl: 0 }).rect(0, 0.80, 1, 0.97, { h: 0.08, bev: 0.01, col: [0.30, 0.29, 0.28], un: 0.7, gl: 0 }); };
layer('shopb', (t) => { // cloth shop: bolts and hanging saris
  front(t, [0.30, 0.20, 0.13]); const S = [[0.46, 0.14, 0.16], [0.58, 0.38, 0.17], [0.17, 0.32, 0.32], [0.33, 0.15, 0.27], [0.66, 0.60, 0.47], [0.17, 0.22, 0.36], [0.28, 0.35, 0.20]];
  for (let i = 0; i < 12; i++) { const x = 0.07 + i * 0.071, c = S[(i * 5 + 2) % 7]; t.rect(x, 0.36 + ((i * 7) % 5) * 0.02, x + 0.062, 0.74, { col: c, gl: 0.7, un: 1, ro: 0.8, bev: 0.02, h: -0.06 }); t.rect(x, 0.40 + ((i * 7) % 5) * 0.02, x + 0.062, 0.425 + ((i * 7) % 5) * 0.02, { col: [0.86, 0.70, 0.34] }); }
  t.rect(0.06, 0.05, 0.94, 0.27, { col: [0.42, 0.28, 0.17], gl: 0.35, un: 1 }); for (let i = 0; i < 9; i++) t.rect(0.08 + i * 0.095, 0.27, 0.165 + i * 0.095, 0.32, { col: S[(i * 3) % 7], gl: 0.6 }); frame(t);
});
layer('shopc', (t) => { // eating house: tiled wall, menu board, tables, tube lights
  front(t, [0.62, 0.52, 0.36]); t.rect(0.03, 0.03, 0.97, 0.34, { col: [0.34, 0.50, 0.46], gl: 0.7, un: 1 }); for (let x = 0.07; x < 0.95; x += 0.06) t.rect(x, 0.03, x + 0.004, 0.34, { mul: 0.7 });
  t.rect(0.10, 0.70, 0.45, 0.72, { col: [1, 1, 0.95] }).rect(0.55, 0.70, 0.90, 0.72, { col: [1, 1, 0.95] }); t.rect(0.12, 0.44, 0.42, 0.65, { col: [0.10, 0.13, 0.11], gl: 0.4 }); for (let i = 0; i < 6; i++) t.rect(0.14, 0.46 + i * 0.03, 0.30 + ((i * 5) % 4) * 0.025, 0.47 + i * 0.03, { col: [0.9, 0.86, 0.7], gl: 0.9 });
  for (const x of [0.52, 0.74]) { t.rect(x, 0.20, x + 0.17, 0.225, { col: [0.82, 0.78, 0.70] }).rect(x + 0.08, 0.03, x + 0.09, 0.2, { col: DARK }); t.circle(x + 0.03, 0.33, 0.032, { col: [0.20, 0.12, 0.08], gl: 0.2 }).rect(x - 0.01, 0.10, x + 0.075, 0.30, { col: x > 0.6 ? [0.62, 0.62, 0.58] : [0.22, 0.32, 0.46], gl: 0.4 }); }
  t.rect(0.48, 0.03, 0.492, 0.79, FR(METAL)); frame(t);
});
layer('shopd', (t) => { // jeweller / chemist: bright counter, lit cabinets
  front(t, [0.72, 0.70, 0.64]); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = 0.07 + i * 0.22, y = 0.36 + j * 0.19; t.rect(x, y, x + 0.19, y + 0.165, { col: [0.88, 0.82, 0.66] }); for (let k = 0; k < 6; k++) t.circle(x + 0.03 + (k % 3) * 0.062, y + 0.045 + Math.floor(k / 3) * 0.075, 0.017, { col: (i + j) % 2 ? [0.70, 0.46, 0.12] : [0.26, 0.40, 0.36], gl: 0.8 }); }
  t.rect(0.05, 0.05, 0.95, 0.27, { col: [0.50, 0.12, 0.12], gl: 0.45 }).rect(0.05, 0.27, 0.95, 0.30, { col: [0.95, 0.93, 0.88] }); t.rect(0.60, 0.05, 0.614, 0.79, FR(METAL)); frame(t);
});
layer('roller', (t) => {
  t.fill([0.62, 0.61, 0.58], 0.8, 0.12, 0.012);
  t.rect(0.06, 0.02, 0.94, 0.80, { h: -0.08, col: [0.40, 0.43, 0.44], ro: 0.5, un: 1 });
  for (let i = 0; i < 26; i++) t.rect(0.07, 0.03 + i * 0.0295, 0.93, 0.045 + i * 0.0295, { h: -0.05, bev: 0.006, mul: 1.18 });
  t.rect(0.46, 0.05, 0.54, 0.065, { h: 0.02, col: DARK, un: 1 }).rect(0.02, 0.80, 0.98, 0.90, { h: 0.06, bev: 0.01, mul: 0.8 });
});
layer('door', (t) => { // building entrance
  t.fill([0.84, 0.83, 0.80], 0.86, 0.14, 0.02).ashlar(8, 4, 0.02, 0.10);
  t.rect(0.22, 0, 0.78, 0.84, { h: 0.10, bev: 0.014, mul: 1.06 }).rect(0.28, 0, 0.72, 0.62, { h: -0.12, col: WOOD, un: 1, ro: 0.55 });
  for (const x of [0.31, 0.52]) for (const y of [0.06, 0.34]) t.rect(x, y, x + 0.17, y + 0.22, { h: -0.08, bev: 0.012, mul: 1.25 });
  t.rect(0.28, 0.64, 0.72, 0.80, { h: -0.12, col: [0.06, 0.07, 0.08], gl: 1, un: 1, ro: 0.1 });
});

export function createFacadeTextures(noiseData) {
  const L = painters.length, A = new Uint8Array(N * N * 4 * L), B = new Uint8Array(N * N * 4 * L);
  const t = new Tile(noiseData);
  painters.forEach((fn, i) => { fn(t); t.pack(A, B, i * N * N * 4, 9); });
  const mk = (data, srgb) => {
    const x = new THREE.DataArrayTexture(data, N, N, L);
    x.format = THREE.RGBAFormat; x.type = THREE.UnsignedByteType;
    x.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    x.wrapS = x.wrapT = THREE.RepeatWrapping;
    x.minFilter = THREE.LinearMipmapLinearFilter; x.magFilter = THREE.LinearFilter;
    x.generateMipmaps = true; x.anisotropy = 8; x.needsUpdate = true;
    return x;
  };
  return { facA: mk(A, true), facB: mk(B, false) };
}

// ---------- fictional signboards: 4 columns × 16 rows of 512×128 ----------
const SIGNS = [
  ['SHREE GANESH STORES', 'श्री गणेश स्टोअर्स'], ['Café Lalbaug', 'EST. 1931'], ['BHARAT TAILORS', 'भारत टेलर्स'], ['NEW MOONLIGHT', 'RESTAURANT & BAR'],
  ['Sagar Sweets', 'सागर मिठाई'], ['PRAKASH OPTICIANS', 'प्रकाश चष्मेवाले'], ['Rustom & Sons', 'WATCHMAKERS'], ['ANAND BHAVAN', 'आनंद भवन • शुद्ध शाकाहारी'],
  ['कोकण वडा पाव', 'KOKAN VADA PAV'], ['MEHTA ELECTRICALS', 'मेहता इलेक्ट्रिकल्स'], ['Irani Tea House', 'चाय • बन मस्का'], ['STAR MEDICAL', 'स्टार मेडिकल  24 HRS'],
  ['LAXMI JEWELLERS', 'लक्ष्मी ज्वेलर्स'], ['The Harbour Bookshop', 'NEW & SECOND HAND'], ['ROYAL SHOES', 'रॉयल शूज़'], ['Zaveri Textiles', 'साड़ी • SAREES • SUITINGS'],
  ['HOTEL SEA BREEZE', 'हॉटेल सी ब्रीझ'], ['पुष्पा बुक डेपो', 'PUSHPA BOOK DEPOT'], ['Causeway Curios', 'ANTIQUES • BRASS • LAMPS'], ['DELUXE HAIR SALON', 'डिलक्स सलून'],
  ['SURYA TRAVELS', 'सूर्या ट्रॅव्हल्स'], ['Apna Kirana', 'अपना किराना'], ['BOMBAY FANS & LIGHTS', 'पंखे • बत्ती'], ['Fernandes Bakery', 'BREAD • CAKES • PAV'],
  ['मराठा खानावळ', 'MARATHA KHANAVAL'], ['CITY CAMERA HOUSE', 'सिटी कॅमेरा'], ['Juice Junction', 'ताज़ा रस'], ['PATIL & CO.', 'SHIPPING AGENTS'],
  ['GULMOHAR LODGE', 'गुलमोहर लॉज'], ['Noor Perfumes', 'नूर इत्र'], ['DINSHAW CHAMBERS', 'दिनशॉ चेंबर्स'], ['PAN SHOP', 'पान • बीड़ी • ठंडा'],
];
const PAL = [['#7a1414', '#ffe9b0'], ['#12355b', '#ffffff'], ['#f2c230', '#8a1010'], ['#0d4a35', '#f7edc8'], ['#f4efe2', '#a01818'], ['#1a1a1c', '#ffcf4a'], ['#c33d12', '#fff3d6'], ['#e9e4d2', '#143a6b'], ['#5a1d57', '#ffe6f0'], ['#0b6a74', '#ffffff']];
export function createSignAtlas() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024;
  const x = c.getContext('2d');
  SIGNS.forEach((s, i) => {
    const cx = (i % 4) * 512, cy = Math.floor(i / 4) * 128, [bg, fg] = PAL[(i * 7 + 3) % PAL.length];
    const g = x.createLinearGradient(0, cy, 0, cy + 128); g.addColorStop(0, bg); g.addColorStop(1, bg);
    x.fillStyle = g; x.fillRect(cx, cy, 512, 128);
    x.strokeStyle = fg; x.globalAlpha = 0.75; x.lineWidth = 4; x.strokeRect(cx + 9, cy + 9, 494, 110); x.globalAlpha = 1;
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    const f = i % 3 === 1 ? 'Georgia, serif' : i % 3 === 2 ? '"Trebuchet MS", "Nirmala UI", sans-serif' : '"Arial Black", "Nirmala UI", sans-serif';
    let sz = 54; do { x.font = `700 ${sz}px ${f}`; sz -= 2; } while (x.measureText(s[0]).width > 460 && sz > 18);
    x.fillText(s[0], cx + 256, cy + 50);
    sz = 32; do { x.font = `600 ${sz}px "Nirmala UI", "Mangal", "Segoe UI", sans-serif`; sz -= 2; } while (x.measureText(s[1]).width > 440 && sz > 12);
    x.fillText(s[1], cx + 256, cy + 96);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}
export const SIGN_COUNT = SIGNS.length;

// Second atlas: road-name plates, hoardings, landmark lettering, posters. 1024 × 1024.
export function createPlateAtlas(roadNames) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 2048;
  const x = c.getContext('2d'); x.fillStyle = '#222'; x.fillRect(0, 0, 1024, 2048);
  const map = new Map();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  roadNames.forEach((n, i) => { // 2 columns × 24 rows of 512×48
    const px = (i % 2) * 512, py = Math.floor(i / 2) * 48;
    x.fillStyle = '#0c2f7a'; x.fillRect(px, py, 512, 48); x.strokeStyle = '#fff'; x.lineWidth = 3; x.strokeRect(px + 4, py + 4, 504, 40);
    x.fillStyle = '#fff'; let sz = 30; do { x.font = `700 ${sz}px "Segoe UI", sans-serif`; sz--; } while (x.measureText(n).width > 480);
    x.fillText(n, px + 256, py + 26);
    map.set(n, [px / 1024, 1 - (py + 48) / 2048, 512 / 1024, 48 / 2048]);
  });
  const block = (key, py, h, draw) => { x.save(); x.beginPath(); x.rect(0, py, 1024, h); x.clip(); draw(py); x.restore(); map.set(key, [0, 1 - (py + h) / 2048, 1, h / 2048]); };
  const text = (s, font, X, Y, fill, spacing) => { x.fillStyle = fill; x.font = font; if (spacing) x.letterSpacing = spacing; x.fillText(s, X, Y); x.letterSpacing = '0px'; };
  block('EROS', 1200, 100, (y) => { x.fillStyle = '#5a0f12'; x.fillRect(0, y, 1024, 100); text('EROS', '900 86px "Arial Black", sans-serif', 512, y + 54, '#fff4d8', '90px'); });
  block('REGAL', 1300, 100, (y) => { x.fillStyle = '#10222e'; x.fillRect(0, y, 1024, 100); text('REGAL', '900 84px "Arial Black", sans-serif', 512, y + 54, '#ffd27a', '70px'); });
  block('METRO', 1400, 100, (y) => { x.fillStyle = '#6a1010'; x.fillRect(0, y, 1024, 100); text('METRO', '900 84px "Arial Black", sans-serif', 512, y + 54, '#ffe9c0', '70px'); });
  block('CHURCHGATE', 1500, 80, (y) => { x.fillStyle = '#f0ead8'; x.fillRect(0, y, 1024, 80); text('चर्चगेट  CHURCHGATE', '800 56px "Segoe UI", "Nirmala UI", sans-serif', 512, y + 43, '#b01818'); });
  block('WANKHEDE', 1580, 80, (y) => { x.fillStyle = '#0e2c58'; x.fillRect(0, y, 1024, 80); text('WANKHEDE STADIUM', '800 58px "Segoe UI", sans-serif', 512, y + 43, '#ffffff', '6px'); });
  block('AIR', 1660, 80, (y) => { x.fillStyle = '#7a1010'; x.fillRect(0, y, 1024, 80); text('SAGAR  AIRWAYS', '800 60px "Segoe UI", sans-serif', 512, y + 44, '#fff0d8'); });
  const ads = [['#f3b61f', '#7a0f0f', 'MONSOON SALE', 'ZAVERI TEXTILES • KALBADEVI'], ['#0c5a63', '#ffffff', 'TRAINS LATE?', 'CHAI IS ALWAYS ON TIME — IRANI TEA HOUSE'], ['#b4261c', '#fff2cf', 'पावसाळा', 'SAGAR SWEETS • गरम जलेबी'], ['#16203a', '#f6c453', 'RADIO KOLI 94.6', 'रात्रभर संगीत • ALL NIGHT']];
  ads.forEach((a, i) => { // four hoardings, 512×150 each
    const px = (i % 2) * 512, py = 1744 + Math.floor(i / 2) * 150;
    x.fillStyle = a[0]; x.fillRect(px, py, 512, 150);
    x.globalAlpha = 0.16; x.fillStyle = a[1]; for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(px + 430, py + 75, 20 + k * 24, 0, 7); x.lineWidth = 8; x.strokeStyle = a[1]; x.stroke(); } x.globalAlpha = 1;
    x.textAlign = 'left'; let sz = 56; do { x.font = `900 ${sz}px "Arial Black", "Nirmala UI", sans-serif`; sz--; } while (x.measureText(a[2]).width > 440);
    x.fillStyle = a[1]; x.fillText(a[2], px + 26, py + 62); sz = 26; do { x.font = `600 ${sz}px "Segoe UI", "Nirmala UI", sans-serif`; sz--; } while (x.measureText(a[3]).width > 460);
    x.fillText(a[3], px + 28, py + 114); x.textAlign = 'center';
    map.set(`ad${i}`, [px / 1024, 1 - (py + 150) / 2048, 0.5, 150 / 2048]);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return { tex: t, map };
}

// Leaf clusters and palm fronds for the instanced trees (alpha-tested). Left half leaves, right half frond.
export function createFoliageTexture(rng) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 512, 256);
  for (let i = 0; i < 330; i++) {
    const a = rng.next() * 6.283, r = Math.sqrt(rng.next()) * 108, px = 128 + Math.cos(a) * r, py = 128 + Math.sin(a) * r, s = 7 + rng.next() * 9;
    const v = 70 + rng.next() * 90; x.fillStyle = `rgb(${v * 0.62 | 0},${v | 0},${v * 0.34 | 0})`;
    x.save(); x.translate(px, py); x.rotate(rng.next() * 6.283); x.beginPath(); x.ellipse(0, 0, s, s * 0.42, 0, 0, 7); x.fill(); x.restore();
  }
  x.save(); x.translate(256, 0); // frond: midrib along x at y = 128
  for (let i = 0; i < 64; i++) {
    const u = i / 63, px = 6 + u * 244, l = 112 * Math.sin(Math.min(1, u * 1.35 + 0.12) * Math.PI) * 0.9 + 12;
    for (const s of [-1, 1]) { const v = 78 + rng.next() * 60; x.strokeStyle = `rgb(${v * 0.68 | 0},${v | 0},${v * 0.36 | 0})`; x.lineWidth = 4.2; x.beginPath(); x.moveTo(px, 128); x.quadraticCurveTo(px + 14, 128 + s * l * 0.5, px + 26 + rng.next() * 8, 128 + s * l); x.stroke(); }
  }
  x.strokeStyle = 'rgb(120,120,60)'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 128); x.lineTo(250, 128); x.stroke(); x.restore();
  // Bleed colour under the transparent texels so mips do not go black at the edges.
  const im = x.getImageData(0, 0, 512, 256), d = im.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) { d[i] = 58; d[i + 1] = 92; d[i + 2] = 34; }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer.slice(0)), 512, 256, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

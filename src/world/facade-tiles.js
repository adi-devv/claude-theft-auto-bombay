// Procedural facade tiles. Each tile is one bay × one floor, painted as a height field with
// albedo, roughness and a glass mask, then packed into two texture arrays:
//   A (sRGB) = albedo rgb, a = 1 where the building tint must not apply (wood, metal, glass)
//   B (linear) = normal xy, roughness, glass (panes that can light up at night)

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
    const h = this.h, at = (x, y) => h[(y & (N - 1)) * N + (x & (N - 1))];
    // Cheap occlusion: how far below the local average this texel sits.
    const blur = new Float32Array(N * N), t = new Float32Array(N * N), R = 9;
    for (let y = 0; y < N; y++) { let s = 0; for (let x = -R; x <= R; x++) s += at(x, y); for (let x = 0; x < N; x++) { t[y * N + x] = s / (2 * R + 1); s += at(x + R + 1, y) - at(x - R, y); } }
    for (let x = 0; x < N; x++) { let s = 0; for (let y = -R; y <= R; y++) s += t[(y & (N - 1)) * N + x]; for (let y = 0; y < N; y++) { blur[y * N + x] = s / (2 * R + 1); s += t[((y + R + 1) & (N - 1)) * N + x] - t[((y - R) & (N - 1)) * N + x]; } }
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
layer('ashlar', (t) => t.fill([0.84, 0.84, 0.84], 0.88, 0.09, 0.020).ashlar(8, 4, 0.03, 0.02));
layer('rustic', (t) => { t.fill([0.82, 0.82, 0.82], 0.92, 0.13, 0.035).ashlar(5, 2, 0.09, 0.02, 0.014); });
layer('brick', (t) => t.fill([0.80, 0.80, 0.80], 0.9, 0.2, 0.03).ashlar(28, 8, 0.02, 0.2, 0.003));
layer('banded', (t) => { // polychrome stone: buff with red-stone courses
  t.fill([0.86, 0.84, 0.80], 0.88, 0.09, 0.018);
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
// Shop interiors: seen through a modelled opening, so they paint only the back wall.
const rnd = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const inside = (t, back, gl = 0.9) => { t.fill(back, 0.75, 0.10, 0.006); t.rect(0, 0, 1, 1, { gl, un: 1 }); };
// A shelf packed with goods: every item gets its own height, shade, label and shadow gap.
function shelf(t, R, x0, x1, y, h, cols, wMin, wMax, o = {}) {
  t.rect(x0, y - 0.014, x1, y, { col: o.board || [0.34, 0.24, 0.15], h: 0.03, gl: 0.55 }).rect(x0, y - 0.024, x1, y - 0.014, { mul: 0.45 });
  t.rect(x0, y, x1, y + h, { mul: 0.42 });
  for (let x = x0 + 0.004; x < x1 - wMin;) {
    const w = Math.min(x1 - x - 0.002, wMin + (wMax - wMin) * R()), k = 0.6 + 0.4 * R(), c = cols[Math.floor(R() * cols.length)], q = 0.72 + 0.4 * R(), top = y + h * k * 0.92;
    t.rect(x, y, x + w - 0.002, top, { col: c.map((v) => v * q), gl: 0.8, h: -0.03 + R() * 0.03, bev: 0.004, ro: 0.55 });
    if (o.label && w > 0.012) { const ly = y + (top - y) * (0.3 + 0.2 * R()); t.rect(x + w * 0.14, ly, x + w * 0.8, ly + (top - y) * 0.26, { col: R() < 0.5 ? [0.86, 0.83, 0.74] : [0.80, 0.62, 0.20], gl: 0.9 }); }
    if (o.folds) for (let f = y + 0.006; f < top - 0.004; f += 0.0105) { const d = cols[Math.floor(R() * cols.length)], m = 0.6 + 0.5 * R(); t.rect(x, f, x + w - 0.003, f + 0.0075, { col: d.map((v) => v * m), gl: 0.8, h: 0.01, bev: 0.002 }); }
    x += w + (R() < 0.06 ? wMin * 0.6 : 0);
  }
}
const PACK = [[0.62, 0.16, 0.12], [0.72, 0.52, 0.14], [0.18, 0.34, 0.42], [0.60, 0.57, 0.48], [0.24, 0.40, 0.22], [0.52, 0.30, 0.14], [0.70, 0.66, 0.58], [0.35, 0.16, 0.24]];
const SILK = [[0.52, 0.10, 0.16], [0.62, 0.34, 0.12], [0.10, 0.28, 0.32], [0.34, 0.10, 0.30], [0.70, 0.62, 0.46], [0.12, 0.16, 0.36], [0.24, 0.34, 0.16], [0.66, 0.24, 0.34], [0.58, 0.48, 0.22]];
layer('shop', (t) => { // provision store
  const R = rnd(11); inside(t, [0.36, 0.30, 0.22]);
  for (let i = 0; i < 6; i++) shelf(t, R, 0.03, 0.97, 0.30 + i * 0.112, 0.092, PACK, 0.018, 0.05, { label: true });
  shelf(t, R, 0.03, 0.97, 0.05, 0.20, [[0.52, 0.42, 0.26], [0.60, 0.52, 0.36], [0.44, 0.34, 0.22]], 0.09, 0.15);
});
layer('shopb', (t) => { // saris and suitings, folded in cubby holes
  const R = rnd(23); inside(t, [0.44, 0.34, 0.24]);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) shelf(t, R, 0.03 + j * 0.24, 0.255 + j * 0.24, 0.32 + i * 0.135, 0.118, SILK, 0.10, 0.12, { folds: true });
  for (let j = 0; j < 9; j++) { const x = 0.04 + j * 0.105, c = SILK[(j * 4 + 1) % 9]; t.rect(x, 0.03, x + 0.085, 0.27, { col: c, gl: 0.7, h: 0.02, bev: 0.02 }); for (let k = 0; k < 5; k++) t.rect(x + 0.008 + k * 0.016, 0.03, x + 0.013 + k * 0.016, 0.27, { mul: 0.72 }); t.rect(x, 0.05, x + 0.085, 0.075, { col: [0.72, 0.54, 0.20], gl: 0.7 }); }
});
layer('shopc', (t) => { // eating house: glazed tiles, mirrors, bentwood chairs
  const R = rnd(37); inside(t, [0.66, 0.58, 0.44]);
  t.rect(0, 0.02, 1, 0.38, { col: [0.40, 0.52, 0.47] }); for (let x = 0; x < 1; x += 0.0417) t.rect(x, 0.02, x + 0.003, 0.38, { mul: 0.72, h: -0.01 }); for (let y = 0.02; y < 0.38; y += 0.045) t.rect(0, y, 1, y + 0.003, { mul: 0.72, h: -0.01 });
  t.rect(0, 0.38, 1, 0.40, { col: [0.30, 0.16, 0.10] });
  for (const x of [0.06, 0.38, 0.70]) { t.rect(x, 0.46, x + 0.24, 0.78, { col: [0.26, 0.16, 0.09], h: 0.03 }).rect(x + 0.014, 0.474, x + 0.226, 0.766, { col: [0.40, 0.42, 0.40], ro: 0.12 }); for (let i = 0; i < 7; i++) t.rect(x + 0.03, 0.51 + i * 0.033, x + 0.07 + R() * 0.12, 0.519 + i * 0.033, { col: [0.80, 0.76, 0.62] }); }
  for (const x of [0.10, 0.44, 0.76]) {
    t.rect(x - 0.05, 0.205, x + 0.13, 0.225, { col: [0.78, 0.76, 0.72], h: 0.04 }).rect(x + 0.036, 0.03, x + 0.046, 0.205, { col: DARK });
    for (const d of [-0.085, 0.15]) t.rect(x + d, 0.13, x + d + 0.045, 0.145, { col: WOOD }).rect(x + d, 0.03, x + d + 0.006, 0.29, { col: WOOD }).rect(x + d + 0.039, 0.03, x + d + 0.045, 0.29, { col: WOOD }).rect(x + d, 0.255, x + d + 0.045, 0.29, { col: WOOD });
  }
});
layer('shopd', (t) => { // chemist, optician, jeweller: glass cabinets
  const R = rnd(53); inside(t, [0.74, 0.72, 0.66]);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) shelf(t, R, 0.03 + j * 0.32, 0.33 + j * 0.32, 0.36 + i * 0.095, 0.072, [[0.78, 0.77, 0.72], [0.70, 0.74, 0.76], [0.74, 0.58, 0.24], [0.50, 0.24, 0.20], [0.28, 0.42, 0.46], [0.82, 0.80, 0.70]], 0.012, 0.03, { board: [0.62, 0.62, 0.60] });
  t.rect(0.02, 0.03, 0.98, 0.28, { col: [0.34, 0.20, 0.12], h: 0.05 }).rect(0.03, 0.14, 0.97, 0.265, { col: [0.62, 0.60, 0.52], gl: 0.95 });
  for (let i = 0; i < 34; i++) { const x = 0.045 + i * 0.027; t.rect(x, 0.16, x + 0.017, 0.18 + R() * 0.05, { col: R() < 0.6 ? [0.74, 0.54, 0.18] : [0.40, 0.12, 0.14], gl: 0.9 }); }
});
layer('shope', (t) => { // books
  const R = rnd(71); inside(t, [0.28, 0.20, 0.13]);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) shelf(t, R, 0.02 + j * 0.325, 0.33 + j * 0.325, 0.05 + i * 0.112, 0.094, [...PACK, [0.16, 0.12, 0.10], [0.30, 0.10, 0.08], [0.12, 0.20, 0.16]], 0.007, 0.018);
});
layer('shopf', (t) => { // curios, lamps, shoes, fans
  const R = rnd(97); inside(t, [0.50, 0.42, 0.32]);
  for (let i = 0; i < 5; i++) {
    const y = 0.10 + i * 0.165; t.rect(0.02, y - 0.012, 0.98, y, { col: [0.30, 0.20, 0.12], h: 0.03 }).rect(0.02, y, 0.98, y + 0.14, { mul: 0.6 });
    for (let x = 0.05; x < 0.93;) {
      const w = 0.03 + R() * 0.045, q = 0.6 + R() * 0.5, cc = (R() < 0.55 ? [0.66, 0.46, 0.16] : PACK[Math.floor(R() * 8)]).map((v) => v * q), k = R();
      if (k < 0.45) t.rect(x + w * 0.35, y, x + w * 0.65, y + 0.03, { col: cc }).circle(x + w / 2, y + 0.03 + w * 0.45, w * 0.46, { col: cc, h: 0.04, bev: 0.012, ro: 0.3 }).rect(x + w * 0.38, y + 0.03 + w * 0.8, x + w * 0.62, y + 0.05 + w, { col: cc });
      else if (k < 0.75) t.arch(x + w / 2, y, w * 0.8, y + 0.045, 0.7, { col: cc, h: 0.03, bev: 0.01, ro: 0.35 });
      else t.rect(x, y, x + w, y + 0.05 + R() * 0.06, { col: cc, h: 0.02, bev: 0.006 }).rect(x + 0.006, y + 0.02, x + w - 0.006, y + 0.034, { col: [0.84, 0.80, 0.70] });
      x += w + 0.012;
    }
  }
});
layer('shopg', (t) => { // music: guitars on the wall, record sleeves in browsers
  const R = rnd(113); inside(t, [0.46, 0.36, 0.26]);
  for (let i = 0; i < 7; i++) {
    const x = 0.08 + i * 0.14, c = [[0.66, 0.36, 0.12], [0.50, 0.12, 0.08], [0.78, 0.58, 0.28], [0.10, 0.09, 0.09]][i % 4], o = { col: c, h: 0.05, bev: 0.012, ro: 0.25, gl: 0.85 }, neck = { col: [0.22, 0.13, 0.08], h: 0.05, gl: 0.7 };
    t.circle(x, 0.545, 0.050, o).circle(x, 0.620, 0.037, o).rect(x - 0.030, 0.56, x + 0.030, 0.61, o).circle(x, 0.585, 0.015, { col: DARK, gl: 0.3 }).rect(x - 0.007, 0.60, x + 0.007, 0.80, neck).rect(x - 0.013, 0.80, x + 0.013, 0.85, neck).rect(x - 0.016, 0.517, x + 0.016, 0.525, { col: DARK, gl: 0.4 });
  }
  for (let i = 0; i < 9; i++) { const x = 0.05 + i * 0.102; t.rect(x, 0.885, x + 0.086, 0.975, { col: PACK[Math.floor(R() * 8)], gl: 0.8 }).circle(x + 0.043, 0.93, 0.030, { col: R() < 0.5 ? DARK : [0.80, 0.74, 0.58], gl: 0.8 }).circle(x + 0.043, 0.93, 0.009, { col: [0.74, 0.30, 0.16], gl: 0.9 }); }
  for (const y of [0.06, 0.26]) shelf(t, R, 0.03, 0.97, y, 0.17, [...PACK, [0.80, 0.77, 0.68]], 0.055, 0.075, { label: true });
});
layer('shoph', (t) => { // chemist: white cabinets of cartons and bottles, a green cross, a counter
  const R = rnd(131), board = [0.58, 0.62, 0.60], BROWN = [0.52, 0.28, 0.12], CROSS = { col: [0.05, 0.42, 0.18], gl: 1 }; inside(t, [0.56, 0.60, 0.56], 0.7);
  for (let i = 0; i < 5; i++) for (const [a, b] of [[0.03, 0.35], [0.65, 0.97]]) shelf(t, R, a, b, 0.36 + i * 0.115, 0.09, [[0.84, 0.84, 0.80], [0.70, 0.80, 0.84], [0.84, 0.66, 0.60], [0.66, 0.80, 0.66], BROWN, [0.86, 0.80, 0.56]], 0.014, 0.036, { board, label: true });
  for (let i = 0; i < 3; i++) shelf(t, R, 0.38, 0.62, 0.36 + i * 0.10, 0.08, [BROWN, [0.20, 0.36, 0.22], [0.84, 0.84, 0.80]], 0.014, 0.024, { board });
  t.rect(0.39, 0.69, 0.61, 0.95, { col: [0.72, 0.74, 0.70], gl: 0.7 }).rect(0.47, 0.72, 0.53, 0.92, CROSS).rect(0.42, 0.79, 0.58, 0.85, CROSS);
  t.rect(0.02, 0.03, 0.98, 0.28, { col: [0.76, 0.80, 0.78], h: 0.05 }).rect(0.04, 0.08, 0.96, 0.24, { col: [0.50, 0.58, 0.58], gl: 0.9 });
  for (let i = 0; i < 24; i++) { const x = 0.05 + i * 0.038; t.rect(x, 0.09, x + 0.028, 0.13 + R() * 0.07, { col: [[0.84, 0.82, 0.76], [0.68, 0.24, 0.18], [0.24, 0.44, 0.60]][Math.floor(R() * 3)], gl: 0.9 }); }
});
layer('lodge', (t) => { // glazed double doors with a reception desk and key board behind
  const R = rnd(151), TEAK = [0.34, 0.20, 0.11], F = { h: 0.0, col: TEAK, un: 1, gl: 0, ro: 0.4 }; t.fill([0.84, 0.83, 0.80], 0.86, 0.14, 0.02).ashlar(8, 4, 0.02, 0.10);
  t.rect(0.10, 0, 0.90, 0.95, { h: 0.08, bev: 0.012, mul: 1.06 }).rect(0.14, 0, 0.86, 0.91, { h: -0.06, col: TEAK, un: 1, ro: 0.45 });
  t.rect(0.16, 0.08, 0.84, 0.89, { h: -0.12, col: [0.64, 0.55, 0.38], gl: 0.8, un: 1, ro: 0.3 });
  t.rect(0.16, 0.08, 0.84, 0.13, { col: [0.36, 0.14, 0.10], gl: 0.7 }).rect(0.42, 0.13, 0.84, 0.36, { col: [0.40, 0.24, 0.13], gl: 0.75 }).rect(0.42, 0.35, 0.84, 0.375, { col: [0.62, 0.44, 0.26], gl: 0.85 }).rect(0.52, 0.45, 0.80, 0.68, { col: [0.30, 0.18, 0.10], gl: 0.75 });
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = 0.535 + i * 0.043, y = 0.465 + j * 0.052; t.rect(x, y, x + 0.032, y + 0.035, { col: [0.56, 0.40, 0.22], gl: 0.8 }).rect(x + 0.013, y + 0.005, x + 0.020, y + 0.027, { col: R() < 0.7 ? [0.86, 0.68, 0.26] : TEAK, gl: 0.9 }); }
  t.circle(0.30, 0.60, 0.055, { col: [0.88, 0.86, 0.78], gl: 0.95 }).rect(0.297, 0.60, 0.303, 0.645, { col: DARK, gl: 0.4 }).rect(0.30, 0.597, 0.33, 0.603, { col: DARK, gl: 0.4 }).rect(0.20, 0.13, 0.38, 0.27, { col: [0.16, 0.34, 0.36], gl: 0.7 }).rect(0.20, 0.25, 0.38, 0.38, { col: [0.20, 0.42, 0.44], gl: 0.75 });
  for (const [a, b] of [[0.14, 0.175], [0.475, 0.525], [0.825, 0.86]]) t.rect(a, 0, b, 0.91, F);
  for (const [a, b] of [[0, 0.09], [0.73, 0.77], [0.88, 0.91]]) t.rect(0.14, a, 0.86, b, F);
  t.rect(0.497, 0, 0.503, 0.73, { h: -0.05, mul: 0.4 }); for (const x of [0.462, 0.532]) t.rect(x, 0.34, x + 0.008, 0.48, { h: 0.06, col: [0.78, 0.60, 0.24], un: 1, gl: 0, ro: 0.25 });
});
layer('glazed', (t) => { // plate glass in a teak or steel frame, dim interior behind
  t.fill([0.42, 0.30, 0.19], 0.45, 0.14, 0.01); t.rect(0, 0, 1, 1, { un: 1 });
  for (const [a, b] of [[0.03, 0.485], [0.515, 0.97]]) t.rect(a, 0.03, b, 0.74, { h: -0.10, col: [0.09, 0.085, 0.075], ro: 0.06, gl: 1, un: 1 }).rect(a, 0.78, b, 0.97, { h: -0.10, col: [0.10, 0.10, 0.09], ro: 0.06, gl: 1, un: 1 });
});
layer('container', (t) => {
  t.fill([0.80, 0.80, 0.80], 0.6, 0.10, 0.006);
  for (let i = 0; i < 16; i++) t.rect(i / 16 + 0.012, 0.04, i / 16 + 0.040, 0.96, { h: -0.05, bev: 0.008, mul: 0.86 });
  t.rect(0, 0, 1, 0.04, { h: 0.04, mul: 0.8 }).rect(0, 0.96, 1, 1, { h: 0.04, mul: 0.9 });
});
layer('roller', (t) => {
  t.fill([0.62, 0.61, 0.58], 0.8, 0.12, 0.012);
  t.rect(0.06, 0.02, 0.94, 0.80, { h: -0.08, col: [0.66, 0.68, 0.68], ro: 0.5, un: 0.2 });
  for (let i = 0; i < 26; i++) t.rect(0.07, 0.03 + i * 0.0295, 0.93, 0.045 + i * 0.0295, { h: -0.05, bev: 0.006, mul: 1.18 });
  t.rect(0.46, 0.05, 0.54, 0.065, { h: 0.02, col: DARK, un: 1 }).rect(0.02, 0.80, 0.98, 0.90, { h: 0.06, bev: 0.01, mul: 0.8 });
});
// Advertisements painted straight on to a wall and left to the sun: two to a tile, one above the other.
// Bare wall keeps the building's own tint; the letters are cut from a small canvas.
const ADS = {
  mural: [['#c9a227', '#7a1712', 'SAGAR SWEETS', 'गरम जलेबी • रोज ताजी'], ['#1d4f7a', '#f2ead2', 'KOLI SOAP', 'कोळी साबण — कपडे चकाचक']],
  muralb: [['#8a2218', '#f6e3b0', 'चाय  CHAI', 'IRANI TEA HOUSE'], [null, '#8e1b14', 'STICK NO BILLS', 'जाहिरात लावू नये']],
};
for (const name in ADS) layer(name, (t) => {
  t.fill([0.88, 0.88, 0.88], 0.86, 0.10, 0.018);
  const c = typeof OffscreenCanvas === 'undefined' ? null : new OffscreenCanvas(N, N), x = c?.getContext('2d', { willReadFrequently: true }); if (!x) return;
  ADS[name].forEach(([bg, fg, a, b], k) => {
    const y = k * 128, fit = (s, w, size, font) => { do x.font = `${w} ${size--}px ${font}`; while (x.measureText(s).width > 212 && size > 10); };
    if (bg) { x.fillStyle = bg; x.fillRect(5, y + 7, 246, 114); x.strokeStyle = fg; x.lineWidth = 2; x.strokeRect(11, y + 13, 234, 102); }
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    fit(a, 900, 52, '"Arial Black", "Nirmala UI", sans-serif'); x.fillText(a, 128, y + 50); fit(b, 700, 24, '"Nirmala UI", "Segoe UI", sans-serif'); x.fillText(b, 128, y + 91);
  });
  const d = x.getImageData(0, 0, N, N).data;
  for (let y = 0; y < N; y++) for (let u = 0; u < N; u++) {
    const i = y * N + u, j = ((N - 1 - y) * N + u) * 4, g = t.n[i * 4 + 3] / 255, f = (d[j + 3] / 255) * (0.92 - 0.75 * sstep(0.56, 0.72, (t.n[i * 4] / 255) * 0.75 + g * 0.25)); if (f <= 0) continue;
    for (let k = 0; k < 3; k++) t.c[i * 3 + k] += ((d[j + k] / 255) * (0.9 + 0.2 * g) - t.c[i * 3 + k]) * f; t.un[i] = f;
  }
});
layer('door', (t) => { // building entrance
  t.fill([0.84, 0.83, 0.80], 0.86, 0.14, 0.02).ashlar(8, 4, 0.02, 0.10);
  t.rect(0.22, 0, 0.78, 0.84, { h: 0.10, bev: 0.014, mul: 1.06 }).rect(0.28, 0, 0.72, 0.62, { h: -0.12, col: WOOD, un: 1, ro: 0.55 });
  for (const x of [0.31, 0.52]) for (const y of [0.06, 0.34]) t.rect(x, y, x + 0.17, y + 0.22, { h: -0.08, bev: 0.012, mul: 1.25 });
  t.rect(0.28, 0.64, 0.72, 0.80, { h: -0.12, col: [0.06, 0.07, 0.08], gl: 1, un: 1, ro: 0.1 });
});


export { N as TILE };
export const TILE_COUNT = painters.length;
// Paints layers from..to into fresh arrays (on the main thread or in a worker).
export function paintTiles(noise, from = 0, to = painters.length) {
  const A = new Uint8Array(N * N * 4 * (to - from)), B = new Uint8Array(A.length), t = new Tile(noise);
  for (let i = from; i < to; i++) { painters[i](t); t.pack(A, B, (i - from) * N * N * 4, 9); }
  return { A, B, from };
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) self.onmessage = (e) => { const r = paintTiles(e.data.noise, e.data.from, e.data.to); self.postMessage(r, [r.A.buffer, r.B.buffer]); };

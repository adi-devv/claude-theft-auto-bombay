// The coach of a Mumbai local seen close up: closed sides with barred windows and open doorways,
// and the inside a rider sees (benches, grab handles, caged fans, luggage racks, worn floor).
// One atlas and one material for both liveries. Used by src/ai/trains.js. Model faces −z.
import * as THREE from 'three';

export const DIM = { L: 18.9, FLOOR: 0.68, HALF: 1.6, DOORS: [-6.2, 0, 6.2], DOOR_W: 1.5 };
const { L, FLOOR, HALF, DOORS, DOOR_W } = DIM, INNER = HALF - 0.075, CEIL = 3.3, SILL = 1.56, HEADER = 2.66, DOOR_TOP = 2.86;

// The stretches of side wall between doorways.
export const BAYS = (() => {
  const out = []; let z = -L / 2;
  for (const d of DOORS) { out.push([z, d - DOOR_W / 2]); z = d + DOOR_W / 2; }
  out.push([z, L / 2]);
  return out;
})();
// Cross benches [z, facing]: f = +1 looks towards +z. The first one past a doorway (+1.25) is where the player sits.
export const BENCHES = (() => {
  const out = [];
  for (const d of [DOORS[0], DOORS[1]]) for (const [o, f] of [[1.25, 1], [2.78, -1], [3.42, 1], [4.95, -1]]) out.push([d + o, f]);
  out.push([DOORS[2] + 1.25, 1], [DOORS[2] + 2.86, -1], [DOORS[0] - 1.25, -1], [DOORS[0] - 2.86, 1]);
  return out;
})();

// ---------- atlas ---------- region: [px x, px y, px w, px h, metres w, metres h]
const R = {
  floor: [0, 0, 512, 512, 3.2, 3.2], wall: [512, 0, 512, 256, 2.4, 1.2], ceil: [0, 512, 512, 256, 3.2, 1.6],
  seat: [512, 256, 256, 128, 1, 0.5], back: [512, 384, 256, 128, 1, 0.6], ads: [768, 256, 256, 256, 1, 1],
  skin: [512, 512, 512, 256, 2.4, 1.2], low: [0, 768, 512, 256, 2.4, 0.9], steel: [512, 768, 256, 128, 1, 0.5],
  plain: [768, 768, 256, 128, 2, 1], text: [512, 896, 512, 128, 2.4, 0.6],
};
function atlas(rand) {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const g = c.getContext('2d'), rr = (a, b) => a + (b - a) * rand();
  const area = (k, fill, fn) => { const [x, y, w, h] = R[k]; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); g.fillStyle = fill; g.fillRect(0, 0, w, h); fn(w, h); g.restore(); };
  const specks = (w, h, n, cols, r) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[(rand() * cols.length) | 0]; g.fillRect(rr(0, w), rr(0, h), rr(0.6, r), rr(0.6, r)); } };
  const stains = (w, h, n, col, r) => { for (let i = 0; i < n; i++) { const x = rr(0, w), y = rr(0, h), q = rr(r * 0.3, r), G = g.createRadialGradient(x, y, 0, x, y, q); G.addColorStop(0, col); G.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = G; g.fillRect(x - q, y - q, q * 2, q * 2); } };
  const streaks = (w, h, n, col, len) => { for (let i = 0; i < n; i++) { const x = rr(0, w), y = rr(0, h * 0.4), q = rr(len * 0.3, len), G = g.createLinearGradient(0, y, 0, y + q); G.addColorStop(0, col); G.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = G; g.fillRect(x, y, rr(1, 6), q); } };
  const rivets = (x0, x1, y, step) => { for (let x = x0; x < x1; x += step) { g.fillStyle = 'rgba(40,40,40,.45)'; g.beginPath(); g.arc(x, y + 0.8, 2, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x, y - 0.4, 1.2, 0, 7); g.fill(); } };
  area('floor', '#6c6a62', (w, h) => { // speckled vinyl, trodden darker down the gangway (the middle of the sheet)
    specks(w, h, 9000, ['#837f73', '#5b5a54', '#96907f', '#4c4b47'], 2.6);
    const G = g.createLinearGradient(0, 0, w, 0); for (const [o, a] of [[0, 0.32], [0.16, 0.05], [0.4, 0.2], [0.5, 0.26], [0.6, 0.2], [0.84, 0.05], [1, 0.32]]) G.addColorStop(o, `rgba(34,28,20,${a})`); g.fillStyle = G; g.fillRect(0, 0, w, h);
    stains(w, h, 26, 'rgba(38,28,18,.3)', 48); stains(w, h, 10, 'rgba(205,195,170,.16)', 60);
    for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(${rand() < 0.5 ? '25,22,18' : '190,184,168'},${rr(0.12, 0.3)})`; g.lineWidth = rr(0.6, 1.8); g.beginPath(); const x = rr(80, w - 80), y = rr(0, h); g.moveTo(x, y); g.quadraticCurveTo(x + rr(-20, 20), y + rr(-10, 10), x + rr(-46, 46), y + rr(-26, 26)); g.stroke(); }
    g.fillStyle = 'rgba(30,28,24,.7)'; g.fillRect(0, 0, w, 3); for (const x of [150, 360]) g.fillRect(x, 0, 2.5, h); rivets(12, w, 9, 32);
  });
  area('wall', '#dcd9c6', (w, h) => { // cream laminate, aluminium cover strips
    specks(w, h, 2600, ['#cfcbb5', '#e6e3d3', '#c6c3b0'], 2); stains(w, h, 12, 'rgba(110,88,50,.13)', 60); streaks(w, h, 14, 'rgba(95,72,40,.16)', 130);
    for (const x of [0, w / 2]) { g.fillStyle = '#a9aca9'; g.fillRect(x, 0, 11, h); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 1.5, 0, 2, h); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 11, 0, 2, h); for (let y = 14; y < h; y += 34) { g.fillStyle = 'rgba(40,40,40,.6)'; g.beginPath(); g.arc(x + 6, y, 1.8, 0, 7); g.fill(); } }
    const G = g.createLinearGradient(0, h * 0.55, 0, h); G.addColorStop(0, 'rgba(70,52,30,0)'); G.addColorStop(1, 'rgba(70,52,30,.24)'); g.fillStyle = G; g.fillRect(0, 0, w, h);
  });
  area('ceil', '#e3e1d4', (w, h) => {
    specks(w, h, 900, ['#d5d2c2', '#efede2'], 2); stains(w, h, 9, 'rgba(120,95,55,.14)', 70);
    g.fillStyle = 'rgba(40,40,36,.55)'; for (let x = 8; x < w; x += 9) for (const y of [118, 127, 136]) { g.beginPath(); g.arc(x, y, 1.9, 0, 7); g.fill(); } // vent strip
    g.fillStyle = '#a6a8a4'; g.fillRect(0, 0, w, 8); g.fillRect(0, 104, w, 4); g.fillRect(0, 146, w, 4); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 8, w, 2); rivets(10, w, 4, 30);
  });
  const cushion = (w, h, back) => {
    for (let i = 0; i < 3; i++) { const x = (i + 0.5) * w / 3, G = g.createRadialGradient(x, h * (back ? 0.45 : 0.55), 4, x, h * 0.5, w * 0.2); G.addColorStop(0, 'rgba(255,255,255,.26)'); G.addColorStop(0.7, 'rgba(255,255,255,.05)'); G.addColorStop(1, 'rgba(0,0,0,.34)'); g.fillStyle = G; g.fillRect(i * w / 3, 0, w / 3, h); g.fillStyle = 'rgba(0,0,0,.42)'; g.fillRect(i * w / 3 - 1, 0, 2.5, h); }
    specks(w, h, 500, ['rgba(255,255,255,.12)', 'rgba(0,0,0,.14)'], 2.4);
    for (let i = 0; i < 14; i++) { g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 0.8; g.beginPath(); const x = rr(0, w), y = rr(0, h); g.moveTo(x, y); g.lineTo(x + rr(-26, 26), y + rr(-8, 8)); g.stroke(); }
  };
  area('seat', '#b9b9b9', (w, h) => { cushion(w, h, false); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, h - 5, w, 3); });
  area('back', '#b2b2b2', (w, h) => { cushion(w, h, true); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(0, 1, w, 4); });
  area('ads', '#f2efe4', (w) => { // four strips over the windows; every business is made up
    const row = (i, bg) => { g.fillStyle = bg; g.fillRect(2, i * 64 + 2, w - 4, 60); g.textBaseline = 'middle'; g.textAlign = 'center'; };
    row(0, '#fbfaf4'); g.strokeStyle = '#5b2c86'; g.lineWidth = 4; g.beginPath(); g.moveTo(16, 44); g.lineTo(w - 16, 44); g.stroke();
    for (let i = 0; i < 12; i++) { const x = 16 + i * (w - 40) / 11; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, 44, 4, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 1.6; g.stroke(); g.fillStyle = '#555'; g.save(); g.translate(x + 2, 36); g.rotate(-0.9); g.fillRect(0, -1.5, 18 + (i * 7) % 11, 3); g.restore(); }
    row(1, '#c3261d'); g.fillStyle = '#fff'; g.font = 'bold 21px "Nirmala UI", sans-serif'; g.fillText('दरवाज़े से दूर रहें', w / 2, 84); g.font = 'bold 14px sans-serif'; g.fillText('KEEP CLEAR OF THE DOOR', w / 2, 110, w - 20);
    row(2, '#f1b51c'); g.fillStyle = '#6d1508'; g.font = 'bold 25px Georgia, serif'; g.fillText('Hornbill Chai', w / 2, 151); g.font = 'bold 14px "Nirmala UI", sans-serif'; g.fillText('कड़क!  STRONG SINCE MORNING', w / 2, 176, w - 16);
    row(3, '#0f6b5c'); g.fillStyle = '#fff'; g.font = 'bold 20px sans-serif'; g.fillText('SPOKEN ENGLISH', w / 2, 214); g.font = '15px sans-serif'; g.fillText('30 days · Pinto Classes', w / 2, 238);
  });
  area('skin', '#f4f4f2', (w, h) => { stains(w, h, 16, 'rgba(105,85,60,.12)', 80); streaks(w, h, 34, 'rgba(80,62,42,.2)', 200); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, 0, 2.5, h); g.fillRect(w / 2, 0, 2.5, h); rivets(12, w, 10, 24); rivets(12, w, h - 10, 24); });
  area('low', '#ececec', (w, h) => { stains(w, h, 12, 'rgba(80,45,20,.22)', 60); streaks(w, h, 30, 'rgba(60,40,24,.3)', 150); const G = g.createLinearGradient(0, h * 0.4, 0, h); G.addColorStop(0, 'rgba(70,48,30,0)'); G.addColorStop(1, 'rgba(70,48,30,.6)'); g.fillStyle = G; g.fillRect(0, 0, w, h); for (const y of [70, 140, 200]) { g.fillStyle = 'rgba(0,0,0,.24)'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, y - 3, w, 2.5); } });
  area('steel', '#c4c7c8', (w, h) => { for (let y = 0; y < h; y++) { g.fillStyle = `rgba(${rand() < 0.5 ? '255,255,255' : '30,34,38'},${rr(0, 0.14)})`; g.fillRect(0, y, w, 1); } stains(w, h, 6, 'rgba(60,45,30,.2)', 40); });
  area('plain', '#f6f6f6', (w, h) => { specks(w, h, 900, ['#e4e4e4', '#ffffff', '#d8d8d8'], 2.4); stains(w, h, 8, 'rgba(60,50,40,.14)', 44); });
  area('text', '#f4f4f2', (w) => { g.fillStyle = '#26262c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 42px "Nirmala UI", sans-serif'; g.fillText('द्वितीय श्रेणी  SECOND CLASS', w / 2, 34, w - 24); g.font = 'bold 38px monospace'; g.fillText('5021 A', w * 0.25, 97); g.fillText('5021 A', w * 0.75, 97); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function coachMaterial(rand) {
  const uIn = { value: 0.2 };
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: atlas(rand), roughness: 0.55, metalness: 0.08 });
  // `aIn`: how much of the coach's own tube light a surface gets (0 outside). Cheaper than a light, and works at any hour.
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uIn = uIn;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aIn; varying float vIn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvIn = aIn;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uIn; varying float vIn;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3( 1.0, 0.96, 0.86 ) * ( vIn * uIn );');
  };
  m.customProgramCacheKey = () => 'local-coach';
  return { material: m, setLamp: (v) => { uIn.value = v; } };
}

class CoachBuilder {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.l = []; }
  // A flat quad a→b→c→d (counter-clockwise from its front); u runs a→b, v runs a→d, in metres of `reg`, cut where the
  // region ends. `off` = [u0, v0, u1, v1] picks an exact piece of the region instead (v from its top).
  quad(a, b, c, d, hex, reg = 'plain', lit = 0, off = null, shade = null) {
    const V = (q, r) => Math.hypot(r[0] - q[0], r[1] - q[1], r[2] - q[2]), mix = (q, r, t) => [q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t, q[2] + (r[2] - q[2]) * t];
    const G = R[reg], W = V(a, b), H = V(a, d), nu = off ? 1 : Math.max(1, Math.ceil(W / G[4] - 0.02)), nv = off ? 1 : Math.max(1, Math.ceil(H / G[5] - 0.02));
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const k = Math.hypot(nx, ny, nz) || 1; nx /= k; ny /= k; nz /= k;
    const col = new THREE.Color(hex), pad = 3, tri = b === c, idx = tri ? [0, 2, 3] : [0, 1, 2, 0, 2, 3];
    const at = (x, y) => mix(mix(a, b, x), mix(d, c, x), y), px = (u) => (G[0] + pad + u * (G[2] - 2 * pad)) / 1024, py = (v) => 1 - (G[1] + pad + v * (G[3] - 2 * pad)) / 1024;
    let u0 = 0, u1 = Math.min(1, W / nu / G[4]), v1 = 0, v0 = Math.min(1, H / nv / G[5]);
    if (off) [u0, v0, u1, v1] = off;
    else if (reg === 'plain' || reg === 'steel') { const o = (Math.abs(a[2] * 7.3 + a[1] * 3.1) % 1) * (1 - u1); u0 += o; u1 += o; }
    const UV = [[px(u0), py(v0)], [px(u1), py(v0)], [px(u1), py(v1)], [px(u0), py(v1)]];
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const Q = tri ? [a, b, c, d] : [at(i / nu, j / nv), at((i + 1) / nu, j / nv), at((i + 1) / nu, (j + 1) / nv), at(i / nu, (j + 1) / nv)];
      for (const q of idx) { const P = Q[q], f = shade ? shade(P) : 1; this.p.push(P[0], P[1], P[2]); this.n.push(nx, ny, nz); this.c.push(col.r * f, col.g * f, col.b * f); this.u.push(UV[q][0], UV[q][1]); this.l.push(lit); }
    }
    return this;
  }
  // Box by size and centre. `skip`: faces not worth drawing (x y z = minus side, X Y Z = plus side).
  // `inner` = { hex, reg, lit, shade }: the face that looks into the coach is another material.
  box(w, h, d, x, y, z, hex, { reg = 'plain', lit = 0, skip = '', litIn = 0, inner = null } = {}) {
    if (this.lite && Math.min(Math.max(w, h), Math.max(h, d), Math.max(w, d)) < 0.07) return this;
    const X = w / 2, Y = h / 2, Z = d / 2, P = (a, b, c) => [x + a * X, y + b * Y, z + c * Z];
    const F = (k, a, b, c, e) => {
      if (skip.includes(k)) return;
      const side = k === 'x' ? -1 : k === 'X' ? 1 : 0;
      if (inner && side && side === -Math.sign(x)) this.quad(a, b, c, e, inner.hex, inner.reg, inner.lit, null, inner.shade);
      else this.quad(a, b, c, e, hex, reg, lit || (side ? 0 : litIn));
    };
    F('Z', P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)); F('z', P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1));
    F('X', P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1)); F('x', P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1));
    F('Y', P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1)); F('y', P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1));
    return this;
  }
  // Round bar between two points; `cap` closes its ends (wheels).
  bar(a, b, r, hex, { seg = 6, reg = 'steel', lit = 0.6, cap = false } = {}) {
    if (this.lite && r < 0.05) return this;
    const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), len = D.length(); D.normalize();
    const U = new THREE.Vector3(Math.abs(D.y) > 0.9 ? 1 : 0, Math.abs(D.y) > 0.9 ? 0 : 1, 0).cross(D).normalize(), W = D.clone().cross(U), col = new THREE.Color(hex), G = R[reg];
    const uv = [(G[0] + G[2] / 2) / 1024, 1 - (G[1] + G[3] / 2) / 1024];
    const put = (P, n) => { this.p.push(P[0], P[1], P[2]); this.n.push(n[0], n[1], n[2]); this.c.push(col.r, col.g, col.b); this.u.push(uv[0], uv[1]); this.l.push(lit); };
    const pt = (i, e) => { const t = i / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), n = [U.x * c + W.x * s, U.y * c + W.y * s, U.z * c + W.z * s]; return [[A.x + D.x * len * e + n[0] * r, A.y + D.y * len * e + n[1] * r, A.z + D.z * len * e + n[2] * r], n]; };
    for (let i = 0; i < seg; i++) {
      const q = [pt(i, 0), pt(i + 1, 0), pt(i + 1, 1), pt(i, 1)]; for (const k of [0, 1, 2, 0, 2, 3]) put(q[k][0], q[k][1]);
      if (cap) { const n = [D.x, D.y, D.z], m = [-D.x, -D.y, -D.z]; put(b, n); put(q[3][0], n); put(q[2][0], n); put(a, m); put(q[1][0], m); put(q[0][0], m); }
    }
    return this;
  }
  build() {
    const g = new THREE.BufferGeometry();
    for (const [k, a, n] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['uv', this.u, 2], ['aIn', this.l, 1]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, n));
    g.computeBoundingSphere();
    return g;
  }
}

// lite: the same shell and benches without the rails, handles, fan cages and window bars: for coaches
// across the platform and for every coach's shadow.
export function nearCoach(p, lite = false) {
  const b = new CoachBuilder(); b.lite = lite; const STEEL = 0xc9ccce, LAM = 0xffffff, E = L / 2;
  // ---------- under the floor and the roof ----------
  b.box(2.6, 0.3, L * 0.98, 0, 0.49, 0, 0x2c2a28);
  for (const z of [-6.6, 6.6]) {
    b.box(2.2, 0.34, 3.0, 0, 0.4, z, 0x262524);
    for (const o of [-1.1, 1.1]) for (const x of [-0.8, 0.8]) b.bar([x - 0.07, 0.3, z + o], [x + 0.07, 0.3, z + o], 0.34, 0x5a4c42, { seg: 12, lit: 0, cap: true });
    for (const s of [-1, 1]) for (const o of [-1.1, 1.1]) b.box(0.18, 0.26, 0.42, s * 1.16, 0.42, z + o, 0x3a3532);
  }
  for (const [x, z, w, d] of [[-0.9, -1.4, 0.8, 2.6], [0.9, 1.2, 0.8, 3.2], [-0.95, 2.4, 0.7, 1.6], [0.95, -2.2, 0.7, 1.4]]) b.box(w, 0.46, d, x, 0.3, z, 0x4a4a48, { reg: 'low' });
  b.box(3.2, 0.18, L, 0, 3.47, 0, p.b, { reg: 'skin', skip: 'y' });
  for (const [w0, y0, w1, y1] of [[1.6, 3.56, 1.46, 3.76], [1.46, 3.76, 1.05, 3.92], [1.05, 3.92, 0, 3.98]]) for (const s of [-1, 1]) b.quad([s * w0, y0, s * E], [s * w0, y0, -s * E], [s * w1, y1, -s * E], [s * w1, y1, s * E], 0x9a9c98, 'skin');
  for (const e of [-1, 1]) b.box(2.9, 0.36, 0.06, 0, 3.72, e * (E - 0.04), 0x8a8c88);
  for (const z of [-7.6, -4.6, -1.5, 1.5, 4.6, 7.6]) { b.box(0.62, 0.16, 0.86, 0, 4.03, z, 0x7c7f80, { reg: 'steel', skip: 'y' }); b.box(0.7, 0.03, 0.94, 0, 4.12, z, 0x8c8f90, { reg: 'steel' }); }

  // ---------- floor and ceiling ---------- (coved edges, a flat middle with a vent strip along it)
  b.quad([-1.56, FLOOR, E], [1.56, FLOOR, E], [1.56, FLOOR, -E], [-1.56, FLOOR, -E], 0xffffff, 'floor', 0.45);
  b.box(3.18, 0.05, L, 0, FLOOR - 0.03, 0, 0x5d6063, { skip: 'Y' });
  for (const s of [-1, 1]) b.quad([s * 0.8, CEIL + 0.06, -s * E], [s * 0.8, CEIL + 0.06, s * E], [0, CEIL + 0.06, s * E], [0, CEIL + 0.06, -s * E], 0xffffff, 'ceil', 0.95);
  for (const [x0, y0, x1, y1] of [[-1.3, CEIL - 0.02, -0.8, CEIL + 0.06], [0.8, CEIL + 0.06, 1.3, CEIL - 0.02], [-INNER, CEIL - 0.26, -1.3, CEIL - 0.02], [1.3, CEIL - 0.02, INNER, CEIL - 0.26]]) b.quad([x0, y0, -E], [x1, y1, -E], [x1, y1, E], [x0, y0, E], 0xf4f1e4, 'plain', 0.85);

  for (const s of [-1, 1]) {
    const x = s * (HALF - 0.0375), T = 0.075, wallIn = { hex: LAM, reg: 'wall', lit: 0.62, shade: (P) => (P[1] < 1 ? 0.8 : 1) }, face = s > 0 ? 'x' : 'X';
    BAYS.forEach(([z0, z1], bi) => {
      const w = z1 - z0, zc = (z0 + z1) / 2, side = (h, y, hex, reg) => b.box(T, h, w, x, y, zc, hex, { reg, inner: wallIn, litIn: 0.4 });
      side(0.74, 0.97, p.b, 'low'); side(0.22, 1.45, p.a, 'skin'); side(CEIL + 0.1 - HEADER, (CEIL + 0.1 + HEADER) / 2, p.a, 'skin');
      b.box(0.02, 0.1, w, s * (HALF + 0.004), 1.34, zc, p.c, { skip: face }); b.box(0.02, 0.13, w, s * (HALF + 0.004), 2.86, zc, p.b, { skip: face });
      b.box(0.03, 0.03, w, s * (HALF + 0.012), 3.37, zc, 0x6f7376, { skip: face }); // gutter
      // Windows: posts, rounded corners, aluminium frame, four bars and a part-lowered louvre shutter.
      const n = Math.max(1, Math.round((w - 0.2) / 1.02)), post = 0.16, pw = (w - post) / n;
      for (let i = 0; i <= n; i++) b.box(T, HEADER - SILL, post, x, (HEADER + SILL) / 2, z0 + post / 2 + i * pw, p.a, { reg: 'skin', inner: wallIn, litIn: 0.4, skip: 'yY' });
      for (let i = 0; i < n; i++) {
        const a = z0 + post + i * pw, e = a + pw - post, m = (a + e) / 2, r = 0.09, open = 0.16 + ((i * 7 + bi * 3 + (s > 0 ? 2 : 0)) % 4) * 0.09;
        for (const [zz, dz] of [[a, 1], [e, -1]]) for (const [yy, dy] of [[SILL, 1], [HEADER, -1]]) for (const q of [-1, 1]) {
          const xx = x + q * T / 2, A = [xx, yy, zz], B = [xx, yy + dy * r, zz], C = [xx, yy, zz + dz * r], hex = q === s ? p.a : 0xdcd9c6, l = q === s ? 0 : 0.6;
          if (dz * dy * q > 0) b.quad(A, B, B, C, hex, 'plain', l); else b.quad(A, C, C, B, hex, 'plain', l);
        }
        for (const q of [-1, 1]) {
          const xx = x + q * (T / 2 + 0.006), o = { reg: 'steel', lit: q === s ? 0 : 0.6, skip: q > 0 ? 'x' : 'X' };
          for (const y of [SILL - 0.015, HEADER + 0.015]) b.box(0.02, 0.035, e - a + 0.07, xx, y, m, STEEL, o);
          for (const z of [a - 0.017, e + 0.017]) b.box(0.02, HEADER - SILL, 0.035, xx, (HEADER + SILL) / 2, z, STEEL, o);
        }
        for (const y of [1.74, 1.92, 2.1, 2.28]) b.bar([x + s * 0.012, y, a], [x + s * 0.012, y, e], 0.011, 0x8f9496, { seg: 4, lit: 0.2 });
        b.box(0.022, open, e - a, x - s * 0.012, HEADER - open / 2, m, 0x9fb0b0, { reg: 'steel', lit: 0.3, skip: 'zZY' });
        for (let y = HEADER - 0.05; y > HEADER - open + 0.02; y -= 0.08) b.box(0.036, 0.014, e - a - 0.02, x - s * 0.012, y, m, 0x6f8080, { reg: 'steel', lit: 0.3, skip: 'zZ' });
      }
      // Lettering outside; notices over the windows inside.
      if (bi === 1 || bi === 2) {
        const X = s * (HALF + 0.003), q = 1.05, y = 3.12, hh = 0.15;
        b.quad([X, y - hh, zc + s * q], [X, y - hh, zc - s * q], [X, y + hh, zc - s * q], [X, y + hh, zc + s * q], p.a, 'text', 0, bi === 1 ? [0, 0.5, 1, 0] : [0, 1, 1, 0.5]);
      }
      for (let i = 0, k = Math.floor(w / 1.45); i < k; i++) {
        const zz = z0 + (w * (i + 0.5)) / k, X = s * (INNER - 0.004), row = (i + bi * 2 + (s > 0 ? 1 : 0)) % 4, y = 2.86, hh = 0.14, q = 0.56;
        b.quad([X, y - hh, zz - s * q], [X, y - hh, zz + s * q], [X, y + hh, zz + s * q], [X, y + hh, zz - s * q], 0xffffff, 'ads', 0.75, [0, (row + 1) / 4, 1, row / 4]);
      }
      // Luggage rack.
      const z2 = z0 + 0.3, z3 = z1 - 0.3;
      for (const o of [0.1, 0.22, 0.34]) b.bar([s * (INNER - o), 2.62, z2], [s * (INNER - o), 2.62, z3], 0.012, STEEL, { seg: 4 });
      for (let i = 0, k = Math.round(w / 1.4); i <= k; i++) b.box(0.4, 0.03, 0.025, s * (INNER - 0.2), 2.595, z2 + ((z3 - z2) * i) / k, STEEL, { reg: 'steel', lit: 0.6, skip: 'Y' });
    });

    // ---------- doorways ---------- never shut
    for (const d of DOORS) {
      b.box(T, CEIL + 0.1 - DOOR_TOP, DOOR_W, x, (CEIL + 0.1 + DOOR_TOP) / 2, d, p.a, { reg: 'skin', inner: wallIn, litIn: 0.4 });
      b.box(0.02, 0.13, DOOR_W, s * (HALF + 0.004), 2.98, d, p.b, { skip: face });
      b.box(0.16, 0.03, DOOR_W, s * (HALF - 0.06), FLOOR + 0.012, d, 0xe0b020, { lit: 0.3 }); b.box(0.36, 0.014, DOOR_W - 0.08, s * (HALF - 0.33), FLOOR + 0.007, d, 0x8b8e90, { reg: 'steel', lit: 0.3 });
      for (const o of [-1, 1]) {
        const e = d + o * DOOR_W / 2;
        b.box(0.12, DOOR_TOP - FLOOR, 0.05, x, (DOOR_TOP + FLOOR) / 2, e - o * 0.012, STEEL, { reg: 'steel', lit: 0.3, skip: 'yY' });
        for (const q of [-1, 1]) { const xx = x + q * 0.045, A = [xx, DOOR_TOP, e], B = [xx, DOOR_TOP - 0.2, e], C = [xx, DOOR_TOP, e - o * 0.2], hex = q === s ? p.a : 0xdcd9c6; if (o * q > 0) b.quad(A, B, B, C, hex); else b.quad(A, C, C, B, hex); }
        b.bar([x - s * 0.1, 1.15, e - o * 0.07], [x - s * 0.1, 2.35, e - o * 0.07], 0.018, STEEL); // the bar people hang on to
        // Steel half-partition between the doorway and the first bench, a grille over it.
        const pz = e + o * 0.14, xo = s * (INNER - 0.88);
        b.box(0.86, 0.86, 0.035, s * (INNER - 0.44), FLOOR + 0.48, pz, 0xffffff, { reg: 'steel', lit: 0.5 });
        b.bar([xo, FLOOR, pz], [xo, CEIL, pz], 0.022, STEEL);
        for (const y of [FLOOR + 0.93, 2.18]) b.bar([s * INNER, y, pz], [xo, y, pz], 0.014, STEEL, { seg: 5 });
        for (let i = 1; i < 7; i++) b.bar([s * (INNER - i * 0.125), FLOOR + 0.93, pz], [s * (INNER - i * 0.125), 2.18, pz], 0.007, STEEL, { seg: 3 });
      }
      b.box(0.05, 0.13, DOOR_W * 0.9, s * (INNER - 0.03), DOOR_TOP + 0.09, d, 0xa8acae, { reg: 'steel', lit: 0.5 }); // door runner
    }
    // Hand rails and their rows of handles: a strap and a triangular grip, each hanging a little its own way.
    const X = s * 0.56;
    b.bar([X, 2.72, -E + 0.1], [X, 2.72, E - 0.1], 0.017, STEEL, { seg: 5 });
    for (let z = -8.8; z <= 8.8; z += 2.2) b.bar([X, 2.72, z], [X, CEIL + 0.04, z], 0.012, STEEL, { seg: 4 });
    for (let z = -8.5; z <= 8.55; z += 0.5) {
      const t = Math.sin(z * 9.1) * 0.02, top = [X + t, 2.59, z], q0 = [X + t * 2, 2.45, z - 0.075], q1 = [X + t * 2, 2.45, z + 0.075], o = { seg: 3, reg: 'plain', lit: 0.6 };
      b.box(0.012, 0.13, 0.028, X, 2.65, z, 0x3a3c40, { lit: 0.4, skip: 'yY' });
      b.bar(top, q0, 0.009, 0xeeeeee, o); b.bar(top, q1, 0.009, 0xeeeeee, o); b.bar(q0, q1, 0.012, 0xeeeeee, o);
    }
    // Benches facing each other.
    for (const [z, f] of BENCHES) {
      const C = s * 1.02, w = 0.98, y = FLOOR + 0.45, zb = z - f * 0.24, F = z + f * 0.235, K = z - f * 0.235, lean = zb - f * 0.05, L0 = C - f * w / 2, L1 = C + f * w / 2, y1 = y + 0.6;
      b.box(w, 0.05, 0.47, C, y - 0.03, z, p.seat, { lit: 0.4, skip: 'Y' });
      b.quad([L0, y, F], [L1, y, F], [L1, y - 0.012, K], [L0, y - 0.012, K], p.seat, 'seat', 0.55, [0, 1, 1, 0]);
      b.quad([L0, y, zb], [L1, y, zb], [L1, y1, lean], [L0, y1, lean], p.seat, 'back', 0.55, [0, 1, 1, 0]);
      b.quad([L1, y - 0.05, zb - f * 0.03], [L0, y - 0.05, zb - f * 0.03], [L0, y1, lean - f * 0.03], [L1, y1, lean - f * 0.03], 0xffffff, 'steel', 0.45, [0, 1, 1, 0]);
      b.bar([s * (INNER - 0.02), y1 + 0.01, lean - f * 0.015], [s * 0.53, y1 + 0.01, lean - f * 0.015], 0.022, STEEL);
      b.bar([s * 0.53, y1 + 0.01, lean - f * 0.015], [s * 0.53, FLOOR, zb], 0.018, STEEL);
      b.bar([s * 0.56, y - 0.05, z + f * 0.2], [s * 0.56, FLOOR, z + f * 0.12], 0.016, STEEL, { seg: 5 });
    }
    for (const z of [-3.1, 3.1]) { b.box(0.03, 0.12, 0.34, s * (INNER - 0.02), 3.02, z, 0xc02018, { lit: 0.6 }); b.bar([s * (INNER - 0.05), 3.0, z - 0.1], [s * (INNER - 0.05), 3.0, z + 0.1], 0.012, 0xf0f0f0, { seg: 4 }); } // alarm chain
  }

  // ---------- ceiling fans in cages, tube lights ----------
  for (const s of [-1, 1]) for (const z of [-7.9, -4.65, -1.55, 1.55, 4.65, 7.9]) {
    const X = s * 0.98, y = 3.06, wire = 0x6d7276, at = (r, a, h) => [X + Math.cos(a) * r, h, z + Math.sin(a) * r], ring = (r, h, k, t) => { for (let i = 0; i < k; i++) b.bar(at(r, i / k * 6.2832, h), at(r, (i + 1) / k * 6.2832, h), t, wire, { seg: 3, lit: 0.4 }); };
    b.bar([X, 3.34, z], [X, y, z], 0.03, 0x54585a, { seg: 5, lit: 0.4 }); b.bar([X, y - 0.04, z], [X, y + 0.07, z], 0.075, 0x494d50, { seg: 8, lit: 0.4, cap: true });
    ring(0.27, y + 0.03, 12, 0.009); ring(0.19, y - 0.045, 10, 0.006);
    for (let i = 0; i < 8; i++) b.bar(at(0.27, i / 8 * 6.2832, y + 0.03), at(0.05, i / 8 * 6.2832, y - 0.08), 0.005, wire, { seg: 3, lit: 0.4 });
    for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + z, c = Math.cos(a), n = Math.sin(a), P = (r, t, dy) => [X + c * r - n * t, y + dy, z + n * r + c * t], q = [P(0.06, -0.035, 0.015), P(0.23, -0.06, 0.02), P(0.23, 0.06, -0.015), P(0.06, 0.035, -0.01)]; b.quad(...q, 0x2f6f8a, 'plain', 0.4); b.quad(q[3], q[2], q[1], q[0], 0x2f6f8a, 'plain', 0.4); }
  }
  for (const s of [-1, 1]) for (let z = -8.2; z < 8.3; z += 2.05) { b.box(0.13, 0.05, 1.24, s * 0.3, CEIL + 0.04, z, 0xf0f0ec, { lit: 1, skip: 'Y' }); b.box(0.05, 0.035, 1.16, s * 0.3, CEIL, z, 0xffffff, { lit: 5, skip: 'Y' }); }

  // ---------- ends ---------- steel vestibule door with a small window, laminate either side
  for (const e of [-1, 1]) {
    const z = e * (E - 0.04), k = e < 0 ? 'Z' : 'z', o = e < 0 ? 'z' : 'Z';
    b.box(3.2, 0.74, 0.08, 0, 0.97, z, p.b, { reg: 'low', skip: k }); b.box(3.2, 2.05, 0.08, 0, 2.36, z, p.a, { reg: 'skin', skip: k });
    b.box(3.1, CEIL - FLOOR + 0.08, 0.03, 0, (CEIL + FLOOR) / 2 + 0.04, z - e * 0.05, 0xffffff, { reg: 'wall', lit: 0.6, skip: o });
    b.box(0.86, 2.0, 0.05, 0, FLOOR + 1.0, z - e * 0.08, 0xf0f0f0, { reg: 'steel', lit: 0.5, skip: o }); b.box(0.96, 0.05, 0.07, 0, FLOOR + 2.03, z - e * 0.08, 0x8c9092, { reg: 'steel', lit: 0.4 });
    b.box(0.44, 0.56, 0.02, 0, FLOOR + 1.45, z - e * 0.11, 0x20282c, { lit: 0.2 }); b.box(0.03, 0.2, 0.05, 0.33, FLOOR + 1.0, z - e * 0.12, STEEL, { reg: 'steel', lit: 0.5 });
    b.box(1.1, 2.2, 0.16, 0, 1.72, e * (E + 0.03), 0x2a2a2c); // gangway bellows
    for (const s of [-1, 1]) { const zz = z - e * 0.07, x0 = s * 1.0 + e * 0.4, x1 = s * 1.0 - e * 0.4, v = s > 0 ? 0.5 : 1; b.quad([x0, 2.0, zz], [x1, 2.0, zz], [x1, 2.2, zz], [x0, 2.2, zz], 0xffffff, 'ads', 0.7, [0, v, 1, v - 0.25]); }
  }
  return b.build();
}

// The driving end of a motor coach, facing −z: a flat cab the full width of the body, two deep
// windscreens in a black mask under wire guards, one big headlight on the centre line, the destination
// indicator over it, and the livery's stripe carried round from the sides. `b` is a GeoBuilder.
const GLYPH = { C: ['111', '100', '100', '100', '111'], S: ['111', '100', '111', '001', '111'], T: ['111', '010', '010', '010', '010'], F: ['111', '100', '110', '100', '100'], ' ': ['0', '0', '0', '0', '0'] };
export function cabFront(b, p, code = 'C F') {
  const K = 0x101316, ST = 0x9a9ea2, z = -0.34;
  b.box(3.2, 1.0, 0.34, 0, 1.12, -0.17, p.b); b.box(3.2, 1.98, 0.34, 0, 2.61, -0.17, p.a); b.box(3.14, 0.26, 0.5, 0, 3.72, -0.05, 0x8d9194, { tx: 0.66 }); // body and roof end
  b.box(3.22, 0.13, 0.37, 0, 1.68, -0.17, p.c); b.box(3.22, 0.07, 0.37, 0, 1.83, -0.17, p.b); b.box(3.22, 0.16, 0.37, 0, 3.54, -0.17, p.b); // stripes and gutter
  b.box(2.96, 1.02, 0.03, 0, 2.60, z - 0.01, K); // mask
  for (const s of [-1, 1]) {
    b.box(1.22, 0.80, 0.02, s * 0.73, 2.60, z - 0.035, 0x2c4048); b.box(1.22, 0.24, 0.022, s * 0.73, 2.88, z - 0.036, 0x54707a); // glass, sky at the top of it
    for (const [w, h, x, y] of [[1.32, 0.05, 0.73, 2.18], [1.32, 0.05, 0.73, 3.02], [0.05, 0.86, 0.1, 2.6], [0.05, 0.86, 1.36, 2.6]]) b.box(w, h, 0.06, s * x, y, z - 0.04, 0xb9bcbc);
    for (let i = 1; i < 5; i++) b.box(1.22, 0.014, 0.014, s * 0.73, 2.2 + i * 0.165, z - 0.09, 0x6f7476); for (let i = 1; i < 4; i++) b.box(0.014, 0.8, 0.014, s * (0.12 + i * 0.305), 2.6, z - 0.09, 0x6f7476); // stone guard
    b.box(0.03, 0.55, 0.03, s * 0.55, 2.42, z - 0.07, 0x141414);
    b.cyl(0.10, 0.07, s * 1.28, 1.42, z - 0.03, 0xc01810, { axis: 'z', seg: 10 }); b.cyl(0.10, 0.07, s * 1.02, 1.42, z - 0.03, 0xf4efdc, { axis: 'z', seg: 10 }); // tail and marker lamps
    b.box(0.04, 1.5, 0.05, s * 1.52, 2.2, z - 0.05, ST); b.cyl(0.19, 0.42, s * 0.95, 0.52, z - 0.16, 0x505458, { axis: 'z', seg: 12 }); b.cyl(0.25, 0.05, s * 0.95, 0.52, z - 0.38, 0x3a3d40, { axis: 'z', seg: 12 });
    for (let i = 0; i < 4; i++) b.box(0.13, 0.36, 0.02, s * (0.5 + i * 0.29), 0.92, z - 0.012, i % 2 ? 0x17181a : 0xe8b818);
  }
  b.cyl(0.25, 0.10, 0, 1.76, z - 0.04, 0x2a2d30, { axis: 'z', seg: 16 }); b.cyl(0.20, 0.10, 0, 1.76, z - 0.06, 0xfff6dc, { axis: 'z', seg: 16 }); // the headlight
  b.box(1.9, 0.38, 0.08, 0, 3.27, z - 0.02, K); // indicator, its letters in amber
  let w = 0; for (const c of code) w += GLYPH[c][0].length + 1; let x0 = ((w - 1) * 0.055) / 2;
  for (const c of code) { GLYPH[c].forEach((r, j) => [...r].forEach((q, i) => { if (q === '1') b.box(0.05, 0.05, 0.02, x0 - (i + 0.5) * 0.055, 3.38 - j * 0.055, z - 0.07, 0xffa020); })); x0 -= (GLYPH[c][0].length + 1) * 0.055; }
  b.box(2.7, 0.34, 0.16, 0, 0.45, z + 0.12, 0x202224); b.box(0.36, 0.32, 0.55, 0, 0.5, z - 0.16, 0x3a3c3e); b.box(2.5, 0.22, 0.08, 0, 0.2, z - 0.05, 0xb8b4a8); // beam, coupler, rail guard
  return b;
}

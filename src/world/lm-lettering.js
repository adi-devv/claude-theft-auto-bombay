// The names the great buildings carry. Every board is a modelled slab on the facade (part of the
// landmark's own mesh); its lettered face is a panel of one atlas, and all faces are one mesh:
// one draw call and one program for the lot. Public landmark names only.
import * as THREE from 'three';

const SERIF = 'Georgia, "Times New Roman", "Nirmala UI", serif', DECO = '"Century Gothic", "Trebuchet MS", "Nirmala UI", sans-serif', HINDI = '"Nirmala UI", "Mangal", sans-serif';
// face = ground, ink = letters, cut = shade on the far side of a cut (or raised) stroke, slab = edge of the board
const STYLE = {
  stone: { face: '#d9cba8', ink: '#3a2a1a', cut: '#fff6dc', slab: '#d9cba8', font: SERIF },
  basalt: { face: '#2f2c2a', ink: '#f0cf86', cut: '#0c0a08', slab: '#4a4540', font: SERIF },
  marble: { face: '#eee9dc', ink: '#2c2620', cut: '#ffffff', slab: '#efe9da', font: SERIF },
  rail: { face: '#f2c81e', ink: '#15130f', cut: '#ffe680', slab: '#3a3a3a', font: DECO },
  city: { face: '#5a1712', ink: '#f6d58c', cut: '#240604', slab: '#c9a865', font: SERIF },
  deco: { face: '#8c2018', ink: '#fff0c8', cut: '#3c0806', slab: '#f0e2c4', font: DECO },
};
// x, y = centre of the board; w, h metres; lines = [text, share of the height]; z = facade plane
// (null: found from the mesh); turn = quarter turns of the whole board about the origin; side = a
// blade sign standing out from the front, lettered on that side, stack = its word, read downwards.
export const LETTERING = {
  townhall: [
    { x: 0, y: 18.4, z: -9.8, w: 27, h: 1.7, style: 'marble', lines: [['TOWN HALL', 0.86]], space: 0.34 },
    { x: 0, y: 21.1, z: -10.47, w: 13, h: 1.9, style: 'marble', lines: [['THE ASIATIC SOCIETY OF MUMBAI', 0.5], ['एशियाटिक सोसायटी, मुंबई', 0.42]] },
    { x: -29, y: 5.3, z: -7, w: 9, h: 1.9, style: 'basalt', lines: [['ASIATIC LIBRARY', 0.52], ['STATE CENTRAL LIBRARY · मध्यवर्ती ग्रंथालय', 0.3]] },
  ],
  cst: [
    { x: 0, y: 16.0, z: -9.4, w: 16.6, h: 4.4, style: 'city', lines: [['छत्रपती शिवाजी महाराज टर्मिनस', 0.32], ['CHHATRAPATI SHIVAJI', 0.27], ['MAHARAJ TERMINUS', 0.27]] },
    ...[-1, 1].map((s) => ({ x: s * 46.5, y: 8.2, z: -24, w: 20, h: 2.0, style: 'rail', lines: [['छत्रपती शिवाजी महाराज टर्मिनस', 0.42], ['CHHATRAPATI SHIVAJI MAHARAJ TERMINUS', 0.4]] })),
  ],
  bmc: [{ x: 0, y: 13.4, z: null, w: 13, h: 3.2, style: 'city', lines: [['बृहन्मुंबई महानगरपालिका', 0.38], ['MUNICIPAL CORPORATION', 0.28], ['OF GREATER MUMBAI', 0.24]] }],
  crawford: [
    { x: -16, y: 10.6, z: null, w: 11.2, h: 1.9, style: 'city', lines: [['CRAWFORD MARKET', 0.8]] },
    { x: -38, y: 10.6, z: null, w: 11.2, h: 1.9, style: 'city', lines: [['महात्मा जोतिबा फुले मंडई', 0.7]] },
    { x: 6, y: 10.6, z: null, w: 11.2, h: 1.9, style: 'city', lines: [['MAHATMA JOTIBA PHULE MANDAI', 0.7]] },
  ],
  highcourt: [{ x: 0, y: 9.6, z: null, w: 17, h: 3.6, style: 'stone', lines: [['मुंबई उच्च न्यायालय', 0.42], ['HIGH COURT OF BOMBAY', 0.4]] }],
  university: [
    { x: -26.5, y: 27.3, z: -13.3, w: 12, h: 2.5, style: 'marble', lines: [['मुंबई विद्यापीठ', 0.42], ['UNIVERSITY OF MUMBAI', 0.42]] },
    { x: 19, y: 5.9, z: -13.1, w: 19, h: 1.6, style: 'marble', lines: [['UNIVERSITY LIBRARY', 0.76]], space: 0.2 },
  ],
  gateway: [0, 2].map((turn) => ({ x: 0, y: 17.9, z: -10.0, turn, w: 13.6, h: 2.9, style: 'stone', lines: [['ERECTED TO COMMEMORATE THE LANDING IN INDIA', 0.17], ['OF THEIR IMPERIAL MAJESTIES', 0.17], ['KING GEORGE V AND QUEEN MARY', 0.21], ['ON THE SECOND OF DECEMBER MCMXI', 0.19]] })),
  museum: [{ x: 0, y: 13.6, z: -15, w: 13.6, h: 2.5, style: 'stone', lines: [['छत्रपती शिवाजी महाराज वस्तुसंग्रहालय', 0.36], ['CHHATRAPATI SHIVAJI MAHARAJ', 0.26], ['VASTU SANGRAHALAYA · MUSEUM', 0.26]] }],
  jehangir: [{ x: 0, y: 7.0, z: -5.4, w: 22, h: 1.7, style: 'marble', lines: [['JEHANGIR ART GALLERY', 0.8]], space: 0.16 }],
  gpo: [{ x: 0, y: 15.6, z: null, w: 16, h: 1.9, style: 'stone', lines: [['GENERAL POST OFFICE', 0.5], ['मुख्य डाकघर', 0.38]] }],
  eros: [
    { x: 0, y: 16.6, z: -20.5, w: 3.4, h: 14.6, style: 'deco', stack: 'EROS' }, { x: 0, y: 7.0, z: -21.4, w: 10.5, h: 2.2, style: 'deco', lines: [['EROS CINEMA', 0.72]] },
  ],
};

const N = 2048, M = 1024, DEVA = /[\u0900-\u097f]/;
function paint(x, b, px, py, pw, ph) {
  const s = STYLE[b.style];
  x.save(); x.beginPath(); x.rect(px, py, pw, ph); x.clip(); x.fillStyle = s.face; x.fillRect(px, py, pw, ph);
  if (s.font === SERIF) { let r = 7; x.globalAlpha = 0.05; for (let i = 0; i < pw * ph / 90; i++) { r = (r * 16807) % 2147483647; x.fillStyle = i & 1 ? '#000' : '#fff'; x.fillRect(px + (r % pw), py + ((r >> 9) % ph), 2 + (r % 5), 1 + (r % 2)); } x.globalAlpha = 1; }
  const m = Math.max(3, Math.min(pw, ph) * 0.045); x.strokeStyle = s.ink; x.lineWidth = Math.max(1.5, m * 0.4); x.strokeRect(px + m, py + m, pw - 2 * m, ph - 2 * m);
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const line = (text, cx, mid, size, max, gap = 0) => {
    const hindi = DEVA.test(text); let z = size;
    const set = () => { x.font = `700 ${z}px ${hindi ? HINDI : s.font}`; if ('letterSpacing' in x) x.letterSpacing = `${(hindi ? 0 : gap * z).toFixed(1)}px`; };
    set(); const wide = x.measureText(text).width; if (wide > max) { z *= max / wide; set(); }
    const t = x.measureText(text), y = mid + (t.actualBoundingBoxAscent - t.actualBoundingBoxDescent) / 2, o = Math.max(1, z * 0.035);
    x.fillStyle = s.cut; x.fillText(text, cx + o, y + o); x.fillStyle = s.ink; x.fillText(text, cx, y);
  };
  if (b.stack) [...b.stack].forEach((c, i) => line(c, px + pw / 2, py + ph * (((i + 0.5) / b.stack.length) * 0.94 + 0.03), pw * 1.02, pw * 0.8));
  else {
    const sum = b.lines.reduce((a, l) => a + l[1], 0), free = (1 - (2 * m) / ph - sum) / (b.lines.length + 1); let y = m / ph + free;
    for (const [text, share] of b.lines) { line(text, px + pw / 2, py + (y + share / 2) * ph, share * ph * (DEVA.test(text) ? 0.95 : 1.12), pw - 4.5 * m, b.space ?? 0.05); y += share + free; }
  }
  x.restore();
}

// Foremost point of the facade behind a board: the smallest local z among the triangles over it.
function frontOf(g, def, h, b) {
  const c = Math.cos(h), s = Math.sin(h), x0 = b.x - b.w / 2, x1 = b.x + b.w / 2, y0 = b.y - b.h / 2 + 0.14, y1 = b.y + b.h / 2 + 0.14; let z = 1e9;
  const { p, ix, ni } = g;
  for (let i = 0; i < ni; i += 3) {
    const a = ix[i] * 3, b = ix[i + 1] * 3, d = ix[i + 2] * 3, ya = p[a + 1], yb = p[b + 1], yd = p[d + 1]; if ((ya <= y0 && yb <= y0 && yd <= y0) || (ya >= y1 && yb >= y1 && yd >= y1)) continue;
    const aX = p[a] - def.x, aZ = p[a + 2] - def.z, bX = p[b] - def.x, bZ = p[b + 2] - def.z, dX = p[d] - def.x, dZ = p[d + 2] - def.z;
    const lo = Math.min(-aX * s + aZ * c, -bX * s + bZ * c, -dX * s + dZ * c); if (lo >= z) continue;
    const xa = aX * c + aZ * s, xb = bX * c + bZ * s, xd = dX * c + dZ * s;
    if (Math.max(xa, xb, xd) > x0 && Math.min(xa, xb, xd) < x1) z = lo;
  }
  return z;
}

export function createLettering() {
  const boards = [];
  return {
    // Adds the slabs to a landmark's mesh (pen at its origin) and queues their faces.
    build(g, def, h) {
      for (const b of LETTERING[def.id] ?? []) {
        const z = (b.z ?? frontOf(g, def, h, b)) - 0.12, edge = 0.16; g.flood(0.35, 1).mat('plain', STYLE[b.style].slab);
        if (b.side) {
          if (b.side > 0) g.box(-0.3, b.y - b.h / 2 - edge, b.z - b.w / 2 - edge, 0.3, b.y + b.h / 2 + edge, b.z + b.w / 2 + 2.2, 4, { bottom: true });
          boards.push({ b, def, h, side: b.side });
        } else {
          g.push(0, 0, 0, ((b.turn ?? 0) * Math.PI) / 2).box(b.x - b.w / 2 - edge, b.y - b.h / 2 - edge, z, b.x + b.w / 2 + edge, b.y + b.h / 2 + edge, z + 0.5, 4, { bottom: true }).pop();
          boards.push({ b, def, h, z });
        }
        g.flood(0);
      }
    },
    finish(scene) {
      const cv = document.createElement('canvas'); cv.width = N; cv.height = M; const x = cv.getContext('2d');
      // Shelf packing, tallest first; the scale is the largest at which everything fits.
      const list = [...boards].sort((a, b) => b.b.h - a.b.h); let k = 90;
      const pack = () => {
        let px = 2, py = 2, row = 0;
        for (const q of list) {
          const w = Math.min(1000, Math.round(q.b.w * k)), h = Math.round((w * q.b.h) / q.b.w); if (h > M - 4) return false;
          if (px + w + 4 > N) { px = 2; py += row + 4; row = 0; } if (py + h + 2 > M) return false;
          q.r = [px, py, w, h]; px += w + 4; row = Math.max(row, h);
        }
        return true;
      };
      while (!pack()) k *= 0.96;
      const P = [], U = [], O = [], I = [];
      for (const q of list) {
        const { b, def, h, r } = q; paint(x, b, ...r);
        const a = h + ((b.turn ?? 0) * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a), i = P.length / 3;
        const put = (lx, ly, lz, u, v, nx, nz) => { P.push(def.x + lx * c - lz * s, ly + 0.14, def.z + lx * s + lz * c); O.push(nx * c - nz * s, 0, nx * s + nz * c); U.push((r[0] + u * r[2]) / N, 1 - (r[1] + (1 - v) * r[3]) / M); };
        for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
          const y = b.y + (v - 0.5) * b.h;
          if (q.side) put(q.side * 0.33, y, b.z + q.side * (0.5 - u) * b.w, u, v, q.side, 0); else put(b.x + (0.5 - u) * b.w, y, q.z - 0.03, u, v, 0, -1);
        }
        I.push(i, i + 1, i + 2, i, i + 2, i + 3);
      }
      const geo = new THREE.BufferGeometry(), f32 = (a, n) => new THREE.Float32BufferAttribute(a, n);
      geo.setAttribute('position', f32(P, 3)); geo.setAttribute('normal', f32(O, 3)); geo.setAttribute('uv', f32(U, 2)); geo.setIndex(I);
      const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
      const mat = new THREE.MeshStandardMaterial({ name: 'lettering', map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.75 });
      const mesh = new THREE.Mesh(geo, mat); mesh.name = 'lm:lettering'; mesh.receiveShadow = true; scene.add(mesh);
      return { mesh, mat };
    },
  };
}

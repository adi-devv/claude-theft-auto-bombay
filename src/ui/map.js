// The city map: pre-rendered once to a canvas, then used by the arch-shaped minimap (rotating,
// 15 Hz at most) and by the full-screen map. Owner: PLAY.
import { C, KIND, drawGlyph } from './glyphs.js';
import { stationsOf } from '../missions/trains.js';

const S = 1.5, OX = -900, OZ = -1070, MW = 1460, MH = 1930; // px per metre, world origin and extent
const FONT = 'Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Segoe UI", system-ui, sans-serif';
const TAU = Math.PI * 2;

const SHORT = {
  'Chhatrapati Shivaji Maharaj Marg': 'C. S. M. Marg', 'Mahatma Gandhi Road': 'M. G. Road', 'Dadabhai Naoroji Road': 'D. N. Road',
  'Shahid Bhagat Singh Road': 'S. B. S. Road', 'Karmaveer Bhaurao Patil Marg': 'K. B. Patil Marg', 'Sardar Vallabhbhai Patel Road': 'S. V. P. Road',
  'Barrister Rajni Patel Marg': 'B. R. Patel Marg', 'Free Press Journal Marg': 'Free Press Marg', 'Walchand Hirachand Marg': 'W. H. Marg',
  'Shoorji Vallabhdas Marg': 'S. V. Marg', 'Maharshi Karve Road': 'M. Karve Road', 'P. J. Ramchandani Marg': 'P. J. Ramchandani',
};
const ICON = {
  gateway: 'arch', taj: 'dome', cst: 'dome', crawford: 'tower', rajabai: 'tower', wankhede: 'stadium', eros: 'film', regal_cinema: 'film',
  metro_cinema: 'film', museum: 'dome', gpo: 'dome', townhall: 'arch', bse: 'block', airindia: 'block', vidhan: 'dome', highcourt: 'tower', bmc: 'tower', ncpa: 'film',
};

export function createMap(G) {
  const map = G.world.map, net = G.world.roadnet;
  const stations = stationsOf(map);
  const X = (x) => (x - OX) * S, Z = (z) => (z - OZ) * S;

  // ---------- base ----------
  const base = document.createElement('canvas');
  base.width = MW * S; base.height = MH * S;
  const land = document.createElement('canvas').getContext('2d'); // kept tiny: only for patterns
  land.canvas.width = 48; land.canvas.height = 24;
  land.fillStyle = '#123a45'; land.fillRect(0, 0, 48, 24);
  land.strokeStyle = '#1b4c57'; land.lineWidth = 1.6;
  for (const [ox, oy] of [[0, 8], [24, 20]]) for (const dx of [-48, 0, 48]) { land.beginPath(); land.arc(ox + dx + 12, oy + 8, 12, Math.PI * 1.15, Math.PI * 1.85); land.stroke(); }

  function build() {
    const g = base.getContext('2d');
    g.fillStyle = g.createPattern(land.canvas, 'repeat'); g.fillRect(0, 0, base.width, base.height);
    const poly = (pts) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(X(p[0]), Z(p[1])) : g.moveTo(X(p[0]), Z(p[1])))); g.closePath(); };
    poly(map.LAND); g.lineWidth = 7; g.strokeStyle = '#5fb7ad55'; g.stroke(); g.fillStyle = '#2b2438'; g.fill();
    const zc = { grass: '#33513d', sand: '#8a7450', plaza: '#443a52', rail: '#231d2e', road: '#443a52' };
    for (const z of map.ZONES) {
      if (z.circle) { g.beginPath(); g.arc(X(z.circle.x), Z(z.circle.z), z.circle.r * S, 0, TAU); } else poly(z.poly);
      g.fillStyle = z.use === 'restricted' ? '#231d2e' : zc[z.surface] || '#443a52'; g.fill();
    }
    // Building footprints straight from the collision world.
    g.fillStyle = '#3d3450'; g.strokeStyle = '#4d4263'; g.lineWidth = 1;
    try {
      for (const s of G.world.colliders.shapes) {
        if (s.low || (s.y1 ?? 0) < 4) continue;
        if (s.type === 'box' && s.hx > 2.5 && s.hz > 2.5) {
          g.save(); g.translate(X(s.x), Z(s.z)); g.rotate(s.rot || 0); g.fillRect(-s.hx * S, -s.hz * S, s.hx * 2 * S, s.hz * 2 * S); g.strokeRect(-s.hx * S, -s.hz * S, s.hx * 2 * S, s.hz * 2 * S); g.restore();
        } else if (s.type === 'circle' && s.r > 4) { g.beginPath(); g.arc(X(s.x), Z(s.z), s.r * S, 0, TAU); g.fill(); }
      }
    } catch { /* footprints are optional */ }
    for (const l of map.LANDMARKS) {
      if (l.backdrop) continue;
      g.save(); g.translate(X(l.x), Z(l.z)); g.rotate((l.heading * Math.PI) / 180);
      g.fillStyle = '#6d5570'; g.fillRect((-l.w / 2) * S, (-l.d / 2) * S, l.w * S, l.d * S); g.restore();
    }
    for (const r of map.RAIL) {
      const line = () => { g.beginPath(); r.pts.forEach((p, i) => (i ? g.lineTo(X(p[0]), Z(p[1])) : g.moveTo(X(p[0]), Z(p[1])))); };
      line(); g.lineWidth = 12; g.strokeStyle = '#17121f'; g.stroke();
      line(); g.lineWidth = 7; g.strokeStyle = '#8b7f9b'; g.setLineDash([3, 7]); g.stroke(); g.setLineDash([]);
    }
    // Roads: casing, then fill, avenues last.
    g.lineCap = g.lineJoin = 'round';
    const line = (r) => { g.beginPath(); r.pts.forEach((p, i) => (i ? g.lineTo(X(p.x), Z(p.z)) : g.moveTo(X(p.x), Z(p.z)))); };
    const order = [...net.roads].sort((a, b) => a.lanes - b.lanes);
    for (const r of order) { line(r); g.lineWidth = (r.width + 5) * S; g.strokeStyle = '#17121f'; g.stroke(); }
    for (const n of net.nodes.values()) if (n.kind === 'roundabout') { g.beginPath(); g.arc(X(n.x), Z(n.z), n.r * S, 0, TAU); g.fillStyle = '#b9aa97'; g.fill(); }
    for (const r of order) { line(r); g.lineWidth = Math.max(7, r.width - 1) * S; g.strokeStyle = r.kind === 'avenue' ? '#e9c98d' : r.kind === 'street' ? '#b9aa97' : '#93869a'; g.stroke(); }
    for (const n of net.nodes.values()) if (n.kind === 'roundabout') { g.beginPath(); g.arc(X(n.x), Z(n.z), n.island * S, 0, TAU); g.fillStyle = '#33513d'; g.fill(); }
  }

  // ---------- labels ----------
  const labels = new Map(), anchors = [];
  function label(name, px, color = '#1d1626', halo = '#f3e4c4') {
    const k = `${name}|${px}|${color}`;
    let c = labels.get(k);
    if (c) return c;
    c = document.createElement('canvas');
    let g = c.getContext('2d');
    g.font = `600 ${px}px ${FONT}`;
    c.width = Math.ceil(g.measureText(name).width + px); c.height = Math.ceil(px * 1.6);
    g = c.getContext('2d');
    g.font = `600 ${px}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.strokeStyle = halo; g.lineWidth = px * 0.36; g.strokeText(name, c.width / 2, c.height / 2);
    g.fillStyle = color; g.fillText(name, c.width / 2, c.height / 2);
    labels.set(k, c);
    return c;
  }
  for (const r of net.roads) for (let s = r.sA + 12; s < r.sB - 8; s += 28) { const p = net.sample(r, s); anchors.push({ name: SHORT[r.name] || r.name, x: p.x, z: p.z, h: p.heading }); }

  // ---------- GPS ----------
  const gps = { pts: null, target: null, dist: 0, at: -9, waypoint: null };
  function target() {
    if (gps.waypoint) return gps.waypoint;
    let best = null, bd = Infinity;
    for (const m of G.markers) {
      if (m.fixed || !m.blip || m.route === false) continue;
      const d = Math.hypot(m.x - G.player.pos.x, m.z - G.player.pos.z);
      if (d < bd) { bd = d; best = m; }
    }
    return best;
  }
  function updateGps() {
    const t = target(), p = G.player.pos;
    gps.target = t;
    if (!t) { gps.pts = null; gps.dist = 0; return; }
    const straight = Math.hypot(t.x - p.x, t.z - p.z);
    if (gps.waypoint && straight < 14) { setWaypoint(null); return; }
    if (straight < 25) { gps.pts = null; gps.dist = straight; return; }
    const r = net.route(p.x, p.z, t.x, t.z);
    gps.pts = r ? r.points : null; gps.dist = r ? r.length : straight;
  }
  let wp = null;
  function setWaypoint(pos) {
    if (wp) { const i = G.markers.indexOf(wp); if (i >= 0) G.markers.splice(i, 1); wp = null; }
    gps.waypoint = null;
    if (pos) { wp = { id: 'waypoint', kind: 'waypoint', x: pos.x, z: pos.z, label: 'Waypoint', blip: true, radius: 4, beam: true, route: true }; G.markers.push(wp); gps.waypoint = wp; }
    gps.at = -9;
  }

  // ---------- shared overlays ----------
  // A blip: a tile with cut corners and the kind's glyph.
  function blip(g, x, y, s, color, glyph, edge = false) {
    const r = s / 2, k = s * 0.24;
    g.beginPath();
    g.moveTo(x - r + k, y - r); g.lineTo(x + r - k, y - r); g.lineTo(x + r, y - r + k); g.lineTo(x + r, y + r - k); g.lineTo(x + r - k, y + r); g.lineTo(x - r + k, y + r); g.lineTo(x - r, y + r - k); g.lineTo(x - r, y - r + k); g.closePath();
    g.fillStyle = C.ink; g.lineWidth = s * 0.2; g.strokeStyle = C.ink; g.stroke();
    g.fillStyle = color; g.fill();
    g.fillStyle = C.ink; drawGlyph(g, glyph, x, y, s * 0.78);
    if (edge) { g.fillStyle = color; }
  }
  function arrow(g, x, y, rot, s) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.72, s * 0.8); g.lineTo(0, s * 0.42); g.lineTo(-s * 0.72, s * 0.8); g.closePath();
    g.lineJoin = 'round'; g.lineWidth = s * 0.5; g.strokeStyle = C.ink; g.stroke(); g.fillStyle = '#fff6e2'; g.fill();
    g.restore();
  }
  function strokeRoute(g, f, w) {
    if (!gps.pts || gps.pts.length < 2) return;
    g.beginPath();
    // Skip the part of the first segment behind the player's nearest point.
    gps.pts.forEach((p, i) => { const q = f(p.x, p.z); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); });
    g.lineCap = g.lineJoin = 'round';
    g.lineWidth = w * 1.7; g.strokeStyle = C.ink; g.stroke(); g.lineWidth = w; g.strokeStyle = C.hibiscus; g.stroke();
  }

  // ---------- minimap ----------
  // Arch: a semicircle on straight sides. (cx, cy) is the arch centre, r its radius, b the sill.
  function archPath(g, cx, cy, r, b) { g.beginPath(); g.moveTo(cx - r, b); g.lineTo(cx - r, cy); g.arc(cx, cy, r, Math.PI, TAU); g.lineTo(cx + r, b); g.closePath(); }

  const police = [];
  let zoom = 1.1;
  function drawMini(g, w, h, em, heading, dt) {
    const p = G.player.pos, sp = Math.abs(G.player.speed || 0), driving = !!G.player.vehicle;
    const pad = em * 1.05, r = w / 2 - pad, cx = w / 2, cy = pad + r, sill = h - em * 0.35;
    const wantZoom = (em / 10.5) * (driving ? Math.max(0.72, 1.12 - sp * 0.016) : 1.35);
    zoom += (wantZoom - zoom) * Math.min(1, dt * 1.5);
    const px = cx, py = cy + (sill - cy) * (driving ? 0.42 : 0.1);
    const ch = Math.cos(heading), sh = Math.sin(heading);
    const at = (x, z) => { const dx = x - p.x, dz = z - p.z; return [px + (dx * ch + dz * sh) * zoom, py + (-dx * sh + dz * ch) * zoom]; };
    g.clearRect(0, 0, w, h);
    archPath(g, cx, cy, r + em * 0.95, sill + em * 0.3); g.fillStyle = 'rgba(23,18,31,.86)'; g.fill();
    g.save();
    archPath(g, cx, cy, r, sill); g.clip();
    g.fillStyle = '#123a45'; g.fillRect(0, 0, w, h);
    const R = (Math.hypot(w, h) * 0.78) / zoom;
    g.save();
    g.translate(px, py); g.rotate(-heading); g.scale(zoom, zoom);
    g.drawImage(base, X(p.x - R), Z(p.z - R), 2 * R * S, 2 * R * S, -R, -R, 2 * R, 2 * R);
    g.restore();
    strokeRoute(g, at, em * 0.42);
    // Road names, the closest anchor per name, always readable left to right.
    const pick = new Map(), fx = p.x + sh * 20, fz = p.z - ch * 20, lim = (r * 0.92) / zoom;
    for (const a of anchors) {
      const d = Math.hypot(a.x - fx, a.z - fz);
      if (d > lim) continue;
      const q = pick.get(a.name);
      if (!q || d < q.d) pick.set(a.name, { a, d });
    }
    const placed = [];
    for (const [name, { a }] of [...pick].sort((m, n) => m[1].d - n[1].d)) {
      if (placed.length >= 5) break;
      const [x, y] = at(a.x, a.z);
      if (Math.hypot(x - px, y - py) < em * 1.6 && placed.length) continue;
      if (placed.some((q) => Math.hypot(q[0] - x, q[1] - y) < em * 3)) continue;
      let rot = a.h - heading - Math.PI / 2;
      rot = Math.atan2(Math.sin(rot), Math.cos(rot)); if (rot > Math.PI / 2) rot -= Math.PI; else if (rot < -Math.PI / 2) rot += Math.PI;
      const c = label(name, Math.max(9, Math.round(em * 0.94)));
      g.save(); g.translate(x, y); g.rotate(rot); g.drawImage(c, -c.width / 2, -c.height / 2); g.restore();
      placed.push([x, y]);
    }
    for (const l of map.LANDMARKS) {
      if (!ICON[l.id]) continue;
      const [x, y] = at(l.x, l.z);
      if (x < -20 || y < -20 || x > w + 20 || y > h + 20) continue;
      g.fillStyle = C.ink; g.globalAlpha = 0.75; g.beginPath(); g.arc(x, y, em * 0.72, 0, TAU); g.fill(); g.globalAlpha = 1;
      g.fillStyle = '#e8d4b0'; drawGlyph(g, ICON[l.id], x, y, em * 1.02);
    }
    g.restore();

    const inside = (x, y, m) => (y >= cy ? Math.abs(x - cx) <= r - m && y <= sill - m : Math.hypot(x - cx, y - cy) <= r - m);
    const place = (x, z, m, stick) => {
      let [bx, by] = at(x, z);
      if (inside(bx, by, m)) return [bx, by, false];
      if (!stick) return null;
      let lo = 0, hi = 1;
      for (let i = 0; i < 9; i++) { const k = (lo + hi) / 2; if (inside(px + (bx - px) * k, py + (by - py) * k, m)) lo = k; else hi = k; }
      return [px + (bx - px) * lo, py + (by - py) * lo, true];
    };
    const sv = map.SERVICES;
    for (const q of stations) { const b = place(q.x, q.z, em * 0.7, false); if (b) blip(g, b[0], b[1], em * 1.35, KIND.station.color, 'train'); }
    for (const q of sv.hospitals) { const b = place(q.x, q.z, em * 0.7, false); if (b) blip(g, b[0], b[1], em * 1.25, KIND.hospital.color, 'cross'); }
    for (const q of sv.policeStations) { const b = place(q.x, q.z, em * 0.7, false); if (b) blip(g, b[0], b[1], em * 1.25, KIND.police.color, 'shield'); }
    const ms = [...G.markers].filter((m) => m.blip).sort((a, b) => (a.fixed ? 0 : 1) - (b.fixed ? 0 : 1));
    for (const m of ms) {
      const k = KIND[m.kind] || KIND.objective, main = !m.fixed || m.kind === 'mission';
      const b = place(m.x, m.z, em * 0.8, main);
      if (b) blip(g, b[0], b[1], em * (main ? 1.55 : 1.3), m.color || k.color, m.glyph || k.glyph);
    }
    if (G.player.wanted > 0) {
      police.length = 0;
      for (const v of G.vehicles) if (v.driver === 'police' || (v.tags?.has?.('police') && !v.destroyed)) police.push(v);
      for (const q of G.peds) if (q.role === 'cop' && q.health > 0) police.push(q);
      const on = Math.floor(G.time.t * 4) % 2;
      for (const q of police) { const b = place(q.pos.x, q.pos.z, em * 0.4, false); if (!b) continue; g.beginPath(); g.arc(b[0], b[1], em * (q.spec ? 0.42 : 0.28), 0, TAU); g.fillStyle = on ? '#ff4b4b' : '#5a9bff'; g.fill(); g.lineWidth = em * 0.12; g.strokeStyle = C.ink; g.stroke(); }
    }
    arrow(g, px, py, G.player.heading - heading, em * 0.78);
    // North tick on the arch.
    const na = -heading - Math.PI / 2, nx = cx + Math.cos(na) * (r - em * 0.2), ny = cy + Math.sin(na) * (r - em * 0.2);
    if (ny <= cy) { g.font = `700 ${em * 0.95}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = em * 0.3; g.strokeStyle = C.ink; g.strokeText('N', nx, ny + em * 0.5); g.fillStyle = C.lamp; g.fillText('N', nx, ny + em * 0.5); }

    // ---- the necklace: health as a string of street lamps round the arch, armour inside it ----
    const pl = G.player, rr = r + em * 0.5, side = sill - cy, total = side * 2 + Math.PI * rr, N = 30;
    const along = (s) => (s < side ? [cx - rr, sill - s] : s < side + Math.PI * rr ? [cx + Math.cos(Math.PI + (s - side) / rr) * rr, cy + Math.sin(Math.PI + (s - side) / rr) * rr] : [cx + rr, cy + (s - side - Math.PI * rr)]);
    const lit = (Math.max(0, pl.health) / pl.maxHealth) * N, low = pl.health < 30, pulse = low ? 0.55 + 0.45 * Math.sin(G.time.t * 9) : 1;
    for (let i = 0; i < N; i++) {
      const [x, y] = along(((i + 0.5) / N) * total), f = Math.min(1, Math.max(0, lit - i));
      g.beginPath(); g.arc(x, y, em * 0.2, 0, TAU); g.fillStyle = '#4a3f57'; g.fill();
      if (f > 0) {
        g.globalAlpha = f * 0.3 * pulse; g.fillStyle = low ? C.hibiscus : C.lamp; g.beginPath(); g.arc(x, y, em * 0.46, 0, TAU); g.fill();
        g.globalAlpha = f * pulse; g.fillStyle = low ? '#ff8a7e' : '#ffd58a'; g.beginPath(); g.arc(x, y, em * 0.24, 0, TAU); g.fill(); g.globalAlpha = 1;
      }
    }
    archLine(g, cx, cy, r + em * 0.06, sill, em * 0.2, '#4a3f57', 1);
    if (pl.armour > 0) archLine(g, cx, cy, r + em * 0.06, sill, em * 0.26, C.sea, pl.armour / 100);
  }
  function archLine(g, cx, cy, r, b, w, color, f) {
    const len = (b - cy) * 2 + Math.PI * r;
    g.beginPath(); g.moveTo(cx - r, b); g.lineTo(cx - r, cy); g.arc(cx, cy, r, Math.PI, TAU); g.lineTo(cx + r, b);
    g.lineWidth = w; g.strokeStyle = color; g.lineCap = 'butt';
    if (f < 1) g.setLineDash([len * f, len]);
    g.stroke(); g.setLineDash([]);
  }

  // ---------- full-screen map ----------
  const view = { x: -170, z: -110, zoom: 0.4, w: 1, h: 1 };
  const toScreen = (x, z) => [view.w / 2 + (x - view.x) * view.zoom, view.h / 2 + (z - view.z) * view.zoom];
  const toWorld = (sx, sy) => ({ x: view.x + (sx - view.w / 2) / view.zoom, z: view.z + (sy - view.h / 2) / view.zoom });

  // One name per road, painted along its longest straight-ish run.
  const spines = [];
  {
    const seen = new Map();
    for (const r of net.roads) { const l = r.sB - r.sA; const q = seen.get(r.name) || []; q.push({ r, l }); seen.set(r.name, q); }
    for (const [name, list] of seen) { list.sort((a, b) => b.l - a.l); list.slice(0, list.length > 2 ? 2 : 1).forEach(({ r, l }, i) => spines.push({ name, r, l, minor: i > 0 })); }
  }
  function textAlong(g, name, road, size) {
    const h = net.sample(road, (road.sA + road.sB) / 2).heading, flip = Math.sin(h) < -0.02 || (Math.abs(Math.sin(h)) <= 0.02 && Math.cos(h) < 0);
    g.font = `600 ${size}px ${FONT}`;
    const width = g.measureText(name).width / view.zoom;
    if (width > road.sB - road.sA + 12) return false;
    let s = (road.sA + road.sB) / 2 + (flip ? width / 2 : -width / 2);
    for (const chr of name) {
      const w = g.measureText(chr).width / view.zoom, q = net.sample(road, s + (flip ? -w / 2 : w / 2));
      const [x, y] = toScreen(q.x, q.z);
      g.save(); g.translate(x, y); g.rotate(q.heading - Math.PI / 2 + (flip ? Math.PI : 0));
      g.lineWidth = size * 0.3; g.strokeStyle = '#f3e4c4'; g.lineJoin = 'round'; g.strokeText(chr, 0, 0); g.fillStyle = '#1d1626'; g.fillText(chr, 0, 0); g.restore();
      s += flip ? -w : w;
    }
    return true;
  }
  function drawFull(g, w, h, em) {
    view.w = w; view.h = h;
    g.fillStyle = '#123a45'; g.fillRect(0, 0, w, h);
    const [x0, y0] = toScreen(OX, OZ);
    g.imageSmoothingQuality = 'high';
    g.drawImage(base, x0, y0, MW * view.zoom, MH * view.zoom);
    strokeRoute(g, toScreen, em * 0.4);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const size = Math.max(em * 0.95, Math.min(em * 1.2, view.zoom * 13));
    for (const s of spines) if (!s.minor || view.zoom > 0.8) textAlong(g, s.name, s.r, size) || textAlong(g, SHORT[s.name] || s.name, s.r, size);
    // Icons first (their boxes are remembered), then names in whatever free place is nearest.
    const taken = [], box = (x, y, hw, hh) => taken.push([x - hw, y - hh, x + hw, y + hh]);
    const cover = (x, y, hw, hh) => { let n = 0; for (const t of taken) n += Math.max(0, Math.min(x + hw, t[2]) - Math.max(x - hw, t[0])) * Math.max(0, Math.min(y + hh, t[3]) - Math.max(y - hh, t[1])); return n; };
    const icon = (p, size, color, glyph) => { const [x, y] = toScreen(p.x, p.z); blip(g, x, y, size, color, glyph); box(x, y, size * 0.62, size * 0.62); };
    const marks = [];
    for (const l of map.LANDMARKS) {
      const [x, y] = toScreen(l.x, l.z);
      if (x < -em * 4 || y < -em * 2 || x > w + em * 4 || y > h + em * 2) continue;
      if (ICON[l.id]) { g.fillStyle = C.ink; g.beginPath(); g.arc(x, y, em * 0.75, 0, TAU); g.fill(); g.fillStyle = '#e8d4b0'; drawGlyph(g, ICON[l.id], x, y, em); box(x, y, em * 0.75, em * 0.75); }
      marks.push({ l, x, y });
    }
    const sv = map.SERVICES;
    for (const q of stations) icon(q, em * 1.5, KIND.station.color, 'train');
    for (const q of sv.hospitals) icon(q, em * 1.3, KIND.hospital.color, 'cross');
    for (const q of sv.policeStations) icon(q, em * 1.3, KIND.police.color, 'shield');
    for (const m of [...G.markers].filter((q) => q.blip).sort((a, b) => (a.fixed ? 0 : 1) - (b.fixed ? 0 : 1))) { const k = KIND[m.kind] || KIND.objective; icon(m, em * (m.fixed && m.kind !== 'mission' ? 1.4 : 1.8), m.color || k.color, m.glyph || k.glyph); }
    { const [x, y] = toScreen(G.player.pos.x, G.player.pos.z); box(x, y, em, em); }
    // must: draw in the least covered place even when none is free.
    const name = (text, x, y, size, weight, fill, halo, spots, must) => {
      g.font = `${weight} ${size}px ${FONT}`;
      const hw = g.measureText(text).width / 2 + size * 0.2, hh = size * 0.62;
      let best = null, bs = Infinity;
      for (const [dx, dy] of spots(hw, hh)) { const n = cover(x + dx, y + dy, hw, hh); if (n < bs - 0.01) { bs = n; best = [x + dx, y + dy]; } if (!n) break; }
      if (bs > (must ? Infinity : hw * hh * 0.1)) return;
      g.lineJoin = 'round'; g.lineWidth = size * 0.32; g.strokeStyle = halo; g.strokeText(text, best[0], best[1]); g.fillStyle = fill; g.fillText(text, best[0], best[1]);
      box(best[0], best[1], hw, hh);
    };
    const around = (r) => () => { const o = [[0, 0]]; for (const k of [1, 2, 3, 4, 5.5, 7]) for (let i = 0; i < 8; i++) o.push([Math.sin(i * 0.785) * r * k * 1.5, -Math.cos(i * 0.785) * r * k]); return o; };
    for (const d of map.DISTRICTS) { const [x, y] = toScreen(d.x, d.z); name(d.name.toUpperCase(), x, y - em * 1.4, em * 1.25, 700, '#ffe9bd', '#17121f', around(em * 0.9), true); }
    const beside = (hw, hh) => [[em + hw, 0], [-em - hw, 0], [0, em * 0.95 + hh], [0, -em * 0.95 - hh], [em + hw, hh * 1.6], [-em - hw, hh * 1.6], [em + hw, -hh * 1.6], [-em - hw, -hh * 1.6]];
    marks.sort((a, b) => (ICON[b.l.id] ? 1 : 0) - (ICON[a.l.id] ? 1 : 0));
    for (const { l, x, y } of marks) if (l.name) name(l.name, x, y, em * 0.92, 600, '#d9c6e8', '#17121f', beside, false);
    const [x, y] = toScreen(G.player.pos.x, G.player.pos.z);
    arrow(g, x, y, G.player.heading, em);
  }

  return {
    build, base, gps, updateGps, setWaypoint, drawMini, drawFull, view, toWorld, toScreen, ICON, FONT,
    fit(w, h) { view.zoom = Math.min(w / 1330, h / 1830); view.x = -170; view.z = -105; },
  };
}

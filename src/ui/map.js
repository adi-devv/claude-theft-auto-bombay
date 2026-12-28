// The city map: pre-rendered once to a canvas, then used by the square minimap (rotating,
// 15 Hz at most) and by the full-screen map. Owner: PLAY.
import { C, KIND, drawGlyph } from './glyphs.js';
import { stationsOf } from '../missions/trains.js';

const S = 1.5, OX = -900, OZ = -1070, MW = 1460, MH = 1930; // px per metre, world origin and extent
const FONT = 'Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Segoe UI", system-ui, sans-serif';
const TAU = Math.PI * 2;
const SEA = '#17506a', SEA2 = '#24627c', PARK = '#3f7f4d';
const ROAD = { avenue: { w: 3, fill: '#ffe3a8', edge: '#7a5326' }, street: { w: 0, fill: '#cbbccb', edge: '#17121f' }, lane: { w: -2, fill: '#80738e', edge: '#17121f' } }; // extra metres of width, colours
const roadLook = (r) => (r.kind === 'avenue' ? ROAD.avenue : r.lanes > 1 || r.kind === 'street' ? ROAD.street : ROAD.lane);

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
  land.fillStyle = SEA; land.fillRect(0, 0, 48, 24);
  land.strokeStyle = SEA2; land.lineWidth = 1.6;
  for (const [ox, oy] of [[0, 8], [24, 20]]) for (const dx of [-48, 0, 48]) { land.beginPath(); land.arc(ox + dx + 12, oy + 8, 12, Math.PI * 1.15, Math.PI * 1.85); land.stroke(); }

  function build() {
    const g = base.getContext('2d');
    g.fillStyle = g.createPattern(land.canvas, 'repeat'); g.fillRect(0, 0, base.width, base.height);
    const poly = (pts) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(X(p[0]), Z(p[1])) : g.moveTo(X(p[0]), Z(p[1])))); g.closePath(); };
    poly(map.LAND); g.lineWidth = 12; g.strokeStyle = '#8fdcd366'; g.stroke(); g.fillStyle = '#2b2438'; g.fill();
    const zc = { grass: PARK, sand: '#c9a566', plaza: '#443a52', rail: '#231d2e', road: '#443a52' };
    for (const z of map.ZONES) {
      if (z.circle) { g.beginPath(); g.arc(X(z.circle.x), Z(z.circle.z), z.circle.r * S, 0, TAU); } else poly(z.poly);
      g.fillStyle = z.use === 'restricted' ? '#231d2e' : zc[z.surface] || '#443a52'; g.fill();
    }
    // Building footprints straight from the collision world.
    g.fillStyle = '#382f4a'; g.strokeStyle = '#453a5a'; g.lineWidth = 1;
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
    const rank = (q) => (q.kind === 'avenue' ? 9 : roadLook(q) === ROAD.street ? 5 : 1), order = [...net.roads].sort((a, b) => rank(a) - rank(b) || a.lanes - b.lanes);
    for (const r of order) { const k = roadLook(r); line(r); g.lineWidth = (r.width + 6 + k.w) * S; g.strokeStyle = k.edge; g.stroke(); }
    for (const n of net.nodes.values()) if (n.kind === 'roundabout') { g.beginPath(); g.arc(X(n.x), Z(n.z), n.r * S, 0, TAU); g.fillStyle = ROAD.street.fill; g.fill(); }
    for (const r of order) { const k = roadLook(r); line(r); g.lineWidth = Math.max(6, r.width - 1 + k.w) * S; g.strokeStyle = k.fill; g.stroke(); }
    for (const n of net.nodes.values()) if (n.kind === 'roundabout') { g.beginPath(); g.arc(X(n.x), Z(n.z), n.island * S, 0, TAU); g.fillStyle = PARK; g.fill(); }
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
    // The step's own marker, or between jobs the next story meeting.
    if (!G.mission.id) return null; // no route until a job starts, or the player drops a pin
    if (G.missions?.guide) return G.missions.guide.pick(true);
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
    if (gps.waypoint && straight < (gps.waypoint.track ? 3 : 14)) { setWaypoint(null); return; }
    if (straight < 25) { gps.pts = null; gps.dist = straight; return; }
    const r = net.route(p.x, p.z, t.x, t.z);
    gps.pts = r ? r.points : null; gps.dist = r ? r.length : straight;
  }
  let wp = null;
  function setWaypoint(pos) {
    if (wp) { const i = G.markers.indexOf(wp); if (i >= 0) G.markers.splice(i, 1); wp = null; }
    gps.waypoint = null;
    if (pos) { wp = { id: 'waypoint', kind: 'waypoint', x: pos.x, z: pos.z, label: pos.label || 'Map pin', goal: pos.goal || '', track: !!pos.track, blip: true, radius: 4, beam: true, route: true }; G.markers.push(wp); gps.waypoint = wp; }
    gps.at = -9;
  }

  // ---------- shared overlays ----------
  // A blip: the outline says what sort of place it is, the glyph says which.
  function outline(g, x, y, s, shape) {
    const r = s / 2;
    g.beginPath();
    if (shape === 'hex') { for (let i = 0; i < 6; i++) g.lineTo(x + Math.cos(i * 1.0472) * r * 1.3, y + Math.sin(i * 1.0472) * r * 1.3); g.closePath(); }
    else if (shape === 'circle') g.arc(x, y, r * 1.05, 0, TAU);
    else if (shape === 'diamond') { const d = r * 1.32; g.moveTo(x, y - d); g.lineTo(x + d, y); g.lineTo(x, y + d); g.lineTo(x - d, y); g.closePath(); }
    else if (shape === 'shield') { g.moveTo(x, y - r * 1.15); g.lineTo(x + r, y - r * 0.75); g.lineTo(x + r, y); g.quadraticCurveTo(x + r * 0.85, y + r * 0.85, x, y + r * 1.25); g.quadraticCurveTo(x - r * 0.85, y + r * 0.85, x - r, y); g.lineTo(x - r, y - r * 0.75); g.closePath(); }
    else if (shape === 'cross') { const a = r * 0.42, b = r * 1.08; [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]].forEach(([p, q], i) => (i ? g.lineTo(x + p, y + q) : g.moveTo(x + p, y + q))); g.closePath(); }
    else if (shape === 'pin') { g.arc(x, y - r * 0.35, r * 0.85, Math.PI * 0.84, Math.PI * 2.16); g.lineTo(x, y + r * 1.3); g.closePath(); }
    else { const k = s * 0.2; g.moveTo(x - r + k, y - r); g.lineTo(x + r - k, y - r); g.lineTo(x + r, y - r + k); g.lineTo(x + r, y + r - k); g.lineTo(x + r - k, y + r); g.lineTo(x - r + k, y + r); g.lineTo(x - r, y + r - k); g.lineTo(x - r, y - r + k); g.closePath(); }
  }
  function blip(g, x, y, s, color, glyph, shape) {
    outline(g, x, y, s, shape);
    g.lineJoin = 'round'; g.lineWidth = s * 0.26; g.strokeStyle = C.ink; g.stroke();
    g.fillStyle = shape === 'cross' ? '#ff4b4b' : color; g.fill();
    if (shape === 'cross') { g.lineWidth = s * 0.1; g.strokeStyle = '#fff'; g.stroke(); return; }
    if (shape === 'shield') { g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5, q = s * (i % 2 ? 0.12 : 0.3); g.lineTo(x + Math.sin(a) * q, y - Math.cos(a) * q); } g.closePath(); g.fill(); return; }
    if (shape === 'pin') { g.fillStyle = C.ink; g.beginPath(); g.arc(x, y - s * 0.18, s * 0.17, 0, TAU); g.fill(); return; }
    g.fillStyle = C.ink; drawGlyph(g, glyph, x, y, s * (shape === 'diamond' ? 0.7 : 0.78));
  }
  const mark = (g, x, y, s, m) => { const k = KIND[m.kind] || KIND.objective; blip(g, x, y, s, m.color || k.color, m.glyph || k.glyph, m.moving ? 'hex' : k.shape); };
  // The same marker as a picture, for the legend.
  function iconUrl(kind) { const c = document.createElement('canvas'); c.width = c.height = 64; mark(c.getContext('2d'), 32, 32, 38, { kind }); return c.toDataURL(); }
  function arrow(g, x, y, rot, s) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.72, s * 0.8); g.lineTo(0, s * 0.42); g.lineTo(-s * 0.72, s * 0.8); g.closePath();
    g.lineJoin = 'round'; g.lineWidth = s * 0.75; g.strokeStyle = C.ink; g.stroke(); g.lineWidth = s * 0.3; g.strokeStyle = C.sea; g.stroke(); g.fillStyle = '#ffffff'; g.fill();
    g.restore();
  }
  function strokeRoute(g, f, w) {
    if (!gps.pts || gps.pts.length < 2) return;
    g.beginPath();
    // Skip the part of the first segment behind the player's nearest point.
    gps.pts.forEach((p, i) => { const q = f(p.x, p.z); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); });
    g.lineCap = g.lineJoin = 'round';
    g.lineWidth = w * 1.75; g.strokeStyle = C.ink; g.stroke(); g.lineWidth = w; g.strokeStyle = gps.waypoint ? '#a45cff' : '#ff3d3d'; g.stroke();
  }

  // ---------- minimap ----------
  // A square frame with softened top corners. (cx, cy) is its centre, r half its width, b the sill.
  function framePath(g, cx, cy, r, b, close = true) { const q = r * 0.07, x0 = cx - r, x1 = cx + r, y0 = cy - r; g.beginPath(); g.moveTo(x0, b); g.lineTo(x0, y0 + q); g.arcTo(x0, y0, x0 + q, y0, q); g.lineTo(x1 - q, y0); g.arcTo(x1, y0, x1, y0 + q, q); g.lineTo(x1, b); if (close) g.closePath(); }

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
    framePath(g, cx, cy, r + em * 0.95, sill + em * 0.3); g.fillStyle = 'rgba(23,18,31,.86)'; g.fill();
    g.save();
    framePath(g, cx, cy, r, sill); g.clip();
    g.fillStyle = SEA; g.fillRect(0, 0, w, h);
    const R = (Math.hypot(w, h) * 0.78) / zoom;
    g.save();
    g.translate(px, py); g.rotate(-heading); g.scale(zoom, zoom);
    g.drawImage(base, X(p.x - R), Z(p.z - R), 2 * R * S, 2 * R * S, -R, -R, 2 * R, 2 * R);
    g.restore();
    strokeRoute(g, at, em * 0.55);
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
      if (placed.length >= 4) break;
      const [x, y] = at(a.x, a.z);
      let rot = a.h - heading - Math.PI / 2;
      rot = Math.atan2(Math.sin(rot), Math.cos(rot)); if (rot > Math.PI / 2) rot -= Math.PI; else if (rot < -Math.PI / 2) rot += Math.PI;
      const c = label(name, Math.max(10, Math.round(em * 1.02))), level = Math.abs(rot) > 0.62;
      if (level) rot = 0;
      // Slid sideways until the whole name is inside the frame; left out if it would cover the player.
      const hw = c.width / 2 * Math.cos(rot), hh = c.height / 2 + c.width / 2 * Math.abs(Math.sin(rot)), top = y - hh, room = r - hw - em * 0.2;
      if (room < 0 || y + hh > sill || top < cy - r) continue;
      const lx = level ? Math.min(cx + room, Math.max(cx - room, x)) : x; if (Math.abs(lx - cx) > room) continue;
      if (Math.abs(lx - px) < hw + em * 0.7 && Math.abs(y - py) < hh + em * 0.9) continue;
      if (placed.some((q) => Math.abs(q[0] - lx) < hw + q[2] && Math.abs(q[1] - y) < hh + q[3])) continue;
      g.save(); g.translate(lx, y); g.rotate(rot); g.drawImage(c, -c.width / 2, -c.height / 2); g.restore();
      placed.push([lx, y, hw, hh]);
    }
    for (const l of map.LANDMARKS) {
      if (!ICON[l.id]) continue;
      const [x, y] = at(l.x, l.z);
      if (x < -20 || y < -20 || x > w + 20 || y > h + 20) continue;
      g.fillStyle = C.ink; g.globalAlpha = 0.75; g.beginPath(); g.arc(x, y, em * 0.72, 0, TAU); g.fill(); g.globalAlpha = 1;
      g.fillStyle = '#e8d4b0'; drawGlyph(g, ICON[l.id], x, y, em * 1.02);
    }
    // Beacons lit: the whole map takes the colour of the lamps, red and blue by turns.
    if (G.player.wanted > 0) { const cool = G.wantedSys?.searching, k = 0.5 + 0.5 * Math.sin(G.time.t * 6); g.globalAlpha = (0.1 + 0.03 * G.player.wanted) * (cool ? 0.5 : 1); g.fillStyle = k > 0.5 ? '#ff2a2a' : '#2a62ff'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
    g.restore();

    const inside = (x, y, m) => Math.abs(x - cx) <= r - m && y >= cy - r + m && y <= sill - m;
    const place = (x, z, m, stick) => {
      let [bx, by] = at(x, z);
      if (inside(bx, by, m)) return [bx, by, false];
      if (!stick) return null;
      let lo = 0, hi = 1;
      for (let i = 0; i < 9; i++) { const k = (lo + hi) / 2; if (inside(px + (bx - px) * k, py + (by - py) * k, m)) lo = k; else hi = k; }
      return [px + (bx - px) * lo, py + (by - py) * lo, true];
    };
    const sv = map.SERVICES;
    for (const q of stations) { const b = place(q.x, q.z, em * 0.7, false); if (b) mark(g, b[0], b[1], em * 1.4, { kind: 'station' }); }
    for (const q of sv.hospitals) { const b = place(q.x, q.z, em * 0.7, false); if (b) mark(g, b[0], b[1], em * 1.5, { kind: 'hospital' }); }
    for (const q of sv.policeStations) { const b = place(q.x, q.z, em * 0.7, false); if (b) mark(g, b[0], b[1], em * 1.4, { kind: 'police' }); }
    const ms = [...G.markers].filter((m) => m.blip).sort((a, b) => (a.fixed ? 0 : 1) - (b.fixed ? 0 : 1));
    for (const m of ms) {
      const main = !m.fixed || m.kind === 'mission';
      const b = place(m.x, m.z, em * 0.8, main);
      if (!b) continue;
      // Somebody on the move: a ring that beats, so it cannot be taken for a place.
      if (m.moving) { const k = (G.time.t * 1.2) % 1; g.globalAlpha = 1 - k; g.beginPath(); g.arc(b[0], b[1], em * (1 + k * 1.1), 0, TAU); g.lineWidth = em * 0.22; g.strokeStyle = '#ffffff'; g.stroke(); g.globalAlpha = 1; }
      mark(g, b[0], b[1], em * (main ? 1.6 : 1.35), m);
    }
    if (G.player.wanted > 0) {
      police.length = 0;
      for (const v of G.vehicles) if (v.driver === 'police' || (v.tags?.has?.('police') && !v.destroyed)) police.push(v);
      for (const q of G.peds) if (q.role === 'cop' && q.health > 0) police.push(q);
      const on = Math.floor(G.time.t * 4) % 2;
      for (const q of police) { const b = place(q.pos.x, q.pos.z, em * 0.4, false); if (!b) continue; g.beginPath(); g.arc(b[0], b[1], em * (q.spec ? 0.42 : 0.28), 0, TAU); g.fillStyle = on ? '#ff4b4b' : '#5a9bff'; g.fill(); g.lineWidth = em * 0.12; g.strokeStyle = C.ink; g.stroke(); }
    }
    // North: a badge that rides round the rim, always on it.
    { const dx = -Math.sin(heading), dy = -Math.cos(heading), nx0 = px, ny0 = py; let lo = 0, hi = r * 3; for (let i = 0; i < 12; i++) { const k = (lo + hi) / 2; if (inside(nx0 + dx * k, ny0 + dy * k, em * 0.75)) lo = k; else hi = k; }
      const nx = nx0 + dx * lo, ny = ny0 + dy * lo; g.beginPath(); g.arc(nx, ny, em * 0.72, 0, TAU); g.fillStyle = C.ink; g.fill(); g.lineWidth = em * 0.13; g.strokeStyle = C.lamp; g.stroke();
      g.font = `700 ${em * 0.98}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = C.lamp; g.fillText('N', nx, ny + em * 0.05); }
    arrow(g, px, py, G.player.heading - heading, em * 0.85); // last, so nothing ever covers it

    // ---- the necklace: health as a string of street lamps round the frame, armour inside it ----
    const pl = G.player, rr = r + em * 0.5, side = sill - (cy - rr), total = side * 2 + rr * 2, N = 30;
    const along = (s) => (s < side ? [cx - rr, sill - s] : s < side + rr * 2 ? [cx - rr + (s - side), cy - rr] : [cx + rr, cy - rr + (s - side - rr * 2)]);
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
    const len = (b - cy + r) * 2 + r * 2;
    framePath(g, cx, cy, r, b, false);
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
  // Letters set along the road, slid along it to a stretch that no marker covers.
  function textAlong(g, name, road, size, taken) {
    g.font = `600 ${size}px ${FONT}`;
    const width = g.measureText(name).width / view.zoom, len = road.sB - road.sA;
    if (width > len + 12) return false;
    const mid = (road.sA + road.sB) / 2, play = Math.max(0, (len - width) / 2), pad = size * 0.55;
    const run = (at) => {
      const h = net.sample(road, at).heading, flip = Math.sin(h) < -0.02 || (Math.abs(Math.sin(h)) <= 0.02 && Math.cos(h) < 0), out = [];
      let s = at + (flip ? width / 2 : -width / 2);
      for (const chr of name) { const w = g.measureText(chr).width / view.zoom, q = net.sample(road, s + (flip ? -w / 2 : w / 2)), [x, y] = toScreen(q.x, q.z); out.push({ chr, x, y, a: q.heading - Math.PI / 2 + (flip ? Math.PI : 0) }); s += flip ? -w : w; }
      return out;
    };
    const clear = (o) => !o.some((q) => taken.some((t) => q.x > t[0] - pad && q.x < t[2] + pad && q.y > t[1] - pad && q.y < t[3] + pad));
    let best = null;
    for (const k of [0, 0.3, -0.3, 0.6, -0.6, 0.95, -0.95]) { const o = run(mid + play * k); if (clear(o)) { best = o; break; } }
    if (!best) return false;
    for (const pass of [0, 1]) for (const q of best) { g.save(); g.translate(q.x, q.y); g.rotate(q.a); if (pass) { g.fillStyle = '#1d1626'; g.fillText(q.chr, 0, 0); } else { g.lineWidth = size * 0.34; g.strokeStyle = '#f8ead0'; g.lineJoin = 'round'; g.strokeText(q.chr, 0, 0); } g.restore(); }
    for (const q of best) taken.push([q.x - pad, q.y - pad, q.x + pad, q.y + pad]);
    return true;
  }
  function drawFull(g, w, h, em) {
    view.w = w; view.h = h;
    g.fillStyle = SEA; g.fillRect(0, 0, w, h);
    const [x0, y0] = toScreen(OX, OZ);
    g.imageSmoothingQuality = 'high';
    g.drawImage(base, x0, y0, MW * view.zoom, MH * view.zoom);
    strokeRoute(g, toScreen, em * 0.4);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const size = Math.max(em * 0.95, Math.min(em * 1.2, view.zoom * 13));
    // Icons first (their boxes are remembered), then names in whatever free place is nearest.
    const taken = [], box = (x, y, hw, hh) => taken.push([x - hw, y - hh, x + hw, y + hh]);
    const cover = (x, y, hw, hh) => { let n = 0; for (const t of taken) n += Math.max(0, Math.min(x + hw, t[2]) - Math.max(x - hw, t[0])) * Math.max(0, Math.min(y + hh, t[3]) - Math.max(y - hh, t[1])); return n; };
    const icons = [], icon = (p, size, m) => { const [x, y] = toScreen(p.x, p.z); icons.push([x, y, size, m]); box(x, y, size * 0.66, size * 0.66); };
    const marks = [];
    for (const l of map.LANDMARKS) {
      const [x, y] = toScreen(l.x, l.z);
      if (x < -em * 4 || y < -em * 2 || x > w + em * 4 || y > h + em * 2) continue;
      if (ICON[l.id]) { g.fillStyle = C.ink; g.beginPath(); g.arc(x, y, em * 0.75, 0, TAU); g.fill(); g.fillStyle = '#e8d4b0'; drawGlyph(g, ICON[l.id], x, y, em); box(x, y, em * 0.75, em * 0.75); }
      marks.push({ l, x, y });
    }
    const sv = map.SERVICES;
    for (const q of stations) icon(q, em * 1.5, { kind: 'station' });
    for (const q of sv.hospitals) icon(q, em * 1.45, { kind: 'hospital' });
    for (const q of sv.policeStations) icon(q, em * 1.35, { kind: 'police' });
    for (const m of [...G.markers].filter((q) => q.blip).sort((a, b) => (a.fixed ? 0 : 1) - (b.fixed ? 0 : 1))) icon(m, em * (m.fixed && m.kind !== 'mission' ? 1.35 : 1.8), m);
    { const [x, y] = toScreen(G.player.pos.x, G.player.pos.z); box(x, y, em, em); }
    // Road names go where no marker sits on them, then the markers themselves.
    for (const s of spines) if (!s.minor || view.zoom > 0.8) textAlong(g, s.name, s.r, size, taken) || textAlong(g, SHORT[s.name] || s.name, s.r, size, taken);
    for (const [x, y, z, m] of icons) mark(g, x, y, z, m);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    // must: draw in the least covered place even when none is free.
    const name = (text, x, y, size, weight, fill, halo, spots, must) => {
      g.font = `${weight} ${size}px ${FONT}`;
      const hw = g.measureText(text).width / 2 + size * 0.2, hh = size * 0.62;
      let best = null, bs = Infinity;
      if (x < -hw || y < -hh || x > w + hw || y > h + hh) return; // its place is off the sheet
      for (const [dx, dy] of spots(hw, hh)) { const X = Math.min(w - hw - 6, Math.max(hw + 6, x + dx)), Y = Math.min(h - hh - 6, Math.max(hh + 6, y + dy)), n = cover(X, Y, hw, hh); if (n < bs - 0.01) { bs = n; best = [X, Y]; } if (!n) break; }
      if (bs > (must ? Infinity : hw * hh * 0.1)) return;
      g.lineJoin = 'round'; g.lineWidth = size * 0.32; g.strokeStyle = halo; g.strokeText(text, best[0], best[1]); g.fillStyle = fill; g.fillText(text, best[0], best[1]);
      box(best[0], best[1], hw, hh);
    };
    const around = (r) => () => { const o = [[0, 0]]; for (const k of [1, 2, 3, 4, 5.5, 7]) for (let i = 0; i < 8; i++) o.push([Math.sin(i * 0.785) * r * k * 1.5, -Math.cos(i * 0.785) * r * k]); return o; };
    for (const d of map.DISTRICTS) { const [x, y] = toScreen(d.x, d.z); name(d.name.toUpperCase(), x, y - em * 1.4, em * 1.25, 700, '#ffe9bd', '#17121f', around(em * 0.9), true); }
    const beside = (hw, hh) => [[em + hw, 0], [-em - hw, 0], [0, em * 0.95 + hh], [0, -em * 0.95 - hh], [em + hw, hh * 1.6], [-em - hw, hh * 1.6], [em + hw, -hh * 1.6], [-em - hw, -hh * 1.6]];
    marks.sort((a, b) => (ICON[b.l.id] ? 1 : 0) - (ICON[a.l.id] ? 1 : 0));
    for (const { l, x, y } of marks) if (l.name) name(l.name, x, y, em * 0.92, 600, '#d9c6e8', '#17121f', beside, false);
    // The water, named as on a chart, wherever there is open sea on screen.
    for (const [text, wx, wz] of [['ARABIAN SEA', -760, -330], ['BACK BAY', -640, 60], ['BOMBAY HARBOUR', 420, 330]]) { const [sx, sy] = toScreen(wx, wz); g.font = `italic 600 ${em * 1.35}px ${FONT}`; const hw = g.measureText(text).width / 2; if (cover(sx, sy, hw, em) > 0) continue; g.fillStyle = '#a9dbe6cc'; g.fillText(text, sx, sy); }
    const [x, y] = toScreen(G.player.pos.x, G.player.pos.z);
    arrow(g, x, y, G.player.heading, em * 1.15);
  }

  return {
    build, base, gps, updateGps, setWaypoint, iconUrl, drawMini, drawFull, view, toWorld, toScreen, ICON, FONT,
    // The whole city, in the part of the screen the legend leaves free.
    fit(w, h) { const side = w > h * 1.3 ? 0.21 : 0; const foot = side ? 0.1 : 0; view.zoom = Math.min((w * (1 - side)) / 1330, (h * (1 - foot)) / 1880); view.x = -120 + (w * side) / 2 / view.zoom; view.z = -90 + (h * foot) / 2 / view.zoom; },
  };
}

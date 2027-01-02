// The city map: one flat, quiet sheet. The minimap reads it from a canvas painted once per
// window size; the full-screen map paints the same shapes as vectors, sharp at any zoom. Owner: PLAY.
import { GLYPH, KIND, drawGlyph } from './glyphs.js';
import { stationsOf } from '../missions/trains.js';
import { motion, metrics, swap } from './motion.js';

const FONT = 'Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Segoe UI", system-ui, sans-serif';
const TAU = Math.PI * 2;
// Flat tones, the same by day and by night. One accent, kept for where to go; red and blue only for police.
export const TONE = {
  sea: '#1b2831', land: '#33373a', park: '#3b483f', block: '#3a3e42', road: '#979c9e', rail: '#757a7d',
  home: '#6fcf8a', dot: '#4b9bff',
  ink: '#17191c', text: '#ebe8e1', soft: '#a9acab', accent: '#f2a93b', red: '#e2574f', blue: '#5c8fe8',
};
const MAIN = 15, MINOR = 7.5, WIDE = 24; // metres of stroke for the two weights of road; the bay drive keeps its true width close up

const SHORT = {
  'Chhatrapati Shivaji Maharaj Marg': 'C. S. M. Marg', 'Mahatma Gandhi Road': 'M. G. Road', 'Dadabhai Naoroji Road': 'D. N. Road',
  'Shahid Bhagat Singh Road': 'S. B. S. Road', 'Karmaveer Bhaurao Patil Marg': 'K. B. Patil Marg', 'Sardar Vallabhbhai Patel Road': 'S. V. P. Road',
  'Barrister Rajni Patel Marg': 'B. R. Patel Marg', 'Free Press Journal Marg': 'Free Press Marg', 'Walchand Hirachand Marg': 'W. H. Marg',
  'Shoorji Vallabhdas Marg': 'S. V. Marg', 'Maharshi Karve Road': 'M. Karve Road', 'P. J. Ramchandani Marg': 'P. J. Ramchandani',
};
// Landmarks named even with the whole city on screen; the rest are named a step closer in.
const KNOWN = new Set(['gateway', 'cst', 'crawford', 'rajabai', 'wankhede', 'museum', 'airindia', 'mantralaya']);
// What the player can steer by from anywhere: these keep to the edge of the small map, each in its own colour.
const PINS = { mission: TONE.accent, waypoint: TONE.dot, home: TONE.home };
const LEGEND = [
  ['mission', 'Next story mission'], ['home', 'Your home'], ['tower', 'Aasmaan House'], ['race', 'Street race'], ['boat', 'Boat job'], ['dabba', 'Tiffin round'], ['sights', 'Sightseeing fare'], ['ferry', 'Harbour launch'], ['cab', 'Free taxi'], ['door', 'Open building'], ['stash', 'Hidden find'],
  ['food', 'Food'], ['vadapav', 'Vada pav'], ['arms', 'Umbrella shop'], ['garage', 'Garage'],
];

export function createMap(G) {
  const map = G.world.map, net = G.world.roadnet;
  const stations = stationsOf(map);
  const short = (name) => SHORT[name] || name;

  // ---------- the sheet ----------
  // Everything is measured from the map data, so the city can grow without a change here.
  const xs = map.LAND.map((p) => p[0]), zs = map.LAND.map((p) => p[1]), B = map.BOUNDS;
  const area = { x0: Math.min(...xs) - 10, x1: Math.max(...xs) + 10, z0: Math.min(...zs) - 90, z1: Math.max(...zs) + 90 };
  const P = { land: new Path2D(), park: new Path2D(), main: new Path2D(), wide: new Path2D(), minor: new Path2D(), rail: new Path2D(), ring: new Path2D(), island: new Path2D(), blocks: null };
  // Points that lie on the line anyway are dropped: fewer joints, cleaner edges.
  const thinned = (p, tol = 0.35) => {
    if (p.length < 3) return p;
    const a = p[0], b = p[p.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let far = 0, at = 0;
    for (let i = 1; i < p.length - 1; i++) { const d = Math.abs((p[i][0] - a[0]) * (b[1] - a[1]) - (p[i][1] - a[1]) * (b[0] - a[0])) / L; if (d > far) { far = d; at = i; } }
    return far < tol ? [a, b] : [...thinned(p.slice(0, at + 1), tol).slice(0, -1), ...thinned(p.slice(at), tol)];
  };
  const trace = (path, pts, close) => { pts.forEach((p, i) => (i ? path.lineTo(p[0] ?? p.x, p[1] ?? p.z) : path.moveTo(p[0] ?? p.x, p[1] ?? p.z))); if (close) path.closePath(); };
  trace(P.land, map.LAND, true);
  // The land runs on past the last streets, north and south.
  for (const [edge, out] of [[map.LAND.filter((p) => p[1] < B.minZ - 40), area.z0 - 4000], [map.LAND.filter((p) => p[1] > B.maxZ + 40), area.z1 + 4000]]) if (edge.length > 1) { const a = edge.reduce((m, p) => (p[0] < m[0] ? p : m)), b = edge.reduce((m, p) => (p[0] > m[0] ? p : m)); trace(P.land, [a, b, [b[0], out], [a[0], out]], true); }
  for (const z of map.ZONES) if ((z.surface === 'grass' && z.use !== 'hill') || z.surface === 'sand') { if (z.circle) { P.park.moveTo(z.circle.x + z.circle.r, z.circle.z); P.park.arc(z.circle.x, z.circle.z, z.circle.r, 0, TAU); } else trace(P.park, z.poly, true); }
  for (const r of map.RAIL) trace(P.rail, r.pts);
  const isMain = (r) => r.kind === 'avenue' || r.lanes > 1;
  for (const r of net.roads) trace(r.kind === 'avenue' ? P.wide : isMain(r) ? P.main : P.minor, thinned(r.pts.map((p) => [p.x, p.z])));
  for (const n of net.nodes.values()) if (n.kind === 'roundabout') { const q = (n.r + n.island) / 2; P.ring.moveTo(n.x + q, n.z); P.ring.arc(n.x, n.z, q, 0, TAU); P.island.moveTo(n.x + q, n.z); P.island.arc(n.x, n.z, q, 0, TAU); }
  // Building footprints straight from the collision world, once it is complete.
  function blocks() {
    if (P.blocks) return P.blocks;
    const b = (P.blocks = new Path2D());
    const rect = (x, z, hx, hz, a) => { const c = Math.cos(a), q = Math.sin(a); trace(b, [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]].map(([u, v]) => [x + u * c - v * q, z + u * q + v * c]), true); };
    for (const o of G.world.colliders?.shapes || []) {
      if (o.low || (o.y1 ?? 0) < 4) continue;
      if (o.type === 'box' && o.hx > 2.5 && o.hz > 2.5) rect(o.x, o.z, o.hx, o.hz, o.rot || 0);
      else if (o.type === 'circle' && o.r > 4) { b.moveTo(o.x + o.r, o.z); b.arc(o.x, o.z, o.r, 0, TAU); }
    }
    return b;
  }
  // Paints the sheet in metres; k is device pixels per metre, u the size of one interface pixel.
  function paint(g, k, u, detail) {
    const m = (px) => (px * u) / k;
    g.fillStyle = TONE.land; g.fill(P.land);
    g.fillStyle = TONE.park; g.fill(P.park);
    if (detail) { g.fillStyle = TONE.block; g.fill(blocks()); }
    g.lineJoin = 'round'; g.lineCap = 'butt';
    g.strokeStyle = TONE.rail; g.lineWidth = m(1.2); g.setLineDash([m(5), m(3.5)]); g.stroke(P.rail); g.setLineDash([]);
    const wide = Math.max(m(2.6), detail ? Math.min(MAIN, m(11)) : MAIN), thin = Math.max(m(1.2), detail ? Math.min(MINOR, m(5.5)) : MINOR);
    g.lineCap = 'round'; g.strokeStyle = TONE.road;
    g.lineWidth = thin; g.stroke(P.minor); g.lineWidth = wide; g.stroke(P.main); g.lineWidth = Math.max(wide, detail ? Math.min(WIDE, m(13)) : WIDE); g.stroke(P.wide);
    g.fillStyle = TONE.land; g.fill(P.island); g.lineWidth = thin; g.stroke(P.ring);
  }
  const base = document.createElement('canvas');
  let S = 0; // pixels per metre of the painted sheet
  function sheet(em) {
    const want = Math.min(2, (em / 10.5) * 1.4);
    if (Math.abs(want - S) < S * 0.03) return;
    S = want; base.width = Math.ceil((area.x1 - area.x0) * S); base.height = Math.ceil((area.z1 - area.z0) * S);
    // Painted by the processor, whose edges are smoother than the graphics card's, then handed over once.
    const soft = document.createElement('canvas'), g = soft.getContext('2d', { alpha: false, willReadFrequently: true }); soft.width = base.width; soft.height = base.height;
    g.fillStyle = TONE.sea; g.fillRect(0, 0, base.width, base.height);
    g.setTransform(S, 0, 0, S, -area.x0 * S, -area.z0 * S);
    paint(g, S, em / 10.5, false);
    base.getContext('2d', { alpha: false }).drawImage(soft, 0, 0); soft.width = soft.height = 0;
  }
  const build = () => sheet(metrics().em * Math.min(2, window.devicePixelRatio || 1));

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
  // One icon: a light glyph on a dark disc, or a dark glyph on the accent for the place to go.
  function icon(g, x, y, s, glyph, active) {
    g.beginPath(); g.arc(x, y, s * 0.65, 0, TAU); g.fillStyle = active === true ? TONE.accent : active || TONE.ink; g.fill();
    g.fillStyle = active ? TONE.ink : TONE.text; drawGlyph(g, glyph, x, y, s * 0.84);
  }
  const stamps = new Map();
  // The same, as a picture kept for the minimap; `grow` lets the goal breathe without a new one.
  function stamp(g, x, y, s, glyph, active, grow = 1) {
    const px = Math.ceil(s * 1.4), k = `${glyph}|${active || 0}|${px}`;
    let c = stamps.get(k);
    if (!c) { if (stamps.size > 90) stamps.clear(); c = document.createElement('canvas'); c.width = c.height = px; icon(c.getContext('2d'), px / 2, px / 2, s, glyph, active); stamps.set(k, c); }
    const z = px * grow; g.drawImage(c, x - z / 2, y - z / 2, z, z);
  }
  let north = null;
  function northMark(em) { // the letter, once per size
    if (north?.em === em) return north.c;
    const c = document.createElement('canvas'), n = Math.ceil(em * 1.5), g = c.getContext('2d'); c.width = c.height = n;
    g.font = `600 ${em * 0.82}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = em * 0.24; g.strokeStyle = TONE.land; g.strokeText('N', n / 2, n / 2); g.fillStyle = TONE.text; g.fillText('N', n / 2, n / 2);
    north = { em, c }; return c;
  }
  const glyphOf = (m) => (GLYPH[m.glyph] ? m.glyph : (KIND[m.kind] || KIND.objective).glyph);
  const pinOf = (m) => (m.track ? null : PINS[m.kind]); // a colour of its own
  const isGoal = (m) => !m.fixed; // a job's own markers and the player's pin
  // The same icon as a picture, for the legend.
  function iconUrl(kind, active) { const c = document.createElement('canvas'); c.width = c.height = 48; icon(c.getContext('2d'), 24, 24, 36, glyphOf({ kind }), PINS[kind] || active); return c.toDataURL(); }
  function arrow(g, x, y, rot, s) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.7, s * 0.8); g.lineTo(0, s * 0.42); g.lineTo(-s * 0.7, s * 0.8); g.closePath();
    g.lineJoin = 'round'; g.lineWidth = s * 0.34; g.strokeStyle = TONE.ink; g.stroke(); g.fillStyle = '#ffffff'; g.fill();
    g.restore();
  }
  // The route: one line in the accent, corners eased, starting beside the player.
  function strokeRoute(g, f, w, r = gps.pts) {
    if (!r || r.length < 2) return;
    const p = G.player.pos; let from = 0, bx = r[0].x, bz = r[0].z, bd = Infinity;
    for (let i = 0; i < Math.min(12, r.length - 1); i++) { const a = r[i], dx = r[i + 1].x - a.x, dz = r[i + 1].z - a.z, k = Math.min(1, Math.max(0, ((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1))), qx = a.x + dx * k, qz = a.z + dz * k, d = Math.hypot(qx - p.x, qz - p.z); if (d < bd - 0.01) { bd = d; bx = qx; bz = qz; from = i; } }
    g.beginPath();
    let q = f(bx, bz); g.moveTo(q[0], q[1]);
    for (let i = from + 1; i < r.length; i++) { const a = f(r[i].x, r[i].z); if (i < r.length - 1) { const b = f(r[i + 1].x, r[i + 1].z); g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } else g.lineTo(a[0], a[1]); }
    g.lineCap = g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = gps.waypoint && !gps.waypoint.track ? TONE.dot : TONE.accent; g.stroke(); // blue to the player's own dot
  }

  // ---------- minimap ----------
  // Under the frame: health and armour as two thin bars, the road, and the district.
  let foot = null; const shown = {};
  const put = (k, v, fn) => { if (shown[k] !== v) { shown[k] = v; fn(v); } };
  function underFrame() {
    if (!foot) {
      const box = document.querySelector('#ui .mapbox'); if (!box) return;
      const el = document.createElement('div'); el.className = 'mfoot';
      el.innerHTML = '<div class="vit"><i><b></b></i><i class="av"><b></b></i></div><div class="where"><b></b><span></span></div>';
      const sill = box.querySelector('.sill'); box.appendChild(el); if (sill) el.appendChild(sill);
      const q = el.querySelectorAll('b'); foot = { hp: q[0], ar: q[1], road: q[2], district: el.querySelector('span') };
    }
    const pl = G.player, at = G.ui?.hud?.callout, d = map.DISTRICTS.find((q) => q.id === at?.district);
    put('hp', Math.max(0, Math.min(1, pl.health / pl.maxHealth)).toFixed(3), (v) => { foot.hp.style.transform = `scaleX(${v})`; });
    put('low', pl.health < 30, (v) => foot.hp.classList.toggle('low', v));
    put('ar', Math.max(0, Math.min(1, pl.armour / 100)).toFixed(3), (v) => { foot.ar.style.transform = `scaleX(${v})`; });
    put('road', at?.road ? short(at.road) : '', (v) => swap(foot.road, () => { foot.road.textContent = v; }));
    put('district', d && d.name !== at?.road ? d.name : '',  (v) => swap(foot.district, () => { foot.district.textContent = v; }));
  }

  const seen = []; // what the last minimap frame showed: { kind, x, y, edge, goal }
  let zoom = 1.1, low = 0; // low: how far down the square the player stands
  // Icons and the route fade in and out: one entry for each thing shown, kept while it fades.
  const lit = new Map(); let pass = 0, routeA = 0, routeWas = null, lively = true;
  const ease = (dt, k) => 1 - Math.exp(-dt * k); // the same pace at any frame rate
  // Seconds since the last picture if the next would differ from it, or 0. Standing still, next to nothing is drawn.
  const last = { h: 9, x: 0, z: 0, ph: 0, n: -1, t: 0 };
  function moved(heading, dt) {
    const p = G.player, l = last; l.t += dt;
    const turn = Math.abs(heading - l.h); // a turn shows at the rim of the map at once; the rest will do thirty times a second
    if (turn < 0.004 && l.t < 1 / 32) return 0;
    if (turn < 0.0006 && !lively && l.t < 0.5 && Math.abs(p.heading - l.ph) < 0.004 && Math.abs(p.pos.x - l.x) + Math.abs(p.pos.z - l.z) < 0.03 && l.n === G.markers.length) return 0;
    l.h = heading; l.x = p.pos.x; l.z = p.pos.z; l.ph = p.heading; l.n = G.markers.length; const d = Math.min(0.5, l.t); l.t = 0; return d;
  }
  // w is the side of the square in device pixels, em the interface size, heading the way that is up.
  function drawMini(g, w, h, em, heading, dt) {
    underFrame(); sheet(em);
    const p = G.player.pos, sp = Math.abs(G.player.speed || 0), driving = !!G.player.vehicle;
    const spotY = driving ? 0.68 : 0.56; low = low && !motion.posed ? low + (spotY - low) * ease(dt, 5) : spotY;
    const px = w / 2, py = h * low, step = motion.posed ? 1 : dt / 0.2; pass++;
    const want = (em / 10.5) * (driving ? Math.max(0.64, 0.98 - sp * 0.013) : 1.12);
    zoom += (want - zoom) * ease(dt, 1.5); lively = Math.abs(want - zoom) > 0.002 || Math.abs(spotY - low) > 0.001 || G.player.wanted > 0;
    const ch = Math.cos(heading), sh = Math.sin(heading);
    const at = (x, z) => { const dx = x - p.x, dz = z - p.z; return [px + (dx * ch + dz * sh) * zoom, py + (-dx * sh + dz * ch) * zoom]; };
    g.fillStyle = TONE.sea; g.fillRect(0, 0, w, h);
    g.save();
    g.translate(px, py); g.rotate(-heading); g.scale(zoom, zoom); g.imageSmoothingQuality = 'medium';
    // Only the part of the sheet that can be seen.
    const R = Math.hypot(w / 2, Math.max(py, h - py)) / zoom + 2, x0 = Math.max(area.x0, p.x - R), z0 = Math.max(area.z0, p.z - R), x1 = Math.min(area.x1, p.x + R), z1 = Math.min(area.z1, p.z + R);
    if (x1 > x0 && z1 > z0) g.drawImage(base, (x0 - area.x0) * S, (z0 - area.z0) * S, (x1 - x0) * S, (z1 - z0) * S, x0 - p.x, z0 - p.z, x1 - x0, z1 - z0);
    g.restore();
    if (gps.pts) routeWas = gps.pts;
    if (routeA !== (gps.pts ? 1 : 0)) { routeA = Math.min(1, Math.max(0, routeA + (gps.pts ? step : -step))); lively = true; }
    if (routeA > 0) { g.globalAlpha = routeA; strokeRoute(g, at, em * 0.42, routeWas); g.globalAlpha = 1; }

    // Icons, the most important first; one that would touch another is left out.
    seen.length = 0;
    const edge = em * 0.95, free = (x, y, r) => !seen.some((q) => Math.abs(q.x - x) < r && Math.abs(q.y - y) < r);
    // How far in the icon of a thing is; a goal that turns from an icon to an arrow fades in again.
    const shade = (q, kind, glyph, x, z, goal, s, arrowed) => {
      let e = lit.get(q); if (!e || e.arrowed !== arrowed) { e = { a: 0, arrowed }; lit.set(q, e); }
      e.a = Math.min(1, e.a + step); if (e.a < 1) lively = true; e.n = pass; e.glyph = glyph; e.x = x; e.z = z; e.goal = goal; e.s = s; return e.a;
    };
    const spot = (q, kind, glyph, x, z, goal, s, grow, pin) => {
      let [bx, by] = at(x, z);
      const inside = bx > edge && by > edge && bx < w - edge && by < h - edge;
      if (!inside && !goal && !pin) return;
      if (!inside) { // a small arrow on the frame, pointing the way
        const dx = bx - px, dy = by - py, m = em * 0.75;
        const k = Math.min(dx > 0 ? (w - m - px) / dx : dx < 0 ? (m - px) / dx : Infinity, dy > 0 ? (h - m - py) / dy : dy < 0 ? (m - py) / dy : Infinity);
        bx = px + dx * k; by = py + dy * k;
        if (pin && !free(bx, by, em)) { const side = Math.abs(bx - m) < 1 || Math.abs(bx - (w - m)) < 1; for (const o of [1.25, -1.25, 2.5, -2.5]) { const u = side ? bx : Math.min(w - m, Math.max(m, bx + o * em)), q = side ? Math.min(h - m, Math.max(m, by + o * em)) : by; if (free(u, q, em)) { bx = u; by = q; break; } } } // another dot is there: beside it
        if (!free(bx, by, em)) return;
        if (pin) { // a dot in its colour; the house keeps its shape
          g.globalAlpha = shade(q, kind, glyph, x, z, pin, s, true);
          if (kind === 'home') stamp(g, bx, by, em * 1.05, glyph, pin); else { g.beginPath(); g.arc(bx, by, em * 0.46, 0, TAU); g.lineWidth = em * 0.3; g.strokeStyle = TONE.ink; g.stroke(); g.fillStyle = pin; g.fill(); }
          g.globalAlpha = 1; seen.push({ kind, x: bx, y: by, edge: true, goal: !!goal, dot: true }); return;
        }
        g.save(); g.globalAlpha = shade(q, kind, glyph, x, z, goal, s, true); g.translate(bx, by); g.rotate(Math.atan2(dx, -dy)); g.beginPath(); g.moveTo(0, -em * 0.55); g.lineTo(em * 0.5, em * 0.4); g.lineTo(-em * 0.5, em * 0.4); g.closePath();
        g.lineJoin = 'round'; g.lineWidth = em * 0.3; g.strokeStyle = TONE.ink; g.stroke(); g.fillStyle = TONE.accent; g.fill(); g.restore();
        seen.push({ kind, x: bx, y: by, edge: true, goal: true }); return;
      }
      if (!free(bx, by, em * 1.5)) return;
      g.globalAlpha = shade(q, kind, glyph, x, z, pin || goal, s, false); stamp(g, bx, by, s, glyph, pin || goal, grow); g.globalAlpha = 1; seen.push({ kind, x: bx, y: by, edge: false, goal: !!goal });
    };
    // Only the place to go moves: it breathes, slowly.
    const breath = 1 + 0.07 * Math.sin(G.time.t * 2.6);
    for (const m of G.markers) if (m.blip && isGoal(m)) lively = true, spot(m, m.kind, glyphOf(m), m.x, m.z, true, em * 1.5, !gps.target || gps.target === m ? breath : 1, pinOf(m));
    for (const m of G.markers) if (m.blip && !isGoal(m) && m.kind === 'mission') spot(m, m.kind, glyphOf(m), m.x, m.z, false, em * 1.45, 1, pinOf(m));
    for (const m of G.markers) if (m.blip && m.kind === 'home') spot(m, m.kind, glyphOf(m), m.x, m.z, false, em * 1.35, 1, pinOf(m));
    for (const m of G.markers) if (m.blip && !isGoal(m) && m.kind !== 'mission' && m.kind !== 'home') spot(m, m.kind, glyphOf(m), m.x, m.z, false, em * 1.25);
    for (const q of stations) spot(q, 'station', 'train', q.x, q.z, false, em * 1.25);
    for (const q of map.SERVICES.hospitals) spot(q, 'hospital', 'cross', q.x, q.z, false, em * 1.25);
    for (const q of map.SERVICES.policeStations) spot(q, 'police', 'shield', q.x, q.z, false, em * 1.25);
    // What is no longer shown fades where it was.
    for (const [q, e] of lit) if (e.n !== pass) {
      e.a -= step; if (e.a <= 0 || e.arrowed) { lit.delete(q); continue; }
      const [x, y] = at(e.x, e.z); if (x < 0 || y < 0 || x > w || y > h) { lit.delete(q); continue; }
      lively = true; g.globalAlpha = e.a; stamp(g, x, y, e.s, e.glyph, e.goal); g.globalAlpha = 1;
    }
    // Police, only while they are after the player: a small mark, half red, half blue.
    if (G.player.wanted > 0) {
      const cop = (q, r) => { const [x, y] = at(q.pos.x, q.pos.z); if (x < r || y < r || x > w - r || y > h - r) return; g.beginPath(); g.arc(x, y, r * 1.3, 0, TAU); g.fillStyle = TONE.ink; g.fill(); g.beginPath(); g.arc(x, y, r, Math.PI / 2, Math.PI * 1.5); g.fillStyle = TONE.red; g.fill(); g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2); g.fillStyle = TONE.blue; g.fill(); };
      for (const v of G.vehicles) if (v.driver === 'police' || (v.tags?.has?.('police') && !v.destroyed)) cop(v, em * 0.44);
      for (const q of G.peds) if (q.role === 'cop' && q.health > 0) cop(q, em * 0.28);
    }
    // North: a tick on the frame, and its letter where nothing else stands.
    {
      const dx = -sh, dy = -ch, k = Math.min(dx > 0 ? (w - px) / dx : dx < 0 ? -px / dx : Infinity, dy > 0 ? (h - py) / dy : dy < 0 ? -py / dy : Infinity), nx = px + dx * k, ny = py + dy * k;
      g.beginPath(); g.moveTo(nx, ny); g.lineTo(nx - dx * em * 0.5, ny - dy * em * 0.5); g.lineWidth = em * 0.16; g.lineCap = 'butt'; g.strokeStyle = TONE.text; g.stroke();
      const m = em * 1.05, lx = Math.min(w - m, Math.max(m, nx - dx * em * 1.1)), ly = Math.min(h - m, Math.max(m, ny - dy * em * 1.1));
      if (free(lx, ly, em * 1.3)) { const c = northMark(em); g.drawImage(c, Math.round(lx - c.width / 2), Math.round(ly - c.height / 2)); }
    }
    arrow(g, px, py, G.player.heading - heading, em * 0.8); // last, so nothing ever covers it
  }

  // ---------- full-screen map ----------
  const view = { x: 0, z: 0, zoom: 0.4, fit: 0.4, w: 1, h: 1 };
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
    g.font = `small-caps 500 ${size}px ${FONT}`;
    const gap = size * 0.06, width = (g.measureText(name).width + gap * name.length) / view.zoom, len = road.sB - road.sA;
    if (width > len + 12) return false;
    const mid = (road.sA + road.sB) / 2, play = Math.max(0, (len - width) / 2), pad = size * 0.55;
    const run = (at) => {
      const h = net.sample(road, at).heading, flip = Math.sin(h) < -0.02 || (Math.abs(Math.sin(h)) <= 0.02 && Math.cos(h) < 0), out = [];
      let s = at + (flip ? width / 2 : -width / 2);
      for (const chr of name) { const w = (g.measureText(chr).width + gap) / view.zoom, q = net.sample(road, s + (flip ? -w / 2 : w / 2)), [x, y] = toScreen(q.x, q.z); out.push({ chr, x, y, a: q.heading - Math.PI / 2 + (flip ? Math.PI : 0) }); s += flip ? -w : w; }
      return out;
    };
    const clear = (o) => !o.some((q) => taken.some((t) => q.x > t[0] - pad && q.x < t[2] + pad && q.y > t[1] - pad && q.y < t[3] + pad));
    let best = null;
    for (const k of [0, 0.3, -0.3, 0.6, -0.6, 0.95, -0.95]) { const o = run(mid + play * k); if (clear(o)) { best = o; break; } }
    if (!best) return false;
    for (const pass of [0, 1]) for (const q of best) { g.save(); g.translate(q.x, q.y); g.rotate(q.a); if (pass) { g.fillStyle = TONE.text; g.fillText(q.chr, 0, 0); } else { g.lineWidth = size * 0.3; g.strokeStyle = TONE.land; g.lineJoin = 'round'; g.strokeText(q.chr, 0, 0); } g.restore(); }
    for (const q of best) taken.push([q.x - pad, q.y - pad, q.x + pad, q.y + pad]);
    return true;
  }
  function drawFull(g, w, h, em) {
    view.w = w; view.h = h;
    const near = view.zoom / view.fit; // 1 = the whole city on screen
    g.fillStyle = TONE.sea; g.fillRect(0, 0, w, h);
    g.save(); g.translate(w / 2 - view.x * view.zoom, h / 2 - view.z * view.zoom); g.scale(view.zoom, view.zoom); paint(g, view.zoom, em / 10.5, true); g.restore();
    strokeRoute(g, toScreen, em * 0.34);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    // Icons take their places first, then names go wherever is free.
    const taken = [], box = (x, y, hw, hh) => taken.push([x - hw, y - hh, x + hw, y + hh]);
    const cover = (x, y, hw, hh) => { let n = 0; for (const t of taken) n += Math.max(0, Math.min(x + hw, t[2]) - Math.max(x - hw, t[0])) * Math.max(0, Math.min(y + hh, t[3]) - Math.max(y - hh, t[1])); return n; };
    const icons = [], spot = (q, s, glyph, goal) => { const [x, y] = toScreen(q.x, q.z); if (x < -em || y < -em || x > w + em || y > h + em || (!goal && cover(x, y, s * 0.55, s * 0.55) > 0)) return; icons.push([x, y, s, glyph, goal]); box(x, y, s * 0.66, s * 0.66); };
    { const [x, y] = toScreen(G.player.pos.x, G.player.pos.z); box(x, y, em * 0.9, em * 0.9); }
    { const k = w / (g.canvas.clientWidth || w); for (const e of g.canvas.parentNode?.querySelectorAll('.legend, .keys') || []) { const r = e.getBoundingClientRect(); taken.push([r.left * k, r.top * k, r.right * k, r.bottom * k]); } }
    const ms = G.markers.filter((q) => q.blip);
    for (const m of ms) if (isGoal(m)) spot(m, em * 1.55, glyphOf(m), pinOf(m) || true);
    for (const m of ms) if (!isGoal(m) && (m.kind === 'mission' || m.kind === 'home')) spot(m, em * 1.5, glyphOf(m), pinOf(m));
    for (const q of stations) spot(q, em * 1.25, 'train');
    for (const m of ms) if (!isGoal(m) && m.kind !== 'mission' && m.kind !== 'home') spot(m, em * 1.25, glyphOf(m));
    for (const q of map.SERVICES.hospitals) spot(q, em * 1.25, 'cross');
    for (const q of map.SERVICES.policeStations) spot(q, em * 1.25, 'shield');
    // must: draw in the least covered place even when none is free.
    const name = (text, x, y, size, weight, fill, spots, must, space = 0) => {
      g.font = `${weight} ${size}px ${FONT}`; g.letterSpacing = `${(space * size).toFixed(2)}px`;
      const hw = g.measureText(text).width / 2 + size * 0.25, hh = size * 0.64;
      let best = null, bs = Infinity;
      if (x > -hw && y > -hh && x < w + hw && y < h + hh) for (const [dx, dy] of spots(hw, hh)) { const a = Math.min(w - hw - 6, Math.max(hw + 6, x + dx)), b = Math.min(h - hh - 6, Math.max(hh + 6, y + dy)), n = cover(a, b, hw, hh); if (n < bs - 0.01) { bs = n; best = [a, b]; } if (!n) break; }
      if (best && (must ? bs < hw * hh * 0.8 : !bs)) { g.lineJoin = 'round'; g.lineWidth = size * 0.28; g.strokeStyle = TONE.land; g.strokeText(text, best[0], best[1]); g.fillStyle = fill; g.fillText(text, best[0], best[1]); box(best[0], best[1], hw, hh); }
      g.letterSpacing = '0px';
    };
    const around = (r) => () => { const o = [[0, 0]]; for (const k of [1, 2, 3, 4, 5.5, 7]) for (let i = 0; i < 8; i++) o.push([Math.sin(i * 0.785) * r * k * 1.5, -Math.cos(i * 0.785) * r * k]); return o; };
    for (const d of map.DISTRICTS) { const [x, y] = toScreen(d.x, d.z); name(d.name.toUpperCase(), x, y - em * 1.2, em * (near > 1.6 ? 1.15 : 1), 400, TONE.text, around(em * 0.8), true, 0.14); }
    // Road names: the main roads at once, the small ones a step closer in.
    g.textAlign = 'center'; const size = em * (near > 2.2 ? 1.08 : 0.92);
    for (const pass of [true, false]) for (const q of spines) if (isMain(q.r) === pass && (pass || near > 1.5) && (!q.minor || near > 2)) textAlong(g, q.name, q.r, size, taken) || textAlong(g, short(q.name), q.r, size, taken);
    for (const [x, y, s, glyph, goal] of icons) icon(g, x, y, s, glyph, goal);
    const beside = (hw, hh) => [[0, 0], [em * 0.9 + hw, 0], [-em * 0.9 - hw, 0], [0, em * 0.9 + hh], [0, -em * 0.9 - hh], [em + hw, hh * 1.6], [-em - hw, hh * 1.6], [em + hw, -hh * 1.6], [-em - hw, -hh * 1.6]];
    for (const known of [true, false]) if (known || near > 1.8) for (const l of map.LANDMARKS) if (!l.backdrop && l.name && KNOWN.has(l.id) === known) { const [x, y] = toScreen(l.x, l.z); name(l.name, x, y, em * 0.9, 400, TONE.soft, beside, false); }
    { const t = G.markers.find((q) => q.kind === 'tower'); if (t) { const [x, y] = toScreen(t.x, t.z); name(t.label, x, y, em * 0.95, 500, TONE.text, beside, true); } }
    // The water, wherever there is open sea on screen.
    for (const [text, wx, wz] of [['Arabian Sea', -930, 260], ['Back Bay', -720, -430], ['Bombay Harbour', 470, 330]]) { const [sx, sy] = toScreen(wx, wz); g.font = `400 ${em * 1.1}px ${FONT}`; g.letterSpacing = `${(em * 0.2).toFixed(2)}px`; const hw = g.measureText(text).width / 2; if (!cover(sx, sy, hw, em) && sx - hw > 4 && sx + hw < w - 4) { g.fillStyle = '#6f8391'; g.fillText(text, sx, sy); } g.letterSpacing = '0px'; }
    const [x, y] = toScreen(G.player.pos.x, G.player.pos.z);
    arrow(g, x, y, G.player.heading, em * 1.05);
  }
  // Every icon the sheet can show. A job's own markers all wear the accent, whatever their glyph.
  const legend = () => [['objective', 'Where to go', true], ['waypoint', 'Your pin', true], ...LEGEND, ['station', 'Trains'], ['hospital', 'Hospital'], ['police', 'Police']];

  return {
    build, base, gps, updateGps, setWaypoint, iconUrl, drawMini, drawFull, moved, stir() { last.h = 9; }, view, toWorld, toScreen, short, seen, legend, FONT,
    // The whole city, in the part of the screen the legend leaves free.
    fit(w, h) { const side = w > h * 1.3 ? 0.18 : 0; view.fit = view.zoom = Math.min((w * (1 - side)) / (area.x1 - area.x0 + 60), h / (B.maxZ - B.minZ + 60)); view.x = (area.x0 + area.x1) / 2 + (w * side) / 2 / view.zoom; view.z = (B.minZ + B.maxZ) / 2; },
    // Keeps the view over the city, between the whole of it and a street corner.
    limit(w, h, closest) {
      view.zoom = Math.min(closest, Math.max(view.fit, view.zoom));
      const cl = (x, a, b) => (a > b ? (a + b) / 2 : Math.min(b, Math.max(a, x))), hw = w / 2 / view.zoom, hh = h / 2 / view.zoom;
      view.x = cl(view.x, area.x0 + hw * 0.5, area.x1 - hw * 0.5); view.z = cl(view.z, B.minZ - 30 + hh * 0.8, B.maxZ + 30 - hh * 0.8);
    },
  };
}

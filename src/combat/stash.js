// Things hidden round the city, the men who hang about in a few back lanes, and the record of
// both in the save (own key beside the main save: missions/save.js knows three guns only).
// Places are the same in every game. Owner: PLAY.
import { ORDER, WEAPONS } from './weapons.js';

const KEY = 'sobo-nights.arms.v1';
// A road, how far along it, which side, and how deep to look for a corner that is out of the way.
const STASH = [
  { id: 'maidan-corner', road: 'mk2', f: 0.3, side: -1, kind: 'weapon', weapon: 'bat' },
  { id: 'crawford-back', road: 'dn3', f: 0.7, side: 1, kind: 'weapon', weapon: 'knife' },
  { id: 'colaba-lane', road: 'cc2', f: 0.5, side: 1, kind: 'weapon', weapon: 'katta', amount: 5 },
  { id: 'dock-wall', road: 'bp1', f: 0.25, side: 1, kind: 'weapon', weapon: 'petrol', amount: 3 },
  { id: 'station-bridge', road: 'sbs2', f: 0.4, side: 1, kind: 'weapon', weapon: 'revolver', amount: 12 },
  { id: 'sea-wall', road: 'md2', f: 0.55, side: -1, kind: 'weapon', weapon: 'pistol', amount: 12 },
  { id: 'ballard-yard', road: 'sv2', f: 0.6, side: 1, kind: 'weapon', weapon: 'shotgun', amount: 6 },
  { id: 'wadi-shed', road: 'wd2', f: 0.6, side: -1, kind: 'weapon', weapon: 'smg', amount: 32 },
  { id: 'point-tower', road: 'np4', f: 0.5, side: 1, kind: 'weapon', weapon: 'sniper', amount: 5 },
  { id: 'taj-side', road: 'ml1', f: 0.5, side: -1, kind: 'armour' },
  { id: 'court-steps', road: 'kd2', f: 0.5, side: 1, kind: 'cash', amount: 400 },
  { id: 'chowpatty-hut', road: 'md4', f: 0.5, side: 1, kind: 'cash', amount: 250 },
  { id: 'press-lane', road: 'mp1', f: 0.5, side: -1, kind: 'weapon', weapon: 'lathi' },
];
const DENS = [{ id: 'dock', road: 'rk1', f: 0.55, side: 1 }, { id: 'market', road: 'lt1', f: 0.55, side: -1 }, { id: 'colaba', road: 'wd1', f: 0.85, side: 1 }];
const CREW = [['knife', 0], ['bat', 0], ['katta', 1]]; // the last one keeps the takings

export function createStash(G, { spawnPickup, people }) {
  const net = G.world.roadnet, C = G.world.colliders, found = new Set(), spots = [], dens = [];

  // The most shut-in spot off the footpath that can be walked to in a straight line from it.
  function nook(def, reach = 13, span = 30) {
    const r = net.road(def.road);
    if (!r) return null;
    const s = r.sA + (r.sB - r.sA) * def.f;
    let best = null, bs = -1e9;
    let kerb = null;
    for (let ds = -span; ds <= span; ds += 3) for (const side of [def.side, -def.side]) {
      const q = Math.min(r.sB - 6, Math.max(r.sA + 6, s + ds)), foot = side > 0 ? r.footR : r.footL, a = net.offsetPoint(r, q, side * (r.half + foot * 0.5));
      if (C.blocked(a.x, a.z, 0.5)) continue;
      if ((!kerb || Math.abs(ds) < kerb.ds) && !['road', 'water', 'rail'].includes(G.world.surface(a.x, a.z))) kerb = { x: a.x, z: a.z, ds: Math.abs(ds) };
      for (let deep = 2; deep <= reach; deep += 1.5) {
        const p = net.offsetPoint(r, q, side * (r.half + foot * 0.5 + deep)), on = G.world.surface(p.x, p.z);
        if (C.blocked(p.x, p.z, 0.7) || C.raycast(a.x, 1, a.z, p.x - a.x, 0, p.z - a.z, Math.hypot(p.x - a.x, p.z - a.z)) ) break;
        if (on === 'road' || on === 'water' || on === 'rail') break;
        let shut = 0;
        for (let k = 0; k < 8; k++) { const h = C.raycast(p.x, 1.2, p.z, Math.sin(k * 0.785), 0, Math.cos(k * 0.785), 5); if (h) shut += 1 - h.dist / 7; }
        const score = shut + deep * 0.22 - Math.abs(ds) * 0.02 - (side === def.side ? 0 : 0.8);
        if (score > bs) { bs = score; best = { x: p.x, z: p.z }; }
      }
    }
    // Round 8 widened the streets and closed the tight lanes: where no nook is left, look further along, then settle for the footpath.
    return best || (span < 90 ? nook(def, reach, 90) : kerb);
  }

  for (const def of STASH) { const at = nook(def); if (at) spots.push({ ...def, x: at.x, z: at.z, live: null }); }
  for (const def of DENS) { const at = nook(def, 10); if (at) dens.push({ ...def, x: at.x, z: at.z, men: [], wait: 0 }); }

  function sync() {
    for (const s of spots) {
      const gone = found.has(s.id);
      if (gone && s.live) { const i = G.pickups.indexOf(s.live); if (i >= 0) G.pickups.splice(i, 1); s.live = null; }
      if (!gone && !s.live) s.live = spawnPickup(s.kind, s.x, s.z, { weapon: s.weapon, amount: s.amount, ttl: Infinity, drop: true, stash: s.id });
    }
  }

  // ---------- the save ----------
  const store = () => G.save?.storage || null;
  G.events.on('game:saved', () => {
    const w = {}, p = G.player;
    for (const id of ORDER) if (id !== 'fist') { const q = p.weapons[id]; w[id] = [q.owned ? 1 : 0, q.ammo, q.clip]; }
    try { store()?.setItem(KEY, JSON.stringify({ v: 1, found: [...found], weapons: w, weapon: p.weapon })); } catch { /* the main save has already spoken up */ }
  });
  G.events.on('game:loaded', () => {
    let d = null; try { d = JSON.parse(store()?.getItem(KEY)); } catch { d = null; }
    found.clear(); for (const id of d?.found || []) found.add(id);
    const p = G.player;
    for (const id of ORDER) if (!['fist', 'pistol', 'shotgun', 'rifle'].includes(id)) { const q = d?.weapons?.[id] || [0, 0, 0]; Object.assign(p.weapons[id], { owned: !!q[0], ammo: q[1], clip: q[2] }); }
    if (d && p.weapons[d.weapon]?.owned) p.weapon = d.weapon;
    sync();
  });

  // ---------- back-lane crews ----------
  function gangs(dt) {
    const P = G.player, F = G.pedSys;
    if (!F?.spawn || G.params.peds === 0 || G.missions?.active) return;
    for (const g of dens) {
      const d = Math.hypot(g.x - P.pos.x, g.z - P.pos.z);
      g.wait -= dt;
      if (!g.men.length && d < 90 && d > 34 && g.wait <= 0) {
        g.wait = 240;
        CREW.forEach(([id, boss], i) => {
          const a = i * 2.09, x = g.x + Math.sin(a) * 0.9, z = g.z + Math.cos(a) * 0.9;
          if (C.blocked(x, z, 0.4)) return;
          const q = F.spawn('thug', x, z, a + Math.PI, { persistent: true });
          q.idleClip = i ? 'talk' : 'idle'; people.arm(q, id); q.den = g.id; if (boss) q.purse = 1600 + (q.seed % 9) * 100;
          g.men.push(q);
        });
      }
      let live = 0;
      for (const q of g.men) {
        if (q.dead || q.gone) continue;
        live++;
        if (d > 130) { q.remove(); continue; }
        // They leave people alone until one of them is touched, or somebody stands there with a gun out.
        if (!q.hostile && (q.health < q.maxHealth || g.men.some((o) => o.dead || o.hostile) || (d < 7 && P.mode === 'foot' && P.weapon !== 'fist'))) { q.hostile = true; q.state = 'hunt'; q.clip = ''; }
      }
      if (g.men.length && (!live || d > 130)) { g.men.length = 0; g.wait = 240; }
    }
  }

  return {
    spots, found, dens, sync,
    take(p) { if (p.stash) { found.add(p.stash); const s = spots.find((q) => q.id === p.stash); if (s) s.live = null; G.events.emit('stash:found', { id: p.stash, found: found.size, of: spots.length }); G.ui?.toast?.(`Hidden find ${found.size} of ${spots.length}`, 'good'); } },
    update: gangs,
  };
}

// Who is sitting in a vehicle. The driver and the passengers are decided once per vehicle from its
// id, so the figure behind the glass (vehicles/render.js), the full character in the seat
// (standins.js) and the person who ends up on the road (ai/peds.js) are all the same one.
import { TOPS, BOTTOMS, SAREE, lin, traits } from './looks.js';

const OLD = { auto: 'shirtOld', bus: 'shirt' }, KHAKI = { top: 0x9a8350, bottom: 0x6d6148 };
const MEN = ['shirt', 'shirt', 'shirtOld', 'teeB', 'kurtaB', 'officeB', 'shirtQuiff'], RIDERS = ['shirt', 'tee', 'teeB', 'office', 'shirtQuiff'];
export const FOLK = [...TOPS, KHAKI.top, ...SAREE]; // shirt colours by number, as the vehicle shader knows them (at most 32)

// { role, figure: what G.characters.create wants, look: the same person for the instanced crowd, code: for the cheap figure }
export function occupantOf(G, v, i = 0, cop = v.driver === 'police' || (v.driver !== 'ai' && !!v.tags?.has('police'))) {
  const all = (v._folk ||= []), had = all[i];
  if (had && had.cop === cop) return had;
  const two = !!v.spec.twoWheeler, build = { height: two ? 0.98 : 0.93, width: 0.96 }, seed = v.id * 131 + i * 17 + 5;
  if (cop) return (all[i] = { cop, role: 'cop', figure: { seed, role: 'cop', build }, look: null, code: TOPS.length + 2 * 32 });
  const r = G.rng.at('occupant', v.id, i), woman = i > 0 && r.chance(0.4), khaki = !i && /^(auto|bus|taxi)$/.test(v.type);
  const top = khaki ? KHAKI.top : r.pick(woman ? SAREE : TOPS), bottom = khaki ? KHAKI.bottom : r.pick(BOTTOMS), t = traits(top, bottom);
  const outfit = khaki ? OLD[v.type] || r.pick(['shirt', 'shirtOld']) : woman ? r.pick(['salwar', 'jeansW']) : r.pick(two ? RIDERS : MEN), role = i ? 'civilian' : 'driver';
  return (all[i] = { cop, role, figure: { seed, role, build, outfit, palette: { top, bottom }, helmet: two }, look: { top: lin(top), bottom: lin(bottom), skirt: 0, female: woman }, code: FOLK.indexOf(top) + t.skin * 32 });
}

// Somebody has just got out at (x, z) and nobody said of which car (traffic.js bail): the empty one whose side they stand at.
export function carLeftAt(G, x, z) {
  let best = null, bd = 0.9;
  for (const v of G.vehicles) {
    if (v.driver || v.destroyed || Math.abs(v.pos.x - x) > 7 || Math.abs(v.pos.z - z) > 7) continue;
    const c = Math.cos(v.heading), s = Math.sin(v.heading), dx = x - v.pos.x, dz = z - v.pos.z, D = v.spec.door, lx = dx * c + dz * s, lz = -dx * s + dz * c;
    const d = Math.min(Math.hypot(lx - D[0], lz - D[1]), Math.hypot(lx - v.hx - 0.6, lz)); if (d < bd) { bd = d; best = v; }
  }
  return best;
}

// Seeded random streams. Simulation code must use these, never Math.random().
// Each named stream is independent, so adding a draw in one system never shifts another.
function hashString(str, seed) {
  let h = 2166136261 ^ seed;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function makeStream(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    range: (lo, hi) => lo + (hi - lo) * next(),
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    chance: (p) => next() < p,
    sign: () => (next() < 0.5 ? -1 : 1),
    gauss: () => (next() + next() + next() + next() - 2) * 1.732,
    fork: (name) => makeStream(hashString(name, a)),
  };
}

export function createRng(seed) {
  const streams = new Map();
  return {
    seed,
    stream(name) {
      let s = streams.get(name);
      if (!s) streams.set(name, (s = makeStream(hashString(name, seed))));
      return s;
    },
    // A fresh stream that depends only on (seed, name, x, z): stable per-place dressing.
    at: (name, x, z) => makeStream(hashString(`${name}:${Math.round(x)}:${Math.round(z)}`, seed)),
    fx: makeStream(hashString('fx', seed)), // cosmetic-only effects
    hash: (str) => hashString(str, seed),
  };
}

// The natural foreshore outside the contract's land outline: mud and rock shelves with
// mangroves along Cuffe Parade and Colaba, narrow rubble below the harbour walls. It is only
// ground to look at (the quay walls still stop people), so the map contract stays as it is.

const SEA = -1.55;
const lobes = (u) => 0.5 + 0.30 * Math.sin(u * 0.0212 + 1.1) + 0.16 * Math.sin(u * 0.057 + 0.4) + 0.09 * Math.sin(u * 0.149 + 2.0);

export function createShore(map) {
  const L = map.LAND, E = []; let run = 0;
  for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); E.push({ ax: a[0], az: a[1], dx: b[0] - a[0], dz: b[1] - a[1], l, u: run }); run += l; }
  // How far the shelf may reach from this point of the coast; 0 where ships, steps or tetrapods are.
  const reach = (x, z) => {
    if (x < -160 && z > 470) return z > 520 ? 78 : x < -590 ? 26 : 40 + 62 * Math.exp(-Math.hypot(x + 170, z - 500) / 80);
    if (z > 880) return 46;
    if (x > 150 && z > 640) return 34;
    if (x > 336 && x < 470 && z < -58 && z > -112) return 26;
    if (x > 470 && z > -108 && z < -100) return 12;
    return 0;
  };
  function near(x, z) { // distance to the coast, how wide the shelf is there, running length
    let bd = 1e18, bx = 0, bz = 0, u = 0;
    for (const e of E) {
      const t = Math.max(0, Math.min(1, ((x - e.ax) * e.dx + (z - e.az) * e.dz) / (e.l * e.l))), px = e.ax + e.dx * t, pz = e.az + e.dz * t, d = (x - px) * (x - px) + (z - pz) * (z - pz);
      if (d < bd) { bd = d; bx = px; bz = pz; u = e.u + e.l * t; }
    }
    bd = Math.sqrt(bd); const w = reach(bx, bz);
    return { d: bd, w: w * lobes(u + bd * 0.5), u };
  }
  const zones = [[-730, 440, -168, 1010], [-190, 880, 230, 1010], [170, 630, 240, 1010], [330, -120, 480, -20]];
  const inside = (x, z) => zones.some(([a, b, c, d]) => x >= a && x <= c && z >= b && z <= d);
  function height(x, z) { // null outside the shelf
    if (!inside(x, z) || map.isLand(x, z)) return null; return shelf(x, z, near(x, z));
  }
  function shelf(x, z, n) {
    if (n.w < 3 || n.d > n.w * 1.35) return null;
    const t = n.d / n.w; return -0.15 - 1.4 * Math.pow(t, 1.3) + 0.22 * Math.sin(x * 0.31 + z * 0.17) * Math.sin(z * 0.23 - x * 0.11) * Math.min(1, t * 4) * (1.35 - t);
  }

  function rock(g, R, x, y, z, s) {
    const c = [], j = () => R.range(0.72, 1.2) * s; for (const [a, b] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) c.push([a * j(), -0.4, b * j()]); const t = c.map(([a, , b]) => [a * R.range(0.4, 0.75), s * R.range(0.55, 1.0), b * R.range(0.4, 0.75)]);
    g.at(x, y, z, R.range(0, 3)).flood(0).mat('concrete', R.pick(['#4e483f', '#5d564b', '#433f39', '#6a6153']), { seed: R.int(0, 9) });
    for (let i = 0; i < 4; i++) { const k = (i + 1) % 4; g.quad(c[i], c[k], t[k], t[i], 0, 0, s / 2, s / 3); } g.quad(t[0], t[1], t[2], t[3], 0, 0, s / 2, s / 2);
  }
  function bush(g, R, x, y, z, s) { // mangrove crown: three tiers of a ragged dome
    g.at(x, y, z, R.range(0, 6)).flood(0); const n = 7, ring = (r, h) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832, q = r * R.range(0.78, 1.2); return [Math.cos(a) * q, h * R.range(0.88, 1.1), -Math.sin(a) * q]; });
    const A = ring(s * 0.75, s * 0.16), B = ring(s, s * 0.5), C = ring(s * 0.55, s * 0.85), top = [0, s, 0], col = R.pick(['#2f4a22', '#38562a', '#2a4320', '#43602c']);
    for (let i = 0; i < n; i++) { const k = (i + 1) % n; g.mat('plain', '#1f3018').quad(A[i], A[k], B[k], B[i], 0, 0, 1, 1); g.mat('plain', col).quad(B[i], B[k], C[k], C[i], 0, 0, 1, 1); g.tri(C[i], C[k], top); }
  }

  function dress(G, edgeGeo) {
    const R = G.rng.stream('foreshore'); let rocks = 0, bushes = 0;
    for (const [x0, z0, x1, z1] of zones) for (let x = x0; x < x1; x += 7) for (let z = z0; z < z1; z += 7) {
      const X = x + R.range(-3, 3), Z = z + R.range(-3, 3), n = inside(X, Z) && !map.isLand(X, Z) ? near(X, Z) : null, y = n && shelf(X, Z, n); if (y === null) continue; const t = n.d / n.w, grove = Math.sin(n.u * 0.019 + 0.5) > 0.05 && X < 0;
      if (grove && t > 0.15 && t < 0.92 && R.chance(0.42)) { bush(edgeGeo(X, Z), R, X, Math.max(SEA, y) - 0.1, Z, R.range(2.4, 4.6)); bushes++; }
      else if (R.chance(!grove || t > 0.8 ? 0.34 : 0.08)) { rock(edgeGeo(X, Z), R, X, Math.max(SEA - 0.2, y) - 0.1, Z, R.range(0.6, 2.3)); rocks++; }
    }
    return { rocks, bushes };
  }
  return { near, height, inside, dress, zones };
}

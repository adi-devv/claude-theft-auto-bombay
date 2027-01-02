// The scripted player on Malabar Hill: teaches the harness driver (driver.js) the stage kinds of
// story3-kit.js. Test only. Owner: PLAY.
export function extendAutopilot({ G, H, onFoot, wheels, walkTo, spot, play, ctx, wrapAngle }) {
  const I = G.input, P = G.player, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wait = function* (s, n, each) { for (let i = 0; i < n && H.stage() === s; i++) { each?.(i); H.s(3); yield; } };
  onFoot.listen = function* (s) { yield* wait(s, 60); };
  onFoot.skipped = onFoot.listen;
  onFoot.overhear = function* (s) { yield* walkTo(spot, 3.4, s, { max: 500 }); yield* wait(s, 60); };
  onFoot.snap = function* (s) {
    yield* walkTo(spot, 1.6, s); I.inject('interact', true);
    yield* wait(s, 700, () => { const t = ctx()?.auto.look; if (!t) return; const e = wrapAngle(Math.atan2(t.x - P.pos.x, -(t.z - P.pos.z)) - H.camYaw()); I.injectLook(clamp((e / 0.0023) * 0.3, -300, 300), 0); });
    I.inject('interact', false); H.s(2); yield;
  };
  onFoot.dog = function* (s) { yield* walkTo(spot, 6, s); yield* wait(s, 200, () => { if (ctx().auto.ok) H.tap('interact'); }); };
  onFoot.cameras = function* (s) { yield* onFoot.sneak(s); };
  onFoot.prowl = function* (s) {
    for (let i = 0; i < 300 && H.stage() === s; i++) {
      const n = ctx().data.k.n, q = ctx().data.k.stops[n]; if (!ctx().auto.go) { H.s(6); yield; continue; }
      yield* walkTo(() => q, 1.1, s, { run: true, max: 300 }); if (q.hold) { I.inject('interact', true); yield* wait(s, Math.ceil(q.hold * 20) + 4, () => { if (ctx()?.data.k.n !== n) I.inject('interact', false); }); I.inject('interact', false); } H.s(3); yield;
    }
  };
  onFoot.creep = function* (s) { for (let i = 0; i < 90 && H.stage() === s; i++) { yield* walkTo(spot, 1.2, s, { max: 60, done: () => H.stage() !== s || !ctx().auto.go }); for (let j = 0; j < 200 && H.stage() === s && !ctx().auto.go; j++) { H.s(3); yield; } } };
  onFoot.crank = function* (s) { yield* walkTo(spot, 1.6, s); for (let i = 0; i < 1500 && H.stage() === s; i++) { I.inject('interact', !!ctx().auto.hold); H.s(1); yield; } I.inject('interact', false); H.s(2); };
  onFoot.climb = function* (s) { const v = ctx().auto.via; if (v) { ctx().auto.via = null; yield* walkTo(() => v, 1.2, s, { run: true }); } yield* walkTo(spot, 1.6, s, { run: true }); };
  // With fists the harness's gunman only keeps his distance: walk up to the nearest one and punch.
  const shoot = onFoot.fight;
  onFoot.fight = function* (s) {
    const near = () => (H.stage() === s ? ctx().data.crew.alive : []).slice().sort((a, b) => Math.hypot(a.pos.x - P.pos.x, a.pos.z - P.pos.z) - Math.hypot(b.pos.x - P.pos.x, b.pos.z - P.pos.z))[0];
    if (!G.world.interiors.inside) { yield* shoot(s); return; }
    for (let i = 0; i < 400 && H.stage() === s && P.health > 0; i++) { const q = near(); if (!q) { H.s(6); yield; continue; } yield* walkTo(() => q.pos, 1.2, s, { max: 40 }); H.tap('fire'); H.s(8); yield; }
  };
  onFoot.glide = function* (s) {
    for (let i = 0; i < 1500 && H.stage() === s; i++) {
      const k = ctx().data.k, to = (q) => wrapAngle(Math.atan2(q.x - k.x, -(q.z - k.z)) - k.h), a = k.air[0], t = a && Math.abs(to(a)) < 0.9 ? a : k.to, e = to(t) - k.bank * 0.25;
      I.inject('right', e > 0.06); I.inject('left', e < -0.06); H.s(3); yield;
    }
    I.inject('right', false); I.inject('left', false); H.s(2);
  };
  wheels.procession = function* (s) { yield* H.go(spot, { done: () => H.stage() !== s, run: true, cruise: 6 }); };
  for (const id of ['m8_wedding', 'm9_colonel', 'm10_aasmaan']) H.driven[id] = play;
}

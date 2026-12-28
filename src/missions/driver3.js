// The scripted player on Malabar Hill: teaches the harness driver (driver.js) the stage kinds of
// story3-kit.js. Test only. Owner: PLAY.
export function extendAutopilot({ G, H, onFoot, wheels, walkTo, spot, play, ctx, wrapAngle }) {
  const I = G.input, P = G.player, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wait = function* (s, n, each) { for (let i = 0; i < n && H.stage() === s; i++) { each?.(i); H.s(3); yield; } };
  onFoot.listen = function* (s) { yield* wait(s, 60); };
  onFoot.overhear = function* (s) { yield* walkTo(spot, 3.4, s, { max: 500 }); yield* wait(s, 60); };
  onFoot.snap = function* (s) {
    yield* walkTo(spot, 1.6, s); I.inject('interact', true);
    yield* wait(s, 700, () => { const t = ctx()?.auto.look; if (!t) return; const e = wrapAngle(Math.atan2(t.x - P.pos.x, -(t.z - P.pos.z)) - H.camYaw()); I.injectLook(clamp((e / 0.0023) * 0.3, -300, 300), 0); });
    I.inject('interact', false); H.s(2); yield;
  };
  onFoot.dog = function* (s) { yield* walkTo(spot, 6, s); yield* wait(s, 200, () => { if (ctx().auto.ok) H.tap('interact'); }); };
  onFoot.cameras = function* (s) { yield* onFoot.sneak(s); };
  onFoot.climb = function* (s) { yield* walkTo(spot, 1.6, s, { run: true }); };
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

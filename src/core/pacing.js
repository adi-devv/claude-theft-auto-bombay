// How much to simulate for a frame. Pure, so that the harness can check it at any frame rate.
// On a 60 Hz display (and at whole fractions of it) a frame is exactly one step, or two, or three:
// the clock's jitter must not make one frame run no step and the next one two, which shows as a
// stutter and costs a late frame. Other rates pass through. After a stall (a tab switch, a driver
// busy elsewhere) the game goes on from where it was instead of leaping: the catch-up would itself
// be the next late frame.
export function createPacer(STEP, MAX_STEPS) {
  const S = STEP * 1000, out = { steps: 0, alpha: 0, dt: 0 };
  let acc = 0;
  return function pace(ms) {
    const k = Math.round(ms / S);
    const dt = ms > 120 ? 2 * STEP : Math.min(0.1, k >= 1 && Math.abs(ms - k * S) < 1.6 ? k * STEP : ms / 1000);
    acc += dt;
    let n = Math.floor((acc + 1e-6) / STEP);
    if (n >= MAX_STEPS) { n = MAX_STEPS; acc = 0; } else acc = Math.max(0, acc - n * STEP);
    out.steps = n; out.alpha = acc / STEP; out.dt = dt;
    return out;
  };
}

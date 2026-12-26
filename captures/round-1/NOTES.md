# Notes on this capture packet (read before the numbers)

- **Frame-rate columns are only meaningful for real-time scenarios.** Any scenario whose URL
  contains `manual=1` advances the simulation by hand, so its `fps` and `Frame p95 ms` in
  INDEX.md measure the test harness, not the game. Ignore those two columns for such rows
  (most of the `drive`, `life` and `play` suites).
- **A second copy of the game was running in another window for the middle of this capture**
  (roughly the `integ`, `life`, `play` and `smoke` suites), sharing the same integrated GPU.
  Real-time rows from that stretch read about half their true frame rate. The six `integ`
  scenarios were re-measured afterwards on an idle machine: see `integ-remeasure/INDEX.md`.
  The `views` and `world` suites ran after the second copy was closed.
- The display refreshes at 72 Hz or 144 Hz depending on the run; 13.9 ms per frame is the
  72 Hz vsync cap, not the game's limit.
- Budgets the game is held to: 60 fps (p95 frame ≤ 16.6 ms) on a mid-range laptop, ≤ 600 draw
  calls per frame, ≤ 40 shader programs, load ≤ 8 s, zero console errors.
- `draw calls (peak)` near 550 in many rows is the very first frame after load; steady-state
  draw calls are in each scenario's `telemetry.json`.
- Screenshots are 960×540. `views` and `world` shots hide the HUD and freeze the clock on
  purpose; `integ` and most `play` shots show the game as played, HUD on.

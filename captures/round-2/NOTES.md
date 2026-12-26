# Notes on this capture packet (read before the numbers)

- **Frame-rate columns are only meaningful for real-time scenarios.** Rows whose fps reads
  `stepped` advance the simulation by hand; they have no frame-rate figure.
- This capture ran on an otherwise idle laptop with an integrated GPU (AMD Radeon). The
  display refreshes at 60/72/120/144 Hz depending on the run, so 16.0 ms or 13.9 ms per
  frame can be a vsync cap, not the game's limit.
- **Six scenarios fail a gate; all six are assertion misses, not crashes** (zero console
  errors in the whole packet):
  - `soak-marine-drive`, `soak-causeway`, `soak-regal`: a vehicle was stuck longer than 8 s.
  - `soak-cst`: under 80% of live vehicles moving, and traffic touched a pedestrian.
  - `driven-m1`, `driven-m3`: a story mission driven by scripted key presses through live
    traffic did not complete. The teleporting versions of the same missions pass.
- Budgets the game is held to: 60 fps (p95 frame ≤ 16.6 ms) on a mid-range laptop, ≤ 600 draw
  calls per frame, ≤ 1.5 M triangles in view, ≤ 40 shader programs, load ≤ 8 s, zero console
  errors. Known misses in this packet: 46 shader programs; up to 1.96 M triangles in the
  heaviest view.
- `draw calls (peak)` near 560 in many rows is the very first frame after load; steady-state
  draw calls are in each scenario's `telemetry.json`.
- Screenshots are 960×540. `views`, `world`, `landmarks` and `render` shots hide the HUD and
  freeze the clock on purpose; `integ` and most `play` and `people` shots show the game as
  played, HUD on.
- The clock runs a full day. `time=` in each URL is the hour (0–24).

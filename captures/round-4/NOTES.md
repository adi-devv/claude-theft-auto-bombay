# Notes on this capture packet (read before the numbers)

- **Frame-rate columns are only meaningful for real-time scenarios.** Rows whose fps reads
  `stepped` advance the simulation by hand; they have no frame-rate figure, and the frame
  times in their `telemetry.json` (often 90 ms and more) are the harness's stepping, not the
  game's speed.
- This capture ran on an otherwise idle laptop with an integrated GPU (AMD Radeon). The
  display refreshes at 60 or 120 Hz depending on the run, so 16.0 ms or 8.1 ms per frame can
  be a vsync cap, not the game's limit.
- **300 scenarios, 297 pass. Three fail a gate; all three are assertion misses, not crashes**
  (zero console errors in the whole packet):
  - `wanted-chase`: over the run no patrol car rammed the player's car (the assertion expects
    at least one ram).
  - `soak-regal`: in a long traffic soak at Regal Circle, at least one vehicle sat still for
    more than 8 s or a jam had to be cleared by force.
  - `small-hours`: at 3 am there were 23 live vehicles against a limit of 20.
- The fifteen `driven-*` runs (each of the five story missions played start to finish by
  scripted key presses through live traffic and police, no teleports, seeds 1, 7 and 2026)
  all pass.
- The traffic soak scenarios (`soak-*`) count a vehicle as fine when it is moving **or
  lawfully waiting** (at a red signal or behind a queue): they require 85% moving-or-waiting
  and 55% moving. An earlier, stricter form required 80% moving.
- Budgets the game is held to: 60 fps (95% of frames within 16.6 ms) on a mid-range laptop,
  at most 600 draw calls per frame, at most 1.5 M triangles in view, at most 40 shader
  programs, load within 8 s, zero console errors. In this packet:
  - Peak 483 draw calls. 35 shader programs.
  - **Triangle budget missed in two scenes:** `soak-regal` 1.63 M and `arrest-mission`
    1.52 M. Everything else is at or under 1.50 M.
  - **Load budget missed everywhere:** the median load is 8.5 s, the fastest 8.1 s, and the
    very first boot of a run takes about 16 s.
  - Slowest real-time scenes run at 62.5 to 63 fps (rain, storm, a shop on the Causeway).
    Four real-time rows miss the frame-time target: `play-drive-rain` (95% of frames within
    22.7 ms; 6% of frames late), `people-in-crowd` (22.5 ms), `w-play` (24 ms) and
    `input-path` (48 ms; that scenario injects input every frame).
  - `telemetry.json` → `final.frameMs.late` is the percentage of frames slower than 18.5 ms.
- **The game lowers its render resolution by itself when frames run late** (down to 70% of
  native, in steps of 10%) and raises it again when they stop. `final.systems.render.scale`
  in a scenario's telemetry gives the value at the end of the run. In this packet only heavy
  rain scenes ended below 1 (0.9). Frozen showcase shots are always at full resolution.
- Screenshots are 960×540. `views`, `world`, `landmarks` and `render` shots hide the HUD and
  freeze the clock on purpose; `integ` and most `play` and `people` shots show the game as
  played, HUD on.
- The clock runs a full day. `time=` in each URL is the hour (0–24).
- There is no audio in a screenshot packet; `audio-offline` holds numeric measurements only.

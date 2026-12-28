# Notes on this capture packet (read before the numbers)

- **Frame-rate columns are only meaningful for real-time scenarios.** Rows whose fps reads
  `stepped` advance the simulation by hand; they have no frame-rate figure, and the frame
  times in their `telemetry.json` (often 90 ms and more) are the harness's stepping, not the
  game's speed.
- This capture ran on an otherwise idle laptop on its integrated GPU (AMD Radeon). The
  display refreshed at 60 Hz in this run, so about 16 ms per frame (62.5 fps) is the vsync
  cap, not the game's limit, and a frame that misses one refresh reads as about 24 ms.
- **445 scenarios, 442 pass. Three fail a gate; all three are assertion misses, not crashes**
  (zero console errors in the whole packet):
  - `soak-noon-ballard`: in a noon traffic soak at Ballard Estate, a vehicle sat still for
    more than 8 s (in an earlier run a motorbike stayed stuck against the standing player for
    14 s).
  - `wanted-chase`: at a high wanted level the patrol cars chase and box the player in but
    never ram.
  - `driven-m4-seed7`: the fourth story mission was not finished by the scripted driver on
    this seed; the player was killed (see `driven-m4-seed7/end.png`, which shows the "try
    again from the last checkpoint" prompt). The other two seeds of that mission pass.
- The twenty-one `driven-*` runs play each of the seven story missions start to finish by
  scripted key presses through live traffic and police, no teleports, seeds 1, 7 and 2026.
  **20 of 21 pass.**
- **Health does not come back by itself in this build.** The player starts a new game with
  bare hands and ₹60, and heals only by buying and eating food, resting on a bench (to 65),
  pickups, or a mission checkpoint. A failed mission restarts from its last checkpoint.
- The traffic soak scenarios (`soak-*`) count a vehicle as fine when it is moving **or
  lawfully waiting** (at a red signal, behind a queue, or stopped because its driver is
  frightened by nearby gunfire): they require 85% moving-or-waiting and 55% moving.
- Budgets the game is held to: 60 fps (95% of frames within 16.6 ms) on a mid-range laptop,
  at most 600 draw calls per frame, at most 1.5 M triangles in view, at most 40 shader
  programs, load within 8 s, zero console errors. In this packet:
  - Peak 535 draw calls (`driven-m6`). 38 shader programs.
  - **Triangles are over budget in seven scenarios**: the peak is 1.56 M (`people-crowd`
    1,559,218; `driven-m7` 1,555,735; `people-train`, `driven-m5-seed7`, `spawn-clearance`,
    `driven-m5-seed2026`, `train-ride-cst`).
  - Load: the median is 6.4 s and the fastest 5.7 s; the very first boot of the run took
    14.8 s (the only one over 8 s).
  - Frame time: of 234 real-time rows, 7 miss the target: `play-drive-rain` (24 ms),
    `people-in-crowd`, `play-storm-causeway`, `responsive`, `r-rain-drive` and `r-programs`
    (23–24 ms: one missed refresh on 5–13% of frames), and `input-path` (71 ms; that
    scenario injects input every frame).
  - `telemetry.json` → `final.frameMs.late` is the percentage of frames slower than 18.5 ms.
- **The game lowers its render resolution by itself when frames run late** (down to 70% of
  native, in steps of 10%) and raises it again when they stop. `final.systems.render.scale`
  in a scenario's telemetry gives the value at the end of the run. In this packet
  `play-drive-rain` ended at 0.8 and `play-walk-promenade`, `play-storm-causeway` and
  `people-train` at 0.9. Frozen showcase shots are always at full resolution.
- Screenshots are 960×540. `views`, `world`, `landmarks` and `render` shots hide the HUD and
  freeze the clock on purpose; `integ` and most `play`, `people`, `guide`, `arms`, `social`,
  `transit` and `cars` shots show the game as played, HUD on.
- The clock runs a full day. `time=` in each URL is the hour (0–24).
- There is no audio in a screenshot packet; `audio-offline` and the `sound-*` scenarios hold
  numeric measurements only (pitch, loudness, brightness per vehicle), nobody has listened.
- Several scenarios in the newer suites set up their situation directly (a chatting pair is
  placed, a bribe is forced, a wounded person is spawned) and then let the game run; their
  assertions say what was measured.
- **Correction added after the critic's review:** the display refreshed at about 120 Hz in this
  run, not 60 Hz. Rows reading 122–125 fps ran at the cap; rows reading 62.5 fps rendered every
  second refresh. The frame-time figures are as measured.

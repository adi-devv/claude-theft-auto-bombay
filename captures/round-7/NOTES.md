# Notes on this capture packet (read before the numbers)

- **Frame-rate columns are only meaningful for real-time scenarios.** Rows whose fps reads
  `stepped` advance the simulation by hand; they have no frame-rate figure, and the frame
  times in their `telemetry.json` (often 90 ms and more) are the harness's stepping, not the
  game's speed.
- This capture ran on a laptop's integrated GPU (AMD Radeon). **The laptop was in use by its
  owner for the first hour or more of this run, and the browser capped frames at 72 Hz**
  (13.9 ms a frame; a frame that misses one refresh reads as 27.8 ms, two as 41.7 ms). The
  frame-time and load-time columns in this packet are therefore worse than the game's own
  speed by an unknown amount. Evidence: two of the slow rows were re-measured on the same
  GPU straight after the capture, with nothing changed: `lm-bmc-day` read 36 fps / 62 ms in
  the packet and 72 fps / 27.8 ms afterwards; `people-in-crowd` read 36 fps / 55 ms in the
  packet and 72 fps / 20.8 ms afterwards. Even re-measured, those rows miss the 16.6 ms
  target on more than 5% of frames.
- **495 scenarios, 493 pass. Two fail a gate; both are assertion misses, not crashes** (zero
  console errors in the whole packet):
  - `traffic-gunfire`: after shots are fired in a street, traffic backs away and some drivers
    run, as intended, but 25 s later the street has not come back to life.
  - `indoor-ui`: inside a room the HUD is meant to show the room's name instead of the road's
    and a plaque; the scenario could not find the element it reads (it reports a null
    element), so either the element was renamed or it is no longer drawn.
- The twenty-one `driven-*` runs play each of the seven story missions start to finish by
  scripted key presses through live traffic and police, no teleports, seeds 1, 7 and 2026.
  **21 of 21 pass.**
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
  - Triangles: the peak is 1.29 M (`train-ride`); no scenario is over budget.
  - **Load: the median is 8.2 s and 280 of 495 loads took longer than 8 s** (fastest 6.1 s,
    slowest 14.3 s). See the second note: the machine was in use.
  - **Frame time: of 241 real-time rows, 148 miss the target in this packet.** Most read
    20.8–27.8 ms (one missed refresh at 72 Hz on more than 5% of frames); the landmark and
    lettering shots taken while the machine was busiest read 35–62 ms. `play-default-start`,
    `play-walk-promenade` and `play-drive-taxi-night` hold 16.4 ms; `play-drive-rain` reads
    23.7 ms with 9% of frames late.
  - `telemetry.json` → `final.frameMs.late` is the percentage of frames slower than 18.5 ms.
- **The game lowers its render resolution by itself when frames run late** (down to 70% of
  native, in steps of 10%) and raises it again when they stop. `final.systems.render.scale`
  in a scenario's telemetry gives the value at the end of the run. In this packet it ended
  at 0.7 in `people-train`, `people-cst-night`, `people-aim`, `people-respawn-camera` and
  `sound-drive`, and at 0.8 in `play-drive-rain` and four others. Frozen showcase shots are
  always at full resolution.
- Screenshots are 960×540. `views`, `world`, `landmarks` and `render` shots hide the HUD and
  freeze the clock on purpose; `integ` and most `play`, `people`, `guide`, `arms`, `social`,
  `transit`, `cars` and the suites ending in `7` show the game as played, HUD on.
- The handling, crash, punch and close-up scenarios stand on a flat test pad far from the
  city on purpose.
- The clock runs a full day. `time=` in each URL is the hour (0–24).
- There is no audio in a screenshot packet; `audio-offline` and the `sound-*` scenarios hold
  numeric measurements only (pitch, loudness, brightness per vehicle), nobody has listened.
- Several scenarios in the newer suites set up their situation directly (a chatting pair is
  placed, a bribe is forced, a wounded person is spawned, the camera is put against a wall)
  and then let the game run; their assertions say what was measured.

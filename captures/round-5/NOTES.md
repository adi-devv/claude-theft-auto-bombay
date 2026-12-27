# Notes on this capture packet (read before the numbers)

- **Frame-rate columns are only meaningful for real-time scenarios.** Rows whose fps reads
  `stepped` advance the simulation by hand; they have no frame-rate figure, and the frame
  times in their `telemetry.json` (often 90 ms and more) are the harness's stepping, not the
  game's speed.
- This capture ran on an otherwise idle laptop on its integrated GPU (AMD Radeon). The
  display refreshed at 72 Hz in this run, so 13.9 ms per frame (71.9 fps) is the vsync cap,
  not the game's limit, and a frame that misses one refresh reads as 20.8 ms.
- **311 scenarios, 307 pass. Four fail a gate; all four are assertion misses, not crashes**
  (zero console errors in the whole packet):
  - `soak-regal`: in a long traffic soak at Regal Circle, at least one vehicle sat still for
    more than 8 s (measured 9.5 s in an earlier run).
  - `traffic-gunfire`: after shots are fired in a street, traffic backs away and some drivers
    run, as intended, but 25 s later the street has not recovered: fewer than 40% of the
    people and vehicles there are moving again.
  - `driven-m2` and `driven-m2-seed7`: the second story mission was not finished by the
    scripted driver. In both runs the cause is the same and it is a traffic defect, not the
    mission's difficulty: **northbound Marine Drive was jammed solid across all four lanes
    near the Veer Nariman Road junction for minutes** (see `driven-m2/en-route-2.png`,
    `driven-m2/end.png`, `driven-m2-seed7/end.png`). The third seed of the same mission
    passes.
- The fifteen `driven-*` runs play each of the five story missions start to finish by
  scripted key presses through live traffic and police, no teleports, seeds 1, 7 and 2026.
  **13 of 15 pass** (last round: 15 of 15, with shorter and easier missions). Missions now
  have six to eight stages and armed opposition that rams and shoots.
- The traffic soak scenarios (`soak-*`) count a vehicle as fine when it is moving **or
  lawfully waiting** (at a red signal, behind a queue, or stopped because its driver is
  frightened by nearby gunfire): they require 85% moving-or-waiting and 55% moving.
- Budgets the game is held to: 60 fps (95% of frames within 16.6 ms) on a mid-range laptop,
  at most 600 draw calls per frame, at most 1.5 M triangles in view, at most 40 shader
  programs, load within 8 s, zero console errors. In this packet:
  - Peak 527 draw calls (`driven-m5`). 35 shader programs.
  - Triangles: the peak is 1.50 M (`people-crowd` 1,500,902; `traffic-gunfire` 1,496,917).
  - Load: the median is 5.6 s and the fastest 5.2 s; the very first boot of the run took
    13.6 s (the only one over 8 s).
  - Frame time: of 189 real-time rows, 23 miss the target. 21 of them have 95% of frames
    within 20.7–20.9 ms (one missed refresh at 72 Hz, 15–18% of frames late), among them
    `play-drive-rain`, `people-in-crowd`, `people-crowd`, `w-play`, `r-rain-drive` and
    `hud-driving`. The worst are `noon-cst` (34.8 ms) and `input-path` (48.6 ms; that
    scenario injects input every frame).
  - `telemetry.json` → `final.frameMs.late` is the percentage of frames slower than 18.5 ms.
- **The game lowers its render resolution by itself when frames run late** (down to 70% of
  native, in steps of 10%) and raises it again when they stop. `final.systems.render.scale`
  in a scenario's telemetry gives the value at the end of the run. In this packet
  `play-drive-rain` ended at 0.7, `play-default-start` at 0.8, and `play-walk-promenade` and
  `play-drive-taxi-night` at 0.9: the game is leaning on this more than it did last round.
  Frozen showcase shots are always at full resolution.
- Screenshots are 960×540. `views`, `world`, `landmarks` and `render` shots hide the HUD and
  freeze the clock on purpose; `integ` and most `play` and `people` shots show the game as
  played, HUD on.
- The clock runs a full day. `time=` in each URL is the hour (0–24).
- There is no audio in a screenshot packet; `audio-offline` holds numeric measurements only.

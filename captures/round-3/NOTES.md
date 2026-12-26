# Notes on this capture packet (read before the numbers)

- **Frame-rate columns are only meaningful for real-time scenarios.** Rows whose fps reads
  `stepped` advance the simulation by hand; they have no frame-rate figure.
- This capture ran on an otherwise idle laptop with an integrated GPU (AMD Radeon). The
  display refreshes at 60 or 120 Hz depending on the run, so 16.0 ms or 8.1 ms per frame can
  be a vsync cap, not the game's limit.
- **266 scenarios, 262 pass. Four fail a gate; all four are assertion misses, not crashes**
  (zero console errors in the whole packet). Each is a story mission played start to finish
  by scripted key presses through live traffic and police, with no teleports:
  - `driven-m1-seed2026`: the scripted player never got into the taxi (still on stage 0 after
    181 s).
  - `driven-m4-seed2026`: killed by an explosion at three stars; mission failed.
  - `driven-m5` and `driven-m5-seed2026`: arrested at one star; mission failed.
  The other eleven driven runs of the five missions pass (seeds 1, 7 and 2026).
- Budgets the game is held to: 60 fps (95% of frames within 16.6 ms) on a mid-range laptop,
  at most 600 draw calls per frame, at most 1.5 M triangles in view, at most 40 shader
  programs, load within 8 s, zero console errors. In this packet: peak 484 draw calls; peak
  1.45 M triangles (`people-cst-night`); slowest real-time scenes 62.5 to 64.5 fps (rain,
  storm, CST at night). Two real-time rows miss the frame-time target: `w-play` (95% of
  frames within 23 ms) and `input-path` (31 ms; that scenario injects input every frame).
  The very first boot of a run can take about 14 s to load; later loads take about 6.5 s.
- Screenshots are 960×540. `views`, `world`, `landmarks` and `render` shots hide the HUD and
  freeze the clock on purpose; `integ` and most `play` and `people` shots show the game as
  played, HUD on.
- The clock runs a full day. `time=` in each URL is the hour (0–24).
- There is no audio in a screenshot packet; `audio-offline` holds numeric measurements only.

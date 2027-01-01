# Notes on this capture packet (read before the numbers)

## How the packet is laid out

The packet is in parts, one folder each, every part with its own `INDEX.md` and
`summary.json`; each scenario is a folder inside its part with its screenshots and a
`telemetry.json`.

| Part | Suites | GPU | Scenarios | Pass |
|---|---|---|---|---|
| `p` | `integ`, `render`, `render8`, `smoke`, `view7`, `views` | integrated (AMD Radeon), run alone | 71 | 71 |
| `a` | `arms`, `balance`, `cars`, `city8`, `drive`, `gait8`, `guide`, `hill8` | integrated, run alone | 132 | 131 |
| `b1` | `landmarks`, `look7` | GTX 1650 | 74 | 74 |
| `b2` | `life`, `life7`, `life8` | GTX 1650 | 71 | 68 |
| `c1` | `mansion8`, `mapui8`, `missions8` | GTX 1650 | 33 | 32 |
| `c2` | `people`, `people7`, `people8` | GTX 1650 | 47 | 47 |
| `c3` | `play` | GTX 1650 | 70 | 64 |
| `d1a` | `scenes8`, `seasons8`, `setpiece8`, `social`, `sound`, `transit` | GTX 1650 | 68 | 68 |
| `d1b` | `world` | GTX 1650 | 77 | 77 |
| `d2` | 8 of the 39 `traffic8` scenarios | GTX 1650 | 8 | 4 |
| `rr-a`, `rr-b2`, `rr-c3a`, `rr-c3b` | second runs of scenarios that failed in `a`, `b2`, `c3` | GTX 1650 | 11 | 8 |

- **Only part `p` is a performance measurement.** It ran by itself on the laptop's integrated
  GPU. Part `a` also ran alone on the integrated GPU, but nearly all of its rows are stepped.
  Every other part ran on the laptop's GTX 1650, three or four at once, on a machine
  short of memory: **ignore the frame-time and load columns of every part except `p`.**
- Because those parts ran on an overloaded machine, some scenarios failed there with harness
  timeouts or the browser running out of resources, not on an assertion. Each failure was run
  again; the `rr-*` parts hold those second runs. Where a scenario fails in its part and
  passes in an `rr-*` part, the first failure was the overloaded machine.
- Rows whose fps reads `stepped` advance the simulation by hand; they have no frame-rate
  figure, and the frame times in their `telemetry.json` are the harness's stepping.

## What passes and what fails

**650 scenarios; 642 pass after the second runs. Zero console errors in the whole packet.**
The eight that fail, all on an assertion, none on a crash:

- `driven-m1-seed7`, `driven-m3-seed2026`, `driven-m4-seed2026` (in `c3` and again in
  `rr-c3a` / `rr-c3b`). The `driven-*` runs play a story mission start to finish by scripted
  key presses through live traffic and police, with no teleports, on three seeds each.
  **15 of 18 pass.** In the three that fail: mission 1 is failed partway; in mission 3 the
  scripted player is still standing on the station platform after twelve minutes, never
  having boarded a train; in mission 4 the getaway car explodes at five stars and the player
  dies.
- `alt-m10-car` (in `c1`): in one variant of the last mansion mission the scripted player is
  beaten to death in a fight inside the house. The other routes through that mission pass.
- Four of the eight `traffic8` scenarios (in `d2`): three find a street where one direction
  carries more than twice the traffic of the other (Marine Drive and SB Singh Road), one
  finds a main road with fewer than three vehicles moving one way at night.

## Budgets

The game is held to: 60 fps (95% of frames within 16.6 ms) on a mid-range laptop, at most 600
draw calls per frame, at most 1.5 M triangles in view, at most 40 shader programs, load
within 8 s, zero console errors. In this packet:

- Peak 454 draw calls (`hill8-lanes`). 39 shader programs.
- Triangles: the peak is 1.45 M (`driven-m3-seed7`), then 1.44 M (`view-map-overview`); no
  scenario is over budget.
- **Load (part `p`, integrated GPU): median 8.7 s, fastest 8.1 s, slowest 20.1 s. Every one
  of the 71 loads is over the 8 s budget.**
- **Frame time (part `p`, 21 real-time rows): the median frame is on target (16.3 ms, about
  61 fps, on most rows; about 120 fps on three open views) but every row misses the 95% rule.**
  The 95th-percentile frame is 23.7–32.7 ms, and 6% to 37% of frames are late. The worst are
  `view-marine-drive-street`, `view-marine-drive-rain` and `boot-default` (p95 32.6–32.7 ms,
  25–31% late) and `render8-rain-drive` (37% late). `telemetry.json` → `final.frameMs.late`
  is the percentage of frames slower than 18.5 ms.
- The game lowers its render resolution by itself when frames run late (down to 70% of
  native) and raises it again when they stop; `final.systems.render.scale` gives the value at
  the end of a run. It ended at full resolution in every row of part `p`.

## What is in the build (so the newer suites can be sampled)

- **Story missions with scenes and dialogue** (`missions8`, `scenes8`, `setpiece8`, `play`,
  `guide`): ten story missions, each opening with a cutscene; conversations with choices;
  banter while driving; stages that are not driving: sneaking past watchmen, cracking a safe,
  a foot chase through market stalls, a search in a library, taking compass bearings, an
  auction, a boat leg, a train leg. Nothing guides the player before a mission is started
  except the giver's own marker; guidance appears once a mission is under way.
- **Malabar Hill, mansions and a tower** (`hill8`, `mansion8`): the hill can be driven; it
  has seven mansions and a tower, "Aasmaan House", each with a gate, drive and garden, and
  three story missions set in them with rooms to enter.
- **Seasons** (`seasons8`): summer, monsoon and winter change the sun's height, the light,
  the weather and the length of the day; the date is kept in the save.
- **Walking and running** (`gait8`): the gaits were redone to be calmer.
- **Map and minimap** (`mapui8`): a square minimap at the bottom left and a full map, flat
  and plain on purpose.
- **Traffic** (`traffic8`): meant to run in both directions on every street at every hour.
- Health does not come back by itself. The player starts with bare hands and ₹60, and heals
  only by buying and eating food, resting on a bench (to 65), pickups, or a mission
  checkpoint. A failed mission restarts from its last checkpoint.
- The traffic soak scenarios (`soak-*`) count a vehicle as fine when it is moving or
  lawfully waiting (at a red signal, behind a queue, or stopped because its driver is
  frightened by gunfire): they require 85% moving-or-waiting and 55% moving.

## Reading the screenshots

- Screenshots are 960×540. `views`, `world`, `landmarks` and `render` shots hide the HUD and
  freeze the clock on purpose; `integ` and most `play`, `people`, `guide`, `arms`, `social`,
  `transit`, `cars`, `mansion8`, `missions8`, `setpiece8`, `mapui8` and the suites ending in
  `7` show the game as played, HUD on.
- The handling, crash, punch and close-up scenarios stand on a flat test pad far from the
  city on purpose. Private rooms (the mansions' interiors) are built far from the map, so a
  player position of several thousand metres in a telemetry file is a room, not a fault.
- The clock runs a full day. `time=` in each URL is the hour (0–24); `season=` and `date=`
  set the season.
- There is no audio in a screenshot packet; the `sound-*` scenarios hold numeric measurements
  only (pitch, loudness, brightness per vehicle); nobody has listened.
- Several scenarios set up their situation directly (a chatting pair is placed, a bribe is
  forced, a wounded person is spawned, the camera is put against a wall, a mission is started
  at a stage) and then let the game run; their assertions say what was measured.
- In the scripted mission runs dialogue is skipped automatically, so subtitles can lag behind
  the action in those shots.

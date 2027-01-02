# Notes on this capture packet (read before the numbers)

## How the packet is laid out

The packet is in parts, one folder each, every part with its own `INDEX.md` and
`summary.json`; each scenario is a folder inside its part with its screenshots and a
`telemetry.json`.

| Part | Suites | GPU | Scenarios | Pass |
|---|---|---|---|---|
| `p` | `integ`, `render`, `render8`, `smoke`, `view7`, `views`, `perf9` | integrated (AMD Radeon), run alone | 76 | 74 |
| `p60` | `perf9`, `smoke` only; an earlier run, see below | integrated, run alone | 9 | 9 |
| `a` | `arms`, `balance`, `cars`, `cars9`, `city8`, `drive`, `gait8`, `guide`, `hill8`, `hill9`, `fx9`, `jack9`, `view9`, `ui9`, `traffic9` | GTX 1650 | 204 | 198 |
| `b` | `landmarks`, `look7`, `life`, `life7`, `life8`, `details9`, `shops9`, `weather9`, `chatter9`, `people`, `people7`, `people8`, `people9` | GTX 1650 | 256 | 254 |
| `c` | `play`, `mansion8`, `mapui8`, `missions8`, `missions9`, `scenes8`, `setpiece8`, `social`, `sound`, `transit`, `seasons8`, `world` | GTX 1650 | 253 | 247 |
| `d2` | 8 of the 39 `traffic8` scenarios | GTX 1650 | 8 | 7 |
| `rr1a`, `rr1b`, `rr2a`, `rr2b`, `rr3a`, `rr3b` | second runs after fixes, see below | GTX 1650 | 137 | 131 |

- **Parts `a`, `b`, `c` and `d2` were captured first, three at once, and 15 scenarios failed
  in them. Those failures were then worked on and the affected suites run again; the `rr*`
  parts hold those second runs and show the build as it now is.** Where a scenario fails in
  `a`, `b`, `c` or `d2` and passes in an `rr*` part, it was fixed in between. The fixes
  touched: police cars ramming at three stars and above, the pause key, the crouch when
  pulling a driver out of a low car, the scripted mission driver's route finding, and how
  traffic is balanced between the two directions of a street for a viewer on foot. Nothing
  about rendering changed between the first parts and the second runs, but traffic counts in
  the screenshots of `a`, `b`, `c` are from before the balance change.
  - `rr1a` = `traffic9`; `rr1b` = `arms`, `jack9`; `rr2a` = the same 8 `traffic8` scenarios
    as `d2`; `rr2b` = every `wanted-*` and `chase7-*` scenario; `rr3a` = every `driven-*`,
    `m6-*`, `menus`, `radio-picker` in `play`; `rr3b` = `sound`, `missions9`, `smoke`,
    `mansion8`, `ui9`, `view9`.
- **Only part `p` is a performance measurement** (and `p60`, with the caveat below). It ran by
  itself on the laptop's integrated GPU. Every other part ran on the laptop's GTX 1650, three
  at once: **ignore the frame-time and load columns of every part except `p` and `p60`.**
- Rows whose fps reads `stepped` advance the simulation by hand; they have no frame-rate
  figure, and the frame times in their `telemetry.json` are the harness's stepping.
- 31 of the 39 `traffic8` scenarios were not run this round (each takes about five minutes).

## What passes and what fails

**796 scenarios run; 788 pass after the second runs. Zero console errors in the whole packet**
(the 23 console entries are warnings that scenarios print as their own measurements).
The eight that fail, all on an assertion, none on a crash:

- `traffic9-marine-1947`, `traffic9-marine-7`, `traffic9-marine-2026` (in `rr1a`): on Marine
  Drive one carriageway near the NCPA end, where the road stops 50 m on, holds a median of
  four vehicles in the picture where the scenario wants five or more, and in one run falls
  below two. The other nine `traffic9` scenarios pass, including every count of vehicles
  passing a line in a minute (each direction within 2 to 1 of the other).
- `traffic8-evening-1-1947`, `traffic8-evening-2-1947`, `traffic8-noon-2-7` (in `rr2a`): a
  census of whole streets finds Shahid Bhagat Singh Road near Lion Gate carrying 2.1 to 2.5
  times as many vehicles one way as the other (limit 2.0); Colaba Causeway is at 2.0 once.
  These three passed in `d2`, before the balance change; `traffic8-morning-1-1947`, which
  failed in `d2`, passes in `rr2a`. The change removed long spells with nothing at all one
  way at a counting line (see `traffic9-lines-evening-1947` in `a` against `rr1a`) at the cost
  of this road.
- `render8-rain-drive` (in `p`): driving in monsoon rain on the integrated GPU, the game
  lowers its render resolution to 75% of native to keep up, where the scenario wants at least
  90% at the end.
- `cam7-platform` (in `p`): on a station platform the camera, at one of the turns tested,
  has something drawn between the lens and the player's chest.

Not failures, but known and unmeasured or weak:

- **Nobody has listened to anything.** Speech for street dialogue uses the browser's own local
  voices where the machine has them and a synthetic babble otherwise; the harness runs muted.
  `chatter9` measures that lines are chosen, captioned and timed, not how they sound. The same
  holds for engines, rain and thunder (`sound`, `fx9`, `weather9` hold numbers only).
- Traffic does not route round a flooded street. Cyclists on Marine Drive cannot be shot, and
  traffic cars do not steer round them.
- A bus driver pulled out of the cab passes through the cab side. Passengers in a car whose
  driver flees on foot disappear.
- Bins, bollards and sign plates cast no shadow (a performance trade this round).
- First-person view was not checked in the metro, in cover, while talking, or in cutscenes.

## Budgets

The game is held to: 60 fps (95% of frames within 16.6 ms) on a mid-range laptop, at most 600
draw calls per frame, at most 1.5 M triangles in view, at most 40 shader programs, load
within 8 s, zero console errors. In this packet:

- Peak 403 draw calls (`driven-m5-seed2026`). 38 shader programs.
- Triangles: the peak is 1.46 M (`view-map-overview`); no scenario is over budget.
- **Load (part `p`, integrated GPU, 28 real-time rows): median 6.9 s, fastest 6.7 s, slowest
  16.1 s; 25 of 28 are inside the 8 s budget.** The slow ones are the first start after the
  browser's shader cache is empty (`play-default-start`, 16.1 s) and two at about 9 s.
- **Frame time (part `p`, 28 real-time rows). Read this first: during this run the laptop's
  display was refreshing at 144 Hz, so a frame can only take 6.9 ms, 13.9 ms, 20.8 ms or
  27.8 ms. The game cannot show exactly 60 fps on such a display; it runs at 72 fps (13.9 ms)
  when it keeps up and drops to 48 fps (20.8 ms) when it does not.** `telemetry.json` →
  `final.frameMs.late` is the percentage of frames slower than 18.5 ms, which here means the
  share of frames shown at 48 fps or worse.
  - The median frame is 13.9 ms (72 fps) in 21 rows and 20.8 ms (48 fps) in 7: monsoon
    driving and storm rows, the two start-of-game rows, standing in a busy street and the
    police chase.
  - **The 95% rule (within 16.6 ms) is met in 4 of 28 rows.** The 95th-percentile frame is
    20.8–20.9 ms in most rows, 27.8–27.9 ms in four, 41 ms in `render8-rain-drive`.
  - Late frames: median 25.5% across rows; under 5% in four open views; 55–91% in the seven
    48 fps rows.
  - Long stalls are nearly gone: the worst single frame is 27.7 ms in the median row and
    56.9 ms at most; one frame in the whole part is over 50 ms.
  - The game lowers its render resolution by itself when frames run late (down to 70% of
    native); `final.systems.render.scale` gives the value at the end of a run. It ended below
    full resolution in two rows, both rain driving (75% and 80%).
- **Part `p60` is the same kind of run made a few hours earlier, when the display was on a
  60 Hz grid (frames of 16.4 ms or 24.6 ms), on the build before the fixes listed above
  (none of which touch rendering). It holds only `perf9` and `smoke`.** There: standing in a
  street 1.7% late, driving Marine Drive 5.4% late, police chase 12.1% late, start of game
  16.9% late, loads 7.0–7.2 s with one cold start of 13.3 s. It is in the packet so that the
  two display rates can be compared; the two runs are not the same build to the commit and
  were not made back to back.

## What is new in the build (so the newer suites can be sampled)

- **First-person view** (`view9`): on foot, in every class of vehicle and on the local train;
  `C` cycles the views; the choice is saved. Mouse look was reworked to be smooth; sitting on
  the Marine Drive sea wall no longer swings the camera.
- **Escape** opens the pause menu and a second Escape resumes (`view9-escape`, `ui9`); menus,
  map, shop, notices and captions ease in and out (`ui9`).
- **Shopfronts and arcades** (`shops9`): ground floors along the main streets have shop
  windows, signs and open arcade bays.
- **Malabar Hill** (`hill9`): rebuilt as a ridge with about ninety plots and the tower.
- **People** (`people9`): faces, fingers, spacing in crowds, pigeons.
- **Street detail** (`details9`): Chowpatty stalls, the CST yard, the Colaba shore, parked
  bicycles, handcarts, motorbikes and e-rickshaws in small mixed groups, cyclists on Marine
  Drive at 7 am and 6 pm.
- **Vehicles** (`cars9`, `fx9`): crash damage that builds up over several hits before a car
  burns; black-and-yellow taxis; tyre smoke, skid marks, rain spray and sand dust from the
  wheels only when there is a cause; the autorickshaw's engine note.
- **Pulling a driver out** (`jack9`): the person pulled out is the same person who was at the
  wheel, with a longer pull-out move; on two-wheelers, a shove.
- **Street talk** (`chatter9`): passers-by, drivers, vendors and police say lines in reaction
  to what happens near them and among themselves, shown as captions.
- **Weather** (`weather9`): a heavier monsoon storm, eight low-lying streets that flood over
  about ninety seconds of heavy rain and drain afterwards, potholes on eight back streets.
- **Missions** (`missions9`, `play`): mission rooms are lit and furnished; all 18 `driven-*`
  runs (a story mission played start to finish by scripted key presses through live traffic
  and police, no teleports, three seeds each) pass in `rr3a`.
- **Traffic** (`traffic9`): vehicles are placed per stretch and per direction of a street.
- Everything listed in earlier rounds is still there: ten story missions with cutscenes,
  seasons, seven mansions and a tower with missions, rideable trains and metro, boats, shops,
  ten radio stations, a square minimap at the bottom left.
- Health does not come back by itself. The player starts with bare hands and ₹60, and heals
  only by buying and eating food, resting on a bench (to 65), pickups, or a mission
  checkpoint. Police fire only when on foot, never from inside a vehicle.

## Reading the screenshots

- Screenshots are 960×540. `views`, `world`, `landmarks` and `render` shots hide the HUD and
  freeze the clock on purpose; `integ` and most `play`, `people`, `guide`, `arms`, `social`,
  `transit`, `cars`, `mansion8`, `missions8`, `setpiece8`, `mapui8` and the suites ending in
  `7` or `9` show the game as played, HUD on.
- The handling, crash, punch, pull-out and close-up scenarios stand on a flat test pad far
  from the city on purpose. Private rooms (the mansions' interiors, mission rooms) are built
  far from the map, so a player position of several thousand metres in a telemetry file is a
  room, not a fault.
- The clock runs a full day. `time=` in each URL is the hour (0–24); `season=` and `date=`
  set the season; `cam=fp` starts in first person.
- Several scenarios set up their situation directly (a chatting pair is placed, a flood is
  filled, a wounded person is spawned, a mission is started at a stage) and then let the game
  run; their assertions say what was measured.
- In the scripted mission runs dialogue is skipped automatically, so subtitles can lag behind
  the action in those shots.

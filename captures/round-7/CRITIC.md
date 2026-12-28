# Round 7 critic report

One fresh critic (Fable 5.2, 251,953 tokens, 110 screenshots), given only this capture folder
and a context-free brief: no source, no design documents, no earlier scores. It wrote the
report below into this file itself; nothing in it has been edited. The orchestrator's note
follows it.

---

# Critic report: round-7 capture ("SoBo Nights")

Judged from this capture folder only (NOTES.md, INDEX.md, screenshots, a few telemetry values). The bar is a shipped AAA open-world city game. No allowance is made for browser, budget or effort.

## 1. Scores

| Area | Score | Justification |
|---|---|---|
| Graphics | **4 / 10** | A coherent stylised low-poly look with good dusk, night and wet-road lighting, but tiled facades, cardboard trees, mannequin people and flat water put it a full console generation or two below the bar. |
| Driving feel | **4 / 10** | Telemetry shows clearly separated vehicle classes (top speed 63 to 196 km/h, 0–60 from 2.5 s to 17 s, roll 2.8° to 42°) plus damage and roll-overs, but handbrake numbers are arcade-snappy, chases end in gridlock, and no shot shows any sense of speed (low-to-moderate confidence: stills and numbers only). |
| On-foot feel | **3 / 10** | Jump, punch, aim, cover and bail poses exist and read correctly, but the player stands in the same stiff arms-down pose in every on-foot shot, hands are mittens, and cover is a crouch beside a car (low confidence: stills only). |
| City life | **5 / 10** | The strongest area: 150–210 pedestrians and up to 70 vehicles on screen, vendors, chatting pairs, cricket on the Oval, people on the sea wall, populated trains; behaviours look shallow and the street does not recover after gunfire. |
| Authenticity of South Bombay | **6 / 10** | Most named landmarks are recognisable at a glance, with bilingual signage, kaali-peeli taxis, MH 01 plates, left-hand traffic and right-hand drive; let down by auto-rickshaws everywhere, a Ferris wheel on Chowpatty, a straight-sided Horniman Circle and generic infill. |
| Performance | **3 / 10** | 148 of 241 real-time rows miss 16.6 ms, median load is 8.2 s against an 8 s budget, rain driving runs at 29 fps with 98.7% late frames, and the game is already dropping to 70–80% resolution; the busy machine explains some of this, not all (re-measured rows still miss). |
| Bugs (10 = none) | **5 / 10** | Zero console errors and 21 of 21 driven missions pass, but two gates fail, chases produce interpenetrating pile-ups, and there are several HUD and camera glitches. |

## 2. Top 10 defects, worst first

**1. Frame rate misses the 60 fps target across most of the game, worst in rain.**
Evidence: NOTES.md: 148 of 241 real-time rows miss; 280 of 495 loads exceed 8 s (median 8.2 s, slowest 14.3 s). INDEX.md: `look7-rain-drive` 28.8 fps, p95 41.8 ms (telemetry: 98.7% of frames late, render scale still 1.0); `play-drive-rain` p95 23.7 ms with render scale already cut to 0.8; `lm-bmc-day` 36 fps / 62.4 ms, `lm-dnroad-night` 36.1 fps / 69 ms; `input-path` p95 118.1 ms with 92.6% late; `people-street` 36 fps / 41.7 ms. Even the two rows re-measured on an idle machine (27.8 ms and 20.8 ms p95) miss.
Fix must achieve: on the same integrated GPU with nothing else running, every real-time row reads p95 ≤ 16.6 ms with `render.scale` = 1.0 at the end, including rain while driving, and every load is under 8 s.

**2. People are mannequins up close.**
Evidence: `people-lineup/faces-close.png` and `r-close-day/face.png` show painted-on eyes, helmet-cap hair, smooth plastic skin and a fixed expression; `people-aim/rifle-side.png` shows mitten hands with no fingers wrapped round a blocky rifle; `p7-face-vendor/vendor.png` shows identical body proportions under different clothes; `fight7-7/fight.png` shows four police who are the same model.
Fix must achieve: at 1 m (`people-closeup`-style shots) faces show modelled features and hair, hands have fingers that grip the held object, and a line-up of eight people shows visibly different builds and heights.

**3. Building surfaces are one tiled texture stretched over boxes.**
Evidence: `view-ballard/ballard.png` is a canyon of the same brown block pattern with flat window quads; `beam-day/beam.png` (right side) and `lm-kalaghoda-day/kalaghoda.png` show extruded boxes with a repeated window stamp; `cam7-wall/turn-4.png` is a featureless grey plane filling the frame; `c5-azad/c5-azad.png` repeats the same arch module. Landmark hero buildings are much better than the infill around them.
Fix must achieve: a street-level shot in Ballard Estate or Kala Ghoda shows no visible texture repeat, windows with depth (reveals, frames, something behind the glass), and neighbouring buildings that differ in more than colour.

**4. The player character has one stiff idle and no weight.**
Evidence: the same pose (arms straight down, feet together, back to camera) in `play-default-start/default-start.png`, `r-noon/noon.png`, `look7-trees/trees.png`, `driven-yacht/en-route-2.png`, `beam-day/beam.png` and in driving rain in `play-storm-causeway/storm-on-foot.png` and `r-storm-night/flash.png` (no reaction to a storm). `p7-cover/firing.png` shows "cover" firing as standing upright beside a car.
Fix must achieve: idle shots taken seconds apart differ (weight shift, head turn), the character reacts visibly to rain, and firing from cover keeps most of the body below the cover object's roofline.

**5. Police chases collapse into interpenetrating gridlock.**
Evidence: `chase7-5-marine-1947/in-view.png`: a police SUV tilted up on the kerb, the player's sedan and a white hatchback overlapping, eight vehicles wedged at angles; `chase7-4-fort-7/late.png`: the player is boxed in at 4 km/h by a van sideways across the road and a police jeep; `driven-m7/end.png`: a white sports car's nose is inside the flank of the player's van; `driven-m1/en-route-2.png`: a car facing the wrong way in the lane beside the player at 2 km/h with the bumper hanging off.
Fix must achieve: in the `chase7-*` runs no two vehicle bodies overlap in any frame, police stay on the carriageway, and at least one drivable lane stays open so the player's speed in the "late" shot is not near zero.

**6. Traffic never recovers after gunfire (failing gate).**
Evidence: `traffic-gunfire` fails "and the street comes back to life"; `traffic-gunfire/street.png` shows Flora Fountain with a handful of stationary cars and the player still at wanted level 2, 25 s after the shots.
Fix must achieve: within a stated time after the last shot (and after the wanted level clears) the same camera shows vehicles moving through the junction again and the soak thresholds (55% moving) hold.

**7. Indoor HUD loses the place name (failing gate).**
Evidence: `indoor-ui` fails with a null element; `indoor-ui/plaque.png` confirms it visually: the minimap is gone, the objective panel is dimmed, the plaque caption ("The long mirror") is drawn, but no room name appears anywhere on screen. `indoor-ui/counter.png` does show "Irani Café" on the menu, so only the ambient label is missing.
Fix must achieve: while inside a room the screenshot shows the room's name where the district name normally sits, and the scenario's assertion passes.

**8. The sea looks like a flat noisy sheet.**
Evidence: `view-marine-drive-necklace/necklace.png`: each promenade lamp throws a reflection hundreds of metres long, so the bay is covered in pale pillars; `c3-marine-lanes/c3-marine-lanes.png`: visible horizontal banding and a hard white stripe for surf; `view-gateway/gateway-dusk.png`: blotchy dark patches with no wave shape; boats sit on it with no wake or bobbing cue.
Fix must achieve: lamp reflections are short and broken by waves, the open bay shows no banding from the air, and there is visible swell and foam against the tetrapods and the Gateway jetty.

**9. Trees and planting are cardboard.**
Evidence: `view-flora/flora-evening.png`, `driven-m4-seed7/en-route-2.png` and `c5-azad/c5-azad.png`: one tree model with a forked faceted trunk and flat leaf cards, repeated everywhere; `look7-trees/trees.png`: the maidan grass is a single flat green texture; median planters in `play-drive-taxi-night/taxi-at-speed.png` are the same shrub clump copied.
Fix must achieve: at least several distinct tree species and sizes on one street, canopies with volume when viewed from below, and grass that shows blades or wear at the player's feet.

**10. Details that are wrong for South Bombay.**
Evidence: auto-rickshaws are everywhere (`view-bmc/bmc-dusk.png`, `driven-m2/end.png`, `chase7-5-marine-1947/in-view.png`, `closeups-odd/auto-front.png`) although they do not operate in this part of the city; `lm-chowpatty-day/chowpatty.png` puts a large Ferris wheel on Girgaon Chowpatty; `view-horniman/townhall.png` rings Horniman Circle with detached straight blocks instead of curved crescents; `lm-kalaghoda-day/kalaghoda.png` has the horse but nothing else recognisable around it; `trains/churchgate.png` shows the local train's cab as a white box with two black rectangles.
Fix must achieve: no autos in traffic south of the map's northern edge (taxis, buses and two-wheelers instead), Chowpatty without the wheel, a visibly curved Horniman Circle frontage, and a train front a commuter would recognise.

## 3. Smaller bugs

- Objective beam is drawn through a solid wall: `cam7-wall/turn-4.png`.
- Seated camera in the local train frames a wall, an advert and a black unlit rectangle, with another passenger's face cropped at the bottom and the player out of shot: `p7-face-coach/seated.png`.
- Station sign and the "Churchgate metro" label collide with the objective panel and the train: `tr-metro-ride/metro-platform.png`.
- Talk menu and name card are stacked on top of the player and hide the person being spoken to: `social-talk/talk-mid.png`.
- The speaker of a subtitle line is not in frame: `hud7-street/speech.png`.
- White cloud-like blobs sit on the road during a lightning flash: `r-storm-night/flash.png`.
- A pedestrian stands still in a live traffic lane: `lm-dnroad-day/dnroad.png`; another beside a taxi in the road: `hud7-job/wanted.png`.
- A passer-by's head fills the lower right of the frame with no camera fade: `people-in-crowd/crowd.png`.
- The same canned "pointing at the vendor" pose at the same spot at noon and at dusk: `r-noon/noon.png`, `play-default-start/default-start.png`, `people-street/noon.png`.
- The weapons den is a near-black alley corner with unlit figures: `arms-den/den.png`.
- A dust cloud at 6 km/h hides the rider and the scene: `driven-m2/end.png`.
- Noon lighting is flat: lamp posts and the vendor cart cast no readable shadow, people get a small blob: `r-noon/noon.png`.
- Player in a dark lane is nearly black, with no fill light: `cam7-lane/turn-8.png`.
- A modern cylindrical tower stands directly behind the Rajabai tower and merges with it: `view-rajabai/rajabai-golden.png`.
- All menu items read "You are full" at health 100 with no other state shown: `indoor-ui/counter.png` (correct but unhelpful).
- No speed effects at 54 km/h; the taxi looks parked: `play-drive-taxi-night/taxi-at-speed.png`.
- Gateway side bays are flat walls with shallow arch reliefs (no screens or depth): `lm-gateway-day/gateway.png`.

## 4. Suspected capture artefacts (not counted)

- Frame times and load times are inflated by an unknown amount: the machine was in use and frames were capped at 72 Hz (NOTES.md). The 250 ms maxima and the 104.3 ms p95 in `lm-wellington-night` look like outside interference.
- Empty roads and pavements in `beam-day/beam.png`, `chase-cams/chase-bus.png`, `enter-exit/door.png`, `headlights-night/pools.png` and the `cam7-*` shots: these scenarios switch traffic and pedestrians off.
- Grey void in `on-foot/sprint.png`, `handling-auto/over.png` and `crash-and-burn/crumpled.png`: the flat test pad.
- `play-default-start`, `boot-default` and `hud-foot` are the same composition: same seed and start.
- Player standing in the middle of the road in `play-storm-causeway/storm-on-foot.png` and the sedan parked on the paving in `look7-beam/beam.png`: scripted placement.
- The "room" in `indoor-ui` is pretended on an open street, so the lack of walls is the harness; the missing room name is not.
- `views`, `world`, `landmarks` and `render` shots are frozen and always full resolution, so they flatter the image a player sees when the game has dropped to 70–80% resolution.
- Stepped scenarios' 90 ms frame times are the harness.
- The dimmed objective panel in `beam-day/beam.png` and `hud7-small/small.png` may be an intended fade.

## 5. Landmark roll-call

- Marine Drive (Nariman Point to Chowpatty): **recognisable**: `c3-marine-lanes/c3-marine-lanes.png`, `view-marine-drive-street/promenade-dusk.png`.
- Queen's Necklace lamps: **recognisable**: `view-marine-drive-necklace/necklace.png` (reflections overdone).
- Tetrapod sea wall: **recognisable**: `r-dawn/dawn.png`, `view-marine-drive-street/promenade-dusk.png`.
- Promenade: **recognisable**: `play-default-start/default-start.png`.
- Art Deco frontage: **recognisable** in the rounded corner blocks and drum towers, generic between them: `c3-marine-lanes/c3-marine-lanes.png`, `view-marine-drive-rain/rain-night.png`.
- Nariman Point: **recognisable**: `lm-nariman-near-day/nariman-near.png`.
- Girgaon Chowpatty: **generic, partly wrong** (beach and stalls right, Ferris wheel wrong): `lm-chowpatty-day/chowpatty.png`, `view-chowpatty/chowpatty.png`.
- Churchgate: **recognisable** (bilingual station sign, clock, Eros opposite): `driven-m2/end.png`, `look7-churchgate/churchgate.png`, `view-churchgate/churchgate.png`.
- Oval Maidan: **recognisable** (cricket under the High Court and University): `lm-highcourt-day/highcourt.png`, `view-rajabai/rajabai-golden.png`.
- Cross Maidan: **not seen** in the shots I opened.
- Azad Maidan: **generic**: `c5-azad/c5-azad.png`.
- High Court: **recognisable**: `lm-highcourt-day/highcourt.png`.
- University and Rajabai tower: **recognisable**: `view-rajabai/rajabai-golden.png`.
- Flora Fountain: **recognisable** (with the martyrs' memorial beside it): `lm-flora-day/flora.png`.
- Horniman Circle: **generic** (Town Hall recognisable, circle frontage wrong shape): `view-horniman/townhall.png`.
- DN Road arcades: **recognisable**: `lm-dnroad-day/dnroad.png`.
- Kala Ghoda: **generic** (horse statue only): `lm-kalaghoda-day/kalaghoda.png`.
- Ballard Estate: **generic**: `view-ballard/ballard.png`.
- CST: **recognisable**: `lm-cst-lettering-day/lettering.png`, `view-cst/cst-night.png`.
- BMC building: **recognisable**: `lm-bmc-day/bmc.png`.
- Crawford Market: **recognisable**: `view-crawford/crawford.png`.
- Colaba Causeway: **recognisable** in character (stalls, bunting, awnings): `view-causeway/causeway-night.png`, `r-storm-noon/storm-noon.png`.
- Gateway of India: **recognisable**: `lm-gateway-day/gateway.png`, `lm-gateway-plaza-day/gateway-plaza.png`.
- Taj seafront: **recognisable**: `view-taj/taj-night.png`, `view-gateway/gateway-dusk.png`.
- Malabar Hill backdrop: **recognisable** as a lit hill skyline across the bay: `view-malabar-backdrop/malabar.png`.

## 6. What works

- **Dusk and night mood.** `view-marine-drive-street/promenade-dusk.png`, `r-dawn/dawn.png`, `view-cst/cst-night.png` and `r-rain-drive/rain-drive.png` have a consistent, attractive colour grade, and wet-road reflections sell the monsoon.
- **HUD and writing.** Objective cards, the bulb-framed minimap, the full map with legend, ₹ in lakh formatting, bilingual district labels, the "Job done" ticket and the missions page (`menus/full-map.png`, `missions-page/missions.png`, `hud-driving/hud-driving.png`) are the closest thing here to shipped quality.
- **Landmark set.** CST, BMC, High Court, Rajabai, Gateway, Taj, Flora Fountain and Crawford Market are each identifiable in one glance.
- **Mission robustness.** All seven story missions complete by key presses alone through live traffic on three seeds (21 of 21), with zero console errors across 495 scenarios.
- **Breadth.** Four furnished interiors with seated patrons (`in-cafe-noon`, `in-library-tables`, `in-museum-hall`, `in-aquarium-hall`), a populated local train and metro (`tr-local-ride/riding.png`, `cam7-metro/behind.png`), a talk system, shops and a wanted system all exist and function.
- **Vehicle roster and separation.** The kaali-peeli, auto, double-decker and scooter are well observed (`closeups-cars/taxi-side.png`, `closeups-odd/auto-front.png`), and the handling table shows real class differences.
- **Geometry budgets held.** Peak 535 draw calls and 1.29 M triangles, both inside budget.

## 7. Could not judge

- **Sound, music and radio.** Only numeric measurements exist. Needs recorded audio or a listening session.
- **Input feel and latency.** Steering response, camera lag, and aim feel need video with an input overlay or hands-on play.
- **Animation in motion.** Blends, foot sliding, entering and leaving vehicles and ragdolls need video; stills show only key poses.
- **Sense of speed.** Every driving shot is at 0–54 km/h; needs video at top speed.
- **Streaming and pop-in while moving.** Needs a continuous drive capture across districts.
- **AI over time.** Signal obedience, lane discipline, police tactics and crowd reactions are asserted, not shown; needs long uncut video.
- **True performance.** Needs a full re-run on an idle machine without the 72 Hz cap, and on a second mid-range laptop.
- **Save and load, mission pacing, dialogue quality, difficulty.** Assertions pass; quality needs a played session.
- **Cross Maidan** and any landmark not named in a scenario I opened.

Screenshots looked at: **110**

---

## Orchestrator's note

- Autorickshaws and four lanes each way on Marine Drive are things the user asked for by
  name; they stay whatever a critic says of them.
- The frame-time and load columns of this packet were taken on a laptop in use (see
  NOTES.md); the critic was told so.
- The critic's findings have not been checked by the orchestrator: the run stopped at the
  usage limit after this report.

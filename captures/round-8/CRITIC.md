# Round 8 critic report

One fresh critic (Fable 5.2, 262,211 tokens, 101 screenshots), given only this capture folder
and a context-free brief: no source, no design documents, no earlier scores. It wrote the
report below into this file itself; nothing in it has been edited. The orchestrator's note
follows it.

---

# Critic's review — round 8 capture packet

Judged against the AAA open-world city game, not against browser games. Material: this folder only (NOTES.md, the part indexes, 101 screenshots, a handful of `telemetry.json` frame-time blocks). I did not run the game and cannot feel the controls; where a score rests on traces and stills, I say so.

## Scores

| Area | Score /10 | Confidence | One-line reason |
|---|---|---|---|
| Graphics | 3 | high | Pleasant light and weather over two-generations-old geometry: faceted mask faces, blob trees, blank shopfronts, bare interiors. |
| Driving feel | 5 | low–medium (traces and stills only) | Vehicle classes are clearly differentiated and the numbers are plausible; damage is barely visible and the handbrake spins the car almost on the spot. |
| On-foot feel | 4 | low–medium | Calm, believable gait speeds and a working cover/melee/gun set, but stiff poses, crude hands and several pose bugs. |
| City life | 5 | medium | Real ambient behaviour (vendors, sea-wall sitters, cricket, sheltering from rain, fleeing, police escalation, trains, metro) on a 70-vehicle cap with lopsided and sometimes absent traffic. |
| Authenticity of South Bombay | 6 | medium–high | Landmarks, signage, vehicles and food are the right ones; geography is compressed, Malabar Hill is a lawn, and the streets are far too clean and orderly. |
| Performance | 4 | high for part `p` | Median 60 fps at 960×540, but every real-time row misses the game's own 95% rule, hitches reach 250 ms, and every load is over budget. |
| Bugs | 5 | medium | 642/650 scenarios pass, but a story mission soft-locks, three driven missions and one mansion route fail, and there are visible clipping, LOD and pose faults. |

## Top 10 defects, worst first

### 1. A story mission soft-locks, and 4 scripted play-throughs cannot finish
- **What:** In mission 3 ("Three Cars Back") on seed 2026 the player is told "Wait on the platform. The next local is coming in", stands inside the marker ring **on the track bed between the platforms** at Churchgate, the departure board reads "CHARNI ROAD 20 s", and no train is ever boarded in twelve minutes. Mission 1 on seed 7 runs out of time; mission 4 on seed 2026 ends with the car exploding at five stars; one route of mission 10 ends with the player beaten to death.
- **Where:** `rr-c3a/driven-m3-seed2026/end.png` (player on the rails, health 54); `c3/driven-m1-seed7/end.png` ("Job blown"); `rr-c3b/driven-m4-seed2026/end.png`; `c1/alt-m10-car/end.png`; assertions "m3 is passed by driving, with no teleports" (c3 and rr-c3a INDEX), "m1 is passed…", "m4 is passed…", and five failed assertions under `alt-m10-car` in `c1/INDEX.md`. These fail on both the first and second run, so they are not the overloaded machine.
- **Fix must achieve:** every story mission completes on every seed by key presses; the train-wait marker sits on the platform, a train arrives within the time the board shows, and boarding cannot be missed; 18/18 driven runs and every mansion route pass.

### 2. The frame budget is missed everywhere, at quarter-HD
- **What:** On the one clean measurement (part `p`, integrated Radeon, 960×540) no real-time row keeps 95% of frames inside 16.6 ms. p95 is 23.7–40.9 ms on gameplay rows; late frames run from 22% to 44%; single frames reach 250 ms. Every one of 71 loads is over the 8 s budget (median 8.7 s, cold start 20.1 s).
- **Where:** `p/INDEX.md` summary table (e.g. `r-noon` p95 40.9, `play-police-siren` p95 40.1, `input-path` p95 89.5); `p/play-police-siren/telemetry.json` → `frameMs {p50 16.5, p95 40.1, max 250, late 44.1}`; `p/r-noon/telemetry.json` → `late 35.9, max 250`; `p/render8-rain-drive/telemetry.json` → `late 38.3`; `p/boot-default/telemetry.json` → `late 33`. NOTES.md states the 6–37% range; the telemetry shows two rows above it. Lower-confidence supporting evidence from part `a` (also alone on the integrated GPU, which NOTES says not to treat as a measurement): `hill8-tower-gate-night` 28.8 fps, `hill8-tower-gate-day` 35.7 fps, and `hill8-enter` failed its gate there at 48 fps / p95 250 ms but passed on the faster GPU in `rr-a`.
- **Fix must achieve:** 95% of frames ≤ 16.6 ms and no frame over 50 ms on the same laptop at 1080p, not 540p; load under 8 s warm and cold; behaviour that does not change with frame rate.

### 3. People do not survive a close look
- **What:** Faces are faceted masks with painted eyes, no skin detail and no visible expression; arms are thin tubes; hands are mittens. Cutscenes put the camera a metre from these faces.
- **Where:** `c2/people-lineup/faces-close.png`; `c2/p8-faces/close-1.png`; `c2/p7-face-vendor/vendor.png` (bulging eyes, puckered mouth, stick forearms); `c2/people-closeup-night/one-metre.png` (flat-lit at night); `d1a/scenes8-cutscene/4-choice.png` (mission giver in close-up with a frozen face); `p/r-close-day/face.png` (the player).
- **Fix must achieve:** a head that holds at 1 m in a cutscene: modelled eyes and lids, skin shading, mouth movement on dialogue, at least a handful of expressions, fingers on hands.

### 4. Malabar Hill is not a hill and not Malabar Hill
- **What:** The hill is a near-flat lawn disc with seven toy houses, one stacked-box tower, blob trees and a polygonal shoreline. Across the bay it reads as two low islets separated by water rather than a headland. Mansion gardens are flat untextured green with hard polygon shadows.
- **Where:** `a/hill8-aerial/view.png`; `a/hill8-mansion_3/view.png`; `a/hill8-garden/garden.png`; `a/hill8-tower-gate-day/view.png` (tower is repeated window texture on boxes above a flat black wall); `b1/lm-malabar-day/malabar.png`; `p/view-map-overview/overview.png` (the hill is a small green patch plus a detached islet).
- **Fix must achieve:** a continuous, visibly elevated headland joined to Chowpatty, densely built, with streets that climb; no free-floating backdrop islands; gardens with real ground cover.

### 5. Shopfronts at eye level are blank slabs
- **What:** Under correct, well-lettered signs ("Britto Music House", "Irani Tea House", "Handloom House", "Gulmohar Lodge") the ground floor is a flat grey or beige panel with no door, window, shutter or goods, in the middle of the afternoon. Large untextured walls also fill the frame elsewhere.
- **Where:** `a/arms-guns-a/pistol-use.png`; `a/arms-melee/bat-use.png`; `c3/combat-cover/return-fire.png` (a whole arcade of blank bays at 4:00 pm); `b2/trains/cab.png` (left half of the frame is one grey slab); `d1b/c5-shops-3am/c5-shops-3am.png` (brown slab in the foreground).
- **Fix must achieve:** every signed unit has a front a player can read from 2 m: door, glazing or shutter, stock or a lit interior, and day/night open/closed states.

### 6. Crashes leave almost no mark, and a low-detail car shows up beside the player
- **What:** The "crumpled" shot after a crash shows an essentially intact sedan. Damage elsewhere is pale blotches that look like camouflage paint. A red convertible a few metres from the player at 106 km/h is drawn as a flat-shaded block with no detail.
- **Where:** `a/crash-and-burn/crumpled.png` (assertion "the nose is crumpled" passes; the picture does not show it); `a/damage-look/row.png`; `b2/wanted-5/chase-5.png`; `c1/mapui8-drive-night/wanted-night.png` (the red car, right of centre).
- **Fix must achieve:** deformation visible from the chase camera after one hard hit (bent panels, broken lamps, hanging bumper), and no level-of-detail swap visible inside about 30 m.

### 7. Traffic is lopsided, thin at night and sometimes simply absent
- **What:** Four of the eight traffic scenarios fail: one direction carries more than twice the other (Marine Drive, SB Singh Road), and a main road has fewer than three vehicles moving one way at 3 am. The closing frames show Marine Drive with no vehicle in the near carriageway at 6:30 pm. The whole city runs on a 70-vehicle cap.
- **Where:** `d2/INDEX.md` (failed assertions under `traffic8-evening-1-1947`, `traffic8-noon-2-7`, `traffic8-night-1-7`, `traffic8-night-2-2026`); `d2/traffic8-evening-1-1947/end.png`; `d2/traffic8-night-1-7/end.png`; `b2/small-hours/small-hours.png`.
- **Fix must achieve:** both directions within 2:1 on every street at every hour, and an evening Marine Drive that is visibly full in any frame a player can take.

### 8. Mission interiors are bare, dark boxes
- **What:** The tower's lift lobby is flat beige walls with a slab across the camera. The failed mission-10 fight happens in near-total darkness lit by one white square. The study is murky, with a crude cartoon portrait on the wall.
- **Where:** `c1/full-m10-s1/lift.png`; `c1/alt-m10-car/end.png`; `d1a/m4-dial/activity.png`; `c1/full-m9-s1/safe.png`. The public interiors are better (`d1b/in-cafe-noon/in-cafe-noon.png`) which makes the gap obvious.
- **Fix must achieve:** story rooms lit so the player and every opponent are readable, furnished to the café's standard, and a camera that never has a wall between lens and player.

### 9. Pose, clipping and staging faults
- **What:** (a) The paraglide has the player standing bolt upright in mid-air under the canopy. (b) Two pedestrians stand inside each other at a stall. (c) The death camera sits inside a vehicle, so the screen shows a ghosted windscreen and roof over the scene. (d) Pigeons on the promenade are grey boxes that read as rubble. (e) A bat hit folds the victim backwards like a hinged plank. (f) Cutscene framing is blocked by props: a stall post hides the player's face, a dustbin and a headless constable fill another opening shot.
- **Where:** (a) `c1/full-m10-s1/glide.png`; (b) `c2/p8-rain/people.png`; (c) `rr-c3b/driven-m4-seed2026/end.png`; (d) `a/gait8-player/player-run-side.png`, `a/gait8-people/sari-walk-side.png`; (e) `a/arms-melee/bat-use.png`; (f) `c1/cuts-m8/0-m8-open.png`, `d1a/scenes8-openings/m4_heist.png`.
- **Fix must achieve:** a hanging/seated glide pose; no two bodies overlapping; a death camera outside all geometry; birds that read as birds at 3 m; cutscene shots with both speakers' faces unobstructed.

### 10. Bombay details that a local would reject
- **What:** Kaali-peeli taxis appear with silver and beige bodies under the yellow roof; they are black, always. CST faces an invented pedestrian plaza of parasols and planters instead of its junction. Chowpatty is an empty brown plane with one plinth. Colaba's west side has a sand beach. Pavements everywhere are spotless and uncluttered. The whole map is roughly 1.5 × 2.5 km with Marine Drive nearly straight.
- **Where:** `a/city8-causeway-day/causeway.png` and `p/r-storm-noon/storm-noon.png` (grey-bodied taxis), `c2/people-street/noon-moving.png` (beige taxi); `b1/lm-cst-lettering-day/lettering.png`; `p/view-chowpatty/chowpatty.png`; `d1b/c4-colaba-shore/c4-colaba-shore.png`; `p/view-map-overview/overview.png`, `p/hud7-map/full-map.png`.
- **Fix must achieve:** every taxi black-and-yellow; landmark settings that match the real approaches; a beach with its crowd and stalls filling the sand; street clutter (hawker spill, parked two-wheelers, wires, wear) at AAA density; a Marine Drive that visibly curves.

## What the game does well

- **Sense of place from the right ingredients.** The landmark set is correct and recognisable at a glance (`b1/lm-gateway-day/gateway.png`, `b1/lm-taj-day/taj.png`, `b1/lm-eros-day/eros.png`, `b1/lm-dnroad-day/dnroad.png`), signage is bilingual and well lettered, and the vehicles are the right ones (Padmini taxi, double-decker, auto, police SUV). The Irani café interior is charming (`d1b/in-cafe-noon/in-cafe-noon.png`).
- **Light and weather.** Monsoon noon, winter mist, wet night streets and dusk all have distinct, attractive moods (`d1a/seasons8-monsoon-marine-noon/monsoon-marine-noon.png`, `d1a/seasons8-winter-mist/winter-oval-mist.png`, `a/chase-cams/chase-sports.png`, `p/view-causeway/causeway-night.png`).
- **Breadth that actually works, with a clean HUD and good writing.** 642 of 650 scenarios pass; missions mix driving with boats, trains, safes and chases; the HUD is tidy at every tested size (`c3/responsive/hud-600x900.png`, `c3/driven-m1-seed7/end.png` ticket); the dialogue has a voice ("The bun maska has gone cold and so has my opinion of you"). Handling numbers separate the classes sensibly (taxi 0–60 in 6.0 s and 87 km/h top; sports 0–100 in 4.2 s; bus 8.7° of roll in the slalom against 2.8° for the sports car; 60–0 in 12–26 m).

## Notes on the evidence

- **Driving feel** is inferred from the handling traces in `a/INDEX.md` and chase-camera stills. Lateral grip works out at about 0.65–0.9 g at 40 km/h, braking distances are realistic, and the auto-rickshaw can tip (`a/handling-auto/lifted.png`). The handbrake yaw rate of about 134°/s on a 3 m radius (hatch, sedan, taxi) suggests an on-the-spot spin rather than a slide. Steering response, camera behaviour under load and sound cannot be judged from this packet.
- **On-foot feel** is inferred from `gait8` and `people-curves`: walk 1.4 m/s, run 3.05 m/s, sprint 6.95 m/s; sprint-to-stop in 2.2 m; joint changes stay under 22° per frame. The strips look calm and human; the stills show stiffness in reactions and idle poses.
- **Console errors.** NOTES.md says zero console errors in the packet. `b2/INDEX.md` records "8 console error(s): THREE.WebGLProgram: Shader Error 0 - VALIDATE_STATUS false" under `noon-marine-drive`, and `c3/INDEX.md` records one under `mission-m4_heist-pass`. Both scenarios passed cleanly on their second runs, so these look like the overloaded machine, but the claim of zero is not literally true of the packet.
- `b2/wanted-3/FAILED.png` is an empty file left by the first, failed run; it is not a game fault. The re-run in `rr-b2` passes.

## Screenshots looked at (101)

**p (16):** `play-default-start/default-start`, `r-noon/noon`, `r-close-day/face`, `r-cars-street/car`, `view-causeway/causeway-night`, `view-cst/cst-night`, `play-drive-rain/sedan-in-rain`, `hud7-job/wanted`, `hud7-map/full-map`, `view-map-overview/overview`, `r-explosion/boom-mid`, `view-ballard/ballard`, `view-rajabai/rajabai-golden`, `cam7-coach/behind`, `view-chowpatty/chowpatty`, `r-storm-noon/storm-noon`

**a (26):** `closeups-cars/sedan-side`, `closeups-odd/auto-side`, `closeups-odd/bus-front`, `closeups-fast/sports-front`, `handling-auto/lifted`, `crash-and-burn/crumpled`, `chase-cams/chase-sports`, `enter-exit/door`, `damage-look/row`, `hill8-aerial/view`, `hill8-road-up/view`, `hill8-mansion_3/view`, `hill8-tower-gate-day/view`, `hill8-garden/garden`, `hill8-enter/inside`, `gait8-player/player-run-side`, `gait8-people/sari-walk-side`, `gait8-street/street-1`, `arms-guns-a/pistol-use`, `arms-wounds/dying`, `arms-melee/bat-use`, `city8-kala-day/kala`, `city8-causeway-day/causeway`, `city8-trees/trees`, `boat-gateway/yacht`, `street-smash/stall-falling`

**b1 (8):** `lm-gateway-day/gateway`, `lm-taj-day/taj`, `lm-cst-lettering-day/lettering`, `lm-eros-day/eros`, `lm-wankhede-day/wankhede`, `lm-malabar-day/malabar`, `lm-dnroad-day/dnroad`, `look7-crowd/crowd`

**b2 (7):** `soak-cst/cst`, `wanted-5/chase-5`, `fight7-7/fight`, `peds-flee/panic`, `small-hours/small-hours`, `life8-box-in/boxed`, `trains/cab` (plus `wanted-3/FAILED`, an empty file)

**c1 (9):** `cuts-m8/0-m8-open`, `full-m9-s1/safe`, `full-m10-s1/lift`, `full-m10-s1/glide`, `full-m8-s1/baraat`, `alt-m10-car/end`, `mapui8-drive-night/wanted-night`, `mapui8-full/full-close`, `story-m2_chase/set-piece`

**c2 (8):** `people-lineup/faces-close`, `p8-faces/close-1`, `people-closeup-night/one-metre`, `p7-face-vendor/vendor`, `people-driver/under-floor`, `p8-rain/people`, `people-sit/sitting-front`, `people-street/noon-moving`

**c3 (6):** `driven-m1-seed7/end`, `title/title`, `combat-cover/return-fire`, `busted/nabbed`, `race/race-running`, `responsive/hud-600x900`

**rr (2):** `rr-c3a/driven-m3-seed2026/end`, `rr-c3b/driven-m4-seed2026/end`

**d1a (9):** `scenes8-cutscene/2-two`, `scenes8-cutscene/4-choice`, `scenes8-openings/m4_heist`, `m4-dial/activity`, `m2-stalls/activity`, `m5-boats/activity`, `seasons8-monsoon-marine-noon/monsoon-marine-noon`, `seasons8-winter-mist/winter-oval-mist`, `tr-metro-ride/metro-platform`

**d1b (8):** `in-cafe-noon/in-cafe-noon`, `in-museum-hall/in-museum-hall`, `in-aquarium-hall/in-aquarium-hall`, `c2-bazaar/c2-bazaar`, `c2-docks/c2-docks`, `c4-colaba-shore/c4-colaba-shore`, `c5-shops-3am/c5-shops-3am`, `w-low/w-low`

**d2 (2):** `traffic8-night-1-7/end`, `traffic8-evening-1-1947/end`

---

## Orchestrator's note

- Autorickshaws, four lanes each way on Marine Drive, the square minimap on the left, no
  health regeneration, vehicles on the beach and the plain map style are things the user
  asked for by name; they stay whatever a critic says of them.
- Only part `p` of this packet is a performance measurement (see NOTES.md); the critic was
  told so.
- The critic's findings have not been checked by the orchestrator: round 8 was the last
  permitted round.

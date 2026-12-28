# Round 6 critic report

One fresh critic (Fable 5.2, 290,474 tokens, 151 screenshots), given only this capture folder and a
context-free brief: no source, no design documents, no earlier scores. Its report is
reproduced verbatim below. The orchestrator's note follows it.

---

# Critic's report — round-6 capture packet ("SoBo Nights")

Judged from NOTES.md, INDEX.md, 151 screenshots and ten telemetry.json files, against a shipped AAA open-world city game. All file names are relative to the `captures/round-6/` folder.

## 1. Scores

- **Graphics: 3/10.** Coherent stylised look with good dusk and night vistas, but tiling stone textures, clumpy low-poly trees, black-void doorways and PS2-era characters are a long way from the bar.
- **Driving feel: 3/10** (low confidence, stills and numbers only). Telemetry shows clearly different vehicle classes (sports 0–100 in 4.2 s, bus 0–60 in 17 s, bike lean about 40°, the auto can tip over), but every handling trace is on an empty flat pad at 80 km/h or less.
- **On-foot feel: 2/10** (low to moderate confidence). Stiff arms-out idle in every shot, weak jump and punch poses, and a third-person camera that repeatedly ends up inside walls, counters and pillars.
- **City life: 4/10.** About 70 vehicles and 200 pedestrians with vendors, cricket, queues at signals and populated trains is the strongest area, but nearby NPCs have blank heads, one traffic soak fails, and civilians ignore a five-star firefight.
- **Authenticity of South Bombay: 5/10.** Most named landmarks are recognisable and signage is bilingual and well observed, but filler blocks are generic, auto-rickshaws (not permitted in the island city) drive all over Fort and Marine Drive, and Marine Drive has four lanes each way.
- **Performance: 4/10.** 227 of 234 real-time rows hold the target, but only at 960×540 on the integrated GPU, and rain still forces the renderer down to 768×432 with 13% late frames.
- **Bugs: 4/10.** Three failed gates (stuck traffic, police never ram, mission 4 lost on seed 7) plus repeated camera clipping, HUD overlaps and assertions that pass while their own evidence disagrees.

## 2. Top 10 defects, worst first

1. **The third-person camera fails near walls and indoors.**
   - `driven-m4-seed7/end.png`: about 40% of the frame is a brown wall and the player is not on screen.
   - `door-cafe/door-cafe-walk.png`: the camera is jammed into the "CASHIER" counter; only the player's head shows.
   - `tr-cst-walk/cst-platform.png`: the camera is squeezed inside an arcade wall.
   - `trains/cab.png`: the left half of the frame is a blank grey slab.
   - `spawn-clearance/after-teleport.png`: a pillar covers the left third.
   - `tr-metro-ride/metro-tunnel.png`: the player's back fills a third of the frame.
   - Fix must achieve: in every HUD-on shot the player (or their vehicle) is fully visible and no single occluder covers more than about 10% of the frame.

2. **Characters are far below the bar, and some have no face at conversational distance.**
   - `tr-local-ride/platform.png`: the pink-shirt man about 2 m away has no eyes or mouth.
   - `closeups-odd/auto-side.png`: the auto driver is a featureless brown mannequin.
   - `coach-inside/length.png`: front-row passengers have flat mask faces.
   - `people-lineup/faces-close.png`: even the best faces are flat-painted low-poly.
   - Fix must achieve: any person within 5 m, drivers included, shows the facial detail of `people-closeup-night/one-metre.png` or better.

3. **Environment materials and filler are placeholder-grade.**
   - One tiling stone/brick texture covers whole blocks (`view-ballard/ballard.png`, `wanted-chase/chase.png`).
   - Arches and doors are opaque black holes (`lm-crawford-lettering-day/lettering.png`, `lm-cst-day/cst.png`).
   - Trees are Y-shaped trunks with leaf clumps (`view-flora/flora-evening.png`, `c5-azad/c5-azad.png`).
   - The Girgaon backdrop is boxes packed with no streets between them (`c4-girgaon-top/c4-girgaon-top.png`).
   - The rail embankment is one smeared green texture filling the frame (`c4-train-window-cut/c4-train-window-cut.png`).
   - A bookshelf texture runs as a strip along an entire building base (`beam-day/beam.png`).
   - Fix must achieve: no visible texture repetition across a façade at street level, openings show depth or interiors, and backdrop districts read as streets and blocks from the air.

4. **60 fps is demonstrated only at 960×540, and not held in rain.**
   - `play-drive-rain`: p95 24 ms, 13% of frames late, render scale ended at 0.8 (768×432).
   - `r-rain-drive`, `people-in-crowd`, `play-storm-causeway`, `responsive`, `r-programs`: p95 23–24 ms.
   - Seven scenarios exceed the 1.5 M triangle budget (peak 1,559,218 in `people-crowd`).
   - First boot took 14.8 s against an 8 s budget.
   - Fix must achieve: 95% of frames within 16.6 ms at 1920×1080 at scale 1.0 in rain on the same laptop, with triangles under budget everywhere.

5. **The wanted system is inconsistent.**
   - `wanted-chase` FAILS "patrol cars ram". `wanted-chase/chase.png` shows four stars ("Flying squad") with the player crawling at 2 km/h behind a bus and no police vehicle in frame.
   - `wanted-5/chase-5.png` shows five stars and "Every road closed" while civilian cars drive normally; the only police sign is a blue speck at the vanishing point. Its assertion "marked cars with lit beacons and a roadblock are in the picture" passes anyway.
   - `wanted-lethal-5/lethal-5.png`: a scooter rider cruises between the officers and the player mid-shoot-out.
   - Fix must achieve: at four or more stars a marked car makes contact with the player's car within a set time, and a chase screenshot shows pursuers in frame.

6. **Traffic sticks.**
   - `soak-noon-ballard` FAILS "nothing sticks beyond 8 s"; NOTES.md admits an earlier run had a motorbike stuck against the standing player for 14 s.
   - Fix must achieve: a 60 s soak at every district with no vehicle stationary for more than 8 s outside a lawful wait.

7. **The heist mission is not reliably completable.**
   - `driven-m4-seed7` FAILS: the scripted player is killed and `end.png` shows "Job blown… try again from the last checkpoint". That is one of three seeds for that mission.
   - Health never regenerates in this build, which makes the mission's variance punishing.
   - Fix must achieve: all three seeds of all seven missions pass.

8. **On-foot animation and melee contact are weak, and the packet's own sprint evidence is void.**
   - `combat-punch/contact.png`: the fist stops about a forearm short of the victim, who barely reacts.
   - `on-foot/jump.png`: the jump is a shrug with feet together.
   - `enter-exit/door.png`: the "door" phase shows a closed door.
   - `bail-out/roll.png`: the player collapses into a headless ball.
   - `combat-cover/return-fire.png`: the torso intersects the car.
   - The `on-foot` trace reads sprint 0 m and run 1.9 m in 2.4 s, yet the scenario passes; its only assertions are "still on foot" and "the mouse turns the camera".
   - Fix must achieve: fist and target overlap on the contact frame with a visible flinch, a door visibly open during entry, and a sprint trace of about 5.5 m/s on the street (as `people-curves` reports).

9. **The HUD overlaps itself and crowds the frame.**
   - `driven-m1/en-route-2.png`: the "Bosco · 420 m" waypoint tag is drawn over the "Meter down… passenger" prompt.
   - `social-talk/talk-open.png`: the dialogue menu sits on top of the waypoint tag.
   - `driven-yacht/en-route-2.png`: five stacked left panels, a ticket card and a subtitle cover roughly 40% of the screen.
   - `wanted-chase/chase.png`: faded district and street labels ghost under the control hints.
   - `menus/full-map.png`: the "GIRGAON CHOWPATTY" label is cut off by the top edge.
   - Fix must achieve: no two HUD elements intersect in any shot, and no more than three panels on screen during play.

10. **Rain, wetness and lights are shortcuts.**
    - `c2-wet/c2-wet.png`: wet reflections are large red and white colour columns on the promenade with nothing above them.
    - `r-storm-noon/storm-noon.png`: daytime rain leaves the asphalt dry-looking with white ring decals.
    - `headlights-night/pools.png`: the player's headlights make one small soft oval.
    - `new-supers-night/front.png`: supercar headlights light nothing.
    - `street-smash/lamp-down.png`: the sun is a flat white disc.
    - `social-street/rain.png`, `people-in-crowd/crowd.png`: coarse stipple dots show around the player and the nearest NPC.
    - Fix must achieve: reflections line up with their sources, roads darken and gloss in day rain, and headlights throw a cone that lights road and kerb.

## 3. Smaller bugs

- Auto-rickshaws in South Bombay traffic and as a drivable type (authenticity error): `lm-ballard-day/ballard.png`, `play-drive-taxi-night/taxi-at-speed.png`.
- Marine Drive drawn with four lanes each way: `lm-wankhede-day/wankhede.png`, `c3-marine-lanes/c3-marine-lanes.png`.
- A moored ferry lists about 15° with one side under water: `boat-gateway/wake.png`.
- A cricket bat passes through another NPC's face: `arms-den/den.png`.
- A black prop floats beside the third walker's knee: `people-gaits/gaits.png`.
- The CST departure board lists "MASJID" for all four platforms: `tr-cst-walk/cst-platform.png`.
- Tracers are almost invisible in the shot meant to show them: `r-tracers/tracers.png`.
- Blood droplets hang in a column well away from the body: `arms-wounds/dying.png`.
- The engine-fire effect is a 30 m horizontal chain of identical fireball sprites: `hits-to-destroy/engine-fire.png`.
- Inconsistent ramming: `wanted-5` passes "at the wheel: patrol cars ram" while `wanted-chase` fails the same behaviour.
- A building at left reads as roofless, with free-standing piers above the roofline: `lm-ballard-day/ballard.png` (may be intended).
- Reported fps contradicts NOTES.md: many rows show 122–125 fps while the notes say the display capped at 60 Hz.

## 4. Suspected capture artefacts (not counted)

- `on-foot/sprint.png` and `jump.png` are inside a metro concourse at x=4880, though the URL places the player on Marine Drive. The harness probably moved the player, and the fare gates blocked the sprint.
- "Next: Hot Tiffin, Cold Rain" (mission 1) appears after finishing missions 3, 5 and the yacht job (`driven-m3/en-route-2.png`, `driven-m5/end.png`); those runs probably start the mission directly.
- The "Job done" card is cut off at the right edge in `driven-m3/en-route-2.png`, probably mid-slide.
- `play-storm-causeway/storm-on-foot.png` reads "11:03 pm" but is lit like an overcast afternoon, probably a lightning-flash frame; `r-storm-night/before.png` is properly dark.
- In `people-lineup/row-a.png` an NPC stands through a bench and a constable through a lamp post; these are staged line-ups.
- The figure standing in the carriageway in `lm-causeway-day/causeway.png` and `lm-dnroad-day/dnroad.png` is the parked player, not an NPC.
- In `arms-police/police-out.png` a tree trunk fills the centre of the frame; this may be a staged camera.
- Handling and crash shots are on an empty grey test pad.
- The 14.8 s first boot may be a cold cache.
- 960×540 captures limit any judgement of aliasing and fine texture detail.

## 5. Landmark roll-call

- Marine Drive sweep, Nariman Point to Chowpatty: recognisable — `c3-marine-lanes/c3-marine-lanes.png`, `view-marine-drive-necklace/necklace.png`.
- Nariman Point: recognisable as a tower cluster with a red rooftop sign, individual towers generic — `lm-nariman-day/nariman.png`.
- Girgaon Chowpatty: generic beach with stalls and a Ferris wheel, correctly placed under Malabar Hill — `lm-chowpatty-day/chowpatty.png`.
- Queen's Necklace lamps: recognisable — `view-marine-drive-necklace/necklace.png`.
- Tetrapod sea wall: recognisable — `lm-nariman-day/nariman.png`, `lm-malabar-day/malabar.png`.
- Promenade: recognisable — `view-marine-drive-street/promenade-dusk.png`.
- Art Deco frontage: recognisable at Soona Mahal and the Eros corner, generic elsewhere — `lm-soona-day/soona.png`.
- Churchgate: recognisable (sign, Gandhi mural, clock) — `lm-churchgate-day/churchgate.png`.
- Oval Maidan: recognisable — `c2-oval/c2-oval.png`, `lm-highcourt-day/highcourt.png`.
- Cross Maidan: not seen; no scenario shows it.
- Azad Maidan: generic lawn, railings and trees — `c5-azad/c5-azad.png`.
- High Court: recognisable in massing, detail simplified — `lm-highcourt-day/highcourt.png`.
- University and Rajabai tower: recognisable — `view-rajabai/rajabai-golden.png`, `lm-university-night/university.png`.
- Flora Fountain: recognisable — `lm-flora-day/flora.png`.
- Horniman Circle and Town Hall: recognisable — `lm-horniman-day/horniman.png`.
- DN Road arcades: recognisable — `lm-dnroad-day/dnroad.png`.
- Kala Ghoda: statue recognisable, surroundings generic — `lm-kalaghoda-day/kalaghoda.png`.
- Ballard Estate: generic stone blocks — `lm-ballard-day/ballard.png`, `view-ballard/ballard.png`.
- CST: recognisable — `lm-cst-day/cst.png`, `view-cst/cst-night.png`.
- BMC building: recognisable — `lm-bmc-day/bmc.png`.
- Crawford Market: recognisable — `view-crawford/crawford.png`, `lm-crawford-lettering-day/lettering.png`.
- Colaba Causeway: recognisable as a stall-lined street, buildings generic — `lm-causeway-day/causeway.png`, `view-causeway/causeway-night.png`.
- Gateway of India: recognisable — `lm-gateway-day/gateway.png`, `lm-gateway-plaza-day/gateway-plaza.png`.
- Taj seafront: recognisable — `lm-taj-day/taj.png`, `view-taj/taj-night.png`.
- Malabar Hill backdrop: recognisable as a lit, wooded hill with towers — `view-malabar-backdrop/malabar.png`.

## 6. What works

- **Dusk and night vistas.** The Queen's Necklace curve, the Taj and CST at night, and sitting on the sea wall at sunset (`people-sit/sitting.png`) are the closest things to the bar.
- **Landmark coverage and street dressing.** Bilingual shop signs, kaali-peeli taxis, the red double-decker, vada pav carts, bunting on the Causeway and cricket on the Oval.
- **HUD and menu design, and the writing.** The marquee-bulb minimap, legend map, missions page, ten-station radio list and lines like "Out cold. Somebody has called an ambulance. It is stuck in traffic."
- **Breadth that actually runs.** 20 of 21 scripted mission runs pass through live traffic, and the local train and metro have boardable, populated interiors (`people-train/riding.png`, `tr-metro-ride/metro-platform.png`).
- **Vehicle differentiation in the numbers,** with visible damage and correct right-hand drive (`people-driver/driver-side.png`) and left-hand traffic (`play-drive-taxi-night/taxi-at-speed.png`).

## 7. Could not judge

- **Sound, music and radio:** nobody has listened; needs audio recordings.
- **Input latency, steering response, camera smoothing, animation blending:** needs video at 60 fps with an input overlay.
- **Driving in real conditions:** kerbs, collisions, traffic weaving and speeds above 80 km/h on streets need telemetry traces from street driving, not the test pad.
- **Performance at 1080p or higher, long-session stability, memory growth, streaming pop-in:** needs a 30-minute real-time capture at native resolution with a frame-time graph.
- **Real saving:** the test used an in-memory shim with `nosave=1`; needs a reload across a browser restart.
- **Mission pacing, difficulty and fun; behaviour over time of NPC conversation, bribery and shops:** needs human play sessions.
- **Cross Maidan:** no capture exists.
- **Aliasing and texture sharpness:** needs native-resolution captures.

Screenshots looked at: **151**.

---

## Orchestrator's note

- The only change to the text above is that the absolute folder path in the critic's opening
  line is shortened to `captures/round-6/`.
- **The critic is right that NOTES.md was wrong about the display.** The notes said the
  display refreshed at 60 Hz. Rows in INDEX.md that read 122–125 fps show it refreshed at
  about 120 Hz in this run; the rows reading 62.5 fps were rendering every second refresh.
  The frame-time figures themselves are as measured.
- Two items the critic counts against authenticity are things the user asked for by name:
  autorickshaws in traffic and as a drivable type, and four lanes each way on Marine Drive.
  They stay.
- Not yet confirmed by the orchestrator, to be checked before any fix: the `on-foot`
  scenario starting inside a metro concourse (if real, a new metro entrance sits on that
  scenario's start point and the sprint evidence is void, as the critic says), the listing
  ferry, the CST board, and the bookshelf texture strip in `beam-day`.

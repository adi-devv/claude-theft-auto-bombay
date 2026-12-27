# Round 5 critic report

One fresh critic (Fable 5.2, 279,027 tokens, 128 screenshots), given only this capture folder
and a context-free brief: no source, no design documents, no earlier scores. Its report is
reproduced verbatim below. The orchestrator's note follows it.

---

Review of capture packet `captures/round-5` (read only NOTES.md, INDEX.md, screenshots, and two telemetry.json files; nothing outside the folder, nothing edited, game not run).

**Scores (integers out of 10, against the AAA bar):**
- graphics: 3 — stylised low-poly look with flat materials, mis-scaled tiling textures, card foliage and grotesque faces; passes for a tidy mobile game, never for a shipped AAA title.
- driving feel: 4 — handling numbers are plausible and differentiated at the extremes, but live traffic gridlocks so badly the scripted driver cannot finish mission 2 on two of three seeds; actual feel is unjudgeable from stills.
- on-foot feel: 3 — stiff poses everywhere: "cover" is standing at a car door, punch victims go rigid, hands do not grip weapons.
- city life: 5 — real density (about 70 vehicles and 200 pedestrians, stalls, cricket, pigeons, trains), undercut by jams, a street that stays dead after gunfire, and barren rail and dock areas.
- authenticity of South Bombay: 5 — strong landmark roster, Devanagari signage and road names, but autorickshaws everywhere (they do not ply in South Bombay), pastel toy-town filler, and a map that ends in straight cut edges.
- performance: 5 — mostly at the 72 Hz cap, but only at 960×540, with render scale falling to 0.7 and 23 of 189 real-time rows missing the frame target.
- bugs: 4 — no crashes and zero console errors, but four failed gates, a mission-breaking traffic jam, and a list of visible world defects.

**Mean: 4.1**

**Top 10 defects, worst first**

1. **Traffic gridlock breaks a story mission.** Northbound Marine Drive is solid across four lanes near Veer Nariman Road; "Job blown" in `driven-m2/en-route-2.png`, `driven-m2/end.png`, `driven-m2-seed7/end.png`. `soak-regal` also fails (a vehicle stuck over 8 s), and `traffic-gunfire/street.png` shows Flora Fountain still near-empty 25 s after shots. To pass: jams dissolve within about 15 s (lane changes, rerouting, off-camera despawn), streets refill after a scare, and every mission completes on every seed.

2. **Faces and hands are grotesque at close range.** `people-lineup/face-woman.png` (melted cheek, sunken mismatched eyes), `people-lineup/faces-close.png`, `r-close-day/face.png`, `people-lineup/hand.png` (fused low-poly fingers). The camera gets this close in cover, car entry and train seating. To pass: clean facial topology, eyes that focus, skin shading, separate fingers.

3. **World materials and filler buildings look like a toy town.**
   - `view-ballard/ballard.png`: giant blotchy stone blocks at the wrong texel scale.
   - `small-hours/small-hours.png` (right) and `c5-shops-3am/c5-shops-3am.png`: blurry painted-on windows and a blank grey wall.
   - `boat-gateway/moored-yacht.png` and `soak-regal/regal.png`: pink and yellow pastel boxes.
   - To pass: per-building facade detail, ambient occlusion, believable weathering, no visible tiling.

4. **Night exposure is broken.**
   - Headlights bleach 30 m of road to near-white: `driven-m3/en-route-0.png`, `driven-m2/en-route-2.png`, `lm-ballard-night/ballard.png`.
   - Lamp heads are blown-out rectangles: `play-drive-rain/sedan-in-rain.png`.
   - Pure-white unshaded strips on buildings and a bus stop: `play-police-siren/siren-a.png`, `driven-yacht/en-route-2.png`.
   - Grass goes pitch black: `lm-university-night/university.png`, `combat-shots-visual/firing.png`.
   - To pass: headlight pools with falloff, tone-mapped highlights, ambient fill on the maidans.

5. **Vegetation and ground are crude.**
   - Trees are bare prisms with cross-hatched leaf cards, neon green at dusk: `view-flora/flora-evening.png`, `c5-azad/c5-azad.png`, right edge of `lm-churchgate-day/churchgate.png`.
   - Grass is a noisy rippling carpet: `garage-day/front.png`, `c2-oval/c2-oval.png`.
   - Median flowers are blobs: `r-rain-night/rain-night.png`.
   - To pass: alpha-cut leaf canopies that take scene lighting, and grass that does not moiré.

6. **Local trains are prototype quality.**
   - Coach interior is untextured white and blue blocks with a cut-away side: `people-train/riding.png`, `people-train/seated.png`.
   - The view out is a blank green slope with floating shrubs: `c4-train-window-cut/c4-train-window-cut.png`.
   - The corridor is bare dirt: `w-rail/w-rail.png`.
   - Churchgate's tracks end on an open apron with no concourse: `trains/cab.png`.
   - To pass: a modelled interior (handles, fans, doors), lineside detail, a real terminus.

7. **Combat and arrest animation.**
   - `combat-punch/contact.png`: victim rigid as a board, attacker's off hand stuck to his shoulder.
   - `combat-cover/under-fire.png`, `combat-cover/return-fire.png`: "cover" is standing at the car door with torso above the roofline.
   - `people-aim/rifle-side.png`: blocky rifle, support hand flat under it.
   - `busted/nabbed.png`: hands pressed together overhead, no officer in frame.
   - To pass: a crouch below the roofline, hands that grip the weapon, real hit reactions.

8. **Performance has no headroom, and the capture is only 960×540.**
   - `play-drive-rain/telemetry.json`: render scale 0.7, 16.6% of frames late, 62 ms worst frame, CPU p95 16.4 ms.
   - `noon-cst/telemetry.json`: 32.9% late, CPU p95 32.7 ms, worst frame 76 ms.
   - Triangles sit on the 1.5 M cap (`people-crowd`, `traffic-gunfire`); first boot took 13.6 s.
   - To pass: a steady 60 fps at native 1080p on that hardware without resolution scaling, with simulation under about 8 ms.

9. **Five stars looks like nothing.** `wanted-5/stars-5.png` and `wanted-5/chase-5.png` read "Every road closed" with no police unit, light or roadblock in frame. In `wanted-lethal-5/lethal-5.png` the response is civilian-looking vans and SUVs parked bumper to bumper. `wanted-chase/chase.png` shows it can look right. To pass: marked units, lights and blocks visible in every frame at five stars.

10. **Authenticity errors a local spots instantly.**
    - Yellow-black autos are the commonest vehicle on Marine Drive and in Fort (`noon-marine-drive/noon.png`, `driven-m2/end.png`).
    - The Queen's Necklace does not read as a lamp chain: `view-marine-drive-necklace/necklace.png` is defined by windows and headlights.
    - The world ends in straight cut edges and Malabar Hill is a detached green banana: `c4-overview/c4-overview.png`.
    - CST and Churchgate sit behind invented empty plazas: `lm-cst-day/cst.png`, `lm-churchgate-day/churchgate.png`.
    - To pass: taxis and buses only, a bright evenly spaced lamp string reflected in the bay, natural coastlines, real street frontages.

**Smaller bugs**
- A near-black hard-edged slab cuts across the brick paving at the Flora Fountain spawn (`r-tracers/tracers.png`, `wanted-arrest/arrest.png`, `wanted-lethal-5/lethal-5.png`) and in `street-smash/stall-falling.png`.
- Parked two-wheelers are box primitives a few metres from the camera (`c5-shops-3am/c5-shops-3am.png`, bottom-left of `lm-churchgate-day/churchgate.png`).
- Garden palms appear as bare leaning poles with no crowns in `view-horniman/townhall.png`; crowns are present in `lm-horniman-day/horniman.png`.
- A dark handheld prop hangs in mid-air between the third and fourth figures in `people-gaits/gaits.png` (probable, not certain).
- Vehicle damage is drawn as dark scribbles or crumpled paper (`driven-m1/en-route-2.png`, `wanted-3/chase-3.png`).
- Explosions are hard-edged sprite puffs (`r-explosion/boom-mid.png`, `crash-and-burn/wreck.png`); tracers are almost invisible (`r-tracers/tracers.png`).
- Sea: moiré banding from the air (`c3-marine-lanes/c3-marine-lanes.png`), a white foam smear at every wall, glitter across the whole bay with no moon (`lm-nariman-night/nariman.png`).
- Tetrapods become a pile of plain cylinders up close (`view-malabar-backdrop/malabar.png`).
- Rain ripples are sparse identical rings (`r-storm-noon/storm-noon.png`).
- HUD: "Marine Drive" appears three times at once (`play-default-start/default-start.png`); the district reads "Dhobi Talao" aboard a train; the road chip says Veer Nariman Road while the minimap says D. N. Road (`hud-driving/hud-driving.png`).
- The "Job done" ticket covers a third of the screen while the car is still moving (`driven-m1/en-route-2.png`).
- The brake trace reports `fromKmh: 0` for every vehicle except police (INDEX play traces).
- Every scenario logs `landmarks: no plot for causeway_block`, so one landmark is silently not placed.
- Braking is near-identical across classes: about 12–19 m from 60 km/h for everything but the bus.

**Suspected capture artefacts (not counted)**
- Empty roads in `closeups-*`, `chase-cams`, `handling-*`, `garage-*`: the URLs set `traffic=0&peds=0`.
- Clock stuck at 8:00 pm in every `driven-*` shot: `freeze=1`.
- HUD missing in `view-`, `lm-`, `r-`, `w-`, `c*-` shots: hidden on purpose.
- `play-stars-5/stars-5.png` with no police: stars forced on a frozen HUD test.
- Camera inside the Ferris wheel (`c2-chowpatty`), on the track bed (`trains/churchgate.png`), player standing mid-carriageway (`r-storm-noon`, `lm-causeway-day`, `small-hours`): harness placement.
- The blank void in `handling-*`, `crash-and-burn`, `hits-to-destroy`: a test pad.
- Frame times on `stepped` rows, and the 13.9 ms floor (72 Hz vsync).
- The player posed in front of the explosion in `crash-and-burn/wreck.png`.

**Landmark roll-call (recognisable from silhouette alone?)**
- Marine Drive curve and promenade: yes — sweep, sea wall and walkway read (`c3-marine-lanes`, `view-marine-drive-street`).
- Queen's Necklace lamps: no — no continuous lamp chain at night.
- Tetrapod sea wall: partly — reads at mid-distance and from the air, mush up close.
- Art Deco frontage: partly — rounded corners and a banded drum tower, but oversized repeated slabs.
- Churchgate: partly — an office slab that needs its sign and mural; the Eros cinema beside it is a yes.
- Oval Maidan: yes — lawn with cricket against the High Court and Rajabai.
- Cross Maidan: not shown.
- Azad Maidan: no — an anonymous lawn and tree line (`c5-azad`).
- High Court: partly — Gothic pile with central tower and spires, generic rather than specific.
- University and Rajabai tower: yes — slender clock tower and rose-window hall.
- Flora Fountain: yes up close (with the martyrs' statue); a grey speck in wide shots.
- Horniman Circle: yes — ring garden, crescents, columned Town Hall; its red hipped roof is wrong.
- D. N. Road arcades: yes — striped arcaded ground floors.
- Kala Ghoda: partly — a crude horse on a plinth among generic office blocks.
- Ballard Estate: no — a canyon of stone boxes; only the memorial column hints at it.
- CST: yes — dome with statue, gabled turreted wings; coarse detail.
- BMC building: partly — domed tower with turrets, too slender and church-like.
- Crawford Market: partly — clock tower and striped gables read as "Victorian market".
- Colaba Causeway: partly — stalls and bunting carry it, the street outline does not.
- Gateway of India: yes.
- Taj seafront: yes — red domes plus tower block.
- Malabar Hill: partly — wooded headland with lit towers, generic, and banana-shaped from above.

**What actually works**
- Gateway, Taj, CST, Rajabai and Horniman massing, and their night floodlighting.
- Local texture: Devanagari signs, road names, Padmini kaali-peeli, purple-stripe locals, vada pav at ₹20, rupee digit grouping, sharp mission copy and ticket cards.
- Crowd and vehicle counts, with zero console errors across 311 scenarios.
- HUD, full map, shop and pause menus are clean and legible down to 640×360.
- Wet-road reflections in night rain (`r-rain-night`) and the four-star pile-up (`wanted-chase/chase.png`).

**Could not judge**
- Audio and radio.
- Anything in motion: steering and suspension feel, camera behaviour, animation blending, input latency, pop-in, shadow shimmer, how soft the image gets at 0.7 scale.
- AI driving over time beyond the pass/fail reports.
- Performance at 1080p or above.
- Cross Maidan, shop interiors, save/load, mouse aiming, long-session stability.

Screenshots actually looked at: 128.

---

## Orchestrator's note

- **The mean fell from 5.0 to 4.1.** Round 4: graphics 4, driving 4, on-foot 4, city life 5,
  authenticity 6, performance 6, bugs 6. Round 5: 3, 4, 3, 5, 5, 5, 4. Each round has a
  different critic with no memory, so part of a one-point swing is reviewer noise; but two
  of the drops are measured regressions this round caused and are not noise:
  - the Marine Drive gridlock that fails mission 2 (13 of 15 driven runs pass, 15 of 15 last
    round) and the slow recovery after gunfire, both from this round's traffic changes;
  - the game leaning on resolution scaling more (0.7 in rain, 0.8 at the default start).
  This round did not close the gap on the score sheet, and the report says so plainly.
- Defect 10, autorickshaws: the critic is right that autos do not ply in South Bombay, but
  the user's brief asks for them by name and the user asked for more of them. Decision: they
  stay, as a smaller share of traffic than taxis.
- Defect 8, "only 960×540": the brief fixes screenshots at that size; the game's own
  resolution governor is the real point and stands.
- `landmarks: no plot for causeway_block` is a real, silent placement miss and goes to
  round 6.

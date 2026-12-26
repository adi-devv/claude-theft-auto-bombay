# Critic review: capture packet `round-3`

*Verbatim report of the round 3 critic (Fable 5.2, a fresh subagent given only this capture
packet and the game's brief; 275,453 tokens, 177 tool calls). File references are
`scenario-folder/file.png` inside this folder.*

I read NOTES.md, the INDEX.md summary and traces, and about 150 screenshots across every suite.

## 1. Scores (against a shipped AAA open-world game)

- **Graphics: 4/10.** Dusk and night lighting are attractive, but cars, people, trees and props are PS2-era low-poly and no still would pass for a commercial AAA game.
- **Driving feel: 5/10.** Telemetry shows well-separated vehicle classes (bus 0–60 in 17 s, sports 0–100 in 4.2 s, auto can tip), but the handbrake pivots a sedan in a 3.4 m radius and the chase camera clips into the car.
- **On-foot feel: 4/10.** Gaits look fine in stills, but the aim camera is too close, gun poses are stiff, weapons are blocks, and the packet shows no cover or punching at all.
- **City life: 6/10.** 150–200 pedestrians, vendors, cricket, ferries, working signals and roundabout are real strengths; a 27-vehicle traffic cap leaves six-lane Marine Drive nearly empty.
- **Authenticity: 6/10.** Landmark coverage and detail (Devanagari signs, kaali-peeli, BEST route boards, Hutatma Chowk statue, Churchgate mural) are good; filler blocks, autorickshaws in SoBo and dock cranes beside the Gateway undercut it.
- **Performance: 6/10.** Holds 60+ fps on an integrated GPU with zero console errors, but only at 960×540; triangles peak at 1.45 M of a 1.5 M budget, first boot is 14 s against 8 s, and `w-play` p95 is 23 ms.
- **Bugs: 5/10.** No crashes, but 4 of 15 scripted mission playthroughs fail, plus camera, HUD and reflection defects.

**Mean: 5.1/10**

## 2. Top 10 defects, worst first

1. **Mission 1 can soft-lock at the first step.** The "Get in the kaali-peeli" ring is occupied by a traffic auto and a white sedan, no taxi is visible, and the player sits on stage 0 for 181 s (`driven-m1-seed2026/en-route-2.png`, `end.png`). Fixed: the mission taxi is always present and reachable, traffic is kept out of the marker, and all 15 driven runs pass.
2. **The finale fails on a one-star arrest.** In 2 of 3 seeds the player is "Nabbed" at one star mid-mission, once while wedged against a bus (`driven-m5/en-route-2.png`, `driven-m5/end.png`, `driven-m5-seed2026`). Fixed: no stand-still arrest during a mission firefight or while the car is pinned; finale passes on all seeds.
3. **Characters are far below the bar.** Painted-on faces, a jagged beard edge, moiré banding on skin, and straight-locked arms holding a black box (`people-lineup/faces-close.png`, `people-lineup/hand.png`, `people-aim/pistol-side.png`). Fixed: clean at 1 m, with modelled features, fingers on a recognisable gun, no shading moiré.
4. **Vehicles are faceted low-poly shells.** Flat-shaded panels, disc wheels, no dashboard or interior detail (`closeups-cars/taxi-front.png`, `closeups-fast/sports-side.png`, `closeups-odd/scooter-side.png`). Fixed: smooth bodywork, modelled lights, grille and interior; a close-up reads as a specific car.
5. **Filler city is a carpet of identical boxes at random angles with no streets.** The coastline is also ruler-straight rectangles (`c3-oval-top/c3-oval-top.png`, `view-map-overview/overview.png`). Fixed: blocks aligned to roads with lanes and courtyards, and a natural shoreline.
6. **Traffic is too thin for Mumbai.** The Vehicles column never exceeds 27 in any street scene; Marine Drive at noon shows a handful of cars over six lanes, and one stopped skewed mid-junction (`c3-marine-lanes/c3-marine-lanes.png`, `lm-wankhede-day/wankhede.png`). Fixed: dense queues at signals, three to four times the vehicles near the player.
7. **The train ride shows nothing.** The ride camera sits above the roof facing a black trench wall, the coach has no roof from inside, and the rail corridor is bare asphalt (`train-ride/north-edge.png`, `people-train/over.png`, `train-ride/inside.png`, `w-rail/w-rail.png`). Fixed: interior or window camera with the city passing, roofed coach, ballast and fencing.
8. **Combat and chase cameras obstruct the view.** The aim camera fills a third of the screen with an unlit black player; the chase camera at a roadblock is buried in the bonnet (`combat-shots-visual/firing.png`, `people-aim/rifle-behind.png`, `wanted-chase/chase.png`). Fixed: over-shoulder offset with a clear reticle, lit player, camera collision that never puts the car across half the frame.
9. **Water and wet-road effects break.** The boat wake is three straight white stripes like road paint; dusk water shows a tiled cellular pattern; rain reflections are stair-stepped blocks; the Flora Fountain blows out to white at night (`boat-gateway/wake.png`, `view-gateway/gateway-dusk.png`, `play-drive-rain/sedan-in-rain.png`, `hud-driving/hud-driving.png`). Fixed: fading foam V-wake, no visible water tiling, smooth reflections, fountain detail retained.
10. **Placeholder-grade props and street dressing.** Noisy blob trees, stump planters in medians, grey cubes as shop stock, the same shelf texture as every shopfront along a street, a lone tower in a bare plaza, and huge unmarked junction aprons (`r-morning/morning.png`, `r-wall/wall.png`, `wasted/hospital.png`, `soak-noon-ballard/noon-ballard.png`, `chase-cams/chase-bus.png`). Fixed: varied shopfronts, real foliage, marked junctions.

## 3. Smaller bugs and suspected capture artefacts

Real, smaller:
- "Nabbed" text overprints the district label, and no constable is in frame (`people-bust-camera/bust.png`).
- Three stacked banners crowd the top-left while driving (`hud-driving/hud-driving.png`).
- The player loses 26 health standing idle for 60 s on Marine Drive (INDEX, `soak-marine-drive`): traffic hits a stationary player.
- A motorbike mission rider wears no helmet; autorickshaws do not run in real South Bombay (the brief asks for them).
- Pedestrians line up against a wall (`soak-noon-ballard/noon-ballard.png`): possible pile-up.
- Hard-edged dark rectangle on the maidan grass (`w-highcourt/w-highcourt.png`): possible shadow artefact, unconfirmed.
- Full map has few labels, and icons cover "Nariman Point" and "Apollo Bunder" (`menus/full-map.png`).

Capture artefacts, not game defects:
- Flat beige void in `crash-and-burn`, `on-foot` and `handling-*` is a test arena.
- A stall roof or pillar fills the frame in `lm-gateway-plaza-day`, `view-malabar-backdrop`, `c2-dn-road` and `gateway/harbour.png` (camera placement).
- `wanted-5/stars-5.png` shows no wanted level; it was taken after respawn.
- `r-tracers/tracers.png` shows no tracers (stepped timing).
- Gun-shaped objects on the pavement in `people-lineup` look like test props.
- `responsive/hud-640x360.png` shows a "Job done" card over a live objective (scripted state).

## 4. Landmark roll-call

| Landmark | Verdict | Judged from |
|---|---|---|
| Marine Drive curve / Queen's Necklace | Silhouette | `view-marine-drive-necklace/necklace.png` |
| Tetrapods and promenade | Silhouette | `lm-nariman-day/nariman.png` |
| Art Deco frontage | Silhouette, but repeated modules | `lm-wankhede-day/wankhede.png` |
| Nariman Point | Label only (generic towers) | `lm-nariman-near-day/nariman-near.png` |
| Girgaon Chowpatty | Label only | `c2-chowpatty/c2-chowpatty.png` |
| Malabar Hill backdrop | Silhouette | `lm-malabar-chowpatty-night/malabar-chowpatty.png` |
| Churchgate station | Label only (sign and mural carry it) | `lm-churchgate-day/churchgate.png` |
| Oval Maidan | Silhouette, with its Gothic edge | `view-rajabai/rajabai-golden.png` |
| Cross and Azad maidans | Label only | `view-map-overview/overview.png` |
| High Court | Label only (red pyramid roof is wrong) | `lm-highcourt-day/highcourt.png` |
| University hall and Rajabai tower | Silhouette; tower squat, modern tower behind it | `lm-university-day/university.png` |
| Flora Fountain | Silhouette | `lm-flora-day/flora.png` |
| Horniman Circle / Town Hall | Silhouette; open sea behind is wrong | `lm-horniman-day/horniman.png` |
| DN Road arcades | Label only | `c2-dn-road/c2-dn-road.png` |
| Kala Ghoda | Silhouette (horse statue) | `lm-kalaghoda-day/kalaghoda.png` |
| Ballard Estate | Label only | `lm-ballard-day/ballard.png` |
| CST | Silhouette | `lm-cst-day/cst.png` |
| BMC building | Silhouette | `lm-bmc-day/bmc.png` |
| Crawford Market | Silhouette | `lm-crawford-day/crawford.png` |
| Colaba Causeway | Label only | `c2-causeway-day/c2-causeway-day.png` |
| Gateway of India | Silhouette; central dome barely reads | `lm-gateway-day/gateway.png` |
| Taj seafront | Silhouette | `lm-taj-day/taj.png` |

## 5. What I could not judge

- Audio, radio and sirens (numeric checks only).
- Input latency and real steering or camera feel; stills and traces only.
- Animation quality in motion, punching, and cover (no cover shots exist).
- Frame rate at 1080p or above; everything is 960×540.
- LOD pop-in and streaming hitches.
- Traffic and pedestrian AI beyond pass/fail lines.
- Mission pacing and story quality, save/load, and the day/night and weather transitions in motion.

---

*Orchestrator's notes (not the critic's): autorickshaws stay because the brief asks for them.
The capture artefacts the critic lists (tracers shot off-timing, `wanted-5` taken after the
respawn, cameras behind a stall roof, no cover or punching shots) are harness faults to fix
in round 4 so the next critic can judge those features.*

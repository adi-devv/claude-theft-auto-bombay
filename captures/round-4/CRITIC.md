# Round 4 — independent critic's report (verbatim)

Critic: one fresh Fable 5.2 subagent given only this packet folder and the game's pitch. It
was told nothing about how the game was built and was not shown earlier scores.

---

# Round-4 capture packet: critic's report

Basis: 156 screenshots viewed across every prefix (day, night, rain, HUD-on), plus INDEX, NOTES, per-scenario telemetry and trace files. No audio and no input feel; flagged where it matters.

## Scores (out of 10)

- **Graphics: 4.** Night showcase shots (`view-cst`, `view-taj`) pass at a glance as a mid-tier stylised indie game, not a commercial open-world title. Up close it has mannequin people, flat unreflective cars, cloned filler blocks and cartoon effects.
- **Driving feel: 4.** Classes are differentiated on paper (auto 63 km/h, taxi 87, sports 197; bus 0–60 in 17 s) and there is roll, crumple damage and rollover. But every car grips at 0.7–0.96 g with no breakaway, and the handbrake barely rotates the car. I cannot feel it.
- **On-foot feel: 4.** Speeds and response are sane (walk 5, jog 11, sprint 20.2 km/h; sprint reached in 1.3 s, stopped in 0.85 s). Sprint is slow for the genre, walkers are stiff with arms held out, and gunplay feedback is thin.
- **City life: 5.** There are vendors, sea-wall sitters, cricket matches, trains, boats, pigeons, signal-obeying traffic and a clockwise roundabout. It is undermined by conga-line pedestrians, force-cleared jams, a 70-vehicle cap and civilians who drive through firefights.
- **Authenticity of South Bombay: 6.** Real road names, Devanagari signage, kaali-peelis, red double-deckers, tetrapods, the Churchgate mural and left-hand traffic are right, and about half the landmarks read. Everything between landmarks is clean, wide, empty generic stock with none of the city's clutter or crush.
- **Performance: 6.** 62.5–125 fps on an integrated GPU with zero console errors, but only proven at 960×540. Rain drops render scale to 0.9 with p95 22.7 ms; load is 8.5 s median and 16 s on first boot; two scenes exceed the triangle budget.
- **Bugs: 6.** No crashes, 297 of 300 gates pass, and all 15 driven missions complete. Real defects remain in camera, police, pedestrians and traffic.

## Top 10 defects, worst first

1. **Characters are mannequins.** Painted eyes, flat-shaded skin and clothes, mitten hands, several barefoot, walkers with arms held away from the body (`people-lineup/faces-close.png`, `people-closeup-night/one-metre.png`, `people-crowd/crowd-long-lens.png`, `closeups-odd/bike-side.png`). Fixed: normal-mapped faces, cloth materials, posed fingers, varied gaits with arm swing.
2. **Flat materials and lighting.** Car paint and glass reflect nothing, there is no ambient occlusion or contact shadow, stone is one tiled texture, trees are chunky cards with pixelated edges (`closeups-cars/taxi-front.png`, `garage-day/front.png`, `lm-regal-day/regal.png`, `lm-churchgate-day/churchgate.png`). Fixed: PBR with environment reflections, AO, and foliage that survives a close camera.
3. **Copy-paste filler city.** Grids of identical box blocks, five or six cloned Marine Drive buildings in a row, cloned Malabar towers, squared-off map edges (`c3-oval-top.png`, `lm-wankhede-day/wankhede.png`, `c4-colaba-shore.png`, `c4-overview.png`). Fixed: a varied modular kit, no adjacent duplicates, street clutter (hoardings, wires, AC units, grime, parked two-wheelers).
4. **Chase camera ignores occluders.** In `wanted-chase/chase.png` a stall canopy fills about 40% of the frame and the player's car is invisible during a 4-star chase. Telemetry shows the camera arm still at 6.21 m. Fixed: camera collision, or fading props between camera and car.
5. **Police are toothless and the world ignores violence.** `rams: 0` in every scenario with police, including `wanted-chase` (gate FAIL), `wanted-5` and all driven missions. A 1-star escape takes 18 s. In `wanted-3/stars-3.png` scooters and a van cruise between a firing officer and the player. Fixed: ramming, boxing and PIT pursuit; traffic that stops, flees or is abandoned under gunfire.
6. **The story is about 25 minutes and trivially easy.** Driven missions take 102–439 s each. M1 is a 2.4 km delivery at no more than 44 km/h. The finale takes 13–16 shots and 4 kills, costs 3–18 health, and never exceeds 2 stars. Fixed: multi-stage missions with real opposition and failure pressure.
7. **Handling is on rails.** At 40 km/h every car holds a 13–20 m radius with at most 7° of roll, and the sedan's drift angle is 3.2°. A full-lock handbrake from 60 km/h yields only 74° of yaw in 1.5 s (sedan) and 84° (sports). `sports` and `sports2` are numerically the same car (197.2 vs 197.9 km/h, 0–100 in 4.19 s both). Fixed: a tyre model with breakaway, a 180° handbrake turn in about 1.5 s, distinct character per model.
8. **Pedestrian distribution is broken.** About 25 evenly spaced walkers in single file on one pavement (`wanted-5/stars-5.png`), an interpenetrating clump at a bus shelter (`c2-causeway-shop.png`), and eight pedestrians logged at one coordinate (`soak-cst` telemetry `bad`, 289.7, −407.8). Fixed: personal-space avoidance, staggered spawns, groups.
9. **Traffic deadlocks.** `soak-regal` fails (vehicle stationary over 8 s); `driven-m5-seed2026` shows `maxStuckEver` 50 s with 9 jams cleared by force; 14 force-clears across the packet. Soak mean speeds are 18–21 km/h with 68–74% moving. Fixed: junction deadlock resolution with zero force-clears in a 10-minute soak.
10. **Effects are toy-grade.** The explosion is an orange popcorn blob with a grey puff (`r-explosion/boom-mid.png`, `r-explosion-night/night-early.png`). The muzzle flash is a star sprite larger than the player's head (`combat-shots-visual/firing.png`). Rain is thick white streaks and lightning a polyline (`w-storm.png`). Fixed: flipbook or volumetric fire with cast light, debris and scorch; subtler rain.

## Smaller bugs

- Wanted level flips 0→1 about ten times in 7 s during the finale firefight (`driven-m5*` notes).
- The crash sound fired 74–76 times in each `driven-m1` run, where the player logged 0 bumps and 2 vehicle collisions. Suspected misfire; I cannot hear it.
- `small-hours` fails: 23 vehicles at 3 am against a limit of 20, and shopfronts are fully lit at 3:10 am.
- Budgets missed: triangles (`soak-regal` 1.63 M, `arrest-mission` 1.52 M) and load (8.1–16.5 s against 8 s).
- Many 125 fps rows have p95 of 16 ms, so at least 5% of frames miss a refresh at 120 Hz.
- Mission end markers sit on the kerb beside a tree; vehicles finish straddling it (`driven-m2/en-route-2.png`, `driven-m5/en-route-2.png`).
- At 640×360 the speedometer is tucked against the minimap (`responsive/hud-640x360.png`).
- The train coach reads as open-sided from inside (`train-ride/inside.png`).
- A red chevron floats over the road in `play-drive-taxi-night/taxi-after-lane-change.png`; it looks like a world-space hit indicator and reads as a glitch.
- Rifle at 12 m: the first shot missed and it took 10 rounds to kill; recoil is about 1°.
- Eight BiquadFilter clamp warnings in `audio-offline`.
- The Gateway's central dome is oversized.

## Suspected capture artefacts

- Handling, on-foot and crash shots float in a grey void; that is the test pad.
- `wanted-5/stars-5.png` shows 0 stars because it was taken after death and hospital respawn.
- Driven runs use a frozen clock (always 8:00 pm) and reduced traffic (0.3–0.6) and pedestrians (0.4), so streets look emptier than default.
- The scripted driver clips the same corner at (368, −208) in all three M3 seeds and wedges on a railing for about 40 s in `driven-m4-seed7`; this is likely the script.
- Frame times in stepped scenarios; the player standing mid-road in `lm-causeway-day` and `lm-dnroad-day`; the doubled job ticket in the responsive shots.

## Landmark roll-call (recognisable from silhouette alone?)

- **Marine Drive / Queen's Necklace:** yes; the lamp arc at night reads immediately.
- **Tetrapod sea wall and promenade:** yes.
- **Art Deco frontage:** partly; curved balconies and fins are right, but it is clones.
- **Nariman Point:** partly; a generic tower cluster with one logo slab.
- **Girgaon Chowpatty:** partly; beach, stalls and Ferris wheel, otherwise generic.
- **Churchgate:** partly; an office slab, identified only by sign and mural.
- **Oval Maidan:** yes, with cricket and the Gothic row behind.
- **Cross and Azad maidans:** no; green rectangles seen only from the air.
- **High Court:** partly; a Gothic mass with a central tower, too dark and generic.
- **University and Rajabai tower:** yes; the best silhouette in the game.
- **Flora Fountain:** yes.
- **Horniman Circle / Town Hall:** yes; colonnade, steps and ringed garden.
- **DN Road arcades:** partly; the arcades are there, the façades repeat.
- **Kala Ghoda:** partly; a horse on a plinth among generic blocks.
- **Ballard Estate:** no; a uniform grey stone canyon.
- **CST:** yes; dome plus gabled wings, simplified.
- **BMC building:** partly; the domed tower is right, the body is boxy.
- **Crawford Market:** partly; clock tower and striped gables.
- **Colaba Causeway:** no; a generic arcaded street carried by signage and stalls.
- **Gateway of India:** yes, despite the dome.
- **Taj seafront:** yes; red domes with the tower behind.
- **Malabar Hill:** partly; a lit headland of cloned towers.

## Could not judge

- Audio: mix, radio content, the suspected crash-sound misfire.
- Input latency, controller support, and how steering and aiming actually feel.
- Animation blending and camera smoothing in motion.
- Performance above 960×540 or on other hardware.
- Long-session stability; heap stayed at or below 316 MB in short runs.
- Mission difficulty and fun with a human driver.
- Boat handling figures, save/load across a real reload, and high-star evasion over time.

---

## Orchestrator's note (not part of the critic's report)

Scores beside round 3: graphics 4 → 4, driving 5 → 4, on-foot 4 → 4, city life 6 → 5,
authenticity 6 → 6, performance 6 → 6, bugs 5 → 6. Mean 5.1 → 5.0. Two scores fell and one
rose. Each round's critic is a fresh reviewer who has not seen earlier scores, so a one-point
move is within the noise between reviewers; it is recorded as it was given. The defects
behind the two lower scores are real and measured (grip with no breakaway, a weak handbrake,
no police rams, single-file pedestrians, force-cleared jams) and lead round 5.

# Round 1 — independent critic's report

Written by a fresh critic (Fable 5.2) that saw only this capture packet and the quality bar.
Paths are relative to `captures/round-1/`. Recorded verbatim apart from formatting.

## 1. Scores (against shipped AAA)

| Axis | Score | Why |
|---|---|---|
| Graphics | 3/10 | Dusk sky, bloom and fog work; everything else is faceted low-poly with placeholder materials and effects. |
| Driving feel | 4/10 | Per-vehicle numbers are plausible, but cornering is steady-state on rails with no weight transfer. |
| On-foot feel | 3/10 | Run/sprint hit a constant 14.0/24.1 km/h within 0.4 s; mannequin player; respawn camera broken. |
| City life | 4/10 | Vendors, cricket, boats, trains and signals exist; traffic is thin, slow and sticks; police are harmless. |
| Authenticity | 5/10 | CST, Taj, Rajabai, Eros and street names land; geography and filler blocks do not. |
| Performance | 6/10 | Vsync-locked 72/144 fps, p95 ≤ 14–21 ms, but only at 960×540; 40–90 ms hitches; load over budget. |
| Bugs | 5/10 | No console errors; about ten visible defects. |

## 2. Top 10 defects, worst first

1. **Characters are faceted mannequins.** Mitten hands, blank faces, sitters with arms held
   straight out (`view-marine-drive-street/promenade-dusk.png`,
   `play-walk-promenade/stopped-by-sea-wall.png`). Fixed: smooth-shaded skinned figures with
   faces and hands that hold up 3 m from camera.
2. **Façades and shopfronts are placeholders.** Shops are flat panels of coloured bars, dots
   and "bookshelves" (`shop-purchase/shop-front.png`,
   `mission-m3_tail-pass/m3_tail-passed.png`). Stone is one noisy tiling block
   (`peds-flee/panic.png`). Filler buildings are identical window-grid boxes
   (`w-rail/w-rail.png`, `garage-day/front.png`). Fixed: PBR sets with normal/roughness,
   modelled shop windows, no visible repeat at 5 m.
3. **Reflections are a raw stipple.** Dot-pattern holes and hard cut-offs on water and wet
   road (`view-gateway/gateway-dusk.png`, `view-kala-ghoda/kala-ghoda-rain.png`,
   `play-drive-rain/sedan-in-rain.png`). Fixed: resolved, blurred reflections with a fallback.
4. **Night lighting does not light.**
   - Player is a black cut-out (`menus/route-on-minimap.png`,
     `combat-shots-visual/firing.png`, `shop-purchase/shop-front.png`).
   - The glowing Gateway casts nothing on its plaza.
   - Headlights are grey fog cones or halo blobs (`chase-cams/chase-auto.png`,
     `view-kala-ghoda/kala-ghoda-rain.png`).
   - Fixed: shadowed headlight spots that light the road, landmark floodlights, ambient fill.
5. **Effects are programmer art.** Explosion is a dark translucent disc with flat orange
   blobs (`crash-and-burn/explosion.png`, `wreck.png`). Blood is red squares
   (`wanted-3/stars-3.png`). Debris is black squares. Bail-out dust shows its rectangular
   quad (`bail-out/roll.png`). Fixed: lit soft-particle fire and smoke, no visible quad edges.
6. **Respawn camera is jammed in a wall.** After the hospital respawn the camera arm is
   0.54 m (normal 3.7) and the player stands on surface "block"; 60% of the frame is black
   (`wasted/hospital.png`). The police-station respawn reads arm 0.4, also "block". Fixed:
   respawn on a footpath facing a recognisable frontage at full arm.
7. **Railway and docks are bare.** Flat untextured ground, no ballast, platforms or station
   roof, slab train roofs; the sea shows a tile grid to the horizon (`w-rail/w-rail.png`,
   `trains/churchgate.png`, `w-docks/w-docks.png`).
8. **Geography breaks recognition.**
   - Malabar Hill is a detached slab-island in open sea (`view-map-overview/overview.png`,
     `view-malabar-backdrop/malabar.png`).
   - Wankhede fronts Marine Drive directly (`play-default-start/default-start.png`).
   - The maidans are brown dirt (`cricket/oval.png`).
   - Regal circle is an empty brick disc (`soak-regal/regal.png`).
   - Fort and Crawford are ringed by generic high-rises.
9. **Traffic and police are weak.**
   - 15–23 physical vehicles; moving share 45% on Marine Drive and 64% at Regal.
   - Vehicles stuck up to 16–25 s; six jams force-resolved in 60 s on Marine Drive; 127
     honks a minute at Regal.
   - `soak-marine-drive/marine-drive.png` shows one motorcycle on the carriageway.
   - Standing still for 31 s at five stars costs 9 HP; zero rams in the four-star chase.
   - Fixed: over 80% moving, nothing stuck beyond 8 s, lethal escalation.
10. **Handling is on rails.**
    - Taxi at 40 km/h: yaw settles in 0.4 s at 32–36°/s, roll pinned at 4.8°, pitch ≤ 0.5°.
    - 60–0 braking is 12–19 m for every class (bus 17.4 m, scooter 18.7 m).
    - The SUV beats the sedan on 0–100 (7.96 vs 8.66 s) and on turn radius (18.3 vs 20.4 m).
    - The auto rolls to 81° within 1.1 s of full lock at 40 km/h.

**Smaller real bugs**

- Street-name chip goes stale after teleport or respawn ("Ballard Pier Road" at Churchgate in
  `mission-m1_delivery-pass/m1_delivery-passed.png`; also `wasted`, `fare`, `race` telemetry).
- Mission marker is a giant yellow slab over the player's head
  (`mission-m2_chase-pass/m2_chase-passed.png`).
- Toasts overlap (`fare/fare-paid.png`).
- Controls page is clipped (`menus/pause-controls.png`).
- Driver's foot pokes through the car floor (`crash-and-burn/crumpled.png`).
- A pedestrian walks inside a wall in most soaks.
- Shader programs 41–48 against a budget of 40; first boot took 19.2 s on the idle
  re-measure (budget 8 s).

**Capture artefacts, not defects**

- The bright `play-storm-causeway` frame is a lightning flash; the re-measure is dark.
- Handling-pad shots have no world or shadows.
- `gateway/harbour.png` has the harness camera against a wall.
- `chase-cams/chase-taxi.png` and `enter-exit/before.png` show an undressed street (305k vs
  483k triangles a moment later): first-frame pop-in, real only if a player sees it at spawn.

## 3. Landmark roll-call

| Landmark | Verdict |
|---|---|
| Queen's Necklace curve and lamps | silhouette |
| Tetrapods and promenade | silhouette |
| Art Deco frontage | label only (generic fins and curved corners) |
| Wankhede | label only, misplaced |
| Chowpatty | label only |
| Malabar Hill | not recognisable (island of towers) |
| Nariman Point | not recognisable (grey boxes) |
| Eros | silhouette |
| Churchgate station | not recognisable |
| Oval Maidan | label only |
| High Court | silhouette |
| Rajabai Tower | silhouette |
| University | label only |
| Flora Fountain | label only (generic white tiered fountain) |
| Town Hall | silhouette; Horniman garden label only |
| D. N. Road arcades | not recognisable |
| Kala Ghoda | not recognisable (no statue in view) |
| Ballard Estate | label only |
| CST | silhouette |
| BMC | silhouette |
| Crawford Market | silhouette, marginal |
| Colaba Causeway | label only (no stall clutter) |
| Gateway | silhouette (noisy brick, weak central dome) |
| Taj | silhouette |
| Regal circle | not recognisable |

## 4. Could not judge

- Sound, radio and horns (muted).
- Performance at 1080p or above.
- Camera motion and input latency (stills only).
- Cover system and mouse aim.
- Cornering above 45 km/h, traffic collisions, kerbs and suspension.
- Mission play quality (autopilot only).
- Save persistence across a real reload.
- Daylight before 17:00 (the clock floors there) and dawn.
- Long-session stability.

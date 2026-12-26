# Round 2 — independent critic's report

Written by a fresh critic (Fable 5.2) that saw only this capture packet and the quality bar.
Paths are relative to `captures/round-2/`. About 240 of ~265 screenshots viewed (all of
views, integ, landmarks, render, people). Recorded verbatim apart from formatting.

## 1. Scores (against shipped AAA)

| Axis | Score | Why |
|---|---|---|
| Graphics | 3 | PS2-to-early-PS3 people, cars and trains; only wet-night and dusk promenade shots hold up. |
| Driving feel | 4 | Per-type numbers distinct and plausible (sports 0–100 4.2 s, taxi 60–0 18.8 m), but auto rolls to 81°, bus tops out at 58 km/h, scripted drives crash in traffic. |
| On-foot feel | 3 | Speeds plausible (1.3 / 2.6 / 5 m/s); stills show stiff poses, mitten hands, NPC overlap, lost cameras. |
| City life | 3 | 27-vehicle cap; noon landmarks near empty; four traffic soaks fail. |
| Authenticity | 5 | Signage, bilingual names, kaali-peeli, vada pav, tetrapods are right; density, plazas, markings are wrong. |
| Performance | 5 | 60+ fps on an integrated GPU, but only at 960×540; rain drops it to ~63 fps (p95 23 ms); budgets missed. |
| Bugs | 4 | Zero console errors, but six failed gates and visible clipping/camera faults. |

## 2. Top 10 defects, worst first

1. **Empty city.** Noon CST, Flora, Churchgate show 0–3 vehicles (`lm-cst-day`,
   `lm-flora-day`, `c2-marine/c2-marine.png`); Chowpatty beach has no people
   (`c2-chowpatty/c2-chowpatty.png`). Fixed: ≥ 12 moving vehicles and ≥ 30 pedestrians in any
   daytime landmark frame.
2. **Landmarks on bare slabs.** `soak-noon-ballard/noon-ballard.png`, `lm-churchgate-day`,
   `view-bmc`, `c2-docks/c2-docks.png`, `c2-churchgate-rail`. Fixed: no un-propped paving
   wider than ~15 m.
3. **Giant polygonal asphalt cracks**, lane-width cells, at every junction:
   `c2-regal/c2-regal.png`, `c2-marine`, `r-drive-night/drive-night.png`. Fixed: crack detail
   at centimetre scale, unreadable beyond 10 m.
4. **Character quality.** Painted faces, mitten hands, pixelated hair, jacket reading as bare
   skin: `people-lineup/faces-a.png`, `people-lineup/hand.png`,
   `combat-feel/player-hit.png`. Fixed: over-shoulder close-up shows fingers, hairline, cloth
   distinct from skin.
5. **Traffic AI.** `soak-cst`: 11 pedestrians run over, under 80% moving; vehicles stuck
   11.3 / 10.1 / 13.3 s at Marine Drive, Causeway, Regal. Fixed: zero run-overs, max stuck
   under 8 s.
6. **Story missions fail when actually driven.** `driven-m1/end.png` (rear-ends taxi, "Job
   blown", health 62.7); `driven-m3` (runs over pedestrian, busted). Fixed: both gates pass.
7. **Camera loses the player.** `driven-m3/end.png` (inside car roof, constable's back fills
   frame); `driven-yacht/end.png` (behind three NPCs). Fixed: player unobstructed in every
   end, bust and respawn frame.
8. **NPC overlapping the player in the game's first frame**: `boot-default/boot.png`,
   `play-default-start/default-start.png`; again
   `people-respawn-camera/respawn-hospital.png`. Fixed: no pedestrian within 1.5 m of any
   spawn.
9. **Vehicles under-modelled.** Train is a flat purple box with a black rectangle
   (`c2-cst-rail/c2-cst-rail.png`); police jeep a white box
   (`play-police-siren/siren-a.png`); noisy paint, painted seams
   (`people-driver/driver-side.png`). Fixed: modelled doors, windows, lights, arches.
10. **Placeholder effects.** Screen-wide glowing tracers (`wanted-3/stars-3.png`); fountain
    jets as solid white bars (`hud-driving/hud-driving-2.png`); blown-out explosion
    (`combat-weapons/after-explosion.png`); popcorn wake (`boat-gateway/yacht-bow.png`);
    tiling sea and grass (`view-map-overview/overview.png`, `c2-oval`). Fixed: thin short
    tracers, particle water, wake trail, no visible repeat.

## 3. Smaller real bugs

- Auto rolls 81.4° (`handling-auto`); bus cannot reach 60 km/h.
- Performance: 46 shader programs (budget 40); triangles over 1.5 M in 11 scenarios (max
  1.96 M, `view-map-overview`); INDEX p95 spikes `lm-university-day` 81.5 ms,
  `lm-flora-day` 72.2 ms.
- Kala Ghoda statue has a lamp pole in front and is unlit at night; palm tree grows through
  the fountain in `c2-regal`.
- Lighting seam across CST plaza (`soak-cst/cst.png`).
- Lightning flash renders flat daylight (`play-storm-causeway/storm-on-foot.png`).
- Taxi straddles the median after lane change (`play-drive-taxi-night`, health 94.6).
- Floating yellow bar (`pull-out/pulled-out.png`); vehicles parked on Eros plaza
  (`lm-eros-day`).
- US-style double-yellow centre lines; Causeway too wide and clear; Marine Drive appears
  three lanes a side (`c2-wankhede`), not four.
- Headlight glare whites out the taxi cabin (`r-drive-night`).

**Capture artefacts, not defects:** grey test pad in handling/crash/fleet scenarios;
`gateway/harbour.png` camera inside the arch; `view-malabar-backdrop` blocked by a stall;
`c2-causeway-day` behind a helmet; lineup figures inside benches; capsule combat targets;
"Bare Hands" HUD while debug-firing; brake traces' `fromKmh: 0`; 560 draw-call first frame;
125 fps / 16 ms vsync rows; mid-carriageway spawns; `garage-day` 9.6 s load (median 5.4 s).

## 4. Landmark roll-call

- **Silhouette:** Marine Drive curve; Rajabai Tower and University; High Court; CST; Town
  Hall and Horniman Circle; Taj Mahal Palace; Soona Mahal; Wankhede (roof, floodlights);
  Malabar Hill as backdrop; BMC (but isolated on a slab); Crawford Market clock tower; Eros
  (stepped tower).
- **Only with label or context:** Gateway of India (wings too wide, dome too big); Flora
  Fountain; Regal; Churchgate station; Kala Ghoda (day only, invisible at night); Ballard
  Estate; Nariman Point; Chowpatty; Colaba Causeway; D. N. Road arcades.
- **Not recognisable:** Wellington Fountain (generic domed pavilion); docks (identical sheds,
  toy cranes).

## 5. Could not judge

Sound, music, radio, sirens. Input latency, camera motion, animation blending (no video).
Performance above 960×540 or on other hardware. Save/load persistence. Mission pacing with a
human player. Controller support. Low/medium quality differences beyond one still each.

---

## Orchestrator's note on defect 1 (added after the report, not the critic's words)

Partly a capture glitch, partly real. The landmark and world scenarios take their screenshot
on the first frame after load, before traffic and pedestrians have spawned in (the `views`
suite waits 1.5 s first and is populated). A player sees the same empty city for the first
seconds, so it is also a real defect. Chowpatty with no people and the 27-vehicle cap are
real. Round 3 prewarms the population at load, makes it follow the viewer's camera, and
re-captures after a warm-up.

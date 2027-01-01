# Capture index — captures/round-8/c3

- Captured: 2026-12-31T23:31:33.273Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 70, failed gates: 6
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| mission-m1_delivery-pass | play | 260 | 678510 | stepped | – | 0.774 | 8 | 6 | 0 | pass |
| mission-m2_chase-pass | play | 278 | 745101 | stepped | – | 1.748 | 8 | 1 | 0 | pass |
| mission-m3_tail-pass | play | 301 | 1192731 | stepped | – | 0.445 | 7 | 2 | 0 | pass |
| mission-m4_heist-pass | play | 0 | 0 | stepped | – | – | – | – | 1 | FAIL |
| mission-m5_finale-pass | play | 327 | 586966 | stepped | – | 0.672 | 8 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 287 | 873933 | stepped | – | 0.218 | 8 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 293 | 715817 | stepped | – | 0.431 | 7 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 272 | 762394 | stepped | – | 0.498 | 9 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 301 | 721421 | stepped | – | 1.882 | 9 | 3 | 0 | pass |
| mission-m5_finale-fail | play | 229 | 705088 | stepped | – | 1.142 | 7 | 0 | 0 | pass |
| combat-weapons | play | 223 | 602132 | stepped | – | 0.901 | 11 | 2 | 0 | pass |
| combat-shots-visual | play | 217 | 533966 | stepped | – | 1.118 | 7 | 0 | 0 | pass |
| pickups | play | 215 | 544529 | stepped | – | 0.87 | 7 | 0 | 0 | pass |
| shop-purchase | play | 205 | 629532 | stepped | – | 1.172 | 8 | 0 | 0 | pass |
| fare | play | 241 | 622505 | stepped | – | 0.915 | 8 | 1 | 0 | pass |
| race | play | 286 | 984439 | stepped | – | 0.992 | 8 | 0 | 0 | pass |
| races-routes | play | 299 | 637613 | stepped | – | 0.564 | 10 | 0 | 0 | pass |
| wasted | play | 252 | 693243 | stepped | – | 0.339 | 7 | 0 | 0 | pass |
| busted | play | 172 | 541374 | stepped | – | 0.492 | 7 | 0 | 0 | pass |
| save-load | play | 270 | 482096 | stepped | – | 3.514 | 7 | 0 | 0 | pass |
| hud-driving | play | 259 | 1059322 | 31.3 | 63.5 | 7.047 | 49 | 150 | 0 | pass |
| hud-foot | play | 247 | 887017 | 31.6 | 64 | 6.553 | 70 | 204 | 0 | pass |
| menus | play | 163 | 657463 | 64.1 | 31.9 | 5.587 | 28 | 174 | 0 | pass |
| title | play | 257 | 756393 | 25 | 95.4 | 5.994 | 70 | 180 | 0 | pass |
| hud-hidden | play | 143 | 471817 | stepped | – | 6.187 | 34 | 176 | 0 | pass |
| audio-offline | play | 123 | 334401 | stepped | – | 1.177 | 7 | 0 | 0 | pass |
| driven-m1 | play | 383 | 991049 | stepped | – | 8.507 | 65 | 129 | 0 | pass |
| driven-m1-seed7 | play | 363 | 1091602 | stepped | – | 7.86 | 68 | 171 | 0 | FAIL |
| driven-m1-seed2026 | play | 387 | 958975 | stepped | – | 7.881 | 70 | 139 | 0 | pass |
| driven-m2 | play | 378 | 971276 | stepped | – | 7.767 | 52 | 144 | 0 | pass |
| driven-m2-seed7 | play | 400 | 1078562 | stepped | – | 6.808 | 70 | 135 | 0 | pass |
| driven-m2-seed2026 | play | 415 | 1189475 | stepped | – | 6.126 | 47 | 126 | 0 | pass |
| driven-m3 | play | 369 | 1305058 | stepped | – | 6.333 | 70 | 81 | 0 | pass |
| driven-m3-seed7 | play | 381 | 1449712 | stepped | – | 5.631 | 69 | 77 | 0 | pass |
| driven-m3-seed2026 | play | 373 | 1210079 | stepped | – | 6.875 | 60 | 198 | 0 | FAIL |
| driven-m4 | play | 237 | 1009729 | stepped | – | – | – | – | 0 | FAIL |
| driven-m4-seed7 | play | 374 | 1074022 | stepped | – | 4.011 | 24 | 118 | 0 | pass |
| driven-m4-seed2026 | play | 365 | 1129267 | stepped | – | 4.667 | 33 | 155 | 0 | FAIL |
| driven-m5 | play | 386 | 1282346 | stepped | – | 6.746 | 62 | 154 | 0 | pass |
| driven-m5-seed7 | play | 385 | 959888 | stepped | – | 6.408 | 66 | 127 | 0 | pass |
| driven-m5-seed2026 | play | 388 | 1181232 | stepped | – | 6.471 | 62 | 119 | 0 | pass |
| driven-yacht | play | 285 | 838366 | stepped | – | 4.306 | 28 | 63 | 0 | pass |
| train-service | play | 216 | 848983 | stepped | – | 0.985 | 7 | 0 | 0 | pass |
| sit-prompt | play | 95 | 238273 | stepped | – | 1.065 | 7 | 0 | 0 | pass |
| thunder-position | play | 131 | 346083 | stepped | – | 1.852 | 7 | 0 | 0 | pass |
| responsive | play | 319 | 914269 | 62.9 | 24 | 3.256 | 29 | 62 | 0 | pass |
| train-ride | play | 302 | 1016882 | stepped | – | 0.246 | 7 | 0 | 0 | pass |
| respawn-all | play | 298 | 594117 | stepped | – | 0.327 | 7 | 0 | 0 | pass |
| vada-pav | play | 257 | 685150 | stepped | – | 9.289 | 7 | 0 | 0 | pass |
| combat-feel | play | 198 | 548994 | stepped | – | 0.471 | 7 | 0 | 0 | pass |
| combat-rifle | play | 205 | 570278 | stepped | – | 1.692 | 7 | 3 | 0 | pass |
| marker-near | play | 263 | 735383 | stepped | – | 0.572 | 7 | 0 | 0 | pass |
| combat-cover | play | 250 | 708805 | stepped | – | 0.778 | 8 | 3 | 0 | pass |
| combat-punch | play | 246 | 690639 | stepped | – | 1.018 | 8 | 3 | 0 | pass |
| play-stars-5 | play | 309 | 897083 | stepped | – | 4.04 | 17 | 81 | 0 | pass |
| out-cold-explosion | play | 239 | 725100 | stepped | – | 0.526 | 7 | 0 | 0 | pass |
| shop-stock | play | 189 | 607279 | stepped | – | 2.051 | 7 | 0 | 0 | pass |
| mission-cleanup | play | 301 | 781677 | stepped | – | 4.292 | 28 | 42 | 0 | pass |
| mission-taxi-guard | play | 269 | 682829 | stepped | – | 0.723 | 9 | 0 | 0 | pass |
| mission-m6_maproom-pass | play | 322 | 648644 | stepped | – | 0.404 | 8 | 1 | 0 | pass |
| mission-m7_ice-pass | play | 306 | 591322 | stepped | – | 0.486 | 8 | 8 | 0 | pass |
| driven-m6 | play | 384 | 1071882 | stepped | – | 7.933 | 70 | 134 | 0 | pass |
| driven-m7 | play | 390 | 1098859 | stepped | – | 6.687 | 70 | 144 | 0 | FAIL |
| side-dabba | play | 306 | 679370 | stepped | – | 1.195 | 8 | 0 | 0 | pass |
| side-sights | play | 302 | 873984 | stepped | – | 1.745 | 8 | 0 | 0 | pass |
| side-launch | play | 273 | 838237 | stepped | – | 0.831 | 7 | 0 | 0 | pass |
| radio-stations | play | 133 | 358596 | stepped | – | 0.939 | 7 | 0 | 0 | pass |
| radio-picker | play | 270 | 949592 | 61 | 32.4 | 3.096 | 29 | 158 | 0 | pass |
| indoor-ui | play | 278 | 788938 | stepped | – | 0.432 | 7 | 0 | 0 | pass |
| hud-names | play | 217 | 454088 | stepped | – | 0.421 | 8 | 0 | 0 | pass |

## Scenarios

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 145 draw calls · 512578 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 202 draw calls · 678510 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 144 draw calls · 512290 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 268 draw calls · 745101 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 144 draw calls · 512290 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 180 draw calls · 1192731 triangles · clock 20.00 · haze

Player at end: mode foot, (-437.22, -707.42), 0 km/h, health 100, wanted 0, on plaza.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

- console error: `THREE.WebGLProgram: Shader Error 0 - VALIDATE_STATUS false

Material Name: 
Material Type: ShaderMaterial

Program Info Log: 

`
- console warn: `WebGL: INVALID_OPERATION: useProgram: program not valid`
- console warn: `[.WebGL-0x2d5400cb0000] GL_OUT_OF_MEMORY: Error: 0x00000505, in ..\..\third_party\angle\src\libANGLE\renderer\d3d\d3d11\ResourceManager11.cpp, rx::ResourceManager11::allocate:492. Internal D3D11 error: HRESULT: 0x8007000`
- console warn: `[.WebGL-0x2d5400cb0000] GL_CONTEXT_LOST_KHR: glUniform1i: Context has been lost.`
- console warn: `[.WebGL-0x2d5400cb0000] GL_CONTEXT_LOST_KHR: glDebugMessageCallbackKHR: Context has been lost.`
- console warn: `[.WebGL-0x2d5400cb0000] GL_CONTEXT_LOST_KHR: glActiveTexture: Context has been lost.`
- console warn: `WebGL: CONTEXT_LOST_WEBGL: loseContext: context lost`

- **GATE FAILED**: harness: Waiting failed: 90000ms exceeded
- **GATE FAILED**: 1 console error(s): THREE.WebGLProgram: Shader Error 0 - VALIDATE_STATUS false

Material Name: 
Material Type: ShaderMaterial

Program Info Log: 



### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 145 draw calls · 513534 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 228 draw calls · 586966 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 218 draw calls · 873933 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 213 draw calls · 715817 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 217 draw calls · 762394 triangles · clock 20.00 · haze

Player at end: mode driving, (179.69, -531.27), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 201 draw calls · 721421 triangles · clock 20.00 · haze

Player at end: mode foot, (59.6, 213.41), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 229 draw calls · 705088 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 186 draw calls · 602132 triangles · clock 19.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 2, on grass.

- ok: pistol, shotgun and rifle all hit and hurt a person 12 m away
- ok: rates of fire differ: rifle > pistol > shotgun
- ok: an empty clip reloads by itself
- ok: punches land
- ok: an explosion damages vehicles nearby

### combat-shots-visual

Muzzle flash, tracers, aiming HUD and a hostile person, seen from beside the player.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20.5&pos=-178,120,90&mute=1&nosave=1`

![firing](combat-shots-visual/firing.png)

*firing* · 153 draw calls · 533966 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 149 draw calls · 496916 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 90, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 119 draw calls · 450837 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 150 draw calls · 629532 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.92, 549.32), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 157 draw calls · 622505 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 127 draw calls · 271296 triangles · clock 20.00 · haze

Player at end: mode driving, (-596.82, 368.24), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 143 draw calls · 563509 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 168 draw calls · 612157 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 286 draw calls · 984439 triangles · clock 21.50 · haze

Player at end: mode driving, (27.61, 130.31), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: three rivals, and they are racing
- ok: winning pays the prize

### races-routes

All three race routes: rivals complete a good part of each without help.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=regal&time=21&mute=1&nosave=1`

Player at end: mode foot, (36.87, 486.28), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: on every route at least two rivals reach the finish

### wasted

Health to zero: the screen, the fade, the hospital, the bill.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=churchgate&time=21&mute=1&nosave=1`

![wasted](wasted/wasted.png)

*wasted* · 159 draw calls · 492722 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 252 draw calls · 693243 triangles · clock 21.00 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 172 draw calls · 541374 triangles · clock 21.00 · haze

Player at end: mode foot, (64.47, 690.9), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: released at a police station, disarmed, fined ₹2,000, wanted level cleared

### save-load

Save and load round trip through an in-memory storage shim (nosave stays on).

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=gateway&time=22&mute=1&nosave=1`

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: cash, armour, weapons, stats, missions, position and time all come back
- ok: nosave=1 wrote nothing to localStorage

### hud-driving

HUD while driving with an objective, wanted level, armour and a weapon.

URL: `/?seed=1947&freeze=1&pos=flora&time=20.6&weather=clear&traffic=0.6&mute=1&nosave=1`

![hud-driving](hud-driving/hud-driving.png)

*hud-driving* · 235 draw calls · 919889 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 215 draw calls · 916814 triangles · clock 20.60 · clear

Player at end: mode driving, (-0.72, -9.66), 6.7 km/h, health 72, wanted 1, on Mahatma Gandhi Road.

- ok: PLAY systems together cost under 1 ms per step

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 190 draw calls · 854467 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 143 draw calls · 657463 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 128 draw calls · 582283 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 128 draw calls · 582283 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 143 draw calls · 656439 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 144 draw calls · 647002 triangles · clock 21.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: Esc pauses
- ok: P resumes
- ok: M opens the map
- ok: a click sets a waypoint and the GPS draws a route
- ok: M closes the map

### title

The title screen (skipped automatically in the harness; opened here by hand).

URL: `/?seed=1947&freeze=1&pos=marine-drive&time=19.4&mute=1&nosave=1`

![title](title/title.png)

*title* · 189 draw calls · 743795 triangles · clock 19.40 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: Enter starts the night

### hud-hidden

hud=0 hides everything.

URL: `/?seed=1947&freeze=1&hud=0&manual=1&pos=gateway&mute=1&nosave=1`

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the HUD is hidden

### audio-offline

mute=1 creates no AudioContext; the synthesis itself is rendered offline and measured.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no AudioContext exists with mute=1
- ok: every sound, engine and station renders non-silent finite audio
- ok: the stations differ in brightness
- ok: shotgun and explosion sources are tamed
- ok: shotgun and explosion sources are tamed
- ok: shotgun and explosion sources are tamed
- ok: nothing clips after the master chain, even four explosions at once
- ok: shotgun and explosion sources are tamed

### driven-m1

Hot Tiffin driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1/en-route-0.png)

*en-route-0* · 259 draw calls · 957989 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 256 draw calls · 991049 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 233 draw calls · 871184 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.53, -75.91), 7.2 km/h, health 83.6133884600958, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 237 draw calls · 927616 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 233 draw calls · 1061920 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 232 draw calls · 1091602 triangles · clock 20.00 · haze

Player at end: mode foot, (129.73, -265.78), 0.5 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- FAILED: m1 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m1 is passed by driving, with no teleports

### driven-m1-seed2026

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed2026/en-route-0.png)

*en-route-0* · 215 draw calls · 847134 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed2026/en-route-2.png)

*en-route-2* · 201 draw calls · 913994 triangles · clock 20.00 · haze

![end](driven-m1-seed2026/end.png)

*end* · 230 draw calls · 958975 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.49, -81.84), 5.4 km/h, health 80.78080000000003, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m2

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2/en-route-0.png)

*en-route-0* · 268 draw calls · 953715 triangles · clock 20.00 · haze

![en-route-2](driven-m2/en-route-2.png)

*en-route-2* · 215 draw calls · 958751 triangles · clock 20.00 · haze

![end](driven-m2/end.png)

*end* · 225 draw calls · 971276 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.85, -85.61), 6.9 km/h, health 65.1652, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed7

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed7/en-route-0.png)

*en-route-0* · 254 draw calls · 856406 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed7/en-route-2.png)

*en-route-2* · 244 draw calls · 1078562 triangles · clock 20.00 · haze

![end](driven-m2-seed7/end.png)

*end* · 236 draw calls · 952775 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.07, -79.32), 5.3 km/h, health 42.293519308483795, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed2026

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed2026/en-route-0.png)

*en-route-0* · 262 draw calls · 969602 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed2026/en-route-2.png)

*en-route-2* · 294 draw calls · 1189475 triangles · clock 20.00 · haze

![end](driven-m2-seed2026/end.png)

*end* · 247 draw calls · 931655 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.89, -85.58), 4 km/h, health 38.895698057040846, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 253 draw calls · 949468 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 212 draw calls · 790455 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 252 draw calls · 1305058 triangles · clock 20.00 · haze

Player at end: mode foot, (-426.05, -686.69), 0 km/h, health 63.96400000000012, wanted 0, on plaza.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed7

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed7/en-route-0.png)

*en-route-0* · 245 draw calls · 912564 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed7/en-route-2.png)

*en-route-2* · 193 draw calls · 754748 triangles · clock 20.00 · haze

![end](driven-m3-seed7/end.png)

*end* · 257 draw calls · 1449712 triangles · clock 20.00 · haze

Player at end: mode foot, (-438.48, -709.3), 0 km/h, health 48.52000000000011, wanted 0, on plaza.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 281 draw calls · 1105756 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 254 draw calls · 1044825 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 206 draw calls · 1210079 triangles · clock 20.00 · haze

Player at end: mode foot, (-304.4, -182.46), 6.1 km/h, health 53.66800000000011, wanted 0, on plaza.

- FAILED: m3 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m3 is passed by driving, with no teleports

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 201 draw calls · 788181 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 237 draw calls · 1009729 triangles · clock 20.00 · haze

- **GATE FAILED**: harness: Runtime.callFunctionOn timed out. Increase the 'protocolTimeout' setting in launch/connect calls for a higher timeout if needed.

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 203 draw calls · 854839 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 262 draw calls · 1074022 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 180 draw calls · 621752 triangles · clock 20.00 · haze

Player at end: mode driving, (155.9, 698.67), 8.3 km/h, health 74.53124559958465, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 180 draw calls · 717761 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 289 draw calls · 1129267 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 209 draw calls · 899414 triangles · clock 20.00 · haze

Player at end: mode dead, (170.76, 192.19), 0 km/h, health 0, wanted 5, on Shahid Bhagat Singh Road.

- FAILED: m4 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m4 is passed by driving, with no teleports

### driven-m5

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5/en-route-0.png)

*en-route-0* · 318 draw calls · 1282346 triangles · clock 20.00 · haze

![en-route-2](driven-m5/en-route-2.png)

*en-route-2* · 171 draw calls · 610250 triangles · clock 20.00 · haze

![end](driven-m5/end.png)

*end* · 211 draw calls · 799699 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.79, -76.89), 3.1 km/h, health 84.9502479935771, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed7

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed7/en-route-0.png)

*en-route-0* · 201 draw calls · 959888 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed7/en-route-2.png)

*en-route-2* · 242 draw calls · 882639 triangles · clock 20.00 · haze

![end](driven-m5-seed7/end.png)

*end* · 293 draw calls · 926175 triangles · clock 20.00 · haze

Player at end: mode driving, (-311.26, -76.98), 3.2 km/h, health 85.73098166253945, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed2026

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed2026/en-route-0.png)

*en-route-0* · 283 draw calls · 1181232 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed2026/en-route-2.png)

*en-route-2* · 203 draw calls · 637904 triangles · clock 20.00 · haze

![end](driven-m5-seed2026/end.png)

*end* · 220 draw calls · 842122 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.67, -76.97), 4 km/h, health 90.03130620824973, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.3&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 126 draw calls · 446940 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 285 draw calls · 838366 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 285 draw calls · 838366 triangles · clock 20.00 · haze

Player at end: mode foot, (447.67, -245.1), 0 km/h, health 100, wanted 2, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

### train-service

The passenger's side of the trains: ticket, prompt wording, arrival toast. Uses the real trains when present, else a stand-in that follows the contract in 13.1.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](train-service/platform.png)

*platform* · 216 draw calls · 848983 triangles · clock 11.00 · clear

![arrived](train-service/arrived.png)

*arrived* · 173 draw calls · 796061 triangles · clock 11.00 · clear

Player at end: mode foot, (-300, -168), 0 km/h, health 100, wanted 0, on rail.

- ok: prompts name the line and the station
- ok: one ticket, ten rupees, charged once
- ok: arrival toasts at both ends

### sit-prompt

PEOPLE's prompt (sit, board) is drawn by the HUD, and a mission prompt still wins over it.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=18.5&weather=clear&pos=promenade&mute=1&nosave=1`

![sit-prompt](sit-prompt/sit-prompt.png)

*sit-prompt* · 95 draw calls · 238273 triangles · clock 18.50 · clear

Player at end: mode foot, (-498.72, -260.27), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the HUD shows E Sit

### thunder-position

A lightning event places its thunder: the pan follows the bolt's bearing and the listener's view.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=22&weather=storm&pos=promenade&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the roll sits where the bolt struck, at the distance its delay implies

### responsive

HUD, job ticket, map and pause menu at 1920x1080, 1280x720, 1024x768, 640x360 and a tall window.

URL: `/?seed=1947&freeze=1&traffic=0.3&peds=0.3&time=20&pos=flora&mute=1&nosave=1`

![hud-1920x1080](responsive/hud-1920x1080.png)

*hud-1920x1080* · 227 draw calls · 860387 triangles · clock 20.00 · haze

![hud-1280x720](responsive/hud-1280x720.png)

*hud-1280x720* · 225 draw calls · 854999 triangles · clock 20.00 · haze

![hud-1024x768](responsive/hud-1024x768.png)

*hud-1024x768* · 230 draw calls · 816949 triangles · clock 20.00 · haze

![hud-640x360](responsive/hud-640x360.png)

*hud-640x360* · 249 draw calls · 914269 triangles · clock 20.00 · haze

![hud-600x900](responsive/hud-600x900.png)

*hud-600x900* · 203 draw calls · 728201 triangles · clock 20.00 · haze

![pause-600x900](responsive/pause-600x900.png)

*pause-600x900* · 203 draw calls · 728199 triangles · clock 20.00 · haze

![pause-640x360](responsive/pause-640x360.png)

*pause-640x360* · 244 draw calls · 891771 triangles · clock 20.00 · haze

![map-640x360](responsive/map-640x360.png)

*map-640x360* · 220 draw calls · 844561 triangles · clock 20.00 · haze

![map-1280x720](responsive/map-1280x720.png)

*map-1280x720* — station icons · 244 draw calls · 891503 triangles · clock 20.00 · haze

![ticket-640x360](responsive/ticket-640x360.png)

*ticket-640x360* · 221 draw calls · 871413 triangles · clock 20.00 · haze

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing off screen and nothing on top of anything else at any size

### train-ride

A real ride with key presses only: stand at an open doorway at Churchgate, press E, go out and back, press E.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![doorway](train-ride/doorway.png)

*doorway* · 134 draw calls · 502093 triangles · clock 11.00 · clear

![riding](train-ride/riding.png)

*riding* · 265 draw calls · 966573 triangles · clock 11.00 · clear

![arrival](train-ride/arrival.png)

*arrival* · 193 draw calls · 1016882 triangles · clock 11.00 · clear

![got-off](train-ride/got-off.png)

*got-off* · 203 draw calls · 851334 triangles · clock 11.00 · clear

Player at end: mode foot, (-304.7, -189.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: aboard, the HUD names the train or its station, not a city district or road
- ok: E boards, the prompt names the fare, ten rupees are charged once
- ok: the arrival is announced and E gets off at the platform

### respawn-all

Every hospital and police station: respawn on a footpath, camera at full arm, street chip fresh.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![last-station](respawn-all/last-station.png)

*last-station* · 155 draw calls · 594117 triangles · clock 13.00 · haze

Player at end: mode foot, (160.76, -692.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all eight respawns stand on an open footpath
- ok: the camera has room behind the player
- ok: the street chip names the street the player is on

### vada-pav

Every vada pav stall sells: E, 20 rupees, +25 health.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&mute=1&nosave=1`

![stall](vada-pav/stall.png)

*stall* · 192 draw calls · 685150 triangles · clock 11.00 · clear

![map-icons](vada-pav/map-icons.png)

*map-icons* · 192 draw calls · 685130 triangles · clock 11.00 · clear

Player at end: mode foot, (-488.89, -40.39), 0 km/h, health 75.00000000000027, wanted 0, on Marine Drive.

- ok: at least eight stalls sell a vada pav for 20 rupees and +25 health

### combat-feel

Player hit feedback, recoil and the death sequence.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![player-hit](combat-feel/player-hit.png)

*player-hit* · 153 draw calls · 548994 triangles · clock 12.00 · clear

![death-1](combat-feel/death-1.png)

*death-1* · 157 draw calls · 529448 triangles · clock 12.00 · clear

![death-2](combat-feel/death-2.png)

*death-2* · 128 draw calls · 474176 triangles · clock 12.00 · clear

Player at end: mode dead, (-178, 120), 0 km/h, health 0, wanted 0, on grass.

- ok: recoil climbs and settles back

### combat-rifle

Aimed rifle fire at a hostile 12 m away: first round, hits to kill, recoil in degrees, stagger, hit marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![hit-marker](combat-rifle/hit-marker.png)

*hit-marker* · 159 draw calls · 570278 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 1, on grass.

- ok: the first aimed round lands at 12 m
- ok: the rifle kills in four hits or fewer
- ok: the sight climbs 2 to 5 degrees and comes back

### marker-near

Standing in, and 25 m from, the story marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&weather=clear&mute=1&nosave=1`

![in-ring](marker-near/in-ring.png)

*in-ring* · 158 draw calls · 541960 triangles · clock 20.00 · clear

![from-26m](marker-near/from-26m.png)

*from-26m* · 263 draw calls · 735383 triangles · clock 20.00 · clear

Player at end: mode foot, (-338.28, -78.95), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### combat-cover

Cover: crouch behind a parked car with Q, get shot at, lean out to aim, fire back.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![in-cover](combat-cover/in-cover.png)

*in-cover* · 156 draw calls · 622385 triangles · clock 16.00 · clear

![under-fire](combat-cover/under-fire.png)

*under-fire* · 158 draw calls · 673975 triangles · clock 16.00 · clear

![return-fire](combat-cover/return-fire.png)

*return-fire* · 160 draw calls · 708805 triangles · clock 16.00 · clear

Player at end: mode foot, (111.05, -261.66), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: Q takes cover behind the car

### combat-punch

Bare hands: the wind-up, the blow landing, the man going down.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![wind-up](combat-punch/wind-up.png)

*wind-up* · 170 draw calls · 671556 triangles · clock 16.00 · clear

![contact](combat-punch/contact.png)

*contact* · 153 draw calls · 687133 triangles · clock 16.00 · clear

![down](combat-punch/down.png)

*down* · 158 draw calls · 690639 triangles · clock 16.00 · clear

Player at end: mode foot, (118.79, -269.82), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the punch lands

### play-stars-5

Five beacons on the HUD while the player is still on his feet.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.5&peds=0.4&time=21&weather=clear&pos=churchgate&mute=1&nosave=1`

![stars-5](play-stars-5/stars-5.png)

*stars-5* · 240 draw calls · 897083 triangles · clock 21.00 · clear

Player at end: mode driving, (-268, -72), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: five stars and still at large

### out-cold-explosion

Killed by an explosion: the Out cold screen is dark and readable from the first frame.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=churchgate&mute=1&nosave=1`

![blast](out-cold-explosion/blast.png)

*blast* · 239 draw calls · 725100 triangles · clock 12.00 · clear

![out-cold](out-cold-explosion/out-cold.png)

*out-cold* · 185 draw calls · 654993 triangles · clock 12.00 · clear

Player at end: mode dead, (-268, -72), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

### shop-stock

Counter goods of the three kinds of kiosk, close up.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![food](shop-stock/food.png)

*food* · 157 draw calls · 446832 triangles · clock 11.00 · clear

![arms](shop-stock/arms.png)

*arms* · 189 draw calls · 607279 triangles · clock 11.00 · clear

![garage](shop-stock/garage.png)

*garage* · 124 draw calls · 376644 triangles · clock 11.00 · clear

Player at end: mode foot, (-86.9, 549.44), 2 km/h, health 100, wanted 0, on Wodehouse Road.

### mission-cleanup

Keep-clear zones and the arrest rule are handed back when a job is failed, abandoned or passed.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.3&peds=0.2&time=20&pos=churchgate&mute=1&nosave=1`

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: zones released and arrest rule reset at every mission end

### mission-taxi-guard

Mission 1 taxi: put back when it vanishes or is shoved away; F takes it rather than a nearer car.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=churchgate&mute=1&nosave=1`

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the taxi comes back when it vanishes and when it is shoved away
- ok: F takes the mission taxi

### mission-m6_maproom-pass

Story mission The Man from the Map Room from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m6_maproom-start](mission-m6_maproom-pass/m6_maproom-start.png)

*m6_maproom-start* · 145 draw calls · 512578 triangles · clock 20.00 · haze

![m6_maproom-passed](mission-m6_maproom-pass/m6_maproom-passed.png)

*m6_maproom-passed* · 201 draw calls · 648644 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m6_maproom reaches PASSED
- ok: the fee is paid

### mission-m7_ice-pass

Story mission Eleven Blocks of Ice from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m7_ice-start](mission-m7_ice-pass/m7_ice-start.png)

*m7_ice-start* · 144 draw calls · 512290 triangles · clock 20.00 · haze

![m7_ice-passed](mission-m7_ice-pass/m7_ice-passed.png)

*m7_ice-passed* · 169 draw calls · 591322 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.97, -84.61), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m7_ice reaches PASSED
- ok: the fee is paid

### driven-m6

m6_maproom driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m6/en-route-0.png)

*en-route-0* · 247 draw calls · 905248 triangles · clock 20.00 · haze

![en-route-2](driven-m6/en-route-2.png)

*en-route-2* · 268 draw calls · 1071882 triangles · clock 20.00 · haze

![end](driven-m6/end.png)

*end* · 234 draw calls · 993170 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.96, -81.81), 4.5 km/h, health 94.92085078338499, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports

### driven-m7

m7_ice driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=gateway&mute=1&nosave=1`

![en-route-0](driven-m7/en-route-0.png)

*en-route-0* · 278 draw calls · 1098859 triangles · clock 20.00 · haze

![en-route-2](driven-m7/en-route-2.png)

*en-route-2* · 281 draw calls · 1032299 triangles · clock 20.00 · haze

![end](driven-m7/end.png)

*end* · 261 draw calls · 910886 triangles · clock 20.00 · haze

Player at end: mode driving, (-177.18, -48.41), 20.9 km/h, health 50.76679660713968, wanted 0, on Veer Nariman Road.

- FAILED: the job is passed by driving, with no teleports

- **GATE FAILED**: assert failed: the job is passed by driving, with no teleports

### side-dabba

Side job Dabba Dash: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![offer](side-dabba/offer.png)

*offer* · 169 draw calls · 483347 triangles · clock 20.00 · haze

![under-way](side-dabba/under-way.png)

*under-way* · 203 draw calls · 668286 triangles · clock 20.00 · haze

![paid](side-dabba/paid.png)

*paid* · 229 draw calls · 679370 triangles · clock 20.00 · haze

Player at end: mode driving, (-319.75, 313.44), 0 km/h, health 100, wanted 0, on Madame Cama Road.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### side-sights

Side job The Scenic Fare: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![offer](side-sights/offer.png)

*offer* · 209 draw calls · 718289 triangles · clock 20.00 · haze

![under-way](side-sights/under-way.png)

*under-way* · 244 draw calls · 873984 triangles · clock 20.00 · haze

![paid](side-sights/paid.png)

*paid* · 222 draw calls · 629383 triangles · clock 20.00 · haze

Player at end: mode driving, (-468.33, -434.45), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### side-launch

Side job The Last Launch: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![offer](side-launch/offer.png)

*offer* · 273 draw calls · 838237 triangles · clock 20.00 · haze

![under-way](side-launch/under-way.png)

*under-way* · 161 draw calls · 537044 triangles · clock 20.00 · haze

![paid](side-launch/paid.png)

*paid* · 102 draw calls · 335643 triangles · clock 20.00 · haze

Player at end: mode driving, (228.15, 504.7), 0 km/h, health 100, wanted 0, on water.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### radio-stations

Ten stations rendered offline and measured: every pair differs in tone, rhythm or attack.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least eight stations, all sounding, none clipping hard
- ok: no two stations measure alike
- ok: eight or more genres

### radio-picker

The dial at the wheel (comma, full stop, N, 0) and the Radio page of the pause menu.

URL: `/?seed=1947&freeze=1&pos=flora&time=20&traffic=0.3&mute=1&nosave=1`

![dial](radio-picker/dial.png)

*dial* · 216 draw calls · 890571 triangles · clock 20.00 · haze

![picker](radio-picker/picker.png)

*picker* · 215 draw calls · 884881 triangles · clock 20.00 · haze

![radio-page](radio-picker/radio-page.png)

*radio-page* · 242 draw calls · 949592 triangles · clock 20.00 · haze

![people](radio-picker/people.png)

*people* · 215 draw calls · 887461 triangles · clock 20.00 · haze

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: . tunes up
- ok: , tunes down
- ok: N lists every station
- ok: 0 is off
- ok: a click on the page tunes in
- ok: the People page lists the cast
- ok: the HUD names the station

### indoor-ui

A pretend room set by the scenario: its name, a plaque, the counter, a hushed street, and back outside.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![plaque](indoor-ui/plaque.png)

*plaque* · 143 draw calls · 513776 triangles · clock 20.00 · haze

![counter](indoor-ui/counter.png)

*counter* · 201 draw calls · 788938 triangles · clock 20.00 · haze

Player at end: mode foot, (-25, 1), 0 km/h, health 46.999999999999886, wanted 0, on Veer Nariman Road.

- ok: the room is named, the road is not, the plaque reads
- ok: the counter opens the food menu under the room’s name
- ok: food is sold, and outside the district is back

### hud-names

One name at a time: no road plate under a district of the same name, a small pay slip at the wheel, a title card when somebody first speaks.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![marine-drive](hud-names/marine-drive.png)

*marine-drive* · 133 draw calls · 358596 triangles · clock 20.00 · haze

![slip](hud-names/slip.png)

*slip* · 145 draw calls · 454088 triangles · clock 20.00 · haze

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the road plate does not repeat the district
- ok: the slip covers under 9% of the screen and Savitri is introduced


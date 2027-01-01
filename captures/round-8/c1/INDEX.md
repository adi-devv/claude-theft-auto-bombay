# Capture index — captures/round-8/c1

- Captured: 2026-12-31T23:49:00.796Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 33, failed gates: 1
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| full-m8-s1 | mansion8 | 341 | 877813 | stepped | – | 4.246 | 36 | 174 | 0 | pass |
| full-m8-s7 | mansion8 | 358 | 1029008 | stepped | – | 3.723 | 31 | 189 | 0 | pass |
| full-m9-s1 | mansion8 | 293 | 915626 | stepped | – | 2.503 | 22 | 31 | 0 | pass |
| full-m9-s7 | mansion8 | 289 | 871977 | stepped | – | 2.521 | 27 | 33 | 0 | pass |
| full-m10-s1 | mansion8 | 272 | 867834 | stepped | – | 12.158 | 16 | 103 | 0 | pass |
| full-m10-s7 | mansion8 | 260 | 763256 | stepped | – | 2.245 | 15 | 113 | 0 | pass |
| alt-m8-uniform | mansion8 | 334 | 908787 | stepped | – | 4.042 | 39 | 167 | 0 | pass |
| alt-m9-gate | mansion8 | 293 | 824800 | stepped | – | 2.773 | 21 | 36 | 0 | pass |
| alt-m9-servants | mansion8 | 289 | 720284 | stepped | – | 2.256 | 23 | 33 | 0 | pass |
| alt-m10-car | mansion8 | 263 | 153412 | stepped | – | 0.56 | 7 | 12 | 0 | FAIL |
| alt-m10-talk | mansion8 | 293 | 734994 | stepped | – | 3.946 | 28 | 144 | 0 | pass |
| retry-m8 | mansion8 | 349 | 825555 | stepped | – | 3.75 | 28 | 207 | 0 | pass |
| retry-m9 | mansion8 | 293 | 847429 | stepped | – | 1.94 | 22 | 36 | 0 | pass |
| retry-m10 | mansion8 | 263 | 620935 | stepped | – | 8.407 | 16 | 97 | 0 | pass |
| cuts-m8 | mansion8 | 289 | 831751 | stepped | – | 2.234 | 8 | 219 | 0 | pass |
| cuts-m9 | mansion8 | 187 | 526356 | stepped | – | 0.525 | 7 | 16 | 0 | pass |
| cuts-m10 | mansion8 | 273 | 819225 | stepped | – | 1.539 | 7 | 121 | 0 | pass |
| mapui8-foot-day | mapui8 | 178 | 724427 | stepped | – | 2.572 | 28 | 73 | 0 | pass |
| mapui8-drive-day | mapui8 | 224 | 682972 | stepped | – | 2.976 | 22 | 55 | 0 | pass |
| mapui8-foot-night | mapui8 | 182 | 701751 | stepped | – | 2.553 | 26 | 56 | 0 | pass |
| mapui8-drive-night | mapui8 | 253 | 660149 | stepped | – | 2.127 | 22 | 38 | 0 | pass |
| mapui8-mission | mapui8 | 285 | 931060 | stepped | – | 2.962 | 26 | 61 | 0 | pass |
| mapui8-idle | mapui8 | 257 | 813331 | stepped | – | 2.962 | 26 | 73 | 0 | pass |
| mapui8-full | mapui8 | 170 | 647821 | stepped | – | 3.52 | 21 | 67 | 0 | pass |
| mapui8-sizes | mapui8 | 242 | 831125 | stepped | – | 3.121 | 28 | 56 | 0 | pass |
| mapui8-cost | mapui8 | 271 | 797354 | stepped | – | 2.87 | 21 | 63 | 0 | pass |
| story-m1_delivery | missions8 | 260 | 679530 | stepped | – | 1.226 | 8 | 6 | 0 | pass |
| story-m2_chase | missions8 | 278 | 748755 | stepped | – | 2.106 | 8 | 1 | 0 | pass |
| story-m3_tail | missions8 | 301 | 1192731 | stepped | – | 0.458 | 7 | 2 | 0 | pass |
| story-m4_heist | missions8 | 312 | 611205 | stepped | – | 1.803 | 8 | 4 | 0 | pass |
| story-m5_finale | missions8 | 327 | 586970 | stepped | – | 1.281 | 8 | 0 | 0 | pass |
| story-m6_maproom | missions8 | 322 | 988407 | stepped | – | 0.537 | 8 | 1 | 0 | pass |
| story-m7_ice | missions8 | 306 | 732337 | stepped | – | 0.604 | 8 | 8 | 0 | pass |

## Scenarios

### full-m8-s1

m8_wedding driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![baraat](full-m8-s1/baraat.png)

*baraat* · 144 draw calls · 524399 triangles · clock 19.40 · haze

![gate](full-m8-s1/gate.png)

*gate* · 115 draw calls · 470506 triangles · clock 19.40 · haze

![lawn](full-m8-s1/lawn.png)

*lawn* · 237 draw calls · 816824 triangles · clock 19.40 · haze

![overhear](full-m8-s1/overhear.png)

*overhear* · 211 draw calls · 877813 triangles · clock 19.40 · haze

![pickpocket](full-m8-s1/pickpocket.png)

*pickpocket* · 134 draw calls · 514079 triangles · clock 19.40 · haze

![truck](full-m8-s1/truck.png)

*truck* · 207 draw calls · 810842 triangles · clock 19.40 · haze

![end](full-m8-s1/end.png)

*end* · 214 draw calls · 776766 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.13, -931.08), 3 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: procession, talk, sneak, overhear, timing, pursuit
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m8-s7

m8_wedding driven start to finish.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![baraat](full-m8-s7/baraat.png)

*baraat* · 161 draw calls · 578541 triangles · clock 19.40 · haze

![gate](full-m8-s7/gate.png)

*gate* · 139 draw calls · 580037 triangles · clock 19.40 · haze

![lawn](full-m8-s7/lawn.png)

*lawn* · 243 draw calls · 847434 triangles · clock 19.40 · haze

![overhear](full-m8-s7/overhear.png)

*overhear* · 200 draw calls · 799472 triangles · clock 19.40 · haze

![pickpocket](full-m8-s7/pickpocket.png)

*pickpocket* · 145 draw calls · 609463 triangles · clock 19.40 · haze

![truck](full-m8-s7/truck.png)

*truck* · 282 draw calls · 1029008 triangles · clock 19.40 · haze

![end](full-m8-s7/end.png)

*end* · 225 draw calls · 780937 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.25, -931.12), 3.2 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: procession, talk, sneak, overhear, timing, pursuit
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m9-s1

m9_colonel driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![terrace](full-m9-s1/terrace.png)

*terrace* · 122 draw calls · 489951 triangles · clock 16.20 · haze

![gossip](full-m9-s1/gossip.png)

*gossip* · 254 draw calls · 915626 triangles · clock 16.20 · haze

![haggle](full-m9-s1/haggle.png)

*haggle* · 126 draw calls · 588425 triangles · clock 16.20 · haze

![dog](full-m9-s1/dog.png)

*dog* · 116 draw calls · 389441 triangles · clock 1.20 · haze

![rounds](full-m9-s1/rounds.png)

*rounds* · 89 draw calls · 334804 triangles · clock 1.20 · haze

![hall](full-m9-s1/hall.png)

*hall* · 16 draw calls · 42706 triangles · clock 1.20 · haze

![doors](full-m9-s1/doors.png)

*doors* · 16 draw calls · 42706 triangles · clock 1.20 · haze

![safe](full-m9-s1/safe.png)

*safe* · 16 draw calls · 42414 triangles · clock 1.20 · haze

![timelock](full-m9-s1/timelock.png)

*timelock* · 16 draw calls · 42414 triangles · clock 1.20 · haze

![end](full-m9-s1/end.png)

*end* · 261 draw calls · 822517 triangles · clock 1.20 · haze

Player at end: mode foot, (-1027.68, -972.21), 18.8 km/h, health 100, wanted 0, on Ridge Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: talk, snap, overhear, search, dog, prowl, hold, creep, timing, crank, combo
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m9-s7

m9_colonel driven start to finish.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![terrace](full-m9-s7/terrace.png)

*terrace* · 121 draw calls · 482497 triangles · clock 16.20 · haze

![gossip](full-m9-s7/gossip.png)

*gossip* · 247 draw calls · 871977 triangles · clock 16.20 · haze

![haggle](full-m9-s7/haggle.png)

*haggle* · 138 draw calls · 613851 triangles · clock 16.20 · haze

![dog](full-m9-s7/dog.png)

*dog* · 114 draw calls · 382719 triangles · clock 1.20 · haze

![rounds](full-m9-s7/rounds.png)

*rounds* · 89 draw calls · 344590 triangles · clock 1.20 · haze

![hall](full-m9-s7/hall.png)

*hall* · 16 draw calls · 42706 triangles · clock 1.20 · haze

![doors](full-m9-s7/doors.png)

*doors* · 16 draw calls · 42706 triangles · clock 1.20 · haze

![safe](full-m9-s7/safe.png)

*safe* · 16 draw calls · 42414 triangles · clock 1.20 · haze

![timelock](full-m9-s7/timelock.png)

*timelock* · 16 draw calls · 42414 triangles · clock 1.20 · haze

![end](full-m9-s7/end.png)

*end* · 137 draw calls · 533000 triangles · clock 1.20 · haze

Player at end: mode foot, (-1025.66, -973.22), 17.8 km/h, health 100, wanted 0, on Ridge Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: talk, snap, overhear, search, dog, prowl, hold, creep, timing, crank, combo
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m10-s1

m10_aasmaan driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![gate](full-m10-s1/gate.png)

*gate* · 116 draw calls · 440163 triangles · clock 3.60 · haze

![valet](full-m10-s1/valet.png)

*valet* · 144 draw calls · 509237 triangles · clock 3.60 · haze

![forecourt](full-m10-s1/forecourt.png)

*forecourt* · 211 draw calls · 703885 triangles · clock 3.60 · haze

![lift](full-m10-s1/lift.png)

*lift* · 16 draw calls · 44482 triangles · clock 3.60 · haze

![cameras](full-m10-s1/cameras.png)

*cameras* · 16 draw calls · 44482 triangles · clock 3.60 · haze

![ira](full-m10-s1/ira.png)

*ira* · 18 draw calls · 59532 triangles · clock 3.60 · haze

![tapes](full-m10-s1/tapes.png)

*tapes* · 18 draw calls · 84904 triangles · clock 3.60 · haze

![alarm](full-m10-s1/alarm.png)

*alarm* · 16 draw calls · 44484 triangles · clock 3.60 · haze

![stair](full-m10-s1/stair.png)

*stair* · 18 draw calls · 56268 triangles · clock 3.60 · haze

![glide](full-m10-s1/glide.png)

*glide* · 207 draw calls · 867834 triangles · clock 6.35 · haze

![end](full-m10-s1/end.png)

*end* · 169 draw calls · 608903 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.76, -869.97), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the mission is passed by key presses
- ok: stage kinds visited: fragile, talk, combo, sneak, crank, cameras, search, timing, climb, glide
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m10-s7

m10_aasmaan driven start to finish.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![gate](full-m10-s7/gate.png)

*gate* · 116 draw calls · 448005 triangles · clock 3.60 · haze

![valet](full-m10-s7/valet.png)

*valet* · 175 draw calls · 593488 triangles · clock 3.60 · haze

![forecourt](full-m10-s7/forecourt.png)

*forecourt* · 187 draw calls · 594057 triangles · clock 3.60 · haze

![lift](full-m10-s7/lift.png)

*lift* · 16 draw calls · 44482 triangles · clock 3.60 · haze

![cameras](full-m10-s7/cameras.png)

*cameras* · 16 draw calls · 44482 triangles · clock 3.60 · haze

![ira](full-m10-s7/ira.png)

*ira* · 18 draw calls · 59532 triangles · clock 3.60 · haze

![tapes](full-m10-s7/tapes.png)

*tapes* · 17 draw calls · 50374 triangles · clock 3.60 · haze

![alarm](full-m10-s7/alarm.png)

*alarm* · 16 draw calls · 44484 triangles · clock 3.60 · haze

![stair](full-m10-s7/stair.png)

*stair* · 17 draw calls · 50378 triangles · clock 3.60 · haze

![glide](full-m10-s7/glide.png)

*glide* · 185 draw calls · 763256 triangles · clock 6.35 · haze

![end](full-m10-s7/end.png)

*end* · 215 draw calls · 743889 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.87, -869.97), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the mission is passed by key presses
- ok: stage kinds visited: fragile, talk, combo, sneak, crank, cameras, search, timing, climb, glide
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m8-uniform

m8_wedding driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&choice=uniform&mute=1&nosave=1`

![baraat](alt-m8-uniform/baraat.png)

*baraat* · 144 draw calls · 524399 triangles · clock 19.40 · haze

![gate](alt-m8-uniform/gate.png)

*gate* · 115 draw calls · 470506 triangles · clock 19.40 · haze

![lawn](alt-m8-uniform/lawn.png)

*lawn* · 254 draw calls · 908787 triangles · clock 19.40 · haze

![overhear](alt-m8-uniform/overhear.png)

*overhear* · 189 draw calls · 811137 triangles · clock 19.40 · haze

![pickpocket](alt-m8-uniform/pickpocket.png)

*pickpocket* · 143 draw calls · 589246 triangles · clock 19.40 · haze

![truck](alt-m8-uniform/truck.png)

*truck* · 181 draw calls · 703659 triangles · clock 19.40 · haze

![end](alt-m8-uniform/end.png)

*end* · 208 draw calls · 746302 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.52, -931.8), 2.6 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: hold, overhear
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m9-gate

m9_colonel driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![key](alt-m9-gate/key.png)

*key* · 220 draw calls · 824800 triangles · clock 1.20 · haze

![drive](alt-m9-gate/drive.png)

*drive* · 191 draw calls · 683826 triangles · clock 1.20 · haze

![rounds](alt-m9-gate/rounds.png)

*rounds* · 92 draw calls · 356518 triangles · clock 1.20 · haze

![fight](alt-m9-gate/fight.png)

*fight* · 18 draw calls · 55032 triangles · clock 1.20 · haze

![washing](alt-m9-gate/washing.png)

*washing* · 170 draw calls · 608826 triangles · clock 1.20 · haze

![end](alt-m9-gate/end.png)

*end* · 129 draw calls · 504066 triangles · clock 1.20 · haze

Player at end: mode foot, (-1110.94, -966.73), 19.5 km/h, health 100, wanted 0, on Ridge Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: search, sneak, prowl, fight, timing
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m9-servants

m9_colonel driven start to finish.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![cook](alt-m9-servants/cook.png)

*cook* · 197 draw calls · 661429 triangles · clock 1.20 · haze

![pots](alt-m9-servants/pots.png)

*pots* · 213 draw calls · 720284 triangles · clock 1.20 · haze

![dog](alt-m9-servants/dog.png)

*dog* · 114 draw calls · 374107 triangles · clock 1.20 · haze

![end](alt-m9-servants/end.png)

*end* · 201 draw calls · 647710 triangles · clock 1.20 · haze

Player at end: mode foot, (-1025.64, -973.15), 19.3 km/h, health 100, wanted 0, on Ridge Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: dog, creep, crank
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m10-car

m10_aasmaan driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![threat](alt-m10-car/threat.png)

*threat* · 20 draw calls · 67756 triangles · clock 3.60 · haze

![getaway](alt-m10-car/getaway.png)

*getaway* · 25 draw calls · 153412 triangles · clock 3.60 · haze

![end](alt-m10-car/end.png)

*end* · 25 draw calls · 153412 triangles · clock 3.60 · haze

Player at end: mode dead, (6424.89, -7.93), 0 km/h, health 0, wanted 0, on plaza.

- FAILED: the mission is passed by key presses
- FAILED: stage kinds visited: fight, climb, board, pursuit
- ok: at most a quarter of the stages are driving
- FAILED: opening, middle and closing cutscenes played
- FAILED: the choices are in the save
- FAILED: back outdoors, on the ground, with no private door left behind

- **GATE FAILED**: assert failed: the mission is passed by key presses
- **GATE FAILED**: assert failed: stage kinds visited: fight, climb, board, pursuit
- **GATE FAILED**: assert failed: opening, middle and closing cutscenes played
- **GATE FAILED**: assert failed: the choices are in the save
- **GATE FAILED**: assert failed: back outdoors, on the ground, with no private door left behind

### alt-m10-talk

m10_aasmaan driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![milk](alt-m10-talk/milk.png)

*milk* · 200 draw calls · 734994 triangles · clock 3.60 · haze

![nerve](alt-m10-talk/nerve.png)

*nerve* · 105 draw calls · 535882 triangles · clock 6.35 · haze

![end](alt-m10-talk/end.png)

*end* · 205 draw calls · 726746 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.69, -871.35), 6.8 km/h, health 100, wanted 0, on Marine Drive.

- ok: the mission is passed by key presses
- ok: stage kinds visited: search, climb, timing
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### retry-m8

m8_wedding: failed twice, retried from its checkpoints, finished.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![retry5](retry-m8/retry5.png)

*retry5* · 166 draw calls · 755950 triangles · clock 19.40 · haze

![retry12](retry-m8/retry12.png)

*retry12* · 133 draw calls · 555603 triangles · clock 19.40 · haze

![end](retry-m8/end.png)

*end* · 218 draw calls · 825555 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.17, -931.08), 2.9 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: stage 5: failed, retried from a checkpoint with the key
- ok: stage 12: failed, retried from a checkpoint with the key
- ok: passed after two retries

### retry-m9

m9_colonel: failed twice, retried from its checkpoints, finished.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![retry12](retry-m9/retry12.png)

*retry12* · 219 draw calls · 700703 triangles · clock 1.20 · haze

![retry18](retry-m9/retry18.png)

*retry18* · 16 draw calls · 42414 triangles · clock 1.20 · haze

![end](retry-m9/end.png)

*end* · 268 draw calls · 847429 triangles · clock 1.20 · haze

Player at end: mode foot, (-1027.64, -972.51), 15.8 km/h, health 100, wanted 0, on Ridge Road.

- ok: stage 12: failed, retried from a checkpoint with the key
- ok: stage 18: failed, retried from a checkpoint with the key
- ok: passed after two retries

### retry-m10

m10_aasmaan: failed twice, retried from its checkpoints, finished.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![retry7](retry-m10/retry7.png)

*retry7* · 16 draw calls · 44482 triangles · clock 3.60 · haze

![retry16](retry-m10/retry16.png)

*retry16* · 16 draw calls · 44484 triangles · clock 3.60 · haze

![end](retry-m10/end.png)

*end* · 175 draw calls · 620935 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.81, -869.99), 0 km/h, health 70.35240924917161, wanted 0, on Marine Drive.

- ok: stage 7: failed, retried from a checkpoint with the key
- ok: stage 16: failed, retried from a checkpoint with the key
- ok: passed after two retries

### cuts-m8

m8_wedding: its cutscenes at full length.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&scenes=1&traffic=0&mute=1&nosave=1`

![0-m8-open](cuts-m8/0-m8-open.png)

*0-m8-open* · 231 draw calls · 770280 triangles · clock 19.40 · haze

![1-m8-mid](cuts-m8/1-m8-mid.png)

*1-m8-mid* · 159 draw calls · 726653 triangles · clock 19.40 · haze

![2-m8-mid](cuts-m8/2-m8-mid.png)

*2-m8-mid* · 150 draw calls · 623386 triangles · clock 19.40 · haze

![3-m8-close](cuts-m8/3-m8-close.png)

*3-m8-close* · 289 draw calls · 831751 triangles · clock 19.40 · haze

Player at end: mode cutscene, (-665.54, -930.27), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: m8-open is on the screen
- ok: m8-mid is on the screen
- ok: m8-mid is on the screen
- ok: m8-close is on the screen

### cuts-m9

m9_colonel: its cutscenes at full length.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&scenes=1&traffic=0&mute=1&nosave=1`

![0-m9-open](cuts-m9/0-m9-open.png)

*0-m9-open* · 127 draw calls · 526356 triangles · clock 16.20 · haze

![1-m9-mid](cuts-m9/1-m9-mid.png)

*1-m9-mid* · 97 draw calls · 351548 triangles · clock 1.20 · haze

![2-m9-sparrow](cuts-m9/2-m9-sparrow.png)

*2-m9-sparrow* · 17 draw calls · 52804 triangles · clock 1.20 · haze

![3-m9-colonel](cuts-m9/3-m9-colonel.png)

*3-m9-colonel* · 76 draw calls · 294504 triangles · clock 1.20 · haze

![4-m9-close](cuts-m9/4-m9-close.png)

*4-m9-close* · 106 draw calls · 369384 triangles · clock 1.20 · haze

Player at end: mode cutscene, (-1053.13, -1021.77), 0 km/h, health 100, wanted 0, on grass.

- ok: m9-open is on the screen
- ok: m9-mid is on the screen
- ok: m9-sparrow is on the screen
- ok: m9-colonel is on the screen
- ok: m9-close is on the screen

### cuts-m10

m10_aasmaan: its cutscenes at full length.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&scenes=1&traffic=0&mute=1&nosave=1`

![0-m10-open](cuts-m10/0-m10-open.png)

*0-m10-open* · 163 draw calls · 644154 triangles · clock 3.60 · haze

![1-m10-mid](cuts-m10/1-m10-mid.png)

*1-m10-mid* · 15 draw calls · 44480 triangles · clock 3.60 · haze

![2-m10-mid](cuts-m10/2-m10-mid.png)

*2-m10-mid* · 17 draw calls · 56260 triangles · clock 3.60 · haze

![3-m10-roof](cuts-m10/3-m10-roof.png)

*3-m10-roof* · 171 draw calls · 819225 triangles · clock 6.35 · haze

![4-m10-roof](cuts-m10/4-m10-roof.png)

*4-m10-roof* · 104 draw calls · 550768 triangles · clock 6.35 · haze

![5-m10-close](cuts-m10/5-m10-close.png)

*5-m10-close* · 273 draw calls · 784561 triangles · clock 6.35 · haze

Player at end: mode cutscene, (-650, -870), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: m10-open is on the screen
- ok: m10-mid is on the screen
- ok: m10-mid is on the screen
- ok: m10-roof is on the screen
- ok: m10-roof is on the screen
- ok: m10-close is on the screen

### mapui8-foot-day

On foot at Flora Fountain, day: no mission, no wanted level.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=12&pos=flora&mute=1&nosave=1`

![foot-day](mapui8-foot-day/foot-day.png)

*foot-day* · 178 draw calls · 724427 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the road you are on and the district are named under the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap
- ok: five flat tones make up at least 80% of the minimap

### mapui8-drive-day

At the wheel on Marine Drive, day: first free, then wanted.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=12&pos=promenade&mute=1&nosave=1`

![drive-day](mapui8-drive-day/drive-day.png)

*drive-day* · 224 draw calls · 682972 triangles · clock 12.00 · clear

![wanted-day](mapui8-drive-day/wanted-day.png)

*wanted-day* · 168 draw calls · 533724 triangles · clock 12.00 · clear

Player at end: mode driving, (-490.5, -293.27), 58.1 km/h, health 100, wanted 3, on Marine Drive.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the road you are on and the district are named under the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap

### mapui8-foot-night

On foot at Flora Fountain, night: no mission, no wanted level.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=22&pos=flora&mute=1&nosave=1`

![foot-night](mapui8-foot-night/foot-night.png)

*foot-night* · 182 draw calls · 701751 triangles · clock 22.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the road you are on and the district are named under the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap
- ok: five flat tones make up at least 80% of the minimap

### mapui8-drive-night

At the wheel on Marine Drive, night: first free, then wanted.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=22&pos=promenade&mute=1&nosave=1`

![drive-night](mapui8-drive-night/drive-night.png)

*drive-night* · 253 draw calls · 660149 triangles · clock 22.00 · clear

![wanted-night](mapui8-drive-night/wanted-night.png)

*wanted-night* · 180 draw calls · 521381 triangles · clock 22.00 · clear

Player at end: mode driving, (-488.75, -347.15), 106.1 km/h, health 100, wanted 3, on Marine Drive.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the road you are on and the district are named under the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap

### mapui8-mission

A running job: the accent line, its target, and the full map at night.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=18&pos=flora&mute=1&nosave=1`

![mission-foot](mapui8-mission/mission-foot.png)

*mission-foot* · 200 draw calls · 788657 triangles · clock 18.00 · clear

![mission-ride](mapui8-mission/mission-ride.png)

*mission-ride* · 253 draw calls · 931060 triangles · clock 18.00 · clear

![mission-full](mapui8-mission/mission-full.png)

*mission-full* · 248 draw calls · 918002 triangles · clock 23.00 · clear

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the job supplies a route and the map has it
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: no filter, glow or gradient on the full map
- ok: nothing soft is painted on the full map

### mapui8-idle

No job: no line, and nobody waiting is pointed at from the frame.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=15&pos=flora&mute=1&nosave=1`

![pin-arrow](mapui8-idle/pin-arrow.png)

*pin-arrow* · 257 draw calls · 813331 triangles · clock 15.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no route without a job
- ok: no arrows on the frame without a job or a pin
- ok: with a pin: one arrow on the frame and a route

### mapui8-full

The whole sheet, one step in, close in; a pin by click; drag, wheel and keys still work.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=13&pos=flora&mute=1&nosave=1`

![full](mapui8-full/full.png)

*full* · 170 draw calls · 647821 triangles · clock 13.00 · clear

![full-near](mapui8-full/full-near.png)

*full-near* · 170 draw calls · 647821 triangles · clock 13.00 · clear

![full-pin](mapui8-full/full-pin.png)

*full-pin* · 170 draw calls · 647821 triangles · clock 13.00 · clear

![full-close](mapui8-full/full-close.png)

*full-close* · 170 draw calls · 647821 triangles · clock 13.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no filter, glow or gradient on the full map
- ok: nothing soft is painted on the full map
- ok: the wheel zooms
- ok: dragging pans and drops no pin
- ok: the arrow keys pan
- ok: a click sets a pin and draws its route
- ok: a click on the pin lifts it

### mapui8-sizes

The box and the sheet at other window sizes.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=17&pos=cst&mute=1&nosave=1`

![hud-1920x1080](mapui8-sizes/hud-1920x1080.png)

*hud-1920x1080* · 156 draw calls · 458565 triangles · clock 17.00 · clear

![hud-1024x768](mapui8-sizes/hud-1024x768.png)

*hud-1024x768* · 242 draw calls · 799369 triangles · clock 17.00 · clear

![hud-640x360](mapui8-sizes/hud-640x360.png)

*hud-640x360* · 217 draw calls · 831125 triangles · clock 17.00 · clear

![hud-600x900](mapui8-sizes/hud-600x900.png)

*hud-600x900* · 149 draw calls · 588432 triangles · clock 17.00 · clear

![full-1920x1080](mapui8-sizes/full-1920x1080.png)

*full-1920x1080* · 149 draw calls · 588432 triangles · clock 17.00 · clear

![full-640x360](mapui8-sizes/full-640x360.png)

*full-640x360* · 149 draw calls · 588432 triangles · clock 17.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map

### mapui8-cost

Time to draw one minimap frame, with a route and a wanted level.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 3, on Veer Nariman Road.

- ok: one minimap frame costs no more than before round 8

### story-m1_delivery

m1_delivery: opening scene, set-piece (combo), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m1_delivery/set-piece.png)

*set-piece* · 138 draw calls · 572724 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (combo) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m2_chase

m2_chase: opening scene, set-piece (footchase), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m2_chase/set-piece.png)

*set-piece* · 206 draw calls · 636100 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (footchase) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m3_tail

m3_tail: opening scene, set-piece (escort), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m3_tail/set-piece.png)

*set-piece* · 157 draw calls · 645680 triangles · clock 20.00 · haze

Player at end: mode foot, (-437.22, -707.42), 0 km/h, health 100, wanted 0, on plaza.

- ok: the set-piece (escort) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m4_heist

m4_heist: opening scene, set-piece (timing), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m4_heist/set-piece.png)

*set-piece* · 181 draw calls · 611205 triangles · clock 20.00 · haze

Player at end: mode driving, (151.96, 699.1), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the set-piece (timing) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m5_finale

m5_finale: opening scene, set-piece (fight), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m5_finale/set-piece.png)

*set-piece* · 105 draw calls · 265401 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (fight) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m6_maproom

m6_maproom: opening scene, set-piece (bearing), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m6_maproom/set-piece.png)

*set-piece* · 259 draw calls · 988407 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (bearing) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m7_ice

m7_ice: opening scene, set-piece (bid), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m7_ice/set-piece.png)

*set-piece* · 223 draw calls · 732337 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.97, -84.61), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (bid) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between


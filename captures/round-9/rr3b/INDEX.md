# Capture index — captures/round-9/rr3b

- Captured: 2027-01-02T05:44:03.844Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 46, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| full-m8-s1 | mansion8 | 339 | 1066036 | stepped | – | 3.367 | 45 | 168 | 0 | pass |
| full-m8-s7 | mansion8 | 349 | 980266 | stepped | – | 2.836 | 51 | 160 | 0 | pass |
| full-m9-s1 | mansion8 | 300 | 1019940 | stepped | – | 1.833 | 26 | 33 | 0 | pass |
| full-m9-s7 | mansion8 | 308 | 1047666 | stepped | – | 12.248 | 26 | 33 | 0 | pass |
| full-m10-s1 | mansion8 | 271 | 901775 | stepped | – | 2.261 | 24 | 119 | 0 | pass |
| full-m10-s7 | mansion8 | 277 | 867838 | stepped | – | 2.241 | 25 | 112 | 0 | pass |
| alt-m8-uniform | mansion8 | 342 | 966316 | stepped | – | 2.12 | 44 | 174 | 0 | pass |
| alt-m9-gate | mansion8 | 305 | 898506 | stepped | – | 1.958 | 21 | 36 | 0 | pass |
| alt-m9-servants | mansion8 | 307 | 859489 | stepped | – | 1.257 | 26 | 32 | 0 | pass |
| alt-m10-car | mansion8 | 310 | 725527 | stepped | – | 1.803 | 33 | 121 | 0 | pass |
| alt-m10-talk | mansion8 | 316 | 737820 | stepped | – | 2.303 | 41 | 156 | 0 | pass |
| retry-m8 | mansion8 | 355 | 907777 | stepped | – | 2.145 | 34 | 226 | 0 | pass |
| retry-m9 | mansion8 | 300 | 954219 | stepped | – | 2.089 | 26 | 36 | 0 | pass |
| retry-m10 | mansion8 | 271 | 578194 | stepped | – | 1.883 | 24 | 114 | 0 | pass |
| cuts-m8 | mansion8 | 290 | 842303 | stepped | – | 2.202 | 15 | 217 | 0 | pass |
| cuts-m9 | mansion8 | 205 | 663575 | stepped | – | 0.651 | 9 | 23 | 0 | pass |
| cuts-m10 | mansion8 | 195 | 715779 | stepped | – | 1.367 | 10 | 148 | 0 | pass |
| m9-platform | missions9 | 378 | 1448110 | stepped | – | 2.601 | 68 | 70 | 0 | pass |
| m9-rooms | missions9 | 222 | 80382 | stepped | – | 0.101 | 7 | 2 | 0 | pass |
| m9-glide | missions9 | 278 | 581994 | stepped | – | 2.112 | 20 | 19 | 0 | pass |
| m9-death | missions9 | 318 | 885680 | stepped | – | 0.829 | 21 | 0 | 0 | pass |
| m9-openings | missions9 | 345 | 906270 | stepped | – | 1.53 | 20 | 203 | 0 | pass |
| boot-default | smoke | 265 | 910214 | 72.5 | 34.7 | 4.465 | 70 | 203 | 0 | pass |
| seeded-url | smoke | 144 | 560837 | 48.1 | 34.6 | 3.877 | 22 | 83 | 0 | pass |
| manual-determinism | smoke | 262 | 1059106 | stepped | – | 5.771 | 58 | 166 | 0 | pass |
| input-path | smoke | 295 | 854150 | 47.8 | 132 | 10.303 | 70 | 135 | 0 | pass |
| sound-engines | sound | 144 | 472532 | stepped | – | 2.884 | 13 | 0 | 0 | pass |
| sound-levels | sound | 144 | 472532 | stepped | – | 2.288 | 13 | 0 | 0 | pass |
| sound-horns | sound | 144 | 472532 | stepped | – | 1.872 | 13 | 0 | 0 | pass |
| sound-unknown | sound | 144 | 472532 | stepped | – | 1.947 | 13 | 0 | 0 | pass |
| sound-driving | sound | 144 | 472532 | stepped | – | 1.888 | 13 | 0 | 0 | pass |
| sound-live | sound | 208 | 431774 | 144.9 | 7 | 0.72 | 7 | 0 | 0 | pass |
| sound-drive | sound | 285 | 774741 | 142.9 | 13.9 | 3.62 | 69 | 138 | 0 | pass |
| sound-events | sound | 203 | 449158 | 144.9 | 7 | 0.954 | 11 | 0 | 0 | pass |
| ui9-menu | ui9 | 211 | 575901 | 144.9 | 7.6 | 0.154 | 13 | 41 | 0 | pass |
| ui9-hud | ui9 | 276 | 711669 | 144.9 | 7.1 | 0.151 | 13 | 35 | 0 | pass |
| ui9-more | ui9 | 235 | 629831 | 142.9 | 13.9 | 1.831 | 15 | 40 | 0 | pass |
| ui9-cost | ui9 | 257 | 709990 | 142.9 | 13.9 | 2.477 | 29 | 63 | 0 | pass |
| view9-foot | view9 | 258 | 596420 | stepped | – | 1.574 | 9 | 64 | 0 | pass |
| view9-wheel | view9 | 234 | 640893 | stepped | – | 1.343 | 14 | 20 | 0 | pass |
| view9-drive | view9 | 287 | 765447 | stepped | – | 4.448 | 43 | 46 | 0 | pass |
| view9-keeps | view9 | 266 | 761449 | stepped | – | 0.748 | 18 | 0 | 0 | pass |
| view9-train | view9 | 285 | 1098208 | stepped | – | 0.959 | 13 | 31 | 0 | pass |
| view9-seat | view9 | 304 | 577636 | stepped | – | 0.99 | 7 | 60 | 0 | pass |
| view9-smooth | view9 | 298 | 619385 | 142.9 | 13.8 | 1.299 | 13 | 47 | 0 | pass |
| view9-escape | view9 | 216 | 580120 | 142.9 | 13.9 | 1.514 | 13 | 63 | 0 | pass |

## Scenarios

### full-m8-s1

m8_wedding driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![baraat](full-m8-s1/baraat.png)

*baraat* · 142 draw calls · 523868 triangles · clock 19.40 · haze

![gate](full-m8-s1/gate.png)

*gate* · 120 draw calls · 591351 triangles · clock 19.40 · haze

![lawn](full-m8-s1/lawn.png)

*lawn* · 273 draw calls · 820786 triangles · clock 19.40 · haze

![overhear](full-m8-s1/overhear.png)

*overhear* · 199 draw calls · 846964 triangles · clock 19.40 · haze

![pickpocket](full-m8-s1/pickpocket.png)

*pickpocket* · 161 draw calls · 766403 triangles · clock 19.40 · haze

![truck](full-m8-s1/truck.png)

*truck* · 253 draw calls · 1066036 triangles · clock 19.40 · haze

![end](full-m8-s1/end.png)

*end* · 234 draw calls · 785645 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.47, -931.85), 3 km/h, health 99.29463647967569, wanted 0, on Walkeshwar Road.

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

*baraat* · 152 draw calls · 573859 triangles · clock 19.40 · haze

![gate](full-m8-s7/gate.png)

*gate* · 133 draw calls · 605441 triangles · clock 19.40 · haze

![lawn](full-m8-s7/lawn.png)

*lawn* · 265 draw calls · 980266 triangles · clock 19.40 · haze

![overhear](full-m8-s7/overhear.png)

*overhear* · 213 draw calls · 922667 triangles · clock 19.40 · haze

![pickpocket](full-m8-s7/pickpocket.png)

*pickpocket* · 181 draw calls · 871214 triangles · clock 19.40 · haze

![truck](full-m8-s7/truck.png)

*truck* · 207 draw calls · 976260 triangles · clock 19.40 · haze

![end](full-m8-s7/end.png)

*end* · 273 draw calls · 804380 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.48, -931.99), 2.3 km/h, health 100, wanted 0, on Walkeshwar Road.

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

*terrace* · 123 draw calls · 529959 triangles · clock 16.20 · haze

![gossip](full-m9-s1/gossip.png)

*gossip* · 249 draw calls · 1019940 triangles · clock 16.20 · haze

![haggle](full-m9-s1/haggle.png)

*haggle* · 146 draw calls · 758634 triangles · clock 16.20 · haze

![dog](full-m9-s1/dog.png)

*dog* · 123 draw calls · 510815 triangles · clock 1.20 · haze

![rounds](full-m9-s1/rounds.png)

*rounds* · 102 draw calls · 445666 triangles · clock 1.20 · haze

![hall](full-m9-s1/hall.png)

*hall* · 16 draw calls · 42978 triangles · clock 1.20 · haze

![doors](full-m9-s1/doors.png)

*doors* · 16 draw calls · 42978 triangles · clock 1.20 · haze

![safe](full-m9-s1/safe.png)

*safe* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![timelock](full-m9-s1/timelock.png)

*timelock* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![end](full-m9-s1/end.png)

*end* · 206 draw calls · 837871 triangles · clock 1.20 · haze

Player at end: mode foot, (-1027.69, -972.24), 17.2 km/h, health 100, wanted 0, on Ridge Road.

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

*terrace* · 122 draw calls · 519574 triangles · clock 16.20 · haze

![gossip](full-m9-s7/gossip.png)

*gossip* · 254 draw calls · 1047666 triangles · clock 16.20 · haze

![haggle](full-m9-s7/haggle.png)

*haggle* · 147 draw calls · 799625 triangles · clock 16.20 · haze

![dog](full-m9-s7/dog.png)

*dog* · 130 draw calls · 536593 triangles · clock 1.20 · haze

![rounds](full-m9-s7/rounds.png)

*rounds* · 105 draw calls · 449276 triangles · clock 1.20 · haze

![hall](full-m9-s7/hall.png)

*hall* · 16 draw calls · 42978 triangles · clock 1.20 · haze

![doors](full-m9-s7/doors.png)

*doors* · 16 draw calls · 42978 triangles · clock 1.20 · haze

![safe](full-m9-s7/safe.png)

*safe* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![timelock](full-m9-s7/timelock.png)

*timelock* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![end](full-m9-s7/end.png)

*end* · 257 draw calls · 929179 triangles · clock 1.20 · haze

Player at end: mode foot, (-1027.95, -971.97), 17.6 km/h, health 100, wanted 0, on Ridge Road.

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

*gate* · 118 draw calls · 598507 triangles · clock 3.60 · haze

![valet](full-m10-s1/valet.png)

*valet* · 176 draw calls · 760473 triangles · clock 3.60 · haze

![forecourt](full-m10-s1/forecourt.png)

*forecourt* · 229 draw calls · 901775 triangles · clock 3.60 · haze

![lift](full-m10-s1/lift.png)

*lift* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![cameras](full-m10-s1/cameras.png)

*cameras* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![ira](full-m10-s1/ira.png)

*ira* · 18 draw calls · 67544 triangles · clock 3.60 · haze

![tapes](full-m10-s1/tapes.png)

*tapes* · 18 draw calls · 91532 triangles · clock 3.60 · haze

![alarm](full-m10-s1/alarm.png)

*alarm* · 16 draw calls · 51568 triangles · clock 3.60 · haze

![stair](full-m10-s1/stair.png)

*stair* · 18 draw calls · 63248 triangles · clock 3.60 · haze

![glide](full-m10-s1/glide.png)

*glide* · 181 draw calls · 750986 triangles · clock 6.35 · haze

![end](full-m10-s1/end.png)

*end* · 167 draw calls · 577384 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.87, -869.97), 0 km/h, health 100, wanted 0, on Marine Drive.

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

*gate* · 131 draw calls · 630978 triangles · clock 3.60 · haze

![valet](full-m10-s7/valet.png)

*valet* · 178 draw calls · 761692 triangles · clock 3.60 · haze

![forecourt](full-m10-s7/forecourt.png)

*forecourt* · 219 draw calls · 867838 triangles · clock 3.60 · haze

![lift](full-m10-s7/lift.png)

*lift* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![cameras](full-m10-s7/cameras.png)

*cameras* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![ira](full-m10-s7/ira.png)

*ira* · 18 draw calls · 67544 triangles · clock 3.60 · haze

![tapes](full-m10-s7/tapes.png)

*tapes* · 17 draw calls · 57406 triangles · clock 3.60 · haze

![alarm](full-m10-s7/alarm.png)

*alarm* · 16 draw calls · 51568 triangles · clock 3.60 · haze

![stair](full-m10-s7/stair.png)

*stair* · 17 draw calls · 57410 triangles · clock 3.60 · haze

![glide](full-m10-s7/glide.png)

*glide* · 198 draw calls · 801003 triangles · clock 6.35 · haze

![end](full-m10-s7/end.png)

*end* · 172 draw calls · 604717 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.81, -869.99), 0 km/h, health 100, wanted 0, on Marine Drive.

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

*baraat* · 142 draw calls · 523868 triangles · clock 19.40 · haze

![gate](alt-m8-uniform/gate.png)

*gate* · 113 draw calls · 505485 triangles · clock 19.40 · haze

![lawn](alt-m8-uniform/lawn.png)

*lawn* · 252 draw calls · 966316 triangles · clock 19.40 · haze

![overhear](alt-m8-uniform/overhear.png)

*overhear* · 179 draw calls · 833274 triangles · clock 19.40 · haze

![pickpocket](alt-m8-uniform/pickpocket.png)

*pickpocket* · 132 draw calls · 571307 triangles · clock 19.40 · haze

![truck](alt-m8-uniform/truck.png)

*truck* · 192 draw calls · 863293 triangles · clock 19.40 · haze

![end](alt-m8-uniform/end.png)

*end* · 177 draw calls · 585039 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.49, -932.08), 3.4 km/h, health 100, wanted 0, on Walkeshwar Road.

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

*key* · 229 draw calls · 898506 triangles · clock 1.20 · haze

![drive](alt-m9-gate/drive.png)

*drive* · 218 draw calls · 858914 triangles · clock 1.20 · haze

![rounds](alt-m9-gate/rounds.png)

*rounds* · 103 draw calls · 448846 triangles · clock 1.20 · haze

![fight](alt-m9-gate/fight.png)

*fight* · 18 draw calls · 60424 triangles · clock 1.20 · haze

![washing](alt-m9-gate/washing.png)

*washing* · 187 draw calls · 806202 triangles · clock 1.20 · haze

![end](alt-m9-gate/end.png)

*end* · 131 draw calls · 684812 triangles · clock 1.20 · haze

Player at end: mode foot, (-1110.58, -967.43), 5.6 km/h, health 93.34538482967764, wanted 0, on Ridge Road.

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

*cook* · 198 draw calls · 739848 triangles · clock 1.20 · haze

![pots](alt-m9-servants/pots.png)

*pots* · 220 draw calls · 809467 triangles · clock 1.20 · haze

![dog](alt-m9-servants/dog.png)

*dog* · 117 draw calls · 497277 triangles · clock 1.20 · haze

![end](alt-m9-servants/end.png)

*end* · 225 draw calls · 859489 triangles · clock 1.20 · haze

Player at end: mode foot, (-1027.86, -971.65), 17.6 km/h, health 100, wanted 0, on Ridge Road.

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

*threat* · 20 draw calls · 76144 triangles · clock 3.60 · haze

![getaway](alt-m10-car/getaway.png)

*getaway* · 127 draw calls · 582862 triangles · clock 6.35 · haze

![end](alt-m10-car/end.png)

*end* · 229 draw calls · 725527 triangles · clock 6.35 · haze

Player at end: mode foot, (-650.1, -871.83), 6.8 km/h, health 100, wanted 0, on Marine Drive.

- ok: the mission is passed by key presses
- ok: stage kinds visited: fight, climb, board, pursuit
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m10-talk

m10_aasmaan driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![milk](alt-m10-talk/milk.png)

*milk* · 18 draw calls · 67544 triangles · clock 3.60 · haze

![nerve](alt-m10-talk/nerve.png)

*nerve* · 113 draw calls · 549100 triangles · clock 6.35 · haze

![end](alt-m10-talk/end.png)

*end* · 221 draw calls · 737820 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.76, -871.31), 7.1 km/h, health 100, wanted 0, on Marine Drive.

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

*retry5* · 178 draw calls · 907777 triangles · clock 19.40 · haze

![retry12](retry-m8/retry12.png)

*retry12* · 129 draw calls · 652550 triangles · clock 19.40 · haze

![end](retry-m8/end.png)

*end* · 242 draw calls · 824610 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.07, -933.23), 0.3 km/h, health 91.15672871570779, wanted 0, on Walkeshwar Road.

- ok: stage 5: failed, retried from a checkpoint with the key
- ok: stage 12: failed, retried from a checkpoint with the key
- ok: passed after two retries

### retry-m9

m9_colonel: failed twice, retried from its checkpoints, finished.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![retry12](retry-m9/retry12.png)

*retry12* · 225 draw calls · 807671 triangles · clock 1.20 · haze

![retry18](retry-m9/retry18.png)

*retry18* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![end](retry-m9/end.png)

*end* · 239 draw calls · 954219 triangles · clock 1.20 · haze

Player at end: mode foot, (-1025.13, -972.98), 17.4 km/h, health 100, wanted 0, on Ridge Road.

- ok: stage 12: failed, retried from a checkpoint with the key
- ok: stage 18: failed, retried from a checkpoint with the key
- ok: passed after two retries

### retry-m10

m10_aasmaan: failed twice, retried from its checkpoints, finished.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![retry7](retry-m10/retry7.png)

*retry7* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![retry16](retry-m10/retry16.png)

*retry16* · 16 draw calls · 51568 triangles · clock 3.60 · haze

![end](retry-m10/end.png)

*end* · 170 draw calls · 578194 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.76, -869.97), 0 km/h, health 62.979308512061834, wanted 0, on Marine Drive.

- ok: stage 7: failed, retried from a checkpoint with the key
- ok: stage 16: failed, retried from a checkpoint with the key
- ok: passed after two retries

### cuts-m8

m8_wedding: its cutscenes at full length.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&scenes=1&traffic=0&mute=1&nosave=1`

![0-m8-open](cuts-m8/0-m8-open.png)

*0-m8-open* · 153 draw calls · 551539 triangles · clock 19.40 · haze

![1-m8-mid](cuts-m8/1-m8-mid.png)

*1-m8-mid* · 165 draw calls · 671487 triangles · clock 19.40 · haze

![2-m8-mid](cuts-m8/2-m8-mid.png)

*2-m8-mid* · 160 draw calls · 622361 triangles · clock 19.40 · haze

![3-m8-close](cuts-m8/3-m8-close.png)

*3-m8-close* · 290 draw calls · 842303 triangles · clock 19.40 · haze

Player at end: mode cutscene, (-665.54, -930.27), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: m8-open is on the screen
- ok: m8-mid is on the screen
- ok: m8-mid is on the screen
- ok: m8-close is on the screen

### cuts-m9

m9_colonel: its cutscenes at full length.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&scenes=1&traffic=0&mute=1&nosave=1`

![0-m9-open](cuts-m9/0-m9-open.png)

*0-m9-open* · 145 draw calls · 663575 triangles · clock 16.20 · haze

![1-m9-mid](cuts-m9/1-m9-mid.png)

*1-m9-mid* · 111 draw calls · 590869 triangles · clock 1.20 · haze

![2-m9-sparrow](cuts-m9/2-m9-sparrow.png)

*2-m9-sparrow* · 17 draw calls · 55644 triangles · clock 1.20 · haze

![3-m9-colonel](cuts-m9/3-m9-colonel.png)

*3-m9-colonel* · 86 draw calls · 320437 triangles · clock 1.20 · haze

![4-m9-close](cuts-m9/4-m9-close.png)

*4-m9-close* · 170 draw calls · 560907 triangles · clock 1.20 · haze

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

*0-m10-open* · 180 draw calls · 700538 triangles · clock 3.60 · haze

![1-m10-mid](cuts-m10/1-m10-mid.png)

*1-m10-mid* · 15 draw calls · 51564 triangles · clock 3.60 · haze

![2-m10-mid](cuts-m10/2-m10-mid.png)

*2-m10-mid* · 17 draw calls · 63240 triangles · clock 3.60 · haze

![3-m10-roof](cuts-m10/3-m10-roof.png)

*3-m10-roof* · 174 draw calls · 715779 triangles · clock 6.35 · haze

![4-m10-roof](cuts-m10/4-m10-roof.png)

*4-m10-roof* · 106 draw calls · 541059 triangles · clock 6.35 · haze

![5-m10-close](cuts-m10/5-m10-close.png)

*5-m10-close* · 166 draw calls · 505047 triangles · clock 6.35 · haze

Player at end: mode cutscene, (-650, -870), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: m10-open is on the screen
- ok: m10-mid is on the screen
- ok: m10-mid is on the screen
- ok: m10-roof is on the screen
- ok: m10-roof is on the screen
- ok: m10-close is on the screen

### m9-platform

Mission 3 at Churchgate: put back up off the track, a local that waits, boarding by key presses to the end.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![track](m9-platform/track.png)

*track* · 204 draw calls · 867348 triangles · clock 20.00 · haze

![wait](m9-platform/wait.png)

*wait* · 287 draw calls · 1138273 triangles · clock 20.00 · haze

![spared](m9-platform/spared.png)

*spared* · 238 draw calls · 1448110 triangles · clock 20.00 · haze

![held](m9-platform/held.png)

*held* · 230 draw calls · 1436855 triangles · clock 20.00 · haze

Player at end: mode foot, (-447.93, -726.47), 0 km/h, health 100, wanted 0, on plaza.

- ok: a player on the track is hauled back up unhurt
- ok: the player can step back up off the track
- ok: the local waits for the player
- ok: only the set-up failure
- ok: boarded, ridden and passed

### m9-rooms

The study, the hall and the service floor: lit, furnished, nothing between the lens and the player.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=flora&mute=1&nosave=1`

![corridor](m9-rooms/corridor.png)

*corridor* · 16 draw calls · 51566 triangles · clock 20.00 · haze

![lift](m9-rooms/lift.png)

*lift* · 16 draw calls · 51566 triangles · clock 20.00 · haze

![fight](m9-rooms/fight.png)

*fight* · 20 draw calls · 80382 triangles · clock 20.00 · haze

![tape](m9-rooms/tape.png)

*tape* · 17 draw calls · 56342 triangles · clock 20.00 · haze

![stair](m9-rooms/stair.png)

*stair* · 16 draw calls · 51570 triangles · clock 20.00 · haze

![safe](m9-rooms/safe.png)

*safe* · 16 draw calls · 45358 triangles · clock 20.00 · haze

![study2](m9-rooms/study2.png)

*study2* · 16 draw calls · 45358 triangles · clock 20.00 · haze

![study3](m9-rooms/study3.png)

*study3* · 16 draw calls · 45358 triangles · clock 20.00 · haze

![hall](m9-rooms/hall.png)

*hall* · 16 draw calls · 42978 triangles · clock 20.00 · haze

![last](m9-rooms/last.png)

*last* · 16 draw calls · 42978 triangles · clock 20.00 · haze

Player at end: mode foot, (6202.6, -9), 0 km/h, health 100, wanted 0, on plaza.

- ok: no wall between the lens and the player from 200 places

### m9-glide

Under the canopy: seated in the harness, hands on the lines.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=flora&mute=1&nosave=1`

![g1](m9-glide/g1.png)

*g1* · 114 draw calls · 559399 triangles · clock 3.60 · haze

![g2](m9-glide/g2.png)

*g2* · 170 draw calls · 581994 triangles · clock 3.60 · haze

![g3](m9-glide/g3.png)

*g3* · 77 draw calls · 382712 triangles · clock 3.60 · haze

Player at end: mode cutscene, (-1080.06, -919.32), 0 km/h, health 100, wanted 0, on grass.

- ok: the glide clip plays

### m9-death

Knocked out between four vehicles: the lens is outside all of them and sees the body.

URL: `/?seed=2026&freeze=1&manual=1&time=21&pos=120,229&peds=0&mute=1&nosave=1`

![alive](m9-death/alive.png)

*alive* · 190 draw calls · 817102 triangles · clock 21.00 · haze

![one](m9-death/one.png)

*one* · 227 draw calls · 808434 triangles · clock 21.00 · haze

![two](m9-death/two.png)

*two* · 189 draw calls · 885680 triangles · clock 21.00 · haze

Player at end: mode dead, (120, 229), 0 km/h, health 0, wanted 0, on K. Dubash Marg.

- ok: the lens is in no vehicle

### m9-openings

All ten openings, the first shots of each.

URL: `/?seed=1947&freeze=1&manual=1&time=18.5&pos=flora&scenes=1&weather=clear&mute=1&nosave=1`

![0a](m9-openings/0a.png)

*0a* · 276 draw calls · 866338 triangles · clock 18.50 · clear

![0b](m9-openings/0b.png)

*0b* · 226 draw calls · 806359 triangles · clock 18.50 · clear

![1a](m9-openings/1a.png)

*1a* · 222 draw calls · 700358 triangles · clock 18.50 · clear

![1b](m9-openings/1b.png)

*1b* · 256 draw calls · 687408 triangles · clock 18.50 · clear

![2a](m9-openings/2a.png)

*2a* · 206 draw calls · 553509 triangles · clock 18.50 · clear

![2b](m9-openings/2b.png)

*2b* · 187 draw calls · 536488 triangles · clock 18.50 · clear

![3a](m9-openings/3a.png)

*3a* · 214 draw calls · 671326 triangles · clock 18.50 · clear

![3b](m9-openings/3b.png)

*3b* · 249 draw calls · 712335 triangles · clock 18.50 · clear

![4a](m9-openings/4a.png)

*4a* · 203 draw calls · 736204 triangles · clock 18.50 · clear

![4b](m9-openings/4b.png)

*4b* · 183 draw calls · 708681 triangles · clock 18.50 · clear

![5a](m9-openings/5a.png)

*5a* · 229 draw calls · 870352 triangles · clock 18.50 · clear

![5b](m9-openings/5b.png)

*5b* · 282 draw calls · 906270 triangles · clock 18.50 · clear

![6a](m9-openings/6a.png)

*6a* · 193 draw calls · 551818 triangles · clock 18.50 · clear

![6b](m9-openings/6b.png)

*6b* · 179 draw calls · 575931 triangles · clock 18.50 · clear

![7a](m9-openings/7a.png)

*7a* · 142 draw calls · 478970 triangles · clock 19.40 · clear

![7b](m9-openings/7b.png)

*7b* · 200 draw calls · 535867 triangles · clock 19.40 · clear

![8a](m9-openings/8a.png)

*8a* · 191 draw calls · 878399 triangles · clock 16.20 · clear

![8b](m9-openings/8b.png)

*8b* · 192 draw calls · 841257 triangles · clock 16.20 · clear

![9a](m9-openings/9a.png)

*9a* · 222 draw calls · 750763 triangles · clock 3.60 · clear

![9b](m9-openings/9b.png)

*9b* · 261 draw calls · 769140 triangles · clock 3.60 · clear

Player at end: mode cutscene, (-735.37, -1003.6), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 194 draw calls · 861822 triangles · clock 18.30 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 143 draw calls · 560837 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 262 draw calls · 1059106 triangles · clock 19.17 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no time passes before the first step
- ok: 600 steps = 10.000 s
- ok: the clock advanced exactly 10 game minutes

### input-path

Real keyboard events reach the action map through the per-step sampler.

URL: `/?pos=oval&mute=1&nosave=1`

Player at end: mode foot, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: W + D held → forward and right down, steer +1, throttle +1
- ok: keys released
- ok: debug.teleport moves the player

### sound-engines

Every vehicle type rendered offline, at tick-over and near full revs: audible, clean, and measurably its own.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: every engine is audible at idle and at high revs
- ok: no engine clips, raw or through the master chain
- ok: the bus is the lowest engine on the road
- ok: the scooter is the thinnest engine at tick-over
- ok: the sports car screams well above the sedan
- ok: hatchback is thinner than the sedan, SUV deeper
- ok: the motorbike thumps beat by beat, the sedan purrs
- ok: no two types measure alike
- ok: every engine is louder working than idling
- ok: the types sit within 7 dB of each other

### sound-levels

The classes kept for newcomers, and engines against the radio.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: the spare classes are audible and clean
- ok: cruising engines sit under the middling station (what the ear counts: above 175 Hz)

### sound-horns

The horn of every type, held as a driver would, and the one-shot traffic uses.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: every horn sounds, held and as a one-shot, and none clips
- ok: the bus has the lowest horn on the road
- ok: every road type has its own pitch
- ok: scooter above taxi above SUV; sports car above sedan
- ok: the auto's bulb is squeezed again and again; the car's horn holds
- ok: traffic honks with the same horn the player holds

### sound-unknown

Types and weapons nobody wrote a sound for get one from their numbers.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: every made-up type has an audible, clean engine and horn
- ok: the class follows from the numbers
- ok: an unknown supercar revs higher and harder than the sports car
- ok: an unknown heavy vehicle is a diesel, below a plain car
- ok: the sounds were rendered
- ok: weapon ids find the sound of their class; nonsense stays silent
- ok: every weapon class sounds and none clips

### sound-driving

Load, gears, lift-off, damage, tyres, wind, scrape, doors and starters, each measured offline.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: throttle open is louder and brighter than throttle shut
- ok: the note drops with the revs after an upshift
- ok: the sports car crackles when the throttle is shut; the sedan does not
- ok: reverse gear whines
- ok: a wrecked engine misses beats and rattles
- ok: the note of a burning car climbs before it blows
- ok: tyres screech when they slide, and much less in the wet
- ok: the bus squeals to a stop
- ok: coming at you is higher than going away
- ok: wind and tyres rise with speed; wet and sand sound different
- ok: metal grinds along a wall; a moving train is louder than a standing one
- ok: every impact, door, starter and air sound is heard and none clips
- ok: thud below crunch below glass
- ok: nothing in the driving mix runs away

### sound-live

A live audio graph (the browser is muted, not the game): each vehicle entered gets its own voice, starter and shut-down.

URL: `/?seed=5&pos=marine_n&time=13&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-457.56, -213.47), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: a live AudioContext is running
- ok: the sounds were rendered
- ok: entering each type sets the player's voice to that type
- ok: each one is started, runs, and is switched off again
- ok: starters fit the vehicle
- ok: the pool stays at six voices

### sound-drive

Thirty seconds through Marine Drive traffic with the sound on: traffic voices carry their own types, the pool never grows, frames stay cheap.

URL: `/?seed=11&pos=marine_n&time=13&mute=1&nosave=1`

Player at end: mode driving, (-490.29, -498.67), 25.6 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sound ran all the way
- ok: the voice pool stays at six for the whole drive
- ok: the player's engine always has a voice
- ok: traffic is heard, three or more types, each with its own engine
- ok: the player's engine is always louder than any one in traffic
- ok: passing vehicles shift in pitch

### sound-events

Doors, walls, air brakes, fire: the right one-shot at the right moment.

URL: `/?seed=5&pos=marine_n&time=13&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-487.12, -246.5), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: door opens, door shuts, the engine is started
- ok: sliding along a wall grinds
- ok: the handbrake makes the tyres screech
- ok: the bus hisses: doors, then brakes when it stops
- ok: a burning car whistles and pings faster until it blows

### ui9-menu

Pause menu and map: fades, page change, quick toggling.

URL: `/?seed=1947&traffic=0&peds=0.2&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![map-zoom-040](ui9-menu/map-zoom-040.png)

*map-zoom-040* · 152 draw calls · 561998 triangles · clock 16.05 · clear

![map-zoom-end](ui9-menu/map-zoom-end.png)

*map-zoom-end* · 152 draw calls · 561998 triangles · clock 16.05 · clear

![pause-020](ui9-menu/pause-020.png)

*pause-020* · 159 draw calls · 575901 triangles · clock 16.09 · clear

![pause-060](ui9-menu/pause-060.png)

*pause-060* · 144 draw calls · 554855 triangles · clock 16.09 · clear

![pause-199](ui9-menu/pause-199.png)

*pause-199* · 159 draw calls · 575901 triangles · clock 16.09 · clear

![page-040](ui9-menu/page-040.png)

*page-040* · 144 draw calls · 554855 triangles · clock 16.09 · clear

![page-end](ui9-menu/page-end.png)

*page-end* · 159 draw calls · 575901 triangles · clock 16.09 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the pause menu fades in
- ok: a page crosses over
- ok: one page left
- ok: and fades out
- ok: gone from the layout
- ok: the map fades in
- ok: the zoom has come to rest on one picture
- ok: Escape twice in a tenth of a second: paused, then playing
- ok: twenty quick presses leave nothing half faded
- ok: no errors

### ui9-hud

Notices, objectives, cash, wanted lamps, the job card and the fade of a respawn.

URL: `/?seed=1947&traffic=0&peds=0.2&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![wanted](ui9-hud/wanted.png)

*wanted* · 139 draw calls · 561109 triangles · clock 16.19 · clear

![card-030](ui9-hud/card-030.png)

*card-030* · 139 draw calls · 560890 triangles · clock 16.21 · clear

![card-090](ui9-hud/card-090.png)

*card-090* · 153 draw calls · 580124 triangles · clock 16.22 · clear

![card-349](ui9-hud/card-349.png)

*card-349* · 153 draw calls · 580565 triangles · clock 16.23 · clear

![ticket-060](ui9-hud/ticket-060.png)

*ticket-060* · 150 draw calls · 546050 triangles · clock 16.38 · clear

![ticket-end](ui9-hud/ticket-end.png)

*ticket-end* · 150 draw calls · 549741 triangles · clock 16.40 · clear

![down](ui9-hud/down.png)

*down* · 136 draw calls · 537645 triangles · clock 16.55 · clear

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: a notice fades in
- ok: and is gone
- ok: an objective goes out and the next comes in
- ok: old words out first
- ok: cash runs to its new value, quickly
- ok: the third lamp comes in
- ok: after the first two
- ok: and all go together
- ok: the card leaves
- ok: the ticket leaves
- ok: a respawn fades to black and back
- ok: a fade cut short lifts, and never stays black
- ok: no errors

### ui9-more

Captions, prompt, weapon, radio, shop: each changes by a short out and in, and nothing is left behind.

URL: `/?seed=1947&traffic=0&peds=0.2&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![gun](ui9-more/gun.png)

*gun* · 153 draw calls · 564059 triangles · clock 16.14 · clear

![dial-060](ui9-more/dial-060.png)

*dial-060* · 166 draw calls · 609650 triangles · clock 16.16 · clear

![dial](ui9-more/dial.png)

*dial* · 180 draw calls · 629407 triangles · clock 16.18 · clear

![shop](ui9-more/shop.png)

*shop* · 180 draw calls · 629407 triangles · clock 16.18 · clear

![shop-040](ui9-more/shop-040.png)

*shop-040* · 180 draw calls · 629407 triangles · clock 16.18 · clear

Player at end: mode driving, (-480, -209.81), -3 km/h, health 100, wanted 0, on Marine Drive.

- ok: a caption fades in, gives way to the next, and fades out
- ok: the pistol and its rounds
- ok: one weapon goes out and the next comes in
- ok: with its own rounds, though the number is the same
- ok: all at rest
- ok: no errors

### ui9-cost

HUD cost and writes per frame, standing still and driving; the price of one map picture.

URL: `/?seed=1947&traffic=0.3&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

Player at end: mode driving, (-481.74, -262.16), 58.5 km/h, health 100, wanted 0, on Marine Drive.

- ok: standing still: nothing written but the clock (and what people say), nothing measured
- ok: no errors

### view9-foot

First person on foot: eyes at the head, looking about, walking, sprinting, aiming; C goes round the views.

URL: `/?manual=1&seed=1947&traffic=0&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![idle](view9-foot/idle.png)

*idle* · 157 draw calls · 562804 triangles · clock 16.01 · clear

![down](view9-foot/down.png)

*down* · 113 draw calls · 461313 triangles · clock 16.06 · clear

![sprint](view9-foot/sprint.png)

*sprint* · 166 draw calls · 596420 triangles · clock 16.16 · clear

![aim](view9-foot/aim.png)

*aim* · 205 draw calls · 585230 triangles · clock 16.21 · clear

![third](view9-foot/third.png)

*third* · 152 draw calls · 567534 triangles · clock 16.24 · clear

Player at end: mode foot, (-494, -270.46), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: starts behind the player
- ok: C: the lens is at the eyes
- ok: at head height
- ok: turns with the hand
- ok: the body faces where one looks
- ok: looks down to the limit
- ok: and up to the limit
- ok: sprints
- ok: backs away without turning round
- ok: aims
- ok: fires
- ok: and back behind the player

### view9-wheel

First person at the wheel of each class of vehicle.

URL: `/?manual=1&seed=1947&traffic=0&peds=0.1&weather=clear&time=16&pos=marine-drive&cam=fp&hud=0&mute=1&nosave=1`

![sedan](view9-wheel/sedan.png)

*sedan* · 228 draw calls · 627173 triangles · clock 16.01 · clear

![taxi](view9-wheel/taxi.png)

*taxi* · 161 draw calls · 556258 triangles · clock 16.02 · clear

![auto](view9-wheel/auto.png)

*auto* · 161 draw calls · 545053 triangles · clock 16.04 · clear

![bike](view9-wheel/bike.png)

*bike* · 232 draw calls · 615300 triangles · clock 16.05 · clear

![scooter](view9-wheel/scooter.png)

*scooter* · 164 draw calls · 550908 triangles · clock 16.06 · clear

![bus](view9-wheel/bus.png)

*bus* · 163 draw calls · 574242 triangles · clock 16.07 · clear

![suv](view9-wheel/suv.png)

*suv* · 234 draw calls · 640893 triangles · clock 16.08 · clear

![police](view9-wheel/police.png)

*police* · 165 draw calls · 580546 triangles · clock 16.09 · clear

![van](view9-wheel/van.png)

*van* · 162 draw calls · 562588 triangles · clock 16.11 · clear

![sports](view9-wheel/sports.png)

*sports* · 233 draw calls · 638463 triangles · clock 16.12 · clear

![super1](view9-wheel/super1.png)

*super1* · 163 draw calls · 567626 triangles · clock 16.13 · clear

![boat](view9-wheel/boat.png)

*boat* · 160 draw calls · 554669 triangles · clock 16.14 · clear

![yacht](view9-wheel/yacht.png)

*yacht* · 232 draw calls · 634446 triangles · clock 16.15 · clear

Player at end: mode driving, (-480, -209.99), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the lens is inside the sedan
- ok: the lens is inside the taxi
- ok: the lens is inside the auto
- ok: the lens is inside the bike
- ok: the lens is inside the scooter
- ok: the lens is inside the bus
- ok: the lens is inside the suv
- ok: the lens is inside the police
- ok: the lens is inside the van
- ok: the lens is inside the sports
- ok: the lens is inside the super1
- ok: the lens is inside the boat
- ok: the lens is inside the yacht

### view9-drive

Driving in first person: the view stays in the body, free look comes back to the road, and the cost of it.

URL: `/?manual=1&seed=1947&traffic=0.5&peds=0.3&weather=clear&time=16&pos=marine-drive&cam=fp&mute=1&nosave=1`

![fast](view9-drive/fast.png)

*fast* · 223 draw calls · 763436 triangles · clock 16.07 · clear

![side](view9-drive/side.png)

*side* · 287 draw calls · 765447 triangles · clock 16.07 · clear

![third](view9-drive/third.png)

*third* · 241 draw calls · 703520 triangles · clock 16.14 · clear

Player at end: mode driving, (-481.26, -316.78), 94.5 km/h, health 100, wanted 0, on Marine Drive.

- ok: at speed the lens is still in the cabin
- ok: looks out of the side
- ok: and back to the road by itself
- ok: C goes back behind the car

### view9-keeps

The view survives getting in and out, bailing, dying and waking, a room, and a save.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&pos=promenade&cam=fp&mute=1&nosave=1`

![out](view9-keeps/out.png)

*out* · 191 draw calls · 593085 triangles · clock 16.05 · clear

![bail](view9-keeps/bail.png)

*bail* · 174 draw calls · 560283 triangles · clock 16.13 · clear

![dead](view9-keeps/dead.png)

*dead* · 167 draw calls · 548957 triangles · clock 16.19 · clear

![room](view9-keeps/room.png)

*room* · 27 draw calls · 135068 triangles · clock 16.28 · clear

Player at end: mode foot, (69.62, -123.5), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: out on foot, still first person
- ok: in again, without a jump
- ok: bailed out
- ok: dying has its own camera
- ok: awake again in first person
- ok: in a room
- ok: and out of it
- ok: the save keeps the view

### view9-train

First person in a local's coach.

URL: `/?manual=1&seed=1947&traffic=0&peds=0.2&weather=clear&time=12&pos=churchgate&cam=fp&mute=1&nosave=1`

![door](view9-train/door.png)

*door* · 261 draw calls · 875074 triangles · clock 12.02 · clear

![inside](view9-train/inside.png)

*inside* · 195 draw calls · 941014 triangles · clock 12.05 · clear

Player at end: mode train, (-305.98, -228.6), 0 km/h, health 100, wanted 0, on rail.

- ok: aboard, at the eyes
- ok: the look is free
- ok: C goes round the coach's views

### view9-seat

Seated on the Marine Drive wall: the view turns by exactly what the mouse does, in both views, and a click does not stand the player up.

URL: `/?manual=1&seed=1947&traffic=0&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![sea](view9-seat/sea.png)

*sea* · 84 draw calls · 295340 triangles · clock 16.35 · clear

![first](view9-seat/first.png)

*first* · 80 draw calls · 274472 triangles · clock 16.37 · clear

Player at end: mode foot, (-498.73, -261.41), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: still: the view turns by what the hand does and no more
- ok: right: the view turns by what the hand does and no more
- ok: up: the view turns by what the hand does and no more
- ok: down: the view turns by what the hand does and no more
- ok: flick: the view turns by what the hand does and no more
- ok: slant: the view turns by what the hand does and no more
- ok: the sea can be looked at
- ok: a click keeps the seat
- ok: first person, seated
- ok: first still: the view turns by what the hand does and no more
- ok: first right: the view turns by what the hand does and no more
- ok: first up: the view turns by what the hand does and no more
- ok: first down: the view turns by what the hand does and no more
- ok: first flick: the view turns by what the hand does and no more
- ok: first slant: the view turns by what the hand does and no more
- ok: a movement key stands up

### view9-smooth

Steady mouse, uneven frames, the real loop: every frame shows exactly the movement before it.

URL: `/?seed=1947&traffic=0&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: foot: the same turn for the same movement in every frame, however long
- ok: footFirst: the same turn for the same movement in every frame, however long
- ok: seated: the same turn for the same movement in every frame, however long
- ok: seated
- ok: car: the same turn for the same movement in every frame, however long
- ok: carFirst: the same turn for the same movement in every frame, however long

### view9-escape

Escape pauses, Escape again plays on; from a page of the menu it goes back to the front of the menu first.

URL: `/?seed=1947&traffic=0&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: Escape pauses
- ok: Escape again resumes
- ok: the city is running
- ok: held down it still pauses once
- ok: from a page: back to the front
- ok: then on with the game
- ok: from the map: back to the menu
- ok: and on


# Capture index — captures/round-9/rr3a

- Captured: 2027-01-02T05:11:05.587Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 20, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| menus | play | 152 | 575185 | 122 | 16.5 | 3.432 | 28 | 177 | 0 | pass |
| driven-m1 | play | 383 | 1015721 | stepped | – | 5.85 | 70 | 142 | 0 | pass |
| driven-m1-seed7 | play | 398 | 1009465 | stepped | – | 5.69 | 70 | 151 | 0 | pass |
| driven-m1-seed2026 | play | 394 | 1035005 | stepped | – | 4.703 | 69 | 144 | 0 | pass |
| driven-m2 | play | 390 | 970929 | stepped | – | 5.224 | 69 | 137 | 0 | pass |
| driven-m2-seed7 | play | 371 | 1051966 | stepped | – | 5.519 | 68 | 129 | 0 | pass |
| driven-m2-seed2026 | play | 389 | 944406 | stepped | – | 5.594 | 70 | 147 | 0 | pass |
| driven-m3 | play | 368 | 1318079 | stepped | – | 4.805 | 69 | 74 | 0 | pass |
| driven-m3-seed7 | play | 379 | 1082304 | stepped | – | 2.883 | 69 | 75 | 0 | pass |
| driven-m3-seed2026 | play | 387 | 1252424 | stepped | – | 3.025 | 69 | 66 | 0 | pass |
| driven-m4 | play | 392 | 986599 | stepped | – | 6.154 | 65 | 148 | 0 | pass |
| driven-m4-seed7 | play | 370 | 778680 | stepped | – | 6.839 | 69 | 134 | 0 | pass |
| driven-m4-seed2026 | play | 366 | 1086538 | stepped | – | 5.839 | 69 | 134 | 0 | pass |
| driven-m5 | play | 395 | 1193868 | stepped | – | 5.182 | 62 | 135 | 0 | pass |
| driven-m5-seed7 | play | 378 | 1388468 | stepped | – | 5.921 | 62 | 139 | 0 | pass |
| driven-m5-seed2026 | play | 403 | 1271763 | stepped | – | 6.555 | 62 | 141 | 0 | pass |
| driven-yacht | play | 284 | 845142 | stepped | – | 3.763 | 28 | 64 | 0 | pass |
| driven-m6 | play | 385 | 998226 | stepped | – | 8.929 | 70 | 143 | 0 | pass |
| driven-m7 | play | 387 | 1084959 | stepped | – | 5.009 | 53 | 146 | 0 | pass |
| radio-picker | play | 264 | 894024 | 71.9 | 27.6 | 2.287 | 29 | 159 | 0 | pass |

## Scenarios

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 119 draw calls · 502463 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 133 draw calls · 575185 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 119 draw calls · 502463 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 134 draw calls · 569351 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 133 draw calls · 569773 triangles · clock 21.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: Esc pauses
- ok: P resumes
- ok: M opens the map
- ok: a click sets a waypoint and the GPS draws a route
- ok: M closes the map

### driven-m1

Hot Tiffin driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1/en-route-0.png)

*en-route-0* · 237 draw calls · 813426 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 230 draw calls · 914278 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 257 draw calls · 1015721 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.2, -81.79), 5.8 km/h, health 62.85120000000005, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 187 draw calls · 756001 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 204 draw calls · 788555 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 262 draw calls · 1009465 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.72, -81.88), 5.4 km/h, health 93.13600000000001, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed2026

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed2026/en-route-0.png)

*en-route-0* · 196 draw calls · 744005 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed2026/en-route-2.png)

*en-route-2* · 245 draw calls · 1035005 triangles · clock 20.00 · haze

![end](driven-m1-seed2026/end.png)

*end* · 247 draw calls · 886003 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.32, -76.88), 6.6 km/h, health 80.78080000000003, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m2

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2/en-route-0.png)

*en-route-0* · 257 draw calls · 824633 triangles · clock 20.00 · haze

![en-route-2](driven-m2/en-route-2.png)

*en-route-2* · 177 draw calls · 606033 triangles · clock 20.00 · haze

![end](driven-m2/end.png)

*end* · 266 draw calls · 970929 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.86, -78.81), 4.1 km/h, health 25.973479479611715, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed7

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed7/en-route-0.png)

*en-route-0* · 188 draw calls · 588593 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed7/en-route-2.png)

*en-route-2* · 241 draw calls · 972262 triangles · clock 20.00 · haze

![end](driven-m2-seed7/end.png)

*end* · 274 draw calls · 1051966 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.79, -81.99), 6.1 km/h, health 41.05384, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed2026

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed2026/en-route-0.png)

*en-route-0* · 244 draw calls · 944406 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed2026/en-route-2.png)

*en-route-2* · 166 draw calls · 670712 triangles · clock 20.00 · haze

![end](driven-m2-seed2026/end.png)

*end* · 219 draw calls · 854279 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.72, -81.79), 4.3 km/h, health 42.706447388476974, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 239 draw calls · 819913 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 188 draw calls · 648772 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 220 draw calls · 1318079 triangles · clock 20.00 · haze

Player at end: mode foot, (-427.77, -690.25), 0 km/h, health 42.857200000000105, wanted 0, on plaza.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed7

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed7/en-route-0.png)

*en-route-0* · 272 draw calls · 912957 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed7/en-route-2.png)

*en-route-2* · 215 draw calls · 935687 triangles · clock 20.00 · haze

![end](driven-m3-seed7/end.png)

*end* · 187 draw calls · 1082304 triangles · clock 20.00 · haze

Player at end: mode foot, (-427.77, -690.25), 0 km/h, health 62.08938029710832, wanted 0, on plaza.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 278 draw calls · 991066 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 214 draw calls · 872622 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 266 draw calls · 1252424 triangles · clock 20.00 · haze

Player at end: mode foot, (-426.05, -686.69), 0 km/h, health 72.5440000000001, wanted 0, on plaza.

- ok: m3 is passed by driving, with no teleports

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 167 draw calls · 615411 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 263 draw calls · 986599 triangles · clock 20.00 · haze

![end](driven-m4/end.png)

*end* · 180 draw calls · 518246 triangles · clock 20.00 · haze

Player at end: mode driving, (156.09, 693.2), 3 km/h, health 82.93175000000035, wanted 1, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 207 draw calls · 778680 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 148 draw calls · 448732 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 206 draw calls · 643642 triangles · clock 20.00 · haze

Player at end: mode driving, (156.16, 693.2), 2.8 km/h, health 85.08505196328807, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 208 draw calls · 801559 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 265 draw calls · 1086538 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 167 draw calls · 501454 triangles · clock 20.00 · haze

Player at end: mode driving, (156.11, 693.3), 3.1 km/h, health 88.55234374968339, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m5

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5/en-route-0.png)

*en-route-0* · 303 draw calls · 1193868 triangles · clock 20.00 · haze

![en-route-2](driven-m5/en-route-2.png)

*en-route-2* · 169 draw calls · 546100 triangles · clock 20.00 · haze

![end](driven-m5/end.png)

*end* · 252 draw calls · 876145 triangles · clock 20.00 · haze

Player at end: mode driving, (-311.54, -77.07), 3.7 km/h, health 96.90856459197686, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed7

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed7/en-route-0.png)

*en-route-0* · 312 draw calls · 1388468 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed7/en-route-2.png)

*en-route-2* · 171 draw calls · 547543 triangles · clock 20.00 · haze

![end](driven-m5-seed7/end.png)

*end* · 258 draw calls · 955563 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.04, -81.58), 5.7 km/h, health 75, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed2026

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed2026/en-route-0.png)

*en-route-0* · 315 draw calls · 1271763 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed2026/en-route-2.png)

*en-route-2* · 132 draw calls · 399535 triangles · clock 20.00 · haze

![end](driven-m5-seed2026/end.png)

*end* · 220 draw calls · 861308 triangles · clock 20.00 · haze

Player at end: mode driving, (-311.46, -77.38), 4 km/h, health 69.65056088040966, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.3&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 154 draw calls · 591298 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 284 draw calls · 845142 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 284 draw calls · 845142 triangles · clock 20.00 · haze

Player at end: mode foot, (446.94, -262.2), 0 km/h, health 100, wanted 2, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

### driven-m6

m6_maproom driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m6/en-route-0.png)

*en-route-0* · 235 draw calls · 807801 triangles · clock 20.00 · haze

![en-route-2](driven-m6/en-route-2.png)

*en-route-2* · 174 draw calls · 586389 triangles · clock 20.00 · haze

![end](driven-m6/end.png)

*end* · 255 draw calls · 998226 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.09, -81.95), 0 km/h, health 92.79279999999999, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports

### driven-m7

m7_ice driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=gateway&mute=1&nosave=1`

![en-route-0](driven-m7/en-route-0.png)

*en-route-0* · 193 draw calls · 737114 triangles · clock 20.00 · haze

![en-route-2](driven-m7/en-route-2.png)

*en-route-2* · 330 draw calls · 1084959 triangles · clock 20.00 · haze

![end](driven-m7/end.png)

*end* · 210 draw calls · 759294 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.12, -76.29), 2.4 km/h, health 73.83840369851987, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports

### radio-picker

The dial at the wheel (comma, full stop, N, 0) and the Radio page of the pause menu.

URL: `/?seed=1947&freeze=1&pos=flora&time=20&traffic=0.3&mute=1&nosave=1`

![dial](radio-picker/dial.png)

*dial* · 232 draw calls · 873825 triangles · clock 20.00 · haze

![picker](radio-picker/picker.png)

*picker* · 206 draw calls · 820079 triangles · clock 20.00 · haze

![radio-page](radio-picker/radio-page.png)

*radio-page* · 235 draw calls · 887624 triangles · clock 20.00 · haze

![people](radio-picker/people.png)

*people* · 207 draw calls · 823477 triangles · clock 20.00 · haze

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: . tunes up
- ok: , tunes down
- ok: N lists every station
- ok: 0 is off
- ok: a click on the page tunes in
- ok: the People page lists the cast
- ok: the HUD names the station


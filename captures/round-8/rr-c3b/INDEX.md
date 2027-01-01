# Capture index — captures/round-8/rr-c3b

- Captured: 2026-12-31T23:50:09.402Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 4, failed gates: 1
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| driven-m4 | play | 356 | 820289 | stepped | – | 5.66 | 68 | 130 | 0 | pass |
| driven-m4-seed7 | play | 374 | 999944 | stepped | – | 2.986 | 24 | 118 | 0 | pass |
| driven-m4-seed2026 | play | 365 | 899414 | stepped | – | 3.88 | 33 | 155 | 0 | FAIL |
| driven-m7 | play | 390 | 1268800 | stepped | – | 3.693 | 61 | 171 | 0 | pass |

## Scenarios

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 200 draw calls · 820289 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 183 draw calls · 634753 triangles · clock 20.00 · haze

![end](driven-m4/end.png)

*end* · 172 draw calls · 576877 triangles · clock 20.00 · haze

Player at end: mode driving, (153.47, 696.29), 5.6 km/h, health 85.5939176703733, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 197 draw calls · 827636 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 238 draw calls · 999944 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 180 draw calls · 621744 triangles · clock 20.00 · haze

Player at end: mode driving, (155.9, 698.67), 8.3 km/h, health 74.53124559958465, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 210 draw calls · 846481 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 220 draw calls · 898129 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 209 draw calls · 899414 triangles · clock 20.00 · haze

Player at end: mode dead, (170.76, 192.19), 0 km/h, health 0, wanted 5, on Shahid Bhagat Singh Road.

- FAILED: m4 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m4 is passed by driving, with no teleports

### driven-m7

m7_ice driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=gateway&mute=1&nosave=1`

![en-route-0](driven-m7/en-route-0.png)

*en-route-0* · 304 draw calls · 1268800 triangles · clock 20.00 · haze

![en-route-2](driven-m7/en-route-2.png)

*en-route-2* · 185 draw calls · 910793 triangles · clock 20.00 · haze

![end](driven-m7/end.png)

*end* · 217 draw calls · 848609 triangles · clock 20.00 · haze

Player at end: mode driving, (-313.93, -79.02), 0 km/h, health 50.76679660713968, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports


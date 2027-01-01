# Capture index — captures/round-8/rr-c3a

- Captured: 2026-12-31T23:47:45.846Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 3, failed gates: 2
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| mission-m4_heist-pass | play | 312 | 513354 | stepped | – | 1.051 | 8 | 4 | 0 | pass |
| driven-m1-seed7 | play | 363 | 1091602 | stepped | – | 7.336 | 68 | 171 | 0 | FAIL |
| driven-m3-seed2026 | play | 373 | 1034292 | stepped | – | 5.034 | 58 | 205 | 0 | FAIL |

## Scenarios

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 146 draw calls · 513354 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 111 draw calls · 279355 triangles · clock 20.00 · haze

Player at end: mode driving, (151.96, 699.1), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 251 draw calls · 939423 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 212 draw calls · 889595 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 232 draw calls · 1091602 triangles · clock 20.00 · haze

Player at end: mode foot, (129.73, -265.78), 0.5 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- FAILED: m1 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m1 is passed by driving, with no teleports

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 286 draw calls · 1034292 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 211 draw calls · 828899 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 201 draw calls · 717898 triangles · clock 20.00 · haze

Player at end: mode foot, (-304.65, -172.01), 0 km/h, health 53.66800000000011, wanted 0, on plaza.

- FAILED: m3 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m3 is passed by driving, with no teleports


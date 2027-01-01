# Capture index — captures/round-8/rr-a

- Captured: 2026-12-31T23:27:10.028Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 1, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| hill8-enter | hill8 | 110 | 348707 | 125 | 8.1 | 0.709 | 8 | 0 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| hill8-enter | in | 24 | seconds: 2.6; distanceM: 9.5; topKmh: 23.4; moved: true; modes: driving; zeroTo40s: null; zeroTo60s: null; zeroTo100s: null |

## Scenarios

### hill8-enter

URL: `/?seed=1947&freeze=1&hud=0&pos=mansion_1&time=17.5&weather=clear&veh=sedan&traffic=0&peds=0&mute=1&nosave=1`

![inside](hill8-enter/inside.png)

*inside* · 88 draw calls · 348707 triangles · clock 17.50 · clear

Player at end: mode driving, (-1041.5, -994.45), 0 km/h, health 100, wanted 0, on Ridge Road.

- ok: driven in through the open gate


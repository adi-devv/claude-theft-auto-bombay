# Capture index — captures/tmp-orch

- Captured: 2026-12-26T17:06:17.575Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 6, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| play-default-start | integ | 273 | 832751 | 142.9 | 14 | 1.347 | 12 | 90 | 0 | pass |
| play-walk-promenade | integ | 553 | 804913 | 140.8 | 14 | 1.309 | 8 | 87 | 0 | pass |
| play-drive-taxi-night | integ | 251 | 909560 | 140.8 | 14 | 1.265 | 6 | 55 | 0 | pass |
| play-drive-rain | integ | 226 | 1234138 | 71.9 | 20.9 | 1.648 | 18 | 64 | 0 | pass |
| play-police-siren | integ | 562 | 796741 | 72.5 | 14 | 1.362 | 11 | 90 | 0 | pass |
| play-storm-causeway | integ | 210 | 550665 | 71.9 | 14 | 1.168 | 10 | 43 | 0 | pass |

## Scenarios

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 234 draw calls · 769109 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 198 draw calls · 710495 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 229 draw calls · 804913 triangles · clock 18.58 · clear

Player at end: mode foot, (-494.25, -288.95), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 238 draw calls · 909560 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 193 draw calls · 658621 triangles · clock 21.18 · clear

Player at end: mode driving, (-496.19, -383.04), -2.2 km/h, health 78.27958180489824, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 207 draw calls · 1134982 triangles · clock 20.59 · rain

Player at end: mode driving, (-4.67, -6.93), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 238 draw calls · 796741 triangles · clock 22.05 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 237 draw calls · 759105 triangles · clock 22.06 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 138 draw calls · 462617 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.


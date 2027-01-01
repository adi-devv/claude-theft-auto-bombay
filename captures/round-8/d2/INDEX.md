# Capture index — captures/round-8/d2

- Captured: 2026-12-31T23:24:11.026Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 8, failed gates: 4
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| traffic8-evening-1-1947 | traffic8 | 325 | 912072 | stepped | – | 8.387 | 70 | 145 | 0 | FAIL |
| traffic8-noon-2-7 | traffic8 | 304 | 656624 | stepped | – | 5.194 | 35 | 150 | 0 | FAIL |
| traffic8-night-1-7 | traffic8 | 305 | 718198 | stepped | – | 1.192 | 19 | 32 | 0 | FAIL |
| traffic8-night-2-2026 | traffic8 | 299 | 580859 | stepped | – | 1.443 | 19 | 51 | 0 | FAIL |
| traffic8-drive-marine-1947 | traffic8 | 357 | 755510 | stepped | – | 7.285 | 70 | 76 | 0 | pass |
| traffic8-drive-karve-7 | traffic8 | 328 | 846153 | stepped | – | 6.145 | 59 | 146 | 0 | pass |
| traffic8-drive-fort-2026 | traffic8 | 336 | 711587 | stepped | – | 7.326 | 21 | 26 | 0 | pass |
| traffic8-hill-7 | traffic8 | 212 | 701694 | stepped | – | 4.135 | 53 | 78 | 0 | pass |

## Scenarios

### traffic8-evening-1-1947

Standing for a minute at each of sixteen places at 18.5 h, seed 1947: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-evening-1-1947/end.png)

*end* · 228 draw calls · 912072 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- FAILED: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about six vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)

### traffic8-noon-2-7

Standing for a minute at each of sixteen places at 13 h, seed 7: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=7&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-noon-2-7/end.png)

*end* · 192 draw calls · 656624 triangles · clock 13.00 · clear

Player at end: mode foot, (30.73, 509.33), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- FAILED: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about six vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)

### traffic8-night-1-7

Standing for a minute at each of sixteen places at 3 h, seed 7: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=7&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-night-1-7/end.png)

*end* · 210 draw calls · 718198 triangles · clock 3.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- FAILED: about three vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: about three vehicles or more on the move each way on every main road

### traffic8-night-2-2026

Standing for a minute at each of sixteen places at 3 h, seed 2026: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=2026&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-night-2-2026/end.png)

*end* · 207 draw calls · 580859 triangles · clock 3.00 · clear

Player at end: mode foot, (30.73, 509.33), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- FAILED: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about three vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)

### traffic8-drive-marine-1947

Driving at 40 km/h there and back at 18.5 h: traffic goes along and comes the other way.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-drive-marine-1947/end.png)

*end* · 214 draw calls · 755510 triangles · clock 18.50 · clear

Player at end: mode driving, (-467.09, -177.47), 23.7 km/h, health 100, wanted 0, on Marine Drive.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: the car did drive along the road
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-drive-karve-7

Driving at 40 km/h there and back at 13 h: traffic goes along and comes the other way.

URL: `/?manual=1&seed=7&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-drive-karve-7/end.png)

*end* · 211 draw calls · 846153 triangles · clock 13.00 · clear

Player at end: mode driving, (-233.92, -103.67), 30.8 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: the car did drive along the road
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-drive-fort-2026

Driving at 40 km/h there and back at 3 h: traffic goes along and comes the other way.

URL: `/?manual=1&seed=2026&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-drive-fort-2026/end.png)

*end* · 188 draw calls · 711587 triangles · clock 3.00 · clear

Player at end: mode driving, (108.42, -228.63), 39.9 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: the car did drive along the road
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-hill-7

Standing for a minute on each of the Malabar Hill roads at 13 h.

URL: `/?manual=1&seed=7&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-hill-7/end.png)

*end* · 133 draw calls · 701694 triangles · clock 13.00 · clear

Player at end: mode foot, (-1099.94, -831.91), 0 km/h, health 100, wanted 0, on Mount Pleasant Road.

- ok: the hill roads are on the map
- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about six vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds


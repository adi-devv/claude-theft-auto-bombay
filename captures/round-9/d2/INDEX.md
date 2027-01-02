# Capture index — captures/round-9/d2

- Captured: 2027-01-02T00:00:06.260Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 8, failed gates: 1
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| traffic8-morning-1-1947 | traffic8 | 352 | 1005122 | stepped | – | 4.204 | 70 | 117 | 0 | FAIL |
| traffic8-evening-1-1947 | traffic8 | 345 | 1058172 | stepped | – | 4.689 | 70 | 147 | 0 | pass |
| traffic8-evening-2-1947 | traffic8 | 358 | 795533 | stepped | – | 2.719 | 37 | 159 | 0 | pass |
| traffic8-noon-2-7 | traffic8 | 307 | 852742 | stepped | – | 2.229 | 36 | 149 | 0 | pass |
| traffic8-night-1-2026 | traffic8 | 310 | 714107 | stepped | – | 0.676 | 19 | 26 | 0 | pass |
| traffic8-drive-marine-1947 | traffic8 | 357 | 817578 | stepped | – | 4.585 | 70 | 127 | 0 | pass |
| traffic8-drive-fort-7 | traffic8 | 360 | 884616 | stepped | – | 4.574 | 70 | 128 | 0 | pass |
| traffic8-hill-2026 | traffic8 | 234 | 672100 | stepped | – | 0.422 | 16 | 19 | 0 | pass |

## Scenarios

### traffic8-morning-1-1947

Standing for a minute at each of sixteen places at 9 h, seed 1947: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=1947&pos=churchgate&time=9&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-morning-1-1947/end.png)

*end* · 267 draw calls · 1005122 triangles · clock 9.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- FAILED: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about six vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)

### traffic8-evening-1-1947

Standing for a minute at each of sixteen places at 18.5 h, seed 1947: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-evening-1-1947/end.png)

*end* · 275 draw calls · 1058172 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about six vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-evening-2-1947

Standing for a minute at each of sixteen places at 18.5 h, seed 1947: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-evening-2-1947/end.png)

*end* · 219 draw calls · 795533 triangles · clock 18.50 · clear

Player at end: mode foot, (30.73, 509.33), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about six vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-noon-2-7

Standing for a minute at each of sixteen places at 13 h, seed 7: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=7&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-noon-2-7/end.png)

*end* · 241 draw calls · 852742 triangles · clock 13.00 · clear

Player at end: mode foot, (30.73, 509.33), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about six vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-night-1-2026

Standing for a minute at each of sixteen places at 3 h, seed 2026: traffic both ways on every street within 150 m.

URL: `/?manual=1&seed=2026&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-night-1-2026/end.png)

*end* · 223 draw calls · 714107 triangles · clock 3.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about three vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-drive-marine-1947

Driving at 40 km/h there and back at 18.5 h: traffic goes along and comes the other way.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-drive-marine-1947/end.png)

*end* · 219 draw calls · 817578 triangles · clock 18.50 · clear

Player at end: mode driving, (-470.24, -219.47), 34.3 km/h, health 100, wanted 0, on Marine Drive.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: the car did drive along the road
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-drive-fort-7

Driving at 40 km/h there and back at 13 h: traffic goes along and comes the other way.

URL: `/?manual=1&seed=7&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-drive-fort-7/end.png)

*end* · 240 draw calls · 884616 triangles · clock 13.00 · clear

Player at end: mode driving, (169.16, -352.88), 15.7 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: the car did drive along the road
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds

### traffic8-hill-2026

Standing for a minute on each of the Malabar Hill roads at 3 h.

URL: `/?manual=1&seed=2026&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic8-hill-2026/end.png)

*end* · 127 draw calls · 672100 triangles · clock 3.00 · clear

Player at end: mode foot, (-1101, -831.65), 0 km/h, health 100, wanted 0, on Mount Pleasant Road.

- ok: the hill roads are on the map
- ok: the busier direction of every street carries at most twice the quieter (or one vehicle more, where there are only a few)
- ok: no street is without traffic one way
- ok: about three vehicles or more on the move each way on every main road
- ok: no street, back lanes included, is empty one way for a whole minute
- ok: both directions are there three seconds after arriving
- ok: taxis plenty, two-wheelers about, at most one autorickshaw in eight
- ok: the vehicle cap holds


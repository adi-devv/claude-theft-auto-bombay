# Capture index — captures/round-9/rr1a

- Captured: 2027-01-02T04:02:27.830Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 12, failed gates: 3
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| traffic9-marine-1947 | traffic9 | 361 | 1214176 | stepped | – | 4.649 | 70 | 145 | 0 | FAIL |
| traffic9-lines-noon-1947 | traffic9 | 351 | 1041010 | stepped | – | 4.273 | 70 | 105 | 0 | pass |
| traffic9-lines-evening-1947 | traffic9 | 353 | 992817 | stepped | – | 4.295 | 70 | 139 | 0 | pass |
| traffic9-lines-night-1947 | traffic9 | 325 | 767219 | stepped | – | 0.724 | 19 | 27 | 0 | pass |
| traffic9-marine-7 | traffic9 | 367 | 1263358 | stepped | – | 5.042 | 70 | 139 | 0 | FAIL |
| traffic9-lines-noon-7 | traffic9 | 333 | 1049491 | stepped | – | 4.114 | 70 | 109 | 0 | pass |
| traffic9-lines-evening-7 | traffic9 | 324 | 1123231 | stepped | – | 4.99 | 70 | 146 | 0 | pass |
| traffic9-lines-night-7 | traffic9 | 316 | 774231 | stepped | – | 0.791 | 19 | 30 | 0 | pass |
| traffic9-marine-2026 | traffic9 | 367 | 1206227 | stepped | – | 5.201 | 70 | 143 | 0 | FAIL |
| traffic9-lines-noon-2026 | traffic9 | 333 | 1019917 | stepped | – | 4.29 | 70 | 113 | 0 | pass |
| traffic9-lines-evening-2026 | traffic9 | 323 | 1018729 | stepped | – | 4.475 | 70 | 136 | 0 | pass |
| traffic9-lines-night-2026 | traffic9 | 306 | 779203 | stepped | – | 0.749 | 19 | 27 | 0 | pass |

## Scenarios

### traffic9-marine-1947

Evening on Marine Drive, seed 1947: a minute at four places, from both footpaths and looking both ways. Both carriageways are busy in every frame.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![ncpa-city](traffic9-marine-1947/ncpa-city.png)

*ncpa-city* · 296 draw calls · 959424 triangles · clock 18.50 · clear

![ncpa-promenade](traffic9-marine-1947/ncpa-promenade.png)

*ncpa-promenade* · 147 draw calls · 505470 triangles · clock 18.50 · clear

![mid-city](traffic9-marine-1947/mid-city.png)

*mid-city* · 202 draw calls · 619882 triangles · clock 18.50 · clear

![mid-promenade](traffic9-marine-1947/mid-promenade.png)

*mid-promenade* · 242 draw calls · 1049976 triangles · clock 18.50 · clear

![vn-city](traffic9-marine-1947/vn-city.png)

*vn-city* · 222 draw calls · 849709 triangles · clock 18.50 · clear

![vn-promenade](traffic9-marine-1947/vn-promenade.png)

*vn-promenade* · 201 draw calls · 688651 triangles · clock 18.50 · clear

![north-city](traffic9-marine-1947/north-city.png)

*north-city* · 301 draw calls · 1214176 triangles · clock 18.50 · clear

![north-promenade](traffic9-marine-1947/north-promenade.png)

*north-promenade* · 172 draw calls · 778691 triangles · clock 18.50 · clear

![critic](traffic9-marine-1947/critic.png)

*critic* · 269 draw calls · 1006035 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: never fewer than two vehicles in the picture in either carriageway (one at NCPA, where the road ends 50 m on)
- FAILED: usually five or more in the picture in each carriageway
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: usually five or more in the picture in each carriageway

### traffic9-lines-noon-1947

Vehicles past a line in a minute on six other main roads at 13 h, seed 1947.

URL: `/?manual=1&seed=1947&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-noon-1947/end.png)

*end* · 299 draw calls · 1041010 triangles · clock 13.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-evening-1947

Vehicles past a line in a minute on six other main roads at 18.5 h, seed 1947.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-evening-1947/end.png)

*end* · 261 draw calls · 992817 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-night-1947

Vehicles past a line in a minute on six other main roads at 3 h, seed 1947.

URL: `/?manual=1&seed=1947&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-night-1947/end.png)

*end* · 260 draw calls · 767219 triangles · clock 3.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-marine-7

Evening on Marine Drive, seed 7: a minute at four places, from both footpaths and looking both ways. Both carriageways are busy in every frame.

URL: `/?manual=1&seed=7&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![ncpa-city](traffic9-marine-7/ncpa-city.png)

*ncpa-city* · 317 draw calls · 1041945 triangles · clock 18.50 · clear

![ncpa-promenade](traffic9-marine-7/ncpa-promenade.png)

*ncpa-promenade* · 155 draw calls · 534674 triangles · clock 18.50 · clear

![mid-city](traffic9-marine-7/mid-city.png)

*mid-city* · 210 draw calls · 711097 triangles · clock 18.50 · clear

![mid-promenade](traffic9-marine-7/mid-promenade.png)

*mid-promenade* · 239 draw calls · 1026351 triangles · clock 18.50 · clear

![vn-city](traffic9-marine-7/vn-city.png)

*vn-city* · 227 draw calls · 896168 triangles · clock 18.50 · clear

![vn-promenade](traffic9-marine-7/vn-promenade.png)

*vn-promenade* · 210 draw calls · 750440 triangles · clock 18.50 · clear

![north-city](traffic9-marine-7/north-city.png)

*north-city* · 302 draw calls · 1263358 triangles · clock 18.50 · clear

![north-promenade](traffic9-marine-7/north-promenade.png)

*north-promenade* · 184 draw calls · 840779 triangles · clock 18.50 · clear

![critic](traffic9-marine-7/critic.png)

*critic* · 290 draw calls · 1092424 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- FAILED: never fewer than two vehicles in the picture in either carriageway (one at NCPA, where the road ends 50 m on)
- FAILED: usually five or more in the picture in each carriageway
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: never fewer than two vehicles in the picture in either carriageway (one at NCPA, where the road ends 50 m on)
- **GATE FAILED**: assert failed: usually five or more in the picture in each carriageway

### traffic9-lines-noon-7

Vehicles past a line in a minute on six other main roads at 13 h, seed 7.

URL: `/?manual=1&seed=7&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-noon-7/end.png)

*end* · 292 draw calls · 1049491 triangles · clock 13.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-evening-7

Vehicles past a line in a minute on six other main roads at 18.5 h, seed 7.

URL: `/?manual=1&seed=7&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-evening-7/end.png)

*end* · 279 draw calls · 1123231 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-night-7

Vehicles past a line in a minute on six other main roads at 3 h, seed 7.

URL: `/?manual=1&seed=7&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-night-7/end.png)

*end* · 261 draw calls · 774231 triangles · clock 3.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-marine-2026

Evening on Marine Drive, seed 2026: a minute at four places, from both footpaths and looking both ways. Both carriageways are busy in every frame.

URL: `/?manual=1&seed=2026&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![ncpa-city](traffic9-marine-2026/ncpa-city.png)

*ncpa-city* · 319 draw calls · 1074495 triangles · clock 18.50 · clear

![ncpa-promenade](traffic9-marine-2026/ncpa-promenade.png)

*ncpa-promenade* · 150 draw calls · 497768 triangles · clock 18.50 · clear

![mid-city](traffic9-marine-2026/mid-city.png)

*mid-city* · 212 draw calls · 711933 triangles · clock 18.50 · clear

![mid-promenade](traffic9-marine-2026/mid-promenade.png)

*mid-promenade* · 232 draw calls · 936060 triangles · clock 18.50 · clear

![vn-city](traffic9-marine-2026/vn-city.png)

*vn-city* · 224 draw calls · 908771 triangles · clock 18.50 · clear

![vn-promenade](traffic9-marine-2026/vn-promenade.png)

*vn-promenade* · 219 draw calls · 780301 triangles · clock 18.50 · clear

![north-city](traffic9-marine-2026/north-city.png)

*north-city* · 290 draw calls · 1206227 triangles · clock 18.50 · clear

![north-promenade](traffic9-marine-2026/north-promenade.png)

*north-promenade* · 170 draw calls · 781262 triangles · clock 18.50 · clear

![critic](traffic9-marine-2026/critic.png)

*critic* · 273 draw calls · 1018749 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: never fewer than two vehicles in the picture in either carriageway (one at NCPA, where the road ends 50 m on)
- FAILED: usually five or more in the picture in each carriageway
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: usually five or more in the picture in each carriageway

### traffic9-lines-noon-2026

Vehicles past a line in a minute on six other main roads at 13 h, seed 2026.

URL: `/?manual=1&seed=2026&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-noon-2026/end.png)

*end* · 297 draw calls · 1019917 triangles · clock 13.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-evening-2026

Vehicles past a line in a minute on six other main roads at 18.5 h, seed 2026.

URL: `/?manual=1&seed=2026&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-evening-2026/end.png)

*end* · 271 draw calls · 1018729 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-night-2026

Vehicles past a line in a minute on six other main roads at 3 h, seed 2026.

URL: `/?manual=1&seed=2026&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-night-2026/end.png)

*end* · 269 draw calls · 779203 triangles · clock 3.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds


# Capture index — captures/round-9/rr2b

- Captured: 2027-01-02T04:11:52.951Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 27, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| wanted-arrest | life | 304 | 979086 | stepped | – | 4.801 | 70 | 149 | 0 | pass |
| wanted-escape | life | 274 | 796577 | stepped | – | 3.742 | 40 | 173 | 0 | pass |
| wanted-lethal-3 | life | 284 | 839977 | stepped | – | 3.272 | 27 | 195 | 0 | pass |
| wanted-lethal-4 | life | 290 | 912546 | stepped | – | 3.351 | 24 | 212 | 0 | pass |
| wanted-lethal-5 | life | 281 | 866330 | stepped | – | 4.31 | 28 | 195 | 0 | pass |
| wanted-2 | life | 299 | 907271 | stepped | – | 5.695 | 69 | 230 | 0 | pass |
| wanted-3 | life | 307 | 873299 | stepped | – | 2.386 | 24 | 90 | 0 | pass |
| wanted-5 | life | 316 | 972351 | stepped | – | 3.194 | 20 | 107 | 0 | pass |
| wanted-chase | life | 314 | 801699 | stepped | – | 2.703 | 19 | 85 | 0 | pass |
| chase7-3-marine-1947 | life7 | 307 | 826604 | stepped | – | 5.29 | 49 | 141 | 0 | pass |
| chase7-4-marine-1947 | life7 | 328 | 832591 | stepped | – | 3.128 | 22 | 127 | 0 | pass |
| chase7-5-marine-1947 | life7 | 323 | 868591 | stepped | – | 3.803 | 23 | 132 | 0 | pass |
| chase7-3-marine-7 | life7 | 321 | 936125 | stepped | – | 6.047 | 56 | 135 | 0 | pass |
| chase7-4-marine-7 | life7 | 335 | 988889 | stepped | – | 4.674 | 43 | 137 | 0 | pass |
| chase7-5-marine-7 | life7 | 324 | 943976 | stepped | – | 3.921 | 26 | 121 | 0 | pass |
| chase7-3-marine-2026 | life7 | 322 | 822284 | stepped | – | 7.063 | 57 | 141 | 0 | pass |
| chase7-4-marine-2026 | life7 | 320 | 899258 | stepped | – | 3.717 | 25 | 143 | 0 | pass |
| chase7-5-marine-2026 | life7 | 313 | 925169 | stepped | – | 3.19 | 27 | 168 | 0 | pass |
| chase7-3-fort-1947 | life7 | 310 | 974633 | stepped | – | 4.017 | 20 | 168 | 0 | pass |
| chase7-4-fort-1947 | life7 | 310 | 1105432 | stepped | – | 3.011 | 20 | 79 | 0 | pass |
| chase7-5-fort-1947 | life7 | 323 | 1047381 | stepped | – | 2.936 | 20 | 113 | 0 | pass |
| chase7-3-fort-7 | life7 | 321 | 905943 | stepped | – | 2.687 | 26 | 84 | 0 | pass |
| chase7-4-fort-7 | life7 | 321 | 972097 | stepped | – | 2.482 | 22 | 74 | 0 | pass |
| chase7-5-fort-7 | life7 | 321 | 1098726 | stepped | – | 2.423 | 21 | 87 | 0 | pass |
| chase7-3-fort-2026 | life7 | 330 | 984245 | stepped | – | 3.674 | 24 | 204 | 0 | pass |
| chase7-4-fort-2026 | life7 | 330 | 947068 | stepped | – | 2.267 | 16 | 41 | 0 | pass |
| chase7-5-fort-2026 | life7 | 330 | 951510 | stepped | – | 2.321 | 21 | 58 | 0 | pass |

## Scenarios

### wanted-arrest

One star: constables on foot come and arrest a player who stands still.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![arrest](wanted-arrest/arrest.png)

*arrest* · 287 draw calls · 979086 triangles · clock 17.30 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: officers on foot, no cars at one star
- ok: the player is arrested
- ok: the slate is clean afterwards

### wanted-escape

Out of sight, the search winds down.

URL: `/?manual=1&pos=oval&time=15&mute=1&nosave=1`

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: searching, then clear
- ok: losing one star takes about 40 s, not a moment

### wanted-lethal-3

Standing still at 3 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-3](wanted-lethal-3/lethal-3.png)

*lethal-3* · 225 draw calls · 839977 triangles · clock 13.41 · haze

Player at end: mode dead, (-30.79, 0.33), 0 km/h, health 0, wanted 3, on Veer Nariman Road.

- ok: dead within 40 s of the first shot

### wanted-lethal-4

Standing still at 4 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-4](wanted-lethal-4/lethal-4.png)

*lethal-4* · 237 draw calls · 912546 triangles · clock 13.48 · haze

Player at end: mode dead, (-29.39, 0.98), 0 km/h, health 0, wanted 4, on Veer Nariman Road.

- ok: dead within 20 s of the first shot

### wanted-lethal-5

Standing still at 5 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-5](wanted-lethal-5/lethal-5.png)

*lethal-5* · 210 draw calls · 866330 triangles · clock 13.29 · haze

Player at end: mode dead, (-29.46, 0.75), 0 km/h, health 0, wanted 5, on Veer Nariman Road.

- ok: dead within 8 s of the first shot

### wanted-2

Two stars: officers hold fire on an unarmed player who stands still, and shoot at one who is armed.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

Player at end: mode foot, (-29.44, 1.16), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: fire only at an armed or fleeing player

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 234 draw calls · 873299 triangles · clock 19.52 · haze

![chase-3](wanted-3/chase-3.png)

*chase-3* · 197 draw calls · 717882 triangles · clock 20.31 · haze

Player at end: mode driving, (158.94, -597.19), 61.3 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds
- ok: alive and still wanted for the picture
- ok: at the wheel: patrol cars ram

### wanted-5

Standing one's ground at 5 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-5](wanted-5/stars-5.png)

*stars-5* · 233 draw calls · 903120 triangles · clock 19.52 · haze

![chase-5](wanted-5/chase-5.png)

*chase-5* · 219 draw calls · 972351 triangles · clock 20.31 · haze

Player at end: mode driving, (65.81, -160.16), 63.1 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds
- ok: alive and still wanted for the picture
- ok: marked cars with lit beacons and a roadblock are in the picture
- ok: at the wheel: patrol cars ram

### wanted-chase

Four stars at the wheel: pursuit, an armed van and a roadblock ahead.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![chase](wanted-chase/chase.png)

*chase* · 206 draw calls · 801699 triangles · clock 19.72 · haze

Player at end: mode driving, (134.42, -310.48), 67.1 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out
- ok: patrol cars ram

### chase7-3-marine-1947

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-1947/contact.png)

*contact* · 220 draw calls · 826604 triangles · clock 19.15 · haze

Player at end: mode driving, (-479.35, -84.79), 28 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-1947

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-1947/in-view.png)

*in-view* · 214 draw calls · 832591 triangles · clock 19.14 · haze

![late](chase7-4-marine-1947/late.png)

*late* · 188 draw calls · 676254 triangles · clock 19.47 · haze

Player at end: mode driving, (-483.93, -193.39), 4.9 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-1947

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-1947/in-view.png)

*in-view* · 219 draw calls · 868591 triangles · clock 19.14 · haze

![late](chase7-5-marine-1947/late.png)

*late* · 201 draw calls · 829207 triangles · clock 19.47 · haze

Player at end: mode driving, (-485.72, -229.31), -1.9 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-marine-7

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-7/contact.png)

*contact* · 233 draw calls · 936125 triangles · clock 19.14 · haze

Player at end: mode driving, (-479.46, -79.45), 24.3 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-7

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-7/in-view.png)

*in-view* · 225 draw calls · 901137 triangles · clock 19.14 · haze

![late](chase7-4-marine-7/late.png)

*late* · 235 draw calls · 988889 triangles · clock 19.47 · haze

Player at end: mode driving, (-481.23, -149.43), 0 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-7

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-7/in-view.png)

*in-view* · 227 draw calls · 943976 triangles · clock 19.14 · haze

![late](chase7-5-marine-7/late.png)

*late* · 190 draw calls · 714135 triangles · clock 19.47 · haze

Player at end: mode driving, (-488.74, -225.25), 15.6 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-marine-2026

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-2026/contact.png)

*contact* · 226 draw calls · 822284 triangles · clock 19.14 · haze

Player at end: mode driving, (-481.51, -85.24), 21.3 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-2026

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-2026/in-view.png)

*in-view* · 222 draw calls · 899258 triangles · clock 19.14 · haze

![late](chase7-4-marine-2026/late.png)

*late* · 194 draw calls · 703664 triangles · clock 19.47 · haze

Player at end: mode driving, (-486.1, -276.72), 61.2 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-2026

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-2026/in-view.png)

*in-view* · 223 draw calls · 925169 triangles · clock 19.14 · haze

![late](chase7-5-marine-2026/late.png)

*late* · 192 draw calls · 778167 triangles · clock 19.47 · haze

Player at end: mode driving, (-484.25, -233.58), 14.3 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-1947

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-1947/contact.png)

*contact* · 235 draw calls · 974633 triangles · clock 19.15 · haze

Player at end: mode driving, (8.07, -28.49), 45.5 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-1947

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-1947/in-view.png)

*in-view* · 227 draw calls · 909996 triangles · clock 19.27 · haze

![late](chase7-4-fort-1947/late.png)

*late* · 239 draw calls · 1105432 triangles · clock 19.47 · haze

Player at end: mode driving, (79.87, -186.15), 0.9 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-1947

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-1947/in-view.png)

*in-view* · 241 draw calls · 1047381 triangles · clock 19.17 · haze

![late](chase7-5-fort-1947/late.png)

*late* · 229 draw calls · 1045939 triangles · clock 19.47 · haze

Player at end: mode driving, (56.94, -146.63), 1.6 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-7

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-7/contact.png)

*contact* · 208 draw calls · 905943 triangles · clock 19.26 · haze

Player at end: mode driving, (60.99, -148.02), 71.2 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-7

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-7/in-view.png)

*in-view* · 220 draw calls · 972097 triangles · clock 19.21 · haze

![late](chase7-4-fort-7/late.png)

*late* · 226 draw calls · 853669 triangles · clock 19.47 · haze

Player at end: mode driving, (133.93, -307.14), 61.2 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-7

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-7/in-view.png)

*in-view* · 217 draw calls · 970093 triangles · clock 19.21 · haze

![late](chase7-5-fort-7/late.png)

*late* · 239 draw calls · 1098726 triangles · clock 19.47 · haze

Player at end: mode driving, (66.14, -175.16), -1.3 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-2026

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-2026/contact.png)

*contact* · 238 draw calls · 984245 triangles · clock 19.18 · haze

Player at end: mode driving, (28.01, -78.03), 60.7 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-2026

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-2026/in-view.png)

*in-view* · 234 draw calls · 947068 triangles · clock 19.21 · haze

![late](chase7-4-fort-2026/late.png)

*late* · 221 draw calls · 895753 triangles · clock 19.47 · haze

Player at end: mode driving, (112, -259.84), 71.1 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-2026

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-2026/in-view.png)

*in-view* · 236 draw calls · 947686 triangles · clock 19.21 · haze

![late](chase7-5-fort-2026/late.png)

*late* · 224 draw calls · 951510 triangles · clock 19.47 · haze

Player at end: mode driving, (99.24, -241.24), -1.4 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s


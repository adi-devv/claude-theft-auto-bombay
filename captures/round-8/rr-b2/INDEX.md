# Capture index — captures/round-8/rr-b2

- Captured: 2026-12-31T23:30:52.505Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 3, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| noon-marine-drive | life | 279 | 1080766 | 41.7 | 55.5 | 6.147 | 70 | 103 | 0 | pass |
| wanted-3 | life | 321 | 966639 | stepped | – | 3.808 | 30 | 156 | 0 | pass |
| life8-chase-5-fort-7 | life8 | 316 | 1016841 | stepped | – | 3.138 | 18 | 96 | 0 | pass |

## Scenarios

### noon-marine-drive

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=marine-drive&time=12&weather=clear&freeze=1&hud=0&cam=-484,3,60,30,0,62&mute=1&nosave=1`

![noon](noon-marine-drive/noon.png)

*noon* · 256 draw calls · 1080766 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building
- ok: autos are at most one vehicle in eight and far fewer than the taxis

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 230 draw calls · 940025 triangles · clock 19.52 · haze

![chase-3](wanted-3/chase-3.png)

*chase-3* · 226 draw calls · 966639 triangles · clock 20.31 · haze

Player at end: mode driving, (141.31, -337.44), 3.9 km/h, health 100, wanted 3, on Hazarimal Somani Marg.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds
- ok: alive and still wanted for the picture
- ok: at the wheel: patrol cars ram

### life8-chase-5-fort-7

5 stars at the wheel: contact is made, no two vehicles ever share space, the player is not walled in.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![in-view](life8-chase-5-fort-7/in-view.png)

*in-view* · 212 draw calls · 1016841 triangles · clock 19.21 · haze

![late](life8-chase-5-fort-7/late.png)

*late* · 206 draw calls · 869416 triangles · clock 19.47 · haze

Player at end: mode driving, (139.79, -324.01), 24.9 km/h, health 100, wanted 5, on Hazarimal Somani Marg.

- ok: no two vehicle boxes overlap by 0.15 m or more after the contact frame
- ok: a patrol car makes contact


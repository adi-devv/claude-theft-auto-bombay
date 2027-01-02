# Capture index — captures/tmp-perf2-c2

- Captured: 2027-01-01T21:59:09.633Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 9, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| perf9-drive | perf9 | 263 | 759241 | 61.3 | 23.3 | 5.896 | 69 | 129 | 0 | pass |
| perf9-chase | perf9 | 301 | 753520 | 61 | 24.6 | 5.114 | 51 | 150 | 0 | pass |
| perf9-stand | perf9 | 271 | 905093 | 61.3 | 16.6 | 5.656 | 70 | 205 | 0 | pass |
| perf9-lamp | perf9 | 287 | 827835 | stepped | – | 6.566 | 70 | 180 | 0 | pass |
| perf9-rates | perf9 | 178 | 784662 | stepped | – | 0 | 56 | 204 | 0 | pass |
| boot-default | smoke | 267 | 885898 | 61 | 24.6 | 5.196 | 70 | 203 | 0 | pass |
| seeded-url | smoke | 144 | 563243 | 61.3 | 24.4 | 2.819 | 20 | 83 | 0 | pass |
| manual-determinism | smoke | 267 | 1060030 | stepped | – | 4.584 | 66 | 166 | 0 | pass |
| input-path | smoke | 308 | 804559 | 61 | 57.9 | 8.013 | 70 | 134 | 0 | pass |

## Scenarios

### perf9-drive

Along Marine Drive at noon: frame pacing while the city is built ahead of the car.

URL: `/?pos=-480,-210,0&veh=sedan&time=12&weather=clear&mute=1&nosave=1`

![drive](perf9-drive/drive.png)

*drive* · 188 draw calls · 732669 triangles · clock 12.20 · clear

Player at end: mode driving, (-483.37, -359.99), 60.5 km/h, health 98.15159485091475, wanted 0, on Marine Drive.

- ok: at most 40 shader programs

### perf9-chase

Three stars at night, driving.

URL: `/?pos=-480,-210,0&veh=sedan&time=22&wanted=3&mute=1&nosave=1`

![chase](perf9-chase/chase.png)

*chase* · 209 draw calls · 753520 triangles · clock 22.18 · haze

Player at end: mode driving, (-484.62, -355.69), 98.2 km/h, health 96.7396, wanted 3, on Marine Drive.

- ok: at most 40 shader programs

### perf9-stand

The default start, standing still.

URL: `/?mute=1&nosave=1`

![stand](perf9-stand/stand.png)

*stand* · 207 draw calls · 900531 triangles · clock 18.41 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### perf9-lamp

Nothing new is compiled in play: a lamp post goes down without a new shader program.

URL: `/?pos=-480,-210,0&veh=sedan&time=21&weather=clear&manual=1&mute=1&nosave=1`

![lamp](perf9-lamp/lamp.png)

*lamp* · 231 draw calls · 827835 triangles · clock 21.01 · clear

Player at end: mode driving, (-489.25, -219.04), 52.6 km/h, health 100, wanted 0, on Marine Drive.

- ok: a lamp post was knocked over
- ok: no program was linked in play

### perf9-rates

The loop: the same ten seconds at any frame rate; no step is lost or doubled by clock jitter.

URL: `/?manual=1&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: 60 Hz with jitter: exactly one step every frame
- ok: 30 Hz: exactly two steps every frame
- ok: 75, 144, 50 and 20 Hz: ten seconds are 600 steps
- ok: after a stall the game goes on instead of leaping

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 213 draw calls · 885898 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 143 draw calls · 563243 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 267 draw calls · 1060030 triangles · clock 19.17 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no time passes before the first step
- ok: 600 steps = 10.000 s
- ok: the clock advanced exactly 10 game minutes

### input-path

Real keyboard events reach the action map through the per-step sampler.

URL: `/?pos=oval&mute=1&nosave=1`

Player at end: mode foot, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: W + D held → forward and right down, steer +1, throttle +1
- ok: keys released
- ok: debug.teleport moves the player


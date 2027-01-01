# Capture index — captures/round-8/c2

- Captured: 2026-12-31T22:54:05.418Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 47, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| people-lineup | people | 173 | 527185 | stepped | – | 0.286 | 7 | 0 | 0 | pass |
| people-faces | people | 161 | 554373 | stepped | – | 2.265 | 7 | 0 | 0 | pass |
| people-gaits | people | 172 | 641883 | stepped | – | 2.302 | 7 | 0 | 0 | pass |
| people-street | people | 220 | 925394 | 31.3 | 47.7 | 9.982 | 70 | 180 | 0 | pass |
| people-crowd | people | 207 | 873582 | 47.6 | 55.2 | 4.412 | 28 | 163 | 0 | pass |
| people-street-night | people | 264 | 893432 | 31.3 | 86.2 | 7.353 | 70 | 204 | 0 | pass |
| people-curves | people | 176 | 436466 | 125 | 8.4 | 0.53 | 7 | 0 | 0 | pass |
| people-sit | people | 310 | 934460 | 60.2 | 36.8 | 4.871 | 42 | 180 | 0 | pass |
| people-driver | people | 175 | 216729 | 123.5 | 24 | 0.62 | 8 | 0 | 0 | pass |
| people-respawn-camera | people | 251 | 736215 | 125 | 8.7 | 1.132 | 7 | 34 | 0 | pass |
| people-boat | people | 221 | 351384 | 123.5 | 24 | 1.442 | 7 | 34 | 0 | pass |
| people-bust-camera | people | 225 | 648232 | 125 | 8.9 | 0.943 | 8 | 41 | 0 | pass |
| people-end-frames | people | 277 | 852130 | 123.5 | 17 | 1.433 | 10 | 38 | 0 | pass |
| people-in-crowd | people | 254 | 878162 | 59.2 | 35.2 | 4.367 | 28 | 92 | 0 | pass |
| people-train | people | 324 | 1161783 | 64.1 | 17 | 2.305 | 28 | 82 | 0 | pass |
| people-bench | people | 212 | 426762 | 123.5 | 16.7 | 2.938 | 21 | 43 | 0 | pass |
| people-far-shore | people | 116 | 109583 | 112.4 | 46 | 0.829 | 7 | 0 | 0 | pass |
| people-closeup-night | people | 192 | 615375 | stepped | – | 0.561 | 7 | 0 | 0 | pass |
| people-cst-night | people | 303 | 1220429 | 55.2 | 26.8 | 7.054 | 70 | 178 | 0 | pass |
| people-aim | people | 243 | 571802 | 125 | 8.6 | 0.695 | 7 | 0 | 0 | pass |
| people-aim-night | people | 209 | 632986 | 122 | 40.5 | 2.155 | 7 | 0 | 0 | pass |
| people-helmet | people | 226 | 509119 | 120.5 | 30.8 | 0.741 | 8 | 0 | 0 | pass |
| people-roadblock-camera | people | 175 | 492550 | 123.5 | 23.7 | 0.733 | 10 | 0 | 0 | pass |
| people-canopy-camera | people | 251 | 806324 | stepped | – | 0.64 | 8 | 0 | 0 | pass |
| people-recoil | people | 128 | 410915 | stepped | – | 2.445 | 7 | 0 | 0 | pass |
| people-crowd-budget | people | 249 | 827083 | 54.3 | 39.6 | 6.369 | 46 | 175 | 0 | pass |
| people-poses | people | 162 | 426399 | stepped | – | 0.758 | 7 | 0 | 0 | pass |
| people-indoor | people | 229 | 234533 | stepped | – | 0.558 | 7 | 0 | 0 | pass |
| p7-face-platform | people7 | 198 | 724234 | stepped | – | 2.467 | 7 | 0 | 0 | pass |
| p7-face-coach | people7 | 258 | 915597 | stepped | – | 1.622 | 7 | 0 | 0 | pass |
| p7-face-auto-driver | people7 | 172 | 495032 | stepped | – | 2.605 | 8 | 0 | 0 | pass |
| p7-face-bus-driver | people7 | 196 | 504868 | stepped | – | 2.24 | 8 | 0 | 0 | pass |
| p7-face-scooter-rider | people7 | 172 | 495032 | stepped | – | 2.404 | 8 | 0 | 0 | pass |
| p7-face-vendor | people7 | 197 | 522940 | stepped | – | 2.655 | 7 | 3 | 0 | pass |
| p7-idle | people7 | 194 | 494422 | stepped | – | 1.121 | 7 | 0 | 0 | pass |
| p7-jump | people7 | 141 | 261599 | stepped | – | 0.703 | 7 | 0 | 0 | pass |
| p7-punch | people7 | 208 | 284209 | stepped | – | 1.216 | 7 | 2 | 0 | pass |
| p7-door | people7 | 210 | 249742 | stepped | – | 0.336 | 8 | 0 | 0 | pass |
| p7-bail | people7 | 211 | 299071 | stepped | – | 0.709 | 8 | 0 | 0 | pass |
| p7-cover | people7 | 260 | 526752 | stepped | – | 1.07 | 8 | 0 | 0 | pass |
| p8-faces | people8 | 198 | 515902 | stepped | – | 0.367 | 7 | 0 | 0 | pass |
| p8-hands | people8 | 195 | 525751 | stepped | – | 0.568 | 7 | 0 | 0 | pass |
| p8-idle | people8 | 185 | 435211 | stepped | – | 0.169 | 7 | 0 | 0 | pass |
| p8-rain | people8 | 321 | 1169253 | stepped | – | 2.428 | 7 | 118 | 0 | pass |
| p8-cover-low | people8 | 261 | 526240 | stepped | – | 0.467 | 8 | 0 | 0 | pass |
| p8-cover-high | people8 | 240 | 605977 | stepped | – | 0.4 | 7 | 0 | 0 | pass |
| p8-turn-stop | people8 | 252 | 574556 | stepped | – | 0.508 | 7 | 0 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| people-curves | walk | 31 | seconds: 2.5; distanceM: 3.2; topKmh: 5; moved: true; modes: foot; meanSpeedMs: 1.28 |
| people-curves | walk-stop | 12 | seconds: 0.9; distanceM: 0.1; topKmh: 4.6; moved: false; modes: foot; meanSpeedMs: 0.11 |
| people-curves | jog | 39 | seconds: 3; distanceM: 7.8; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.6 |
| people-curves | jog-stop | 16 | seconds: 1.2; distanceM: 0.5; topKmh: 10.5; moved: false; modes: foot; meanSpeedMs: 0.42 |
| people-curves | sprint | 46 | seconds: 3.5; distanceM: 19.6; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 5.6 |
| people-curves | sprint-stop | 20 | seconds: 1.5; distanceM: 2.2; topKmh: 24.3; moved: true; modes: foot; meanSpeedMs: 1.47 |

## Scenarios

### people-lineup

Every outfit side by side on the promenade at noon, full figure, faces and backs.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![row-a](people-lineup/row-a.png)

*row-a* · 135 draw calls · 453487 triangles · clock 12.01 · clear

![row-b](people-lineup/row-b.png)

*row-b* · 173 draw calls · 527185 triangles · clock 12.02 · clear

![row-backs](people-lineup/row-backs.png)

*row-backs* · 136 draw calls · 478499 triangles · clock 12.02 · clear

![faces-a](people-lineup/faces-a.png)

*faces-a* · 108 draw calls · 366325 triangles · clock 12.03 · clear

![faces-b](people-lineup/faces-b.png)

*faces-b* · 121 draw calls · 435409 triangles · clock 12.04 · clear

![faces-c](people-lineup/faces-c.png)

*faces-c* · 108 draw calls · 419477 triangles · clock 12.05 · clear

![hand](people-lineup/hand.png)

*hand* · 117 draw calls · 397417 triangles · clock 12.06 · clear

![shoulder](people-lineup/shoulder.png)

*shoulder* · 108 draw calls · 402767 triangles · clock 12.07 · clear

![faces-close](people-lineup/faces-close.png)

*faces-close* · 122 draw calls · 455163 triangles · clock 12.07 · clear

![face-woman](people-lineup/face-woman.png)

*face-woman* · 107 draw calls · 390957 triangles · clock 12.08 · clear

![face-side](people-lineup/face-side.png)

*face-side* · 120 draw calls · 415243 triangles · clock 12.09 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-faces

Four faces from the front, three-quarter and side, then the hero, at arm's length.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![front](people-faces/front.png)

*front* · 123 draw calls · 398683 triangles · clock 12.00 · clear

![quarter](people-faces/quarter.png)

*quarter* · 161 draw calls · 554373 triangles · clock 12.00 · clear

![profile](people-faces/profile.png)

*profile* · 124 draw calls · 507623 triangles · clock 12.00 · clear

![hero](people-faces/hero.png)

*hero* · 105 draw calls · 381731 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-gaits

Walk, run, sprint and seated clips from the side.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![gaits](people-gaits/gaits.png)

*gaits* · 134 draw calls · 641883 triangles · clock 12.00 · clear

![seated](people-gaits/seated.png)

*seated* · 172 draw calls · 489719 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street

The player and pedestrians on the promenade as played, noon.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&mute=1&nosave=1`

![noon](people-street/noon.png)

*noon* · 200 draw calls · 872710 triangles · clock 12.06 · clear

![noon-moving](people-street/noon-moving.png)

*noon-moving* · 216 draw calls · 925394 triangles · clock 12.11 · clear

Player at end: mode foot, (-494, -268.21), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-crowd

The instanced crowd beyond 47 m through a long lens: it should read as the same people as the full characters.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0.3&hud=0&mute=1&nosave=1`

![crowd-long-lens](people-crowd/crowd-long-lens.png)

*crowd-long-lens* · 143 draw calls · 873582 triangles · clock 12.08 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street-night

The same at night under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&mute=1&nosave=1`

![night](people-street-night/night.png)

*night* · 204 draw calls · 845502 triangles · clock 21.07 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-curves

Speed curves: walk, jog and sprint from rest and the stop after each.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&peds=0&traffic=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -294.41), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-sit

E sits on the sea wall; a movement key stands up again.

URL: `/?seed=1947&weather=clear&pos=promenade&time=18&traffic=0.5&mute=1&nosave=1`

![prompt](people-sit/prompt.png)

*prompt* · 100 draw calls · 375304 triangles · clock 18.06 · clear

![sitting](people-sit/sitting.png)

*sitting* · 121 draw calls · 465615 triangles · clock 18.11 · clear

![sitting-front](people-sit/sitting-front.png)

*sitting-front* · 227 draw calls · 934460 triangles · clock 18.13 · clear

![stood-up](people-sit/stood-up.png)

*stood-up* · 105 draw calls · 431072 triangles · clock 18.17 · clear

Player at end: mode foot, (-498.76, -260.11), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: a movement key stands up on the footpath

### people-driver

The player at the wheel: side view, feet above the floor.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![driver-side](people-driver/driver-side.png)

*driver-side* · 76 draw calls · 216729 triangles · clock 12.05 · clear

![under-floor](people-driver/under-floor.png)

*under-floor* · 76 draw calls · 216729 triangles · clock 12.06 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-respawn-camera

Camera after a real death and a real arrest, and in a narrow yard: full arm, clear of geometry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0.3&mute=1&nosave=1`

![respawn-hospital](people-respawn-camera/respawn-hospital.png)

*respawn-hospital* · 201 draw calls · 736215 triangles · clock 12.17 · clear

![respawn-police](people-respawn-camera/respawn-police.png)

*respawn-police* · 159 draw calls · 676662 triangles · clock 12.33 · clear

![narrow-yard](people-respawn-camera/narrow-yard.png)

*narrow-yard* · 176 draw calls · 639280 triangles · clock 12.35 · clear

Player at end: mode foot, (-238.74, -470.14), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: on foot on a footpath with a full camera arm after the hospital respawn
- ok: on foot on a footpath with a full camera arm after the police respawn
- ok: camera has room in a narrow yard

### people-boat

Boarding a moored boat from the jetty and stepping off again.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0.2&mute=1&nosave=1`

![aboard](people-boat/aboard.png)

*aboard* · 71 draw calls · 289746 triangles · clock 12.05 · clear

![ashore](people-boat/ashore.png)

*ashore* · 82 draw calls · 351384 triangles · clock 12.08 · clear

Player at end: mode foot, (226.91, 489.91), 0 km/h, health 100, wanted 1, on plaza.

- ok: F boards the boat
- ok: steps off on to land

### people-bust-camera

Arrested beside a car with constables close by, at night: the camera swings to an open view and people between are faded.

URL: `/?seed=1947&weather=haze&pos=ballard&time=20&traffic=0&peds=0.2&mute=1&nosave=1`

![bust](people-bust-camera/bust.png)

*bust* · 159 draw calls · 544422 triangles · clock 20.09 · haze

![respawn](people-bust-camera/respawn.png)

*respawn* · 170 draw calls · 648232 triangles · clock 20.19 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: the arrested player is in clear view
- ok: the player is in clear view after the respawn

### people-end-frames

The frame a mission ends on: at the wheel with traffic behind, just out of the car, and boxed in between parked cars.

URL: `/?seed=1947&weather=clear&pos=ballard&time=18&traffic=0&peds=0.2&veh=sedan&mute=1&nosave=1`

![inside-car](people-end-frames/inside-car.png)

*inside-car* · 211 draw calls · 831812 triangles · clock 18.06 · clear

![beside-car](people-end-frames/beside-car.png)

*beside-car* · 208 draw calls · 833878 triangles · clock 18.11 · clear

![boxed-in](people-end-frames/boxed-in.png)

*boxed-in* · 214 draw calls · 852130 triangles · clock 18.14 · clear

Player at end: mode foot, (365.22, -240.2), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: own car in clear view with a van on the bumper
- ok: clear view beside the car
- ok: clear view with a car right behind

### people-in-crowd

The player in the middle of a tight crowd.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&traffic=0.3&peds=0.4&mute=1&nosave=1`

![crowd](people-in-crowd/crowd.png)

*crowd* · 204 draw calls · 878162 triangles · clock 17.06 · clear

![crowd-moving](people-in-crowd/crowd-moving.png)

*crowd-moving* · 197 draw calls · 806622 triangles · clock 17.09 · clear

Player at end: mode foot, (-494, -262.07), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the player can be seen through the crowd

### people-train

Board a local at a platform with E, ride in the doorway, sit by the window and look from outside with C, get off with E.

URL: `/?seed=1947&weather=clear&pos=churchgate&time=9&traffic=0.3&peds=0.4&mute=1&nosave=1`

![riding](people-train/riding.png)

*riding* · 183 draw calls · 997710 triangles · clock 9.79 · clear

![seated](people-train/seated.png)

*seated* · 189 draw calls · 958371 triangles · clock 9.82 · clear

![outside](people-train/outside.png)

*outside* · 195 draw calls · 830403 triangles · clock 9.84 · clear

![off](people-train/off.png)

*off* · 214 draw calls · 1161783 triangles · clock 10.24 · clear

Player at end: mode foot, (-304.7, -209), 0 km/h, health 100, wanted 0, on plaza.

- ok: the Board prompt is offered and E boards
- ok: E gets off at the stop

### people-bench

Sitting on a bench heals slowly.

URL: `/?seed=1947&weather=clear&pos=promenade&time=10&traffic=0.2&peds=0.2&mute=1&nosave=1`

![bench](people-bench/bench.png)

*bench* · 132 draw calls · 407046 triangles · clock 10.14 · clear

Player at end: mode foot, (-496.46, -270.05), 0 km/h, health 65, wanted 0, on Marine Drive.

- ok: seated on the bench and healing

### people-far-shore

Leaving a boat out at sea is refused.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0&mute=1&nosave=1`

![refused](people-far-shore/refused.png)

*refused* · 41 draw calls · 109583 triangles · clock 12.06 · clear

Player at end: mode driving, (279.29, 515.91), 0 km/h, health 100, wanted 0, on water.

- ok: stays aboard far from land

### people-closeup-night

Faces, hands and cloth at 1 m and 3 m under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![one-metre](people-closeup-night/one-metre.png)

*one-metre* · 128 draw calls · 398663 triangles · clock 21.01 · clear

![three-metres](people-closeup-night/three-metres.png)

*three-metres* · 192 draw calls · 615375 triangles · clock 21.02 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-cst-night

Pedestrians close to the camera outside CST at night, from before the close-up builds arrive until after: whole bodies in every frame.

URL: `/?seed=1947&weather=clear&pos=cst&time=21&cam=160,2.2,-378,42,-8,60&hud=0&mute=1&nosave=1`

![cst-0](people-cst-night/cst-0.png)

*cst-0* · 228 draw calls · 1136212 triangles · clock 21.07 · clear

![cst-1](people-cst-night/cst-1.png)

*cst-1* · 218 draw calls · 1048597 triangles · clock 21.14 · clear

![cst-2](people-cst-night/cst-2.png)

*cst-2* · 259 draw calls · 1220429 triangles · clock 21.25 · clear

![cst-3](people-cst-night/cst-3.png)

*cst-3* · 257 draw calls · 1201335 triangles · clock 21.33 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### people-aim

Both hands on the pistol, shotgun and carbine, over the shoulder and from the side; then the relaxed carry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=15&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![rifle-behind](people-aim/rifle-behind.png)

*rifle-behind* · 110 draw calls · 395489 triangles · clock 15.06 · clear

![rifle-side](people-aim/rifle-side.png)

*rifle-side* · 154 draw calls · 542102 triangles · clock 15.08 · clear

![shotgun-behind](people-aim/shotgun-behind.png)

*shotgun-behind* · 127 draw calls · 428919 triangles · clock 15.10 · clear

![shotgun-side](people-aim/shotgun-side.png)

*shotgun-side* · 172 draw calls · 571802 triangles · clock 15.12 · clear

![pistol-behind](people-aim/pistol-behind.png)

*pistol-behind* · 127 draw calls · 428463 triangles · clock 15.14 · clear

![pistol-side](people-aim/pistol-side.png)

*pistol-side* · 172 draw calls · 571346 triangles · clock 15.16 · clear

![grip](people-aim/grip.png)

*grip* · 163 draw calls · 472921 triangles · clock 15.17 · clear

![grip-right](people-aim/grip-right.png)

*grip-right* · 80 draw calls · 207667 triangles · clock 15.19 · clear

![relaxed](people-aim/relaxed.png)

*relaxed* · 167 draw calls · 497397 triangles · clock 15.22 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: rifle: the player's bounding box is at most a sixth of the frame
- ok: shotgun: the player's bounding box is at most a sixth of the frame
- ok: pistol: the player's bounding box is at most a sixth of the frame

### people-aim-night

Aiming at night: the player keeps a readable shape.

URL: `/?seed=1947&weather=clear&pos=ballard&time=22&traffic=0&peds=0&mute=1&nosave=1`

![aim-night](people-aim-night/aim-night.png)

*aim-night* · 157 draw calls · 632986 triangles · clock 22.06 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### people-helmet

Riding a scooter: the helmet goes on with the riding pose.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=scooter&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![behind](people-helmet/behind.png)

*behind* · 139 draw calls · 448008 triangles · clock 12.03 · clear

![front](people-helmet/front.png)

*front* · 174 draw calls · 509119 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the rider wears a helmet

### people-roadblock-camera

Stopped with a car against the back bumper and one across the front: the chase camera rises over the roof.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![blocked](people-roadblock-camera/blocked.png)

*blocked* · 138 draw calls · 492550 triangles · clock 12.07 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the chase camera is not inside or against any car

### people-canopy-camera

The chase camera with a stall canopy between it and the car on DN Road (round 4 wanted-chase framing): the car stays in view.

URL: `/?seed=1947&weather=clear&pos=flora&time=19&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![behind](people-canopy-camera/behind.png)

*behind* · 251 draw calls · 689440 triangles · clock 19.01 · clear

![close](people-canopy-camera/close.png)

*close* · 186 draw calls · 806324 triangles · clock 19.02 · clear

![along](people-canopy-camera/along.png)

*along* · 148 draw calls · 719906 triangles · clock 19.03 · clear

Player at end: mode driving, (100.22, -228.06), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: behind: no canopy between the camera and the car
- ok: close: no canopy between the camera and the car
- ok: along: no canopy between the camera and the car

### people-recoil

The same rifle hold before a shot, at the kick, and taking a bullet while aiming.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![kick-and-flinch](people-recoil/kick-and-flinch.png)

*kick-and-flinch* · 128 draw calls · 410915 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the gun kicks and a bullet rocks the body

### people-crowd-budget

Triangles the instanced crowd costs at Regal Circle, per build, beside what the full figure would cost for everyone.

URL: `/?seed=1947&weather=clear&pos=regal&time=18&hud=0&mute=1&nosave=1`

![regal](people-crowd-budget/regal.png)

*regal* · 179 draw calls · 827083 triangles · clock 18.13 · clear

Player at end: mode foot, (29.76, 370.35), 2.7 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: the crowd costs at most 110k triangles

### people-poses

Cover, a blow landing, going down, lying still, under arrest; then the real arrest with a constable.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![poses](people-poses/poses.png)

*poses* · 133 draw calls · 426399 triangles · clock 12.00 · clear

![arrest](people-poses/arrest.png)

*arrest* · 113 draw calls · 261507 triangles · clock 12.02 · clear

Player at end: mode busted, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: in cover the head stays below a car's roof
- ok: a constable holds the arrested player

### people-indoor

The camera inside a room: made-up bounds on the promenade, turned through a circle in a corner.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![corner](people-indoor/corner.png)

*corner* · 79 draw calls · 234533 triangles · clock 12.04 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: patrons sit on the seats
- ok: patrons leave with the room

### p7-face-platform

A passenger waiting on the platform, from 2 m.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](p7-face-platform/platform.png)

*platform* · 188 draw calls · 724234 triangles · clock 15.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the platform passenger has the detailed head at 2 m
- ok: so does every stand-in within 5 m

### p7-face-coach

Seated passengers of a local, from 2 m inside the coach.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=churchgate&mute=1&nosave=1`

![length](p7-face-coach/length.png)

*length* · 187 draw calls · 915597 triangles · clock 15.02 · clear

![seated](p7-face-coach/seated.png)

*seated* · 227 draw calls · 861713 triangles · clock 15.02 · clear

Player at end: mode train, (-305.98, -228.6), 0 km/h, health 100, wanted 0, on rail.

- ok: everybody within 5 m has the detailed head
- ok: the coach passenger has the detailed head
- ok: inside the triangle budget

### p7-face-auto-driver

The auto-driver from 2 m: a full figure with the detailed head, the built-in one hidden.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&mute=1&nosave=1`

![driver](p7-face-auto-driver/driver.png)

*driver* · 111 draw calls · 294336 triangles · clock 15.00 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the auto-driver has the detailed head at 2 m
- ok: the built-in figure is hidden
- ok: the built-in figure is back when the camera leaves

### p7-face-bus-driver

The bus-driver from 2.2 m: a full figure with the detailed head, the built-in one hidden.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&mute=1&nosave=1`

![driver](p7-face-bus-driver/driver.png)

*driver* · 196 draw calls · 504868 triangles · clock 15.00 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the bus-driver has the detailed head at 2 m
- ok: the built-in figure is hidden
- ok: the built-in figure is back when the camera leaves

### p7-face-scooter-rider

The scooter-rider from 2 m: a full figure with the detailed head, the built-in one hidden.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&mute=1&nosave=1`

![driver](p7-face-scooter-rider/driver.png)

*driver* · 148 draw calls · 305668 triangles · clock 15.00 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the scooter-rider has the detailed head at 2 m
- ok: the built-in figure is hidden
- ok: the built-in figure is back when the camera leaves

### p7-face-vendor

A vendor and a constable from 2 m, given their bodies at once.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=promenade&mute=1&nosave=1`

![vendor](p7-face-vendor/vendor.png)

*vendor* · 197 draw calls · 522940 triangles · clock 15.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the vendor has the detailed head at 2 m
- ok: so have the constable and the gang member beside them

### p7-idle

The player standing: hands at the sides, weight on one leg.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![front](p7-idle/front.png)

*front* · 194 draw calls · 494422 triangles · clock 15.07 · clear

![side](p7-idle/side.png)

*side* · 88 draw calls · 257809 triangles · clock 15.07 · clear

Player at end: mode foot, (-476, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: both wrists hang at or below the hip joint
- ok: and within 20 cm of it
- ok: the weight is on one leg

### p7-jump

A standing jump: crouch, push-off, apex, landing.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![crouch](p7-jump/crouch.png)

*crouch* · 88 draw calls · 261599 triangles · clock 15.02 · clear

![push-off](p7-jump/push-off.png)

*push-off* · 78 draw calls · 251495 triangles · clock 15.02 · clear

![apex](p7-jump/apex.png)

*apex* · 77 draw calls · 251415 triangles · clock 15.02 · clear

![landing](p7-jump/landing.png)

*landing* · 88 draw calls · 261465 triangles · clock 15.03 · clear

Player at end: mode foot, (-476, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the hips drop before take-off
- ok: the lower foot is at least 45 cm up at the top
- ok: one knee drives above the other
- ok: the knees give on landing

### p7-punch

A punch from 1.3 m: the step in, the fist on the face, the flinch and the step back.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![wind-up](p7-punch/wind-up.png)

*wind-up* · 103 draw calls · 284209 triangles · clock 15.01 · clear

![contact](p7-punch/contact.png)

*contact* · 79 draw calls · 240839 triangles · clock 15.01 · clear

![flinch](p7-punch/flinch.png)

*flinch* · 90 draw calls · 250729 triangles · clock 15.01 · clear

![after](p7-punch/after.png)

*after* · 80 draw calls · 241107 triangles · clock 15.02 · clear

Player at end: mode foot, (-476, -121.47), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the fist is within 15 cm of the face on the contact frame
- ok: the head snaps back
- ok: and the victim gives ground

### p7-door

Getting into a parked car: the door stands open while the player is at it.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![door](p7-door/door.png)

*door* · 113 draw calls · 249742 triangles · clock 15.05 · clear

Player at end: mode driving, (-477.5, -124), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the door is more than 40 degrees open
- ok: during the entry
- ok: and shuts behind them

### p7-bail

Rolling out of a moving car: head and limbs stay apart.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![roll-1](p7-bail/roll-1.png)

*roll-1* · 118 draw calls · 299071 triangles · clock 15.05 · clear

![roll-2](p7-bail/roll-2.png)

*roll-2* · 97 draw calls · 260449 triangles · clock 15.05 · clear

Player at end: mode exiting, (-473.88, -133.07), 9.9 km/h, health 100, wanted 0, on Marine Drive.

- ok: the head is clear of the body
- ok: a leg trails
- ok: nothing sinks into the road

### p7-cover

Behind a parked car, crouched and firing: the body stays outside the panels.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![crouched](p7-cover/crouched.png)

*crouched* · 197 draw calls · 526752 triangles · clock 15.02 · clear

![firing](p7-cover/firing.png)

*firing* · 157 draw calls · 486606 triangles · clock 15.03 · clear

Player at end: mode foot, (-477.55, -130), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: in cover
- ok: every joint is at least 12 cm outside the panels

### p8-faces

Ten civilians and four police as the game makes them, then faces at 1 m.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![ten](p8-faces/ten.png)

*ten* · 181 draw calls · 515902 triangles · clock 15.01 · clear

![police](p8-faces/police.png)

*police* · 198 draw calls · 500682 triangles · clock 15.01 · clear

![police-close-a](p8-faces/police-close-a.png)

*police-close-a* · 157 draw calls · 454344 triangles · clock 15.01 · clear

![police-close-b](p8-faces/police-close-b.png)

*police-close-b* · 139 draw calls · 431324 triangles · clock 15.01 · clear

![close-0](p8-faces/close-0.png)

*close-0* · 150 draw calls · 481320 triangles · clock 15.02 · clear

![close-1](p8-faces/close-1.png)

*close-1* · 133 draw calls · 467000 triangles · clock 15.02 · clear

![close-2](p8-faces/close-2.png)

*close-2* · 151 draw calls · 493566 triangles · clock 15.03 · clear

![close-3](p8-faces/close-3.png)

*close-3* · 133 draw calls · 467866 triangles · clock 15.04 · clear

Player at end: mode foot, (-476, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no two of ten share a face and build; six or more outfits and heights
- ok: four kinds of police

### p8-hands

Hands round a rifle and a pistol.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![rifle-left](p8-hands/rifle-left.png)

*rifle-left* · 169 draw calls · 525751 triangles · clock 15.02 · clear

![rifle-right](p8-hands/rifle-right.png)

*rifle-right* · 97 draw calls · 257801 triangles · clock 15.02 · clear

![pistol](p8-hands/pistol.png)

*pistol* · 110 draw calls · 229528 triangles · clock 15.03 · clear

Player at end: mode foot, (-476, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

### p8-idle

Half a minute of standing still: the pose changes by itself.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![t0](p8-idle/t0.png)

*t0* · 126 draw calls · 367677 triangles · clock 15.55 · clear

![t1](p8-idle/t1.png)

*t1* · 174 draw calls · 422061 triangles · clock 15.68 · clear

![t2](p8-idle/t2.png)

*t2* · 174 draw calls · 424255 triangles · clock 15.80 · clear

![t3](p8-idle/t3.png)

*t3* · 176 draw calls · 435211 triangles · clock 15.91 · clear

Player at end: mode foot, (-476, -120.32), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least three idle poses held within 30 s, a hand or the head 12 cm apart

### p8-rain

The player and passers-by in a storm, against dry.

URL: `/?manual=1&traffic=0&peds=1&time=15&weather=clear&pos=causeway&hud=0&mute=1&nosave=1`

![stand](p8-rain/stand.png)

*stand* · 173 draw calls · 620913 triangles · clock 15.40 · storm

![run](p8-rain/run.png)

*run* · 226 draw calls · 936593 triangles · clock 15.42 · storm

![people](p8-rain/people.png)

*people* · 321 draw calls · 1169253 triangles · clock 15.43 · storm

Player at end: mode foot, (44.41, 564.66), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: the player stoops at least 6 degrees more in rain
- ok: and when running
- ok: some have an umbrella or a hand up

### p8-cover-low

Behind the bonnet and the cabin of a parked car: down, up to fire, down again.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![bonnet-down](p8-cover-low/bonnet-down.png)

*bonnet-down* · 197 draw calls · 526240 triangles · clock 15.03 · clear

![bonnet-fire](p8-cover-low/bonnet-fire.png)

*bonnet-fire* · 158 draw calls · 494942 triangles · clock 15.04 · clear

![cabin-fire](p8-cover-low/cabin-fire.png)

*cabin-fire* · 141 draw calls · 470234 triangles · clock 15.12 · clear

Player at end: mode foot, (-477.55, -129.8), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: in cover
- ok: the crown of the head is below the cover top while down, before and after firing
- ok: firing shows little more than the head over the top

### p8-cover-high

Against a real wall corner: upright and tucked in, a lean out to fire.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![tucked](p8-cover-high/tucked.png)

*tucked* · 187 draw calls · 604127 triangles · clock 15.03 · clear

![lean-out](p8-cover-high/lean-out.png)

*lean-out* · 187 draw calls · 604387 triangles · clock 15.04 · clear

Player at end: mode foot, (-429.65, -86.66), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: standing cover
- ok: the head goes at least 12 cm out past the corner to fire and comes back

### p8-turn-stop

Lean into a running turn; feet planted after stopping.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![turn](p8-turn-stop/turn.png)

*turn* · 162 draw calls · 574556 triangles · clock 15.03 · clear

![stopped](p8-turn-stop/stopped.png)

*stopped* · 156 draw calls · 554416 triangles · clock 15.06 · clear

Player at end: mode foot, (-474.33, -122.15), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: leans at least 4 degrees into the turn
- ok: feet move under 10 cm in the second after settling


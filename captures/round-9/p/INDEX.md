# Capture index — captures/round-9/p

- Captured: 2027-01-02T06:21:54.612Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 76, failed gates: 2
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| play-default-start | integ | 266 | 885923 | 48.1 | 27.9 | 6.105 | 70 | 205 | 0 | pass |
| play-walk-promenade | integ | 283 | 945670 | 48.3 | 27.8 | 5.93 | 70 | 201 | 0 | pass |
| play-drive-taxi-night | integ | 290 | 896241 | 71.4 | 20.9 | 5.192 | 70 | 176 | 0 | pass |
| play-drive-rain | integ | 305 | 1061379 | 48.1 | 21 | 5.141 | 62 | 124 | 0 | pass |
| play-police-siren | integ | 266 | 853774 | 48.3 | 34.7 | 5.177 | 70 | 163 | 0 | pass |
| play-storm-causeway | integ | 248 | 799687 | 48.1 | 21.4 | 3.138 | 47 | 83 | 0 | pass |
| perf9-drive | perf9 | 260 | 778701 | 71.9 | 20.9 | 6.252 | 70 | 129 | 0 | pass |
| perf9-chase | perf9 | 300 | 751234 | 48.1 | 27.8 | 5.568 | 51 | 150 | 0 | pass |
| perf9-stand | perf9 | 273 | 906655 | 48.3 | 27.8 | 6.376 | 70 | 205 | 0 | pass |
| perf9-lamp | perf9 | 287 | 827835 | stepped | – | 8.109 | 70 | 180 | 0 | pass |
| perf9-rates | perf9 | 178 | 784662 | stepped | – | 0 | 56 | 204 | 0 | pass |
| r-dawn | render | 252 | 737944 | 71.9 | 21.2 | 4.653 | 39 | 105 | 0 | pass |
| r-morning | render | 289 | 974438 | 71.4 | 27.8 | 4.612 | 62 | 151 | 0 | pass |
| r-noon | render | 220 | 879587 | 48.1 | 34.8 | 5.957 | 70 | 175 | 0 | pass |
| r-noon-cst | render | 238 | 869221 | 48.1 | 34.8 | 7.005 | 70 | 167 | 0 | pass |
| r-dusk | render | 206 | 779283 | 71.9 | 27.7 | 4.868 | 35 | 186 | 0 | pass |
| r-sea-night | render | 216 | 686708 | 71.9 | 20.9 | 4.335 | 37 | 204 | 0 | pass |
| r-rain-night | render | 289 | 854717 | 48.1 | 27.8 | 6.08 | 70 | 75 | 0 | pass |
| r-rain-drive | render | 277 | 971074 | 48.1 | 21 | 4.444 | 59 | 124 | 0 | pass |
| r-storm-noon | render | 220 | 862509 | 48.1 | 27.9 | 4.444 | 51 | 108 | 0 | pass |
| r-foot-lamp | render | 249 | 886333 | 48.1 | 34.8 | 5.71 | 70 | 186 | 0 | pass |
| r-drive-night | render | 262 | 804669 | 71.9 | 21 | 5.97 | 70 | 165 | 0 | pass |
| r-explosion | render | 251 | 711554 | stepped | – | 3.625 | 17 | 129 | 0 | pass |
| r-effects | render | 251 | 616833 | stepped | – | 3.749 | 17 | 122 | 0 | pass |
| r-wall | render | 234 | 764049 | stepped | – | 1.918 | 17 | 0 | 0 | pass |
| r-programs | render | 274 | 874836 | 48.1 | 34.6 | 4.84 | 53 | 119 | 0 | pass |
| r-storm-night | render | 232 | 815413 | stepped | – | 3.77 | 45 | 82 | 0 | pass |
| r-storm-sea | render | 249 | 707318 | stepped | – | 4.458 | 66 | 85 | 0 | pass |
| r-tracers | render | 271 | 791583 | stepped | – | 4.724 | 17 | 144 | 0 | pass |
| r-explosion-night | render | 258 | 690798 | stepped | – | 4.429 | 17 | 130 | 0 | pass |
| r-close-day | render | 157 | 377001 | stepped | – | 1.924 | 14 | 0 | 0 | pass |
| r-cars-street | render | 257 | 766616 | stepped | – | 2.008 | 17 | 0 | 0 | pass |
| render8-start | render8 | 273 | 871703 | 48.1 | 27.9 | 5.945 | 70 | 204 | 0 | pass |
| render8-rain-drive | render8 | 313 | 1025598 | 47.8 | 41 | 7.666 | 62 | 124 | 0 | FAIL |
| render8-governor | render8 | 184 | 693478 | stepped | – | 7.872 | 67 | 172 | 0 | pass |
| render8-far-batch | render8 | 195 | 702189 | stepped | – | 9.44 | 70 | 94 | 0 | pass |
| render8-sea-necklace | render8 | 254 | 634152 | 48.1 | 34.7 | 5.608 | 70 | 137 | 0 | pass |
| render8-sea-bay-night | render8 | 198 | 598900 | 48.1 | 41.7 | 7.348 | 70 | 161 | 0 | pass |
| render8-sea-bay-day | render8 | 136 | 343574 | 140.8 | 14 | 4.737 | 56 | 92 | 0 | pass |
| render8-sea-bay-rain | render8 | 190 | 553574 | 71.4 | 33.2 | 5.203 | 59 | 98 | 0 | pass |
| render8-sea-bay-air | render8 | 180 | 457096 | 142.9 | 14.2 | 1.162 | 7 | 0 | 0 | pass |
| render8-sea-lanes | render8 | 248 | 848715 | 71.4 | 27.9 | 5.793 | 70 | 99 | 0 | pass |
| render8-sea-gateway-dusk | render8 | 206 | 779633 | 71.9 | 27.8 | 4.323 | 34 | 188 | 0 | pass |
| render8-sea-gateway-night | render8 | 219 | 697323 | 71.9 | 20.9 | 3.978 | 34 | 190 | 0 | pass |
| boot-default | smoke | 265 | 897094 | 71.9 | 20.9 | 4.724 | 70 | 203 | 0 | pass |
| seeded-url | smoke | 162 | 553921 | 71.9 | 21 | 2.925 | 22 | 83 | 0 | pass |
| manual-determinism | smoke | 262 | 1059106 | stepped | – | 4.529 | 58 | 166 | 0 | pass |
| input-path | smoke | 299 | 837291 | 71.9 | 69.6 | 7.759 | 70 | 135 | 0 | pass |
| cam7-wall | view7 | 284 | 766975 | stepped | – | 0.482 | 12 | 0 | 0 | pass |
| cam7-lane | view7 | 268 | 890407 | stepped | – | 0.379 | 10 | 0 | 0 | pass |
| cam7-cafe | view7 | 29 | 135606 | stepped | – | 0.228 | 7 | 0 | 0 | pass |
| cam7-platform | view7 | 303 | 811637 | stepped | – | 0.276 | 7 | 0 | 0 | FAIL |
| cam7-coach | view7 | 276 | 1019908 | stepped | – | 0.287 | 10 | 0 | 0 | pass |
| cam7-metro | view7 | 37 | 283906 | stepped | – | 0.205 | 7 | 0 | 0 | pass |
| hud7-street | view7 | 227 | 529564 | stepped | – | 0.319 | 10 | 0 | 0 | pass |
| hud7-job | view7 | 316 | 872309 | stepped | – | 2.25 | 29 | 64 | 0 | pass |
| hud7-small | view7 | 279 | 572341 | stepped | – | 0.686 | 16 | 0 | 0 | pass |
| hud7-map | view7 | 156 | 487866 | stepped | – | 1.43 | 13 | 0 | 0 | pass |
| view-map-overview | views | 239 | 1464593 | 71.9 | 20.9 | 3.253 | 38 | 163 | 0 | pass |
| view-marine-drive-necklace | views | 205 | 633702 | 71.9 | 14 | 4.42 | 70 | 137 | 0 | pass |
| view-marine-drive-street | views | 229 | 921599 | 71.9 | 20.9 | 4.684 | 70 | 191 | 0 | pass |
| view-marine-drive-rain | views | 258 | 822806 | 71.9 | 20.9 | 3.784 | 70 | 74 | 0 | pass |
| view-gateway | views | 197 | 779355 | 71.9 | 20.8 | 3.607 | 34 | 187 | 0 | pass |
| view-taj | views | 286 | 1091642 | 71.9 | 20.8 | 4.334 | 70 | 197 | 0 | pass |
| view-cst | views | 230 | 875455 | 71.9 | 20.9 | 5.007 | 70 | 170 | 0 | pass |
| view-bmc | views | 250 | 875680 | 71.9 | 20.8 | 3.953 | 70 | 186 | 0 | pass |
| view-flora | views | 255 | 983344 | 71.9 | 20.9 | 3.558 | 59 | 150 | 0 | pass |
| view-rajabai | views | 225 | 703964 | 71.9 | 14 | 4.175 | 55 | 173 | 0 | pass |
| view-horniman | views | 212 | 860496 | 71.9 | 14.3 | 2.979 | 24 | 163 | 0 | pass |
| view-kala-ghoda | views | 263 | 956623 | 71.9 | 20.9 | 4.598 | 63 | 92 | 0 | pass |
| view-churchgate | views | 229 | 835002 | 71.9 | 20.8 | 3.921 | 70 | 165 | 0 | pass |
| view-crawford | views | 236 | 817076 | 71.9 | 20.8 | 4.004 | 53 | 147 | 0 | pass |
| view-causeway | views | 232 | 953796 | 71.9 | 20.9 | 5.511 | 68 | 142 | 0 | pass |
| view-ballard | views | 243 | 963074 | 71.9 | 20.9 | 4.755 | 70 | 139 | 0 | pass |
| view-chowpatty | views | 262 | 913656 | 71.9 | 21 | 4.257 | 46 | 194 | 0 | pass |
| view-malabar-backdrop | views | 127 | 446092 | 140.8 | 14 | 3.008 | 52 | 109 | 0 | pass |

## Scenarios

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 204 draw calls · 861802 triangles · clock 18.28 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 201 draw calls · 891694 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 192 draw calls · 905152 triangles · clock 18.58 · clear

Player at end: mode foot, (-494.1, -279.85), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 239 draw calls · 870292 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 192 draw calls · 796934 triangles · clock 21.18 · clear

Player at end: mode driving, (-484.8, -327.74), 13.8 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 234 draw calls · 945706 triangles · clock 20.59 · rain

Player at end: mode driving, (3.01, -11.01), 11.6 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 204 draw calls · 786615 triangles · clock 22.06 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 204 draw calls · 812076 triangles · clock 22.07 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 187 draw calls · 775277 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### perf9-drive

Along Marine Drive at noon: frame pacing while the city is built ahead of the car.

URL: `/?pos=-480,-210,0&veh=sedan&time=12&weather=clear&mute=1&nosave=1`

![drive](perf9-drive/drive.png)

*drive* · 171 draw calls · 711938 triangles · clock 12.21 · clear

Player at end: mode driving, (-484.91, -359.19), 59.7 km/h, health 97.76554757759489, wanted 0, on Marine Drive.

- ok: at most 40 shader programs

### perf9-chase

Three stars at night, driving.

URL: `/?pos=-480,-210,0&veh=sedan&time=22&wanted=3&mute=1&nosave=1`

![chase](perf9-chase/chase.png)

*chase* · 209 draw calls · 751234 triangles · clock 22.18 · haze

Player at end: mode driving, (-485.22, -352.02), 92.4 km/h, health 96.7396, wanted 3, on Marine Drive.

- ok: at most 40 shader programs

### perf9-stand

The default start, standing still.

URL: `/?mute=1&nosave=1`

![stand](perf9-stand/stand.png)

*stand* · 207 draw calls · 900137 triangles · clock 18.41 · haze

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

### r-dawn

06:00 on the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=6&weather=clear&cam=-494,2.6,-180,2,2,60&mute=1&nosave=1`

![dawn](r-dawn/dawn.png)

*dawn* · 209 draw calls · 737944 triangles · clock 6.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-morning

09:00 at Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=9&weather=clear&cam=-34.4,5,49.1,35,-0.5,60&mute=1&nosave=1`

![morning](r-morning/morning.png)

*morning* · 224 draw calls · 914253 triangles · clock 9.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-noon

12:30 on the promenade, on foot.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12.5&weather=clear&mute=1&nosave=1`

![noon](r-noon/noon.png)

*noon* · 196 draw calls · 841473 triangles · clock 12.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-noon-cst

Noon at CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![noon-cst](r-noon-cst/noon-cst.png)

*noon-cst* · 193 draw calls · 788367 triangles · clock 12.00 · clear

Player at end: mode foot, (175.7, -408.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### r-dusk

The sea at the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](r-dusk/gateway-dusk.png)

*gateway-dusk* · 194 draw calls · 779283 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-sea-night

The Gateway at night: floodlit arch, its plaza and the water.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=21&weather=clear&cam=295.6,7,521.5,260,2.8,55&mute=1&nosave=1`

![gateway-night](r-sea-night/gateway-night.png)

*gateway-night* · 160 draw calls · 621010 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-rain-night

Wet road with traffic at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](r-rain-night/rain-night.png)

*rain-night* · 253 draw calls · 854717 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-rain-drive

A sedan in rain at Flora.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](r-rain-drive/rain-drive.png)

*rain-drive* · 254 draw calls · 971074 triangles · clock 20.50 · rain

Player at end: mode driving, (-18.07, -3.34), 19.8 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-noon

Storm at noon on the Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm-noon](r-storm-noon/storm-noon.png)

*storm-noon* · 198 draw calls · 862509 triangles · clock 12.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-foot-lamp

The player on foot at night under a street lamp.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22&weather=clear&mute=1&nosave=1`

![foot-lamp](r-foot-lamp/foot-lamp.png)

*foot-lamp* · 227 draw calls · 886333 triangles · clock 22.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-drive-night

Headlights on a dry road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&veh=taxi&time=22&weather=clear&mute=1&nosave=1`

![drive-night](r-drive-night/drive-night.png)

*drive-night* · 196 draw calls · 768861 triangles · clock 22.00 · clear

Player at end: mode driving, (-480.14, -224.58), 24.5 km/h, health 100, wanted 0, on Marine Drive.

### r-explosion

An explosion at 0.1, 0.5 and 1.5 s, close up, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=17.6&weather=clear&manual=1&traffic=0&cam=-474,2.4,-60,0,2,60&mute=1&nosave=1`

![boom-early](r-explosion/boom-early.png)

*boom-early* · 187 draw calls · 613928 triangles · clock 17.60 · clear

![boom-mid](r-explosion/boom-mid.png)

*boom-mid* · 194 draw calls · 660906 triangles · clock 17.60 · clear

![boom-smoke](r-explosion/boom-smoke.png)

*boom-smoke* · 205 draw calls · 711554 triangles · clock 17.60 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-effects

Every small effect in a row: blood, dust, debris, sparks, fire, muzzle flash, decals.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&manual=1&traffic=0&cam=-474,1.4,-61,0,-6,60&mute=1&nosave=1`

![effects](r-effects/effects.png)

*effects* · 204 draw calls · 616833 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-wall

Bullet holes on a wall, 2.5 m from it, in daylight.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=11&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![wall](r-wall/wall.png)

*wall* · 197 draw calls · 764049 triangles · clock 11.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-programs

Every shader program alive, with the objects that use it.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=21&weather=rain&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-night

Storm at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-night/before.png)

*before* · 182 draw calls · 631836 triangles · clock 23.00 · storm

![flash](r-storm-night/flash.png)

*flash* · 204 draw calls · 797921 triangles · clock 23.00 · storm

![after](r-storm-night/after.png)

*after* · 205 draw calls · 815413 triangles · clock 23.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-storm-sea

Storm over the bay at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-sea/before.png)

*before* · 197 draw calls · 670144 triangles · clock 23.00 · storm

![flash](r-storm-sea/flash.png)

*flash* · 197 draw calls · 699761 triangles · clock 23.00 · storm

![after](r-storm-sea/after.png)

*after* · 203 draw calls · 707318 triangles · clock 23.00 · storm

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-tracers

Rifle fire crossing in front of the camera and from beside it, at dusk, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=haze&manual=1&traffic=0&mute=1&nosave=1`

![tracers](r-tracers/tracers.png)

*tracers* · 209 draw calls · 791583 triangles · clock 19.50 · haze

![tracers-2](r-tracers/tracers-2.png)

*tracers-2* · 184 draw calls · 732760 triangles · clock 19.50 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 87.6, wanted 0, on Veer Nariman Road.

### r-explosion-night

The same explosion at night, where exposure is highest.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&manual=1&traffic=0&cam=-474,2.4,-54,0,2,60&mute=1&nosave=1`

![night-flash](r-explosion-night/night-flash.png)

*night-flash* · 205 draw calls · 627715 triangles · clock 21.50 · clear

![night-early](r-explosion-night/night-early.png)

*night-early* · 208 draw calls · 635552 triangles · clock 21.50 · clear

![night-mid](r-explosion-night/night-mid.png)

*night-mid* · 216 draw calls · 690798 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-close-day

Player close up by day: skin, cloth, contact shade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=9.5&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![face](r-close-day/face.png)

*face* · 157 draw calls · 304065 triangles · clock 9.50 · clear

![back](r-close-day/back.png)

*back* · 121 draw calls · 377001 triangles · clock 9.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-cars-street

Paint and glass in a street by day: the reflected skyline.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=taxi&time=10&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![car](r-cars-street/car.png)

*car* · 257 draw calls · 766616 triangles · clock 10.00 · clear

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### render8-start

Default start, real time: scale and budgets.

URL: `/?mute=1&nosave=1`

![start](render8-start/start.png)

*start* · 208 draw calls · 860456 triangles · clock 18.32 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget
- ok: render scale is at least 0.9 at the end

### render8-rain-drive

Driving through Flora in rain at night.

URL: `/?pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](render8-rain-drive/rain-drive.png)

*rain-drive* · 267 draw calls · 1025598 triangles · clock 20.61 · rain

Player at end: mode driving, (7.92, -12.8), 6.4 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget
- FAILED: render scale is at least 0.9 at the end

- **GATE FAILED**: assert failed: render scale is at least 0.9 at the end

### render8-governor

Fed slow GPU times the governor drops at once and does not bounce; fed late frames alone it holds the scale.

URL: `/?pos=promenade&time=12&weather=clear&manual=1&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: a slow GPU settles at a scale that fits in at most five changes
- ok: frames late for other reasons do not cost resolution

### render8-far-batch

The distant city is one draw and shows exactly the blocks the world has switched to far.

URL: `/?pos=promenade&time=12&weather=clear&manual=1&cam=-500,60,-60,20,-20,62&mute=1&nosave=1`

![far](render8-far-batch/far.png)

*far* · 195 draw calls · 702189 triangles · clock 12.01 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: one batched mesh with blocks in it
- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-necklace

The sea.

URL: `/?hud=0&freeze=1&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](render8-sea-necklace/necklace.png)

*necklace* · 205 draw calls · 634152 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-bay-night

The sea.

URL: `/?hud=0&freeze=1&pos=promenade&time=21&weather=clear&cam=-500,3.4,-180,320,-5,60&mute=1&nosave=1`

![bay-night](render8-sea-bay-night/bay-night.png)

*bay-night* · 148 draw calls · 575127 triangles · clock 21.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-bay-day

The sea.

URL: `/?hud=0&freeze=1&pos=promenade&time=16&weather=clear&cam=-500,3.4,-180,300,-5,60&mute=1&nosave=1`

![bay-day](render8-sea-bay-day/bay-day.png)

*bay-day* · 103 draw calls · 343574 triangles · clock 16.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-bay-rain

The sea.

URL: `/?hud=0&freeze=1&pos=promenade&time=22&weather=rain&cam=-500,3.4,-180,320,-5,60&mute=1&nosave=1`

![bay-rain](render8-sea-bay-rain/bay-rain.png)

*bay-rain* · 168 draw calls · 553574 triangles · clock 22.00 · rain

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-bay-air

The sea.

URL: `/?hud=0&freeze=1&pos=promenade&time=9&weather=clear&cam=-900,120,-100,60,-14,60&mute=1&nosave=1`

![bay-air](render8-sea-bay-air/bay-air.png)

*bay-air* · 117 draw calls · 452124 triangles · clock 9.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-lanes

The sea.

URL: `/?hud=0&freeze=1&pos=marine&time=12&weather=clear&cam=-500,60,-60,20,-35,62&mute=1&nosave=1`

![lanes](render8-sea-lanes/lanes.png)

*lanes* · 209 draw calls · 817203 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-gateway-dusk

The harbour off the Gateway.

URL: `/?hud=0&freeze=1&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](render8-sea-gateway-dusk/gateway-dusk.png)

*gateway-dusk* · 194 draw calls · 779633 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-gateway-night

The harbour off the Gateway.

URL: `/?hud=0&freeze=1&pos=gateway&time=21&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-night](render8-sea-gateway-night/gateway-night.png)

*gateway-night* · 177 draw calls · 697323 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 193 draw calls · 842046 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 142 draw calls · 553921 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 262 draw calls · 1059106 triangles · clock 19.17 · haze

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

### cam7-wall

Back to the Churchgate station wall.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&mute=1&nosave=1`

![behind](cam7-wall/behind.png)

*behind* · 284 draw calls · 766975 triangles · clock 16.00 · clear

![turn-4](cam7-wall/turn-4.png)

*turn-4* · 191 draw calls · 528812 triangles · clock 16.00 · clear

![turn-8](cam7-wall/turn-8.png)

*turn-8* · 270 draw calls · 710145 triangles · clock 16.00 · clear

Player at end: mode foot, (-291, -142.32), 0 km/h, health 100, wanted 0, on block.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-lane

In a lane 1.8 m wide between two buildings.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&mute=1&nosave=1`

![behind](cam7-lane/behind.png)

*behind* · 189 draw calls · 584236 triangles · clock 16.00 · clear

![turn-4](cam7-lane/turn-4.png)

*turn-4* · 268 draw calls · 890407 triangles · clock 16.00 · clear

![turn-8](cam7-lane/turn-8.png)

*turn-8* · 168 draw calls · 774000 triangles · clock 16.00 · clear

Player at end: mode foot, (114.03, -161.29), 0 km/h, health 100, wanted 0, on block.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-cafe

Behind the cashier in the café.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&inside=cafe&mute=1&nosave=1`

![behind](cam7-cafe/behind.png)

*behind* · 22 draw calls · 105708 triangles · clock 16.00 · clear

![turn-4](cam7-cafe/turn-4.png)

*turn-4* · 27 draw calls · 135606 triangles · clock 16.00 · clear

![turn-8](cam7-cafe/turn-8.png)

*turn-8* · 19 draw calls · 90384 triangles · clock 16.00 · clear

Player at end: mode foot, (3996.6, -1.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-platform

On the first CST platform, between the hall and the train.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&mute=1&nosave=1`

![behind](cam7-platform/behind.png)

*behind* · 278 draw calls · 793582 triangles · clock 16.00 · clear

![turn-4](cam7-platform/turn-4.png)

*turn-4* · 191 draw calls · 583724 triangles · clock 16.00 · clear

![turn-8](cam7-platform/turn-8.png)

*turn-8* · 298 draw calls · 811637 triangles · clock 16.00 · clear

Player at end: mode foot, (252.4, -506), 0 km/h, health 100, wanted 0, on plaza.

- FAILED: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

- **GATE FAILED**: assert failed: nothing drawn between the lens and the chest at any turn

### cam7-coach

Aboard a local, in the doorway. Seats, straps and rails hide some of the figure; the coach is full of them.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=12&freeze=1&pos=churchgate&mute=1&nosave=1`

![behind](cam7-coach/behind.png)

*behind* · 198 draw calls · 668335 triangles · clock 12.00 · clear

![turn-4](cam7-coach/turn-4.png)

*turn-4* · 211 draw calls · 871318 triangles · clock 12.00 · clear

![turn-8](cam7-coach/turn-8.png)

*turn-8* · 195 draw calls · 1019908 triangles · clock 12.00 · clear

Player at end: mode train, (-305.98, -189.72), 0 km/h, health 100, wanted 0, on rail.

- ok: nothing drawn between the lens and the chest at 9 of 12 turns
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.45 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-metro

Aboard the metro in the tunnel.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&inside=metro-churchgate&mute=1&nosave=1`

![behind](cam7-metro/behind.png)

*behind* · 32 draw calls · 229072 triangles · clock 16.00 · clear

![turn-4](cam7-metro/turn-4.png)

*turn-4* · 32 draw calls · 200708 triangles · clock 16.00 · clear

![turn-8](cam7-metro/turn-8.png)

*turn-8* · 36 draw calls · 283906 triangles · clock 16.00 · clear

Player at end: mode foot, (4882.38, -6.7), 0 km/h, health 100, wanted 0, on plaza.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### hud7-street

On foot: hints, notices, talk, a prompt beside a taxi, speech, place names.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=promenade&mute=1&nosave=1`

![talk](hud7-street/talk.png)

*talk* · 153 draw calls · 529564 triangles · clock 20.00 · clear

![speech](hud7-street/speech.png)

*speech* · 139 draw calls · 502888 triangles · clock 20.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: talk menu, speech and prompt were on screen
- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-job

A job card, the wheel, the radio, wanted, a paid ticket with speech, a gun.

URL: `/?manual=1&seed=1947&traffic=0.3&peds=0.3&weather=clear&time=20&freeze=1&pos=churchgate&mute=1&nosave=1`

![card](hud7-job/card.png)

*card* · 216 draw calls · 836740 triangles · clock 20.00 · clear

![wanted](hud7-job/wanted.png)

*wanted* · 236 draw calls · 845109 triangles · clock 20.00 · clear

![ticket](hud7-job/ticket.png)

*ticket* · 251 draw calls · 872309 triangles · clock 20.00 · clear

Player at end: mode foot, (-294.49, -79.77), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: card, dial, ticket and speed fan were on screen
- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-small

The same in a small 4:3 window.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=churchgate&mute=1&nosave=1`

![small](hud7-small/small.png)

*small* · 176 draw calls · 572341 triangles · clock 20.00 · clear

Player at end: mode driving, (-295.92, -81.21), 7.7 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-map

Names stay on the sheet of the full map.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=promenade&mute=1&nosave=1`

![full-map](hud7-map/full-map.png)

*full-map* · 156 draw calls · 487866 triangles · clock 20.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no name is cut off by an edge

### view-map-overview

The whole map from above, north up.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=18&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![overview](view-map-overview/overview.png)

*overview* · 220 draw calls · 1420497 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 192 draw calls · 619632 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 225 draw calls · 921599 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 227 draw calls · 786756 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 194 draw calls · 779355 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 285 draw calls · 1091642 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 222 draw calls · 875455 triangles · clock 20.00 · haze

Player at end: mode foot, (175.7, -408.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 216 draw calls · 789220 triangles · clock 18.50 · clear

Player at end: mode foot, (175.7, -408.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 227 draw calls · 926201 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 224 draw calls · 703964 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 212 draw calls · 860496 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 230 draw calls · 874053 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 193 draw calls · 778812 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 199 draw calls · 768956 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 225 draw calls · 950005 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 210 draw calls · 891014 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 243 draw calls · 877533 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-499,4.5,-330,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 112 draw calls · 424452 triangles · clock 22.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.


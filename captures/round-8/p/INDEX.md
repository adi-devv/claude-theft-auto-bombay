# Capture index — captures/round-8/p

- Captured: 2027-01-01T00:07:10.897Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 71, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| play-default-start | integ | 259 | 870027 | 60.6 | 32.6 | 6.176 | 70 | 204 | 0 | pass |
| play-walk-promenade | integ | 273 | 982600 | 61.3 | 24.6 | 7.12 | 70 | 203 | 0 | pass |
| play-drive-taxi-night | integ | 285 | 805356 | 61.3 | 16.6 | 5.184 | 70 | 159 | 0 | pass |
| play-drive-rain | integ | 308 | 1049017 | 61 | 25 | 4.245 | 53 | 106 | 0 | pass |
| play-police-siren | integ | 264 | 832173 | 60.6 | 40.1 | 4.875 | 70 | 163 | 0 | pass |
| play-storm-causeway | integ | 252 | 904206 | 61.3 | 24 | 2.645 | 40 | 78 | 0 | pass |
| r-dawn | render | 259 | 686648 | 65.4 | 31.9 | 2.992 | 39 | 106 | 0 | pass |
| r-morning | render | 286 | 1004266 | 61 | 32.7 | 4.962 | 53 | 133 | 0 | pass |
| r-noon | render | 225 | 895162 | 61 | 40.9 | 5.484 | 70 | 177 | 0 | pass |
| r-noon-cst | render | 239 | 994798 | 61 | 32.9 | 5.448 | 67 | 170 | 0 | pass |
| r-dusk | render | 207 | 741112 | 61.3 | 39.4 | 4.969 | 35 | 187 | 0 | pass |
| r-sea-night | render | 219 | 659990 | 61.3 | 31.8 | 4.645 | 37 | 204 | 0 | pass |
| r-rain-night | render | 283 | 859387 | 61.3 | 31.8 | 5.496 | 70 | 71 | 0 | pass |
| r-rain-drive | render | 282 | 1019727 | 61 | 24.6 | 3.844 | 54 | 108 | 0 | pass |
| r-storm-noon | render | 229 | 951150 | 61.3 | 24.6 | 3.589 | 47 | 105 | 0 | pass |
| r-foot-lamp | render | 254 | 935155 | 61.3 | 32.3 | 5.367 | 70 | 186 | 0 | pass |
| r-drive-night | render | 259 | 807454 | 61.3 | 24.6 | 5.239 | 69 | 165 | 0 | pass |
| r-explosion | render | 224 | 624451 | stepped | – | 1.751 | 7 | 129 | 0 | pass |
| r-effects | render | 223 | 529636 | stepped | – | 2.24 | 7 | 118 | 0 | pass |
| r-wall | render | 222 | 706933 | stepped | – | 0.792 | 7 | 0 | 0 | pass |
| r-programs | render | 275 | 883319 | 61 | 30.4 | 3.277 | 51 | 109 | 0 | pass |
| r-storm-night | render | 234 | 920076 | stepped | – | 3.776 | 41 | 77 | 0 | pass |
| r-storm-sea | render | 259 | 802781 | stepped | – | 3.965 | 66 | 86 | 0 | pass |
| r-tracers | render | 251 | 780037 | stepped | – | 2.209 | 7 | 145 | 0 | pass |
| r-explosion-night | render | 229 | 595478 | stepped | – | 2.331 | 7 | 128 | 0 | pass |
| r-close-day | render | 147 | 309323 | stepped | – | 0.642 | 7 | 0 | 0 | pass |
| r-cars-street | render | 241 | 759508 | stepped | – | 0.55 | 8 | 0 | 0 | pass |
| render8-start | render8 | 264 | 850953 | 61.3 | 23.7 | 6.558 | 70 | 204 | 0 | pass |
| render8-rain-drive | render8 | 307 | 1060881 | 61 | 24.6 | 4.412 | 59 | 105 | 0 | pass |
| render8-governor | render8 | 151 | 473097 | stepped | – | 4.936 | 67 | 171 | 0 | pass |
| render8-far-batch | render8 | 186 | 669500 | stepped | – | 6.384 | 70 | 92 | 0 | pass |
| render8-sea-necklace | render8 | 253 | 588803 | 61.7 | 32.7 | 4.249 | 70 | 139 | 0 | pass |
| render8-sea-bay-night | render8 | 206 | 622989 | 61 | 32.7 | 6.374 | 70 | 161 | 0 | pass |
| render8-sea-bay-day | render8 | 153 | 391821 | 120.5 | 32.7 | 4.645 | 56 | 92 | 0 | pass |
| render8-sea-bay-rain | render8 | 195 | 611107 | 61.3 | 32.8 | 4.64 | 61 | 98 | 0 | pass |
| render8-sea-bay-air | render8 | 171 | 431692 | 122 | 16.4 | 0.878 | 7 | 0 | 0 | pass |
| render8-sea-lanes | render8 | 243 | 829350 | 61.3 | 32.8 | 5.224 | 70 | 95 | 0 | pass |
| render8-sea-gateway-dusk | render8 | 207 | 741554 | 62.5 | 32.7 | 3.794 | 34 | 189 | 0 | pass |
| render8-sea-gateway-night | render8 | 219 | 669468 | 65.4 | 32.5 | 3.91 | 34 | 191 | 0 | pass |
| boot-default | smoke | 261 | 931141 | 61 | 32.6 | 5.052 | 70 | 203 | 0 | pass |
| seeded-url | smoke | 167 | 564425 | 62.9 | 24.7 | 2.68 | 19 | 82 | 0 | pass |
| manual-determinism | smoke | 232 | 940253 | stepped | – | 3.309 | 53 | 140 | 0 | pass |
| input-path | smoke | 272 | 958286 | 60.6 | 89.5 | 8.221 | 70 | 137 | 0 | pass |
| cam7-wall | view7 | 262 | 655930 | stepped | – | 0.224 | 7 | 0 | 0 | pass |
| cam7-lane | view7 | 250 | 787084 | stepped | – | 0.288 | 7 | 0 | 0 | pass |
| cam7-cafe | view7 | 29 | 145138 | stepped | – | 0.154 | 7 | 0 | 0 | pass |
| cam7-platform | view7 | 299 | 825741 | stepped | – | 0.197 | 7 | 0 | 0 | pass |
| cam7-coach | view7 | 262 | 976178 | stepped | – | 0.112 | 7 | 0 | 0 | pass |
| cam7-metro | view7 | 37 | 254482 | stepped | – | 0.184 | 7 | 0 | 0 | pass |
| hud7-street | view7 | 203 | 470326 | stepped | – | 0.158 | 8 | 0 | 0 | pass |
| hud7-job | view7 | 318 | 949735 | stepped | – | 1.516 | 29 | 62 | 0 | pass |
| hud7-small | view7 | 265 | 555670 | stepped | – | 0.275 | 8 | 0 | 0 | pass |
| hud7-map | view7 | 130 | 343485 | stepped | – | 0.792 | 7 | 0 | 0 | pass |
| view-map-overview | views | 238 | 1438758 | 61.7 | 24.7 | 3.808 | 38 | 151 | 0 | pass |
| view-marine-drive-necklace | views | 206 | 590020 | 122 | 24.5 | 3.61 | 70 | 142 | 0 | pass |
| view-marine-drive-street | views | 234 | 905595 | 61.3 | 32.7 | 5.103 | 70 | 191 | 0 | pass |
| view-marine-drive-rain | views | 256 | 846418 | 61.3 | 32.7 | 5 | 70 | 74 | 0 | pass |
| view-gateway | views | 196 | 741204 | 64.5 | 24 | 3.73 | 35 | 187 | 0 | pass |
| view-taj | views | 289 | 1071796 | 61.3 | 24.6 | 5.416 | 70 | 198 | 0 | pass |
| view-cst | views | 236 | 1015798 | 61.3 | 31.6 | 4.908 | 70 | 164 | 0 | pass |
| view-bmc | views | 252 | 881974 | 61.3 | 24.5 | 4.54 | 70 | 181 | 0 | pass |
| view-flora | views | 252 | 992079 | 61.3 | 24 | 4.32 | 54 | 141 | 0 | pass |
| view-rajabai | views | 241 | 768251 | 63.3 | 24.7 | 4.512 | 53 | 173 | 0 | pass |
| view-horniman | views | 210 | 872733 | 120.5 | 24.4 | 3.339 | 25 | 155 | 0 | pass |
| view-kala-ghoda | views | 269 | 1062168 | 61.3 | 24.6 | 5.262 | 69 | 90 | 0 | pass |
| view-churchgate | views | 235 | 948455 | 61.3 | 24.7 | 5.388 | 70 | 164 | 0 | pass |
| view-crawford | views | 230 | 866843 | 63.7 | 24.5 | 3.665 | 54 | 136 | 0 | pass |
| view-causeway | views | 232 | 1002550 | 61.3 | 26.3 | 5.629 | 67 | 136 | 0 | pass |
| view-ballard | views | 244 | 967503 | 61.3 | 24.6 | 4.841 | 69 | 140 | 0 | pass |
| view-chowpatty | views | 271 | 914292 | 61.3 | 24.6 | 4.256 | 46 | 203 | 0 | pass |
| view-malabar-backdrop | views | 146 | 500583 | 122 | 24.5 | 4.095 | 56 | 112 | 0 | pass |

## Scenarios

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 215 draw calls · 870027 triangles · clock 18.32 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 196 draw calls · 877652 triangles · clock 18.51 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 199 draw calls · 955455 triangles · clock 18.59 · clear

Player at end: mode foot, (-494.14, -282.24), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 228 draw calls · 793382 triangles · clock 21.13 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 226 draw calls · 805356 triangles · clock 21.19 · clear

Player at end: mode driving, (-479.28, -361.61), 18 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 213 draw calls · 916477 triangles · clock 20.60 · rain

Player at end: mode driving, (1.17, -10.35), 10.5 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 199 draw calls · 787416 triangles · clock 22.06 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 226 draw calls · 832173 triangles · clock 22.07 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 186 draw calls · 863590 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-dawn

06:00 on the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=6&weather=clear&cam=-494,2.6,-180,2,2,60&mute=1&nosave=1`

![dawn](r-dawn/dawn.png)

*dawn* · 214 draw calls · 686648 triangles · clock 6.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-morning

09:00 at Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=9&weather=clear&cam=-34.4,5,49.1,35,-0.5,60&mute=1&nosave=1`

![morning](r-morning/morning.png)

*morning* · 223 draw calls · 943287 triangles · clock 9.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-noon

12:30 on the promenade, on foot.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12.5&weather=clear&mute=1&nosave=1`

![noon](r-noon/noon.png)

*noon* · 199 draw calls · 857230 triangles · clock 12.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-noon-cst

Noon at CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![noon-cst](r-noon-cst/noon-cst.png)

*noon-cst* · 195 draw calls · 908732 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### r-dusk

The sea at the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](r-dusk/gateway-dusk.png)

*gateway-dusk* · 194 draw calls · 741112 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-sea-night

The Gateway at night: floodlit arch, its plaza and the water.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=21&weather=clear&cam=295.6,7,521.5,260,2.8,55&mute=1&nosave=1`

![gateway-night](r-sea-night/gateway-night.png)

*gateway-night* · 163 draw calls · 593694 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-rain-night

Wet road with traffic at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](r-rain-night/rain-night.png)

*rain-night* · 245 draw calls · 859387 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-rain-drive

A sedan in rain at Flora.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](r-rain-drive/rain-drive.png)

*rain-drive* · 248 draw calls · 1019727 triangles · clock 20.50 · rain

Player at end: mode driving, (-18.54, -3.17), 19.9 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-noon

Storm at noon on the Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm-noon](r-storm-noon/storm-noon.png)

*storm-noon* · 203 draw calls · 951150 triangles · clock 12.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-foot-lamp

The player on foot at night under a street lamp.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22&weather=clear&mute=1&nosave=1`

![foot-lamp](r-foot-lamp/foot-lamp.png)

*foot-lamp* · 230 draw calls · 935155 triangles · clock 22.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-drive-night

Headlights on a dry road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&veh=taxi&time=22&weather=clear&mute=1&nosave=1`

![drive-night](r-drive-night/drive-night.png)

*drive-night* · 191 draw calls · 766962 triangles · clock 22.00 · clear

Player at end: mode driving, (-480.15, -224.77), 24.9 km/h, health 100, wanted 0, on Marine Drive.

### r-explosion

An explosion at 0.1, 0.5 and 1.5 s, close up, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=17.6&weather=clear&manual=1&traffic=0&cam=-474,2.4,-60,0,2,60&mute=1&nosave=1`

![boom-early](r-explosion/boom-early.png)

*boom-early* · 158 draw calls · 525012 triangles · clock 17.60 · clear

![boom-mid](r-explosion/boom-mid.png)

*boom-mid* · 165 draw calls · 573898 triangles · clock 17.60 · clear

![boom-smoke](r-explosion/boom-smoke.png)

*boom-smoke* · 177 draw calls · 624451 triangles · clock 17.60 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-effects

Every small effect in a row: blood, dust, debris, sparks, fire, muzzle flash, decals.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&manual=1&traffic=0&cam=-474,1.4,-61,0,-6,60&mute=1&nosave=1`

![effects](r-effects/effects.png)

*effects* · 173 draw calls · 529636 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-wall

Bullet holes on a wall, 2.5 m from it, in daylight.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=11&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![wall](r-wall/wall.png)

*wall* · 182 draw calls · 706933 triangles · clock 11.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-programs

Every shader program alive, with the objects that use it.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=21&weather=rain&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-night

Storm at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-night/before.png)

*before* · 133 draw calls · 347523 triangles · clock 23.00 · storm

![flash](r-storm-night/flash.png)

*flash* · 207 draw calls · 889839 triangles · clock 23.00 · storm

![after](r-storm-night/after.png)

*after* · 209 draw calls · 920076 triangles · clock 23.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-storm-sea

Storm over the bay at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-sea/before.png)

*before* · 161 draw calls · 470632 triangles · clock 23.00 · storm

![flash](r-storm-sea/flash.png)

*flash* · 206 draw calls · 783437 triangles · clock 23.00 · storm

![after](r-storm-sea/after.png)

*after* · 220 draw calls · 802781 triangles · clock 23.00 · storm

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-tracers

Rifle fire crossing in front of the camera and from beside it, at dusk, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=haze&manual=1&traffic=0&mute=1&nosave=1`

![tracers](r-tracers/tracers.png)

*tracers* · 191 draw calls · 780037 triangles · clock 19.50 · haze

![tracers-2](r-tracers/tracers-2.png)

*tracers-2* · 166 draw calls · 721442 triangles · clock 19.50 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-explosion-night

The same explosion at night, where exposure is highest.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&manual=1&traffic=0&cam=-474,2.4,-54,0,2,60&mute=1&nosave=1`

![night-flash](r-explosion-night/night-flash.png)

*night-flash* · 175 draw calls · 545332 triangles · clock 21.50 · clear

![night-early](r-explosion-night/night-early.png)

*night-early* · 179 draw calls · 579593 triangles · clock 21.50 · clear

![night-mid](r-explosion-night/night-mid.png)

*night-mid* · 182 draw calls · 595478 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-close-day

Player close up by day: skin, cloth, contact shade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=9.5&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![face](r-close-day/face.png)

*face* · 147 draw calls · 294399 triangles · clock 9.50 · clear

![back](r-close-day/back.png)

*back* · 108 draw calls · 309323 triangles · clock 9.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-cars-street

Paint and glass in a street by day: the reflected skyline.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=taxi&time=10&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![car](r-cars-street/car.png)

*car* · 241 draw calls · 759508 triangles · clock 10.00 · clear

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### render8-start

Default start, real time: scale and budgets.

URL: `/?mute=1&nosave=1`

![start](render8-start/start.png)

*start* · 192 draw calls · 826704 triangles · clock 18.32 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget
- ok: render scale is at least 0.9 at the end

### render8-rain-drive

Driving through Flora in rain at night.

URL: `/?pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](render8-rain-drive/rain-drive.png)

*rain-drive* · 245 draw calls · 986936 triangles · clock 20.60 · rain

Player at end: mode driving, (5.87, -12.05), 5.9 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget
- ok: render scale is at least 0.9 at the end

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

*far* · 186 draw calls · 669500 triangles · clock 12.01 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: one batched mesh with blocks in it
- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-necklace

The sea.

URL: `/?hud=0&freeze=1&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](render8-sea-necklace/necklace.png)

*necklace* · 205 draw calls · 588803 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-bay-night

The sea.

URL: `/?hud=0&freeze=1&pos=promenade&time=21&weather=clear&cam=-500,3.4,-180,320,-5,60&mute=1&nosave=1`

![bay-night](render8-sea-bay-night/bay-night.png)

*bay-night* · 157 draw calls · 599395 triangles · clock 21.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-bay-day

The sea.

URL: `/?hud=0&freeze=1&pos=promenade&time=16&weather=clear&cam=-500,3.4,-180,300,-5,60&mute=1&nosave=1`

![bay-day](render8-sea-bay-day/bay-day.png)

*bay-day* · 107 draw calls · 379337 triangles · clock 16.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-bay-rain

The sea.

URL: `/?hud=0&freeze=1&pos=promenade&time=22&weather=rain&cam=-500,3.4,-180,320,-5,60&mute=1&nosave=1`

![bay-rain](render8-sea-bay-rain/bay-rain.png)

*bay-rain* · 165 draw calls · 584891 triangles · clock 22.00 · rain

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-bay-air

The sea.

URL: `/?hud=0&freeze=1&pos=promenade&time=9&weather=clear&cam=-900,120,-100,60,-14,60&mute=1&nosave=1`

![bay-air](render8-sea-bay-air/bay-air.png)

*bay-air* · 117 draw calls · 426720 triangles · clock 9.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-lanes

The sea.

URL: `/?hud=0&freeze=1&pos=marine&time=12&weather=clear&cam=-500,60,-60,20,-35,62&mute=1&nosave=1`

![lanes](render8-sea-lanes/lanes.png)

*lanes* · 195 draw calls · 796400 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-gateway-dusk

The harbour off the Gateway.

URL: `/?hud=0&freeze=1&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](render8-sea-gateway-dusk/gateway-dusk.png)

*gateway-dusk* · 194 draw calls · 741554 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### render8-sea-gateway-night

The harbour off the Gateway.

URL: `/?hud=0&freeze=1&pos=gateway&time=21&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-night](render8-sea-gateway-night/gateway-night.png)

*gateway-night* · 164 draw calls · 597474 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: at most 40 shader programs
- ok: draw calls and triangles within budget

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 216 draw calls · 870051 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 148 draw calls · 564425 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 232 draw calls · 940253 triangles · clock 19.17 · haze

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

*behind* · 255 draw calls · 655930 triangles · clock 16.00 · clear

![turn-4](cam7-wall/turn-4.png)

*turn-4* · 213 draw calls · 587223 triangles · clock 16.00 · clear

![turn-8](cam7-wall/turn-8.png)

*turn-8* · 130 draw calls · 457896 triangles · clock 16.00 · clear

Player at end: mode foot, (-291, -142.32), 0 km/h, health 100, wanted 0, on block.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-lane

In a lane 1.8 m wide between two buildings.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&mute=1&nosave=1`

![behind](cam7-lane/behind.png)

*behind* · 177 draw calls · 512897 triangles · clock 16.00 · clear

![turn-4](cam7-lane/turn-4.png)

*turn-4* · 250 draw calls · 787084 triangles · clock 16.00 · clear

![turn-8](cam7-lane/turn-8.png)

*turn-8* · 154 draw calls · 727911 triangles · clock 16.00 · clear

Player at end: mode foot, (114.03, -161.29), 0 km/h, health 100, wanted 0, on block.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-cafe

Behind the cashier in the café.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&inside=cafe&mute=1&nosave=1`

![behind](cam7-cafe/behind.png)

*behind* · 22 draw calls · 105632 triangles · clock 16.00 · clear

![turn-4](cam7-cafe/turn-4.png)

*turn-4* · 29 draw calls · 145138 triangles · clock 16.00 · clear

![turn-8](cam7-cafe/turn-8.png)

*turn-8* · 19 draw calls · 90184 triangles · clock 16.00 · clear

Player at end: mode foot, (3996.6, -1.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-platform

On the first CST platform, between the hall and the train.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&mute=1&nosave=1`

![behind](cam7-platform/behind.png)

*behind* · 249 draw calls · 692614 triangles · clock 16.00 · clear

![turn-4](cam7-platform/turn-4.png)

*turn-4* · 199 draw calls · 752593 triangles · clock 16.00 · clear

![turn-8](cam7-platform/turn-8.png)

*turn-8* · 262 draw calls · 825741 triangles · clock 16.00 · clear

Player at end: mode foot, (252.4, -506), 0 km/h, health 100, wanted 0, on plaza.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-coach

Aboard a local, in the doorway. Seats, straps and rails hide some of the figure; the coach is full of them.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=12&freeze=1&pos=churchgate&mute=1&nosave=1`

![behind](cam7-coach/behind.png)

*behind* · 179 draw calls · 712941 triangles · clock 12.00 · clear

![turn-4](cam7-coach/turn-4.png)

*turn-4* · 194 draw calls · 879864 triangles · clock 12.00 · clear

![turn-8](cam7-coach/turn-8.png)

*turn-8* · 192 draw calls · 976178 triangles · clock 12.00 · clear

Player at end: mode train, (-305.98, -189.72), 0 km/h, health 100, wanted 0, on rail.

- ok: nothing drawn between the lens and the chest at 9 of 12 turns
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.45 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-metro

Aboard the metro in the tunnel.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&inside=metro-churchgate&mute=1&nosave=1`

![behind](cam7-metro/behind.png)

*behind* · 32 draw calls · 222820 triangles · clock 16.00 · clear

![turn-4](cam7-metro/turn-4.png)

*turn-4* · 32 draw calls · 254482 triangles · clock 16.00 · clear

![turn-8](cam7-metro/turn-8.png)

*turn-8* · 32 draw calls · 238858 triangles · clock 16.00 · clear

Player at end: mode foot, (4882.38, -6.7), 0 km/h, health 100, wanted 0, on plaza.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### hud7-street

On foot: hints, notices, talk, a prompt beside a taxi, speech, place names.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=promenade&mute=1&nosave=1`

![talk](hud7-street/talk.png)

*talk* · 141 draw calls · 470326 triangles · clock 20.00 · clear

![speech](hud7-street/speech.png)

*speech* · 129 draw calls · 450174 triangles · clock 20.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: talk menu, speech and prompt were on screen
- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-job

A job card, the wheel, the radio, wanted, a paid ticket with speech, a gun.

URL: `/?manual=1&seed=1947&traffic=0.3&peds=0.3&weather=clear&time=20&freeze=1&pos=churchgate&mute=1&nosave=1`

![card](hud7-job/card.png)

*card* · 211 draw calls · 816545 triangles · clock 20.00 · clear

![wanted](hud7-job/wanted.png)

*wanted* · 231 draw calls · 906784 triangles · clock 20.00 · clear

![ticket](hud7-job/ticket.png)

*ticket* · 258 draw calls · 949735 triangles · clock 20.00 · clear

Player at end: mode foot, (-298.03, -80.62), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: card, dial, ticket and speed fan were on screen
- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-small

The same in a small 4:3 window.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=churchgate&mute=1&nosave=1`

![small](hud7-small/small.png)

*small* · 158 draw calls · 555670 triangles · clock 20.00 · clear

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-map

Names stay on the sheet of the full map.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=promenade&mute=1&nosave=1`

![full-map](hud7-map/full-map.png)

*full-map* · 130 draw calls · 343485 triangles · clock 20.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no name is cut off by an edge

### view-map-overview

The whole map from above, north up.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=18&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![overview](view-map-overview/overview.png)

*overview* · 217 draw calls · 1394654 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 193 draw calls · 575812 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 206 draw calls · 863408 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 227 draw calls · 807718 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 194 draw calls · 741204 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 262 draw calls · 1003792 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 199 draw calls · 924924 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 251 draw calls · 881974 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 248 draw calls · 992079 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 240 draw calls · 768251 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 171 draw calls · 722334 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 236 draw calls · 979958 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 231 draw calls · 945276 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 191 draw calls · 800688 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 224 draw calls · 997024 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 242 draw calls · 967503 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 250 draw calls · 866780 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-499,4.5,-330,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 142 draw calls · 500583 triangles · clock 22.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.


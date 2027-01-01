# Capture index — captures/round-8/b2

- Captured: 2026-12-31T21:57:49.306Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 71, failed gates: 3
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| soak-marine-drive | life | 282 | 945682 | stepped | – | 8.353 | 70 | 194 | 0 | pass |
| soak-cst | life | 287 | 1200145 | stepped | – | 9.518 | 70 | 173 | 0 | pass |
| soak-causeway | life | 236 | 922776 | stepped | – | 12.435 | 70 | 124 | 0 | pass |
| soak-marine-vn | life | 306 | 926296 | stepped | – | 6.31 | 70 | 144 | 0 | pass |
| soak-regal | life | 313 | 1253287 | stepped | – | 4.275 | 39 | 173 | 0 | pass |
| soak-noon-ballard | life | 253 | 637044 | stepped | – | 11.137 | 55 | 120 | 0 | pass |
| noon-cst | life | 220 | 932799 | 31.3 | 95.2 | 7.01 | 69 | 174 | 0 | pass |
| noon-flora | life | 265 | 867425 | 40 | 71.5 | 5.916 | 51 | 170 | 0 | pass |
| noon-churchgate | life | 272 | 909619 | 17.9 | 137 | 10.23 | 67 | 199 | 0 | pass |
| noon-chowpatty | life | 276 | 884192 | 31.3 | 74.4 | 7.053 | 43 | 186 | 0 | pass |
| noon-marine-drive | life | 0 | 0 | – | – | – | – | – | 8 | FAIL |
| spawn-clearance | life | 346 | 1084663 | stepped | – | 4.823 | 31 | 129 | 0 | pass |
| train-ride | life | 348 | 1170393 | stepped | – | 3.746 | 36 | 86 | 0 | pass |
| train-ride-cst | life | 280 | 1219898 | stepped | – | 3.317 | 28 | 95 | 0 | pass |
| trains | life | 261 | 905366 | stepped | – | 12.748 | 27 | 204 | 0 | pass |
| signals | life | 284 | 920807 | stepped | – | 8.585 | 70 | 176 | 0 | pass |
| roundabout | life | 305 | 1024777 | stepped | – | 7.336 | 70 | 178 | 0 | pass |
| peds-flee | life | 174 | 682293 | stepped | – | 8.682 | 31 | 189 | 0 | pass |
| traffic-gunfire | life | 297 | 1063726 | stepped | – | 7.489 | 70 | 204 | 0 | pass |
| ped-hurt | life | 220 | 855607 | stepped | – | 6.722 | 57 | 147 | 0 | pass |
| wanted-arrest | life | 302 | 1087616 | stepped | – | 6.194 | 70 | 151 | 0 | pass |
| wanted-escape | life | 282 | 910624 | stepped | – | 5.99 | 50 | 167 | 0 | pass |
| wanted-lethal-3 | life | 277 | 841845 | stepped | – | 3.695 | 27 | 203 | 0 | pass |
| wanted-lethal-4 | life | 292 | 906294 | stepped | – | 3.992 | 24 | 204 | 0 | pass |
| wanted-lethal-5 | life | 281 | 1041927 | stepped | – | 3.918 | 28 | 192 | 0 | pass |
| wanted-2 | life | 295 | 958957 | stepped | – | 8.009 | 65 | 217 | 0 | pass |
| small-hours | life | 156 | 430228 | stepped | – | 1.691 | 18 | 38 | 0 | pass |
| wanted-3 | life | 0 | 0 | stepped | – | – | – | – | 0 | FAIL |
| wanted-5 | life | 319 | 1071268 | stepped | – | 4.136 | 30 | 158 | 0 | pass |
| wanted-chase | life | 312 | 941013 | stepped | – | 4.298 | 25 | 81 | 0 | pass |
| cricket | life | 195 | 595355 | stepped | – | 4.634 | 53 | 180 | 0 | pass |
| gateway | life | 124 | 463757 | stepped | – | 1.923 | 7 | 114 | 0 | pass |
| determinism-a | life | 246 | 961164 | stepped | – | 6.343 | 60 | 170 | 0 | pass |
| determinism-b | life | 246 | 961164 | stepped | – | 6.499 | 60 | 170 | 0 | pass |
| density-marine-drive | life | 262 | 705847 | stepped | – | 6.023 | 65 | 158 | 0 | pass |
| density-flora | life | 283 | 971223 | stepped | – | 6.792 | 62 | 181 | 0 | pass |
| density-cst | life | 263 | 1069923 | stepped | – | 7.706 | 70 | 175 | 0 | pass |
| keep-clear | life | 290 | 967212 | stepped | – | 6.437 | 55 | 168 | 0 | pass |
| arrest-mission | life | 302 | 1101796 | stepped | – | 6.522 | 58 | 172 | 0 | pass |
| arrest-pinned | life | 304 | 1144972 | stepped | – | 8.242 | 66 | 204 | 0 | pass |
| chase7-3-marine-1947 | life7 | 314 | 758987 | stepped | – | 9.008 | 49 | 144 | 0 | pass |
| chase7-4-marine-1947 | life7 | 314 | 832006 | stepped | – | 5.001 | 24 | 113 | 0 | pass |
| chase7-5-marine-1947 | life7 | 322 | 864968 | stepped | – | 4.381 | 22 | 114 | 0 | pass |
| chase7-3-marine-7 | life7 | 289 | 766249 | stepped | – | 8.154 | 56 | 139 | 0 | pass |
| chase7-4-marine-7 | life7 | 320 | 831987 | stepped | – | 4.314 | 38 | 136 | 0 | pass |
| chase7-5-marine-7 | life7 | 295 | 865931 | stepped | – | 4.524 | 44 | 144 | 0 | pass |
| chase7-3-marine-2026 | life7 | 315 | 851507 | stepped | – | 6.786 | 49 | 138 | 0 | pass |
| chase7-4-marine-2026 | life7 | 312 | 798095 | stepped | – | 6.124 | 27 | 113 | 0 | pass |
| chase7-5-marine-2026 | life7 | 307 | 776167 | stepped | – | 4.614 | 24 | 124 | 0 | pass |
| chase7-3-fort-1947 | life7 | 312 | 1090255 | stepped | – | 6.454 | 21 | 156 | 0 | pass |
| chase7-4-fort-1947 | life7 | 312 | 1043064 | stepped | – | 3.76 | 19 | 72 | 0 | pass |
| chase7-5-fort-1947 | life7 | 312 | 985192 | stepped | – | 3.848 | 22 | 52 | 0 | pass |
| chase7-3-fort-7 | life7 | 316 | 922626 | stepped | – | 3.282 | 17 | 62 | 0 | pass |
| chase7-4-fort-7 | life7 | 316 | 969208 | stepped | – | 3.675 | 21 | 78 | 0 | pass |
| chase7-5-fort-7 | life7 | 316 | 1016909 | stepped | – | 3.439 | 18 | 96 | 0 | pass |
| chase7-3-fort-2026 | life7 | 320 | 942107 | stepped | – | 4.355 | 21 | 80 | 0 | pass |
| chase7-4-fort-2026 | life7 | 320 | 940973 | stepped | – | 2.998 | 17 | 43 | 0 | pass |
| chase7-5-fort-2026 | life7 | 320 | 964402 | stepped | – | 4.311 | 24 | 90 | 0 | pass |
| fight7-1947 | life7 | 282 | 914139 | stepped | – | 3.707 | 29 | 198 | 0 | pass |
| fight7-7 | life7 | 273 | 968138 | stepped | – | 4.03 | 28 | 183 | 0 | pass |
| fight7-2026 | life7 | 274 | 903781 | stepped | – | 4.368 | 29 | 185 | 0 | pass |
| life8-chase-5-marine-1947 | life8 | 322 | 915232 | stepped | – | 4.626 | 22 | 114 | 0 | pass |
| life8-chase-5-fort-7 | life8 | 0 | 0 | stepped | – | – | – | – | 0 | FAIL |
| life8-chase-4-fort-7 | life8 | 316 | 969248 | stepped | – | 4.039 | 21 | 78 | 0 | pass |
| life8-chase-4-marine-2026 | life8 | 312 | 850101 | stepped | – | 5.587 | 27 | 113 | 0 | pass |
| life8-gunfire-1947 | life8 | 297 | 1063726 | stepped | – | 8.564 | 70 | 204 | 0 | pass |
| life8-gunfire-7 | life8 | 286 | 1075851 | stepped | – | 8.314 | 67 | 195 | 0 | pass |
| life8-gunfire-2026 | life8 | 289 | 1139428 | stepped | – | 7.371 | 69 | 195 | 0 | pass |
| life8-box-in | life8 | 222 | 596496 | stepped | – | 1.03 | 12 | 0 | 0 | pass |
| life8-passive-4 | life8 | 328 | 976130 | stepped | – | 2.833 | 18 | 188 | 0 | pass |
| life8-passive-5 | life8 | 300 | 1022663 | stepped | – | 4.842 | 34 | 187 | 0 | pass |

## Scenarios

### soak-marine-drive

Sixty simulated seconds of streets at marine-drive: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=marine-drive&time=18.2&mute=1&nosave=1`

![marine-drive](soak-marine-drive/marine-drive.png)

*marine-drive* · 250 draw calls · 945682 triangles · clock 19.20 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
- ok: people keep apart: never four within an arm of one spot
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot, the standing player included
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### soak-cst

Sixty simulated seconds of streets at cst: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=cst&time=19&mute=1&nosave=1`

![cst](soak-cst/cst.png)

*cst* · 263 draw calls · 1200145 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
- ok: people keep apart: never four within an arm of one spot
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot, the standing player included
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### soak-causeway

Sixty simulated seconds of streets at causeway: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=causeway&time=18.6&mute=1&nosave=1`

![causeway](soak-causeway/causeway.png)

*causeway* · 203 draw calls · 922776 triangles · clock 19.60 · haze

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
- ok: people keep apart: never four within an arm of one spot
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot, the standing player included
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### soak-marine-vn

Four minutes of evening traffic on northbound Marine Drive below Veer Nariman Road, with the player stopped in a car in the second lane: nobody within 150 m sits still for more than 15 s except at a red light.

URL: `/?manual=1&pos=marine-drive&time=20&freeze=1&mute=1&nosave=1`

![marine-vn](soak-marine-vn/marine-vn.png)

*marine-vn* · 228 draw calls · 926296 triangles · clock 20.00 · haze

Player at end: mode driving, (-481, -60.08), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: nobody within 150 m of the player sits still over 15 s other than at a red light
- ok: and the drive is busy and flowing

### soak-regal

Sixty simulated seconds of streets at regal: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=regal&time=12&mute=1&nosave=1`

![regal](soak-regal/regal.png)

*regal* · 313 draw calls · 1253287 triangles · clock 13.00 · haze

Player at end: mode foot, (29.87, 369.27), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
- ok: people keep apart: never four within an arm of one spot
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot, the standing player included
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### soak-noon-ballard

Sixty simulated seconds of streets at ballard at noon: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=ballard&time=12.5&mute=1&nosave=1`

![noon-ballard](soak-noon-ballard/noon-ballard.png)

*noon-ballard* · 174 draw calls · 637044 triangles · clock 13.50 · haze

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
- ok: people keep apart: never four within an arm of one spot
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot, the standing player included
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall
- ok: nobody lines up along the foot of a wall

### noon-cst

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=cst&time=12&weather=clear&freeze=1&hud=0&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![noon](noon-cst/noon.png)

*noon* · 205 draw calls · 932799 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-flora

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=flora&time=12&weather=clear&freeze=1&hud=0&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![noon](noon-flora/noon.png)

*noon* · 193 draw calls · 812368 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-churchgate

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=churchgate&time=12&weather=clear&freeze=1&hud=0&cam=-252,5,-62,185,-4,66&mute=1&nosave=1`

![noon](noon-churchgate/noon.png)

*noon* · 219 draw calls · 871774 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-chowpatty

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=chowpatty&time=12&weather=clear&freeze=1&hud=0&cam=-690,7,-871,110,-6,66&mute=1&nosave=1`

![noon](noon-chowpatty/noon.png)

*noon* · 237 draw calls · 840232 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-marine-drive

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=marine-drive&time=12&weather=clear&freeze=1&hud=0&cam=-484,3,60,30,0,62&mute=1&nosave=1`

- console error: `THREE.WebGLProgram: Shader Error 0 - VALIDATE_STATUS false

Material Name: 
Material Type: MeshDepthMaterial

Program Info Log: 

`
- console warn: `WebGL: INVALID_OPERATION: useProgram: program not valid`
- console error: `THREE.WebGLProgram: Shader Error 1282 - VALIDATE_STATUS false

Material Name: 
Material Type: MeshDepthMaterial

Program Info Log: 

`
- console warn: `WebGL: INVALID_OPERATION: useProgram: program not valid`
- console error: `THREE.WebGLProgram: Shader Error 1282 - VALIDATE_STATUS false

Material Name: 
Material Type: MeshDepthMaterial

Program Info Log: 

`
- console warn: `WebGL: INVALID_OPERATION: useProgram: program not valid`
- console warn: `WebGL: INVALID_OPERATION: useProgram: program not valid`
- console error: `THREE.WebGLProgram: Shader Error 1282 - VALIDATE_STATUS false

Material Name: 
Material Type: MeshDepthMaterial

Program Info Log: 

`

- **GATE FAILED**: harness: Runtime.callFunctionOn timed out. Increase the 'protocolTimeout' setting in launch/connect calls for a higher timeout if needed.
- **GATE FAILED**: 8 console error(s): THREE.WebGLProgram: Shader Error 0 - VALIDATE_STATUS false

Material Name: 
Material Type: MeshDepthMaterial

Program Info Log: 



### spawn-clearance

Nobody stands within 1.5 m of the player at boot, after a teleport or after a respawn, nor walks into them in the next two seconds.

URL: `/?manual=1&pos=marine-drive&time=12&mute=1&nosave=1`

![after-teleport](spawn-clearance/after-teleport.png)

*after-teleport* · 145 draw calls · 1084663 triangles · clock 13.51 · haze

Player at end: mode foot, (252.3, -655.97), 0 km/h, health 52.4258233748996, wanted 0, on rail.

- ok: no pedestrian within 1.5 m at any spawn, respawn or teleport

### train-ride

Board a local at the western terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=churchgate&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride/platform.png)

*platform* · 259 draw calls · 1147373 triangles · clock 12.51 · clear

![inside](train-ride/inside.png)

*inside* · 246 draw calls · 1094840 triangles · clock 13.08 · clear

![north-edge](train-ride/north-edge.png)

*north-edge* · 250 draw calls · 1170393 triangles · clock 14.96 · clear

![back](train-ride/back.png)

*back* · 278 draw calls · 1091438 triangles · clock 16.97 · clear

Player at end: mode foot, (-304.7, -222.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### train-ride-cst

Board a local at the central terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=cst&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride-cst/platform.png)

*platform* · 213 draw calls · 1124298 triangles · clock 12.51 · clear

![inside](train-ride-cst/inside.png)

*inside* · 164 draw calls · 919872 triangles · clock 13.35 · clear

![north-edge](train-ride-cst/north-edge.png)

*north-edge* · 173 draw calls · 1130859 triangles · clock 13.40 · clear

![back](train-ride-cst/back.png)

*back* · 265 draw calls · 1219898 triangles · clock 14.13 · clear

Player at end: mode foot, (254.77, -572.64), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### trains

Local trains come in, stand at the platforms for at least 20 s and leave, at both termini.

URL: `/?manual=1&pos=churchgate&time=12&weather=clear&cam=-299,2.9,-153,357,-2,66&mute=1&nosave=1`

![churchgate](trains/churchgate.png)

*churchgate* · 187 draw calls · 905366 triangles · clock 15.33 · clear

![cab](trains/cab.png)

*cab* · 191 draw calls · 713406 triangles · clock 15.33 · clear

![cst](trains/cst.png)

*cst* · 212 draw calls · 654065 triangles · clock 15.34 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every train arrives, stands at least 20 s and departs

### signals

At a signal junction vehicles stop for red and go on green.

URL: `/?manual=1&pos=cst&time=15&mute=1&nosave=1`

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: vehicles queue at red and cross on green
- ok: next to nobody enters against a red (late amber excepted)

### roundabout

Flora Fountain: traffic circulates clockwise and leaves again.

URL: `/?manual=1&pos=flora&time=16&mute=1&nosave=1`

Player at end: mode foot, (-29.54, 0.94), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least twenty vehicles went round in a minute
- ok: all of them clockwise

### peds-flee

Gunfire in a crowd: people run or cower, pigeons scatter, one star.

URL: `/?manual=1&pos=gateway&time=17.5&mute=1&nosave=1`

![panic](peds-flee/panic.png)

*panic* · 161 draw calls · 682293 triangles · clock 17.61 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 1, on P. J. Ramchandani Marg.

- ok: people flee or cower
- ok: pigeons take off
- ok: shots fired in public bring a star

### traffic-gunfire

Shots in the street: drivers stop short, back away, or leave the car and run; nobody cruises past.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![street](traffic-gunfire/street.png)

*street* · 237 draw calls · 925579 triangles · clock 17.28 · haze

Player at end: mode foot, (-29.74, 1.31), 2.6 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: nobody cruises within 40 m of the shots
- ok: some back away, some leave the car and run
- ok: and the street comes back to life

### ped-hurt

Hitting and killing a pedestrian: reactions and events; a driver dragged out of a car reacts.

URL: `/?manual=1&pos=causeway&time=17&mute=1&nosave=1`

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 1, on Colaba Causeway.

- ok: hit, then killed, with events
- ok: a driver pulled out of a car gets up and reacts

### wanted-arrest

One star: constables on foot come and arrest a player who stands still.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![arrest](wanted-arrest/arrest.png)

*arrest* · 247 draw calls · 1087616 triangles · clock 17.32 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: officers on foot, no cars at one star
- ok: the player is arrested
- ok: the slate is clean afterwards

### wanted-escape

Out of sight, the search winds down.

URL: `/?manual=1&pos=oval&time=15&mute=1&nosave=1`

Player at end: mode foot, (156.03, -671.52), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: searching, then clear
- ok: losing one star takes about 40 s, not a moment

### wanted-lethal-3

Standing still at 3 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-3](wanted-lethal-3/lethal-3.png)

*lethal-3* · 193 draw calls · 841845 triangles · clock 13.43 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 3, on Veer Nariman Road.

- ok: dead within 40 s of the first shot

### wanted-lethal-4

Standing still at 4 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-4](wanted-lethal-4/lethal-4.png)

*lethal-4* · 204 draw calls · 906294 triangles · clock 13.48 · haze

Player at end: mode dead, (-29.55, 0.99), 0 km/h, health 0, wanted 4, on Veer Nariman Road.

- ok: dead within 20 s of the first shot

### wanted-lethal-5

Standing still at 5 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-5](wanted-lethal-5/lethal-5.png)

*lethal-5* · 239 draw calls · 1041927 triangles · clock 13.29 · haze

Player at end: mode dead, (-29.69, 1.03), 0 km/h, health 0, wanted 5, on Veer Nariman Road.

- ok: dead within 8 s of the first shot

### wanted-2

Two stars: officers hold fire on an unarmed player who stands still, and shoot at one who is armed.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

Player at end: mode foot, (-29.4, 1.72), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: fire only at an armed or fleeing player

### small-hours

Three in the morning: a quiet city.

URL: `/?manual=1&pos=marine-drive&time=3&mute=1&nosave=1`

![small-hours](small-hours/small-hours.png)

*small-hours* · 156 draw calls · 430228 triangles · clock 3.17 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: few cars, few people, no cricket

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds
- ok: alive and still wanted for the picture

- **GATE FAILED**: harness: ENOSPC: no space left on device, write

### wanted-5

Standing one's ground at 5 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-5](wanted-5/stars-5.png)

*stars-5* · 230 draw calls · 1028647 triangles · clock 19.52 · haze

![chase-5](wanted-5/chase-5.png)

*chase-5* · 241 draw calls · 1071268 triangles · clock 20.31 · haze

Player at end: mode driving, (40.62, -100.16), 60.6 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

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

*chase* · 222 draw calls · 941013 triangles · clock 19.72 · haze

Player at end: mode driving, (179.51, -404.29), 61.2 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out
- ok: patrol cars ram

### cricket

Cricket on the Oval: bowler, batter and fielders play balls.

URL: `/?manual=1&pos=oval&time=16&cam=-120,3,150,290,-5,50&mute=1&nosave=1`

![oval](cricket/oval.png)

*oval* · 195 draw calls · 595355 triangles · clock 16.42 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: a match is being played

### gateway

The plaza, the boats and the launch.

URL: `/?manual=1&time=17.5&pos=gateway&cam=210,7,520,95,-8,60&mute=1&nosave=1`

![harbour](gateway/harbour.png)

*harbour* · 124 draw calls · 463757 triangles · clock 17.67 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: boats off the Gateway

### determinism-a

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-30.01, 0.98), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

### determinism-b

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-30.01, 0.98), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

### density-marine-drive

How many vehicles are within 100 m of the player at noon at marine-drive, and what they cost to simulate.

URL: `/?manual=1&pos=marine-drive&time=12&weather=clear&mute=1&nosave=1`

![marine-drive](density-marine-drive/marine-drive.png)

*marine-drive* · 174 draw calls · 705847 triangles · clock 12.67 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### density-flora

How many vehicles are within 100 m of the player at noon at flora, and what they cost to simulate.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![flora](density-flora/flora.png)

*flora* · 211 draw calls · 971223 triangles · clock 12.67 · clear

Player at end: mode foot, (-29.55, 0.99), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### density-cst

How many vehicles are within 100 m of the player at noon at cst, and what they cost to simulate.

URL: `/?manual=1&pos=cst&time=12&weather=clear&mute=1&nosave=1`

![cst](density-cst/cst.png)

*cst* · 204 draw calls · 1069923 triangles · clock 12.67 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### keep-clear

A mission asks for a circle in the nearside lane to stay empty: nothing parks, sells or stops in it, traffic finds its way round, and it fills again afterwards.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![circle](keep-clear/circle.png)

*circle* · 287 draw calls · 967212 triangles · clock 13.08 · clear

Player at end: mode foot, (-29.55, 0.99), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing stops, parks or sells in the circle
- ok: the street past the circle still flows: nobody waits more than 4 s for the circle itself
- ok: released

### arrest-mission

While a mission says a fight is on, a constable standing next to the player makes no arrest; once it is over, they do.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

Player at end: mode busted, (-30.36, 0.7), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: no arrest for twenty seconds with a constable in reach
- ok: the arrest comes once the rule is lifted

### arrest-pinned

A car boxed in by a bus is not an excuse for an arrest; when the bus has gone, the constable makes it at the door.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

Player at end: mode busted, (-55.89, -18.63), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: no arrest while the car is pinned
- ok: the arrest is made at the car door

### chase7-3-marine-1947

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-1947/contact.png)

*contact* · 216 draw calls · 758987 triangles · clock 19.17 · haze

Player at end: mode driving, (-478.42, -92.63), 31.9 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-1947

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-1947/in-view.png)

*in-view* · 220 draw calls · 832006 triangles · clock 19.14 · haze

![late](chase7-4-marine-1947/late.png)

*late* · 201 draw calls · 769043 triangles · clock 19.47 · haze

Player at end: mode driving, (-483.53, -221.92), 0 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-1947

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-1947/in-view.png)

*in-view* · 208 draw calls · 864968 triangles · clock 19.14 · haze

![late](chase7-5-marine-1947/late.png)

*late* · 186 draw calls · 736909 triangles · clock 19.47 · haze

Player at end: mode driving, (-483.01, -221.09), 0.6 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-marine-7

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-7/contact.png)

*contact* · 217 draw calls · 766249 triangles · clock 19.15 · haze

Player at end: mode driving, (-481.87, -88.39), 24.2 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-7

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-7/in-view.png)

*in-view* · 216 draw calls · 831987 triangles · clock 19.14 · haze

![late](chase7-4-marine-7/late.png)

*late* · 200 draw calls · 712283 triangles · clock 19.47 · haze

Player at end: mode driving, (-473.58, -91.93), 0.9 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-7

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-7/in-view.png)

*in-view* · 214 draw calls · 865931 triangles · clock 19.14 · haze

![late](chase7-5-marine-7/late.png)

*late* · 220 draw calls · 785779 triangles · clock 19.47 · haze

Player at end: mode driving, (-481.86, -106.2), 2.1 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-marine-2026

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-2026/contact.png)

*contact* · 221 draw calls · 851507 triangles · clock 19.15 · haze

Player at end: mode driving, (-478.6, -89.81), 30.2 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-2026

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-2026/in-view.png)

*in-view* · 206 draw calls · 798095 triangles · clock 19.35 · haze

![late](chase7-4-marine-2026/late.png)

*late* · 195 draw calls · 724108 triangles · clock 19.47 · haze

Player at end: mode driving, (-481, -208.24), 22.9 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-2026

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-2026/in-view.png)

*in-view* · 203 draw calls · 771411 triangles · clock 19.35 · haze

![late](chase7-5-marine-2026/late.png)

*late* · 197 draw calls · 776167 triangles · clock 19.47 · haze

Player at end: mode driving, (-456.31, -219.2), 2.2 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-1947

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-1947/contact.png)

*contact* · 246 draw calls · 1090255 triangles · clock 19.15 · haze

Player at end: mode driving, (8.56, -30.74), 40 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-1947

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-1947/in-view.png)

*in-view* · 237 draw calls · 1043064 triangles · clock 19.15 · haze

![late](chase7-4-fort-1947/late.png)

*late* · 209 draw calls · 971920 triangles · clock 19.47 · haze

Player at end: mode driving, (74.14, -179.32), 63.6 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-1947

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-1947/in-view.png)

*in-view* · 213 draw calls · 985192 triangles · clock 19.38 · haze

![late](chase7-5-fort-1947/late.png)

*late* · 201 draw calls · 879031 triangles · clock 19.47 · haze

Player at end: mode driving, (97.67, -229.17), 61.1 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-7

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-7/contact.png)

*contact* · 196 draw calls · 922626 triangles · clock 19.28 · haze

Player at end: mode driving, (68.62, -165.03), 74.7 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-7

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-7/in-view.png)

*in-view* · 216 draw calls · 969208 triangles · clock 19.21 · haze

![late](chase7-4-fort-7/late.png)

*late* · 196 draw calls · 839471 triangles · clock 19.47 · haze

Player at end: mode driving, (135.79, -316.97), 22.6 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-7

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-7/in-view.png)

*in-view* · 212 draw calls · 1016909 triangles · clock 19.21 · haze

![late](chase7-5-fort-7/late.png)

*late* · 206 draw calls · 869412 triangles · clock 19.47 · haze

Player at end: mode driving, (139.79, -324.01), 24.9 km/h, health 100, wanted 5, on Hazarimal Somani Marg.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-2026

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-2026/contact.png)

*contact* · 202 draw calls · 942107 triangles · clock 19.26 · haze

Player at end: mode driving, (60.73, -147.66), 71.5 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-2026

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-2026/in-view.png)

*in-view* · 218 draw calls · 940973 triangles · clock 19.20 · haze

![late](chase7-4-fort-2026/late.png)

*late* · 212 draw calls · 896948 triangles · clock 19.47 · haze

Player at end: mode driving, (96.81, -227.12), 29.8 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-2026

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-2026/in-view.png)

*in-view* · 225 draw calls · 964402 triangles · clock 19.20 · haze

![late](chase7-5-fort-2026/late.png)

*late* · 221 draw calls · 941085 triangles · clock 19.47 · haze

Player at end: mode driving, (150.67, -345.52), 54.1 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### fight7-1947

A five-star shoot-out on foot: nobody drives into it.

URL: `/?manual=1&seed=1947&pos=flora&time=13&mute=1&nosave=1`

![fight](fight7-1947/fight.png)

*fight* · 196 draw calls · 914139 triangles · clock 13.36 · haze

Player at end: mode foot, (-29.69, 1.03), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: no civilian within 40 m drives towards the fight

### fight7-7

A five-star shoot-out on foot: nobody drives into it.

URL: `/?manual=1&seed=7&pos=flora&time=13&mute=1&nosave=1`

![fight](fight7-7/fight.png)

*fight* · 223 draw calls · 968138 triangles · clock 13.35 · haze

Player at end: mode foot, (-30.13, 1.75), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: no civilian within 40 m drives towards the fight

### fight7-2026

A five-star shoot-out on foot: nobody drives into it.

URL: `/?manual=1&seed=2026&pos=flora&time=13&mute=1&nosave=1`

![fight](fight7-2026/fight.png)

*fight* · 191 draw calls · 903781 triangles · clock 13.35 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: no civilian within 40 m drives towards the fight

### life8-chase-5-marine-1947

5 stars at the wheel: contact is made, no two vehicles ever share space, the player is not walled in.

URL: `/?manual=1&seed=1947&pos=marine&time=19&mute=1&nosave=1`

![in-view](life8-chase-5-marine-1947/in-view.png)

*in-view* · 232 draw calls · 915232 triangles · clock 19.14 · haze

![late](life8-chase-5-marine-1947/late.png)

*late* · 206 draw calls · 783219 triangles · clock 19.47 · haze

Player at end: mode driving, (-483.01, -221.09), 0.6 km/h, health 100, wanted 5, on Marine Drive.

- ok: no two vehicle boxes overlap by 0.15 m or more after the contact frame
- ok: a patrol car makes contact

### life8-chase-5-fort-7

5 stars at the wheel: contact is made, no two vehicles ever share space, the player is not walled in.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

- **GATE FAILED**: harness: Waiting failed: 90000ms exceeded

### life8-chase-4-fort-7

4 stars at the wheel: contact is made, no two vehicles ever share space, the player is not walled in.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![in-view](life8-chase-4-fort-7/in-view.png)

*in-view* · 216 draw calls · 969248 triangles · clock 19.21 · haze

![late](life8-chase-4-fort-7/late.png)

*late* · 196 draw calls · 839469 triangles · clock 19.47 · haze

Player at end: mode driving, (135.79, -316.97), 22.6 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: no two vehicle boxes overlap by 0.15 m or more after the contact frame
- ok: a patrol car makes contact

### life8-chase-4-marine-2026

4 stars at the wheel: contact is made, no two vehicles ever share space, the player is not walled in.

URL: `/?manual=1&seed=2026&pos=marine&time=19&mute=1&nosave=1`

![in-view](life8-chase-4-marine-2026/in-view.png)

*in-view* · 232 draw calls · 850101 triangles · clock 19.35 · haze

![late](life8-chase-4-marine-2026/late.png)

*late* · 217 draw calls · 771608 triangles · clock 19.47 · haze

Player at end: mode driving, (-481, -208.24), 22.9 km/h, health 100, wanted 4, on Marine Drive.

- ok: no two vehicle boxes overlap by 0.15 m or more after the contact frame
- ok: a patrol car makes contact

### life8-gunfire-1947

Twelve seconds of shots, then 25 s of quiet: the street moves again.

URL: `/?manual=1&pos=flora&time=17&seed=1947&mute=1&nosave=1`

![street](life8-gunfire-1947/street.png)

*street* · 261 draw calls · 1063726 triangles · clock 17.70 · haze

Player at end: mode foot, (-29.74, 1.31), 2.6 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: traffic and people move at more than 40% of what they did before

### life8-gunfire-7

Twelve seconds of shots, then 25 s of quiet: the street moves again.

URL: `/?manual=1&pos=flora&time=17&seed=7&mute=1&nosave=1`

![street](life8-gunfire-7/street.png)

*street* · 259 draw calls · 1075851 triangles · clock 17.70 · haze

Player at end: mode foot, (-29.88, 1.24), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: traffic and people move at more than 40% of what they did before

### life8-gunfire-2026

Twelve seconds of shots, then 25 s of quiet: the street moves again.

URL: `/?manual=1&pos=flora&time=17&seed=2026&mute=1&nosave=1`

![street](life8-gunfire-2026/street.png)

*street* · 258 draw calls · 1139428 triangles · clock 17.70 · haze

Player at end: mode foot, (-29.37, 3.67), 2.5 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: traffic and people move at more than 40% of what they did before

### life8-box-in

Four patrol cars parked hard against the player: ramming and reversing gets out in seconds.

URL: `/?manual=1&pos=marine&time=17&traffic=0&peds=0&mute=1&nosave=1`

![boxed](life8-box-in/boxed.png)

*boxed* · 170 draw calls · 596496 triangles · clock 17.03 · haze

![out](life8-box-in/out.png)

*out* · 172 draw calls · 589390 triangles · clock 17.11 · haze

Player at end: mode driving, (-476.05, -45.95), 9.1 km/h, health 100, wanted 0, on Marine Drive.

- ok: six metres clear within seven seconds
- ok: by shoving, not by passing through

### life8-passive-4

4 stars, sitting still at the wheel: officers get out, take cover, then pull the driver out.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![busted](life8-passive-4/busted.png)

*busted* · 219 draw calls · 976130 triangles · clock 17.36 · haze

Player at end: mode busted, (-31.07, 0.89), 0 km/h, health 100, wanted 4, on Veer Nariman Road.

- ok: busted within 20 s of the first officer getting out
- ok: nobody fires from a car
- ok: no overlap

### life8-passive-5

5 stars, sitting still at the wheel: officers get out, take cover, then pull the driver out.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![busted](life8-passive-5/busted.png)

*busted* · 243 draw calls · 1022663 triangles · clock 17.36 · haze

Player at end: mode busted, (-31.9, 2.92), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: busted within 20 s of the first officer getting out
- ok: nobody fires from a car
- ok: no overlap


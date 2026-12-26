# Capture index — captures/round-0

- Captured: 2026-12-26T14:32:26.630Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 22, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| boot-default | smoke | 25 | 9320 | 144.9 | 7 | 0.029 | 0 | 0 | 0 | pass |
| seeded-url | smoke | 41 | 9804 | 144.9 | 7 | 0.046 | 0 | 0 | 0 | pass |
| manual-determinism | smoke | 53 | 10100 | 100 | 10 | 0.009 | 0 | 0 | 0 | pass |
| input-path | smoke | 51 | 9348 | 144.9 | 7.1 | 0.051 | 0 | 0 | 0 | pass |
| view-map-overview | views | 137 | 11936 | 144.9 | 7 | 0.024 | 0 | 0 | 0 | pass |
| view-marine-drive-necklace | views | 73 | 10494 | 144.9 | 7 | 0.058 | 0 | 0 | 0 | pass |
| view-marine-drive-street | views | 29 | 9574 | 144.9 | 7 | 0.026 | 0 | 0 | 0 | pass |
| view-marine-drive-rain | views | 36 | 9688 | 144.9 | 7.1 | 0.041 | 0 | 0 | 0 | pass |
| view-gateway | views | 50 | 10044 | 144.9 | 7.1 | 0.02 | 0 | 0 | 0 | pass |
| view-taj | views | 39 | 9725 | 144.9 | 7 | 0.019 | 0 | 0 | 0 | pass |
| view-cst | views | 20 | 9288 | 144.9 | 7 | 0.041 | 0 | 0 | 0 | pass |
| view-bmc | views | 33 | 9600 | 144.9 | 7.1 | 0.03 | 0 | 0 | 0 | pass |
| view-flora | views | 56 | 10228 | 144.9 | 7 | 0.039 | 0 | 0 | 0 | pass |
| view-rajabai | views | 61 | 10242 | 144.9 | 7 | 0.04 | 0 | 0 | 0 | pass |
| view-horniman | views | 14 | 9380 | 144.9 | 7 | 0.052 | 0 | 0 | 0 | pass |
| view-kala-ghoda | views | 39 | 9842 | 144.9 | 7 | 0.049 | 0 | 0 | 0 | pass |
| view-churchgate | views | 32 | 9538 | 144.9 | 7 | 0.028 | 0 | 0 | 0 | pass |
| view-crawford | views | 20 | 9416 | 144.9 | 7 | 0.035 | 0 | 0 | 0 | pass |
| view-causeway | views | 16 | 9338 | 144.9 | 7 | 0.044 | 0 | 0 | 0 | pass |
| view-ballard | views | 35 | 9556 | 144.9 | 7 | 0.042 | 0 | 0 | 0 | pass |
| view-chowpatty | views | 135 | 11912 | 144.9 | 7.1 | 0.024 | 0 | 0 | 0 | pass |
| view-malabar-backdrop | views | 9 | 9126 | 144.9 | 7 | 0.05 | 0 | 0 | 0 | pass |

## Scenarios

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 25 draw calls · 9320 triangles · clock 18.30 · haze

Player at end: mode foot, (-474, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 41 draw calls · 9804 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 53 draw calls · 10100 triangles · clock 19.17 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

- ok: no time passes before the first step
- ok: 600 steps = 10.000 s
- ok: the clock advanced exactly 10 game minutes

### input-path

Real keyboard events reach the action map through the per-step sampler.

URL: `/?pos=oval&mute=1&nosave=1`

Player at end: mode foot, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

- ok: W + D held → forward and right down, steer +1, throttle +1
- ok: keys released
- ok: debug.teleport moves the player

### view-map-overview

The whole map from above, north up.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=18&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![overview](view-map-overview/overview.png)

*overview* · 137 draw calls · 11936 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 73 draw calls · 10494 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 29 draw calls · 9574 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 36 draw calls · 9688 triangles · clock 22.00 · rain

Player at end: mode foot, (-474, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 50 draw calls · 10044 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=229.6,14,554.4,255,0.6,55&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 39 draw calls · 9725 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 20 draw calls · 9288 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=229.4,10,-476.4,290,1.8,55&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 33 draw calls · 9600 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 56 draw calls · 10228 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 61 draw calls · 10242 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 14 draw calls · 9380 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 39 draw calls · 9842 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 32 draw calls · 9538 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 20 draw calls · 9416 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 16 draw calls · 9338 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 35 draw calls · 9556 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 135 draw calls · 11912 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-496,2.2,-300,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 9 draw calls · 9126 triangles · clock 22.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

Placeholder systems (not built yet): render, world, vehicles, player, camera, ai, combat, missions, audio, ui.


# Capture index — captures/round-9/rr1b

- Captured: 2027-01-02T04:09:06.034Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 24, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| arms-new-game | arms | 218 | 693347 | stepped | – | 0.3 | 9 | 0 | 0 | pass |
| arms-melee | arms | 235 | 767551 | stepped | – | 0.767 | 13 | 2 | 0 | pass |
| arms-guns-a | arms | 234 | 754039 | stepped | – | 0.91 | 14 | 3 | 0 | pass |
| arms-guns-b | arms | 234 | 754099 | stepped | – | 1.001 | 13 | 3 | 0 | pass |
| arms-petrol | arms | 262 | 797648 | stepped | – | 1.303 | 17 | 8 | 0 | pass |
| arms-scope | arms | 229 | 589295 | stepped | – | 1.201 | 17 | 1 | 0 | pass |
| arms-hidden | arms | 224 | 682973 | stepped | – | 1.684 | 10 | 0 | 0 | pass |
| arms-drops | arms | 251 | 754160 | stepped | – | 2.352 | 18 | 5 | 0 | pass |
| arms-wounds | arms | 261 | 818800 | stepped | – | 1.516 | 15 | 8 | 0 | pass |
| arms-witness | arms | 260 | 769315 | stepped | – | 1.485 | 18 | 6 | 0 | pass |
| arms-food | arms | 247 | 317911 | stepped | – | 0.283 | 7 | 0 | 0 | pass |
| arms-den | arms | 315 | 925849 | stepped | – | 4.561 | 17 | 127 | 0 | pass |
| arms-police | arms | 300 | 550794 | stepped | – | 2.613 | 19 | 10 | 0 | pass |
| jack9-car | jack9 | 157 | 337234 | stepped | – | 1.547 | 18 | 3 | 0 | pass |
| jack9-taxi | jack9 | 157 | 336272 | stepped | – | 1.447 | 18 | 3 | 0 | pass |
| jack9-auto | jack9 | 156 | 330321 | stepped | – | 1.744 | 18 | 3 | 0 | pass |
| jack9-bike | jack9 | 274 | 553006 | stepped | – | 1.94 | 18 | 3 | 0 | pass |
| jack9-bus | jack9 | 210 | 542563 | stepped | – | 1.906 | 18 | 3 | 0 | pass |
| jack9-police | jack9 | 159 | 339340 | stepped | – | 1.405 | 18 | 3 | 0 | pass |
| jack9-rolling | jack9 | 154 | 333922 | stepped | – | 1.168 | 17 | 3 | 0 | pass |
| jack9-super | jack9 | 157 | 334556 | stepped | – | 1.405 | 18 | 3 | 0 | pass |
| jack9-glass | jack9 | 263 | 643901 | stepped | – | 2.469 | 23 | 0 | 0 | pass |
| jack9-leaves | jack9 | 152 | 318435 | stepped | – | 2.714 | 17 | 1 | 0 | pass |
| jack9-ordinary | jack9 | 246 | 556616 | stepped | – | 1.031 | 18 | 0 | 0 | pass |

## Scenarios

### arms-new-game

Fists, small change, and nothing that heals by itself.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 30, wanted 0, on Veer Nariman Road.

- ok: fists only, under 100 rupees
- ok: no free money, food or guns lying in the open
- ok: 25 quiet seconds bring back no health and bring no money

### arms-melee

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![bat-hold](arms-melee/bat-hold.png)

*bat-hold* · 235 draw calls · 767551 triangles · clock 12.00 · clear

![bat-back](arms-melee/bat-back.png)

*bat-back* · 161 draw calls · 664970 triangles · clock 12.00 · clear

![bat-use](arms-melee/bat-use.png)

*bat-use* · 181 draw calls · 717568 triangles · clock 12.00 · clear

![lathi-hold](arms-melee/lathi-hold.png)

*lathi-hold* · 160 draw calls · 680648 triangles · clock 12.00 · clear

![lathi-back](arms-melee/lathi-back.png)

*lathi-back* · 161 draw calls · 680642 triangles · clock 12.00 · clear

![lathi-use](arms-melee/lathi-use.png)

*lathi-use* · 183 draw calls · 745939 triangles · clock 12.00 · clear

![knife-hold](arms-melee/knife-hold.png)

*knife-hold* · 163 draw calls · 713455 triangles · clock 12.00 · clear

![knife-back](arms-melee/knife-back.png)

*knife-back* · 163 draw calls · 713489 triangles · clock 12.00 · clear

![knife-use](arms-melee/knife-use.png)

*knife-use* · 183 draw calls · 750095 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: bat equipped, used by key, and it hurt
- ok: lathi equipped, used by key, and it hurt
- ok: knife equipped, used by key, and it hurt

### arms-guns-a

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![pistol-hold](arms-guns-a/pistol-hold.png)

*pistol-hold* · 234 draw calls · 754039 triangles · clock 12.00 · clear

![pistol-use](arms-guns-a/pistol-use.png)

*pistol-use* · 181 draw calls · 684250 triangles · clock 12.00 · clear

![katta-hold](arms-guns-a/katta-hold.png)

*katta-hold* · 159 draw calls · 666826 triangles · clock 12.00 · clear

![katta-use](arms-guns-a/katta-use.png)

*katta-use* · 182 draw calls · 704708 triangles · clock 12.00 · clear

![revolver-hold](arms-guns-a/revolver-hold.png)

*revolver-hold* · 159 draw calls · 693157 triangles · clock 12.00 · clear

![revolver-use](arms-guns-a/revolver-use.png)

*revolver-use* · 179 draw calls · 728345 triangles · clock 12.00 · clear

![shotgun-hold](arms-guns-a/shotgun-hold.png)

*shotgun-hold* · 162 draw calls · 696183 triangles · clock 12.00 · clear

![shotgun-use](arms-guns-a/shotgun-use.png)

*shotgun-use* · 179 draw calls · 729833 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: pistol equipped, used by key, and it hurt
- ok: katta equipped, used by key, and it hurt
- ok: revolver equipped, used by key, and it hurt
- ok: shotgun equipped, used by key, and it hurt

### arms-guns-b

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![smg-hold](arms-guns-b/smg-hold.png)

*smg-hold* · 234 draw calls · 754099 triangles · clock 12.00 · clear

![smg-use](arms-guns-b/smg-use.png)

*smg-use* · 181 draw calls · 703678 triangles · clock 12.00 · clear

![rifle-hold](arms-guns-b/rifle-hold.png)

*rifle-hold* · 159 draw calls · 667202 triangles · clock 12.00 · clear

![rifle-use](arms-guns-b/rifle-use.png)

*rifle-use* · 182 draw calls · 705084 triangles · clock 12.00 · clear

![sniper-hold](arms-guns-b/sniper-hold.png)

*sniper-hold* · 159 draw calls · 693517 triangles · clock 12.00 · clear

![sniper-use](arms-guns-b/sniper-use.png)

*sniper-use* · 180 draw calls · 728705 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: smg equipped, used by key, and it hurt
- ok: rifle equipped, used by key, and it hurt
- ok: sniper equipped, used by key, and it hurt

### arms-petrol

Thrown with the key; burns for a while, hurts and scares.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![petrol-wind](arms-petrol/petrol-wind.png)

*petrol-wind* · 180 draw calls · 689897 triangles · clock 12.00 · clear

![petrol-throw](arms-petrol/petrol-throw.png)

*petrol-throw* · 162 draw calls · 654479 triangles · clock 12.00 · clear

![petrol-fire](arms-petrol/petrol-fire.png)

*petrol-fire* · 195 draw calls · 721903 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: a burning patch hurts one and scares another
- ok: it burns out

### arms-scope

Aiming the .303 looks down its scope.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![scope](arms-scope/scope.png)

*scope* · 169 draw calls · 580527 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: the lens narrows
- ok: and opens again

### arms-hidden

Every hidden thing can be stood on; one is taken with E and stays found after a save and load.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![hidden-bat](arms-hidden/hidden-bat.png)

*hidden-bat* · 224 draw calls · 682973 triangles · clock 12.00 · clear

Player at end: mode foot, (-227.84, -234.91), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: about a dozen places, all reachable ground
- ok: it is offered, not forced on you
- ok: taken with a key; still found and still owned after loading

### arms-drops

A man with a katta dies: gun and money lie there and both are collected on foot.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![death-mid](arms-drops/death-mid.png)

*death-mid* · 239 draw calls · 754160 triangles · clock 12.00 · clear

![drops](arms-drops/drops.png)

*drops* · 251 draw calls · 754107 triangles · clock 12.00 · clear

Player at end: mode foot, (115.31, -264.85), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: the gun and a fold of notes are on the ground, nothing arrived by itself
- ok: walked over the notes, took the gun with E

### arms-wounds

Head, leg and arm.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![leg-hit](arms-wounds/leg-hit.png)

*leg-hit* · 261 draw calls · 771681 triangles · clock 12.00 · clear

![limping](arms-wounds/limping.png)

*limping* · 202 draw calls · 685352 triangles · clock 12.00 · clear

![head-shot](arms-wounds/head-shot.png)

*head-shot* · 186 draw calls · 709851 triangles · clock 12.00 · clear

![thrown-back](arms-wounds/thrown-back.png)

*thrown-back* · 170 draw calls · 725491 triangles · clock 12.00 · clear

![dying](arms-wounds/dying.png)

*dying* · 257 draw calls · 818800 triangles · clock 12.00 · clear

![still](arms-wounds/still.png)

*still* · 209 draw calls · 800127 triangles · clock 12.00 · clear

Player at end: mode busted, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: a leg shot drops them without killing
- ok: and they get away only at a limp
- ok: arm shots do not kill and some drop the gun
- ok: one round to the head kills
- ok: a shotgun throws the body back
- ok: and goes still in the end

### arms-witness

A bystander at a distance rings the police.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![witness](arms-witness/witness.png)

*witness* · 260 draw calls · 769315 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the call goes through and there is heat

### arms-food

Vada pav: paid for, eaten over two seconds, healed after; no cash no food.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![eating](arms-food/eating.png)

*eating* · 101 draw calls · 317911 triangles · clock 12.00 · clear

Player at end: mode foot, (-491.75, -230.1), 0 km/h, health 40, wanted 0, on Marine Drive.

- ok: standing there does nothing; the key pays and starts the meal
- ok: about two seconds, then +25 over the next few
- ok: broken off early gives less; without the money nothing

### arms-den

Men in a back lane mind their own business until touched; the collector carries the takings.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=1&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![den](arms-den/den.png)

*den* · 212 draw calls · 666786 triangles · clock 12.00 · clear

Player at end: mode foot, (366.3, -223.74), 0 km/h, health 90.36739089561715, wanted 1, on R. Kamani Marg.

- ok: armed, quiet, and one with the money
- ok: touch one and they all come

### arms-police

Officers never fire from a seat; the car stops, they get out, and then they do.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.4&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![police-out](arms-police/police-out.png)

*police-out* · 196 draw calls · 550794 triangles · clock 12.00 · clear

Player at end: mode driving, (-250.08, -143.1), 0 km/h, health 100, wanted 1, on Maharshi Karve Road.

- ok: shots only from officers on their feet
- ok: the gun itself refuses a seated officer

### jack9-car

Saloon: the driver seen through the glass, pulled out, on the road.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![1-seated](jack9-car/1-seated.png)

*1-seated* · 119 draw calls · 257183 triangles · clock 17.00 · clear

![2-door](jack9-car/2-door.png)

*2-door* · 95 draw calls · 277795 triangles · clock 17.03 · clear

![3-grab](jack9-car/3-grab.png)

*3-grab* · 97 draw calls · 282751 triangles · clock 17.04 · clear

![4-haul](jack9-car/4-haul.png)

*4-haul* · 96 draw calls · 282747 triangles · clock 17.04 · clear

![5-out](jack9-car/5-out.png)

*5-out* · 96 draw calls · 283475 triangles · clock 17.05 · clear

![6-thrown](jack9-car/6-thrown.png)

*6-thrown* · 98 draw calls · 285053 triangles · clock 17.05 · clear

![7-down](jack9-car/7-down.png)

*7-down* · 96 draw calls · 285051 triangles · clock 17.06 · clear

![8-seated](jack9-car/8-seated.png)

*8-seated* · 98 draw calls · 285055 triangles · clock 17.07 · clear

![9-after](jack9-car/9-after.png)

*9-after* · 101 draw calls · 337234 triangles · clock 17.11 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the person on the road is the one who sat in the sedan
- ok: the player is at the wheel
- ok: nobody jumps: no body moves 13 cm in a 60th of a second
- ok: the player stays outside the bodywork until getting in
- ok: both hands stay on the driver
- ok: on their feet and reacting

### jack9-taxi

Taxi.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![1-seated](jack9-taxi/1-seated.png)

*1-seated* · 118 draw calls · 254545 triangles · clock 17.00 · clear

![2-door](jack9-taxi/2-door.png)

*2-door* · 95 draw calls · 276809 triangles · clock 17.03 · clear

![3-grab](jack9-taxi/3-grab.png)

*3-grab* · 97 draw calls · 281789 triangles · clock 17.04 · clear

![4-haul](jack9-taxi/4-haul.png)

*4-haul* · 96 draw calls · 281785 triangles · clock 17.04 · clear

![5-out](jack9-taxi/5-out.png)

*5-out* · 96 draw calls · 282513 triangles · clock 17.05 · clear

![6-thrown](jack9-taxi/6-thrown.png)

*6-thrown* · 98 draw calls · 284091 triangles · clock 17.05 · clear

![7-down](jack9-taxi/7-down.png)

*7-down* · 96 draw calls · 284089 triangles · clock 17.06 · clear

![8-seated](jack9-taxi/8-seated.png)

*8-seated* · 98 draw calls · 284093 triangles · clock 17.07 · clear

![9-after](jack9-taxi/9-after.png)

*9-after* · 103 draw calls · 336272 triangles · clock 17.11 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the person on the road is the one who sat in the taxi
- ok: the player is at the wheel
- ok: nobody jumps: no body moves 13 cm in a 60th of a second
- ok: the player stays outside the bodywork until getting in
- ok: both hands stay on the driver
- ok: on their feet and reacting

### jack9-auto

Autorickshaw: open side, no door.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![1-seated](jack9-auto/1-seated.png)

*1-seated* · 118 draw calls · 248140 triangles · clock 17.00 · clear

![2-door](jack9-auto/2-door.png)

*2-door* · 107 draw calls · 283584 triangles · clock 17.03 · clear

![3-grab](jack9-auto/3-grab.png)

*3-grab* · 96 draw calls · 275832 triangles · clock 17.03 · clear

![4-haul](jack9-auto/4-haul.png)

*4-haul* · 97 draw calls · 275836 triangles · clock 17.04 · clear

![5-out](jack9-auto/5-out.png)

*5-out* · 97 draw calls · 275836 triangles · clock 17.04 · clear

![6-thrown](jack9-auto/6-thrown.png)

*6-thrown* · 96 draw calls · 276560 triangles · clock 17.05 · clear

![7-down](jack9-auto/7-down.png)

*7-down* · 97 draw calls · 278134 triangles · clock 17.05 · clear

![8-seated](jack9-auto/8-seated.png)

*8-seated* · 98 draw calls · 278140 triangles · clock 17.07 · clear

![9-after](jack9-auto/9-after.png)

*9-after* · 102 draw calls · 330321 triangles · clock 17.11 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the person on the road is the one who sat in the auto
- ok: the player is at the wheel
- ok: nobody jumps: no body moves 13 cm in a 60th of a second
- ok: the player stays outside the bodywork until getting in
- ok: both hands stay on the driver
- ok: on their feet and reacting

### jack9-bike

Motorcycle: shoved off sideways.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![1-seated](jack9-bike/1-seated.png)

*1-seated* · 120 draw calls · 248228 triangles · clock 17.00 · clear

![2-door](jack9-bike/2-door.png)

*2-door* · 200 draw calls · 552715 triangles · clock 17.04 · clear

![3-grab](jack9-bike/3-grab.png)

*3-grab* · 185 draw calls · 532999 triangles · clock 17.04 · clear

![4-haul](jack9-bike/4-haul.png)

*4-haul* · 184 draw calls · 533719 triangles · clock 17.04 · clear

![5-out](jack9-bike/5-out.png)

*5-out* · 185 draw calls · 533723 triangles · clock 17.05 · clear

![6-thrown](jack9-bike/6-thrown.png)

*6-thrown* · 185 draw calls · 533719 triangles · clock 17.05 · clear

![7-down](jack9-bike/7-down.png)

*7-down* · 186 draw calls · 532743 triangles · clock 17.06 · clear

![8-seated](jack9-bike/8-seated.png)

*8-seated* · 188 draw calls · 536865 triangles · clock 17.07 · clear

![9-after](jack9-bike/9-after.png)

*9-after* · 190 draw calls · 553006 triangles · clock 17.12 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the person on the road is the one who sat in the bike
- ok: the player is at the wheel
- ok: nobody jumps: no body moves 13 cm in a 60th of a second
- ok: the player stays outside the bodywork until getting in
- ok: both hands stay on the driver
- ok: on their feet and reacting

### jack9-bus

Bus: up to the cab and down with the driver.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![1-seated](jack9-bus/1-seated.png)

*1-seated* · 146 draw calls · 371934 triangles · clock 17.00 · clear

![2-door](jack9-bus/2-door.png)

*2-door* · 146 draw calls · 497403 triangles · clock 17.05 · clear

![3-grab](jack9-bus/3-grab.png)

*3-grab* · 166 draw calls · 529547 triangles · clock 17.05 · clear

![4-haul](jack9-bus/4-haul.png)

*4-haul* · 166 draw calls · 529549 triangles · clock 17.05 · clear

![5-out](jack9-bus/5-out.png)

*5-out* · 165 draw calls · 529545 triangles · clock 17.06 · clear

![6-thrown](jack9-bus/6-thrown.png)

*6-thrown* · 165 draw calls · 526161 triangles · clock 17.06 · clear

![7-down](jack9-bus/7-down.png)

*7-down* · 165 draw calls · 526161 triangles · clock 17.07 · clear

![8-seated](jack9-bus/8-seated.png)

*8-seated* · 168 draw calls · 542563 triangles · clock 17.08 · clear

![9-after](jack9-bus/9-after.png)

*9-after* · 167 draw calls · 542427 triangles · clock 17.13 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the person on the road is the one who sat in the bus
- ok: the player is at the wheel
- ok: nobody jumps: no body moves 13 cm in a 60th of a second
- ok: the player stays outside the bodywork until getting in
- ok: both hands stay on the driver
- ok: on their feet and reacting

### jack9-police

A constable out of a police car.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![1-seated](jack9-police/1-seated.png)

*1-seated* · 119 draw calls · 259589 triangles · clock 17.00 · clear

![2-door](jack9-police/2-door.png)

*2-door* · 95 draw calls · 279441 triangles · clock 17.03 · clear

![3-grab](jack9-police/3-grab.png)

*3-grab* · 97 draw calls · 284857 triangles · clock 17.04 · clear

![4-haul](jack9-police/4-haul.png)

*4-haul* · 96 draw calls · 284853 triangles · clock 17.04 · clear

![5-out](jack9-police/5-out.png)

*5-out* · 96 draw calls · 285581 triangles · clock 17.05 · clear

![6-thrown](jack9-police/6-thrown.png)

*6-thrown* · 98 draw calls · 287159 triangles · clock 17.05 · clear

![7-down](jack9-police/7-down.png)

*7-down* · 97 draw calls · 287161 triangles · clock 17.06 · clear

![8-seated](jack9-police/8-seated.png)

*8-seated* · 99 draw calls · 287161 triangles · clock 17.07 · clear

![9-after](jack9-police/9-after.png)

*9-after* · 102 draw calls · 339340 triangles · clock 17.11 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the person on the road is the one who sat in the police
- ok: the player is at the wheel
- ok: nobody jumps: no body moves 13 cm in a 60th of a second
- ok: the player stays outside the bodywork until getting in
- ok: both hands stay on the driver
- ok: on their feet and reacting

### jack9-rolling

The car is still rolling at 4 m/s when the player takes hold of it.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![1-seated](jack9-rolling/1-seated.png)

*1-seated* · 110 draw calls · 297213 triangles · clock 17.00 · clear

![2-door](jack9-rolling/2-door.png)

*2-door* · 94 draw calls · 276891 triangles · clock 17.03 · clear

![3-grab](jack9-rolling/3-grab.png)

*3-grab* · 96 draw calls · 281851 triangles · clock 17.04 · clear

![4-haul](jack9-rolling/4-haul.png)

*4-haul* · 95 draw calls · 282575 triangles · clock 17.05 · clear

![5-out](jack9-rolling/5-out.png)

*5-out* · 96 draw calls · 282579 triangles · clock 17.05 · clear

![6-thrown](jack9-rolling/6-thrown.png)

*6-thrown* · 96 draw calls · 282579 triangles · clock 17.05 · clear

![7-down](jack9-rolling/7-down.png)

*7-down* · 96 draw calls · 284147 triangles · clock 17.06 · clear

![8-seated](jack9-rolling/8-seated.png)

*8-seated* · 98 draw calls · 300547 triangles · clock 17.07 · clear

![9-after](jack9-rolling/9-after.png)

*9-after* · 100 draw calls · 333922 triangles · clock 17.12 · clear

Player at end: mode driving, (-476, -123.83), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the person on the road is the one who sat in the sedan
- ok: the player is at the wheel
- ok: nobody jumps: no body moves 13 cm in a 60th of a second
- ok: the player stays outside the bodywork until getting in
- ok: both hands stay on the driver
- ok: on their feet and reacting

### jack9-super

A very low car.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![1-seated](jack9-super/1-seated.png)

*1-seated* · 119 draw calls · 254517 triangles · clock 17.00 · clear

![2-door](jack9-super/2-door.png)

*2-door* · 96 draw calls · 275117 triangles · clock 17.03 · clear

![3-grab](jack9-super/3-grab.png)

*3-grab* · 97 draw calls · 280073 triangles · clock 17.04 · clear

![4-haul](jack9-super/4-haul.png)

*4-haul* · 97 draw calls · 280069 triangles · clock 17.04 · clear

![5-out](jack9-super/5-out.png)

*5-out* · 96 draw calls · 280797 triangles · clock 17.05 · clear

![6-thrown](jack9-super/6-thrown.png)

*6-thrown* · 98 draw calls · 282375 triangles · clock 17.05 · clear

![7-down](jack9-super/7-down.png)

*7-down* · 97 draw calls · 282377 triangles · clock 17.06 · clear

![8-seated](jack9-super/8-seated.png)

*8-seated* · 98 draw calls · 282377 triangles · clock 17.07 · clear

![9-after](jack9-super/9-after.png)

*9-after* · 101 draw calls · 334556 triangles · clock 17.11 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the person on the road is the one who sat in the super1
- ok: the player is at the wheel
- ok: nobody jumps: no body moves 13 cm in a 60th of a second
- ok: the player stays outside the bodywork until getting in
- ok: both hands stay on the driver
- ok: on their feet and reacting

### jack9-glass

Six drivers as the cheap figures built into the vehicles, then the same six from close by as full characters: shirts and skin agree.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![far](jack9-glass/far.png)

*far* · 206 draw calls · 552099 triangles · clock 17.00 · clear

![near-a](jack9-glass/near-a.png)

*near-a* · 263 draw calls · 643901 triangles · clock 17.01 · clear

![near-b](jack9-glass/near-b.png)

*near-b* · 220 draw calls · 575758 triangles · clock 17.01 · clear

Player at end: mode foot, (-470, -112), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: far off: the cheap figures

### jack9-leaves

A driver who abandons the car by themselves (the call ai/traffic.js makes) and a constable getting down are the ones who sat there.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![seated](jack9-leaves/seated.png)

*seated* · 118 draw calls · 252671 triangles · clock 17.00 · clear

![left](jack9-leaves/left.png)

*left* · 152 draw calls · 318435 triangles · clock 17.01 · clear

Player at end: mode foot, (-470, -116), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the one who fled is the one who drove

### jack9-ordinary

An empty car: getting in and out as before.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![door](jack9-ordinary/door.png)

*door* · 193 draw calls · 556616 triangles · clock 17.02 · clear

![out](jack9-ordinary/out.png)

*out* · 206 draw calls · 524206 triangles · clock 17.06 · clear

Player at end: mode foot, (-476.3, -124.2), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: seated within 3 s
- ok: on foot, the car empty, the door shut


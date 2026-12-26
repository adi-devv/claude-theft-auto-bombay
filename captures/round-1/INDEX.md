# Capture index — captures/round-1

- Captured: 2026-12-26T17:03:37.042Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 103, failed gates: 0
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| garage-day | drive | 554 | 1004434 | 0.4 | 2526 | 0.571 | 11 | 0 | 0 | pass |
| handling-auto | drive | 550 | 75958 | 144.9 | 7 | 0.324 | 1 | 0 | 0 | pass |
| handling-taxi | drive | 550 | 93092 | 144.9 | 7.1 | 0.285 | 1 | 0 | 0 | pass |
| handling-bus | drive | 550 | 107254 | 144.9 | 7.2 | 0.298 | 1 | 0 | 0 | pass |
| handling-scooter | drive | 550 | 63564 | 144.9 | 7 | 0.232 | 1 | 0 | 0 | pass |
| handling-bike | drive | 550 | 65808 | 144.9 | 7 | 0.192 | 1 | 0 | 0 | pass |
| handling-hatch | drive | 550 | 73642 | 144.9 | 7 | 0.265 | 1 | 0 | 0 | pass |
| handling-sedan | drive | 550 | 90290 | 144.9 | 7 | 0.21 | 1 | 0 | 0 | pass |
| handling-suv | drive | 550 | 91316 | 144.9 | 7.1 | 0.255 | 1 | 0 | 0 | pass |
| handling-sports | drive | 550 | 90108 | 71.4 | 34.7 | 0.225 | 1 | 0 | 0 | pass |
| handling-police | drive | 550 | 91854 | 48.3 | 34.7 | 0.22 | 1 | 0 | 0 | pass |
| handling-van | drive | 550 | 88490 | 48.3 | 27.8 | 0.268 | 1 | 0 | 0 | pass |
| enter-exit | drive | 553 | 486724 | 39.8 | 300.3 | 0.133 | 1 | 0 | 0 | pass |
| pull-out | drive | 553 | 481498 | 19.8 | 218.3 | 0.296 | 1 | 2 | 0 | pass |
| bail-out | drive | 553 | 501830 | 8.1 | 363.8 | 0.222 | 1 | 0 | 0 | pass |
| on-foot | drive | 553 | 38476 | 72.5 | 20.9 | 0.267 | 0 | 0 | 0 | pass |
| crash-and-burn | drive | 553 | 111754 | 95.2 | 265.6 | 0.079 | 1 | 0 | 0 | pass |
| breakable | drive | 553 | 114518 | 4.1 | 241.8 | 0.196 | 1 | 0 | 0 | pass |
| chase-cams | drive | 554 | 540093 | 8.1 | 317.1 | 0.105 | 1 | 0 | 0 | pass |
| fleet-perf | drive | 78 | 882178 | 48.1 | 41.6 | 0.944 | 28 | 0 | 0 | pass |
| play-default-start | integ | 273 | 740961 | 36.1 | 41.6 | 1.631 | 12 | 90 | 0 | pass |
| play-walk-promenade | integ | 553 | 854191 | 36 | 48.6 | 1.434 | 9 | 87 | 0 | pass |
| play-drive-taxi-night | integ | 250 | 932916 | 36.1 | 41.6 | 1.265 | 7 | 52 | 0 | pass |
| play-drive-rain | integ | 248 | 1144720 | 35.8 | 41.7 | 2.26 | 18 | 63 | 0 | pass |
| play-police-siren | integ | 562 | 937699 | 36 | 55.6 | 1.756 | 12 | 90 | 0 | pass |
| play-storm-causeway | integ | 215 | 662009 | 35.8 | 48.6 | 1.326 | 10 | 43 | 0 | pass |
| soak-marine-drive | life | 555 | 880567 | 10.8 | 119.8 | 1.445 | 21 | 85 | 0 | pass |
| soak-cst | life | 556 | 1244099 | 11.6 | 115.2 | 1.493 | 22 | 83 | 0 | pass |
| soak-causeway | life | 556 | 1119547 | 14 | 112.2 | 1.47 | 15 | 64 | 0 | pass |
| soak-regal | life | 555 | 1677796 | 12.6 | 266.8 | 0.941 | 23 | 85 | 0 | pass |
| signals | life | 555 | 901729 | 67.1 | 20 | 0.961 | 22 | 86 | 0 | pass |
| roundabout | life | 556 | 1025402 | 73.5 | 23.9 | 0.866 | 17 | 88 | 0 | pass |
| peds-flee | life | 555 | 274384 | 19.9 | 566.7 | 1.516 | 7 | 96 | 0 | pass |
| ped-hurt | life | 555 | 786551 | 7.5 | 613.2 | 1.189 | 11 | 70 | 0 | pass |
| wanted-arrest | life | 556 | 1300093 | 12.8 | 817.3 | 0.685 | 21 | 78 | 0 | pass |
| wanted-escape | life | 557 | 864360 | 18 | 407.8 | 0.716 | 13 | 67 | 0 | pass |
| wanted-3 | life | 557 | 1141364 | 10.9 | 349.8 | 1.192 | 16 | 94 | 0 | pass |
| wanted-5 | life | 557 | 1455322 | 9.9 | 150.4 | 1.297 | 21 | 82 | 0 | pass |
| wanted-chase | life | 557 | 1290795 | 84 | 14.7 | 2.037 | 17 | 81 | 0 | pass |
| cricket | life | 202 | 807409 | 0.6 | 1752.9 | 0.68 | 4 | 113 | 0 | pass |
| gateway | life | 100 | 206700 | 2.2 | 447.5 | 0.391 | 0 | 56 | 0 | pass |
| trains | life | 264 | 620193 | 5.3 | 313.5 | 0.45 | 4 | 55 | 0 | pass |
| determinism-a | life | 554 | 1555909 | 0.4 | 2245.2 | 1.412 | 22 | 84 | 0 | pass |
| determinism-b | life | 554 | 1555909 | 0.3 | 2909.5 | 1.832 | 22 | 84 | 0 | pass |
| mission-m1_delivery-pass | play | 557 | 567543 | 75.2 | 59.6 | 0.37 | 1 | 0 | 0 | pass |
| mission-m2_chase-pass | play | 557 | 543458 | 93.5 | 15.9 | 0.247 | 0 | 0 | 0 | pass |
| mission-m3_tail-pass | play | 557 | 727304 | 90.1 | 14.2 | 0.214 | 1 | 0 | 0 | pass |
| mission-m4_heist-pass | play | 557 | 812258 | 131.6 | 26.5 | 0.411 | 1 | 2 | 0 | pass |
| mission-m5_finale-pass | play | 557 | 508331 | 29.9 | 83.5 | 0.272 | 0 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 557 | 618292 | 91.7 | 12.9 | 0.127 | 1 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 557 | 607953 | 178.6 | 12.4 | 0.11 | 0 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 557 | 618806 | 137 | 78.7 | 0.162 | 2 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 557 | 594390 | 6.4 | 301.1 | 0.714 | 2 | 1 | 0 | pass |
| mission-m5_finale-fail | play | 557 | 508918 | 15.4 | 65.1 | 0.288 | 0 | 0 | 0 | pass |
| combat-weapons | play | 558 | 673814 | 96.2 | 196.3 | 0.316 | 5 | 2 | 0 | pass |
| combat-shots-visual | play | 558 | 383252 | 16.8 | 136.7 | 0.477 | 0 | 0 | 0 | pass |
| pickups | play | 557 | 457116 | 26 | 153.1 | 0.355 | 0 | 0 | 0 | pass |
| shop-purchase | play | 554 | 434289 | 97.1 | 295.2 | 0.451 | 1 | 0 | 0 | pass |
| fare | play | 557 | 465255 | 129.9 | 105 | 0.564 | 1 | 1 | 0 | pass |
| race | play | 556 | 732627 | 98 | 246 | 0.159 | 1 | 0 | 0 | pass |
| races-routes | play | 556 | 268880 | 138.9 | 8.3 | 0.144 | 3 | 0 | 0 | pass |
| wasted | play | 557 | 440928 | 7.2 | 139.6 | 0.106 | 0 | 0 | 0 | pass |
| busted | play | 556 | 392585 | 13.3 | 247.8 | 0.115 | 0 | 0 | 0 | pass |
| save-load | play | 556 | 226694 | 36.1 | 75.8 | 0.438 | 0 | 0 | 0 | pass |
| hud-driving | play | 219 | 1037228 | 72.5 | 14 | 1.78 | 14 | 92 | 0 | pass |
| hud-foot | play | 553 | 871257 | 142.9 | 14 | 1.177 | 12 | 90 | 0 | pass |
| menus | play | 556 | 367166 | 144.9 | 7.3 | 1.314 | 7 | 70 | 0 | pass |
| title | play | 556 | 1022159 | 71.9 | 41.8 | 1.165 | 12 | 90 | 0 | pass |
| hud-hidden | play | 552 | 287764 | 4 | 248.9 | 1.052 | 7 | 69 | 0 | pass |
| audio-offline | play | 553 | 207810 | 8.8 | 114 | 0.304 | 0 | 0 | 0 | pass |
| boot-default | smoke | 243 | 822041 | 140.8 | 14 | 1.332 | 11 | 90 | 0 | pass |
| seeded-url | smoke | 556 | 319181 | 72.5 | 20.8 | 1.368 | 3 | 69 | 0 | pass |
| manual-determinism | smoke | 558 | 1009142 | 0.9 | 1114.5 | 0.976 | 12 | 80 | 0 | pass |
| input-path | smoke | 557 | 1051550 | 142.9 | 20.8 | 2.938 | 18 | 83 | 0 | pass |
| view-map-overview | views | 345 | 954501 | 72.5 | 20.8 | 1.663 | 7 | 80 | 0 | pass |
| view-marine-drive-necklace | views | 303 | 708726 | 72.5 | 14.1 | 1.703 | 12 | 64 | 0 | pass |
| view-marine-drive-street | views | 265 | 1045863 | 72.5 | 14 | 1.673 | 13 | 87 | 0 | pass |
| view-marine-drive-rain | views | 281 | 1239287 | 71.9 | 20.8 | 2.122 | 21 | 76 | 0 | pass |
| view-gateway | views | 199 | 490015 | 71.9 | 14 | 0.724 | 0 | 41 | 0 | pass |
| view-taj | views | 305 | 1031059 | 75.2 | 14 | 1.303 | 8 | 90 | 0 | pass |
| view-cst | views | 225 | 1140496 | 142.9 | 13.9 | 1.841 | 20 | 83 | 0 | pass |
| view-bmc | views | 264 | 1355296 | 140.8 | 14 | 1.527 | 20 | 71 | 0 | pass |
| view-flora | views | 292 | 1319275 | 73 | 14 | 1.679 | 21 | 74 | 0 | pass |
| view-rajabai | views | 221 | 780598 | 142.9 | 14 | 1.351 | 4 | 108 | 0 | pass |
| view-horniman | views | 179 | 731454 | 142.9 | 13.9 | 1.374 | 15 | 77 | 0 | pass |
| view-kala-ghoda | views | 232 | 732894 | 72.5 | 14 | 1.261 | 3 | 59 | 0 | pass |
| view-churchgate | views | 210 | 1440774 | 72.5 | 14 | 1.799 | 18 | 130 | 0 | pass |
| view-crawford | views | 247 | 734442 | 142.9 | 14 | 1.313 | 9 | 54 | 0 | pass |
| view-causeway | views | 192 | 929966 | 73 | 14 | 1.534 | 12 | 71 | 0 | pass |
| view-ballard | views | 265 | 975806 | 72.5 | 14 | 1.371 | 21 | 55 | 0 | pass |
| view-chowpatty | views | 355 | 962638 | 142.9 | 13.9 | 1.375 | 6 | 69 | 0 | pass |
| view-malabar-backdrop | views | 111 | 370932 | 144.9 | 7.2 | 1.025 | 6 | 67 | 0 | pass |
| w-causeway | world | 192 | 877432 | 140.8 | 14 | 1.643 | 12 | 71 | 0 | pass |
| w-bmc | world | 259 | 1304150 | 142.9 | 14 | 1.599 | 20 | 71 | 0 | pass |
| w-storm | world | 291 | 1370433 | 71.9 | 14 | 1.675 | 19 | 77 | 0 | pass |
| w-highcourt | world | 223 | 724138 | 142.9 | 13.9 | 1.311 | 2 | 115 | 0 | pass |
| w-docks | world | 71 | 133953 | 144.9 | 7.1 | 0.648 | 0 | 0 | 0 | pass |
| w-rail | world | 235 | 877266 | 73 | 14 | 1.677 | 9 | 52 | 0 | pass |
| w-taj | world | 286 | 977399 | 140.8 | 13.9 | 1.382 | 9 | 90 | 0 | pass |
| w-gateway | world | 156 | 453336 | 140.8 | 14 | 2.153 | 7 | 70 | 0 | pass |
| w-play | world | 221 | 1108398 | 71.9 | 20.8 | 2.208 | 20 | 62 | 0 | pass |
| w-low | world | 198 | 799796 | 142.9 | 13.9 | 1.402 | 11 | 27 | 0 | pass |
| w-med | world | 312 | 935401 | 72.5 | 14 | 2.413 | 17 | 96 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 182 | seconds: 19.9; distanceM: 257.5; topKmh: 63.4; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.31; zeroTo100s: null |
| handling-auto | brake | 55 | seconds: 3.5; distanceM: 15.6; topKmh: 54.4; moved: true; modes: driving; fromKmh: 54.4; stopDistanceM: 14.7; stopSeconds: 2.08 |
| handling-auto | turn25 | 45 | seconds: 5; distanceM: 34.4; topKmh: 25.1; moved: true; modes: driving; yawRateDegS: 55.8; meanKmh: 25; radiusM: 7.1; maxRollDeg: 4 |
| handling-auto | slalom | 113 | seconds: 6.9; distanceM: 29.6; topKmh: 40; moved: true; modes: driving; maxRollDeg: 81.4; headingSwingDeg: 119.9; endKmh: 11.7 |
| handling-auto | handbrake | 26 | seconds: 1.5; distanceM: 17.2; topKmh: 58.9; moved: true; modes: driving; yawRateDegS: 86.4; meanKmh: 8.5; radiusM: 1.6; maxRollDeg: 6.1 |
| handling-taxi | accel | 108 | seconds: 12; distanceM: 179.7; topKmh: 87.3; moved: true; modes: driving; zeroTo40s: 3.6; zeroTo60s: 5.98; zeroTo100s: null |
| handling-taxi | brake | 58 | seconds: 3.5; distanceM: 19; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 17.9; stopSeconds: 2.24 |
| handling-taxi | turn40 | 46 | seconds: 5; distanceM: 55; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 33.4; meanKmh: 39.9; radiusM: 19; maxRollDeg: 4.8 |
| handling-taxi | slalom | 115 | seconds: 7; distanceM: 87.3; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 6.5; headingSwingDeg: 41.8; endKmh: 45.1 |
| handling-taxi | handbrake | 24 | seconds: 1.5; distanceM: 20.1; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 69.6; meanKmh: 32; radiusM: 7.3; maxRollDeg: 3.6 |
| handling-bus | accel | 182 | seconds: 19.9; distanceM: 202.6; topKmh: 58; moved: true; modes: driving; zeroTo40s: 9.58; zeroTo60s: null; zeroTo100s: null |
| handling-bus | brake | 56 | seconds: 3.5; distanceM: 17.6; topKmh: 54.6; moved: true; modes: driving; fromKmh: 54.6; stopDistanceM: 17.4; stopSeconds: 2.55 |
| handling-bus | turn40 | 44 | seconds: 4.9; distanceM: 51.7; topKmh: 39.9; moved: true; modes: driving; yawRateDegS: 18.2; meanKmh: 36.4; radiusM: 31.9; maxRollDeg: 3.8 |
| handling-bus | slalom | 114 | seconds: 7; distanceM: 85.7; topKmh: 45; moved: true; modes: driving; maxRollDeg: 7.4; headingSwingDeg: 23.7; endKmh: 44.7 |
| handling-bus | handbrake | 23 | seconds: 1.5; distanceM: 21; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 20.4; meanKmh: 46.9; radiusM: 36.6; maxRollDeg: 6.9 |
| handling-scooter | accel | 110 | seconds: 12; distanceM: 173; topKmh: 76.5; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 6.11; zeroTo100s: null |
| handling-scooter | brake | 59 | seconds: 3.5; distanceM: 19.5; topKmh: 59.5; moved: true; modes: driving; fromKmh: 59.5; stopDistanceM: 18.7; stopSeconds: 2.31 |
| handling-scooter | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 37.6; meanKmh: 39.9; radiusM: 16.9; maxRollDeg: 37.4 |
| handling-scooter | slalom | 115 | seconds: 7; distanceM: 87.1; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 39.9; headingSwingDeg: 45.6; endKmh: 45 |
| handling-scooter | handbrake | 25 | seconds: 1.5; distanceM: 18.8; topKmh: 59.3; moved: true; modes: driving; yawRateDegS: 72; meanKmh: 13.7; radiusM: 3; maxRollDeg: 32.9 |
| handling-bike | accel | 111 | seconds: 11.9; distanceM: 287.8; topKmh: 129.2; moved: true; modes: driving; zeroTo40s: 1.87; zeroTo60s: 2.92; zeroTo100s: 6.12 |
| handling-bike | brake | 59 | seconds: 3.5; distanceM: 17.7; topKmh: 57.7; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 16.1; stopSeconds: 2.02 |
| handling-bike | turn40 | 47 | seconds: 4.9; distanceM: 54.9; topKmh: 40.5; moved: true; modes: driving; yawRateDegS: 41; meanKmh: 40.1; radiusM: 15.6; maxRollDeg: 40 |
| handling-bike | slalom | 118 | seconds: 7; distanceM: 87.3; topKmh: 45.5; moved: true; modes: driving; maxRollDeg: 42.3; headingSwingDeg: 49.8; endKmh: 44.9 |
| handling-bike | handbrake | 25 | seconds: 1.5; distanceM: 17.3; topKmh: 59; moved: true; modes: driving; yawRateDegS: 69.5; meanKmh: 10.2; radiusM: 2.3; maxRollDeg: 34.4 |
| handling-hatch | accel | 111 | seconds: 11.9; distanceM: 217.9; topKmh: 111.2; moved: true; modes: driving; zeroTo40s: 3.2; zeroTo60s: 4.9; zeroTo100s: 9.7 |
| handling-hatch | brake | 59 | seconds: 3.4; distanceM: 17.2; topKmh: 58.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 14.5; stopSeconds: 1.76 |
| handling-hatch | turn40 | 47 | seconds: 5; distanceM: 55.1; topKmh: 40.5; moved: true; modes: driving; yawRateDegS: 39.7; meanKmh: 39.9; radiusM: 16; maxRollDeg: 3.5 |
| handling-hatch | slalom | 116 | seconds: 6.9; distanceM: 87; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 2.9; headingSwingDeg: 37.5; endKmh: 45 |
| handling-hatch | handbrake | 26 | seconds: 1.4; distanceM: 18.2; topKmh: 59.1; moved: true; modes: driving; yawRateDegS: 91.8; meanKmh: 19.9; radiusM: 3.5; maxRollDeg: 2.7 |
| handling-sedan | accel | 111 | seconds: 12; distanceM: 233.2; topKmh: 122.3; moved: true; modes: driving; zeroTo40s: 3.15; zeroTo60s: 4.72; zeroTo100s: 8.66 |
| handling-sedan | brake | 58 | seconds: 3.5; distanceM: 17.3; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 14; stopSeconds: 1.73 |
| handling-sedan | turn40 | 46 | seconds: 4.9; distanceM: 55; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 31.2; meanKmh: 40; radiusM: 20.4; maxRollDeg: 2.1 |
| handling-sedan | slalom | 118 | seconds: 6.9; distanceM: 86.8; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 2.2; headingSwingDeg: 36.2; endKmh: 45 |
| handling-sedan | handbrake | 25 | seconds: 1.5; distanceM: 18.5; topKmh: 59; moved: true; modes: driving; yawRateDegS: 74.2; meanKmh: 26.9; radiusM: 5.8; maxRollDeg: 2.1 |
| handling-suv | accel | 111 | seconds: 12; distanceM: 253; topKmh: 122.5; moved: true; modes: driving; zeroTo40s: 2.54; zeroTo60s: 3.93; zeroTo100s: 7.96 |
| handling-suv | brake | 59 | seconds: 3.4; distanceM: 17.7; topKmh: 58.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.1; stopSeconds: 1.87 |
| handling-suv | turn40 | 47 | seconds: 5; distanceM: 55.2; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 34.8; meanKmh: 40; radiusM: 18.3; maxRollDeg: 4 |
| handling-suv | slalom | 116 | seconds: 7; distanceM: 87.6; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.4; headingSwingDeg: 41.5; endKmh: 45.4 |
| handling-suv | handbrake | 26 | seconds: 1.4; distanceM: 19; topKmh: 59.7; moved: true; modes: driving; yawRateDegS: 68; meanKmh: 31.4; radiusM: 7.3; maxRollDeg: 3.3 |
| handling-sports | accel | 109 | seconds: 11.9; distanceM: 370.9; topKmh: 192.9; moved: true; modes: driving; zeroTo40s: 1.9; zeroTo60s: 2.83; zeroTo100s: 4.84 |
| handling-sports | brake | 57 | seconds: 3.5; distanceM: 18.5; topKmh: 57.2; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 12; stopSeconds: 1.48 |
| handling-sports | turn40 | 46 | seconds: 4.9; distanceM: 55; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 46.6; meanKmh: 40; radiusM: 13.7; maxRollDeg: 1.3 |
| handling-sports | slalom | 114 | seconds: 6.9; distanceM: 90.1; topKmh: 46.9; moved: true; modes: driving; maxRollDeg: 1.6; headingSwingDeg: 99.4; endKmh: 45 |
| handling-sports | handbrake | 25 | seconds: 1.5; distanceM: 17; topKmh: 59.3; moved: true; modes: driving; yawRateDegS: 102.7; meanKmh: 13.5; radiusM: 2.1; maxRollDeg: 1.1 |
| handling-police | accel | 111 | seconds: 12; distanceM: 285; topKmh: 136.7; moved: true; modes: driving; zeroTo40s: 2.19; zeroTo60s: 3.25; zeroTo100s: 6.41 |
| handling-police | brake | 58 | seconds: 3.5; distanceM: 17.8; topKmh: 57.7; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 14.2; stopSeconds: 1.75 |
| handling-police | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.6; moved: true; modes: driving; yawRateDegS: 37.3; meanKmh: 40.2; radiusM: 17.1; maxRollDeg: 3.2 |
| handling-police | slalom | 117 | seconds: 7; distanceM: 87.5; topKmh: 45.9; moved: true; modes: driving; maxRollDeg: 3.5; headingSwingDeg: 43.3; endKmh: 45.1 |
| handling-police | handbrake | 25 | seconds: 1.5; distanceM: 19.2; topKmh: 58.6; moved: true; modes: driving; yawRateDegS: 75.4; meanKmh: 28.4; radiusM: 6; maxRollDeg: 2.8 |
| handling-van | accel | 184 | seconds: 20; distanceM: 383.2; topKmh: 103.1; moved: true; modes: driving; zeroTo40s: 3.98; zeroTo60s: 6.41; zeroTo100s: 18 |
| handling-van | brake | 58 | seconds: 3.5; distanceM: 18.2; topKmh: 59.5; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 17.1; stopSeconds: 2.12 |
| handling-van | turn40 | 47 | seconds: 5; distanceM: 55.1; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 31.3; meanKmh: 39.9; radiusM: 20.3; maxRollDeg: 4.6 |
| handling-van | slalom | 115 | seconds: 6.9; distanceM: 86.9; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 7.2; headingSwingDeg: 38.3; endKmh: 44.7 |
| handling-van | handbrake | 25 | seconds: 1.5; distanceM: 20.4; topKmh: 59.1; moved: true; modes: driving; yawRateDegS: 63.9; meanKmh: 33.2; radiusM: 8.3; maxRollDeg: 4 |
| on-foot | run | 42 | seconds: 2.5; distanceM: 9.1; topKmh: 14; moved: true; modes: foot; meanSpeedMs: 3.64 |
| on-foot | sprint | 50 | seconds: 3; distanceM: 19.9; topKmh: 24.1; moved: true; modes: foot; meanSpeedMs: 6.63 |

## Scenarios

### garage-day

All eleven vehicle types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 232 draw calls · 745653 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 313 draw calls · 1004434 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### handling-auto

Standard handling test for the auto on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 30 draw calls · 75958 triangles · clock 17.00 · clear

Player at end: mode driving, (5003.13, -9017.21), -8 km/h, health 100, wanted 0, on road.

- ok: the auto tips over in a hard slalom
- ok: drive systems healthy

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 26 draw calls · 72740 triangles · clock 17.00 · clear

Player at end: mode driving, (5004.51, -9020.4), 14 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 27 draw calls · 85428 triangles · clock 17.00 · clear

Player at end: mode driving, (5004.31, -9021.59), 41.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 26 draw calls · 63564 triangles · clock 17.00 · clear

Player at end: mode driving, (5003.87, -9018.36), -0.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 26 draw calls · 65808 triangles · clock 17.00 · clear

Player at end: mode driving, (5003.59, -9016.79), 0 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 26 draw calls · 70736 triangles · clock 17.00 · clear

Player at end: mode driving, (5003.67, -9017.94), -1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 26 draw calls · 70872 triangles · clock 17.00 · clear

Player at end: mode driving, (5004.45, -9018.31), 7.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 28 draw calls · 88412 triangles · clock 17.00 · clear

Player at end: mode driving, (5004.88, -9019.01), 15.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 28 draw calls · 73618 triangles · clock 17.00 · clear

Player at end: mode driving, (5003.59, -9016.67), -3.5 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 28 draw calls · 88948 triangles · clock 17.00 · clear

Player at end: mode driving, (5005.02, -9018.82), 9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 28 draw calls · 85996 triangles · clock 17.00 · clear

Player at end: mode driving, (5004.69, -9020.52), 16.9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 204 draw calls · 305805 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 216 draw calls · 483418 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 192 draw calls · 435082 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 224 draw calls · 486724 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 194 draw calls · 432370 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 220 draw calls · 480610 triangles · clock 17.00 · clear

Player at end: mode foot, (-476.3, -134.12), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: F starts the entry sequence
- ok: seated and driving within 3 s
- ok: drives off
- ok: F starts the exit
- ok: back on foot
- ok: the car is empty

### pull-out

Carjack an occupied taxi: door, driver dragged out, drive off.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![reach](pull-out/reach.png)

*reach* · 213 draw calls · 481498 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 178 draw calls · 415792 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 204 draw calls · 466294 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 184 draw calls · 423310 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 233 draw calls · 501830 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 218 draw calls · 471546 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.39, -134.23), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 19 draw calls · 37660 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 19 draw calls · 38068 triangles · clock 17.00 · clear

Player at end: mode foot, (5000, -9047.56), 0 km/h, health 100, wanted 0, on road.

- ok: still on foot
- ok: the mouse turns the camera

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 63 draw calls · 111754 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 30 draw calls · 88514 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 27 draw calls · 71392 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 28 draw calls · 71458 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 27 draw calls · 72572 triangles · clock 17.00 · clear

Player at end: mode foot, (5000.48, -9025.64), 0 km/h, health 27.09497694924058, wanted 0, on road.

- ok: the nose is crumpled
- ok: the car is a wreck

### breakable

A breakable street prop gives way instead of stopping the car.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

Player at end: mode driving, (5000, -9022.28), 57.2 km/h, health 100, wanted 0, on road.

- ok: onBreak called once
- ok: the car carries on

### chase-cams

Chase camera framing by type, by night and in rain.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=18.6&weather=clear&manual=1&mute=1&nosave=1`

![chase-taxi](chase-cams/chase-taxi.png)

*chase-taxi* · 208 draw calls · 309989 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 263 draw calls · 485428 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 230 draw calls · 540093 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 267 draw calls · 512661 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 232 draw calls · 503942 triangles · clock 22.00 · rain

Player at end: mode driving, (-470, -136.13), 40.1 km/h, health 100, wanted 0, on Marine Drive.

### fleet-perf

28 vehicles driving around the player: simulation cost and draw calls.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=20&weather=clear&mute=1&nosave=1`

![fleet](fleet-perf/fleet.png)

*fleet* · 66 draw calls · 882178 triangles · clock 20.00 · clear

Player at end: mode foot, (5000, -9000), 0 km/h, health 100, wanted 0, on road.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 231 draw calls · 740961 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 198 draw calls · 677409 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 232 draw calls · 854191 triangles · clock 18.58 · clear

Player at end: mode foot, (-494.42, -289.48), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 236 draw calls · 932916 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 217 draw calls · 775441 triangles · clock 21.18 · clear

Player at end: mode driving, (-495.15, -397.24), 40.7 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 248 draw calls · 1144720 triangles · clock 20.59 · rain

Player at end: mode driving, (-5.05, -6.76), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 264 draw calls · 937699 triangles · clock 22.06 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 237 draw calls · 792939 triangles · clock 22.07 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 169 draw calls · 528155 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### soak-marine-drive

Sixty simulated seconds of streets at marine-drive: traffic flows, nobody leaves the road, no jam grows, people keep to the footpaths.

URL: `/?manual=1&pos=marine-drive&time=18.2&mute=1&nosave=1`

![marine-drive](soak-marine-drive/marine-drive.png)

*marine-drive* · 275 draw calls · 880567 triangles · clock 19.20 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: traffic keeps moving
- ok: nobody off the road or on the wrong side
- ok: no growing jam
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: vehicle and character budgets hold
- ok: people are about, nobody lives in a wall or in the sea

### soak-cst

Sixty simulated seconds of streets at cst: traffic flows, nobody leaves the road, no jam grows, people keep to the footpaths.

URL: `/?manual=1&pos=cst&time=19&mute=1&nosave=1`

![cst](soak-cst/cst.png)

*cst* · 259 draw calls · 1244099 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: traffic keeps moving
- ok: nobody off the road or on the wrong side
- ok: no growing jam
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: vehicle and character budgets hold
- ok: people are about, nobody lives in a wall or in the sea

### soak-causeway

Sixty simulated seconds of streets at causeway: traffic flows, nobody leaves the road, no jam grows, people keep to the footpaths.

URL: `/?manual=1&pos=causeway&time=18.6&mute=1&nosave=1`

![causeway](soak-causeway/causeway.png)

*causeway* · 189 draw calls · 1119547 triangles · clock 19.60 · haze

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: traffic keeps moving
- ok: nobody off the road or on the wrong side
- ok: no growing jam
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: vehicle and character budgets hold
- ok: people are about, nobody lives in a wall or in the sea

### soak-regal

Sixty simulated seconds of streets at regal: traffic flows, nobody leaves the road, no jam grows, people keep to the footpaths.

URL: `/?manual=1&pos=regal&time=12&mute=1&nosave=1`

![regal](soak-regal/regal.png)

*regal* · 381 draw calls · 1677796 triangles · clock 18.00 · haze

Player at end: mode foot, (30, 372), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: traffic keeps moving
- ok: nobody off the road or on the wrong side
- ok: no growing jam
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: vehicle and character budgets hold
- ok: people are about, nobody lives in a wall or in the sea

### signals

At a signal junction vehicles stop for red and go on green.

URL: `/?manual=1&pos=cst&time=15&mute=1&nosave=1`

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: vehicles queue at red and cross on green
- ok: next to nobody enters against a red (late amber excepted)

### roundabout

Flora Fountain: traffic circulates clockwise and leaves again.

URL: `/?manual=1&pos=flora&time=16&mute=1&nosave=1`

Player at end: mode foot, (-29.97, 1.03), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least twenty vehicles went round in a minute
- ok: all of them clockwise

### peds-flee

Gunfire in a crowd: people run or cower, pigeons scatter, one star.

URL: `/?manual=1&pos=gateway&time=17.5&mute=1&nosave=1`

![panic](peds-flee/panic.png)

*panic* · 124 draw calls · 274384 triangles · clock 17.61 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 1, on P. J. Ramchandani Marg.

- ok: people flee or cower
- ok: pigeons take off
- ok: shots fired in public bring a star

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

*arrest* · 192 draw calls · 869166 triangles · clock 17.27 · haze

Player at end: mode foot, (249.8, -338), 0 km/h, health 100, wanted 0, on block.

- ok: officers on foot, no cars at one star
- ok: the player is arrested
- ok: the slate is clean afterwards

### wanted-escape

Out of sight, the search winds down.

URL: `/?manual=1&pos=oval&time=15&mute=1&nosave=1`

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: searching, then clear

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 238 draw calls · 1141364 triangles · clock 19.52 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 79.19999999999999, wanted 3, on Veer Nariman Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds

### wanted-5

Standing one's ground at 5 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-5](wanted-5/stars-5.png)

*stars-5* · 236 draw calls · 1455322 triangles · clock 19.52 · haze

Player at end: mode foot, (-32.41, 0.1), 0 km/h, health 90.8, wanted 5, on Veer Nariman Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds

### wanted-chase

Four stars at the wheel: pursuit, an armed van and a roadblock ahead.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![chase](wanted-chase/chase.png)

*chase* · 252 draw calls · 1290795 triangles · clock 19.72 · haze

Player at end: mode driving, (79.56, -186.09), 4.7 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out

### cricket

Cricket on the Oval: bowler, batter and fielders play balls.

URL: `/?manual=1&pos=oval&time=16&cam=-120,3,150,290,-5,50&mute=1&nosave=1`

![oval](cricket/oval.png)

*oval* · 202 draw calls · 807409 triangles · clock 17.42 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: a match is being played

### gateway

The plaza, the boats and the launch.

URL: `/?manual=1&time=17.5&pos=gateway&cam=210,7,520,95,-8,60&mute=1&nosave=1`

![harbour](gateway/harbour.png)

*harbour* · 100 draw calls · 206700 triangles · clock 17.67 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: boats off the Gateway

### trains

Local trains come in, wait and leave at both termini.

URL: `/?manual=1&pos=churchgate&time=17&cam=-275,9,-190,340,-14,60&mute=1&nosave=1`

![churchgate](trains/churchgate.png)

*churchgate* · 262 draw calls · 620193 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: trains arrive and depart

### determinism-a

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

### determinism-b

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 172 draw calls · 436974 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 241 draw calls · 567543 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.96, -85), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 164 draw calls · 384458 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 306 draw calls · 543458 triangles · clock 20.00 · haze

Player at end: mode foot, (-314.11, -72.49), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 161 draw calls · 384452 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 305 draw calls · 727304 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 173 draw calls · 434028 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 388 draw calls · 812258 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 165 draw calls · 384558 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 244 draw calls · 508331 triangles · clock 20.00 · haze

Player at end: mode foot, (-314.11, -72.49), 0 km/h, health 100, wanted 3, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 262 draw calls · 618292 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 303 draw calls · 607953 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 255 draw calls · 618806 triangles · clock 20.00 · haze

Player at end: mode driving, (177.4, -544.09), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 278 draw calls · 594390 triangles · clock 20.00 · haze

Player at end: mode foot, (72.49, 216.4), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 230 draw calls · 508918 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 193 draw calls · 673814 triangles · clock 19.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 3, on grass.

- ok: pistol, shotgun and rifle all hit and hurt a person 12 m away
- ok: rates of fire differ: rifle > pistol > shotgun
- ok: an empty clip reloads by itself
- ok: punches land
- ok: an explosion damages vehicles nearby

### combat-shots-visual

Muzzle flash, tracers, aiming HUD and a hostile person, seen from beside the player.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20.5&pos=-178,120,90&mute=1&nosave=1`

![firing](combat-shots-visual/firing.png)

*firing* · 144 draw calls · 383252 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 162 draw calls · 400837 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 92.39166666666654, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 172 draw calls · 348463 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 167 draw calls · 434289 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.45, 549.49), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 161 draw calls · 465255 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 84 draw calls · 260082 triangles · clock 20.00 · haze

Player at end: mode driving, (-42.51, 744.79), 0 km/h, health 100, wanted 0, on Colaba Market Road.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 119 draw calls · 414810 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 154 draw calls · 516083 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 362 draw calls · 732627 triangles · clock 21.50 · haze

Player at end: mode driving, (27.61, 130.31), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: three rivals, and they are racing
- ok: winning pays the prize

### races-routes

All three race routes: rivals complete a good part of each without help.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=regal&time=21&mute=1&nosave=1`

Player at end: mode foot, (36.99, 487.09), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: on every route at least two rivals reach the finish

### wasted

Health to zero: the screen, the fade, the hospital, the bill.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=churchgate&time=21&mute=1&nosave=1`

![wasted](wasted/wasted.png)

*wasted* · 250 draw calls · 411350 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 256 draw calls · 440928 triangles · clock 21.00 · haze

Player at end: mode foot, (-240, -470), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 148 draw calls · 329557 triangles · clock 21.00 · haze

Player at end: mode foot, (69.48, 690.43), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: released at a police station, disarmed, fined ₹2,000, wanted level cleared

### save-load

Save and load round trip through an in-memory storage shim (nosave stays on).

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=gateway&time=22&mute=1&nosave=1`

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: cash, armour, weapons, stats, missions, position and time all come back
- ok: nosave=1 wrote nothing to localStorage

### hud-driving

HUD while driving with an objective, wanted level, armour and a weapon.

URL: `/?seed=1947&freeze=1&pos=flora&time=20.6&weather=clear&traffic=0.6&mute=1&nosave=1`

![hud-driving](hud-driving/hud-driving.png)

*hud-driving* · 190 draw calls · 740567 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 219 draw calls · 1037228 triangles · clock 20.60 · clear

Player at end: mode driving, (-1.73, -8.05), 8.1 km/h, health 72, wanted 3, on Mahatma Gandhi Road.

- ok: PLAY systems together cost under 1 ms per step

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 216 draw calls · 730481 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 119 draw calls · 331530 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 98 draw calls · 276644 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 98 draw calls · 276644 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 119 draw calls · 331536 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 102 draw calls · 300360 triangles · clock 21.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: Esc pauses
- ok: P resumes
- ok: M opens the map
- ok: a click sets a waypoint and the GPS draws a route
- ok: M closes the map

### title

The title screen (skipped automatically in the harness; opened here by hand).

URL: `/?seed=1947&freeze=1&pos=marine-drive&time=19.4&mute=1&nosave=1`

![title](title/title.png)

*title* · 257 draw calls · 1022159 triangles · clock 19.40 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: Enter starts the night

### hud-hidden

hud=0 hides everything.

URL: `/?seed=1947&freeze=1&hud=0&manual=1&pos=gateway&mute=1&nosave=1`

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the HUD is hidden

### audio-offline

mute=1 creates no AudioContext; the synthesis itself is rendered offline and measured.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no AudioContext exists with mute=1
- ok: every sound, engine and station renders non-silent finite audio
- ok: the stations differ in brightness

- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 234 draw calls · 769109 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 133 draw calls · 319181 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 217 draw calls · 1009142 triangles · clock 19.17 · haze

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

### view-map-overview

The whole map from above, north up.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=18&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![overview](view-map-overview/overview.png)

*overview* · 320 draw calls · 954501 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 280 draw calls · 657448 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 240 draw calls · 875055 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 279 draw calls · 1182679 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 173 draw calls · 448679 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 273 draw calls · 899791 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 187 draw calls · 885486 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 222 draw calls · 1025114 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 253 draw calls · 1075744 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 221 draw calls · 780598 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 179 draw calls · 731454 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 195 draw calls · 632931 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 169 draw calls · 1123778 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 245 draw calls · 734442 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 160 draw calls · 689722 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 263 draw calls · 975806 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 355 draw calls · 962638 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-496,2.2,-300,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 111 draw calls · 370932 triangles · clock 22.50 · clear

Player at end: mode foot, (-493.95, -259.94), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-causeway

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![w-causeway](w-causeway/w-causeway.png)

*w-causeway* · 192 draw calls · 877432 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### w-bmc

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=19&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![w-bmc](w-bmc/w-bmc.png)

*w-bmc* · 221 draw calls · 993430 triangles · clock 19.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-storm

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=storm&cam=-476,2.2,60,352,2,62&mute=1&nosave=1`

![w-storm](w-storm/w-storm.png)

*w-storm* · 290 draw calls · 1369485 triangles · clock 21.50 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-highcourt

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.6&weather=clear&cam=-178.9,6,77.3,82,4.8,62&mute=1&nosave=1`

![w-highcourt](w-highcourt/w-highcourt.png)

*w-highcourt* · 185 draw calls · 612047 triangles · clock 17.60 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.2&weather=clear&cam=438,34,-480,62,-12,62&mute=1&nosave=1`

![w-docks](w-docks/w-docks.png)

*w-docks* · 71 draw calls · 133953 triangles · clock 18.20 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=18.4&weather=clear&cam=-290,14,-150,350,-8,62&mute=1&nosave=1`

![w-rail](w-rail/w-rail.png)

*w-rail* · 235 draw calls · 824916 triangles · clock 18.40 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-taj

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=19.3&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![w-taj](w-taj/w-taj.png)

*w-taj* · 286 draw calls · 977399 triangles · clock 19.30 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-gateway

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.6&weather=clear&cam=142.1,3,522,105,8,62&mute=1&nosave=1`

![w-gateway](w-gateway/w-gateway.png)

*w-gateway* · 155 draw calls · 453336 triangles · clock 18.60 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-play

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=rain&mute=1&nosave=1`

![w-play](w-play/w-play.png)

*w-play* · 221 draw calls · 1108398 triangles · clock 19.50 · rain

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: spawn points, surfaces, edges and landmarks are registered

### w-low

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=27.8&weather=clear&q=low&mute=1&nosave=1`

![w-low](w-low/w-low.png)

*w-low* · 163 draw calls · 650325 triangles · clock 3.80 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-med

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.3&weather=clear&q=med&mute=1&nosave=1`

![w-med](w-med/w-med.png)

*w-med* · 277 draw calls · 796763 triangles · clock 17.30 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.


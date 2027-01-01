# Capture index — captures/round-8/a

- Captured: 2026-12-31T20:41:50.577Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 132, failed gates: 1
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| arms-new-game | arms | 209 | 696355 | stepped | – | 0.214 | 7 | 0 | 0 | pass |
| arms-melee | arms | 226 | 712760 | stepped | – | 0.401 | 7 | 2 | 0 | pass |
| arms-guns-a | arms | 224 | 700640 | stepped | – | 0.603 | 9 | 2 | 0 | pass |
| arms-guns-b | arms | 224 | 700700 | stepped | – | 0.738 | 8 | 2 | 0 | pass |
| arms-petrol | arms | 246 | 819366 | stepped | – | 0.99 | 9 | 6 | 0 | pass |
| arms-scope | arms | 205 | 582322 | stepped | – | 0.614 | 7 | 1 | 0 | pass |
| arms-hidden | arms | 213 | 668076 | stepped | – | 0.946 | 7 | 0 | 0 | pass |
| arms-drops | arms | 234 | 761049 | stepped | – | 0.853 | 7 | 3 | 0 | pass |
| arms-wounds | arms | 242 | 820119 | stepped | – | 1.156 | 9 | 6 | 0 | pass |
| arms-witness | arms | 238 | 737434 | stepped | – | 0.73 | 8 | 4 | 0 | pass |
| arms-food | arms | 241 | 260509 | stepped | – | 0.235 | 7 | 0 | 0 | pass |
| arms-den | arms | 308 | 887248 | stepped | – | 2.898 | 7 | 126 | 0 | pass |
| arms-police | arms | 308 | 583412 | stepped | – | 3.322 | 26 | 8 | 0 | pass |
| retry-checkpoints | balance | 306 | 656247 | stepped | – | 0.712 | 8 | 18 | 0 | pass |
| retry-from-blown | balance | 225 | 556264 | stepped | – | 1.366 | 9 | 0 | 0 | pass |
| retry-race | balance | 286 | 757041 | stepped | – | 2.253 | 11 | 0 | 0 | pass |
| witness-pardon | balance | 230 | 727349 | stepped | – | 0.771 | 10 | 1 | 0 | pass |
| new-markers | balance | 208 | 676515 | stepped | – | 0.402 | 7 | 0 | 0 | pass |
| beam-day | balance | 131 | 356050 | stepped | – | 1.967 | 7 | 0 | 0 | pass |
| sand-sedan | cars | 161 | 378763 | stepped | – | 0.479 | 8 | 0 | 0 | pass |
| sand-scooter | cars | 158 | 377049 | stepped | – | 0.619 | 8 | 0 | 0 | pass |
| sand-bus | cars | 161 | 390182 | stepped | – | 0.649 | 8 | 0 | 0 | pass |
| sand-super1 | cars | 160 | 380814 | stepped | – | 0.728 | 8 | 0 | 0 | pass |
| shallows | cars | 164 | 398665 | stepped | – | 0.845 | 8 | 0 | 0 | pass |
| wedged | cars | 263 | 713328 | stepped | – | 0.775 | 8 | 0 | 0 | pass |
| reset-key | cars | 276 | 759807 | stepped | – | 0.745 | 9 | 1 | 0 | pass |
| drive-sports4 | cars | 268 | 699905 | stepped | – | 0.347 | 8 | 0 | 0 | pass |
| drive-sports5 | cars | 267 | 613626 | stepped | – | 0.398 | 8 | 0 | 0 | pass |
| drive-sports6 | cars | 269 | 695205 | stepped | – | 0.333 | 8 | 0 | 0 | pass |
| drive-super1 | cars | 266 | 725553 | stepped | – | 0.324 | 8 | 0 | 0 | pass |
| drive-super2 | cars | 257 | 617930 | stepped | – | 0.354 | 8 | 0 | 0 | pass |
| drive-super3 | cars | 266 | 724195 | stepped | – | 0.236 | 8 | 0 | 0 | pass |
| night-mix | cars | 275 | 681984 | stepped | – | 2.39 | 35 | 61 | 0 | pass |
| fixed-supercars | cars | 163 | 487068 | stepped | – | 2.401 | 64 | 0 | 0 | pass |
| new-sports | cars | 281 | 733217 | stepped | – | 2.62 | 10 | 0 | 0 | pass |
| new-supers | cars | 281 | 731987 | stepped | – | 4.069 | 10 | 0 | 0 | pass |
| new-supers-night | cars | 276 | 755419 | stepped | – | 3.466 | 10 | 0 | 0 | pass |
| city8-ballard-day | city8 | 243 | 843265 | 71.9 | 27.8 | 4.926 | 70 | 144 | 0 | pass |
| city8-kala-day | city8 | 234 | 949335 | 71.4 | 34.7 | 5.595 | 56 | 143 | 0 | pass |
| city8-causeway-day | city8 | 214 | 925433 | 48.1 | 34.8 | 5.902 | 57 | 150 | 0 | pass |
| city8-horniman-top | city8 | 242 | 1431556 | 48.1 | 48.5 | 5.261 | 40 | 137 | 0 | pass |
| city8-trees | city8 | 237 | 646064 | 71.9 | 27.8 | 4.912 | 49 | 192 | 0 | pass |
| city8-chowpatty | city8 | 170 | 653371 | 71.4 | 34.7 | 4.32 | 29 | 197 | 0 | pass |
| city8-train | city8 | 272 | 956545 | 71.4 | 41.6 | 4.35 | 37 | 160 | 0 | pass |
| garage-day | drive | 285 | 742781 | stepped | – | 3.42 | 18 | 0 | 0 | pass |
| garage-new | drive | 266 | 743135 | stepped | – | 2.491 | 11 | 0 | 0 | pass |
| closeups-cars | drive | 229 | 611855 | stepped | – | 0.99 | 8 | 0 | 0 | pass |
| closeups-fast | drive | 228 | 600169 | stepped | – | 1.482 | 8 | 0 | 0 | pass |
| closeups-odd | drive | 229 | 597412 | stepped | – | 0.874 | 8 | 0 | 0 | pass |
| closeups-night | drive | 244 | 639350 | stepped | – | 0.902 | 8 | 0 | 0 | pass |
| handling-auto | drive | 183 | 67077 | 144.9 | 7.1 | 0.425 | 8 | 0 | 0 | pass |
| handling-taxi | drive | 183 | 73582 | 144.9 | 7.4 | 0.413 | 8 | 0 | 0 | pass |
| handling-bus | drive | 183 | 79692 | 144.9 | 7.1 | 0.362 | 8 | 0 | 0 | pass |
| handling-scooter | drive | 183 | 68260 | 144.9 | 7.1 | 0.472 | 8 | 0 | 0 | pass |
| handling-bike | drive | 183 | 66449 | 144.9 | 7 | 0.469 | 8 | 0 | 0 | pass |
| handling-hatch | drive | 183 | 74548 | 144.9 | 7.6 | 0.436 | 8 | 0 | 0 | pass |
| handling-sedan | drive | 183 | 76248 | 144.9 | 7.5 | 0.381 | 8 | 0 | 0 | pass |
| handling-suv | drive | 183 | 76932 | 125 | 8.7 | 0.384 | 8 | 0 | 0 | pass |
| handling-sports | drive | 183 | 74206 | 144.9 | 7 | 0.328 | 8 | 0 | 0 | pass |
| handling-police | drive | 183 | 77864 | 144.9 | 7.1 | 0.364 | 8 | 0 | 0 | pass |
| handling-van | drive | 183 | 75650 | 144.9 | 7.1 | 0.387 | 8 | 0 | 0 | pass |
| handling-sedan2 | drive | 183 | 75496 | 144.9 | 7 | 0.416 | 8 | 0 | 0 | pass |
| handling-sedan3 | drive | 183 | 73076 | 144.9 | 7.1 | 0.43 | 8 | 0 | 0 | pass |
| handling-sports2 | drive | 183 | 75238 | 144.9 | 7.1 | 0.401 | 8 | 0 | 0 | pass |
| handling-sports3 | drive | 183 | 71874 | 144.9 | 7 | 0.348 | 8 | 0 | 0 | pass |
| enter-exit | drive | 223 | 491364 | stepped | – | 0.349 | 8 | 0 | 0 | pass |
| pull-out | drive | 226 | 503290 | stepped | – | 0.606 | 8 | 2 | 0 | pass |
| bail-out | drive | 223 | 481222 | stepped | – | 0.62 | 8 | 0 | 0 | pass |
| on-foot | drive | 218 | 52830 | 144.9 | 8 | 0.503 | 7 | 0 | 0 | pass |
| crash-and-burn | drive | 29 | 73882 | stepped | – | 0.311 | 8 | 0 | 0 | pass |
| breakable | drive | 26 | 70928 | stepped | – | 0.423 | 8 | 0 | 0 | pass |
| street-smash | drive | 265 | 869698 | stepped | – | 0.349 | 8 | 0 | 0 | pass |
| hits-to-destroy | drive | 30 | 74208 | stepped | – | 0.403 | 8 | 0 | 0 | pass |
| street-props | drive | 28 | 74020 | stepped | – | 0.433 | 8 | 0 | 0 | pass |
| chase-cams | drive | 222 | 562411 | stepped | – | 0.381 | 8 | 0 | 0 | pass |
| headlights-night | drive | 210 | 527912 | stepped | – | 1.623 | 12 | 0 | 0 | pass |
| boat-gateway | drive | 282 | 855284 | stepped | – | 0.601 | 8 | 0 | 0 | pass |
| fleet-perf | drive | 86 | 275543 | 128.2 | 20.1 | 1.895 | 35 | 0 | 0 | pass |
| fleet-28 | drive | 72 | 155328 | stepped | – | 1.86 | 35 | 0 | 0 | pass |
| fleet-64 | drive | 92 | 254265 | stepped | – | 1.04 | 71 | 0 | 0 | pass |
| coach-inside | drive | 301 | 1230064 | stepped | – | 9.02 | 25 | 60 | 0 | pass |
| damage-look | drive | 269 | 776281 | stepped | – | 0.573 | 11 | 0 | 0 | pass |
| lamp-out | drive | 307 | 943503 | stepped | – | 5.93 | 8 | 0 | 0 | pass |
| gait8-player | gait8 | 172 | 744119 | stepped | – | 2.584 | 7 | 0 | 0 | pass |
| gait8-people | gait8 | 172 | 515191 | stepped | – | 1.916 | 7 | 0 | 0 | pass |
| gait8-character | gait8 | 172 | 522135 | stepped | – | 2.595 | 7 | 0 | 0 | pass |
| gait8-measure | gait8 | 453 | 1091076 | stepped | – | 0 | 0 | 0 | 0 | pass |
| gait8-changes | gait8 | 195 | 574242 | stepped | – | 0.614 | 7 | 0 | 0 | pass |
| gait8-street | gait8 | 210 | 606587 | stepped | – | 3.73 | 7 | 156 | 0 | pass |
| fresh-start | guide | 203 | 514257 | stepped | – | 0.224 | 7 | 0 | 0 | pass |
| follow-the-line | guide | 276 | 756201 | stepped | – | 0.611 | 8 | 0 | 0 | pass |
| lines-m1_delivery | guide | 271 | 700566 | stepped | – | 0.502 | 8 | 6 | 0 | pass |
| lines-m2_chase | guide | 316 | 607131 | stepped | – | 0.541 | 8 | 1 | 0 | pass |
| lines-m3_tail | guide | 302 | 1192731 | stepped | – | 0.397 | 7 | 2 | 0 | pass |
| lines-m4_heist | guide | 305 | 270965 | stepped | – | 1.217 | 8 | 4 | 0 | pass |
| lines-m5_finale | guide | 317 | 504992 | stepped | – | 0.451 | 8 | 0 | 0 | pass |
| lines-m6_maproom | guide | 322 | 609112 | stepped | – | 0.453 | 8 | 1 | 0 | pass |
| lines-m7_ice | guide | 306 | 636174 | stepped | – | 0.491 | 8 | 8 | 0 | pass |
| lines-j_dabba | guide | 91 | 238726 | stepped | – | 1.422 | 7 | 0 | 0 | pass |
| lines-j_sights | guide | 91 | 238726 | stepped | – | 1.934 | 7 | 0 | 0 | pass |
| lines-j_launch | guide | 92 | 238732 | stepped | – | 1.601 | 8 | 0 | 0 | pass |
| lines-s_yacht | guide | 92 | 238732 | stepped | – | 2.03 | 8 | 0 | 0 | pass |
| tail-target | guide | 272 | 752188 | stepped | – | 0.482 | 9 | 0 | 0 | pass |
| fail-retry | guide | 262 | 719734 | stepped | – | 0.873 | 9 | 0 | 0 | pass |
| armed-hints | guide | 234 | 627247 | stepped | – | 0.266 | 8 | 0 | 0 | pass |
| missions-page | guide | 233 | 709308 | stepped | – | 0.482 | 7 | 0 | 0 | pass |
| beacon-day | guide | 248 | 672920 | stepped | – | 0.309 | 8 | 0 | 0 | pass |
| beacon-night | guide | 265 | 692086 | stepped | – | 0.306 | 8 | 0 | 0 | pass |
| hill8-lanes | hill8 | 454 | 1078498 | stepped | – | 0 | 0 | 0 | 0 | pass |
| hill8-drive-1 | hill8 | 0 | 0 | stepped | – | 0.247 | 8 | 0 | 0 | pass |
| hill8-drive-2 | hill8 | 0 | 0 | stepped | – | 0.3 | 8 | 0 | 0 | pass |
| hill8-drive-3 | hill8 | 0 | 0 | stepped | – | 0.327 | 8 | 0 | 0 | pass |
| hill8-drive-4 | hill8 | 0 | 0 | stepped | – | 0.399 | 8 | 0 | 0 | pass |
| hill8-climb | hill8 | 0 | 0 | stepped | – | 0.562 | 8 | 0 | 0 | pass |
| hill8-gates | hill8 | 452 | 1074096 | stepped | – | 0 | 0 | 0 | 0 | pass |
| hill8-enter | hill8 | 110 | 350649 | 48.1 | 250 | 1.202 | 8 | 0 | 0 | FAIL |
| hill8-garden | hill8 | 246 | 679417 | 47.6 | 48.6 | 4.204 | 30 | 42 | 0 | pass |
| hill8-tower-gate-day | hill8 | 242 | 867001 | 35.7 | 63 | 7.414 | 70 | 77 | 0 | pass |
| hill8-tower-gate-night | hill8 | 247 | 846349 | 28.8 | 62.6 | 7.503 | 70 | 74 | 0 | pass |
| hill8-tower-near-night | hill8 | 186 | 614651 | 47.8 | 48.7 | 6.026 | 70 | 73 | 0 | pass |
| hill8-from-marine-day | hill8 | 104 | 260209 | 72.5 | 34.7 | 1.808 | 7 | 0 | 0 | pass |
| hill8-from-marine-night | hill8 | 189 | 663007 | 28.9 | 69.5 | 7.861 | 70 | 118 | 0 | pass |
| hill8-aerial | hill8 | 97 | 414988 | 48.5 | 41.6 | 2.943 | 23 | 17 | 0 | pass |
| hill8-road-up | hill8 | 179 | 666150 | 47.8 | 41.7 | 6.762 | 67 | 131 | 0 | pass |
| hill8-mansion_1 | hill8 | 157 | 615325 | 47.8 | 34.7 | 3.702 | 40 | 66 | 0 | pass |
| hill8-mansion_2 | hill8 | 141 | 562850 | 47.8 | 30.4 | 3.463 | 36 | 69 | 0 | pass |
| hill8-mansion_3 | hill8 | 128 | 529697 | 48.1 | 27.9 | 4.356 | 36 | 64 | 0 | pass |
| hill8-mansion_4 | hill8 | 187 | 784112 | 36 | 41.7 | 6.857 | 70 | 80 | 0 | pass |
| hill8-mansion_5 | hill8 | 164 | 683309 | 36.1 | 27.9 | 4.82 | 70 | 80 | 0 | pass |
| hill8-mansion_6 | hill8 | 257 | 983164 | 47.8 | 28.4 | 4.073 | 32 | 65 | 0 | pass |
| hill8-mansion_7 | hill8 | 230 | 812467 | 48.1 | 34.8 | 3.795 | 38 | 68 | 0 | pass |
| hill8-gate-street | hill8 | 142 | 537050 | 48.1 | 34.7 | 4.616 | 45 | 52 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 185 | seconds: 20; distanceM: 257.8; topKmh: 63.4; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.31; zeroTo100s: null |
| handling-auto | brake | 56 | seconds: 3.4; distanceM: 17.6; topKmh: 54.8; moved: true; modes: driving; fromKmh: 54.8; stopDistanceM: 16.9; stopSeconds: 2.25 |
| handling-auto | turn25 | 46 | seconds: 5; distanceM: 34.5; topKmh: 25.1; moved: true; modes: driving; yawRateDegS: 55.4; meanKmh: 24.9; radiusM: 7.2; maxRollDeg: 5.1 |
| handling-auto | slalom | 112 | seconds: 6.9; distanceM: 76.7; topKmh: 40.1; moved: true; modes: driving; maxRollDeg: 14.6; headingSwingDeg: 48.5; endKmh: 39.7 |
| handling-auto | full-lock | 76 | seconds: 4.4; distanceM: 65.1; topKmh: 58; moved: true; modes: driving; yawRateDegS: 25.1; meanKmh: 50.4; radiusM: 31.9; maxRollDeg: 14.6 |
| handling-auto | handbrake | 25 | seconds: 1.5; distanceM: 16.4; topKmh: 60; moved: true; modes: driving; yawRateDegS: 78.5; meanKmh: 13.3; radiusM: 2.7; maxRollDeg: 4.7 |
| handling-auto | liftoff-power | 20 | seconds: 1.2; distanceM: 20.4; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 27.9; meanKmh: 59.3; radiusM: 33.8; maxRollDeg: 17.1 |
| handling-auto | liftoff | 25 | seconds: 1.5; distanceM: 20.9; topKmh: 57.9; moved: true; modes: driving; yawRateDegS: 35.9; meanKmh: 43.8; radiusM: 19.4; maxRollDeg: 12.9 |
| handling-taxi | accel | 110 | seconds: 12; distanceM: 180.5; topKmh: 87.4; moved: true; modes: driving; zeroTo40s: 3.59; zeroTo60s: 5.98; zeroTo100s: null |
| handling-taxi | brake | 60 | seconds: 3.4; distanceM: 21; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 20.2; stopSeconds: 2.4 |
| handling-taxi | turn40 | 46 | seconds: 4.9; distanceM: 54.2; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 31.7; meanKmh: 39.6; radiusM: 19.9; maxRollDeg: 6.5 |
| handling-taxi | slalom | 117 | seconds: 7; distanceM: 88.1; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 9.7; headingSwingDeg: 50.7; endKmh: 45 |
| handling-taxi | handbrake | 25 | seconds: 1.5; distanceM: 18.6; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 133; meanKmh: 23; radiusM: 2.8; maxRollDeg: 6.5 |
| handling-taxi | liftoff-power | 21 | seconds: 1.2; distanceM: 21.6; topKmh: 65.7; moved: true; modes: driving; yawRateDegS: 28.4; meanKmh: 65.2; radiusM: 36.5; maxRollDeg: 8.1 |
| handling-taxi | liftoff | 27 | seconds: 1.5; distanceM: 23.7; topKmh: 65.1; moved: true; modes: driving; yawRateDegS: 33.4; meanKmh: 51.3; radiusM: 24.4; maxRollDeg: 7.2 |
| handling-bus | accel | 328 | seconds: 35.9; distanceM: 526; topKmh: 70.8; moved: true; modes: driving; zeroTo40s: 8.41; zeroTo60s: 16.96; zeroTo100s: null |
| handling-bus | brake | 59 | seconds: 3.5; distanceM: 26.4; topKmh: 55; moved: true; modes: driving; fromKmh: 55; stopDistanceM: 26.4; stopSeconds: 3.48 |
| handling-bus | turn40 | 46 | seconds: 4.9; distanceM: 53.8; topKmh: 40; moved: true; modes: driving; yawRateDegS: 16.3; meanKmh: 39; radiusM: 38.1; maxRollDeg: 4.2 |
| handling-bus | slalom | 117 | seconds: 7; distanceM: 86.5; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.7; headingSwingDeg: 27.9; endKmh: 45 |
| handling-bus | handbrake | 24 | seconds: 1.5; distanceM: 20.8; topKmh: 60; moved: true; modes: driving; yawRateDegS: 26.8; meanKmh: 46.4; radiusM: 27.6; maxRollDeg: 8.6 |
| handling-bus | liftoff-power | 20 | seconds: 1.2; distanceM: 21.1; topKmh: 65; moved: true; modes: driving; yawRateDegS: 17.1; meanKmh: 62.3; radiusM: 58.1; maxRollDeg: 7.1 |
| handling-bus | liftoff | 25 | seconds: 1.5; distanceM: 22.1; topKmh: 61.3; moved: true; modes: driving; yawRateDegS: 17.1; meanKmh: 49.6; radiusM: 46.2; maxRollDeg: 5.7 |
| handling-scooter | accel | 110 | seconds: 12; distanceM: 173.3; topKmh: 76.5; moved: true; modes: driving; zeroTo40s: 3.23; zeroTo60s: 6.1; zeroTo100s: null |
| handling-scooter | brake | 60 | seconds: 3.5; distanceM: 17.7; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 16.5; stopSeconds: 2.04 |
| handling-scooter | turn40 | 47 | seconds: 5; distanceM: 55.3; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35.8; meanKmh: 40; radiusM: 17.8; maxRollDeg: 35.9 |
| handling-scooter | slalom | 121 | seconds: 7; distanceM: 87.5; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 39.3; headingSwingDeg: 45.3; endKmh: 45.1 |
| handling-scooter | handbrake | 26 | seconds: 1.5; distanceM: 17.2; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 80.7; meanKmh: 9.5; radiusM: 1.9; maxRollDeg: 30.5 |
| handling-scooter | liftoff-power | 20 | seconds: 1.2; distanceM: 21.8; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 21.3; meanKmh: 65.3; radiusM: 48.7; maxRollDeg: 39.5 |
| handling-scooter | liftoff | 24 | seconds: 1.4; distanceM: 23; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 30.4; meanKmh: 52.2; radiusM: 27.3; maxRollDeg: 42.3 |
| handling-bike | accel | 108 | seconds: 11.9; distanceM: 287.3; topKmh: 129.2; moved: true; modes: driving; zeroTo40s: 1.87; zeroTo60s: 2.91; zeroTo100s: 6.12 |
| handling-bike | brake | 58 | seconds: 3.5; distanceM: 15.3; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 13.2; stopSeconds: 1.62 |
| handling-bike | turn40 | 46 | seconds: 4.9; distanceM: 55; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 39.2; meanKmh: 40; radiusM: 16.3; maxRollDeg: 38.6 |
| handling-bike | slalom | 119 | seconds: 7; distanceM: 87.4; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 42.5; headingSwingDeg: 50.2; endKmh: 44.9 |
| handling-bike | handbrake | 25 | seconds: 1.5; distanceM: 16; topKmh: 59.7; moved: true; modes: driving; yawRateDegS: 79.4; meanKmh: 8.8; radiusM: 1.8; maxRollDeg: 33.2 |
| handling-bike | liftoff-power | 20 | seconds: 1.1; distanceM: 21.8; topKmh: 72.9; moved: true; modes: driving; yawRateDegS: 19.2; meanKmh: 70.4; radiusM: 58.4; maxRollDeg: 41.1 |
| handling-bike | liftoff | 25 | seconds: 1.5; distanceM: 27.3; topKmh: 73.5; moved: true; modes: driving; yawRateDegS: 29.9; meanKmh: 60.7; radiusM: 32.2; maxRollDeg: 46.2 |
| handling-hatch | accel | 106 | seconds: 12; distanceM: 211.6; topKmh: 107; moved: true; modes: driving; zeroTo40s: 3.28; zeroTo60s: 5.03; zeroTo100s: 10.49 |
| handling-hatch | brake | 57 | seconds: 3.5; distanceM: 18.2; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 15.3; stopSeconds: 1.78 |
| handling-hatch | turn40 | 45 | seconds: 5; distanceM: 55; topKmh: 40; moved: true; modes: driving; yawRateDegS: 37.5; meanKmh: 39.9; radiusM: 16.9; maxRollDeg: 4.7 |
| handling-hatch | slalom | 110 | seconds: 7; distanceM: 87.1; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.4; headingSwingDeg: 44.3; endKmh: 45 |
| handling-hatch | handbrake | 24 | seconds: 1.5; distanceM: 17.3; topKmh: 60; moved: true; modes: driving; yawRateDegS: 133.7; meanKmh: 25.9; radiusM: 3.1; maxRollDeg: 3.7 |
| handling-hatch | liftoff-power | 19 | seconds: 1.2; distanceM: 22.2; topKmh: 69.7; moved: true; modes: driving; yawRateDegS: 21.5; meanKmh: 68.8; radiusM: 50.8; maxRollDeg: 4.7 |
| handling-hatch | liftoff | 24 | seconds: 1.5; distanceM: 24.9; topKmh: 69.8; moved: true; modes: driving; yawRateDegS: 40.6; meanKmh: 54.1; radiusM: 21.2; maxRollDeg: 4.8 |
| handling-sedan | accel | 106 | seconds: 12; distanceM: 229.3; topKmh: 122.5; moved: true; modes: driving; zeroTo40s: 3.23; zeroTo60s: 4.87; zeroTo100s: 8.75 |
| handling-sedan | brake | 55 | seconds: 3.5; distanceM: 17.8; topKmh: 59.6; moved: true; modes: driving; fromKmh: 59.6; stopDistanceM: 14.2; stopSeconds: 1.7 |
| handling-sedan | turn40 | 45 | seconds: 5; distanceM: 55.1; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 33.8; meanKmh: 39.9; radiusM: 18.8; maxRollDeg: 3.8 |
| handling-sedan | slalom | 109 | seconds: 7; distanceM: 87.1; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 4.8; headingSwingDeg: 42.4; endKmh: 45 |
| handling-sedan | handbrake | 24 | seconds: 1.5; distanceM: 16.8; topKmh: 60; moved: true; modes: driving; yawRateDegS: 134.3; meanKmh: 24.3; radiusM: 2.9; maxRollDeg: 3.2 |
| handling-sedan | liftoff-power | 20 | seconds: 1.2; distanceM: 22.7; topKmh: 70.5; moved: true; modes: driving; yawRateDegS: 22.1; meanKmh: 69.7; radiusM: 50.2; maxRollDeg: 4.4 |
| handling-sedan | liftoff | 25 | seconds: 1.5; distanceM: 25.6; topKmh: 70.7; moved: true; modes: driving; yawRateDegS: 24.3; meanKmh: 58.1; radiusM: 38.1; maxRollDeg: 4.6 |
| handling-suv | accel | 105 | seconds: 12; distanceM: 227.5; topKmh: 111.2; moved: true; modes: driving; zeroTo40s: 2.82; zeroTo60s: 4.41; zeroTo100s: 9.62 |
| handling-suv | brake | 57 | seconds: 3.5; distanceM: 19; topKmh: 59.4; moved: true; modes: driving; fromKmh: 59.4; stopDistanceM: 17.2; stopSeconds: 2.09 |
| handling-suv | turn40 | 45 | seconds: 4.9; distanceM: 54.3; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 28.2; meanKmh: 40; radiusM: 22.6; maxRollDeg: 4.9 |
| handling-suv | slalom | 113 | seconds: 7; distanceM: 87.6; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 7.3; headingSwingDeg: 39.6; endKmh: 44.8 |
| handling-suv | handbrake | 25 | seconds: 1.4; distanceM: 16.8; topKmh: 60; moved: true; modes: driving; yawRateDegS: 97.9; meanKmh: 13.1; radiusM: 2.1; maxRollDeg: 4.8 |
| handling-suv | liftoff-power | 21 | seconds: 1.2; distanceM: 22; topKmh: 71.1; moved: true; modes: driving; yawRateDegS: 18.8; meanKmh: 69.6; radiusM: 59.1; maxRollDeg: 6.5 |
| handling-suv | liftoff | 27 | seconds: 1.5; distanceM: 26.4; topKmh: 71.4; moved: true; modes: driving; yawRateDegS: 23; meanKmh: 58.5; radiusM: 40.5; maxRollDeg: 6.6 |
| handling-sports | accel | 106 | seconds: 11.9; distanceM: 402.2; topKmh: 196.7; moved: true; modes: driving; zeroTo40s: 1.67; zeroTo60s: 2.45; zeroTo100s: 4.21 |
| handling-sports | brake | 56 | seconds: 3.5; distanceM: 19; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 11.9; stopSeconds: 1.4 |
| handling-sports | turn40 | 44 | seconds: 4.9; distanceM: 54.6; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 44.2; meanKmh: 39.9; radiusM: 14.4; maxRollDeg: 2.1 |
| handling-sports | slalom | 114 | seconds: 7; distanceM: 90.4; topKmh: 45.7; moved: true; modes: driving; maxRollDeg: 2.8; headingSwingDeg: 69.2; endKmh: 44.8 |
| handling-sports | handbrake | 25 | seconds: 1.5; distanceM: 15.6; topKmh: 60; moved: true; modes: driving; yawRateDegS: 115.1; meanKmh: 22.1; radiusM: 3; maxRollDeg: 1.8 |
| handling-sports | liftoff-power | 20 | seconds: 1.1; distanceM: 23.4; topKmh: 77.9; moved: true; modes: driving; yawRateDegS: 43.7; meanKmh: 76.4; radiusM: 27.8; maxRollDeg: 2.1 |
| handling-sports | liftoff | 25 | seconds: 1.5; distanceM: 28; topKmh: 77.5; moved: true; modes: driving; yawRateDegS: 16.1; meanKmh: 52.5; radiusM: 51.8; maxRollDeg: 2.4 |
| handling-police | accel | 111 | seconds: 12; distanceM: 270.9; topKmh: 131.3; moved: true; modes: driving; zeroTo40s: 2.33; zeroTo60s: 3.47; zeroTo100s: 7 |
| handling-police | brake | 62 | seconds: 3.4; distanceM: 18.6; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 15.6; stopSeconds: 1.86 |
| handling-police | turn40 | 46 | seconds: 4.9; distanceM: 54.3; topKmh: 40.4; moved: true; modes: driving; yawRateDegS: 32.7; meanKmh: 40; radiusM: 19.5; maxRollDeg: 4.1 |
| handling-police | slalom | 120 | seconds: 6.9; distanceM: 87; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.6; headingSwingDeg: 43.8; endKmh: 44.9 |
| handling-police | handbrake | 26 | seconds: 1.5; distanceM: 15.9; topKmh: 59.7; moved: true; modes: driving; yawRateDegS: 95.4; meanKmh: 16.3; radiusM: 2.7; maxRollDeg: 3.8 |
| handling-police | liftoff-power | 21 | seconds: 1.2; distanceM: 23.1; topKmh: 75.2; moved: true; modes: driving; yawRateDegS: 17.3; meanKmh: 72.4; radiusM: 66.7; maxRollDeg: 5 |
| handling-police | liftoff | 26 | seconds: 1.5; distanceM: 28.3; topKmh: 75.8; moved: true; modes: driving; yawRateDegS: 25.8; meanKmh: 62.8; radiusM: 38.8; maxRollDeg: 5.5 |
| handling-van | accel | 184 | seconds: 19.9; distanceM: 382.7; topKmh: 103.1; moved: true; modes: driving; zeroTo40s: 3.96; zeroTo60s: 6.38; zeroTo100s: 17.98 |
| handling-van | brake | 61 | seconds: 3.5; distanceM: 21.3; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 20.7; stopSeconds: 2.46 |
| handling-van | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 26.8; meanKmh: 40; radiusM: 23.8; maxRollDeg: 5.4 |
| handling-van | slalom | 121 | seconds: 7; distanceM: 87.5; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 8.8; headingSwingDeg: 41.1; endKmh: 44.9 |
| handling-van | handbrake | 27 | seconds: 1.5; distanceM: 18.9; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 111.8; meanKmh: 17.2; radiusM: 2.5; maxRollDeg: 6.4 |
| handling-van | liftoff-power | 21 | seconds: 1.1; distanceM: 20.8; topKmh: 65.5; moved: true; modes: driving; yawRateDegS: 23.1; meanKmh: 65.2; radiusM: 44.9; maxRollDeg: 7.6 |
| handling-van | liftoff | 26 | seconds: 1.5; distanceM: 23.5; topKmh: 65.6; moved: true; modes: driving; yawRateDegS: 30.2; meanKmh: 52.3; radiusM: 27.5; maxRollDeg: 7.4 |
| handling-sedan2 | accel | 110 | seconds: 12; distanceM: 322.5; topKmh: 157.8; moved: true; modes: driving; zeroTo40s: 1.97; zeroTo60s: 3.04; zeroTo100s: 5.37 |
| handling-sedan2 | brake | 62 | seconds: 3.5; distanceM: 18.4; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 13.9; stopSeconds: 1.67 |
| handling-sedan2 | turn40 | 47 | seconds: 4.9; distanceM: 54.9; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 34.1; meanKmh: 39.9; radiusM: 18.7; maxRollDeg: 3.7 |
| handling-sedan2 | slalom | 121 | seconds: 7; distanceM: 88.2; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 5.1; headingSwingDeg: 50.4; endKmh: 45.1 |
| handling-sedan2 | handbrake | 26 | seconds: 1.5; distanceM: 15.9; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 97; meanKmh: 17.1; radiusM: 2.8; maxRollDeg: 3.2 |
| handling-sedan2 | liftoff-power | 21 | seconds: 1.2; distanceM: 23.7; topKmh: 78.9; moved: true; modes: driving; yawRateDegS: 34.6; meanKmh: 76.6; radiusM: 35.3; maxRollDeg: 3.4 |
| handling-sedan2 | liftoff | 26 | seconds: 1.5; distanceM: 29.5; topKmh: 79.3; moved: true; modes: driving; yawRateDegS: 18.4; meanKmh: 61.2; radiusM: 53; maxRollDeg: 4.2 |
| handling-sedan3 | accel | 110 | seconds: 11.9; distanceM: 190.6; topKmh: 100.7; moved: true; modes: driving; zeroTo40s: 3.81; zeroTo60s: 5.82; zeroTo100s: 11.77 |
| handling-sedan3 | brake | 59 | seconds: 3.4; distanceM: 18.6; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 16.5; stopSeconds: 1.91 |
| handling-sedan3 | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 33.7; meanKmh: 39.8; radiusM: 18.8; maxRollDeg: 5 |
| handling-sedan3 | slalom | 120 | seconds: 7; distanceM: 87.1; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 6.1; headingSwingDeg: 42.5; endKmh: 45 |
| handling-sedan3 | handbrake | 27 | seconds: 1.5; distanceM: 17.3; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 134.5; meanKmh: 23.7; radiusM: 2.8; maxRollDeg: 3.4 |
| handling-sedan3 | liftoff-power | 22 | seconds: 1.2; distanceM: 22; topKmh: 68.1; moved: true; modes: driving; yawRateDegS: 20.6; meanKmh: 67.7; radiusM: 52.3; maxRollDeg: 5.5 |
| handling-sedan3 | liftoff | 27 | seconds: 1.5; distanceM: 24.6; topKmh: 68; moved: true; modes: driving; yawRateDegS: 21.8; meanKmh: 55.3; radiusM: 40.4; maxRollDeg: 5.7 |
| handling-sports2 | accel | 109 | seconds: 12; distanceM: 334.1; topKmh: 173.7; moved: true; modes: driving; zeroTo40s: 2.14; zeroTo60s: 3.17; zeroTo100s: 5.38 |
| handling-sports2 | brake | 58 | seconds: 3.5; distanceM: 17.8; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 13; stopSeconds: 1.52 |
| handling-sports2 | turn40 | 46 | seconds: 5; distanceM: 55.4; topKmh: 40.4; moved: true; modes: driving; yawRateDegS: 36.1; meanKmh: 40; radiusM: 17.7; maxRollDeg: 2.3 |
| handling-sports2 | slalom | 118 | seconds: 6.9; distanceM: 88.5; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 3; headingSwingDeg: 60.2; endKmh: 44.9 |
| handling-sports2 | handbrake | 26 | seconds: 1.5; distanceM: 17.1; topKmh: 60; moved: true; modes: driving; yawRateDegS: 119.4; meanKmh: 24.2; radiusM: 3.2; maxRollDeg: 2.2 |
| handling-sports2 | liftoff-power | 20 | seconds: 1.2; distanceM: 23.7; topKmh: 80.7; moved: true; modes: driving; yawRateDegS: 25.3; meanKmh: 77.2; radiusM: 48.5; maxRollDeg: 2.5 |
| handling-sports2 | liftoff | 26 | seconds: 1.5; distanceM: 30.4; topKmh: 81.5; moved: true; modes: driving; yawRateDegS: 28; meanKmh: 70; radiusM: 39.8; maxRollDeg: 3 |
| handling-sports3 | accel | 110 | seconds: 11.9; distanceM: 343.5; topKmh: 164.5; moved: true; modes: driving; zeroTo40s: 1.82; zeroTo60s: 2.75; zeroTo100s: 4.85 |
| handling-sports3 | brake | 61 | seconds: 3.5; distanceM: 18.2; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 13.2; stopSeconds: 1.57 |
| handling-sports3 | turn40 | 47 | seconds: 5; distanceM: 58.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35.1; meanKmh: 39.9; radiusM: 18.1; maxRollDeg: 2.8 |
| handling-sports3 | slalom | 122 | seconds: 7; distanceM: 87.1; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 4.2; headingSwingDeg: 53.7; endKmh: 44.9 |
| handling-sports3 | handbrake | 26 | seconds: 1.5; distanceM: 16.7; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 126.3; meanKmh: 26.5; radiusM: 3.3; maxRollDeg: 2.8 |
| handling-sports3 | liftoff-power | 21 | seconds: 1.2; distanceM: 23.3; topKmh: 76.3; moved: true; modes: driving; yawRateDegS: 28.4; meanKmh: 73.9; radiusM: 41.5; maxRollDeg: 3.4 |
| handling-sports3 | liftoff | 27 | seconds: 1.5; distanceM: 27.8; topKmh: 77; moved: true; modes: driving; yawRateDegS: 42.6; meanKmh: 54.7; radiusM: 20.5; maxRollDeg: 3.4 |
| on-foot | run | 41 | seconds: 2.5; distanceM: 6.3; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.52 |
| on-foot | sprint | 45 | seconds: 3; distanceM: 19; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 6.33 |
| hill8-enter | in | 24 | seconds: 0; distanceM: 0; topKmh: 0; moved: false; modes: driving; zeroTo40s: null; zeroTo60s: null; zeroTo100s: null |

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

*bat-hold* · 226 draw calls · 712760 triangles · clock 12.00 · clear

![bat-back](arms-melee/bat-back.png)

*bat-back* · 153 draw calls · 628649 triangles · clock 12.00 · clear

![bat-use](arms-melee/bat-use.png)

*bat-use* · 173 draw calls · 689790 triangles · clock 12.00 · clear

![lathi-hold](arms-melee/lathi-hold.png)

*lathi-hold* · 154 draw calls · 653994 triangles · clock 12.00 · clear

![lathi-back](arms-melee/lathi-back.png)

*lathi-back* · 154 draw calls · 653984 triangles · clock 12.00 · clear

![lathi-use](arms-melee/lathi-use.png)

*lathi-use* · 172 draw calls · 689562 triangles · clock 12.00 · clear

![knife-hold](arms-melee/knife-hold.png)

*knife-hold* · 154 draw calls · 654840 triangles · clock 12.00 · clear

![knife-back](arms-melee/knife-back.png)

*knife-back* · 154 draw calls · 654872 triangles · clock 12.00 · clear

![knife-use](arms-melee/knife-use.png)

*knife-use* · 172 draw calls · 690434 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: bat equipped, used by key, and it hurt
- ok: lathi equipped, used by key, and it hurt
- ok: knife equipped, used by key, and it hurt

### arms-guns-a

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![pistol-hold](arms-guns-a/pistol-hold.png)

*pistol-hold* · 224 draw calls · 700640 triangles · clock 12.00 · clear

![pistol-use](arms-guns-a/pistol-use.png)

*pistol-use* · 171 draw calls · 677732 triangles · clock 12.00 · clear

![katta-hold](arms-guns-a/katta-hold.png)

*katta-hold* · 152 draw calls · 641538 triangles · clock 12.00 · clear

![katta-use](arms-guns-a/katta-use.png)

*katta-use* · 171 draw calls · 677418 triangles · clock 12.00 · clear

![revolver-hold](arms-guns-a/revolver-hold.png)

*revolver-hold* · 152 draw calls · 641562 triangles · clock 12.00 · clear

![revolver-use](arms-guns-a/revolver-use.png)

*revolver-use* · 171 draw calls · 677442 triangles · clock 12.00 · clear

![shotgun-hold](arms-guns-a/shotgun-hold.png)

*shotgun-hold* · 153 draw calls · 642804 triangles · clock 12.00 · clear

![shotgun-use](arms-guns-a/shotgun-use.png)

*shotgun-use* · 171 draw calls · 678948 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: pistol equipped, used by key, and it hurt
- ok: katta equipped, used by key, and it hurt
- ok: revolver equipped, used by key, and it hurt
- ok: shotgun equipped, used by key, and it hurt

### arms-guns-b

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![smg-hold](arms-guns-b/smg-hold.png)

*smg-hold* · 224 draw calls · 700700 triangles · clock 12.00 · clear

![smg-use](arms-guns-b/smg-use.png)

*smg-use* · 171 draw calls · 677792 triangles · clock 12.00 · clear

![rifle-hold](arms-guns-b/rifle-hold.png)

*rifle-hold* · 152 draw calls · 641914 triangles · clock 12.00 · clear

![rifle-use](arms-guns-b/rifle-use.png)

*rifle-use* · 171 draw calls · 677794 triangles · clock 12.00 · clear

![sniper-hold](arms-guns-b/sniper-hold.png)

*sniper-hold* · 152 draw calls · 641922 triangles · clock 12.00 · clear

![sniper-use](arms-guns-b/sniper-use.png)

*sniper-use* · 171 draw calls · 677802 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: smg equipped, used by key, and it hurt
- ok: rifle equipped, used by key, and it hurt
- ok: sniper equipped, used by key, and it hurt

### arms-petrol

Thrown with the key; burns for a while, hurts and scares.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![petrol-wind](arms-petrol/petrol-wind.png)

*petrol-wind* · 169 draw calls · 651367 triangles · clock 12.00 · clear

![petrol-throw](arms-petrol/petrol-throw.png)

*petrol-throw* · 151 draw calls · 615861 triangles · clock 12.00 · clear

![petrol-fire](arms-petrol/petrol-fire.png)

*petrol-fire* · 173 draw calls · 703081 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 86.56, wanted 2, on Dadabhai Naoroji Road.

- ok: a burning patch hurts one and scares another
- ok: it burns out

### arms-scope

Aiming the .303 looks down its scope.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![scope](arms-scope/scope.png)

*scope* · 143 draw calls · 562188 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: the lens narrows
- ok: and opens again

### arms-hidden

Every hidden thing can be stood on; one is taken with E and stays found after a save and load.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![hidden-bat](arms-hidden/hidden-bat.png)

*hidden-bat* · 213 draw calls · 668076 triangles · clock 12.00 · clear

Player at end: mode foot, (-227.84, -234.91), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: about a dozen places, all reachable ground
- ok: it is offered, not forced on you
- ok: taken with a key; still found and still owned after loading

### arms-drops

A man with a katta dies: gun and money lie there and both are collected on foot.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![death-mid](arms-drops/death-mid.png)

*death-mid* · 228 draw calls · 699229 triangles · clock 12.00 · clear

![drops](arms-drops/drops.png)

*drops* · 234 draw calls · 761049 triangles · clock 12.00 · clear

Player at end: mode foot, (115.31, -264.85), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: the gun and a fold of notes are on the ground, nothing arrived by itself
- ok: walked over the notes, took the gun with E

### arms-wounds

Head, leg and arm.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![leg-hit](arms-wounds/leg-hit.png)

*leg-hit* · 241 draw calls · 758283 triangles · clock 12.00 · clear

![limping](arms-wounds/limping.png)

*limping* · 178 draw calls · 667884 triangles · clock 12.00 · clear

![head-shot](arms-wounds/head-shot.png)

*head-shot* · 175 draw calls · 679331 triangles · clock 12.00 · clear

![thrown-back](arms-wounds/thrown-back.png)

*thrown-back* · 160 draw calls · 693969 triangles · clock 12.00 · clear

![dying](arms-wounds/dying.png)

*dying* · 242 draw calls · 806790 triangles · clock 12.00 · clear

![still](arms-wounds/still.png)

*still* · 193 draw calls · 820119 triangles · clock 12.00 · clear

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

*witness* · 238 draw calls · 737434 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the call goes through and there is heat

### arms-food

Vada pav: paid for, eaten over two seconds, healed after; no cash no food.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![eating](arms-food/eating.png)

*eating* · 94 draw calls · 260509 triangles · clock 12.00 · clear

Player at end: mode foot, (-491.75, -230.1), 0 km/h, health 40, wanted 0, on Marine Drive.

- ok: standing there does nothing; the key pays and starts the meal
- ok: about two seconds, then +25 over the next few
- ok: broken off early gives less; without the money nothing

### arms-den

Men in a back lane mind their own business until touched; the collector carries the takings.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=1&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![den](arms-den/den.png)

*den* · 203 draw calls · 663863 triangles · clock 12.00 · clear

Player at end: mode foot, (366.3, -223.74), 0 km/h, health 86.81998443976045, wanted 1, on R. Kamani Marg.

- ok: armed, quiet, and one with the money
- ok: touch one and they all come

### arms-police

Officers never fire from a seat; the car stops, they get out, and then they do.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.4&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![police-out](arms-police/police-out.png)

*police-out* · 223 draw calls · 583412 triangles · clock 12.00 · clear

Player at end: mode driving, (-182.08, -55.93), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: shots only from officers on their feet
- ok: the gun itself refuses a seated officer

### retry-checkpoints

Every checkpoint of every story mission can be picked up again: right stage, a vehicle under the player, still running two seconds later.

URL: `/?manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode driving, (158.77, -598.88), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all 27 checkpoints restart at their stage, at the wheel, and keep running

### retry-from-blown

Blown in the third delivery: E starts again from there, with full health, not from the brief.

URL: `/?manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode driving, (25.15, 96.48), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: the prompt says so, the stage is the same, health is back

### retry-race

A race left behind can be tried again with E for another entry fee.

URL: `/?manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode driving, (-515.65, 247.47), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E puts the player back on the line, fee paid once

### witness-pardon

A passer-by who phones about an accident on a driving job does not bring the police; the same call after a deliberate shooting does.

URL: `/?manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode driving, (119.57, -276.17), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: pardoned on the job, heard off it

### new-markers

Metro doors and stations are on the map, hidden finds are not until a rumour, dropped cash and weapons glint and prompt.

URL: `/?manual=1&traffic=0&peds=0&time=13&pos=flora&weather=clear&mute=1&nosave=1`

![glint](new-markers/glint.png)

*glint* · 173 draw calls · 676515 triangles · clock 13.05 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: metro on the map, one rumoured find, a prompt over the weapon

### beam-day

The objective's light column by day from 250 m.

URL: `/?manual=1&traffic=0&peds=0&time=13&pos=marine-drive&weather=clear&mute=1&nosave=1`

![beam](beam-day/beam.png)

*beam* · 131 draw calls · 356050 triangles · clock 13.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### sand-sedan

sedan: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sedan&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-sedan/on-sand.png)

*on-sand* · 125 draw calls · 378763 triangles · clock 16.57 · clear

Player at end: mode driving, (-630.01, -871.78), -20.2 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-scooter

scooter: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=scooter&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-scooter/on-sand.png)

*on-sand* · 107 draw calls · 318301 triangles · clock 16.57 · clear

Player at end: mode driving, (-630.14, -871.72), -5.4 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-bus

bus: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=bus&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-bus/on-sand.png)

*on-sand* · 106 draw calls · 338563 triangles · clock 16.60 · clear

Player at end: mode driving, (-629.92, -871.64), -10.1 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-super1

super1: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super1&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-super1/on-sand.png)

*on-sand* · 126 draw calls · 377749 triangles · clock 16.54 · clear

Player at end: mode driving, (-630.03, -871.84), -25.9 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### shallows

Into the wet sand and out again: the shallows slow a car, they do not kill it.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sedan&pos=chowpatty&manual=1&mute=1&nosave=1`

Player at end: mode driving, (-672.44, -806.6), -4.3 km/h, health 100, wanted 0, on sand.

- ok: standing in the shallows, not flooded
- ok: backs out on to dry sand

### wedged

A bus wedged between a tree and a building, throttle held: freed in under 6 s.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=bus&pos=oval&manual=1&mute=1&nosave=1`

Player at end: mode driving, (-166.3, 111.76), 13.7 km/h, health 100, wanted 0, on grass.

- ok: it really is wedged
- ok: freed and driving off
- ok: by the rescue

### reset-key

U held: an overturned car goes back on a lane; refused when moving fast or at three stars.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sedan&pos=oval&manual=1&mute=1&nosave=1`

Player at end: mode driving, (-117.06, 97.07), 45.4 km/h, health 100, wanted 0, on Karmaveer Bhaurao Patil Marg.

- ok: on its side
- ok: refused at three stars
- ok: upright on a lane, facing along it
- ok: refused on the move

### drive-sports4

sports4: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sports4&pos=marine-drive&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-sports4/driving.png)

*driving* · 268 draw calls · 699905 triangles · clock 16.67 · clear

Player at end: mode driving, (-505.08, 210.98), 65.6 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 6.5 s
- ok: stops from 100 in under 45 m
- ok: without touching anything
- ok: turns, and does not spin

### drive-sports5

sports5: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sports5&pos=marine-drive&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-sports5/driving.png)

*driving* · 195 draw calls · 613626 triangles · clock 16.67 · clear

Player at end: mode driving, (-505.81, 212.1), 62.6 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 7 s
- ok: stops from 100 in under 46 m
- ok: without touching anything
- ok: turns, and does not spin

### drive-sports6

sports6: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sports6&pos=marine-drive&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-sports6/driving.png)

*driving* · 265 draw calls · 695205 triangles · clock 16.69 · clear

Player at end: mode driving, (-507.64, 216.14), 54.2 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 7 s
- ok: stops from 100 in under 52 m
- ok: without touching anything
- ok: turns, and does not spin

### drive-super1

super1: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super1&pos=marine-drive&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-super1/driving.png)

*driving* · 266 draw calls · 725553 triangles · clock 16.64 · clear

Player at end: mode driving, (-501.16, 194.86), 105 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 4 s
- ok: stops from 100 in under 38 m
- ok: without touching anything
- ok: turns, and does not spin

### drive-super2

super2: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super2&pos=marine-drive&time=21&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-super2/driving.png)

*driving* · 200 draw calls · 617930 triangles · clock 21.16 · clear

Player at end: mode driving, (-502.86, 206.75), 76 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 4.5 s
- ok: stops from 100 in under 40 m
- ok: without touching anything
- ok: turns, and does not spin

### drive-super3

super3: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super3&pos=marine-drive&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-super3/driving.png)

*driving* · 266 draw calls · 724195 triangles · clock 16.64 · clear

Player at end: mode driving, (-500.18, 190.68), 113.5 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 4 s
- ok: stops from 100 in under 38 m
- ok: without touching anything
- ok: turns, and does not spin

### night-mix

Sixty seconds of Marine Drive at night: plenty of fast cars, no crowd of autos.

URL: `/?seed=1947&traffic=1&peds=0.3&hud=0&pos=marine-drive&time=21&weather=clear&manual=1&mute=1&nosave=1`

![street](night-mix/street.png)

*street* · 180 draw calls · 681984 triangles · clock 22.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: a fair sample
- ok: more than one in ten is a sports or super car
- ok: autos at most one in eight
- ok: taxis still common

### fixed-supercars

One always stands by the Taj, one at the NCPA end of Marine Drive.

URL: `/?seed=1947&traffic=1&peds=0&hud=0&pos=taj&time=16.5&manual=1&mute=1&nosave=1`

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: parked near the Taj

### new-sports

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![front](new-sports/front.png)

*front* · 178 draw calls · 483384 triangles · clock 16.51 · clear

![rear](new-sports/rear.png)

*rear* · 281 draw calls · 733217 triangles · clock 16.51 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### new-supers

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![front](new-supers/front.png)

*front* · 178 draw calls · 482092 triangles · clock 16.51 · clear

![rear](new-supers/rear.png)

*rear* · 281 draw calls · 731987 triangles · clock 16.51 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### new-supers-night

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=21&weather=clear&manual=1&mute=1&nosave=1`

![front](new-supers-night/front.png)

*front* · 175 draw calls · 476590 triangles · clock 21.01 · clear

![rear](new-supers-night/rear.png)

*rear* · 276 draw calls · 755419 triangles · clock 21.01 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### city8-ballard-day

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=10&weather=clear&mute=1&nosave=1`

![ballard](city8-ballard-day/ballard.png)

*ballard* · 194 draw calls · 843261 triangles · clock 10.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: budgets hold

### city8-kala-day

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=15&weather=clear&mute=1&nosave=1`

![kala](city8-kala-day/kala.png)

*kala* · 230 draw calls · 949335 triangles · clock 15.00 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: budgets hold

### city8-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=10&weather=clear&mute=1&nosave=1`

![causeway](city8-causeway-day/causeway.png)

*causeway* · 182 draw calls · 901805 triangles · clock 10.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: budgets hold

### city8-horniman-top

URL: `/?seed=1947&freeze=1&hud=0&weather=clear&pos=horniman&time=14&cam=205,95,95,0,-48,60&mute=1&nosave=1`

![top](city8-horniman-top/top.png)

*top* · 191 draw calls · 1248164 triangles · clock 14.00 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: budgets hold

### city8-trees

URL: `/?seed=1947&freeze=1&hud=0&weather=clear&pos=oval&time=10&mute=1&nosave=1`

![trees](city8-trees/trees.png)

*trees* · 164 draw calls · 646064 triangles · clock 10.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: budgets hold

### city8-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&weather=clear&pos=chowpatty&time=16&mute=1&nosave=1`

![chowpatty](city8-chowpatty/chowpatty.png)

*chowpatty* · 167 draw calls · 653371 triangles · clock 16.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### city8-train

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=9&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![rail](city8-train/rail.png)

*rail* · 228 draw calls · 956545 triangles · clock 9.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: budgets hold

### garage-day

The eleven round 1 types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 213 draw calls · 601316 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 285 draw calls · 742781 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-new

Round 2 bodies: two saloons, a grand tourer and a roadster, by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=10.5&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-new/front.png)

*front* · 173 draw calls · 491703 triangles · clock 10.50 · clear

![rear](garage-new/rear.png)

*rear* · 266 draw calls · 743135 triangles · clock 10.50 · clear

![side](garage-new/side.png)

*side* · 165 draw calls · 511816 triangles · clock 10.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: repair() and respray() restore the car
- ok: every type has a traffic weight

### closeups-cars

Each saloon, hatch, SUV and the police jeep from front, side and rear by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-cars/taxi-front.png)

*taxi-front* · 140 draw calls · 295428 triangles · clock 15.50 · clear

![taxi-side](closeups-cars/taxi-side.png)

*taxi-side* · 106 draw calls · 289655 triangles · clock 15.50 · clear

![taxi-rear](closeups-cars/taxi-rear.png)

*taxi-rear* · 172 draw calls · 515599 triangles · clock 15.50 · clear

![hatch-front](closeups-cars/hatch-front.png)

*hatch-front* · 150 draw calls · 290372 triangles · clock 15.50 · clear

![hatch-side](closeups-cars/hatch-side.png)

*hatch-side* · 94 draw calls · 247603 triangles · clock 15.50 · clear

![hatch-rear](closeups-cars/hatch-rear.png)

*hatch-rear* · 228 draw calls · 603199 triangles · clock 15.50 · clear

![sedan-front](closeups-cars/sedan-front.png)

*sedan-front* · 129 draw calls · 261398 triangles · clock 15.50 · clear

![sedan-side](closeups-cars/sedan-side.png)

*sedan-side* · 106 draw calls · 281925 triangles · clock 15.50 · clear

![sedan-rear](closeups-cars/sedan-rear.png)

*sedan-rear* · 173 draw calls · 533725 triangles · clock 15.50 · clear

![sedan2-front](closeups-cars/sedan2-front.png)

*sedan2-front* · 151 draw calls · 305057 triangles · clock 15.50 · clear

![sedan2-side](closeups-cars/sedan2-side.png)

*sedan2-side* · 96 draw calls · 249059 triangles · clock 15.50 · clear

![sedan2-rear](closeups-cars/sedan2-rear.png)

*sedan2-rear* · 229 draw calls · 609473 triangles · clock 15.50 · clear

![sedan3-front](closeups-cars/sedan3-front.png)

*sedan3-front* · 130 draw calls · 277215 triangles · clock 15.50 · clear

![sedan3-side](closeups-cars/sedan3-side.png)

*sedan3-side* · 105 draw calls · 280443 triangles · clock 15.50 · clear

![sedan3-rear](closeups-cars/sedan3-rear.png)

*sedan3-rear* · 174 draw calls · 540907 triangles · clock 15.50 · clear

![suv-front](closeups-cars/suv-front.png)

*suv-front* · 151 draw calls · 306807 triangles · clock 15.50 · clear

![suv-side](closeups-cars/suv-side.png)

*suv-side* · 96 draw calls · 250673 triangles · clock 15.50 · clear

![suv-rear](closeups-cars/suv-rear.png)

*suv-rear* · 229 draw calls · 610733 triangles · clock 15.50 · clear

![police-front](closeups-cars/police-front.png)

*police-front* · 129 draw calls · 279617 triangles · clock 15.50 · clear

![police-side](closeups-cars/police-side.png)

*police-side* · 108 draw calls · 287587 triangles · clock 15.50 · clear

![police-rear](closeups-cars/police-rear.png)

*police-rear* · 174 draw calls · 542187 triangles · clock 15.50 · clear

![van-front](closeups-cars/van-front.png)

*van-front* · 150 draw calls · 306337 triangles · clock 15.50 · clear

![van-side](closeups-cars/van-side.png)

*van-side* · 95 draw calls · 250111 triangles · clock 15.50 · clear

![van-rear](closeups-cars/van-rear.png)

*van-rear* · 228 draw calls · 611855 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-fast

Sports cars close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![sports-front](closeups-fast/sports-front.png)

*sports-front* · 140 draw calls · 286902 triangles · clock 15.50 · clear

![sports-side](closeups-fast/sports-side.png)

*sports-side* · 106 draw calls · 279709 triangles · clock 15.50 · clear

![sports-rear](closeups-fast/sports-rear.png)

*sports-rear* · 172 draw calls · 506971 triangles · clock 15.50 · clear

![sports2-front](closeups-fast/sports2-front.png)

*sports2-front* · 150 draw calls · 288688 triangles · clock 15.50 · clear

![sports2-side](closeups-fast/sports2-side.png)

*sports2-side* · 96 draw calls · 248721 triangles · clock 15.50 · clear

![sports2-rear](closeups-fast/sports2-rear.png)

*sports2-rear* · 228 draw calls · 600169 triangles · clock 15.50 · clear

![sports3-front](closeups-fast/sports3-front.png)

*sports3-front* · 128 draw calls · 257480 triangles · clock 15.50 · clear

![sports3-side](closeups-fast/sports3-side.png)

*sports3-side* · 104 draw calls · 278057 triangles · clock 15.50 · clear

![sports3-rear](closeups-fast/sports3-rear.png)

*sports3-rear* · 172 draw calls · 529369 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-odd

Auto, bus, scooter and motorbike close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![auto-front](closeups-odd/auto-front.png)

*auto-front* · 140 draw calls · 289051 triangles · clock 15.50 · clear

![auto-side](closeups-odd/auto-side.png)

*auto-side* · 105 draw calls · 281204 triangles · clock 15.50 · clear

![auto-rear](closeups-odd/auto-rear.png)

*auto-rear* · 172 draw calls · 508928 triangles · clock 15.50 · clear

![bus-front](closeups-odd/bus-front.png)

*bus-front* · 154 draw calls · 284970 triangles · clock 15.50 · clear

![bus-side](closeups-odd/bus-side.png)

*bus-side* · 104 draw calls · 263637 triangles · clock 15.50 · clear

![bus-rear](closeups-odd/bus-rear.png)

*bus-rear* · 229 draw calls · 597343 triangles · clock 15.50 · clear

![scooter-front](closeups-odd/scooter-front.png)

*scooter-front* · 130 draw calls · 254542 triangles · clock 15.50 · clear

![scooter-side](closeups-odd/scooter-side.png)

*scooter-side* · 105 draw calls · 272267 triangles · clock 15.50 · clear

![scooter-rear](closeups-odd/scooter-rear.png)

*scooter-rear* · 173 draw calls · 520183 triangles · clock 15.50 · clear

![bike-front](closeups-odd/bike-front.png)

*bike-front* · 151 draw calls · 298510 triangles · clock 15.50 · clear

![bike-side](closeups-odd/bike-side.png)

*bike-side* · 95 draw calls · 238050 triangles · clock 15.50 · clear

![bike-rear](closeups-odd/bike-rear.png)

*bike-rear* · 227 draw calls · 597412 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-night

Four types under street lamps with their lights on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-night/taxi-front.png)

*taxi-front* · 146 draw calls · 298856 triangles · clock 21.50 · clear

![taxi-side](closeups-night/taxi-side.png)

*taxi-side* · 116 draw calls · 293363 triangles · clock 21.50 · clear

![taxi-rear](closeups-night/taxi-rear.png)

*taxi-rear* · 177 draw calls · 521009 triangles · clock 21.50 · clear

![police-front](closeups-night/police-front.png)

*police-front* · 147 draw calls · 285706 triangles · clock 21.50 · clear

![police-side](closeups-night/police-side.png)

*police-side* · 103 draw calls · 259277 triangles · clock 21.50 · clear

![police-rear](closeups-night/police-rear.png)

*police-rear* · 240 draw calls · 627952 triangles · clock 21.50 · clear

![auto-front](closeups-night/auto-front.png)

*auto-front* · 134 draw calls · 256867 triangles · clock 21.50 · clear

![auto-side](closeups-night/auto-side.png)

*auto-side* · 114 draw calls · 275774 triangles · clock 21.50 · clear

![auto-rear](closeups-night/auto-rear.png)

*auto-rear* · 177 draw calls · 529862 triangles · clock 21.50 · clear

![sedan-front](closeups-night/sedan-front.png)

*sedan-front* · 148 draw calls · 301079 triangles · clock 21.50 · clear

![sedan-side](closeups-night/sedan-side.png)

*sedan-side* · 102 draw calls · 253063 triangles · clock 21.50 · clear

![sedan-rear](closeups-night/sedan-rear.png)

*sedan-rear* · 244 draw calls · 639350 triangles · clock 21.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### handling-auto

Handling test for the auto: 0-60, 60-0, turning circle, slalom, full lock at top speed (lifts a wheel, stays up), then a full-lock flick at 60 km/h that does put it over, and righting it.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 26 draw calls · 66789 triangles · clock 16.00 · clear

![lifted](handling-auto/lifted.png)

*lifted* · 27 draw calls · 67077 triangles · clock 16.00 · clear

![over](handling-auto/over.png)

*over* · 28 draw calls · 66999 triangles · clock 16.00 · clear

Player at end: mode driving, (5008.55, -9056.35), 11.6 km/h, health 100, wanted 0, on road.

- ok: slalom at 40 km/h: lifts a wheel, peak roll under 30 degrees
- ok: full lock at top speed lifts a wheel but does not roll it
- ok: thrown from lock to lock at top speed it goes over
- ok: the player rocks it back onto its wheels
- ok: drive systems healthy

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 26 draw calls · 73582 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.42, -9074.56), 50.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 27 draw calls · 79692 triangles · clock 16.00 · clear

Player at end: mode driving, (5010.23, -9079.41), 47.2 km/h, health 100, wanted 0, on road.

- ok: the bus gets to 70 km/h
- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 26 draw calls · 64558 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.64, -9074.83), 48.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 26 draw calls · 63649 triangles · clock 16.00 · clear

Player at end: mode driving, (5040.58, -9091.13), 69.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 25 draw calls · 71748 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.47, -9077.09), 55.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 26 draw calls · 74596 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.3, -9078.4), 56 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 26 draw calls · 75120 triangles · clock 16.00 · clear

Player at end: mode driving, (5018.14, -9061.28), 71.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 28 draw calls · 74206 triangles · clock 16.00 · clear

Player at end: mode driving, (5059.44, -9062.54), 66.4 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 26 draw calls · 75064 triangles · clock 16.00 · clear

Player at end: mode driving, (5030.66, -9090.44), 68.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 27 draw calls · 75650 triangles · clock 16.00 · clear

Player at end: mode driving, (5023.92, -9079.23), 52.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan2

Standard handling test for the sedan2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan2/slalom.png)

*slalom* · 26 draw calls · 73732 triangles · clock 16.00 · clear

Player at end: mode driving, (5043.47, -9087.54), 72.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan3

Standard handling test for the sedan3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan3/slalom.png)

*slalom* · 26 draw calls · 73076 triangles · clock 16.00 · clear

Player at end: mode driving, (5021.39, -9078.05), 53.5 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports2

Standard handling test for the sports2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports2/slalom.png)

*slalom* · 27 draw calls · 73624 triangles · clock 16.00 · clear

Player at end: mode driving, (5044, -9082.74), 70.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports3

Standard handling test for the sports3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports3/slalom.png)

*slalom* · 26 draw calls · 71874 triangles · clock 16.00 · clear

Player at end: mode driving, (5053.74, -9070.66), 67.5 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 142 draw calls · 387084 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 171 draw calls · 488318 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 154 draw calls · 465064 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 172 draw calls · 491364 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 191 draw calls · 483185 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 162 draw calls · 479880 triangles · clock 17.00 · clear

Player at end: mode foot, (-476.31, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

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

*reach* · 173 draw calls · 501964 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 157 draw calls · 479146 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 173 draw calls · 503290 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 155 draw calls · 475090 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 168 draw calls · 481222 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 146 draw calls · 456332 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.51, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 20 draw calls · 52830 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 20 draw calls · 52830 triangles · clock 17.00 · clear

Player at end: mode foot, (5000, -9046.43), 0 km/h, health 100, wanted 0, on road.

- ok: still on foot
- ok: the mouse turns the camera

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 28 draw calls · 73598 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 28 draw calls · 73882 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 27 draw calls · 72052 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 26 draw calls · 72866 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 26 draw calls · 72948 triangles · clock 17.00 · clear

Player at end: mode foot, (5001.27, -9027.64), 0 km/h, health 30.785635740757336, wanted 0, on road.

- ok: the nose is crumpled
- ok: the car is a wreck

### breakable

A breakable street prop gives way instead of stopping the car.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

Player at end: mode driving, (5000, -9001.81), -0.1 km/h, health 100, wanted 0, on road.

- ok: onBreak called once
- ok: the car carries on
- ok: a nudge does not break it

### street-smash

Real street: a car at 60 km/h through a lamp post, a stall and a cart, pictured as they fall.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![lamp-falling](street-smash/lamp-falling.png)

*lamp-falling* · 136 draw calls · 288789 triangles · clock 17.00 · clear

![lamp-down](street-smash/lamp-down.png)

*lamp-down* · 102 draw calls · 207367 triangles · clock 17.00 · clear

![stall-falling](street-smash/stall-falling.png)

*stall-falling* · 121 draw calls · 326003 triangles · clock 17.00 · clear

![stall-down](street-smash/stall-down.png)

*stall-down* · 103 draw calls · 266273 triangles · clock 17.00 · clear

![cart-falling](street-smash/cart-falling.png)

*cart-falling* · 265 draw calls · 869698 triangles · clock 17.00 · clear

![bench-falling](street-smash/bench-falling.png)

*bench-falling* · 98 draw calls · 248447 triangles · clock 17.00 · clear

![bin-falling](street-smash/bin-falling.png)

*bin-falling* · 191 draw calls · 416120 triangles · clock 17.00 · clear

Player at end: mode driving, (-494.77, -185.11), 17.2 km/h, health 100, wanted 0, on Marine Drive.

- ok: each prop is struck, gone from the collision world and seen lying

### hits-to-destroy

Head-on crashes into a wall at 60, 120 km/h and top speed: damage per crash, stages, and how many it takes.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![after-2](hits-to-destroy/after-2.png)

*after-2* · 27 draw calls · 72326 triangles · clock 17.00 · clear

![after-4](hits-to-destroy/after-4.png)

*after-4* · 29 draw calls · 73958 triangles · clock 17.00 · clear

![after-5](hits-to-destroy/after-5.png)

*after-5* · 28 draw calls · 73980 triangles · clock 17.00 · clear

![engine-fire](hits-to-destroy/engine-fire.png)

*engine-fire* · 30 draw calls · 74208 triangles · clock 17.00 · clear

Player at end: mode foot, (4998.81, -8992.4), 0 km/h, health 100, wanted 0, on road.

- ok: the engine burns before it goes up
- ok: a top-speed crash takes a quarter to a third of the health
- ok: five crashes at 120 leave it running, the sixth sets it alight
- ok: it explodes only after several seconds of fire

### street-props

Every small street object gives way at 50 km/h: 5-15 % of the speed, a little damage; a wall still stops the car.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

Player at end: mode driving, (5000, -9002.82), -8.4 km/h, health 89.23443859003746, wanted 0, on road.

- ok: every small prop gives way for 5-15 % of the speed and a little damage
- ok: a tree and a wall stop the car

### chase-cams

Chase camera framing by type, by night and in rain.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=18.6&weather=clear&manual=1&mute=1&nosave=1`

![chase-taxi](chase-cams/chase-taxi.png)

*chase-taxi* · 148 draw calls · 408914 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 222 draw calls · 562411 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 179 draw calls · 515586 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 185 draw calls · 502349 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 179 draw calls · 492878 triangles · clock 22.00 · rain

Player at end: mode driving, (-470.44, -138.27), 46.1 km/h, health 100, wanted 0, on Marine Drive.

### headlights-night

Dipped beams on the road at night: player car, traffic ahead braking and indicating.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![chase](headlights-night/chase.png)

*chase* · 158 draw calls · 416380 triangles · clock 21.50 · clear

![pools](headlights-night/pools.png)

*pools* · 210 draw calls · 527912 triangles · clock 21.50 · clear

![dusk](headlights-night/dusk.png)

*dusk* · 172 draw calls · 479412 triangles · clock 18.60 · clear

![noon](headlights-night/noon.png)

*noon* · 172 draw calls · 479032 triangles · clock 12.50 · clear

Player at end: mode driving, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

### boat-gateway

Boats at the moorings; a launch run out from the Gateway, then the yacht.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=174,522,90&time=9.5&weather=clear&manual=1&mute=1&nosave=1`

![moored](boat-gateway/moored.png)

*moored* · 282 draw calls · 815201 triangles · clock 9.50 · clear

![moored-yacht](boat-gateway/moored-yacht.png)

*moored-yacht* · 218 draw calls · 855284 triangles · clock 9.50 · clear

![launch-hump](boat-gateway/launch-hump.png)

*launch-hump* · 140 draw calls · 534796 triangles · clock 9.50 · clear

![launch-plane](boat-gateway/launch-plane.png)

*launch-plane* · 59 draw calls · 262837 triangles · clock 9.50 · clear

![launch-turn](boat-gateway/launch-turn.png)

*launch-turn* · 72 draw calls · 260674 triangles · clock 9.50 · clear

![wake](boat-gateway/wake.png)

*wake* · 64 draw calls · 217866 triangles · clock 9.50 · clear

![launch-coast](boat-gateway/launch-coast.png)

*launch-coast* · 50 draw calls · 170146 triangles · clock 9.50 · clear

![yacht](boat-gateway/yacht.png)

*yacht* · 38 draw calls · 112871 triangles · clock 9.50 · clear

![yacht-bow](boat-gateway/yacht-bow.png)

*yacht-bow* · 246 draw calls · 664802 triangles · clock 9.50 · clear

Player at end: mode driving, (336.21, 515.85), 22.7 km/h, health 100, wanted 0, on water.

- ok: boats are moored
- ok: the launch gets up to speed
- ok: the bow lifts
- ok: way on after throttle off
- ok: the yacht makes way

- console warn: `BOATS [["boat",227,487,1.61,null],["boat",228,505,1.61,null],["boat",231,561,1.61,null],["boat",211,577,1.61,null],["boat",-725,-831,-2.41,null],["boat",-771,-872,-2.41,null],["yacht",239,496,1.61,4.300743233387549]]`

### fleet-perf

28 vehicles driving around the player: simulation cost and draw calls.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=20&weather=clear&mute=1&nosave=1`

![fleet](fleet-perf/fleet.png)

*fleet* · 73 draw calls · 245239 triangles · clock 20.00 · clear

Player at end: mode foot, (5000, -9000), 0 km/h, health 100, wanted 0, on road.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls
- ok: under 200k vehicle triangles in the main pass (near, wheels and far)

- console warn: `VEHTRIS {"ok":true,"stub":false,"error":null,"ms":1.361,"live":35,"awake":28,"drawCalls":36,"drawn":26,"near":7,"mid":18,"cap":71,"tris":137873,"spawned":35,"collisions":14,"crashes":6,"playerHits":0,"knocked":0,"explosi`

### fleet-28

28 vehicles in view, four abreast over 100 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet28](fleet-28/fleet28.png)

*fleet28* · 72 draw calls · 155328 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: 28 vehicles in view add under 250k triangles and 90 draw calls, shadows included

- console warn: `V28 {"tris":138404,"calls":52,"live":35}`

### fleet-64

64 vehicles in view, four abreast over 150 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet64](fleet-64/fleet64.png)

*fleet64* · 83 draw calls · 222237 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: G.vehicleCap is 64 on top of the moored boats
- ok: 64 vehicles in view add under 210k triangles and 90 draw calls, shadows included (28 cost 208k in round 3)

- console warn: `V64 {"tris":205313,"calls":63,"live":71,"ms":7.597,"programs":38}`
- console warn: `VEL {"updateMs":0.69,"frameMs":0.622}`

### coach-inside

A local's coach from the inside (doorway, window seat, end wall) by day and at night, and its closed side from the platform.

URL: `/?seed=1947&traffic=0.3&peds=0.4&hud=0&freeze=1&manual=1&pos=churchgate&time=12&weather=clear&mute=1&nosave=1`

![doorway](coach-inside/doorway.png)

*doorway* · 265 draw calls · 938398 triangles · clock 12.00 · clear

![seat](coach-inside/seat.png)

*seat* · 301 draw calls · 1117196 triangles · clock 12.00 · clear

![length](coach-inside/length.png)

*length* · 216 draw calls · 1060591 triangles · clock 12.00 · clear

![window](coach-inside/window.png)

*window* · 292 draw calls · 1230064 triangles · clock 12.00 · clear

![length-night](coach-inside/length-night.png)

*length-night* · 300 draw calls · 1191234 triangles · clock 21.50 · clear

![side](coach-inside/side.png)

*side* · 203 draw calls · 857505 triangles · clock 12.00 · clear

Player at end: mode train, (-305.98, -228.6), 0 km/h, health 100, wanted 0, on rail.

- ok: aboard
- ok: inside the budgets

### damage-look

Knocked cars close up: scraped paint, primer and steel at the chips, glass cracked from the point of impact; by day and under street light.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=15&weather=clear&manual=1&mute=1&nosave=1`

![row](damage-look/row.png)

*row* · 202 draw calls · 709086 triangles · clock 15.00 · clear

![taxi-rear](damage-look/taxi-rear.png)

*taxi-rear* · 269 draw calls · 776281 triangles · clock 15.00 · clear

![sedan-front](damage-look/sedan-front.png)

*sedan-front* · 202 draw calls · 709405 triangles · clock 15.00 · clear

![night](damage-look/night.png)

*night* · 213 draw calls · 724629 triangles · clock 20.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### lamp-out

A lamp post knocked down at night goes dark; nothing near the car can lose its collision and stay standing.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![before](lamp-out/before.png)

*before* · 154 draw calls · 402986 triangles · clock 21.50 · clear

![after](lamp-out/after.png)

*after* · 188 draw calls · 445054 triangles · clock 21.50 · clear

Player at end: mode driving, (90, 640), 0 km/h, health 100, wanted 0, on Mandlik Road.

- ok: the post fell and its glow went out

### gait8-player

The player walking, jogging and sprinting; eight moments of one cycle.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=12&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![player-walk-side](gait8-player/player-walk-side.png)

*player-walk-side* · 134 draw calls · 697369 triangles · clock 12.00 · haze

![player-walk-behind](gait8-player/player-walk-behind.png)

*player-walk-behind* · 172 draw calls · 744119 triangles · clock 12.00 · haze

![player-run-side](gait8-player/player-run-side.png)

*player-run-side* · 135 draw calls · 697369 triangles · clock 12.00 · haze

![player-run-behind](gait8-player/player-run-behind.png)

*player-run-behind* · 122 draw calls · 677573 triangles · clock 12.00 · haze

![player-sprint-side](gait8-player/player-sprint-side.png)

*player-sprint-side* · 135 draw calls · 697369 triangles · clock 12.00 · haze

![player-sprint-behind](gait8-player/player-sprint-behind.png)

*player-sprint-behind* · 122 draw calls · 677573 triangles · clock 12.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### gait8-people

Three pedestrians at the same three gaits.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=12&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![stroll-walk-side](gait8-people/stroll-walk-side.png)

*stroll-walk-side* · 134 draw calls · 443033 triangles · clock 12.00 · haze

![stroll-walk-behind](gait8-people/stroll-walk-behind.png)

*stroll-walk-behind* · 172 draw calls · 515191 triangles · clock 12.00 · haze

![stroll-run-side](gait8-people/stroll-run-side.png)

*stroll-run-side* · 135 draw calls · 468441 triangles · clock 12.00 · haze

![stroll-run-behind](gait8-people/stroll-run-behind.png)

*stroll-run-behind* · 122 draw calls · 448645 triangles · clock 12.00 · haze

![stroll-sprint-side](gait8-people/stroll-sprint-side.png)

*stroll-sprint-side* · 135 draw calls · 468441 triangles · clock 12.00 · haze

![stroll-sprint-behind](gait8-people/stroll-sprint-behind.png)

*stroll-sprint-behind* · 122 draw calls · 448645 triangles · clock 12.00 · haze

![office-walk-side](gait8-people/office-walk-side.png)

*office-walk-side* · 135 draw calls · 466457 triangles · clock 12.00 · haze

![office-walk-behind](gait8-people/office-walk-behind.png)

*office-walk-behind* · 123 draw calls · 462893 triangles · clock 12.00 · haze

![office-run-side](gait8-people/office-run-side.png)

*office-run-side* · 136 draw calls · 482689 triangles · clock 12.00 · haze

![office-run-behind](gait8-people/office-run-behind.png)

*office-run-behind* · 123 draw calls · 462893 triangles · clock 12.00 · haze

![office-sprint-side](gait8-people/office-sprint-side.png)

*office-sprint-side* · 136 draw calls · 482689 triangles · clock 12.00 · haze

![office-sprint-behind](gait8-people/office-sprint-behind.png)

*office-sprint-behind* · 123 draw calls · 462893 triangles · clock 12.00 · haze

![sari-walk-side](gait8-people/sari-walk-side.png)

*sari-walk-side* · 136 draw calls · 494625 triangles · clock 12.00 · haze

![sari-walk-behind](gait8-people/sari-walk-behind.png)

*sari-walk-behind* · 123 draw calls · 474829 triangles · clock 12.00 · haze

![sari-run-side](gait8-people/sari-run-side.png)

*sari-run-side* · 136 draw calls · 494625 triangles · clock 12.00 · haze

![sari-run-behind](gait8-people/sari-run-behind.png)

*sari-run-behind* · 123 draw calls · 474827 triangles · clock 12.00 · haze

![sari-sprint-side](gait8-people/sari-sprint-side.png)

*sari-sprint-side* · 136 draw calls · 494617 triangles · clock 12.00 · haze

![sari-sprint-behind](gait8-people/sari-sprint-behind.png)

*sari-sprint-behind* · 123 draw calls · 474807 triangles · clock 12.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### gait8-character

Gaits that must keep their character: heavy, elderly, loaded, hurried, fleeing, limping.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=12&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![heavy-walk-side](gait8-character/heavy-walk-side.png)

*heavy-walk-side* · 134 draw calls · 461337 triangles · clock 12.00 · haze

![elder-walk-side](gait8-character/elder-walk-side.png)

*elder-walk-side* · 172 draw calls · 522135 triangles · clock 12.00 · haze

![loaded-walk-side](gait8-character/loaded-walk-side.png)

*loaded-walk-side* · 135 draw calls · 475385 triangles · clock 12.00 · haze

![hurried-walk-side](gait8-character/hurried-walk-side.png)

*hurried-walk-side* · 122 draw calls · 455333 triangles · clock 12.00 · haze

![stroll-flee-side](gait8-character/stroll-flee-side.png)

*stroll-flee-side* · 135 draw calls · 468441 triangles · clock 12.00 · haze

![stroll-limp-side](gait8-character/stroll-limp-side.png)

*stroll-limp-side* · 122 draw calls · 448645 triangles · clock 12.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### gait8-measure

Numbers from the skeleton for all of them.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=12&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: player walk 1.4 m/s is in the calm human range
- ok: player run 3.05 m/s is in the calm human range
- ok: player sprint 6.95 m/s is in the calm human range
- ok: stroll walk 1.4 m/s is in the calm human range
- ok: stroll run 3 m/s is in the calm human range
- ok: stroll sprint 5.6 m/s is in the calm human range
- ok: office walk 1.4 m/s is in the calm human range
- ok: office run 3 m/s is in the calm human range
- ok: office sprint 5.6 m/s is in the calm human range
- ok: sari walk 1.2 m/s is in the calm human range
- ok: sari run 3 m/s is in the calm human range
- ok: sari sprint 5.6 m/s is in the calm human range
- ok: elder walk 0.9 m/s is in the calm human range
- ok: heavy walk 1.2 m/s is in the calm human range
- ok: loaded walk 1.2 m/s is in the calm human range
- ok: hurried walk 1.7 m/s is in the calm human range

- console warn: `[gait8] player-walk {v:1.4,hipCm:4.63,hipSideCm:3.4,headCm:4.63,headPitch:0.49,headPitchMean:-0.02,headYaw:0.08,lean:1.2,armF:14.31,armB:-24.28,elbow:[14.34,27.94],out:2.73,handOutCm:20.34,kneeMax:59.06,kneeMin:14.42,hip`
- console warn: `[gait8] player-run {v:3.05,hipCm:5.68,hipSideCm:0.13,headCm:5.66,headPitch:0.49,headPitchMean:-0.02,headYaw:0.21,lean:5.41,armF:15.07,armB:-38.77,elbow:[80.29,94.92],out:8.43,handOutCm:19.67,kneeMax:92.24,kneeMin:6.92,hi`
- console warn: `[gait8] player-sprint {v:6.95,hipCm:6.1,hipSideCm:0,headCm:6.08,headPitch:0.48,headPitchMean:-0.03,headYaw:0.51,lean:10.66,armF:28.07,armB:-54.51,elbow:[88.62,102.73],out:8.17,handOutCm:19.32,kneeMax:110.1,kneeMin:14.93,`
- console warn: `[gait8] stroll-walk {v:1.4,hipCm:4.56,hipSideCm:4.07,headCm:4.55,headPitch:0.51,headPitchMean:-0.02,headYaw:0.07,lean:0.47,armF:11.11,armB:-20.57,elbow:[10.11,23.43],out:2.44,handOutCm:19.71,kneeMax:57.99,kneeMin:12.89,h`
- console warn: `[gait8] stroll-run {v:3,hipCm:5.38,hipSideCm:0.26,headCm:5.37,headPitch:0.5,headPitchMean:-0.02,headYaw:0.2,lean:5.13,armF:14.55,armB:-37.55,elbow:[76.94,93.25],out:8.06,handOutCm:19.35,kneeMax:89.93,kneeMin:6.79,hipYaw:`
- console warn: `[gait8] stroll-sprint {v:5.6,hipCm:6.14,hipSideCm:0,headCm:6.12,headPitch:0.49,headPitchMean:-0.02,headYaw:0.51,lean:10.37,armF:27.39,armB:-53.74,elbow:[87.21,103.65],out:7.92,handOutCm:18.93,kneeMax:109.54,kneeMin:17.61`
- console warn: `[gait8] office-walk {v:1.4,hipCm:4.34,hipSideCm:3.09,headCm:4.34,headPitch:0.5,headPitchMean:-0.02,headYaw:0.08,lean:1,armF:13.72,armB:-23.39,elbow:[13.94,27.39],out:2.67,handOutCm:18.53,kneeMax:57.78,kneeMin:14,hipYaw:6`
- console warn: `[gait8] office-run {v:3,hipCm:5.02,hipSideCm:0.2,headCm:5,headPitch:0.5,headPitchMean:-0.02,headYaw:0.2,lean:5.06,armF:14.42,armB:-37.33,elbow:[76.67,93.26],out:8.03,handOutCm:17.87,kneeMax:89.74,kneeMin:6.77,hipYaw:10.1`

### gait8-changes

Real keys: stand, walk off, run, sprint, turn, stop. No joint jumps between frames.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=12&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![off](gait8-changes/off.png)

*off* · 131 draw calls · 447374 triangles · clock 12.01 · haze

![jog](gait8-changes/jog.png)

*jog* · 133 draw calls · 436764 triangles · clock 12.04 · haze

![sprint](gait8-changes/sprint.png)

*sprint* · 136 draw calls · 433720 triangles · clock 12.06 · haze

![turn](gait8-changes/turn.png)

*turn* · 152 draw calls · 537060 triangles · clock 12.07 · haze

![stopping](gait8-changes/stopping.png)

*stopping* · 152 draw calls · 574242 triangles · clock 12.09 · haze

![stopped](gait8-changes/stopped.png)

*stopped* · 151 draw calls · 571212 triangles · clock 12.11 · haze

Player at end: mode foot, (-487.27, -278.8), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no joint turns more than 22 degrees and the hips move under 3 cm in a frame, through every change of pace

- console warn: `[gait8] {"max":18.5,"at":220,"who":"shinL sprint","n":393,"clips":["idle","walk","run","sprint","run","walk","idle"],"drop":0.012224562466144562}`

### gait8-street

A street with its people: near ones in full, the far crowd by the shader, side on and going away.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=17&manual=1&traffic=0&hud=0&mute=1&nosave=1`

![street-0](gait8-street/street-0.png)

*street-0* · 156 draw calls · 586274 triangles · clock 17.08 · haze

![street-1](gait8-street/street-1.png)

*street-1* · 144 draw calls · 565768 triangles · clock 17.09 · haze

![street-2](gait8-street/street-2.png)

*street-2* · 157 draw calls · 606587 triangles · clock 17.09 · haze

![street-3](gait8-street/street-3.png)

*street-3* · 145 draw calls · 587039 triangles · clock 17.09 · haze

![far-0](gait8-street/far-0.png)

*far-0* · 96 draw calls · 368438 triangles · clock 17.09 · haze

![far-1](gait8-street/far-1.png)

*far-1* · 127 draw calls · 421523 triangles · clock 17.09 · haze

![far-2](gait8-street/far-2.png)

*far-2* · 95 draw calls · 369503 triangles · clock 17.10 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the crowd steps 1.3 to 2.2 times a second

- console warn: `[gait8] crowd steps/s 1.66 of 111`

### fresh-start

A new game says where to go, how far, and shows the first keys.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&mute=1&nosave=1`

![start](fresh-start/start.png)

*start* · 203 draw calls · 514257 triangles · clock 20.00 · haze

Player at end: mode foot, (-494, -265.5), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: before a mission nothing guides: no line, route, pointer or key hints, only the giver’s marker and blip
- ok: the moment it starts the line, the marker and the world pointer are up
- ok: the first keys are shown
- ok: a hint clears once done and is in the save
- ok: a hint that is ignored stops after three showings
- ok: and all of it goes when the mission ends

### follow-the-line

Following the drawn route and nothing else reaches the first mission.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&mute=1&nosave=1`

![card](follow-the-line/card.png)

*card* · 158 draw calls · 518905 triangles · clock 20.00 · haze

![first-drive](follow-the-line/first-drive.png)

*first-drive* · 276 draw calls · 756201 triangles · clock 20.00 · haze

Player at end: mode foot, (-298.03, -80.62), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no route or line leads to Firoza; at her marker E starts the mission
- ok: the title card says who wants what, and the first step
- ok: driving keys, a labelled clock and a meter with a unit
- ok: out of the taxi, the line and the marker lead back to it

### lines-m1_delivery

Every step of m1_delivery has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m1_delivery/passed.png)

*passed* · 195 draw calls · 700566 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m2_chase

Every step of m2_chase has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m2_chase/passed.png)

*passed* · 172 draw calls · 607131 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m3_tail

Every step of m3_tail has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m3_tail/passed.png)

*passed* · 180 draw calls · 1192731 triangles · clock 20.00 · haze

Player at end: mode foot, (-437.22, -707.42), 0 km/h, health 100, wanted 0, on plaza.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m4_heist

Every step of m4_heist has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m4_heist/passed.png)

*passed* · 110 draw calls · 270965 triangles · clock 20.00 · haze

Player at end: mode driving, (151.96, 699.1), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m5_finale

Every step of m5_finale has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m5_finale/passed.png)

*passed* · 161 draw calls · 504992 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m6_maproom

Every step of m6_maproom has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m6_maproom/passed.png)

*passed* · 176 draw calls · 609112 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m7_ice

Every step of m7_ice has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m7_ice/passed.png)

*passed* · 192 draw calls · 636174 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.97, -84.61), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-j_dabba

Side job j_dabba: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_dabba/started.png)

*started* · 91 draw calls · 238726 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-j_sights

Side job j_sights: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_sights/started.png)

*started* · 91 draw calls · 238726 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-j_launch

Side job j_launch: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_launch/started.png)

*started* · 92 draw calls · 238732 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-s_yacht

Side job s_yacht: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-s_yacht/started.png)

*started* · 92 draw calls · 238732 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### tail-target

A moving target: its own blip, an arrow when it is behind, meters with units.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=cst&mute=1&nosave=1`

![tail](tail-target/tail.png)

*tail* · 272 draw calls · 752188 triangles · clock 20.00 · haze

![arrow](tail-target/arrow.png)

*arrow* · 245 draw calls · 614505 triangles · clock 20.00 · haze

Player at end: mode driving, (174.6, -558.45), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: moving marker, a route and a distance in metres
- ok: an arrow points to a target out of sight

### fail-retry

A failure says why, what to change, and E starts again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![failed](fail-retry/failed.png)

*failed* · 262 draw calls · 719734 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: reason, advice and the retry key
- ok: the offer is on the ticket, not on the line
- ok: E restarts the mission

### armed-hints

The first gun brings its keys.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![armed](armed-hints/armed.png)

*armed* · 152 draw calls · 627247 triangles · clock 20.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing while idle; aim, fire, reload and cover once on the job

### missions-page

The pause menu lists every job and sets a route.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![missions](missions-page/missions.png)

*missions* · 143 draw calls · 512292 triangles · clock 20.00 · haze

![routed](missions-page/routed.png)

*routed* · 233 draw calls · 709308 triangles · clock 20.00 · haze

![map](missions-page/map.png)

*map* · 233 draw calls · 709308 triangles · clock 20.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: done, open and locked, with the way to unlock
- ok: asked for on the missions page, a route is drawn to it; still no mission line
- ok: the legend fits and names every blip

### beacon-day

The light column from about 260 m.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![beacon](beacon-day/beacon.png)

*beacon* · 248 draw calls · 672920 triangles · clock 13.00 · haze

Player at end: mode foot, (-247.44, 179.4), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: no pointer while idle; on the job it is up

### beacon-night

The light column from about 260 m.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=1&mute=1&nosave=1`

![beacon](beacon-night/beacon.png)

*beacon* · 265 draw calls · 692086 triangles · clock 1.00 · haze

Player at end: mode foot, (-247.44, 179.4), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: no pointer while idle; on the job it is up

### hill8-lanes

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no road narrower than 7 m kerb to kerb
- ok: almost no slot off a street that a car can wedge into
- ok: over fifty parking bays, every one with a way out to the street

### hill8-drive-1

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

Player at end: mode dead, (-284.47, -660), 0 km/h, health 0, wanted 0, on Maharshi Karve Road.

- ok: 50 km/h down every one of these 16 roads, both ways, without touching anything

### hill8-drive-2

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

Player at end: mode dead, (175.2, -441.56), 0 km/h, health 0, wanted 0, on Mahapalika Marg.

- ok: 50 km/h down every one of these 16 roads, both ways, without touching anything

### hill8-drive-3

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

Player at end: mode dead, (377.42, -349.84), 0 km/h, health 0, wanted 0, on Walchand Hirachand Marg.

- ok: 50 km/h down every one of these 16 roads, both ways, without touching anything

### hill8-drive-4

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

Player at end: mode foot, (-1024.54, -980.63), 0 km/h, health 100, wanted 0, on Ridge Road.

- ok: 50 km/h down every one of these 16 roads, both ways, without touching anything

### hill8-climb

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=10&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

Player at end: mode foot, (-557.92, -853.86), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: from Marine Drive up to the loop, round it and back, touching nothing

### hill8-gates

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: at all eight gates a car gets in and reaches the porch; the door and the garden can be walked to

### hill8-enter

URL: `/?seed=1947&freeze=1&hud=0&pos=mansion_1&time=17.5&weather=clear&veh=sedan&traffic=0&peds=0&mute=1&nosave=1`

![inside](hill8-enter/inside.png)

*inside* · 77 draw calls · 296431 triangles · clock 17.50 · clear

Player at end: mode driving, (-1039, -980.82), -1.7 km/h, health 100, wanted 0, on Ridge Road.

- FAILED: driven in through the open gate

- **GATE FAILED**: assert failed: driven in through the open gate

### hill8-garden

URL: `/?seed=1947&freeze=1&hud=0&pos=mansion_6&time=16.5&weather=clear&traffic=0.5&peds=0.5&mute=1&nosave=1`

![garden](hill8-garden/garden.png)

*garden* · 193 draw calls · 679417 triangles · clock 16.50 · clear

Player at end: mode foot, (-1085.32, -803.57), 0 km/h, health 100, wanted 0, on Mount Pleasant Road.

- ok: the garden is walked, up on the hill
- ok: budgets hold

### hill8-tower-gate-day

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1132.3,19,-976.7,187.79999999999995,30,84&mute=1&nosave=1`

![view](hill8-tower-gate-day/view.png)

*view* · 233 draw calls · 867001 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-tower-gate-night

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=21.5&weather=clear&cam=-1132.3,19,-976.7,187.79999999999995,30,84&mute=1&nosave=1`

![view](hill8-tower-gate-night/view.png)

*view* · 234 draw calls · 846349 triangles · clock 21.50 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-tower-near-night

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=21&weather=clear&cam=-1134.4,20,-961.9,187.79999999999995,4,66&mute=1&nosave=1`

![view](hill8-tower-near-night/view.png)

*view* · 168 draw calls · 558995 triangles · clock 21.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-from-marine-day

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=11&weather=clear&cam=-560,9,-560,305,3,50&mute=1&nosave=1`

![view](hill8-from-marine-day/view.png)

*view* · 73 draw calls · 233429 triangles · clock 11.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### hill8-from-marine-night

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&cam=-494,6,-480,302,3,55&mute=1&nosave=1`

![view](hill8-from-marine-night/view.png)

*view* · 178 draw calls · 663007 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### hill8-aerial

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&cam=-900,150,-660,315,-26,62&mute=1&nosave=1`

![view](hill8-aerial/view.png)

*view* · 94 draw calls · 414988 triangles · clock 10.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-road-up

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&cam=-790,9,-1018,268,2,62&mute=1&nosave=1`

![view](hill8-road-up/view.png)

*view* · 173 draw calls · 666150 triangles · clock 10.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_1

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1029.3,41,-966.2,321.6,-22,62&mute=1&nosave=1`

![view](hill8-mansion_1/view.png)

*view* · 146 draw calls · 615325 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_2

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=18.6&weather=clear&cam=-1108.3,41,-964.1,338.3,-22,62&mute=1&nosave=1`

![view](hill8-mansion_2/view.png)

*view* · 134 draw calls · 562850 triangles · clock 18.60 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_3

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1159.7,41,-972.1,308.4,-22,62&mute=1&nosave=1`

![view](hill8-mansion_3/view.png)

*view* · 113 draw calls · 476857 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_4

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=18.6&weather=clear&cam=-1240.3,41,-833.2,30.0,-22,62&mute=1&nosave=1`

![view](hill8-mansion_4/view.png)

*view* · 176 draw calls · 784112 triangles · clock 18.60 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_5

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-999.3,41,-903.0,267.5,-22,62&mute=1&nosave=1`

![view](hill8-mansion_5/view.png)

*view* · 144 draw calls · 622981 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_6

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=18.6&weather=clear&cam=-1127.8,41,-831.4,142.8,-22,62&mute=1&nosave=1`

![view](hill8-mansion_6/view.png)

*view* · 257 draw calls · 983164 triangles · clock 18.60 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_7

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1195.5,41,-837.0,160.2,-22,62&mute=1&nosave=1`

![view](hill8-mansion_7/view.png)

*view* · 211 draw calls · 763663 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-gate-street

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=19.5&weather=clear&cam=-1111.2,18.7,-973.4,6.300000000000011,0,62&mute=1&nosave=1`

![view](hill8-gate-street/view.png)

*view* · 130 draw calls · 537050 triangles · clock 19.50 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold


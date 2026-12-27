# Capture index — captures/round-5

- Captured: 2026-12-27T13:30:48.256Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 311, failed gates: 4
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| garage-day | drive | 365 | 758788 | stepped | – | 1.902 | 18 | 0 | 0 | pass |
| garage-new | drive | 386 | 738677 | stepped | – | 1.592 | 11 | 0 | 0 | pass |
| closeups-cars | drive | 343 | 639489 | stepped | – | 0.383 | 8 | 0 | 0 | pass |
| closeups-fast | drive | 343 | 623741 | stepped | – | 0.645 | 8 | 0 | 0 | pass |
| closeups-odd | drive | 347 | 625827 | stepped | – | 0.499 | 8 | 0 | 0 | pass |
| closeups-night | drive | 355 | 645819 | stepped | – | 0.593 | 8 | 0 | 0 | pass |
| handling-auto | drive | 263 | 95550 | 144.9 | 7 | 0.213 | 8 | 0 | 0 | pass |
| handling-taxi | drive | 263 | 101620 | 144.9 | 7 | 0.193 | 8 | 0 | 0 | pass |
| handling-bus | drive | 263 | 106194 | 144.9 | 7 | 0.166 | 8 | 0 | 0 | pass |
| handling-scooter | drive | 263 | 93860 | 144.9 | 7 | 0.219 | 8 | 0 | 0 | pass |
| handling-bike | drive | 263 | 95418 | 144.9 | 7 | 0.211 | 8 | 0 | 0 | pass |
| handling-hatch | drive | 263 | 101050 | 144.9 | 7 | 0.209 | 8 | 0 | 0 | pass |
| handling-sedan | drive | 263 | 102750 | 144.9 | 7 | 0.167 | 8 | 0 | 0 | pass |
| handling-suv | drive | 263 | 101622 | 144.9 | 7 | 0.197 | 8 | 0 | 0 | pass |
| handling-sports | drive | 263 | 100702 | 144.9 | 7 | 0.196 | 8 | 0 | 0 | pass |
| handling-police | drive | 263 | 104366 | 144.9 | 7 | 0.21 | 8 | 0 | 0 | pass |
| handling-van | drive | 263 | 102152 | 144.9 | 7 | 0.19 | 8 | 0 | 0 | pass |
| handling-sedan2 | drive | 263 | 101998 | 144.9 | 7 | 0.166 | 8 | 0 | 0 | pass |
| handling-sedan3 | drive | 263 | 101318 | 144.9 | 7 | 0.171 | 8 | 0 | 0 | pass |
| handling-sports2 | drive | 263 | 101740 | 144.9 | 7 | 0.176 | 8 | 0 | 0 | pass |
| handling-sports3 | drive | 263 | 99906 | 144.9 | 7 | 0.19 | 8 | 0 | 0 | pass |
| enter-exit | drive | 311 | 553475 | stepped | – | 0.156 | 8 | 0 | 0 | pass |
| pull-out | drive | 312 | 538266 | stepped | – | 0.265 | 8 | 2 | 0 | pass |
| bail-out | drive | 356 | 652283 | stepped | – | 0.242 | 8 | 0 | 0 | pass |
| on-foot | drive | 306 | 79332 | 144.9 | 7 | 0.251 | 7 | 0 | 0 | pass |
| crash-and-burn | drive | 28 | 100376 | stepped | – | 0.116 | 8 | 0 | 0 | pass |
| breakable | drive | 26 | 97422 | stepped | – | 0.185 | 8 | 0 | 0 | pass |
| street-smash | drive | 383 | 719593 | stepped | – | 0.136 | 8 | 0 | 0 | pass |
| hits-to-destroy | drive | 29 | 100694 | stepped | – | 0.141 | 8 | 0 | 0 | pass |
| street-props | drive | 27 | 100530 | stepped | – | 0.191 | 8 | 0 | 0 | pass |
| chase-cams | drive | 317 | 577631 | stepped | – | 0.143 | 8 | 0 | 0 | pass |
| headlights-night | drive | 276 | 515816 | stepped | – | 0.637 | 12 | 0 | 0 | pass |
| boat-gateway | drive | 420 | 944971 | stepped | – | 0.265 | 8 | 0 | 0 | pass |
| fleet-perf | drive | 90 | 271677 | 144.9 | 7 | 0.698 | 35 | 0 | 0 | pass |
| fleet-28 | drive | 71 | 183926 | stepped | – | 1.02 | 35 | 0 | 0 | pass |
| fleet-64 | drive | 97 | 300351 | stepped | – | 0.413 | 71 | 0 | 0 | pass |
| play-default-start | integ | 339 | 995878 | 72.5 | 14 | 3.259 | 70 | 205 | 0 | pass |
| play-walk-promenade | integ | 348 | 1061591 | 71.9 | 14 | 4.028 | 70 | 201 | 0 | pass |
| play-drive-taxi-night | integ | 356 | 986468 | 71.9 | 14 | 3.803 | 70 | 185 | 0 | pass |
| play-drive-rain | integ | 303 | 1268227 | 71.9 | 20.9 | 3.469 | 70 | 115 | 0 | pass |
| play-police-siren | integ | 344 | 1004342 | 71.9 | 14 | 3.63 | 70 | 162 | 0 | pass |
| play-storm-causeway | integ | 277 | 890053 | 71.9 | 14.1 | 2.033 | 44 | 85 | 0 | pass |
| lm-malabar-day | landmarks | 178 | 656593 | 142.9 | 13.9 | 3.278 | 70 | 82 | 0 | pass |
| lm-malabar-night | landmarks | 187 | 729697 | 142.9 | 14 | 3.29 | 70 | 126 | 0 | pass |
| lm-malabar-chowpatty-day | landmarks | 133 | 435666 | 142.9 | 13.9 | 2.167 | 21 | 180 | 0 | pass |
| lm-malabar-chowpatty-night | landmarks | 144 | 457688 | 142.9 | 14 | 2.43 | 27 | 184 | 0 | pass |
| lm-nariman-day | landmarks | 226 | 603815 | 142.9 | 14 | 2.57 | 70 | 93 | 0 | pass |
| lm-nariman-night | landmarks | 224 | 606849 | 142.9 | 14 | 3.023 | 70 | 140 | 0 | pass |
| lm-churchgate-day | landmarks | 373 | 1007357 | 142.9 | 13.9 | 2.533 | 42 | 190 | 0 | pass |
| lm-churchgate-night | landmarks | 406 | 1057271 | 142.9 | 13.9 | 2.704 | 46 | 197 | 0 | pass |
| lm-kalaghoda-day | landmarks | 308 | 1086074 | 72.5 | 14 | 3.246 | 55 | 166 | 0 | pass |
| lm-kalaghoda-night | landmarks | 344 | 1205625 | 72.5 | 14 | 3.217 | 61 | 159 | 0 | pass |
| lm-flora-day | landmarks | 373 | 1010587 | 140.8 | 14 | 3.307 | 70 | 164 | 0 | pass |
| lm-flora-night | landmarks | 399 | 1090346 | 72.5 | 20.9 | 3.895 | 70 | 163 | 0 | pass |
| lm-wankhede-day | landmarks | 313 | 763230 | 142.9 | 14 | 3.13 | 70 | 145 | 0 | pass |
| lm-wankhede-night | landmarks | 340 | 792649 | 74.6 | 14 | 3.129 | 70 | 177 | 0 | pass |
| lm-university-day | landmarks | 267 | 851401 | 140.8 | 14 | 1.941 | 32 | 169 | 0 | pass |
| lm-university-night | landmarks | 287 | 889359 | 72.5 | 14 | 1.959 | 32 | 133 | 0 | pass |
| lm-horniman-day | landmarks | 191 | 787818 | 142.9 | 13.9 | 2.274 | 29 | 138 | 0 | pass |
| lm-horniman-dusk | landmarks | 209 | 766669 | 142.9 | 14 | 2.322 | 33 | 144 | 0 | pass |
| lm-gateway-day | landmarks | 237 | 796246 | 142.9 | 13.9 | 2.348 | 42 | 184 | 0 | pass |
| lm-gateway-night | landmarks | 258 | 819187 | 142.9 | 14 | 2.412 | 42 | 187 | 0 | pass |
| lm-crawford-day | landmarks | 303 | 752246 | 142.9 | 13.9 | 2.362 | 37 | 147 | 0 | pass |
| lm-crawford-night | landmarks | 334 | 791228 | 142.9 | 14 | 2.546 | 42 | 151 | 0 | pass |
| lm-ballard-day | landmarks | 213 | 881007 | 72.5 | 14 | 3.208 | 66 | 146 | 0 | pass |
| lm-ballard-night | landmarks | 212 | 871983 | 72.5 | 20.8 | 3.174 | 70 | 146 | 0 | pass |
| lm-eros-day | landmarks | 241 | 940934 | 72.5 | 14 | 3.321 | 70 | 208 | 0 | pass |
| lm-eros-night | landmarks | 239 | 924091 | 72.5 | 14 | 3.577 | 70 | 164 | 0 | pass |
| lm-cst-day | landmarks | 262 | 954668 | 140.8 | 14 | 3.055 | 69 | 154 | 0 | pass |
| lm-cst-night | landmarks | 274 | 977609 | 72.5 | 14 | 3.508 | 70 | 166 | 0 | pass |
| lm-highcourt-day | landmarks | 269 | 847498 | 142.9 | 14 | 2.496 | 41 | 209 | 0 | pass |
| lm-highcourt-night | landmarks | 289 | 829915 | 142.9 | 14 | 2.424 | 41 | 134 | 0 | pass |
| lm-soona-day | landmarks | 380 | 1061646 | 142.9 | 14 | 3.192 | 70 | 109 | 0 | pass |
| lm-soona-night | landmarks | 407 | 1075921 | 73 | 14 | 3.312 | 70 | 138 | 0 | pass |
| lm-wellington-day | landmarks | 357 | 1033518 | 142.9 | 14 | 3.48 | 70 | 179 | 0 | pass |
| lm-wellington-night | landmarks | 382 | 1082380 | 73 | 14.3 | 3.823 | 70 | 175 | 0 | pass |
| lm-regal-day | landmarks | 252 | 1047006 | 72.5 | 14 | 2.729 | 50 | 167 | 0 | pass |
| lm-regal-night | landmarks | 259 | 1061571 | 140.8 | 14 | 2.858 | 51 | 166 | 0 | pass |
| lm-nariman-near-day | landmarks | 231 | 754267 | 142.9 | 14 | 3.209 | 70 | 144 | 0 | pass |
| lm-nariman-near-night | landmarks | 242 | 824117 | 140.8 | 14 | 3.028 | 70 | 169 | 0 | pass |
| lm-gatehouse-day | landmarks | 162 | 568483 | 142.9 | 14 | 2.871 | 47 | 131 | 0 | pass |
| lm-gatehouse-night | landmarks | 165 | 583180 | 142.9 | 14 | 2.752 | 50 | 125 | 0 | pass |
| lm-taj-day | landmarks | 272 | 797415 | 142.9 | 14 | 3.102 | 66 | 189 | 0 | pass |
| lm-taj-night | landmarks | 278 | 848565 | 72.5 | 14 | 2.937 | 65 | 197 | 0 | pass |
| lm-bmc-day | landmarks | 357 | 1022978 | 72.5 | 14 | 3.213 | 70 | 177 | 0 | pass |
| lm-bmc-night | landmarks | 380 | 1073019 | 72.5 | 14 | 3.021 | 70 | 170 | 0 | pass |
| lm-gateway-plaza-day | landmarks | 194 | 911925 | 142.9 | 14 | 2.233 | 22 | 180 | 0 | pass |
| lm-dnroad-day | landmarks | 359 | 1129998 | 72.5 | 14 | 2.431 | 66 | 87 | 0 | pass |
| lm-dnroad-night | landmarks | 378 | 1162899 | 72.5 | 14 | 2.558 | 67 | 89 | 0 | pass |
| lm-causeway-day | landmarks | 241 | 996073 | 72.5 | 14 | 3.016 | 58 | 118 | 0 | pass |
| lm-causeway-night | landmarks | 248 | 997071 | 72.5 | 14 | 3.479 | 63 | 111 | 0 | pass |
| lm-chowpatty-day | landmarks | 142 | 486931 | 142.9 | 13.9 | 2.207 | 21 | 178 | 0 | pass |
| lm-chowpatty-night | landmarks | 148 | 487820 | 142.9 | 13.9 | 2.133 | 27 | 183 | 0 | pass |
| soak-marine-drive | life | 373 | 1059573 | stepped | – | 3.233 | 70 | 200 | 0 | pass |
| soak-cst | life | 337 | 1374652 | stepped | – | 2.104 | 70 | 168 | 0 | pass |
| soak-causeway | life | 283 | 976455 | stepped | – | 3.724 | 70 | 124 | 0 | pass |
| soak-regal | life | 458 | 1398423 | stepped | – | 1.489 | 46 | 172 | 0 | FAIL |
| soak-noon-ballard | life | 368 | 670351 | stepped | – | 3.817 | 69 | 131 | 0 | pass |
| noon-cst | life | 262 | 954088 | 71.9 | 34.8 | 5.08 | 70 | 157 | 0 | pass |
| noon-flora | life | 373 | 1010629 | 72.5 | 14 | 3.375 | 70 | 164 | 0 | pass |
| noon-churchgate | life | 293 | 1060240 | 71.9 | 20.8 | 3.057 | 70 | 188 | 0 | pass |
| noon-chowpatty | life | 390 | 954922 | 140.8 | 14.2 | 3.591 | 70 | 188 | 0 | pass |
| noon-marine-drive | life | 411 | 1159067 | 140.8 | 14 | 2.977 | 70 | 106 | 0 | pass |
| spawn-clearance | life | 485 | 883952 | stepped | – | 2.007 | 65 | 175 | 0 | pass |
| train-ride | life | 388 | 1066451 | stepped | – | 0.665 | 14 | 84 | 0 | pass |
| train-ride-cst | life | 319 | 1155187 | stepped | – | 0.789 | 38 | 100 | 0 | pass |
| trains | life | 355 | 804689 | stepped | – | 4.246 | 31 | 204 | 0 | pass |
| signals | life | 316 | 1128979 | stepped | – | 2.025 | 65 | 174 | 0 | pass |
| roundabout | life | 345 | 1067167 | stepped | – | 2.107 | 62 | 182 | 0 | pass |
| peds-flee | life | 182 | 798508 | stepped | – | 2.241 | 24 | 182 | 0 | pass |
| traffic-gunfire | life | 314 | 1496917 | stepped | – | 2.356 | 66 | 199 | 0 | FAIL |
| ped-hurt | life | 242 | 970515 | stepped | – | 1.92 | 57 | 163 | 0 | pass |
| wanted-arrest | life | 320 | 1177366 | stepped | – | 2.16 | 70 | 153 | 0 | pass |
| wanted-escape | life | 366 | 1073889 | stepped | – | 1.594 | 39 | 172 | 0 | pass |
| wanted-lethal-3 | life | 312 | 887989 | stepped | – | 2.333 | 65 | 211 | 0 | pass |
| wanted-lethal-4 | life | 320 | 1098939 | stepped | – | 2.323 | 61 | 202 | 0 | pass |
| wanted-lethal-5 | life | 310 | 1130670 | stepped | – | 2.648 | 59 | 195 | 0 | pass |
| wanted-2 | life | 325 | 969006 | stepped | – | 2.902 | 67 | 198 | 0 | pass |
| small-hours | life | 270 | 467799 | stepped | – | 0.503 | 19 | 37 | 0 | pass |
| wanted-3 | life | 423 | 1202956 | stepped | – | 1.51 | 26 | 46 | 0 | pass |
| wanted-5 | life | 432 | 1144438 | stepped | – | 3.001 | 54 | 153 | 0 | pass |
| wanted-chase | life | 421 | 1149323 | stepped | – | 1.632 | 33 | 86 | 0 | pass |
| cricket | life | 215 | 695466 | stepped | – | 1.849 | 64 | 174 | 0 | pass |
| gateway | life | 152 | 669603 | stepped | – | 0.652 | 7 | 115 | 0 | pass |
| determinism-a | life | 285 | 995482 | stepped | – | 2.079 | 70 | 176 | 0 | pass |
| determinism-b | life | 285 | 995482 | stepped | – | 2.048 | 70 | 176 | 0 | pass |
| density-marine-drive | life | 364 | 901183 | stepped | – | 1.886 | 70 | 150 | 0 | pass |
| density-flora | life | 321 | 993602 | stepped | – | 2.227 | 65 | 181 | 0 | pass |
| density-cst | life | 310 | 1072308 | stepped | – | 1.95 | 70 | 174 | 0 | pass |
| keep-clear | life | 324 | 1017031 | stepped | – | 1.747 | 53 | 170 | 0 | pass |
| arrest-mission | life | 330 | 1318475 | stepped | – | 2.661 | 70 | 183 | 0 | pass |
| arrest-pinned | life | 349 | 1052173 | stepped | – | 2.712 | 70 | 204 | 0 | pass |
| people-lineup | people | 255 | 866242 | stepped | – | 0.15 | 7 | 0 | 0 | pass |
| people-gaits | people | 254 | 789344 | stepped | – | 1.14 | 7 | 0 | 0 | pass |
| people-street | people | 314 | 1021679 | 72.5 | 14 | 3.962 | 70 | 183 | 0 | pass |
| people-crowd | people | 293 | 1500902 | 71.9 | 20.8 | 1.828 | 28 | 164 | 0 | pass |
| people-street-night | people | 325 | 1042180 | 71.9 | 14 | 3.117 | 70 | 204 | 0 | pass |
| people-curves | people | 266 | 413288 | 142.9 | 13.9 | 0.275 | 7 | 0 | 0 | pass |
| people-sit | people | 364 | 1153105 | 142.9 | 14 | 2.544 | 42 | 189 | 0 | pass |
| people-driver | people | 260 | 226053 | 142.9 | 13.9 | 0.371 | 8 | 0 | 0 | pass |
| people-respawn-camera | people | 289 | 857319 | 142.9 | 13.9 | 0.589 | 7 | 36 | 0 | pass |
| people-boat | people | 390 | 439250 | 142.9 | 13.9 | 0.781 | 7 | 41 | 0 | pass |
| people-bust-camera | people | 318 | 741152 | 140.8 | 13.9 | 0.532 | 8 | 41 | 0 | pass |
| people-end-frames | people | 363 | 961266 | 71.9 | 20.8 | 0.761 | 10 | 43 | 0 | pass |
| people-in-crowd | people | 342 | 1250150 | 71.9 | 20.9 | 1.787 | 28 | 93 | 0 | pass |
| people-train | people | 432 | 1001046 | 71.9 | 14 | 1.163 | 17 | 81 | 0 | pass |
| people-bench | people | 294 | 499335 | 144.9 | 7 | 1.253 | 21 | 43 | 0 | pass |
| people-far-shore | people | 120 | 137031 | 144.9 | 7 | 0.422 | 7 | 0 | 0 | pass |
| people-closeup-night | people | 273 | 663822 | stepped | – | 0.247 | 7 | 0 | 0 | pass |
| people-cst-night | people | 336 | 1265696 | 71.9 | 14 | 3.027 | 70 | 170 | 0 | pass |
| people-aim | people | 299 | 673946 | 142.9 | 13.9 | 0.465 | 7 | 0 | 0 | pass |
| people-aim-night | people | 305 | 656146 | 72.5 | 14 | 0.493 | 7 | 0 | 0 | pass |
| people-helmet | people | 280 | 630003 | 142.9 | 14 | 0.467 | 8 | 0 | 0 | pass |
| people-roadblock-camera | people | 260 | 503303 | 142.9 | 13.9 | 0.453 | 10 | 0 | 0 | pass |
| people-canopy-camera | people | 354 | 791195 | stepped | – | 0.312 | 8 | 0 | 0 | pass |
| people-recoil | people | 220 | 387066 | stepped | – | 0.92 | 7 | 0 | 0 | pass |
| people-crowd-budget | people | 291 | 890149 | 72.5 | 14 | 3.394 | 70 | 178 | 0 | pass |
| mission-m1_delivery-pass | play | 396 | 744840 | stepped | – | 0.411 | 8 | 0 | 0 | pass |
| mission-m2_chase-pass | play | 415 | 651144 | stepped | – | 0.433 | 7 | 0 | 0 | pass |
| mission-m3_tail-pass | play | 396 | 950677 | stepped | – | 0.483 | 8 | 0 | 0 | pass |
| mission-m4_heist-pass | play | 448 | 1101734 | stepped | – | 0.512 | 8 | 0 | 0 | pass |
| mission-m5_finale-pass | play | 461 | 651868 | stepped | – | 0.476 | 7 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 387 | 900258 | stepped | – | 0.105 | 8 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 442 | 779607 | stepped | – | 0.211 | 7 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 330 | 838911 | stepped | – | 0.224 | 9 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 418 | 779549 | stepped | – | 0.798 | 9 | 1 | 0 | pass |
| mission-m5_finale-fail | play | 249 | 706478 | stepped | – | 0.361 | 7 | 0 | 0 | pass |
| combat-weapons | play | 247 | 663757 | stepped | – | 0.312 | 11 | 2 | 0 | pass |
| combat-shots-visual | play | 232 | 550951 | stepped | – | 0.667 | 7 | 0 | 0 | pass |
| pickups | play | 233 | 595337 | stepped | – | 0.407 | 7 | 0 | 0 | pass |
| shop-purchase | play | 243 | 693059 | stepped | – | 0.727 | 8 | 0 | 0 | pass |
| fare | play | 268 | 516514 | stepped | – | 0.465 | 8 | 1 | 0 | pass |
| race | play | 418 | 984190 | stepped | – | 0.749 | 8 | 0 | 0 | pass |
| races-routes | play | 429 | 516806 | stepped | – | 0.295 | 10 | 0 | 0 | pass |
| wasted | play | 310 | 554118 | stepped | – | 0.147 | 7 | 0 | 0 | pass |
| busted | play | 186 | 527837 | stepped | – | 0.297 | 7 | 0 | 0 | pass |
| save-load | play | 387 | 572011 | stepped | – | 1.641 | 7 | 0 | 0 | pass |
| hud-driving | play | 302 | 1238733 | 71.9 | 20.8 | 2.538 | 51 | 155 | 0 | pass |
| hud-foot | play | 315 | 984962 | 71.9 | 14 | 4.194 | 70 | 205 | 0 | pass |
| menus | play | 186 | 838431 | 142.9 | 14 | 2.073 | 22 | 165 | 0 | pass |
| title | play | 347 | 951760 | 71.9 | 20.8 | 2.137 | 70 | 183 | 0 | pass |
| hud-hidden | play | 150 | 486051 | stepped | – | 2.08 | 22 | 166 | 0 | pass |
| audio-offline | play | 235 | 355469 | stepped | – | 0.421 | 7 | 0 | 0 | pass |
| driven-m1 | play | 469 | 1014225 | stepped | – | 1.311 | 26 | 122 | 0 | pass |
| driven-m1-seed7 | play | 465 | 984542 | stepped | – | 1.436 | 27 | 120 | 0 | pass |
| driven-m1-seed2026 | play | 459 | 1077107 | stepped | – | 1.311 | 25 | 112 | 0 | pass |
| driven-m2 | play | 488 | 1197582 | stepped | – | 2.491 | 68 | 133 | 0 | FAIL |
| driven-m2-seed7 | play | 494 | 865216 | stepped | – | 2.268 | 70 | 111 | 0 | FAIL |
| driven-m2-seed2026 | play | 506 | 1181714 | stepped | – | 1.537 | 30 | 129 | 0 | pass |
| driven-m3 | play | 437 | 1308451 | stepped | – | 1.299 | 30 | 52 | 0 | pass |
| driven-m3-seed7 | play | 439 | 1045248 | stepped | – | 1.635 | 26 | 58 | 0 | pass |
| driven-m3-seed2026 | play | 443 | 1115395 | stepped | – | 1.288 | 28 | 66 | 0 | pass |
| driven-m4 | play | 462 | 775762 | stepped | – | 1.518 | 34 | 111 | 0 | pass |
| driven-m4-seed7 | play | 466 | 911001 | stepped | – | 1.56 | 34 | 130 | 0 | pass |
| driven-m4-seed2026 | play | 485 | 881058 | stepped | – | 1.77 | 37 | 128 | 0 | pass |
| driven-m5 | play | 527 | 1380367 | stepped | – | 1.926 | 32 | 149 | 0 | pass |
| driven-m5-seed7 | play | 516 | 1303350 | stepped | – | 1.5 | 19 | 125 | 0 | pass |
| driven-m5-seed2026 | play | 519 | 1488029 | stepped | – | 1.776 | 30 | 137 | 0 | pass |
| driven-yacht | play | 385 | 857434 | stepped | – | 1.742 | 17 | 65 | 0 | pass |
| train-service | play | 313 | 732599 | stepped | – | 0.449 | 7 | 0 | 0 | pass |
| sit-prompt | play | 107 | 233465 | stepped | – | 0.431 | 7 | 0 | 0 | pass |
| thunder-position | play | 239 | 369477 | stepped | – | 0.586 | 7 | 0 | 0 | pass |
| responsive | play | 326 | 993625 | 71.9 | 20.9 | 1.443 | 30 | 62 | 0 | pass |
| train-ride | play | 336 | 1020571 | stepped | – | 0.11 | 7 | 0 | 0 | pass |
| respawn-all | play | 442 | 529272 | stepped | – | 0.099 | 7 | 0 | 0 | pass |
| vada-pav | play | 303 | 732569 | stepped | – | 1.941 | 7 | 0 | 0 | pass |
| combat-feel | play | 211 | 582619 | stepped | – | 0.2 | 7 | 0 | 0 | pass |
| combat-rifle | play | 227 | 583555 | stepped | – | 0.584 | 7 | 3 | 0 | pass |
| marker-near | play | 293 | 797995 | stepped | – | 0.273 | 7 | 0 | 0 | pass |
| combat-cover | play | 355 | 725911 | stepped | – | 0.335 | 8 | 3 | 0 | pass |
| combat-punch | play | 316 | 743464 | stepped | – | 0.491 | 8 | 3 | 0 | pass |
| play-stars-5 | play | 432 | 1027742 | stepped | – | 2.004 | 26 | 82 | 0 | pass |
| out-cold-explosion | play | 362 | 746756 | stepped | – | 0.265 | 7 | 0 | 0 | pass |
| shop-stock | play | 230 | 633052 | stepped | – | 0.975 | 7 | 0 | 0 | pass |
| mission-cleanup | play | 420 | 792302 | stepped | – | 1.555 | 20 | 42 | 0 | pass |
| mission-taxi-guard | play | 392 | 762298 | stepped | – | 0.359 | 9 | 0 | 0 | pass |
| r-dawn | render | 341 | 741484 | 142.9 | 14 | 1.84 | 39 | 109 | 0 | pass |
| r-morning | render | 376 | 1088635 | 72.5 | 14 | 3.726 | 70 | 148 | 0 | pass |
| r-noon | render | 308 | 1040731 | 71.9 | 14 | 2.908 | 70 | 177 | 0 | pass |
| r-noon-cst | render | 270 | 1043202 | 72.5 | 14 | 3.184 | 70 | 150 | 0 | pass |
| r-dusk | render | 230 | 778046 | 72.5 | 14 | 2.354 | 33 | 194 | 0 | pass |
| r-sea-night | render | 241 | 686917 | 142.9 | 14 | 2.453 | 33 | 204 | 0 | pass |
| r-rain-night | render | 371 | 933842 | 71.9 | 14.1 | 2.743 | 70 | 76 | 0 | pass |
| r-rain-drive | render | 300 | 1104596 | 71.9 | 20.9 | 3.214 | 70 | 118 | 0 | pass |
| r-storm-noon | render | 239 | 909646 | 71.9 | 20.8 | 2.568 | 49 | 110 | 0 | pass |
| r-foot-lamp | render | 313 | 991606 | 71.9 | 14 | 3.141 | 70 | 186 | 0 | pass |
| r-drive-night | render | 339 | 948938 | 72.5 | 14 | 3.192 | 70 | 167 | 0 | pass |
| r-explosion | render | 329 | 641452 | stepped | – | 1.169 | 7 | 134 | 0 | pass |
| r-effects | render | 330 | 552766 | stepped | – | 1.426 | 7 | 120 | 0 | pass |
| r-wall | render | 187 | 645102 | stepped | – | 0.542 | 7 | 0 | 0 | pass |
| r-programs | render | 290 | 892842 | 71.9 | 20.8 | 2.735 | 68 | 106 | 0 | pass |
| r-storm-night | render | 236 | 889579 | stepped | – | 1.919 | 44 | 84 | 0 | pass |
| r-storm-sea | render | 324 | 857300 | stepped | – | 2.519 | 66 | 86 | 0 | pass |
| r-tracers | render | 270 | 817679 | stepped | – | 1.247 | 7 | 140 | 0 | pass |
| r-explosion-night | render | 332 | 630433 | stepped | – | 1.315 | 7 | 128 | 0 | pass |
| r-close-day | render | 234 | 319534 | stepped | – | 0.484 | 7 | 0 | 0 | pass |
| r-cars-street | render | 318 | 755110 | stepped | – | 0.342 | 8 | 0 | 0 | pass |
| boot-default | smoke | 334 | 988032 | 71.9 | 20.8 | 3.164 | 70 | 205 | 0 | pass |
| seeded-url | smoke | 158 | 665549 | 72.5 | 14 | 1.468 | 15 | 88 | 0 | pass |
| manual-determinism | smoke | 275 | 1065622 | stepped | – | 2.575 | 70 | 159 | 0 | pass |
| input-path | smoke | 321 | 1078572 | 71.9 | 48.6 | 5.784 | 70 | 133 | 0 | pass |
| view-map-overview | views | 350 | 1109705 | 72.5 | 14 | 2.26 | 32 | 162 | 0 | pass |
| view-marine-drive-necklace | views | 348 | 680065 | 140.8 | 14 | 2.749 | 70 | 132 | 0 | pass |
| view-marine-drive-street | views | 331 | 1095260 | 72.5 | 14 | 3.807 | 70 | 193 | 0 | pass |
| view-marine-drive-rain | views | 364 | 947594 | 71.9 | 20.7 | 3.049 | 70 | 74 | 0 | pass |
| view-gateway | views | 227 | 777974 | 72.5 | 14 | 2.53 | 33 | 191 | 0 | pass |
| view-taj | views | 348 | 1139925 | 72.5 | 14 | 3.587 | 70 | 201 | 0 | pass |
| view-cst | views | 275 | 1065245 | 72.5 | 14 | 3.437 | 70 | 164 | 0 | pass |
| view-bmc | views | 342 | 935967 | 72.5 | 14 | 3.176 | 70 | 177 | 0 | pass |
| view-flora | views | 364 | 1092679 | 71.9 | 14 | 3.224 | 70 | 150 | 0 | pass |
| view-rajabai | views | 278 | 901560 | 140.8 | 13.9 | 2.729 | 67 | 171 | 0 | pass |
| view-horniman | views | 208 | 892567 | 140.8 | 14 | 2.131 | 38 | 157 | 0 | pass |
| view-kala-ghoda | views | 287 | 1089252 | 71.9 | 14 | 2.742 | 70 | 102 | 0 | pass |
| view-churchgate | views | 244 | 1004122 | 71.9 | 14 | 3.318 | 70 | 152 | 0 | pass |
| view-crawford | views | 334 | 940836 | 72.5 | 14 | 3.495 | 54 | 154 | 0 | pass |
| view-causeway | views | 251 | 1143958 | 71.9 | 14 | 3.666 | 66 | 147 | 0 | pass |
| view-ballard | views | 361 | 1035431 | 71.9 | 14 | 3.552 | 70 | 154 | 0 | pass |
| view-chowpatty | views | 390 | 1040817 | 140.8 | 14 | 3.493 | 70 | 197 | 0 | pass |
| view-malabar-backdrop | views | 167 | 614307 | 142.9 | 14 | 2.474 | 65 | 110 | 0 | pass |
| w-causeway | world | 251 | 1143984 | 71.9 | 14 | 3.33 | 65 | 148 | 0 | pass |
| w-bmc | world | 336 | 938235 | 73 | 14 | 3.34 | 70 | 173 | 0 | pass |
| w-storm | world | 377 | 960595 | 71.9 | 20.9 | 2.577 | 70 | 81 | 0 | pass |
| w-highcourt | world | 257 | 787331 | 142.9 | 14 | 2.402 | 40 | 199 | 0 | pass |
| w-docks | world | 105 | 376141 | 144.9 | 7.1 | 0.588 | 7 | 0 | 0 | pass |
| w-rail | world | 299 | 870782 | 142.9 | 13.9 | 2.16 | 32 | 147 | 0 | pass |
| w-taj | world | 303 | 937795 | 72.5 | 14.2 | 3.602 | 70 | 196 | 0 | pass |
| w-gateway | world | 210 | 972777 | 71.9 | 14 | 2.501 | 29 | 185 | 0 | pass |
| w-play | world | 276 | 1038480 | 71.9 | 20.8 | 2.939 | 70 | 111 | 0 | pass |
| w-low | world | 236 | 824926 | 142.9 | 13.9 | 1.069 | 18 | 55 | 0 | pass |
| w-med | world | 388 | 1143025 | 72.5 | 14 | 3.196 | 45 | 189 | 0 | pass |
| c2-causeway-day | world | 236 | 1016334 | 72.5 | 14 | 2.914 | 51 | 139 | 0 | pass |
| c2-causeway-shop | world | 216 | 910121 | 72.5 | 14 | 2.214 | 46 | 141 | 0 | pass |
| c2-causeway-night | world | 250 | 1057231 | 72.5 | 14 | 3.117 | 52 | 145 | 0 | pass |
| c2-dn-road | world | 331 | 1153599 | 72.5 | 14 | 2.414 | 57 | 96 | 0 | pass |
| c2-fort-shop | world | 383 | 1106306 | 71.9 | 14 | 2.916 | 39 | 185 | 0 | pass |
| c2-marine | world | 404 | 1038208 | 142.9 | 13.9 | 2.828 | 70 | 125 | 0 | pass |
| c2-wankhede | world | 372 | 1181382 | 72.5 | 14 | 2.998 | 70 | 190 | 0 | pass |
| c2-oval | world | 371 | 897010 | 72.5 | 14 | 2.665 | 64 | 174 | 0 | pass |
| c2-churchgate-rail | world | 311 | 880464 | 140.8 | 14 | 1.786 | 33 | 156 | 0 | pass |
| c2-cst-rail | world | 246 | 768838 | 142.9 | 14 | 1.769 | 30 | 151 | 0 | pass |
| c2-docks | world | 100 | 361592 | 144.9 | 7 | 0.49 | 7 | 0 | 0 | pass |
| c2-regal | world | 450 | 1251564 | 142.9 | 20.8 | 3.467 | 70 | 165 | 0 | pass |
| c2-jetty | world | 183 | 825453 | 142.9 | 13.9 | 1.395 | 8 | 114 | 0 | pass |
| c2-chowpatty | world | 236 | 613268 | 142.9 | 13.9 | 1.14 | 7 | 94 | 0 | pass |
| c2-bazaar | world | 232 | 899916 | 72.5 | 14 | 3.196 | 57 | 105 | 0 | pass |
| c2-jetty-close | world | 108 | 527948 | 144.9 | 7.1 | 1.193 | 7 | 90 | 0 | pass |
| c2-wet | world | 318 | 773601 | 71.9 | 14 | 2.888 | 70 | 70 | 0 | pass |
| c2-sea | world | 107 | 436841 | 144.9 | 7 | 1.189 | 7 | 94 | 0 | pass |
| c2-vadapav | world | 218 | 1028969 | 72.5 | 14 | 2.427 | 33 | 97 | 0 | pass |
| c2-spawn | world | 236 | 944320 | 71.9 | 20.8 | 2.737 | 49 | 158 | 0 | pass |
| c3-sea-top | world | 66 | 223459 | 144.9 | 7.1 | 3.305 | 62 | 102 | 0 | pass |
| c3-oval-top | world | 111 | 465132 | 142.9 | 13.9 | 3.47 | 70 | 188 | 0 | pass |
| c3-ballard | world | 324 | 918597 | 73 | 20.8 | 2.515 | 32 | 130 | 0 | pass |
| c3-ships | world | 220 | 455544 | 144.9 | 7.1 | 0.345 | 7 | 0 | 0 | pass |
| c3-dock-night | world | 104 | 341668 | 144.9 | 7 | 0.497 | 7 | 0 | 0 | pass |
| c3-marine-lanes | world | 350 | 1032406 | 72.5 | 14 | 3.224 | 70 | 99 | 0 | pass |
| c3-causeway-night | world | 250 | 1057137 | 72.5 | 14 | 3.084 | 52 | 145 | 0 | pass |
| c4-overview | world | 338 | 1074471 | 72.5 | 13.9 | 2.081 | 26 | 170 | 0 | pass |
| c4-girgaon-top | world | 192 | 465436 | 142.9 | 14 | 2.815 | 70 | 67 | 0 | pass |
| c4-colaba-shore | world | 234 | 545831 | 142.9 | 13.9 | 0.771 | 7 | 0 | 0 | pass |
| c4-gateway-dusk | world | 267 | 997926 | 72.5 | 20.8 | 2.271 | 31 | 188 | 0 | pass |
| c4-rail | world | 301 | 901154 | 142.9 | 13.9 | 1.672 | 32 | 141 | 0 | pass |
| c4-junction | world | 289 | 1018859 | 71.9 | 14.5 | 3.736 | 66 | 200 | 0 | pass |
| c4-trees | world | 401 | 1086961 | 142.9 | 14 | 3.138 | 70 | 106 | 0 | pass |
| c4-forecourt | world | 357 | 1235962 | 72.5 | 14 | 3.047 | 63 | 153 | 0 | pass |
| c4-train-window-cut | world | 249 | 643169 | 142.9 | 13.9 | 3.027 | 70 | 89 | 0 | pass |
| c4-train-window-flat | world | 298 | 893431 | 142.9 | 13.9 | 1.887 | 34 | 142 | 0 | pass |
| c4-train-window-ramp | world | 284 | 816983 | 142.9 | 13.9 | 2.509 | 62 | 91 | 0 | pass |
| c5-marine-row | world | 247 | 671212 | 142.9 | 13.9 | 2.769 | 70 | 124 | 0 | pass |
| c5-azad | world | 226 | 831809 | 72.5 | 14 | 2.769 | 64 | 125 | 0 | pass |
| c5-shops-3am | world | 226 | 783520 | 142.9 | 14 | 1.294 | 19 | 56 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 186 | seconds: 19.9; distanceM: 256.9; topKmh: 63.3; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.3; zeroTo100s: null |
| handling-auto | brake | 60 | seconds: 3.5; distanceM: 16.7; topKmh: 54.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.8; stopSeconds: 2.08 |
| handling-auto | turn25 | 47 | seconds: 5; distanceM: 34.3; topKmh: 25.1; moved: true; modes: driving; yawRateDegS: 55.3; meanKmh: 24.9; radiusM: 7.2; maxRollDeg: 5.1 |
| handling-auto | slalom | 115 | seconds: 7; distanceM: 77; topKmh: 40.1; moved: true; modes: driving; maxRollDeg: 14.7; headingSwingDeg: 47.4; endKmh: 39.7 |
| handling-auto | full-lock | 76 | seconds: 4.5; distanceM: 65.4; topKmh: 57.8; moved: true; modes: driving; yawRateDegS: 25.5; meanKmh: 50.5; radiusM: 31.5; maxRollDeg: 14.6 |
| handling-auto | handbrake | 24 | seconds: 1.5; distanceM: 16.2; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 82.5; meanKmh: 13.1; radiusM: 2.5; maxRollDeg: 4.7 |
| handling-auto | liftoff-power | 21 | seconds: 1.1; distanceM: 19.9; topKmh: 64.8; moved: true; modes: driving; yawRateDegS: 29.8; meanKmh: 59.5; radiusM: 31.8; maxRollDeg: 17 |
| handling-auto | liftoff | 26 | seconds: 1.5; distanceM: 20.2; topKmh: 57.8; moved: true; modes: driving; yawRateDegS: 37.8; meanKmh: 43.1; radiusM: 18.1; maxRollDeg: 11.9 |
| handling-taxi | accel | 111 | seconds: 11.9; distanceM: 178.5; topKmh: 87.1; moved: true; modes: driving; zeroTo40s: 3.6; zeroTo60s: 5.98; zeroTo100s: null |
| handling-taxi | brake | 57 | seconds: 3.5; distanceM: 19.9; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 18.8; stopSeconds: 2.26 |
| handling-taxi | turn40 | 47 | seconds: 5; distanceM: 54.7; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 31.6; meanKmh: 39.6; radiusM: 20; maxRollDeg: 6.4 |
| handling-taxi | slalom | 116 | seconds: 7; distanceM: 87.9; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 9.7; headingSwingDeg: 50.6; endKmh: 45 |
| handling-taxi | handbrake | 25 | seconds: 1.4; distanceM: 18.5; topKmh: 59.2; moved: true; modes: driving; yawRateDegS: 137.7; meanKmh: 20.4; radiusM: 2.4; maxRollDeg: 7.4 |
| handling-taxi | liftoff-power | 22 | seconds: 1.2; distanceM: 21.6; topKmh: 65.7; moved: true; modes: driving; yawRateDegS: 29; meanKmh: 65.2; radiusM: 35.8; maxRollDeg: 8.1 |
| handling-taxi | liftoff | 25 | seconds: 1.5; distanceM: 23; topKmh: 65; moved: true; modes: driving; yawRateDegS: 32.8; meanKmh: 51.8; radiusM: 25.1; maxRollDeg: 7.2 |
| handling-bus | accel | 336 | seconds: 36; distanceM: 526; topKmh: 70.8; moved: true; modes: driving; zeroTo40s: 8.42; zeroTo60s: 16.97; zeroTo100s: null |
| handling-bus | brake | 59 | seconds: 3.5; distanceM: 26.4; topKmh: 54.6; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 26.4; stopSeconds: 3.46 |
| handling-bus | turn40 | 47 | seconds: 4.9; distanceM: 53.5; topKmh: 40; moved: true; modes: driving; yawRateDegS: 16.3; meanKmh: 39; radiusM: 38.2; maxRollDeg: 4.2 |
| handling-bus | slalom | 118 | seconds: 7; distanceM: 86.5; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.7; headingSwingDeg: 27.8; endKmh: 45 |
| handling-bus | handbrake | 26 | seconds: 1.5; distanceM: 20.9; topKmh: 59.3; moved: true; modes: driving; yawRateDegS: 25.5; meanKmh: 47.3; radiusM: 29.6; maxRollDeg: 8.8 |
| handling-bus | liftoff-power | 20 | seconds: 1.2; distanceM: 20.8; topKmh: 64.8; moved: true; modes: driving; yawRateDegS: 17.5; meanKmh: 62.4; radiusM: 56.7; maxRollDeg: 7.1 |
| handling-bus | liftoff | 27 | seconds: 1.5; distanceM: 22.2; topKmh: 61.5; moved: true; modes: driving; yawRateDegS: 17; meanKmh: 49.9; radiusM: 46.6; maxRollDeg: 5.7 |
| handling-scooter | accel | 112 | seconds: 12; distanceM: 173.7; topKmh: 76.5; moved: true; modes: driving; zeroTo40s: 3.25; zeroTo60s: 6.11; zeroTo100s: null |
| handling-scooter | brake | 60 | seconds: 3.5; distanceM: 17; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.7; stopSeconds: 1.91 |
| handling-scooter | turn40 | 47 | seconds: 4.9; distanceM: 55; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35.8; meanKmh: 40; radiusM: 17.8; maxRollDeg: 35.9 |
| handling-scooter | slalom | 117 | seconds: 7; distanceM: 87.5; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 39.3; headingSwingDeg: 45.3; endKmh: 44.9 |
| handling-scooter | handbrake | 26 | seconds: 1.4; distanceM: 16.3; topKmh: 59; moved: true; modes: driving; yawRateDegS: 71.5; meanKmh: 6.6; radiusM: 1.5; maxRollDeg: 30.5 |
| handling-scooter | liftoff-power | 20 | seconds: 1.2; distanceM: 21.5; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 21.3; meanKmh: 65.2; radiusM: 48.7; maxRollDeg: 39.9 |
| handling-scooter | liftoff | 27 | seconds: 1.5; distanceM: 23.4; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 30.6; meanKmh: 51.9; radiusM: 27; maxRollDeg: 42.3 |
| handling-bike | accel | 111 | seconds: 11.9; distanceM: 287.3; topKmh: 129.2; moved: true; modes: driving; zeroTo40s: 1.87; zeroTo60s: 2.91; zeroTo100s: 6.12 |
| handling-bike | brake | 59 | seconds: 3.5; distanceM: 15.7; topKmh: 58.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13.5; stopSeconds: 1.6 |
| handling-bike | turn40 | 48 | seconds: 5; distanceM: 55.5; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 39; meanKmh: 40; radiusM: 16.3; maxRollDeg: 38.6 |
| handling-bike | slalom | 117 | seconds: 7; distanceM: 87.4; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 42.5; headingSwingDeg: 49; endKmh: 45 |
| handling-bike | handbrake | 26 | seconds: 1.5; distanceM: 15.6; topKmh: 58.6; moved: true; modes: driving; yawRateDegS: 59.5; meanKmh: 5.5; radiusM: 1.5; maxRollDeg: 27.6 |
| handling-bike | liftoff-power | 22 | seconds: 1.2; distanceM: 22.4; topKmh: 73; moved: true; modes: driving; yawRateDegS: 19.2; meanKmh: 70.4; radiusM: 58.5; maxRollDeg: 41.3 |
| handling-bike | liftoff | 25 | seconds: 1.5; distanceM: 27.4; topKmh: 73.7; moved: true; modes: driving; yawRateDegS: 30.1; meanKmh: 60.9; radiusM: 32.2; maxRollDeg: 46.2 |
| handling-hatch | accel | 110 | seconds: 11.8; distanceM: 205.7; topKmh: 106.2; moved: true; modes: driving; zeroTo40s: 3.27; zeroTo60s: 5.01; zeroTo100s: 10.47 |
| handling-hatch | brake | 61 | seconds: 3.5; distanceM: 18.3; topKmh: 59.3; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.3; stopSeconds: 1.78 |
| handling-hatch | turn40 | 47 | seconds: 4.9; distanceM: 54.6; topKmh: 40; moved: true; modes: driving; yawRateDegS: 37.4; meanKmh: 39.9; radiusM: 17; maxRollDeg: 4.8 |
| handling-hatch | slalom | 116 | seconds: 6.9; distanceM: 86.9; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 5.5; headingSwingDeg: 44.6; endKmh: 44.8 |
| handling-hatch | handbrake | 27 | seconds: 1.5; distanceM: 17.5; topKmh: 58.9; moved: true; modes: driving; yawRateDegS: 133; meanKmh: 25; radiusM: 3; maxRollDeg: 3.6 |
| handling-hatch | liftoff-power | 21 | seconds: 1.1; distanceM: 21.6; topKmh: 69.7; moved: true; modes: driving; yawRateDegS: 21.9; meanKmh: 68.7; radiusM: 49.9; maxRollDeg: 4.7 |
| handling-hatch | liftoff | 25 | seconds: 1.5; distanceM: 25.7; topKmh: 69.8; moved: true; modes: driving; yawRateDegS: 40.3; meanKmh: 53.8; radiusM: 21.2; maxRollDeg: 4.8 |
| handling-sedan | accel | 112 | seconds: 12; distanceM: 229.3; topKmh: 122.5; moved: true; modes: driving; zeroTo40s: 3.23; zeroTo60s: 4.87; zeroTo100s: 8.75 |
| handling-sedan | brake | 60 | seconds: 3.4; distanceM: 18.4; topKmh: 58.9; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 14.8; stopSeconds: 1.75 |
| handling-sedan | turn40 | 47 | seconds: 5; distanceM: 55.1; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 33.8; meanKmh: 39.9; radiusM: 18.8; maxRollDeg: 3.8 |
| handling-sedan | slalom | 116 | seconds: 7; distanceM: 87.3; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 4.8; headingSwingDeg: 42.6; endKmh: 45 |
| handling-sedan | handbrake | 27 | seconds: 1.5; distanceM: 15.7; topKmh: 59.7; moved: true; modes: driving; yawRateDegS: 106.3; meanKmh: 17.8; radiusM: 2.7; maxRollDeg: 3.2 |
| handling-sedan | liftoff-power | 21 | seconds: 1.1; distanceM: 21.7; topKmh: 70.2; moved: true; modes: driving; yawRateDegS: 22.5; meanKmh: 69.4; radiusM: 49; maxRollDeg: 4.4 |
| handling-sedan | liftoff | 25 | seconds: 1.5; distanceM: 26.1; topKmh: 70.5; moved: true; modes: driving; yawRateDegS: 24.1; meanKmh: 57.6; radiusM: 38.1; maxRollDeg: 4.6 |
| handling-suv | accel | 112 | seconds: 11.9; distanceM: 226; topKmh: 111; moved: true; modes: driving; zeroTo40s: 2.83; zeroTo60s: 4.41; zeroTo100s: 9.62 |
| handling-suv | brake | 57 | seconds: 3.5; distanceM: 19.4; topKmh: 59; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 17.4; stopSeconds: 2.07 |
| handling-suv | turn40 | 47 | seconds: 5; distanceM: 55.2; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 28.2; meanKmh: 40; radiusM: 22.6; maxRollDeg: 4.9 |
| handling-suv | slalom | 119 | seconds: 7; distanceM: 87.6; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 7.3; headingSwingDeg: 39.7; endKmh: 45.1 |
| handling-suv | handbrake | 24 | seconds: 1.4; distanceM: 17.5; topKmh: 59.1; moved: true; modes: driving; yawRateDegS: 104.9; meanKmh: 11.3; radiusM: 1.7; maxRollDeg: 6 |
| handling-suv | liftoff-power | 20 | seconds: 1.2; distanceM: 22.1; topKmh: 70.2; moved: true; modes: driving; yawRateDegS: 18.1; meanKmh: 68.8; radiusM: 60.4; maxRollDeg: 6.6 |
| handling-suv | liftoff | 25 | seconds: 1.5; distanceM: 25.8; topKmh: 70.6; moved: true; modes: driving; yawRateDegS: 23.4; meanKmh: 57.8; radiusM: 39.3; maxRollDeg: 6.7 |
| handling-sports | accel | 111 | seconds: 11.9; distanceM: 401.3; topKmh: 196.6; moved: true; modes: driving; zeroTo40s: 1.68; zeroTo60s: 2.47; zeroTo100s: 4.22 |
| handling-sports | brake | 57 | seconds: 3.5; distanceM: 19; topKmh: 59; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 12; stopSeconds: 1.41 |
| handling-sports | turn40 | 47 | seconds: 4.9; distanceM: 54.9; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 44.1; meanKmh: 39.9; radiusM: 14.4; maxRollDeg: 2.1 |
| handling-sports | slalom | 115 | seconds: 6.9; distanceM: 89.7; topKmh: 46.1; moved: true; modes: driving; maxRollDeg: 2.8; headingSwingDeg: 67.8; endKmh: 44.8 |
| handling-sports | handbrake | 25 | seconds: 1.5; distanceM: 15.5; topKmh: 59.7; moved: true; modes: driving; yawRateDegS: 111.5; meanKmh: 21.8; radiusM: 3.1; maxRollDeg: 1.8 |
| handling-sports | liftoff-power | 21 | seconds: 1.2; distanceM: 23.3; topKmh: 76.5; moved: true; modes: driving; yawRateDegS: 46.6; meanKmh: 74.8; radiusM: 25.6; maxRollDeg: 2.1 |
| handling-sports | liftoff | 27 | seconds: 1.5; distanceM: 27.3; topKmh: 76.5; moved: true; modes: driving; yawRateDegS: 16; meanKmh: 51.7; radiusM: 51.6; maxRollDeg: 2.4 |
| handling-police | accel | 112 | seconds: 11.9; distanceM: 269; topKmh: 131; moved: true; modes: driving; zeroTo40s: 2.34; zeroTo60s: 3.49; zeroTo100s: 7.02 |
| handling-police | brake | 60 | seconds: 3.4; distanceM: 18.3; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 15.4; stopSeconds: 1.84 |
| handling-police | turn40 | 47 | seconds: 4.9; distanceM: 55; topKmh: 40.4; moved: true; modes: driving; yawRateDegS: 32.8; meanKmh: 40; radiusM: 19.4; maxRollDeg: 4.1 |
| handling-police | slalom | 119 | seconds: 7; distanceM: 87.4; topKmh: 45.5; moved: true; modes: driving; maxRollDeg: 5.6; headingSwingDeg: 42.9; endKmh: 45.3 |
| handling-police | handbrake | 25 | seconds: 1.5; distanceM: 17.5; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 120.8; meanKmh: 20.6; radiusM: 2.7; maxRollDeg: 3.5 |
| handling-police | liftoff-power | 21 | seconds: 1.2; distanceM: 22.9; topKmh: 76.4; moved: true; modes: driving; yawRateDegS: 17.4; meanKmh: 73.9; radiusM: 67.6; maxRollDeg: 4.7 |
| handling-police | liftoff | 26 | seconds: 1.5; distanceM: 28.5; topKmh: 76.9; moved: true; modes: driving; yawRateDegS: 26.1; meanKmh: 64.2; radiusM: 39.2; maxRollDeg: 5.5 |
| handling-van | accel | 186 | seconds: 20; distanceM: 382.7; topKmh: 103.1; moved: true; modes: driving; zeroTo40s: 3.98; zeroTo60s: 6.41; zeroTo100s: 18.01 |
| handling-van | brake | 56 | seconds: 3.5; distanceM: 19.9; topKmh: 59.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 19; stopSeconds: 2.26 |
| handling-van | turn40 | 47 | seconds: 4.9; distanceM: 54.8; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 26.9; meanKmh: 40; radiusM: 23.6; maxRollDeg: 5.4 |
| handling-van | slalom | 115 | seconds: 7; distanceM: 87.7; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 8.9; headingSwingDeg: 41.3; endKmh: 45 |
| handling-van | handbrake | 27 | seconds: 1.5; distanceM: 17.3; topKmh: 59.4; moved: true; modes: driving; yawRateDegS: 90; meanKmh: 9; radiusM: 1.6; maxRollDeg: 7.3 |
| handling-van | liftoff-power | 20 | seconds: 1.1; distanceM: 20.7; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 21.7; meanKmh: 64.5; radiusM: 47.4; maxRollDeg: 7.2 |
| handling-van | liftoff | 25 | seconds: 1.5; distanceM: 23; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 30.9; meanKmh: 51.8; radiusM: 26.7; maxRollDeg: 7.5 |
| handling-sedan2 | accel | 113 | seconds: 12; distanceM: 322.5; topKmh: 157.8; moved: true; modes: driving; zeroTo40s: 1.99; zeroTo60s: 3.06; zeroTo100s: 5.39 |
| handling-sedan2 | brake | 60 | seconds: 3.4; distanceM: 18.4; topKmh: 58.9; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 14.2; stopSeconds: 1.65 |
| handling-sedan2 | turn40 | 47 | seconds: 5; distanceM: 55.1; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 34; meanKmh: 40; radiusM: 18.7; maxRollDeg: 3.7 |
| handling-sedan2 | slalom | 120 | seconds: 7; distanceM: 88; topKmh: 45.5; moved: true; modes: driving; maxRollDeg: 5.1; headingSwingDeg: 50.1; endKmh: 45.1 |
| handling-sedan2 | handbrake | 25 | seconds: 1.5; distanceM: 17.5; topKmh: 59; moved: true; modes: driving; yawRateDegS: 126.9; meanKmh: 20.9; radiusM: 2.6; maxRollDeg: 3.6 |
| handling-sedan2 | liftoff-power | 22 | seconds: 1.2; distanceM: 23.6; topKmh: 78.6; moved: true; modes: driving; yawRateDegS: 34.6; meanKmh: 76.5; radiusM: 35.2; maxRollDeg: 3.4 |
| handling-sedan2 | liftoff | 25 | seconds: 1.5; distanceM: 28.8; topKmh: 78.9; moved: true; modes: driving; yawRateDegS: 18.6; meanKmh: 61.3; radiusM: 52.6; maxRollDeg: 4.2 |
| handling-sedan3 | accel | 112 | seconds: 12; distanceM: 192; topKmh: 100.9; moved: true; modes: driving; zeroTo40s: 3.8; zeroTo60s: 5.82; zeroTo100s: 11.77 |
| handling-sedan3 | brake | 61 | seconds: 3.5; distanceM: 19; topKmh: 59; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 16.8; stopSeconds: 1.99 |
| handling-sedan3 | turn40 | 47 | seconds: 4.9; distanceM: 54.7; topKmh: 40; moved: true; modes: driving; yawRateDegS: 33.6; meanKmh: 39.8; radiusM: 18.8; maxRollDeg: 5.1 |
| handling-sedan3 | slalom | 119 | seconds: 7; distanceM: 87.1; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 6.1; headingSwingDeg: 43; endKmh: 45 |
| handling-sedan3 | handbrake | 24 | seconds: 1.4; distanceM: 17.5; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 137.3; meanKmh: 21.4; radiusM: 2.5; maxRollDeg: 3.6 |
| handling-sedan3 | liftoff-power | 20 | seconds: 1.2; distanceM: 22; topKmh: 68; moved: true; modes: driving; yawRateDegS: 21; meanKmh: 67.6; radiusM: 51.3; maxRollDeg: 5.5 |
| handling-sedan3 | liftoff | 25 | seconds: 1.5; distanceM: 25.1; topKmh: 68.2; moved: true; modes: driving; yawRateDegS: 21.6; meanKmh: 55.2; radiusM: 40.7; maxRollDeg: 5.7 |
| handling-sports2 | accel | 112 | seconds: 11.9; distanceM: 333.3; topKmh: 173.6; moved: true; modes: driving; zeroTo40s: 2.14; zeroTo60s: 3.16; zeroTo100s: 5.38 |
| handling-sports2 | brake | 60 | seconds: 3.5; distanceM: 17.8; topKmh: 58.8; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13; stopSeconds: 1.55 |
| handling-sports2 | turn40 | 47 | seconds: 5; distanceM: 55.2; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 36; meanKmh: 40; radiusM: 17.7; maxRollDeg: 2.3 |
| handling-sports2 | slalom | 115 | seconds: 6.9; distanceM: 88.5; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 3; headingSwingDeg: 60; endKmh: 44.9 |
| handling-sports2 | handbrake | 25 | seconds: 1.4; distanceM: 16.8; topKmh: 59.2; moved: true; modes: driving; yawRateDegS: 125; meanKmh: 23.1; radiusM: 2.9; maxRollDeg: 2.2 |
| handling-sports2 | liftoff-power | 22 | seconds: 1.2; distanceM: 24.3; topKmh: 81.6; moved: true; modes: driving; yawRateDegS: 19.7; meanKmh: 77.7; radiusM: 62.8; maxRollDeg: 2.5 |
| handling-sports2 | liftoff | 25 | seconds: 1.5; distanceM: 31.3; topKmh: 82.4; moved: true; modes: driving; yawRateDegS: 28.6; meanKmh: 70.5; radiusM: 39.2; maxRollDeg: 3 |
| handling-sports3 | accel | 111 | seconds: 11.9; distanceM: 342.8; topKmh: 164.4; moved: true; modes: driving; zeroTo40s: 1.81; zeroTo60s: 2.75; zeroTo100s: 4.86 |
| handling-sports3 | brake | 57 | seconds: 3.5; distanceM: 18.5; topKmh: 59.2; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13.4; stopSeconds: 1.6 |
| handling-sports3 | turn40 | 47 | seconds: 5; distanceM: 58.3; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35.1; meanKmh: 39.9; radiusM: 18.1; maxRollDeg: 2.8 |
| handling-sports3 | slalom | 112 | seconds: 6.9; distanceM: 86.7; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 4.3; headingSwingDeg: 54.7; endKmh: 44.9 |
| handling-sports3 | handbrake | 27 | seconds: 1.5; distanceM: 16.9; topKmh: 58.5; moved: true; modes: driving; yawRateDegS: 126.2; meanKmh: 26.1; radiusM: 3.3; maxRollDeg: 2.7 |
| handling-sports3 | liftoff-power | 21 | seconds: 1.2; distanceM: 23; topKmh: 76.2; moved: true; modes: driving; yawRateDegS: 28.6; meanKmh: 73.6; radiusM: 41.1; maxRollDeg: 3.4 |
| handling-sports3 | liftoff | 25 | seconds: 1.5; distanceM: 28.1; topKmh: 76.9; moved: true; modes: driving; yawRateDegS: 42.2; meanKmh: 54.1; radiusM: 20.4; maxRollDeg: 3.4 |
| on-foot | run | 41 | seconds: 2.4; distanceM: 6.1; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.54 |
| on-foot | sprint | 51 | seconds: 3; distanceM: 19; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 6.33 |
| people-curves | walk | 37 | seconds: 2.5; distanceM: 3.2; topKmh: 5; moved: true; modes: foot; meanSpeedMs: 1.28 |
| people-curves | walk-stop | 13 | seconds: 0.8; distanceM: 0.1; topKmh: 5; moved: false; modes: foot; meanSpeedMs: 0.13 |
| people-curves | jog | 44 | seconds: 3; distanceM: 7.8; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.6 |
| people-curves | jog-stop | 18 | seconds: 1.2; distanceM: 0.6; topKmh: 10.5; moved: false; modes: foot; meanSpeedMs: 0.5 |
| people-curves | sprint | 51 | seconds: 3.5; distanceM: 19.6; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 5.6 |
| people-curves | sprint-stop | 23 | seconds: 1.5; distanceM: 2.2; topKmh: 24.3; moved: true; modes: foot; meanSpeedMs: 1.47 |

## Scenarios

### garage-day

The eleven round 1 types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 266 draw calls · 677344 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 365 draw calls · 758788 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- console warn: `landmarks: no plot for causeway_block`

### garage-new

Round 2 bodies: two saloons, a grand tourer and a roadster, by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=10.5&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-new/front.png)

*front* · 224 draw calls · 539317 triangles · clock 10.50 · clear

![rear](garage-new/rear.png)

*rear* · 386 draw calls · 738677 triangles · clock 10.50 · clear

![side](garage-new/side.png)

*side* · 167 draw calls · 448387 triangles · clock 10.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: repair() and respray() restore the car
- ok: every type has a traffic weight

- console warn: `landmarks: no plot for causeway_block`

### closeups-cars

Each saloon, hatch, SUV and the police jeep from front, side and rear by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-cars/taxi-front.png)

*taxi-front* · 137 draw calls · 264944 triangles · clock 15.50 · clear

![taxi-side](closeups-cars/taxi-side.png)

*taxi-side* · 98 draw calls · 217431 triangles · clock 15.50 · clear

![taxi-rear](closeups-cars/taxi-rear.png)

*taxi-rear* · 299 draw calls · 553143 triangles · clock 15.50 · clear

![hatch-front](closeups-cars/hatch-front.png)

*hatch-front* · 145 draw calls · 260194 triangles · clock 15.50 · clear

![hatch-side](closeups-cars/hatch-side.png)

*hatch-side* · 95 draw calls · 205241 triangles · clock 15.50 · clear

![hatch-rear](closeups-cars/hatch-rear.png)

*hatch-rear* · 343 draw calls · 625811 triangles · clock 15.50 · clear

![sedan-front](closeups-cars/sedan-front.png)

*sedan-front* · 138 draw calls · 237366 triangles · clock 15.50 · clear

![sedan-side](closeups-cars/sedan-side.png)

*sedan-side* · 99 draw calls · 218621 triangles · clock 15.50 · clear

![sedan-rear](closeups-cars/sedan-rear.png)

*sedan-rear* · 299 draw calls · 575411 triangles · clock 15.50 · clear

![sedan2-front](closeups-cars/sedan2-front.png)

*sedan2-front* · 147 draw calls · 274157 triangles · clock 15.50 · clear

![sedan2-side](closeups-cars/sedan2-side.png)

*sedan2-side* · 96 draw calls · 204847 triangles · clock 15.50 · clear

![sedan2-rear](closeups-cars/sedan2-rear.png)

*sedan2-rear* · 343 draw calls · 629642 triangles · clock 15.50 · clear

![sedan3-front](closeups-cars/sedan3-front.png)

*sedan3-front* · 138 draw calls · 247977 triangles · clock 15.50 · clear

![sedan3-side](closeups-cars/sedan3-side.png)

*sedan3-side* · 98 draw calls · 216875 triangles · clock 15.50 · clear

![sedan3-rear](closeups-cars/sedan3-rear.png)

*sedan3-rear* · 299 draw calls · 579876 triangles · clock 15.50 · clear

![suv-front](closeups-cars/suv-front.png)

*suv-front* · 147 draw calls · 274953 triangles · clock 15.50 · clear

![suv-side](closeups-cars/suv-side.png)

*suv-side* · 96 draw calls · 206191 triangles · clock 15.50 · clear

![suv-rear](closeups-cars/suv-rear.png)

*suv-rear* · 343 draw calls · 639489 triangles · clock 15.50 · clear

![police-front](closeups-cars/police-front.png)

*police-front* · 137 draw calls · 252687 triangles · clock 15.50 · clear

![police-side](closeups-cars/police-side.png)

*police-side* · 99 draw calls · 219415 triangles · clock 15.50 · clear

![police-rear](closeups-cars/police-rear.png)

*police-rear* · 299 draw calls · 591023 triangles · clock 15.50 · clear

![van-front](closeups-cars/van-front.png)

*van-front* · 146 draw calls · 273755 triangles · clock 15.50 · clear

![van-side](closeups-cars/van-side.png)

*van-side* · 95 draw calls · 204903 triangles · clock 15.50 · clear

![van-rear](closeups-cars/van-rear.png)

*van-rear* · 342 draw calls · 638301 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### closeups-fast

Sports cars close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![sports-front](closeups-fast/sports-front.png)

*sports-front* · 137 draw calls · 263946 triangles · clock 15.50 · clear

![sports-side](closeups-fast/sports-side.png)

*sports-side* · 99 draw calls · 216457 triangles · clock 15.50 · clear

![sports-rear](closeups-fast/sports-rear.png)

*sports-rear* · 299 draw calls · 552043 triangles · clock 15.50 · clear

![sports2-front](closeups-fast/sports2-front.png)

*sports2-front* · 147 draw calls · 261166 triangles · clock 15.50 · clear

![sports2-side](closeups-fast/sports2-side.png)

*sports2-side* · 96 draw calls · 204623 triangles · clock 15.50 · clear

![sports2-rear](closeups-fast/sports2-rear.png)

*sports2-rear* · 343 draw calls · 623741 triangles · clock 15.50 · clear

![sports3-front](closeups-fast/sports3-front.png)

*sports3-front* · 135 draw calls · 232458 triangles · clock 15.50 · clear

![sports3-side](closeups-fast/sports3-side.png)

*sports3-side* · 98 draw calls · 215563 triangles · clock 15.50 · clear

![sports3-rear](closeups-fast/sports3-rear.png)

*sports3-rear* · 299 draw calls · 572585 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### closeups-odd

Auto, bus, scooter and motorbike close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![auto-front](closeups-odd/auto-front.png)

*auto-front* · 137 draw calls · 258874 triangles · clock 15.50 · clear

![auto-side](closeups-odd/auto-side.png)

*auto-side* · 98 draw calls · 209666 triangles · clock 15.50 · clear

![auto-rear](closeups-odd/auto-rear.png)

*auto-rear* · 299 draw calls · 550403 triangles · clock 15.50 · clear

![bus-front](closeups-odd/bus-front.png)

*bus-front* · 150 draw calls · 280288 triangles · clock 15.50 · clear

![bus-side](closeups-odd/bus-side.png)

*bus-side* · 108 draw calls · 228875 triangles · clock 15.50 · clear

![bus-rear](closeups-odd/bus-rear.png)

*bus-rear* · 347 draw calls · 625827 triangles · clock 15.50 · clear

![scooter-front](closeups-odd/scooter-front.png)

*scooter-front* · 135 draw calls · 233890 triangles · clock 15.50 · clear

![scooter-side](closeups-odd/scooter-side.png)

*scooter-side* · 97 draw calls · 208353 triangles · clock 15.50 · clear

![scooter-rear](closeups-odd/scooter-rear.png)

*scooter-rear* · 296 draw calls · 546394 triangles · clock 15.50 · clear

![bike-front](closeups-odd/bike-front.png)

*bike-front* · 144 draw calls · 261148 triangles · clock 15.50 · clear

![bike-side](closeups-odd/bike-side.png)

*bike-side* · 94 draw calls · 194041 triangles · clock 15.50 · clear

![bike-rear](closeups-odd/bike-rear.png)

*bike-rear* · 340 draw calls · 618129 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### closeups-night

Four types under street lamps with their lights on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-night/taxi-front.png)

*taxi-front* · 141 draw calls · 266808 triangles · clock 21.50 · clear

![taxi-side](closeups-night/taxi-side.png)

*taxi-side* · 106 draw calls · 220457 triangles · clock 21.50 · clear

![taxi-rear](closeups-night/taxi-rear.png)

*taxi-rear* · 304 draw calls · 559347 triangles · clock 21.50 · clear

![police-front](closeups-night/police-front.png)

*police-front* · 144 draw calls · 259414 triangles · clock 21.50 · clear

![police-side](closeups-night/police-side.png)

*police-side* · 101 draw calls · 209497 triangles · clock 21.50 · clear

![police-rear](closeups-night/police-rear.png)

*police-rear* · 355 draw calls · 639894 triangles · clock 21.50 · clear

![auto-front](closeups-night/auto-front.png)

*auto-front* · 139 draw calls · 227162 triangles · clock 21.50 · clear

![auto-side](closeups-night/auto-side.png)

*auto-side* · 106 draw calls · 212614 triangles · clock 21.50 · clear

![auto-rear](closeups-night/auto-rear.png)

*auto-rear* · 304 draw calls · 577857 triangles · clock 21.50 · clear

![sedan-front](closeups-night/sedan-front.png)

*sedan-front* · 144 draw calls · 270813 triangles · clock 21.50 · clear

![sedan-side](closeups-night/sedan-side.png)

*sedan-side* · 101 draw calls · 207775 triangles · clock 21.50 · clear

![sedan-rear](closeups-night/sedan-rear.png)

*sedan-rear* · 354 draw calls · 645819 triangles · clock 21.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### handling-auto

Handling test for the auto: 0-60, 60-0, turning circle, slalom, full lock at top speed (lifts a wheel, stays up), then a full-lock flick at 60 km/h that does put it over, and righting it.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 26 draw calls · 95550 triangles · clock 16.00 · clear

![lifted](handling-auto/lifted.png)

*lifted* · 26 draw calls · 93579 triangles · clock 16.00 · clear

![over](handling-auto/over.png)

*over* · 26 draw calls · 93483 triangles · clock 16.00 · clear

Player at end: mode driving, (5008.81, -9056.55), 11.6 km/h, health 100, wanted 0, on road.

- ok: slalom at 40 km/h: lifts a wheel, peak roll under 30 degrees
- ok: full lock at top speed lifts a wheel but does not roll it
- ok: thrown from lock to lock at top speed it goes over
- ok: the player rocks it back onto its wheels
- ok: drive systems healthy

- console warn: `landmarks: no plot for causeway_block`

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 26 draw calls · 101620 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.33, -9074.35), 50.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 26 draw calls · 106194 triangles · clock 16.00 · clear

Player at end: mode driving, (5010.2, -9079.19), 47.3 km/h, health 100, wanted 0, on road.

- ok: the bus gets to 70 km/h
- ok: stays upright in the slalom
- ok: drive systems healthy

- console warn: `landmarks: no plot for causeway_block`

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 25 draw calls · 91060 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.64, -9074.83), 48.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

- console warn: `landmarks: no plot for causeway_block`

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 27 draw calls · 92618 triangles · clock 16.00 · clear

Player at end: mode driving, (5040.43, -9090.85), 69.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

- console warn: `landmarks: no plot for causeway_block`

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 25 draw calls · 99942 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.38, -9076.84), 55.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 26 draw calls · 102750 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.08, -9077.93), 56.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 25 draw calls · 101622 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.29, -9089.31), 64 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 27 draw calls · 100702 triangles · clock 16.00 · clear

Player at end: mode driving, (5059.44, -9062.54), 66.4 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 25 draw calls · 101566 triangles · clock 16.00 · clear

Player at end: mode driving, (5030.54, -9090.15), 68.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 26 draw calls · 102152 triangles · clock 16.00 · clear

Player at end: mode driving, (5023.84, -9079), 52.9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-sedan2

Standard handling test for the sedan2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan2/slalom.png)

*slalom* · 26 draw calls · 101998 triangles · clock 16.00 · clear

Player at end: mode driving, (5043.19, -9087.23), 72.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-sedan3

Standard handling test for the sedan3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan3/slalom.png)

*slalom* · 26 draw calls · 101318 triangles · clock 16.00 · clear

Player at end: mode driving, (5021.39, -9078.05), 53.5 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-sports2

Standard handling test for the sports2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports2/slalom.png)

*slalom* · 26 draw calls · 100128 triangles · clock 16.00 · clear

Player at end: mode driving, (5044.01, -9082.73), 70.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### handling-sports3

Standard handling test for the sports3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports3/slalom.png)

*slalom* · 26 draw calls · 99906 triangles · clock 16.00 · clear

Player at end: mode driving, (5053.32, -9070.2), 67.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

- console warn: `landmarks: no plot for causeway_block`

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 258 draw calls · 409288 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 269 draw calls · 532106 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 236 draw calls · 470580 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 276 draw calls · 534480 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 239 draw calls · 497266 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 266 draw calls · 553475 triangles · clock 17.00 · clear

Player at end: mode foot, (-476.31, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: F starts the entry sequence
- ok: seated and driving within 3 s
- ok: drives off
- ok: F starts the exit
- ok: back on foot
- ok: the car is empty

- console warn: `landmarks: no plot for causeway_block`

### pull-out

Carjack an occupied taxi: door, driver dragged out, drive off.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![reach](pull-out/reach.png)

*reach* · 268 draw calls · 538266 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 225 draw calls · 456300 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 250 draw calls · 503604 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 247 draw calls · 501864 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

- console warn: `landmarks: no plot for causeway_block`

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 308 draw calls · 652283 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 275 draw calls · 566979 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.51, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

- console warn: `landmarks: no plot for causeway_block`

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 19 draw calls · 79332 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 19 draw calls · 79332 triangles · clock 17.00 · clear

Player at end: mode foot, (5000, -9043.69), 0 km/h, health 100, wanted 0, on road.

- ok: still on foot
- ok: the mouse turns the camera

- console warn: `landmarks: no plot for causeway_block`

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 27 draw calls · 100092 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 27 draw calls · 100376 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 26 draw calls · 98546 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 25 draw calls · 99372 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 25 draw calls · 99448 triangles · clock 17.00 · clear

Player at end: mode foot, (5001.26, -9027.64), 0 km/h, health 30.71774897068446, wanted 0, on road.

- ok: the nose is crumpled
- ok: the car is a wreck

- console warn: `landmarks: no plot for causeway_block`

### breakable

A breakable street prop gives way instead of stopping the car.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

Player at end: mode driving, (5000, -9001.81), -0.1 km/h, health 100, wanted 0, on road.

- ok: onBreak called once
- ok: the car carries on
- ok: a nudge does not break it

- console warn: `landmarks: no plot for causeway_block`

### street-smash

Real street: a car at 60 km/h through a lamp post, a stall and a cart, pictured as they fall.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![lamp-falling](street-smash/lamp-falling.png)

*lamp-falling* · 137 draw calls · 313741 triangles · clock 17.00 · clear

![lamp-down](street-smash/lamp-down.png)

*lamp-down* · 121 draw calls · 255463 triangles · clock 17.00 · clear

![stall-falling](street-smash/stall-falling.png)

*stall-falling* · 329 draw calls · 719593 triangles · clock 17.00 · clear

![stall-down](street-smash/stall-down.png)

*stall-down* · 296 draw calls · 666992 triangles · clock 17.00 · clear

![cart-falling](street-smash/cart-falling.png)

*cart-falling* · 276 draw calls · 588560 triangles · clock 17.00 · clear

![bench-falling](street-smash/bench-falling.png)

*bench-falling* · 115 draw calls · 287519 triangles · clock 17.00 · clear

![bin-falling](street-smash/bin-falling.png)

*bin-falling* · 204 draw calls · 471857 triangles · clock 17.00 · clear

Player at end: mode driving, (-416.83, -110.21), 47.6 km/h, health 98.01315529204354, wanted 0, on Veer Nariman Road.

- ok: each prop is struck, gone from the collision world and seen lying

- console warn: `landmarks: no plot for causeway_block`

### hits-to-destroy

Head-on crashes into a wall at 60, 120 km/h and top speed: damage per crash, stages, and how many it takes.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![after-2](hits-to-destroy/after-2.png)

*after-2* · 26 draw calls · 98814 triangles · clock 17.00 · clear

![after-4](hits-to-destroy/after-4.png)

*after-4* · 28 draw calls · 100470 triangles · clock 17.00 · clear

![after-5](hits-to-destroy/after-5.png)

*after-5* · 27 draw calls · 100462 triangles · clock 17.00 · clear

![engine-fire](hits-to-destroy/engine-fire.png)

*engine-fire* · 29 draw calls · 100694 triangles · clock 17.00 · clear

Player at end: mode foot, (4998.81, -8992.4), 0 km/h, health 100, wanted 0, on road.

- ok: the engine burns before it goes up
- ok: a top-speed crash takes a quarter to a third of the health
- ok: five crashes at 120 leave it running, the sixth sets it alight
- ok: it explodes only after several seconds of fire

- console warn: `landmarks: no plot for causeway_block`

### street-props

Every small street object gives way at 50 km/h: 5-15 % of the speed, a little damage; a wall still stops the car.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

Player at end: mode driving, (5000, -9002.82), -8.4 km/h, health 89.23443859003746, wanted 0, on road.

- ok: every small prop gives way for 5-15 % of the speed and a little damage
- ok: a tree and a wall stop the car

- console warn: `landmarks: no plot for causeway_block`

### chase-cams

Chase camera framing by type, by night and in rain.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=18.6&weather=clear&manual=1&mute=1&nosave=1`

![chase-taxi](chase-cams/chase-taxi.png)

*chase-taxi* · 271 draw calls · 435722 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 317 draw calls · 577631 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 285 draw calls · 567836 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 285 draw calls · 546208 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 282 draw calls · 552224 triangles · clock 22.00 · rain

Player at end: mode driving, (-470.44, -138.27), 46.1 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### headlights-night

Dipped beams on the road at night: player car, traffic ahead braking and indicating.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![chase](headlights-night/chase.png)

*chase* · 276 draw calls · 437296 triangles · clock 21.50 · clear

![pools](headlights-night/pools.png)

*pools* · 264 draw calls · 515816 triangles · clock 21.50 · clear

![dusk](headlights-night/dusk.png)

*dusk* · 241 draw calls · 512407 triangles · clock 18.60 · clear

![noon](headlights-night/noon.png)

*noon* · 239 draw calls · 508091 triangles · clock 12.50 · clear

Player at end: mode driving, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### boat-gateway

Boats at the moorings; a launch run out from the Gateway, then the yacht.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=174,522,90&time=9.5&weather=clear&manual=1&mute=1&nosave=1`

![moored](boat-gateway/moored.png)

*moored* · 420 draw calls · 887492 triangles · clock 9.50 · clear

![moored-yacht](boat-gateway/moored-yacht.png)

*moored-yacht* · 370 draw calls · 944971 triangles · clock 9.50 · clear

![launch-hump](boat-gateway/launch-hump.png)

*launch-hump* · 135 draw calls · 512375 triangles · clock 9.50 · clear

![launch-plane](boat-gateway/launch-plane.png)

*launch-plane* · 65 draw calls · 282711 triangles · clock 9.50 · clear

![launch-turn](boat-gateway/launch-turn.png)

*launch-turn* · 73 draw calls · 290320 triangles · clock 9.50 · clear

![wake](boat-gateway/wake.png)

*wake* · 64 draw calls · 277506 triangles · clock 9.50 · clear

![launch-coast](boat-gateway/launch-coast.png)

*launch-coast* · 45 draw calls · 208954 triangles · clock 9.50 · clear

![yacht](boat-gateway/yacht.png)

*yacht* · 38 draw calls · 137115 triangles · clock 9.50 · clear

![yacht-bow](boat-gateway/yacht-bow.png)

*yacht-bow* · 335 draw calls · 804708 triangles · clock 9.50 · clear

Player at end: mode driving, (336.21, 515.85), 22.7 km/h, health 100, wanted 0, on water.

- ok: boats are moored
- ok: the launch gets up to speed
- ok: the bow lifts
- ok: way on after throttle off
- ok: the yacht makes way

- console warn: `landmarks: no plot for causeway_block`
- console warn: `BOATS [["boat",227,487,1.61,null],["boat",228,505,1.61,null],["boat",231,561,1.61,null],["boat",211,577,1.61,null],["boat",-725,-831,-2.41,null],["boat",-771,-872,-2.41,null],["yacht",239,496,1.61,4.300743233387549]]`

### fleet-perf

28 vehicles driving around the player: simulation cost and draw calls.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=20&weather=clear&mute=1&nosave=1`

![fleet](fleet-perf/fleet.png)

*fleet* · 72 draw calls · 271641 triangles · clock 20.00 · clear

Player at end: mode foot, (5000, -9000), 0 km/h, health 100, wanted 0, on road.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls
- ok: under 200k vehicle triangles in the main pass (near, wheels and far)

- console warn: `landmarks: no plot for causeway_block`
- console warn: `VEHTRIS {"ok":true,"stub":false,"error":null,"ms":0.486,"live":35,"awake":28,"drawCalls":36,"drawn":26,"near":7,"mid":18,"cap":71,"tris":137873,"spawned":35,"collisions":13,"crashes":5,"playerHits":0,"knocked":0,"explosi`

### fleet-28

28 vehicles in view, four abreast over 100 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet28](fleet-28/fleet28.png)

*fleet28* · 71 draw calls · 183926 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: 28 vehicles in view add under 250k triangles and 90 draw calls, shadows included

- console warn: `landmarks: no plot for causeway_block`
- console warn: `V28 {"tris":138404,"calls":52,"live":35}`

### fleet-64

64 vehicles in view, four abreast over 150 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet64](fleet-64/fleet64.png)

*fleet64* · 82 draw calls · 250835 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: G.vehicleCap is 64 on top of the moored boats
- ok: 64 vehicles in view add under 210k triangles and 90 draw calls, shadows included (28 cost 208k in round 3)

- console warn: `landmarks: no plot for causeway_block`
- console warn: `V64 {"tris":205313,"calls":63,"live":71,"ms":3.875,"programs":35}`
- console warn: `VEL {"updateMs":0.247,"frameMs":0.31}`

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 300 draw calls · 988036 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

- console warn: `landmarks: no plot for causeway_block`

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 279 draw calls · 969389 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 307 draw calls · 1061591 triangles · clock 18.58 · clear

Player at end: mode foot, (-494, -282.5), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 298 draw calls · 902981 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 270 draw calls · 932442 triangles · clock 21.18 · clear

Player at end: mode driving, (-488.83, -361.83), 24 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 292 draw calls · 1118468 triangles · clock 20.59 · rain

Player at end: mode driving, (2.19, -10.71), 10.5 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 343 draw calls · 1003057 triangles · clock 22.05 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 304 draw calls · 917986 triangles · clock 22.07 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 239 draw calls · 786119 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### lm-malabar-day

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-day/malabar.png)

*malabar* · 151 draw calls · 597407 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-malabar-night

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-night/malabar.png)

*malabar* · 185 draw calls · 729697 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-malabar-chowpatty-day

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-day/malabar-chowpatty.png)

*malabar-chowpatty* · 107 draw calls · 387450 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-malabar-chowpatty-night

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-night/malabar-chowpatty.png)

*malabar-chowpatty* · 141 draw calls · 457688 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-nariman-day

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-day/nariman.png)

*nariman* · 216 draw calls · 603815 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-nariman-night

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-night/nariman.png)

*nariman* · 189 draw calls · 565312 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-churchgate-day

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-day/churchgate.png)

*churchgate* · 372 draw calls · 1007357 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-churchgate-night

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-night/churchgate.png)

*churchgate* · 383 draw calls · 1057271 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-kalaghoda-day

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=12&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-day/kalaghoda.png)

*kalaghoda* · 306 draw calls · 1086074 triangles · clock 12.00 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-kalaghoda-night

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=20.5&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-night/kalaghoda.png)

*kalaghoda* · 285 draw calls · 1051849 triangles · clock 20.50 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-flora-day

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-day/flora.png)

*flora* · 354 draw calls · 1010587 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-flora-night

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-night/flora.png)

*flora* · 323 draw calls · 960248 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-wankhede-day

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-day/wankhede.png)

*wankhede* · 263 draw calls · 763230 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-wankhede-night

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-night/wankhede.png)

*wankhede* · 245 draw calls · 757585 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-university-day

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-day/university.png)

*university* · 204 draw calls · 752566 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-university-night

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-night/university.png)

*university* · 259 draw calls · 889359 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-horniman-day

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-day/horniman.png)

*horniman* · 148 draw calls · 625871 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-horniman-dusk

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-dusk/horniman.png)

*horniman* · 151 draw calls · 630570 triangles · clock 19.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-gateway-day

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-day/gateway.png)

*gateway* · 193 draw calls · 702900 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-gateway-night

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-night/gateway.png)

*gateway* · 228 draw calls · 819187 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-crawford-day

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=12&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-day/crawford.png)

*crawford* · 240 draw calls · 658121 triangles · clock 12.00 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-crawford-night

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=20.5&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-night/crawford.png)

*crawford* · 292 draw calls · 791228 triangles · clock 20.50 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-ballard-day

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-day/ballard.png)

*ballard* · 213 draw calls · 881007 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-ballard-night

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-night/ballard.png)

*ballard* · 177 draw calls · 748827 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-eros-day

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-day/eros.png)

*eros* · 191 draw calls · 810441 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-eros-night

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-night/eros.png)

*eros* · 188 draw calls · 795595 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-cst-day

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-day/cst.png)

*cst* · 255 draw calls · 954668 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-cst-night

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20.5&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-night/cst.png)

*cst* · 219 draw calls · 835218 triangles · clock 20.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-highcourt-day

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-day/highcourt.png)

*highcourt* · 212 draw calls · 759852 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-highcourt-night

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-night/highcourt.png)

*highcourt* · 215 draw calls · 744413 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-soona-day

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=12&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-day/soona.png)

*soona* · 352 draw calls · 1061646 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-soona-night

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-night/soona.png)

*soona* · 348 draw calls · 1075921 triangles · clock 20.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-wellington-day

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-day/wellington.png)

*wellington* · 342 draw calls · 1033518 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### lm-wellington-night

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-night/wellington.png)

*wellington* · 312 draw calls · 930625 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### lm-regal-day

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-day/regal.png)

*regal* · 204 draw calls · 855990 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### lm-regal-night

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-night/regal.png)

*regal* · 259 draw calls · 1061571 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### lm-nariman-near-day

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-day/nariman-near.png)

*nariman-near* · 187 draw calls · 668805 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-nariman-near-night

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-night/nariman-near.png)

*nariman-near* · 237 draw calls · 824117 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-gatehouse-day

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-day/gatehouse.png)

*gatehouse* · 126 draw calls · 480460 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-gatehouse-night

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-night/gatehouse.png)

*gatehouse* · 130 draw calls · 490684 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-taj-day

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=9&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-day/taj.png)

*taj* · 207 draw calls · 696175 triangles · clock 9.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-taj-night

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-night/taj.png)

*taj* · 255 draw calls · 848565 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-bmc-day

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-day/bmc.png)

*bmc* · 294 draw calls · 884632 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-bmc-night

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-night/bmc.png)

*bmc* · 304 draw calls · 930532 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-gateway-plaza-day

The Gateway from the plaza side.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=148.2,4.6,559.7,68,7,62&mute=1&nosave=1`

![gateway-plaza](lm-gateway-plaza-day/gateway-plaza.png)

*gateway-plaza* · 160 draw calls · 795043 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### lm-dnroad-day

Two arcaded Gothic blocks facing each other across D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=54,3.2,-124,28,8,70&mute=1&nosave=1`

![dnroad](lm-dnroad-day/dnroad.png)

*dnroad* · 299 draw calls · 993019 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-dnroad-night

Two arcaded Gothic blocks facing each other across D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=20.5&weather=clear&cam=54,3.2,-124,28,8,70&mute=1&nosave=1`

![dnroad](lm-dnroad-night/dnroad.png)

*dnroad* · 305 draw calls · 1009829 triangles · clock 20.50 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### lm-causeway-day

The arcaded corner block on Colaba Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=44,3.4,546,204,10,70&mute=1&nosave=1`

![causeway](lm-causeway-day/causeway.png)

*causeway* · 237 draw calls · 996073 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### lm-causeway-night

The arcaded corner block on Colaba Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=44,3.4,546,204,10,70&mute=1&nosave=1`

![causeway](lm-causeway-night/causeway.png)

*causeway* · 201 draw calls · 853368 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### lm-chowpatty-day

The beach: statue, giant wheel and the hill behind.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,5,-868,262,4,62&mute=1&nosave=1`

![chowpatty](lm-chowpatty-day/chowpatty.png)

*chowpatty* · 116 draw calls · 439119 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### lm-chowpatty-night

The beach: statue, giant wheel and the hill behind.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,5,-868,262,4,62&mute=1&nosave=1`

![chowpatty](lm-chowpatty-night/chowpatty.png)

*chowpatty* · 120 draw calls · 438808 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### soak-marine-drive

Sixty simulated seconds of streets at marine-drive: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=marine-drive&time=18.2&mute=1&nosave=1`

![marine-drive](soak-marine-drive/marine-drive.png)

*marine-drive* · 356 draw calls · 1059573 triangles · clock 19.20 · haze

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

- console warn: `landmarks: no plot for causeway_block`

### soak-cst

Sixty simulated seconds of streets at cst: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=cst&time=19&mute=1&nosave=1`

![cst](soak-cst/cst.png)

*cst* · 337 draw calls · 1374652 triangles · clock 20.00 · haze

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

- console warn: `landmarks: no plot for causeway_block`

### soak-causeway

Sixty simulated seconds of streets at causeway: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=causeway&time=18.6&mute=1&nosave=1`

![causeway](soak-causeway/causeway.png)

*causeway* · 245 draw calls · 976455 triangles · clock 19.60 · haze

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

- console warn: `landmarks: no plot for causeway_block`

### soak-regal

Sixty simulated seconds of streets at regal: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=regal&time=12&mute=1&nosave=1`

![regal](soak-regal/regal.png)

*regal* · 458 draw calls · 1398423 triangles · clock 13.00 · haze

Player at end: mode foot, (29.5, 371.92), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
- ok: people keep apart: never four within an arm of one spot
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- FAILED: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot, the standing player included
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

- console warn: `landmarks: no plot for causeway_block`

- **GATE FAILED**: assert failed: nothing sticks beyond 8 s and no jam has to be cleared by force

### soak-noon-ballard

Sixty simulated seconds of streets at ballard at noon: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=ballard&time=12.5&mute=1&nosave=1`

![noon-ballard](soak-noon-ballard/noon-ballard.png)

*noon-ballard* · 195 draw calls · 670351 triangles · clock 13.50 · haze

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

- console warn: `landmarks: no plot for causeway_block`

### noon-cst

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=cst&time=12&weather=clear&freeze=1&hud=0&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![noon](noon-cst/noon.png)

*noon* · 255 draw calls · 954088 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

- console warn: `landmarks: no plot for causeway_block`

### noon-flora

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=flora&time=12&weather=clear&freeze=1&hud=0&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![noon](noon-flora/noon.png)

*noon* · 315 draw calls · 908262 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

- console warn: `landmarks: no plot for causeway_block`

### noon-churchgate

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=churchgate&time=12&weather=clear&freeze=1&hud=0&cam=-252,5,-62,185,-4,66&mute=1&nosave=1`

![noon](noon-churchgate/noon.png)

*noon* · 252 draw calls · 949546 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

- console warn: `landmarks: no plot for causeway_block`

### noon-chowpatty

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=chowpatty&time=12&weather=clear&freeze=1&hud=0&cam=-690,7,-871,110,-6,66&mute=1&nosave=1`

![noon](noon-chowpatty/noon.png)

*noon* · 351 draw calls · 907600 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

- console warn: `landmarks: no plot for causeway_block`

### noon-marine-drive

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=marine-drive&time=12&weather=clear&freeze=1&hud=0&cam=-484,3,60,30,0,62&mute=1&nosave=1`

![noon](noon-marine-drive/noon.png)

*noon* · 401 draw calls · 1159067 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

- console warn: `landmarks: no plot for causeway_block`

### spawn-clearance

Nobody stands within 1.5 m of the player at boot, after a teleport or after a respawn, nor walks into them in the next two seconds.

URL: `/?manual=1&pos=marine-drive&time=12&mute=1&nosave=1`

![after-teleport](spawn-clearance/after-teleport.png)

*after-teleport* · 247 draw calls · 883952 triangles · clock 13.23 · haze

Player at end: mode foot, (165.09, -667.65), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: no pedestrian within 1.5 m at any spawn, respawn or teleport

- console warn: `landmarks: no plot for causeway_block`

### train-ride

Board a local at the western terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=churchgate&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride/platform.png)

*platform* · 348 draw calls · 954065 triangles · clock 12.51 · clear

![inside](train-ride/inside.png)

*inside* · 331 draw calls · 1066451 triangles · clock 13.08 · clear

![north-edge](train-ride/north-edge.png)

*north-edge* · 280 draw calls · 936511 triangles · clock 13.86 · clear

![back](train-ride/back.png)

*back* · 311 draw calls · 1049345 triangles · clock 15.12 · clear

Player at end: mode foot, (-304.7, -222.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

- console warn: `landmarks: no plot for causeway_block`

### train-ride-cst

Board a local at the central terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=cst&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride-cst/platform.png)

*platform* · 282 draw calls · 964767 triangles · clock 12.51 · clear

![inside](train-ride-cst/inside.png)

*inside* · 219 draw calls · 772988 triangles · clock 13.35 · clear

![north-edge](train-ride-cst/north-edge.png)

*north-edge* · 112 draw calls · 853344 triangles · clock 13.40 · clear

![back](train-ride-cst/back.png)

*back* · 319 draw calls · 1155187 triangles · clock 14.13 · clear

Player at end: mode foot, (254.77, -572.64), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

- console warn: `landmarks: no plot for causeway_block`

### trains

Local trains come in, stand at the platforms for at least 20 s and leave, at both termini.

URL: `/?manual=1&pos=churchgate&time=12&weather=clear&cam=-299,2.9,-153,357,-2,66&mute=1&nosave=1`

![churchgate](trains/churchgate.png)

*churchgate* · 270 draw calls · 804689 triangles · clock 15.33 · clear

![cab](trains/cab.png)

*cab* · 241 draw calls · 715999 triangles · clock 15.33 · clear

![cst](trains/cst.png)

*cst* · 293 draw calls · 608145 triangles · clock 15.34 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every train arrives, stands at least 20 s and departs

- console warn: `landmarks: no plot for causeway_block`

### signals

At a signal junction vehicles stop for red and go on green.

URL: `/?manual=1&pos=cst&time=15&mute=1&nosave=1`

Player at end: mode foot, (175.99, -408.05), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: vehicles queue at red and cross on green
- ok: next to nobody enters against a red (late amber excepted)

- console warn: `landmarks: no plot for causeway_block`

### roundabout

Flora Fountain: traffic circulates clockwise and leaves again.

URL: `/?manual=1&pos=flora&time=16&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least twenty vehicles went round in a minute
- ok: all of them clockwise

- console warn: `landmarks: no plot for causeway_block`

### peds-flee

Gunfire in a crowd: people run or cower, pigeons scatter, one star.

URL: `/?manual=1&pos=gateway&time=17.5&mute=1&nosave=1`

![panic](peds-flee/panic.png)

*panic* · 180 draw calls · 798508 triangles · clock 17.61 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 1, on P. J. Ramchandani Marg.

- ok: people flee or cower
- ok: pigeons take off
- ok: shots fired in public bring a star

- console warn: `landmarks: no plot for causeway_block`

### traffic-gunfire

Shots in the street: drivers stop short, back away, or leave the car and run; nobody cruises past.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![street](traffic-gunfire/street.png)

*street* · 265 draw calls · 966726 triangles · clock 17.28 · haze

Player at end: mode foot, (-31.55, 3.77), 0.3 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: nobody cruises within 40 m of the shots
- ok: some back away, some leave the car and run
- FAILED: and the street comes back to life

- console warn: `landmarks: no plot for causeway_block`

- **GATE FAILED**: assert failed: and the street comes back to life

### ped-hurt

Hitting and killing a pedestrian: reactions and events; a driver dragged out of a car reacts.

URL: `/?manual=1&pos=causeway&time=17&mute=1&nosave=1`

Player at end: mode foot, (44.83, 560.43), 0 km/h, health 88.3811269858852, wanted 1, on Colaba Causeway.

- ok: hit, then killed, with events
- ok: a driver pulled out of a car gets up and reacts

- console warn: `landmarks: no plot for causeway_block`

### wanted-arrest

One star: constables on foot come and arrest a player who stands still.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![arrest](wanted-arrest/arrest.png)

*arrest* · 277 draw calls · 1177366 triangles · clock 17.32 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: officers on foot, no cars at one star
- ok: the player is arrested
- ok: the slate is clean afterwards

- console warn: `landmarks: no plot for causeway_block`

### wanted-escape

Out of sight, the search winds down.

URL: `/?manual=1&pos=oval&time=15&mute=1&nosave=1`

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: searching, then clear
- ok: losing one star takes about 40 s, not a moment

- console warn: `landmarks: no plot for causeway_block`

### wanted-lethal-3

Standing still at 3 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-3](wanted-lethal-3/lethal-3.png)

*lethal-3* · 217 draw calls · 887989 triangles · clock 13.45 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 3, on Veer Nariman Road.

- ok: dead within 40 s of the first shot

- console warn: `landmarks: no plot for causeway_block`

### wanted-lethal-4

Standing still at 4 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-4](wanted-lethal-4/lethal-4.png)

*lethal-4* · 236 draw calls · 1098939 triangles · clock 13.49 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 4, on Veer Nariman Road.

- ok: dead within 20 s of the first shot

- console warn: `landmarks: no plot for causeway_block`

### wanted-lethal-5

Standing still at 5 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-5](wanted-lethal-5/lethal-5.png)

*lethal-5* · 266 draw calls · 1130670 triangles · clock 13.32 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 5, on Veer Nariman Road.

- ok: dead within 8 s of the first shot

- console warn: `landmarks: no plot for causeway_block`

### wanted-2

Two stars: officers hold fire on an unarmed player who stands still, and shoot at one who is armed.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: fire only at an armed or fleeing player

- console warn: `landmarks: no plot for causeway_block`

### small-hours

Three in the morning: a quiet city.

URL: `/?manual=1&pos=marine-drive&time=3&mute=1&nosave=1`

![small-hours](small-hours/small-hours.png)

*small-hours* · 270 draw calls · 467799 triangles · clock 3.17 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: few cars, few people, no cricket

- console warn: `landmarks: no plot for causeway_block`

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 263 draw calls · 1202956 triangles · clock 19.52 · haze

![chase-3](wanted-3/chase-3.png)

*chase-3* · 311 draw calls · 923496 triangles · clock 20.31 · haze

Player at end: mode driving, (94.01, -221.17), 61.2 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds
- ok: alive and still wanted for the picture
- ok: at the wheel: patrol cars ram

- console warn: `landmarks: no plot for causeway_block`

### wanted-5

Standing one's ground at 5 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-5](wanted-5/stars-5.png)

*stars-5* · 270 draw calls · 1144438 triangles · clock 19.52 · haze

![chase-5](wanted-5/chase-5.png)

*chase-5* · 349 draw calls · 1077565 triangles · clock 20.31 · haze

Player at end: mode driving, (45.95, -84.16), 38 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds
- ok: alive and still wanted for the picture
- ok: at the wheel: patrol cars ram

- console warn: `landmarks: no plot for causeway_block`

### wanted-chase

Four stars at the wheel: pursuit, an armed van and a roadblock ahead.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![chase](wanted-chase/chase.png)

*chase* · 320 draw calls · 1149323 triangles · clock 19.72 · haze

Player at end: mode driving, (93.23, -213.85), -1.5 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out
- ok: patrol cars ram

- console warn: `landmarks: no plot for causeway_block`

### cricket

Cricket on the Oval: bowler, batter and fielders play balls.

URL: `/?manual=1&pos=oval&time=16&cam=-120,3,150,290,-5,50&mute=1&nosave=1`

![oval](cricket/oval.png)

*oval* · 215 draw calls · 695466 triangles · clock 16.42 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: a match is being played

- console warn: `landmarks: no plot for causeway_block`

### gateway

The plaza, the boats and the launch.

URL: `/?manual=1&time=17.5&pos=gateway&cam=210,7,520,95,-8,60&mute=1&nosave=1`

![harbour](gateway/harbour.png)

*harbour* · 152 draw calls · 669603 triangles · clock 17.67 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: boats off the Gateway

- console warn: `landmarks: no plot for causeway_block`

### determinism-a

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

- console warn: `landmarks: no plot for causeway_block`

### determinism-b

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

- console warn: `landmarks: no plot for causeway_block`

### density-marine-drive

How many vehicles are within 100 m of the player at noon at marine-drive, and what they cost to simulate.

URL: `/?manual=1&pos=marine-drive&time=12&weather=clear&mute=1&nosave=1`

![marine-drive](density-marine-drive/marine-drive.png)

*marine-drive* · 298 draw calls · 901183 triangles · clock 12.67 · clear

Player at end: mode foot, (-480.1, -210.02), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

- console warn: `landmarks: no plot for causeway_block`

### density-flora

How many vehicles are within 100 m of the player at noon at flora, and what they cost to simulate.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![flora](density-flora/flora.png)

*flora* · 228 draw calls · 993602 triangles · clock 12.67 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

- console warn: `landmarks: no plot for causeway_block`

### density-cst

How many vehicles are within 100 m of the player at noon at cst, and what they cost to simulate.

URL: `/?manual=1&pos=cst&time=12&weather=clear&mute=1&nosave=1`

![cst](density-cst/cst.png)

*cst* · 219 draw calls · 1072308 triangles · clock 12.67 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

- console warn: `landmarks: no plot for causeway_block`

### keep-clear

A mission asks for a circle in the nearside lane to stay empty: nothing parks, sells or stops in it, traffic finds its way round, and it fills again afterwards.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![circle](keep-clear/circle.png)

*circle* · 323 draw calls · 1017031 triangles · clock 13.08 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing stops, parks or sells in the circle
- ok: the street past the circle still flows: nobody waits more than 4 s for the circle itself
- ok: released

- console warn: `landmarks: no plot for causeway_block`

### arrest-mission

While a mission says a fight is on, a constable standing next to the player makes no arrest; once it is over, they do.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

Player at end: mode busted, (-30, 1), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: no arrest for twenty seconds with a constable in reach
- ok: the arrest comes once the rule is lifted

- console warn: `landmarks: no plot for causeway_block`

### arrest-pinned

A car boxed in by a bus is not an excuse for an arrest; when the bus has gone, the constable makes it at the door.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

Player at end: mode busted, (-55.89, -18.63), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: no arrest while the car is pinned
- ok: the arrest is made at the car door

- console warn: `landmarks: no plot for causeway_block`

### people-lineup

Every outfit side by side on the promenade at noon, full figure, faces and backs.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![row-a](people-lineup/row-a.png)

*row-a* · 227 draw calls · 429830 triangles · clock 12.01 · clear

![row-b](people-lineup/row-b.png)

*row-b* · 255 draw calls · 866242 triangles · clock 12.02 · clear

![row-backs](people-lineup/row-backs.png)

*row-backs* · 228 draw calls · 842718 triangles · clock 12.02 · clear

![faces-a](people-lineup/faces-a.png)

*faces-a* · 186 draw calls · 433482 triangles · clock 12.03 · clear

![faces-b](people-lineup/faces-b.png)

*faces-b* · 207 draw calls · 467654 triangles · clock 12.04 · clear

![faces-c](people-lineup/faces-c.png)

*faces-c* · 186 draw calls · 449156 triangles · clock 12.05 · clear

![hand](people-lineup/hand.png)

*hand* · 161 draw calls · 427942 triangles · clock 12.06 · clear

![shoulder](people-lineup/shoulder.png)

*shoulder* · 191 draw calls · 399547 triangles · clock 12.07 · clear

![faces-close](people-lineup/faces-close.png)

*faces-close* · 207 draw calls · 483639 triangles · clock 12.07 · clear

![face-woman](people-lineup/face-woman.png)

*face-woman* · 184 draw calls · 383525 triangles · clock 12.08 · clear

![face-side](people-lineup/face-side.png)

*face-side* · 205 draw calls · 419113 triangles · clock 12.09 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### people-gaits

Walk, run, sprint and seated clips from the side.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![gaits](people-gaits/gaits.png)

*gaits* · 226 draw calls · 789344 triangles · clock 12.00 · clear

![seated](people-gaits/seated.png)

*seated* · 254 draw calls · 439284 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### people-street

The player and pedestrians on the promenade as played, noon.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&mute=1&nosave=1`

![noon](people-street/noon.png)

*noon* · 278 draw calls · 936392 triangles · clock 12.06 · clear

![noon-moving](people-street/noon-moving.png)

*noon-moving* · 314 draw calls · 1021679 triangles · clock 12.11 · clear

Player at end: mode foot, (-494, -267.8), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### people-crowd

The instanced crowd beyond 47 m through a long lens: it should read as the same people as the full characters.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0.3&hud=0&mute=1&nosave=1`

![crowd-long-lens](people-crowd/crowd-long-lens.png)

*crowd-long-lens* · 202 draw calls · 1500902 triangles · clock 12.07 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### people-street-night

The same at night under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&mute=1&nosave=1`

![night](people-street-night/night.png)

*night* · 312 draw calls · 1042180 triangles · clock 21.06 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### people-curves

Speed curves: walk, jog and sprint from rest and the stop after each.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&peds=0&traffic=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -294.32), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### people-sit

E sits on the sea wall; a movement key stands up again.

URL: `/?seed=1947&weather=clear&pos=promenade&time=18&traffic=0.5&mute=1&nosave=1`

![prompt](people-sit/prompt.png)

*prompt* · 107 draw calls · 575247 triangles · clock 18.05 · clear

![sitting](people-sit/sitting.png)

*sitting* · 111 draw calls · 568286 triangles · clock 18.10 · clear

![sitting-front](people-sit/sitting-front.png)

*sitting-front* · 284 draw calls · 1153105 triangles · clock 18.11 · clear

![stood-up](people-sit/stood-up.png)

*stood-up* · 118 draw calls · 578767 triangles · clock 18.14 · clear

Player at end: mode foot, (-498.77, -260.13), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: a movement key stands up on the footpath

- console warn: `landmarks: no plot for causeway_block`

### people-driver

The player at the wheel: side view, feet above the floor.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![driver-side](people-driver/driver-side.png)

*driver-side* · 63 draw calls · 226053 triangles · clock 12.03 · clear

![under-floor](people-driver/under-floor.png)

*under-floor* · 63 draw calls · 226053 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### people-respawn-camera

Camera after a real death and a real arrest, and in a narrow yard: full arm, clear of geometry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0.3&mute=1&nosave=1`

![respawn-hospital](people-respawn-camera/respawn-hospital.png)

*respawn-hospital* · 177 draw calls · 727155 triangles · clock 12.17 · clear

![respawn-police](people-respawn-camera/respawn-police.png)

*respawn-police* · 259 draw calls · 700024 triangles · clock 12.33 · clear

![narrow-yard](people-respawn-camera/narrow-yard.png)

*narrow-yard* · 224 draw calls · 857319 triangles · clock 12.35 · clear

Player at end: mode foot, (-240, -470), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: on foot on a footpath with a full camera arm after the hospital respawn
- ok: on foot on a footpath with a full camera arm after the police respawn
- ok: camera has room in a narrow yard

- console warn: `landmarks: no plot for causeway_block`

### people-boat

Boarding a moored boat from the jetty and stepping off again.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0.2&mute=1&nosave=1`

![aboard](people-boat/aboard.png)

*aboard* · 76 draw calls · 335112 triangles · clock 12.07 · clear

![ashore](people-boat/ashore.png)

*ashore* · 96 draw calls · 439250 triangles · clock 12.11 · clear

Player at end: mode foot, (226.91, 489.91), 0 km/h, health 100, wanted 1, on plaza.

- ok: F boards the boat
- ok: steps off on to land

- console warn: `landmarks: no plot for causeway_block`

### people-bust-camera

Arrested beside a car with constables close by, at night: the camera swings to an open view and people between are faded.

URL: `/?seed=1947&weather=haze&pos=ballard&time=20&traffic=0&peds=0.2&mute=1&nosave=1`

![bust](people-bust-camera/bust.png)

*bust* · 167 draw calls · 629695 triangles · clock 20.08 · haze

![respawn](people-bust-camera/respawn.png)

*respawn* · 208 draw calls · 741152 triangles · clock 20.17 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: the arrested player is in clear view
- ok: the player is in clear view after the respawn

- console warn: `landmarks: no plot for causeway_block`

### people-end-frames

The frame a mission ends on: at the wheel with traffic behind, just out of the car, and boxed in between parked cars.

URL: `/?seed=1947&weather=clear&pos=ballard&time=18&traffic=0&peds=0.2&veh=sedan&mute=1&nosave=1`

![inside-car](people-end-frames/inside-car.png)

*inside-car* · 282 draw calls · 828847 triangles · clock 18.05 · clear

![beside-car](people-end-frames/beside-car.png)

*beside-car* · 276 draw calls · 816960 triangles · clock 18.10 · clear

![boxed-in](people-end-frames/boxed-in.png)

*boxed-in* · 325 draw calls · 961266 triangles · clock 18.12 · clear

Player at end: mode foot, (365.22, -240.2), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: own car in clear view with a van on the bumper
- ok: clear view beside the car
- ok: clear view with a car right behind

- console warn: `landmarks: no plot for causeway_block`

### people-in-crowd

The player in the middle of a tight crowd.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&traffic=0.3&peds=0.4&mute=1&nosave=1`

![crowd](people-in-crowd/crowd.png)

*crowd* · 275 draw calls · 1250150 triangles · clock 17.06 · clear

![crowd-moving](people-in-crowd/crowd-moving.png)

*crowd-moving* · 295 draw calls · 1114602 triangles · clock 17.08 · clear

Player at end: mode foot, (-494, -262.01), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the player can be seen through the crowd

- console warn: `landmarks: no plot for causeway_block`

### people-train

Board a local at a platform with E, ride in the doorway, sit by the window and look from outside with C, get off with E.

URL: `/?seed=1947&weather=clear&pos=churchgate&time=9&traffic=0.3&peds=0.4&mute=1&nosave=1`

![riding](people-train/riding.png)

*riding* · 223 draw calls · 997647 triangles · clock 9.79 · clear

![seated](people-train/seated.png)

*seated* · 223 draw calls · 988153 triangles · clock 9.81 · clear

![outside](people-train/outside.png)

*outside* · 120 draw calls · 465921 triangles · clock 9.84 · clear

![off](people-train/off.png)

*off* · 227 draw calls · 1001046 triangles · clock 10.26 · clear

Player at end: mode foot, (-304.7, -209), 0 km/h, health 100, wanted 0, on plaza.

- ok: the Board prompt is offered and E boards
- ok: E gets off at the stop

- console warn: `landmarks: no plot for causeway_block`

### people-bench

Sitting on a bench heals slowly.

URL: `/?seed=1947&weather=clear&pos=promenade&time=10&traffic=0.2&peds=0.2&mute=1&nosave=1`

![bench](people-bench/bench.png)

*bench* · 128 draw calls · 471317 triangles · clock 10.13 · clear

Player at end: mode foot, (-496.46, -270.05), 0 km/h, health 67.57500000000059, wanted 0, on Marine Drive.

- ok: seated on the bench and healing

- console warn: `landmarks: no plot for causeway_block`

### people-far-shore

Leaving a boat out at sea is refused.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0&mute=1&nosave=1`

![refused](people-far-shore/refused.png)

*refused* · 39 draw calls · 133647 triangles · clock 12.05 · clear

Player at end: mode driving, (279.29, 515.91), 0 km/h, health 100, wanted 0, on water.

- ok: stays aboard far from land

- console warn: `landmarks: no plot for causeway_block`

### people-closeup-night

Faces, hands and cloth at 1 m and 3 m under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![one-metre](people-closeup-night/one-metre.png)

*one-metre* · 217 draw calls · 382354 triangles · clock 21.01 · clear

![three-metres](people-closeup-night/three-metres.png)

*three-metres* · 273 draw calls · 663822 triangles · clock 21.02 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### people-cst-night

Pedestrians close to the camera outside CST at night, from before the close-up builds arrive until after: whole bodies in every frame.

URL: `/?seed=1947&weather=clear&pos=cst&time=21&cam=160,2.2,-378,42,-8,60&hud=0&mute=1&nosave=1`

![cst-0](people-cst-night/cst-0.png)

*cst-0* · 244 draw calls · 1017783 triangles · clock 21.06 · clear

![cst-1](people-cst-night/cst-1.png)

*cst-1* · 257 draw calls · 1067295 triangles · clock 21.13 · clear

![cst-2](people-cst-night/cst-2.png)

*cst-2* · 298 draw calls · 1233419 triangles · clock 21.24 · clear

![cst-3](people-cst-night/cst-3.png)

*cst-3* · 291 draw calls · 1265696 triangles · clock 21.32 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### people-aim

Both hands on the pistol, shotgun and carbine, over the shoulder and from the side; then the relaxed carry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=15&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![rifle-behind](people-aim/rifle-behind.png)

*rifle-behind* · 207 draw calls · 394401 triangles · clock 15.05 · clear

![rifle-side](people-aim/rifle-side.png)

*rifle-side* · 243 draw calls · 673946 triangles · clock 15.07 · clear

![shotgun-behind](people-aim/shotgun-behind.png)

*shotgun-behind* · 195 draw calls · 398347 triangles · clock 15.09 · clear

![shotgun-side](people-aim/shotgun-side.png)

*shotgun-side* · 212 draw calls · 622436 triangles · clock 15.10 · clear

![pistol-behind](people-aim/pistol-behind.png)

*pistol-behind* · 214 draw calls · 425445 triangles · clock 15.12 · clear

![pistol-side](people-aim/pistol-side.png)

*pistol-side* · 243 draw calls · 673826 triangles · clock 15.14 · clear

![grip](people-aim/grip.png)

*grip* · 233 draw calls · 580160 triangles · clock 15.15 · clear

![grip-right](people-aim/grip-right.png)

*grip-right* · 84 draw calls · 236917 triangles · clock 15.16 · clear

![relaxed](people-aim/relaxed.png)

*relaxed* · 210 draw calls · 567365 triangles · clock 15.19 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: rifle: the player's bounding box is at most a sixth of the frame
- ok: shotgun: the player's bounding box is at most a sixth of the frame
- ok: pistol: the player's bounding box is at most a sixth of the frame

- console warn: `landmarks: no plot for causeway_block`

### people-aim-night

Aiming at night: the player keeps a readable shape.

URL: `/?seed=1947&weather=clear&pos=ballard&time=22&traffic=0&peds=0&mute=1&nosave=1`

![aim-night](people-aim-night/aim-night.png)

*aim-night* · 246 draw calls · 656146 triangles · clock 22.05 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### people-helmet

Riding a scooter: the helmet goes on with the riding pose.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=scooter&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![behind](people-helmet/behind.png)

*behind* · 232 draw calls · 453755 triangles · clock 12.04 · clear

![front](people-helmet/front.png)

*front* · 215 draw calls · 578185 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the rider wears a helmet

- console warn: `landmarks: no plot for causeway_block`

### people-roadblock-camera

Stopped with a car against the back bumper and one across the front: the chase camera rises over the roof.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![blocked](people-roadblock-camera/blocked.png)

*blocked* · 231 draw calls · 503303 triangles · clock 12.06 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the chase camera is not inside or against any car

- console warn: `landmarks: no plot for causeway_block`

### people-canopy-camera

The chase camera with a stall canopy between it and the car on DN Road (round 4 wanted-chase framing): the car stays in view.

URL: `/?seed=1947&weather=clear&pos=flora&time=19&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![behind](people-canopy-camera/behind.png)

*behind* · 347 draw calls · 693698 triangles · clock 19.01 · clear

![close](people-canopy-camera/close.png)

*close* · 179 draw calls · 747018 triangles · clock 19.02 · clear

![along](people-canopy-camera/along.png)

*along* · 354 draw calls · 791195 triangles · clock 19.03 · clear

Player at end: mode driving, (100.22, -228.06), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: behind: no canopy between the camera and the car
- ok: close: no canopy between the camera and the car
- ok: along: no canopy between the camera and the car

- console warn: `landmarks: no plot for causeway_block`

### people-recoil

The same rifle hold before a shot, at the kick, and taking a bullet while aiming.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![kick-and-flinch](people-recoil/kick-and-flinch.png)

*kick-and-flinch* · 220 draw calls · 387066 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the gun kicks and a bullet rocks the body

- console warn: `landmarks: no plot for causeway_block`

### people-crowd-budget

Triangles the instanced crowd costs at Regal Circle, per build, beside what the full figure would cost for everyone.

URL: `/?seed=1947&weather=clear&pos=regal&time=18&hud=0&mute=1&nosave=1`

![regal](people-crowd-budget/regal.png)

*regal* · 256 draw calls · 890135 triangles · clock 18.12 · clear

Player at end: mode foot, (29.5, 371.92), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: the crowd costs at most 110k triangles

- console warn: `landmarks: no plot for causeway_block`

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 194 draw calls · 539574 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 362 draw calls · 744840 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

- console warn: `landmarks: no plot for causeway_block`

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 193 draw calls · 539286 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 297 draw calls · 651144 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

- console warn: `landmarks: no plot for causeway_block`

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 192 draw calls · 539280 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 365 draw calls · 950677 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

- console warn: `landmarks: no plot for causeway_block`

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 195 draw calls · 540350 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 415 draw calls · 1101734 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

- console warn: `landmarks: no plot for causeway_block`

### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 194 draw calls · 540530 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 299 draw calls · 651868 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

- console warn: `landmarks: no plot for causeway_block`

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 357 draw calls · 900258 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

- console warn: `landmarks: no plot for causeway_block`

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 365 draw calls · 779607 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

- console warn: `landmarks: no plot for causeway_block`

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 288 draw calls · 838911 triangles · clock 20.00 · haze

Player at end: mode driving, (179.69, -531.27), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

- console warn: `landmarks: no plot for causeway_block`

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 325 draw calls · 779549 triangles · clock 20.00 · haze

Player at end: mode foot, (74.45, 216.79), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

- console warn: `landmarks: no plot for causeway_block`

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 249 draw calls · 706478 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

- console warn: `landmarks: no plot for causeway_block`

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 223 draw calls · 663757 triangles · clock 19.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 2, on grass.

- ok: pistol, shotgun and rifle all hit and hurt a person 12 m away
- ok: rates of fire differ: rifle > pistol > shotgun
- ok: an empty clip reloads by itself
- ok: punches land
- ok: an explosion damages vehicles nearby

- console warn: `landmarks: no plot for causeway_block`

### combat-shots-visual

Muzzle flash, tracers, aiming HUD and a hostile person, seen from beside the player.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20.5&pos=-178,120,90&mute=1&nosave=1`

![firing](combat-shots-visual/firing.png)

*firing* · 181 draw calls · 550951 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- console warn: `landmarks: no plot for causeway_block`

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 190 draw calls · 518463 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 92.39166666666654, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

- console warn: `landmarks: no plot for causeway_block`

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 170 draw calls · 495555 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 195 draw calls · 693059 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.45, 549.49), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

- console warn: `landmarks: no plot for causeway_block`

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 187 draw calls · 516514 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 118 draw calls · 428273 triangles · clock 20.00 · haze

Player at end: mode driving, (-42.51, 744.79), 0 km/h, health 100, wanted 0, on Colaba Market Road.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

- console warn: `landmarks: no plot for causeway_block`

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 147 draw calls · 566372 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 184 draw calls · 654269 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 418 draw calls · 984190 triangles · clock 21.50 · haze

Player at end: mode driving, (27.61, 130.31), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: three rivals, and they are racing
- ok: winning pays the prize

- console warn: `landmarks: no plot for causeway_block`

### races-routes

All three race routes: rivals complete a good part of each without help.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=regal&time=21&mute=1&nosave=1`

Player at end: mode foot, (36.87, 486.18), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: on every route at least two rivals reach the finish

- console warn: `landmarks: no plot for causeway_block`

### wasted

Health to zero: the screen, the fade, the hospital, the bill.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=churchgate&time=21&mute=1&nosave=1`

![wasted](wasted/wasted.png)

*wasted* · 310 draw calls · 554118 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 186 draw calls · 478608 triangles · clock 21.00 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

- console warn: `landmarks: no plot for causeway_block`

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 186 draw calls · 501498 triangles · clock 21.00 · haze

Player at end: mode foot, (64.47, 690.9), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: released at a police station, disarmed, fined ₹2,000, wanted level cleared

- console warn: `landmarks: no plot for causeway_block`

### save-load

Save and load round trip through an in-memory storage shim (nosave stays on).

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=gateway&time=22&mute=1&nosave=1`

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: cash, armour, weapons, stats, missions, position and time all come back
- ok: nosave=1 wrote nothing to localStorage

- console warn: `landmarks: no plot for causeway_block`

### hud-driving

HUD while driving with an objective, wanted level, armour and a weapon.

URL: `/?seed=1947&freeze=1&pos=flora&time=20.6&weather=clear&traffic=0.6&mute=1&nosave=1`

![hud-driving](hud-driving/hud-driving.png)

*hud-driving* · 284 draw calls · 1065205 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 248 draw calls · 1056104 triangles · clock 20.60 · clear

Player at end: mode driving, (-0.71, -9.66), 9.3 km/h, health 72, wanted 0, on Mahatma Gandhi Road.

- ok: PLAY systems together cost under 1 ms per step

- console warn: `landmarks: no plot for causeway_block`

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 271 draw calls · 911340 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 147 draw calls · 723857 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 181 draw calls · 838431 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 147 draw calls · 723857 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 147 draw calls · 723863 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 143 draw calls · 705074 triangles · clock 21.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: Esc pauses
- ok: P resumes
- ok: M opens the map
- ok: a click sets a waypoint and the GPS draws a route
- ok: M closes the map

- console warn: `landmarks: no plot for causeway_block`

### title

The title screen (skipped automatically in the harness; opened here by hand).

URL: `/?seed=1947&freeze=1&pos=marine-drive&time=19.4&mute=1&nosave=1`

![title](title/title.png)

*title* · 286 draw calls · 882107 triangles · clock 19.40 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: Enter starts the night

- console warn: `landmarks: no plot for causeway_block`

### hud-hidden

hud=0 hides everything.

URL: `/?seed=1947&freeze=1&hud=0&manual=1&pos=gateway&mute=1&nosave=1`

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the HUD is hidden

- console warn: `landmarks: no plot for causeway_block`

### audio-offline

mute=1 creates no AudioContext; the synthesis itself is rendered offline and measured.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no AudioContext exists with mute=1
- ok: every sound, engine and station renders non-silent finite audio
- ok: the stations differ in brightness
- ok: shotgun and explosion sources are tamed
- ok: shotgun and explosion sources are tamed
- ok: shotgun and explosion sources are tamed
- ok: nothing clips after the master chain, even four explosions at once
- ok: shotgun and explosion sources are tamed

- console warn: `landmarks: no plot for causeway_block`

### driven-m1

Hot Tiffin driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1/en-route-0.png)

*en-route-0* · 289 draw calls · 1014225 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 311 draw calls · 906488 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 311 draw calls · 906488 triangles · clock 20.00 · haze

Player at end: mode driving, (-311.77, -77.15), 6.5 km/h, health 57.792207869959384, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 231 draw calls · 831828 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 340 draw calls · 984542 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 340 draw calls · 984542 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.87, -81.76), 7.5 km/h, health 62.933039187933744, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m1-seed2026

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed2026/en-route-0.png)

*en-route-0* · 220 draw calls · 817135 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed2026/en-route-2.png)

*en-route-2* · 388 draw calls · 1077107 triangles · clock 20.00 · haze

![end](driven-m1-seed2026/end.png)

*end* · 388 draw calls · 1077107 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.74, -81.75), 6.6 km/h, health 68.01949539718923, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m2

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2/en-route-0.png)

*en-route-0* · 401 draw calls · 1164863 triangles · clock 20.00 · haze

![en-route-2](driven-m2/en-route-2.png)

*en-route-2* · 297 draw calls · 1101649 triangles · clock 20.00 · haze

![end](driven-m2/end.png)

*end* · 335 draw calls · 1197582 triangles · clock 20.00 · haze

Player at end: mode driving, (-468.59, -162.07), 0.1 km/h, health 56.83236865853065, wanted 0, on Marine Drive.

- FAILED: m2 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

- **GATE FAILED**: assert failed: m2 is passed by driving, with no teleports

### driven-m2-seed7

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed7/en-route-0.png)

*en-route-0* · 220 draw calls · 828008 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed7/en-route-2.png)

*en-route-2* · 280 draw calls · 865216 triangles · clock 20.00 · haze

![end](driven-m2-seed7/end.png)

*end* · 280 draw calls · 865216 triangles · clock 20.00 · haze

Player at end: mode driving, (-475.65, -58.17), 0 km/h, health 100, wanted 0, on Marine Drive.

- FAILED: m2 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

- **GATE FAILED**: assert failed: m2 is passed by driving, with no teleports

### driven-m2-seed2026

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed2026/en-route-0.png)

*en-route-0* · 462 draw calls · 1157091 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed2026/en-route-2.png)

*en-route-2* · 295 draw calls · 1021671 triangles · clock 20.00 · haze

![end](driven-m2-seed2026/end.png)

*end* · 310 draw calls · 1181714 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.93, -85.55), 5.8 km/h, health 97.426, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 348 draw calls · 1308451 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 157 draw calls · 825693 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 225 draw calls · 951824 triangles · clock 20.00 · haze

Player at end: mode driving, (38.92, 170.59), 7.5 km/h, health 50, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m3-seed7

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed7/en-route-0.png)

*en-route-0* · 283 draw calls · 1045248 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed7/en-route-2.png)

*en-route-2* · 221 draw calls · 965396 triangles · clock 20.00 · haze

![end](driven-m3-seed7/end.png)

*end* · 221 draw calls · 965396 triangles · clock 20.00 · haze

Player at end: mode driving, (38.9, 170.71), 6.5 km/h, health 62.55155686291214, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 325 draw calls · 1115395 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 270 draw calls · 1057729 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 270 draw calls · 1057729 triangles · clock 20.00 · haze

Player at end: mode driving, (38.91, 170.71), 6.2 km/h, health 50.70540694264036, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 158 draw calls · 775762 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 185 draw calls · 584945 triangles · clock 20.00 · haze

![end](driven-m4/end.png)

*end* · 185 draw calls · 584945 triangles · clock 20.00 · haze

Player at end: mode driving, (155.99, 692.95), 6.1 km/h, health 86.93240000000013, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 164 draw calls · 911001 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 211 draw calls · 696922 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 211 draw calls · 696922 triangles · clock 20.00 · haze

Player at end: mode driving, (153.52, 696.26), 5.2 km/h, health 87.06955000000012, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 153 draw calls · 881058 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 213 draw calls · 618785 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 213 draw calls · 618785 triangles · clock 20.00 · haze

Player at end: mode driving, (153.74, 696.12), 7.2 km/h, health 91.88059184923473, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m5

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5/en-route-0.png)

*en-route-0* · 395 draw calls · 1380367 triangles · clock 20.00 · haze

![en-route-2](driven-m5/en-route-2.png)

*en-route-2* · 227 draw calls · 824614 triangles · clock 20.00 · haze

![end](driven-m5/end.png)

*end* · 324 draw calls · 911463 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.33, -81.49), 7.8 km/h, health 50, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m5-seed7

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed7/en-route-0.png)

*en-route-0* · 413 draw calls · 1303350 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed7/en-route-2.png)

*en-route-2* · 197 draw calls · 967220 triangles · clock 20.00 · haze

![end](driven-m5-seed7/end.png)

*end* · 324 draw calls · 945223 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.38, -81.42), 6.2 km/h, health 50, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-m5-seed2026

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed2026/en-route-0.png)

*en-route-0* · 459 draw calls · 1488029 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed2026/en-route-2.png)

*en-route-2* · 208 draw calls · 871891 triangles · clock 20.00 · haze

![end](driven-m5-seed2026/end.png)

*end* · 346 draw calls · 996423 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.64, -81.51), 5.7 km/h, health 58.44490000000001, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

- console warn: `landmarks: no plot for causeway_block`

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.3&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 249 draw calls · 563982 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 385 draw calls · 857434 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 385 draw calls · 857434 triangles · clock 20.00 · haze

Player at end: mode foot, (447.79, -241.06), 0 km/h, health 100, wanted 2, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

- console warn: `landmarks: no plot for causeway_block`

### train-service

The passenger's side of the trains: ticket, prompt wording, arrival toast. Uses the real trains when present, else a stand-in that follows the contract in 13.1.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](train-service/platform.png)

*platform* · 313 draw calls · 732599 triangles · clock 11.00 · clear

![arrived](train-service/arrived.png)

*arrived* · 274 draw calls · 708345 triangles · clock 11.00 · clear

Player at end: mode foot, (-300, -168), 0 km/h, health 100, wanted 0, on rail.

- ok: prompts name the line and the station
- ok: one ticket, ten rupees, charged once
- ok: arrival toasts at both ends

- console warn: `landmarks: no plot for causeway_block`

### sit-prompt

PEOPLE's prompt (sit, board) is drawn by the HUD, and a mission prompt still wins over it.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=18.5&weather=clear&pos=promenade&mute=1&nosave=1`

![sit-prompt](sit-prompt/sit-prompt.png)

*sit-prompt* · 107 draw calls · 233465 triangles · clock 18.50 · clear

Player at end: mode foot, (-498.72, -260.27), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the HUD shows E Sit

- console warn: `landmarks: no plot for causeway_block`

### thunder-position

A lightning event places its thunder: the pan follows the bolt's bearing and the listener's view.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=22&weather=storm&pos=promenade&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the roll sits where the bolt struck, at the distance its delay implies

- console warn: `landmarks: no plot for causeway_block`

### responsive

HUD, job ticket, map and pause menu at 1920x1080, 1280x720, 1024x768, 640x360 and a tall window.

URL: `/?seed=1947&freeze=1&traffic=0.3&peds=0.3&time=20&pos=flora&mute=1&nosave=1`

![hud-1920x1080](responsive/hud-1920x1080.png)

*hud-1920x1080* · 235 draw calls · 849197 triangles · clock 20.00 · haze

![hud-1280x720](responsive/hud-1280x720.png)

*hud-1280x720* · 237 draw calls · 857003 triangles · clock 20.00 · haze

![hud-1024x768](responsive/hud-1024x768.png)

*hud-1024x768* · 255 draw calls · 877806 triangles · clock 20.00 · haze

![hud-640x360](responsive/hud-640x360.png)

*hud-640x360* · 239 draw calls · 880678 triangles · clock 20.00 · haze

![hud-600x900](responsive/hud-600x900.png)

*hud-600x900* · 186 draw calls · 732332 triangles · clock 20.00 · haze

![pause-600x900](responsive/pause-600x900.png)

*pause-600x900* · 186 draw calls · 732332 triangles · clock 20.00 · haze

![pause-640x360](responsive/pause-640x360.png)

*pause-640x360* · 282 draw calls · 993625 triangles · clock 20.00 · haze

![map-640x360](responsive/map-640x360.png)

*map-640x360* · 278 draw calls · 980199 triangles · clock 20.00 · haze

![map-1280x720](responsive/map-1280x720.png)

*map-1280x720* — station icons · 236 draw calls · 884596 triangles · clock 20.00 · haze

![ticket-640x360](responsive/ticket-640x360.png)

*ticket-640x360* · 278 draw calls · 991534 triangles · clock 20.00 · haze

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing off screen and nothing on top of anything else at any size

- console warn: `landmarks: no plot for causeway_block`

### train-ride

A real ride with key presses only: stand at an open doorway at Churchgate, press E, go out and back, press E.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![doorway](train-ride/doorway.png)

*doorway* · 243 draw calls · 455981 triangles · clock 11.00 · clear

![riding](train-ride/riding.png)

*riding* · 309 draw calls · 1020571 triangles · clock 11.00 · clear

![arrival](train-ride/arrival.png)

*arrival* · 221 draw calls · 715952 triangles · clock 11.00 · clear

![got-off](train-ride/got-off.png)

*got-off* · 273 draw calls · 763586 triangles · clock 11.00 · clear

Player at end: mode foot, (-304.7, -189.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: E boards, the prompt names the fare, ten rupees are charged once
- ok: the arrival is announced and E gets off at the platform

- console warn: `landmarks: no plot for causeway_block`

### respawn-all

Every hospital and police station: respawn on a footpath, camera at full arm, street chip fresh.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![last-station](respawn-all/last-station.png)

*last-station* · 180 draw calls · 529272 triangles · clock 13.00 · haze

Player at end: mode foot, (160.76, -692.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all eight respawns stand on an open footpath
- ok: the camera has room behind the player
- ok: the street chip names the street the player is on

- console warn: `landmarks: no plot for causeway_block`

### vada-pav

Every vada pav stall sells: E, 20 rupees, +25 health.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&mute=1&nosave=1`

![stall](vada-pav/stall.png)

*stall* · 255 draw calls · 732569 triangles · clock 11.00 · clear

![map-icons](vada-pav/map-icons.png)

*map-icons* · 255 draw calls · 732559 triangles · clock 11.00 · clear

Player at end: mode foot, (-488.89, -40.39), 0 km/h, health 75, wanted 0, on Marine Drive.

- ok: at least eight stalls sell a vada pav for 20 rupees and +25 health

- console warn: `landmarks: no plot for causeway_block`

### combat-feel

Player hit feedback, recoil and the death sequence.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![player-hit](combat-feel/player-hit.png)

*player-hit* · 181 draw calls · 562183 triangles · clock 12.00 · clear

![death-1](combat-feel/death-1.png)

*death-1* · 188 draw calls · 582619 triangles · clock 12.00 · clear

![death-2](combat-feel/death-2.png)

*death-2* · 149 draw calls · 501977 triangles · clock 12.00 · clear

Player at end: mode dead, (-178, 120), 0 km/h, health 0, wanted 0, on grass.

- ok: recoil climbs and settles back

- console warn: `landmarks: no plot for causeway_block`

### combat-rifle

Aimed rifle fire at a hostile 12 m away: first round, hits to kill, recoil in degrees, stagger, hit marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![hit-marker](combat-rifle/hit-marker.png)

*hit-marker* · 183 draw calls · 583555 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 1, on grass.

- ok: the first aimed round lands at 12 m
- ok: the rifle kills in four hits or fewer
- ok: the sight climbs 2 to 5 degrees and comes back

- console warn: `landmarks: no plot for causeway_block`

### marker-near

Standing in, and 25 m from, the story marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&weather=clear&mute=1&nosave=1`

![in-ring](marker-near/in-ring.png)

*in-ring* · 217 draw calls · 583361 triangles · clock 20.00 · clear

![from-26m](marker-near/from-26m.png)

*from-26m* · 293 draw calls · 797995 triangles · clock 20.00 · clear

Player at end: mode foot, (-338.28, -78.95), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### combat-cover

Cover: crouch behind a parked car with Q, get shot at, lean out to aim, fire back.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![in-cover](combat-cover/in-cover.png)

*in-cover* · 173 draw calls · 656993 triangles · clock 16.00 · clear

![under-fire](combat-cover/under-fire.png)

*under-fire* · 172 draw calls · 698706 triangles · clock 16.00 · clear

![return-fire](combat-cover/return-fire.png)

*return-fire* · 176 draw calls · 725911 triangles · clock 16.00 · clear

Player at end: mode foot, (111.05, -261.66), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: Q takes cover behind the car

- console warn: `landmarks: no plot for causeway_block`

### combat-punch

Bare hands: the wind-up, the blow landing, the man going down.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![wind-up](combat-punch/wind-up.png)

*wind-up* · 208 draw calls · 743464 triangles · clock 16.00 · clear

![contact](combat-punch/contact.png)

*contact* · 177 draw calls · 695824 triangles · clock 16.00 · clear

![down](combat-punch/down.png)

*down* · 182 draw calls · 665966 triangles · clock 16.00 · clear

Player at end: mode foot, (116.18, -267.86), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the punch lands

- console warn: `landmarks: no plot for causeway_block`

### play-stars-5

Five beacons on the HUD while the player is still on his feet.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.5&peds=0.4&time=21&weather=clear&pos=churchgate&mute=1&nosave=1`

![stars-5](play-stars-5/stars-5.png)

*stars-5* · 391 draw calls · 1027742 triangles · clock 21.00 · clear

Player at end: mode driving, (-268, -72), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: five stars and still at large

- console warn: `landmarks: no plot for causeway_block`

### out-cold-explosion

Killed by an explosion: the Out cold screen is dark and readable from the first frame.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=churchgate&mute=1&nosave=1`

![blast](out-cold-explosion/blast.png)

*blast* · 362 draw calls · 746756 triangles · clock 12.00 · clear

![out-cold](out-cold-explosion/out-cold.png)

*out-cold* · 322 draw calls · 692985 triangles · clock 12.00 · clear

Player at end: mode dead, (-268, -72), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### shop-stock

Counter goods of the three kinds of kiosk, close up.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![food](shop-stock/food.png)

*food* · 199 draw calls · 499743 triangles · clock 11.00 · clear

![arms](shop-stock/arms.png)

*arms* · 230 draw calls · 633052 triangles · clock 11.00 · clear

![garage](shop-stock/garage.png)

*garage* · 121 draw calls · 282877 triangles · clock 11.00 · clear

Player at end: mode foot, (-86.53, 548.81), 2.1 km/h, health 100, wanted 0, on Wodehouse Road.

- console warn: `landmarks: no plot for causeway_block`

### mission-cleanup

Keep-clear zones and the arrest rule are handed back when a job is failed, abandoned or passed.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.3&peds=0.2&time=20&pos=churchgate&mute=1&nosave=1`

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: zones released and arrest rule reset at every mission end

- console warn: `landmarks: no plot for causeway_block`

### mission-taxi-guard

Mission 1 taxi: put back when it vanishes or is shoved away; F takes it rather than a nearer car.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=churchgate&mute=1&nosave=1`

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the taxi comes back when it vanishes and when it is shoved away
- ok: F takes the mission taxi

- console warn: `landmarks: no plot for causeway_block`

### r-dawn

06:00 on the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=6&weather=clear&cam=-494,2.6,-180,2,2,60&mute=1&nosave=1`

![dawn](r-dawn/dawn.png)

*dawn* · 312 draw calls · 741484 triangles · clock 6.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-morning

09:00 at Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=9&weather=clear&cam=-34.4,5,49.1,35,-0.5,60&mute=1&nosave=1`

![morning](r-morning/morning.png)

*morning* · 361 draw calls · 1088635 triangles · clock 9.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### r-noon

12:30 on the promenade, on foot.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12.5&weather=clear&mute=1&nosave=1`

![noon](r-noon/noon.png)

*noon* · 303 draw calls · 1040731 triangles · clock 12.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-noon-cst

Noon at CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![noon-cst](r-noon-cst/noon-cst.png)

*noon-cst* · 264 draw calls · 1043202 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### r-dusk

The sea at the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](r-dusk/gateway-dusk.png)

*gateway-dusk* · 195 draw calls · 686090 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### r-sea-night

The Gateway at night: floodlit arch, its plaza and the water.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=21&weather=clear&cam=295.6,7,521.5,260,2.8,55&mute=1&nosave=1`

![gateway-night](r-sea-night/gateway-night.png)

*gateway-night* · 213 draw calls · 686917 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### r-rain-night

Wet road with traffic at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](r-rain-night/rain-night.png)

*rain-night* · 326 draw calls · 858827 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-rain-drive

A sedan in rain at Flora.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](r-rain-drive/rain-drive.png)

*rain-drive* · 292 draw calls · 1104596 triangles · clock 20.50 · rain

Player at end: mode driving, (-18.98, -3.01), 20.3 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### r-storm-noon

Storm at noon on the Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm-noon](r-storm-noon/storm-noon.png)

*storm-noon* · 186 draw calls · 764940 triangles · clock 12.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### r-foot-lamp

The player on foot at night under a street lamp.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22&weather=clear&mute=1&nosave=1`

![foot-lamp](r-foot-lamp/foot-lamp.png)

*foot-lamp* · 278 draw calls · 917780 triangles · clock 22.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-drive-night

Headlights on a dry road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&veh=taxi&time=22&weather=clear&mute=1&nosave=1`

![drive-night](r-drive-night/drive-night.png)

*drive-night* · 326 draw calls · 948938 triangles · clock 22.00 · clear

Player at end: mode driving, (-480.12, -224.17), 25.1 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-explosion

An explosion at 0.1, 0.5 and 1.5 s, close up, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=17.6&weather=clear&manual=1&traffic=0&cam=-474,2.4,-60,0,2,60&mute=1&nosave=1`

![boom-early](r-explosion/boom-early.png)

*boom-early* · 263 draw calls · 538372 triangles · clock 17.60 · clear

![boom-mid](r-explosion/boom-mid.png)

*boom-mid* · 268 draw calls · 589476 triangles · clock 17.60 · clear

![boom-smoke](r-explosion/boom-smoke.png)

*boom-smoke* · 280 draw calls · 641452 triangles · clock 17.60 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-effects

Every small effect in a row: blood, dust, debris, sparks, fire, muzzle flash, decals.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&manual=1&traffic=0&cam=-474,1.4,-61,0,-6,60&mute=1&nosave=1`

![effects](r-effects/effects.png)

*effects* · 291 draw calls · 552766 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-wall

Bullet holes on a wall, 2.5 m from it, in daylight.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=11&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![wall](r-wall/wall.png)

*wall* · 160 draw calls · 645102 triangles · clock 11.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### r-programs

Every shader program alive, with the objects that use it.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=21&weather=rain&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### r-storm-night

Storm at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-night/before.png)

*before* · 178 draw calls · 420749 triangles · clock 23.00 · storm

![flash](r-storm-night/flash.png)

*flash* · 234 draw calls · 889579 triangles · clock 23.00 · storm

![after](r-storm-night/after.png)

*after* · 232 draw calls · 877923 triangles · clock 23.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### r-storm-sea

Storm over the bay at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-sea/before.png)

*before* · 263 draw calls · 518894 triangles · clock 23.00 · storm

![flash](r-storm-sea/flash.png)

*flash* · 292 draw calls · 852549 triangles · clock 23.00 · storm

![after](r-storm-sea/after.png)

*after* · 293 draw calls · 857300 triangles · clock 23.00 · storm

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-tracers

Rifle fire crossing in front of the camera and from beside it, at dusk, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=haze&manual=1&traffic=0&mute=1&nosave=1`

![tracers](r-tracers/tracers.png)

*tracers* · 224 draw calls · 817679 triangles · clock 19.50 · haze

![tracers-2](r-tracers/tracers-2.png)

*tracers-2* · 186 draw calls · 720760 triangles · clock 19.50 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### r-explosion-night

The same explosion at night, where exposure is highest.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&manual=1&traffic=0&cam=-474,2.4,-54,0,2,60&mute=1&nosave=1`

![night-flash](r-explosion-night/night-flash.png)

*night-flash* · 291 draw calls · 577215 triangles · clock 21.50 · clear

![night-early](r-explosion-night/night-early.png)

*night-early* · 294 draw calls · 615764 triangles · clock 21.50 · clear

![night-mid](r-explosion-night/night-mid.png)

*night-mid* · 298 draw calls · 630433 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-close-day

Player close up by day: skin, cloth, contact shade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=9.5&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![face](r-close-day/face.png)

*face* · 150 draw calls · 319534 triangles · clock 9.50 · clear

![back](r-close-day/back.png)

*back* · 121 draw calls · 292162 triangles · clock 9.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### r-cars-street

Paint and glass in a street by day: the reflected skyline.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=taxi&time=10&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![car](r-cars-street/car.png)

*car* · 318 draw calls · 755110 triangles · clock 10.00 · clear

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 300 draw calls · 988032 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

- console warn: `landmarks: no plot for causeway_block`

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 125 draw calls · 551233 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

- console warn: `landmarks: no plot for causeway_block`

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 275 draw calls · 1065622 triangles · clock 19.17 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no time passes before the first step
- ok: 600 steps = 10.000 s
- ok: the clock advanced exactly 10 game minutes

- console warn: `landmarks: no plot for causeway_block`

### input-path

Real keyboard events reach the action map through the per-step sampler.

URL: `/?pos=oval&mute=1&nosave=1`

Player at end: mode foot, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: W + D held → forward and right down, steer +1, throttle +1
- ok: keys released
- ok: debug.teleport moves the player

- console warn: `landmarks: no plot for causeway_block`

### view-map-overview

The whole map from above, north up.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=18&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![overview](view-map-overview/overview.png)

*overview* · 331 draw calls · 1064209 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 325 draw calls · 657751 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 298 draw calls · 1020374 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 364 draw calls · 947594 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 225 draw calls · 777974 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 348 draw calls · 1139925 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 220 draw calls · 904664 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 283 draw calls · 773454 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 316 draw calls · 974656 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 275 draw calls · 901560 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- console warn: `landmarks: no plot for causeway_block`

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 208 draw calls · 892567 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 239 draw calls · 943109 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- console warn: `landmarks: no plot for causeway_block`

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 193 draw calls · 873506 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 332 draw calls · 940836 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 204 draw calls · 970573 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 314 draw calls · 905306 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 361 draw calls · 991151 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-499,4.5,-330,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 139 draw calls · 569660 triangles · clock 22.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### w-causeway

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![w-causeway](w-causeway/w-causeway.png)

*w-causeway* · 204 draw calls · 970607 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### w-bmc

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=19&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![w-bmc](w-bmc/w-bmc.png)

*w-bmc* · 281 draw calls · 773580 triangles · clock 19.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### w-storm

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=storm&cam=-476,2.2,60,352,2,62&mute=1&nosave=1`

![w-storm](w-storm/w-storm.png)

*w-storm* · 319 draw calls · 876625 triangles · clock 21.50 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### w-highcourt

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.6&weather=clear&cam=-178.9,6,77.3,82,4.8,62&mute=1&nosave=1`

![w-highcourt](w-highcourt/w-highcourt.png)

*w-highcourt* · 206 draw calls · 676137 triangles · clock 17.60 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### w-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.2&weather=clear&cam=438,34,-480,62,-12,62&mute=1&nosave=1`

![w-docks](w-docks/w-docks.png)

*w-docks* · 104 draw calls · 376141 triangles · clock 18.20 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### w-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=18.4&weather=clear&cam=-290,14,-150,350,-8,62&mute=1&nosave=1`

![w-rail](w-rail/w-rail.png)

*w-rail* · 297 draw calls · 870782 triangles · clock 18.40 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### w-taj

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=19.3&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![w-taj](w-taj/w-taj.png)

*w-taj* · 262 draw calls · 817067 triangles · clock 19.30 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### w-gateway

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.6&weather=clear&cam=142.1,3,522,105,8,62&mute=1&nosave=1`

![w-gateway](w-gateway/w-gateway.png)

*w-gateway* · 169 draw calls · 846014 triangles · clock 18.60 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### w-play

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=rain&mute=1&nosave=1`

![w-play](w-play/w-play.png)

*w-play* · 275 draw calls · 1013483 triangles · clock 19.50 · rain

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: spawn points, surfaces, edges and landmarks are registered

- console warn: `landmarks: no plot for causeway_block`

### w-low

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=27.8&weather=clear&q=low&mute=1&nosave=1`

![w-low](w-low/w-low.png)

*w-low* · 236 draw calls · 824926 triangles · clock 3.80 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### w-med

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.3&weather=clear&q=med&mute=1&nosave=1`

![w-med](w-med/w-med.png)

*w-med* · 341 draw calls · 1055612 triangles · clock 17.30 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c2-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-day](c2-causeway-day/c2-causeway-day.png)

*c2-causeway-day* · 191 draw calls · 864381 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### c2-causeway-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=39,1.7,540,270,3,60&mute=1&nosave=1`

![c2-causeway-shop](c2-causeway-shop/c2-causeway-shop.png)

*c2-causeway-shop* · 181 draw calls · 789684 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### c2-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-night](c2-causeway-night/c2-causeway-night.png)

*c2-causeway-night* · 247 draw calls · 1057231 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### c2-dn-road

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=62,1.75,-118,28,4,64&mute=1&nosave=1`

![c2-dn-road](c2-dn-road/c2-dn-road.png)

*c2-dn-road* · 327 draw calls · 1153563 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### c2-fort-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-60,1.7,-14,350,4,62&mute=1&nosave=1`

![c2-fort-shop](c2-fort-shop/c2-fort-shop.png)

*c2-fort-shop* · 347 draw calls · 1024459 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c2-marine

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-484,3,60,30,6,62&mute=1&nosave=1`

![c2-marine](c2-marine/c2-marine.png)

*c2-marine* · 365 draw calls · 1032528 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c2-wankhede

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-500,4,-250,30,5,64&mute=1&nosave=1`

![c2-wankhede](c2-wankhede/c2-wankhede.png)

*c2-wankhede* · 368 draw calls · 1168632 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c2-oval

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=12&weather=clear&cam=-215,2.2,200,30,-2,64&mute=1&nosave=1`

![c2-oval](c2-oval/c2-oval.png)

*c2-oval* · 366 draw calls · 897010 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- console warn: `landmarks: no plot for causeway_block`

### c2-churchgate-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![c2-churchgate-rail](c2-churchgate-rail/c2-churchgate-rail.png)

*c2-churchgate-rail* · 278 draw calls · 806195 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c2-cst-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=262,2.9,-505,0,-2,66&mute=1&nosave=1`

![c2-cst-rail](c2-cst-rail/c2-cst-rail.png)

*c2-cst-rail* · 246 draw calls · 768838 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### c2-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c2-docks](c2-docks/c2-docks.png)

*c2-docks* · 99 draw calls · 361592 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c2-regal

URL: `/?seed=1947&freeze=1&hud=0&pos=regal&time=12&weather=clear&cam=32,7,440,0,-12,64&mute=1&nosave=1`

![c2-regal](c2-regal/c2-regal.png)

*c2-regal* · 403 draw calls · 1104754 triangles · clock 12.00 · clear

Player at end: mode foot, (29.5, 371.92), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- console warn: `landmarks: no plot for causeway_block`

### c2-jetty

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=206,4.5,496,60,-10,66&mute=1&nosave=1`

![c2-jetty](c2-jetty/c2-jetty.png)

*c2-jetty* · 181 draw calls · 825453 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c2-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-690,4,-862,200,-8,64&mute=1&nosave=1`

![c2-chowpatty](c2-chowpatty/c2-chowpatty.png)

*c2-chowpatty* · 235 draw calls · 613268 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c2-bazaar

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=16&weather=clear&cam=40.5,1.7,556,215,-4,64&mute=1&nosave=1`

![c2-bazaar](c2-bazaar/c2-bazaar.png)

*c2-bazaar* · 231 draw calls · 899916 triangles · clock 16.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### c2-jetty-close

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=213,2.4,506,75,-10,64&mute=1&nosave=1`

![c2-jetty-close](c2-jetty-close/c2-jetty-close.png)

*c2-jetty-close* · 87 draw calls · 414812 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c2-wet

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=rain&cam=-489,2,-120,350,-4,62&mute=1&nosave=1`

![c2-wet](c2-wet/c2-wet.png)

*c2-wet* · 318 draw calls · 773601 triangles · clock 20.50 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c2-sea

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=216,9,520,95,-6,62&mute=1&nosave=1`

![c2-sea](c2-sea/c2-sea.png)

*c2-sea* · 87 draw calls · 361011 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c2-vadapav

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=45.6,1.75,-130.4,113,-6,58&mute=1&nosave=1`

![c2-vadapav](c2-vadapav/c2-vadapav.png)

*c2-vadapav* · 214 draw calls · 1028969 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- console warn: `landmarks: no plot for causeway_block`

### c2-spawn

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&mute=1&nosave=1`

![c2-spawn](c2-spawn/c2-spawn.png)

*c2-spawn* · 231 draw calls · 944320 triangles · clock 12.00 · clear

![c2-spawn-b](c2-spawn/c2-spawn-b.png)

*c2-spawn-b* · 186 draw calls · 793391 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### c3-sea-top

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-900,320,-100,180,-60,60&mute=1&nosave=1`

![c3-sea-top](c3-sea-top/c3-sea-top.png)

*c3-sea-top* · 64 draw calls · 218571 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c3-oval-top

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-215,190,140,0,-75,60&mute=1&nosave=1`

![c3-oval-top](c3-oval-top/c3-oval-top.png)

*c3-oval-top* · 111 draw calls · 465132 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c3-ballard

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=362,14,-392,330,-14,64&mute=1&nosave=1`

![c3-ballard](c3-ballard/c3-ballard.png)

*c3-ballard* · 288 draw calls · 797194 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c3-ships

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=640,14,-640,300,-3,62&mute=1&nosave=1`

![c3-ships](c3-ships/c3-ships.png)

*c3-ships* · 220 draw calls · 455544 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c3-dock-night

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=21&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c3-dock-night](c3-dock-night/c3-dock-night.png)

*c3-dock-night* · 84 draw calls · 261496 triangles · clock 21.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c3-marine-lanes

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-500,60,-60,20,-35,62&mute=1&nosave=1`

![c3-marine-lanes](c3-marine-lanes/c3-marine-lanes.png)

*c3-marine-lanes* · 312 draw calls · 955218 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c3-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c3-causeway-night](c3-causeway-night/c3-causeway-night.png)

*c3-causeway-night* · 204 draw calls · 904890 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### c4-overview

The whole map by day: lane grid, varied blocks, natural shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![c4-overview](c4-overview/c4-overview.png)

*c4-overview* · 337 draw calls · 1074471 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c4-girgaon-top

Girgaon blocks from the air.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=10&weather=clear&cam=-330,200,-640,20,-45,60&mute=1&nosave=1`

![c4-girgaon-top](c4-girgaon-top/c4-girgaon-top.png)

*c4-girgaon-top* · 191 draw calls · 465390 triangles · clock 10.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c4-colaba-shore

Colaba west shore: rocks, mud and mangroves.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=15&weather=clear&cam=-420,120,760,60,-28,62&mute=1&nosave=1`

![c4-colaba-shore](c4-colaba-shore/c4-colaba-shore.png)

*c4-colaba-shore* · 232 draw calls · 545831 triangles · clock 15.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- console warn: `landmarks: no plot for causeway_block`

### c4-gateway-dusk

Sea off the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320,9,517,280,0,55&mute=1&nosave=1`

![c4-gateway-dusk](c4-gateway-dusk/c4-gateway-dusk.png)

*c4-gateway-dusk* · 235 draw calls · 885366 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c4-rail

Railway corridor from a bridge.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,7,-160,355,-8,62&mute=1&nosave=1`

![c4-rail](c4-rail/c4-rail.png)

*c4-rail* · 301 draw calls · 901154 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c4-junction

Junction aprons and markings.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-262,17,-52,75,-34,62&mute=1&nosave=1`

![c4-junction](c4-junction/c4-junction.png)

*c4-junction* · 247 draw calls · 928436 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c4-trees

Street trees and median planting at eye level.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-479,2.4,-60,40,4,62&mute=1&nosave=1`

![c4-trees](c4-trees/c4-trees.png)

*c4-trees* · 401 draw calls · 1086961 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c4-forecourt

CST side forecourt that held a lone tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=13.5&weather=clear&cam=330,9,-395,200,-10,62&mute=1&nosave=1`

![c4-forecourt](c4-forecourt/c4-forecourt.png)

*c4-forecourt* · 313 draw calls · 1097138 triangles · clock 13.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- console warn: `landmarks: no plot for causeway_block`

### c4-train-window-cut

Eye of a passenger in the cutting: banks and city, not a wall.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-414,-3.5,-694,61,6,62&mute=1&nosave=1`

![c4-train-window-cut](c4-train-window-cut/c4-train-window-cut.png)

*c4-train-window-cut* · 245 draw calls · 643169 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c4-train-window-flat

Passenger eye on the level, looking across the fence.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,2.5,-440,60,3,62&mute=1&nosave=1`

![c4-train-window-flat](c4-train-window-flat/c4-train-window-flat.png)

*c4-train-window-flat* · 255 draw calls · 807066 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c4-train-window-ramp

Passenger eye where the line drops into the cutting.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-350,-2,-584,40,5,62&mute=1&nosave=1`

![c4-train-window-ramp](c4-train-window-ramp/c4-train-window-ramp.png)

*c4-train-window-ramp* · 242 draw calls · 706083 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- console warn: `landmarks: no plot for causeway_block`

### c5-marine-row

No two alike: the Marine Drive frontage from the bay.

URL: `/?seed=1947&freeze=1&hud=0&cam=-640,34,-130,95,-8,55&time=16&mute=1&nosave=1`

![c5-marine-row](c5-marine-row/c5-marine-row.png)

*c5-marine-row* · 232 draw calls · 651280 triangles · clock 16.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c5-azad

Azad Maidan at eye level: railings, trees, goal posts, varied fronts behind.

URL: `/?seed=1947&freeze=1&hud=0&cam=-60,3,-420,250,4,60&time=10&mute=1&nosave=1`

![c5-azad](c5-azad/c5-azad.png)

*c5-azad* · 218 draw calls · 831809 triangles · clock 10.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`

### c5-shops-3am

Causeway after closing time: a few lit shops only.

URL: `/?seed=1947&freeze=1&hud=0&cam=46,2.6,470,170,2,60&time=3&mute=1&nosave=1`

![c5-shops-3am](c5-shops-3am/c5-shops-3am.png)

*c5-shops-3am* · 225 draw calls · 783520 triangles · clock 3.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- console warn: `landmarks: no plot for causeway_block`


# Capture index — captures/round-4

- Captured: 2026-12-27T04:21:13.993Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 300, failed gates: 3
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| garage-day | drive | 331 | 708243 | stepped | – | 2.082 | 18 | 0 | 0 | pass |
| garage-new | drive | 356 | 717045 | stepped | – | 1.614 | 11 | 0 | 0 | pass |
| closeups-cars | drive | 314 | 592745 | stepped | – | 0.543 | 8 | 0 | 0 | pass |
| closeups-fast | drive | 313 | 572119 | stepped | – | 0.635 | 8 | 0 | 0 | pass |
| closeups-odd | drive | 317 | 591653 | stepped | – | 0.536 | 8 | 0 | 0 | pass |
| closeups-night | drive | 325 | 614966 | stepped | – | 0.532 | 8 | 0 | 0 | pass |
| handling-auto | drive | 239 | 94894 | 125 | 8.1 | 0.192 | 8 | 0 | 0 | pass |
| handling-taxi | drive | 239 | 101816 | 125 | 8.1 | 0.215 | 8 | 0 | 0 | pass |
| handling-bus | drive | 239 | 102322 | 125 | 8.1 | 0.201 | 8 | 0 | 0 | pass |
| handling-scooter | drive | 239 | 91624 | 125 | 8.1 | 0.197 | 8 | 0 | 0 | pass |
| handling-bike | drive | 239 | 90715 | 125 | 8.1 | 0.187 | 8 | 0 | 0 | pass |
| handling-hatch | drive | 239 | 101246 | 125 | 8.1 | 0.211 | 8 | 0 | 0 | pass |
| handling-sedan | drive | 239 | 102946 | 125 | 8.1 | 0.206 | 8 | 0 | 0 | pass |
| handling-suv | drive | 239 | 103630 | 125 | 8.1 | 0.192 | 8 | 0 | 0 | pass |
| handling-sports | drive | 239 | 99054 | 125 | 8.1 | 0.205 | 8 | 0 | 0 | pass |
| handling-police | drive | 239 | 102150 | 125 | 8.1 | 0.196 | 8 | 0 | 0 | pass |
| handling-van | drive | 239 | 102348 | 125 | 8.1 | 0.189 | 8 | 0 | 0 | pass |
| handling-sedan2 | drive | 239 | 102194 | 125 | 8.1 | 0.205 | 8 | 0 | 0 | pass |
| handling-sedan3 | drive | 239 | 101514 | 125 | 8.1 | 0.177 | 8 | 0 | 0 | pass |
| handling-sports2 | drive | 239 | 100260 | 125 | 8.1 | 0.207 | 8 | 0 | 0 | pass |
| handling-sports3 | drive | 239 | 100142 | 125 | 8.1 | 0.228 | 8 | 0 | 0 | pass |
| enter-exit | drive | 284 | 557361 | stepped | – | 0.157 | 8 | 0 | 0 | pass |
| pull-out | drive | 285 | 509309 | stepped | – | 0.283 | 8 | 2 | 0 | pass |
| bail-out | drive | 326 | 611274 | stepped | – | 0.288 | 8 | 0 | 0 | pass |
| on-foot | drive | 279 | 79528 | 125 | 8.1 | 0.245 | 7 | 0 | 0 | pass |
| crash-and-burn | drive | 27 | 100598 | stepped | – | 0.116 | 8 | 0 | 0 | pass |
| breakable | drive | 26 | 97618 | stepped | – | 0.177 | 8 | 0 | 0 | pass |
| chase-cams | drive | 288 | 561877 | stepped | – | 0.168 | 8 | 0 | 0 | pass |
| headlights-night | drive | 251 | 507607 | stepped | – | 0.648 | 12 | 0 | 0 | pass |
| boat-gateway | drive | 386 | 897089 | stepped | – | 0.533 | 8 | 0 | 0 | pass |
| fleet-perf | drive | 89 | 310455 | 125 | 8.1 | 0.607 | 35 | 0 | 0 | pass |
| fleet-28 | drive | 71 | 182818 | stepped | – | 0.97 | 35 | 0 | 0 | pass |
| fleet-64 | drive | 97 | 297115 | stepped | – | 0.434 | 71 | 0 | 0 | pass |
| play-default-start | integ | 317 | 1268197 | 123.5 | 16.1 | 3.187 | 70 | 204 | 0 | pass |
| play-walk-promenade | integ | 325 | 1271954 | 66.2 | 16.1 | 3.149 | 70 | 202 | 0 | pass |
| play-drive-taxi-night | integ | 302 | 1168544 | 64.9 | 16.1 | 3.423 | 70 | 174 | 0 | pass |
| play-drive-rain | integ | 277 | 1255640 | 62.5 | 22.7 | 2.812 | 70 | 116 | 0 | pass |
| play-police-siren | integ | 316 | 1180831 | 123.5 | 16.1 | 3.608 | 70 | 166 | 0 | pass |
| play-storm-causeway | integ | 269 | 810355 | 63.3 | 16.1 | 1.927 | 43 | 86 | 0 | pass |
| lm-malabar-day | landmarks | 168 | 698300 | 125 | 8.3 | 3.909 | 70 | 96 | 0 | pass |
| lm-malabar-night | landmarks | 177 | 785679 | 125 | 16 | 3.288 | 70 | 123 | 0 | pass |
| lm-malabar-chowpatty-day | landmarks | 128 | 666043 | 125 | 8.1 | 2.07 | 21 | 187 | 0 | pass |
| lm-malabar-chowpatty-night | landmarks | 135 | 674585 | 125 | 16 | 2.05 | 27 | 184 | 0 | pass |
| lm-nariman-day | landmarks | 204 | 711044 | 125 | 16 | 2.631 | 70 | 101 | 0 | pass |
| lm-nariman-night | landmarks | 200 | 713452 | 125 | 16.1 | 3.07 | 70 | 142 | 0 | pass |
| lm-churchgate-day | landmarks | 341 | 1226148 | 125 | 16 | 2.397 | 42 | 197 | 0 | pass |
| lm-churchgate-night | landmarks | 374 | 1262640 | 125 | 16 | 2.573 | 46 | 193 | 0 | pass |
| lm-kalaghoda-day | landmarks | 293 | 1177424 | 125 | 16 | 2.661 | 54 | 155 | 0 | pass |
| lm-kalaghoda-night | landmarks | 328 | 1304392 | 125 | 16 | 2.854 | 61 | 158 | 0 | pass |
| lm-flora-day | landmarks | 338 | 1152196 | 123.5 | 16.2 | 3.495 | 70 | 170 | 0 | pass |
| lm-flora-night | landmarks | 365 | 1247956 | 123.5 | 16.1 | 3.111 | 70 | 161 | 0 | pass |
| lm-wankhede-day | landmarks | 316 | 969980 | 125 | 16 | 2.869 | 70 | 147 | 0 | pass |
| lm-wankhede-night | landmarks | 343 | 1047628 | 125 | 16.1 | 3.127 | 70 | 178 | 0 | pass |
| lm-university-day | landmarks | 260 | 1056074 | 123.5 | 16.1 | 2.069 | 32 | 169 | 0 | pass |
| lm-university-night | landmarks | 280 | 1013502 | 123.5 | 16.1 | 1.967 | 32 | 129 | 0 | pass |
| lm-horniman-day | landmarks | 192 | 972740 | 125 | 16 | 2.109 | 29 | 146 | 0 | pass |
| lm-horniman-dusk | landmarks | 205 | 970588 | 125 | 16 | 2.198 | 33 | 146 | 0 | pass |
| lm-gateway-day | landmarks | 237 | 1000180 | 125 | 16 | 2.225 | 42 | 173 | 0 | pass |
| lm-gateway-night | landmarks | 255 | 1029490 | 125 | 16 | 2.259 | 42 | 186 | 0 | pass |
| lm-crawford-day | landmarks | 267 | 809297 | 125 | 16 | 2.101 | 37 | 145 | 0 | pass |
| lm-crawford-night | landmarks | 294 | 886754 | 125 | 16.1 | 2.254 | 42 | 146 | 0 | pass |
| lm-ballard-day | landmarks | 202 | 931968 | 125 | 16 | 2.811 | 67 | 143 | 0 | pass |
| lm-ballard-night | landmarks | 205 | 928644 | 123.5 | 16.1 | 3.086 | 70 | 143 | 0 | pass |
| lm-eros-day | landmarks | 241 | 1227562 | 123.5 | 16.1 | 3.314 | 70 | 217 | 0 | pass |
| lm-eros-night | landmarks | 244 | 1145453 | 123.5 | 16.1 | 2.883 | 70 | 161 | 0 | pass |
| lm-cst-day | landmarks | 247 | 1012325 | 125 | 16 | 2.713 | 69 | 158 | 0 | pass |
| lm-cst-night | landmarks | 260 | 1038869 | 125 | 16 | 2.956 | 70 | 162 | 0 | pass |
| lm-highcourt-day | landmarks | 262 | 1136438 | 125 | 16 | 2.285 | 41 | 200 | 0 | pass |
| lm-highcourt-night | landmarks | 283 | 1065924 | 125 | 16 | 2.254 | 41 | 140 | 0 | pass |
| lm-soona-day | landmarks | 361 | 1168605 | 125 | 16.1 | 2.773 | 70 | 108 | 0 | pass |
| lm-soona-night | landmarks | 390 | 1230180 | 123.5 | 16.2 | 3.17 | 70 | 137 | 0 | pass |
| lm-wellington-day | landmarks | 336 | 1187658 | 123.5 | 16 | 2.747 | 70 | 174 | 0 | pass |
| lm-wellington-night | landmarks | 360 | 1224016 | 125 | 16.1 | 3.17 | 70 | 174 | 0 | pass |
| lm-regal-day | landmarks | 240 | 1223267 | 122 | 16.1 | 2.757 | 50 | 173 | 0 | pass |
| lm-regal-night | landmarks | 252 | 1258689 | 123.5 | 16.1 | 2.81 | 51 | 170 | 0 | pass |
| lm-nariman-near-day | landmarks | 232 | 904114 | 122 | 16.3 | 2.923 | 70 | 145 | 0 | pass |
| lm-nariman-near-night | landmarks | 234 | 1001788 | 125 | 16.1 | 2.929 | 70 | 182 | 0 | pass |
| lm-gatehouse-day | landmarks | 170 | 741240 | 125 | 16 | 2.538 | 47 | 130 | 0 | pass |
| lm-gatehouse-night | landmarks | 174 | 767419 | 125 | 16.1 | 2.614 | 50 | 133 | 0 | pass |
| lm-taj-day | landmarks | 265 | 1001696 | 125 | 16 | 3.272 | 66 | 187 | 0 | pass |
| lm-taj-night | landmarks | 273 | 1041828 | 123.5 | 16.2 | 3.006 | 65 | 189 | 0 | pass |
| lm-bmc-day | landmarks | 326 | 1194006 | 125 | 16.1 | 3.001 | 70 | 176 | 0 | pass |
| lm-bmc-night | landmarks | 352 | 1224378 | 123.5 | 16.1 | 3.299 | 70 | 175 | 0 | pass |
| lm-gateway-plaza-day | landmarks | 198 | 1054078 | 125 | 16 | 1.944 | 22 | 179 | 0 | pass |
| lm-dnroad-day | landmarks | 325 | 1146803 | 123.5 | 16.1 | 2.318 | 66 | 87 | 0 | pass |
| lm-dnroad-night | landmarks | 345 | 1200094 | 123.5 | 16.1 | 2.382 | 67 | 96 | 0 | pass |
| lm-causeway-day | landmarks | 235 | 1080995 | 125 | 16.1 | 2.746 | 57 | 129 | 0 | pass |
| lm-causeway-night | landmarks | 239 | 1085145 | 123.5 | 16.1 | 2.901 | 61 | 130 | 0 | pass |
| lm-chowpatty-day | landmarks | 140 | 737513 | 125 | 16 | 2.143 | 21 | 187 | 0 | pass |
| lm-chowpatty-night | landmarks | 140 | 702547 | 125 | 8.1 | 2.102 | 27 | 184 | 0 | pass |
| soak-marine-drive | life | 341 | 1294877 | stepped | – | 3.617 | 70 | 203 | 0 | pass |
| soak-cst | life | 307 | 1393007 | stepped | – | 2.163 | 70 | 170 | 0 | pass |
| soak-causeway | life | 279 | 1077092 | stepped | – | 3.98 | 70 | 128 | 0 | pass |
| soak-regal | life | 445 | 1626166 | stepped | – | 1.26 | 43 | 176 | 0 | FAIL |
| soak-noon-ballard | life | 323 | 776083 | stepped | – | 3.569 | 65 | 128 | 0 | pass |
| noon-cst | life | 247 | 1008287 | 125 | 16 | 2.797 | 69 | 158 | 0 | pass |
| noon-flora | life | 338 | 1147538 | 125 | 16.1 | 3.125 | 70 | 170 | 0 | pass |
| noon-churchgate | life | 287 | 1273042 | 64.5 | 16.1 | 3.257 | 70 | 192 | 0 | pass |
| noon-chowpatty | life | 389 | 1143637 | 125 | 16.1 | 3.293 | 70 | 180 | 0 | pass |
| noon-marine-drive | life | 385 | 1214333 | 125 | 16.1 | 2.743 | 70 | 100 | 0 | pass |
| spawn-clearance | life | 453 | 881759 | stepped | – | 1.753 | 59 | 129 | 0 | pass |
| train-ride | life | 373 | 1339916 | stepped | – | 0.571 | 10 | 92 | 0 | pass |
| train-ride-cst | life | 312 | 1325458 | stepped | – | 0.785 | 41 | 123 | 0 | pass |
| trains | life | 316 | 1045631 | stepped | – | 4.039 | 26 | 204 | 0 | pass |
| signals | life | 305 | 1159214 | stepped | – | 1.922 | 68 | 176 | 0 | pass |
| roundabout | life | 335 | 1208030 | stepped | – | 1.807 | 63 | 180 | 0 | pass |
| peds-flee | life | 180 | 902991 | stepped | – | 2.727 | 24 | 173 | 0 | pass |
| ped-hurt | life | 239 | 1128052 | stepped | – | 2.127 | 56 | 167 | 0 | pass |
| wanted-arrest | life | 315 | 1440733 | stepped | – | 2.12 | 70 | 150 | 0 | pass |
| wanted-escape | life | 300 | 992320 | stepped | – | 1.37 | 38 | 154 | 0 | pass |
| wanted-lethal-3 | life | 314 | 1322128 | stepped | – | 3.12 | 64 | 198 | 0 | pass |
| wanted-lethal-4 | life | 323 | 1406972 | stepped | – | 3.139 | 58 | 195 | 0 | pass |
| wanted-lethal-5 | life | 318 | 1193930 | stepped | – | 3.937 | 60 | 187 | 0 | pass |
| wanted-2 | life | 326 | 1497880 | stepped | – | 2.514 | 64 | 213 | 0 | pass |
| small-hours | life | 239 | 479994 | stepped | – | 0.547 | 23 | 37 | 0 | FAIL |
| wanted-3 | life | 326 | 1387374 | stepped | – | 2.601 | 70 | 195 | 0 | pass |
| wanted-5 | life | 332 | 1066303 | stepped | – | 1.742 | 35 | 136 | 0 | pass |
| wanted-chase | life | 391 | 1227828 | stepped | – | 1.685 | 33 | 92 | 0 | FAIL |
| cricket | life | 211 | 840005 | stepped | – | 1.806 | 64 | 173 | 0 | pass |
| gateway | life | 148 | 687189 | stepped | – | 0.648 | 7 | 116 | 0 | pass |
| determinism-a | life | 282 | 1177282 | stepped | – | 2.299 | 70 | 173 | 0 | pass |
| determinism-b | life | 282 | 1177282 | stepped | – | 2.292 | 70 | 173 | 0 | pass |
| density-marine-drive | life | 330 | 1040170 | stepped | – | 1.924 | 70 | 154 | 0 | pass |
| density-flora | life | 313 | 1193399 | stepped | – | 2.07 | 64 | 180 | 0 | pass |
| density-cst | life | 290 | 1154315 | stepped | – | 1.795 | 66 | 174 | 0 | pass |
| keep-clear | life | 326 | 1156831 | stepped | – | 1.737 | 63 | 165 | 0 | pass |
| arrest-mission | life | 333 | 1515700 | stepped | – | 2.828 | 70 | 182 | 0 | pass |
| arrest-pinned | life | 326 | 1214303 | stepped | – | 2.531 | 70 | 207 | 0 | pass |
| people-lineup | people | 231 | 851569 | stepped | – | 0.126 | 7 | 0 | 0 | pass |
| people-gaits | people | 230 | 775543 | stepped | – | 1.016 | 7 | 0 | 0 | pass |
| people-street | people | 286 | 1140348 | 123.5 | 16.1 | 2.819 | 70 | 179 | 0 | pass |
| people-crowd | people | 267 | 1412829 | 122 | 16.1 | 1.704 | 28 | 165 | 0 | pass |
| people-street-night | people | 295 | 1362478 | 64.9 | 16.1 | 3.072 | 70 | 204 | 0 | pass |
| people-curves | people | 239 | 382491 | 125 | 8.1 | 0.24 | 7 | 0 | 0 | pass |
| people-sit | people | 355 | 1350668 | 125 | 16 | 2.504 | 42 | 179 | 0 | pass |
| people-driver | people | 236 | 236037 | 125 | 8.1 | 0.33 | 8 | 0 | 0 | pass |
| people-respawn-camera | people | 277 | 702673 | 125 | 16 | 0.607 | 7 | 30 | 0 | pass |
| people-boat | people | 361 | 466876 | 125 | 8.1 | 0.682 | 7 | 36 | 0 | pass |
| people-bust-camera | people | 284 | 706435 | 125 | 16.1 | 0.593 | 8 | 41 | 0 | pass |
| people-end-frames | people | 318 | 854159 | 65.8 | 16.1 | 0.679 | 10 | 41 | 0 | pass |
| people-in-crowd | people | 316 | 1401724 | 63.7 | 22.5 | 1.591 | 28 | 93 | 0 | pass |
| people-train | people | 379 | 1346689 | 62.9 | 16.1 | 0.982 | 19 | 82 | 0 | pass |
| people-bench | people | 266 | 604196 | 125 | 8.1 | 1.203 | 21 | 42 | 0 | pass |
| people-far-shore | people | 117 | 136511 | 125 | 8.1 | 0.427 | 7 | 0 | 0 | pass |
| people-closeup-night | people | 249 | 633607 | stepped | – | 0.258 | 7 | 0 | 0 | pass |
| people-cst-night | people | 328 | 1374338 | 64.1 | 16.2 | 2.7 | 70 | 174 | 0 | pass |
| people-aim | people | 293 | 658381 | 125 | 8.2 | 0.483 | 7 | 0 | 0 | pass |
| people-aim-night | people | 275 | 558810 | 123.5 | 16.3 | 0.498 | 7 | 0 | 0 | pass |
| people-helmet | people | 273 | 629848 | 125 | 15.7 | 0.413 | 8 | 0 | 0 | pass |
| people-roadblock-camera | people | 236 | 497272 | 125 | 15.9 | 0.404 | 10 | 0 | 0 | pass |
| mission-m1_delivery-pass | play | 362 | 607766 | stepped | – | 0.278 | 8 | 0 | 0 | pass |
| mission-m2_chase-pass | play | 384 | 552629 | stepped | – | 0.391 | 7 | 0 | 0 | pass |
| mission-m3_tail-pass | play | 397 | 969056 | stepped | – | 0.352 | 8 | 0 | 0 | pass |
| mission-m4_heist-pass | play | 411 | 1093382 | stepped | – | 0.544 | 8 | 0 | 0 | pass |
| mission-m5_finale-pass | play | 353 | 502573 | stepped | – | 0.554 | 7 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 357 | 888822 | stepped | – | 0.091 | 8 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 407 | 837022 | stepped | – | 0.196 | 7 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 324 | 799241 | stepped | – | 0.22 | 9 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 387 | 767886 | stepped | – | 0.833 | 9 | 1 | 0 | pass |
| mission-m5_finale-fail | play | 245 | 644820 | stepped | – | 0.453 | 7 | 0 | 0 | pass |
| combat-weapons | play | 245 | 676269 | stepped | – | 0.337 | 12 | 2 | 0 | pass |
| combat-shots-visual | play | 229 | 561896 | stepped | – | 0.606 | 7 | 0 | 0 | pass |
| pickups | play | 231 | 597174 | stepped | – | 0.441 | 7 | 0 | 0 | pass |
| shop-purchase | play | 241 | 662571 | stepped | – | 0.786 | 8 | 0 | 0 | pass |
| fare | play | 260 | 548582 | stepped | – | 0.468 | 8 | 1 | 0 | pass |
| race | play | 387 | 970522 | stepped | – | 0.482 | 8 | 0 | 0 | pass |
| races-routes | play | 398 | 677901 | stepped | – | 0.29 | 10 | 0 | 0 | pass |
| wasted | play | 283 | 526392 | stepped | – | 0.151 | 7 | 0 | 0 | pass |
| busted | play | 240 | 690850 | stepped | – | 0.251 | 7 | 0 | 0 | pass |
| save-load | play | 356 | 545907 | stepped | – | 1.619 | 7 | 0 | 0 | pass |
| hud-driving | play | 288 | 1412197 | 63.7 | 16.1 | 2.61 | 51 | 157 | 0 | pass |
| hud-foot | play | 288 | 1211524 | 123.5 | 16.1 | 3.882 | 70 | 204 | 0 | pass |
| menus | play | 178 | 924327 | 125 | 16 | 2.007 | 22 | 164 | 0 | pass |
| title | play | 320 | 1189455 | 65.8 | 16.1 | 2.236 | 70 | 189 | 0 | pass |
| hud-hidden | play | 149 | 667976 | stepped | – | 2.042 | 22 | 159 | 0 | pass |
| audio-offline | play | 208 | 342929 | stepped | – | 0.487 | 7 | 0 | 0 | pass |
| driven-m1 | play | 413 | 916864 | stepped | – | 0.934 | 19 | 64 | 0 | pass |
| driven-m1-seed7 | play | 429 | 972658 | stepped | – | 1.197 | 29 | 69 | 0 | pass |
| driven-m1-seed2026 | play | 421 | 993535 | stepped | – | 0.977 | 20 | 62 | 0 | pass |
| driven-m2 | play | 459 | 712167 | stepped | – | 0.829 | 17 | 61 | 0 | pass |
| driven-m2-seed7 | play | 455 | 838284 | stepped | – | 1.418 | 38 | 59 | 0 | pass |
| driven-m2-seed2026 | play | 465 | 845539 | stepped | – | 0.961 | 16 | 59 | 0 | pass |
| driven-m3 | play | 414 | 886066 | stepped | – | 1.04 | 22 | 58 | 0 | pass |
| driven-m3-seed7 | play | 423 | 928547 | stepped | – | 0.842 | 18 | 51 | 0 | pass |
| driven-m3-seed2026 | play | 418 | 1174060 | stepped | – | 0.99 | 16 | 51 | 0 | pass |
| driven-m4 | play | 396 | 901507 | stepped | – | 1.054 | 24 | 57 | 0 | pass |
| driven-m4-seed7 | play | 409 | 960069 | stepped | – | 1.016 | 22 | 59 | 0 | pass |
| driven-m4-seed2026 | play | 400 | 962860 | stepped | – | 1.099 | 27 | 57 | 0 | pass |
| driven-m5 | play | 476 | 981505 | stepped | – | 0.991 | 17 | 66 | 0 | pass |
| driven-m5-seed7 | play | 482 | 932990 | stepped | – | 0.949 | 17 | 71 | 0 | pass |
| driven-m5-seed2026 | play | 483 | 1021886 | stepped | – | 1.007 | 21 | 63 | 0 | pass |
| driven-yacht | play | 346 | 832505 | stepped | – | 1.435 | 15 | 64 | 0 | pass |
| train-service | play | 283 | 737556 | stepped | – | 0.515 | 7 | 0 | 0 | pass |
| sit-prompt | play | 107 | 228409 | stepped | – | 0.503 | 7 | 0 | 0 | pass |
| thunder-position | play | 211 | 350727 | stepped | – | 0.549 | 7 | 0 | 0 | pass |
| responsive | play | 323 | 1020164 | 125 | 16 | 0.082 | 30 | 61 | 0 | pass |
| train-ride | play | 337 | 1059486 | stepped | – | 0.115 | 7 | 0 | 0 | pass |
| respawn-all | play | 403 | 531490 | stepped | – | 0.109 | 7 | 0 | 0 | pass |
| vada-pav | play | 385 | 742914 | stepped | – | 1.355 | 7 | 0 | 0 | pass |
| combat-feel | play | 210 | 590222 | stepped | – | 0.211 | 7 | 0 | 0 | pass |
| marker-near | play | 291 | 767598 | stepped | – | 0.289 | 7 | 0 | 0 | pass |
| combat-cover | play | 326 | 624849 | stepped | – | 0.379 | 8 | 3 | 0 | pass |
| combat-punch | play | 292 | 635245 | stepped | – | 0.507 | 8 | 3 | 0 | pass |
| play-stars-5 | play | 397 | 1073285 | stepped | – | 2.075 | 26 | 81 | 0 | pass |
| out-cold-explosion | play | 334 | 703639 | stepped | – | 0.282 | 7 | 0 | 0 | pass |
| shop-stock | play | 225 | 551580 | stepped | – | 0.91 | 7 | 0 | 0 | pass |
| mission-cleanup | play | 385 | 808267 | stepped | – | 1.598 | 20 | 39 | 0 | pass |
| mission-taxi-guard | play | 360 | 750784 | stepped | – | 0.324 | 9 | 0 | 0 | pass |
| r-dawn | render | 309 | 833519 | 123.5 | 16.1 | 2.37 | 54 | 109 | 0 | pass |
| r-morning | render | 347 | 1216512 | 123.5 | 16.1 | 3.071 | 70 | 144 | 0 | pass |
| r-noon | render | 283 | 1168915 | 123.5 | 16 | 3.172 | 70 | 176 | 0 | pass |
| r-noon-cst | render | 258 | 1112254 | 123.5 | 16.2 | 2.814 | 70 | 156 | 0 | pass |
| r-dusk | render | 229 | 1027291 | 123.5 | 16.1 | 2.237 | 33 | 195 | 0 | pass |
| r-sea-night | render | 241 | 995687 | 125 | 16 | 2.245 | 33 | 204 | 0 | pass |
| r-rain-night | render | 336 | 960894 | 64.9 | 16.1 | 3.191 | 70 | 74 | 0 | pass |
| r-rain-drive | render | 297 | 1195628 | 62.9 | 16.2 | 2.66 | 70 | 115 | 0 | pass |
| r-storm-noon | render | 230 | 988908 | 62.5 | 16.1 | 2.383 | 48 | 115 | 0 | pass |
| r-foot-lamp | render | 287 | 1294251 | 122 | 16.4 | 2.863 | 70 | 184 | 0 | pass |
| r-drive-night | render | 311 | 1138094 | 123.5 | 16.1 | 3.148 | 70 | 170 | 0 | pass |
| r-explosion | render | 295 | 752063 | stepped | – | 1.016 | 7 | 130 | 0 | pass |
| r-effects | render | 292 | 673899 | stepped | – | 1.188 | 7 | 117 | 0 | pass |
| r-wall | render | 151 | 575223 | stepped | – | 0.566 | 7 | 0 | 0 | pass |
| r-programs | render | 286 | 997287 | 62.9 | 16.4 | 2.733 | 68 | 105 | 0 | pass |
| r-storm-night | render | 228 | 925424 | stepped | – | 1.861 | 43 | 81 | 0 | pass |
| r-storm-sea | render | 307 | 1037789 | stepped | – | 2.468 | 66 | 85 | 0 | pass |
| r-tracers | render | 265 | 956970 | stepped | – | 1.288 | 7 | 153 | 0 | pass |
| r-explosion-night | render | 298 | 759301 | stepped | – | 1.405 | 7 | 134 | 0 | pass |
| r-close-day | render | 206 | 309719 | stepped | – | 0.456 | 7 | 0 | 0 | pass |
| r-cars-street | render | 299 | 701215 | stepped | – | 0.402 | 8 | 0 | 0 | pass |
| boot-default | smoke | 315 | 1247403 | 120.5 | 16.3 | 3.044 | 70 | 204 | 0 | pass |
| seeded-url | smoke | 153 | 711177 | 123.5 | 16.1 | 1.457 | 15 | 88 | 0 | pass |
| manual-determinism | smoke | 274 | 1109681 | stepped | – | 2.219 | 70 | 150 | 0 | pass |
| input-path | smoke | 314 | 1174339 | 123.5 | 48 | 5.089 | 70 | 138 | 0 | pass |
| view-map-overview | views | 346 | 1260260 | 123.5 | 16.1 | 2.215 | 32 | 167 | 0 | pass |
| view-marine-drive-necklace | views | 324 | 852771 | 125 | 16.1 | 2.701 | 70 | 148 | 0 | pass |
| view-marine-drive-street | views | 301 | 1281604 | 122 | 16.3 | 3.736 | 70 | 192 | 0 | pass |
| view-marine-drive-rain | views | 321 | 948626 | 122 | 16.1 | 2.564 | 70 | 70 | 0 | pass |
| view-gateway | views | 229 | 1027291 | 123.5 | 16 | 2.318 | 33 | 195 | 0 | pass |
| view-taj | views | 339 | 1349963 | 125 | 16 | 3.667 | 68 | 192 | 0 | pass |
| view-cst | views | 269 | 1149678 | 125 | 16.1 | 3.418 | 70 | 159 | 0 | pass |
| view-bmc | views | 314 | 1100339 | 123.5 | 16 | 3.072 | 70 | 176 | 0 | pass |
| view-flora | views | 321 | 1206939 | 123.5 | 16.1 | 2.884 | 70 | 153 | 0 | pass |
| view-rajabai | views | 261 | 1034475 | 125 | 16 | 2.691 | 67 | 170 | 0 | pass |
| view-horniman | views | 206 | 1035857 | 123.5 | 16 | 1.971 | 38 | 159 | 0 | pass |
| view-kala-ghoda | views | 283 | 1168526 | 65.4 | 16.1 | 2.895 | 70 | 97 | 0 | pass |
| view-churchgate | views | 241 | 1211048 | 122 | 16.3 | 3.146 | 70 | 163 | 0 | pass |
| view-crawford | views | 296 | 1030671 | 122 | 16.4 | 3.144 | 54 | 147 | 0 | pass |
| view-causeway | views | 237 | 1241754 | 123.5 | 16 | 3.224 | 64 | 157 | 0 | pass |
| view-ballard | views | 335 | 1110443 | 63.7 | 16.1 | 3.541 | 70 | 154 | 0 | pass |
| view-chowpatty | views | 377 | 1233178 | 125 | 16 | 3.105 | 70 | 199 | 0 | pass |
| view-malabar-backdrop | views | 160 | 706362 | 125 | 16 | 2.491 | 65 | 128 | 0 | pass |
| w-causeway | world | 237 | 1239157 | 123.5 | 16 | 2.996 | 64 | 157 | 0 | pass |
| w-bmc | world | 310 | 1089029 | 125 | 16.1 | 2.955 | 70 | 174 | 0 | pass |
| w-storm | world | 341 | 1011661 | 62.9 | 16.4 | 2.611 | 70 | 86 | 0 | pass |
| w-highcourt | world | 260 | 1072105 | 125 | 16.1 | 2.305 | 40 | 184 | 0 | pass |
| w-docks | world | 103 | 326291 | 125 | 8.1 | 0.503 | 7 | 0 | 0 | pass |
| w-rail | world | 257 | 1061342 | 125 | 16 | 2.103 | 32 | 158 | 0 | pass |
| w-taj | world | 301 | 1099420 | 125 | 16.1 | 3.784 | 70 | 194 | 0 | pass |
| w-gateway | world | 203 | 1125157 | 123.5 | 16.1 | 2.342 | 29 | 188 | 0 | pass |
| w-play | world | 274 | 1156651 | 62.5 | 24 | 2.834 | 70 | 106 | 0 | pass |
| w-low | world | 231 | 859704 | 125 | 8.1 | 1.003 | 19 | 56 | 0 | pass |
| w-med | world | 369 | 1418452 | 122 | 16.1 | 3.209 | 45 | 191 | 0 | pass |
| c2-causeway-day | world | 224 | 1136186 | 123.5 | 16 | 2.961 | 50 | 159 | 0 | pass |
| c2-causeway-shop | world | 233 | 1173006 | 62.5 | 16.1 | 2.516 | 45 | 172 | 0 | pass |
| c2-causeway-night | world | 241 | 1169394 | 123.5 | 16.1 | 3.608 | 51 | 157 | 0 | pass |
| c2-dn-road | world | 299 | 1185456 | 123.5 | 16.1 | 2.544 | 57 | 100 | 0 | pass |
| c2-fort-shop | world | 355 | 1296883 | 120.5 | 16.3 | 2.848 | 39 | 200 | 0 | pass |
| c2-marine | world | 379 | 1220079 | 125 | 16 | 2.781 | 70 | 122 | 0 | pass |
| c2-wankhede | world | 335 | 1305570 | 123.5 | 16 | 3.223 | 70 | 192 | 0 | pass |
| c2-oval | world | 334 | 1111504 | 125 | 16.1 | 2.57 | 64 | 176 | 0 | pass |
| c2-churchgate-rail | world | 270 | 1057629 | 123.5 | 16 | 1.799 | 33 | 159 | 0 | pass |
| c2-cst-rail | world | 212 | 964087 | 125 | 16 | 1.701 | 30 | 150 | 0 | pass |
| c2-docks | world | 96 | 247296 | 125 | 8.1 | 0.461 | 7 | 0 | 0 | pass |
| c2-regal | world | 427 | 1440697 | 125 | 16.1 | 3.09 | 70 | 166 | 0 | pass |
| c2-jetty | world | 194 | 935717 | 125 | 16 | 1.289 | 8 | 116 | 0 | pass |
| c2-chowpatty | world | 233 | 699804 | 123.5 | 8.3 | 1.021 | 7 | 93 | 0 | pass |
| c2-bazaar | world | 227 | 1006598 | 123.5 | 16 | 2.989 | 56 | 120 | 0 | pass |
| c2-jetty-close | world | 108 | 585675 | 125 | 8.1 | 1.078 | 7 | 90 | 0 | pass |
| c2-wet | world | 287 | 799075 | 66.2 | 16.1 | 3.044 | 70 | 72 | 0 | pass |
| c2-sea | world | 102 | 472919 | 125 | 8.1 | 1.106 | 7 | 94 | 0 | pass |
| c2-vadapav | world | 213 | 1095244 | 123.5 | 16.1 | 2.091 | 33 | 92 | 0 | pass |
| c2-spawn | world | 225 | 1071413 | 123.5 | 16.1 | 2.761 | 48 | 168 | 0 | pass |
| c3-sea-top | world | 64 | 331578 | 125 | 8.1 | 3.085 | 62 | 103 | 0 | pass |
| c3-oval-top | world | 103 | 715986 | 125 | 8.1 | 3.296 | 70 | 190 | 0 | pass |
| c3-ballard | world | 288 | 962897 | 125 | 16 | 2.246 | 32 | 138 | 0 | pass |
| c3-ships | world | 189 | 437512 | 125 | 8.1 | 0.299 | 7 | 0 | 0 | pass |
| c3-dock-night | world | 101 | 332298 | 125 | 8.1 | 0.434 | 7 | 0 | 0 | pass |
| c3-marine-lanes | world | 333 | 1107008 | 123.5 | 16 | 2.998 | 70 | 95 | 0 | pass |
| c3-causeway-night | world | 241 | 1169394 | 125 | 16 | 2.958 | 51 | 157 | 0 | pass |
| c4-overview | world | 337 | 1222772 | 125 | 16.1 | 1.89 | 26 | 167 | 0 | pass |
| c4-girgaon-top | world | 187 | 648460 | 125 | 16 | 2.795 | 70 | 74 | 0 | pass |
| c4-colaba-shore | world | 229 | 497955 | 125 | 8.1 | 0.683 | 7 | 0 | 0 | pass |
| c4-gateway-dusk | world | 271 | 1243567 | 123.5 | 16 | 2.214 | 31 | 183 | 0 | pass |
| c4-rail | world | 255 | 1038614 | 125 | 8.5 | 1.69 | 32 | 154 | 0 | pass |
| c4-junction | world | 287 | 1236775 | 123.5 | 16.1 | 2.876 | 65 | 197 | 0 | pass |
| c4-trees | world | 357 | 1139328 | 123.5 | 16.3 | 2.917 | 70 | 106 | 0 | pass |
| c4-forecourt | world | 355 | 1343672 | 125 | 16.1 | 2.613 | 62 | 150 | 0 | pass |
| c4-train-window-cut | world | 228 | 727144 | 125 | 8.1 | 2.938 | 70 | 81 | 0 | pass |
| c4-train-window-flat | world | 299 | 1131042 | 125 | 16 | 2.076 | 34 | 147 | 0 | pass |
| c4-train-window-ramp | world | 252 | 957225 | 125 | 16 | 2.339 | 62 | 93 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 183 | seconds: 19.9; distanceM: 257.5; topKmh: 63.4; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.29; zeroTo100s: null |
| handling-auto | brake | 56 | seconds: 3.5; distanceM: 16.6; topKmh: 54.9; moved: true; modes: driving; fromKmh: 54.9; stopDistanceM: 15.7; stopSeconds: 2.07 |
| handling-auto | turn25 | 46 | seconds: 4.9; distanceM: 34.1; topKmh: 25.1; moved: true; modes: driving; yawRateDegS: 57.1; meanKmh: 24.9; radiusM: 7; maxRollDeg: 5.3 |
| handling-auto | slalom | 113 | seconds: 7; distanceM: 77.6; topKmh: 40; moved: true; modes: driving; maxRollDeg: 17.7; headingSwingDeg: 48.3; endKmh: 39.9 |
| handling-auto | full-lock | 73 | seconds: 4.5; distanceM: 66.5; topKmh: 57.8; moved: true; modes: driving; yawRateDegS: 25.7; meanKmh: 51.3; radiusM: 31.8; maxRollDeg: 16.3 |
| handling-auto | handbrake | 24 | seconds: 1.4; distanceM: 18.5; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 42.9; meanKmh: 28.6; radiusM: 10.6; maxRollDeg: 5 |
| handling-auto | liftoff-power | 20 | seconds: 1.2; distanceM: 20.6; topKmh: 64.6; moved: true; modes: driving; yawRateDegS: 42.4; meanKmh: 53.5; radiusM: 20.1; maxRollDeg: 16.7 |
| handling-auto | liftoff | 24 | seconds: 1.4; distanceM: 18; topKmh: 49; moved: true; modes: driving; yawRateDegS: 36.7; meanKmh: 27.1; radiusM: 11.8; maxRollDeg: 6.2 |
| handling-taxi | accel | 110 | seconds: 11.9; distanceM: 178.5; topKmh: 87.1; moved: true; modes: driving; zeroTo40s: 3.6; zeroTo60s: 5.98; zeroTo100s: null |
| handling-taxi | brake | 57 | seconds: 3.5; distanceM: 19.9; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 18.8; stopSeconds: 2.25 |
| handling-taxi | turn40 | 46 | seconds: 4.9; distanceM: 54.3; topKmh: 40; moved: true; modes: driving; yawRateDegS: 35.8; meanKmh: 39.6; radiusM: 17.6; maxRollDeg: 7.1 |
| handling-taxi | slalom | 113 | seconds: 7; distanceM: 88.7; topKmh: 46; moved: true; modes: driving; maxRollDeg: 9.7; headingSwingDeg: 65; endKmh: 45 |
| handling-taxi | handbrake | 25 | seconds: 1.5; distanceM: 20.4; topKmh: 59.2; moved: true; modes: driving; yawRateDegS: 47.2; meanKmh: 35; radiusM: 11.8; maxRollDeg: 8.5 |
| handling-taxi | liftoff-power | 20 | seconds: 1.2; distanceM: 21.7; topKmh: 65.1; moved: true; modes: driving; yawRateDegS: 31.1; meanKmh: 63.5; radiusM: 32.5; maxRollDeg: 8.8 |
| handling-taxi | liftoff | 25 | seconds: 1.5; distanceM: 22.8; topKmh: 62.9; moved: true; modes: driving; yawRateDegS: 36.6; meanKmh: 47.8; radiusM: 20.8; maxRollDeg: 7.7 |
| handling-bus | accel | 330 | seconds: 35.9; distanceM: 526; topKmh: 70.8; moved: true; modes: driving; zeroTo40s: 8.43; zeroTo60s: 16.97; zeroTo100s: null |
| handling-bus | brake | 57 | seconds: 3.5; distanceM: 26.4; topKmh: 54.6; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 26.4; stopSeconds: 3.48 |
| handling-bus | turn40 | 46 | seconds: 4.9; distanceM: 53.6; topKmh: 40; moved: true; modes: driving; yawRateDegS: 18.6; meanKmh: 39; radiusM: 33.3; maxRollDeg: 4.7 |
| handling-bus | slalom | 113 | seconds: 7; distanceM: 86.8; topKmh: 45; moved: true; modes: driving; maxRollDeg: 8.8; headingSwingDeg: 32.4; endKmh: 44.9 |
| handling-bus | handbrake | 25 | seconds: 1.5; distanceM: 21.2; topKmh: 59.4; moved: true; modes: driving; yawRateDegS: 20.6; meanKmh: 46.5; radiusM: 36; maxRollDeg: 7.8 |
| handling-bus | liftoff-power | 20 | seconds: 1.2; distanceM: 20.5; topKmh: 64.8; moved: true; modes: driving; yawRateDegS: 18.6; meanKmh: 62.5; radiusM: 53.3; maxRollDeg: 8.2 |
| handling-bus | liftoff | 25 | seconds: 1.5; distanceM: 22.5; topKmh: 61.5; moved: true; modes: driving; yawRateDegS: 19; meanKmh: 50.1; radiusM: 41.9; maxRollDeg: 6.5 |
| handling-scooter | accel | 110 | seconds: 11.9; distanceM: 171.6; topKmh: 76.4; moved: true; modes: driving; zeroTo40s: 3.25; zeroTo60s: 6.12; zeroTo100s: null |
| handling-scooter | brake | 57 | seconds: 3.5; distanceM: 17.1; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.7; stopSeconds: 1.86 |
| handling-scooter | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 37.8; meanKmh: 40; radiusM: 16.8; maxRollDeg: 37.5 |
| handling-scooter | slalom | 113 | seconds: 7; distanceM: 87.3; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 40.5; headingSwingDeg: 47.6; endKmh: 45 |
| handling-scooter | handbrake | 25 | seconds: 1.5; distanceM: 19.8; topKmh: 59; moved: true; modes: driving; yawRateDegS: 40.4; meanKmh: 31.5; radiusM: 12.4; maxRollDeg: 34.1 |
| handling-scooter | liftoff-power | 20 | seconds: 1.2; distanceM: 21.8; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 21.5; meanKmh: 65.2; radiusM: 48.2; maxRollDeg: 42 |
| handling-scooter | liftoff | 25 | seconds: 1.5; distanceM: 23.8; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 31.9; meanKmh: 52.2; radiusM: 26.1; maxRollDeg: 43.8 |
| handling-bike | accel | 110 | seconds: 11.9; distanceM: 287.3; topKmh: 129.2; moved: true; modes: driving; zeroTo40s: 1.87; zeroTo60s: 2.91; zeroTo100s: 6.13 |
| handling-bike | brake | 57 | seconds: 3.5; distanceM: 15.7; topKmh: 58.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13.5; stopSeconds: 1.61 |
| handling-bike | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 44.2; meanKmh: 40; radiusM: 14.4; maxRollDeg: 42 |
| handling-bike | slalom | 113 | seconds: 7; distanceM: 87.6; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 44.7; headingSwingDeg: 54.9; endKmh: 45 |
| handling-bike | handbrake | 24 | seconds: 1.5; distanceM: 18.5; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 48; meanKmh: 28.9; radiusM: 9.6; maxRollDeg: 37.5 |
| handling-bike | liftoff-power | 20 | seconds: 1.2; distanceM: 22.5; topKmh: 73.6; moved: true; modes: driving; yawRateDegS: 21.9; meanKmh: 70.9; radiusM: 51.5; maxRollDeg: 45.9 |
| handling-bike | liftoff | 24 | seconds: 1.5; distanceM: 26.7; topKmh: 74.1; moved: true; modes: driving; yawRateDegS: 33.7; meanKmh: 61.4; radiusM: 29; maxRollDeg: 49.8 |
| handling-hatch | accel | 110 | seconds: 11.9; distanceM: 208.7; topKmh: 106.6; moved: true; modes: driving; zeroTo40s: 3.29; zeroTo60s: 5.03; zeroTo100s: 10.49 |
| handling-hatch | brake | 57 | seconds: 3.5; distanceM: 18.3; topKmh: 59.3; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.3; stopSeconds: 1.82 |
| handling-hatch | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40; moved: true; modes: driving; yawRateDegS: 43.3; meanKmh: 39.9; radiusM: 14.7; maxRollDeg: 4.9 |
| handling-hatch | slalom | 112 | seconds: 6.9; distanceM: 86.9; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.6; headingSwingDeg: 50.1; endKmh: 44.9 |
| handling-hatch | handbrake | 25 | seconds: 1.5; distanceM: 18.7; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 46.8; meanKmh: 27.7; radiusM: 9.4; maxRollDeg: 3.4 |
| handling-hatch | liftoff-power | 20 | seconds: 1.2; distanceM: 21.8; topKmh: 67.8; moved: true; modes: driving; yawRateDegS: 20.9; meanKmh: 66.9; radiusM: 51; maxRollDeg: 5.4 |
| handling-hatch | liftoff | 25 | seconds: 1.5; distanceM: 25; topKmh: 67.9; moved: true; modes: driving; yawRateDegS: 37.6; meanKmh: 54.5; radiusM: 23.1; maxRollDeg: 5.3 |
| handling-sedan | accel | 111 | seconds: 12; distanceM: 230.4; topKmh: 122.7; moved: true; modes: driving; zeroTo40s: 3.23; zeroTo60s: 4.86; zeroTo100s: 8.74 |
| handling-sedan | brake | 57 | seconds: 3.5; distanceM: 18.4; topKmh: 59.3; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 14.8; stopSeconds: 1.74 |
| handling-sedan | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 41.5; meanKmh: 39.9; radiusM: 15.3; maxRollDeg: 4 |
| handling-sedan | slalom | 113 | seconds: 7; distanceM: 87.3; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 4.8; headingSwingDeg: 49.8; endKmh: 45 |
| handling-sedan | handbrake | 25 | seconds: 1.5; distanceM: 18.4; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 52.2; meanKmh: 28.5; radiusM: 8.7; maxRollDeg: 3.2 |
| handling-sedan | liftoff-power | 20 | seconds: 1.2; distanceM: 21.7; topKmh: 68.4; moved: true; modes: driving; yawRateDegS: 23.4; meanKmh: 67.7; radiusM: 46; maxRollDeg: 4.7 |
| handling-sedan | liftoff | 25 | seconds: 1.5; distanceM: 25.5; topKmh: 68.7; moved: true; modes: driving; yawRateDegS: 31; meanKmh: 56.6; radiusM: 29; maxRollDeg: 4.8 |
| handling-suv | accel | 110 | seconds: 11.9; distanceM: 226; topKmh: 111; moved: true; modes: driving; zeroTo40s: 2.83; zeroTo60s: 4.41; zeroTo100s: 9.62 |
| handling-suv | brake | 56 | seconds: 3.5; distanceM: 19.3; topKmh: 59; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 17.4; stopSeconds: 2.07 |
| handling-suv | turn40 | 46 | seconds: 4.9; distanceM: 54.8; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 32.5; meanKmh: 40; radiusM: 19.6; maxRollDeg: 5.6 |
| handling-suv | slalom | 112 | seconds: 7; distanceM: 87; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 7.5; headingSwingDeg: 44.7; endKmh: 45.1 |
| handling-suv | handbrake | 25 | seconds: 1.5; distanceM: 20.2; topKmh: 59.1; moved: true; modes: driving; yawRateDegS: 51.5; meanKmh: 35.9; radiusM: 11.1; maxRollDeg: 7 |
| handling-suv | liftoff-power | 20 | seconds: 1.2; distanceM: 22.3; topKmh: 71.6; moved: true; modes: driving; yawRateDegS: 15.1; meanKmh: 69.8; radiusM: 73.7; maxRollDeg: 7.4 |
| handling-suv | liftoff | 25 | seconds: 1.5; distanceM: 27; topKmh: 72; moved: true; modes: driving; yawRateDegS: 28.9; meanKmh: 59.9; radiusM: 33; maxRollDeg: 7.6 |
| handling-sports | accel | 110 | seconds: 11.9; distanceM: 401.6; topKmh: 197.2; moved: true; modes: driving; zeroTo40s: 1.68; zeroTo60s: 2.46; zeroTo100s: 4.19 |
| handling-sports | brake | 57 | seconds: 3.5; distanceM: 18.9; topKmh: 59; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 11.9; stopSeconds: 1.44 |
| handling-sports | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 48.6; meanKmh: 39.9; radiusM: 13.1; maxRollDeg: 2.3 |
| handling-sports | slalom | 113 | seconds: 7; distanceM: 87.3; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 2.6; headingSwingDeg: 57; endKmh: 45 |
| handling-sports | handbrake | 25 | seconds: 1.5; distanceM: 18.1; topKmh: 58.7; moved: true; modes: driving; yawRateDegS: 55.3; meanKmh: 25.4; radiusM: 7.3; maxRollDeg: 1.6 |
| handling-sports | liftoff-power | 20 | seconds: 1.2; distanceM: 22.1; topKmh: 69.1; moved: true; modes: driving; yawRateDegS: 30.8; meanKmh: 68.3; radiusM: 35.3; maxRollDeg: 2.8 |
| handling-sports | liftoff | 25 | seconds: 1.5; distanceM: 25.2; topKmh: 69.3; moved: true; modes: driving; yawRateDegS: 46.1; meanKmh: 54.4; radiusM: 18.8; maxRollDeg: 2.8 |
| handling-police | accel | 110 | seconds: 11.9; distanceM: 268.4; topKmh: 131; moved: true; modes: driving; zeroTo40s: 2.34; zeroTo60s: 3.49; zeroTo100s: 7.02 |
| handling-police | brake | 57 | seconds: 3.5; distanceM: 18.8; topKmh: 59; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.7; stopSeconds: 1.88 |
| handling-police | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 38.3; meanKmh: 40; radiusM: 16.6; maxRollDeg: 4.8 |
| handling-police | slalom | 112 | seconds: 6.9; distanceM: 87; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.8; headingSwingDeg: 48.5; endKmh: 45.1 |
| handling-police | handbrake | 24 | seconds: 1.4; distanceM: 18.8; topKmh: 59; moved: true; modes: driving; yawRateDegS: 52.5; meanKmh: 32.6; radiusM: 9.9; maxRollDeg: 4.6 |
| handling-police | liftoff-power | 20 | seconds: 1.2; distanceM: 22.7; topKmh: 76.1; moved: true; modes: driving; yawRateDegS: 14.9; meanKmh: 73.5; radiusM: 78.5; maxRollDeg: 5.6 |
| handling-police | liftoff | 25 | seconds: 1.5; distanceM: 28.8; topKmh: 76.8; moved: true; modes: driving; yawRateDegS: 32; meanKmh: 64; radiusM: 31.8; maxRollDeg: 6.2 |
| handling-van | accel | 184 | seconds: 20; distanceM: 383.6; topKmh: 103.1; moved: true; modes: driving; zeroTo40s: 3.98; zeroTo60s: 6.41; zeroTo100s: 17.99 |
| handling-van | brake | 56 | seconds: 3.5; distanceM: 19.9; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 19; stopSeconds: 2.26 |
| handling-van | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 32.2; meanKmh: 40; radiusM: 19.7; maxRollDeg: 6.4 |
| handling-van | slalom | 113 | seconds: 7; distanceM: 87.6; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 9.1; headingSwingDeg: 45.1; endKmh: 44.9 |
| handling-van | handbrake | 25 | seconds: 1.5; distanceM: 20.5; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 46.4; meanKmh: 35.2; radiusM: 12.1; maxRollDeg: 8.1 |
| handling-van | liftoff-power | 20 | seconds: 1.2; distanceM: 21.2; topKmh: 65.8; moved: true; modes: driving; yawRateDegS: 20.8; meanKmh: 65.3; radiusM: 49.9; maxRollDeg: 8.7 |
| handling-van | liftoff | 24 | seconds: 1.5; distanceM: 23.6; topKmh: 66; moved: true; modes: driving; yawRateDegS: 37.7; meanKmh: 53; radiusM: 22.4; maxRollDeg: 8.4 |
| handling-sedan2 | accel | 110 | seconds: 11.9; distanceM: 319.6; topKmh: 157.4; moved: true; modes: driving; zeroTo40s: 1.97; zeroTo60s: 3.04; zeroTo100s: 5.38 |
| handling-sedan2 | brake | 57 | seconds: 3.5; distanceM: 18.6; topKmh: 59.3; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 14.2; stopSeconds: 1.68 |
| handling-sedan2 | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 39.5; meanKmh: 39.9; radiusM: 16.1; maxRollDeg: 3.4 |
| handling-sedan2 | slalom | 113 | seconds: 7; distanceM: 87.5; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 4.1; headingSwingDeg: 49.6; endKmh: 45.1 |
| handling-sedan2 | handbrake | 25 | seconds: 1.5; distanceM: 19.3; topKmh: 59.3; moved: true; modes: driving; yawRateDegS: 54.2; meanKmh: 32.4; radiusM: 9.5; maxRollDeg: 3.3 |
| handling-sedan2 | liftoff-power | 20 | seconds: 1.2; distanceM: 22.2; topKmh: 71.7; moved: true; modes: driving; yawRateDegS: 23.6; meanKmh: 70.3; radiusM: 47.3; maxRollDeg: 4.3 |
| handling-sedan2 | liftoff | 25 | seconds: 1.5; distanceM: 26.7; topKmh: 72.1; moved: true; modes: driving; yawRateDegS: 31.2; meanKmh: 60.7; radiusM: 30.9; maxRollDeg: 4.4 |
| handling-sedan3 | accel | 111 | seconds: 12; distanceM: 193; topKmh: 101.1; moved: true; modes: driving; zeroTo40s: 3.8; zeroTo60s: 5.82; zeroTo100s: 11.76 |
| handling-sedan3 | brake | 57 | seconds: 3.5; distanceM: 19; topKmh: 59.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 16.8; stopSeconds: 1.93 |
| handling-sedan3 | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40; moved: true; modes: driving; yawRateDegS: 38.3; meanKmh: 39.9; radiusM: 16.6; maxRollDeg: 5.7 |
| handling-sedan3 | slalom | 113 | seconds: 7; distanceM: 87.5; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 6.6; headingSwingDeg: 46.8; endKmh: 44.9 |
| handling-sedan3 | handbrake | 25 | seconds: 1.5; distanceM: 18.9; topKmh: 59.2; moved: true; modes: driving; yawRateDegS: 45.5; meanKmh: 29.5; radiusM: 10.3; maxRollDeg: 4.8 |
| handling-sedan3 | liftoff-power | 20 | seconds: 1.2; distanceM: 21.7; topKmh: 66.8; moved: true; modes: driving; yawRateDegS: 19.3; meanKmh: 66.2; radiusM: 54.6; maxRollDeg: 6.5 |
| handling-sedan3 | liftoff | 25 | seconds: 1.5; distanceM: 24.8; topKmh: 67; moved: true; modes: driving; yawRateDegS: 30.2; meanKmh: 54.8; radiusM: 28.9; maxRollDeg: 6.6 |
| handling-sports2 | accel | 110 | seconds: 11.9; distanceM: 397.2; topKmh: 197.9; moved: true; modes: driving; zeroTo40s: 1.7; zeroTo60s: 2.45; zeroTo100s: 4.19 |
| handling-sports2 | brake | 57 | seconds: 3.5; distanceM: 18.9; topKmh: 59.2; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13; stopSeconds: 1.55 |
| handling-sports2 | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 45.6; meanKmh: 39.9; radiusM: 13.9; maxRollDeg: 2.9 |
| handling-sports2 | slalom | 113 | seconds: 7; distanceM: 87.3; topKmh: 45.5; moved: true; modes: driving; maxRollDeg: 3.2; headingSwingDeg: 54.8; endKmh: 44.9 |
| handling-sports2 | handbrake | 24 | seconds: 1.4; distanceM: 18.1; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 52; meanKmh: 26.9; radiusM: 8.2; maxRollDeg: 2 |
| handling-sports2 | liftoff-power | 20 | seconds: 1.2; distanceM: 22.2; topKmh: 69.8; moved: true; modes: driving; yawRateDegS: 27.7; meanKmh: 68.6; radiusM: 39.4; maxRollDeg: 3.4 |
| handling-sports2 | liftoff | 25 | seconds: 1.5; distanceM: 25.3; topKmh: 69.9; moved: true; modes: driving; yawRateDegS: 43.6; meanKmh: 55.6; radiusM: 20.3; maxRollDeg: 3.4 |
| handling-sports3 | accel | 110 | seconds: 11.9; distanceM: 341.3; topKmh: 164.3; moved: true; modes: driving; zeroTo40s: 1.81; zeroTo60s: 2.74; zeroTo100s: 4.85 |
| handling-sports3 | brake | 57 | seconds: 3.5; distanceM: 18.6; topKmh: 59.2; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13.4; stopSeconds: 1.57 |
| handling-sports3 | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 47; meanKmh: 39.9; radiusM: 13.5; maxRollDeg: 3.7 |
| handling-sports3 | slalom | 113 | seconds: 7; distanceM: 87.4; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 4.2; headingSwingDeg: 56.6; endKmh: 45 |
| handling-sports3 | handbrake | 25 | seconds: 1.5; distanceM: 18.7; topKmh: 58.9; moved: true; modes: driving; yawRateDegS: 50.6; meanKmh: 26.5; radiusM: 8.3; maxRollDeg: 2.6 |
| handling-sports3 | liftoff-power | 20 | seconds: 1.2; distanceM: 21.8; topKmh: 67.5; moved: true; modes: driving; yawRateDegS: 26.7; meanKmh: 66.8; radiusM: 39.8; maxRollDeg: 4.4 |
| handling-sports3 | liftoff | 25 | seconds: 1.5; distanceM: 24.1; topKmh: 67.8; moved: true; modes: driving; yawRateDegS: 55.3; meanKmh: 49.4; radiusM: 14.2; maxRollDeg: 4.1 |
| on-foot | run | 41 | seconds: 2.5; distanceM: 6.3; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.52 |
| on-foot | sprint | 49 | seconds: 3; distanceM: 15.9; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 5.3 |
| people-curves | walk | 37 | seconds: 2.5; distanceM: 3.2; topKmh: 5; moved: true; modes: foot; meanSpeedMs: 1.28 |
| people-curves | walk-stop | 14 | seconds: 0.9; distanceM: 0.1; topKmh: 4.6; moved: false; modes: foot; meanSpeedMs: 0.11 |
| people-curves | jog | 45 | seconds: 3; distanceM: 7.8; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.6 |
| people-curves | jog-stop | 18 | seconds: 1.2; distanceM: 0.6; topKmh: 11; moved: false; modes: foot; meanSpeedMs: 0.5 |
| people-curves | sprint | 51 | seconds: 3.5; distanceM: 16.6; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 4.74 |
| people-curves | sprint-stop | 22 | seconds: 1.5; distanceM: 1.7; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 1.13 |

## Scenarios

### garage-day

The eleven round 1 types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 257 draw calls · 632999 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 331 draw calls · 708243 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-new

Round 2 bodies: two saloons, a grand tourer and a roadster, by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=10.5&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-new/front.png)

*front* · 213 draw calls · 501230 triangles · clock 10.50 · clear

![rear](garage-new/rear.png)

*rear* · 356 draw calls · 717045 triangles · clock 10.50 · clear

![side](garage-new/side.png)

*side* · 162 draw calls · 431943 triangles · clock 10.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: repair() and respray() restore the car
- ok: every type has a traffic weight

### closeups-cars

Each saloon, hatch, SUV and the police jeep from front, side and rear by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-cars/taxi-front.png)

*taxi-front* · 132 draw calls · 254356 triangles · clock 15.50 · clear

![taxi-side](closeups-cars/taxi-side.png)

*taxi-side* · 96 draw calls · 198775 triangles · clock 15.50 · clear

![taxi-rear](closeups-cars/taxi-rear.png)

*taxi-rear* · 270 draw calls · 526244 triangles · clock 15.50 · clear

![hatch-front](closeups-cars/hatch-front.png)

*hatch-front* · 144 draw calls · 265818 triangles · clock 15.50 · clear

![hatch-side](closeups-cars/hatch-side.png)

*hatch-side* · 92 draw calls · 190783 triangles · clock 15.50 · clear

![hatch-rear](closeups-cars/hatch-rear.png)

*hatch-rear* · 313 draw calls · 574189 triangles · clock 15.50 · clear

![sedan-front](closeups-cars/sedan-front.png)

*sedan-front* · 132 draw calls · 252107 triangles · clock 15.50 · clear

![sedan-side](closeups-cars/sedan-side.png)

*sedan-side* · 97 draw calls · 199965 triangles · clock 15.50 · clear

![sedan-rear](closeups-cars/sedan-rear.png)

*sedan-rear* · 270 draw calls · 568752 triangles · clock 15.50 · clear

![sedan2-front](closeups-cars/sedan2-front.png)

*sedan2-front* · 146 draw calls · 274857 triangles · clock 15.50 · clear

![sedan2-side](closeups-cars/sedan2-side.png)

*sedan2-side* · 93 draw calls · 190389 triangles · clock 15.50 · clear

![sedan2-rear](closeups-cars/sedan2-rear.png)

*sedan2-rear* · 313 draw calls · 590729 triangles · clock 15.50 · clear

![sedan3-front](closeups-cars/sedan3-front.png)

*sedan3-front* · 132 draw calls · 250667 triangles · clock 15.50 · clear

![sedan3-side](closeups-cars/sedan3-side.png)

*sedan3-side* · 96 draw calls · 198219 triangles · clock 15.50 · clear

![sedan3-rear](closeups-cars/sedan3-rear.png)

*sedan3-rear* · 270 draw calls · 568957 triangles · clock 15.50 · clear

![suv-front](closeups-cars/suv-front.png)

*suv-front* · 144 draw calls · 275169 triangles · clock 15.50 · clear

![suv-side](closeups-cars/suv-side.png)

*suv-side* · 93 draw calls · 191733 triangles · clock 15.50 · clear

![suv-rear](closeups-cars/suv-rear.png)

*suv-rear* · 314 draw calls · 592745 triangles · clock 15.50 · clear

![police-front](closeups-cars/police-front.png)

*police-front* · 135 draw calls · 255163 triangles · clock 15.50 · clear

![police-side](closeups-cars/police-side.png)

*police-side* · 96 draw calls · 200759 triangles · clock 15.50 · clear

![police-rear](closeups-cars/police-rear.png)

*police-rear* · 269 draw calls · 571809 triangles · clock 15.50 · clear

![van-front](closeups-cars/van-front.png)

*van-front* · 143 draw calls · 273971 triangles · clock 15.50 · clear

![van-side](closeups-cars/van-side.png)

*van-side* · 92 draw calls · 190445 triangles · clock 15.50 · clear

![van-rear](closeups-cars/van-rear.png)

*van-rear* · 313 draw calls · 591557 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-fast

Sports cars close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![sports-front](closeups-fast/sports-front.png)

*sports-front* · 132 draw calls · 253358 triangles · clock 15.50 · clear

![sports-side](closeups-fast/sports-side.png)

*sports-side* · 97 draw calls · 197801 triangles · clock 15.50 · clear

![sports-rear](closeups-fast/sports-rear.png)

*sports-rear* · 270 draw calls · 525144 triangles · clock 15.50 · clear

![sports2-front](closeups-fast/sports2-front.png)

*sports2-front* · 146 draw calls · 265644 triangles · clock 15.50 · clear

![sports2-side](closeups-fast/sports2-side.png)

*sports2-side* · 93 draw calls · 190165 triangles · clock 15.50 · clear

![sports2-rear](closeups-fast/sports2-rear.png)

*sports2-rear* · 313 draw calls · 572119 triangles · clock 15.50 · clear

![sports3-front](closeups-fast/sports3-front.png)

*sports3-front* · 132 draw calls · 249289 triangles · clock 15.50 · clear

![sports3-side](closeups-fast/sports3-side.png)

*sports3-side* · 96 draw calls · 196907 triangles · clock 15.50 · clear

![sports3-rear](closeups-fast/sports3-rear.png)

*sports3-rear* · 269 draw calls · 565876 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-odd

Auto, bus, scooter and motorbike close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![auto-front](closeups-odd/auto-front.png)

*auto-front* · 132 draw calls · 247434 triangles · clock 15.50 · clear

![auto-side](closeups-odd/auto-side.png)

*auto-side* · 96 draw calls · 190290 triangles · clock 15.50 · clear

![auto-rear](closeups-odd/auto-rear.png)

*auto-rear* · 268 draw calls · 521970 triangles · clock 15.50 · clear

![bus-front](closeups-odd/bus-front.png)

*bus-front* · 149 draw calls · 273732 triangles · clock 15.50 · clear

![bus-side](closeups-odd/bus-side.png)

*bus-side* · 105 draw calls · 224643 triangles · clock 15.50 · clear

![bus-rear](closeups-odd/bus-rear.png)

*bus-rear* · 317 draw calls · 591653 triangles · clock 15.50 · clear

![scooter-front](closeups-odd/scooter-front.png)

*scooter-front* · 131 draw calls · 237631 triangles · clock 15.50 · clear

![scooter-side](closeups-odd/scooter-side.png)

*scooter-side* · 95 draw calls · 187265 triangles · clock 15.50 · clear

![scooter-rear](closeups-odd/scooter-rear.png)

*scooter-rear* · 264 draw calls · 536343 triangles · clock 15.50 · clear

![bike-front](closeups-odd/bike-front.png)

*bike-front* · 142 draw calls · 259788 triangles · clock 15.50 · clear

![bike-side](closeups-odd/bike-side.png)

*bike-side* · 91 draw calls · 176927 triangles · clock 15.50 · clear

![bike-rear](closeups-odd/bike-rear.png)

*bike-rear* · 309 draw calls · 576854 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-night

Four types under street lamps with their lights on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-night/taxi-front.png)

*taxi-front* · 135 draw calls · 255534 triangles · clock 21.50 · clear

![taxi-side](closeups-night/taxi-side.png)

*taxi-side* · 103 draw calls · 204555 triangles · clock 21.50 · clear

![taxi-rear](closeups-night/taxi-rear.png)

*taxi-rear* · 273 draw calls · 531180 triangles · clock 21.50 · clear

![police-front](closeups-night/police-front.png)

*police-front* · 142 draw calls · 259042 triangles · clock 21.50 · clear

![police-side](closeups-night/police-side.png)

*police-side* · 97 draw calls · 194609 triangles · clock 21.50 · clear

![police-rear](closeups-night/police-rear.png)

*police-rear* · 324 draw calls · 596390 triangles · clock 21.50 · clear

![auto-front](closeups-night/auto-front.png)

*auto-front* · 135 draw calls · 242253 triangles · clock 21.50 · clear

![auto-side](closeups-night/auto-side.png)

*auto-side* · 103 draw calls · 195992 triangles · clock 21.50 · clear

![auto-rear](closeups-night/auto-rear.png)

*auto-rear* · 272 draw calls · 568906 triangles · clock 21.50 · clear

![sedan-front](closeups-night/sedan-front.png)

*sedan-front* · 140 draw calls · 266179 triangles · clock 21.50 · clear

![sedan-side](closeups-night/sedan-side.png)

*sedan-side* · 97 draw calls · 192887 triangles · clock 21.50 · clear

![sedan-rear](closeups-night/sedan-rear.png)

*sedan-rear* · 325 draw calls · 614966 triangles · clock 21.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### handling-auto

Handling test for the auto: 0-60, 60-0, turning circle, slalom, full lock at top speed (lifts a wheel, stays up), then a full-lock flick at 60 km/h that does put it over, and righting it.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 24 draw calls · 92767 triangles · clock 16.00 · clear

![lifted](handling-auto/lifted.png)

*lifted* · 24 draw calls · 92767 triangles · clock 16.00 · clear

![over](handling-auto/over.png)

*over* · 25 draw calls · 92963 triangles · clock 16.00 · clear

Player at end: mode driving, (5011.73, -9057.28), 11.5 km/h, health 100, wanted 0, on road.

- ok: slalom at 40 km/h: lifts a wheel, peak roll under 30 degrees
- ok: full lock at top speed lifts a wheel but does not roll it
- ok: thrown from lock to lock at top speed it goes over
- ok: the player rocks it back onto its wheels
- ok: drive systems healthy

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 25 draw calls · 100288 triangles · clock 16.00 · clear

Player at end: mode driving, (5021.62, -9037.9), 41.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 24 draw calls · 102322 triangles · clock 16.00 · clear

Player at end: mode driving, (5016.19, -9041.16), 45.9 km/h, health 100, wanted 0, on road.

- ok: the bus gets to 70 km/h
- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 26 draw calls · 91356 triangles · clock 16.00 · clear

Player at end: mode driving, (5024.84, -9036.46), 47.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 24 draw calls · 87915 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.13, -9038.49), 57.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 24 draw calls · 100138 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.75, -9037.86), 49 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 23 draw calls · 98494 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.69, -9038.13), 52.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 23 draw calls · 99018 triangles · clock 16.00 · clear

Player at end: mode driving, (5022.62, -9043.78), 55.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 23 draw calls · 96254 triangles · clock 16.00 · clear

Player at end: mode driving, (5029.9, -9032.25), 47.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 23 draw calls · 99350 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.18, -9044.59), 58.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 24 draw calls · 99548 triangles · clock 16.00 · clear

Player at end: mode driving, (5020.97, -9039.49), 47.4 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan2

Standard handling test for the sedan2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan2/slalom.png)

*slalom* · 24 draw calls · 99394 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.14, -9039.96), 56.4 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan3

Standard handling test for the sedan3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan3/slalom.png)

*slalom* · 24 draw calls · 98714 triangles · clock 16.00 · clear

Player at end: mode driving, (5023.5, -9039.51), 50.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports2

Standard handling test for the sports2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports2/slalom.png)

*slalom* · 23 draw calls · 97460 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.68, -9035.09), 49.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports3

Standard handling test for the sports3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports3/slalom.png)

*slalom* · 24 draw calls · 97302 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.93, -9033.77), 39.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 232 draw calls · 403998 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 241 draw calls · 518077 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 209 draw calls · 457813 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 248 draw calls · 538270 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 211 draw calls · 505563 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 240 draw calls · 557361 triangles · clock 17.00 · clear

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

*reach* · 239 draw calls · 509309 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 194 draw calls · 432473 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 221 draw calls · 480285 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 220 draw calls · 495604 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 279 draw calls · 611274 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 246 draw calls · 570147 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.51, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 18 draw calls · 79528 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 18 draw calls · 79528 triangles · clock 17.00 · clear

Player at end: mode foot, (5000, -9037.15), 0 km/h, health 100, wanted 0, on road.

- ok: still on foot
- ok: the mouse turns the camera

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 27 draw calls · 100314 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 27 draw calls · 100598 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 26 draw calls · 98752 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 25 draw calls · 99188 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 25 draw calls · 99156 triangles · clock 17.00 · clear

Player at end: mode dead, (5001.26, -9027.64), 0 km/h, health 0, wanted 0, on road.

- ok: the nose is crumpled
- ok: the car is a wreck

### breakable

A breakable street prop gives way instead of stopping the car.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

Player at end: mode driving, (5000, -9001.81), -0.1 km/h, health 100, wanted 0, on road.

- ok: onBreak called once
- ok: the car carries on
- ok: a nudge does not break it

### chase-cams

Chase camera framing by type, by night and in rain.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=18.6&weather=clear&manual=1&mute=1&nosave=1`

![chase-taxi](chase-cams/chase-taxi.png)

*chase-taxi* · 243 draw calls · 429270 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 288 draw calls · 545086 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 259 draw calls · 561877 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 257 draw calls · 521585 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 256 draw calls · 559698 triangles · clock 22.00 · rain

Player at end: mode driving, (-470.44, -138.33), 46.2 km/h, health 100, wanted 0, on Marine Drive.

### headlights-night

Dipped beams on the road at night: player car, traffic ahead braking and indicating.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![chase](headlights-night/chase.png)

*chase* · 251 draw calls · 432450 triangles · clock 21.50 · clear

![pools](headlights-night/pools.png)

*pools* · 238 draw calls · 507607 triangles · clock 21.50 · clear

![dusk](headlights-night/dusk.png)

*dusk* · 218 draw calls · 505550 triangles · clock 18.60 · clear

![noon](headlights-night/noon.png)

*noon* · 214 draw calls · 501598 triangles · clock 12.50 · clear

Player at end: mode driving, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

### boat-gateway

Boats at the moorings; a launch run out from the Gateway, then the yacht.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=174,522,90&time=9.5&weather=clear&manual=1&mute=1&nosave=1`

![moored](boat-gateway/moored.png)

*moored* · 386 draw calls · 832454 triangles · clock 9.50 · clear

![moored-yacht](boat-gateway/moored-yacht.png)

*moored-yacht* · 343 draw calls · 897089 triangles · clock 9.50 · clear

![launch-hump](boat-gateway/launch-hump.png)

*launch-hump* · 133 draw calls · 475661 triangles · clock 9.50 · clear

![launch-plane](boat-gateway/launch-plane.png)

*launch-plane* · 65 draw calls · 282135 triangles · clock 9.50 · clear

![launch-turn](boat-gateway/launch-turn.png)

*launch-turn* · 75 draw calls · 269588 triangles · clock 9.50 · clear

![wake](boat-gateway/wake.png)

*wake* · 63 draw calls · 273628 triangles · clock 9.50 · clear

![launch-coast](boat-gateway/launch-coast.png)

*launch-coast* · 46 draw calls · 209058 triangles · clock 9.50 · clear

![yacht](boat-gateway/yacht.png)

*yacht* · 38 draw calls · 137247 triangles · clock 9.50 · clear

![yacht-bow](boat-gateway/yacht-bow.png)

*yacht-bow* · 325 draw calls · 810271 triangles · clock 9.50 · clear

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

*fleet* · 83 draw calls · 310455 triangles · clock 20.00 · clear

Player at end: mode foot, (5000, -9000), 0 km/h, health 100, wanted 0, on road.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls
- ok: under 200k vehicle triangles in the main pass (near, wheels and far)

- console warn: `VEHTRIS {"ok":true,"stub":false,"error":null,"ms":0.357,"live":35,"awake":28,"drawCalls":35,"drawn":25,"near":7,"mid":17,"cap":71,"tris":132597,"spawned":35,"collisions":21,"explosions":0,"runovers":0}`

### fleet-28

28 vehicles in view, four abreast over 100 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet28](fleet-28/fleet28.png)

*fleet28* · 71 draw calls · 182818 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: 28 vehicles in view add under 250k triangles and 90 draw calls, shadows included

- console warn: `V28 {"tris":137196,"calls":52,"live":35}`

### fleet-64

64 vehicles in view, four abreast over 150 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet64](fleet-64/fleet64.png)

*fleet64* · 82 draw calls · 248535 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: G.vehicleCap is 64 on top of the moored boats
- ok: 64 vehicles in view add under 210k triangles and 90 draw calls, shadows included (28 cost 208k in round 3)

- console warn: `V64 {"tris":202913,"calls":63,"live":71,"ms":3.874,"programs":35}`
- console warn: `VEL {"updateMs":0.23,"frameMs":0.301}`

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 253 draw calls · 1158058 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 281 draw calls · 1271954 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 249 draw calls · 1091567 triangles · clock 18.58 · clear

Player at end: mode foot, (-494, -282.5), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 296 draw calls · 1138630 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 277 draw calls · 1131759 triangles · clock 21.18 · clear

Player at end: mode driving, (-485.25, -337.12), 8 km/h, health 97.9216576275859, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 264 draw calls · 1165238 triangles · clock 20.59 · rain

Player at end: mode driving, (-6.39, -5.97), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 313 draw calls · 1174581 triangles · clock 22.05 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 313 draw calls · 1180831 triangles · clock 22.06 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 186 draw calls · 782116 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-malabar-day

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-day/malabar.png)

*malabar* · 143 draw calls · 641152 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-night

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-night/malabar.png)

*malabar* · 152 draw calls · 731087 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-day

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-day/malabar-chowpatty.png)

*malabar-chowpatty* · 126 draw calls · 666043 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-night

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-night/malabar-chowpatty.png)

*malabar-chowpatty* · 134 draw calls · 674585 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-day

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-day/nariman.png)

*nariman* · 202 draw calls · 711044 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-night

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-night/nariman.png)

*nariman* · 194 draw calls · 713452 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-churchgate-day

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-day/churchgate.png)

*churchgate* · 340 draw calls · 1226148 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-churchgate-night

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-night/churchgate.png)

*churchgate* · 350 draw calls · 1262640 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-kalaghoda-day

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=12&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-day/kalaghoda.png)

*kalaghoda* · 292 draw calls · 1177424 triangles · clock 12.00 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-kalaghoda-night

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=20.5&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-night/kalaghoda.png)

*kalaghoda* · 319 draw calls · 1304392 triangles · clock 20.50 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-flora-day

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-day/flora.png)

*flora* · 320 draw calls · 1152196 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-flora-night

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-night/flora.png)

*flora* · 295 draw calls · 1116696 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-day

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-day/wankhede.png)

*wankhede* · 246 draw calls · 939246 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-night

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-night/wankhede.png)

*wankhede* · 249 draw calls · 1014518 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-day

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-day/university.png)

*university* · 195 draw calls · 958575 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-night

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-night/university.png)

*university* · 199 draw calls · 908729 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-day

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-day/horniman.png)

*horniman* · 153 draw calls · 823069 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-dusk

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-dusk/horniman.png)

*horniman* · 156 draw calls · 829477 triangles · clock 19.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-day

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-day/gateway.png)

*gateway* · 193 draw calls · 909420 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-gateway-night

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-night/gateway.png)

*gateway* · 196 draw calls · 937822 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-crawford-day

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=12&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-day/crawford.png)

*crawford* · 239 draw calls · 809297 triangles · clock 12.00 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-crawford-night

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=20.5&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-night/crawford.png)

*crawford* · 260 draw calls · 886754 triangles · clock 20.50 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-ballard-day

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-day/ballard.png)

*ballard* · 202 draw calls · 931968 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-ballard-night

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-night/ballard.png)

*ballard* · 171 draw calls · 832325 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-eros-day

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-day/eros.png)

*eros* · 234 draw calls · 1227562 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-night

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-night/eros.png)

*eros* · 192 draw calls · 1013357 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-day

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-day/cst.png)

*cst* · 240 draw calls · 1012325 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-cst-night

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20.5&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-night/cst.png)

*cst* · 252 draw calls · 1038869 triangles · clock 20.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-highcourt-day

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-day/highcourt.png)

*highcourt* · 211 draw calls · 1049102 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-highcourt-night

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-night/highcourt.png)

*highcourt* · 217 draw calls · 981266 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-soona-day

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=12&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-day/soona.png)

*soona* · 303 draw calls · 1063860 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-soona-night

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-night/soona.png)

*soona* · 300 draw calls · 1118978 triangles · clock 20.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-wellington-day

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-day/wellington.png)

*wellington* · 323 draw calls · 1187658 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-wellington-night

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-night/wellington.png)

*wellington* · 340 draw calls · 1224016 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-day

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-day/regal.png)

*regal* · 240 draw calls · 1223267 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-night

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-night/regal.png)

*regal* · 252 draw calls · 1258689 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-nariman-near-day

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-day/nariman-near.png)

*nariman-near* · 183 draw calls · 819826 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-near-night

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-night/nariman-near.png)

*nariman-near* · 190 draw calls · 919295 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-gatehouse-day

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-day/gatehouse.png)

*gatehouse* · 165 draw calls · 741240 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-gatehouse-night

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-night/gatehouse.png)

*gatehouse* · 173 draw calls · 767419 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-taj-day

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=9&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-day/taj.png)

*taj* · 204 draw calls · 903998 triangles · clock 9.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-taj-night

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-night/taj.png)

*taj* · 251 draw calls · 1041828 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-bmc-day

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-day/bmc.png)

*bmc* · 313 draw calls · 1194006 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-bmc-night

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-night/bmc.png)

*bmc* · 278 draw calls · 1101712 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-plaza-day

The Gateway from the plaza side.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=148.2,4.6,559.7,68,7,62&mute=1&nosave=1`

![gateway-plaza](lm-gateway-plaza-day/gateway-plaza.png)

*gateway-plaza* · 197 draw calls · 1054078 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-dnroad-day

Two arcaded Gothic blocks facing each other across D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=54,3.2,-124,28,8,70&mute=1&nosave=1`

![dnroad](lm-dnroad-day/dnroad.png)

*dnroad* · 306 draw calls · 1146803 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-dnroad-night

Two arcaded Gothic blocks facing each other across D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=20.5&weather=clear&cam=54,3.2,-124,28,8,70&mute=1&nosave=1`

![dnroad](lm-dnroad-night/dnroad.png)

*dnroad* · 275 draw calls · 1073574 triangles · clock 20.50 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-causeway-day

The arcaded corner block on Colaba Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=44,3.4,546,204,10,70&mute=1&nosave=1`

![causeway](lm-causeway-day/causeway.png)

*causeway* · 230 draw calls · 1080995 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-causeway-night

The arcaded corner block on Colaba Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=44,3.4,546,204,10,70&mute=1&nosave=1`

![causeway](lm-causeway-night/causeway.png)

*causeway* · 237 draw calls · 1085145 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-chowpatty-day

The beach: statue, giant wheel and the hill behind.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,5,-868,262,4,62&mute=1&nosave=1`

![chowpatty](lm-chowpatty-day/chowpatty.png)

*chowpatty* · 117 draw calls · 687453 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-chowpatty-night

The beach: statue, giant wheel and the hill behind.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,5,-868,262,4,62&mute=1&nosave=1`

![chowpatty](lm-chowpatty-night/chowpatty.png)

*chowpatty* · 139 draw calls · 702547 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### soak-marine-drive

Sixty simulated seconds of streets at marine-drive: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=marine-drive&time=18.2&mute=1&nosave=1`

![marine-drive](soak-marine-drive/marine-drive.png)

*marine-drive* · 324 draw calls · 1294877 triangles · clock 19.20 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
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

*cst* · 306 draw calls · 1393007 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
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

*causeway* · 233 draw calls · 1077092 triangles · clock 19.60 · haze

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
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

### soak-regal

Sixty simulated seconds of streets at regal: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=regal&time=12&mute=1&nosave=1`

![regal](soak-regal/regal.png)

*regal* · 445 draw calls · 1626166 triangles · clock 13.00 · haze

Player at end: mode foot, (30, 372), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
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

- **GATE FAILED**: assert failed: nothing sticks beyond 8 s and no jam has to be cleared by force

### soak-noon-ballard

Sixty simulated seconds of streets at ballard at noon: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=ballard&time=12.5&mute=1&nosave=1`

![noon-ballard](soak-noon-ballard/noon-ballard.png)

*noon-ballard* · 182 draw calls · 776083 triangles · clock 13.50 · haze

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: over 85% of live vehicles are moving or lawfully waiting (a red light, its queue, a zebra, a bus stop), and most are moving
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

*noon* · 200 draw calls · 887636 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-flora

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=flora&time=12&weather=clear&freeze=1&hud=0&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![noon](noon-flora/noon.png)

*noon* · 279 draw calls · 1046733 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-churchgate

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=churchgate&time=12&weather=clear&freeze=1&hud=0&cam=-252,5,-62,185,-4,66&mute=1&nosave=1`

![noon](noon-churchgate/noon.png)

*noon* · 248 draw calls · 1159644 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-chowpatty

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=chowpatty&time=12&weather=clear&freeze=1&hud=0&cam=-690,7,-871,110,-6,66&mute=1&nosave=1`

![noon](noon-chowpatty/noon.png)

*noon* · 380 draw calls · 1143637 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-marine-drive

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=marine-drive&time=12&weather=clear&freeze=1&hud=0&cam=-484,3,60,30,0,62&mute=1&nosave=1`

![noon](noon-marine-drive/noon.png)

*noon* · 377 draw calls · 1214333 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### spawn-clearance

Nobody stands within 1.5 m of the player at boot, after a teleport or after a respawn, nor walks into them in the next two seconds.

URL: `/?manual=1&pos=marine-drive&time=12&mute=1&nosave=1`

![after-teleport](spawn-clearance/after-teleport.png)

*after-teleport* · 200 draw calls · 881759 triangles · clock 13.23 · haze

Player at end: mode foot, (140.48, -721.33), 0 km/h, health 100, wanted 0, on Lokmanya Tilak Marg.

- ok: no pedestrian within 1.5 m at any spawn, respawn or teleport

### train-ride

Board a local at the western terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=churchgate&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride/platform.png)

*platform* · 315 draw calls · 1119198 triangles · clock 12.51 · clear

![inside](train-ride/inside.png)

*inside* · 296 draw calls · 1339916 triangles · clock 13.08 · clear

![north-edge](train-ride/north-edge.png)

*north-edge* · 270 draw calls · 1067542 triangles · clock 13.86 · clear

![back](train-ride/back.png)

*back* · 306 draw calls · 1163962 triangles · clock 15.12 · clear

Player at end: mode foot, (-304.7, -222.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### train-ride-cst

Board a local at the central terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=cst&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride-cst/platform.png)

*platform* · 250 draw calls · 1201592 triangles · clock 12.51 · clear

![inside](train-ride-cst/inside.png)

*inside* · 182 draw calls · 806937 triangles · clock 13.35 · clear

![north-edge](train-ride-cst/north-edge.png)

*north-edge* · 107 draw calls · 991639 triangles · clock 13.40 · clear

![back](train-ride-cst/back.png)

*back* · 312 draw calls · 1325458 triangles · clock 14.13 · clear

Player at end: mode foot, (254.77, -572.64), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### trains

Local trains come in, stand at the platforms for at least 20 s and leave, at both termini.

URL: `/?manual=1&pos=churchgate&time=12&weather=clear&cam=-299,2.9,-153,357,-2,66&mute=1&nosave=1`

![churchgate](trains/churchgate.png)

*churchgate* · 239 draw calls · 992392 triangles · clock 15.33 · clear

![cab](trains/cab.png)

*cab* · 211 draw calls · 905202 triangles · clock 15.33 · clear

![cst](trains/cst.png)

*cst* · 263 draw calls · 1045631 triangles · clock 15.34 · clear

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

Player at end: mode foot, (-29.96, 1.03), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least twenty vehicles went round in a minute
- ok: all of them clockwise

### peds-flee

Gunfire in a crowd: people run or cower, pigeons scatter, one star.

URL: `/?manual=1&pos=gateway&time=17.5&mute=1&nosave=1`

![panic](peds-flee/panic.png)

*panic* · 177 draw calls · 902991 triangles · clock 17.61 · haze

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

*arrest* · 280 draw calls · 1440733 triangles · clock 17.28 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: officers on foot, no cars at one star
- ok: the player is arrested
- ok: the slate is clean afterwards

### wanted-escape

Out of sight, the search winds down.

URL: `/?manual=1&pos=oval&time=15&mute=1&nosave=1`

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: searching, then clear

### wanted-lethal-3

Standing still at 3 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-3](wanted-lethal-3/lethal-3.png)

*lethal-3* · 272 draw calls · 1322128 triangles · clock 13.27 · haze

Player at end: mode dead, (-29.99, 1.01), 0 km/h, health 0, wanted 3, on Veer Nariman Road.

- ok: dead within 40 s of the first shot

### wanted-lethal-4

Standing still at 4 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-4](wanted-lethal-4/lethal-4.png)

*lethal-4* · 277 draw calls · 1406972 triangles · clock 13.37 · haze

Player at end: mode dead, (-29.98, 1.01), 0 km/h, health 0, wanted 4, on Veer Nariman Road.

- ok: dead within 20 s of the first shot

### wanted-lethal-5

Standing still at 5 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-5](wanted-lethal-5/lethal-5.png)

*lethal-5* · 220 draw calls · 1193930 triangles · clock 13.30 · haze

Player at end: mode dead, (-29.98, 1.01), 0 km/h, health 0, wanted 5, on Veer Nariman Road.

- ok: dead within 8 s of the first shot

### wanted-2

Two stars: officers hold fire on an unarmed player who stands still, and shoot at one who is armed.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

Player at end: mode foot, (-30.8, 4.27), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: fire only at an armed or fleeing player

### small-hours

Three in the morning: a quiet city.

URL: `/?manual=1&pos=marine-drive&time=3&mute=1&nosave=1`

![small-hours](small-hours/small-hours.png)

*small-hours* · 239 draw calls · 479994 triangles · clock 3.17 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- FAILED: few cars, few people, no cricket

- **GATE FAILED**: assert failed: few cars, few people, no cricket

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 268 draw calls · 1387374 triangles · clock 19.52 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 20.96, wanted 3, on Veer Nariman Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds

### wanted-5

Standing one's ground at 5 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-5](wanted-5/stars-5.png)

*stars-5* · 205 draw calls · 1066303 triangles · clock 19.52 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds

### wanted-chase

Four stars at the wheel: pursuit, an armed van and a roadblock ahead.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![chase](wanted-chase/chase.png)

*chase* · 299 draw calls · 1227828 triangles · clock 19.72 · haze

Player at end: mode driving, (98.33, -233.95), -7.7 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out
- FAILED: patrol cars ram

- **GATE FAILED**: assert failed: patrol cars ram

### cricket

Cricket on the Oval: bowler, batter and fielders play balls.

URL: `/?manual=1&pos=oval&time=16&cam=-120,3,150,290,-5,50&mute=1&nosave=1`

![oval](cricket/oval.png)

*oval* · 211 draw calls · 840005 triangles · clock 16.42 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: a match is being played

### gateway

The plaza, the boats and the launch.

URL: `/?manual=1&time=17.5&pos=gateway&cam=210,7,520,95,-8,60&mute=1&nosave=1`

![harbour](gateway/harbour.png)

*harbour* · 148 draw calls · 687189 triangles · clock 17.67 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: boats off the Gateway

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

### density-marine-drive

How many vehicles are within 100 m of the player at noon at marine-drive, and what they cost to simulate.

URL: `/?manual=1&pos=marine-drive&time=12&weather=clear&mute=1&nosave=1`

![marine-drive](density-marine-drive/marine-drive.png)

*marine-drive* · 264 draw calls · 1040170 triangles · clock 12.67 · clear

Player at end: mode foot, (-480.1, -210.02), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### density-flora

How many vehicles are within 100 m of the player at noon at flora, and what they cost to simulate.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![flora](density-flora/flora.png)

*flora* · 228 draw calls · 1193399 triangles · clock 12.67 · clear

Player at end: mode foot, (-29.98, 1.01), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### density-cst

How many vehicles are within 100 m of the player at noon at cst, and what they cost to simulate.

URL: `/?manual=1&pos=cst&time=12&weather=clear&mute=1&nosave=1`

![cst](density-cst/cst.png)

*cst* · 198 draw calls · 1154315 triangles · clock 12.67 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### keep-clear

A mission asks for a circle in the nearside lane to stay empty: nothing parks, sells or stops in it, traffic finds its way round, and it fills again afterwards.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![circle](keep-clear/circle.png)

*circle* · 326 draw calls · 1156831 triangles · clock 13.08 · clear

Player at end: mode foot, (-30.21, 1.01), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing stops, parks or sells in the circle
- ok: the street past the circle still flows: nobody waits more than 4 s for the circle itself
- ok: released

### arrest-mission

While a mission says a fight is on, a constable standing next to the player makes no arrest; once it is over, they do.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

Player at end: mode busted, (-30, 1), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: no arrest for twenty seconds with a constable in reach
- ok: the arrest comes once the rule is lifted

### arrest-pinned

A car boxed in by a bus is not an excuse for an arrest; when the bus has gone, the constable makes it at the door.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

Player at end: mode busted, (-55.89, -18.63), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: no arrest while the car is pinned
- ok: the arrest is made at the car door

### people-lineup

Every outfit side by side on the promenade at noon, full figure, faces and backs.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![row-a](people-lineup/row-a.png)

*row-a* · 203 draw calls · 413897 triangles · clock 12.01 · clear

![row-b](people-lineup/row-b.png)

*row-b* · 231 draw calls · 851569 triangles · clock 12.02 · clear

![row-backs](people-lineup/row-backs.png)

*row-backs* · 204 draw calls · 828041 triangles · clock 12.02 · clear

![faces-a](people-lineup/faces-a.png)

*faces-a* · 160 draw calls · 419675 triangles · clock 12.03 · clear

![faces-b](people-lineup/faces-b.png)

*faces-b* · 181 draw calls · 463706 triangles · clock 12.04 · clear

![faces-c](people-lineup/faces-c.png)

*faces-c* · 160 draw calls · 447260 triangles · clock 12.05 · clear

![hand](people-lineup/hand.png)

*hand* · 148 draw calls · 415750 triangles · clock 12.06 · clear

![shoulder](people-lineup/shoulder.png)

*shoulder* · 167 draw calls · 406783 triangles · clock 12.07 · clear

![faces-close](people-lineup/faces-close.png)

*faces-close* · 181 draw calls · 488915 triangles · clock 12.07 · clear

![face-woman](people-lineup/face-woman.png)

*face-woman* · 158 draw calls · 390421 triangles · clock 12.08 · clear

![face-side](people-lineup/face-side.png)

*face-side* · 179 draw calls · 424693 triangles · clock 12.09 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-gaits

Walk, run, sprint and seated clips from the side.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![gaits](people-gaits/gaits.png)

*gaits* · 202 draw calls · 775543 triangles · clock 12.00 · clear

![seated](people-gaits/seated.png)

*seated* · 230 draw calls · 424783 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street

The player and pedestrians on the promenade as played, noon.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&mute=1&nosave=1`

![noon](people-street/noon.png)

*noon* · 281 draw calls · 1140348 triangles · clock 12.06 · clear

![noon-moving](people-street/noon-moving.png)

*noon-moving* · 255 draw calls · 1008693 triangles · clock 12.10 · clear

Player at end: mode foot, (-494, -267.8), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-crowd

The instanced crowd beyond 47 m through a long lens: it should read as the same people as the full characters.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0.3&hud=0&mute=1&nosave=1`

![crowd-long-lens](people-crowd/crowd-long-lens.png)

*crowd-long-lens* · 182 draw calls · 1412829 triangles · clock 12.07 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street-night

The same at night under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&mute=1&nosave=1`

![night](people-street-night/night.png)

*night* · 255 draw calls · 1280586 triangles · clock 21.06 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-curves

Speed curves: walk, jog and sprint from rest and the stop after each.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&peds=0&traffic=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -290.63), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-sit

E sits on the sea wall; a movement key stands up again.

URL: `/?seed=1947&weather=clear&pos=promenade&time=18&traffic=0.5&mute=1&nosave=1`

![prompt](people-sit/prompt.png)

*prompt* · 119 draw calls · 756413 triangles · clock 18.05 · clear

![sitting](people-sit/sitting.png)

*sitting* · 106 draw calls · 739844 triangles · clock 18.09 · clear

![sitting-front](people-sit/sitting-front.png)

*sitting-front* · 310 draw calls · 1350668 triangles · clock 18.11 · clear

![stood-up](people-sit/stood-up.png)

*stood-up* · 116 draw calls · 804093 triangles · clock 18.14 · clear

Player at end: mode foot, (-498.77, -260.14), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: a movement key stands up on the footpath

### people-driver

The player at the wheel: side view, feet above the floor.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![driver-side](people-driver/driver-side.png)

*driver-side* · 78 draw calls · 236037 triangles · clock 12.03 · clear

![under-floor](people-driver/under-floor.png)

*under-floor* · 64 draw calls · 221597 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-respawn-camera

Camera after a real death and a real arrest, and in a narrow yard: full arm, clear of geometry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0.3&mute=1&nosave=1`

![respawn-hospital](people-respawn-camera/respawn-hospital.png)

*respawn-hospital* · 149 draw calls · 678149 triangles · clock 12.17 · clear

![respawn-police](people-respawn-camera/respawn-police.png)

*respawn-police* · 225 draw calls · 702673 triangles · clock 12.32 · clear

![narrow-yard](people-respawn-camera/narrow-yard.png)

*narrow-yard* · 190 draw calls · 643986 triangles · clock 12.34 · clear

Player at end: mode foot, (-240, -470), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: on foot on a footpath with a full camera arm after the hospital respawn
- ok: on foot on a footpath with a full camera arm after the police respawn
- ok: camera has room in a narrow yard

### people-boat

Boarding a moored boat from the jetty and stepping off again.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0.2&mute=1&nosave=1`

![aboard](people-boat/aboard.png)

*aboard* · 76 draw calls · 375232 triangles · clock 12.07 · clear

![ashore](people-boat/ashore.png)

*ashore* · 75 draw calls · 368026 triangles · clock 12.10 · clear

Player at end: mode foot, (226.91, 489.91), 0 km/h, health 100, wanted 1, on plaza.

- ok: F boards the boat
- ok: steps off on to land

### people-bust-camera

Arrested beside a car with constables close by, at night: the camera swings to an open view and people between are faded.

URL: `/?seed=1947&weather=haze&pos=ballard&time=20&traffic=0&peds=0.2&mute=1&nosave=1`

![bust](people-bust-camera/bust.png)

*bust* · 159 draw calls · 585667 triangles · clock 20.07 · haze

![respawn](people-bust-camera/respawn.png)

*respawn* · 204 draw calls · 706435 triangles · clock 20.17 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: the arrested player is in clear view
- ok: the player is in clear view after the respawn

### people-end-frames

The frame a mission ends on: at the wheel with traffic behind, just out of the car, and boxed in between parked cars.

URL: `/?seed=1947&weather=clear&pos=ballard&time=18&traffic=0&peds=0.2&veh=sedan&mute=1&nosave=1`

![inside-car](people-end-frames/inside-car.png)

*inside-car* · 285 draw calls · 847151 triangles · clock 18.05 · clear

![beside-car](people-end-frames/beside-car.png)

*beside-car* · 276 draw calls · 838855 triangles · clock 18.10 · clear

![boxed-in](people-end-frames/boxed-in.png)

*boxed-in* · 285 draw calls · 854159 triangles · clock 18.12 · clear

Player at end: mode foot, (365.22, -240.2), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: own car in clear view with a van on the bumper
- ok: clear view beside the car
- ok: clear view with a car right behind

### people-in-crowd

The player in the middle of a tight crowd.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&traffic=0.3&peds=0.4&mute=1&nosave=1`

![crowd](people-in-crowd/crowd.png)

*crowd* · 280 draw calls · 1401724 triangles · clock 17.06 · clear

![crowd-moving](people-in-crowd/crowd-moving.png)

*crowd-moving* · 271 draw calls · 1183398 triangles · clock 17.08 · clear

Player at end: mode foot, (-494, -262.01), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the player can be seen through the crowd

### people-train

Board a local at a platform with E, ride in the doorway, sit by the window and look from outside with C, get off with E.

URL: `/?seed=1947&weather=clear&pos=churchgate&time=9&traffic=0.3&peds=0.4&mute=1&nosave=1`

![riding](people-train/riding.png)

*riding* · 258 draw calls · 1181630 triangles · clock 9.79 · clear

![seated](people-train/seated.png)

*seated* · 258 draw calls · 1125205 triangles · clock 9.81 · clear

![outside](people-train/outside.png)

*outside* · 136 draw calls · 535042 triangles · clock 9.83 · clear

![off](people-train/off.png)

*off* · 249 draw calls · 1269487 triangles · clock 10.26 · clear

Player at end: mode foot, (-304.7, -209), 0 km/h, health 100, wanted 0, on plaza.

- ok: the Board prompt is offered and E boards
- ok: E gets off at the stop

### people-bench

Sitting on a bench heals slowly.

URL: `/?seed=1947&weather=clear&pos=promenade&time=10&traffic=0.2&peds=0.2&mute=1&nosave=1`

![bench](people-bench/bench.png)

*bench* · 130 draw calls · 580992 triangles · clock 10.13 · clear

Player at end: mode foot, (-496.46, -270.05), 0 km/h, health 67.55000000000058, wanted 0, on Marine Drive.

- ok: seated on the bench and healing

### people-far-shore

Leaving a boat out at sea is refused.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0&mute=1&nosave=1`

![refused](people-far-shore/refused.png)

*refused* · 43 draw calls · 136511 triangles · clock 12.05 · clear

Player at end: mode driving, (279.29, 515.91), 0 km/h, health 100, wanted 0, on water.

- ok: stays aboard far from land

### people-closeup-night

Faces, hands and cloth at 1 m and 3 m under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![one-metre](people-closeup-night/one-metre.png)

*one-metre* · 191 draw calls · 366087 triangles · clock 21.01 · clear

![three-metres](people-closeup-night/three-metres.png)

*three-metres* · 249 draw calls · 633607 triangles · clock 21.02 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-cst-night

Pedestrians close to the camera outside CST at night, from before the close-up builds arrive until after: whole bodies in every frame.

URL: `/?seed=1947&weather=clear&pos=cst&time=21&cam=160,2.2,-378,42,-8,60&hud=0&mute=1&nosave=1`

![cst-0](people-cst-night/cst-0.png)

*cst-0* · 273 draw calls · 1334478 triangles · clock 21.06 · clear

![cst-1](people-cst-night/cst-1.png)

*cst-1* · 286 draw calls · 1371600 triangles · clock 21.13 · clear

![cst-2](people-cst-night/cst-2.png)

*cst-2* · 284 draw calls · 1333502 triangles · clock 21.24 · clear

![cst-3](people-cst-night/cst-3.png)

*cst-3* · 276 draw calls · 1374338 triangles · clock 21.31 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### people-aim

Both hands on the pistol, shotgun and carbine, over the shoulder and from the side; then the relaxed carry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=15&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![rifle-behind](people-aim/rifle-behind.png)

*rifle-behind* · 183 draw calls · 399105 triangles · clock 15.05 · clear

![rifle-side](people-aim/rifle-side.png)

*rifle-side* · 236 draw calls · 658045 triangles · clock 15.07 · clear

![shotgun-behind](people-aim/shotgun-behind.png)

*shotgun-behind* · 192 draw calls · 422968 triangles · clock 15.09 · clear

![shotgun-side](people-aim/shotgun-side.png)

*shotgun-side* · 236 draw calls · 658381 triangles · clock 15.10 · clear

![pistol-behind](people-aim/pistol-behind.png)

*pistol-behind* · 171 draw calls · 394022 triangles · clock 15.12 · clear

![pistol-side](people-aim/pistol-side.png)

*pistol-side* · 236 draw calls · 657925 triangles · clock 15.14 · clear

![grip](people-aim/grip.png)

*grip* · 224 draw calls · 583905 triangles · clock 15.15 · clear

![grip-right](people-aim/grip-right.png)

*grip-right* · 82 draw calls · 236313 triangles · clock 15.17 · clear

![relaxed](people-aim/relaxed.png)

*relaxed* · 204 draw calls · 568302 triangles · clock 15.19 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: rifle: the player's bounding box is at most a sixth of the frame
- ok: shotgun: the player's bounding box is at most a sixth of the frame
- ok: pistol: the player's bounding box is at most a sixth of the frame

### people-aim-night

Aiming at night: the player keeps a readable shape.

URL: `/?seed=1947&weather=clear&pos=ballard&time=22&traffic=0&peds=0&mute=1&nosave=1`

![aim-night](people-aim-night/aim-night.png)

*aim-night* · 214 draw calls · 558810 triangles · clock 22.05 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### people-helmet

Riding a scooter: the helmet goes on with the riding pose.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=scooter&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![behind](people-helmet/behind.png)

*behind* · 208 draw calls · 437902 triangles · clock 12.04 · clear

![front](people-helmet/front.png)

*front* · 209 draw calls · 576690 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the rider wears a helmet

### people-roadblock-camera

Stopped with a car against the back bumper and one across the front: the chase camera rises over the roof.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![blocked](people-roadblock-camera/blocked.png)

*blocked* · 186 draw calls · 464842 triangles · clock 12.06 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the chase camera is not inside or against any car

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 192 draw calls · 500516 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 273 draw calls · 607766 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 191 draw calls · 500228 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 227 draw calls · 552629 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 190 draw calls · 500222 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 397 draw calls · 969056 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 193 draw calls · 501292 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 411 draw calls · 1093382 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 192 draw calls · 501472 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 202 draw calls · 502573 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 329 draw calls · 888822 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 364 draw calls · 837022 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 284 draw calls · 799241 triangles · clock 20.00 · haze

Player at end: mode driving, (179.69, -531.27), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 298 draw calls · 767886 triangles · clock 20.00 · haze

Player at end: mode foot, (74.45, 216.79), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 245 draw calls · 644820 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 219 draw calls · 676269 triangles · clock 19.50 · haze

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

*firing* · 181 draw calls · 561896 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 189 draw calls · 478930 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 92.39166666666654, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 173 draw calls · 432095 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 198 draw calls · 662571 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.45, 549.49), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 181 draw calls · 548582 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 117 draw calls · 385732 triangles · clock 20.00 · haze

Player at end: mode driving, (-42.51, 744.79), 0 km/h, health 100, wanted 0, on Colaba Market Road.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 146 draw calls · 548875 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 182 draw calls · 649030 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 387 draw calls · 970522 triangles · clock 21.50 · haze

Player at end: mode driving, (27.61, 130.31), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: three rivals, and they are racing
- ok: winning pays the prize

### races-routes

All three race routes: rivals complete a good part of each without help.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=regal&time=21&mute=1&nosave=1`

Player at end: mode foot, (36.87, 486.18), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: on every route at least two rivals reach the finish

### wasted

Health to zero: the screen, the fade, the hospital, the bill.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=churchgate&time=21&mute=1&nosave=1`

![wasted](wasted/wasted.png)

*wasted* · 283 draw calls · 526392 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 185 draw calls · 468972 triangles · clock 21.00 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 176 draw calls · 480252 triangles · clock 21.00 · haze

Player at end: mode foot, (65.17, 690.83), 0 km/h, health 100, wanted 0, on Colaba Causeway.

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

*hud-driving* · 243 draw calls · 1161590 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 286 draw calls · 1334515 triangles · clock 20.60 · clear

Player at end: mode driving, (-2.85, -7.81), 7.7 km/h, health 72, wanted 0, on Mahatma Gandhi Road.

- ok: PLAY systems together cost under 1 ms per step

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 250 draw calls · 1152696 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 140 draw calls · 811139 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 140 draw calls · 811139 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 140 draw calls · 811139 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 141 draw calls · 816379 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 140 draw calls · 813005 triangles · clock 21.00 · haze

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

*title* · 293 draw calls · 1189455 triangles · clock 19.40 · haze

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
- ok: shotgun and explosion sources are tamed
- ok: shotgun and explosion sources are tamed
- ok: shotgun and explosion sources are tamed
- ok: nothing clips after the master chain, even four explosions at once
- ok: shotgun and explosion sources are tamed

- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`
- console warn: `BiquadFilter.frequency.value 18300 outside nominal range [0, 11025]; value will be clamped.`

### driven-m1

Hot Tiffin driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.6&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m1/en-route-0.png)

*en-route-0* · 167 draw calls · 825129 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 294 draw calls · 916864 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 294 draw calls · 916864 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.84, -81.78), 6.8 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.6&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 256 draw calls · 972658 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 293 draw calls · 913847 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 293 draw calls · 913847 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.65, -81.74), 6.6 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed2026

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.6&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m1-seed2026/en-route-0.png)

*en-route-0* · 216 draw calls · 894574 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed2026/en-route-2.png)

*en-route-2* · 334 draw calls · 993535 triangles · clock 20.00 · haze

![end](driven-m1-seed2026/end.png)

*end* · 334 draw calls · 993535 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.79, -81.75), 6.7 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m2

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m2/en-route-0.png)

*en-route-0* · 231 draw calls · 642634 triangles · clock 20.00 · haze

![en-route-2](driven-m2/en-route-2.png)

*en-route-2* · 191 draw calls · 712167 triangles · clock 20.00 · haze

![end](driven-m2/end.png)

*end* · 191 draw calls · 712167 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.87, -73.04), 6.5 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed7

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m2-seed7/en-route-0.png)

*en-route-0* · 302 draw calls · 838284 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed7/en-route-2.png)

*en-route-2* · 211 draw calls · 805683 triangles · clock 20.00 · haze

![end](driven-m2-seed7/end.png)

*end* · 211 draw calls · 805683 triangles · clock 20.00 · haze

Player at end: mode driving, (-311.83, -75.07), 6.4 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed2026

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m2-seed2026/en-route-0.png)

*en-route-0* · 256 draw calls · 650309 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed2026/en-route-2.png)

*en-route-2* · 246 draw calls · 845539 triangles · clock 20.00 · haze

![end](driven-m2-seed2026/end.png)

*end* · 246 draw calls · 845539 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.77, -75.47), 5.7 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 244 draw calls · 849282 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 215 draw calls · 886066 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 215 draw calls · 886066 triangles · clock 20.00 · haze

Player at end: mode driving, (38.77, 170.57), 6.5 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed7

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m3-seed7/en-route-0.png)

*en-route-0* · 255 draw calls · 928547 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed7/en-route-2.png)

*en-route-2* · 194 draw calls · 760993 triangles · clock 20.00 · haze

![end](driven-m3-seed7/end.png)

*end* · 194 draw calls · 760993 triangles · clock 20.00 · haze

Player at end: mode driving, (38.9, 170.72), 5 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 331 draw calls · 1174060 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 186 draw calls · 806570 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 186 draw calls · 806570 triangles · clock 20.00 · haze

Player at end: mode driving, (38.85, 170.52), 6.7 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 250 draw calls · 901507 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 184 draw calls · 578998 triangles · clock 20.00 · haze

![end](driven-m4/end.png)

*end* · 184 draw calls · 578998 triangles · clock 20.00 · haze

Player at end: mode driving, (153.56, 696.11), 6.1 km/h, health 91.96599999999998, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 322 draw calls · 960069 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 152 draw calls · 517726 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 152 draw calls · 517726 triangles · clock 20.00 · haze

Player at end: mode driving, (153.76, 696.24), 6.1 km/h, health 88.17000000000002, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 285 draw calls · 962860 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 149 draw calls · 496410 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 149 draw calls · 496410 triangles · clock 20.00 · haze

Player at end: mode driving, (153.76, 695.68), 6.8 km/h, health 91.94, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m5

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m5/en-route-0.png)

*en-route-0* · 324 draw calls · 981505 triangles · clock 20.00 · haze

![en-route-2](driven-m5/en-route-2.png)

*en-route-2* · 156 draw calls · 708112 triangles · clock 20.00 · haze

![end](driven-m5/end.png)

*end* · 156 draw calls · 708112 triangles · clock 20.00 · haze

Player at end: mode driving, (-306.88, -73.5), 5.1 km/h, health 97.4, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed7

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m5-seed7/en-route-0.png)

*en-route-0* · 233 draw calls · 932990 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed7/en-route-2.png)

*en-route-2* · 183 draw calls · 729446 triangles · clock 20.00 · haze

![end](driven-m5-seed7/end.png)

*end* · 183 draw calls · 729446 triangles · clock 20.00 · haze

Player at end: mode driving, (-307.49, -73.32), 6.1 km/h, health 81.9218233419972, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed2026

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m5-seed2026/en-route-0.png)

*en-route-0* · 310 draw calls · 1021886 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed2026/en-route-2.png)

*en-route-2* · 185 draw calls · 746970 triangles · clock 20.00 · haze

![end](driven-m5-seed2026/end.png)

*end* · 185 draw calls · 746970 triangles · clock 20.00 · haze

Player at end: mode driving, (-306.73, -73.45), 5.9 km/h, health 95.43634532438419, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.3&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 218 draw calls · 487773 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 346 draw calls · 832505 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 346 draw calls · 832505 triangles · clock 20.00 · haze

Player at end: mode foot, (447.18, -257.18), 0 km/h, health 100, wanted 1, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

### train-service

The passenger's side of the trains: ticket, prompt wording, arrival toast. Uses the real trains when present, else a stand-in that follows the contract in 13.1.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](train-service/platform.png)

*platform* · 283 draw calls · 737556 triangles · clock 11.00 · clear

![arrived](train-service/arrived.png)

*arrived* · 246 draw calls · 733370 triangles · clock 11.00 · clear

Player at end: mode foot, (-300, -168), 0 km/h, health 100, wanted 0, on rail.

- ok: prompts name the line and the station
- ok: one ticket, ten rupees, charged once
- ok: arrival toasts at both ends

### sit-prompt

PEOPLE's prompt (sit, board) is drawn by the HUD, and a mission prompt still wins over it.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=18.5&weather=clear&pos=promenade&mute=1&nosave=1`

![sit-prompt](sit-prompt/sit-prompt.png)

*sit-prompt* · 107 draw calls · 228409 triangles · clock 18.50 · clear

Player at end: mode foot, (-498.72, -260.27), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the HUD shows E Sit

### thunder-position

A lightning event places its thunder: the pan follows the bolt's bearing and the listener's view.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=22&weather=storm&pos=promenade&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the roll sits where the bolt struck, at the distance its delay implies

### responsive

HUD, job ticket, map and pause menu at 1920x1080, 1280x720, 1024x768, 640x360 and a tall window.

URL: `/?seed=1947&freeze=1&traffic=0.3&peds=0.3&time=20&pos=flora&mute=1&nosave=1`

![hud-1920x1080](responsive/hud-1920x1080.png)

*hud-1920x1080* · 273 draw calls · 993371 triangles · clock 20.00 · haze

![hud-1280x720](responsive/hud-1280x720.png)

*hud-1280x720* · 277 draw calls · 1015747 triangles · clock 20.00 · haze

![hud-1024x768](responsive/hud-1024x768.png)

*hud-1024x768* · 252 draw calls · 941737 triangles · clock 20.00 · haze

![hud-640x360](responsive/hud-640x360.png)

*hud-640x360* · 234 draw calls · 949062 triangles · clock 20.00 · haze

![hud-600x900](responsive/hud-600x900.png)

*hud-600x900* · 220 draw calls · 890236 triangles · clock 20.00 · haze

![pause-600x900](responsive/pause-600x900.png)

*pause-600x900* · 220 draw calls · 890236 triangles · clock 20.00 · haze

![pause-640x360](responsive/pause-640x360.png)

*pause-640x360* · 268 draw calls · 1020164 triangles · clock 20.00 · haze

![map-640x360](responsive/map-640x360.png)

*map-640x360* · 268 draw calls · 1020116 triangles · clock 20.00 · haze

![map-1280x720](responsive/map-1280x720.png)

*map-1280x720* — station icons · 228 draw calls · 921856 triangles · clock 20.00 · haze

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing off screen and nothing on top of anything else at any size

### train-ride

A real ride with key presses only: stand at an open doorway at Churchgate, press E, go out and back, press E.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![doorway](train-ride/doorway.png)

*doorway* · 215 draw calls · 627778 triangles · clock 11.00 · clear

![riding](train-ride/riding.png)

*riding* · 301 draw calls · 1059486 triangles · clock 11.00 · clear

![arrival](train-ride/arrival.png)

*arrival* · 215 draw calls · 738935 triangles · clock 11.00 · clear

![got-off](train-ride/got-off.png)

*got-off* · 264 draw calls · 770592 triangles · clock 11.00 · clear

Player at end: mode foot, (-304.7, -189.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: E boards, the prompt names the fare, ten rupees are charged once
- ok: the arrival is announced and E gets off at the platform

### respawn-all

Every hospital and police station: respawn on a footpath, camera at full arm, street chip fresh.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![last-station](respawn-all/last-station.png)

*last-station* · 179 draw calls · 531490 triangles · clock 13.00 · haze

Player at end: mode foot, (160.76, -692.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all eight respawns stand on an open footpath
- ok: the camera has room behind the player
- ok: the street chip names the street the player is on

### vada-pav

Every vada pav stall sells: E, 20 rupees, +25 health.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&mute=1&nosave=1`

![stall](vada-pav/stall.png)

*stall* · 250 draw calls · 742914 triangles · clock 11.00 · clear

![map-icons](vada-pav/map-icons.png)

*map-icons* · 250 draw calls · 742910 triangles · clock 11.00 · clear

Player at end: mode foot, (-488.89, -40.39), 0 km/h, health 75, wanted 0, on Marine Drive.

- ok: at least eight stalls sell a vada pav for 20 rupees and +25 health

### combat-feel

Player hit feedback, recoil and the death sequence.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![player-hit](combat-feel/player-hit.png)

*player-hit* · 177 draw calls · 568424 triangles · clock 12.00 · clear

![death-1](combat-feel/death-1.png)

*death-1* · 184 draw calls · 590222 triangles · clock 12.00 · clear

![death-2](combat-feel/death-2.png)

*death-2* · 147 draw calls · 513011 triangles · clock 12.00 · clear

Player at end: mode dead, (-178, 120), 0 km/h, health 0, wanted 0, on grass.

- ok: recoil climbs and settles back

### marker-near

Standing in, and 25 m from, the story marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&weather=clear&mute=1&nosave=1`

![in-ring](marker-near/in-ring.png)

*in-ring* · 224 draw calls · 542568 triangles · clock 20.00 · clear

![from-26m](marker-near/from-26m.png)

*from-26m* · 291 draw calls · 767598 triangles · clock 20.00 · clear

Player at end: mode foot, (-338.28, -78.95), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### combat-cover

Cover: crouch behind a parked car with Q, get shot at, lean out to aim, fire back.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![in-cover](combat-cover/in-cover.png)

*in-cover* · 171 draw calls · 559591 triangles · clock 16.00 · clear

![under-fire](combat-cover/under-fire.png)

*under-fire* · 169 draw calls · 607280 triangles · clock 16.00 · clear

![return-fire](combat-cover/return-fire.png)

*return-fire* · 174 draw calls · 624849 triangles · clock 16.00 · clear

Player at end: mode foot, (111.05, -261.66), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: Q takes cover behind the car

### combat-punch

Bare hands: the wind-up, the blow landing, the man going down.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![wind-up](combat-punch/wind-up.png)

*wind-up* · 205 draw calls · 635245 triangles · clock 16.00 · clear

![contact](combat-punch/contact.png)

*contact* · 174 draw calls · 594486 triangles · clock 16.00 · clear

![down](combat-punch/down.png)

*down* · 180 draw calls · 588471 triangles · clock 16.00 · clear

Player at end: mode foot, (116.18, -267.86), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the punch lands

### play-stars-5

Five beacons on the HUD while the player is still on his feet.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.5&peds=0.4&time=21&weather=clear&pos=churchgate&mute=1&nosave=1`

![stars-5](play-stars-5/stars-5.png)

*stars-5* · 361 draw calls · 1073285 triangles · clock 21.00 · clear

Player at end: mode driving, (-268, -72), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: five stars and still at large

### out-cold-explosion

Killed by an explosion: the Out cold screen is dark and readable from the first frame.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=churchgate&mute=1&nosave=1`

![blast](out-cold-explosion/blast.png)

*blast* · 334 draw calls · 703639 triangles · clock 12.00 · clear

![out-cold](out-cold-explosion/out-cold.png)

*out-cold* · 294 draw calls · 672370 triangles · clock 12.00 · clear

Player at end: mode dead, (-268, -72), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

### shop-stock

Counter goods of the three kinds of kiosk, close up.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![food](shop-stock/food.png)

*food* · 194 draw calls · 481783 triangles · clock 11.00 · clear

![arms](shop-stock/arms.png)

*arms* · 225 draw calls · 551580 triangles · clock 11.00 · clear

![garage](shop-stock/garage.png)

*garage* · 115 draw calls · 223533 triangles · clock 11.00 · clear

Player at end: mode foot, (-86.53, 548.81), 2.1 km/h, health 100, wanted 0, on Wodehouse Road.

### mission-cleanup

Keep-clear zones and the arrest rule are handed back when a job is failed, abandoned or passed.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.3&peds=0.2&time=20&pos=churchgate&mute=1&nosave=1`

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: zones released and arrest rule reset at every mission end

### mission-taxi-guard

Mission 1 taxi: put back when it vanishes or is shoved away; F takes it rather than a nearer car.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=churchgate&mute=1&nosave=1`

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the taxi comes back when it vanishes and when it is shoved away
- ok: F takes the mission taxi

### r-dawn

06:00 on the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=6&weather=clear&cam=-494,2.6,-180,2,2,60&mute=1&nosave=1`

![dawn](r-dawn/dawn.png)

*dawn* · 253 draw calls · 785469 triangles · clock 6.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-morning

09:00 at Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=9&weather=clear&cam=-34.4,5,49.1,35,-0.5,60&mute=1&nosave=1`

![morning](r-morning/morning.png)

*morning* · 328 draw calls · 1216512 triangles · clock 9.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-noon

12:30 on the promenade, on foot.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12.5&weather=clear&mute=1&nosave=1`

![noon](r-noon/noon.png)

*noon* · 250 draw calls · 1100698 triangles · clock 12.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-noon-cst

Noon at CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![noon-cst](r-noon-cst/noon-cst.png)

*noon-cst* · 210 draw calls · 994369 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### r-dusk

The sea at the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](r-dusk/gateway-dusk.png)

*gateway-dusk* · 197 draw calls · 939361 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-sea-night

The Gateway at night: floodlit arch, its plaza and the water.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=21&weather=clear&cam=295.6,7,521.5,260,2.8,55&mute=1&nosave=1`

![gateway-night](r-sea-night/gateway-night.png)

*gateway-night* · 184 draw calls · 912465 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-rain-night

Wet road with traffic at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](r-rain-night/rain-night.png)

*rain-night* · 320 draw calls · 960894 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-rain-drive

A sedan in rain at Flora.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](r-rain-drive/rain-drive.png)

*rain-drive* · 282 draw calls · 1195628 triangles · clock 20.50 · rain

Player at end: mode driving, (-18.98, -3.01), 20.3 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-noon

Storm at noon on the Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm-noon](r-storm-noon/storm-noon.png)

*storm-noon* · 220 draw calls · 988908 triangles · clock 12.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-foot-lamp

The player on foot at night under a street lamp.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22&weather=clear&mute=1&nosave=1`

![foot-lamp](r-foot-lamp/foot-lamp.png)

*foot-lamp* · 282 draw calls · 1294251 triangles · clock 22.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-drive-night

Headlights on a dry road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&veh=taxi&time=22&weather=clear&mute=1&nosave=1`

![drive-night](r-drive-night/drive-night.png)

*drive-night* · 263 draw calls · 1057703 triangles · clock 22.00 · clear

Player at end: mode driving, (-480.12, -224.13), 24.8 km/h, health 100, wanted 0, on Marine Drive.

### r-explosion

An explosion at 0.1, 0.5 and 1.5 s, close up, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=17.6&weather=clear&manual=1&traffic=0&cam=-474,2.4,-60,0,2,60&mute=1&nosave=1`

![boom-early](r-explosion/boom-early.png)

*boom-early* · 229 draw calls · 682658 triangles · clock 17.60 · clear

![boom-mid](r-explosion/boom-mid.png)

*boom-mid* · 235 draw calls · 711597 triangles · clock 17.60 · clear

![boom-smoke](r-explosion/boom-smoke.png)

*boom-smoke* · 247 draw calls · 752063 triangles · clock 17.60 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-effects

Every small effect in a row: blood, dust, debris, sparks, fire, muzzle flash, decals.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&manual=1&traffic=0&cam=-474,1.4,-61,0,-6,60&mute=1&nosave=1`

![effects](r-effects/effects.png)

*effects* · 256 draw calls · 673899 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-wall

Bullet holes on a wall, 2.5 m from it, in daylight.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=11&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![wall](r-wall/wall.png)

*wall* · 144 draw calls · 575223 triangles · clock 11.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-programs

Every shader program alive, with the objects that use it.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=21&weather=rain&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-night

Storm at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-night/before.png)

*before* · 173 draw calls · 495782 triangles · clock 23.00 · storm

![flash](r-storm-night/flash.png)

*flash* · 226 draw calls · 925424 triangles · clock 23.00 · storm

![after](r-storm-night/after.png)

*after* · 224 draw calls · 919842 triangles · clock 23.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-storm-sea

Storm over the bay at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-sea/before.png)

*before* · 233 draw calls · 604547 triangles · clock 23.00 · storm

![flash](r-storm-sea/flash.png)

*flash* · 275 draw calls · 1037016 triangles · clock 23.00 · storm

![after](r-storm-sea/after.png)

*after* · 274 draw calls · 1037789 triangles · clock 23.00 · storm

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-tracers

Rifle fire crossing in front of the camera and from beside it, at dusk, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=haze&manual=1&traffic=0&mute=1&nosave=1`

![tracers](r-tracers/tracers.png)

*tracers* · 218 draw calls · 956970 triangles · clock 19.50 · haze

![tracers-2](r-tracers/tracers-2.png)

*tracers-2* · 181 draw calls · 859863 triangles · clock 19.50 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 90.8, wanted 0, on Veer Nariman Road.

### r-explosion-night

The same explosion at night, where exposure is highest.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&manual=1&traffic=0&cam=-474,2.4,-54,0,2,60&mute=1&nosave=1`

![night-flash](r-explosion-night/night-flash.png)

*night-flash* · 259 draw calls · 712520 triangles · clock 21.50 · clear

![night-early](r-explosion-night/night-early.png)

*night-early* · 262 draw calls · 742989 triangles · clock 21.50 · clear

![night-mid](r-explosion-night/night-mid.png)

*night-mid* · 266 draw calls · 759301 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-close-day

Player close up by day: skin, cloth, contact shade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=9.5&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![face](r-close-day/face.png)

*face* · 150 draw calls · 309719 triangles · clock 9.50 · clear

![back](r-close-day/back.png)

*back* · 118 draw calls · 281577 triangles · clock 9.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-cars-street

Paint and glass in a street by day: the reflected skyline.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=taxi&time=10&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![car](r-cars-street/car.png)

*car* · 299 draw calls · 701215 triangles · clock 10.00 · clear

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 281 draw calls · 1218483 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 122 draw calls · 600923 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 274 draw calls · 1109681 triangles · clock 19.17 · haze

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

*overview* · 329 draw calls · 1215814 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 324 draw calls · 852771 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 297 draw calls · 1281604 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 318 draw calls · 948626 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 227 draw calls · 1027291 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 339 draw calls · 1349963 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 261 draw calls · 1149678 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 306 draw calls · 1087691 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 319 draw calls · 1206939 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 213 draw calls · 964931 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 162 draw calls · 885166 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 283 draw calls · 1168526 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 240 draw calls · 1211048 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 245 draw calls · 917591 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 234 draw calls · 1241754 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 333 draw calls · 1099561 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 377 draw calls · 1232760 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-499,4.5,-330,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 133 draw calls · 653598 triangles · clock 22.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-causeway

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![w-causeway](w-causeway/w-causeway.png)

*w-causeway* · 196 draw calls · 1067524 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### w-bmc

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=19&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![w-bmc](w-bmc/w-bmc.png)

*w-bmc* · 301 draw calls · 1089029 triangles · clock 19.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-storm

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=storm&cam=-476,2.2,60,352,2,62&mute=1&nosave=1`

![w-storm](w-storm/w-storm.png)

*w-storm* · 311 draw calls · 1011661 triangles · clock 21.50 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-highcourt

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.6&weather=clear&cam=-178.9,6,77.3,82,4.8,62&mute=1&nosave=1`

![w-highcourt](w-highcourt/w-highcourt.png)

*w-highcourt* · 210 draw calls · 973104 triangles · clock 17.60 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.2&weather=clear&cam=438,34,-480,62,-12,62&mute=1&nosave=1`

![w-docks](w-docks/w-docks.png)

*w-docks* · 74 draw calls · 239859 triangles · clock 18.20 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=18.4&weather=clear&cam=-290,14,-150,350,-8,62&mute=1&nosave=1`

![w-rail](w-rail/w-rail.png)

*w-rail* · 256 draw calls · 1061342 triangles · clock 18.40 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-taj

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=19.3&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![w-taj](w-taj/w-taj.png)

*w-taj* · 301 draw calls · 1093840 triangles · clock 19.30 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-gateway

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.6&weather=clear&cam=142.1,3,522,105,8,62&mute=1&nosave=1`

![w-gateway](w-gateway/w-gateway.png)

*w-gateway* · 164 draw calls · 1002346 triangles · clock 18.60 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-play

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=rain&mute=1&nosave=1`

![w-play](w-play/w-play.png)

*w-play* · 227 draw calls · 1007348 triangles · clock 19.50 · rain

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: spawn points, surfaces, edges and landmarks are registered

### w-low

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=27.8&weather=clear&q=low&mute=1&nosave=1`

![w-low](w-low/w-low.png)

*w-low* · 231 draw calls · 859704 triangles · clock 3.80 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-med

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.3&weather=clear&q=med&mute=1&nosave=1`

![w-med](w-med/w-med.png)

*w-med* · 325 draw calls · 1328655 triangles · clock 17.30 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-day](c2-causeway-day/c2-causeway-day.png)

*c2-causeway-day* · 184 draw calls · 990019 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=39,1.7,540,270,3,60&mute=1&nosave=1`

![c2-causeway-shop](c2-causeway-shop/c2-causeway-shop.png)

*c2-causeway-shop* · 230 draw calls · 1173006 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-night](c2-causeway-night/c2-causeway-night.png)

*c2-causeway-night* · 237 draw calls · 1169394 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-dn-road

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=62,1.75,-118,28,4,64&mute=1&nosave=1`

![c2-dn-road](c2-dn-road/c2-dn-road.png)

*c2-dn-road* · 296 draw calls · 1185456 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-fort-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-60,1.7,-14,350,4,62&mute=1&nosave=1`

![c2-fort-shop](c2-fort-shop/c2-fort-shop.png)

*c2-fort-shop* · 354 draw calls · 1296883 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-marine

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-484,3,60,30,6,62&mute=1&nosave=1`

![c2-marine](c2-marine/c2-marine.png)

*c2-marine* · 379 draw calls · 1216897 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-wankhede

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-500,4,-250,30,5,64&mute=1&nosave=1`

![c2-wankhede](c2-wankhede/c2-wankhede.png)

*c2-wankhede* · 334 draw calls · 1305570 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-oval

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=12&weather=clear&cam=-215,2.2,200,30,-2,64&mute=1&nosave=1`

![c2-oval](c2-oval/c2-oval.png)

*c2-oval* · 299 draw calls · 1036982 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### c2-churchgate-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![c2-churchgate-rail](c2-churchgate-rail/c2-churchgate-rail.png)

*c2-churchgate-rail* · 238 draw calls · 984536 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-cst-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=262,2.9,-505,0,-2,66&mute=1&nosave=1`

![c2-cst-rail](c2-cst-rail/c2-cst-rail.png)

*c2-cst-rail* · 181 draw calls · 889671 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c2-docks](c2-docks/c2-docks.png)

*c2-docks* · 79 draw calls · 247296 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c2-regal

URL: `/?seed=1947&freeze=1&hud=0&pos=regal&time=12&weather=clear&cam=32,7,440,0,-12,64&mute=1&nosave=1`

![c2-regal](c2-regal/c2-regal.png)

*c2-regal* · 424 draw calls · 1440695 triangles · clock 12.00 · clear

Player at end: mode foot, (30, 372), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### c2-jetty

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=206,4.5,496,60,-10,66&mute=1&nosave=1`

![c2-jetty](c2-jetty/c2-jetty.png)

*c2-jetty* · 170 draw calls · 812619 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-690,4,-862,200,-8,64&mute=1&nosave=1`

![c2-chowpatty](c2-chowpatty/c2-chowpatty.png)

*c2-chowpatty* · 212 draw calls · 673254 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-bazaar

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=16&weather=clear&cam=40.5,1.7,556,215,-4,64&mute=1&nosave=1`

![c2-bazaar](c2-bazaar/c2-bazaar.png)

*c2-bazaar* · 186 draw calls · 865182 triangles · clock 16.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-jetty-close

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=213,2.4,506,75,-10,64&mute=1&nosave=1`

![c2-jetty-close](c2-jetty-close/c2-jetty-close.png)

*c2-jetty-close* · 89 draw calls · 485983 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-wet

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=rain&cam=-489,2,-120,350,-4,62&mute=1&nosave=1`

![c2-wet](c2-wet/c2-wet.png)

*c2-wet* · 250 draw calls · 735280 triangles · clock 20.50 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-sea

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=216,9,520,95,-6,62&mute=1&nosave=1`

![c2-sea](c2-sea/c2-sea.png)

*c2-sea* · 102 draw calls · 472919 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-vadapav

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=45.6,1.75,-130.4,113,-6,58&mute=1&nosave=1`

![c2-vadapav](c2-vadapav/c2-vadapav.png)

*c2-vadapav* · 180 draw calls · 997359 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-spawn

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&mute=1&nosave=1`

![c2-spawn](c2-spawn/c2-spawn.png)

*c2-spawn* · 180 draw calls · 938688 triangles · clock 12.00 · clear

![c2-spawn-b](c2-spawn/c2-spawn-b.png)

*c2-spawn-b* · 177 draw calls · 931788 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c3-sea-top

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-900,320,-100,180,-60,60&mute=1&nosave=1`

![c3-sea-top](c3-sea-top/c3-sea-top.png)

*c3-sea-top* · 63 draw calls · 326690 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-oval-top

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-215,190,140,0,-75,60&mute=1&nosave=1`

![c3-oval-top](c3-oval-top/c3-oval-top.png)

*c3-oval-top* · 90 draw calls · 694736 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c3-ballard

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=362,14,-392,330,-14,64&mute=1&nosave=1`

![c3-ballard](c3-ballard/c3-ballard.png)

*c3-ballard* · 287 draw calls · 962897 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-ships

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=640,14,-640,300,-3,62&mute=1&nosave=1`

![c3-ships](c3-ships/c3-ships.png)

*c3-ships* · 179 draw calls · 386748 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-dock-night

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=21&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c3-dock-night](c3-dock-night/c3-dock-night.png)

*c3-dock-night* · 82 draw calls · 252106 triangles · clock 21.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-marine-lanes

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-500,60,-60,20,-35,62&mute=1&nosave=1`

![c3-marine-lanes](c3-marine-lanes/c3-marine-lanes.png)

*c3-marine-lanes* · 299 draw calls · 1033286 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c3-causeway-night](c3-causeway-night/c3-causeway-night.png)

*c3-causeway-night* · 195 draw calls · 1019077 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c4-overview

The whole map by day: lane grid, varied blocks, natural shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![c4-overview](c4-overview/c4-overview.png)

*c4-overview* · 337 draw calls · 1222772 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-girgaon-top

Girgaon blocks from the air.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=10&weather=clear&cam=-330,200,-640,20,-45,60&mute=1&nosave=1`

![c4-girgaon-top](c4-girgaon-top/c4-girgaon-top.png)

*c4-girgaon-top* · 166 draw calls · 605587 triangles · clock 10.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c4-colaba-shore

Colaba west shore: rocks, mud and mangroves.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=15&weather=clear&cam=-420,120,760,60,-28,62&mute=1&nosave=1`

![c4-colaba-shore](c4-colaba-shore/c4-colaba-shore.png)

*c4-colaba-shore* · 223 draw calls · 497895 triangles · clock 15.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c4-gateway-dusk

Sea off the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320,9,517,280,0,55&mute=1&nosave=1`

![c4-gateway-dusk](c4-gateway-dusk/c4-gateway-dusk.png)

*c4-gateway-dusk* · 270 draw calls · 1243567 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c4-rail

Railway corridor from a bridge.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,7,-160,355,-8,62&mute=1&nosave=1`

![c4-rail](c4-rail/c4-rail.png)

*c4-rail* · 227 draw calls · 965614 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-junction

Junction aprons and markings.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-262,17,-52,75,-34,62&mute=1&nosave=1`

![c4-junction](c4-junction/c4-junction.png)

*c4-junction* · 248 draw calls · 1141899 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-trees

Street trees and median planting at eye level.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-479,2.4,-60,40,4,62&mute=1&nosave=1`

![c4-trees](c4-trees/c4-trees.png)

*c4-trees* · 317 draw calls · 1051163 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c4-forecourt

CST side forecourt that held a lone tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=13.5&weather=clear&cam=330,9,-395,200,-10,62&mute=1&nosave=1`

![c4-forecourt](c4-forecourt/c4-forecourt.png)

*c4-forecourt* · 312 draw calls · 1224945 triangles · clock 13.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c4-train-window-cut

Eye of a passenger in the cutting: banks and city, not a wall.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-414,-3.5,-694,61,6,62&mute=1&nosave=1`

![c4-train-window-cut](c4-train-window-cut/c4-train-window-cut.png)

*c4-train-window-cut* · 197 draw calls · 669754 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-train-window-flat

Passenger eye on the level, looking across the fence.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,2.5,-440,60,3,62&mute=1&nosave=1`

![c4-train-window-flat](c4-train-window-flat/c4-train-window-flat.png)

*c4-train-window-flat* · 260 draw calls · 1060802 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-train-window-ramp

Passenger eye where the line drops into the cutting.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-350,-2,-584,40,5,62&mute=1&nosave=1`

![c4-train-window-ramp](c4-train-window-ramp/c4-train-window-ramp.png)

*c4-train-window-ramp* · 251 draw calls · 917547 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.


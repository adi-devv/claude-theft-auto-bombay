# Capture index — captures/round-3

- Captured: 2026-12-26T23:42:56.076Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 266, failed gates: 4
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| garage-day | drive | 327 | 676245 | stepped | – | 1.813 | 18 | 0 | 0 | pass |
| garage-new | drive | 346 | 661354 | stepped | – | 1.483 | 11 | 0 | 0 | pass |
| closeups-cars | drive | 288 | 521647 | stepped | – | 0.495 | 8 | 0 | 0 | pass |
| closeups-fast | drive | 286 | 498676 | stepped | – | 0.589 | 8 | 0 | 0 | pass |
| closeups-odd | drive | 292 | 516340 | stepped | – | 0.523 | 8 | 0 | 0 | pass |
| closeups-night | drive | 300 | 551914 | stepped | – | 0.526 | 8 | 0 | 0 | pass |
| handling-auto | drive | 227 | 75956 | 125 | 8.1 | 0.202 | 8 | 0 | 0 | pass |
| handling-taxi | drive | 227 | 81354 | 125 | 8.1 | 0.201 | 8 | 0 | 0 | pass |
| handling-bus | drive | 227 | 88722 | 125 | 8.1 | 0.17 | 8 | 0 | 0 | pass |
| handling-scooter | drive | 227 | 71054 | 125 | 8.1 | 0.158 | 8 | 0 | 0 | pass |
| handling-bike | drive | 227 | 73190 | 125 | 8.1 | 0.162 | 8 | 0 | 0 | pass |
| handling-hatch | drive | 227 | 81284 | 125 | 8.1 | 0.167 | 8 | 0 | 0 | pass |
| handling-sedan | drive | 227 | 79872 | 125 | 8.1 | 0.158 | 8 | 0 | 0 | pass |
| handling-suv | drive | 227 | 82052 | 125 | 8.1 | 0.184 | 8 | 0 | 0 | pass |
| handling-sports | drive | 227 | 79600 | 126.6 | 8.1 | 0.176 | 8 | 0 | 0 | pass |
| handling-police | drive | 227 | 83468 | 125 | 8.1 | 0.176 | 8 | 0 | 0 | pass |
| handling-van | drive | 227 | 81174 | 125 | 8.1 | 0.146 | 8 | 0 | 0 | pass |
| handling-sedan2 | drive | 227 | 81148 | 125 | 8.1 | 0.16 | 8 | 0 | 0 | pass |
| handling-sedan3 | drive | 227 | 78872 | 125 | 8.1 | 0.159 | 8 | 0 | 0 | pass |
| handling-sports2 | drive | 227 | 79266 | 125 | 8.1 | 0.175 | 8 | 0 | 0 | pass |
| handling-sports3 | drive | 227 | 77822 | 126.6 | 8.1 | 0.175 | 8 | 0 | 0 | pass |
| enter-exit | drive | 274 | 457147 | stepped | – | 0.124 | 8 | 0 | 0 | pass |
| pull-out | drive | 275 | 451244 | stepped | – | 0.24 | 8 | 2 | 0 | pass |
| bail-out | drive | 315 | 518898 | stepped | – | 0.224 | 8 | 0 | 0 | pass |
| on-foot | drive | 269 | 62996 | 125 | 8.1 | 0.204 | 7 | 0 | 0 | pass |
| crash-and-burn | drive | 27 | 79156 | stepped | – | 0.095 | 8 | 0 | 0 | pass |
| breakable | drive | 26 | 77008 | stepped | – | 0.15 | 8 | 0 | 0 | pass |
| chase-cams | drive | 273 | 472374 | stepped | – | 0.125 | 8 | 0 | 0 | pass |
| headlights-night | drive | 246 | 461225 | stepped | – | 0.553 | 12 | 0 | 0 | pass |
| boat-gateway | drive | 378 | 859175 | stepped | – | 0.225 | 8 | 0 | 0 | pass |
| fleet-perf | drive | 95 | 314256 | 125 | 8.1 | 0.645 | 35 | 0 | 0 | pass |
| fleet-28 | drive | 76 | 245160 | stepped | – | 0.784 | 35 | 0 | 0 | pass |
| play-default-start | integ | 288 | 1131416 | 105.3 | 16.1 | 1.963 | 27 | 204 | 0 | pass |
| play-walk-promenade | integ | 299 | 1041302 | 123.5 | 16.1 | 1.74 | 27 | 202 | 0 | pass |
| play-drive-taxi-night | integ | 310 | 1027012 | 125 | 16 | 2.057 | 27 | 163 | 0 | pass |
| play-drive-rain | integ | 258 | 1119428 | 62.9 | 16.1 | 1.648 | 27 | 113 | 0 | pass |
| play-police-siren | integ | 296 | 983523 | 123.5 | 16.3 | 1.911 | 27 | 165 | 0 | pass |
| play-storm-causeway | integ | 266 | 881254 | 64.5 | 16.1 | 1.622 | 23 | 85 | 0 | pass |
| lm-malabar-day | landmarks | 156 | 537602 | 125 | 8.1 | 1.38 | 27 | 94 | 0 | pass |
| lm-malabar-night | landmarks | 170 | 647428 | 123.5 | 15.2 | 1.578 | 27 | 123 | 0 | pass |
| lm-malabar-chowpatty-day | landmarks | 124 | 583503 | 125 | 8.1 | 1.362 | 10 | 158 | 0 | pass |
| lm-malabar-chowpatty-night | landmarks | 129 | 568371 | 125 | 8.1 | 1.185 | 11 | 152 | 0 | pass |
| lm-nariman-day | landmarks | 192 | 625834 | 125 | 8.1 | 1.48 | 27 | 100 | 0 | pass |
| lm-nariman-night | landmarks | 201 | 668894 | 125 | 16 | 1.732 | 27 | 142 | 0 | pass |
| lm-churchgate-day | landmarks | 333 | 1129644 | 125 | 16 | 1.863 | 20 | 201 | 0 | pass |
| lm-churchgate-night | landmarks | 363 | 1146106 | 122 | 16.3 | 2.052 | 21 | 201 | 0 | pass |
| lm-kalaghoda-day | landmarks | 277 | 1050655 | 125 | 16 | 1.868 | 27 | 156 | 0 | pass |
| lm-kalaghoda-night | landmarks | 314 | 1154288 | 125 | 16 | 1.886 | 27 | 156 | 0 | pass |
| lm-flora-day | landmarks | 337 | 1131308 | 125 | 16 | 2.08 | 27 | 174 | 0 | pass |
| lm-flora-night | landmarks | 354 | 1200502 | 123.5 | 16.1 | 1.889 | 27 | 166 | 0 | pass |
| lm-wankhede-day | landmarks | 313 | 998804 | 125 | 16 | 1.419 | 27 | 150 | 0 | pass |
| lm-wankhede-night | landmarks | 346 | 1066768 | 125 | 16.1 | 1.699 | 27 | 181 | 0 | pass |
| lm-university-day | landmarks | 252 | 962144 | 125 | 16 | 1.586 | 25 | 163 | 0 | pass |
| lm-university-night | landmarks | 272 | 888336 | 123.5 | 16.1 | 1.57 | 26 | 124 | 0 | pass |
| lm-horniman-day | landmarks | 189 | 1000310 | 125 | 16 | 1.77 | 27 | 150 | 0 | pass |
| lm-horniman-dusk | landmarks | 196 | 985978 | 125 | 16 | 1.855 | 27 | 146 | 0 | pass |
| lm-gateway-day | landmarks | 247 | 1025042 | 125 | 16 | 1.951 | 27 | 173 | 0 | pass |
| lm-gateway-night | landmarks | 267 | 1049412 | 125 | 16 | 2.095 | 27 | 184 | 0 | pass |
| lm-crawford-day | landmarks | 266 | 770619 | 125 | 16.1 | 1.805 | 27 | 149 | 0 | pass |
| lm-crawford-night | landmarks | 292 | 810069 | 125 | 16 | 1.837 | 27 | 145 | 0 | pass |
| lm-ballard-day | landmarks | 192 | 834097 | 125 | 16 | 1.897 | 27 | 144 | 0 | pass |
| lm-ballard-night | landmarks | 189 | 829840 | 125 | 16 | 2.155 | 27 | 142 | 0 | pass |
| lm-eros-day | landmarks | 226 | 1095284 | 125 | 16.1 | 1.938 | 27 | 213 | 0 | pass |
| lm-eros-night | landmarks | 233 | 1014266 | 125 | 16 | 1.854 | 27 | 162 | 0 | pass |
| lm-cst-day | landmarks | 240 | 1029257 | 125 | 16 | 2.143 | 27 | 155 | 0 | pass |
| lm-cst-night | landmarks | 254 | 1043333 | 125 | 16 | 1.866 | 27 | 167 | 0 | pass |
| lm-highcourt-day | landmarks | 262 | 1065870 | 125 | 16 | 1.711 | 25 | 200 | 0 | pass |
| lm-highcourt-night | landmarks | 282 | 993025 | 125 | 16 | 1.649 | 27 | 145 | 0 | pass |
| lm-soona-day | landmarks | 347 | 921058 | 125 | 16.1 | 2.002 | 27 | 107 | 0 | pass |
| lm-soona-night | landmarks | 371 | 1037707 | 125 | 16.1 | 1.649 | 27 | 135 | 0 | pass |
| lm-wellington-day | landmarks | 335 | 1215744 | 125 | 16.1 | 1.906 | 27 | 177 | 0 | pass |
| lm-wellington-night | landmarks | 353 | 1241086 | 123.5 | 16 | 1.813 | 27 | 175 | 0 | pass |
| lm-regal-day | landmarks | 234 | 1145623 | 123.5 | 16.2 | 2.238 | 27 | 168 | 0 | pass |
| lm-regal-night | landmarks | 252 | 1181461 | 125 | 16.1 | 2.426 | 27 | 167 | 0 | pass |
| lm-nariman-near-day | landmarks | 212 | 775753 | 125 | 16 | 1.6 | 27 | 134 | 0 | pass |
| lm-nariman-near-night | landmarks | 216 | 894840 | 125 | 16 | 1.761 | 27 | 177 | 0 | pass |
| lm-gatehouse-day | landmarks | 145 | 534738 | 125 | 8.1 | 2.133 | 26 | 121 | 0 | pass |
| lm-gatehouse-night | landmarks | 148 | 554206 | 125 | 16 | 1.937 | 27 | 121 | 0 | pass |
| lm-taj-day | landmarks | 262 | 954918 | 125 | 16 | 2.149 | 27 | 187 | 0 | pass |
| lm-taj-night | landmarks | 270 | 950080 | 125 | 16 | 2.048 | 27 | 189 | 0 | pass |
| lm-bmc-day | landmarks | 311 | 1084513 | 125 | 16 | 1.742 | 27 | 173 | 0 | pass |
| lm-bmc-night | landmarks | 339 | 1134943 | 125 | 16 | 2.005 | 27 | 173 | 0 | pass |
| lm-gateway-plaza-day | landmarks | 167 | 887839 | 125 | 15.6 | 1.501 | 14 | 163 | 0 | pass |
| soak-marine-drive | life | 315 | 1108383 | stepped | – | 1.567 | 27 | 199 | 0 | pass |
| soak-cst | life | 302 | 1186339 | stepped | – | 1.067 | 27 | 169 | 0 | pass |
| soak-causeway | life | 268 | 993309 | stepped | – | 1.959 | 27 | 130 | 0 | pass |
| soak-regal | life | 404 | 1317102 | stepped | – | 0.841 | 26 | 175 | 0 | pass |
| soak-noon-ballard | life | 330 | 646116 | stepped | – | 2.29 | 27 | 126 | 0 | pass |
| noon-cst | life | 240 | 1027653 | 123.5 | 16.3 | 2.245 | 27 | 154 | 0 | pass |
| noon-flora | life | 337 | 1131308 | 125 | 16 | 2.197 | 27 | 174 | 0 | pass |
| noon-churchgate | life | 291 | 1142087 | 123.5 | 16.1 | 1.832 | 27 | 192 | 0 | pass |
| noon-chowpatty | life | 401 | 1252335 | 123.5 | 16.1 | 2.025 | 27 | 175 | 0 | pass |
| noon-marine-drive | life | 371 | 1056405 | 125 | 16 | 1.657 | 27 | 101 | 0 | pass |
| spawn-clearance | life | 455 | 748551 | stepped | – | 1.084 | 27 | 109 | 0 | pass |
| train-ride | life | 316 | 1163107 | stepped | – | 0.515 | 10 | 87 | 0 | pass |
| train-ride-cst | life | 341 | 1329255 | stepped | – | 0.618 | 27 | 144 | 0 | pass |
| trains | life | 327 | 953133 | stepped | – | 3.111 | 17 | 204 | 0 | pass |
| signals | life | 289 | 944911 | stepped | – | 1.066 | 27 | 173 | 0 | pass |
| roundabout | life | 313 | 1095790 | stepped | – | 0.871 | 23 | 180 | 0 | pass |
| peds-flee | life | 177 | 893699 | stepped | – | 2.045 | 17 | 179 | 0 | pass |
| ped-hurt | life | 231 | 1047010 | stepped | – | 1.366 | 27 | 165 | 0 | pass |
| wanted-arrest | life | 308 | 1330887 | stepped | – | 1.039 | 27 | 148 | 0 | pass |
| wanted-escape | life | 294 | 879417 | stepped | – | 1.068 | 27 | 167 | 0 | pass |
| wanted-lethal-3 | life | 302 | 1154875 | stepped | – | 1.826 | 27 | 185 | 0 | pass |
| wanted-lethal-4 | life | 304 | 1255382 | stepped | – | 1.959 | 27 | 189 | 0 | pass |
| wanted-lethal-5 | life | 304 | 1120190 | stepped | – | 2.753 | 27 | 185 | 0 | pass |
| wanted-2 | life | 316 | 1317997 | stepped | – | 1.21 | 27 | 213 | 0 | pass |
| small-hours | life | 242 | 449580 | stepped | – | 0.512 | 17 | 37 | 0 | pass |
| wanted-3 | life | 326 | 1299985 | stepped | – | 1.247 | 26 | 218 | 0 | pass |
| wanted-5 | life | 350 | 1140546 | stepped | – | 1.302 | 27 | 133 | 0 | pass |
| wanted-chase | life | 370 | 1049649 | stepped | – | 1.028 | 21 | 80 | 0 | pass |
| cricket | life | 222 | 835876 | stepped | – | 0.902 | 27 | 168 | 0 | pass |
| gateway | life | 142 | 594279 | stepped | – | 0.532 | 7 | 109 | 0 | pass |
| determinism-a | life | 264 | 1081393 | stepped | – | 1.118 | 27 | 180 | 0 | pass |
| determinism-b | life | 264 | 1081393 | stepped | – | 1.123 | 27 | 180 | 0 | pass |
| people-lineup | people | 222 | 706831 | stepped | – | 0.164 | 7 | 0 | 0 | pass |
| people-gaits | people | 216 | 595467 | stepped | – | 0.843 | 7 | 0 | 0 | pass |
| people-street | people | 262 | 1043152 | 123.5 | 16 | 1.591 | 27 | 178 | 0 | pass |
| people-crowd | people | 241 | 1193043 | 123.5 | 16.2 | 1.23 | 15 | 164 | 0 | pass |
| people-street-night | people | 280 | 1225433 | 66.2 | 16.1 | 1.944 | 27 | 205 | 0 | pass |
| people-curves | people | 227 | 344636 | 128.2 | 8.1 | 0.234 | 7 | 0 | 0 | pass |
| people-sit | people | 351 | 1283875 | 125 | 16 | 1.436 | 20 | 180 | 0 | pass |
| people-driver | people | 220 | 198925 | 125 | 8.1 | 0.28 | 8 | 0 | 0 | pass |
| people-respawn-camera | people | 319 | 633131 | 125 | 15.6 | 0.599 | 7 | 35 | 0 | pass |
| people-boat | people | 343 | 413446 | 125 | 8.1 | 0.634 | 7 | 34 | 0 | pass |
| people-bust-camera | people | 354 | 775720 | 125 | 16 | 0.589 | 8 | 40 | 0 | pass |
| people-end-frames | people | 319 | 754206 | 65.4 | 16.1 | 0.633 | 10 | 43 | 0 | pass |
| people-in-crowd | people | 292 | 1199396 | 64.9 | 16.4 | 1.316 | 15 | 93 | 0 | pass |
| people-train | people | 379 | 1161438 | 117.6 | 16.1 | 0.718 | 8 | 84 | 0 | pass |
| people-aim | people | 289 | 582736 | 125 | 16 | 0.306 | 7 | 0 | 0 | pass |
| people-bench | people | 249 | 487672 | 125 | 8.1 | 0.796 | 12 | 42 | 0 | pass |
| people-far-shore | people | 112 | 100141 | 125 | 8.1 | 0.371 | 7 | 0 | 0 | pass |
| people-closeup-night | people | 239 | 544669 | stepped | – | 0.232 | 7 | 0 | 0 | pass |
| people-cst-night | people | 316 | 1453606 | 63.7 | 16.1 | 1.705 | 27 | 166 | 0 | pass |
| mission-m1_delivery-pass | play | 362 | 536289 | stepped | – | 0.251 | 8 | 0 | 0 | pass |
| mission-m2_chase-pass | play | 375 | 498716 | stepped | – | 0.323 | 7 | 0 | 0 | pass |
| mission-m3_tail-pass | play | 390 | 927634 | stepped | – | 0.333 | 8 | 0 | 0 | pass |
| mission-m4_heist-pass | play | 408 | 1028448 | stepped | – | 0.473 | 8 | 2 | 0 | pass |
| mission-m5_finale-pass | play | 344 | 440344 | stepped | – | 0.489 | 7 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 353 | 818737 | stepped | – | 0.093 | 8 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 410 | 804858 | stepped | – | 0.192 | 7 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 326 | 731378 | stepped | – | 0.188 | 9 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 387 | 731743 | stepped | – | 0.684 | 9 | 1 | 0 | pass |
| mission-m5_finale-fail | play | 243 | 580636 | stepped | – | 0.269 | 7 | 0 | 0 | pass |
| combat-weapons | play | 243 | 637148 | stepped | – | 0.351 | 12 | 2 | 0 | pass |
| combat-shots-visual | play | 220 | 461601 | stepped | – | 0.453 | 7 | 0 | 0 | pass |
| pickups | play | 229 | 546686 | stepped | – | 0.364 | 7 | 0 | 0 | pass |
| shop-purchase | play | 234 | 492530 | stepped | – | 0.672 | 8 | 0 | 0 | pass |
| fare | play | 258 | 480621 | stepped | – | 0.402 | 8 | 1 | 0 | pass |
| race | play | 384 | 898258 | stepped | – | 0.387 | 8 | 0 | 0 | pass |
| races-routes | play | 397 | 616350 | stepped | – | 0.237 | 10 | 0 | 0 | pass |
| wasted | play | 283 | 568985 | stepped | – | 0.121 | 7 | 0 | 0 | pass |
| busted | play | 176 | 403898 | stepped | – | 0.208 | 7 | 0 | 0 | pass |
| save-load | play | 357 | 459455 | stepped | – | 1.396 | 7 | 0 | 0 | pass |
| hud-driving | play | 268 | 1275256 | 65.8 | 16.1 | 1.923 | 25 | 156 | 0 | pass |
| hud-foot | play | 264 | 1193884 | 123.5 | 16.1 | 1.967 | 27 | 204 | 0 | pass |
| menus | play | 167 | 917429 | 125 | 16.1 | 1.548 | 15 | 163 | 0 | pass |
| title | play | 299 | 1005074 | 122 | 16.3 | 1.18 | 27 | 190 | 0 | pass |
| hud-hidden | play | 138 | 589916 | stepped | – | 1.712 | 17 | 158 | 0 | pass |
| audio-offline | play | 196 | 296661 | stepped | – | 0.387 | 7 | 0 | 0 | pass |
| driven-m1 | play | 419 | 909588 | stepped | – | 0.725 | 15 | 64 | 0 | pass |
| driven-m1-seed7 | play | 418 | 948134 | stepped | – | 0.837 | 14 | 72 | 0 | pass |
| driven-m1-seed2026 | play | 410 | 1031725 | stepped | – | 0.854 | 23 | 83 | 0 | FAIL |
| driven-m2 | play | 450 | 811904 | stepped | – | 0.814 | 14 | 60 | 0 | pass |
| driven-m2-seed7 | play | 457 | 818139 | stepped | – | 0.843 | 20 | 56 | 0 | pass |
| driven-m2-seed2026 | play | 452 | 689417 | stepped | – | 0.885 | 19 | 60 | 0 | pass |
| driven-m3 | play | 413 | 836352 | stepped | – | 0.793 | 16 | 43 | 0 | pass |
| driven-m3-seed7 | play | 417 | 849343 | stepped | – | 0.996 | 20 | 49 | 0 | pass |
| driven-m3-seed2026 | play | 417 | 915160 | stepped | – | 0.945 | 21 | 60 | 0 | pass |
| driven-m4 | play | 401 | 933122 | stepped | – | 0.977 | 16 | 64 | 0 | pass |
| driven-m4-seed7 | play | 409 | 899795 | stepped | – | 0.93 | 18 | 66 | 0 | pass |
| driven-m4-seed2026 | play | 395 | 992751 | stepped | – | 1.052 | 16 | 74 | 0 | FAIL |
| driven-m5 | play | 478 | 936130 | stepped | – | 0.725 | 17 | 53 | 0 | FAIL |
| driven-m5-seed7 | play | 480 | 928863 | stepped | – | 0.866 | 14 | 69 | 0 | pass |
| driven-m5-seed2026 | play | 484 | 1069765 | stepped | – | 0.908 | 21 | 86 | 0 | FAIL |
| driven-yacht | play | 342 | 761947 | stepped | – | 1.304 | 15 | 65 | 0 | pass |
| train-service | play | 274 | 671453 | stepped | – | 0.376 | 7 | 0 | 0 | pass |
| sit-prompt | play | 96 | 178199 | stepped | – | 0.467 | 7 | 0 | 0 | pass |
| thunder-position | play | 200 | 305163 | stepped | – | 0.493 | 7 | 0 | 0 | pass |
| responsive | play | 309 | 916454 | 125 | 16.2 | 0.102 | 16 | 61 | 0 | pass |
| train-ride | play | 263 | 711060 | stepped | – | 0.099 | 7 | 0 | 0 | pass |
| respawn-all | play | 405 | 488055 | stepped | – | 0.098 | 7 | 0 | 0 | pass |
| vada-pav | play | 333 | 655401 | stepped | – | 0.979 | 7 | 0 | 0 | pass |
| combat-feel | play | 200 | 522506 | stepped | – | 0.178 | 7 | 0 | 0 | pass |
| marker-near | play | 284 | 727933 | stepped | – | 0.225 | 7 | 0 | 0 | pass |
| r-dawn | render | 293 | 926084 | 125 | 16 | 1.545 | 26 | 107 | 0 | pass |
| r-morning | render | 342 | 1200839 | 123.5 | 16.1 | 1.922 | 27 | 147 | 0 | pass |
| r-noon | render | 260 | 1082493 | 123.5 | 16.1 | 1.528 | 27 | 174 | 0 | pass |
| r-noon-cst | render | 250 | 1087195 | 125 | 16 | 2.075 | 27 | 157 | 0 | pass |
| r-dusk | render | 238 | 1019046 | 125 | 16.1 | 1.853 | 21 | 194 | 0 | pass |
| r-sea-night | render | 244 | 1014466 | 125 | 16 | 1.769 | 23 | 204 | 0 | pass |
| r-rain-night | render | 318 | 843834 | 123.5 | 16.1 | 1.577 | 27 | 74 | 0 | pass |
| r-rain-drive | render | 280 | 1138726 | 62.9 | 16.1 | 1.789 | 27 | 111 | 0 | pass |
| r-storm-noon | render | 233 | 936983 | 64.1 | 16.1 | 1.682 | 27 | 116 | 0 | pass |
| r-foot-lamp | render | 266 | 1188115 | 69.9 | 16.1 | 1.682 | 27 | 183 | 0 | pass |
| r-drive-night | render | 290 | 951970 | 123.5 | 16.1 | 1.957 | 27 | 168 | 0 | pass |
| r-explosion | render | 282 | 709128 | stepped | – | 0.898 | 7 | 130 | 0 | pass |
| r-effects | render | 283 | 612737 | stepped | – | 1.047 | 7 | 115 | 0 | pass |
| r-wall | render | 143 | 509446 | stepped | – | 0.501 | 7 | 0 | 0 | pass |
| r-programs | render | 275 | 1018056 | 63.7 | 16.2 | 1.95 | 27 | 108 | 0 | pass |
| r-storm-night | render | 222 | 875948 | stepped | – | 1.299 | 23 | 82 | 0 | pass |
| r-storm-sea | render | 289 | 917859 | stepped | – | 1.18 | 27 | 84 | 0 | pass |
| r-tracers | render | 263 | 851490 | stepped | – | 1.203 | 7 | 146 | 0 | pass |
| r-explosion-night | render | 288 | 712966 | stepped | – | 1.305 | 7 | 134 | 0 | pass |
| r-close-day | render | 195 | 273066 | stepped | – | 0.324 | 7 | 0 | 0 | pass |
| r-cars-street | render | 291 | 631017 | stepped | – | 0.323 | 8 | 0 | 0 | pass |
| boot-default | smoke | 287 | 1183489 | 123.5 | 16.1 | 1.943 | 27 | 204 | 0 | pass |
| seeded-url | smoke | 157 | 640436 | 123.5 | 16.2 | 1.257 | 13 | 84 | 0 | pass |
| manual-determinism | smoke | 248 | 1024328 | stepped | – | 1.053 | 27 | 161 | 0 | pass |
| input-path | smoke | 326 | 1010140 | 125 | 31 | 2.972 | 27 | 137 | 0 | pass |
| view-map-overview | views | 351 | 1206673 | 123.5 | 16.1 | 1.818 | 15 | 166 | 0 | pass |
| view-marine-drive-necklace | views | 335 | 840450 | 125 | 16 | 1.533 | 27 | 131 | 0 | pass |
| view-marine-drive-street | views | 282 | 1180833 | 123.5 | 16.3 | 1.906 | 27 | 190 | 0 | pass |
| view-marine-drive-rain | views | 306 | 833564 | 123.5 | 16 | 1.8 | 27 | 70 | 0 | pass |
| view-gateway | views | 235 | 1019046 | 125 | 16 | 1.856 | 21 | 194 | 0 | pass |
| view-taj | views | 336 | 1334711 | 125 | 16 | 2.191 | 27 | 197 | 0 | pass |
| view-cst | views | 255 | 1095509 | 125 | 16 | 2.199 | 27 | 159 | 0 | pass |
| view-bmc | views | 303 | 1084540 | 125 | 16.1 | 1.975 | 27 | 174 | 0 | pass |
| view-flora | views | 327 | 1211468 | 123.5 | 16 | 2.027 | 27 | 154 | 0 | pass |
| view-rajabai | views | 250 | 973265 | 125 | 16 | 1.795 | 27 | 170 | 0 | pass |
| view-horniman | views | 207 | 1055044 | 125 | 16 | 1.92 | 27 | 158 | 0 | pass |
| view-kala-ghoda | views | 280 | 1090068 | 66.7 | 16.1 | 1.656 | 27 | 98 | 0 | pass |
| view-churchgate | views | 228 | 1052181 | 125 | 16.1 | 2.062 | 27 | 158 | 0 | pass |
| view-crawford | views | 280 | 837307 | 125 | 16.1 | 2.093 | 27 | 151 | 0 | pass |
| view-causeway | views | 231 | 1137363 | 125 | 16.1 | 1.857 | 27 | 160 | 0 | pass |
| view-ballard | views | 297 | 948922 | 125 | 16 | 2.194 | 27 | 153 | 0 | pass |
| view-chowpatty | views | 393 | 1285728 | 125 | 16 | 2.045 | 27 | 190 | 0 | pass |
| view-malabar-backdrop | views | 133 | 699731 | 125 | 16 | 1.787 | 27 | 128 | 0 | pass |
| w-causeway | world | 231 | 1132501 | 125 | 16 | 2.041 | 27 | 159 | 0 | pass |
| w-bmc | world | 299 | 1080837 | 123.5 | 16.1 | 1.934 | 27 | 174 | 0 | pass |
| w-storm | world | 330 | 816390 | 122 | 16.1 | 1.558 | 27 | 85 | 0 | pass |
| w-highcourt | world | 251 | 1025694 | 125 | 16 | 1.935 | 26 | 190 | 0 | pass |
| w-docks | world | 101 | 274327 | 125 | 8.1 | 0.509 | 7 | 0 | 0 | pass |
| w-rail | world | 266 | 943319 | 125 | 16 | 1.477 | 19 | 152 | 0 | pass |
| w-taj | world | 284 | 1070708 | 125 | 16 | 1.913 | 27 | 193 | 0 | pass |
| w-gateway | world | 199 | 983707 | 123.5 | 16.1 | 1.665 | 16 | 186 | 0 | pass |
| w-play | world | 268 | 1084866 | 62.5 | 23 | 1.985 | 27 | 109 | 0 | pass |
| w-low | world | 228 | 809457 | 125 | 8.1 | 0.907 | 15 | 55 | 0 | pass |
| w-med | world | 367 | 1308852 | 65.8 | 16 | 2.104 | 25 | 183 | 0 | pass |
| c2-causeway-day | world | 227 | 1087768 | 125 | 16 | 1.786 | 27 | 157 | 0 | pass |
| c2-causeway-shop | world | 226 | 1310910 | 63.3 | 16.1 | 2.09 | 27 | 171 | 0 | pass |
| c2-causeway-night | world | 248 | 1119618 | 125 | 16.1 | 2.074 | 27 | 153 | 0 | pass |
| c2-dn-road | world | 286 | 1000194 | 125 | 16 | 1.863 | 25 | 100 | 0 | pass |
| c2-fort-shop | world | 354 | 1248591 | 123.5 | 16.1 | 1.952 | 23 | 193 | 0 | pass |
| c2-marine | world | 370 | 1075141 | 123.5 | 16.1 | 1.762 | 27 | 123 | 0 | pass |
| c2-wankhede | world | 313 | 1159522 | 125 | 16 | 1.841 | 27 | 194 | 0 | pass |
| c2-oval | world | 350 | 1126411 | 125 | 16 | 1.602 | 27 | 176 | 0 | pass |
| c2-churchgate-rail | world | 276 | 995249 | 125 | 16 | 1.185 | 15 | 170 | 0 | pass |
| c2-cst-rail | world | 214 | 848456 | 125 | 15.8 | 1.205 | 19 | 161 | 0 | pass |
| c2-docks | world | 100 | 299092 | 126.6 | 8.1 | 0.468 | 7 | 0 | 0 | pass |
| c2-regal | world | 410 | 1325243 | 123.5 | 16.3 | 2.183 | 27 | 172 | 0 | pass |
| c2-jetty | world | 188 | 879621 | 125 | 16 | 1.035 | 7 | 131 | 0 | pass |
| c2-chowpatty | world | 236 | 688163 | 123.5 | 16.1 | 1.015 | 7 | 91 | 0 | pass |
| c2-bazaar | world | 230 | 902313 | 125 | 16 | 1.923 | 27 | 107 | 0 | pass |
| c2-jetty-close | world | 112 | 662935 | 126.6 | 8.1 | 0.959 | 7 | 93 | 0 | pass |
| c2-wet | world | 284 | 738647 | 122 | 16.1 | 1.721 | 27 | 72 | 0 | pass |
| c2-sea | world | 101 | 416349 | 125 | 8.1 | 0.971 | 7 | 89 | 0 | pass |
| c2-vadapav | world | 213 | 895560 | 125 | 16 | 1.483 | 22 | 93 | 0 | pass |
| c2-spawn | world | 225 | 1021977 | 125 | 16 | 1.721 | 27 | 164 | 0 | pass |
| c3-sea-top | world | 65 | 337981 | 126.6 | 8.1 | 1.496 | 27 | 145 | 0 | pass |
| c3-oval-top | world | 110 | 689310 | 125 | 8.1 | 1.747 | 27 | 178 | 0 | pass |
| c3-ballard | world | 294 | 996062 | 125 | 16 | 1.683 | 18 | 139 | 0 | pass |
| c3-ships | world | 188 | 417776 | 126.6 | 8.1 | 0.263 | 7 | 0 | 0 | pass |
| c3-dock-night | world | 105 | 297340 | 126.6 | 8.2 | 0.46 | 7 | 0 | 0 | pass |
| c3-marine-lanes | world | 325 | 967661 | 125 | 16.1 | 1.532 | 27 | 95 | 0 | pass |
| c3-causeway-night | world | 248 | 1114754 | 123.5 | 16.3 | 2.125 | 27 | 153 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 182 | seconds: 19.9; distanceM: 257.5; topKmh: 63.4; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.28; zeroTo100s: null |
| handling-auto | brake | 57 | seconds: 3.5; distanceM: 16.7; topKmh: 54.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.8; stopSeconds: 2.05 |
| handling-auto | turn25 | 46 | seconds: 4.9; distanceM: 34; topKmh: 25.1; moved: true; modes: driving; yawRateDegS: 57.1; meanKmh: 24.9; radiusM: 6.9; maxRollDeg: 5.3 |
| handling-auto | slalom | 112 | seconds: 7; distanceM: 77.3; topKmh: 40.1; moved: true; modes: driving; maxRollDeg: 17.6; headingSwingDeg: 48; endKmh: 39.8 |
| handling-auto | full-lock | 72 | seconds: 4.5; distanceM: 66.2; topKmh: 58; moved: true; modes: driving; yawRateDegS: 25.2; meanKmh: 51.7; radiusM: 32.6; maxRollDeg: 16.3 |
| handling-auto | handbrake | 24 | seconds: 1.4; distanceM: 17.9; topKmh: 58.9; moved: true; modes: driving; yawRateDegS: 127.5; meanKmh: 14.2; radiusM: 1.8; maxRollDeg: 4.7 |
| handling-auto | liftoff-power | 20 | seconds: 1.2; distanceM: 20.4; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 32.1; meanKmh: 58.6; radiusM: 29.1; maxRollDeg: 17.9 |
| handling-auto | liftoff | 25 | seconds: 1.5; distanceM: 20.4; topKmh: 56.5; moved: true; modes: driving; yawRateDegS: 45; meanKmh: 36.6; radiusM: 13; maxRollDeg: 11 |
| handling-taxi | accel | 111 | seconds: 12; distanceM: 180.5; topKmh: 87.4; moved: true; modes: driving; zeroTo40s: 3.6; zeroTo60s: 5.98; zeroTo100s: null |
| handling-taxi | brake | 57 | seconds: 3.5; distanceM: 19.9; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 18.8; stopSeconds: 2.25 |
| handling-taxi | turn40 | 46 | seconds: 4.9; distanceM: 54.1; topKmh: 40; moved: true; modes: driving; yawRateDegS: 35.7; meanKmh: 39.7; radiusM: 17.7; maxRollDeg: 7.1 |
| handling-taxi | slalom | 113 | seconds: 7; distanceM: 88.5; topKmh: 46; moved: true; modes: driving; maxRollDeg: 9.7; headingSwingDeg: 64.7; endKmh: 45 |
| handling-taxi | handbrake | 25 | seconds: 1.5; distanceM: 20.3; topKmh: 59.2; moved: true; modes: driving; yawRateDegS: 98.6; meanKmh: 26.3; radiusM: 4.2; maxRollDeg: 8.7 |
| handling-taxi | liftoff-power | 20 | seconds: 1.2; distanceM: 21.2; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 35.4; meanKmh: 62.2; radiusM: 28; maxRollDeg: 8.7 |
| handling-taxi | liftoff | 24 | seconds: 1.5; distanceM: 21.5; topKmh: 61.1; moved: true; modes: driving; yawRateDegS: 36.8; meanKmh: 44.7; radiusM: 19.3; maxRollDeg: 7.4 |
| handling-bus | accel | 331 | seconds: 35.9; distanceM: 525.7; topKmh: 70.8; moved: true; modes: driving; zeroTo40s: 8.42; zeroTo60s: 16.97; zeroTo100s: null |
| handling-bus | brake | 57 | seconds: 3.5; distanceM: 26.4; topKmh: 54.5; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 26.4; stopSeconds: 3.48 |
| handling-bus | turn40 | 46 | seconds: 4.9; distanceM: 53.5; topKmh: 40; moved: true; modes: driving; yawRateDegS: 18.6; meanKmh: 39; radiusM: 33.4; maxRollDeg: 4.7 |
| handling-bus | slalom | 113 | seconds: 7; distanceM: 86.4; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.7; headingSwingDeg: 30; endKmh: 45 |
| handling-bus | handbrake | 25 | seconds: 1.5; distanceM: 21.2; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 20; meanKmh: 46.7; radiusM: 37.2; maxRollDeg: 8 |
| handling-bus | liftoff-power | 20 | seconds: 1.2; distanceM: 20.9; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 18.9; meanKmh: 62.6; radiusM: 52.7; maxRollDeg: 8.2 |
| handling-bus | liftoff | 25 | seconds: 1.5; distanceM: 22.6; topKmh: 61.8; moved: true; modes: driving; yawRateDegS: 19.1; meanKmh: 50.3; radiusM: 41.9; maxRollDeg: 6.5 |
| handling-scooter | accel | 111 | seconds: 12; distanceM: 173; topKmh: 76.5; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 6.11; zeroTo100s: null |
| handling-scooter | brake | 57 | seconds: 3.5; distanceM: 17; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.7; stopSeconds: 1.87 |
| handling-scooter | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 37.8; meanKmh: 39.9; radiusM: 16.8; maxRollDeg: 37.5 |
| handling-scooter | slalom | 113 | seconds: 6.9; distanceM: 86.9; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 40.5; headingSwingDeg: 47.6; endKmh: 44.9 |
| handling-scooter | handbrake | 25 | seconds: 1.5; distanceM: 19.4; topKmh: 59.3; moved: true; modes: driving; yawRateDegS: 79.4; meanKmh: 18.2; radiusM: 3.7; maxRollDeg: 34.1 |
| handling-scooter | liftoff-power | 20 | seconds: 1.2; distanceM: 21.4; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 21.1; meanKmh: 65.1; radiusM: 49.1; maxRollDeg: 42.2 |
| handling-scooter | liftoff | 25 | seconds: 1.5; distanceM: 23.5; topKmh: 65.1; moved: true; modes: driving; yawRateDegS: 31.9; meanKmh: 52.1; radiusM: 26; maxRollDeg: 43.8 |
| handling-bike | accel | 111 | seconds: 12; distanceM: 289.1; topKmh: 129.3; moved: true; modes: driving; zeroTo40s: 1.87; zeroTo60s: 2.91; zeroTo100s: 6.12 |
| handling-bike | brake | 57 | seconds: 3.5; distanceM: 15.7; topKmh: 59; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13.5; stopSeconds: 1.62 |
| handling-bike | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 44.2; meanKmh: 40; radiusM: 14.4; maxRollDeg: 42 |
| handling-bike | slalom | 113 | seconds: 7; distanceM: 87.2; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 44.8; headingSwingDeg: 54.9; endKmh: 45 |
| handling-bike | handbrake | 25 | seconds: 1.5; distanceM: 17.1; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 75.9; meanKmh: 11; radiusM: 2.3; maxRollDeg: 36.9 |
| handling-bike | liftoff-power | 20 | seconds: 1.2; distanceM: 22; topKmh: 72.6; moved: true; modes: driving; yawRateDegS: 22.3; meanKmh: 70.1; radiusM: 50.1; maxRollDeg: 45.1 |
| handling-bike | liftoff | 25 | seconds: 1.5; distanceM: 27.2; topKmh: 73.3; moved: true; modes: driving; yawRateDegS: 34; meanKmh: 60.5; radiusM: 28.3; maxRollDeg: 49.8 |
| handling-hatch | accel | 111 | seconds: 12; distanceM: 211.6; topKmh: 107; moved: true; modes: driving; zeroTo40s: 3.28; zeroTo60s: 5.03; zeroTo100s: 10.48 |
| handling-hatch | brake | 57 | seconds: 3.5; distanceM: 18.2; topKmh: 59.3; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.3; stopSeconds: 1.8 |
| handling-hatch | turn40 | 47 | seconds: 5; distanceM: 55.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 43.3; meanKmh: 39.9; radiusM: 14.7; maxRollDeg: 4.9 |
| handling-hatch | slalom | 113 | seconds: 6.9; distanceM: 86.7; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 5.7; headingSwingDeg: 49.9; endKmh: 44.9 |
| handling-hatch | handbrake | 25 | seconds: 1.5; distanceM: 17.8; topKmh: 59.7; moved: true; modes: driving; yawRateDegS: 107.9; meanKmh: 15; radiusM: 2.2; maxRollDeg: 3.8 |
| handling-hatch | liftoff-power | 20 | seconds: 1.2; distanceM: 21.5; topKmh: 66.6; moved: true; modes: driving; yawRateDegS: 21.7; meanKmh: 65.8; radiusM: 48.3; maxRollDeg: 5.6 |
| handling-hatch | liftoff | 25 | seconds: 1.5; distanceM: 24.4; topKmh: 66.9; moved: true; modes: driving; yawRateDegS: 37.6; meanKmh: 53.8; radiusM: 22.8; maxRollDeg: 5.3 |
| handling-sedan | accel | 110 | seconds: 11.9; distanceM: 227; topKmh: 122.1; moved: true; modes: driving; zeroTo40s: 3.23; zeroTo60s: 4.86; zeroTo100s: 8.74 |
| handling-sedan | brake | 57 | seconds: 3.5; distanceM: 18.3; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 14.7; stopSeconds: 1.74 |
| handling-sedan | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 41.5; meanKmh: 39.9; radiusM: 15.3; maxRollDeg: 4 |
| handling-sedan | slalom | 113 | seconds: 7; distanceM: 87.1; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 4.8; headingSwingDeg: 49.8; endKmh: 44.9 |
| handling-sedan | handbrake | 25 | seconds: 1.5; distanceM: 18.3; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 97.2; meanKmh: 20.8; radiusM: 3.4; maxRollDeg: 3.3 |
| handling-sedan | liftoff-power | 20 | seconds: 1.2; distanceM: 21.7; topKmh: 67.1; moved: true; modes: driving; yawRateDegS: 24.3; meanKmh: 66.5; radiusM: 43.5; maxRollDeg: 4.9 |
| handling-sedan | liftoff | 25 | seconds: 1.5; distanceM: 24.7; topKmh: 67.4; moved: true; modes: driving; yawRateDegS: 31.7; meanKmh: 55.5; radiusM: 27.9; maxRollDeg: 4.8 |
| handling-suv | accel | 110 | seconds: 11.9; distanceM: 224.9; topKmh: 110.9; moved: true; modes: driving; zeroTo40s: 2.83; zeroTo60s: 4.41; zeroTo100s: 9.62 |
| handling-suv | brake | 57 | seconds: 3.5; distanceM: 19.4; topKmh: 59.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 17.4; stopSeconds: 2.05 |
| handling-suv | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 32.6; meanKmh: 40; radiusM: 19.6; maxRollDeg: 5.6 |
| handling-suv | slalom | 113 | seconds: 7; distanceM: 87.4; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 7.5; headingSwingDeg: 44.2; endKmh: 45.1 |
| handling-suv | handbrake | 25 | seconds: 1.5; distanceM: 20.1; topKmh: 59.1; moved: true; modes: driving; yawRateDegS: 78.3; meanKmh: 31.6; radiusM: 6.4; maxRollDeg: 6.9 |
| handling-suv | liftoff-power | 20 | seconds: 1.2; distanceM: 22; topKmh: 70.2; moved: true; modes: driving; yawRateDegS: 15.8; meanKmh: 68.4; radiusM: 68.9; maxRollDeg: 7.7 |
| handling-suv | liftoff | 25 | seconds: 1.5; distanceM: 26.1; topKmh: 70.4; moved: true; modes: driving; yawRateDegS: 29.8; meanKmh: 58.4; radiusM: 31.2; maxRollDeg: 7.7 |
| handling-sports | accel | 111 | seconds: 12; distanceM: 403.5; topKmh: 197.4; moved: true; modes: driving; zeroTo40s: 1.68; zeroTo60s: 2.46; zeroTo100s: 4.19 |
| handling-sports | brake | 57 | seconds: 3.5; distanceM: 19; topKmh: 58.5; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 11.9; stopSeconds: 1.43 |
| handling-sports | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 48.6; meanKmh: 39.9; radiusM: 13.1; maxRollDeg: 2.3 |
| handling-sports | slalom | 113 | seconds: 6.9; distanceM: 86.6; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 2.5; headingSwingDeg: 57; endKmh: 44.9 |
| handling-sports | handbrake | 25 | seconds: 1.5; distanceM: 17; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 114.9; meanKmh: 12.8; radiusM: 1.8; maxRollDeg: 1.9 |
| handling-sports | liftoff-power | 20 | seconds: 1.2; distanceM: 22.6; topKmh: 70.9; moved: true; modes: driving; yawRateDegS: 30.9; meanKmh: 70.1; radiusM: 36.1; maxRollDeg: 2.7 |
| handling-sports | liftoff | 25 | seconds: 1.5; distanceM: 25.7; topKmh: 71.1; moved: true; modes: driving; yawRateDegS: 46.2; meanKmh: 56.2; radiusM: 19.4; maxRollDeg: 2.8 |
| handling-police | accel | 111 | seconds: 12; distanceM: 271.5; topKmh: 131.4; moved: true; modes: driving; zeroTo40s: 2.35; zeroTo60s: 3.49; zeroTo100s: 7.02 |
| handling-police | brake | 57 | seconds: 3.5; distanceM: 18.8; topKmh: 59.3; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.6; stopSeconds: 1.87 |
| handling-police | turn40 | 46 | seconds: 4.9; distanceM: 54.7; topKmh: 40.4; moved: true; modes: driving; yawRateDegS: 38.3; meanKmh: 40; radiusM: 16.6; maxRollDeg: 4.8 |
| handling-police | slalom | 112 | seconds: 6.9; distanceM: 87; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 5.8; headingSwingDeg: 48.5; endKmh: 45.1 |
| handling-police | handbrake | 25 | seconds: 1.5; distanceM: 19.2; topKmh: 59; moved: true; modes: driving; yawRateDegS: 93.7; meanKmh: 24.6; radiusM: 4.2; maxRollDeg: 4.7 |
| handling-police | liftoff-power | 20 | seconds: 1.2; distanceM: 22.2; topKmh: 73.9; moved: true; modes: driving; yawRateDegS: 15.1; meanKmh: 71.1; radiusM: 75; maxRollDeg: 5.8 |
| handling-police | liftoff | 25 | seconds: 1.5; distanceM: 27.9; topKmh: 74.6; moved: true; modes: driving; yawRateDegS: 32.8; meanKmh: 62; radiusM: 30; maxRollDeg: 6.4 |
| handling-van | accel | 184 | seconds: 19.9; distanceM: 382.2; topKmh: 103.1; moved: true; modes: driving; zeroTo40s: 3.98; zeroTo60s: 6.4; zeroTo100s: 18 |
| handling-van | brake | 57 | seconds: 3.5; distanceM: 19.9; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 19; stopSeconds: 2.3 |
| handling-van | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 32.2; meanKmh: 40; radiusM: 19.7; maxRollDeg: 6.4 |
| handling-van | slalom | 113 | seconds: 7; distanceM: 87.4; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 9.1; headingSwingDeg: 45.2; endKmh: 45 |
| handling-van | handbrake | 25 | seconds: 1.5; distanceM: 20.3; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 86.6; meanKmh: 28.9; radiusM: 5.3; maxRollDeg: 8.2 |
| handling-van | liftoff-power | 20 | seconds: 1.2; distanceM: 20.9; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 24.6; meanKmh: 63.9; radiusM: 41.4; maxRollDeg: 8.5 |
| handling-van | liftoff | 25 | seconds: 1.5; distanceM: 23.7; topKmh: 64.3; moved: true; modes: driving; yawRateDegS: 37.8; meanKmh: 51.7; radiusM: 21.8; maxRollDeg: 8.4 |
| handling-sedan2 | accel | 111 | seconds: 12; distanceM: 322.5; topKmh: 157.8; moved: true; modes: driving; zeroTo40s: 1.99; zeroTo60s: 3.06; zeroTo100s: 5.39 |
| handling-sedan2 | brake | 57 | seconds: 3.5; distanceM: 18.7; topKmh: 58.9; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 14.2; stopSeconds: 1.68 |
| handling-sedan2 | turn40 | 46 | seconds: 4.9; distanceM: 54.3; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 39.6; meanKmh: 39.9; radiusM: 16.1; maxRollDeg: 3.4 |
| handling-sedan2 | slalom | 113 | seconds: 7; distanceM: 87.1; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 4.1; headingSwingDeg: 49.7; endKmh: 45.1 |
| handling-sedan2 | handbrake | 25 | seconds: 1.5; distanceM: 19.3; topKmh: 59.3; moved: true; modes: driving; yawRateDegS: 84; meanKmh: 28.2; radiusM: 5.3; maxRollDeg: 3.3 |
| handling-sedan2 | liftoff-power | 20 | seconds: 1.2; distanceM: 21.9; topKmh: 70.1; moved: true; modes: driving; yawRateDegS: 25.5; meanKmh: 68.9; radiusM: 43; maxRollDeg: 4.3 |
| handling-sedan2 | liftoff | 25 | seconds: 1.5; distanceM: 26; topKmh: 70.4; moved: true; modes: driving; yawRateDegS: 31.9; meanKmh: 59.1; radiusM: 29.5; maxRollDeg: 4.5 |
| handling-sedan3 | accel | 111 | seconds: 12; distanceM: 192.5; topKmh: 101; moved: true; modes: driving; zeroTo40s: 3.79; zeroTo60s: 5.81; zeroTo100s: 11.76 |
| handling-sedan3 | brake | 57 | seconds: 3.5; distanceM: 19; topKmh: 59.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 16.8; stopSeconds: 1.98 |
| handling-sedan3 | turn40 | 47 | seconds: 5; distanceM: 55.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 38.4; meanKmh: 39.9; radiusM: 16.5; maxRollDeg: 5.7 |
| handling-sedan3 | slalom | 113 | seconds: 7; distanceM: 87.1; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 6.6; headingSwingDeg: 46.5; endKmh: 45 |
| handling-sedan3 | handbrake | 25 | seconds: 1.5; distanceM: 18.6; topKmh: 59.2; moved: true; modes: driving; yawRateDegS: 95.8; meanKmh: 19.4; radiusM: 3.2; maxRollDeg: 4.9 |
| handling-sedan3 | liftoff-power | 20 | seconds: 1.2; distanceM: 21.4; topKmh: 65.4; moved: true; modes: driving; yawRateDegS: 20.8; meanKmh: 65; radiusM: 49.8; maxRollDeg: 6.5 |
| handling-sedan3 | liftoff | 25 | seconds: 1.5; distanceM: 24.2; topKmh: 65.4; moved: true; modes: driving; yawRateDegS: 30.2; meanKmh: 53.4; radiusM: 28.1; maxRollDeg: 6.8 |
| handling-sports2 | accel | 111 | seconds: 12; distanceM: 400.9; topKmh: 198.4; moved: true; modes: driving; zeroTo40s: 1.7; zeroTo60s: 2.45; zeroTo100s: 4.2 |
| handling-sports2 | brake | 57 | seconds: 3.5; distanceM: 18.9; topKmh: 59.2; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13; stopSeconds: 1.55 |
| handling-sports2 | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 45.6; meanKmh: 39.9; radiusM: 13.9; maxRollDeg: 2.9 |
| handling-sports2 | slalom | 113 | seconds: 7; distanceM: 87.1; topKmh: 45.5; moved: true; modes: driving; maxRollDeg: 3.2; headingSwingDeg: 54.9; endKmh: 45 |
| handling-sports2 | handbrake | 25 | seconds: 1.5; distanceM: 17.1; topKmh: 59.1; moved: true; modes: driving; yawRateDegS: 102.4; meanKmh: 13.2; radiusM: 2; maxRollDeg: 2.5 |
| handling-sports2 | liftoff-power | 20 | seconds: 1.2; distanceM: 22.4; topKmh: 70.6; moved: true; modes: driving; yawRateDegS: 28.8; meanKmh: 69.5; radiusM: 38.5; maxRollDeg: 3.4 |
| handling-sports2 | liftoff | 25 | seconds: 1.5; distanceM: 26; topKmh: 70.9; moved: true; modes: driving; yawRateDegS: 43.5; meanKmh: 56.3; radiusM: 20.6; maxRollDeg: 3.4 |
| handling-sports3 | accel | 111 | seconds: 12; distanceM: 345.1; topKmh: 164.7; moved: true; modes: driving; zeroTo40s: 1.82; zeroTo60s: 2.73; zeroTo100s: 4.86 |
| handling-sports3 | brake | 57 | seconds: 3.5; distanceM: 18.5; topKmh: 59.2; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13.4; stopSeconds: 1.61 |
| handling-sports3 | turn40 | 46 | seconds: 4.9; distanceM: 54.3; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 47.1; meanKmh: 39.9; radiusM: 13.5; maxRollDeg: 3.7 |
| handling-sports3 | slalom | 113 | seconds: 7; distanceM: 87; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 4.2; headingSwingDeg: 56.4; endKmh: 45 |
| handling-sports3 | handbrake | 25 | seconds: 1.5; distanceM: 17.9; topKmh: 59.1; moved: true; modes: driving; yawRateDegS: 124.8; meanKmh: 13.9; radiusM: 1.8; maxRollDeg: 3.2 |
| handling-sports3 | liftoff-power | 20 | seconds: 1.2; distanceM: 22.1; topKmh: 68.7; moved: true; modes: driving; yawRateDegS: 28.2; meanKmh: 68; radiusM: 38.3; maxRollDeg: 4.2 |
| handling-sports3 | liftoff | 25 | seconds: 1.5; distanceM: 24.5; topKmh: 68.9; moved: true; modes: driving; yawRateDegS: 54.9; meanKmh: 50.5; radiusM: 14.7; maxRollDeg: 4.1 |
| on-foot | run | 41 | seconds: 2.5; distanceM: 6.3; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.52 |
| on-foot | sprint | 49 | seconds: 3; distanceM: 15.8; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 5.27 |
| people-curves | walk | 36 | seconds: 2.5; distanceM: 3.2; topKmh: 5; moved: true; modes: foot; meanSpeedMs: 1.28 |
| people-curves | walk-stop | 14 | seconds: 0.9; distanceM: 0.1; topKmh: 4.6; moved: false; modes: foot; meanSpeedMs: 0.11 |
| people-curves | jog | 43 | seconds: 3; distanceM: 7.8; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.6 |
| people-curves | jog-stop | 18 | seconds: 1.2; distanceM: 0.5; topKmh: 10.5; moved: false; modes: foot; meanSpeedMs: 0.42 |
| people-curves | sprint | 50 | seconds: 3.5; distanceM: 16.4; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 4.69 |
| people-curves | sprint-stop | 21 | seconds: 1.4; distanceM: 1.7; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 1.21 |

## Scenarios

### garage-day

The eleven round 1 types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 232 draw calls · 375540 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 327 draw calls · 676245 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-new

Round 2 bodies: two saloons, a grand tourer and a roadster, by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=10.5&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-new/front.png)

*front* · 195 draw calls · 294616 triangles · clock 10.50 · clear

![rear](garage-new/rear.png)

*rear* · 346 draw calls · 661354 triangles · clock 10.50 · clear

![side](garage-new/side.png)

*side* · 163 draw calls · 410736 triangles · clock 10.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: repair() and respray() restore the car
- ok: every type has a traffic weight

### closeups-cars

Each saloon, hatch, SUV and the police jeep from front, side and rear by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-cars/taxi-front.png)

*taxi-front* · 99 draw calls · 96710 triangles · clock 15.50 · clear

![taxi-side](closeups-cars/taxi-side.png)

*taxi-side* · 103 draw calls · 185457 triangles · clock 15.50 · clear

![taxi-rear](closeups-cars/taxi-rear.png)

*taxi-rear* · 233 draw calls · 424539 triangles · clock 15.50 · clear

![hatch-front](closeups-cars/hatch-front.png)

*hatch-front* · 142 draw calls · 247541 triangles · clock 15.50 · clear

![hatch-side](closeups-cars/hatch-side.png)

*hatch-side* · 103 draw calls · 180289 triangles · clock 15.50 · clear

![hatch-rear](closeups-cars/hatch-rear.png)

*hatch-rear* · 285 draw calls · 499214 triangles · clock 15.50 · clear

![sedan-front](closeups-cars/sedan-front.png)

*sedan-front* · 132 draw calls · 238309 triangles · clock 15.50 · clear

![sedan-side](closeups-cars/sedan-side.png)

*sedan-side* · 104 draw calls · 185511 triangles · clock 15.50 · clear

![sedan-rear](closeups-cars/sedan-rear.png)

*sedan-rear* · 234 draw calls · 460109 triangles · clock 15.50 · clear

![sedan2-front](closeups-cars/sedan2-front.png)

*sedan2-front* · 142 draw calls · 256157 triangles · clock 15.50 · clear

![sedan2-side](closeups-cars/sedan2-side.png)

*sedan2-side* · 103 draw calls · 179879 triangles · clock 15.50 · clear

![sedan2-rear](closeups-cars/sedan2-rear.png)

*sedan2-rear* · 286 draw calls · 520395 triangles · clock 15.50 · clear

![sedan3-front](closeups-cars/sedan3-front.png)

*sedan3-front* · 129 draw calls · 237211 triangles · clock 15.50 · clear

![sedan3-side](closeups-cars/sedan3-side.png)

*sedan3-side* · 104 draw calls · 184537 triangles · clock 15.50 · clear

![sedan3-rear](closeups-cars/sedan3-rear.png)

*sedan3-rear* · 233 draw calls · 460621 triangles · clock 15.50 · clear

![suv-front](closeups-cars/suv-front.png)

*suv-front* · 142 draw calls · 257061 triangles · clock 15.50 · clear

![suv-side](closeups-cars/suv-side.png)

*suv-side* · 103 draw calls · 180885 triangles · clock 15.50 · clear

![suv-rear](closeups-cars/suv-rear.png)

*suv-rear* · 288 draw calls · 521647 triangles · clock 15.50 · clear

![police-front](closeups-cars/police-front.png)

*police-front* · 129 draw calls · 239545 triangles · clock 15.50 · clear

![police-side](closeups-cars/police-side.png)

*police-side* · 103 draw calls · 186689 triangles · clock 15.50 · clear

![police-rear](closeups-cars/police-rear.png)

*police-rear* · 234 draw calls · 463811 triangles · clock 15.50 · clear

![van-front](closeups-cars/van-front.png)

*van-front* · 141 draw calls · 256085 triangles · clock 15.50 · clear

![van-side](closeups-cars/van-side.png)

*van-side* · 102 draw calls · 180001 triangles · clock 15.50 · clear

![van-rear](closeups-cars/van-rear.png)

*van-rear* · 287 draw calls · 520839 triangles · clock 15.50 · clear

Player at end: mode foot, (-439.99, -100.4), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-fast

Sports cars close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![sports-front](closeups-fast/sports-front.png)

*sports-front* · 99 draw calls · 96590 triangles · clock 15.50 · clear

![sports-side](closeups-fast/sports-side.png)

*sports-side* · 103 draw calls · 183687 triangles · clock 15.50 · clear

![sports-rear](closeups-fast/sports-rear.png)

*sports-rear* · 234 draw calls · 423077 triangles · clock 15.50 · clear

![sports2-front](closeups-fast/sports2-front.png)

*sports2-front* · 142 draw calls · 247077 triangles · clock 15.50 · clear

![sports2-side](closeups-fast/sports2-side.png)

*sports2-side* · 103 draw calls · 179837 triangles · clock 15.50 · clear

![sports2-rear](closeups-fast/sports2-rear.png)

*sports2-rear* · 286 draw calls · 498676 triangles · clock 15.50 · clear

![sports3-front](closeups-fast/sports3-front.png)

*sports3-front* · 129 draw calls · 235505 triangles · clock 15.50 · clear

![sports3-side](closeups-fast/sports3-side.png)

*sports3-side* · 104 draw calls · 183429 triangles · clock 15.50 · clear

![sports3-rear](closeups-fast/sports3-rear.png)

*sports3-rear* · 231 draw calls · 457399 triangles · clock 15.50 · clear

Player at end: mode foot, (-439.99, -100.4), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-odd

Auto, bus, scooter and motorbike close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![auto-front](closeups-odd/auto-front.png)

*auto-front* · 99 draw calls · 98087 triangles · clock 15.50 · clear

![auto-side](closeups-odd/auto-side.png)

*auto-side* · 103 draw calls · 179504 triangles · clock 15.50 · clear

![auto-rear](closeups-odd/auto-rear.png)

*auto-rear* · 230 draw calls · 401404 triangles · clock 15.50 · clear

![bus-front](closeups-odd/bus-front.png)

*bus-front* · 145 draw calls · 254525 triangles · clock 15.50 · clear

![bus-side](closeups-odd/bus-side.png)

*bus-side* · 109 draw calls · 206482 triangles · clock 15.50 · clear

![bus-rear](closeups-odd/bus-rear.png)

*bus-rear* · 292 draw calls · 516340 triangles · clock 15.50 · clear

![scooter-front](closeups-odd/scooter-front.png)

*scooter-front* · 125 draw calls · 227411 triangles · clock 15.50 · clear

![scooter-side](closeups-odd/scooter-side.png)

*scooter-side* · 103 draw calls · 176829 triangles · clock 15.50 · clear

![scooter-rear](closeups-odd/scooter-rear.png)

*scooter-rear* · 227 draw calls · 409483 triangles · clock 15.50 · clear

![bike-front](closeups-odd/bike-front.png)

*bike-front* · 143 draw calls · 250052 triangles · clock 15.50 · clear

![bike-side](closeups-odd/bike-side.png)

*bike-side* · 102 draw calls · 172159 triangles · clock 15.50 · clear

![bike-rear](closeups-odd/bike-rear.png)

*bike-rear* · 280 draw calls · 490419 triangles · clock 15.50 · clear

Player at end: mode foot, (-439.99, -100.4), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-night

Four types under street lamps with their lights on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-night/taxi-front.png)

*taxi-front* · 101 draw calls · 97940 triangles · clock 21.50 · clear

![taxi-side](closeups-night/taxi-side.png)

*taxi-side* · 112 draw calls · 191637 triangles · clock 21.50 · clear

![taxi-rear](closeups-night/taxi-rear.png)

*taxi-rear* · 239 draw calls · 431063 triangles · clock 21.50 · clear

![police-front](closeups-night/police-front.png)

*police-front* · 137 draw calls · 235327 triangles · clock 21.50 · clear

![police-side](closeups-night/police-side.png)

*police-side* · 106 draw calls · 184729 triangles · clock 21.50 · clear

![police-rear](closeups-night/police-rear.png)

*police-rear* · 299 draw calls · 530855 triangles · clock 21.50 · clear

![auto-front](closeups-night/auto-front.png)

*auto-front* · 131 draw calls · 233183 triangles · clock 21.50 · clear

![auto-side](closeups-night/auto-side.png)

*auto-side* · 113 draw calls · 185606 triangles · clock 21.50 · clear

![auto-rear](closeups-night/auto-rear.png)

*auto-rear* · 236 draw calls · 443066 triangles · clock 21.50 · clear

![sedan-front](closeups-night/sedan-front.png)

*sedan-front* · 139 draw calls · 244335 triangles · clock 21.50 · clear

![sedan-side](closeups-night/sedan-side.png)

*sedan-side* · 105 draw calls · 182067 triangles · clock 21.50 · clear

![sedan-rear](closeups-night/sedan-rear.png)

*sedan-rear* · 300 draw calls · 551914 triangles · clock 21.50 · clear

Player at end: mode foot, (-439.99, -100.4), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### handling-auto

Handling test for the auto: 0-60, 60-0, turning circle, slalom, full lock at top speed (lifts a wheel, stays up), then a full-lock flick at 60 km/h that does put it over, and righting it.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 25 draw calls · 75778 triangles · clock 16.00 · clear

![lifted](handling-auto/lifted.png)

*lifted* · 24 draw calls · 73651 triangles · clock 16.00 · clear

![over](handling-auto/over.png)

*over* · 26 draw calls · 75956 triangles · clock 16.00 · clear

Player at end: mode driving, (5010.5, -9057.59), 11.5 km/h, health 100, wanted 0, on road.

- ok: slalom at 40 km/h: lifts a wheel, peak roll under 30 degrees
- ok: full lock at top speed lifts a wheel but does not roll it
- ok: thrown from lock to lock at top speed it goes over
- ok: the player rocks it back onto its wheels
- ok: drive systems healthy

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 25 draw calls · 79674 triangles · clock 16.00 · clear

Player at end: mode driving, (5020.51, -9036.94), 37.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 25 draw calls · 88722 triangles · clock 16.00 · clear

Player at end: mode driving, (5015.86, -9040.91), 46.2 km/h, health 100, wanted 0, on road.

- ok: the bus gets to 70 km/h
- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 23 draw calls · 69476 triangles · clock 16.00 · clear

Player at end: mode driving, (5024.38, -9036.14), 47.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 23 draw calls · 70390 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.59, -9038.44), 56.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 24 draw calls · 78484 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.24, -9037.03), 48.4 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 24 draw calls · 78704 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.78, -9036.99), 51.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 23 draw calls · 77460 triangles · clock 16.00 · clear

Player at end: mode driving, (5022.75, -9042.43), 53.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 23 draw calls · 75172 triangles · clock 16.00 · clear

Player at end: mode driving, (5029.11, -9035.07), 49.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 24 draw calls · 80668 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.68, -9042.33), 56.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 23 draw calls · 76654 triangles · clock 16.00 · clear

Player at end: mode driving, (5021.74, -9038.52), 46 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan2

Standard handling test for the sedan2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan2/slalom.png)

*slalom* · 23 draw calls · 76640 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.58, -9038.4), 55 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan3

Standard handling test for the sedan3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan3/slalom.png)

*slalom* · 23 draw calls · 76072 triangles · clock 16.00 · clear

Player at end: mode driving, (5023.18, -9038.26), 49.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports2

Standard handling test for the sports2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports2/slalom.png)

*slalom* · 24 draw calls · 78078 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.85, -9036.65), 49.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports3

Standard handling test for the sports3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports3/slalom.png)

*slalom* · 23 draw calls · 74982 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.91, -9035.73), 40 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 220 draw calls · 355126 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 228 draw calls · 419953 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 198 draw calls · 378147 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 234 draw calls · 438980 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 199 draw calls · 422429 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 226 draw calls · 457147 triangles · clock 17.00 · clear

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

*reach* · 226 draw calls · 414095 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 183 draw calls · 360141 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 209 draw calls · 390739 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 208 draw calls · 451244 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 269 draw calls · 518898 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 239 draw calls · 496589 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.51, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 18 draw calls · 62996 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 18 draw calls · 62996 triangles · clock 17.00 · clear

Player at end: mode foot, (5000, -9036.98), 0 km/h, health 100, wanted 0, on road.

- ok: still on foot
- ok: the mouse turns the camera

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 27 draw calls · 78872 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 27 draw calls · 79156 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 26 draw calls · 77330 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 25 draw calls · 77766 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 25 draw calls · 77734 triangles · clock 17.00 · clear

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

*chase-taxi* · 231 draw calls · 373626 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 273 draw calls · 472374 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 246 draw calls · 468378 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 244 draw calls · 431861 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 243 draw calls · 462530 triangles · clock 22.00 · rain

Player at end: mode driving, (-470.44, -138.33), 46.2 km/h, health 100, wanted 0, on Marine Drive.

### headlights-night

Dipped beams on the road at night: player car, traffic ahead braking and indicating.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![chase](headlights-night/chase.png)

*chase* · 246 draw calls · 395537 triangles · clock 21.50 · clear

![pools](headlights-night/pools.png)

*pools* · 230 draw calls · 461225 triangles · clock 21.50 · clear

![dusk](headlights-night/dusk.png)

*dusk* · 207 draw calls · 429938 triangles · clock 18.60 · clear

![noon](headlights-night/noon.png)

*noon* · 204 draw calls · 426236 triangles · clock 12.50 · clear

Player at end: mode driving, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

### boat-gateway

Boats at the moorings; a launch run out from the Gateway, then the yacht.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=174,522,90&time=9.5&weather=clear&manual=1&mute=1&nosave=1`

![moored](boat-gateway/moored.png)

*moored* · 378 draw calls · 770623 triangles · clock 9.50 · clear

![moored-yacht](boat-gateway/moored-yacht.png)

*moored-yacht* · 338 draw calls · 859175 triangles · clock 9.50 · clear

![launch-hump](boat-gateway/launch-hump.png)

*launch-hump* · 130 draw calls · 416531 triangles · clock 9.50 · clear

![launch-plane](boat-gateway/launch-plane.png)

*launch-plane* · 65 draw calls · 226469 triangles · clock 9.50 · clear

![launch-turn](boat-gateway/launch-turn.png)

*launch-turn* · 75 draw calls · 220070 triangles · clock 9.50 · clear

![wake](boat-gateway/wake.png)

*wake* · 58 draw calls · 145325 triangles · clock 9.50 · clear

![launch-coast](boat-gateway/launch-coast.png)

*launch-coast* · 46 draw calls · 159572 triangles · clock 9.50 · clear

![yacht](boat-gateway/yacht.png)

*yacht* · 38 draw calls · 100021 triangles · clock 9.50 · clear

![yacht-bow](boat-gateway/yacht-bow.png)

*yacht-bow* · 308 draw calls · 637072 triangles · clock 9.50 · clear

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

*fleet* · 86 draw calls · 314254 triangles · clock 20.00 · clear

Player at end: mode foot, (5000, -9000), 0 km/h, health 100, wanted 0, on road.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls
- ok: under 200k vehicle triangles in the main pass (near, wheels and far)

- console warn: `VEHTRIS {"ok":true,"stub":false,"error":null,"ms":0.446,"live":35,"awake":28,"drawCalls":38,"drawn":25,"near":12,"tris":151218,"spawned":35,"collisions":20,"explosions":0,"runovers":0}`

### fleet-28

28 vehicles in view, four abreast over 100 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet28](fleet-28/fleet28.png)

*fleet28* · 76 draw calls · 245160 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: 28 vehicles in view add under 250k triangles and 90 draw calls, shadows included

- console warn: `V28 {"tris":207866,"calls":57,"live":35}`

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 223 draw calls · 1131416 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 236 draw calls · 1041302 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 235 draw calls · 942937 triangles · clock 18.58 · clear

Player at end: mode foot, (-494, -282.44), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 275 draw calls · 1027012 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 210 draw calls · 940921 triangles · clock 21.18 · clear

Player at end: mode driving, (-492.44, -390.82), 30.7 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 214 draw calls · 994920 triangles · clock 20.59 · rain

Player at end: mode driving, (-6.51, -5.91), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 254 draw calls · 927962 triangles · clock 22.05 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 253 draw calls · 922284 triangles · clock 22.06 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 181 draw calls · 737968 triangles · clock 23.05 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-malabar-day

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-day/malabar.png)

*malabar* · 131 draw calls · 508394 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-night

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-night/malabar.png)

*malabar* · 143 draw calls · 616128 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-day

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-day/malabar-chowpatty.png)

*malabar-chowpatty* · 123 draw calls · 583503 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-night

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-night/malabar-chowpatty.png)

*malabar-chowpatty* · 102 draw calls · 512915 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-day

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-day/nariman.png)

*nariman* · 161 draw calls · 579454 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-night

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-night/nariman.png)

*nariman* · 164 draw calls · 622628 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-churchgate-day

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-day/churchgate.png)

*churchgate* · 332 draw calls · 1129644 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-churchgate-night

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-night/churchgate.png)

*churchgate* · 298 draw calls · 1065573 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-kalaghoda-day

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=12&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-day/kalaghoda.png)

*kalaghoda* · 275 draw calls · 1050655 triangles · clock 12.00 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-kalaghoda-night

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=20.5&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-night/kalaghoda.png)

*kalaghoda* · 297 draw calls · 1154288 triangles · clock 20.50 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-flora-day

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-day/flora.png)

*flora* · 304 draw calls · 1131308 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-flora-night

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-night/flora.png)

*flora* · 282 draw calls · 1076236 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-day

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-day/wankhede.png)

*wankhede* · 276 draw calls · 998804 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-night

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-night/wankhede.png)

*wankhede* · 250 draw calls · 1003834 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-day

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-day/university.png)

*university* · 237 draw calls · 962144 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-night

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-night/university.png)

*university* · 243 draw calls · 888336 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-day

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-day/horniman.png)

*horniman* · 151 draw calls · 845592 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-dusk

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-dusk/horniman.png)

*horniman* · 153 draw calls · 839656 triangles · clock 19.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-day

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-day/gateway.png)

*gateway* · 203 draw calls · 907659 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-gateway-night

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-night/gateway.png)

*gateway* · 206 draw calls · 930537 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-crawford-day

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=12&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-day/crawford.png)

*crawford* · 209 draw calls · 690352 triangles · clock 12.00 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-crawford-night

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=20.5&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-night/crawford.png)

*crawford* · 218 draw calls · 720552 triangles · clock 20.50 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-ballard-day

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-day/ballard.png)

*ballard* · 156 draw calls · 747351 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-ballard-night

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-night/ballard.png)

*ballard* · 186 draw calls · 829840 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-eros-day

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-day/eros.png)

*eros* · 183 draw calls · 986602 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-night

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-night/eros.png)

*eros* · 185 draw calls · 906502 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-day

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-day/cst.png)

*cst* · 199 draw calls · 901184 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-cst-night

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20.5&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-night/cst.png)

*cst* · 249 draw calls · 1043333 triangles · clock 20.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-highcourt-day

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-day/highcourt.png)

*highcourt* · 205 draw calls · 983317 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-highcourt-night

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-night/highcourt.png)

*highcourt* · 251 draw calls · 993025 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-soona-day

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=12&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-day/soona.png)

*soona* · 283 draw calls · 860554 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-soona-night

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-night/soona.png)

*soona* · 322 draw calls · 1037707 triangles · clock 20.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-wellington-day

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-day/wellington.png)

*wellington* · 287 draw calls · 1085268 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-wellington-night

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-night/wellington.png)

*wellington* · 343 draw calls · 1241086 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-day

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-day/regal.png)

*regal* · 186 draw calls · 963394 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-night

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-night/regal.png)

*regal* · 250 draw calls · 1181461 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-nariman-near-day

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-day/nariman-near.png)

*nariman-near* · 207 draw calls · 775753 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-near-night

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-night/nariman-near.png)

*nariman-near* · 177 draw calls · 833152 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-gatehouse-day

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-day/gatehouse.png)

*gatehouse* · 118 draw calls · 496634 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-gatehouse-night

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-night/gatehouse.png)

*gatehouse* · 148 draw calls · 554206 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-taj-day

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=9&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-day/taj.png)

*taj* · 230 draw calls · 954918 triangles · clock 9.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-taj-night

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-night/taj.png)

*taj* · 194 draw calls · 847353 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-bmc-day

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-day/bmc.png)

*bmc* · 289 draw calls · 1084513 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-bmc-night

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-night/bmc.png)

*bmc* · 267 draw calls · 1014203 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-plaza-day

The Gateway from the plaza side.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=158.8,3,522.3,110,10.7,62&mute=1&nosave=1`

![gateway-plaza](lm-gateway-plaza-day/gateway-plaza.png)

*gateway-plaza* · 134 draw calls · 802401 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### soak-marine-drive

Sixty simulated seconds of streets at marine-drive: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=marine-drive&time=18.2&mute=1&nosave=1`

![marine-drive](soak-marine-drive/marine-drive.png)

*marine-drive* · 301 draw calls · 1108383 triangles · clock 19.20 · haze

Player at end: mode foot, (-480.86, -213.76), 0 km/h, health 74.34492512903851, wanted 0, on Marine Drive.

- ok: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### soak-cst

Sixty simulated seconds of streets at cst: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=cst&time=19&mute=1&nosave=1`

![cst](soak-cst/cst.png)

*cst* · 291 draw calls · 1186339 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### soak-causeway

Sixty simulated seconds of streets at causeway: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=causeway&time=18.6&mute=1&nosave=1`

![causeway](soak-causeway/causeway.png)

*causeway* · 229 draw calls · 993309 triangles · clock 19.60 · haze

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### soak-regal

Sixty simulated seconds of streets at regal: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=regal&time=12&mute=1&nosave=1`

![regal](soak-regal/regal.png)

*regal* · 404 draw calls · 1317102 triangles · clock 13.00 · haze

Player at end: mode foot, (30, 372), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### soak-noon-ballard

Sixty simulated seconds of streets at ballard at noon: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=ballard&time=12.5&mute=1&nosave=1`

![noon-ballard](soak-noon-ballard/noon-ballard.png)

*noon-ballard* · 168 draw calls · 646116 triangles · clock 13.50 · haze

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

### noon-cst

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=cst&time=12&weather=clear&freeze=1&hud=0&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![noon](noon-cst/noon.png)

*noon* · 240 draw calls · 1027653 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-flora

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=flora&time=12&weather=clear&freeze=1&hud=0&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![noon](noon-flora/noon.png)

*noon* · 264 draw calls · 1022753 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-churchgate

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=churchgate&time=12&weather=clear&freeze=1&hud=0&cam=-252,5,-62,185,-4,66&mute=1&nosave=1`

![noon](noon-churchgate/noon.png)

*noon* · 288 draw calls · 1142087 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-chowpatty

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=chowpatty&time=12&weather=clear&freeze=1&hud=0&cam=-690,7,-871,110,-6,66&mute=1&nosave=1`

![noon](noon-chowpatty/noon.png)

*noon* · 368 draw calls · 1168435 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-marine-drive

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=marine-drive&time=12&weather=clear&freeze=1&hud=0&cam=-484,3,60,30,0,62&mute=1&nosave=1`

![noon](noon-marine-drive/noon.png)

*noon* · 324 draw calls · 986650 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### spawn-clearance

Nobody stands within 1.5 m of the player at boot, after a teleport or after a respawn, nor walks into them in the next two seconds.

URL: `/?manual=1&pos=marine-drive&time=12&mute=1&nosave=1`

![after-teleport](spawn-clearance/after-teleport.png)

*after-teleport* · 200 draw calls · 748551 triangles · clock 13.23 · haze

Player at end: mode foot, (2.68, -664.09), 0 km/h, health 100, wanted 0, on Lokmanya Tilak Marg.

- ok: no pedestrian within 1.5 m at any spawn, respawn or teleport

### train-ride

Board a local at the western terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=churchgate&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride/platform.png)

*platform* · 309 draw calls · 1045310 triangles · clock 12.51 · clear

![inside](train-ride/inside.png)

*inside* · 264 draw calls · 1077457 triangles · clock 13.08 · clear

![north-edge](train-ride/north-edge.png)

*north-edge* · 113 draw calls · 678610 triangles · clock 13.86 · clear

![back](train-ride/back.png)

*back* · 316 draw calls · 1163107 triangles · clock 15.12 · clear

Player at end: mode foot, (-304.98, -222.74), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### train-ride-cst

Board a local at the central terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=cst&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride-cst/platform.png)

*platform* · 245 draw calls · 1157499 triangles · clock 12.51 · clear

![inside](train-ride-cst/inside.png)

*inside* · 194 draw calls · 693425 triangles · clock 13.35 · clear

![north-edge](train-ride-cst/north-edge.png)

*north-edge* · 161 draw calls · 795424 triangles · clock 13.40 · clear

![back](train-ride-cst/back.png)

*back* · 341 draw calls · 1329255 triangles · clock 14.13 · clear

Player at end: mode foot, (254.77, -572.64), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### trains

Local trains come in, stand at the platforms for at least 20 s and leave, at both termini.

URL: `/?manual=1&pos=churchgate&time=12&weather=clear&cam=-299,2.9,-153,357,-2,66&mute=1&nosave=1`

![churchgate](trains/churchgate.png)

*churchgate* · 241 draw calls · 908111 triangles · clock 15.33 · clear

![cab](trains/cab.png)

*cab* · 233 draw calls · 826258 triangles · clock 15.33 · clear

![cst](trains/cst.png)

*cst* · 258 draw calls · 953133 triangles · clock 15.34 · clear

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

Player at end: mode foot, (-29.99, 0.98), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least twenty vehicles went round in a minute
- ok: all of them clockwise

### peds-flee

Gunfire in a crowd: people run or cower, pigeons scatter, one star.

URL: `/?manual=1&pos=gateway&time=17.5&mute=1&nosave=1`

![panic](peds-flee/panic.png)

*panic* · 177 draw calls · 893699 triangles · clock 17.61 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 1, on P. J. Ramchandani Marg.

- ok: people flee or cower
- ok: pigeons take off
- ok: shots fired in public bring a star

### ped-hurt

Hitting and killing a pedestrian: reactions and events; a driver dragged out of a car reacts.

URL: `/?manual=1&pos=causeway&time=17&mute=1&nosave=1`

Player at end: mode foot, (44, 560), 0 km/h, health 94.65758673194796, wanted 1, on Colaba Causeway.

- ok: hit, then killed, with events
- ok: a driver pulled out of a car gets up and reacts

### wanted-arrest

One star: constables on foot come and arrest a player who stands still.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![arrest](wanted-arrest/arrest.png)

*arrest* · 275 draw calls · 1330887 triangles · clock 17.32 · haze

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

*lethal-3* · 207 draw calls · 1154875 triangles · clock 13.27 · haze

Player at end: mode dead, (-30.78, 0.02), 0 km/h, health 0, wanted 3, on Veer Nariman Road.

- ok: dead within 40 s of the first shot

### wanted-lethal-4

Standing still at 4 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-4](wanted-lethal-4/lethal-4.png)

*lethal-4* · 266 draw calls · 1255382 triangles · clock 13.25 · haze

Player at end: mode dead, (-29.91, 0.92), 0 km/h, health 0, wanted 4, on Veer Nariman Road.

- ok: dead within 20 s of the first shot

### wanted-lethal-5

Standing still at 5 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-5](wanted-lethal-5/lethal-5.png)

*lethal-5* · 210 draw calls · 1120190 triangles · clock 13.22 · haze

Player at end: mode dead, (-29.91, 0.92), 0 km/h, health 0, wanted 5, on Veer Nariman Road.

- ok: dead within 8 s of the first shot

### wanted-2

Two stars: officers hold fire on an unarmed player who stands still, and shoot at one who is armed.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

Player at end: mode foot, (-30.51, 1.27), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: fire only at an armed or fleeing player

### small-hours

Three in the morning: a quiet city.

URL: `/?manual=1&pos=marine-drive&time=3&mute=1&nosave=1`

![small-hours](small-hours/small-hours.png)

*small-hours* · 242 draw calls · 449580 triangles · clock 3.17 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: few cars, few people, no cricket

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 245 draw calls · 1299985 triangles · clock 19.52 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 30.840000000000003, wanted 3, on Veer Nariman Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds

### wanted-5

Standing one's ground at 5 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-5](wanted-5/stars-5.png)

*stars-5* · 305 draw calls · 1140546 triangles · clock 19.52 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds

### wanted-chase

Four stars at the wheel: pursuit, an armed van and a roadblock ahead.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![chase](wanted-chase/chase.png)

*chase* · 287 draw calls · 1049649 triangles · clock 19.72 · haze

Player at end: mode driving, (105.87, -248.8), -2.5 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out
- ok: patrol cars ram

### cricket

Cricket on the Oval: bowler, batter and fielders play balls.

URL: `/?manual=1&pos=oval&time=16&cam=-120,3,150,290,-5,50&mute=1&nosave=1`

![oval](cricket/oval.png)

*oval* · 222 draw calls · 835876 triangles · clock 16.42 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: a match is being played

### gateway

The plaza, the boats and the launch.

URL: `/?manual=1&time=17.5&pos=gateway&cam=210,7,520,95,-8,60&mute=1&nosave=1`

![harbour](gateway/harbour.png)

*harbour* · 142 draw calls · 594279 triangles · clock 17.67 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: boats off the Gateway

### determinism-a

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-30.29, 1.18), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

### determinism-b

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-30.29, 1.18), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

### people-lineup

Every outfit side by side on the promenade at noon, full figure, faces and backs.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![row-a](people-lineup/row-a.png)

*row-a* · 203 draw calls · 342883 triangles · clock 12.01 · clear

![row-b](people-lineup/row-b.png)

*row-b* · 222 draw calls · 706831 triangles · clock 12.02 · clear

![row-backs](people-lineup/row-backs.png)

*row-backs* · 199 draw calls · 683445 triangles · clock 12.02 · clear

![faces-a](people-lineup/faces-a.png)

*faces-a* · 154 draw calls · 360533 triangles · clock 12.03 · clear

![faces-b](people-lineup/faces-b.png)

*faces-b* · 175 draw calls · 390147 triangles · clock 12.04 · clear

![faces-c](people-lineup/faces-c.png)

*faces-c* · 154 draw calls · 384804 triangles · clock 12.05 · clear

![hand](people-lineup/hand.png)

*hand* · 143 draw calls · 358258 triangles · clock 12.06 · clear

![shoulder](people-lineup/shoulder.png)

*shoulder* · 160 draw calls · 356430 triangles · clock 12.07 · clear

![faces-close](people-lineup/faces-close.png)

*faces-close* · 175 draw calls · 422420 triangles · clock 12.07 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-gaits

Walk, run, sprint and seated clips from the side.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![gaits](people-gaits/gaits.png)

*gaits* · 201 draw calls · 595467 triangles · clock 12.00 · clear

![seated](people-gaits/seated.png)

*seated* · 216 draw calls · 395065 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street

The player and pedestrians on the promenade as played, noon.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&mute=1&nosave=1`

![noon](people-street/noon.png)

*noon* · 234 draw calls · 1033514 triangles · clock 12.06 · clear

![noon-moving](people-street/noon-moving.png)

*noon-moving* · 258 draw calls · 1043152 triangles · clock 12.10 · clear

Player at end: mode foot, (-494, -267.7), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-crowd

The instanced crowd beyond 47 m through a long lens: it should read as the same people as the full characters.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0.3&hud=0&mute=1&nosave=1`

![crowd-long-lens](people-crowd/crowd-long-lens.png)

*crowd-long-lens* · 167 draw calls · 1193043 triangles · clock 12.07 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street-night

The same at night under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&mute=1&nosave=1`

![night](people-street-night/night.png)

*night* · 238 draw calls · 1176606 triangles · clock 21.06 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-curves

Speed curves: walk, jog and sprint from rest and the stop after each.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&peds=0&traffic=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -290.43), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-sit

E sits on the sea wall; a movement key stands up again.

URL: `/?seed=1947&weather=clear&pos=promenade&time=18&traffic=0.5&mute=1&nosave=1`

![prompt](people-sit/prompt.png)

*prompt* · 95 draw calls · 772232 triangles · clock 18.05 · clear

![sitting](people-sit/sitting.png)

*sitting* · 121 draw calls · 823137 triangles · clock 18.09 · clear

![sitting-front](people-sit/sitting-front.png)

*sitting-front* · 271 draw calls · 1283875 triangles · clock 18.11 · clear

![stood-up](people-sit/stood-up.png)

*stood-up* · 96 draw calls · 767195 triangles · clock 18.14 · clear

Player at end: mode foot, (-498.77, -260.14), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: a movement key stands up on the footpath

### people-driver

The player at the wheel: side view, feet above the floor.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![driver-side](people-driver/driver-side.png)

*driver-side* · 60 draw calls · 184137 triangles · clock 12.03 · clear

![under-floor](people-driver/under-floor.png)

*under-floor* · 74 draw calls · 198925 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-respawn-camera

Camera after a real death and a real arrest, and in a narrow yard: full arm, clear of geometry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0.3&mute=1&nosave=1`

![respawn-hospital](people-respawn-camera/respawn-hospital.png)

*respawn-hospital* · 244 draw calls · 633131 triangles · clock 12.17 · clear

![respawn-police](people-respawn-camera/respawn-police.png)

*respawn-police* · 182 draw calls · 631930 triangles · clock 12.33 · clear

![narrow-yard](people-respawn-camera/narrow-yard.png)

*narrow-yard* · 232 draw calls · 591687 triangles · clock 12.35 · clear

Player at end: mode foot, (-240, -470), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: on foot on a footpath with a full camera arm after the hospital respawn
- ok: on foot on a footpath with a full camera arm after the police respawn
- ok: camera has room in a narrow yard

### people-boat

Boarding a moored boat from the jetty and stepping off again.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0.2&mute=1&nosave=1`

![aboard](people-boat/aboard.png)

*aboard* · 75 draw calls · 322088 triangles · clock 12.07 · clear

![ashore](people-boat/ashore.png)

*ashore* · 74 draw calls · 322782 triangles · clock 12.10 · clear

Player at end: mode foot, (226.91, 489.91), 0 km/h, health 100, wanted 1, on plaza.

- ok: F boards the boat
- ok: steps off on to land

### people-bust-camera

Arrested beside a car with constables close by, at night: the camera swings to an open view and people between are faded.

URL: `/?seed=1947&weather=haze&pos=ballard&time=20&traffic=0&peds=0.2&mute=1&nosave=1`

![bust](people-bust-camera/bust.png)

*bust* · 255 draw calls · 775720 triangles · clock 20.07 · haze

![respawn](people-bust-camera/respawn.png)

*respawn* · 165 draw calls · 538257 triangles · clock 20.17 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: the arrested player is in clear view
- ok: the player is in clear view after the respawn

### people-end-frames

The frame a mission ends on: at the wheel with traffic behind, just out of the car, and boxed in between parked cars.

URL: `/?seed=1947&weather=clear&pos=ballard&time=18&traffic=0&peds=0.2&veh=sedan&mute=1&nosave=1`

![inside-car](people-end-frames/inside-car.png)

*inside-car* · 246 draw calls · 679670 triangles · clock 18.05 · clear

![beside-car](people-end-frames/beside-car.png)

*beside-car* · 237 draw calls · 659468 triangles · clock 18.10 · clear

![boxed-in](people-end-frames/boxed-in.png)

*boxed-in* · 287 draw calls · 754206 triangles · clock 18.12 · clear

Player at end: mode foot, (365.22, -240.2), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: own car in clear view with a van on the bumper
- ok: clear view beside the car
- ok: clear view with a car right behind

### people-in-crowd

The player in the middle of a tight crowd.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&traffic=0.3&peds=0.4&mute=1&nosave=1`

![crowd](people-in-crowd/crowd.png)

*crowd* · 247 draw calls · 1199396 triangles · clock 17.05 · clear

![crowd-moving](people-in-crowd/crowd-moving.png)

*crowd-moving* · 219 draw calls · 1021697 triangles · clock 17.08 · clear

Player at end: mode foot, (-494, -262.01), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the player can be seen through the crowd

### people-train

Board a local at a platform with E, ride it, look round with C, get off with E.

URL: `/?seed=1947&weather=clear&pos=churchgate&time=9&traffic=0.3&peds=0.4&mute=1&nosave=1`

![riding](people-train/riding.png)

*riding* · 101 draw calls · 599586 triangles · clock 9.79 · clear

![inside](people-train/inside.png)

*inside* · 216 draw calls · 722444 triangles · clock 9.81 · clear

![over](people-train/over.png)

*over* · 150 draw calls · 579199 triangles · clock 9.83 · clear

![off](people-train/off.png)

*off* · 255 draw calls · 1161438 triangles · clock 10.26 · clear

Player at end: mode foot, (-304.7, -209), 0 km/h, health 100, wanted 0, on plaza.

- ok: the Board prompt is offered and E boards
- ok: E gets off at the stop

### people-aim

Both hands on the gun, from behind and from the side; a fist and a hit.

URL: `/?seed=1947&weather=clear&pos=promenade&time=15&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![rifle-behind](people-aim/rifle-behind.png)

*rifle-behind* · 158 draw calls · 340506 triangles · clock 15.04 · clear

![rifle-side](people-aim/rifle-side.png)

*rifle-side* · 203 draw calls · 514812 triangles · clock 15.05 · clear

![pistol-side](people-aim/pistol-side.png)

*pistol-side* · 203 draw calls · 514756 triangles · clock 15.07 · clear

![relaxed](people-aim/relaxed.png)

*relaxed* · 213 draw calls · 582736 triangles · clock 15.09 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-bench

Sitting on a bench heals slowly.

URL: `/?seed=1947&weather=clear&pos=promenade&time=10&traffic=0.2&peds=0.2&mute=1&nosave=1`

![bench](people-bench/bench.png)

*bench* · 136 draw calls · 487672 triangles · clock 10.13 · clear

Player at end: mode foot, (-496.46, -270.05), 0 km/h, health 67.50000000000057, wanted 0, on Marine Drive.

- ok: seated on the bench and healing

### people-far-shore

Leaving a boat out at sea is refused.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0&mute=1&nosave=1`

![refused](people-far-shore/refused.png)

*refused* · 46 draw calls · 100141 triangles · clock 12.06 · clear

Player at end: mode driving, (279.29, 515.91), 0 km/h, health 100, wanted 0, on water.

- ok: stays aboard far from land

### people-closeup-night

Faces, hands and cloth at 1 m and 3 m under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![one-metre](people-closeup-night/one-metre.png)

*one-metre* · 191 draw calls · 292155 triangles · clock 21.01 · clear

![three-metres](people-closeup-night/three-metres.png)

*three-metres* · 239 draw calls · 544669 triangles · clock 21.02 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-cst-night

Pedestrians close to the camera outside CST at night, from before the close-up builds arrive until after: whole bodies in every frame.

URL: `/?seed=1947&weather=clear&pos=cst&time=21&cam=160,2.2,-378,42,-8,60&hud=0&mute=1&nosave=1`

![cst-0](people-cst-night/cst-0.png)

*cst-0* · 229 draw calls · 1294933 triangles · clock 21.06 · clear

![cst-1](people-cst-night/cst-1.png)

*cst-1* · 271 draw calls · 1453606 triangles · clock 21.12 · clear

![cst-2](people-cst-night/cst-2.png)

*cst-2* · 227 draw calls · 1264945 triangles · clock 21.23 · clear

![cst-3](people-cst-night/cst-3.png)

*cst-3* · 299 draw calls · 1339560 triangles · clock 21.31 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 186 draw calls · 445248 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 268 draw calls · 536289 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 183 draw calls · 440244 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 223 draw calls · 498716 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 182 draw calls · 440238 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 390 draw calls · 927634 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 187 draw calls · 445176 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 408 draw calls · 1028448 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 184 draw calls · 440344 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 197 draw calls · 439403 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 322 draw calls · 818737 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 369 draw calls · 804858 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 278 draw calls · 731378 triangles · clock 20.00 · haze

Player at end: mode driving, (179.69, -531.27), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 296 draw calls · 731743 triangles · clock 20.00 · haze

Player at end: mode foot, (74.45, 216.79), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 243 draw calls · 580636 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 216 draw calls · 637148 triangles · clock 19.50 · haze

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

*firing* · 170 draw calls · 461601 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 181 draw calls · 414218 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 92.39166666666654, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 167 draw calls · 359717 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 188 draw calls · 492530 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.45, 549.49), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 179 draw calls · 480621 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 114 draw calls · 289076 triangles · clock 20.00 · haze

Player at end: mode driving, (-42.51, 744.79), 0 km/h, health 100, wanted 0, on Colaba Market Road.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 139 draw calls · 431933 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 177 draw calls · 544665 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 384 draw calls · 898258 triangles · clock 21.50 · haze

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

*wasted* · 274 draw calls · 481446 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 283 draw calls · 568985 triangles · clock 21.00 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 176 draw calls · 403898 triangles · clock 21.00 · haze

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

*hud-driving* · 228 draw calls · 1077830 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 221 draw calls · 1068158 triangles · clock 20.60 · clear

Player at end: mode driving, (-2.5, -7.93), 8 km/h, health 72, wanted 0, on Mahatma Gandhi Road.

- ok: PLAY systems together cost under 1 ms per step

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 226 draw calls · 1143067 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 162 draw calls · 904189 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 131 draw calls · 800024 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 162 draw calls · 904189 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 131 draw calls · 800030 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 167 draw calls · 917429 triangles · clock 21.00 · haze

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

*title* · 272 draw calls · 989822 triangles · clock 19.40 · haze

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

*en-route-0* · 203 draw calls · 808165 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 331 draw calls · 909588 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 331 draw calls · 909588 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.65, -81.78), 6.7 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.6&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 235 draw calls · 794267 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 337 draw calls · 948134 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 337 draw calls · 948134 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.66, -81.77), 6.7 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed2026

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.6&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m1-seed2026/en-route-0.png)

*en-route-0* · 331 draw calls · 1031725 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed2026/en-route-2.png)

*en-route-2* · 313 draw calls · 955381 triangles · clock 20.00 · haze

![end](driven-m1-seed2026/end.png)

*end* · 280 draw calls · 944445 triangles · clock 20.00 · haze

Player at end: mode driving, (-295.22, -78.45), -2.7 km/h, health 100, wanted 0, on Veer Nariman Road.

- FAILED: m1 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m1 is passed by driving, with no teleports

### driven-m2

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m2/en-route-0.png)

*en-route-0* · 215 draw calls · 559540 triangles · clock 20.00 · haze

![en-route-2](driven-m2/en-route-2.png)

*en-route-2* · 259 draw calls · 811904 triangles · clock 20.00 · haze

![end](driven-m2/end.png)

*end* · 259 draw calls · 811904 triangles · clock 20.00 · haze

Player at end: mode driving, (-313.2, -75.42), 5.4 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed7

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m2-seed7/en-route-0.png)

*en-route-0* · 284 draw calls · 818139 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed7/en-route-2.png)

*en-route-2* · 255 draw calls · 795702 triangles · clock 20.00 · haze

![end](driven-m2-seed7/end.png)

*end* · 255 draw calls · 795702 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.69, -75.46), 5.4 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed2026

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m2-seed2026/en-route-0.png)

*en-route-0* · 246 draw calls · 689417 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed2026/en-route-2.png)

*en-route-2* · 232 draw calls · 685208 triangles · clock 20.00 · haze

![end](driven-m2-seed2026/end.png)

*end* · 232 draw calls · 685208 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.77, -75.75), 7.5 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 192 draw calls · 639686 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 248 draw calls · 836352 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 248 draw calls · 836352 triangles · clock 20.00 · haze

Player at end: mode driving, (38.87, 170.68), 6.6 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed7

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m3-seed7/en-route-0.png)

*en-route-0* · 273 draw calls · 792859 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed7/en-route-2.png)

*en-route-2* · 244 draw calls · 849343 triangles · clock 20.00 · haze

![end](driven-m3-seed7/end.png)

*end* · 244 draw calls · 849343 triangles · clock 20.00 · haze

Player at end: mode driving, (38.49, 170.71), 5.7 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 229 draw calls · 736611 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 251 draw calls · 915160 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 251 draw calls · 915160 triangles · clock 20.00 · haze

Player at end: mode driving, (38.9, 170.73), 6.3 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 329 draw calls · 933122 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 148 draw calls · 416879 triangles · clock 20.00 · haze

![end](driven-m4/end.png)

*end* · 148 draw calls · 416879 triangles · clock 20.00 · haze

Player at end: mode driving, (155.86, 692.71), 5.5 km/h, health 53.46399999999984, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 316 draw calls · 899795 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 141 draw calls · 418094 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 141 draw calls · 418094 triangles · clock 20.00 · haze

Player at end: mode driving, (153.74, 696.13), 7.1 km/h, health 78.58899999999997, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 293 draw calls · 864236 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 345 draw calls · 992751 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 345 draw calls · 992751 triangles · clock 20.00 · haze

Player at end: mode dead, (196.89, 47.94), 0 km/h, health 0, wanted 3, on Shahid Bhagat Singh Road.

- FAILED: m4 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m4 is passed by driving, with no teleports

### driven-m5

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m5/en-route-0.png)

*en-route-0* · 280 draw calls · 936130 triangles · clock 20.00 · haze

![en-route-2](driven-m5/en-route-2.png)

*en-route-2* · 189 draw calls · 571910 triangles · clock 20.00 · haze

![end](driven-m5/end.png)

*end* · 189 draw calls · 571910 triangles · clock 20.00 · haze

Player at end: mode busted, (435.9, -191.26), 0 km/h, health 90.77000000000001, wanted 1, on Ballard Pier Road.

- FAILED: m5 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m5 is passed by driving, with no teleports

### driven-m5-seed7

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m5-seed7/en-route-0.png)

*en-route-0* · 294 draw calls · 928863 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed7/en-route-2.png)

*en-route-2* · 192 draw calls · 666974 triangles · clock 20.00 · haze

![end](driven-m5-seed7/end.png)

*end* · 192 draw calls · 666974 triangles · clock 20.00 · haze

Player at end: mode driving, (-307.55, -73.42), 6 km/h, health 86.39519018518402, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed2026

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.5&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-m5-seed2026/en-route-0.png)

*en-route-0* · 330 draw calls · 950089 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed2026/en-route-2.png)

*en-route-2* · 244 draw calls · 1069765 triangles · clock 20.00 · haze

![end](driven-m5-seed2026/end.png)

*end* · 244 draw calls · 1069765 triangles · clock 20.00 · haze

Player at end: mode busted, (134.97, 469.79), 0 km/h, health 86.51802044581929, wanted 1, on Chhatrapati Shivaji Maharaj Marg.

- FAILED: m5 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m5 is passed by driving, with no teleports

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.3&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 223 draw calls · 447873 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 342 draw calls · 761947 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 342 draw calls · 761947 triangles · clock 20.00 · haze

Player at end: mode foot, (447.79, -241.06), 0 km/h, health 100, wanted 1, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

### train-service

The passenger's side of the trains: ticket, prompt wording, arrival toast. Uses the real trains when present, else a stand-in that follows the contract in 13.1.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](train-service/platform.png)

*platform* · 274 draw calls · 671453 triangles · clock 11.00 · clear

![arrived](train-service/arrived.png)

*arrived* · 240 draw calls · 653263 triangles · clock 11.00 · clear

Player at end: mode foot, (-300, -168), 0 km/h, health 100, wanted 0, on rail.

- ok: prompts name the line and the station
- ok: one ticket, ten rupees, charged once
- ok: arrival toasts at both ends

### sit-prompt

PEOPLE's prompt (sit, board) is drawn by the HUD, and a mission prompt still wins over it.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=18.5&weather=clear&pos=promenade&mute=1&nosave=1`

![sit-prompt](sit-prompt/sit-prompt.png)

*sit-prompt* · 96 draw calls · 178199 triangles · clock 18.50 · clear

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

*hud-1920x1080* · 218 draw calls · 813462 triangles · clock 20.00 · haze

![hud-1280x720](responsive/hud-1280x720.png)

*hud-1280x720* · 258 draw calls · 912339 triangles · clock 20.00 · haze

![hud-1024x768](responsive/hud-1024x768.png)

*hud-1024x768* · 195 draw calls · 740182 triangles · clock 20.00 · haze

![hud-640x360](responsive/hud-640x360.png)

*hud-640x360* · 220 draw calls · 823612 triangles · clock 20.00 · haze

![hud-600x900](responsive/hud-600x900.png)

*hud-600x900* · 210 draw calls · 787162 triangles · clock 20.00 · haze

![pause-600x900](responsive/pause-600x900.png)

*pause-600x900* · 171 draw calls · 693798 triangles · clock 20.00 · haze

![pause-640x360](responsive/pause-640x360.png)

*pause-640x360* · 260 draw calls · 916454 triangles · clock 20.00 · haze

![map-640x360](responsive/map-640x360.png)

*map-640x360* · 220 draw calls · 821868 triangles · clock 20.00 · haze

![map-1280x720](responsive/map-1280x720.png)

*map-1280x720* — station icons · 220 draw calls · 821868 triangles · clock 20.00 · haze

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing off screen and nothing on top of anything else at any size

### train-ride

A real ride with key presses only: stand at an open doorway at Churchgate, press E, go out and back, press E.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![doorway](train-ride/doorway.png)

*doorway* · 218 draw calls · 589352 triangles · clock 11.00 · clear

![riding](train-ride/riding.png)

*riding* · 166 draw calls · 594842 triangles · clock 11.00 · clear

![arrival](train-ride/arrival.png)

*arrival* · 130 draw calls · 524944 triangles · clock 11.00 · clear

![got-off](train-ride/got-off.png)

*got-off* · 263 draw calls · 711060 triangles · clock 11.00 · clear

Player at end: mode foot, (-304.7, -189.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: E boards, the prompt names the fare, ten rupees are charged once
- ok: the arrival is announced and E gets off at the platform

### respawn-all

Every hospital and police station: respawn on a footpath, camera at full arm, street chip fresh.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![last-station](respawn-all/last-station.png)

*last-station* · 179 draw calls · 488055 triangles · clock 13.00 · haze

Player at end: mode foot, (160.76, -692.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all eight respawns stand on an open footpath
- ok: the camera has room behind the player
- ok: the street chip names the street the player is on

### vada-pav

Every vada pav stall sells: E, 20 rupees, +25 health.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&mute=1&nosave=1`

![stall](vada-pav/stall.png)

*stall* · 239 draw calls · 655401 triangles · clock 11.00 · clear

![map-icons](vada-pav/map-icons.png)

*map-icons* · 239 draw calls · 655393 triangles · clock 11.00 · clear

Player at end: mode foot, (-488.89, -40.39), 0 km/h, health 75, wanted 0, on Marine Drive.

- ok: at least eight stalls sell a vada pav for 20 rupees and +25 health

### combat-feel

Player hit feedback, recoil and the death sequence.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![player-hit](combat-feel/player-hit.png)

*player-hit* · 171 draw calls · 502792 triangles · clock 12.00 · clear

![death-1](combat-feel/death-1.png)

*death-1* · 182 draw calls · 522506 triangles · clock 12.00 · clear

![death-2](combat-feel/death-2.png)

*death-2* · 146 draw calls · 468300 triangles · clock 12.00 · clear

Player at end: mode dead, (-178, 120), 0 km/h, health 0, wanted 0, on grass.

- ok: recoil climbs and settles back

### marker-near

Standing in, and 25 m from, the story marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&weather=clear&mute=1&nosave=1`

![in-ring](marker-near/in-ring.png)

*in-ring* · 226 draw calls · 517116 triangles · clock 20.00 · clear

![from-26m](marker-near/from-26m.png)

*from-26m* · 284 draw calls · 727933 triangles · clock 20.00 · clear

Player at end: mode foot, (-338.28, -78.95), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-dawn

06:00 on the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=6&weather=clear&cam=-494,2.6,-180,2,2,60&mute=1&nosave=1`

![dawn](r-dawn/dawn.png)

*dawn* · 245 draw calls · 872215 triangles · clock 6.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-morning

09:00 at Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=9&weather=clear&cam=-34.4,5,49.1,35,-0.5,60&mute=1&nosave=1`

![morning](r-morning/morning.png)

*morning* · 276 draw calls · 1083284 triangles · clock 9.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-noon

12:30 on the promenade, on foot.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12.5&weather=clear&mute=1&nosave=1`

![noon](r-noon/noon.png)

*noon* · 229 draw calls · 1034375 triangles · clock 12.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-noon-cst

Noon at CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![noon-cst](r-noon-cst/noon-cst.png)

*noon-cst* · 205 draw calls · 953468 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### r-dusk

The sea at the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](r-dusk/gateway-dusk.png)

*gateway-dusk* · 234 draw calls · 1019046 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-sea-night

The Gateway at night: floodlit arch, its plaza and the water.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=21&weather=clear&cam=295.6,7,521.5,260,2.8,55&mute=1&nosave=1`

![gateway-night](r-sea-night/gateway-night.png)

*gateway-night* · 222 draw calls · 1014466 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-rain-night

Wet road with traffic at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](r-rain-night/rain-night.png)

*rain-night* · 304 draw calls · 843834 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-rain-drive

A sedan in rain at Flora.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](r-rain-drive/rain-drive.png)

*rain-drive* · 275 draw calls · 1138726 triangles · clock 20.50 · rain

Player at end: mode driving, (-19.19, -2.94), 20.2 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-noon

Storm at noon on the Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm-noon](r-storm-noon/storm-noon.png)

*storm-noon* · 223 draw calls · 936983 triangles · clock 12.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-foot-lamp

The player on foot at night under a street lamp.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22&weather=clear&mute=1&nosave=1`

![foot-lamp](r-foot-lamp/foot-lamp.png)

*foot-lamp* · 234 draw calls · 1137153 triangles · clock 22.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-drive-night

Headlights on a dry road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&veh=taxi&time=22&weather=clear&mute=1&nosave=1`

![drive-night](r-drive-night/drive-night.png)

*drive-night* · 272 draw calls · 951970 triangles · clock 22.00 · clear

Player at end: mode driving, (-480.13, -224.28), 25 km/h, health 100, wanted 0, on Marine Drive.

### r-explosion

An explosion at 0.1, 0.5 and 1.5 s, close up, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=17.6&weather=clear&manual=1&traffic=0&cam=-474,2.4,-60,0,2,60&mute=1&nosave=1`

![boom-early](r-explosion/boom-early.png)

*boom-early* · 218 draw calls · 637639 triangles · clock 17.60 · clear

![boom-mid](r-explosion/boom-mid.png)

*boom-mid* · 224 draw calls · 668282 triangles · clock 17.60 · clear

![boom-smoke](r-explosion/boom-smoke.png)

*boom-smoke* · 236 draw calls · 709128 triangles · clock 17.60 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-effects

Every small effect in a row: blood, dust, debris, sparks, fire, muzzle flash, decals.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&manual=1&traffic=0&cam=-474,1.4,-61,0,-6,60&mute=1&nosave=1`

![effects](r-effects/effects.png)

*effects* · 242 draw calls · 612737 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-wall

Bullet holes on a wall, 2.5 m from it, in daylight.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=11&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![wall](r-wall/wall.png)

*wall* · 141 draw calls · 509446 triangles · clock 11.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-programs

Every shader program alive, with the objects that use it.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=21&weather=rain&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-night

Storm at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-night/before.png)

*before* · 160 draw calls · 424186 triangles · clock 23.00 · storm

![flash](r-storm-night/flash.png)

*flash* · 220 draw calls · 875948 triangles · clock 23.00 · storm

![after](r-storm-night/after.png)

*after* · 220 draw calls · 865642 triangles · clock 23.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-storm-sea

Storm over the bay at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-sea/before.png)

*before* · 227 draw calls · 538493 triangles · clock 23.00 · storm

![flash](r-storm-sea/flash.png)

*flash* · 254 draw calls · 917859 triangles · clock 23.00 · storm

![after](r-storm-sea/after.png)

*after* · 251 draw calls · 886113 triangles · clock 23.00 · storm

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-tracers

Rifle fire crossing in front of the camera and from beside it, at dusk, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=haze&manual=1&traffic=0&mute=1&nosave=1`

![tracers](r-tracers/tracers.png)

*tracers* · 213 draw calls · 851490 triangles · clock 19.50 · haze

![tracers-2](r-tracers/tracers-2.png)

*tracers-2* · 177 draw calls · 769735 triangles · clock 19.50 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-explosion-night

The same explosion at night, where exposure is highest.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&manual=1&traffic=0&cam=-474,2.4,-54,0,2,60&mute=1&nosave=1`

![night-flash](r-explosion-night/night-flash.png)

*night-flash* · 248 draw calls · 654690 triangles · clock 21.50 · clear

![night-early](r-explosion-night/night-early.png)

*night-early* · 251 draw calls · 696534 triangles · clock 21.50 · clear

![night-mid](r-explosion-night/night-mid.png)

*night-mid* · 255 draw calls · 712966 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-close-day

Player close up by day: skin, cloth, contact shade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=9.5&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![face](r-close-day/face.png)

*face* · 135 draw calls · 273066 triangles · clock 9.50 · clear

![back](r-close-day/back.png)

*back* · 121 draw calls · 253545 triangles · clock 9.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-cars-street

Paint and glass in a street by day: the reflected skyline.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=taxi&time=10&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![car](r-cars-street/car.png)

*car* · 291 draw calls · 631017 triangles · clock 10.00 · clear

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 223 draw calls · 1131416 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 157 draw calls · 640436 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 248 draw calls · 1024328 triangles · clock 19.17 · haze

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

*overview* · 350 draw calls · 1206673 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 302 draw calls · 785319 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 249 draw calls · 1117728 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 271 draw calls · 770388 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 234 draw calls · 1019046 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 333 draw calls · 1328388 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 253 draw calls · 1095509 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 299 draw calls · 1084540 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 327 draw calls · 1211468 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 201 draw calls · 883748 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 161 draw calls · 889508 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 277 draw calls · 1090068 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 177 draw calls · 927321 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 227 draw calls · 748608 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 230 draw calls · 1137363 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 297 draw calls · 948922 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 389 draw calls · 1285278 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-496,2.2,-300,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 107 draw calls · 677067 triangles · clock 22.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-causeway

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![w-causeway](w-causeway/w-causeway.png)

*w-causeway* · 230 draw calls · 1132501 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### w-bmc

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=19&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![w-bmc](w-bmc/w-bmc.png)

*w-bmc* · 251 draw calls · 961876 triangles · clock 19.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-storm

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=storm&cam=-476,2.2,60,352,2,62&mute=1&nosave=1`

![w-storm](w-storm/w-storm.png)

*w-storm* · 298 draw calls · 816390 triangles · clock 21.50 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-highcourt

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.6&weather=clear&cam=-178.9,6,77.3,82,4.8,62&mute=1&nosave=1`

![w-highcourt](w-highcourt/w-highcourt.png)

*w-highcourt* · 200 draw calls · 920475 triangles · clock 17.60 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.2&weather=clear&cam=438,34,-480,62,-12,62&mute=1&nosave=1`

![w-docks](w-docks/w-docks.png)

*w-docks* · 71 draw calls · 193975 triangles · clock 18.20 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=18.4&weather=clear&cam=-290,14,-150,350,-8,62&mute=1&nosave=1`

![w-rail](w-rail/w-rail.png)

*w-rail* · 266 draw calls · 943319 triangles · clock 18.40 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-taj

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=19.3&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![w-taj](w-taj/w-taj.png)

*w-taj* · 243 draw calls · 960252 triangles · clock 19.30 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-gateway

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.6&weather=clear&cam=142.1,3,522,105,8,62&mute=1&nosave=1`

![w-gateway](w-gateway/w-gateway.png)

*w-gateway* · 194 draw calls · 983359 triangles · clock 18.60 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-play

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=rain&mute=1&nosave=1`

![w-play](w-play/w-play.png)

*w-play* · 223 draw calls · 972333 triangles · clock 19.50 · rain

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: spawn points, surfaces, edges and landmarks are registered

### w-low

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=27.8&weather=clear&q=low&mute=1&nosave=1`

![w-low](w-low/w-low.png)

*w-low* · 186 draw calls · 717902 triangles · clock 3.80 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-med

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.3&weather=clear&q=med&mute=1&nosave=1`

![w-med](w-med/w-med.png)

*w-med* · 324 draw calls · 1223882 triangles · clock 17.30 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-day](c2-causeway-day/c2-causeway-day.png)

*c2-causeway-day* · 225 draw calls · 1087768 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=39,1.7,540,270,3,60&mute=1&nosave=1`

![c2-causeway-shop](c2-causeway-shop/c2-causeway-shop.png)

*c2-causeway-shop* · 191 draw calls · 1235819 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-night](c2-causeway-night/c2-causeway-night.png)

*c2-causeway-night* · 199 draw calls · 965813 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-dn-road

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=62,1.75,-118,28,4,64&mute=1&nosave=1`

![c2-dn-road](c2-dn-road/c2-dn-road.png)

*c2-dn-road* · 247 draw calls · 920879 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-fort-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-60,1.7,-14,350,4,62&mute=1&nosave=1`

![c2-fort-shop](c2-fort-shop/c2-fort-shop.png)

*c2-fort-shop* · 354 draw calls · 1248591 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-marine

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-484,3,60,30,6,62&mute=1&nosave=1`

![c2-marine](c2-marine/c2-marine.png)

*c2-marine* · 329 draw calls · 1000074 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-wankhede

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-500,4,-250,30,5,64&mute=1&nosave=1`

![c2-wankhede](c2-wankhede/c2-wankhede.png)

*c2-wankhede* · 310 draw calls · 1145512 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-oval

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=12&weather=clear&cam=-215,2.2,200,30,-2,64&mute=1&nosave=1`

![c2-oval](c2-oval/c2-oval.png)

*c2-oval* · 345 draw calls · 1126411 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### c2-churchgate-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![c2-churchgate-rail](c2-churchgate-rail/c2-churchgate-rail.png)

*c2-churchgate-rail* · 239 draw calls · 924354 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-cst-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=262,2.9,-505,0,-2,66&mute=1&nosave=1`

![c2-cst-rail](c2-cst-rail/c2-cst-rail.png)

*c2-cst-rail* · 179 draw calls · 848456 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c2-docks](c2-docks/c2-docks.png)

*c2-docks* · 100 draw calls · 299092 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c2-regal

URL: `/?seed=1947&freeze=1&hud=0&pos=regal&time=12&weather=clear&cam=32,7,440,0,-12,64&mute=1&nosave=1`

![c2-regal](c2-regal/c2-regal.png)

*c2-regal* · 403 draw calls · 1325243 triangles · clock 12.00 · clear

Player at end: mode foot, (30, 372), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### c2-jetty

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=206,4.5,496,60,-10,66&mute=1&nosave=1`

![c2-jetty](c2-jetty/c2-jetty.png)

*c2-jetty* · 185 draw calls · 879621 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-690,4,-862,200,-8,64&mute=1&nosave=1`

![c2-chowpatty](c2-chowpatty/c2-chowpatty.png)

*c2-chowpatty* · 219 draw calls · 665435 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-bazaar

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=16&weather=clear&cam=40.5,1.7,556,215,-4,64&mute=1&nosave=1`

![c2-bazaar](c2-bazaar/c2-bazaar.png)

*c2-bazaar* · 180 draw calls · 766256 triangles · clock 16.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-jetty-close

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=213,2.4,506,75,-10,64&mute=1&nosave=1`

![c2-jetty-close](c2-jetty-close/c2-jetty-close.png)

*c2-jetty-close* · 93 draw calls · 572155 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-wet

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=rain&cam=-489,2,-120,350,-4,62&mute=1&nosave=1`

![c2-wet](c2-wet/c2-wet.png)

*c2-wet* · 279 draw calls · 724529 triangles · clock 20.50 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-sea

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=216,9,520,95,-6,62&mute=1&nosave=1`

![c2-sea](c2-sea/c2-sea.png)

*c2-sea* · 101 draw calls · 416349 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-vadapav

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=45.6,1.75,-130.4,113,-6,58&mute=1&nosave=1`

![c2-vadapav](c2-vadapav/c2-vadapav.png)

*c2-vadapav* · 213 draw calls · 895560 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-spawn

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&mute=1&nosave=1`

![c2-spawn](c2-spawn/c2-spawn.png)

*c2-spawn* · 182 draw calls · 893268 triangles · clock 12.00 · clear

![c2-spawn-b](c2-spawn/c2-spawn-b.png)

*c2-spawn-b* · 219 draw calls · 1004447 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c3-sea-top

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-900,320,-100,180,-60,60&mute=1&nosave=1`

![c3-sea-top](c3-sea-top/c3-sea-top.png)

*c3-sea-top* · 65 draw calls · 337981 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-oval-top

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-215,190,140,0,-75,60&mute=1&nosave=1`

![c3-oval-top](c3-oval-top/c3-oval-top.png)

*c3-oval-top* · 91 draw calls · 648308 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c3-ballard

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=362,14,-392,330,-14,64&mute=1&nosave=1`

![c3-ballard](c3-ballard/c3-ballard.png)

*c3-ballard* · 260 draw calls · 896048 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-ships

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=640,14,-640,300,-3,62&mute=1&nosave=1`

![c3-ships](c3-ships/c3-ships.png)

*c3-ships* · 188 draw calls · 417776 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-dock-night

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=21&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c3-dock-night](c3-dock-night/c3-dock-night.png)

*c3-dock-night* · 85 draw calls · 221118 triangles · clock 21.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-marine-lanes

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-500,60,-60,20,-35,62&mute=1&nosave=1`

![c3-marine-lanes](c3-marine-lanes/c3-marine-lanes.png)

*c3-marine-lanes* · 291 draw calls · 904451 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c3-causeway-night](c3-causeway-night/c3-causeway-night.png)

*c3-causeway-night* · 199 draw calls · 965813 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.


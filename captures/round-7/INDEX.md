# Capture index — captures/round-7

- Captured: 2026-12-28T07:07:28.570Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 495, failed gates: 2
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| arms-new-game | arms | 231 | 700725 | stepped | – | 0.161 | 7 | 0 | 0 | pass |
| arms-melee | arms | 283 | 682619 | stepped | – | 0.274 | 7 | 2 | 0 | pass |
| arms-guns-a | arms | 283 | 678591 | stepped | – | 0.389 | 9 | 2 | 0 | pass |
| arms-guns-b | arms | 283 | 677445 | stepped | – | 0.448 | 8 | 2 | 0 | pass |
| arms-petrol | arms | 288 | 818974 | stepped | – | 0.563 | 9 | 4 | 0 | pass |
| arms-scope | arms | 286 | 598072 | stepped | – | 0.377 | 7 | 1 | 0 | pass |
| arms-hidden | arms | 180 | 521355 | stepped | – | 0.648 | 7 | 0 | 0 | pass |
| arms-drops | arms | 286 | 759202 | stepped | – | 0.559 | 7 | 3 | 0 | pass |
| arms-wounds | arms | 286 | 836895 | stepped | – | 0.59 | 9 | 6 | 0 | pass |
| arms-witness | arms | 287 | 751072 | stepped | – | 0.521 | 8 | 4 | 0 | pass |
| arms-food | arms | 306 | 211453 | stepped | – | 0.134 | 7 | 0 | 0 | pass |
| arms-den | arms | 359 | 847792 | stepped | – | 1.961 | 7 | 148 | 0 | pass |
| arms-police | arms | 421 | 708494 | stepped | – | 1.955 | 28 | 11 | 0 | pass |
| retry-checkpoints | balance | 455 | 580570 | stepped | – | 0.134 | 8 | 1 | 0 | pass |
| retry-from-blown | balance | 313 | 761858 | stepped | – | 0.657 | 9 | 0 | 0 | pass |
| retry-race | balance | 401 | 829898 | stepped | – | 1.34 | 11 | 0 | 0 | pass |
| witness-pardon | balance | 321 | 604892 | stepped | – | 0.255 | 8 | 1 | 0 | pass |
| new-markers | balance | 229 | 693991 | stepped | – | 0.247 | 7 | 0 | 0 | pass |
| beam-day | balance | 234 | 334886 | stepped | – | 1.321 | 7 | 0 | 0 | pass |
| sand-sedan | cars | 141 | 278377 | stepped | – | 0.35 | 8 | 0 | 0 | pass |
| sand-scooter | cars | 142 | 271863 | stepped | – | 0.312 | 8 | 0 | 0 | pass |
| sand-bus | cars | 149 | 292085 | stepped | – | 0.394 | 8 | 0 | 0 | pass |
| sand-super1 | cars | 142 | 272965 | stepped | – | 0.369 | 8 | 0 | 0 | pass |
| shallows | cars | 191 | 289217 | stepped | – | 0.432 | 8 | 0 | 0 | pass |
| wedged | cars | 390 | 708074 | stepped | – | 0.453 | 8 | 0 | 0 | pass |
| reset-key | cars | 409 | 787386 | stepped | – | 0.354 | 9 | 1 | 0 | pass |
| drive-sports4 | cars | 412 | 663650 | stepped | – | 0.186 | 8 | 0 | 0 | pass |
| drive-sports5 | cars | 402 | 580909 | stepped | – | 0.185 | 8 | 0 | 0 | pass |
| drive-sports6 | cars | 406 | 659414 | stepped | – | 0.191 | 8 | 0 | 0 | pass |
| drive-super1 | cars | 409 | 660372 | stepped | – | 0.217 | 8 | 0 | 0 | pass |
| drive-super2 | cars | 385 | 596566 | stepped | – | 0.182 | 8 | 0 | 0 | pass |
| drive-super3 | cars | 408 | 657984 | stepped | – | 0.216 | 8 | 0 | 0 | pass |
| night-mix | cars | 391 | 777181 | stepped | – | 2.046 | 70 | 60 | 0 | pass |
| fixed-supercars | cars | 373 | 728056 | stepped | – | 1.747 | 59 | 0 | 0 | pass |
| new-sports | cars | 396 | 713779 | stepped | – | 1.992 | 10 | 0 | 0 | pass |
| new-supers | cars | 396 | 712549 | stepped | – | 2.094 | 10 | 0 | 0 | pass |
| new-supers-night | cars | 391 | 712961 | stepped | – | 2.084 | 10 | 0 | 0 | pass |
| garage-day | drive | 366 | 718624 | stepped | – | 2.053 | 18 | 0 | 0 | pass |
| garage-new | drive | 386 | 721679 | stepped | – | 1.652 | 11 | 0 | 0 | pass |
| closeups-cars | drive | 346 | 623405 | stepped | – | 0.611 | 8 | 0 | 0 | pass |
| closeups-fast | drive | 346 | 607225 | stepped | – | 0.807 | 8 | 0 | 0 | pass |
| closeups-odd | drive | 349 | 605141 | stepped | – | 0.692 | 8 | 0 | 0 | pass |
| closeups-night | drive | 357 | 621779 | stepped | – | 0.649 | 8 | 0 | 0 | pass |
| handling-auto | drive | 263 | 66019 | 125 | 8.1 | 0.297 | 8 | 0 | 0 | pass |
| handling-taxi | drive | 263 | 72524 | 125 | 8.1 | 0.255 | 8 | 0 | 0 | pass |
| handling-bus | drive | 263 | 78634 | 125 | 8.1 | 0.26 | 8 | 0 | 0 | pass |
| handling-scooter | drive | 263 | 66300 | 125 | 8.1 | 0.296 | 8 | 0 | 0 | pass |
| handling-bike | drive | 263 | 65391 | 125 | 8.1 | 0.307 | 8 | 0 | 0 | pass |
| handling-hatch | drive | 263 | 73490 | 125 | 8.1 | 0.273 | 8 | 0 | 0 | pass |
| handling-sedan | drive | 263 | 75190 | 126.6 | 8.1 | 0.259 | 8 | 0 | 0 | pass |
| handling-suv | drive | 263 | 75874 | 125 | 8.1 | 0.237 | 8 | 0 | 0 | pass |
| handling-sports | drive | 263 | 73062 | 125 | 8.1 | 0.263 | 8 | 0 | 0 | pass |
| handling-police | drive | 263 | 76806 | 125 | 8.1 | 0.25 | 8 | 0 | 0 | pass |
| handling-van | drive | 263 | 72876 | 125 | 8.1 | 0.248 | 8 | 0 | 0 | pass |
| handling-sedan2 | drive | 263 | 72674 | 125 | 8.1 | 0.252 | 8 | 0 | 0 | pass |
| handling-sedan3 | drive | 263 | 73758 | 125 | 8.1 | 0.251 | 8 | 0 | 0 | pass |
| handling-sports2 | drive | 263 | 74252 | 125 | 8.1 | 0.262 | 8 | 0 | 0 | pass |
| handling-sports3 | drive | 263 | 70816 | 125 | 8.1 | 0.278 | 8 | 0 | 0 | pass |
| enter-exit | drive | 316 | 485530 | stepped | – | 0.347 | 8 | 0 | 0 | pass |
| pull-out | drive | 319 | 511196 | stepped | – | 0.331 | 8 | 2 | 0 | pass |
| bail-out | drive | 321 | 480782 | stepped | – | 0.355 | 8 | 0 | 0 | pass |
| on-foot | drive | 310 | 51772 | 125 | 8.1 | 0.346 | 7 | 0 | 0 | pass |
| crash-and-burn | drive | 29 | 72824 | stepped | – | 0.171 | 8 | 0 | 0 | pass |
| breakable | drive | 26 | 69870 | stepped | – | 0.212 | 8 | 0 | 0 | pass |
| street-smash | drive | 386 | 660613 | stepped | – | 0.182 | 8 | 0 | 0 | pass |
| hits-to-destroy | drive | 30 | 73150 | stepped | – | 0.214 | 8 | 0 | 0 | pass |
| street-props | drive | 28 | 72962 | stepped | – | 0.22 | 8 | 0 | 0 | pass |
| chase-cams | drive | 319 | 532269 | stepped | – | 0.179 | 8 | 0 | 0 | pass |
| headlights-night | drive | 266 | 485002 | stepped | – | 0.722 | 12 | 0 | 0 | pass |
| boat-gateway | drive | 421 | 814546 | stepped | – | 0.287 | 8 | 0 | 0 | pass |
| fleet-perf | drive | 85 | 274351 | 125 | 8.1 | 0.864 | 35 | 0 | 0 | pass |
| fleet-28 | drive | 72 | 155362 | stepped | – | 1.018 | 35 | 0 | 0 | pass |
| fleet-64 | drive | 92 | 254299 | stepped | – | 0.482 | 71 | 0 | 0 | pass |
| coach-inside | drive | 391 | 1176043 | stepped | – | 3.023 | 24 | 59 | 0 | pass |
| damage-look | drive | 400 | 771171 | stepped | – | 0.301 | 11 | 0 | 0 | pass |
| lamp-out | drive | 461 | 874546 | stepped | – | 2.777 | 8 | 0 | 0 | pass |
| fresh-start | guide | 281 | 440352 | stepped | – | 0.079 | 7 | 0 | 0 | pass |
| follow-the-line | guide | 357 | 725047 | stepped | – | 0.233 | 8 | 0 | 0 | pass |
| lines-m1_delivery | guide | 390 | 574375 | stepped | – | 0.619 | 8 | 0 | 0 | pass |
| lines-m2_chase | guide | 461 | 619402 | stepped | – | 0.787 | 7 | 0 | 0 | pass |
| lines-m3_tail | guide | 430 | 806343 | stepped | – | 0.695 | 8 | 0 | 0 | pass |
| lines-m4_heist | guide | 456 | 773435 | stepped | – | 0.673 | 8 | 0 | 0 | pass |
| lines-m5_finale | guide | 442 | 616542 | stepped | – | 0.793 | 7 | 0 | 0 | pass |
| lines-m6_maproom | guide | 454 | 586264 | stepped | – | 0.378 | 8 | 0 | 0 | pass |
| lines-m7_ice | guide | 388 | 586820 | stepped | – | 0.377 | 8 | 0 | 0 | pass |
| lines-j_dabba | guide | 105 | 260024 | stepped | – | 0.657 | 7 | 0 | 0 | pass |
| lines-j_sights | guide | 105 | 260024 | stepped | – | 0.657 | 7 | 0 | 0 | pass |
| lines-j_launch | guide | 106 | 260030 | stepped | – | 0.722 | 8 | 0 | 0 | pass |
| lines-s_yacht | guide | 106 | 260030 | stepped | – | 0.708 | 8 | 0 | 0 | pass |
| tail-target | guide | 336 | 749581 | stepped | – | 0.222 | 9 | 0 | 0 | pass |
| fail-retry | guide | 311 | 736079 | stepped | – | 0.416 | 9 | 0 | 0 | pass |
| armed-hints | guide | 182 | 497960 | stepped | – | 0.342 | 7 | 0 | 0 | pass |
| missions-page | guide | 254 | 713292 | stepped | – | 0.229 | 7 | 0 | 0 | pass |
| beacon-day | guide | 343 | 624525 | stepped | – | 0.22 | 7 | 0 | 0 | pass |
| beacon-night | guide | 359 | 641094 | stepped | – | 0.222 | 7 | 0 | 0 | pass |
| play-default-start | integ | 341 | 862282 | 64.5 | 16.4 | 3.819 | 70 | 205 | 0 | pass |
| play-walk-promenade | integ | 352 | 898925 | 65.4 | 16.4 | 4.728 | 70 | 202 | 0 | pass |
| play-drive-taxi-night | integ | 399 | 879183 | 62.9 | 16.4 | 5.676 | 70 | 170 | 0 | pass |
| play-drive-rain | integ | 294 | 1132096 | 61.3 | 23.7 | 4.523 | 70 | 114 | 0 | pass |
| play-police-siren | integ | 349 | 900513 | 65.4 | 17.1 | 3.389 | 61 | 162 | 0 | pass |
| play-storm-causeway | integ | 270 | 796544 | 62.5 | 16.5 | 2.433 | 46 | 83 | 0 | pass |
| lm-malabar-day | landmarks | 173 | 598914 | 122 | 15.3 | 2.986 | 70 | 82 | 0 | pass |
| lm-malabar-night | landmarks | 195 | 653637 | 122 | 16.4 | 3.295 | 70 | 126 | 0 | pass |
| lm-malabar-chowpatty-day | landmarks | 134 | 499388 | 123.5 | 16.3 | 2.482 | 24 | 176 | 0 | pass |
| lm-malabar-chowpatty-night | landmarks | 144 | 521037 | 123.5 | 16.3 | 2.72 | 30 | 184 | 0 | pass |
| lm-nariman-day | landmarks | 212 | 583554 | 123.5 | 16.3 | 3.304 | 70 | 93 | 0 | pass |
| lm-nariman-night | landmarks | 221 | 633197 | 125 | 16.1 | 3.567 | 70 | 140 | 0 | pass |
| lm-churchgate-day | landmarks | 373 | 975622 | 125 | 16.1 | 2.826 | 41 | 181 | 0 | pass |
| lm-churchgate-night | landmarks | 407 | 980527 | 125 | 16.1 | 3.227 | 39 | 191 | 0 | pass |
| lm-kalaghoda-day | landmarks | 307 | 977372 | 122 | 16.4 | 3.208 | 54 | 162 | 0 | pass |
| lm-kalaghoda-night | landmarks | 353 | 1094255 | 122 | 16.4 | 3.861 | 67 | 159 | 0 | pass |
| lm-flora-day | landmarks | 384 | 962675 | 122 | 16.4 | 3.584 | 70 | 164 | 0 | pass |
| lm-flora-night | landmarks | 408 | 1007245 | 122 | 16.4 | 3.54 | 70 | 160 | 0 | pass |
| lm-wankhede-day | landmarks | 318 | 680980 | 123.5 | 16.3 | 3.436 | 70 | 145 | 0 | pass |
| lm-wankhede-night | landmarks | 345 | 712258 | 125 | 16.1 | 3.334 | 70 | 176 | 0 | pass |
| lm-university-day | landmarks | 269 | 780419 | 122 | 16.4 | 2.406 | 32 | 169 | 0 | pass |
| lm-university-night | landmarks | 288 | 831511 | 116.3 | 16.4 | 2.31 | 33 | 133 | 0 | pass |
| lm-horniman-day | landmarks | 183 | 808245 | 123.5 | 16.3 | 2.483 | 28 | 138 | 0 | pass |
| lm-horniman-dusk | landmarks | 212 | 809547 | 125 | 16.1 | 2.48 | 29 | 145 | 0 | pass |
| lm-gateway-day | landmarks | 241 | 741289 | 125 | 16.1 | 3.255 | 45 | 184 | 0 | pass |
| lm-gateway-night | landmarks | 263 | 767122 | 123.5 | 16.1 | 3.398 | 45 | 183 | 0 | pass |
| lm-crawford-day | landmarks | 307 | 687868 | 122 | 16.3 | 2.67 | 33 | 149 | 0 | pass |
| lm-crawford-night | landmarks | 345 | 739929 | 122 | 16.4 | 2.667 | 42 | 152 | 0 | pass |
| lm-ballard-day | landmarks | 211 | 882232 | 122 | 16.4 | 4.167 | 70 | 146 | 0 | pass |
| lm-ballard-night | landmarks | 219 | 866368 | 122 | 16.4 | 4.051 | 70 | 146 | 0 | pass |
| lm-eros-day | landmarks | 226 | 934668 | 122 | 16.4 | 4.44 | 70 | 207 | 0 | pass |
| lm-eros-night | landmarks | 240 | 956305 | 64.5 | 16.4 | 3.785 | 70 | 163 | 0 | pass |
| lm-cst-day | landmarks | 251 | 931473 | 122 | 16.4 | 3.213 | 70 | 150 | 0 | pass |
| lm-cst-night | landmarks | 279 | 959975 | 120.5 | 16.4 | 3.578 | 70 | 161 | 0 | pass |
| lm-highcourt-day | landmarks | 266 | 787169 | 125 | 16 | 2.876 | 40 | 209 | 0 | pass |
| lm-highcourt-night | landmarks | 288 | 786034 | 122 | 16.4 | 2.995 | 37 | 134 | 0 | pass |
| lm-soona-day | landmarks | 391 | 966005 | 122 | 16.4 | 3.237 | 70 | 109 | 0 | pass |
| lm-soona-night | landmarks | 417 | 973943 | 125 | 16.1 | 3.601 | 70 | 137 | 0 | pass |
| lm-wellington-day | landmarks | 364 | 950293 | 125 | 16.1 | 3.676 | 70 | 174 | 0 | pass |
| lm-wellington-night | landmarks | 388 | 1022112 | 123.5 | 104.3 | 13.033 | 70 | 175 | 0 | pass |
| lm-regal-day | landmarks | 230 | 946747 | 44.6 | 32.8 | 4.334 | 53 | 164 | 0 | pass |
| lm-regal-night | landmarks | 248 | 1002143 | 43.3 | 33.3 | 4.62 | 53 | 166 | 0 | pass |
| lm-nariman-near-day | landmarks | 223 | 739232 | 61 | 32.7 | 4.103 | 71 | 141 | 0 | pass |
| lm-nariman-near-night | landmarks | 235 | 786757 | 61 | 33.3 | 4.727 | 69 | 172 | 0 | pass |
| lm-gatehouse-day | landmarks | 157 | 558836 | 62.5 | 25.3 | 4.183 | 46 | 131 | 0 | pass |
| lm-gatehouse-night | landmarks | 168 | 564887 | 59.2 | 33 | 4.823 | 60 | 127 | 0 | pass |
| lm-taj-day | landmarks | 279 | 723192 | 62.5 | 31.2 | 4.973 | 60 | 191 | 0 | pass |
| lm-taj-night | landmarks | 285 | 761080 | 44.4 | 39.1 | 4.767 | 58 | 194 | 0 | pass |
| lm-bmc-day | landmarks | 360 | 984020 | 36 | 62.4 | 5.173 | 70 | 175 | 0 | pass |
| lm-bmc-night | landmarks | 388 | 1027262 | 36 | 62.6 | 5.693 | 70 | 171 | 0 | pass |
| lm-gateway-plaza-day | landmarks | 190 | 823861 | 48.1 | 41.7 | 4.299 | 25 | 180 | 0 | pass |
| lm-dnroad-day | landmarks | 353 | 1042586 | 47.8 | 54.9 | 3.444 | 62 | 88 | 0 | pass |
| lm-dnroad-night | landmarks | 372 | 1063862 | 36.1 | 69 | 5.016 | 63 | 89 | 0 | pass |
| lm-causeway-day | landmarks | 230 | 909574 | 47.8 | 48.5 | 5.021 | 57 | 118 | 0 | pass |
| lm-causeway-night | landmarks | 238 | 916115 | 47.8 | 41.6 | 4.77 | 59 | 110 | 0 | pass |
| lm-chowpatty-day | landmarks | 140 | 531689 | 48.1 | 34.7 | 3.921 | 25 | 176 | 0 | pass |
| lm-chowpatty-night | landmarks | 148 | 542558 | 48.1 | 34.7 | 4.28 | 30 | 183 | 0 | pass |
| lm-townhall-lettering-day | landmarks | 154 | 672515 | 48.1 | 55.6 | 3.931 | 21 | 143 | 0 | pass |
| lm-townhall-lettering-night | landmarks | 161 | 604208 | 48.3 | 34.7 | 3.335 | 22 | 145 | 0 | pass |
| lm-cst-lettering-day | landmarks | 262 | 908774 | 47.8 | 55.6 | 4.934 | 51 | 178 | 0 | pass |
| lm-cst-lettering-night | landmarks | 281 | 858523 | 47.6 | 55.6 | 4.79 | 58 | 176 | 0 | pass |
| lm-churchgate-lettering-day | landmarks | 376 | 951667 | 47.6 | 48.6 | 5.693 | 53 | 191 | 0 | pass |
| lm-bmc-lettering-day | landmarks | 337 | 967804 | 36 | 55.4 | 5.778 | 70 | 151 | 0 | pass |
| lm-crawford-lettering-day | landmarks | 287 | 744031 | 47.6 | 48.6 | 4.988 | 40 | 135 | 0 | pass |
| lm-highcourt-lettering-day | landmarks | 260 | 977923 | 47.8 | 55.7 | 5.434 | 39 | 208 | 0 | pass |
| lm-university-lettering-day | landmarks | 249 | 961644 | 36 | 41.7 | 3.336 | 27 | 175 | 0 | pass |
| lm-gateway-lettering-day | landmarks | 243 | 775426 | 48.1 | 48.6 | 4.126 | 50 | 165 | 0 | pass |
| lm-gateway-lettering-night | landmarks | 264 | 782955 | 47.8 | 48.7 | 3.995 | 51 | 164 | 0 | pass |
| lm-museum-lettering-day | landmarks | 227 | 1011169 | 47.8 | 55.6 | 5.525 | 63 | 162 | 0 | pass |
| lm-jehangir-lettering-day | landmarks | 265 | 1009066 | 36 | 55.6 | 7.217 | 66 | 172 | 0 | pass |
| lm-eros-lettering-day | landmarks | 227 | 1000920 | 36.1 | 48.6 | 5.686 | 61 | 203 | 0 | pass |
| lm-eros-lettering-night | landmarks | 245 | 1074047 | 36 | 48.6 | 5.215 | 70 | 168 | 0 | pass |
| lm-gpo-lettering-day | landmarks | 310 | 1062955 | 36.1 | 48.7 | 4.431 | 44 | 137 | 0 | pass |
| soak-marine-drive | life | 379 | 962669 | stepped | – | 8.102 | 70 | 198 | 0 | pass |
| soak-cst | life | 324 | 1121794 | stepped | – | 5.788 | 70 | 164 | 0 | pass |
| soak-causeway | life | 269 | 899076 | stepped | – | 12.674 | 70 | 126 | 0 | pass |
| soak-marine-vn | life | 383 | 975589 | stepped | – | 5.535 | 70 | 146 | 0 | pass |
| soak-regal | life | 438 | 1235944 | stepped | – | 3.098 | 47 | 168 | 0 | pass |
| soak-noon-ballard | life | 369 | 742685 | stepped | – | 8.194 | 61 | 127 | 0 | pass |
| noon-cst | life | 251 | 931465 | 48.1 | 34.7 | 4.673 | 70 | 149 | 0 | pass |
| noon-flora | life | 384 | 962785 | 48.1 | 34.8 | 5.034 | 70 | 164 | 0 | pass |
| noon-churchgate | life | 291 | 944738 | 36.1 | 41.7 | 5.443 | 70 | 195 | 0 | pass |
| noon-chowpatty | life | 399 | 804250 | 48.1 | 34.8 | 5.973 | 70 | 188 | 0 | pass |
| noon-marine-drive | life | 419 | 1114171 | 47.8 | 41.7 | 4.581 | 70 | 105 | 0 | pass |
| spawn-clearance | life | 512 | 1099938 | stepped | – | 2.144 | 33 | 126 | 0 | pass |
| train-ride | life | 448 | 1291615 | stepped | – | 1.773 | 18 | 85 | 0 | pass |
| train-ride-cst | life | 339 | 1245617 | stepped | – | 1.475 | 26 | 114 | 0 | pass |
| trains | life | 358 | 878593 | stepped | – | 8.663 | 31 | 205 | 0 | pass |
| signals | life | 309 | 1056619 | stepped | – | 5.503 | 63 | 175 | 0 | pass |
| roundabout | life | 335 | 1064611 | stepped | – | 6.178 | 59 | 184 | 0 | pass |
| peds-flee | life | 182 | 715200 | stepped | – | 6.11 | 29 | 182 | 0 | pass |
| traffic-gunfire | life | 314 | 1122628 | stepped | – | 4.025 | 59 | 213 | 0 | FAIL |
| ped-hurt | life | 245 | 862611 | stepped | – | 5.115 | 56 | 163 | 0 | pass |
| wanted-arrest | life | 330 | 1126602 | stepped | – | 3.622 | 70 | 154 | 0 | pass |
| wanted-escape | life | 358 | 896168 | stepped | – | 4.034 | 40 | 163 | 0 | pass |
| wanted-lethal-3 | life | 293 | 893483 | stepped | – | 3.874 | 43 | 196 | 0 | pass |
| wanted-lethal-4 | life | 307 | 931122 | stepped | – | 3.587 | 41 | 206 | 0 | pass |
| wanted-lethal-5 | life | 302 | 1048221 | stepped | – | 3.667 | 35 | 192 | 0 | pass |
| wanted-2 | life | 317 | 948903 | stepped | – | 5.121 | 62 | 214 | 0 | pass |
| small-hours | life | 261 | 430479 | stepped | – | 1.119 | 19 | 37 | 0 | pass |
| wanted-3 | life | 432 | 971652 | stepped | – | 2.371 | 21 | 114 | 0 | pass |
| wanted-5 | life | 453 | 1028109 | stepped | – | 3.239 | 26 | 133 | 0 | pass |
| wanted-chase | life | 450 | 1162362 | stepped | – | 2.894 | 30 | 104 | 0 | pass |
| cricket | life | 211 | 733815 | stepped | – | 4.138 | 70 | 179 | 0 | pass |
| gateway | life | 143 | 549291 | stepped | – | 1.923 | 7 | 114 | 0 | pass |
| determinism-a | life | 347 | 1010525 | stepped | – | 4.781 | 69 | 172 | 0 | pass |
| determinism-b | life | 347 | 1010525 | stepped | – | 6.015 | 69 | 172 | 0 | pass |
| density-marine-drive | life | 353 | 818864 | stepped | – | 4.804 | 70 | 160 | 0 | pass |
| density-flora | life | 309 | 1013666 | stepped | – | 6.371 | 60 | 182 | 0 | pass |
| density-cst | life | 289 | 1037485 | stepped | – | 5.269 | 70 | 180 | 0 | pass |
| keep-clear | life | 321 | 918257 | stepped | – | 5.536 | 44 | 175 | 0 | pass |
| arrest-mission | life | 332 | 1186511 | stepped | – | 5.953 | 70 | 182 | 0 | pass |
| arrest-pinned | life | 307 | 1012593 | stepped | – | 5.356 | 56 | 190 | 0 | pass |
| chase7-3-marine-1947 | life7 | 416 | 835656 | stepped | – | 4.839 | 52 | 137 | 0 | pass |
| chase7-4-marine-1947 | life7 | 443 | 856163 | stepped | – | 5.069 | 55 | 110 | 0 | pass |
| chase7-5-marine-1947 | life7 | 455 | 977988 | stepped | – | 3.849 | 41 | 148 | 0 | pass |
| chase7-3-marine-7 | life7 | 407 | 767636 | stepped | – | 6.622 | 52 | 132 | 0 | pass |
| chase7-4-marine-7 | life7 | 426 | 876323 | stepped | – | 6.864 | 54 | 155 | 0 | pass |
| chase7-5-marine-7 | life7 | 425 | 823110 | stepped | – | 5.66 | 43 | 169 | 0 | pass |
| chase7-3-marine-2026 | life7 | 415 | 835254 | stepped | – | 5.788 | 57 | 130 | 0 | pass |
| chase7-4-marine-2026 | life7 | 412 | 829972 | stepped | – | 4.321 | 53 | 112 | 0 | pass |
| chase7-5-marine-2026 | life7 | 416 | 801671 | stepped | – | 4.8 | 47 | 125 | 0 | pass |
| chase7-3-fort-1947 | life7 | 431 | 1056212 | stepped | – | 4.865 | 41 | 81 | 0 | pass |
| chase7-4-fort-1947 | life7 | 450 | 1180749 | stepped | – | 3.515 | 30 | 106 | 0 | pass |
| chase7-5-fort-1947 | life7 | 432 | 1022362 | stepped | – | 2.775 | 27 | 102 | 0 | pass |
| chase7-3-fort-7 | life7 | 465 | 1128822 | stepped | – | 4.94 | 51 | 174 | 0 | pass |
| chase7-4-fort-7 | life7 | 483 | 1182757 | stepped | – | 3.826 | 25 | 93 | 0 | pass |
| chase7-5-fort-7 | life7 | 482 | 1251292 | stepped | – | 3.634 | 25 | 165 | 0 | pass |
| chase7-3-fort-2026 | life7 | 435 | 987446 | stepped | – | 4.313 | 43 | 150 | 0 | pass |
| chase7-4-fort-2026 | life7 | 471 | 1152985 | stepped | – | 4.017 | 41 | 208 | 0 | pass |
| chase7-5-fort-2026 | life7 | 457 | 1153588 | stepped | – | 3.142 | 34 | 98 | 0 | pass |
| fight7-1947 | life7 | 297 | 903622 | stepped | – | 3.931 | 38 | 196 | 0 | pass |
| fight7-7 | life7 | 304 | 1008807 | stepped | – | 3.284 | 44 | 193 | 0 | pass |
| fight7-2026 | life7 | 314 | 1075718 | stepped | – | 3.351 | 42 | 201 | 0 | pass |
| look7-crowd | look7 | 293 | 857155 | 47.8 | 41.7 | 2.637 | 28 | 164 | 0 | pass |
| look7-churchgate | look7 | 456 | 1083605 | 36.1 | 48.7 | 5.141 | 64 | 183 | 0 | pass |
| look7-ballard | look7 | 351 | 1065606 | 36 | 35.2 | 4.74 | 70 | 154 | 0 | pass |
| look7-crawford | look7 | 334 | 737381 | 48.1 | 34.7 | 3.593 | 46 | 146 | 0 | pass |
| look7-trees | look7 | 246 | 668531 | 48.1 | 34.7 | 3.691 | 50 | 126 | 0 | pass |
| look7-beam | look7 | 308 | 1038301 | 47.8 | 41.7 | 5.207 | 60 | 147 | 0 | pass |
| look7-rain-drive | look7 | 339 | 1078449 | 28.8 | 41.8 | 4.599 | 70 | 119 | 0 | pass |
| people-lineup | people | 256 | 451764 | stepped | – | 0.223 | 7 | 0 | 0 | pass |
| people-faces | people | 238 | 486484 | stepped | – | 2.236 | 7 | 0 | 0 | pass |
| people-gaits | people | 255 | 584632 | stepped | – | 2.423 | 7 | 0 | 0 | pass |
| people-street | people | 316 | 854133 | 36 | 41.7 | 7.28 | 70 | 181 | 0 | pass |
| people-crowd | people | 293 | 889359 | 47.8 | 34.8 | 2.986 | 28 | 164 | 0 | pass |
| people-street-night | people | 344 | 906520 | 36 | 55.4 | 5.555 | 70 | 204 | 0 | pass |
| people-curves | people | 267 | 379059 | 71.9 | 14 | 0.513 | 7 | 0 | 0 | pass |
| people-sit | people | 366 | 896109 | 48.5 | 34.8 | 4.881 | 42 | 186 | 0 | pass |
| people-driver | people | 260 | 216865 | 71.4 | 27.8 | 0.607 | 8 | 0 | 0 | pass |
| people-respawn-camera | people | 284 | 673593 | 71.9 | 20.9 | 1.111 | 7 | 35 | 0 | pass |
| people-boat | people | 390 | 372734 | 48.1 | 27.9 | 1.261 | 7 | 40 | 0 | pass |
| people-bust-camera | people | 327 | 681352 | 71.9 | 21.4 | 1.252 | 8 | 40 | 0 | pass |
| people-end-frames | people | 392 | 955091 | 36 | 34.8 | 1.382 | 10 | 44 | 0 | pass |
| people-in-crowd | people | 343 | 903659 | 36 | 55.3 | 3.794 | 28 | 93 | 0 | pass |
| people-train | people | 438 | 1267106 | 48.1 | 20.9 | 1.911 | 14 | 82 | 0 | pass |
| people-bench | people | 297 | 430213 | 71.9 | 27.8 | 2.741 | 21 | 43 | 0 | pass |
| people-far-shore | people | 120 | 108275 | 71.9 | 27.8 | 0.851 | 7 | 0 | 0 | pass |
| people-closeup-night | people | 275 | 533114 | stepped | – | 0.74 | 7 | 0 | 0 | pass |
| people-cst-night | people | 334 | 1165541 | 36 | 41.7 | 7.935 | 62 | 174 | 0 | pass |
| people-aim | people | 299 | 583772 | 142.9 | 14 | 0.676 | 7 | 0 | 0 | pass |
| people-aim-night | people | 308 | 684093 | 36 | 48.5 | 0.632 | 7 | 0 | 0 | pass |
| people-helmet | people | 279 | 536857 | 48.3 | 27.8 | 0.624 | 8 | 0 | 0 | pass |
| people-roadblock-camera | people | 260 | 444853 | 48.1 | 27.8 | 0.635 | 10 | 0 | 0 | pass |
| people-canopy-camera | people | 364 | 791390 | stepped | – | 0.496 | 8 | 0 | 0 | pass |
| people-recoil | people | 215 | 361224 | stepped | – | 2.765 | 7 | 0 | 0 | pass |
| people-crowd-budget | people | 284 | 1014544 | 36 | 34.8 | 4.843 | 70 | 175 | 0 | pass |
| people-poses | people | 246 | 385590 | stepped | – | 0.692 | 7 | 0 | 0 | pass |
| people-indoor | people | 293 | 189907 | stepped | – | 0.473 | 7 | 0 | 0 | pass |
| p7-face-platform | people7 | 301 | 686677 | stepped | – | 3.351 | 7 | 0 | 0 | pass |
| p7-face-coach | people7 | 320 | 912936 | stepped | – | 0.852 | 7 | 0 | 0 | pass |
| p7-face-auto-driver | people7 | 253 | 483004 | stepped | – | 1.74 | 8 | 0 | 0 | pass |
| p7-face-bus-driver | people7 | 253 | 515550 | stepped | – | 1.911 | 8 | 0 | 0 | pass |
| p7-face-scooter-rider | people7 | 253 | 483004 | stepped | – | 2.384 | 8 | 0 | 0 | pass |
| p7-face-vendor | people7 | 305 | 483393 | stepped | – | 2.462 | 7 | 3 | 0 | pass |
| p7-idle | people7 | 284 | 476556 | stepped | – | 1.175 | 7 | 0 | 0 | pass |
| p7-jump | people7 | 246 | 231969 | stepped | – | 0.606 | 7 | 0 | 0 | pass |
| p7-punch | people7 | 299 | 253853 | stepped | – | 1.015 | 7 | 2 | 0 | pass |
| p7-door | people7 | 303 | 250194 | stepped | – | 0.28 | 8 | 0 | 0 | pass |
| p7-bail | people7 | 307 | 261827 | stepped | – | 0.55 | 8 | 0 | 0 | pass |
| p7-cover | people7 | 317 | 495236 | stepped | – | 0.953 | 8 | 0 | 0 | pass |
| mission-m1_delivery-pass | play | 398 | 714765 | stepped | – | 0.59 | 8 | 0 | 0 | pass |
| mission-m2_chase-pass | play | 412 | 622190 | stepped | – | 0.824 | 7 | 0 | 0 | pass |
| mission-m3_tail-pass | play | 402 | 863750 | stepped | – | 0.992 | 8 | 0 | 0 | pass |
| mission-m4_heist-pass | play | 452 | 925654 | stepped | – | 0.746 | 8 | 0 | 0 | pass |
| mission-m5_finale-pass | play | 433 | 620920 | stepped | – | 0.709 | 7 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 417 | 867917 | stepped | – | 0.213 | 8 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 447 | 670759 | stepped | – | 0.415 | 7 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 333 | 760011 | stepped | – | 0.469 | 9 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 420 | 730017 | stepped | – | 1.518 | 9 | 1 | 0 | pass |
| mission-m5_finale-fail | play | 250 | 709516 | stepped | – | 0.706 | 7 | 0 | 0 | pass |
| combat-weapons | play | 248 | 631979 | stepped | – | 0.746 | 11 | 2 | 0 | pass |
| combat-shots-visual | play | 233 | 568993 | stepped | – | 1.197 | 7 | 0 | 0 | pass |
| pickups | play | 234 | 571531 | stepped | – | 0.73 | 7 | 0 | 0 | pass |
| shop-purchase | play | 244 | 655185 | stepped | – | 1.185 | 8 | 0 | 0 | pass |
| fare | play | 270 | 516943 | stepped | – | 0.574 | 8 | 1 | 0 | pass |
| race | play | 417 | 930310 | stepped | – | 0.77 | 8 | 0 | 0 | pass |
| races-routes | play | 430 | 539012 | stepped | – | 0.473 | 10 | 0 | 0 | pass |
| wasted | play | 297 | 487812 | stepped | – | 0.32 | 7 | 0 | 0 | pass |
| busted | play | 188 | 525604 | stepped | – | 0.55 | 7 | 0 | 0 | pass |
| save-load | play | 389 | 512960 | stepped | – | 2.688 | 7 | 0 | 0 | pass |
| hud-driving | play | 288 | 1151621 | 47.8 | 34.7 | 5.644 | 51 | 149 | 0 | pass |
| hud-foot | play | 329 | 858937 | 36.1 | 48.7 | 6.323 | 70 | 205 | 0 | pass |
| menus | play | 178 | 761192 | 48.1 | 28 | 3.581 | 27 | 167 | 0 | pass |
| title | play | 349 | 837871 | 47.6 | 48.5 | 2.935 | 70 | 183 | 0 | pass |
| hud-hidden | play | 140 | 460740 | stepped | – | 4.336 | 30 | 166 | 0 | pass |
| audio-offline | play | 222 | 312911 | stepped | – | 0.967 | 7 | 0 | 0 | pass |
| driven-m1 | play | 478 | 1119697 | stepped | – | 2.886 | 21 | 140 | 0 | pass |
| driven-m1-seed7 | play | 476 | 992673 | stepped | – | 2.9 | 23 | 122 | 0 | pass |
| driven-m1-seed2026 | play | 468 | 1088227 | stepped | – | 3.275 | 34 | 127 | 0 | pass |
| driven-m2 | play | 501 | 913555 | stepped | – | 5.012 | 27 | 144 | 0 | pass |
| driven-m2-seed7 | play | 500 | 1009090 | stepped | – | 6.478 | 49 | 108 | 0 | pass |
| driven-m2-seed2026 | play | 501 | 1012075 | stepped | – | 3.592 | 58 | 119 | 0 | pass |
| driven-m3 | play | 442 | 1041220 | stepped | – | 1.763 | 32 | 54 | 0 | pass |
| driven-m3-seed7 | play | 450 | 947993 | stepped | – | 1.799 | 25 | 58 | 0 | pass |
| driven-m3-seed2026 | play | 438 | 1051603 | stepped | – | 1.886 | 32 | 68 | 0 | pass |
| driven-m4 | play | 484 | 945473 | stepped | – | 3.015 | 40 | 156 | 0 | pass |
| driven-m4-seed7 | play | 452 | 1046992 | stepped | – | 2.434 | 39 | 104 | 0 | pass |
| driven-m4-seed2026 | play | 484 | 980222 | stepped | – | 2.088 | 34 | 132 | 0 | pass |
| driven-m5 | play | 532 | 1193852 | stepped | – | 2.304 | 24 | 137 | 0 | pass |
| driven-m5-seed7 | play | 527 | 1200715 | stepped | – | 3.012 | 27 | 123 | 0 | pass |
| driven-m5-seed2026 | play | 531 | 908259 | stepped | – | 2.911 | 37 | 142 | 0 | pass |
| driven-yacht | play | 389 | 799862 | stepped | – | 2.444 | 19 | 66 | 0 | pass |
| train-service | play | 317 | 792529 | stepped | – | 0.805 | 7 | 0 | 0 | pass |
| sit-prompt | play | 95 | 222071 | stepped | – | 0.85 | 7 | 0 | 0 | pass |
| thunder-position | play | 226 | 322185 | stepped | – | 1.083 | 7 | 0 | 0 | pass |
| responsive | play | 338 | 905976 | 71.4 | 20.9 | 2.062 | 29 | 62 | 0 | pass |
| train-ride | play | 410 | 969144 | stepped | – | 0.163 | 7 | 0 | 0 | pass |
| respawn-all | play | 447 | 526490 | stepped | – | 0.152 | 7 | 0 | 0 | pass |
| vada-pav | play | 310 | 698837 | stepped | – | 2.272 | 7 | 0 | 0 | pass |
| combat-feel | play | 212 | 579075 | stepped | – | 0.37 | 7 | 0 | 0 | pass |
| combat-rifle | play | 228 | 600193 | stepped | – | 0.705 | 7 | 3 | 0 | pass |
| marker-near | play | 292 | 745158 | stepped | – | 0.425 | 7 | 0 | 0 | pass |
| combat-cover | play | 358 | 720974 | stepped | – | 0.63 | 8 | 3 | 0 | pass |
| combat-punch | play | 320 | 716870 | stepped | – | 0.834 | 8 | 3 | 0 | pass |
| play-stars-5 | play | 431 | 949179 | stepped | – | 2.574 | 16 | 83 | 0 | pass |
| out-cold-explosion | play | 363 | 725325 | stepped | – | 0.436 | 7 | 0 | 0 | pass |
| shop-stock | play | 231 | 617779 | stepped | – | 1.588 | 7 | 0 | 0 | pass |
| mission-cleanup | play | 425 | 792136 | stepped | – | 2.508 | 18 | 40 | 0 | pass |
| mission-taxi-guard | play | 394 | 684185 | stepped | – | 0.581 | 9 | 0 | 0 | pass |
| mission-m6_maproom-pass | play | 454 | 628091 | stepped | – | 0.342 | 8 | 0 | 0 | pass |
| mission-m7_ice-pass | play | 388 | 634791 | stepped | – | 0.391 | 8 | 0 | 0 | pass |
| driven-m6 | play | 535 | 982230 | stepped | – | 2.657 | 32 | 140 | 0 | pass |
| driven-m7 | play | 534 | 1234991 | stepped | – | 2.852 | 29 | 145 | 0 | pass |
| side-dabba | play | 429 | 681267 | stepped | – | 0.814 | 8 | 0 | 0 | pass |
| side-sights | play | 441 | 926357 | stepped | – | 1.184 | 8 | 0 | 0 | pass |
| side-launch | play | 424 | 750725 | stepped | – | 0.545 | 7 | 0 | 0 | pass |
| radio-stations | play | 238 | 338870 | stepped | – | 0.77 | 7 | 0 | 0 | pass |
| radio-picker | play | 287 | 977516 | 71.9 | 21 | 1.73 | 29 | 147 | 0 | pass |
| indoor-ui | play | 402 | 762646 | stepped | – | 0.371 | 7 | 0 | 0 | FAIL |
| hud-names | play | 308 | 405947 | stepped | – | 0.354 | 8 | 0 | 0 | pass |
| r-dawn | render | 349 | 666093 | 71.9 | 20.9 | 3.146 | 39 | 109 | 0 | pass |
| r-morning | render | 384 | 1032981 | 71.4 | 34.7 | 5.073 | 70 | 148 | 0 | pass |
| r-noon | render | 313 | 868624 | 71.9 | 27.7 | 5.437 | 70 | 177 | 0 | pass |
| r-noon-cst | render | 267 | 1000020 | 71.9 | 20.9 | 4.988 | 67 | 156 | 0 | pass |
| r-dusk | render | 232 | 744755 | 71.9 | 20.9 | 4.177 | 33 | 194 | 0 | pass |
| r-sea-night | render | 245 | 660509 | 72.5 | 20.9 | 3.521 | 37 | 198 | 0 | pass |
| r-rain-night | render | 381 | 858196 | 48.3 | 27.8 | 4.53 | 70 | 73 | 0 | pass |
| r-rain-drive | render | 314 | 1069316 | 71.4 | 27.7 | 5.112 | 70 | 117 | 0 | pass |
| r-storm-noon | render | 245 | 841020 | 70.9 | 21 | 3.744 | 46 | 110 | 0 | pass |
| r-foot-lamp | render | 327 | 873704 | 71.9 | 27.8 | 4.926 | 70 | 186 | 0 | pass |
| r-drive-night | render | 343 | 845611 | 71.4 | 27.8 | 5.624 | 68 | 167 | 0 | pass |
| r-explosion | render | 330 | 595078 | stepped | – | 1.729 | 7 | 134 | 0 | pass |
| r-effects | render | 331 | 514534 | stepped | – | 2.289 | 7 | 120 | 0 | pass |
| r-wall | render | 187 | 582194 | stepped | – | 0.839 | 7 | 0 | 0 | pass |
| r-programs | render | 301 | 998880 | 48.1 | 34.6 | 3.952 | 70 | 104 | 0 | pass |
| r-storm-night | render | 245 | 830144 | stepped | – | 3.547 | 44 | 82 | 0 | pass |
| r-storm-sea | render | 330 | 768875 | stepped | – | 3.571 | 66 | 86 | 0 | pass |
| r-tracers | render | 274 | 802352 | stepped | – | 1.712 | 7 | 140 | 0 | pass |
| r-explosion-night | render | 332 | 569664 | stepped | – | 2.17 | 7 | 128 | 0 | pass |
| r-close-day | render | 221 | 281103 | stepped | – | 0.554 | 7 | 0 | 0 | pass |
| r-cars-street | render | 321 | 753908 | stepped | – | 0.398 | 8 | 0 | 0 | pass |
| boot-default | smoke | 338 | 855887 | 48.1 | 34.6 | 5.844 | 70 | 205 | 0 | pass |
| seeded-url | smoke | 182 | 673152 | 71.9 | 24.9 | 2.17 | 19 | 88 | 0 | pass |
| manual-determinism | smoke | 257 | 948061 | stepped | – | 3.944 | 70 | 160 | 0 | pass |
| input-path | smoke | 365 | 1000328 | 47.8 | 118.1 | 9.719 | 70 | 133 | 0 | pass |
| social-strips | social | 273 | 668882 | stepped | – | 1.61 | 7 | 0 | 0 | pass |
| social-feet | social | 219 | 313527 | stepped | – | 0.63 | 7 | 0 | 0 | pass |
| social-talk | social | 269 | 401004 | stepped | – | 0.275 | 7 | 1 | 0 | pass |
| social-threat | social | 270 | 418602 | stepped | – | 0.595 | 7 | 3 | 0 | pass |
| social-bribe | social | 269 | 383780 | stepped | – | 0.369 | 7 | 2 | 0 | pass |
| social-street | social | 307 | 677964 | stepped | – | 0.957 | 7 | 201 | 0 | pass |
| sound-engines | sound | 222 | 312911 | stepped | – | 1.262 | 7 | 0 | 0 | pass |
| sound-levels | sound | 222 | 312911 | stepped | – | 1.345 | 7 | 0 | 0 | pass |
| sound-horns | sound | 222 | 312911 | stepped | – | 1.279 | 7 | 0 | 0 | pass |
| sound-unknown | sound | 222 | 312911 | stepped | – | 1.242 | 7 | 0 | 0 | pass |
| sound-driving | sound | 222 | 312911 | stepped | – | 1.267 | 7 | 0 | 0 | pass |
| sound-live | sound | 290 | 399620 | 73 | 14 | 0.679 | 7 | 0 | 0 | pass |
| sound-drive | sound | 362 | 822688 | 48.1 | 27.8 | 5.864 | 70 | 147 | 0 | pass |
| sound-events | sound | 289 | 382574 | 72.5 | 13.9 | 0.615 | 10 | 0 | 0 | pass |
| tr-local-ride | transit | 395 | 1285434 | stepped | – | 0.203 | 7 | 0 | 0 | pass |
| tr-local-jump | transit | 339 | 906799 | stepped | – | 0.175 | 7 | 0 | 0 | pass |
| tr-metro-ride | transit | 206 | 608717 | stepped | – | 0.201 | 7 | 0 | 0 | pass |
| tr-metro-street-night | transit | 372 | 898718 | stepped | – | 4.512 | 28 | 62 | 0 | pass |
| tr-cst-walk | transit | 235 | 565118 | stepped | – | 1.386 | 7 | 55 | 0 | pass |
| cam7-wall | view7 | 302 | 664248 | stepped | – | 0.261 | 7 | 0 | 0 | pass |
| cam7-lane | view7 | 347 | 637185 | stepped | – | 0.191 | 7 | 0 | 0 | pass |
| cam7-cafe | view7 | 29 | 144046 | stepped | – | 0.308 | 7 | 0 | 0 | pass |
| cam7-platform | view7 | 337 | 809008 | stepped | – | 0.213 | 7 | 0 | 0 | pass |
| cam7-coach | view7 | 373 | 965867 | stepped | – | 0.148 | 7 | 0 | 0 | pass |
| cam7-metro | view7 | 37 | 249322 | stepped | – | 0.19 | 7 | 0 | 0 | pass |
| hud7-street | view7 | 281 | 418829 | stepped | – | 0.115 | 8 | 0 | 0 | pass |
| hud7-job | view7 | 429 | 1002477 | stepped | – | 0.934 | 21 | 62 | 0 | pass |
| hud7-small | view7 | 381 | 572419 | stepped | – | 0.193 | 8 | 0 | 0 | pass |
| hud7-map | view7 | 227 | 320331 | stepped | – | 0.649 | 7 | 0 | 0 | pass |
| view-map-overview | views | 351 | 1066315 | 72.5 | 20.8 | 3.54 | 40 | 164 | 0 | pass |
| view-marine-drive-necklace | views | 343 | 566411 | 72.5 | 14 | 3.843 | 70 | 133 | 0 | pass |
| view-marine-drive-street | views | 321 | 921590 | 72.5 | 20.8 | 5.067 | 70 | 193 | 0 | pass |
| view-marine-drive-rain | views | 369 | 884176 | 71.9 | 20.9 | 3.436 | 70 | 72 | 0 | pass |
| view-gateway | views | 219 | 744753 | 72.5 | 14 | 2.966 | 32 | 191 | 0 | pass |
| view-taj | views | 338 | 1005939 | 72.5 | 20.8 | 3.579 | 70 | 196 | 0 | pass |
| view-cst | views | 264 | 1013180 | 72.5 | 20.8 | 3.969 | 70 | 164 | 0 | pass |
| view-bmc | views | 334 | 903296 | 72.5 | 20.8 | 3.896 | 70 | 173 | 0 | pass |
| view-flora | views | 359 | 1054150 | 71.9 | 14 | 3.637 | 70 | 151 | 0 | pass |
| view-rajabai | views | 263 | 853511 | 72.5 | 20.8 | 4.208 | 67 | 171 | 0 | pass |
| view-horniman | views | 201 | 866713 | 72.5 | 20.8 | 3.292 | 43 | 157 | 0 | pass |
| view-kala-ghoda | views | 287 | 1072507 | 36.1 | 34.8 | 6.474 | 70 | 104 | 0 | pass |
| view-churchgate | views | 229 | 925994 | 47.8 | 34.7 | 6.841 | 70 | 154 | 0 | pass |
| view-crawford | views | 316 | 808848 | 71.9 | 34.6 | 4.586 | 46 | 148 | 0 | pass |
| view-causeway | views | 238 | 1029487 | 71.4 | 27.8 | 5.278 | 65 | 147 | 0 | pass |
| view-ballard | views | 360 | 1040242 | 71.9 | 20.9 | 4.126 | 70 | 154 | 0 | pass |
| view-chowpatty | views | 390 | 937317 | 71.9 | 20.9 | 5.529 | 70 | 197 | 0 | pass |
| view-malabar-backdrop | views | 155 | 554546 | 142.9 | 14 | 3.257 | 64 | 110 | 0 | pass |
| w-causeway | world | 238 | 1029219 | 71.9 | 20.9 | 4.017 | 65 | 148 | 0 | pass |
| w-bmc | world | 325 | 877716 | 71.9 | 20.9 | 4.508 | 70 | 176 | 0 | pass |
| w-storm | world | 399 | 870292 | 71.9 | 20.9 | 3.505 | 70 | 81 | 0 | pass |
| w-highcourt | world | 244 | 733754 | 72.5 | 14 | 3.16 | 39 | 198 | 0 | pass |
| w-docks | world | 102 | 368521 | 144.9 | 13.8 | 0.737 | 7 | 0 | 0 | pass |
| w-rail | world | 300 | 893714 | 72.5 | 20.7 | 2.691 | 34 | 147 | 0 | pass |
| w-taj | world | 294 | 801780 | 71.9 | 20.9 | 4.173 | 70 | 197 | 0 | pass |
| w-gateway | world | 195 | 883867 | 71.9 | 20.8 | 3.015 | 31 | 185 | 0 | pass |
| w-play | world | 269 | 1022104 | 71.9 | 20.9 | 3.422 | 70 | 108 | 0 | pass |
| w-low | world | 229 | 849545 | 142.9 | 14 | 1.427 | 18 | 55 | 0 | pass |
| w-med | world | 383 | 1105098 | 71.9 | 20.9 | 4.555 | 61 | 192 | 0 | pass |
| c2-causeway-day | world | 225 | 939647 | 71.9 | 14 | 3.506 | 51 | 139 | 0 | pass |
| c2-causeway-shop | world | 204 | 822210 | 72.5 | 20.7 | 3.024 | 36 | 141 | 0 | pass |
| c2-causeway-night | world | 230 | 993147 | 71.9 | 27.8 | 4.149 | 48 | 146 | 0 | pass |
| c2-dn-road | world | 317 | 1032105 | 71.9 | 20.8 | 3.385 | 54 | 96 | 0 | pass |
| c2-fort-shop | world | 379 | 1106333 | 71.9 | 20.9 | 3.852 | 42 | 185 | 0 | pass |
| c2-marine | world | 403 | 1077842 | 71.9 | 20.9 | 4.122 | 70 | 125 | 0 | pass |
| c2-wankhede | world | 361 | 940318 | 71.9 | 27.8 | 6.185 | 70 | 190 | 0 | pass |
| c2-oval | world | 360 | 862696 | 71.9 | 34.6 | 3.923 | 60 | 174 | 0 | pass |
| c2-churchgate-rail | world | 308 | 882676 | 72.5 | 20.8 | 2.688 | 33 | 156 | 0 | pass |
| c2-cst-rail | world | 243 | 895178 | 72.5 | 20.9 | 3.023 | 33 | 151 | 0 | pass |
| c2-docks | world | 100 | 357214 | 142.9 | 20.8 | 1.152 | 7 | 0 | 0 | pass |
| c2-regal | world | 435 | 1033835 | 48.1 | 34.7 | 5.301 | 70 | 163 | 0 | pass |
| c2-jetty | world | 175 | 696361 | 72.5 | 20.8 | 2.258 | 9 | 114 | 0 | pass |
| c2-chowpatty | world | 226 | 514837 | 140.8 | 20.8 | 1.938 | 7 | 94 | 0 | pass |
| c2-bazaar | world | 220 | 796313 | 71.9 | 27.8 | 5.103 | 58 | 105 | 0 | pass |
| c2-jetty-close | world | 99 | 441565 | 140.8 | 20.9 | 2.539 | 7 | 90 | 0 | pass |
| c2-wet | world | 317 | 714688 | 71.9 | 20.9 | 4.146 | 70 | 70 | 0 | pass |
| c2-sea | world | 99 | 362881 | 142.9 | 13.9 | 1.922 | 7 | 94 | 0 | pass |
| c2-vadapav | world | 205 | 979124 | 71.9 | 21 | 3.17 | 39 | 97 | 0 | pass |
| c2-spawn | world | 223 | 861794 | 71.9 | 20.9 | 3.682 | 46 | 158 | 0 | pass |
| c3-sea-top | world | 67 | 224377 | 142.9 | 13.9 | 3.599 | 69 | 102 | 0 | pass |
| c3-oval-top | world | 113 | 467856 | 142.9 | 20.8 | 5.17 | 68 | 190 | 0 | pass |
| c3-ballard | world | 322 | 925982 | 72.5 | 20.9 | 2.713 | 38 | 131 | 0 | pass |
| c3-ships | world | 222 | 385896 | 142.9 | 13.9 | 0.509 | 7 | 0 | 0 | pass |
| c3-dock-night | world | 104 | 338978 | 142.9 | 13.9 | 0.893 | 7 | 0 | 0 | pass |
| c3-marine-lanes | world | 343 | 916260 | 71.9 | 27.9 | 6.1 | 70 | 99 | 0 | pass |
| c3-causeway-night | world | 233 | 993147 | 71.9 | 21.4 | 4.107 | 48 | 145 | 0 | pass |
| c4-overview | world | 338 | 1033113 | 72.5 | 20.9 | 3.099 | 28 | 170 | 0 | pass |
| c4-girgaon-top | world | 186 | 484356 | 71.9 | 20.9 | 4.107 | 70 | 67 | 0 | pass |
| c4-colaba-shore | world | 235 | 434639 | 140.8 | 14 | 1.219 | 7 | 0 | 0 | pass |
| c4-gateway-dusk | world | 257 | 896309 | 71.9 | 20.8 | 3.248 | 30 | 188 | 0 | pass |
| c4-rail | world | 303 | 981895 | 71.9 | 20.9 | 3.369 | 34 | 141 | 0 | pass |
| c4-junction | world | 272 | 940053 | 71.4 | 27.8 | 6.189 | 70 | 201 | 0 | pass |
| c4-trees | world | 395 | 1079094 | 71.9 | 20.8 | 3.588 | 70 | 106 | 0 | pass |
| c4-forecourt | world | 339 | 1138157 | 72.5 | 14 | 3.362 | 57 | 152 | 0 | pass |
| c4-train-window-cut | world | 243 | 805827 | 48.1 | 27.8 | 6.021 | 69 | 89 | 0 | pass |
| c4-train-window-flat | world | 288 | 935609 | 71.4 | 27.8 | 5.5 | 44 | 150 | 0 | pass |
| c4-train-window-ramp | world | 263 | 679824 | 140.8 | 14 | 3.388 | 59 | 91 | 0 | pass |
| c5-marine-row | world | 252 | 560053 | 71.9 | 27.8 | 4.308 | 70 | 124 | 0 | pass |
| c5-azad | world | 218 | 821311 | 71.9 | 20.8 | 4.627 | 60 | 125 | 0 | pass |
| c5-shops-3am | world | 205 | 754586 | 71.9 | 20.8 | 1.83 | 19 | 56 | 0 | pass |
| in-cafe-noon | world | 28 | 140116 | 142.9 | 14 | 0.675 | 7 | 0 | 0 | pass |
| in-cafe-3am | world | 28 | 140116 | 144.9 | 13.9 | 0.68 | 7 | 0 | 0 | pass |
| in-cafe-storm | world | 28 | 140116 | 142.9 | 14 | 0.802 | 7 | 0 | 0 | pass |
| in-cafe-counter | world | 25 | 149508 | 142.9 | 13.9 | 0.636 | 7 | 0 | 0 | pass |
| in-cafe-tables | world | 29 | 140228 | 142.9 | 20.7 | 0.699 | 7 | 0 | 0 | pass |
| door-cafe | world | 323 | 834118 | 71.9 | 20.9 | 2.566 | 28 | 61 | 0 | pass |
| in-library-noon | world | 28 | 120916 | 144.9 | 7.1 | 0.751 | 7 | 0 | 0 | pass |
| in-library-3am | world | 28 | 120916 | 144.9 | 13.8 | 0.731 | 7 | 0 | 0 | pass |
| in-library-storm | world | 28 | 120916 | 142.9 | 20.8 | 1.195 | 7 | 0 | 0 | pass |
| in-library-tables | world | 28 | 120916 | 144.9 | 7.1 | 0.573 | 7 | 0 | 0 | pass |
| door-library | world | 272 | 629271 | 71.9 | 27.8 | 3.429 | 28 | 61 | 0 | pass |
| in-museum-noon | world | 16 | 47754 | 144.9 | 7 | 0.421 | 7 | 0 | 0 | pass |
| in-museum-3am | world | 16 | 47754 | 144.9 | 13.8 | 0.543 | 7 | 0 | 0 | pass |
| in-museum-storm | world | 16 | 47754 | 142.9 | 13.9 | 0.553 | 7 | 0 | 0 | pass |
| in-museum-hall | world | 16 | 47754 | 142.9 | 7.1 | 0.506 | 7 | 0 | 0 | pass |
| door-museum | world | 414 | 1019191 | 71.9 | 20.9 | 2.568 | 28 | 61 | 0 | pass |
| in-aquarium-noon | world | 35 | 123424 | 144.9 | 7 | 0.46 | 7 | 0 | 0 | pass |
| in-aquarium-3am | world | 35 | 123424 | 144.9 | 7.1 | 0.529 | 7 | 0 | 0 | pass |
| in-aquarium-hall | world | 34 | 88464 | 144.9 | 7 | 0.474 | 7 | 0 | 0 | pass |
| door-aquarium-street | world | 319 | 790503 | 72.5 | 14 | 1.982 | 28 | 61 | 0 | pass |
| in-aquarium-west | world | 34 | 91416 | 144.9 | 7 | 0.457 | 7 | 0 | 0 | pass |
| in-aquarium-east | world | 33 | 108560 | 144.9 | 7 | 0.426 | 7 | 0 | 0 | pass |
| in-aquarium-sea | world | 33 | 87562 | 144.9 | 7 | 0.479 | 7 | 0 | 0 | pass |
| door-aquarium-front | world | 272 | 746534 | 72.5 | 14 | 0.966 | 7 | 44 | 0 | pass |
| in-aquarium-fish-move | world | 35 | 123424 | 144.9 | 7.2 | 0.593 | 7 | 0 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 183 | seconds: 19.9; distanceM: 257.2; topKmh: 63.3; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.3; zeroTo100s: null |
| handling-auto | brake | 56 | seconds: 3.4; distanceM: 17.8; topKmh: 54.9; moved: true; modes: driving; fromKmh: 54.9; stopDistanceM: 17.1; stopSeconds: 2.25 |
| handling-auto | turn25 | 46 | seconds: 4.9; distanceM: 34.1; topKmh: 25; moved: true; modes: driving; yawRateDegS: 55.4; meanKmh: 24.9; radiusM: 7.2; maxRollDeg: 5.1 |
| handling-auto | slalom | 113 | seconds: 7; distanceM: 77.4; topKmh: 40.1; moved: true; modes: driving; maxRollDeg: 14.6; headingSwingDeg: 47.2; endKmh: 39.8 |
| handling-auto | full-lock | 73 | seconds: 4.5; distanceM: 65.7; topKmh: 58; moved: true; modes: driving; yawRateDegS: 25.4; meanKmh: 50.5; radiusM: 31.6; maxRollDeg: 14.5 |
| handling-auto | handbrake | 25 | seconds: 1.5; distanceM: 17.4; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 99.2; meanKmh: 18.8; radiusM: 3; maxRollDeg: 4.7 |
| handling-auto | liftoff-power | 20 | seconds: 1.2; distanceM: 20.2; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 25.7; meanKmh: 60.1; radiusM: 37.2; maxRollDeg: 17.3 |
| handling-auto | liftoff | 25 | seconds: 1.5; distanceM: 21; topKmh: 58.7; moved: true; modes: driving; yawRateDegS: 36.3; meanKmh: 45.3; radiusM: 19.9; maxRollDeg: 13.6 |
| handling-taxi | accel | 110 | seconds: 11.9; distanceM: 178.9; topKmh: 87.2; moved: true; modes: driving; zeroTo40s: 3.6; zeroTo60s: 5.99; zeroTo100s: null |
| handling-taxi | brake | 56 | seconds: 3.5; distanceM: 21; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 20.2; stopSeconds: 2.39 |
| handling-taxi | turn40 | 46 | seconds: 4.9; distanceM: 54.3; topKmh: 40; moved: true; modes: driving; yawRateDegS: 31.7; meanKmh: 39.6; radiusM: 19.9; maxRollDeg: 6.4 |
| handling-taxi | slalom | 112 | seconds: 7; distanceM: 88.1; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 9.7; headingSwingDeg: 50.9; endKmh: 44.9 |
| handling-taxi | handbrake | 24 | seconds: 1.4; distanceM: 18.5; topKmh: 60; moved: true; modes: driving; yawRateDegS: 137.7; meanKmh: 19.8; radiusM: 2.3; maxRollDeg: 7.3 |
| handling-taxi | liftoff-power | 20 | seconds: 1.2; distanceM: 21.3; topKmh: 65.7; moved: true; modes: driving; yawRateDegS: 29; meanKmh: 65.2; radiusM: 35.8; maxRollDeg: 8.1 |
| handling-taxi | liftoff | 25 | seconds: 1.5; distanceM: 23.4; topKmh: 64.8; moved: true; modes: driving; yawRateDegS: 33; meanKmh: 51.1; radiusM: 24.7; maxRollDeg: 7.2 |
| handling-bus | accel | 330 | seconds: 36; distanceM: 526.7; topKmh: 70.8; moved: true; modes: driving; zeroTo40s: 8.42; zeroTo60s: 16.97; zeroTo100s: null |
| handling-bus | brake | 56 | seconds: 3.5; distanceM: 26.4; topKmh: 55; moved: true; modes: driving; fromKmh: 55; stopDistanceM: 26.4; stopSeconds: 3.45 |
| handling-bus | turn40 | 46 | seconds: 4.9; distanceM: 53.6; topKmh: 40; moved: true; modes: driving; yawRateDegS: 16.3; meanKmh: 39; radiusM: 38.2; maxRollDeg: 4.2 |
| handling-bus | slalom | 112 | seconds: 7; distanceM: 86.6; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.7; headingSwingDeg: 27.9; endKmh: 45 |
| handling-bus | handbrake | 25 | seconds: 1.5; distanceM: 21.5; topKmh: 60; moved: true; modes: driving; yawRateDegS: 25.8; meanKmh: 46.7; radiusM: 28.8; maxRollDeg: 8.8 |
| handling-bus | liftoff-power | 20 | seconds: 1.2; distanceM: 20.8; topKmh: 65; moved: true; modes: driving; yawRateDegS: 17.2; meanKmh: 62.4; radiusM: 57.7; maxRollDeg: 7.1 |
| handling-bus | liftoff | 25 | seconds: 1.5; distanceM: 22.1; topKmh: 61.3; moved: true; modes: driving; yawRateDegS: 17; meanKmh: 49.6; radiusM: 46.6; maxRollDeg: 5.7 |
| handling-scooter | accel | 110 | seconds: 12; distanceM: 173; topKmh: 76.5; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 6.11; zeroTo100s: null |
| handling-scooter | brake | 57 | seconds: 3.5; distanceM: 18; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 16.8; stopSeconds: 2.05 |
| handling-scooter | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35.7; meanKmh: 40; radiusM: 17.8; maxRollDeg: 35.9 |
| handling-scooter | slalom | 113 | seconds: 7; distanceM: 87.6; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 39.3; headingSwingDeg: 45.3; endKmh: 45 |
| handling-scooter | handbrake | 24 | seconds: 1.4; distanceM: 16.3; topKmh: 60; moved: true; modes: driving; yawRateDegS: 67.8; meanKmh: 6.5; radiusM: 1.5; maxRollDeg: 30.2 |
| handling-scooter | liftoff-power | 20 | seconds: 1.2; distanceM: 21.8; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 21.2; meanKmh: 65.2; radiusM: 48.8; maxRollDeg: 39.9 |
| handling-scooter | liftoff | 25 | seconds: 1.5; distanceM: 23.7; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 30.5; meanKmh: 51.8; radiusM: 27.1; maxRollDeg: 42.3 |
| handling-bike | accel | 110 | seconds: 11.9; distanceM: 288.5; topKmh: 129.3; moved: true; modes: driving; zeroTo40s: 1.85; zeroTo60s: 2.89; zeroTo100s: 6.1 |
| handling-bike | brake | 56 | seconds: 3.4; distanceM: 15.6; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 13.5; stopSeconds: 1.63 |
| handling-bike | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 39.2; meanKmh: 40; radiusM: 16.3; maxRollDeg: 38.6 |
| handling-bike | slalom | 113 | seconds: 7; distanceM: 87.4; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 42.6; headingSwingDeg: 49; endKmh: 45.1 |
| handling-bike | handbrake | 24 | seconds: 1.4; distanceM: 16.1; topKmh: 60; moved: true; modes: driving; yawRateDegS: 81.2; meanKmh: 8.4; radiusM: 1.7; maxRollDeg: 33.4 |
| handling-bike | liftoff-power | 20 | seconds: 1.2; distanceM: 22.4; topKmh: 73.3; moved: true; modes: driving; yawRateDegS: 19.1; meanKmh: 70.7; radiusM: 59; maxRollDeg: 41 |
| handling-bike | liftoff | 25 | seconds: 1.5; distanceM: 27.5; topKmh: 74; moved: true; modes: driving; yawRateDegS: 29.9; meanKmh: 61.3; radiusM: 32.7; maxRollDeg: 46.3 |
| handling-hatch | accel | 110 | seconds: 11.9; distanceM: 209.7; topKmh: 106.7; moved: true; modes: driving; zeroTo40s: 3.28; zeroTo60s: 5.02; zeroTo100s: 10.48 |
| handling-hatch | brake | 57 | seconds: 3.5; distanceM: 18.2; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 15.3; stopSeconds: 1.8 |
| handling-hatch | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40; moved: true; modes: driving; yawRateDegS: 37.5; meanKmh: 39.9; radiusM: 16.9; maxRollDeg: 4.7 |
| handling-hatch | slalom | 112 | seconds: 6.9; distanceM: 86.7; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 5.5; headingSwingDeg: 44.4; endKmh: 44.9 |
| handling-hatch | handbrake | 24 | seconds: 1.4; distanceM: 16; topKmh: 60; moved: true; modes: driving; yawRateDegS: 111; meanKmh: 18.6; radiusM: 2.7; maxRollDeg: 3.7 |
| handling-hatch | liftoff-power | 20 | seconds: 1.2; distanceM: 22.2; topKmh: 69.8; moved: true; modes: driving; yawRateDegS: 21.1; meanKmh: 68.9; radiusM: 52; maxRollDeg: 4.8 |
| handling-hatch | liftoff | 25 | seconds: 1.5; distanceM: 25.8; topKmh: 70; moved: true; modes: driving; yawRateDegS: 40.6; meanKmh: 53.9; radiusM: 21.2; maxRollDeg: 4.8 |
| handling-sedan | accel | 110 | seconds: 11.9; distanceM: 227; topKmh: 122.1; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 4.87; zeroTo100s: 8.74 |
| handling-sedan | brake | 57 | seconds: 3.5; distanceM: 18.3; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 14.5; stopSeconds: 1.69 |
| handling-sedan | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 33.8; meanKmh: 40; radiusM: 18.8; maxRollDeg: 3.8 |
| handling-sedan | slalom | 113 | seconds: 7; distanceM: 87.3; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 4.8; headingSwingDeg: 42.5; endKmh: 44.9 |
| handling-sedan | handbrake | 25 | seconds: 1.5; distanceM: 16.1; topKmh: 60; moved: true; modes: driving; yawRateDegS: 106.3; meanKmh: 17.2; radiusM: 2.6; maxRollDeg: 3.2 |
| handling-sedan | liftoff-power | 20 | seconds: 1.2; distanceM: 22; topKmh: 68.7; moved: true; modes: driving; yawRateDegS: 22.9; meanKmh: 68; radiusM: 47.2; maxRollDeg: 4.6 |
| handling-sedan | liftoff | 25 | seconds: 1.5; distanceM: 25.4; topKmh: 68.9; moved: true; modes: driving; yawRateDegS: 23.9; meanKmh: 56.3; radiusM: 37.5; maxRollDeg: 4.6 |
| handling-suv | accel | 110 | seconds: 11.9; distanceM: 226; topKmh: 111; moved: true; modes: driving; zeroTo40s: 2.83; zeroTo60s: 4.41; zeroTo100s: 9.62 |
| handling-suv | brake | 56 | seconds: 3.4; distanceM: 19.7; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 18; stopSeconds: 2.14 |
| handling-suv | turn40 | 46 | seconds: 4.9; distanceM: 54.8; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 28.2; meanKmh: 40; radiusM: 22.6; maxRollDeg: 4.9 |
| handling-suv | slalom | 113 | seconds: 7; distanceM: 87.6; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 7.3; headingSwingDeg: 39.8; endKmh: 45.1 |
| handling-suv | handbrake | 24 | seconds: 1.4; distanceM: 17.3; topKmh: 60; moved: true; modes: driving; yawRateDegS: 103.3; meanKmh: 11.5; radiusM: 1.8; maxRollDeg: 5.8 |
| handling-suv | liftoff-power | 20 | seconds: 1.2; distanceM: 21.8; topKmh: 70.4; moved: true; modes: driving; yawRateDegS: 18.2; meanKmh: 69; radiusM: 60.3; maxRollDeg: 6.6 |
| handling-suv | liftoff | 25 | seconds: 1.5; distanceM: 26.2; topKmh: 70.8; moved: true; modes: driving; yawRateDegS: 23.2; meanKmh: 57.8; radiusM: 39.6; maxRollDeg: 6.7 |
| handling-sports | accel | 110 | seconds: 11.9; distanceM: 400.4; topKmh: 196.5; moved: true; modes: driving; zeroTo40s: 1.68; zeroTo60s: 2.47; zeroTo100s: 4.23 |
| handling-sports | brake | 56 | seconds: 3.4; distanceM: 18.6; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 11.7; stopSeconds: 1.38 |
| handling-sports | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 44; meanKmh: 39.9; radiusM: 14.4; maxRollDeg: 2.1 |
| handling-sports | slalom | 112 | seconds: 6.9; distanceM: 90; topKmh: 45.5; moved: true; modes: driving; maxRollDeg: 2.8; headingSwingDeg: 68.9; endKmh: 44.9 |
| handling-sports | handbrake | 25 | seconds: 1.5; distanceM: 15.7; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 113.2; meanKmh: 21.6; radiusM: 3; maxRollDeg: 1.8 |
| handling-sports | liftoff-power | 20 | seconds: 1.2; distanceM: 23.7; topKmh: 77.9; moved: true; modes: driving; yawRateDegS: 44.4; meanKmh: 76.4; radiusM: 27.4; maxRollDeg: 2.1 |
| handling-sports | liftoff | 25 | seconds: 1.5; distanceM: 28.3; topKmh: 77.9; moved: true; modes: driving; yawRateDegS: 15.9; meanKmh: 53; radiusM: 53.1; maxRollDeg: 2.4 |
| handling-police | accel | 110 | seconds: 11.9; distanceM: 269; topKmh: 131; moved: true; modes: driving; zeroTo40s: 2.35; zeroTo60s: 3.49; zeroTo100s: 7.02 |
| handling-police | brake | 57 | seconds: 3.5; distanceM: 18.8; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 15.7; stopSeconds: 1.89 |
| handling-police | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 32.6; meanKmh: 40; radiusM: 19.5; maxRollDeg: 4.1 |
| handling-police | slalom | 113 | seconds: 7; distanceM: 87.4; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.6; headingSwingDeg: 42.7; endKmh: 45 |
| handling-police | handbrake | 25 | seconds: 1.5; distanceM: 17.8; topKmh: 60; moved: true; modes: driving; yawRateDegS: 122.6; meanKmh: 20.4; radiusM: 2.7; maxRollDeg: 3.5 |
| handling-police | liftoff-power | 20 | seconds: 1.2; distanceM: 23.2; topKmh: 76.6; moved: true; modes: driving; yawRateDegS: 17.2; meanKmh: 74.1; radiusM: 68.6; maxRollDeg: 4.7 |
| handling-police | liftoff | 25 | seconds: 1.5; distanceM: 28.5; topKmh: 77.1; moved: true; modes: driving; yawRateDegS: 25.7; meanKmh: 64.2; radiusM: 39.7; maxRollDeg: 5.5 |
| handling-van | accel | 183 | seconds: 19.9; distanceM: 382.2; topKmh: 103.1; moved: true; modes: driving; zeroTo40s: 3.97; zeroTo60s: 6.39; zeroTo100s: 17.99 |
| handling-van | brake | 57 | seconds: 3.5; distanceM: 21.4; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 20.8; stopSeconds: 2.48 |
| handling-van | turn40 | 46 | seconds: 4.9; distanceM: 54.8; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 26.8; meanKmh: 40; radiusM: 23.8; maxRollDeg: 5.4 |
| handling-van | slalom | 112 | seconds: 6.9; distanceM: 87.1; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.9; headingSwingDeg: 41.3; endKmh: 44.8 |
| handling-van | handbrake | 24 | seconds: 1.5; distanceM: 18.3; topKmh: 60; moved: true; modes: driving; yawRateDegS: 103; meanKmh: 11.3; radiusM: 1.8; maxRollDeg: 7.5 |
| handling-van | liftoff-power | 20 | seconds: 1.2; distanceM: 21.4; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 21; meanKmh: 65; radiusM: 49.2; maxRollDeg: 7.3 |
| handling-van | liftoff | 25 | seconds: 1.5; distanceM: 23.6; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 30.5; meanKmh: 52; radiusM: 27.1; maxRollDeg: 7.4 |
| handling-sedan2 | accel | 110 | seconds: 11.9; distanceM: 320.4; topKmh: 157.5; moved: true; modes: driving; zeroTo40s: 1.99; zeroTo60s: 3.06; zeroTo100s: 5.39 |
| handling-sedan2 | brake | 57 | seconds: 3.5; distanceM: 18.4; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 13.9; stopSeconds: 1.68 |
| handling-sedan2 | turn40 | 46 | seconds: 4.9; distanceM: 54.2; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 34; meanKmh: 40; radiusM: 18.7; maxRollDeg: 3.7 |
| handling-sedan2 | slalom | 112 | seconds: 6.9; distanceM: 87.4; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.2; headingSwingDeg: 50.1; endKmh: 44.8 |
| handling-sedan2 | handbrake | 24 | seconds: 1.4; distanceM: 17.4; topKmh: 60; moved: true; modes: driving; yawRateDegS: 129.1; meanKmh: 19.1; radiusM: 2.4; maxRollDeg: 3.6 |
| handling-sedan2 | liftoff-power | 20 | seconds: 1.2; distanceM: 24.4; topKmh: 79.1; moved: true; modes: driving; yawRateDegS: 34.4; meanKmh: 76.9; radiusM: 35.6; maxRollDeg: 3.4 |
| handling-sedan2 | liftoff | 25 | seconds: 1.5; distanceM: 29.9; topKmh: 79.4; moved: true; modes: driving; yawRateDegS: 18; meanKmh: 61.1; radiusM: 54.2; maxRollDeg: 4.2 |
| handling-sedan3 | accel | 110 | seconds: 11.9; distanceM: 190.6; topKmh: 100.7; moved: true; modes: driving; zeroTo40s: 3.79; zeroTo60s: 5.82; zeroTo100s: 11.77 |
| handling-sedan3 | brake | 57 | seconds: 3.5; distanceM: 18.9; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 16.7; stopSeconds: 1.98 |
| handling-sedan3 | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 33.7; meanKmh: 39.8; radiusM: 18.8; maxRollDeg: 5 |
| handling-sedan3 | slalom | 113 | seconds: 7; distanceM: 87.6; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 6.1; headingSwingDeg: 42.7; endKmh: 45 |
| handling-sedan3 | handbrake | 25 | seconds: 1.5; distanceM: 17.6; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 132.6; meanKmh: 23; radiusM: 2.8; maxRollDeg: 3.3 |
| handling-sedan3 | liftoff-power | 20 | seconds: 1.2; distanceM: 22; topKmh: 68.1; moved: true; modes: driving; yawRateDegS: 21.1; meanKmh: 67.7; radiusM: 51.1; maxRollDeg: 5.5 |
| handling-sedan3 | liftoff | 25 | seconds: 1.5; distanceM: 24.9; topKmh: 68.3; moved: true; modes: driving; yawRateDegS: 21.8; meanKmh: 55.4; radiusM: 40.4; maxRollDeg: 5.7 |
| handling-sports2 | accel | 110 | seconds: 11.9; distanceM: 333.3; topKmh: 173.6; moved: true; modes: driving; zeroTo40s: 2.14; zeroTo60s: 3.16; zeroTo100s: 5.38 |
| handling-sports2 | brake | 56 | seconds: 3.4; distanceM: 17.5; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 12.7; stopSeconds: 1.5 |
| handling-sports2 | turn40 | 46 | seconds: 4.9; distanceM: 54.7; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 36; meanKmh: 40; radiusM: 17.7; maxRollDeg: 2.3 |
| handling-sports2 | slalom | 113 | seconds: 7; distanceM: 88.9; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 3; headingSwingDeg: 60.1; endKmh: 45 |
| handling-sports2 | handbrake | 24 | seconds: 1.4; distanceM: 16.8; topKmh: 60; moved: true; modes: driving; yawRateDegS: 123.5; meanKmh: 23.2; radiusM: 3; maxRollDeg: 2.2 |
| handling-sports2 | liftoff-power | 20 | seconds: 1.2; distanceM: 24.1; topKmh: 81; moved: true; modes: driving; yawRateDegS: 24.9; meanKmh: 77.3; radiusM: 49.4; maxRollDeg: 2.5 |
| handling-sports2 | liftoff | 25 | seconds: 1.5; distanceM: 31.2; topKmh: 82; moved: true; modes: driving; yawRateDegS: 28.2; meanKmh: 70.6; radiusM: 39.8; maxRollDeg: 3 |
| handling-sports3 | accel | 110 | seconds: 11.9; distanceM: 342; topKmh: 164.3; moved: true; modes: driving; zeroTo40s: 1.82; zeroTo60s: 2.74; zeroTo100s: 4.86 |
| handling-sports3 | brake | 57 | seconds: 3.5; distanceM: 18.6; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 13.4; stopSeconds: 1.6 |
| handling-sports3 | turn40 | 46 | seconds: 4.9; distanceM: 57.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35; meanKmh: 39.9; radiusM: 18.2; maxRollDeg: 2.8 |
| handling-sports3 | slalom | 112 | seconds: 6.9; distanceM: 86.7; topKmh: 45.5; moved: true; modes: driving; maxRollDeg: 4.1; headingSwingDeg: 53.3; endKmh: 44.8 |
| handling-sports3 | handbrake | 24 | seconds: 1.4; distanceM: 16.7; topKmh: 60; moved: true; modes: driving; yawRateDegS: 128.9; meanKmh: 26.2; radiusM: 3.2; maxRollDeg: 2.7 |
| handling-sports3 | liftoff-power | 20 | seconds: 1.2; distanceM: 23.1; topKmh: 76.4; moved: true; modes: driving; yawRateDegS: 27.6; meanKmh: 74; radiusM: 42.6; maxRollDeg: 3.4 |
| handling-sports3 | liftoff | 25 | seconds: 1.5; distanceM: 27.9; topKmh: 77.1; moved: true; modes: driving; yawRateDegS: 42.9; meanKmh: 54.6; radiusM: 20.2; maxRollDeg: 3.4 |
| on-foot | run | 41 | seconds: 2.5; distanceM: 6.3; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.52 |
| on-foot | sprint | 49 | seconds: 3; distanceM: 19; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 6.33 |
| people-curves | walk | 34 | seconds: 2.5; distanceM: 3.2; topKmh: 5; moved: true; modes: foot; meanSpeedMs: 1.28 |
| people-curves | walk-stop | 12 | seconds: 0.8; distanceM: 0.2; topKmh: 5; moved: false; modes: foot; meanSpeedMs: 0.25 |
| people-curves | jog | 41 | seconds: 3; distanceM: 7.8; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.6 |
| people-curves | jog-stop | 17 | seconds: 1.2; distanceM: 0.6; topKmh: 10.5; moved: false; modes: foot; meanSpeedMs: 0.5 |
| people-curves | sprint | 48 | seconds: 3.5; distanceM: 19.6; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 5.6 |
| people-curves | sprint-stop | 20 | seconds: 1.4; distanceM: 2.2; topKmh: 24.3; moved: true; modes: foot; meanSpeedMs: 1.57 |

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

*bat-hold* · 234 draw calls · 681266 triangles · clock 12.00 · clear

![bat-back](arms-melee/bat-back.png)

*bat-back* · 161 draw calls · 601859 triangles · clock 12.00 · clear

![bat-use](arms-melee/bat-use.png)

*bat-use* · 179 draw calls · 675459 triangles · clock 12.00 · clear

![lathi-hold](arms-melee/lathi-hold.png)

*lathi-hold* · 161 draw calls · 623345 triangles · clock 12.00 · clear

![lathi-back](arms-melee/lathi-back.png)

*lathi-back* · 161 draw calls · 623335 triangles · clock 12.00 · clear

![lathi-use](arms-melee/lathi-use.png)

*lathi-use* · 178 draw calls · 681699 triangles · clock 12.00 · clear

![knife-hold](arms-melee/knife-hold.png)

*knife-hold* · 161 draw calls · 630707 triangles · clock 12.00 · clear

![knife-back](arms-melee/knife-back.png)

*knife-back* · 161 draw calls · 630739 triangles · clock 12.00 · clear

![knife-use](arms-melee/knife-use.png)

*knife-use* · 178 draw calls · 682619 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: bat equipped, used by key, and it hurt
- ok: lathi equipped, used by key, and it hurt
- ok: knife equipped, used by key, and it hurt

### arms-guns-a

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![pistol-hold](arms-guns-a/pistol-hold.png)

*pistol-hold* · 233 draw calls · 676496 triangles · clock 12.00 · clear

![pistol-use](arms-guns-a/pistol-use.png)

*pistol-use* · 178 draw calls · 670751 triangles · clock 12.00 · clear

![katta-hold](arms-guns-a/katta-hold.png)

*katta-hold* · 160 draw calls · 618239 triangles · clock 12.00 · clear

![katta-use](arms-guns-a/katta-use.png)

*katta-use* · 178 draw calls · 670437 triangles · clock 12.00 · clear

![revolver-hold](arms-guns-a/revolver-hold.png)

*revolver-hold* · 160 draw calls · 618419 triangles · clock 12.00 · clear

![revolver-use](arms-guns-a/revolver-use.png)

*revolver-use* · 178 draw calls · 677085 triangles · clock 12.00 · clear

![shotgun-hold](arms-guns-a/shotgun-hold.png)

*shotgun-hold* · 161 draw calls · 626129 triangles · clock 12.00 · clear

![shotgun-use](arms-guns-a/shotgun-use.png)

*shotgun-use* · 178 draw calls · 678591 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: pistol equipped, used by key, and it hurt
- ok: katta equipped, used by key, and it hurt
- ok: revolver equipped, used by key, and it hurt
- ok: shotgun equipped, used by key, and it hurt

### arms-guns-b

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![smg-hold](arms-guns-b/smg-hold.png)

*smg-hold* · 233 draw calls · 676556 triangles · clock 12.00 · clear

![smg-use](arms-guns-b/smg-use.png)

*smg-use* · 178 draw calls · 670811 triangles · clock 12.00 · clear

![rifle-hold](arms-guns-b/rifle-hold.png)

*rifle-hold* · 160 draw calls · 618615 triangles · clock 12.00 · clear

![rifle-use](arms-guns-b/rifle-use.png)

*rifle-use* · 178 draw calls · 670813 triangles · clock 12.00 · clear

![sniper-hold](arms-guns-b/sniper-hold.png)

*sniper-hold* · 160 draw calls · 618779 triangles · clock 12.00 · clear

![sniper-use](arms-guns-b/sniper-use.png)

*sniper-use* · 178 draw calls · 677445 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: smg equipped, used by key, and it hurt
- ok: rifle equipped, used by key, and it hurt
- ok: sniper equipped, used by key, and it hurt

### arms-petrol

Thrown with the key; burns for a while, hurts and scares.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![petrol-wind](arms-petrol/petrol-wind.png)

*petrol-wind* · 178 draw calls · 651729 triangles · clock 12.00 · clear

![petrol-throw](arms-petrol/petrol-throw.png)

*petrol-throw* · 161 draw calls · 599905 triangles · clock 12.00 · clear

![petrol-fire](arms-petrol/petrol-fire.png)

*petrol-fire* · 208 draw calls · 733195 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 86.56, wanted 2, on Dadabhai Naoroji Road.

- ok: a burning patch hurts one and scares another
- ok: it burns out

### arms-scope

Aiming the .303 looks down its scope.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![scope](arms-scope/scope.png)

*scope* · 158 draw calls · 593826 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: the lens narrows
- ok: and opens again

### arms-hidden

Every hidden thing can be stood on; one is taken with E and stays found after a save and load.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![hidden-bat](arms-hidden/hidden-bat.png)

*hidden-bat* · 180 draw calls · 506523 triangles · clock 12.00 · clear

Player at end: mode foot, (-222.05, -244.17), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: about a dozen places, all reachable ground
- ok: it is offered, not forced on you
- ok: taken with a key; still found and still owned after loading

### arms-drops

A man with a katta dies: gun and money lie there and both are collected on foot.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![death-mid](arms-drops/death-mid.png)

*death-mid* · 243 draw calls · 670225 triangles · clock 12.00 · clear

![drops](arms-drops/drops.png)

*drops* · 255 draw calls · 759202 triangles · clock 12.00 · clear

Player at end: mode foot, (115.31, -264.85), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: the gun and a fold of notes are on the ground, nothing arrived by itself
- ok: walked over the notes, took the gun with E

### arms-wounds

Head, leg and arm.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![leg-hit](arms-wounds/leg-hit.png)

*leg-hit* · 273 draw calls · 756196 triangles · clock 12.00 · clear

![limping](arms-wounds/limping.png)

*limping* · 211 draw calls · 688559 triangles · clock 12.00 · clear

![head-shot](arms-wounds/head-shot.png)

*head-shot* · 188 draw calls · 670883 triangles · clock 12.00 · clear

![thrown-back](arms-wounds/thrown-back.png)

*thrown-back* · 174 draw calls · 667049 triangles · clock 12.00 · clear

![dying](arms-wounds/dying.png)

*dying* · 267 draw calls · 806586 triangles · clock 12.00 · clear

![still](arms-wounds/still.png)

*still* · 217 draw calls · 836895 triangles · clock 12.00 · clear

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

*witness* · 278 draw calls · 751072 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the call goes through and there is heat

### arms-food

Vada pav: paid for, eaten over two seconds, healed after; no cash no food.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![eating](arms-food/eating.png)

*eating* · 82 draw calls · 211453 triangles · clock 12.00 · clear

Player at end: mode foot, (-491.75, -230.1), 0 km/h, health 40, wanted 0, on Marine Drive.

- ok: standing there does nothing; the key pays and starts the meal
- ok: about two seconds, then +25 over the next few
- ok: broken off early gives less; without the money nothing

### arms-den

Men in a back lane mind their own business until touched; the collector carries the takings.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=1&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![den](arms-den/den.png)

*den* · 276 draw calls · 779011 triangles · clock 12.00 · clear

Player at end: mode foot, (360.47, -226.63), 0 km/h, health 89.2672147327768, wanted 1, on R. Kamani Marg.

- ok: armed, quiet, and one with the money
- ok: touch one and they all come

### arms-police

Officers never fire from a seat; the car stops, they get out, and then they do.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.4&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![police-out](arms-police/police-out.png)

*police-out* · 202 draw calls · 708494 triangles · clock 12.00 · clear

Player at end: mode driving, (-188.26, -68.46), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: shots only from officers on their feet
- ok: the gun itself refuses a seated officer

### retry-checkpoints

Every checkpoint of every story mission can be picked up again: right stage, a vehicle under the player, still running two seconds later.

URL: `/?manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode driving, (-135.03, -520.16), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: all 27 checkpoints restart at their stage, at the wheel, and keep running

### retry-from-blown

Blown in the third delivery: E starts again from there, with full health, not from the brief.

URL: `/?manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode driving, (118.89, -276.49), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: the prompt says so, the stage is the same, health is back

### retry-race

A race left behind can be tried again with E for another entry fee.

URL: `/?manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode driving, (-515.65, 247.47), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E puts the player back on the line, fee paid once

### witness-pardon

A passer-by who phones about an accident on a driving job does not bring the police; the same call after a deliberate shooting does.

URL: `/?manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode driving, (-135.03, -520.16), 0 km/h, health 100, wanted 1, on Mahatma Gandhi Road.

- ok: pardoned on the job, heard off it

### new-markers

Metro doors and stations are on the map, hidden finds are not until a rumour, dropped cash and weapons glint and prompt.

URL: `/?manual=1&traffic=0&peds=0&time=13&pos=flora&weather=clear&mute=1&nosave=1`

![glint](new-markers/glint.png)

*glint* · 192 draw calls · 693991 triangles · clock 13.05 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: metro on the map, one rumoured find, a prompt over the weapon

### beam-day

The objective's light column by day from 250 m.

URL: `/?manual=1&traffic=0&peds=0&time=13&pos=marine-drive&weather=clear&mute=1&nosave=1`

![beam](beam-day/beam.png)

*beam* · 234 draw calls · 334886 triangles · clock 13.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### sand-sedan

sedan: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sedan&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-sedan/on-sand.png)

*on-sand* · 106 draw calls · 264303 triangles · clock 16.57 · clear

Player at end: mode driving, (-630.01, -871.78), -20.2 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-scooter

scooter: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=scooter&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-scooter/on-sand.png)

*on-sand* · 89 draw calls · 222087 triangles · clock 16.57 · clear

Player at end: mode driving, (-630.14, -871.72), -5.4 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-bus

bus: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=bus&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-bus/on-sand.png)

*on-sand* · 90 draw calls · 265647 triangles · clock 16.60 · clear

Player at end: mode driving, (-629.92, -871.64), -10.1 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-super1

super1: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super1&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-super1/on-sand.png)

*on-sand* · 107 draw calls · 262881 triangles · clock 16.54 · clear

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

Player at end: mode driving, (-116.83, 97.07), 45.4 km/h, health 100, wanted 0, on Karmaveer Bhaurao Patil Marg.

- ok: on its side
- ok: refused at three stars
- ok: upright on a lane, facing along it
- ok: refused on the move

### drive-sports4

sports4: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sports4&pos=marine-drive&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-sports4/driving.png)

*driving* · 412 draw calls · 663650 triangles · clock 16.67 · clear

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

*driving* · 339 draw calls · 580909 triangles · clock 16.67 · clear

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

*driving* · 406 draw calls · 659414 triangles · clock 16.69 · clear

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

*driving* · 409 draw calls · 660372 triangles · clock 16.64 · clear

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

*driving* · 347 draw calls · 596566 triangles · clock 21.16 · clear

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

*driving* · 408 draw calls · 657984 triangles · clock 16.64 · clear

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

*street* · 287 draw calls · 777181 triangles · clock 22.00 · clear

Player at end: mode foot, (-480.03, -210.01), 0 km/h, health 100, wanted 0, on Marine Drive.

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

*front* · 216 draw calls · 550334 triangles · clock 16.51 · clear

![rear](new-sports/rear.png)

*rear* · 396 draw calls · 713779 triangles · clock 16.51 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### new-supers

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![front](new-supers/front.png)

*front* · 216 draw calls · 549042 triangles · clock 16.51 · clear

![rear](new-supers/rear.png)

*rear* · 396 draw calls · 712549 triangles · clock 16.51 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### new-supers-night

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=21&weather=clear&manual=1&mute=1&nosave=1`

![front](new-supers-night/front.png)

*front* · 215 draw calls · 536742 triangles · clock 21.01 · clear

![rear](new-supers-night/rear.png)

*rear* · 391 draw calls · 712961 triangles · clock 21.01 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-day

The eleven round 1 types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 251 draw calls · 659692 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 366 draw calls · 718624 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-new

Round 2 bodies: two saloons, a grand tourer and a roadster, by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=10.5&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-new/front.png)

*front* · 213 draw calls · 558357 triangles · clock 10.50 · clear

![rear](garage-new/rear.png)

*rear* · 386 draw calls · 721679 triangles · clock 10.50 · clear

![side](garage-new/side.png)

*side* · 157 draw calls · 494079 triangles · clock 10.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: repair() and respray() restore the car
- ok: every type has a traffic weight

### closeups-cars

Each saloon, hatch, SUV and the police jeep from front, side and rear by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-cars/taxi-front.png)

*taxi-front* · 129 draw calls · 297042 triangles · clock 15.50 · clear

![taxi-side](closeups-cars/taxi-side.png)

*taxi-side* · 101 draw calls · 239869 triangles · clock 15.50 · clear

![taxi-rear](closeups-cars/taxi-rear.png)

*taxi-rear* · 291 draw calls · 537477 triangles · clock 15.50 · clear

![hatch-front](closeups-cars/hatch-front.png)

*hatch-front* · 147 draw calls · 280396 triangles · clock 15.50 · clear

![hatch-side](closeups-cars/hatch-side.png)

*hatch-side* · 89 draw calls · 218725 triangles · clock 15.50 · clear

![hatch-rear](closeups-cars/hatch-rear.png)

*hatch-rear* · 346 draw calls · 611163 triangles · clock 15.50 · clear

![sedan-front](closeups-cars/sedan-front.png)

*sedan-front* · 130 draw calls · 257910 triangles · clock 15.50 · clear

![sedan-side](closeups-cars/sedan-side.png)

*sedan-side* · 101 draw calls · 232355 triangles · clock 15.50 · clear

![sedan-rear](closeups-cars/sedan-rear.png)

*sedan-rear* · 291 draw calls · 549467 triangles · clock 15.50 · clear

![sedan2-front](closeups-cars/sedan2-front.png)

*sedan2-front* · 149 draw calls · 298655 triangles · clock 15.50 · clear

![sedan2-side](closeups-cars/sedan2-side.png)

*sedan2-side* · 91 draw calls · 220097 triangles · clock 15.50 · clear

![sedan2-rear](closeups-cars/sedan2-rear.png)

*sedan2-rear* · 346 draw calls · 613124 triangles · clock 15.50 · clear

![sedan3-front](closeups-cars/sedan3-front.png)

*sedan3-front* · 130 draw calls · 268817 triangles · clock 15.50 · clear

![sedan3-side](closeups-cars/sedan3-side.png)

*sedan3-side* · 100 draw calls · 230945 triangles · clock 15.50 · clear

![sedan3-rear](closeups-cars/sedan3-rear.png)

*sedan3-rear* · 291 draw calls · 557378 triangles · clock 15.50 · clear

![suv-front](closeups-cars/suv-front.png)

*suv-front* · 149 draw calls · 298073 triangles · clock 15.50 · clear

![suv-side](closeups-cars/suv-side.png)

*suv-side* · 91 draw calls · 221879 triangles · clock 15.50 · clear

![suv-rear](closeups-cars/suv-rear.png)

*suv-rear* · 346 draw calls · 623405 triangles · clock 15.50 · clear

![police-front](closeups-cars/police-front.png)

*police-front* · 129 draw calls · 276391 triangles · clock 15.50 · clear

![police-side](closeups-cars/police-side.png)

*police-side* · 102 draw calls · 233579 triangles · clock 15.50 · clear

![police-rear](closeups-cars/police-rear.png)

*police-rear* · 292 draw calls · 559511 triangles · clock 15.50 · clear

![van-front](closeups-cars/van-front.png)

*van-front* · 148 draw calls · 297539 triangles · clock 15.50 · clear

![van-side](closeups-cars/van-side.png)

*van-side* · 90 draw calls · 221253 triangles · clock 15.50 · clear

![van-rear](closeups-cars/van-rear.png)

*van-rear* · 345 draw calls · 616943 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-fast

Sports cars close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![sports-front](closeups-fast/sports-front.png)

*sports-front* · 129 draw calls · 288740 triangles · clock 15.50 · clear

![sports-side](closeups-fast/sports-side.png)

*sports-side* · 101 draw calls · 230147 triangles · clock 15.50 · clear

![sports-rear](closeups-fast/sports-rear.png)

*sports-rear* · 291 draw calls · 526043 triangles · clock 15.50 · clear

![sports2-front](closeups-fast/sports2-front.png)

*sports2-front* · 149 draw calls · 285662 triangles · clock 15.50 · clear

![sports2-side](closeups-fast/sports2-side.png)

*sports2-side* · 91 draw calls · 219855 triangles · clock 15.50 · clear

![sports2-rear](closeups-fast/sports2-rear.png)

*sports2-rear* · 346 draw calls · 607225 triangles · clock 15.50 · clear

![sports3-front](closeups-fast/sports3-front.png)

*sports3-front* · 126 draw calls · 248284 triangles · clock 15.50 · clear

![sports3-side](closeups-fast/sports3-side.png)

*sports3-side* · 100 draw calls · 229205 triangles · clock 15.50 · clear

![sports3-rear](closeups-fast/sports3-rear.png)

*sports3-rear* · 290 draw calls · 548141 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-odd

Auto, bus, scooter and motorbike close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![auto-front](closeups-odd/auto-front.png)

*auto-front* · 129 draw calls · 290729 triangles · clock 15.50 · clear

![auto-side](closeups-odd/auto-side.png)

*auto-side* · 101 draw calls · 232584 triangles · clock 15.50 · clear

![auto-rear](closeups-odd/auto-rear.png)

*auto-rear* · 291 draw calls · 533286 triangles · clock 15.50 · clear

![bus-front](closeups-odd/bus-front.png)

*bus-front* · 150 draw calls · 297940 triangles · clock 15.50 · clear

![bus-side](closeups-odd/bus-side.png)

*bus-side* · 101 draw calls · 239877 triangles · clock 15.50 · clear

![bus-rear](closeups-odd/bus-rear.png)

*bus-rear* · 349 draw calls · 605049 triangles · clock 15.50 · clear

![scooter-front](closeups-odd/scooter-front.png)

*scooter-front* · 129 draw calls · 253130 triangles · clock 15.50 · clear

![scooter-side](closeups-odd/scooter-side.png)

*scooter-side* · 101 draw calls · 223799 triangles · clock 15.50 · clear

![scooter-rear](closeups-odd/scooter-rear.png)

*scooter-rear* · 291 draw calls · 541737 triangles · clock 15.50 · clear

![bike-front](closeups-odd/bike-front.png)

*bike-front* · 148 draw calls · 283156 triangles · clock 15.50 · clear

![bike-side](closeups-odd/bike-side.png)

*bike-side* · 91 draw calls · 210424 triangles · clock 15.50 · clear

![bike-rear](closeups-odd/bike-rear.png)

*bike-rear* · 344 draw calls · 605141 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-night

Four types under street lamps with their lights on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-night/taxi-front.png)

*taxi-front* · 133 draw calls · 298948 triangles · clock 21.50 · clear

![taxi-side](closeups-night/taxi-side.png)

*taxi-side* · 109 draw calls · 242891 triangles · clock 21.50 · clear

![taxi-rear](closeups-night/taxi-rear.png)

*taxi-rear* · 296 draw calls · 542619 triangles · clock 21.50 · clear

![police-front](closeups-night/police-front.png)

*police-front* · 146 draw calls · 282676 triangles · clock 21.50 · clear

![police-side](closeups-night/police-side.png)

*police-side* · 96 draw calls · 224789 triangles · clock 21.50 · clear

![police-rear](closeups-night/police-rear.png)

*police-rear* · 357 draw calls · 615690 triangles · clock 21.50 · clear

![auto-front](closeups-night/auto-front.png)

*auto-front* · 130 draw calls · 243773 triangles · clock 21.50 · clear

![auto-side](closeups-night/auto-side.png)

*auto-side* · 108 draw calls · 226692 triangles · clock 21.50 · clear

![auto-rear](closeups-night/auto-rear.png)

*auto-rear* · 295 draw calls · 550854 triangles · clock 21.50 · clear

![sedan-front](closeups-night/sedan-front.png)

*sedan-front* · 146 draw calls · 292269 triangles · clock 21.50 · clear

![sedan-side](closeups-night/sedan-side.png)

*sedan-side* · 96 draw calls · 223085 triangles · clock 21.50 · clear

![sedan-rear](closeups-night/sedan-rear.png)

*sedan-rear* · 357 draw calls · 621779 triangles · clock 21.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### handling-auto

Handling test for the auto: 0-60, 60-0, turning circle, slalom, full lock at top speed (lifts a wheel, stays up), then a full-lock flick at 60 km/h that does put it over, and righting it.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 26 draw calls · 65731 triangles · clock 16.00 · clear

![lifted](handling-auto/lifted.png)

*lifted* · 27 draw calls · 66019 triangles · clock 16.00 · clear

![over](handling-auto/over.png)

*over* · 27 draw calls · 65927 triangles · clock 16.00 · clear

Player at end: mode driving, (5008.65, -9056.25), 11.7 km/h, health 100, wanted 0, on road.

- ok: slalom at 40 km/h: lifts a wheel, peak roll under 30 degrees
- ok: full lock at top speed lifts a wheel but does not roll it
- ok: thrown from lock to lock at top speed it goes over
- ok: the player rocks it back onto its wheels
- ok: drive systems healthy

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 26 draw calls · 72524 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.18, -9074.17), 50.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 27 draw calls · 78634 triangles · clock 16.00 · clear

Player at end: mode driving, (5010.23, -9079.41), 47.2 km/h, health 100, wanted 0, on road.

- ok: the bus gets to 70 km/h
- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 26 draw calls · 63500 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.64, -9074.83), 48.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 26 draw calls · 62591 triangles · clock 16.00 · clear

Player at end: mode driving, (5040.29, -9090.56), 69.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 25 draw calls · 70690 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.38, -9076.84), 55.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 26 draw calls · 73538 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.12, -9078.18), 56.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 27 draw calls · 75874 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.29, -9089.31), 64 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 27 draw calls · 71378 triangles · clock 16.00 · clear

Player at end: mode driving, (5059.2, -9062.35), 66.5 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 25 draw calls · 71594 triangles · clock 16.00 · clear

Player at end: mode driving, (5030.76, -9090.74), 68.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 26 draw calls · 72876 triangles · clock 16.00 · clear

Player at end: mode driving, (5023.88, -9078.99), 52.9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan2

Standard handling test for the sedan2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan2/slalom.png)

*slalom* · 26 draw calls · 72674 triangles · clock 16.00 · clear

Player at end: mode driving, (5043.19, -9087.23), 72.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan3

Standard handling test for the sedan3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan3/slalom.png)

*slalom* · 26 draw calls · 72018 triangles · clock 16.00 · clear

Player at end: mode driving, (5021.31, -9077.82), 53.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports2

Standard handling test for the sports2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports2/slalom.png)

*slalom* · 28 draw calls · 74252 triangles · clock 16.00 · clear

Player at end: mode driving, (5043.8, -9082.46), 70.4 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports3

Standard handling test for the sports3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports3/slalom.png)

*slalom* · 26 draw calls · 70816 triangles · clock 16.00 · clear

Player at end: mode driving, (5053.53, -9070.43), 67.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 248 draw calls · 352848 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 266 draw calls · 483914 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 247 draw calls · 451256 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 267 draw calls · 485530 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 232 draw calls · 453331 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 254 draw calls · 441635 triangles · clock 17.00 · clear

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

*reach* · 269 draw calls · 511086 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 252 draw calls · 479472 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 267 draw calls · 511196 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 250 draw calls · 475740 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 274 draw calls · 480782 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 250 draw calls · 447338 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.51, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 20 draw calls · 51772 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 20 draw calls · 51772 triangles · clock 17.00 · clear

Player at end: mode foot, (5000, -9043.84), 0 km/h, health 100, wanted 0, on road.

- ok: still on foot
- ok: the mouse turns the camera

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 28 draw calls · 72540 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 28 draw calls · 72824 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 27 draw calls · 70994 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 26 draw calls · 71808 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 26 draw calls · 71890 triangles · clock 17.00 · clear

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

*lamp-falling* · 139 draw calls · 289797 triangles · clock 17.00 · clear

![lamp-down](street-smash/lamp-down.png)

*lamp-down* · 114 draw calls · 230095 triangles · clock 17.00 · clear

![stall-falling](street-smash/stall-falling.png)

*stall-falling* · 319 draw calls · 660613 triangles · clock 17.00 · clear

![stall-down](street-smash/stall-down.png)

*stall-down* · 297 draw calls · 626466 triangles · clock 17.00 · clear

![cart-falling](street-smash/cart-falling.png)

*cart-falling* · 286 draw calls · 643076 triangles · clock 17.00 · clear

![bench-falling](street-smash/bench-falling.png)

*bench-falling* · 110 draw calls · 262281 triangles · clock 17.00 · clear

![bin-falling](street-smash/bin-falling.png)

*bin-falling* · 205 draw calls · 458983 triangles · clock 17.00 · clear

Player at end: mode driving, (-416.83, -110.21), 47.6 km/h, health 98.01315529204354, wanted 0, on Veer Nariman Road.

- ok: each prop is struck, gone from the collision world and seen lying

### hits-to-destroy

Head-on crashes into a wall at 60, 120 km/h and top speed: damage per crash, stages, and how many it takes.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![after-2](hits-to-destroy/after-2.png)

*after-2* · 27 draw calls · 71268 triangles · clock 17.00 · clear

![after-4](hits-to-destroy/after-4.png)

*after-4* · 29 draw calls · 72900 triangles · clock 17.00 · clear

![after-5](hits-to-destroy/after-5.png)

*after-5* · 28 draw calls · 72922 triangles · clock 17.00 · clear

![engine-fire](hits-to-destroy/engine-fire.png)

*engine-fire* · 30 draw calls · 73150 triangles · clock 17.00 · clear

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

*chase-taxi* · 258 draw calls · 376136 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 319 draw calls · 532269 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 277 draw calls · 511664 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 276 draw calls · 487621 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 274 draw calls · 491682 triangles · clock 22.00 · rain

Player at end: mode driving, (-470.44, -138.27), 46.1 km/h, health 100, wanted 0, on Marine Drive.

### headlights-night

Dipped beams on the road at night: player car, traffic ahead braking and indicating.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![chase](headlights-night/chase.png)

*chase* · 265 draw calls · 380084 triangles · clock 21.50 · clear

![pools](headlights-night/pools.png)

*pools* · 266 draw calls · 485002 triangles · clock 21.50 · clear

![dusk](headlights-night/dusk.png)

*dusk* · 230 draw calls · 466766 triangles · clock 18.60 · clear

![noon](headlights-night/noon.png)

*noon* · 228 draw calls · 463478 triangles · clock 12.50 · clear

Player at end: mode driving, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

### boat-gateway

Boats at the moorings; a launch run out from the Gateway, then the yacht.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=174,522,90&time=9.5&weather=clear&manual=1&mute=1&nosave=1`

![moored](boat-gateway/moored.png)

*moored* · 421 draw calls · 773225 triangles · clock 9.50 · clear

![moored-yacht](boat-gateway/moored-yacht.png)

*moored-yacht* · 361 draw calls · 814546 triangles · clock 9.50 · clear

![launch-hump](boat-gateway/launch-hump.png)

*launch-hump* · 143 draw calls · 531304 triangles · clock 9.50 · clear

![launch-plane](boat-gateway/launch-plane.png)

*launch-plane* · 64 draw calls · 276991 triangles · clock 9.50 · clear

![launch-turn](boat-gateway/launch-turn.png)

*launch-turn* · 76 draw calls · 266840 triangles · clock 9.50 · clear

![wake](boat-gateway/wake.png)

*wake* · 64 draw calls · 237640 triangles · clock 9.50 · clear

![launch-coast](boat-gateway/launch-coast.png)

*launch-coast* · 48 draw calls · 181732 triangles · clock 9.50 · clear

![yacht](boat-gateway/yacht.png)

*yacht* · 41 draw calls · 109895 triangles · clock 9.50 · clear

![yacht-bow](boat-gateway/yacht-bow.png)

*yacht-bow* · 338 draw calls · 630421 triangles · clock 9.50 · clear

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

*fleet* · 82 draw calls · 274321 triangles · clock 20.00 · clear

Player at end: mode foot, (5000, -9000), 0 km/h, health 100, wanted 0, on road.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls
- ok: under 200k vehicle triangles in the main pass (near, wheels and far)

- console warn: `VEHTRIS {"ok":true,"stub":false,"error":null,"ms":0.529,"live":35,"awake":28,"drawCalls":36,"drawn":26,"near":7,"mid":18,"cap":71,"tris":137873,"spawned":35,"collisions":12,"crashes":4,"playerHits":0,"knocked":0,"explosi`

### fleet-28

28 vehicles in view, four abreast over 100 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet28](fleet-28/fleet28.png)

*fleet28* · 72 draw calls · 155362 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: 28 vehicles in view add under 250k triangles and 90 draw calls, shadows included

- console warn: `V28 {"tris":138404,"calls":52,"live":35}`

### fleet-64

64 vehicles in view, four abreast over 150 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet64](fleet-64/fleet64.png)

*fleet64* · 83 draw calls · 222271 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: G.vehicleCap is 64 on top of the moored boats
- ok: 64 vehicles in view add under 210k triangles and 90 draw calls, shadows included (28 cost 208k in round 3)

- console warn: `V64 {"tris":205313,"calls":63,"live":71,"ms":3.607,"programs":38}`
- console warn: `VEL {"updateMs":0.252,"frameMs":0.295}`

### coach-inside

A local's coach from the inside (doorway, window seat, end wall) by day and at night, and its closed side from the platform.

URL: `/?seed=1947&traffic=0.3&peds=0.4&hud=0&freeze=1&manual=1&pos=churchgate&time=12&weather=clear&mute=1&nosave=1`

![doorway](coach-inside/doorway.png)

*doorway* · 326 draw calls · 1004597 triangles · clock 12.00 · clear

![seat](coach-inside/seat.png)

*seat* · 360 draw calls · 1165612 triangles · clock 12.00 · clear

![length](coach-inside/length.png)

*length* · 305 draw calls · 975705 triangles · clock 12.00 · clear

![window](coach-inside/window.png)

*window* · 381 draw calls · 1176043 triangles · clock 12.00 · clear

![length-night](coach-inside/length-night.png)

*length-night* · 391 draw calls · 1082268 triangles · clock 21.50 · clear

![side](coach-inside/side.png)

*side* · 214 draw calls · 838194 triangles · clock 12.00 · clear

Player at end: mode train, (-305.98, -228.6), 0 km/h, health 100, wanted 0, on rail.

- ok: aboard
- ok: inside the budgets

### damage-look

Knocked cars close up: scraped paint, primer and steel at the chips, glass cracked from the point of impact; by day and under street light.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=15&weather=clear&manual=1&mute=1&nosave=1`

![row](damage-look/row.png)

*row* · 332 draw calls · 711200 triangles · clock 15.00 · clear

![taxi-rear](damage-look/taxi-rear.png)

*taxi-rear* · 400 draw calls · 771171 triangles · clock 15.00 · clear

![sedan-front](damage-look/sedan-front.png)

*sedan-front* · 341 draw calls · 743951 triangles · clock 15.00 · clear

![night](damage-look/night.png)

*night* · 339 draw calls · 721057 triangles · clock 20.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### lamp-out

A lamp post knocked down at night goes dark; nothing near the car can lose its collision and stay standing.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![before](lamp-out/before.png)

*before* · 210 draw calls · 377650 triangles · clock 21.50 · clear

![after](lamp-out/after.png)

*after* · 244 draw calls · 388912 triangles · clock 21.50 · clear

Player at end: mode driving, (90, 640), 0 km/h, health 100, wanted 0, on Mandlik Road.

- ok: the post fell and its glow went out

### fresh-start

A new game says where to go, how far, and shows the first keys.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&mute=1&nosave=1`

![start](fresh-start/start.png)

*start* · 281 draw calls · 440352 triangles · clock 20.00 · haze

Player at end: mode foot, (-494, -265.5), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the line names the mission, the contact, the place and the distance
- ok: a route is drawn and the world pointer is up
- ok: the first keys are shown
- ok: a hint clears once done and is in the save
- ok: a hint that is ignored stops after three showings

### follow-the-line

Following the drawn route and nothing else reaches the first mission.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&mute=1&nosave=1`

![card](follow-the-line/card.png)

*card* · 184 draw calls · 504557 triangles · clock 20.00 · haze

![first-drive](follow-the-line/first-drive.png)

*first-drive* · 297 draw calls · 725047 triangles · clock 20.00 · haze

Player at end: mode foot, (-298.03, -80.62), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the route ends at Firoza and E starts the mission
- ok: the title card says who wants what, and the first step
- ok: driving keys, a labelled clock and a meter with a unit
- ok: out of the taxi, the line and the marker lead back to it

### lines-m1_delivery

Every step of m1_delivery has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m1_delivery/passed.png)

*passed* · 275 draw calls · 574375 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m2_chase

Every step of m2_chase has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m2_chase/passed.png)

*passed* · 287 draw calls · 619402 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m3_tail

Every step of m3_tail has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m3_tail/passed.png)

*passed* · 359 draw calls · 806343 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m4_heist

Every step of m4_heist has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m4_heist/passed.png)

*passed* · 397 draw calls · 773435 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m5_finale

Every step of m5_finale has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m5_finale/passed.png)

*passed* · 290 draw calls · 616542 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m6_maproom

Every step of m6_maproom has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m6_maproom/passed.png)

*passed* · 278 draw calls · 586264 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m7_ice

Every step of m7_ice has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m7_ice/passed.png)

*passed* · 273 draw calls · 586820 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.96, -84.65), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-j_dabba

Side job j_dabba: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_dabba/started.png)

*started* · 105 draw calls · 260024 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-j_sights

Side job j_sights: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_sights/started.png)

*started* · 105 draw calls · 260024 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-j_launch

Side job j_launch: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_launch/started.png)

*started* · 106 draw calls · 260030 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-s_yacht

Side job s_yacht: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-s_yacht/started.png)

*started* · 106 draw calls · 260030 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### tail-target

A moving target: its own blip, an arrow when it is behind, meters with units.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=cst&mute=1&nosave=1`

![tail](tail-target/tail.png)

*tail* · 336 draw calls · 749581 triangles · clock 20.00 · haze

![arrow](tail-target/arrow.png)

*arrow* · 332 draw calls · 608694 triangles · clock 20.00 · haze

Player at end: mode driving, (174.66, -558.12), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: moving marker, a route and a distance in metres
- ok: an arrow points to a target out of sight

### fail-retry

A failure says why, what to change, and E starts again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![failed](fail-retry/failed.png)

*failed* · 294 draw calls · 736079 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: reason, advice and the retry key
- ok: the line offers the retry
- ok: E restarts the mission

### armed-hints

The first gun brings its keys.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![armed](armed-hints/armed.png)

*armed* · 182 draw calls · 497960 triangles · clock 20.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: aim, fire, reload and cover

### missions-page

The pause menu lists every job and sets a route.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![missions](missions-page/missions.png)

*missions* · 181 draw calls · 497172 triangles · clock 20.00 · haze

![routed](missions-page/routed.png)

*routed* · 254 draw calls · 713292 triangles · clock 20.00 · haze

![map](missions-page/map.png)

*map* · 254 draw calls · 713292 triangles · clock 20.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: done, open and locked, with the way to unlock
- ok: the line and the route now lead to it
- ok: the legend fits and names every blip

### beacon-day

The light column from about 260 m.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![beacon](beacon-day/beacon.png)

*beacon* · 343 draw calls · 624525 triangles · clock 13.00 · haze

Player at end: mode foot, (-247.65, 189.12), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: the pointer is up

### beacon-night

The light column from about 260 m.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=1&mute=1&nosave=1`

![beacon](beacon-night/beacon.png)

*beacon* · 359 draw calls · 641094 triangles · clock 1.00 · haze

Player at end: mode foot, (-247.65, 189.12), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: the pointer is up

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 270 draw calls · 822319 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 298 draw calls · 858703 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 300 draw calls · 898925 triangles · clock 18.58 · clear

Player at end: mode foot, (-494, -282.44), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 315 draw calls · 879183 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 274 draw calls · 798215 triangles · clock 21.18 · clear

Player at end: mode driving, (-485.51, -354.17), 13.6 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 254 draw calls · 1057646 triangles · clock 20.60 · rain

Player at end: mode driving, (2.42, -10.8), 11.4 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 328 draw calls · 895098 triangles · clock 22.05 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 306 draw calls · 852601 triangles · clock 22.07 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 248 draw calls · 796544 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-malabar-day

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-day/malabar.png)

*malabar* · 152 draw calls · 572018 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-night

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-night/malabar.png)

*malabar* · 168 draw calls · 621027 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-day

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-day/malabar-chowpatty.png)

*malabar-chowpatty* · 133 draw calls · 499388 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-night

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-night/malabar-chowpatty.png)

*malabar-chowpatty* · 143 draw calls · 521037 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-day

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-day/nariman.png)

*nariman* · 211 draw calls · 583554 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-night

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-night/nariman.png)

*nariman* · 220 draw calls · 633197 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-churchgate-day

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-day/churchgate.png)

*churchgate* · 338 draw calls · 919428 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-churchgate-night

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-night/churchgate.png)

*churchgate* · 365 draw calls · 980527 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-kalaghoda-day

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=12&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-day/kalaghoda.png)

*kalaghoda* · 260 draw calls · 879565 triangles · clock 12.00 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-kalaghoda-night

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=20.5&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-night/kalaghoda.png)

*kalaghoda* · 325 draw calls · 1094255 triangles · clock 20.50 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-flora-day

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-day/flora.png)

*flora* · 316 draw calls · 894362 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-flora-night

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-night/flora.png)

*flora* · 352 draw calls · 1007245 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-day

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-day/wankhede.png)

*wankhede* · 264 draw calls · 680980 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-night

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-night/wankhede.png)

*wankhede* · 264 draw calls · 712258 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-day

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-day/university.png)

*university* · 231 draw calls · 780419 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-night

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-night/university.png)

*university* · 244 draw calls · 831511 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-day

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-day/horniman.png)

*horniman* · 151 draw calls · 672332 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-dusk

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-dusk/horniman.png)

*horniman* · 158 draw calls · 697090 triangles · clock 19.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-day

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-day/gateway.png)

*gateway* · 215 draw calls · 741289 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-gateway-night

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-night/gateway.png)

*gateway* · 201 draw calls · 698252 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-crawford-day

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=12&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-day/crawford.png)

*crawford* · 240 draw calls · 641908 triangles · clock 12.00 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-crawford-night

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=20.5&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-night/crawford.png)

*crawford* · 249 draw calls · 687177 triangles · clock 20.50 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-ballard-day

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-day/ballard.png)

*ballard* · 185 draw calls · 791634 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-ballard-night

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-night/ballard.png)

*ballard* · 186 draw calls · 791439 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-eros-day

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-day/eros.png)

*eros* · 225 draw calls · 934668 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-night

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-night/eros.png)

*eros* · 197 draw calls · 881439 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-day

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-day/cst.png)

*cst* · 214 draw calls · 822073 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-cst-night

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20.5&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-night/cst.png)

*cst* · 255 draw calls · 959975 triangles · clock 20.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-highcourt-day

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-day/highcourt.png)

*highcourt* · 236 draw calls · 787169 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-highcourt-night

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-night/highcourt.png)

*highcourt* · 246 draw calls · 786034 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-soona-day

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=12&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-day/soona.png)

*soona* · 349 draw calls · 966005 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-soona-night

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-night/soona.png)

*soona* · 324 draw calls · 906667 triangles · clock 20.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-wellington-day

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-day/wellington.png)

*wellington* · 325 draw calls · 950293 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-wellington-night

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-night/wellington.png)

*wellington* · 348 draw calls · 1022112 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-day

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-day/regal.png)

*regal* · 199 draw calls · 846591 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-night

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-night/regal.png)

*regal* · 213 draw calls · 903947 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-nariman-near-day

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-day/nariman-near.png)

*nariman-near* · 190 draw calls · 695092 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-near-night

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-night/nariman-near.png)

*nariman-near* · 200 draw calls · 748477 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-gatehouse-day

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-day/gatehouse.png)

*gatehouse* · 132 draw calls · 497728 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-gatehouse-night

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-night/gatehouse.png)

*gatehouse* · 161 draw calls · 564887 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-taj-day

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=9&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-day/taj.png)

*taj* · 239 draw calls · 723192 triangles · clock 9.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-taj-night

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-night/taj.png)

*taj* · 222 draw calls · 697920 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-bmc-day

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-day/bmc.png)

*bmc* · 320 draw calls · 984020 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-bmc-night

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-night/bmc.png)

*bmc* · 340 draw calls · 1027262 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-plaza-day

The Gateway from the plaza side.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=148.2,4.6,559.7,68,7,62&mute=1&nosave=1`

![gateway-plaza](lm-gateway-plaza-day/gateway-plaza.png)

*gateway-plaza* · 172 draw calls · 740453 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-dnroad-day

Two arcaded Gothic blocks facing each other across D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=54,3.2,-124,28,8,70&mute=1&nosave=1`

![dnroad](lm-dnroad-day/dnroad.png)

*dnroad* · 303 draw calls · 963034 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-dnroad-night

Two arcaded Gothic blocks facing each other across D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=20.5&weather=clear&cam=54,3.2,-124,28,8,70&mute=1&nosave=1`

![dnroad](lm-dnroad-night/dnroad.png)

*dnroad* · 338 draw calls · 1063862 triangles · clock 20.50 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-causeway-day

The arcaded corner block on Colaba Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=44,3.4,546,204,10,70&mute=1&nosave=1`

![causeway](lm-causeway-day/causeway.png)

*causeway* · 230 draw calls · 909574 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-causeway-night

The arcaded corner block on Colaba Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=44,3.4,546,204,10,70&mute=1&nosave=1`

![causeway](lm-causeway-night/causeway.png)

*causeway* · 236 draw calls · 916115 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-chowpatty-day

The beach: statue, giant wheel and the hill behind.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,5,-868,262,4,62&mute=1&nosave=1`

![chowpatty](lm-chowpatty-day/chowpatty.png)

*chowpatty* · 138 draw calls · 531689 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-chowpatty-night

The beach: statue, giant wheel and the hill behind.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,5,-868,262,4,62&mute=1&nosave=1`

![chowpatty](lm-chowpatty-night/chowpatty.png)

*chowpatty* · 134 draw calls · 515134 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-townhall-lettering-day

The name on the front of townhall, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=231,5,12,90,5.1,58&mute=1&nosave=1`

![lettering](lm-townhall-lettering-day/lettering.png)

*lettering* · 132 draw calls · 578312 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-townhall-lettering-night

The name on the front of townhall, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=231,5,12,90,5.1,58&mute=1&nosave=1`

![lettering](lm-townhall-lettering-night/lettering.png)

*lettering* · 137 draw calls · 604208 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-lettering-day

The name on the front of cst, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=220.1,4,-414.2,35,7.4,60&mute=1&nosave=1`

![lettering](lm-cst-lettering-day/lettering.png)

*lettering* · 256 draw calls · 908774 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-lettering-night

The name on the front of cst, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=220.1,4,-414.2,35,7.4,60&mute=1&nosave=1`

![lettering](lm-cst-lettering-night/lettering.png)

*lettering* · 222 draw calls · 773389 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-churchgate-lettering-day

The name on the front of churchgate, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-302,4,-71,0,2.3,55&mute=1&nosave=1`

![lettering](lm-churchgate-lettering-day/lettering.png)

*lettering* · 353 draw calls · 951667 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-bmc-lettering-day

The name on the front of bmc, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=179.7,3,-483,300,9.6,55&mute=1&nosave=1`

![lettering](lm-bmc-lettering-day/lettering.png)

*lettering* · 269 draw calls · 886076 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-crawford-lettering-day

The name on the front of crawford, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=121,3,-704.8,350,4.6,50&mute=1&nosave=1`

![lettering](lm-crawford-lettering-day/lettering.png)

*lettering* · 244 draw calls · 744031 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-highcourt-lettering-day

The name on the front of highcourt, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-140,3,62,90,10,55&mute=1&nosave=1`

![lettering](lm-highcourt-lettering-day/lettering.png)

*lettering* · 211 draw calls · 891701 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-lettering-day

The name on the front of university, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-135.1,6,179.2,100,4.4,60&mute=1&nosave=1`

![lettering](lm-university-lettering-day/lettering.png)

*lettering* · 208 draw calls · 896736 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-lettering-day

The name on the front of gateway, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=245,3,538,270,11.4,50&mute=1&nosave=1`

![lettering](lm-gateway-lettering-day/lettering.png)

*lettering* · 212 draw calls · 722928 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-lettering-night

The name on the front of gateway, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=245,3,538,270,11.4,50&mute=1&nosave=1`

![lettering](lm-gateway-lettering-night/lettering.png)

*lettering* · 216 draw calls · 729313 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-museum-lettering-day

The name on the front of museum, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=36.2,3,311,78,6.5,55&mute=1&nosave=1`

![lettering](lm-museum-lettering-day/lettering.png)

*lettering* · 195 draw calls · 895315 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-jehangir-lettering-day

The name on the front of jehangir, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=80,3,209,180,1.6,60&mute=1&nosave=1`

![lettering](lm-jehangir-lettering-day/lettering.png)

*lettering* · 263 draw calls · 1009066 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-lettering-day

The name on the front of eros, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-222.5,4,-29.9,254,5.2,60&mute=1&nosave=1`

![lettering](lm-eros-lettering-day/lettering.png)

*lettering* · 200 draw calls · 939306 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-lettering-night

The name on the front of eros, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-222.5,4,-29.9,254,5.2,60&mute=1&nosave=1`

![lettering](lm-eros-lettering-night/lettering.png)

*lettering* · 216 draw calls · 1001963 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gpo-lettering-day

The name on the front of gpo, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=318,3,-376,0,6.6,55&mute=1&nosave=1`

![lettering](lm-gpo-lettering-day/lettering.png)

*lettering* · 277 draw calls · 975293 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### soak-marine-drive

Sixty simulated seconds of streets at marine-drive: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=marine-drive&time=18.2&mute=1&nosave=1`

![marine-drive](soak-marine-drive/marine-drive.png)

*marine-drive* · 364 draw calls · 962669 triangles · clock 19.20 · haze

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

*cst* · 324 draw calls · 1121794 triangles · clock 20.00 · haze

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

*causeway* · 221 draw calls · 899076 triangles · clock 19.60 · haze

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

*marine-vn* · 339 draw calls · 975589 triangles · clock 20.00 · haze

Player at end: mode driving, (-480.15, -56.47), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: nobody within 150 m of the player sits still over 15 s other than at a red light
- ok: and the drive is busy and flowing

### soak-regal

Sixty simulated seconds of streets at regal: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=regal&time=12&mute=1&nosave=1`

![regal](soak-regal/regal.png)

*regal* · 438 draw calls · 1235944 triangles · clock 13.00 · haze

Player at end: mode foot, (29.88, 369.13), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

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

*noon-ballard* · 190 draw calls · 742685 triangles · clock 13.50 · haze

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

*noon* · 242 draw calls · 931465 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-flora

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=flora&time=12&weather=clear&freeze=1&hud=0&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![noon](noon-flora/noon.png)

*noon* · 316 draw calls · 894408 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-churchgate

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=churchgate&time=12&weather=clear&freeze=1&hud=0&cam=-252,5,-62,185,-4,66&mute=1&nosave=1`

![noon](noon-churchgate/noon.png)

*noon* · 256 draw calls · 944738 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-chowpatty

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=chowpatty&time=12&weather=clear&freeze=1&hud=0&cam=-690,7,-871,110,-6,66&mute=1&nosave=1`

![noon](noon-chowpatty/noon.png)

*noon* · 358 draw calls · 779330 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-marine-drive

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=marine-drive&time=12&weather=clear&freeze=1&hud=0&cam=-484,3,60,30,0,62&mute=1&nosave=1`

![noon](noon-marine-drive/noon.png)

*noon* · 380 draw calls · 1064401 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building
- ok: autos are at most one vehicle in eight and far fewer than the taxis

### spawn-clearance

Nobody stands within 1.5 m of the player at boot, after a teleport or after a respawn, nor walks into them in the next two seconds.

URL: `/?manual=1&pos=marine-drive&time=12&mute=1&nosave=1`

![after-teleport](spawn-clearance/after-teleport.png)

*after-teleport* · 221 draw calls · 1099938 triangles · clock 13.23 · haze

Player at end: mode foot, (274.36, -620.79), 0 km/h, health 47.97204446036186, wanted 0, on plaza.

- ok: no pedestrian within 1.5 m at any spawn, respawn or teleport

### train-ride

Board a local at the western terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=churchgate&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride/platform.png)

*platform* · 364 draw calls · 1087568 triangles · clock 12.51 · clear

![inside](train-ride/inside.png)

*inside* · 347 draw calls · 1060576 triangles · clock 13.08 · clear

![north-edge](train-ride/north-edge.png)

*north-edge* · 396 draw calls · 1291615 triangles · clock 14.96 · clear

![back](train-ride/back.png)

*back* · 328 draw calls · 1178722 triangles · clock 16.97 · clear

Player at end: mode foot, (-304.7, -222.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### train-ride-cst

Board a local at the central terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=cst&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride-cst/platform.png)

*platform* · 299 draw calls · 1120921 triangles · clock 12.51 · clear

![inside](train-ride-cst/inside.png)

*inside* · 233 draw calls · 938918 triangles · clock 13.35 · clear

![north-edge](train-ride-cst/north-edge.png)

*north-edge* · 229 draw calls · 1098508 triangles · clock 13.40 · clear

![back](train-ride-cst/back.png)

*back* · 336 draw calls · 1245617 triangles · clock 14.13 · clear

Player at end: mode foot, (254.77, -572.64), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### trains

Local trains come in, stand at the platforms for at least 20 s and leave, at both termini.

URL: `/?manual=1&pos=churchgate&time=12&weather=clear&cam=-299,2.9,-153,357,-2,66&mute=1&nosave=1`

![churchgate](trains/churchgate.png)

*churchgate* · 279 draw calls · 878593 triangles · clock 15.33 · clear

![cab](trains/cab.png)

*cab* · 235 draw calls · 722292 triangles · clock 15.33 · clear

![cst](trains/cst.png)

*cst* · 301 draw calls · 614156 triangles · clock 15.34 · clear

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

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least twenty vehicles went round in a minute
- ok: all of them clockwise

### peds-flee

Gunfire in a crowd: people run or cower, pigeons scatter, one star.

URL: `/?manual=1&pos=gateway&time=17.5&mute=1&nosave=1`

![panic](peds-flee/panic.png)

*panic* · 171 draw calls · 715200 triangles · clock 17.61 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 1, on P. J. Ramchandani Marg.

- ok: people flee or cower
- ok: pigeons take off
- ok: shots fired in public bring a star

### traffic-gunfire

Shots in the street: drivers stop short, back away, or leave the car and run; nobody cruises past.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![street](traffic-gunfire/street.png)

*street* · 260 draw calls · 967760 triangles · clock 17.28 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: nobody cruises within 40 m of the shots
- ok: some back away, some leave the car and run
- FAILED: and the street comes back to life

- **GATE FAILED**: assert failed: and the street comes back to life

### ped-hurt

Hitting and killing a pedestrian: reactions and events; a driver dragged out of a car reacts.

URL: `/?manual=1&pos=causeway&time=17&mute=1&nosave=1`

Player at end: mode foot, (44.03, 560), 0 km/h, health 85.77246971987188, wanted 1, on Colaba Causeway.

- ok: hit, then killed, with events
- ok: a driver pulled out of a car gets up and reacts

### wanted-arrest

One star: constables on foot come and arrest a player who stands still.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![arrest](wanted-arrest/arrest.png)

*arrest* · 271 draw calls · 1126602 triangles · clock 17.32 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: officers on foot, no cars at one star
- ok: the player is arrested
- ok: the slate is clean afterwards

### wanted-escape

Out of sight, the search winds down.

URL: `/?manual=1&pos=oval&time=15&mute=1&nosave=1`

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: searching, then clear
- ok: losing one star takes about 40 s, not a moment

### wanted-lethal-3

Standing still at 3 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-3](wanted-lethal-3/lethal-3.png)

*lethal-3* · 227 draw calls · 893483 triangles · clock 13.45 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 3, on Veer Nariman Road.

- ok: dead within 40 s of the first shot

### wanted-lethal-4

Standing still at 4 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-4](wanted-lethal-4/lethal-4.png)

*lethal-4* · 231 draw calls · 931122 triangles · clock 13.43 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 4, on Veer Nariman Road.

- ok: dead within 20 s of the first shot

### wanted-lethal-5

Standing still at 5 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-5](wanted-lethal-5/lethal-5.png)

*lethal-5* · 257 draw calls · 1048221 triangles · clock 13.27 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 5, on Veer Nariman Road.

- ok: dead within 8 s of the first shot

### wanted-2

Two stars: officers hold fire on an unarmed player who stands still, and shoot at one who is armed.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: fire only at an armed or fleeing player

### small-hours

Three in the morning: a quiet city.

URL: `/?manual=1&pos=marine-drive&time=3&mute=1&nosave=1`

![small-hours](small-hours/small-hours.png)

*small-hours* · 261 draw calls · 430479 triangles · clock 3.17 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: few cars, few people, no cricket

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 262 draw calls · 971652 triangles · clock 19.52 · haze

![chase-3](wanted-3/chase-3.png)

*chase-3* · 295 draw calls · 880241 triangles · clock 20.31 · haze

Player at end: mode driving, (167.78, -523.23), 13.5 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds
- ok: alive and still wanted for the picture
- ok: at the wheel: patrol cars ram

### wanted-5

Standing one's ground at 5 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-5](wanted-5/stars-5.png)

*stars-5* · 257 draw calls · 1028109 triangles · clock 19.52 · haze

![chase-5](wanted-5/chase-5.png)

*chase-5* · 332 draw calls · 1007077 triangles · clock 20.31 · haze

Player at end: mode driving, (47.59, -117.87), 61.2 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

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

*chase* · 357 draw calls · 1162362 triangles · clock 19.72 · haze

Player at end: mode driving, (52.62, -143.91), -3.6 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out
- ok: patrol cars ram

### cricket

Cricket on the Oval: bowler, batter and fielders play balls.

URL: `/?manual=1&pos=oval&time=16&cam=-120,3,150,290,-5,50&mute=1&nosave=1`

![oval](cricket/oval.png)

*oval* · 211 draw calls · 733815 triangles · clock 16.42 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: a match is being played

### gateway

The plaza, the boats and the launch.

URL: `/?manual=1&time=17.5&pos=gateway&cam=210,7,520,95,-8,60&mute=1&nosave=1`

![harbour](gateway/harbour.png)

*harbour* · 143 draw calls · 549291 triangles · clock 17.67 · haze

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

*marine-drive* · 294 draw calls · 818864 triangles · clock 12.67 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### density-flora

How many vehicles are within 100 m of the player at noon at flora, and what they cost to simulate.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![flora](density-flora/flora.png)

*flora* · 238 draw calls · 1013666 triangles · clock 12.67 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### density-cst

How many vehicles are within 100 m of the player at noon at cst, and what they cost to simulate.

URL: `/?manual=1&pos=cst&time=12&weather=clear&mute=1&nosave=1`

![cst](density-cst/cst.png)

*cst* · 226 draw calls · 1037485 triangles · clock 12.67 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### keep-clear

A mission asks for a circle in the nearside lane to stay empty: nothing parks, sells or stops in it, traffic finds its way round, and it fills again afterwards.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![circle](keep-clear/circle.png)

*circle* · 321 draw calls · 918257 triangles · clock 13.08 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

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

Player at end: mode busted, (-55.24, -18.46), 0 km/h, health 100, wanted 1, on Veer Nariman Road.

- ok: no arrest while the car is pinned
- ok: the arrest is made at the car door

### chase7-3-marine-1947

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-1947/contact.png)

*contact* · 341 draw calls · 835656 triangles · clock 19.16 · haze

Player at end: mode driving, (-481.22, -96.02), 16.7 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-1947

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-1947/in-view.png)

*in-view* · 340 draw calls · 839957 triangles · clock 19.14 · haze

![late](chase7-4-marine-1947/late.png)

*late* · 311 draw calls · 856163 triangles · clock 19.47 · haze

Player at end: mode driving, (-487.98, -205.39), 0.5 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-1947

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-1947/in-view.png)

*in-view* · 331 draw calls · 839214 triangles · clock 19.14 · haze

![late](chase7-5-marine-1947/late.png)

*late* · 346 draw calls · 977988 triangles · clock 19.47 · haze

Player at end: mode driving, (-481.21, -105.9), 3.1 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-marine-7

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-7/contact.png)

*contact* · 308 draw calls · 767636 triangles · clock 19.15 · haze

Player at end: mode driving, (-482.01, -92.74), 15.4 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-7

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-7/in-view.png)

*in-view* · 313 draw calls · 765776 triangles · clock 19.26 · haze

![late](chase7-4-marine-7/late.png)

*late* · 327 draw calls · 876323 triangles · clock 19.47 · haze

Player at end: mode driving, (-489.53, -232.2), 4 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-7

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-7/in-view.png)

*in-view* · 322 draw calls · 823110 triangles · clock 19.14 · haze

![late](chase7-5-marine-7/late.png)

*late* · 292 draw calls · 780015 triangles · clock 19.47 · haze

Player at end: mode driving, (-485.41, -257.98), 27.4 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-marine-2026

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![contact](chase7-3-marine-2026/contact.png)

*contact* · 311 draw calls · 835254 triangles · clock 19.18 · haze

Player at end: mode driving, (-476.84, -82.53), 8.7 km/h, health 100, wanted 3, on Marine Drive.

- ok: a patrol car makes contact within 25 s

### chase7-4-marine-2026

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-4-marine-2026/in-view.png)

*in-view* · 335 draw calls · 829972 triangles · clock 19.14 · haze

![late](chase7-4-marine-2026/late.png)

*late* · 221 draw calls · 772271 triangles · clock 19.47 · haze

Player at end: mode driving, (-480.17, -202.57), -0.2 km/h, health 100, wanted 4, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-marine-2026

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=marine-drive&time=19&mute=1&nosave=1`

![in-view](chase7-5-marine-2026/in-view.png)

*in-view* · 322 draw calls · 801671 triangles · clock 19.14 · haze

![late](chase7-5-marine-2026/late.png)

*late* · 281 draw calls · 665357 triangles · clock 19.47 · haze

Player at end: mode driving, (-483.12, -200.85), 61.2 km/h, health 100, wanted 5, on Marine Drive.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-1947

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-1947/contact.png)

*contact* · 312 draw calls · 1056212 triangles · clock 19.26 · haze

Player at end: mode driving, (58.57, -146.51), 69.2 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-1947

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-1947/in-view.png)

*in-view* · 403 draw calls · 1119090 triangles · clock 19.14 · haze

![late](chase7-4-fort-1947/late.png)

*late* · 367 draw calls · 1180749 triangles · clock 19.47 · haze

Player at end: mode driving, (61.39, -135.59), 0.4 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-1947

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=1947&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-1947/in-view.png)

*in-view* · 338 draw calls · 1022362 triangles · clock 19.21 · haze

![late](chase7-5-fort-1947/late.png)

*late* · 282 draw calls · 1007943 triangles · clock 19.47 · haze

Player at end: mode driving, (70.11, -161.78), 0 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-7

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-7/contact.png)

*contact* · 383 draw calls · 1128822 triangles · clock 19.18 · haze

Player at end: mode driving, (12.72, -52.58), 33.5 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-7

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-7/in-view.png)

*in-view* · 408 draw calls · 1182757 triangles · clock 19.14 · haze

![late](chase7-4-fort-7/late.png)

*late* · 361 draw calls · 1104316 triangles · clock 19.47 · haze

Player at end: mode driving, (54.73, -133.2), 4.3 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-7

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=7&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-7/in-view.png)

*in-view* · 413 draw calls · 1251292 triangles · clock 19.15 · haze

![late](chase7-5-fort-7/late.png)

*late* · 357 draw calls · 1040709 triangles · clock 19.47 · haze

Player at end: mode driving, (37.57, -110.55), 0.2 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-3-fort-2026

Three stars at the wheel: a patrol car makes contact within 25 s.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![contact](chase7-3-fort-2026/contact.png)

*contact* · 361 draw calls · 987446 triangles · clock 19.20 · haze

Player at end: mode driving, (29.5, -87.03), 9.1 km/h, health 100, wanted 3, on Dadabhai Naoroji Road.

- ok: a patrol car makes contact within 25 s

### chase7-4-fort-2026

4 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-4-fort-2026/in-view.png)

*in-view* · 393 draw calls · 1152985 triangles · clock 19.15 · haze

![late](chase7-4-fort-2026/late.png)

*late* · 358 draw calls · 1056593 triangles · clock 19.47 · haze

Player at end: mode driving, (23.73, -65.43), 57.8 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### chase7-5-fort-2026

5 stars at the wheel: marked cars in the picture, a roadblock ahead, and contact.

URL: `/?manual=1&seed=2026&pos=flora&time=19&mute=1&nosave=1`

![in-view](chase7-5-fort-2026/in-view.png)

*in-view* · 292 draw calls · 1153588 triangles · clock 19.20 · haze

![late](chase7-5-fort-2026/late.png)

*late* · 318 draw calls · 1046060 triangles · clock 19.47 · haze

Player at end: mode driving, (56.13, -133.93), 0 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

- ok: two marked cars with lit beacons within 60 m and in view by 20 s
- ok: a roadblock stands across the road ahead by 20 s
- ok: a patrol car makes contact within 25 s

### fight7-1947

A five-star shoot-out on foot: nobody drives into it.

URL: `/?manual=1&seed=1947&pos=flora&time=13&mute=1&nosave=1`

![fight](fight7-1947/fight.png)

*fight* · 222 draw calls · 903622 triangles · clock 13.34 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: no civilian within 40 m drives towards the fight

### fight7-7

A five-star shoot-out on foot: nobody drives into it.

URL: `/?manual=1&seed=7&pos=flora&time=13&mute=1&nosave=1`

![fight](fight7-7/fight.png)

*fight* · 236 draw calls · 1008807 triangles · clock 13.30 · haze

Player at end: mode foot, (-30.64, 1.02), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: no civilian within 40 m drives towards the fight

### fight7-2026

A five-star shoot-out on foot: nobody drives into it.

URL: `/?manual=1&seed=2026&pos=flora&time=13&mute=1&nosave=1`

![fight](fight7-2026/fight.png)

*fight* · 259 draw calls · 1075718 triangles · clock 13.34 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: no civilian within 40 m drives towards the fight

### look7-crowd

The crowd through a long lens: shadows of people use the middle build.

URL: `/?pos=promenade&time=12&traffic=0.3&hud=0&mute=1&nosave=1`

![crowd](look7-crowd/crowd.png)

*crowd* · 195 draw calls · 857155 triangles · clock 12.08 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: under 1.45 M triangles in view throughout
- ok: draw calls and programs in budget

### look7-churchgate

Trains at the platforms.

URL: `/?pos=churchgate&time=9&mute=1&nosave=1`

![churchgate](look7-churchgate/churchgate.png)

*churchgate* · 357 draw calls · 1083605 triangles · clock 9.09 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: under 1.45 M triangles in view throughout
- ok: draw calls and programs in budget

### look7-ballard

Stone fronts with their own courses, plinths and string courses.

URL: `/?pos=ballard&time=15&hud=0&freeze=1&mute=1&nosave=1`

![ballard](look7-ballard/ballard.png)

*ballard* · 325 draw calls · 1065606 triangles · clock 15.00 · haze

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: under 1.45 M triangles in view throughout
- ok: draw calls and programs in budget

### look7-crawford

Glazed halls behind the market's arches.

URL: `/?time=21&freeze=1&hud=0&cam=147,5,-695.4,330,1.8,50&mute=1&nosave=1`

![crawford-night](look7-crawford/crawford-night.png)

*crawford-night* · 245 draw calls · 737381 triangles · clock 21.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: under 1.45 M triangles in view throughout
- ok: draw calls and programs in budget

### look7-trees

Trunks with bent, forking boughs.

URL: `/?pos=azad&time=10&freeze=1&hud=0&mute=1&nosave=1`

![trees](look7-trees/trees.png)

*trees* · 189 draw calls · 668531 triangles · clock 10.00 · haze

Player at end: mode foot, (-20, -400), 0 km/h, health 100, wanted 0, on grass.

- ok: under 1.45 M triangles in view throughout
- ok: draw calls and programs in budget

### look7-beam

The player's headlights on road and kerb.

URL: `/?pos=flora&veh=sedan&time=22&weather=clear&freeze=1&mute=1&nosave=1`

![beam](look7-beam/beam.png)

*beam* · 272 draw calls · 1038285 triangles · clock 22.00 · clear

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: under 1.45 M triangles in view throughout
- ok: draw calls and programs in budget

### look7-rain-drive

Rain at Flora: fewer drops, shorter reflection walk.

URL: `/?pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain](look7-rain-drive/rain.png)

*rain* · 282 draw calls · 1074533 triangles · clock 20.59 · rain

Player at end: mode driving, (-17.74, -3.46), 19 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: under 1.45 M triangles in view throughout
- ok: draw calls and programs in budget

### people-lineup

Every outfit side by side on the promenade at noon, full figure, faces and backs.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![row-a](people-lineup/row-a.png)

*row-a* · 222 draw calls · 403844 triangles · clock 12.01 · clear

![row-b](people-lineup/row-b.png)

*row-b* · 256 draw calls · 451764 triangles · clock 12.02 · clear

![row-backs](people-lineup/row-backs.png)

*row-backs* · 223 draw calls · 427576 triangles · clock 12.02 · clear

![faces-a](people-lineup/faces-a.png)

*faces-a* · 188 draw calls · 324590 triangles · clock 12.03 · clear

![faces-b](people-lineup/faces-b.png)

*faces-b* · 203 draw calls · 394906 triangles · clock 12.04 · clear

![faces-c](people-lineup/faces-c.png)

*faces-c* · 188 draw calls · 378102 triangles · clock 12.05 · clear

![hand](people-lineup/hand.png)

*hand* · 155 draw calls · 358410 triangles · clock 12.06 · clear

![shoulder](people-lineup/shoulder.png)

*shoulder* · 193 draw calls · 350257 triangles · clock 12.07 · clear

![faces-close](people-lineup/faces-close.png)

*faces-close* · 204 draw calls · 409745 triangles · clock 12.07 · clear

![face-woman](people-lineup/face-woman.png)

*face-woman* · 187 draw calls · 343923 triangles · clock 12.08 · clear

![face-side](people-lineup/face-side.png)

*face-side* · 202 draw calls · 370617 triangles · clock 12.09 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-faces

Four faces from the front, three-quarter and side, then the hero, at arm's length.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![front](people-faces/front.png)

*front* · 203 draw calls · 358294 triangles · clock 12.00 · clear

![quarter](people-faces/quarter.png)

*quarter* · 238 draw calls · 486484 triangles · clock 12.00 · clear

![profile](people-faces/profile.png)

*profile* · 204 draw calls · 463634 triangles · clock 12.00 · clear

![hero](people-faces/hero.png)

*hero* · 183 draw calls · 337518 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-gaits

Walk, run, sprint and seated clips from the side.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![gaits](people-gaits/gaits.png)

*gaits* · 221 draw calls · 584632 triangles · clock 12.00 · clear

![seated](people-gaits/seated.png)

*seated* · 255 draw calls · 415386 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street

The player and pedestrians on the promenade as played, noon.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&mute=1&nosave=1`

![noon](people-street/noon.png)

*noon* · 286 draw calls · 827376 triangles · clock 12.07 · clear

![noon-moving](people-street/noon-moving.png)

*noon-moving* · 294 draw calls · 823288 triangles · clock 12.12 · clear

Player at end: mode foot, (-494, -268.36), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-crowd

The instanced crowd beyond 47 m through a long lens: it should read as the same people as the full characters.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0.3&hud=0&mute=1&nosave=1`

![crowd-long-lens](people-crowd/crowd-long-lens.png)

*crowd-long-lens* · 206 draw calls · 889359 triangles · clock 12.07 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street-night

The same at night under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&mute=1&nosave=1`

![night](people-street-night/night.png)

*night* · 288 draw calls · 862488 triangles · clock 21.06 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-curves

Speed curves: walk, jog and sprint from rest and the stop after each.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&peds=0&traffic=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -294.43), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-sit

E sits on the sea wall; a movement key stands up again.

URL: `/?seed=1947&weather=clear&pos=promenade&time=18&traffic=0.5&mute=1&nosave=1`

![prompt](people-sit/prompt.png)

*prompt* · 109 draw calls · 466766 triangles · clock 18.05 · clear

![sitting](people-sit/sitting.png)

*sitting* · 107 draw calls · 464415 triangles · clock 18.11 · clear

![sitting-front](people-sit/sitting-front.png)

*sitting-front* · 287 draw calls · 896109 triangles · clock 18.12 · clear

![stood-up](people-sit/stood-up.png)

*stood-up* · 114 draw calls · 501128 triangles · clock 18.16 · clear

Player at end: mode foot, (-498.77, -260.14), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: a movement key stands up on the footpath

### people-driver

The player at the wheel: side view, feet above the floor.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![driver-side](people-driver/driver-side.png)

*driver-side* · 64 draw calls · 199567 triangles · clock 12.04 · clear

![under-floor](people-driver/under-floor.png)

*under-floor* · 75 draw calls · 216865 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-respawn-camera

Camera after a real death and a real arrest, and in a narrow yard: full arm, clear of geometry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0.3&mute=1&nosave=1`

![respawn-hospital](people-respawn-camera/respawn-hospital.png)

*respawn-hospital* · 147 draw calls · 638705 triangles · clock 12.18 · clear

![respawn-police](people-respawn-camera/respawn-police.png)

*respawn-police* · 229 draw calls · 673593 triangles · clock 12.33 · clear

![narrow-yard](people-respawn-camera/narrow-yard.png)

*narrow-yard* · 196 draw calls · 664712 triangles · clock 12.35 · clear

Player at end: mode foot, (-240, -470), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: on foot on a footpath with a full camera arm after the hospital respawn
- ok: on foot on a footpath with a full camera arm after the police respawn
- ok: camera has room in a narrow yard

### people-boat

Boarding a moored boat from the jetty and stepping off again.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0.2&mute=1&nosave=1`

![aboard](people-boat/aboard.png)

*aboard* · 78 draw calls · 311030 triangles · clock 12.07 · clear

![ashore](people-boat/ashore.png)

*ashore* · 88 draw calls · 372734 triangles · clock 12.11 · clear

Player at end: mode foot, (226.91, 489.91), 0 km/h, health 100, wanted 1, on plaza.

- ok: F boards the boat
- ok: steps off on to land

### people-bust-camera

Arrested beside a car with constables close by, at night: the camera swings to an open view and people between are faded.

URL: `/?seed=1947&weather=haze&pos=ballard&time=20&traffic=0&peds=0.2&mute=1&nosave=1`

![bust](people-bust-camera/bust.png)

*bust* · 195 draw calls · 629200 triangles · clock 20.08 · haze

![respawn](people-bust-camera/respawn.png)

*respawn* · 177 draw calls · 615650 triangles · clock 20.18 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: the arrested player is in clear view
- ok: the player is in clear view after the respawn

### people-end-frames

The frame a mission ends on: at the wheel with traffic behind, just out of the car, and boxed in between parked cars.

URL: `/?seed=1947&weather=clear&pos=ballard&time=18&traffic=0&peds=0.2&veh=sedan&mute=1&nosave=1`

![inside-car](people-end-frames/inside-car.png)

*inside-car* · 281 draw calls · 841622 triangles · clock 18.06 · clear

![beside-car](people-end-frames/beside-car.png)

*beside-car* · 313 draw calls · 942035 triangles · clock 18.11 · clear

![boxed-in](people-end-frames/boxed-in.png)

*boxed-in* · 318 draw calls · 955091 triangles · clock 18.13 · clear

Player at end: mode foot, (365.22, -240.2), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: own car in clear view with a van on the bumper
- ok: clear view beside the car
- ok: clear view with a car right behind

### people-in-crowd

The player in the middle of a tight crowd.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&traffic=0.3&peds=0.4&mute=1&nosave=1`

![crowd](people-in-crowd/crowd.png)

*crowd* · 296 draw calls · 903659 triangles · clock 17.07 · clear

![crowd-moving](people-in-crowd/crowd-moving.png)

*crowd-moving* · 285 draw calls · 785273 triangles · clock 17.10 · clear

Player at end: mode foot, (-494, -262.07), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the player can be seen through the crowd

### people-train

Board a local at a platform with E, ride in the doorway, sit by the window and look from outside with C, get off with E.

URL: `/?seed=1947&weather=clear&pos=churchgate&time=9&traffic=0.3&peds=0.4&mute=1&nosave=1`

![riding](people-train/riding.png)

*riding* · 245 draw calls · 915973 triangles · clock 9.80 · clear

![seated](people-train/seated.png)

*seated* · 264 draw calls · 1034972 triangles · clock 9.82 · clear

![outside](people-train/outside.png)

*outside* · 161 draw calls · 735748 triangles · clock 9.84 · clear

![off](people-train/off.png)

*off* · 244 draw calls · 1168270 triangles · clock 10.27 · clear

Player at end: mode foot, (-304.7, -209), 0 km/h, health 100, wanted 0, on plaza.

- ok: the Board prompt is offered and E boards
- ok: E gets off at the stop

### people-bench

Sitting on a bench heals slowly.

URL: `/?seed=1947&weather=clear&pos=promenade&time=10&traffic=0.2&peds=0.2&mute=1&nosave=1`

![bench](people-bench/bench.png)

*bench* · 128 draw calls · 410153 triangles · clock 10.14 · clear

Player at end: mode foot, (-496.46, -270.05), 0 km/h, health 65, wanted 0, on Marine Drive.

- ok: seated on the bench and healing

### people-far-shore

Leaving a boat out at sea is refused.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0&mute=1&nosave=1`

![refused](people-far-shore/refused.png)

*refused* · 40 draw calls · 105823 triangles · clock 12.06 · clear

Player at end: mode driving, (279.29, 515.91), 0 km/h, health 100, wanted 0, on water.

- ok: stays aboard far from land

### people-closeup-night

Faces, hands and cloth at 1 m and 3 m under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![one-metre](people-closeup-night/one-metre.png)

*one-metre* · 214 draw calls · 359594 triangles · clock 21.01 · clear

![three-metres](people-closeup-night/three-metres.png)

*three-metres* · 275 draw calls · 533114 triangles · clock 21.02 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-cst-night

Pedestrians close to the camera outside CST at night, from before the close-up builds arrive until after: whole bodies in every frame.

URL: `/?seed=1947&weather=clear&pos=cst&time=21&cam=160,2.2,-378,42,-8,60&hud=0&mute=1&nosave=1`

![cst-0](people-cst-night/cst-0.png)

*cst-0* · 281 draw calls · 1146176 triangles · clock 21.07 · clear

![cst-1](people-cst-night/cst-1.png)

*cst-1* · 283 draw calls · 1136442 triangles · clock 21.14 · clear

![cst-2](people-cst-night/cst-2.png)

*cst-2* · 286 draw calls · 1144104 triangles · clock 21.25 · clear

![cst-3](people-cst-night/cst-3.png)

*cst-3* · 259 draw calls · 1064351 triangles · clock 21.33 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### people-aim

Both hands on the pistol, shotgun and carbine, over the shoulder and from the side; then the relaxed carry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=15&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![rifle-behind](people-aim/rifle-behind.png)

*rifle-behind* · 201 draw calls · 369873 triangles · clock 15.06 · clear

![rifle-side](people-aim/rifle-side.png)

*rifle-side* · 233 draw calls · 583772 triangles · clock 15.08 · clear

![shotgun-behind](people-aim/shotgun-behind.png)

*shotgun-behind* · 207 draw calls · 399705 triangles · clock 15.11 · clear

![shotgun-side](people-aim/shotgun-side.png)

*shotgun-side* · 212 draw calls · 551528 triangles · clock 15.12 · clear

![pistol-behind](people-aim/pistol-behind.png)

*pistol-behind* · 194 draw calls · 376335 triangles · clock 15.15 · clear

![pistol-side](people-aim/pistol-side.png)

*pistol-side* · 231 draw calls · 583188 triangles · clock 15.16 · clear

![grip](people-aim/grip.png)

*grip* · 204 draw calls · 484227 triangles · clock 15.18 · clear

![grip-right](people-aim/grip-right.png)

*grip-right* · 79 draw calls · 203823 triangles · clock 15.20 · clear

![relaxed](people-aim/relaxed.png)

*relaxed* · 226 draw calls · 525527 triangles · clock 15.22 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: rifle: the player's bounding box is at most a sixth of the frame
- ok: shotgun: the player's bounding box is at most a sixth of the frame
- ok: pistol: the player's bounding box is at most a sixth of the frame

### people-aim-night

Aiming at night: the player keeps a readable shape.

URL: `/?seed=1947&weather=clear&pos=ballard&time=22&traffic=0&peds=0&mute=1&nosave=1`

![aim-night](people-aim-night/aim-night.png)

*aim-night* · 216 draw calls · 590827 triangles · clock 22.05 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### people-helmet

Riding a scooter: the helmet goes on with the riding pose.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=scooter&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![behind](people-helmet/behind.png)

*behind* · 224 draw calls · 401535 triangles · clock 12.04 · clear

![front](people-helmet/front.png)

*front* · 213 draw calls · 506197 triangles · clock 12.06 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the rider wears a helmet

### people-roadblock-camera

Stopped with a car against the back bumper and one across the front: the chase camera rises over the roof.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![blocked](people-roadblock-camera/blocked.png)

*blocked* · 217 draw calls · 444853 triangles · clock 12.07 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the chase camera is not inside or against any car

### people-canopy-camera

The chase camera with a stall canopy between it and the car on DN Road (round 4 wanted-chase framing): the car stays in view.

URL: `/?seed=1947&weather=clear&pos=flora&time=19&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![behind](people-canopy-camera/behind.png)

*behind* · 364 draw calls · 657612 triangles · clock 19.01 · clear

![close](people-canopy-camera/close.png)

*close* · 294 draw calls · 791390 triangles · clock 19.02 · clear

![along](people-canopy-camera/along.png)

*along* · 262 draw calls · 722856 triangles · clock 19.03 · clear

Player at end: mode driving, (100.22, -228.06), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: behind: no canopy between the camera and the car
- ok: close: no canopy between the camera and the car
- ok: along: no canopy between the camera and the car

### people-recoil

The same rifle hold before a shot, at the kick, and taking a bullet while aiming.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![kick-and-flinch](people-recoil/kick-and-flinch.png)

*kick-and-flinch* · 215 draw calls · 361224 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the gun kicks and a bullet rocks the body

### people-crowd-budget

Triangles the instanced crowd costs at Regal Circle, per build, beside what the full figure would cost for everyone.

URL: `/?seed=1947&weather=clear&pos=regal&time=18&hud=0&mute=1&nosave=1`

![regal](people-crowd-budget/regal.png)

*regal* · 214 draw calls · 932320 triangles · clock 18.12 · clear

Player at end: mode foot, (29.72, 370.51), 2.7 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: the crowd costs at most 110k triangles

### people-poses

Cover, a blow landing, going down, lying still, under arrest; then the real arrest with a constable.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![poses](people-poses/poses.png)

*poses* · 222 draw calls · 385590 triangles · clock 12.00 · clear

![arrest](people-poses/arrest.png)

*arrest* · 123 draw calls · 273825 triangles · clock 12.02 · clear

Player at end: mode busted, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: in cover the head stays below a car's roof
- ok: a constable holds the arrested player

### people-indoor

The camera inside a room: made-up bounds on the promenade, turned through a circle in a corner.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![corner](people-indoor/corner.png)

*corner* · 64 draw calls · 187819 triangles · clock 12.04 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: camera inside the room
- ok: patrons sit on the seats
- ok: patrons leave with the room

### p7-face-platform

A passenger waiting on the platform, from 2 m.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](p7-face-platform/platform.png)

*platform* · 167 draw calls · 686677 triangles · clock 15.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the platform passenger has the detailed head at 2 m
- ok: so does every stand-in within 5 m

### p7-face-coach

Seated passengers of a local, from 2 m inside the coach.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=churchgate&mute=1&nosave=1`

![length](p7-face-coach/length.png)

*length* · 288 draw calls · 857619 triangles · clock 15.02 · clear

![seated](p7-face-coach/seated.png)

*seated* · 265 draw calls · 912936 triangles · clock 15.02 · clear

Player at end: mode train, (-305.98, -228.6), 0 km/h, health 100, wanted 0, on rail.

- ok: everybody within 5 m has the detailed head
- ok: the coach passenger has the detailed head
- ok: inside the triangle budget

### p7-face-auto-driver

The auto-driver from 2 m: a full figure with the detailed head, the built-in one hidden.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&mute=1&nosave=1`

![driver](p7-face-auto-driver/driver.png)

*driver* · 108 draw calls · 282918 triangles · clock 15.00 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the auto-driver has the detailed head at 2 m
- ok: the built-in figure is hidden
- ok: the built-in figure is back when the camera leaves

### p7-face-bus-driver

The bus-driver from 2.2 m: a full figure with the detailed head, the built-in one hidden.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&mute=1&nosave=1`

![driver](p7-face-bus-driver/driver.png)

*driver* · 229 draw calls · 515550 triangles · clock 15.00 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the bus-driver has the detailed head at 2 m
- ok: the built-in figure is hidden
- ok: the built-in figure is back when the camera leaves

### p7-face-scooter-rider

The scooter-rider from 2 m: a full figure with the detailed head, the built-in one hidden.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&mute=1&nosave=1`

![driver](p7-face-scooter-rider/driver.png)

*driver* · 151 draw calls · 302666 triangles · clock 15.00 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the scooter-rider has the detailed head at 2 m
- ok: the built-in figure is hidden
- ok: the built-in figure is back when the camera leaves

### p7-face-vendor

A vendor and a constable from 2 m, given their bodies at once.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=promenade&mute=1&nosave=1`

![vendor](p7-face-vendor/vendor.png)

*vendor* · 305 draw calls · 483393 triangles · clock 15.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the vendor has the detailed head at 2 m
- ok: so have the constable and the gang member beside them

### p7-idle

The player standing: hands at the sides, weight on one leg.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![front](p7-idle/front.png)

*front* · 284 draw calls · 476556 triangles · clock 15.07 · clear

![side](p7-idle/side.png)

*side* · 81 draw calls · 228113 triangles · clock 15.07 · clear

Player at end: mode foot, (-476, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: both wrists hang at or below the hip joint
- ok: and within 20 cm of it
- ok: the weight is on one leg

### p7-jump

A standing jump: crouch, push-off, apex, landing.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![crouch](p7-jump/crouch.png)

*crouch* · 83 draw calls · 231969 triangles · clock 15.02 · clear

![push-off](p7-jump/push-off.png)

*push-off* · 74 draw calls · 220863 triangles · clock 15.02 · clear

![apex](p7-jump/apex.png)

*apex* · 73 draw calls · 220783 triangles · clock 15.02 · clear

![landing](p7-jump/landing.png)

*landing* · 83 draw calls · 231835 triangles · clock 15.03 · clear

Player at end: mode foot, (-476, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the hips drop before take-off
- ok: the lower foot is at least 45 cm up at the top
- ok: one knee drives above the other
- ok: the knees give on landing

### p7-punch

A punch from 1.3 m: the step in, the fist on the face, the flinch and the step back.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![wind-up](p7-punch/wind-up.png)

*wind-up* · 96 draw calls · 253853 triangles · clock 15.01 · clear

![contact](p7-punch/contact.png)

*contact* · 74 draw calls · 230217 triangles · clock 15.01 · clear

![flinch](p7-punch/flinch.png)

*flinch* · 84 draw calls · 241247 triangles · clock 15.01 · clear

![after](p7-punch/after.png)

*after* · 75 draw calls · 230485 triangles · clock 15.02 · clear

Player at end: mode foot, (-476, -121.47), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: the fist is within 15 cm of the face on the contact frame
- ok: the head snaps back
- ok: and the victim gives ground

### p7-door

Getting into a parked car: the door stands open while the player is at it.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![door](p7-door/door.png)

*door* · 108 draw calls · 250194 triangles · clock 15.05 · clear

Player at end: mode driving, (-477.5, -124), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the door is more than 40 degrees open
- ok: during the entry
- ok: and shuts behind them

### p7-bail

Rolling out of a moving car: head and limbs stay apart.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![roll-1](p7-bail/roll-1.png)

*roll-1* · 111 draw calls · 261827 triangles · clock 15.05 · clear

![roll-2](p7-bail/roll-2.png)

*roll-2* · 91 draw calls · 243011 triangles · clock 15.05 · clear

Player at end: mode exiting, (-473.88, -133.07), 9.9 km/h, health 100, wanted 0, on Marine Drive.

- ok: the head is clear of the body
- ok: a leg trails
- ok: nothing sinks into the road

### p7-cover

Behind a parked car, crouched and firing: the body stays outside the panels.

URL: `/?manual=1&traffic=0&peds=0&time=15&weather=clear&pos=-476,-120,0&hud=0&mute=1&nosave=1`

![crouched](p7-cover/crouched.png)

*crouched* · 289 draw calls · 495236 triangles · clock 15.02 · clear

![firing](p7-cover/firing.png)

*firing* · 250 draw calls · 485378 triangles · clock 15.03 · clear

Player at end: mode foot, (-477.55, -130), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: in cover
- ok: every joint is at least 12 cm outside the panels

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 182 draw calls · 497452 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 363 draw calls · 714765 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 181 draw calls · 497164 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 287 draw calls · 622190 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 181 draw calls · 497164 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 355 draw calls · 863750 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 183 draw calls · 498228 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 405 draw calls · 925654 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 182 draw calls · 498408 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 290 draw calls · 620920 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 346 draw calls · 867917 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 367 draw calls · 670759 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 276 draw calls · 760011 triangles · clock 20.00 · haze

Player at end: mode driving, (179.69, -531.27), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 329 draw calls · 730017 triangles · clock 20.00 · haze

Player at end: mode foot, (74.45, 216.79), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 250 draw calls · 709516 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 213 draw calls · 631979 triangles · clock 19.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 2, on grass.

- ok: pistol, shotgun and rifle all hit and hurt a person 12 m away
- ok: rates of fire differ: rifle > pistol > shotgun
- ok: an empty clip reloads by itself
- ok: punches land
- ok: an explosion damages vehicles nearby

### combat-shots-visual

Muzzle flash, tracers, aiming HUD and a hostile person, seen from beside the player.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20.5&pos=-178,120,90&mute=1&nosave=1`

![firing](combat-shots-visual/firing.png)

*firing* · 173 draw calls · 568993 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 179 draw calls · 483725 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 90, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 166 draw calls · 450121 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 189 draw calls · 655185 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.45, 549.49), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 188 draw calls · 516943 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 122 draw calls · 447638 triangles · clock 20.00 · haze

Player at end: mode driving, (-42.51, 744.79), 0 km/h, health 100, wanted 0, on Colaba Market Road.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 150 draw calls · 591316 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 172 draw calls · 651328 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 417 draw calls · 930310 triangles · clock 21.50 · haze

Player at end: mode driving, (27.61, 130.31), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: three rivals, and they are racing
- ok: winning pays the prize

### races-routes

All three race routes: rivals complete a good part of each without help.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=regal&time=21&mute=1&nosave=1`

Player at end: mode foot, (36.87, 486.28), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: on every route at least two rivals reach the finish

### wasted

Health to zero: the screen, the fade, the hospital, the bill.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=churchgate&time=21&mute=1&nosave=1`

![wasted](wasted/wasted.png)

*wasted* · 297 draw calls · 487812 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 187 draw calls · 462436 triangles · clock 21.00 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 188 draw calls · 525604 triangles · clock 21.00 · haze

Player at end: mode foot, (64.47, 690.9), 0 km/h, health 100, wanted 0, on Colaba Causeway.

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

*hud-driving* · 272 draw calls · 1041815 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 278 draw calls · 1112357 triangles · clock 20.60 · clear

Player at end: mode driving, (0.73, -10.18), 8.5 km/h, health 72, wanted 0, on Mahatma Gandhi Road.

- ok: PLAY systems together cost under 1 ms per step

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 293 draw calls · 858937 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 151 draw calls · 675320 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 151 draw calls · 675320 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 151 draw calls · 675320 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 168 draw calls · 749966 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 147 draw calls · 677698 triangles · clock 21.00 · haze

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

*title* · 295 draw calls · 827965 triangles · clock 19.40 · haze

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

### driven-m1

Hot Tiffin driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1/en-route-0.png)

*en-route-0* · 247 draw calls · 859465 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 314 draw calls · 1119697 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 437 draw calls · 1046724 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.47, -81.47), 7.6 km/h, health 64.28070627146339, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 247 draw calls · 867009 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 276 draw calls · 906206 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 372 draw calls · 992673 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.11, -81.69), 5.9 km/h, health 70.9424258448969, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed2026

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed2026/en-route-0.png)

*en-route-0* · 211 draw calls · 746273 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed2026/en-route-2.png)

*en-route-2* · 294 draw calls · 1088227 triangles · clock 20.00 · haze

![end](driven-m1-seed2026/end.png)

*end* · 213 draw calls · 750466 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.67, -75.48), 6.6 km/h, health 58.85625322793699, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m2

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2/en-route-0.png)

*en-route-0* · 199 draw calls · 755449 triangles · clock 20.00 · haze

![en-route-2](driven-m2/en-route-2.png)

*en-route-2* · 163 draw calls · 563879 triangles · clock 20.00 · haze

![end](driven-m2/end.png)

*end* · 337 draw calls · 913555 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.18, -81.57), 6.2 km/h, health 41.09792266280234, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed7

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed7/en-route-0.png)

*en-route-0* · 213 draw calls · 772819 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed7/en-route-2.png)

*en-route-2* · 265 draw calls · 817083 triangles · clock 20.00 · haze

![end](driven-m2-seed7/end.png)

*end* · 266 draw calls · 1009090 triangles · clock 20.00 · haze

Player at end: mode driving, (-313, -85.54), 4.8 km/h, health 77.1772, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed2026

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed2026/en-route-0.png)

*en-route-0* · 218 draw calls · 818682 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed2026/en-route-2.png)

*en-route-2* · 256 draw calls · 718618 triangles · clock 20.00 · haze

![end](driven-m2-seed2026/end.png)

*end* · 270 draw calls · 1012075 triangles · clock 20.00 · haze

Player at end: mode driving, (-312.99, -85.78), 7.6 km/h, health 43.560476368436014, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 342 draw calls · 1031683 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 305 draw calls · 1041220 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 238 draw calls · 959297 triangles · clock 20.00 · haze

Player at end: mode driving, (38.89, 170.73), 7.2 km/h, health 40.7980000000001, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed7

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed7/en-route-0.png)

*en-route-0* · 311 draw calls · 947993 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed7/en-route-2.png)

*en-route-2* · 245 draw calls · 928862 triangles · clock 20.00 · haze

![end](driven-m3-seed7/end.png)

*end* · 245 draw calls · 928862 triangles · clock 20.00 · haze

Player at end: mode driving, (38.92, 170.69), 5.1 km/h, health 65.68000000000012, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 310 draw calls · 1051603 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 242 draw calls · 912136 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 247 draw calls · 925009 triangles · clock 20.00 · haze

Player at end: mode driving, (38.91, 170.75), 7.2 km/h, health 57.100000000000115, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 221 draw calls · 945473 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 250 draw calls · 777292 triangles · clock 20.00 · haze

![end](driven-m4/end.png)

*end* · 187 draw calls · 667332 triangles · clock 20.00 · haze

Player at end: mode driving, (153.6, 696.37), 6.8 km/h, health 80.70249765393105, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 218 draw calls · 1046992 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 196 draw calls · 663137 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 196 draw calls · 612331 triangles · clock 20.00 · haze

Player at end: mode driving, (155.56, 693.34), 5.5 km/h, health 88.22795432320635, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 225 draw calls · 980222 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 178 draw calls · 572948 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 178 draw calls · 572948 triangles · clock 20.00 · haze

Player at end: mode driving, (153.92, 696.48), 7.7 km/h, health 90.87940000000025, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m5

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5/en-route-0.png)

*en-route-0* · 432 draw calls · 1193852 triangles · clock 20.00 · haze

![en-route-2](driven-m5/en-route-2.png)

*en-route-2* · 135 draw calls · 570882 triangles · clock 20.00 · haze

![end](driven-m5/end.png)

*end* · 324 draw calls · 911651 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.4, -81.49), 6.2 km/h, health 69.49540000000026, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed7

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed7/en-route-0.png)

*en-route-0* · 441 draw calls · 1200715 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed7/en-route-2.png)

*en-route-2* · 245 draw calls · 809747 triangles · clock 20.00 · haze

![end](driven-m5-seed7/end.png)

*end* · 332 draw calls · 925019 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.1, -81.52), 6 km/h, health 69.17880000000014, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed2026

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed2026/en-route-0.png)

*en-route-0* · 184 draw calls · 843795 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed2026/en-route-2.png)

*en-route-2* · 209 draw calls · 820985 triangles · clock 20.00 · haze

![end](driven-m5-seed2026/end.png)

*end* · 340 draw calls · 908259 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.73, -81.56), 6 km/h, health 69.50864347978853, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.3&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 238 draw calls · 433181 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 389 draw calls · 799862 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 389 draw calls · 799862 triangles · clock 20.00 · haze

Player at end: mode foot, (447.18, -257.18), 0 km/h, health 100, wanted 2, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

### train-service

The passenger's side of the trains: ticket, prompt wording, arrival toast. Uses the real trains when present, else a stand-in that follows the contract in 13.1.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](train-service/platform.png)

*platform* · 317 draw calls · 792529 triangles · clock 11.00 · clear

![arrived](train-service/arrived.png)

*arrived* · 274 draw calls · 771559 triangles · clock 11.00 · clear

Player at end: mode foot, (-300, -168), 0 km/h, health 100, wanted 0, on rail.

- ok: prompts name the line and the station
- ok: one ticket, ten rupees, charged once
- ok: arrival toasts at both ends

### sit-prompt

PEOPLE's prompt (sit, board) is drawn by the HUD, and a mission prompt still wins over it.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=18.5&weather=clear&pos=promenade&mute=1&nosave=1`

![sit-prompt](sit-prompt/sit-prompt.png)

*sit-prompt* · 95 draw calls · 222071 triangles · clock 18.50 · clear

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

*hud-1920x1080* · 248 draw calls · 841440 triangles · clock 20.00 · haze

![hud-1280x720](responsive/hud-1280x720.png)

*hud-1280x720* · 246 draw calls · 837943 triangles · clock 20.00 · haze

![hud-1024x768](responsive/hud-1024x768.png)

*hud-1024x768* · 224 draw calls · 786809 triangles · clock 20.00 · haze

![hud-640x360](responsive/hud-640x360.png)

*hud-640x360* · 278 draw calls · 905976 triangles · clock 20.00 · haze

![hud-600x900](responsive/hud-600x900.png)

*hud-600x900* · 222 draw calls · 766810 triangles · clock 20.00 · haze

![pause-600x900](responsive/pause-600x900.png)

*pause-600x900* · 223 draw calls · 780004 triangles · clock 20.00 · haze

![pause-640x360](responsive/pause-640x360.png)

*pause-640x360* · 252 draw calls · 846295 triangles · clock 20.00 · haze

![map-640x360](responsive/map-640x360.png)

*map-640x360* · 251 draw calls · 862559 triangles · clock 20.00 · haze

![map-1280x720](responsive/map-1280x720.png)

*map-1280x720* — station icons · 251 draw calls · 862559 triangles · clock 20.00 · haze

![ticket-640x360](responsive/ticket-640x360.png)

*ticket-640x360* · 248 draw calls · 854709 triangles · clock 20.00 · haze

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing off screen and nothing on top of anything else at any size

### train-ride

A real ride with key presses only: stand at an open doorway at Churchgate, press E, go out and back, press E.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![doorway](train-ride/doorway.png)

*doorway* · 246 draw calls · 474495 triangles · clock 11.00 · clear

![riding](train-ride/riding.png)

*riding* · 322 draw calls · 969144 triangles · clock 11.00 · clear

![arrival](train-ride/arrival.png)

*arrival* · 252 draw calls · 937565 triangles · clock 11.00 · clear

![got-off](train-ride/got-off.png)

*got-off* · 239 draw calls · 876704 triangles · clock 11.00 · clear

Player at end: mode foot, (-304.7, -189.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: aboard, the HUD names the train or its station, not a city district or road
- ok: E boards, the prompt names the fare, ten rupees are charged once
- ok: the arrival is announced and E gets off at the platform

### respawn-all

Every hospital and police station: respawn on a footpath, camera at full arm, street chip fresh.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![last-station](respawn-all/last-station.png)

*last-station* · 184 draw calls · 526490 triangles · clock 13.00 · haze

Player at end: mode foot, (160.76, -692.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all eight respawns stand on an open footpath
- ok: the camera has room behind the player
- ok: the street chip names the street the player is on

### vada-pav

Every vada pav stall sells: E, 20 rupees, +25 health.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&mute=1&nosave=1`

![stall](vada-pav/stall.png)

*stall* · 246 draw calls · 698837 triangles · clock 11.00 · clear

![map-icons](vada-pav/map-icons.png)

*map-icons* · 246 draw calls · 698825 triangles · clock 11.00 · clear

Player at end: mode foot, (-488.89, -40.39), 0 km/h, health 75.00000000000027, wanted 0, on Marine Drive.

- ok: at least eight stalls sell a vada pav for 20 rupees and +25 health

### combat-feel

Player hit feedback, recoil and the death sequence.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![player-hit](combat-feel/player-hit.png)

*player-hit* · 173 draw calls · 579075 triangles · clock 12.00 · clear

![death-1](combat-feel/death-1.png)

*death-1* · 180 draw calls · 558653 triangles · clock 12.00 · clear

![death-2](combat-feel/death-2.png)

*death-2* · 150 draw calls · 489081 triangles · clock 12.00 · clear

Player at end: mode dead, (-178, 120), 0 km/h, health 0, wanted 0, on grass.

- ok: recoil climbs and settles back

### combat-rifle

Aimed rifle fire at a hostile 12 m away: first round, hits to kill, recoil in degrees, stagger, hit marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![hit-marker](combat-rifle/hit-marker.png)

*hit-marker* · 176 draw calls · 600193 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 1, on grass.

- ok: the first aimed round lands at 12 m
- ok: the rifle kills in four hits or fewer
- ok: the sight climbs 2 to 5 degrees and comes back

### marker-near

Standing in, and 25 m from, the story marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&weather=clear&mute=1&nosave=1`

![in-ring](marker-near/in-ring.png)

*in-ring* · 210 draw calls · 525399 triangles · clock 20.00 · clear

![from-26m](marker-near/from-26m.png)

*from-26m* · 292 draw calls · 745158 triangles · clock 20.00 · clear

Player at end: mode foot, (-338.28, -78.95), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### combat-cover

Cover: crouch behind a parked car with Q, get shot at, lean out to aim, fire back.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![in-cover](combat-cover/in-cover.png)

*in-cover* · 164 draw calls · 656153 triangles · clock 16.00 · clear

![under-fire](combat-cover/under-fire.png)

*under-fire* · 163 draw calls · 686720 triangles · clock 16.00 · clear

![return-fire](combat-cover/return-fire.png)

*return-fire* · 168 draw calls · 720974 triangles · clock 16.00 · clear

Player at end: mode foot, (111.05, -261.66), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: Q takes cover behind the car

### combat-punch

Bare hands: the wind-up, the blow landing, the man going down.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![wind-up](combat-punch/wind-up.png)

*wind-up* · 204 draw calls · 716870 triangles · clock 16.00 · clear

![contact](combat-punch/contact.png)

*contact* · 181 draw calls · 681053 triangles · clock 16.00 · clear

![down](combat-punch/down.png)

*down* · 213 draw calls · 693918 triangles · clock 16.00 · clear

Player at end: mode foot, (118.79, -269.82), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the punch lands

### play-stars-5

Five beacons on the HUD while the player is still on his feet.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.5&peds=0.4&time=21&weather=clear&pos=churchgate&mute=1&nosave=1`

![stars-5](play-stars-5/stars-5.png)

*stars-5* · 376 draw calls · 949179 triangles · clock 21.00 · clear

Player at end: mode driving, (-268, -72), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: five stars and still at large

### out-cold-explosion

Killed by an explosion: the Out cold screen is dark and readable from the first frame.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=churchgate&mute=1&nosave=1`

![blast](out-cold-explosion/blast.png)

*blast* · 363 draw calls · 725325 triangles · clock 12.00 · clear

![out-cold](out-cold-explosion/out-cold.png)

*out-cold* · 310 draw calls · 671298 triangles · clock 12.00 · clear

Player at end: mode dead, (-268, -72), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

### shop-stock

Counter goods of the three kinds of kiosk, close up.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![food](shop-stock/food.png)

*food* · 185 draw calls · 498161 triangles · clock 11.00 · clear

![arms](shop-stock/arms.png)

*arms* · 231 draw calls · 617779 triangles · clock 11.00 · clear

![garage](shop-stock/garage.png)

*garage* · 116 draw calls · 329691 triangles · clock 11.00 · clear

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

### mission-m6_maproom-pass

Story mission The Man from the Map Room from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m6_maproom-start](mission-m6_maproom-pass/m6_maproom-start.png)

*m6_maproom-start* · 182 draw calls · 497452 triangles · clock 20.00 · haze

![m6_maproom-passed](mission-m6_maproom-pass/m6_maproom-passed.png)

*m6_maproom-passed* · 300 draw calls · 628091 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m6_maproom reaches PASSED
- ok: the fee is paid

### mission-m7_ice-pass

Story mission Eleven Blocks of Ice from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m7_ice-start](mission-m7_ice-pass/m7_ice-start.png)

*m7_ice-start* · 181 draw calls · 497164 triangles · clock 20.00 · haze

![m7_ice-passed](mission-m7_ice-pass/m7_ice-passed.png)

*m7_ice-passed* · 295 draw calls · 634791 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.96, -84.65), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m7_ice reaches PASSED
- ok: the fee is paid

### driven-m6

m6_maproom driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m6/en-route-0.png)

*en-route-0* · 223 draw calls · 869717 triangles · clock 20.00 · haze

![en-route-2](driven-m6/en-route-2.png)

*en-route-2* · 195 draw calls · 657677 triangles · clock 20.00 · haze

![end](driven-m6/end.png)

*end* · 365 draw calls · 982230 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.47, -81.93), 0 km/h, health 83.22432328879145, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports

### driven-m7

m7_ice driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=gateway&mute=1&nosave=1`

![en-route-0](driven-m7/en-route-0.png)

*en-route-0* · 473 draw calls · 1234991 triangles · clock 20.00 · haze

![en-route-2](driven-m7/en-route-2.png)

*en-route-2* · 276 draw calls · 815400 triangles · clock 20.00 · haze

![end](driven-m7/end.png)

*end* · 313 draw calls · 1022145 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.25, -81.47), -0.3 km/h, health 85.59566305819372, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports

### side-dabba

Side job Dabba Dash: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![offer](side-dabba/offer.png)

*offer* · 239 draw calls · 425327 triangles · clock 20.00 · haze

![under-way](side-dabba/under-way.png)

*under-way* · 277 draw calls · 681267 triangles · clock 20.00 · haze

![paid](side-dabba/paid.png)

*paid* · 350 draw calls · 672347 triangles · clock 20.00 · haze

Player at end: mode driving, (-319.75, 313.44), 0 km/h, health 100, wanted 0, on Madame Cama Road.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### side-sights

Side job The Scenic Fare: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![offer](side-sights/offer.png)

*offer* · 350 draw calls · 648894 triangles · clock 20.00 · haze

![under-way](side-sights/under-way.png)

*under-way* · 383 draw calls · 926357 triangles · clock 20.00 · haze

![paid](side-sights/paid.png)

*paid* · 301 draw calls · 550065 triangles · clock 20.00 · haze

Player at end: mode driving, (-468.33, -434.45), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### side-launch

Side job The Last Launch: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![offer](side-launch/offer.png)

*offer* · 424 draw calls · 750725 triangles · clock 20.00 · haze

![under-way](side-launch/under-way.png)

*under-way* · 161 draw calls · 559948 triangles · clock 20.00 · haze

![paid](side-launch/paid.png)

*paid* · 364 draw calls · 723707 triangles · clock 20.00 · haze

Player at end: mode driving, (228.18, 503.75), 0 km/h, health 100, wanted 0, on water.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### radio-stations

Ten stations rendered offline and measured: every pair differs in tone, rhythm or attack.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least eight stations, all sounding, none clipping hard
- ok: no two stations measure alike
- ok: eight or more genres

### radio-picker

The dial at the wheel (comma, full stop, N, 0) and the Radio page of the pause menu.

URL: `/?seed=1947&freeze=1&pos=flora&time=20&traffic=0.3&mute=1&nosave=1`

![dial](radio-picker/dial.png)

*dial* · 256 draw calls · 970892 triangles · clock 20.00 · haze

![picker](radio-picker/picker.png)

*picker* · 258 draw calls · 975348 triangles · clock 20.00 · haze

![radio-page](radio-picker/radio-page.png)

*radio-page* · 257 draw calls · 977516 triangles · clock 20.00 · haze

![people](radio-picker/people.png)

*people* · 258 draw calls · 977516 triangles · clock 20.00 · haze

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: . tunes up
- ok: , tunes down
- ok: N lists every station
- ok: 0 is off
- ok: a click on the page tunes in
- ok: the People page lists the cast
- ok: the HUD names the station

### indoor-ui

A pretend room set by the scenario: its name, a plaque, the counter, a hushed street, and back outside.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![plaque](indoor-ui/plaque.png)

*plaque* · 187 draw calls · 499154 triangles · clock 20.00 · haze

![counter](indoor-ui/counter.png)

*counter* · 327 draw calls · 762646 triangles · clock 20.00 · haze

Player at end: mode foot, (-25, 1), 0 km/h, health 46.999999999999886, wanted 0, on Veer Nariman Road.

- FAILED: the room is named, the road is not, the plaque reads
- ok: the counter opens the food menu under the room’s name
- ok: food is sold, and outside the district is back

- **GATE FAILED**: assert failed: the room is named, the road is not, the plaque reads (Cannot read properties of null (reading 'textContent')
eval (eval at <anonymous> (:1:21), <anonymous>:1:214))

### hud-names

One name at a time: no road plate under a district of the same name, a small pay slip at the wheel, a title card when somebody first speaks.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![marine-drive](hud-names/marine-drive.png)

*marine-drive* · 238 draw calls · 338870 triangles · clock 20.00 · haze

![slip](hud-names/slip.png)

*slip* · 236 draw calls · 405947 triangles · clock 20.00 · haze

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the road plate does not repeat the district
- ok: the slip covers under 9% of the screen and Savitri is introduced

### r-dawn

06:00 on the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=6&weather=clear&cam=-494,2.6,-180,2,2,60&mute=1&nosave=1`

![dawn](r-dawn/dawn.png)

*dawn* · 302 draw calls · 666093 triangles · clock 6.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-morning

09:00 at Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=9&weather=clear&cam=-34.4,5,49.1,35,-0.5,60&mute=1&nosave=1`

![morning](r-morning/morning.png)

*morning* · 321 draw calls · 961128 triangles · clock 9.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-noon

12:30 on the promenade, on foot.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12.5&weather=clear&mute=1&nosave=1`

![noon](r-noon/noon.png)

*noon* · 302 draw calls · 868624 triangles · clock 12.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-noon-cst

Noon at CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![noon-cst](r-noon-cst/noon-cst.png)

*noon-cst* · 249 draw calls · 1000020 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### r-dusk

The sea at the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](r-dusk/gateway-dusk.png)

*gateway-dusk* · 197 draw calls · 669433 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-sea-night

The Gateway at night: floodlit arch, its plaza and the water.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=21&weather=clear&cam=295.6,7,521.5,260,2.8,55&mute=1&nosave=1`

![gateway-night](r-sea-night/gateway-night.png)

*gateway-night* · 207 draw calls · 660509 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-rain-night

Wet road with traffic at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](r-rain-night/rain-night.png)

*rain-night* · 342 draw calls · 814078 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-rain-drive

A sedan in rain at Flora.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](r-rain-drive/rain-drive.png)

*rain-drive* · 278 draw calls · 1069316 triangles · clock 20.50 · rain

Player at end: mode driving, (-18.33, -3.25), 20 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-noon

Storm at noon on the Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm-noon](r-storm-noon/storm-noon.png)

*storm-noon* · 222 draw calls · 841020 triangles · clock 12.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-foot-lamp

The player on foot at night under a street lamp.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22&weather=clear&mute=1&nosave=1`

![foot-lamp](r-foot-lamp/foot-lamp.png)

*foot-lamp* · 281 draw calls · 836654 triangles · clock 22.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-drive-night

Headlights on a dry road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&veh=taxi&time=22&weather=clear&mute=1&nosave=1`

![drive-night](r-drive-night/drive-night.png)

*drive-night* · 295 draw calls · 799927 triangles · clock 22.00 · clear

Player at end: mode driving, (-480.16, -224.86), 24.6 km/h, health 100, wanted 0, on Marine Drive.

### r-explosion

An explosion at 0.1, 0.5 and 1.5 s, close up, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=17.6&weather=clear&manual=1&traffic=0&cam=-474,2.4,-60,0,2,60&mute=1&nosave=1`

![boom-early](r-explosion/boom-early.png)

*boom-early* · 264 draw calls · 496456 triangles · clock 17.60 · clear

![boom-mid](r-explosion/boom-mid.png)

*boom-mid* · 269 draw calls · 545044 triangles · clock 17.60 · clear

![boom-smoke](r-explosion/boom-smoke.png)

*boom-smoke* · 281 draw calls · 595078 triangles · clock 17.60 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-effects

Every small effect in a row: blood, dust, debris, sparks, fire, muzzle flash, decals.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&manual=1&traffic=0&cam=-474,1.4,-61,0,-6,60&mute=1&nosave=1`

![effects](r-effects/effects.png)

*effects* · 282 draw calls · 514534 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-wall

Bullet holes on a wall, 2.5 m from it, in daylight.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=11&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![wall](r-wall/wall.png)

*wall* · 150 draw calls · 582194 triangles · clock 11.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-programs

Every shader program alive, with the objects that use it.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=21&weather=rain&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-night

Storm at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-night/before.png)

*before* · 167 draw calls · 384323 triangles · clock 23.00 · storm

![flash](r-storm-night/flash.png)

*flash* · 223 draw calls · 822534 triangles · clock 23.00 · storm

![after](r-storm-night/after.png)

*after* · 227 draw calls · 830144 triangles · clock 23.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-storm-sea

Storm over the bay at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-sea/before.png)

*before* · 252 draw calls · 482916 triangles · clock 23.00 · storm

![flash](r-storm-sea/flash.png)

*flash* · 292 draw calls · 759930 triangles · clock 23.00 · storm

![after](r-storm-sea/after.png)

*after* · 293 draw calls · 768875 triangles · clock 23.00 · storm

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-tracers

Rifle fire crossing in front of the camera and from beside it, at dusk, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=haze&manual=1&traffic=0&mute=1&nosave=1`

![tracers](r-tracers/tracers.png)

*tracers* · 215 draw calls · 802352 triangles · clock 19.50 · haze

![tracers-2](r-tracers/tracers-2.png)

*tracers-2* · 190 draw calls · 733433 triangles · clock 19.50 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-explosion-night

The same explosion at night, where exposure is highest.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&manual=1&traffic=0&cam=-474,2.4,-54,0,2,60&mute=1&nosave=1`

![night-flash](r-explosion-night/night-flash.png)

*night-flash* · 282 draw calls · 517216 triangles · clock 21.50 · clear

![night-early](r-explosion-night/night-early.png)

*night-early* · 285 draw calls · 552311 triangles · clock 21.50 · clear

![night-mid](r-explosion-night/night-mid.png)

*night-mid* · 289 draw calls · 569664 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-close-day

Player close up by day: skin, cloth, contact shade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=9.5&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![face](r-close-day/face.png)

*face* · 151 draw calls · 281103 triangles · clock 9.50 · clear

![back](r-close-day/back.png)

*back* · 116 draw calls · 259996 triangles · clock 9.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-cars-street

Paint and glass in a street by day: the reflected skyline.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=taxi&time=10&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![car](r-cars-street/car.png)

*car* · 321 draw calls · 753908 triangles · clock 10.00 · clear

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 272 draw calls · 822043 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 166 draw calls · 673152 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 257 draw calls · 948061 triangles · clock 19.17 · haze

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

### social-strips

Eight moments of one stride, side on: a walk, a run, an old man, someone hurried.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![strip-walk](social-strips/strip-walk.png)

*strip-walk* · 222 draw calls · 397860 triangles · clock 17.00 · clear

![strip-run](social-strips/strip-run.png)

*strip-run* · 273 draw calls · 668882 triangles · clock 17.00 · clear

![strip-old](social-strips/strip-old.png)

*strip-old* · 223 draw calls · 428932 triangles · clock 17.00 · clear

![strip-sari](social-strips/strip-sari.png)

*strip-sari* · 206 draw calls · 408174 triangles · clock 17.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### social-feet

A foot on the ground stays put, knees only bend one way, and turning on the spot is done in steps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: a planted foot moves less than 3 cm a frame
- ok: no knee bends backwards and no joint is NaN
- ok: a turn on the spot steps round with one foot always planted

### social-talk

Walk up, press G: they stop and face him; asking the way sets a route, a rumour a marker; insults are remembered.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![talk-open](social-talk/talk-open.png)

*talk-open* · 217 draw calls · 384464 triangles · clock 17.03 · clear

![talk-mid](social-talk/talk-mid.png)

*talk-mid* · 217 draw calls · 401004 triangles · clock 17.04 · clear

Player at end: mode foot, (-494.19, -260.03), 4.5 km/h, health 100, wanted 0, on Marine Drive.

- ok: G opens a conversation
- ok: they turn to face him
- ok: 2 asks the way: a list of places, and the weapon is left alone
- ok: a route appears
- ok: a rumour puts a marker on the map
- ok: an insult sours them
- ok: choices are reported
- ok: a refused greeting ends it
- ok: walking away ends it

### social-threat

A weapon out: a timid man pays and runs.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![threat](social-threat/threat.png)

*threat* · 219 draw calls · 402092 triangles · clock 17.04 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: cash or flight
- ok: and it is over

### social-bribe

One star, four hundred rupees, and the constable saw nothing. No talk in a fight.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: he will talk at one star
- ok: the star is gone and it cost 400
- ok: nobody talks in a fight

### social-street

Friends stop to chat, a horn makes people jump, rain brings umbrellas out.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&manual=1&traffic=0&mute=1&nosave=1`

![chat](social-street/chat.png)

*chat* · 197 draw calls · 519063 triangles · clock 17.03 · clear

![rain](social-street/rain.png)

*rain* · 307 draw calls · 677964 triangles · clock 17.17 · storm

Player at end: mode foot, (-494.09, -259.93), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: two people stand chatting face to face
- ok: a horn makes them jump
- ok: umbrellas or covered heads
- ok: nobody has a NaN place
- ok: no more than 40 shader programs

### sound-engines

Every vehicle type rendered offline, at tick-over and near full revs: audible, clean, and measurably its own.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: every engine is audible at idle and at high revs
- ok: no engine clips, raw or through the master chain
- ok: the bus is the lowest engine on the road
- ok: auto and scooter are the thinnest engines at tick-over
- ok: the sports car screams well above the sedan
- ok: hatchback is thinner than the sedan, SUV deeper
- ok: the motorbike thumps beat by beat, the sedan purrs
- ok: no two types measure alike
- ok: every engine is louder working than idling
- ok: the types sit within 7 dB of each other

### sound-levels

The classes kept for newcomers, and engines against the radio.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: the spare classes are audible and clean
- ok: cruising engines sit under the middling station (what the ear counts: above 175 Hz)

### sound-horns

The horn of every type, held as a driver would, and the one-shot traffic uses.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: every horn sounds, held and as a one-shot, and none clips
- ok: the bus has the lowest horn on the road
- ok: every road type has its own pitch
- ok: scooter above taxi above SUV; sports car above sedan
- ok: the auto's bulb is squeezed again and again; the car's horn holds
- ok: traffic honks with the same horn the player holds

### sound-unknown

Types and weapons nobody wrote a sound for get one from their numbers.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: every made-up type has an audible, clean engine and horn
- ok: the class follows from the numbers
- ok: an unknown supercar revs higher and harder than the sports car
- ok: an unknown heavy vehicle is a diesel, below a plain car
- ok: the sounds were rendered
- ok: weapon ids find the sound of their class; nonsense stays silent
- ok: every weapon class sounds and none clips

### sound-driving

Load, gears, lift-off, damage, tyres, wind, scrape, doors and starters, each measured offline.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sounds were rendered
- ok: throttle open is louder and brighter than throttle shut
- ok: the note drops with the revs after an upshift
- ok: the sports car crackles when the throttle is shut; the sedan does not
- ok: reverse gear whines
- ok: a wrecked engine misses beats and rattles
- ok: the note of a burning car climbs before it blows
- ok: tyres screech when they slide, and much less in the wet
- ok: the bus squeals to a stop
- ok: coming at you is higher than going away
- ok: wind and tyres rise with speed; wet and sand sound different
- ok: metal grinds along a wall; a moving train is louder than a standing one
- ok: every impact, door, starter and air sound is heard and none clips
- ok: thud below crunch below glass
- ok: nothing in the driving mix runs away

### sound-live

A live audio graph (the browser is muted, not the game): each vehicle entered gets its own voice, starter and shut-down.

URL: `/?seed=5&pos=marine_n&time=13&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-457.55, -213.47), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: a live AudioContext is running
- ok: the sounds were rendered
- ok: entering each type sets the player's voice to that type
- ok: each one is started, runs, and is switched off again
- ok: starters fit the vehicle
- ok: the pool stays at six voices

### sound-drive

Thirty seconds through Marine Drive traffic with the sound on: traffic voices carry their own types, the pool never grows, frames stay cheap.

URL: `/?seed=11&pos=marine_n&time=13&mute=1&nosave=1`

Player at end: mode driving, (-481.99, -478.25), 38.4 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sound ran all the way
- ok: the voice pool stays at six for the whole drive
- ok: the player's engine always has a voice
- ok: traffic is heard, three or more types, each with its own engine
- ok: the player's engine is always louder than any one in traffic
- ok: passing vehicles shift in pitch

### sound-events

Doors, walls, air brakes, fire: the right one-shot at the right moment.

URL: `/?seed=5&pos=marine_n&time=13&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-487.12, -246.28), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: door opens, door shuts, the engine is started
- ok: sliding along a wall grinds
- ok: the handbrake makes the tyres screech
- ok: the bus hisses: doors, then brakes when it stops
- ok: a burning car whistles and pings faster until it blows

### tr-local-ride

By keys: from the street through Churchgate's hall to the platform, in at a doorway, to Marine Lines, up the stairs and out.

URL: `/?manual=1&pos=churchgate&time=12&traffic=0&peds=0&weather=clear&mute=1&nosave=1`

![street](tr-local-ride/street.png)

*street* · 262 draw calls · 357888 triangles · clock 12.01 · clear

![concourse](tr-local-ride/concourse.png)

*concourse* · 230 draw calls · 583385 triangles · clock 12.15 · clear

![platform](tr-local-ride/platform.png)

*platform* · 311 draw calls · 1051863 triangles · clock 16.46 · clear

![riding](tr-local-ride/riding.png)

*riding* · 231 draw calls · 885881 triangles · clock 17.13 · clear

![marinelines-inside](tr-local-ride/marinelines-inside.png)

*marinelines-inside* · 190 draw calls · 884007 triangles · clock 17.78 · clear

![marinelines-platform](tr-local-ride/marinelines-platform.png)

*marinelines-platform* · 330 draw calls · 1285434 triangles · clock 17.79 · clear

![marinelines-street](tr-local-ride/marinelines-street.png)

*marinelines-street* · 105 draw calls · 385433 triangles · clock 18.16 · clear

Player at end: mode foot, (-430.45, -661.28), 7.6 km/h, health 100, wanted 0, on Princess Street.

- ok: walks through the hall, buys a return at the window, reaches the platform
- ok: steps in through the open doorway without a key, on the ticket
- ok: gets off on the Marine Lines platform, down in the cutting
- ok: climbs the stairs, crosses the deck and stands in the street
- ok: train:arrive events carry kind and station

### tr-local-jump

Space jumps off a moving local: slow is free, fast hurts, and a checker fines a rider without a ticket.

URL: `/?manual=1&pos=churchgate&time=9&traffic=0&peds=0&weather=clear&mute=1&nosave=1`

Player at end: mode foot, (-304.4, -314.15), 0 km/h, health 69, wanted 0, on plaza.

- ok: a jump at walking pace costs nothing
- ok: a jump at speed hurts
- ok: the checker takes the fine

### tr-metro-ride

By keys: down at Churchgate, tap in, ride one stop to Hutatma Chowk, tap out, come up at that entrance.

URL: `/?manual=1&pos=churchgate&time=12&traffic=0&peds=0&weather=clear&mute=1&nosave=1`

![entrance-day](tr-metro-ride/entrance-day.png)

*entrance-day* · 136 draw calls · 271818 triangles · clock 12.01 · clear

![metro-concourse](tr-metro-ride/metro-concourse.png)

*metro-concourse* · 20 draw calls · 46890 triangles · clock 12.09 · clear

![metro-platform](tr-metro-ride/metro-platform.png)

*metro-platform* · 29 draw calls · 172504 triangles · clock 12.31 · clear

![metro-tunnel](tr-metro-ride/metro-tunnel.png)

*metro-tunnel* · 32 draw calls · 248842 triangles · clock 12.69 · clear

![metro-arrive](tr-metro-ride/metro-arrive.png)

*metro-arrive* · 33 draw calls · 273532 triangles · clock 12.98 · clear

![metro-street](tr-metro-ride/metro-street.png)

*metro-street* · 206 draw calls · 608717 triangles · clock 13.12 · clear

Player at end: mode foot, (16, 18), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: refused while wanted; E at the entrance goes down
- ok: the gate opens to a tap and a train comes
- ok: one stop, twenty rupees, up at that station's own entrance
- ok: events carry kind metro

### tr-metro-street-night

The five entrances: clear of the road, signs lit at night.

URL: `/?manual=1&pos=churchgate&time=21&traffic=0.3&peds=0.3&weather=clear&mute=1&nosave=1`

![night-cuffe](tr-metro-street-night/night-cuffe.png)

*night-cuffe* · 201 draw calls · 717672 triangles · clock 21.01 · clear

![night-vidhan](tr-metro-street-night/night-vidhan.png)

*night-vidhan* · 186 draw calls · 485902 triangles · clock 21.02 · clear

![night-churchgate](tr-metro-street-night/night-churchgate.png)

*night-churchgate* · 223 draw calls · 676498 triangles · clock 21.04 · clear

![night-hutatma](tr-metro-street-night/night-hutatma.png)

*night-hutatma* · 319 draw calls · 815177 triangles · clock 21.05 · clear

![night-csmt](tr-metro-street-night/night-csmt.png)

*night-csmt* · 372 draw calls · 898718 triangles · clock 21.06 · clear

Player at end: mode foot, (199, -412), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: cuffe: off the road, not blocked
- ok: vidhan: off the road, not blocked
- ok: churchgate: off the road, not blocked
- ok: hutatma: off the road, not blocked
- ok: csmt: off the road, not blocked

### tr-cst-walk

The platforms at CST can be reached on foot from the street, and the hall looks right.

URL: `/?manual=1&pos=cst&time=17&traffic=0&peds=0.3&weather=clear&mute=1&nosave=1`

![cst-platform](tr-cst-walk/cst-platform.png)

*cst-platform* · 235 draw calls · 565118 triangles · clock 17.01 · clear

Player at end: mode foot, (252.4, -506), 0 km/h, health 100, wanted 0, on plaza.

- ok: a walkable way from the street to the first CST platform

### cam7-wall

Back to the Churchgate station wall.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&mute=1&nosave=1`

![behind](cam7-wall/behind.png)

*behind* · 285 draw calls · 664248 triangles · clock 16.00 · clear

![turn-4](cam7-wall/turn-4.png)

*turn-4* · 232 draw calls · 602432 triangles · clock 16.00 · clear

![turn-8](cam7-wall/turn-8.png)

*turn-8* · 118 draw calls · 470571 triangles · clock 16.00 · clear

Player at end: mode foot, (-291, -142.32), 0 km/h, health 100, wanted 0, on block.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-lane

In a lane 1.8 m wide between two buildings.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&mute=1&nosave=1`

![behind](cam7-lane/behind.png)

*behind* · 326 draw calls · 610941 triangles · clock 16.00 · clear

![turn-4](cam7-lane/turn-4.png)

*turn-4* · 239 draw calls · 637185 triangles · clock 16.00 · clear

![turn-8](cam7-lane/turn-8.png)

*turn-8* · 178 draw calls · 502374 triangles · clock 16.00 · clear

Player at end: mode foot, (347.9, -172), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-cafe

Behind the cashier in the café.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&inside=cafe&mute=1&nosave=1`

![behind](cam7-cafe/behind.png)

*behind* · 24 draw calls · 115220 triangles · clock 16.00 · clear

![turn-4](cam7-cafe/turn-4.png)

*turn-4* · 29 draw calls · 144046 triangles · clock 16.00 · clear

![turn-8](cam7-cafe/turn-8.png)

*turn-8* · 23 draw calls · 109260 triangles · clock 16.00 · clear

Player at end: mode foot, (3996.6, -1.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-platform

On the first CST platform, between the hall and the train.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&mute=1&nosave=1`

![behind](cam7-platform/behind.png)

*behind* · 323 draw calls · 638669 triangles · clock 16.00 · clear

![turn-4](cam7-platform/turn-4.png)

*turn-4* · 208 draw calls · 720164 triangles · clock 16.00 · clear

![turn-8](cam7-platform/turn-8.png)

*turn-8* · 324 draw calls · 809008 triangles · clock 16.00 · clear

Player at end: mode foot, (252.4, -506), 0 km/h, health 100, wanted 0, on plaza.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-coach

Aboard a local, in the doorway. Seats, straps and rails hide some of the figure; the coach is full of them.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=12&freeze=1&pos=churchgate&mute=1&nosave=1`

![behind](cam7-coach/behind.png)

*behind* · 231 draw calls · 704036 triangles · clock 12.00 · clear

![turn-4](cam7-coach/turn-4.png)

*turn-4* · 239 draw calls · 916856 triangles · clock 12.00 · clear

![turn-8](cam7-coach/turn-8.png)

*turn-8* · 311 draw calls · 965867 triangles · clock 12.00 · clear

Player at end: mode train, (-305.98, -189.72), 0 km/h, health 100, wanted 0, on rail.

- ok: nothing drawn between the lens and the chest at 9 of 12 turns
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.45 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### cam7-metro

Aboard the metro in the tunnel.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&freeze=1&inside=metro-churchgate&mute=1&nosave=1`

![behind](cam7-metro/behind.png)

*behind* · 32 draw calls · 218780 triangles · clock 16.00 · clear

![turn-4](cam7-metro/turn-4.png)

*turn-4* · 32 draw calls · 249322 triangles · clock 16.00 · clear

![turn-8](cam7-metro/turn-8.png)

*turn-8* · 32 draw calls · 233854 triangles · clock 16.00 · clear

Player at end: mode foot, (4882.38, -6.7), 0 km/h, health 100, wanted 0, on plaza.

- ok: nothing drawn between the lens and the chest at any turn
- ok: at least 0.85 of the figure inside the frame at every turn
- ok: at least 0.85 of it unhidden at every turn
- ok: no surface against the lens, and the figure never fills the frame

### hud7-street

On foot: hints, notices, talk, a prompt beside a taxi, speech, place names.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=promenade&mute=1&nosave=1`

![talk](hud7-street/talk.png)

*talk* · 222 draw calls · 418829 triangles · clock 20.00 · clear

![speech](hud7-street/speech.png)

*speech* · 208 draw calls · 396239 triangles · clock 20.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: talk menu, speech and prompt were on screen
- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-job

A job card, the wheel, the radio, wanted, a paid ticket with speech, a gun.

URL: `/?manual=1&seed=1947&traffic=0.3&peds=0.3&weather=clear&time=20&freeze=1&pos=churchgate&mute=1&nosave=1`

![card](hud7-job/card.png)

*card* · 336 draw calls · 831255 triangles · clock 20.00 · clear

![wanted](hud7-job/wanted.png)

*wanted* · 251 draw calls · 940990 triangles · clock 20.00 · clear

![ticket](hud7-job/ticket.png)

*ticket* · 277 draw calls · 965850 triangles · clock 20.00 · clear

Player at end: mode foot, (-298.03, -80.62), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: card, dial, ticket and speed fan were on screen
- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-small

The same in a small 4:3 window.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=churchgate&mute=1&nosave=1`

![small](hud7-small/small.png)

*small* · 176 draw calls · 572419 triangles · clock 20.00 · clear

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no two HUD elements overlap and none leaves the screen
- ok: at most three panels at any moment

### hud7-map

Names stay on the sheet of the full map.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=20&freeze=1&pos=promenade&mute=1&nosave=1`

![full-map](hud7-map/full-map.png)

*full-map* · 227 draw calls · 320331 triangles · clock 20.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no name is cut off by an edge

### view-map-overview

The whole map from above, north up.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=18&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![overview](view-map-overview/overview.png)

*overview* · 332 draw calls · 1023213 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 329 draw calls · 549783 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 314 draw calls · 921590 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 364 draw calls · 868968 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 219 draw calls · 744753 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 312 draw calls · 935767 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 258 draw calls · 1013180 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 328 draw calls · 903296 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 355 draw calls · 1054150 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 224 draw calls · 771633 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 166 draw calls · 713916 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 285 draw calls · 1072507 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 218 draw calls · 925994 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 314 draw calls · 808848 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 212 draw calls · 953917 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 323 draw calls · 926238 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 371 draw calls · 895839 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-499,4.5,-330,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 136 draw calls · 533620 triangles · clock 22.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-causeway

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![w-causeway](w-causeway/w-causeway.png)

*w-causeway* · 211 draw calls · 962963 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### w-bmc

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=19&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![w-bmc](w-bmc/w-bmc.png)

*w-bmc* · 320 draw calls · 877716 triangles · clock 19.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-storm

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=storm&cam=-476,2.2,60,352,2,62&mute=1&nosave=1`

![w-storm](w-storm/w-storm.png)

*w-storm* · 333 draw calls · 806517 triangles · clock 21.50 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-highcourt

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.6&weather=clear&cam=-178.9,6,77.3,82,4.8,62&mute=1&nosave=1`

![w-highcourt](w-highcourt/w-highcourt.png)

*w-highcourt* · 241 draw calls · 733754 triangles · clock 17.60 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.2&weather=clear&cam=438,34,-480,62,-12,62&mute=1&nosave=1`

![w-docks](w-docks/w-docks.png)

*w-docks* · 75 draw calls · 280961 triangles · clock 18.20 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=18.4&weather=clear&cam=-290,14,-150,350,-8,62&mute=1&nosave=1`

![w-rail](w-rail/w-rail.png)

*w-rail* · 274 draw calls · 828120 triangles · clock 18.40 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-taj

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=19.3&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![w-taj](w-taj/w-taj.png)

*w-taj* · 266 draw calls · 729192 triangles · clock 19.30 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-gateway

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.6&weather=clear&cam=142.1,3,522,105,8,62&mute=1&nosave=1`

![w-gateway](w-gateway/w-gateway.png)

*w-gateway* · 194 draw calls · 883867 triangles · clock 18.60 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-play

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=rain&mute=1&nosave=1`

![w-play](w-play/w-play.png)

*w-play* · 234 draw calls · 940736 triangles · clock 19.50 · rain

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: spawn points, surfaces, edges and landmarks are registered

### w-low

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=27.8&weather=clear&q=low&mute=1&nosave=1`

![w-low](w-low/w-low.png)

*w-low* · 226 draw calls · 849545 triangles · clock 3.80 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-med

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.3&weather=clear&q=med&mute=1&nosave=1`

![w-med](w-med/w-med.png)

*w-med* · 381 draw calls · 1099456 triangles · clock 17.30 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-day](c2-causeway-day/c2-causeway-day.png)

*c2-causeway-day* · 199 draw calls · 882635 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=39,1.7,540,270,3,60&mute=1&nosave=1`

![c2-causeway-shop](c2-causeway-shop/c2-causeway-shop.png)

*c2-causeway-shop* · 203 draw calls · 822208 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-night](c2-causeway-night/c2-causeway-night.png)

*c2-causeway-night* · 203 draw calls · 931977 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-dn-road

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=62,1.75,-118,28,4,64&mute=1&nosave=1`

![c2-dn-road](c2-dn-road/c2-dn-road.png)

*c2-dn-road* · 293 draw calls · 955679 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-fort-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-60,1.7,-14,350,4,62&mute=1&nosave=1`

![c2-fort-shop](c2-fort-shop/c2-fort-shop.png)

*c2-fort-shop* · 379 draw calls · 1106333 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-marine

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-484,3,60,30,6,62&mute=1&nosave=1`

![c2-marine](c2-marine/c2-marine.png)

*c2-marine* · 377 draw calls · 1017979 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-wankhede

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-500,4,-250,30,5,64&mute=1&nosave=1`

![c2-wankhede](c2-wankhede/c2-wankhede.png)

*c2-wankhede* · 352 draw calls · 940318 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-oval

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=12&weather=clear&cam=-215,2.2,200,30,-2,64&mute=1&nosave=1`

![c2-oval](c2-oval/c2-oval.png)

*c2-oval* · 336 draw calls · 798236 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### c2-churchgate-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![c2-churchgate-rail](c2-churchgate-rail/c2-churchgate-rail.png)

*c2-churchgate-rail* · 305 draw calls · 882676 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-cst-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=262,2.9,-505,0,-2,66&mute=1&nosave=1`

![c2-cst-rail](c2-cst-rail/c2-cst-rail.png)

*c2-cst-rail* · 241 draw calls · 890924 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c2-docks](c2-docks/c2-docks.png)

*c2-docks* · 100 draw calls · 357214 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c2-regal

URL: `/?seed=1947&freeze=1&hud=0&pos=regal&time=12&weather=clear&cam=32,7,440,0,-12,64&mute=1&nosave=1`

![c2-regal](c2-regal/c2-regal.png)

*c2-regal* · 407 draw calls · 1033835 triangles · clock 12.00 · clear

Player at end: mode foot, (29.5, 371.92), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### c2-jetty

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=206,4.5,496,60,-10,66&mute=1&nosave=1`

![c2-jetty](c2-jetty/c2-jetty.png)

*c2-jetty* · 172 draw calls · 696361 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-690,4,-862,200,-8,64&mute=1&nosave=1`

![c2-chowpatty](c2-chowpatty/c2-chowpatty.png)

*c2-chowpatty* · 214 draw calls · 498739 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-bazaar

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=16&weather=clear&cam=40.5,1.7,556,215,-4,64&mute=1&nosave=1`

![c2-bazaar](c2-bazaar/c2-bazaar.png)

*c2-bazaar* · 186 draw calls · 734307 triangles · clock 16.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-jetty-close

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=213,2.4,506,75,-10,64&mute=1&nosave=1`

![c2-jetty-close](c2-jetty-close/c2-jetty-close.png)

*c2-jetty-close* · 98 draw calls · 441565 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-wet

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=rain&cam=-489,2,-120,350,-4,62&mute=1&nosave=1`

![c2-wet](c2-wet/c2-wet.png)

*c2-wet* · 294 draw calls · 678646 triangles · clock 20.50 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-sea

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=216,9,520,95,-6,62&mute=1&nosave=1`

![c2-sea](c2-sea/c2-sea.png)

*c2-sea* · 87 draw calls · 304031 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-vadapav

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=45.6,1.75,-130.4,113,-6,58&mute=1&nosave=1`

![c2-vadapav](c2-vadapav/c2-vadapav.png)

*c2-vadapav* · 202 draw calls · 969326 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-spawn

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&mute=1&nosave=1`

![c2-spawn](c2-spawn/c2-spawn.png)

*c2-spawn* · 192 draw calls · 798898 triangles · clock 12.00 · clear

![c2-spawn-b](c2-spawn/c2-spawn-b.png)

*c2-spawn-b* · 216 draw calls · 861794 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c3-sea-top

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-900,320,-100,180,-60,60&mute=1&nosave=1`

![c3-sea-top](c3-sea-top/c3-sea-top.png)

*c3-sea-top* · 65 draw calls · 219168 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-oval-top

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-215,190,140,0,-75,60&mute=1&nosave=1`

![c3-oval-top](c3-oval-top/c3-oval-top.png)

*c3-oval-top* · 112 draw calls · 467856 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c3-ballard

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=362,14,-392,330,-14,64&mute=1&nosave=1`

![c3-ballard](c3-ballard/c3-ballard.png)

*c3-ballard* · 297 draw calls · 839252 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-ships

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=640,14,-640,300,-3,62&mute=1&nosave=1`

![c3-ships](c3-ships/c3-ships.png)

*c3-ships* · 210 draw calls · 334684 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-dock-night

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=21&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c3-dock-night](c3-dock-night/c3-dock-night.png)

*c3-dock-night* · 103 draw calls · 338978 triangles · clock 21.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-marine-lanes

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-500,60,-60,20,-35,62&mute=1&nosave=1`

![c3-marine-lanes](c3-marine-lanes/c3-marine-lanes.png)

*c3-marine-lanes* · 340 draw calls · 916260 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c3-causeway-night](c3-causeway-night/c3-causeway-night.png)

*c3-causeway-night* · 229 draw calls · 993147 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c4-overview

The whole map by day: lane grid, varied blocks, natural shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![c4-overview](c4-overview/c4-overview.png)

*c4-overview* · 324 draw calls · 1002644 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-girgaon-top

Girgaon blocks from the air.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=10&weather=clear&cam=-330,200,-640,20,-45,60&mute=1&nosave=1`

![c4-girgaon-top](c4-girgaon-top/c4-girgaon-top.png)

*c4-girgaon-top* · 169 draw calls · 457134 triangles · clock 10.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c4-colaba-shore

Colaba west shore: rocks, mud and mangroves.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=15&weather=clear&cam=-420,120,760,60,-28,62&mute=1&nosave=1`

![c4-colaba-shore](c4-colaba-shore/c4-colaba-shore.png)

*c4-colaba-shore* · 228 draw calls · 423113 triangles · clock 15.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c4-gateway-dusk

Sea off the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320,9,517,280,0,55&mute=1&nosave=1`

![c4-gateway-dusk](c4-gateway-dusk/c4-gateway-dusk.png)

*c4-gateway-dusk* · 234 draw calls · 802973 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c4-rail

Railway corridor from a bridge.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,7,-160,355,-8,62&mute=1&nosave=1`

![c4-rail](c4-rail/c4-rail.png)

*c4-rail* · 279 draw calls · 913623 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-junction

Junction aprons and markings.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-262,17,-52,75,-34,62&mute=1&nosave=1`

![c4-junction](c4-junction/c4-junction.png)

*c4-junction* · 249 draw calls · 884857 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-trees

Street trees and median planting at eye level.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-479,2.4,-60,40,4,62&mute=1&nosave=1`

![c4-trees](c4-trees/c4-trees.png)

*c4-trees* · 393 draw calls · 1079094 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c4-forecourt

CST side forecourt that held a lone tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=13.5&weather=clear&cam=330,9,-395,200,-10,62&mute=1&nosave=1`

![c4-forecourt](c4-forecourt/c4-forecourt.png)

*c4-forecourt* · 312 draw calls · 1058017 triangles · clock 13.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c4-train-window-cut

Eye of a passenger in the cutting: banks and city, not a wall.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-414,-3.5,-694,61,6,62&mute=1&nosave=1`

![c4-train-window-cut](c4-train-window-cut/c4-train-window-cut.png)

*c4-train-window-cut* · 243 draw calls · 805827 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-train-window-flat

Passenger eye on the level, looking across the fence.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,2.5,-440,60,3,62&mute=1&nosave=1`

![c4-train-window-flat](c4-train-window-flat/c4-train-window-flat.png)

*c4-train-window-flat* · 285 draw calls · 927197 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-train-window-ramp

Passenger eye where the line drops into the cutting.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-350,-2,-584,40,5,62&mute=1&nosave=1`

![c4-train-window-ramp](c4-train-window-ramp/c4-train-window-ramp.png)

*c4-train-window-ramp* · 235 draw calls · 626116 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c5-marine-row

No two alike: the Marine Drive frontage from the bay.

URL: `/?seed=1947&freeze=1&hud=0&cam=-640,34,-130,95,-8,55&time=16&mute=1&nosave=1`

![c5-marine-row](c5-marine-row/c5-marine-row.png)

*c5-marine-row* · 239 draw calls · 540461 triangles · clock 16.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### c5-azad

Azad Maidan at eye level: railings, trees, goal posts, varied fronts behind.

URL: `/?seed=1947&freeze=1&hud=0&cam=-60,3,-420,250,4,60&time=10&mute=1&nosave=1`

![c5-azad](c5-azad/c5-azad.png)

*c5-azad* · 213 draw calls · 821311 triangles · clock 10.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### c5-shops-3am

Causeway after closing time: a few lit shops only.

URL: `/?seed=1947&freeze=1&hud=0&cam=46,2.6,470,170,2,60&time=3&mute=1&nosave=1`

![c5-shops-3am](c5-shops-3am/c5-shops-3am.png)

*c5-shops-3am* · 205 draw calls · 754586 triangles · clock 3.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### in-cafe-noon

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&mute=1`

![in-cafe-noon](in-cafe-noon/in-cafe-noon.png)

*in-cafe-noon* · 28 draw calls · 140116 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-3am

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=3&weather=clear&nosave=1&mute=1`

![in-cafe-3am](in-cafe-3am/in-cafe-3am.png)

*in-cafe-3am* · 28 draw calls · 140116 triangles · clock 3.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-storm

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=14&weather=storm&nosave=1&mute=1`

![in-cafe-storm](in-cafe-storm/in-cafe-storm.png)

*in-cafe-storm* · 28 draw calls · 140116 triangles · clock 14.00 · storm

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-counter

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&cam=4001.5,1.75,1.5,285,-6,62&mute=1`

![in-cafe-counter](in-cafe-counter/in-cafe-counter.png)

*in-cafe-counter* · 25 draw calls · 149508 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-tables

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&cam=3995,2.1,5.6,40,-10,65&mute=1`

![in-cafe-tables](in-cafe-tables/in-cafe-tables.png)

*in-cafe-tables* · 29 draw calls · 140228 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-cafe

Irani café: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-cafe-street](door-cafe/door-cafe-street.png)

*door-cafe-street* · 138 draw calls · 638612 triangles · clock 16.00 · clear

![door-cafe-walk](door-cafe/door-cafe-walk.png)

*door-cafe-walk* · 29 draw calls · 149894 triangles · clock 16.00 · clear

![door-cafe-out](door-cafe/door-cafe-out.png)

*door-cafe-out* · 269 draw calls · 834118 triangles · clock 16.00 · clear

Player at end: mode foot, (69.62, -123.5), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: prompt at the door
- ok: refused while wanted
- ok: E walks in
- ok: walls hold
- ok: prompt to leave
- ok: back at the door
- ok: no errors

### in-library-noon

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=12&weather=clear&nosave=1&mute=1`

![in-library-noon](in-library-noon/in-library-noon.png)

*in-library-noon* · 28 draw calls · 120916 triangles · clock 12.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-3am

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=3&weather=clear&nosave=1&mute=1`

![in-library-3am](in-library-3am/in-library-3am.png)

*in-library-3am* · 28 draw calls · 120916 triangles · clock 3.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-storm

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=14&weather=storm&nosave=1&mute=1`

![in-library-storm](in-library-storm/in-library-storm.png)

*in-library-storm* · 28 draw calls · 120916 triangles · clock 14.00 · storm

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-tables

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=12&weather=clear&nosave=1&cam=4225,2.8,11.5,325,-6,65&mute=1`

![in-library-tables](in-library-tables/in-library-tables.png)

*in-library-tables* · 28 draw calls · 120916 triangles · clock 12.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-library

Asiatic Library reading room: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-library-street](door-library/door-library-street.png)

*door-library-street* · 104 draw calls · 412384 triangles · clock 16.00 · clear

![door-library-walk](door-library/door-library-walk.png)

*door-library-walk* · 27 draw calls · 118774 triangles · clock 16.00 · clear

![door-library-out](door-library/door-library-out.png)

*door-library-out* · 132 draw calls · 628148 triangles · clock 16.00 · clear

Player at end: mode foot, (266.9, 12), 0 km/h, health 100, wanted 0, on block.

- ok: prompt at the door
- ok: refused while wanted
- ok: E walks in
- ok: walls hold
- ok: prompt to leave
- ok: back at the door
- ok: no errors

### in-museum-noon

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=12&weather=clear&nosave=1&mute=1`

![in-museum-noon](in-museum-noon/in-museum-noon.png)

*in-museum-noon* · 16 draw calls · 47754 triangles · clock 12.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-3am

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=3&weather=clear&nosave=1&mute=1`

![in-museum-3am](in-museum-3am/in-museum-3am.png)

*in-museum-3am* · 16 draw calls · 47754 triangles · clock 3.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-storm

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=14&weather=storm&nosave=1&mute=1`

![in-museum-storm](in-museum-storm/in-museum-storm.png)

*in-museum-storm* · 16 draw calls · 47754 triangles · clock 14.00 · storm

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-hall

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=12&weather=clear&nosave=1&cam=4447,2.6,8.6,322,-6,68&mute=1`

![in-museum-hall](in-museum-hall/in-museum-hall.png)

*in-museum-hall* · 16 draw calls · 47754 triangles · clock 12.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-museum

Museum hall, Kala Ghoda: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-museum-street](door-museum/door-museum-street.png)

*door-museum-street* · 140 draw calls · 676969 triangles · clock 16.00 · clear

![door-museum-walk](door-museum/door-museum-walk.png)

*door-museum-walk* · 16 draw calls · 47754 triangles · clock 16.00 · clear

![door-museum-out](door-museum/door-museum-out.png)

*door-museum-out* · 403 draw calls · 1015481 triangles · clock 16.00 · clear

Player at end: mode foot, (72.3, 300), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: prompt at the door
- ok: refused while wanted
- ok: E walks in
- ok: walls hold
- ok: prompt to leave
- ok: back at the door
- ok: no errors

### in-aquarium-noon

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&mute=1`

![in-aquarium-noon](in-aquarium-noon/in-aquarium-noon.png)

*in-aquarium-noon* · 35 draw calls · 123424 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-3am

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=3&weather=clear&nosave=1&mute=1`

![in-aquarium-3am](in-aquarium-3am/in-aquarium-3am.png)

*in-aquarium-3am* · 35 draw calls · 123424 triangles · clock 3.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-hall

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4656,2.2,7,40,-5,68&mute=1`

![in-aquarium-hall](in-aquarium-hall/in-aquarium-hall.png)

*in-aquarium-hall* · 34 draw calls · 88464 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-aquarium-street

Marine Drive Aquarium: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-aquarium-street](door-aquarium-street/door-aquarium-street.png)

*door-aquarium-street* · 255 draw calls · 790503 triangles · clock 16.00 · clear

![door-aquarium-walk](door-aquarium-street/door-aquarium-walk.png)

*door-aquarium-walk* · 34 draw calls · 143520 triangles · clock 16.00 · clear

![door-aquarium-out](door-aquarium-street/door-aquarium-out.png)

*door-aquarium-out* · 255 draw calls · 586802 triangles · clock 16.00 · clear

Player at end: mode foot, (-456.95, -560.04), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: prompt at the door
- ok: refused while wanted
- ok: E walks in
- ok: walls hold
- ok: prompt to leave
- ok: back at the door
- ok: no errors

### in-aquarium-west

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4661.5,1.7,2,275,-2,75&mute=1`

![in-aquarium-west](in-aquarium-west/in-aquarium-west.png)

*in-aquarium-west* · 34 draw calls · 91416 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-east

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4658.5,1.7,2,85,-2,75&mute=1`

![in-aquarium-east](in-aquarium-east/in-aquarium-east.png)

*in-aquarium-east* · 33 draw calls · 108560 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-sea

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4660,1.7,-3.5,0,3,75&mute=1`

![in-aquarium-sea](in-aquarium-sea/in-aquarium-sea.png)

*in-aquarium-sea* · 33 draw calls · 87562 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-aquarium-front

The aquarium door seen from the carriageway.

URL: `/?seed=1947&freeze=1&hud=0&time=19&weather=clear&traffic=0&peds=0.3&nosave=1&cam=-468,2.6,-560,78,3,60&mute=1`

![door-aquarium-front](door-aquarium-front/door-aquarium-front.png)

*door-aquarium-front* · 269 draw calls · 730776 triangles · clock 19.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the door stands on the land side pavement

### in-aquarium-fish-move

Marine Drive Aquarium: fish change place over two seconds and stay behind the glass.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&mute=1`

![in-aquarium-fish-a](in-aquarium-fish-move/in-aquarium-fish-a.png)

*in-aquarium-fish-a* · 35 draw calls · 123424 triangles · clock 12.00 · clear

![in-aquarium-fish-b](in-aquarium-fish-move/in-aquarium-fish-b.png)

*in-aquarium-fish-b* · 35 draw calls · 123424 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, with plaques and seats
- ok: every kind of fish has moved, and the swimmers by more than 15 cm
- ok: all of them inside a tank
- ok: no errors


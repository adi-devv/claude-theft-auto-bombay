# Capture index — captures/round-9/c

- Captured: 2027-01-02T00:47:24.161Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 253, failed gates: 6
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| full-m8-s1 | mansion8 | 347 | 1185699 | stepped | – | 4.695 | 45 | 174 | 0 | pass |
| full-m8-s7 | mansion8 | 346 | 980443 | stepped | – | 3.225 | 39 | 167 | 0 | pass |
| full-m9-s1 | mansion8 | 301 | 1014210 | stepped | – | 2.245 | 23 | 33 | 0 | pass |
| full-m9-s7 | mansion8 | 309 | 1045196 | stepped | – | 1.81 | 23 | 30 | 0 | pass |
| full-m10-s1 | mansion8 | 270 | 836502 | stepped | – | 2.742 | 20 | 125 | 0 | pass |
| full-m10-s7 | mansion8 | 266 | 875369 | stepped | – | 2.535 | 21 | 109 | 0 | pass |
| alt-m8-uniform | mansion8 | 347 | 958272 | stepped | – | 4.078 | 45 | 165 | 0 | pass |
| alt-m9-gate | mansion8 | 309 | 949655 | stepped | – | 1.8 | 24 | 35 | 0 | pass |
| alt-m9-servants | mansion8 | 308 | 803661 | stepped | – | 2.391 | 25 | 32 | 0 | pass |
| alt-m10-car | mansion8 | 310 | 780676 | stepped | – | 3.23 | 36 | 121 | 0 | pass |
| alt-m10-talk | mansion8 | 316 | 679009 | stepped | – | 4.808 | 37 | 153 | 0 | pass |
| retry-m8 | mansion8 | 336 | 860899 | stepped | – | 3.725 | 38 | 180 | 0 | pass |
| retry-m9 | mansion8 | 301 | 868649 | stepped | – | 2.427 | 27 | 37 | 0 | pass |
| retry-m10 | mansion8 | 270 | 611873 | stepped | – | 2.359 | 21 | 123 | 0 | pass |
| cuts-m8 | mansion8 | 291 | 842303 | stepped | – | 1.626 | 15 | 217 | 0 | pass |
| cuts-m9 | mansion8 | 204 | 663575 | stepped | – | 0.847 | 9 | 23 | 0 | pass |
| cuts-m10 | mansion8 | 195 | 715779 | stepped | – | 2.336 | 10 | 148 | 0 | pass |
| mapui8-foot-day | mapui8 | 226 | 880722 | stepped | – | 2.421 | 28 | 73 | 0 | pass |
| mapui8-drive-day | mapui8 | 231 | 695934 | stepped | – | 1.944 | 23 | 52 | 0 | pass |
| mapui8-foot-night | mapui8 | 214 | 824998 | stepped | – | 2.298 | 27 | 53 | 0 | pass |
| mapui8-drive-night | mapui8 | 259 | 734918 | stepped | – | 1.807 | 22 | 40 | 0 | pass |
| mapui8-mission | mapui8 | 303 | 950831 | stepped | – | 3.016 | 26 | 65 | 0 | pass |
| mapui8-idle | mapui8 | 275 | 847715 | stepped | – | 2.216 | 28 | 72 | 0 | pass |
| mapui8-full | mapui8 | 212 | 825032 | stepped | – | 3.72 | 28 | 67 | 0 | pass |
| mapui8-sizes | mapui8 | 250 | 741715 | stepped | – | 3.49 | 28 | 52 | 0 | pass |
| mapui8-cost | mapui8 | 274 | 805633 | stepped | – | 2.377 | 21 | 64 | 0 | pass |
| story-m1_delivery | missions8 | 281 | 668654 | stepped | – | 2.472 | 18 | 6 | 0 | pass |
| story-m2_chase | missions8 | 288 | 756142 | stepped | – | 2.347 | 18 | 1 | 0 | pass |
| story-m3_tail | missions8 | 293 | 1207885 | stepped | – | 0.568 | 7 | 2 | 0 | pass |
| story-m4_heist | missions8 | 317 | 632636 | stepped | – | 2.13 | 15 | 4 | 0 | pass |
| story-m5_finale | missions8 | 341 | 599632 | stepped | – | 1.273 | 18 | 0 | 0 | pass |
| story-m6_maproom | missions8 | 332 | 990570 | stepped | – | 1.174 | 18 | 1 | 0 | pass |
| story-m7_ice | missions8 | 310 | 742499 | stepped | – | 1.259 | 18 | 8 | 0 | pass |
| m9-platform | missions9 | 379 | 1448110 | stepped | – | 3.297 | 70 | 70 | 0 | pass |
| m9-rooms | missions9 | 222 | 80382 | stepped | – | 0.174 | 7 | 2 | 0 | pass |
| m9-glide | missions9 | 278 | 581994 | stepped | – | 2.778 | 20 | 19 | 0 | pass |
| m9-death | missions9 | 318 | 885680 | stepped | – | 1.076 | 21 | 0 | 0 | pass |
| m9-openings | missions9 | 342 | 899063 | stepped | – | 2.178 | 20 | 201 | 0 | pass |
| mission-m1_delivery-pass | play | 281 | 709844 | stepped | – | 1.272 | 18 | 6 | 0 | pass |
| mission-m2_chase-pass | play | 287 | 751390 | stepped | – | 1.491 | 18 | 1 | 0 | pass |
| mission-m3_tail-pass | play | 293 | 1207885 | stepped | – | 0.403 | 7 | 2 | 0 | pass |
| mission-m4_heist-pass | play | 317 | 710632 | stepped | – | 1.268 | 15 | 4 | 0 | pass |
| mission-m5_finale-pass | play | 342 | 711088 | stepped | – | 1.066 | 18 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 296 | 898720 | stepped | – | 0.32 | 8 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 300 | 754702 | stepped | – | 0.306 | 7 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 298 | 728677 | stepped | – | 0.64 | 15 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 317 | 740663 | stepped | – | 2.245 | 19 | 3 | 0 | pass |
| mission-m5_finale-fail | play | 250 | 713980 | stepped | – | 1.77 | 17 | 0 | 0 | pass |
| combat-weapons | play | 226 | 555782 | stepped | – | 0.773 | 13 | 2 | 0 | pass |
| combat-shots-visual | play | 220 | 516838 | stepped | – | 1.53 | 11 | 0 | 0 | pass |
| pickups | play | 217 | 534414 | stepped | – | 1.3 | 11 | 0 | 0 | pass |
| shop-purchase | play | 221 | 626278 | stepped | – | 1.5 | 8 | 0 | 0 | pass |
| fare | play | 258 | 617577 | stepped | – | 1.477 | 14 | 1 | 0 | pass |
| race | play | 311 | 986745 | stepped | – | 2.126 | 18 | 0 | 0 | pass |
| races-routes | play | 305 | 686402 | stepped | – | 0.338 | 10 | 0 | 0 | pass |
| wasted | play | 250 | 679177 | stepped | – | 0.628 | 11 | 0 | 0 | pass |
| busted | play | 195 | 543664 | stepped | – | 0.869 | 17 | 0 | 0 | pass |
| save-load | play | 269 | 381438 | stepped | – | 4.987 | 7 | 0 | 0 | pass |
| hud-driving | play | 244 | 925677 | 62.5 | 24.1 | 4.851 | 50 | 168 | 0 | pass |
| hud-foot | play | 258 | 860948 | 41.8 | 55.9 | 5.096 | 70 | 203 | 0 | pass |
| menus | play | 152 | 569965 | 125 | 16.1 | 0.022 | 28 | 177 | 0 | FAIL |
| title | play | 263 | 802549 | 41.8 | 71.9 | 4.401 | 70 | 176 | 0 | pass |
| hud-hidden | play | 155 | 604533 | stepped | – | 4.624 | 35 | 178 | 0 | pass |
| audio-offline | play | 146 | 478016 | stepped | – | 2.061 | 13 | 0 | 0 | pass |
| driven-m1 | play | 394 | 980988 | stepped | – | 5.339 | 70 | 143 | 0 | pass |
| driven-m1-seed7 | play | 401 | 1050919 | stepped | – | 5.601 | 69 | 179 | 0 | FAIL |
| driven-m1-seed2026 | play | 387 | 998992 | stepped | – | 6.246 | 70 | 148 | 0 | pass |
| driven-m2 | play | 372 | 930020 | stepped | – | 5.52 | 67 | 176 | 0 | pass |
| driven-m2-seed7 | play | 379 | 1001953 | stepped | – | 5.123 | 70 | 136 | 0 | pass |
| driven-m2-seed2026 | play | 371 | 950108 | stepped | – | 5.777 | 70 | 142 | 0 | pass |
| driven-m3 | play | 365 | 1261016 | stepped | – | 3.317 | 70 | 70 | 0 | pass |
| driven-m3-seed7 | play | 380 | 1105400 | stepped | – | 3.406 | 69 | 67 | 0 | pass |
| driven-m3-seed2026 | play | 386 | 1231914 | stepped | – | 4.798 | 70 | 68 | 0 | pass |
| driven-m4 | play | 384 | 989543 | stepped | – | 4.248 | 70 | 143 | 0 | pass |
| driven-m4-seed7 | play | 366 | 881839 | stepped | – | 5.375 | 71 | 153 | 0 | pass |
| driven-m4-seed2026 | play | 367 | 923752 | stepped | – | 4.269 | 70 | 142 | 0 | pass |
| driven-m5 | play | 397 | 1183501 | stepped | – | 3.385 | 63 | 146 | 0 | pass |
| driven-m5-seed7 | play | 384 | 1386155 | stepped | – | 5.107 | 66 | 122 | 0 | pass |
| driven-m5-seed2026 | play | 400 | 1216232 | stepped | – | 4.385 | 66 | 141 | 0 | pass |
| driven-yacht | play | 284 | 845142 | stepped | – | 2.757 | 28 | 64 | 0 | pass |
| train-service | play | 223 | 851267 | stepped | – | 1.819 | 16 | 0 | 0 | pass |
| sit-prompt | play | 87 | 258394 | stepped | – | 1.667 | 13 | 0 | 0 | pass |
| thunder-position | play | 153 | 485792 | stepped | – | 1.688 | 13 | 0 | 0 | pass |
| responsive | play | 318 | 827991 | 125 | 16.1 | 2.325 | 29 | 61 | 0 | pass |
| train-ride | play | 303 | 1018648 | stepped | – | 0.269 | 7 | 0 | 0 | pass |
| respawn-all | play | 321 | 663932 | stepped | – | 0.458 | 16 | 0 | 0 | pass |
| vada-pav | play | 270 | 684884 | stepped | – | 9.036 | 15 | 0 | 0 | pass |
| combat-feel | play | 200 | 516384 | stepped | – | 0.477 | 12 | 0 | 0 | pass |
| combat-rifle | play | 207 | 552346 | stepped | – | 1.65 | 12 | 3 | 0 | pass |
| marker-near | play | 282 | 762845 | stepped | – | 1.026 | 17 | 0 | 0 | pass |
| combat-cover | play | 276 | 710507 | stepped | – | 0.913 | 13 | 4 | 0 | pass |
| combat-punch | play | 262 | 749478 | stepped | – | 1.448 | 15 | 3 | 0 | pass |
| play-stars-5 | play | 313 | 919526 | stepped | – | 2.908 | 20 | 82 | 0 | pass |
| out-cold-explosion | play | 251 | 742940 | stepped | – | 1.417 | 17 | 0 | 0 | pass |
| shop-stock | play | 203 | 602577 | stepped | – | 2.192 | 7 | 0 | 0 | pass |
| mission-cleanup | play | 309 | 789356 | stepped | – | 2.634 | 28 | 44 | 0 | pass |
| mission-taxi-guard | play | 283 | 697978 | stepped | – | 1.155 | 19 | 0 | 0 | pass |
| mission-m6_maproom-pass | play | 332 | 709844 | stepped | – | 0.659 | 18 | 1 | 0 | pass |
| mission-m7_ice-pass | play | 311 | 709844 | stepped | – | 0.677 | 18 | 8 | 0 | pass |
| driven-m6 | play | 394 | 1233209 | stepped | – | 3.128 | 69 | 149 | 0 | FAIL |
| driven-m7 | play | 394 | 1308596 | stepped | – | 3.952 | 70 | 158 | 0 | pass |
| side-dabba | play | 322 | 754323 | stepped | – | 1.367 | 18 | 0 | 0 | pass |
| side-sights | play | 326 | 899553 | stepped | – | 1.388 | 12 | 0 | 0 | pass |
| side-launch | play | 293 | 978530 | stepped | – | 0.566 | 7 | 0 | 0 | pass |
| radio-stations | play | 167 | 509892 | stepped | – | 1.479 | 14 | 0 | 0 | pass |
| radio-picker | play | 264 | 893990 | 122 | 16.4 | 0.037 | 29 | 159 | 0 | FAIL |
| indoor-ui | play | 295 | 823421 | stepped | – | 1.074 | 17 | 0 | 0 | pass |
| hud-names | play | 241 | 509892 | stepped | – | 0.938 | 17 | 0 | 0 | pass |
| scenes8-cutscene | scenes8 | 316 | 1120832 | stepped | – | 4.509 | 69 | 189 | 0 | pass |
| scenes8-cover | scenes8 | 290 | 1125164 | stepped | – | 2.374 | 34 | 164 | 0 | pass |
| scenes8-car | scenes8 | 312 | 1074487 | stepped | – | 5.778 | 70 | 147 | 0 | pass |
| scenes8-talk | scenes8 | 301 | 971478 | stepped | – | 4.224 | 59 | 178 | 0 | pass |
| scenes8-banter | scenes8 | 285 | 1050573 | stepped | – | 4.102 | 70 | 104 | 0 | pass |
| scenes8-skip | scenes8 | 283 | 994025 | stepped | – | 4.643 | 53 | 170 | 0 | pass |
| scenes8-idle | scenes8 | 267 | 950632 | stepped | – | 3.063 | 70 | 202 | 0 | pass |
| scenes8-openings | scenes8 | 312 | 1160079 | stepped | – | 3.42 | 70 | 149 | 0 | pass |
| scenes8-poses | scenes8 | 328 | 1213382 | stepped | – | 2.358 | 33 | 182 | 0 | pass |
| seasons8-day-strip | seasons8 | 252 | 850208 | stepped | – | 2.19 | 27 | 165 | 0 | pass |
| seasons8-clock | seasons8 | 215 | 494974 | stepped | – | 0.098 | 7 | 0 | 0 | pass |
| seasons8-summer-marine-noon | seasons8 | 219 | 751168 | 61.7 | 16.7 | 3.721 | 70 | 125 | 0 | pass |
| seasons8-summer-marine-dusk | seasons8 | 239 | 805286 | 61 | 24.7 | 5.4 | 70 | 163 | 0 | pass |
| seasons8-summer-oval-noon | seasons8 | 224 | 666696 | 122 | 16.4 | 3.529 | 44 | 168 | 0 | pass |
| seasons8-summer-oval-dusk | seasons8 | 243 | 715269 | 122 | 16.5 | 3.474 | 51 | 139 | 0 | pass |
| seasons8-monsoon-marine-noon | seasons8 | 230 | 737379 | 61.3 | 16.6 | 3.811 | 70 | 79 | 0 | pass |
| seasons8-monsoon-marine-dusk | seasons8 | 241 | 785969 | 61.3 | 24.7 | 4.712 | 70 | 168 | 0 | pass |
| seasons8-monsoon-oval-noon | seasons8 | 227 | 642123 | 122 | 16.4 | 2.844 | 44 | 78 | 0 | pass |
| seasons8-monsoon-oval-dusk | seasons8 | 247 | 754819 | 122 | 16.4 | 3.419 | 52 | 140 | 0 | pass |
| seasons8-winter-marine-noon | seasons8 | 226 | 764080 | 63.3 | 16.5 | 3.705 | 70 | 125 | 0 | pass |
| seasons8-winter-marine-dusk | seasons8 | 225 | 790091 | 61.3 | 24.6 | 4.043 | 70 | 165 | 0 | pass |
| seasons8-winter-oval-noon | seasons8 | 241 | 678530 | 122 | 16.4 | 3.862 | 42 | 166 | 0 | pass |
| seasons8-winter-oval-dusk | seasons8 | 252 | 731960 | 122 | 16.4 | 3.853 | 53 | 174 | 0 | pass |
| seasons8-winter-mist | seasons8 | 246 | 708978 | 122 | 16.4 | 3.4 | 42 | 153 | 0 | pass |
| seasons8-monsoon-surf | seasons8 | 244 | 775880 | stepped | – | 3.162 | 70 | 79 | 0 | pass |
| seasons8-surf-live | seasons8 | 286 | 825784 | 120.5 | 16.5 | 6.674 | 70 | 156 | 0 | pass |
| seasons8-winter-stars | seasons8 | 203 | 692548 | 62.9 | 24.6 | 3.515 | 56 | 109 | 0 | pass |
| seasons8-calendar | seasons8 | 221 | 496160 | stepped | – | 0.254 | 8 | 0 | 0 | pass |
| seasons8-classic | seasons8 | 219 | 777459 | 61 | 41 | 5.711 | 70 | 126 | 0 | pass |
| seasons8-menu | seasons8 | 265 | 838334 | 120.5 | 24.6 | 0.079 | 70 | 203 | 0 | pass |
| seasons8-cost-classic-1 | seasons8 | 274 | 872770 | 122 | 16.5 | 4.331 | 70 | 204 | 0 | pass |
| seasons8-cost-season-1 | seasons8 | 271 | 856126 | 122 | 16.4 | 4.376 | 70 | 204 | 0 | pass |
| seasons8-cost-classic-2 | seasons8 | 274 | 866642 | 122 | 16.4 | 4.523 | 70 | 204 | 0 | pass |
| seasons8-cost-season-2 | seasons8 | 272 | 902818 | 122 | 16.4 | 4.549 | 70 | 204 | 0 | pass |
| m1-tiffin-run | setpiece8 | 308 | 980055 | stepped | – | 0.924 | 13 | 6 | 0 | pass |
| m2-stalls | setpiece8 | 285 | 733260 | stepped | – | 0.773 | 12 | 1 | 0 | pass |
| m3-handover | setpiece8 | 266 | 632141 | stepped | – | 0.475 | 9 | 2 | 0 | pass |
| m3-duck | setpiece8 | 307 | 795938 | stepped | – | 0.891 | 19 | 3 | 0 | pass |
| m3-train | setpiece8 | 281 | 812340 | stepped | – | 0.238 | 9 | 2 | 0 | pass |
| m4-watchmen | setpiece8 | 232 | 592479 | stepped | – | 1.345 | 18 | 2 | 0 | pass |
| m4-lock | setpiece8 | 320 | 690392 | stepped | – | 0.663 | 18 | 2 | 0 | pass |
| m4-dial | setpiece8 | 317 | 47830 | stepped | – | 0.252 | 8 | 2 | 0 | pass |
| m4-key | setpiece8 | 317 | 48118 | stepped | – | 0.301 | 8 | 2 | 0 | pass |
| m5-crates | setpiece8 | 218 | 496128 | stepped | – | 1.013 | 19 | 8 | 0 | pass |
| m5-boats | setpiece8 | 309 | 236791 | stepped | – | 0.307 | 16 | 10 | 0 | pass |
| m6-library | setpiece8 | 0 | 0 | stepped | – | – | – | – | 0 | FAIL |
| m6-compass | setpiece8 | 313 | 783386 | stepped | – | 0.427 | 11 | 0 | 0 | pass |
| m7-winch | setpiece8 | 231 | 650694 | stepped | – | 0.755 | 13 | 0 | 0 | pass |
| m7-auction | setpiece8 | 337 | 889944 | stepped | – | 0.761 | 14 | 7 | 0 | pass |
| social-strips | social | 206 | 803956 | stepped | – | 2.156 | 14 | 0 | 0 | pass |
| social-feet | social | 142 | 471056 | stepped | – | 1.31 | 13 | 0 | 0 | pass |
| social-talk | social | 201 | 501264 | stepped | – | 0.469 | 10 | 1 | 0 | pass |
| social-threat | social | 202 | 544401 | stepped | – | 0.697 | 13 | 3 | 0 | pass |
| social-bribe | social | 201 | 477193 | stepped | – | 0.843 | 13 | 2 | 0 | pass |
| social-street | social | 234 | 790511 | stepped | – | 1.689 | 13 | 197 | 0 | pass |
| sound-engines | sound | 144 | 472532 | stepped | – | 2.166 | 13 | 0 | 0 | pass |
| sound-levels | sound | 144 | 472532 | stepped | – | 2.181 | 13 | 0 | 0 | pass |
| sound-horns | sound | 144 | 472532 | stepped | – | 2.173 | 13 | 0 | 0 | pass |
| sound-unknown | sound | 144 | 472532 | stepped | – | 2.135 | 13 | 0 | 0 | pass |
| sound-driving | sound | 144 | 472532 | stepped | – | 2.183 | 13 | 0 | 0 | pass |
| sound-live | sound | 208 | 429884 | 128.2 | 11.8 | 0.635 | 7 | 0 | 0 | pass |
| sound-drive | sound | 281 | 861464 | 116.3 | 16.7 | 3.748 | 62 | 135 | 0 | pass |
| sound-events | sound | 0 | 0 | – | – | – | – | – | 0 | FAIL |
| tr-local-ride | transit | 315 | 1270114 | stepped | – | 0.216 | 7 | 0 | 0 | pass |
| tr-local-jump | transit | 286 | 931496 | stepped | – | 0.116 | 7 | 0 | 0 | pass |
| tr-metro-ride | transit | 203 | 691125 | stepped | – | 0.743 | 17 | 0 | 0 | pass |
| tr-metro-street-night | transit | 323 | 817634 | stepped | – | 3.1 | 28 | 61 | 0 | pass |
| tr-cst-walk | transit | 212 | 857089 | stepped | – | 2.245 | 17 | 54 | 0 | pass |
| w-causeway | world | 231 | 970056 | 61.3 | 16.4 | 5.366 | 70 | 142 | 0 | pass |
| w-bmc | world | 243 | 857522 | 120.5 | 16.4 | 4.383 | 70 | 189 | 0 | pass |
| w-storm | world | 298 | 884710 | 61.7 | 16.5 | 4.261 | 70 | 84 | 0 | pass |
| w-highcourt | world | 213 | 700701 | 122 | 16.4 | 3.534 | 35 | 183 | 0 | pass |
| w-docks | world | 116 | 379132 | 123.5 | 8.3 | 1.016 | 7 | 0 | 0 | pass |
| w-rail | world | 203 | 872136 | 122 | 16.4 | 3.117 | 36 | 157 | 0 | pass |
| w-taj | world | 250 | 860628 | 62.9 | 16.5 | 4.873 | 70 | 195 | 0 | pass |
| w-gateway | world | 201 | 825968 | 122 | 16.4 | 3.544 | 33 | 188 | 0 | pass |
| w-play | world | 243 | 879230 | 122 | 16.5 | 3.398 | 45 | 114 | 0 | pass |
| w-low | world | 212 | 832140 | 122 | 16.3 | 1.903 | 18 | 57 | 0 | pass |
| w-med | world | 280 | 1101295 | 61.3 | 16.5 | 4.899 | 70 | 195 | 0 | pass |
| c2-causeway-day | world | 225 | 1003314 | 62.5 | 16.5 | 4.169 | 59 | 148 | 0 | pass |
| c2-causeway-shop | world | 199 | 795396 | 122 | 16.4 | 3.351 | 42 | 159 | 0 | pass |
| c2-causeway-night | world | 237 | 993684 | 61.7 | 16.5 | 4.945 | 58 | 138 | 0 | pass |
| c2-dn-road | world | 227 | 1053349 | 122 | 16.4 | 3.817 | 44 | 106 | 0 | pass |
| c2-fort-shop | world | 268 | 1106694 | 122 | 16.4 | 3.242 | 32 | 200 | 0 | pass |
| c2-marine | world | 261 | 1017308 | 61.3 | 16.5 | 4.308 | 70 | 126 | 0 | pass |
| c2-wankhede | world | 233 | 938467 | 120.5 | 16.5 | 3.99 | 70 | 188 | 0 | pass |
| c2-oval | world | 216 | 781729 | 122 | 16.4 | 3.2 | 48 | 171 | 0 | pass |
| c2-churchgate-rail | world | 201 | 878677 | 122 | 16.4 | 2.772 | 28 | 162 | 0 | pass |
| c2-cst-rail | world | 151 | 907859 | 122 | 8.8 | 2.437 | 28 | 161 | 0 | pass |
| c2-docks | world | 89 | 265015 | 123.5 | 8.3 | 0.905 | 7 | 0 | 0 | pass |
| c2-regal | world | 280 | 1154716 | 122 | 16.4 | 3.469 | 44 | 176 | 0 | pass |
| c2-jetty | world | 137 | 596245 | 122 | 8.3 | 2.3 | 9 | 128 | 0 | pass |
| c2-chowpatty | world | 157 | 499908 | 122 | 8.3 | 1.988 | 7 | 135 | 0 | pass |
| c2-bazaar | world | 205 | 785026 | 122 | 16.4 | 4.287 | 63 | 127 | 0 | pass |
| c2-jetty-close | world | 96 | 449613 | 122 | 8.3 | 1.915 | 7 | 94 | 0 | pass |
| c2-wet | world | 245 | 779417 | 62.5 | 16.4 | 3.934 | 70 | 76 | 0 | pass |
| c2-sea | world | 78 | 283151 | 122 | 8.3 | 2.286 | 7 | 91 | 0 | pass |
| c2-vadapav | world | 214 | 960683 | 122 | 16.5 | 3.144 | 42 | 95 | 0 | pass |
| c2-spawn | world | 206 | 879138 | 120.5 | 16.4 | 4.325 | 54 | 155 | 0 | pass |
| c3-sea-top | world | 67 | 240561 | 122 | 16.4 | 4.339 | 70 | 100 | 0 | pass |
| c3-oval-top | world | 107 | 558867 | 122 | 16.4 | 5.04 | 70 | 181 | 0 | pass |
| c3-ballard | world | 226 | 906234 | 122 | 16.4 | 3.367 | 37 | 134 | 0 | pass |
| c3-ships | world | 120 | 502560 | 123.5 | 8.2 | 0.523 | 7 | 0 | 0 | pass |
| c3-dock-night | world | 94 | 337091 | 123.5 | 8.3 | 0.916 | 7 | 0 | 0 | pass |
| c3-marine-lanes | world | 227 | 849525 | 62.9 | 16.5 | 5.129 | 70 | 99 | 0 | pass |
| c3-causeway-night | world | 237 | 993684 | 62.9 | 16.5 | 4.913 | 58 | 138 | 0 | pass |
| c4-overview | world | 224 | 1438949 | 122 | 16.4 | 3.08 | 34 | 161 | 0 | pass |
| c4-girgaon-top | world | 109 | 537048 | 122 | 8.3 | 3.579 | 64 | 64 | 0 | pass |
| c4-colaba-shore | world | 135 | 424697 | 123.5 | 8.3 | 1.132 | 7 | 0 | 0 | pass |
| c4-gateway-dusk | world | 238 | 968502 | 122 | 16.4 | 3.623 | 33 | 185 | 0 | pass |
| c4-rail | world | 206 | 958177 | 122 | 16.4 | 3.004 | 31 | 142 | 0 | pass |
| c4-junction | world | 246 | 851625 | 61.3 | 16.5 | 4.899 | 67 | 205 | 0 | pass |
| c4-trees | world | 246 | 978365 | 61.3 | 16.5 | 4.086 | 70 | 109 | 0 | pass |
| c4-forecourt | world | 277 | 944917 | 61.3 | 16.5 | 4.716 | 59 | 146 | 0 | pass |
| c4-train-window-cut | world | 177 | 798722 | 122 | 16.3 | 3.67 | 69 | 95 | 0 | pass |
| c4-train-window-flat | world | 191 | 764948 | 122 | 8.7 | 2.982 | 39 | 133 | 0 | pass |
| c4-train-window-ramp | world | 188 | 651307 | 122 | 16.4 | 3.812 | 63 | 87 | 0 | pass |
| c5-marine-row | world | 180 | 539592 | 122 | 16.4 | 3.302 | 70 | 118 | 0 | pass |
| c5-azad | world | 226 | 871000 | 122 | 16.4 | 3.55 | 45 | 134 | 0 | pass |
| c5-shops-3am | world | 182 | 702331 | 122 | 8.3 | 1.752 | 19 | 63 | 0 | pass |
| in-cafe-noon | world | 28 | 144288 | 125 | 8.2 | 0.577 | 7 | 0 | 0 | pass |
| in-cafe-3am | world | 28 | 144288 | 125 | 8.2 | 0.555 | 7 | 0 | 0 | pass |
| in-cafe-storm | world | 28 | 144288 | 129.9 | 8.2 | 0.564 | 7 | 0 | 0 | pass |
| in-cafe-counter | world | 24 | 148768 | 129.9 | 8.2 | 0.577 | 7 | 0 | 0 | pass |
| in-cafe-tables | world | 29 | 141096 | 131.6 | 8.2 | 0.607 | 7 | 0 | 0 | pass |
| door-cafe | world | 236 | 872760 | 122 | 16.4 | 2.269 | 28 | 63 | 0 | pass |
| in-library-noon | world | 28 | 121784 | 125 | 8.2 | 0.57 | 7 | 0 | 0 | pass |
| in-library-3am | world | 28 | 121784 | 126.6 | 8.2 | 0.569 | 7 | 0 | 0 | pass |
| in-library-storm | world | 28 | 121784 | 125 | 8.2 | 0.601 | 7 | 0 | 0 | pass |
| in-library-tables | world | 28 | 121784 | 125 | 8.2 | 0.604 | 7 | 0 | 0 | pass |
| door-library | world | 211 | 641062 | 122 | 16.4 | 2.213 | 28 | 63 | 0 | pass |
| in-museum-noon | world | 16 | 49118 | 123.5 | 8.3 | 0.495 | 7 | 0 | 0 | pass |
| in-museum-3am | world | 16 | 49118 | 123.5 | 8.3 | 0.511 | 7 | 0 | 0 | pass |
| in-museum-storm | world | 16 | 49118 | 128.2 | 8.2 | 0.495 | 7 | 0 | 0 | pass |
| in-museum-hall | world | 16 | 49118 | 129.9 | 8.2 | 0.514 | 7 | 0 | 0 | pass |
| door-museum | world | 296 | 993344 | 122 | 16.4 | 2.275 | 28 | 63 | 0 | pass |
| in-aquarium-noon | world | 35 | 124644 | 123.5 | 8.3 | 0.548 | 7 | 0 | 0 | pass |
| in-aquarium-3am | world | 35 | 124644 | 125 | 8.3 | 0.523 | 7 | 0 | 0 | pass |
| in-aquarium-hall | world | 34 | 88300 | 123.5 | 8.2 | 0.6 | 7 | 0 | 0 | pass |
| door-aquarium-street | world | 258 | 732726 | 122 | 16.3 | 2.214 | 28 | 63 | 0 | pass |
| in-aquarium-west | world | 34 | 92852 | 123.5 | 8.3 | 0.63 | 7 | 0 | 0 | pass |
| in-aquarium-east | world | 32 | 103976 | 123.5 | 8.2 | 0.567 | 7 | 0 | 0 | pass |
| in-aquarium-sea | world | 31 | 78874 | 126.6 | 8.2 | 0.605 | 7 | 0 | 0 | pass |
| door-aquarium-front | world | 211 | 794811 | 122 | 8.7 | 1.801 | 17 | 43 | 0 | pass |
| in-aquarium-fish-move | world | 35 | 124644 | 128.2 | 8.3 | 0.558 | 7 | 0 | 0 | pass |

## Scenarios

### full-m8-s1

m8_wedding driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![baraat](full-m8-s1/baraat.png)

*baraat* · 146 draw calls · 575273 triangles · clock 19.40 · haze

![gate](full-m8-s1/gate.png)

*gate* · 129 draw calls · 546997 triangles · clock 19.40 · haze

![lawn](full-m8-s1/lawn.png)

*lawn* · 228 draw calls · 794972 triangles · clock 19.40 · haze

![overhear](full-m8-s1/overhear.png)

*overhear* · 218 draw calls · 924060 triangles · clock 19.40 · haze

![pickpocket](full-m8-s1/pickpocket.png)

*pickpocket* · 137 draw calls · 591158 triangles · clock 19.40 · haze

![truck](full-m8-s1/truck.png)

*truck* · 281 draw calls · 1185699 triangles · clock 19.40 · haze

![end](full-m8-s1/end.png)

*end* · 264 draw calls · 820219 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.57, -931.94), 2.7 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: procession, talk, sneak, overhear, timing, pursuit
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m8-s7

m8_wedding driven start to finish.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![baraat](full-m8-s7/baraat.png)

*baraat* · 152 draw calls · 563095 triangles · clock 19.40 · haze

![gate](full-m8-s7/gate.png)

*gate* · 139 draw calls · 645428 triangles · clock 19.40 · haze

![lawn](full-m8-s7/lawn.png)

*lawn* · 249 draw calls · 980443 triangles · clock 19.40 · haze

![overhear](full-m8-s7/overhear.png)

*overhear* · 212 draw calls · 964448 triangles · clock 19.40 · haze

![pickpocket](full-m8-s7/pickpocket.png)

*pickpocket* · 128 draw calls · 540998 triangles · clock 19.40 · haze

![truck](full-m8-s7/truck.png)

*truck* · 221 draw calls · 916267 triangles · clock 19.40 · haze

![end](full-m8-s7/end.png)

*end* · 257 draw calls · 799853 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.46, -931.78), 2.7 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: procession, talk, sneak, overhear, timing, pursuit
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m9-s1

m9_colonel driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![terrace](full-m9-s1/terrace.png)

*terrace* · 123 draw calls · 530009 triangles · clock 16.20 · haze

![gossip](full-m9-s1/gossip.png)

*gossip* · 246 draw calls · 1014210 triangles · clock 16.20 · haze

![haggle](full-m9-s1/haggle.png)

*haggle* · 141 draw calls · 745242 triangles · clock 16.20 · haze

![dog](full-m9-s1/dog.png)

*dog* · 123 draw calls · 512582 triangles · clock 1.20 · haze

![rounds](full-m9-s1/rounds.png)

*rounds* · 103 draw calls · 450646 triangles · clock 1.20 · haze

![hall](full-m9-s1/hall.png)

*hall* · 16 draw calls · 42978 triangles · clock 1.20 · haze

![doors](full-m9-s1/doors.png)

*doors* · 16 draw calls · 42978 triangles · clock 1.20 · haze

![safe](full-m9-s1/safe.png)

*safe* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![timelock](full-m9-s1/timelock.png)

*timelock* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![end](full-m9-s1/end.png)

*end* · 121 draw calls · 620226 triangles · clock 1.20 · haze

Player at end: mode foot, (-1025.41, -973.03), 16.3 km/h, health 100, wanted 0, on Ridge Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: talk, snap, overhear, search, dog, prowl, hold, creep, timing, crank, combo
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m9-s7

m9_colonel driven start to finish.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![terrace](full-m9-s7/terrace.png)

*terrace* · 122 draw calls · 519204 triangles · clock 16.20 · haze

![gossip](full-m9-s7/gossip.png)

*gossip* · 255 draw calls · 1045196 triangles · clock 16.20 · haze

![haggle](full-m9-s7/haggle.png)

*haggle* · 146 draw calls · 796515 triangles · clock 16.20 · haze

![dog](full-m9-s7/dog.png)

*dog* · 131 draw calls · 540287 triangles · clock 1.20 · haze

![rounds](full-m9-s7/rounds.png)

*rounds* · 106 draw calls · 453750 triangles · clock 1.20 · haze

![hall](full-m9-s7/hall.png)

*hall* · 16 draw calls · 42978 triangles · clock 1.20 · haze

![doors](full-m9-s7/doors.png)

*doors* · 16 draw calls · 42978 triangles · clock 1.20 · haze

![safe](full-m9-s7/safe.png)

*safe* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![timelock](full-m9-s7/timelock.png)

*timelock* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![end](full-m9-s7/end.png)

*end* · 248 draw calls · 911162 triangles · clock 1.20 · haze

Player at end: mode foot, (-1025.04, -972.92), 19.3 km/h, health 100, wanted 0, on Ridge Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: talk, snap, overhear, search, dog, prowl, hold, creep, timing, crank, combo
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m10-s1

m10_aasmaan driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![gate](full-m10-s1/gate.png)

*gate* · 139 draw calls · 648659 triangles · clock 3.60 · haze

![valet](full-m10-s1/valet.png)

*valet* · 199 draw calls · 833356 triangles · clock 3.60 · haze

![forecourt](full-m10-s1/forecourt.png)

*forecourt* · 211 draw calls · 836502 triangles · clock 3.60 · haze

![lift](full-m10-s1/lift.png)

*lift* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![cameras](full-m10-s1/cameras.png)

*cameras* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![ira](full-m10-s1/ira.png)

*ira* · 18 draw calls · 67544 triangles · clock 3.60 · haze

![tapes](full-m10-s1/tapes.png)

*tapes* · 18 draw calls · 91532 triangles · clock 3.60 · haze

![alarm](full-m10-s1/alarm.png)

*alarm* · 16 draw calls · 51568 triangles · clock 3.60 · haze

![stair](full-m10-s1/stair.png)

*stair* · 18 draw calls · 63248 triangles · clock 3.60 · haze

![glide](full-m10-s1/glide.png)

*glide* · 169 draw calls · 709437 triangles · clock 6.35 · haze

![end](full-m10-s1/end.png)

*end* · 182 draw calls · 594031 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.87, -869.97), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the mission is passed by key presses
- ok: stage kinds visited: fragile, talk, combo, sneak, crank, cameras, search, timing, climb, glide
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### full-m10-s7

m10_aasmaan driven start to finish.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![gate](full-m10-s7/gate.png)

*gate* · 126 draw calls · 601023 triangles · clock 3.60 · haze

![valet](full-m10-s7/valet.png)

*valet* · 173 draw calls · 752760 triangles · clock 3.60 · haze

![forecourt](full-m10-s7/forecourt.png)

*forecourt* · 223 draw calls · 875369 triangles · clock 3.60 · haze

![lift](full-m10-s7/lift.png)

*lift* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![cameras](full-m10-s7/cameras.png)

*cameras* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![ira](full-m10-s7/ira.png)

*ira* · 18 draw calls · 67544 triangles · clock 3.60 · haze

![tapes](full-m10-s7/tapes.png)

*tapes* · 17 draw calls · 57406 triangles · clock 3.60 · haze

![alarm](full-m10-s7/alarm.png)

*alarm* · 16 draw calls · 51568 triangles · clock 3.60 · haze

![stair](full-m10-s7/stair.png)

*stair* · 17 draw calls · 57410 triangles · clock 3.60 · haze

![glide](full-m10-s7/glide.png)

*glide* · 172 draw calls · 717348 triangles · clock 6.35 · haze

![end](full-m10-s7/end.png)

*end* · 195 draw calls · 627334 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.87, -869.97), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the mission is passed by key presses
- ok: stage kinds visited: fragile, talk, combo, sneak, crank, cameras, search, timing, climb, glide
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m8-uniform

m8_wedding driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&choice=uniform&mute=1&nosave=1`

![baraat](alt-m8-uniform/baraat.png)

*baraat* · 146 draw calls · 575273 triangles · clock 19.40 · haze

![gate](alt-m8-uniform/gate.png)

*gate* · 129 draw calls · 546997 triangles · clock 19.40 · haze

![lawn](alt-m8-uniform/lawn.png)

*lawn* · 237 draw calls · 908225 triangles · clock 19.40 · haze

![overhear](alt-m8-uniform/overhear.png)

*overhear* · 188 draw calls · 833672 triangles · clock 19.40 · haze

![pickpocket](alt-m8-uniform/pickpocket.png)

*pickpocket* · 134 draw calls · 570972 triangles · clock 19.40 · haze

![truck](alt-m8-uniform/truck.png)

*truck* · 202 draw calls · 958272 triangles · clock 19.40 · haze

![end](alt-m8-uniform/end.png)

*end* · 260 draw calls · 827206 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.32, -932.41), 3.4 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: hold, overhear
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m9-gate

m9_colonel driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![key](alt-m9-gate/key.png)

*key* · 240 draw calls · 949655 triangles · clock 1.20 · haze

![drive](alt-m9-gate/drive.png)

*drive* · 220 draw calls · 842362 triangles · clock 1.20 · haze

![rounds](alt-m9-gate/rounds.png)

*rounds* · 77 draw calls · 351216 triangles · clock 1.20 · haze

![fight](alt-m9-gate/fight.png)

*fight* · 18 draw calls · 60424 triangles · clock 1.20 · haze

![washing](alt-m9-gate/washing.png)

*washing* · 188 draw calls · 822264 triangles · clock 1.20 · haze

![end](alt-m9-gate/end.png)

*end* · 203 draw calls · 858996 triangles · clock 1.20 · haze

Player at end: mode foot, (-1114.04, -966.51), 19 km/h, health 95.59833225607872, wanted 0, on Ridge Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: search, sneak, prowl, fight, timing
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m9-servants

m9_colonel driven start to finish.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![cook](alt-m9-servants/cook.png)

*cook* · 201 draw calls · 739718 triangles · clock 1.20 · haze

![pots](alt-m9-servants/pots.png)

*pots* · 221 draw calls · 803661 triangles · clock 1.20 · haze

![dog](alt-m9-servants/dog.png)

*dog* · 121 draw calls · 499645 triangles · clock 1.20 · haze

![end](alt-m9-servants/end.png)

*end* · 193 draw calls · 734426 triangles · clock 1.20 · haze

Player at end: mode foot, (-1025.83, -973.51), 17.3 km/h, health 100, wanted 0, on Ridge Road.

- ok: the mission is passed by key presses
- ok: stage kinds visited: dog, creep, crank
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m10-car

m10_aasmaan driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![threat](alt-m10-car/threat.png)

*threat* · 20 draw calls · 76284 triangles · clock 3.60 · haze

![getaway](alt-m10-car/getaway.png)

*getaway* · 132 draw calls · 592240 triangles · clock 6.35 · haze

![end](alt-m10-car/end.png)

*end* · 260 draw calls · 780676 triangles · clock 6.35 · haze

Player at end: mode foot, (-650.32, -871.77), 8 km/h, health 99.38026565663485, wanted 0, on Marine Drive.

- ok: the mission is passed by key presses
- ok: stage kinds visited: fight, climb, board, pursuit
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### alt-m10-talk

m10_aasmaan driven start to finish.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![milk](alt-m10-talk/milk.png)

*milk* · 18 draw calls · 67544 triangles · clock 3.60 · haze

![nerve](alt-m10-talk/nerve.png)

*nerve* · 124 draw calls · 592140 triangles · clock 6.35 · haze

![end](alt-m10-talk/end.png)

*end* · 193 draw calls · 679009 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.76, -871.31), 7.1 km/h, health 100, wanted 0, on Marine Drive.

- ok: the mission is passed by key presses
- ok: stage kinds visited: search, climb, timing
- ok: at most a quarter of the stages are driving
- ok: opening, middle and closing cutscenes played
- ok: the choices are in the save
- ok: back outdoors, on the ground, with no private door left behind

### retry-m8

m8_wedding: failed twice, retried from its checkpoints, finished.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![retry5](retry-m8/retry5.png)

*retry5* · 164 draw calls · 860899 triangles · clock 19.40 · haze

![retry12](retry-m8/retry12.png)

*retry12* · 155 draw calls · 783341 triangles · clock 19.40 · haze

![end](retry-m8/end.png)

*end* · 213 draw calls · 720027 triangles · clock 19.40 · haze

Player at end: mode foot, (-664.25, -931.27), 3.4 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: stage 5: failed, retried from a checkpoint with the key
- ok: stage 12: failed, retried from a checkpoint with the key
- ok: passed after two retries

### retry-m9

m9_colonel: failed twice, retried from its checkpoints, finished.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![retry12](retry-m9/retry12.png)

*retry12* · 230 draw calls · 835670 triangles · clock 1.20 · haze

![retry18](retry-m9/retry18.png)

*retry18* · 16 draw calls · 45358 triangles · clock 1.20 · haze

![end](retry-m9/end.png)

*end* · 233 draw calls · 868649 triangles · clock 1.20 · haze

Player at end: mode foot, (-1027.93, -972.05), 18.2 km/h, health 100, wanted 0, on Ridge Road.

- ok: stage 12: failed, retried from a checkpoint with the key
- ok: stage 18: failed, retried from a checkpoint with the key
- ok: passed after two retries

### retry-m10

m10_aasmaan: failed twice, retried from its checkpoints, finished.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&mute=1&nosave=1`

![retry7](retry-m10/retry7.png)

*retry7* · 16 draw calls · 51566 triangles · clock 3.60 · haze

![retry16](retry-m10/retry16.png)

*retry16* · 16 draw calls · 51568 triangles · clock 3.60 · haze

![end](retry-m10/end.png)

*end* · 190 draw calls · 611873 triangles · clock 6.35 · haze

Player at end: mode foot, (-648.87, -869.97), 0 km/h, health 55.29111668467522, wanted 0, on Marine Drive.

- ok: stage 7: failed, retried from a checkpoint with the key
- ok: stage 16: failed, retried from a checkpoint with the key
- ok: passed after two retries

### cuts-m8

m8_wedding: its cutscenes at full length.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&scenes=1&traffic=0&mute=1&nosave=1`

![0-m8-open](cuts-m8/0-m8-open.png)

*0-m8-open* · 153 draw calls · 551539 triangles · clock 19.40 · haze

![1-m8-mid](cuts-m8/1-m8-mid.png)

*1-m8-mid* · 165 draw calls · 671487 triangles · clock 19.40 · haze

![2-m8-mid](cuts-m8/2-m8-mid.png)

*2-m8-mid* · 160 draw calls · 622361 triangles · clock 19.40 · haze

![3-m8-close](cuts-m8/3-m8-close.png)

*3-m8-close* · 291 draw calls · 842303 triangles · clock 19.40 · haze

Player at end: mode cutscene, (-665.54, -930.27), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: m8-open is on the screen
- ok: m8-mid is on the screen
- ok: m8-mid is on the screen
- ok: m8-close is on the screen

### cuts-m9

m9_colonel: its cutscenes at full length.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&scenes=1&traffic=0&mute=1&nosave=1`

![0-m9-open](cuts-m9/0-m9-open.png)

*0-m9-open* · 145 draw calls · 663575 triangles · clock 16.20 · haze

![1-m9-mid](cuts-m9/1-m9-mid.png)

*1-m9-mid* · 111 draw calls · 590869 triangles · clock 1.20 · haze

![2-m9-sparrow](cuts-m9/2-m9-sparrow.png)

*2-m9-sparrow* · 17 draw calls · 55644 triangles · clock 1.20 · haze

![3-m9-colonel](cuts-m9/3-m9-colonel.png)

*3-m9-colonel* · 86 draw calls · 320437 triangles · clock 1.20 · haze

![4-m9-close](cuts-m9/4-m9-close.png)

*4-m9-close* · 170 draw calls · 560907 triangles · clock 1.20 · haze

Player at end: mode cutscene, (-1053.13, -1021.77), 0 km/h, health 100, wanted 0, on grass.

- ok: m9-open is on the screen
- ok: m9-mid is on the screen
- ok: m9-sparrow is on the screen
- ok: m9-colonel is on the screen
- ok: m9-close is on the screen

### cuts-m10

m10_aasmaan: its cutscenes at full length.

URL: `/?seed=1&freeze=1&manual=1&time=20&pos=chowpatty&scenes=1&traffic=0&mute=1&nosave=1`

![0-m10-open](cuts-m10/0-m10-open.png)

*0-m10-open* · 180 draw calls · 700538 triangles · clock 3.60 · haze

![1-m10-mid](cuts-m10/1-m10-mid.png)

*1-m10-mid* · 15 draw calls · 51564 triangles · clock 3.60 · haze

![2-m10-mid](cuts-m10/2-m10-mid.png)

*2-m10-mid* · 17 draw calls · 63240 triangles · clock 3.60 · haze

![3-m10-roof](cuts-m10/3-m10-roof.png)

*3-m10-roof* · 175 draw calls · 715779 triangles · clock 6.35 · haze

![4-m10-roof](cuts-m10/4-m10-roof.png)

*4-m10-roof* · 106 draw calls · 541059 triangles · clock 6.35 · haze

![5-m10-close](cuts-m10/5-m10-close.png)

*5-m10-close* · 166 draw calls · 505047 triangles · clock 6.35 · haze

Player at end: mode cutscene, (-650, -870), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: m10-open is on the screen
- ok: m10-mid is on the screen
- ok: m10-mid is on the screen
- ok: m10-roof is on the screen
- ok: m10-roof is on the screen
- ok: m10-close is on the screen

### mapui8-foot-day

On foot at Flora Fountain, day: no mission, no wanted level.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=12&pos=flora&mute=1&nosave=1`

![foot-day](mapui8-foot-day/foot-day.png)

*foot-day* · 226 draw calls · 880722 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the road you are on and the district are named under the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap
- ok: five flat tones make up at least 80% of the minimap

### mapui8-drive-day

At the wheel on Marine Drive, day: first free, then wanted.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=12&pos=promenade&mute=1&nosave=1`

![drive-day](mapui8-drive-day/drive-day.png)

*drive-day* · 231 draw calls · 695934 triangles · clock 12.00 · clear

![wanted-day](mapui8-drive-day/wanted-day.png)

*wanted-day* · 178 draw calls · 633082 triangles · clock 12.00 · clear

Player at end: mode driving, (-488.99, -295.8), 61 km/h, health 100, wanted 3, on Marine Drive.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the road you are on and the district are named under the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap

### mapui8-foot-night

On foot at Flora Fountain, night: no mission, no wanted level.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=22&pos=flora&mute=1&nosave=1`

![foot-night](mapui8-foot-night/foot-night.png)

*foot-night* · 214 draw calls · 824998 triangles · clock 22.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the road you are on and the district are named under the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap
- ok: five flat tones make up at least 80% of the minimap

### mapui8-drive-night

At the wheel on Marine Drive, night: first free, then wanted.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=22&pos=promenade&mute=1&nosave=1`

![drive-night](mapui8-drive-night/drive-night.png)

*drive-night* · 259 draw calls · 734918 triangles · clock 22.00 · clear

![wanted-night](mapui8-drive-night/wanted-night.png)

*wanted-night* · 188 draw calls · 623929 triangles · clock 22.00 · clear

Player at end: mode driving, (-488.75, -347.15), 106.1 km/h, health 100, wanted 3, on Marine Drive.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the road you are on and the district are named under the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: no filter, glow, gradient or animation on the map box
- ok: nothing soft is painted on the minimap

### mapui8-mission

A running job: the accent line, its target, and the full map at night.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=18&pos=flora&mute=1&nosave=1`

![mission-foot](mapui8-mission/mission-foot.png)

*mission-foot* · 248 draw calls · 950831 triangles · clock 18.00 · clear

![mission-ride](mapui8-mission/mission-ride.png)

*mission-ride* · 247 draw calls · 798223 triangles · clock 18.00 · clear

![mission-full](mapui8-mission/mission-full.png)

*mission-full* · 246 draw calls · 796939 triangles · clock 23.00 · clear

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the job supplies a route and the map has it
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: no filter, glow or gradient on the full map
- ok: nothing soft is painted on the full map

### mapui8-idle

No job: no line, and nobody waiting is pointed at from the frame.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=15&pos=flora&mute=1&nosave=1`

![pin-arrow](mapui8-idle/pin-arrow.png)

*pin-arrow* · 275 draw calls · 847715 triangles · clock 15.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no route without a job
- ok: no arrows on the frame without a job or a pin
- ok: with a pin: one arrow on the frame and a route

### mapui8-full

The whole sheet, one step in, close in; a pin by click; drag, wheel and keys still work.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=13&pos=flora&mute=1&nosave=1`

![full](mapui8-full/full.png)

*full* · 212 draw calls · 825032 triangles · clock 13.00 · clear

![full-near](mapui8-full/full-near.png)

*full-near* · 212 draw calls · 825032 triangles · clock 13.00 · clear

![full-pin](mapui8-full/full-pin.png)

*full-pin* · 212 draw calls · 825032 triangles · clock 13.00 · clear

![full-close](mapui8-full/full-close.png)

*full-close* · 212 draw calls · 825032 triangles · clock 13.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no filter, glow or gradient on the full map
- ok: nothing soft is painted on the full map
- ok: the wheel zooms
- ok: dragging pans and drops no pin
- ok: the arrow keys pan
- ok: a click sets a pin and draws its route
- ok: a click on the pin lifts it

### mapui8-sizes

The box and the sheet at other window sizes.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=17&pos=cst&mute=1&nosave=1`

![hud-1920x1080](mapui8-sizes/hud-1920x1080.png)

*hud-1920x1080* · 215 draw calls · 741715 triangles · clock 17.00 · clear

![hud-1024x768](mapui8-sizes/hud-1024x768.png)

*hud-1024x768* · 250 draw calls · 734532 triangles · clock 17.00 · clear

![hud-640x360](mapui8-sizes/hud-640x360.png)

*hud-640x360* · 221 draw calls · 740608 triangles · clock 17.00 · clear

![hud-600x900](mapui8-sizes/hud-600x900.png)

*hud-600x900* · 156 draw calls · 536642 triangles · clock 17.00 · clear

![full-1920x1080](mapui8-sizes/full-1920x1080.png)

*full-1920x1080* · 156 draw calls · 536642 triangles · clock 17.00 · clear

![full-640x360](mapui8-sizes/full-640x360.png)

*full-640x360* · 156 draw calls · 536642 triangles · clock 17.00 · clear

Player at end: mode foot, (175.7, -408.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map
- ok: the minimap is a square at the lower left, inside the screen
- ok: no other HUD box lies over the map

### mapui8-cost

Time to draw one minimap frame, with a route and a wanted level.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=20&pos=flora&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 3, on Veer Nariman Road.

- ok: one minimap frame costs no more than before round 8

### story-m1_delivery

m1_delivery: opening scene, set-piece (combo), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m1_delivery/set-piece.png)

*set-piece* · 158 draw calls · 575385 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (combo) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m2_chase

m2_chase: opening scene, set-piece (footchase), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m2_chase/set-piece.png)

*set-piece* · 213 draw calls · 703614 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (footchase) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m3_tail

m3_tail: opening scene, set-piece (escort), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m3_tail/set-piece.png)

*set-piece* · 173 draw calls · 691478 triangles · clock 20.00 · haze

Player at end: mode foot, (-427.77, -690.25), 0 km/h, health 100, wanted 0, on plaza.

- ok: the set-piece (escort) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m4_heist

m4_heist: opening scene, set-piece (timing), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m4_heist/set-piece.png)

*set-piece* · 188 draw calls · 632636 triangles · clock 20.00 · haze

Player at end: mode driving, (151.96, 699.1), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the set-piece (timing) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m5_finale

m5_finale: opening scene, set-piece (fight), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m5_finale/set-piece.png)

*set-piece* · 104 draw calls · 295761 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (fight) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m6_maproom

m6_maproom: opening scene, set-piece (bearing), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m6_maproom/set-piece.png)

*set-piece* · 271 draw calls · 990570 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (bearing) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### story-m7_ice

m7_ice: opening scene, set-piece (bid), a recorded choice and a closing scene, by scripted play.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![set-piece](story-m7_ice/set-piece.png)

*set-piece* · 245 draw calls · 742499 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.97, -84.61), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the set-piece (bid) is reached
- ok: the mission is passed
- ok: at least four kinds of stage, at most a third of them plain driving
- ok: a choice was made and is in the save
- ok: a cutscene opened and closed it, with a talk between

### m9-platform

Mission 3 at Churchgate: put back up off the track, a local that waits, boarding by key presses to the end.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![track](m9-platform/track.png)

*track* · 204 draw calls · 867348 triangles · clock 20.00 · haze

![wait](m9-platform/wait.png)

*wait* · 287 draw calls · 1138273 triangles · clock 20.00 · haze

![spared](m9-platform/spared.png)

*spared* · 238 draw calls · 1448110 triangles · clock 20.00 · haze

![held](m9-platform/held.png)

*held* · 229 draw calls · 1436855 triangles · clock 20.00 · haze

Player at end: mode foot, (-447.93, -726.47), 0 km/h, health 100, wanted 0, on plaza.

- ok: a player on the track is hauled back up unhurt
- ok: the player can step back up off the track
- ok: the local waits for the player
- ok: only the set-up failure
- ok: boarded, ridden and passed

### m9-rooms

The study, the hall and the service floor: lit, furnished, nothing between the lens and the player.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=flora&mute=1&nosave=1`

![corridor](m9-rooms/corridor.png)

*corridor* · 16 draw calls · 51566 triangles · clock 20.00 · haze

![lift](m9-rooms/lift.png)

*lift* · 16 draw calls · 51566 triangles · clock 20.00 · haze

![fight](m9-rooms/fight.png)

*fight* · 20 draw calls · 80382 triangles · clock 20.00 · haze

![tape](m9-rooms/tape.png)

*tape* · 17 draw calls · 56342 triangles · clock 20.00 · haze

![stair](m9-rooms/stair.png)

*stair* · 16 draw calls · 51570 triangles · clock 20.00 · haze

![safe](m9-rooms/safe.png)

*safe* · 16 draw calls · 45358 triangles · clock 20.00 · haze

![study2](m9-rooms/study2.png)

*study2* · 16 draw calls · 45358 triangles · clock 20.00 · haze

![study3](m9-rooms/study3.png)

*study3* · 16 draw calls · 45358 triangles · clock 20.00 · haze

![hall](m9-rooms/hall.png)

*hall* · 16 draw calls · 42978 triangles · clock 20.00 · haze

![last](m9-rooms/last.png)

*last* · 16 draw calls · 42978 triangles · clock 20.00 · haze

Player at end: mode foot, (6202.6, -9), 0 km/h, health 100, wanted 0, on plaza.

- ok: no wall between the lens and the player from 200 places

### m9-glide

Under the canopy: seated in the harness, hands on the lines.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=flora&mute=1&nosave=1`

![g1](m9-glide/g1.png)

*g1* · 114 draw calls · 559399 triangles · clock 3.60 · haze

![g2](m9-glide/g2.png)

*g2* · 170 draw calls · 581994 triangles · clock 3.60 · haze

![g3](m9-glide/g3.png)

*g3* · 77 draw calls · 382712 triangles · clock 3.60 · haze

Player at end: mode cutscene, (-1080.06, -919.32), 0 km/h, health 100, wanted 0, on grass.

- ok: the glide clip plays

### m9-death

Knocked out between four vehicles: the lens is outside all of them and sees the body.

URL: `/?seed=2026&freeze=1&manual=1&time=21&pos=120,229&peds=0&mute=1&nosave=1`

![alive](m9-death/alive.png)

*alive* · 190 draw calls · 817102 triangles · clock 21.00 · haze

![one](m9-death/one.png)

*one* · 227 draw calls · 808434 triangles · clock 21.00 · haze

![two](m9-death/two.png)

*two* · 189 draw calls · 885680 triangles · clock 21.00 · haze

Player at end: mode dead, (120, 229), 0 km/h, health 0, wanted 0, on K. Dubash Marg.

- ok: the lens is in no vehicle

### m9-openings

All ten openings, the first shots of each.

URL: `/?seed=1947&freeze=1&manual=1&time=18.5&pos=flora&scenes=1&weather=clear&mute=1&nosave=1`

![0a](m9-openings/0a.png)

*0a* · 276 draw calls · 866338 triangles · clock 18.50 · clear

![0b](m9-openings/0b.png)

*0b* · 228 draw calls · 804359 triangles · clock 18.50 · clear

![1a](m9-openings/1a.png)

*1a* · 227 draw calls · 693185 triangles · clock 18.50 · clear

![1b](m9-openings/1b.png)

*1b* · 257 draw calls · 671928 triangles · clock 18.50 · clear

![2a](m9-openings/2a.png)

*2a* · 209 draw calls · 556808 triangles · clock 18.50 · clear

![2b](m9-openings/2b.png)

*2b* · 187 draw calls · 538370 triangles · clock 18.50 · clear

![3a](m9-openings/3a.png)

*3a* · 210 draw calls · 661316 triangles · clock 18.50 · clear

![3b](m9-openings/3b.png)

*3b* · 247 draw calls · 706901 triangles · clock 18.50 · clear

![4a](m9-openings/4a.png)

*4a* · 205 draw calls · 759061 triangles · clock 18.50 · clear

![4b](m9-openings/4b.png)

*4b* · 187 draw calls · 726536 triangles · clock 18.50 · clear

![5a](m9-openings/5a.png)

*5a* · 227 draw calls · 841032 triangles · clock 18.50 · clear

![5b](m9-openings/5b.png)

*5b* · 281 draw calls · 899063 triangles · clock 18.50 · clear

![6a](m9-openings/6a.png)

*6a* · 190 draw calls · 546371 triangles · clock 18.50 · clear

![6b](m9-openings/6b.png)

*6b* · 195 draw calls · 605658 triangles · clock 18.50 · clear

![7a](m9-openings/7a.png)

*7a* · 150 draw calls · 514702 triangles · clock 19.40 · clear

![7b](m9-openings/7b.png)

*7b* · 209 draw calls · 586050 triangles · clock 19.40 · clear

![8a](m9-openings/8a.png)

*8a* · 182 draw calls · 830782 triangles · clock 16.20 · clear

![8b](m9-openings/8b.png)

*8b* · 197 draw calls · 866961 triangles · clock 16.20 · clear

![9a](m9-openings/9a.png)

*9a* · 232 draw calls · 754977 triangles · clock 3.60 · clear

![9b](m9-openings/9b.png)

*9b* · 254 draw calls · 745423 triangles · clock 3.60 · clear

Player at end: mode cutscene, (-735.37, -1003.6), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 196 draw calls · 709844 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 215 draw calls · 663346 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 196 draw calls · 709844 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 275 draw calls · 751390 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 196 draw calls · 709844 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 188 draw calls · 1207885 triangles · clock 20.00 · haze

Player at end: mode foot, (-427.77, -690.25), 0 km/h, health 100, wanted 0, on plaza.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 197 draw calls · 710632 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 111 draw calls · 256692 triangles · clock 20.00 · haze

Player at end: mode driving, (151.96, 699.1), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 197 draw calls · 711088 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 235 draw calls · 599826 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 223 draw calls · 898720 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 217 draw calls · 754702 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 233 draw calls · 728677 triangles · clock 20.00 · haze

Player at end: mode driving, (179.69, -531.27), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 208 draw calls · 740663 triangles · clock 20.00 · haze

Player at end: mode foot, (59.6, 213.41), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 250 draw calls · 713980 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 186 draw calls · 555782 triangles · clock 19.50 · haze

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

*firing* · 156 draw calls · 516838 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 180 draw calls · 526772 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 90, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 166 draw calls · 626278 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 166 draw calls · 626270 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.92, 549.32), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 171 draw calls · 617577 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 132 draw calls · 254192 triangles · clock 20.00 · haze

Player at end: mode driving, (-596.82, 368.24), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 150 draw calls · 545637 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 177 draw calls · 634425 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 311 draw calls · 986745 triangles · clock 21.50 · haze

Player at end: mode driving, (27.61, 130.31), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: three rivals, and they are racing
- ok: winning pays the prize

### races-routes

All three race routes: rivals complete a good part of each without help.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=regal&time=21&mute=1&nosave=1`

Player at end: mode foot, (36.78, 485.95), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: on every route at least two rivals reach the finish

### wasted

Health to zero: the screen, the fade, the hospital, the bill.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=churchgate&time=21&mute=1&nosave=1`

![wasted](wasted/wasted.png)

*wasted* · 206 draw calls · 679177 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 250 draw calls · 662821 triangles · clock 21.00 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 195 draw calls · 543664 triangles · clock 21.00 · haze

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

*hud-driving* · 244 draw calls · 925168 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 236 draw calls · 896126 triangles · clock 20.60 · clear

Player at end: mode driving, (-8.46, -6.84), 6.1 km/h, health 72, wanted 0, on Veer Nariman Road.

- ok: PLAY systems together cost under 1 ms per step

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 206 draw calls · 860948 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 118 draw calls · 497243 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 118 draw calls · 497243 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 133 draw calls · 569965 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 132 draw calls · 569965 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 118 draw calls · 497243 triangles · clock 21.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: Esc pauses
- FAILED: P resumes
- FAILED: M opens the map
- FAILED: a click sets a waypoint and the GPS draws a route
- FAILED: M closes the map

- **GATE FAILED**: assert failed: P resumes
- **GATE FAILED**: assert failed: M opens the map
- **GATE FAILED**: assert failed: a click sets a waypoint and the GPS draws a route
- **GATE FAILED**: assert failed: M closes the map

### title

The title screen (skipped automatically in the harness; opened here by hand).

URL: `/?seed=1947&freeze=1&pos=marine-drive&time=19.4&mute=1&nosave=1`

![title](title/title.png)

*title* · 214 draw calls · 802549 triangles · clock 19.40 · haze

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

*en-route-0* · 215 draw calls · 765122 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 206 draw calls · 833597 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 260 draw calls · 980988 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.11, -81.81), 5.4 km/h, health 75.28960000000004, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 209 draw calls · 726966 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 245 draw calls · 1050919 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 205 draw calls · 938579 triangles · clock 20.00 · haze

Player at end: mode foot, (129.56, -265.67), 0.3 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- FAILED: m1 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m1 is passed by driving, with no teleports

### driven-m1-seed2026

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed2026/en-route-0.png)

*en-route-0* · 206 draw calls · 756665 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed2026/en-route-2.png)

*en-route-2* · 239 draw calls · 932091 triangles · clock 20.00 · haze

![end](driven-m1-seed2026/end.png)

*end* · 312 draw calls · 998992 triangles · clock 20.00 · haze

Player at end: mode driving, (-311, -81.85), 7.1 km/h, health 93.18823274065942, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m2

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2/en-route-0.png)

*en-route-0* · 179 draw calls · 607195 triangles · clock 20.00 · haze

![en-route-2](driven-m2/en-route-2.png)

*en-route-2* · 231 draw calls · 801137 triangles · clock 20.00 · haze

![end](driven-m2/end.png)

*end* · 256 draw calls · 930020 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.33, -81.67), 7.6 km/h, health 45.60490835500697, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed7

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed7/en-route-0.png)

*en-route-0* · 180 draw calls · 579454 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed7/en-route-2.png)

*en-route-2* · 201 draw calls · 680063 triangles · clock 20.00 · haze

![end](driven-m2-seed7/end.png)

*end* · 242 draw calls · 1001953 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.57, -81.62), 6.7 km/h, health 42.98180892100116, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed2026

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed2026/en-route-0.png)

*en-route-0* · 247 draw calls · 950108 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed2026/en-route-2.png)

*en-route-2* · 244 draw calls · 820208 triangles · clock 20.00 · haze

![end](driven-m2-seed2026/end.png)

*end* · 220 draw calls · 845755 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.52, -81.65), 6.4 km/h, health 28.37932238129423, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 270 draw calls · 848136 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 201 draw calls · 734992 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 200 draw calls · 1261016 triangles · clock 20.00 · haze

Player at end: mode foot, (-427.77, -690.25), 0 km/h, health 65.68000000000012, wanted 0, on plaza.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed7

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed7/en-route-0.png)

*en-route-0* · 250 draw calls · 870866 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed7/en-route-2.png)

*en-route-2* · 245 draw calls · 837975 triangles · clock 20.00 · haze

![end](driven-m3-seed7/end.png)

*end* · 182 draw calls · 1105400 triangles · clock 20.00 · haze

Player at end: mode foot, (-427.77, -690.25), 0 km/h, health 81.12400000000007, wanted 0, on plaza.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 275 draw calls · 934145 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 251 draw calls · 985790 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 187 draw calls · 1231914 triangles · clock 20.00 · haze

Player at end: mode foot, (-427.77, -690.25), 0 km/h, health 55.384000000000114, wanted 0, on plaza.

- ok: m3 is passed by driving, with no teleports

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 197 draw calls · 767768 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 282 draw calls · 989543 triangles · clock 20.00 · haze

![end](driven-m4/end.png)

*end* · 171 draw calls · 513170 triangles · clock 20.00 · haze

Player at end: mode driving, (155.75, 692.68), 3.3 km/h, health 83.65095000000039, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 208 draw calls · 770635 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 212 draw calls · 881839 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 189 draw calls · 571099 triangles · clock 20.00 · haze

Player at end: mode driving, (153.87, 695.68), 3.4 km/h, health 87.18132086984656, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 177 draw calls · 646410 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 214 draw calls · 923752 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 199 draw calls · 554686 triangles · clock 20.00 · haze

Player at end: mode driving, (153.56, 696.33), 6.8 km/h, health 89.23159591402833, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m5

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5/en-route-0.png)

*en-route-0* · 280 draw calls · 1183501 triangles · clock 20.00 · haze

![en-route-2](driven-m5/en-route-2.png)

*en-route-2* · 319 draw calls · 1155737 triangles · clock 20.00 · haze

![end](driven-m5/end.png)

*end* · 232 draw calls · 883412 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.94, -79.47), 3.7 km/h, health 94.74826341214346, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed7

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed7/en-route-0.png)

*en-route-0* · 322 draw calls · 1386155 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed7/en-route-2.png)

*en-route-2* · 197 draw calls · 667295 triangles · clock 20.00 · haze

![end](driven-m5-seed7/end.png)

*end* · 257 draw calls · 951915 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.08, -81.61), 5.7 km/h, health 78.96067481798953, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed2026

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed2026/en-route-0.png)

*en-route-0* · 286 draw calls · 1216232 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed2026/en-route-2.png)

*en-route-2* · 122 draw calls · 364899 triangles · clock 20.00 · haze

![end](driven-m5-seed2026/end.png)

*end* · 249 draw calls · 913962 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.49, -78.52), 5 km/h, health 85.50332602536669, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.3&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 131 draw calls · 524967 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 284 draw calls · 845142 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 284 draw calls · 845142 triangles · clock 20.00 · haze

Player at end: mode foot, (446.94, -262.2), 0 km/h, health 100, wanted 2, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

### train-service

The passenger's side of the trains: ticket, prompt wording, arrival toast. Uses the real trains when present, else a stand-in that follows the contract in 13.1.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](train-service/platform.png)

*platform* · 223 draw calls · 851267 triangles · clock 11.00 · clear

![arrived](train-service/arrived.png)

*arrived* · 180 draw calls · 799098 triangles · clock 11.00 · clear

Player at end: mode foot, (-300, -168), 0 km/h, health 100, wanted 0, on rail.

- ok: prompts name the line and the station
- ok: one ticket, ten rupees, charged once
- ok: arrival toasts at both ends

### sit-prompt

PEOPLE's prompt (sit, board) is drawn by the HUD, and a mission prompt still wins over it.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=18.5&weather=clear&pos=promenade&mute=1&nosave=1`

![sit-prompt](sit-prompt/sit-prompt.png)

*sit-prompt* · 87 draw calls · 258394 triangles · clock 18.50 · clear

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

*hud-1920x1080* · 249 draw calls · 827991 triangles · clock 20.00 · haze

![hud-1280x720](responsive/hud-1280x720.png)

*hud-1280x720* · 227 draw calls · 775209 triangles · clock 20.00 · haze

![hud-1024x768](responsive/hud-1024x768.png)

*hud-1024x768* · 205 draw calls · 700246 triangles · clock 20.00 · haze

![hud-640x360](responsive/hud-640x360.png)

*hud-640x360* · 221 draw calls · 781837 triangles · clock 20.00 · haze

![hud-600x900](responsive/hud-600x900.png)

*hud-600x900* · 185 draw calls · 619399 triangles · clock 20.00 · haze

![pause-600x900](responsive/pause-600x900.png)

*pause-600x900* · 213 draw calls · 672391 triangles · clock 20.00 · haze

![pause-640x360](responsive/pause-640x360.png)

*pause-640x360* · 253 draw calls · 826227 triangles · clock 20.00 · haze

![map-640x360](responsive/map-640x360.png)

*map-640x360* · 224 draw calls · 772835 triangles · clock 20.00 · haze

![map-1280x720](responsive/map-1280x720.png)

*map-1280x720* — station icons · 252 draw calls · 826075 triangles · clock 20.00 · haze

![ticket-640x360](responsive/ticket-640x360.png)

*ticket-640x360* · 218 draw calls · 761835 triangles · clock 20.00 · haze

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing off screen and nothing on top of anything else at any size

### train-ride

A real ride with key presses only: stand at an open doorway at Churchgate, press E, go out and back, press E.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![doorway](train-ride/doorway.png)

*doorway* · 176 draw calls · 692328 triangles · clock 11.00 · clear

![riding](train-ride/riding.png)

*riding* · 264 draw calls · 946394 triangles · clock 11.00 · clear

![arrival](train-ride/arrival.png)

*arrival* · 192 draw calls · 1018648 triangles · clock 11.00 · clear

![got-off](train-ride/got-off.png)

*got-off* · 202 draw calls · 844562 triangles · clock 11.00 · clear

Player at end: mode foot, (-304.7, -189.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: aboard, the HUD names the train or its station, not a city district or road
- ok: E boards, the prompt names the fare, ten rupees are charged once
- ok: the arrival is announced and E gets off at the platform

### respawn-all

Every hospital and police station: respawn on a footpath, camera at full arm, street chip fresh.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![last-station](respawn-all/last-station.png)

*last-station* · 176 draw calls · 663932 triangles · clock 13.00 · haze

Player at end: mode foot, (160.76, -692.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all eight respawns stand on an open footpath
- ok: the camera has room behind the player
- ok: the street chip names the street the player is on

### vada-pav

Every vada pav stall sells: E, 20 rupees, +25 health.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&mute=1&nosave=1`

![stall](vada-pav/stall.png)

*stall* · 196 draw calls · 684884 triangles · clock 11.00 · clear

![map-icons](vada-pav/map-icons.png)

*map-icons* · 197 draw calls · 684870 triangles · clock 11.00 · clear

Player at end: mode foot, (-488.89, -40.39), 0 km/h, health 75.00000000000027, wanted 0, on Marine Drive.

- ok: at least eight stalls sell a vada pav for 20 rupees and +25 health

### combat-feel

Player hit feedback, recoil and the death sequence.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![player-hit](combat-feel/player-hit.png)

*player-hit* · 154 draw calls · 516384 triangles · clock 12.00 · clear

![death-1](combat-feel/death-1.png)

*death-1* · 158 draw calls · 510550 triangles · clock 12.00 · clear

![death-2](combat-feel/death-2.png)

*death-2* · 130 draw calls · 456112 triangles · clock 12.00 · clear

Player at end: mode dead, (-178, 120), 0 km/h, health 0, wanted 0, on grass.

- ok: recoil climbs and settles back

### combat-rifle

Aimed rifle fire at a hostile 12 m away: first round, hits to kill, recoil in degrees, stagger, hit marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![hit-marker](combat-rifle/hit-marker.png)

*hit-marker* · 159 draw calls · 552346 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 1, on grass.

- ok: the first aimed round lands at 12 m
- ok: the rifle kills in four hits or fewer
- ok: the sight climbs 2 to 5 degrees and comes back

### marker-near

Standing in, and 25 m from, the story marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&weather=clear&mute=1&nosave=1`

![in-ring](marker-near/in-ring.png)

*in-ring* · 201 draw calls · 635858 triangles · clock 20.00 · clear

![from-26m](marker-near/from-26m.png)

*from-26m* · 282 draw calls · 762845 triangles · clock 20.00 · clear

Player at end: mode foot, (-338.28, -78.95), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### combat-cover

Cover: crouch behind a parked car with Q, get shot at, lean out to aim, fire back.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![in-cover](combat-cover/in-cover.png)

*in-cover* · 178 draw calls · 646998 triangles · clock 16.00 · clear

![under-fire](combat-cover/under-fire.png)

*under-fire* · 174 draw calls · 700212 triangles · clock 16.00 · clear

![return-fire](combat-cover/return-fire.png)

*return-fire* · 172 draw calls · 710507 triangles · clock 16.00 · clear

Player at end: mode foot, (111.05, -261.66), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: Q takes cover behind the car

### combat-punch

Bare hands: the wind-up, the blow landing, the man going down.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![wind-up](combat-punch/wind-up.png)

*wind-up* · 183 draw calls · 727126 triangles · clock 16.00 · clear

![contact](combat-punch/contact.png)

*contact* · 163 draw calls · 710126 triangles · clock 16.00 · clear

![down](combat-punch/down.png)

*down* · 169 draw calls · 749478 triangles · clock 16.00 · clear

Player at end: mode foot, (118.79, -269.82), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the punch lands

### play-stars-5

Five beacons on the HUD while the player is still on his feet.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.5&peds=0.4&time=21&weather=clear&pos=churchgate&mute=1&nosave=1`

![stars-5](play-stars-5/stars-5.png)

*stars-5* · 247 draw calls · 919526 triangles · clock 21.00 · clear

Player at end: mode driving, (-268, -72), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: five stars and still at large

### out-cold-explosion

Killed by an explosion: the Out cold screen is dark and readable from the first frame.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=churchgate&mute=1&nosave=1`

![blast](out-cold-explosion/blast.png)

*blast* · 251 draw calls · 742940 triangles · clock 12.00 · clear

![out-cold](out-cold-explosion/out-cold.png)

*out-cold* · 197 draw calls · 671739 triangles · clock 12.00 · clear

Player at end: mode dead, (-268, -72), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

### shop-stock

Counter goods of the three kinds of kiosk, close up.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![food](shop-stock/food.png)

*food* · 175 draw calls · 451632 triangles · clock 11.00 · clear

![arms](shop-stock/arms.png)

*arms* · 203 draw calls · 602577 triangles · clock 11.00 · clear

![garage](shop-stock/garage.png)

*garage* · 133 draw calls · 355090 triangles · clock 11.00 · clear

Player at end: mode foot, (-86.9, 549.44), 2 km/h, health 100, wanted 0, on Wodehouse Road.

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

*m6_maproom-start* · 196 draw calls · 709844 triangles · clock 20.00 · haze

![m6_maproom-passed](mission-m6_maproom-pass/m6_maproom-passed.png)

*m6_maproom-passed* · 212 draw calls · 683891 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m6_maproom reaches PASSED
- ok: the fee is paid

### mission-m7_ice-pass

Story mission Eleven Blocks of Ice from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m7_ice-start](mission-m7_ice-pass/m7_ice-start.png)

*m7_ice-start* · 196 draw calls · 709844 triangles · clock 20.00 · haze

![m7_ice-passed](mission-m7_ice-pass/m7_ice-passed.png)

*m7_ice-passed* · 186 draw calls · 577334 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.97, -84.61), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m7_ice reaches PASSED
- ok: the fee is paid

### driven-m6

m6_maproom driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m6/en-route-0.png)

*en-route-0* · 193 draw calls · 800475 triangles · clock 20.00 · haze

![en-route-2](driven-m6/en-route-2.png)

*en-route-2* · 301 draw calls · 1233209 triangles · clock 20.00 · haze

![end](driven-m6/end.png)

*end* · 283 draw calls · 1082059 triangles · clock 20.00 · haze

Player at end: mode foot, (337.5, -360.45), 0 km/h, health 90.11736531196158, wanted 0, on Walchand Hirachand Marg.

- FAILED: the job is passed by driving, with no teleports

- **GATE FAILED**: assert failed: the job is passed by driving, with no teleports

### driven-m7

m7_ice driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=gateway&mute=1&nosave=1`

![en-route-0](driven-m7/en-route-0.png)

*en-route-0* · 335 draw calls · 1308596 triangles · clock 20.00 · haze

![en-route-2](driven-m7/en-route-2.png)

*en-route-2* · 303 draw calls · 1092456 triangles · clock 20.00 · haze

![end](driven-m7/end.png)

*end* · 273 draw calls · 1002832 triangles · clock 20.00 · haze

Player at end: mode driving, (-313.07, -79.96), 0 km/h, health 67.62960369851986, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports

### side-dabba

Side job Dabba Dash: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![offer](side-dabba/offer.png)

*offer* · 223 draw calls · 723353 triangles · clock 20.00 · haze

![under-way](side-dabba/under-way.png)

*under-way* · 232 draw calls · 726212 triangles · clock 20.00 · haze

![paid](side-dabba/paid.png)

*paid* · 232 draw calls · 754323 triangles · clock 20.00 · haze

Player at end: mode driving, (-319.75, 313.44), 0 km/h, health 100, wanted 0, on Madame Cama Road.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### side-sights

Side job The Scenic Fare: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![offer](side-sights/offer.png)

*offer* · 256 draw calls · 899553 triangles · clock 20.00 · haze

![under-way](side-sights/under-way.png)

*under-way* · 259 draw calls · 875250 triangles · clock 20.00 · haze

![paid](side-sights/paid.png)

*paid* · 234 draw calls · 611738 triangles · clock 20.00 · haze

Player at end: mode driving, (-468.33, -434.45), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### side-launch

Side job The Last Launch: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![offer](side-launch/offer.png)

*offer* · 293 draw calls · 978530 triangles · clock 20.00 · haze

![under-way](side-launch/under-way.png)

*under-way* · 145 draw calls · 484468 triangles · clock 20.00 · haze

![paid](side-launch/paid.png)

*paid* · 118 draw calls · 369444 triangles · clock 20.00 · haze

Player at end: mode driving, (228.15, 504.7), 0 km/h, health 100, wanted 0, on water.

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

*dial* · 204 draw calls · 812935 triangles · clock 20.00 · haze

![picker](radio-picker/picker.png)

*picker* · 236 draw calls · 887562 triangles · clock 20.00 · haze

![radio-page](radio-picker/radio-page.png)

*radio-page* · 237 draw calls · 893990 triangles · clock 20.00 · haze

![people](radio-picker/people.png)

*people* · 237 draw calls · 893990 triangles · clock 20.00 · haze

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: . tunes up
- ok: , tunes down
- ok: N lists every station
- ok: 0 is off
- ok: a click on the page tunes in
- ok: the People page lists the cast
- FAILED: the HUD names the station

- **GATE FAILED**: assert failed: the HUD names the station

### indoor-ui

A pretend room set by the scenario: its name, a plaque, the counter, a hushed street, and back outside.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![plaque](indoor-ui/plaque.png)

*plaque* · 195 draw calls · 711342 triangles · clock 20.00 · haze

![counter](indoor-ui/counter.png)

*counter* · 219 draw calls · 823421 triangles · clock 20.00 · haze

Player at end: mode foot, (-25, 1), 0 km/h, health 46.999999999999886, wanted 0, on Veer Nariman Road.

- ok: the room is named, the road is not, the plaque reads
- ok: the counter opens the food menu under the room’s name
- ok: food is sold, and outside the district is back

### hud-names

One name at a time: no road plate under a district of the same name, a small pay slip at the wheel, a title card when somebody first speaks.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![marine-drive](hud-names/marine-drive.png)

*marine-drive* · 167 draw calls · 509892 triangles · clock 20.00 · haze

![slip](hud-names/slip.png)

*slip* · 154 draw calls · 509652 triangles · clock 20.00 · haze

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the road plate does not repeat the district
- ok: the slip covers under 9% of the screen and Savitri is introduced

### scenes8-cutscene

Three shots, two actors, a question; the world as it was afterwards.

URL: `/?seed=1947&manual=1&scenes=1&freeze=1&time=18.5&weather=clear&pos=flora&mute=1&nosave=1`

![1-wide](scenes8-cutscene/1-wide.png)

*1-wide* · 287 draw calls · 902723 triangles · clock 18.50 · clear

![2-two](scenes8-cutscene/2-two.png)

*2-two* · 263 draw calls · 848402 triangles · clock 18.50 · clear

![2b-two](scenes8-cutscene/2b-two.png)

*2b-two* · 191 draw calls · 741553 triangles · clock 18.50 · clear

![3-over](scenes8-cutscene/3-over.png)

*3-over* · 240 draw calls · 1067898 triangles · clock 18.50 · clear

![4-choice](scenes8-cutscene/4-choice.png)

*4-choice* · 206 draw calls · 986613 triangles · clock 18.50 · clear

![5-reverse](scenes8-cutscene/5-reverse.png)

*5-reverse* · 205 draw calls · 748740 triangles · clock 18.50 · clear

![6-after](scenes8-cutscene/6-after.png)

*6-after* · 316 draw calls · 1120832 triangles · clock 18.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the scene is running
- ok: letterbox in place
- ok: HUD hidden
- ok: both faces in the frame
- ok: subtitle with the name
- ok: her mouth moves as she speaks
- ok: the listener’s view of the speaker
- ok: a detailed face at 1.4 to 3.1 m
- ok: the question is asked
- ok: arrows move the choice
- ok: Enter picks it
- ok: the reverse shot shows Kabir
- ok: over, with its result
- ok: player, camera and law as they were, within 0.1 m
- ok: bars gone, HUD back

### scenes8-cover

No cameras given: the scene covers itself. Three cast members, every gesture, night.

URL: `/?seed=1947&manual=1&scenes=1&freeze=1&time=22.5&weather=clear&pos=gateway&mute=1&nosave=1`

![1-walk-in](scenes8-cover/1-walk-in.png)

*1-walk-in* · 180 draw calls · 480440 triangles · clock 22.50 · clear

![2-laugh](scenes8-cover/2-laugh.png)

*2-laugh* · 171 draw calls · 675239 triangles · clock 22.50 · clear

![3-nalini](scenes8-cover/3-nalini.png)

*3-nalini* · 226 draw calls · 1125164 triangles · clock 22.50 · clear

![4-kabir](scenes8-cover/4-kabir.png)

*4-kabir* · 181 draw calls · 821885 triangles · clock 22.50 · clear

![5-shrug](scenes8-cover/5-shrug.png)

*5-shrug* · 222 draw calls · 882887 triangles · clock 22.50 · clear

![6-phone](scenes8-cover/6-phone.png)

*6-phone* · 217 draw calls · 693339 triangles · clock 22.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: Bosco speaks in frame
- ok: the cut goes to Nalini
- ok: the cut goes to Kabir
- ok: all as it was

### scenes8-car

Kabir at the wheel, Firoza riding: inside and outside the taxi.

URL: `/?seed=1947&manual=1&scenes=1&freeze=1&time=18.5&weather=clear&veh=taxi&mute=1&nosave=1`

![1-outside](scenes8-car/1-outside.png)

*1-outside* · 195 draw calls · 773352 triangles · clock 18.50 · clear

![2-inside](scenes8-car/2-inside.png)

*2-inside* · 312 draw calls · 1074487 triangles · clock 18.50 · clear

![3-after](scenes8-car/3-after.png)

*3-after* · 278 draw calls · 998967 triangles · clock 18.50 · clear

Player at end: mode driving, (-480, -218.77), 21.4 km/h, health 100, wanted 0, on Marine Drive.

- ok: the driver’s face in the frame
- ok: car, place and speed as they were

### scenes8-talk

A conversation in play with a named person in the street.

URL: `/?seed=1947&manual=1&scenes=1&freeze=1&time=18.5&weather=clear&pos=flora&mute=1&nosave=1`

![1-talk](scenes8-talk/1-talk.png)

*1-talk* · 257 draw calls · 971478 triangles · clock 18.50 · clear

![2-question](scenes8-talk/2-question.png)

*2-question* · 230 draw calls · 940433 triangles · clock 18.50 · clear

Player at end: mode foot, (-30.15, 2.3), 7.8 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no letterbox, player in control
- ok: subtitle with the name
- ok: he turns to the player
- ok: E goes on to the next line
- ok: the question is on the HUD
- ok: it covers nothing else
- ok: the player can still walk
- ok: 2 answers, and draws no gun

### scenes8-banter

Chatter at the wheel: one line at a time, the car still the player’s.

URL: `/?seed=1947&manual=1&scenes=1&freeze=1&time=18.5&weather=clear&veh=taxi&mute=1&nosave=1`

![1-banter](scenes8-banter/1-banter.png)

*1-banter* · 285 draw calls · 1050573 triangles · clock 18.50 · clear

Player at end: mode driving, (-490.14, -455.43), 40 km/h, health 100, wanted 0, on Marine Drive.

- ok: a subtitle and no letterbox
- ok: still driving
- ok: three lines, in order, one after another

### scenes8-skip

Hold Space to skip; the question is still asked; seen scenes can be passed over.

URL: `/?seed=1947&manual=1&scenes=1&freeze=1&time=18.5&weather=clear&pos=flora&mute=1&nosave=1`

![1-hold](scenes8-skip/1-hold.png)

*1-hold* · 234 draw calls · 846176 triangles · clock 18.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the prompt is there
- ok: the hold fills
- ok: the question is still asked
- ok: answered with 1, then over
- ok: all as it was
- ok: a scene seen before is passed over when the save says so

### scenes8-idle

Before a job: no guidance, only the giver’s marker and blip. All of it from the moment a job starts.

URL: `/?seed=1947&manual=1&freeze=1&time=18.5&weather=clear&pos=promenade&mute=1&nosave=1`

![1-idle](scenes8-idle/1-idle.png)

*1-idle* · 211 draw calls · 859931 triangles · clock 18.50 · clear

![2-job](scenes8-idle/2-job.png)

*2-job* · 267 draw calls · 950632 triangles · clock 18.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no objective panel while idle
- ok: no next line, distance or tips
- ok: no route
- ok: no pointer
- ok: no light column
- ok: the giver’s marker and blip are there
- ok: the objective appears with the job
- ok: and its column
- ok: and goes with it

### scenes8-openings

Every story mission’s opening played in full: whoever speaks is in the picture, close enough to read.

URL: `/?seed=1947&manual=1&scenes=1&freeze=1&time=18.5&weather=clear&pos=flora&mute=1&nosave=1`

![m1_delivery](scenes8-openings/m1_delivery.png)

*m1_delivery* · 203 draw calls · 801975 triangles · clock 18.50 · clear

![m2_chase](scenes8-openings/m2_chase.png)

*m2_chase* · 261 draw calls · 815473 triangles · clock 18.50 · clear

![m3_tail](scenes8-openings/m3_tail.png)

*m3_tail* · 264 draw calls · 823186 triangles · clock 18.50 · clear

![m4_heist](scenes8-openings/m4_heist.png)

*m4_heist* · 249 draw calls · 948761 triangles · clock 18.50 · clear

![m5_finale](scenes8-openings/m5_finale.png)

*m5_finale* · 217 draw calls · 853661 triangles · clock 18.50 · clear

![m6_maproom](scenes8-openings/m6_maproom.png)

*m6_maproom* · 209 draw calls · 814558 triangles · clock 18.50 · clear

![m7_ice](scenes8-openings/m7_ice.png)

*m7_ice* · 312 draw calls · 1160079 triangles · clock 18.50 · clear

Player at end: mode foot, (48.12, 687.37), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: lines were spoken
- ok: every speaker is in the frame
- ok: every opening ends

### scenes8-poses

Leaning, sitting, a handover, a pull-back; then a phone call in play.

URL: `/?seed=1947&manual=1&scenes=1&freeze=1&time=19.2&weather=clear&pos=gateway&mute=1&nosave=1`

![1-poses](scenes8-poses/1-poses.png)

*1-poses* · 328 draw calls · 1213382 triangles · clock 19.20 · clear

![2-seated](scenes8-poses/2-seated.png)

*2-seated* · 116 draw calls · 681331 triangles · clock 19.20 · clear

![3-handover](scenes8-poses/3-handover.png)

*3-handover* · 159 draw calls · 534406 triangles · clock 19.20 · clear

![4-call](scenes8-poses/4-call.png)

*4-call* · 140 draw calls · 623021 triangles · clock 19.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: a seated speaker is framed
- ok: and a standing one
- ok: all as it was
- ok: with nobody there it is a phone call

### seasons8-day-strip

One camera on Marine Drive through 24 hours of a new game's date.

URL: `/?pos=marine-drive&date=06-10&weather=clear&cam=-484,5.5,-150,338,-3,64&manual=1&mute=1&nosave=1`

![0524-before-dawn](seasons8-day-strip/0524-before-dawn.png)

*0524-before-dawn* · 209 draw calls · 742757 triangles · clock 5.47 · clear

![0636-sunrise](seasons8-day-strip/0636-sunrise.png)

*0636-sunrise* · 252 draw calls · 797529 triangles · clock 6.67 · clear

![0900-morning](seasons8-day-strip/0900-morning.png)

*0900-morning* · 221 draw calls · 759625 triangles · clock 9.07 · clear

![1242-noon](seasons8-day-strip/1242-noon.png)

*1242-noon* · 219 draw calls · 781870 triangles · clock 12.77 · clear

![1700-afternoon](seasons8-day-strip/1700-afternoon.png)

*1700-afternoon* · 229 draw calls · 816216 triangles · clock 17.07 · clear

![1900-sunset](seasons8-day-strip/1900-sunset.png)

*1900-sunset* · 224 draw calls · 807205 triangles · clock 19.07 · clear

![2000-blue-hour](seasons8-day-strip/2000-blue-hour.png)

*2000-blue-hour* · 243 draw calls · 850208 triangles · clock 20.07 · clear

![0100-deep-night](seasons8-day-strip/0100-deep-night.png)

*0100-deep-night* · 215 draw calls · 765475 triangles · clock 1.07 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: before dawn: sun down, lamps on, night
- ok: after sunrise: low sun, lamps off
- ok: morning
- ok: noon: sun high, lamps off
- ok: late afternoon
- ok: sun on the sea, lamps coming on
- ok: blue hour: lamps and windows on
- ok: deep night: headlights on

### seasons8-clock

The clock runs a whole day from a new game by itself: length, sunrise, sunset, lamps, midnight, weather.

URL: `/?manual=1&peds=0&traffic=0&mute=1&nosave=1`

![start](seasons8-clock/start.png)

*start* · 145 draw calls · 473394 triangles · clock 18.28 · haze

![a-day-later](seasons8-clock/a-day-later.png)

*a-day-later* · 133 draw calls · 494974 triangles · clock 18.28 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: a new game starts dry on an early-monsoon evening
- ok: a day lasts between 20 and 48 real minutes
- ok: the sun rises once, about six
- ok: the sun sets once, about a quarter past seven
- ok: street lamps burn all night and are off by day
- ok: the date moves on once, at midnight
- ok: rain comes that first evening; weather only ever changes gradually
- ok: roads are still wet after the rain stops
- ok: it never rains for eight hours without a break

### seasons8-summer-marine-noon

summer at marine, noon.

URL: `/?pos=marine-drive&cam=-484,5.5,-150,338,-3,64&season=summer&weather=clear&time=12.67&freeze=1&mute=1&nosave=1`

![summer-marine-noon](seasons8-summer-marine-noon/summer-marine-noon.png)

*summer-marine-noon* · 196 draw calls · 721332 triangles · clock 12.67 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: noon sun stands at 82 degrees
- ok: season set, budgets hold

### seasons8-summer-marine-dusk

summer at marine, dusk.

URL: `/?pos=marine-drive&cam=-484,5.5,-150,338,-3,64&season=summer&weather=clear&time=18.82&freeze=1&mute=1&nosave=1`

![summer-marine-dusk](seasons8-summer-marine-dusk/summer-marine-dusk.png)

*summer-marine-dusk* · 202 draw calls · 772178 triangles · clock 18.82 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sun is low
- ok: season set, budgets hold

### seasons8-summer-oval-noon

summer at oval, noon.

URL: `/?pos=oval&season=summer&weather=clear&time=12.67&freeze=1&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![summer-oval-noon](seasons8-summer-oval-noon/summer-oval-noon.png)

*summer-oval-noon* · 173 draw calls · 625158 triangles · clock 12.67 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: noon sun stands at 82 degrees
- ok: season set, budgets hold

### seasons8-summer-oval-dusk

summer at oval, dusk.

URL: `/?pos=oval&season=summer&weather=clear&time=18.82&freeze=1&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![summer-oval-dusk](seasons8-summer-oval-dusk/summer-oval-dusk.png)

*summer-oval-dusk* · 183 draw calls · 663775 triangles · clock 18.82 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: the sun is low
- ok: season set, budgets hold

### seasons8-monsoon-marine-noon

monsoon at marine, noon.

URL: `/?pos=marine-drive&cam=-484,5.5,-150,338,-3,64&season=monsoon&weather=rain&time=12.71&freeze=1&mute=1&nosave=1`

![monsoon-marine-noon](seasons8-monsoon-marine-noon/monsoon-marine-noon.png)

*monsoon-marine-noon* · 222 draw calls · 737379 triangles · clock 12.71 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: noon sun stands at 84 degrees
- ok: season set, budgets hold

### seasons8-monsoon-marine-dusk

monsoon at marine, dusk.

URL: `/?pos=marine-drive&cam=-484,5.5,-150,338,-3,64&season=monsoon&weather=haze&time=18.95&freeze=1&mute=1&nosave=1`

![monsoon-marine-dusk](seasons8-monsoon-marine-dusk/monsoon-marine-dusk.png)

*monsoon-marine-dusk* · 198 draw calls · 757019 triangles · clock 18.95 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sun is low
- ok: season set, budgets hold

### seasons8-monsoon-oval-noon

monsoon at oval, noon.

URL: `/?pos=oval&season=monsoon&weather=rain&time=12.71&freeze=1&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![monsoon-oval-noon](seasons8-monsoon-oval-noon/monsoon-oval-noon.png)

*monsoon-oval-noon* · 196 draw calls · 642123 triangles · clock 12.71 · rain

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: noon sun stands at 84 degrees
- ok: season set, budgets hold

### seasons8-monsoon-oval-dusk

monsoon at oval, dusk.

URL: `/?pos=oval&season=monsoon&weather=haze&time=18.95&freeze=1&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![monsoon-oval-dusk](seasons8-monsoon-oval-dusk/monsoon-oval-dusk.png)

*monsoon-oval-dusk* · 227 draw calls · 754819 triangles · clock 18.95 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: the sun is low
- ok: season set, budgets hold

### seasons8-winter-marine-noon

winter at marine, noon.

URL: `/?pos=marine-drive&cam=-484,5.5,-150,338,-3,64&season=winter&weather=clear&time=12.62&freeze=1&mute=1&nosave=1`

![winter-marine-noon](seasons8-winter-marine-noon/winter-marine-noon.png)

*winter-marine-noon* · 220 draw calls · 764080 triangles · clock 12.62 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: noon sun stands at 50 degrees
- ok: season set, budgets hold

### seasons8-winter-marine-dusk

winter at marine, dusk.

URL: `/?pos=marine-drive&cam=-484,5.5,-150,338,-3,64&season=winter&weather=clear&time=17.73&freeze=1&mute=1&nosave=1`

![winter-marine-dusk](seasons8-winter-marine-dusk/winter-marine-dusk.png)

*winter-marine-dusk* · 211 draw calls · 790091 triangles · clock 17.73 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sun is low
- ok: season set, budgets hold

### seasons8-winter-oval-noon

winter at oval, noon.

URL: `/?pos=oval&season=winter&weather=clear&time=12.62&freeze=1&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![winter-oval-noon](seasons8-winter-oval-noon/winter-oval-noon.png)

*winter-oval-noon* · 173 draw calls · 624704 triangles · clock 12.62 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: noon sun stands at 50 degrees
- ok: season set, budgets hold

### seasons8-winter-oval-dusk

winter at oval, dusk.

URL: `/?pos=oval&season=winter&weather=clear&time=17.73&freeze=1&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![winter-oval-dusk](seasons8-winter-oval-dusk/winter-oval-dusk.png)

*winter-oval-dusk* · 191 draw calls · 680622 triangles · clock 17.73 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: the sun is low
- ok: season set, budgets hold

### seasons8-winter-mist

Winter morning mist on the Oval, an hour after sunrise.

URL: `/?pos=oval&season=winter&weather=clear&time=8&freeze=1&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![winter-oval-mist](seasons8-winter-mist/winter-oval-mist.png)

*winter-oval-mist* · 180 draw calls · 630810 triangles · clock 8.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### seasons8-monsoon-surf

Swell breaking on the Marine Drive tetrapods.

URL: `/?pos=marine-drive&season=monsoon&weather=storm&time=10&cam=-490,3.2,-150,350,-8,60&manual=1&mute=1&nosave=1`

![surf-a](seasons8-monsoon-surf/surf-a.png)

*surf-a* · 216 draw calls · 751863 triangles · clock 10.17 · storm

![surf-b](seasons8-monsoon-surf/surf-b.png)

*surf-b* · 244 draw calls · 775880 triangles · clock 10.19 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: spray is flying

### seasons8-surf-live

The same swell in real time from the promenade, on a dry monsoon evening.

URL: `/?pos=marine-drive&season=monsoon&weather=haze&time=18.4&cam=-490,3.2,-150,350,-8,60&mute=1&nosave=1`

![live-a](seasons8-surf-live/live-a.png)

*live-a* · 203 draw calls · 795317 triangles · clock 18.51 · haze

![live-b](seasons8-surf-live/live-b.png)

*live-b* · 223 draw calls · 825784 triangles · clock 18.53 · haze

![live-c](seasons8-surf-live/live-c.png)

*live-c* · 202 draw calls · 774996 triangles · clock 18.56 · haze

![live-d](seasons8-surf-live/live-d.png)

*live-d* · 205 draw calls · 781048 triangles · clock 18.58 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### seasons8-winter-stars

A clear winter night over the bay.

URL: `/?pos=marine-drive&season=winter&weather=clear&time=22.5&cam=-484,5.5,-150,320,14,64&freeze=1&mute=1&nosave=1`

![winter-stars](seasons8-winter-stars/winter-stars.png)

*winter-stars* · 184 draw calls · 668628 triangles · clock 22.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### seasons8-calendar

Sun times, rain odds, midnight and the save, measured.

URL: `/?manual=1&date=12-24&time=23.95&peds=0&traffic=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: noon sun: high in summer, low in winter
- ok: summer sunrise 6:10, sunset 7:10
- ok: winter sunrise 7:10, sunset 6:05
- ok: rain in about half of July's spells, next to none in April and December
- ok: the date advances at midnight, over the new year, once
- ok: date and season survive save and load

### seasons8-classic

A scene URL with only time and weather keeps the classic look.

URL: `/?pos=marine-drive&time=12.5&weather=clear&cam=-484,5.5,-150,338,-3,64&freeze=1&mute=1&nosave=1`

![classic-noon](seasons8-classic/classic-noon.png)

*classic-noon* · 216 draw calls · 777459 triangles · clock 12.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no season, clock time is sun time, weather pinned

### seasons8-menu

The pause menu shows the date and season.

URL: `/?freeze=1&date=12-25&time=20&mute=1&nosave=1`

![tonight](seasons8-menu/tonight.png)

*tonight* · 196 draw calls · 838334 triangles · clock 20.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the date and season are in the Tonight pane

### seasons8-cost-classic-1

The opening scene with and without a season, in turn: what the season costs.

URL: `/?time=18.25&weather=haze&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### seasons8-cost-season-1

The opening scene with and without a season, in turn: what the season costs.

URL: `/?mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### seasons8-cost-classic-2

The opening scene with and without a season, in turn: what the season costs.

URL: `/?time=18.25&weather=haze&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### seasons8-cost-season-2

The opening scene with and without a season, in turn: what the season costs.

URL: `/?mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### m1-tiffin-run

a tiffin in his hand, watchmen waiting at their tables

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m1-tiffin-run/activity.png)

*activity* · 308 draw calls · 980055 triangles · clock 20.00 · haze

Player at end: mode foot, (117.47, -240.25), 20.5 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: a tiffin in his hand, watchmen waiting at their tables
- ok: the things it is done with are there

### m2-stalls

Sparrow has just gone through a fruit stall

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m2-stalls/activity.png)

*activity* · 260 draw calls · 733260 triangles · clock 20.00 · haze

Player at end: mode foot, (-475.65, 100.12), 25 km/h, health 100, wanted 0, on Marine Drive.

- ok: Sparrow has just gone through a fruit stall
- ok: the things it is done with are there

### m3-handover

the bag is changing hands beside the SUV, in the frame of the camera

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m3-handover/activity.png)

*activity* · 159 draw calls · 632141 triangles · clock 20.00 · haze

Player at end: mode driving, (363.27, -206.59), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: the bag is changing hands beside the SUV, in the frame of the camera
- ok: the things it is done with are there

### m3-duck

Mr. Dutt has ducked

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m3-duck/activity.png)

*activity* · 210 draw calls · 795938 triangles · clock 20.00 · haze

Player at end: mode foot, (330.96, -155.26), 5.2 km/h, health 100, wanted 0, on Shoorji Vallabhdas Marg.

- ok: Mr. Dutt has ducked
- ok: the things it is done with are there

### m3-train

riding the local to Marine Lines

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m3-train/activity.png)

*activity* · 156 draw calls · 812340 triangles · clock 20.00 · haze

Player at end: mode train, (-303.22, -217.72), 0 km/h, health 100, wanted 0, on rail.

- ok: riding the local to Marine Lines
- ok: the things it is done with are there

### m4-watchmen

behind cover with a watchman near and his sight painted on the ground

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m4-watchmen/activity.png)

*activity* · 166 draw calls · 592479 triangles · clock 20.00 · haze

Player at end: mode foot, (62.4, 213.26), 18.7 km/h, health 100, wanted 0, on K. Dubash Marg.

- ok: behind cover with a watchman near and his sight painted on the ground
- ok: the things it is done with are there

### m4-lock

picks at work in the side door

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m4-lock/activity.png)

*activity* · 230 draw calls · 690392 triangles · clock 20.00 · haze

Player at end: mode foot, (68.8, 207.89), 0 km/h, health 100, wanted 0, on K. Dubash Marg.

- ok: picks at work in the side door
- ok: the things it is done with are there

### m4-dial

three of five tumblers, the dial turning

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m4-dial/activity.png)

*activity* · 38 draw calls · 47830 triangles · clock 20.00 · haze

Player at end: mode foot, (5980.16, -1.73), 0 km/h, health 100, wanted 0, on plaza.

- ok: three of five tumblers, the dial turning
- ok: the things it is done with are there

### m4-key

drawers open in the auction office

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m4-key/activity.png)

*activity* · 44 draw calls · 48118 triangles · clock 20.00 · haze

Player at end: mode foot, (5977.58, -2.81), 0 km/h, health 100, wanted 0, on plaza.

- ok: drawers open in the auction office
- ok: the things it is done with are there

### m5-crates

a crowbar under the lid of a crate

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m5-crates/activity.png)

*activity* · 157 draw calls · 496128 triangles · clock 20.00 · haze

Player at end: mode foot, (431.16, -221.66), 0 km/h, health 100, wanted 0, on Ballard Pier Road.

- ok: a crowbar under the lid of a crate
- ok: the things it is done with are there

### m5-boats

alongside Khemka’s launch in the harbour

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m5-boats/activity.png)

*activity* · 78 draw calls · 236791 triangles · clock 20.00 · haze

Player at end: mode driving, (373.65, 497.68), 51.7 km/h, health 100, wanted 0, on water.

- ok: alongside Khemka’s launch in the harbour
- ok: the things it is done with are there

### m6-library

going through a plan chest in the library

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

- **GATE FAILED**: harness: Runtime.callFunctionOn timed out. Increase the 'protocolTimeout' setting in launch/connect calls for a higher timeout if needed.

### m6-compass

taking a bearing with the brass sight

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m6-compass/activity.png)

*activity* · 204 draw calls · 783386 triangles · clock 20.00 · haze

Player at end: mode foot, (44.82, 8.93), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: taking a bearing with the brass sight
- ok: the things it is done with are there

### m7-winch

the winch swings a crate, others are stacked

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m7-winch/activity.png)

*activity* · 155 draw calls · 650694 triangles · clock 20.00 · haze

Player at end: mode foot, (153.67, 555.64), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the winch swings a crate, others are stacked
- ok: the things it is done with are there

### m7-auction

bidders with their paddles up

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![activity](m7-auction/activity.png)

*activity* · 229 draw calls · 889944 triangles · clock 20.00 · haze

Player at end: mode foot, (156.28, -596.53), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: bidders with their paddles up
- ok: the things it is done with are there

### social-strips

Eight moments of one stride, side on: a walk, a run, an old man, someone hurried.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![strip-walk](social-strips/strip-walk.png)

*strip-walk* · 149 draw calls · 493398 triangles · clock 17.00 · clear

![strip-run](social-strips/strip-run.png)

*strip-run* · 206 draw calls · 803956 triangles · clock 17.00 · clear

![strip-old](social-strips/strip-old.png)

*strip-old* · 150 draw calls · 537455 triangles · clock 17.00 · clear

![strip-sari](social-strips/strip-sari.png)

*strip-sari* · 136 draw calls · 518269 triangles · clock 17.00 · clear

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

*talk-open* · 148 draw calls · 488367 triangles · clock 17.03 · clear

![talk-mid](social-talk/talk-mid.png)

*talk-mid* · 146 draw calls · 501264 triangles · clock 17.04 · clear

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

*threat* · 144 draw calls · 500308 triangles · clock 17.04 · clear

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

*chat* · 193 draw calls · 657427 triangles · clock 17.03 · clear

![rain](social-street/rain.png)

*rain* · 234 draw calls · 790511 triangles · clock 17.17 · storm

Player at end: mode foot, (-494.34, -260.77), 0 km/h, health 100, wanted 0, on Marine Drive.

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
- ok: the scooter is the thinnest engine at tick-over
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

Player at end: mode foot, (-457.56, -213.47), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: a live AudioContext is running
- ok: the sounds were rendered
- ok: entering each type sets the player's voice to that type
- ok: each one is started, runs, and is switched off again
- ok: starters fit the vehicle
- ok: the pool stays at six voices

### sound-drive

Thirty seconds through Marine Drive traffic with the sound on: traffic voices carry their own types, the pool never grows, frames stay cheap.

URL: `/?seed=11&pos=marine_n&time=13&mute=1&nosave=1`

Player at end: mode driving, (-509.85, -781.43), 76.6 km/h, health 100, wanted 1, on Marine Drive.

- ok: the sound ran all the way
- ok: the voice pool stays at six for the whole drive
- ok: the player's engine always has a voice
- ok: traffic is heard, three or more types, each with its own engine
- ok: the player's engine is always louder than any one in traffic
- ok: passing vehicles shift in pitch

### sound-events

Doors, walls, air brakes, fire: the right one-shot at the right moment.

URL: `/?seed=5&pos=marine_n&time=13&traffic=0&peds=0&mute=1&nosave=1`

- FAILED: door opens, door shuts, the engine is started

- **GATE FAILED**: assert failed: door opens, door shuts, the engine is started
- **GATE FAILED**: harness: Cannot read properties of null (reading 'heading')
eval (eval at <anonymous> (:1:33), <anonymous>:1:97)

### tr-local-ride

By keys: from the street through Churchgate's hall to the platform, in at a doorway, to Marine Lines, up the stairs and out.

URL: `/?manual=1&pos=churchgate&time=12&traffic=0&peds=0&weather=clear&mute=1&nosave=1`

![street](tr-local-ride/street.png)

*street* · 186 draw calls · 627172 triangles · clock 12.01 · clear

![concourse](tr-local-ride/concourse.png)

*concourse* · 160 draw calls · 631487 triangles · clock 12.15 · clear

![platform](tr-local-ride/platform.png)

*platform* · 197 draw calls · 1004709 triangles · clock 16.46 · clear

![riding](tr-local-ride/riding.png)

*riding* · 181 draw calls · 841242 triangles · clock 17.13 · clear

![marinelines-inside](tr-local-ride/marinelines-inside.png)

*marinelines-inside* · 162 draw calls · 1123428 triangles · clock 17.78 · clear

![marinelines-platform](tr-local-ride/marinelines-platform.png)

*marinelines-platform* · 231 draw calls · 1270114 triangles · clock 17.79 · clear

![marinelines-street](tr-local-ride/marinelines-street.png)

*marinelines-street* · 130 draw calls · 498484 triangles · clock 18.15 · clear

Player at end: mode foot, (-430.34, -661.33), 8.2 km/h, health 100, wanted 0, on Princess Street.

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

*entrance-day* · 178 draw calls · 478233 triangles · clock 12.01 · clear

![metro-concourse](tr-metro-ride/metro-concourse.png)

*metro-concourse* · 20 draw calls · 48254 triangles · clock 12.09 · clear

![metro-platform](tr-metro-ride/metro-platform.png)

*metro-platform* · 29 draw calls · 180570 triangles · clock 12.31 · clear

![metro-tunnel](tr-metro-ride/metro-tunnel.png)

*metro-tunnel* · 32 draw calls · 281346 triangles · clock 12.69 · clear

![metro-arrive](tr-metro-ride/metro-arrive.png)

*metro-arrive* · 33 draw calls · 306904 triangles · clock 12.98 · clear

![metro-street](tr-metro-ride/metro-street.png)

*metro-street* · 184 draw calls · 691125 triangles · clock 13.12 · clear

Player at end: mode foot, (16, 18), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: refused while wanted; E at the entrance goes down
- ok: the gate opens to a tap and a train comes
- ok: one stop, twenty rupees, up at that station's own entrance
- ok: events carry kind metro

### tr-metro-street-night

The five entrances: clear of the road, signs lit at night.

URL: `/?manual=1&pos=churchgate&time=21&traffic=0.3&peds=0.3&weather=clear&mute=1&nosave=1`

![night-cuffe](tr-metro-street-night/night-cuffe.png)

*night-cuffe* · 187 draw calls · 631712 triangles · clock 21.01 · clear

![night-vidhan](tr-metro-street-night/night-vidhan.png)

*night-vidhan* · 172 draw calls · 364822 triangles · clock 21.02 · clear

![night-churchgate](tr-metro-street-night/night-churchgate.png)

*night-churchgate* · 224 draw calls · 620003 triangles · clock 21.04 · clear

![night-hutatma](tr-metro-street-night/night-hutatma.png)

*night-hutatma* · 283 draw calls · 665359 triangles · clock 21.05 · clear

![night-csmt](tr-metro-street-night/night-csmt.png)

*night-csmt* · 323 draw calls · 817634 triangles · clock 21.06 · clear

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

*cst-platform* · 212 draw calls · 857089 triangles · clock 17.01 · clear

Player at end: mode foot, (252.4, -506), 0 km/h, health 100, wanted 0, on plaza.

- ok: a walkable way from the street to the first CST platform

### w-causeway

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![w-causeway](w-causeway/w-causeway.png)

*w-causeway* · 226 draw calls · 955773 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### w-bmc

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=19&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![w-bmc](w-bmc/w-bmc.png)

*w-bmc* · 212 draw calls · 785960 triangles · clock 19.00 · clear

Player at end: mode foot, (175.7, -408.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-storm

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=storm&cam=-476,2.2,60,352,2,62&mute=1&nosave=1`

![w-storm](w-storm/w-storm.png)

*w-storm* · 256 draw calls · 884710 triangles · clock 21.50 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-highcourt

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.6&weather=clear&cam=-178.9,6,77.3,82,4.8,62&mute=1&nosave=1`

![w-highcourt](w-highcourt/w-highcourt.png)

*w-highcourt* · 180 draw calls · 644822 triangles · clock 17.60 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.2&weather=clear&cam=438,34,-480,62,-12,62&mute=1&nosave=1`

![w-docks](w-docks/w-docks.png)

*w-docks* · 88 draw calls · 291268 triangles · clock 18.20 · clear

Player at end: mode foot, (175.7, -408.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=18.4&weather=clear&cam=-290,14,-150,350,-8,62&mute=1&nosave=1`

![w-rail](w-rail/w-rail.png)

*w-rail* · 202 draw calls · 871452 triangles · clock 18.40 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-taj

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=19.3&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![w-taj](w-taj/w-taj.png)

*w-taj* · 244 draw calls · 860628 triangles · clock 19.30 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-gateway

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.6&weather=clear&cam=142.1,3,522,105,8,62&mute=1&nosave=1`

![w-gateway](w-gateway/w-gateway.png)

*w-gateway* · 196 draw calls · 822499 triangles · clock 18.60 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-play

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=rain&mute=1&nosave=1`

![w-play](w-play/w-play.png)

*w-play* · 214 draw calls · 813527 triangles · clock 19.50 · rain

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: spawn points, surfaces, edges and landmarks are registered

### w-low

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=27.8&weather=clear&q=low&mute=1&nosave=1`

![w-low](w-low/w-low.png)

*w-low* · 182 draw calls · 751249 triangles · clock 3.80 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-med

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.3&weather=clear&q=med&mute=1&nosave=1`

![w-med](w-med/w-med.png)

*w-med* · 246 draw calls · 1050783 triangles · clock 17.30 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-day](c2-causeway-day/c2-causeway-day.png)

*c2-causeway-day* · 196 draw calls · 910007 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=39,1.7,540,270,3,60&mute=1&nosave=1`

![c2-causeway-shop](c2-causeway-shop/c2-causeway-shop.png)

*c2-causeway-shop* · 198 draw calls · 795396 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-night](c2-causeway-night/c2-causeway-night.png)

*c2-causeway-night* · 233 draw calls · 993684 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-dn-road

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=62,1.75,-118,28,4,64&mute=1&nosave=1`

![c2-dn-road](c2-dn-road/c2-dn-road.png)

*c2-dn-road* · 203 draw calls · 980236 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-fort-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-60,1.7,-14,350,4,62&mute=1&nosave=1`

![c2-fort-shop](c2-fort-shop/c2-fort-shop.png)

*c2-fort-shop* · 236 draw calls · 1044998 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-marine

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-484,3,60,30,6,62&mute=1&nosave=1`

![c2-marine](c2-marine/c2-marine.png)

*c2-marine* · 257 draw calls · 1017308 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-wankhede

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-500,4,-250,30,5,64&mute=1&nosave=1`

![c2-wankhede](c2-wankhede/c2-wankhede.png)

*c2-wankhede* · 209 draw calls · 900625 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-oval

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=12&weather=clear&cam=-215,2.2,200,30,-2,64&mute=1&nosave=1`

![c2-oval](c2-oval/c2-oval.png)

*c2-oval* · 189 draw calls · 731009 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### c2-churchgate-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![c2-churchgate-rail](c2-churchgate-rail/c2-churchgate-rail.png)

*c2-churchgate-rail* · 199 draw calls · 878677 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-cst-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=262,2.9,-505,0,-2,66&mute=1&nosave=1`

![c2-cst-rail](c2-cst-rail/c2-cst-rail.png)

*c2-cst-rail* · 150 draw calls · 907859 triangles · clock 12.00 · clear

Player at end: mode foot, (175.7, -408.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c2-docks](c2-docks/c2-docks.png)

*c2-docks* · 78 draw calls · 265015 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c2-regal

URL: `/?seed=1947&freeze=1&hud=0&pos=regal&time=12&weather=clear&cam=32,7,440,0,-12,64&mute=1&nosave=1`

![c2-regal](c2-regal/c2-regal.png)

*c2-regal* · 280 draw calls · 1154716 triangles · clock 12.00 · clear

Player at end: mode foot, (29.5, 371.92), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### c2-jetty

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=206,4.5,496,60,-10,66&mute=1&nosave=1`

![c2-jetty](c2-jetty/c2-jetty.png)

*c2-jetty* · 122 draw calls · 501029 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-690,4,-862,200,-8,64&mute=1&nosave=1`

![c2-chowpatty](c2-chowpatty/c2-chowpatty.png)

*c2-chowpatty* · 156 draw calls · 498810 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-bazaar

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=16&weather=clear&cam=40.5,1.7,556,215,-4,64&mute=1&nosave=1`

![c2-bazaar](c2-bazaar/c2-bazaar.png)

*c2-bazaar* · 172 draw calls · 699146 triangles · clock 16.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-jetty-close

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=213,2.4,506,75,-10,64&mute=1&nosave=1`

![c2-jetty-close](c2-jetty-close/c2-jetty-close.png)

*c2-jetty-close* · 95 draw calls · 449613 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-wet

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=rain&cam=-489,2,-120,350,-4,62&mute=1&nosave=1`

![c2-wet](c2-wet/c2-wet.png)

*c2-wet* · 219 draw calls · 746833 triangles · clock 20.50 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-sea

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=216,9,520,95,-6,62&mute=1&nosave=1`

![c2-sea](c2-sea/c2-sea.png)

*c2-sea* · 68 draw calls · 228381 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-vadapav

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=45.6,1.75,-130.4,113,-6,58&mute=1&nosave=1`

![c2-vadapav](c2-vadapav/c2-vadapav.png)

*c2-vadapav* · 213 draw calls · 960683 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-spawn

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&mute=1&nosave=1`

![c2-spawn](c2-spawn/c2-spawn.png)

*c2-spawn* · 202 draw calls · 879138 triangles · clock 12.00 · clear

![c2-spawn-b](c2-spawn/c2-spawn-b.png)

*c2-spawn-b* · 179 draw calls · 812544 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c3-sea-top

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-900,320,-100,180,-60,60&mute=1&nosave=1`

![c3-sea-top](c3-sea-top/c3-sea-top.png)

*c3-sea-top* · 66 draw calls · 240561 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-oval-top

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-215,190,140,0,-75,60&mute=1&nosave=1`

![c3-oval-top](c3-oval-top/c3-oval-top.png)

*c3-oval-top* · 92 draw calls · 536383 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c3-ballard

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=362,14,-392,330,-14,64&mute=1&nosave=1`

![c3-ballard](c3-ballard/c3-ballard.png)

*c3-ballard* · 222 draw calls · 906234 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-ships

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=640,14,-640,300,-3,62&mute=1&nosave=1`

![c3-ships](c3-ships/c3-ships.png)

*c3-ships* · 108 draw calls · 446988 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-dock-night

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=21&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c3-dock-night](c3-dock-night/c3-dock-night.png)

*c3-dock-night* · 93 draw calls · 337091 triangles · clock 21.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-marine-lanes

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-500,60,-60,20,-35,62&mute=1&nosave=1`

![c3-marine-lanes](c3-marine-lanes/c3-marine-lanes.png)

*c3-marine-lanes* · 226 draw calls · 849195 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c3-causeway-night](c3-causeway-night/c3-causeway-night.png)

*c3-causeway-night* · 234 draw calls · 993684 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c4-overview

The whole map by day: lane grid, varied blocks, natural shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![c4-overview](c4-overview/c4-overview.png)

*c4-overview* · 223 draw calls · 1438949 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-girgaon-top

Girgaon blocks from the air.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=10&weather=clear&cam=-330,200,-640,20,-45,60&mute=1&nosave=1`

![c4-girgaon-top](c4-girgaon-top/c4-girgaon-top.png)

*c4-girgaon-top* · 108 draw calls · 535780 triangles · clock 10.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c4-colaba-shore

Colaba west shore: rocks, mud and mangroves.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=15&weather=clear&cam=-420,120,760,60,-28,62&mute=1&nosave=1`

![c4-colaba-shore](c4-colaba-shore/c4-colaba-shore.png)

*c4-colaba-shore* · 129 draw calls · 415615 triangles · clock 15.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c4-gateway-dusk

Sea off the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320,9,517,280,0,55&mute=1&nosave=1`

![c4-gateway-dusk](c4-gateway-dusk/c4-gateway-dusk.png)

*c4-gateway-dusk* · 211 draw calls · 869996 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c4-rail

Railway corridor from a bridge.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,7,-160,355,-8,62&mute=1&nosave=1`

![c4-rail](c4-rail/c4-rail.png)

*c4-rail* · 181 draw calls · 903513 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-junction

Junction aprons and markings.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-262,17,-52,75,-34,62&mute=1&nosave=1`

![c4-junction](c4-junction/c4-junction.png)

*c4-junction* · 221 draw calls · 796819 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-trees

Street trees and median planting at eye level.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-479,2.4,-60,40,4,62&mute=1&nosave=1`

![c4-trees](c4-trees/c4-trees.png)

*c4-trees* · 245 draw calls · 959987 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c4-forecourt

CST side forecourt that held a lone tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=13.5&weather=clear&cam=330,9,-395,200,-10,62&mute=1&nosave=1`

![c4-forecourt](c4-forecourt/c4-forecourt.png)

*c4-forecourt* · 271 draw calls · 944917 triangles · clock 13.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c4-train-window-cut

Eye of a passenger in the cutting: banks and city, not a wall.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-414,-3.5,-694,61,6,62&mute=1&nosave=1`

![c4-train-window-cut](c4-train-window-cut/c4-train-window-cut.png)

*c4-train-window-cut* · 174 draw calls · 798722 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-train-window-flat

Passenger eye on the level, looking across the fence.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,2.5,-440,60,3,62&mute=1&nosave=1`

![c4-train-window-flat](c4-train-window-flat/c4-train-window-flat.png)

*c4-train-window-flat* · 186 draw calls · 763514 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-train-window-ramp

Passenger eye where the line drops into the cutting.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-350,-2,-584,40,5,62&mute=1&nosave=1`

![c4-train-window-ramp](c4-train-window-ramp/c4-train-window-ramp.png)

*c4-train-window-ramp* · 187 draw calls · 651307 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c5-marine-row

No two alike: the Marine Drive frontage from the bay.

URL: `/?seed=1947&freeze=1&hud=0&cam=-640,34,-130,95,-8,55&time=16&mute=1&nosave=1`

![c5-marine-row](c5-marine-row/c5-marine-row.png)

*c5-marine-row* · 179 draw calls · 537778 triangles · clock 16.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### c5-azad

Azad Maidan at eye level: railings, trees, goal posts, varied fronts behind.

URL: `/?seed=1947&freeze=1&hud=0&cam=-60,3,-420,250,4,60&time=10&mute=1&nosave=1`

![c5-azad](c5-azad/c5-azad.png)

*c5-azad* · 221 draw calls · 869896 triangles · clock 10.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### c5-shops-3am

Causeway after closing time: a few lit shops only.

URL: `/?seed=1947&freeze=1&hud=0&cam=46,2.6,470,170,2,60&time=3&mute=1&nosave=1`

![c5-shops-3am](c5-shops-3am/c5-shops-3am.png)

*c5-shops-3am* · 181 draw calls · 702331 triangles · clock 3.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### in-cafe-noon

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&mute=1`

![in-cafe-noon](in-cafe-noon/in-cafe-noon.png)

*in-cafe-noon* · 28 draw calls · 144288 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-3am

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=3&weather=clear&nosave=1&mute=1`

![in-cafe-3am](in-cafe-3am/in-cafe-3am.png)

*in-cafe-3am* · 28 draw calls · 144288 triangles · clock 3.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-storm

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=14&weather=storm&nosave=1&mute=1`

![in-cafe-storm](in-cafe-storm/in-cafe-storm.png)

*in-cafe-storm* · 28 draw calls · 144288 triangles · clock 14.00 · storm

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-counter

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&cam=4001.5,1.75,1.5,285,-6,62&mute=1`

![in-cafe-counter](in-cafe-counter/in-cafe-counter.png)

*in-cafe-counter* · 24 draw calls · 148768 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-tables

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&cam=3995,2.1,5.6,40,-10,65&mute=1`

![in-cafe-tables](in-cafe-tables/in-cafe-tables.png)

*in-cafe-tables* · 29 draw calls · 141096 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-cafe

Irani café: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-cafe-street](door-cafe/door-cafe-street.png)

*door-cafe-street* · 122 draw calls · 582482 triangles · clock 16.00 · clear

![door-cafe-walk](door-cafe/door-cafe-walk.png)

*door-cafe-walk* · 17 draw calls · 79656 triangles · clock 16.00 · clear

![door-cafe-out](door-cafe/door-cafe-out.png)

*door-cafe-out* · 189 draw calls · 872760 triangles · clock 16.00 · clear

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

*in-library-noon* · 28 draw calls · 121784 triangles · clock 12.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-3am

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=3&weather=clear&nosave=1&mute=1`

![in-library-3am](in-library-3am/in-library-3am.png)

*in-library-3am* · 28 draw calls · 121784 triangles · clock 3.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-storm

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=14&weather=storm&nosave=1&mute=1`

![in-library-storm](in-library-storm/in-library-storm.png)

*in-library-storm* · 28 draw calls · 121784 triangles · clock 14.00 · storm

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-tables

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=12&weather=clear&nosave=1&cam=4225,2.8,11.5,325,-6,65&mute=1`

![in-library-tables](in-library-tables/in-library-tables.png)

*in-library-tables* · 28 draw calls · 121784 triangles · clock 12.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-library

Asiatic Library reading room: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-library-street](door-library/door-library-street.png)

*door-library-street* · 105 draw calls · 382626 triangles · clock 16.00 · clear

![door-library-walk](door-library/door-library-walk.png)

*door-library-walk* · 27 draw calls · 120962 triangles · clock 16.00 · clear

![door-library-out](door-library/door-library-out.png)

*door-library-out* · 166 draw calls · 641062 triangles · clock 16.00 · clear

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

*in-museum-noon* · 16 draw calls · 49118 triangles · clock 12.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-3am

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=3&weather=clear&nosave=1&mute=1`

![in-museum-3am](in-museum-3am/in-museum-3am.png)

*in-museum-3am* · 16 draw calls · 49118 triangles · clock 3.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-storm

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=14&weather=storm&nosave=1&mute=1`

![in-museum-storm](in-museum-storm/in-museum-storm.png)

*in-museum-storm* · 16 draw calls · 49118 triangles · clock 14.00 · storm

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-hall

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=12&weather=clear&nosave=1&cam=4447,2.6,8.6,322,-6,68&mute=1`

![in-museum-hall](in-museum-hall/in-museum-hall.png)

*in-museum-hall* · 16 draw calls · 49118 triangles · clock 12.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-museum

Museum hall, Kala Ghoda: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-museum-street](door-museum/door-museum-street.png)

*door-museum-street* · 142 draw calls · 574427 triangles · clock 16.00 · clear

![door-museum-walk](door-museum/door-museum-walk.png)

*door-museum-walk* · 16 draw calls · 49118 triangles · clock 16.00 · clear

![door-museum-out](door-museum/door-museum-out.png)

*door-museum-out* · 278 draw calls · 993338 triangles · clock 16.00 · clear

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

*in-aquarium-noon* · 35 draw calls · 124644 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-3am

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=3&weather=clear&nosave=1&mute=1`

![in-aquarium-3am](in-aquarium-3am/in-aquarium-3am.png)

*in-aquarium-3am* · 35 draw calls · 124644 triangles · clock 3.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-hall

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4656,2.2,7,40,-5,68&mute=1`

![in-aquarium-hall](in-aquarium-hall/in-aquarium-hall.png)

*in-aquarium-hall* · 34 draw calls · 88300 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-aquarium-street

Marine Drive Aquarium: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-aquarium-street](door-aquarium-street/door-aquarium-street.png)

*door-aquarium-street* · 189 draw calls · 732726 triangles · clock 16.00 · clear

![door-aquarium-walk](door-aquarium-street/door-aquarium-walk.png)

*door-aquarium-walk* · 34 draw calls · 146260 triangles · clock 16.00 · clear

![door-aquarium-out](door-aquarium-street/door-aquarium-out.png)

*door-aquarium-out* · 177 draw calls · 633740 triangles · clock 16.00 · clear

Player at end: mode foot, (-455.56, -560.04), 0 km/h, health 100, wanted 0, on Marine Drive.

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

*in-aquarium-west* · 34 draw calls · 92852 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-east

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4658.5,1.7,2,85,-2,75&mute=1`

![in-aquarium-east](in-aquarium-east/in-aquarium-east.png)

*in-aquarium-east* · 32 draw calls · 103976 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-sea

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4660,1.7,-3.5,0,3,75&mute=1`

![in-aquarium-sea](in-aquarium-sea/in-aquarium-sea.png)

*in-aquarium-sea* · 31 draw calls · 78874 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-aquarium-front

The aquarium door seen from the carriageway.

URL: `/?seed=1947&freeze=1&hud=0&time=19&weather=clear&traffic=0&peds=0.3&nosave=1&cam=-468,2.6,-560,78,3,60&mute=1`

![door-aquarium-front](door-aquarium-front/door-aquarium-front.png)

*door-aquarium-front* · 203 draw calls · 778223 triangles · clock 19.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the door stands on the land side pavement

### in-aquarium-fish-move

Marine Drive Aquarium: fish change place over two seconds and stay behind the glass.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&mute=1`

![in-aquarium-fish-a](in-aquarium-fish-move/in-aquarium-fish-a.png)

*in-aquarium-fish-a* · 35 draw calls · 124644 triangles · clock 12.00 · clear

![in-aquarium-fish-b](in-aquarium-fish-move/in-aquarium-fish-b.png)

*in-aquarium-fish-b* · 35 draw calls · 124644 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, with plaques and seats
- ok: every kind of fish has moved, and the swimmers by more than 15 cm
- ok: all of them inside a tank
- ok: no errors


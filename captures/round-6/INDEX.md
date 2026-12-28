# Capture index — captures/round-6

- Captured: 2026-12-28T01:18:14.410Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 445, failed gates: 3
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| arms-new-game | arms | 231 | 767767 | stepped | – | 0.242 | 7 | 0 | 0 | pass |
| arms-melee | arms | 282 | 834549 | stepped | – | 0.303 | 7 | 2 | 0 | pass |
| arms-guns-a | arms | 282 | 801489 | stepped | – | 0.416 | 9 | 2 | 0 | pass |
| arms-guns-b | arms | 282 | 801849 | stepped | – | 0.475 | 8 | 2 | 0 | pass |
| arms-petrol | arms | 287 | 918458 | stepped | – | 0.558 | 9 | 4 | 0 | pass |
| arms-scope | arms | 285 | 623810 | stepped | – | 0.387 | 7 | 1 | 0 | pass |
| arms-hidden | arms | 180 | 581505 | stepped | – | 0.622 | 7 | 0 | 0 | pass |
| arms-drops | arms | 285 | 908016 | stepped | – | 0.514 | 7 | 3 | 0 | pass |
| arms-wounds | arms | 285 | 1052111 | stepped | – | 0.599 | 9 | 6 | 0 | pass |
| arms-witness | arms | 286 | 851194 | stepped | – | 0.483 | 8 | 4 | 0 | pass |
| arms-food | arms | 302 | 244513 | stepped | – | 0.183 | 7 | 0 | 0 | pass |
| arms-den | arms | 357 | 1017649 | stepped | – | 1.613 | 7 | 148 | 0 | pass |
| arms-police | arms | 417 | 822365 | stepped | – | 1.533 | 32 | 7 | 0 | pass |
| retry-checkpoints | balance | 455 | 687781 | stepped | – | 0.191 | 8 | 1 | 0 | pass |
| retry-from-blown | balance | 311 | 815644 | stepped | – | 0.716 | 9 | 0 | 0 | pass |
| retry-race | balance | 398 | 910787 | stepped | – | 1.85 | 11 | 0 | 0 | pass |
| witness-pardon | balance | 318 | 658092 | stepped | – | 0.272 | 8 | 1 | 0 | pass |
| new-markers | balance | 229 | 773507 | stepped | – | 0.262 | 7 | 0 | 0 | pass |
| beam-day | balance | 247 | 419444 | stepped | – | 1.239 | 7 | 0 | 0 | pass |
| sand-sedan | cars | 151 | 315819 | stepped | – | 0.356 | 8 | 0 | 0 | pass |
| sand-scooter | cars | 153 | 315719 | stepped | – | 0.358 | 8 | 0 | 0 | pass |
| sand-bus | cars | 159 | 318317 | stepped | – | 0.361 | 8 | 0 | 0 | pass |
| sand-super1 | cars | 152 | 315205 | stepped | – | 0.361 | 8 | 0 | 0 | pass |
| shallows | cars | 191 | 388163 | stepped | – | 0.429 | 8 | 0 | 0 | pass |
| wedged | cars | 390 | 845388 | stepped | – | 0.372 | 8 | 0 | 0 | pass |
| reset-key | cars | 408 | 917231 | stepped | – | 0.364 | 9 | 1 | 0 | pass |
| drive-sports4 | cars | 412 | 842814 | stepped | – | 0.193 | 8 | 0 | 0 | pass |
| drive-sports5 | cars | 402 | 746221 | stepped | – | 0.187 | 8 | 0 | 0 | pass |
| drive-sports6 | cars | 406 | 838650 | stepped | – | 0.199 | 8 | 0 | 0 | pass |
| drive-super1 | cars | 409 | 839018 | stepped | – | 0.21 | 8 | 0 | 0 | pass |
| drive-super2 | cars | 386 | 771474 | stepped | – | 0.194 | 8 | 0 | 0 | pass |
| drive-super3 | cars | 408 | 836626 | stepped | – | 0.21 | 8 | 0 | 0 | pass |
| night-mix | cars | 366 | 834398 | stepped | – | 2.23 | 70 | 60 | 0 | pass |
| fixed-supercars | cars | 278 | 711347 | stepped | – | 1.797 | 59 | 0 | 0 | pass |
| new-sports | cars | 396 | 828825 | stepped | – | 2.079 | 10 | 0 | 0 | pass |
| new-supers | cars | 396 | 827595 | stepped | – | 2.027 | 10 | 0 | 0 | pass |
| new-supers-night | cars | 390 | 802289 | stepped | – | 2.003 | 10 | 0 | 0 | pass |
| garage-day | drive | 365 | 830782 | stepped | – | 2.11 | 18 | 0 | 0 | pass |
| garage-new | drive | 386 | 805757 | stepped | – | 1.622 | 11 | 0 | 0 | pass |
| closeups-cars | drive | 344 | 679881 | stepped | – | 0.63 | 8 | 0 | 0 | pass |
| closeups-fast | drive | 344 | 664133 | stepped | – | 0.829 | 8 | 0 | 0 | pass |
| closeups-odd | drive | 348 | 668839 | stepped | – | 0.65 | 8 | 0 | 0 | pass |
| closeups-night | drive | 356 | 686211 | stepped | – | 0.679 | 8 | 0 | 0 | pass |
| handling-auto | drive | 263 | 95751 | 125 | 8.1 | 0.3 | 8 | 0 | 0 | pass |
| handling-taxi | drive | 263 | 103792 | 125 | 8.1 | 0.258 | 8 | 0 | 0 | pass |
| handling-bus | drive | 263 | 108366 | 125 | 8.1 | 0.273 | 8 | 0 | 0 | pass |
| handling-scooter | drive | 263 | 98788 | 125 | 8.1 | 0.303 | 8 | 0 | 0 | pass |
| handling-bike | drive | 263 | 95123 | 125 | 8.1 | 0.275 | 8 | 0 | 0 | pass |
| handling-hatch | drive | 263 | 103222 | 125 | 8.1 | 0.253 | 8 | 0 | 0 | pass |
| handling-sedan | drive | 263 | 104922 | 125 | 8.1 | 0.266 | 8 | 0 | 0 | pass |
| handling-suv | drive | 263 | 105606 | 125 | 8.1 | 0.289 | 8 | 0 | 0 | pass |
| handling-sports | drive | 263 | 102872 | 125 | 8.1 | 0.239 | 8 | 0 | 0 | pass |
| handling-police | drive | 263 | 104126 | 125 | 8.1 | 0.252 | 8 | 0 | 0 | pass |
| handling-van | drive | 263 | 104324 | 125 | 8.1 | 0.261 | 8 | 0 | 0 | pass |
| handling-sedan2 | drive | 263 | 104170 | 125 | 8.1 | 0.245 | 8 | 0 | 0 | pass |
| handling-sedan3 | drive | 263 | 103490 | 125 | 8.1 | 0.248 | 8 | 0 | 0 | pass |
| handling-sports2 | drive | 263 | 103982 | 125 | 8.1 | 0.248 | 8 | 0 | 0 | pass |
| handling-sports3 | drive | 263 | 102078 | 125 | 8.1 | 0.281 | 8 | 0 | 0 | pass |
| enter-exit | drive | 312 | 592621 | stepped | – | 0.244 | 8 | 0 | 0 | pass |
| pull-out | drive | 313 | 578506 | stepped | – | 0.353 | 8 | 2 | 0 | pass |
| bail-out | drive | 357 | 697079 | stepped | – | 0.371 | 8 | 0 | 0 | pass |
| on-foot | drive | 307 | 150392 | 125 | 8.1 | 0.371 | 7 | 0 | 0 | pass |
| crash-and-burn | drive | 29 | 105176 | stepped | – | 0.346 | 8 | 0 | 0 | pass |
| breakable | drive | 27 | 99594 | stepped | – | 0.213 | 8 | 0 | 0 | pass |
| street-smash | drive | 384 | 786804 | stepped | – | 0.18 | 8 | 0 | 0 | pass |
| hits-to-destroy | drive | 30 | 102866 | stepped | – | 0.228 | 8 | 0 | 0 | pass |
| street-props | drive | 28 | 102702 | stepped | – | 0.221 | 8 | 0 | 0 | pass |
| chase-cams | drive | 318 | 617063 | stepped | – | 0.182 | 8 | 0 | 0 | pass |
| headlights-night | drive | 277 | 552783 | stepped | – | 0.758 | 12 | 0 | 0 | pass |
| boat-gateway | drive | 420 | 986887 | stepped | – | 0.308 | 8 | 0 | 0 | pass |
| fleet-perf | drive | 22 | 106164 | 125 | 8.1 | 1.015 | 35 | 0 | 0 | pass |
| fleet-28 | drive | 19 | 11221 | stepped | – | 1.624 | 35 | 0 | 0 | pass |
| fleet-64 | drive | 19 | 11245 | stepped | – | 0.537 | 71 | 0 | 0 | pass |
| coach-inside | drive | 371 | 1288341 | stepped | – | 2.983 | 24 | 59 | 0 | pass |
| damage-look | drive | 400 | 844225 | stepped | – | 0.31 | 11 | 0 | 0 | pass |
| lamp-out | drive | 460 | 1084230 | stepped | – | 2.645 | 8 | 0 | 0 | pass |
| fresh-start | guide | 279 | 494010 | stepped | – | 0.094 | 7 | 0 | 0 | pass |
| follow-the-line | guide | 357 | 862072 | stepped | – | 0.236 | 8 | 0 | 0 | pass |
| lines-m1_delivery | guide | 387 | 648555 | stepped | – | 0.85 | 8 | 0 | 0 | pass |
| lines-m2_chase | guide | 460 | 728086 | stepped | – | 0.856 | 7 | 0 | 0 | pass |
| lines-m3_tail | guide | 425 | 958477 | stepped | – | 0.802 | 8 | 0 | 0 | pass |
| lines-m4_heist | guide | 456 | 974914 | stepped | – | 0.796 | 8 | 0 | 0 | pass |
| lines-m5_finale | guide | 458 | 730002 | stepped | – | 1.016 | 7 | 0 | 0 | pass |
| lines-m6_maproom | guide | 454 | 666958 | stepped | – | 0.57 | 8 | 0 | 0 | pass |
| lines-m7_ice | guide | 404 | 668214 | stepped | – | 0.592 | 8 | 0 | 0 | pass |
| lines-j_dabba | guide | 118 | 326848 | stepped | – | 0.745 | 7 | 0 | 0 | pass |
| lines-j_sights | guide | 118 | 326848 | stepped | – | 0.776 | 7 | 0 | 0 | pass |
| lines-j_launch | guide | 119 | 326854 | stepped | – | 0.736 | 8 | 0 | 0 | pass |
| lines-s_yacht | guide | 119 | 326854 | stepped | – | 0.737 | 8 | 0 | 0 | pass |
| tail-target | guide | 337 | 889102 | stepped | – | 0.244 | 9 | 0 | 0 | pass |
| fail-retry | guide | 311 | 866446 | stepped | – | 0.447 | 9 | 0 | 0 | pass |
| armed-hints | guide | 195 | 569240 | stepped | – | 0.372 | 7 | 0 | 0 | pass |
| missions-page | guide | 254 | 778138 | stepped | – | 0.248 | 7 | 0 | 0 | pass |
| beacon-day | guide | 341 | 738241 | stepped | – | 0.253 | 7 | 0 | 0 | pass |
| beacon-night | guide | 357 | 755510 | stepped | – | 0.251 | 7 | 0 | 0 | pass |
| play-default-start | integ | 340 | 1020402 | 64.5 | 16.4 | 4.15 | 70 | 205 | 0 | pass |
| play-walk-promenade | integ | 350 | 1058622 | 122 | 16.4 | 4.682 | 70 | 201 | 0 | pass |
| play-drive-taxi-night | integ | 365 | 1024790 | 64.5 | 16.4 | 4.563 | 70 | 170 | 0 | pass |
| play-drive-rain | integ | 313 | 1386687 | 62.5 | 24 | 4.38 | 70 | 113 | 0 | pass |
| play-police-siren | integ | 347 | 1004519 | 65.4 | 16.4 | 3.377 | 61 | 162 | 0 | pass |
| play-storm-causeway | integ | 286 | 944488 | 62.9 | 23.3 | 2.451 | 46 | 83 | 0 | pass |
| lm-malabar-day | landmarks | 177 | 647328 | 125 | 15.5 | 2.931 | 70 | 82 | 0 | pass |
| lm-malabar-night | landmarks | 194 | 724044 | 123.5 | 16.2 | 3.471 | 70 | 126 | 0 | pass |
| lm-malabar-chowpatty-day | landmarks | 150 | 557981 | 123.5 | 16.1 | 2.451 | 24 | 176 | 0 | pass |
| lm-malabar-chowpatty-night | landmarks | 160 | 583856 | 123.5 | 16.3 | 2.758 | 30 | 184 | 0 | pass |
| lm-nariman-day | landmarks | 227 | 621507 | 122 | 16.3 | 3.227 | 70 | 93 | 0 | pass |
| lm-nariman-night | landmarks | 232 | 680992 | 125 | 16.1 | 3.584 | 70 | 140 | 0 | pass |
| lm-churchgate-day | landmarks | 379 | 1093946 | 123.5 | 16.1 | 2.828 | 41 | 181 | 0 | pass |
| lm-churchgate-night | landmarks | 404 | 1089142 | 122 | 16.4 | 3.387 | 40 | 191 | 0 | pass |
| lm-kalaghoda-day | landmarks | 307 | 1111574 | 122 | 16.4 | 3.227 | 54 | 162 | 0 | pass |
| lm-kalaghoda-night | landmarks | 352 | 1248723 | 122 | 16.4 | 3.766 | 67 | 159 | 0 | pass |
| lm-flora-day | landmarks | 382 | 1066187 | 125 | 16.3 | 3.68 | 70 | 164 | 0 | pass |
| lm-flora-night | landmarks | 407 | 1154087 | 122 | 16.4 | 3.557 | 70 | 160 | 0 | pass |
| lm-wankhede-day | landmarks | 318 | 793492 | 125 | 16 | 3.082 | 70 | 145 | 0 | pass |
| lm-wankhede-night | landmarks | 345 | 825014 | 122 | 16.3 | 3.307 | 70 | 176 | 0 | pass |
| lm-university-day | landmarks | 269 | 924689 | 122 | 16.3 | 2.435 | 32 | 169 | 0 | pass |
| lm-university-night | landmarks | 289 | 964977 | 120.5 | 16.4 | 2.399 | 33 | 133 | 0 | pass |
| lm-horniman-day | landmarks | 194 | 839635 | 122 | 16.3 | 2.478 | 28 | 138 | 0 | pass |
| lm-horniman-dusk | landmarks | 212 | 840437 | 122 | 16.4 | 2.689 | 29 | 145 | 0 | pass |
| lm-gateway-day | landmarks | 242 | 834023 | 125 | 16.1 | 3.227 | 45 | 184 | 0 | pass |
| lm-gateway-night | landmarks | 262 | 862210 | 122 | 16.3 | 3.293 | 45 | 183 | 0 | pass |
| lm-crawford-day | landmarks | 306 | 772516 | 122 | 16.3 | 2.713 | 33 | 149 | 0 | pass |
| lm-crawford-night | landmarks | 339 | 830468 | 122 | 16.4 | 2.807 | 42 | 152 | 0 | pass |
| lm-ballard-day | landmarks | 224 | 948325 | 123.5 | 16.1 | 3.851 | 70 | 146 | 0 | pass |
| lm-ballard-night | landmarks | 226 | 939905 | 122 | 16.4 | 3.982 | 70 | 146 | 0 | pass |
| lm-eros-day | landmarks | 244 | 1016622 | 120.5 | 16.4 | 4.072 | 70 | 207 | 0 | pass |
| lm-eros-night | landmarks | 252 | 1037196 | 63.7 | 16.4 | 3.634 | 70 | 163 | 0 | pass |
| lm-cst-day | landmarks | 258 | 1030290 | 122 | 16.4 | 3.277 | 70 | 149 | 0 | pass |
| lm-cst-night | landmarks | 276 | 1075037 | 122 | 16.4 | 3.809 | 70 | 161 | 0 | pass |
| lm-highcourt-day | landmarks | 267 | 897461 | 122 | 16.3 | 2.76 | 40 | 209 | 0 | pass |
| lm-highcourt-night | landmarks | 288 | 879415 | 122 | 16.4 | 2.837 | 37 | 134 | 0 | pass |
| lm-soona-day | landmarks | 390 | 1107064 | 123.5 | 16.3 | 3.356 | 70 | 109 | 0 | pass |
| lm-soona-night | landmarks | 415 | 1139687 | 123.5 | 16.4 | 3.924 | 70 | 137 | 0 | pass |
| lm-wellington-day | landmarks | 362 | 1113286 | 125 | 16 | 3.642 | 70 | 174 | 0 | pass |
| lm-wellington-night | landmarks | 384 | 1186900 | 125 | 16.1 | 4.074 | 70 | 175 | 0 | pass |
| lm-regal-day | landmarks | 250 | 1040635 | 125 | 16 | 3.515 | 52 | 164 | 0 | pass |
| lm-regal-night | landmarks | 261 | 1099086 | 122 | 16.3 | 3.777 | 53 | 166 | 0 | pass |
| lm-nariman-near-day | landmarks | 235 | 784761 | 125 | 16.1 | 3.473 | 70 | 140 | 0 | pass |
| lm-nariman-near-night | landmarks | 249 | 851057 | 122 | 16.3 | 3.678 | 70 | 172 | 0 | pass |
| lm-gatehouse-day | landmarks | 171 | 609020 | 125 | 16 | 3.414 | 46 | 131 | 0 | pass |
| lm-gatehouse-night | landmarks | 175 | 620938 | 122 | 16.4 | 3.669 | 60 | 127 | 0 | pass |
| lm-taj-day | landmarks | 278 | 872826 | 123.5 | 16.3 | 3.744 | 60 | 191 | 0 | pass |
| lm-taj-night | landmarks | 284 | 902272 | 122 | 16.4 | 3.513 | 58 | 194 | 0 | pass |
| lm-bmc-day | landmarks | 354 | 1126762 | 123.5 | 16.3 | 3.289 | 70 | 174 | 0 | pass |
| lm-bmc-night | landmarks | 380 | 1167570 | 120.5 | 16.4 | 3.623 | 70 | 171 | 0 | pass |
| lm-gateway-plaza-day | landmarks | 207 | 964777 | 125 | 16 | 2.642 | 25 | 180 | 0 | pass |
| lm-dnroad-day | landmarks | 353 | 1167154 | 122 | 16.4 | 3.253 | 62 | 87 | 0 | pass |
| lm-dnroad-night | landmarks | 372 | 1200943 | 122 | 16.4 | 3.448 | 63 | 89 | 0 | pass |
| lm-causeway-day | landmarks | 247 | 1054380 | 123.5 | 16.3 | 3.499 | 57 | 118 | 0 | pass |
| lm-causeway-night | landmarks | 256 | 1055994 | 65.8 | 16.4 | 3.595 | 59 | 109 | 0 | pass |
| lm-chowpatty-day | landmarks | 156 | 594669 | 125 | 16 | 2.392 | 24 | 176 | 0 | pass |
| lm-chowpatty-night | landmarks | 164 | 612184 | 123.5 | 16.3 | 2.847 | 30 | 183 | 0 | pass |
| lm-townhall-lettering-day | landmarks | 168 | 757696 | 123.5 | 16 | 2.253 | 21 | 143 | 0 | pass |
| lm-townhall-lettering-night | landmarks | 173 | 797096 | 122 | 16.3 | 2.275 | 22 | 145 | 0 | pass |
| lm-cst-lettering-day | landmarks | 273 | 994309 | 122 | 16.4 | 2.876 | 51 | 178 | 0 | pass |
| lm-cst-lettering-night | landmarks | 277 | 940422 | 122 | 16.4 | 3.261 | 57 | 178 | 0 | pass |
| lm-churchgate-lettering-day | landmarks | 383 | 1154971 | 122 | 16.4 | 3.29 | 51 | 191 | 0 | pass |
| lm-bmc-lettering-day | landmarks | 327 | 1082679 | 65.4 | 16.4 | 3.198 | 70 | 151 | 0 | pass |
| lm-crawford-lettering-day | landmarks | 280 | 828345 | 123.5 | 16.3 | 2.631 | 39 | 135 | 0 | pass |
| lm-highcourt-lettering-day | landmarks | 259 | 1080947 | 123.5 | 16.3 | 3.519 | 38 | 208 | 0 | pass |
| lm-university-lettering-day | landmarks | 251 | 1104147 | 62.5 | 16.2 | 2.664 | 27 | 175 | 0 | pass |
| lm-gateway-lettering-day | landmarks | 244 | 841229 | 123.5 | 16.3 | 2.528 | 48 | 165 | 0 | pass |
| lm-gateway-lettering-night | landmarks | 263 | 847914 | 122 | 16.4 | 2.659 | 51 | 162 | 0 | pass |
| lm-museum-lettering-day | landmarks | 243 | 1108931 | 123.5 | 16.1 | 3.324 | 63 | 158 | 0 | pass |
| lm-jehangir-lettering-day | landmarks | 283 | 1106729 | 122 | 16.4 | 3.777 | 66 | 172 | 0 | pass |
| lm-eros-lettering-day | landmarks | 245 | 1117886 | 64.5 | 16.1 | 4.371 | 61 | 203 | 0 | pass |
| lm-eros-lettering-night | landmarks | 263 | 1169935 | 63.7 | 16.4 | 3.947 | 69 | 168 | 0 | pass |
| lm-gpo-lettering-day | landmarks | 316 | 1149203 | 66.2 | 16.3 | 2.963 | 44 | 137 | 0 | pass |
| soak-marine-drive | life | 386 | 1123700 | stepped | – | 4.576 | 70 | 199 | 0 | pass |
| soak-cst | life | 345 | 1328321 | stepped | – | 2.947 | 70 | 164 | 0 | pass |
| soak-causeway | life | 291 | 1029248 | stepped | – | 5.021 | 70 | 126 | 0 | pass |
| soak-marine-vn | life | 427 | 1092924 | stepped | – | 3.289 | 70 | 146 | 0 | pass |
| soak-regal | life | 455 | 1460038 | stepped | – | 2.127 | 47 | 168 | 0 | pass |
| soak-noon-ballard | life | 383 | 743713 | stepped | – | 4.632 | 58 | 127 | 0 | FAIL |
| noon-cst | life | 258 | 1030578 | 122 | 16.4 | 3.266 | 70 | 150 | 0 | pass |
| noon-flora | life | 382 | 1071013 | 123.5 | 16.3 | 3.763 | 70 | 164 | 0 | pass |
| noon-churchgate | life | 300 | 1160111 | 61.7 | 16.6 | 4.77 | 70 | 191 | 0 | pass |
| noon-chowpatty | life | 394 | 997938 | 122 | 16.4 | 3.815 | 70 | 188 | 0 | pass |
| noon-marine-drive | life | 419 | 1225721 | 122 | 16.4 | 3.641 | 70 | 106 | 0 | pass |
| spawn-clearance | life | 495 | 1548077 | stepped | – | 1.462 | 43 | 116 | 0 | pass |
| train-ride | life | 386 | 1377732 | stepped | – | 1.191 | 16 | 87 | 0 | pass |
| train-ride-cst | life | 321 | 1501426 | stepped | – | 1.019 | 38 | 107 | 0 | pass |
| trains | life | 360 | 1004097 | stepped | – | 5.305 | 27 | 205 | 0 | pass |
| signals | life | 319 | 1175134 | stepped | – | 3.024 | 60 | 173 | 0 | pass |
| roundabout | life | 338 | 1070870 | stepped | – | 2.86 | 52 | 184 | 0 | pass |
| peds-flee | life | 189 | 836639 | stepped | – | 3.651 | 29 | 182 | 0 | pass |
| traffic-gunfire | life | 314 | 1471504 | stepped | – | 3.216 | 59 | 215 | 0 | pass |
| ped-hurt | life | 251 | 1052492 | stepped | – | 3.048 | 56 | 161 | 0 | pass |
| wanted-arrest | life | 331 | 1313807 | stepped | – | 2.714 | 70 | 154 | 0 | pass |
| wanted-escape | life | 354 | 1029431 | stepped | – | 2.476 | 40 | 163 | 0 | pass |
| wanted-lethal-3 | life | 331 | 1134014 | stepped | – | 3.077 | 61 | 194 | 0 | pass |
| wanted-lethal-4 | life | 342 | 1227359 | stepped | – | 3.082 | 59 | 207 | 0 | pass |
| wanted-lethal-5 | life | 339 | 1257589 | stepped | – | 3.464 | 59 | 198 | 0 | pass |
| wanted-2 | life | 335 | 1253140 | stepped | – | 3.265 | 64 | 219 | 0 | pass |
| small-hours | life | 274 | 514791 | stepped | – | 0.808 | 19 | 37 | 0 | pass |
| wanted-3 | life | 462 | 1207845 | stepped | – | 1.93 | 27 | 66 | 0 | pass |
| wanted-5 | life | 455 | 1270419 | stepped | – | 2.834 | 42 | 193 | 0 | pass |
| wanted-chase | life | 431 | 1073617 | stepped | – | 2.293 | 30 | 74 | 0 | FAIL |
| cricket | life | 221 | 810582 | stepped | – | 2.648 | 70 | 179 | 0 | pass |
| gateway | life | 153 | 677415 | stepped | – | 1.005 | 7 | 114 | 0 | pass |
| determinism-a | life | 292 | 1027367 | stepped | – | 3.576 | 69 | 172 | 0 | pass |
| determinism-b | life | 292 | 1027367 | stepped | – | 3.659 | 69 | 172 | 0 | pass |
| density-marine-drive | life | 370 | 887592 | stepped | – | 2.315 | 70 | 160 | 0 | pass |
| density-flora | life | 327 | 1084688 | stepped | – | 3.067 | 60 | 182 | 0 | pass |
| density-cst | life | 306 | 1320886 | stepped | – | 2.776 | 70 | 180 | 0 | pass |
| keep-clear | life | 332 | 1089428 | stepped | – | 2.375 | 44 | 175 | 0 | pass |
| arrest-mission | life | 348 | 1431274 | stepped | – | 3.809 | 70 | 182 | 0 | pass |
| arrest-pinned | life | 325 | 1072990 | stepped | – | 3.295 | 56 | 190 | 0 | pass |
| people-lineup | people | 257 | 906678 | stepped | – | 0.196 | 7 | 0 | 0 | pass |
| people-faces | people | 235 | 636206 | stepped | – | 1.25 | 7 | 0 | 0 | pass |
| people-gaits | people | 256 | 826818 | stepped | – | 1.363 | 7 | 0 | 0 | pass |
| people-street | people | 327 | 1044497 | 122 | 16.3 | 3.249 | 70 | 181 | 0 | pass |
| people-crowd | people | 295 | 1559218 | 64.1 | 16.4 | 2.158 | 28 | 163 | 0 | pass |
| people-street-night | people | 333 | 1067262 | 65.4 | 16.4 | 3.724 | 70 | 204 | 0 | pass |
| people-curves | people | 266 | 439378 | 125 | 8.3 | 0.34 | 7 | 0 | 0 | pass |
| people-sit | people | 366 | 1188049 | 125 | 16 | 2.898 | 42 | 184 | 0 | pass |
| people-driver | people | 260 | 250305 | 123.5 | 8.3 | 0.435 | 8 | 0 | 0 | pass |
| people-respawn-camera | people | 293 | 849489 | 123.5 | 16 | 0.711 | 7 | 35 | 0 | pass |
| people-boat | people | 377 | 457213 | 123.5 | 16 | 0.963 | 7 | 41 | 0 | pass |
| people-bust-camera | people | 321 | 837527 | 123.5 | 16 | 0.826 | 8 | 41 | 0 | pass |
| people-end-frames | people | 365 | 1026580 | 62.5 | 16.4 | 1.119 | 10 | 44 | 0 | pass |
| people-in-crowd | people | 344 | 1317298 | 62.5 | 23.8 | 2.195 | 28 | 93 | 0 | pass |
| people-train | people | 437 | 1549794 | 64.5 | 16.3 | 1.36 | 11 | 82 | 0 | pass |
| people-bench | people | 295 | 580435 | 123.5 | 8.2 | 1.399 | 21 | 43 | 0 | pass |
| people-far-shore | people | 122 | 138935 | 123.5 | 8.2 | 0.51 | 7 | 0 | 0 | pass |
| people-closeup-night | people | 275 | 695418 | stepped | – | 0.366 | 7 | 0 | 0 | pass |
| people-cst-night | people | 347 | 1391745 | 62.5 | 16.3 | 4.077 | 66 | 171 | 0 | pass |
| people-aim | people | 298 | 715732 | 125 | 16 | 0.534 | 7 | 0 | 0 | pass |
| people-aim-night | people | 308 | 737278 | 67.6 | 16.4 | 0.586 | 7 | 0 | 0 | pass |
| people-helmet | people | 280 | 669659 | 125 | 16.2 | 0.534 | 8 | 0 | 0 | pass |
| people-roadblock-camera | people | 260 | 523795 | 122 | 16 | 0.47 | 10 | 0 | 0 | pass |
| people-canopy-camera | people | 356 | 867577 | stepped | – | 0.378 | 8 | 0 | 0 | pass |
| people-recoil | people | 222 | 409390 | stepped | – | 1.375 | 7 | 0 | 0 | pass |
| people-crowd-budget | people | 297 | 973035 | 62.5 | 16.4 | 3.972 | 70 | 175 | 0 | pass |
| people-poses | people | 246 | 433306 | stepped | – | 0.463 | 7 | 0 | 0 | pass |
| people-indoor | people | 236 | 505035 | stepped | – | 0.465 | 7 | 0 | 0 | pass |
| mission-m1_delivery-pass | play | 398 | 827606 | stepped | – | 0.483 | 8 | 0 | 0 | pass |
| mission-m2_chase-pass | play | 418 | 727474 | stepped | – | 0.606 | 7 | 0 | 0 | pass |
| mission-m3_tail-pass | play | 399 | 1036231 | stepped | – | 0.532 | 8 | 0 | 0 | pass |
| mission-m4_heist-pass | play | 451 | 1173969 | stepped | – | 0.579 | 8 | 0 | 0 | pass |
| mission-m5_finale-pass | play | 464 | 730952 | stepped | – | 0.495 | 7 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 389 | 1001375 | stepped | – | 0.138 | 8 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 446 | 831362 | stepped | – | 0.237 | 7 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 334 | 909683 | stepped | – | 0.281 | 9 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 420 | 847491 | stepped | – | 0.929 | 9 | 1 | 0 | pass |
| mission-m5_finale-fail | play | 250 | 772904 | stepped | – | 0.428 | 7 | 0 | 0 | pass |
| combat-weapons | play | 248 | 733671 | stepped | – | 0.391 | 11 | 2 | 0 | pass |
| combat-shots-visual | play | 233 | 620269 | stepped | – | 0.678 | 7 | 0 | 0 | pass |
| pickups | play | 234 | 664631 | stepped | – | 0.538 | 7 | 0 | 0 | pass |
| shop-purchase | play | 245 | 764661 | stepped | – | 0.737 | 8 | 0 | 0 | pass |
| fare | play | 270 | 582142 | stepped | – | 0.541 | 8 | 1 | 0 | pass |
| race | play | 417 | 1045834 | stepped | – | 0.555 | 8 | 0 | 0 | pass |
| races-routes | play | 430 | 562307 | stepped | – | 0.314 | 10 | 0 | 0 | pass |
| wasted | play | 310 | 591976 | stepped | – | 0.229 | 7 | 0 | 0 | pass |
| busted | play | 189 | 605799 | stepped | – | 0.365 | 7 | 0 | 0 | pass |
| save-load | play | 389 | 612663 | stepped | – | 1.855 | 7 | 0 | 0 | pass |
| hud-driving | play | 307 | 1357852 | 62.5 | 16.4 | 3.251 | 51 | 157 | 0 | pass |
| hud-foot | play | 317 | 1025999 | 117.6 | 16.4 | 3.509 | 70 | 205 | 0 | pass |
| menus | play | 196 | 883692 | 122 | 16.4 | 2.683 | 26 | 166 | 0 | pass |
| title | play | 348 | 983148 | 120.5 | 16.5 | 2.223 | 70 | 183 | 0 | pass |
| hud-hidden | play | 151 | 517339 | stepped | – | 2.964 | 30 | 166 | 0 | pass |
| audio-offline | play | 235 | 391883 | stepped | – | 0.627 | 7 | 0 | 0 | pass |
| driven-m1 | play | 472 | 1035404 | stepped | – | 2.144 | 26 | 128 | 0 | pass |
| driven-m1-seed7 | play | 480 | 1153087 | stepped | – | 1.956 | 27 | 120 | 0 | pass |
| driven-m1-seed2026 | play | 461 | 1080874 | stepped | – | 2.097 | 27 | 119 | 0 | pass |
| driven-m2 | play | 503 | 1205372 | stepped | – | 3.059 | 55 | 130 | 0 | pass |
| driven-m2-seed7 | play | 496 | 1097816 | stepped | – | 2.573 | 35 | 114 | 0 | pass |
| driven-m2-seed2026 | play | 503 | 1226863 | stepped | – | 2.182 | 27 | 131 | 0 | pass |
| driven-m3 | play | 441 | 1190218 | stepped | – | 1.63 | 29 | 55 | 0 | pass |
| driven-m3-seed7 | play | 449 | 1263533 | stepped | – | 1.527 | 23 | 49 | 0 | pass |
| driven-m3-seed2026 | play | 447 | 1436804 | stepped | – | 1.516 | 26 | 48 | 0 | pass |
| driven-m4 | play | 454 | 843113 | stepped | – | 2.284 | 36 | 143 | 0 | pass |
| driven-m4-seed7 | play | 522 | 1224114 | stepped | – | 3.193 | 70 | 162 | 0 | FAIL |
| driven-m4-seed2026 | play | 473 | 1140655 | stepped | – | 2.241 | 42 | 147 | 0 | pass |
| driven-m5 | play | 531 | 1228905 | stepped | – | 2.403 | 31 | 147 | 0 | pass |
| driven-m5-seed7 | play | 531 | 1548576 | stepped | – | 1.944 | 26 | 131 | 0 | pass |
| driven-m5-seed2026 | play | 523 | 1525616 | stepped | – | 2.12 | 24 | 129 | 0 | pass |
| driven-yacht | play | 385 | 913238 | stepped | – | 1.682 | 18 | 64 | 0 | pass |
| train-service | play | 315 | 986387 | stepped | – | 0.605 | 7 | 0 | 0 | pass |
| sit-prompt | play | 108 | 263167 | stepped | – | 0.685 | 7 | 0 | 0 | pass |
| thunder-position | play | 239 | 405951 | stepped | – | 0.92 | 7 | 0 | 0 | pass |
| responsive | play | 340 | 1103439 | 62.9 | 24 | 1.662 | 29 | 63 | 0 | pass |
| train-ride | play | 342 | 1076084 | stepped | – | 0.183 | 7 | 0 | 0 | pass |
| respawn-all | play | 446 | 601782 | stepped | – | 0.152 | 7 | 0 | 0 | pass |
| vada-pav | play | 306 | 792895 | stepped | – | 1.797 | 7 | 0 | 0 | pass |
| combat-feel | play | 212 | 651901 | stepped | – | 0.262 | 7 | 0 | 0 | pass |
| combat-rifle | play | 228 | 652649 | stepped | – | 0.508 | 7 | 3 | 0 | pass |
| marker-near | play | 292 | 873713 | stepped | – | 0.339 | 7 | 0 | 0 | pass |
| combat-cover | play | 358 | 801229 | stepped | – | 0.456 | 8 | 3 | 0 | pass |
| combat-punch | play | 319 | 840832 | stepped | – | 0.619 | 8 | 3 | 0 | pass |
| play-stars-5 | play | 431 | 1082419 | stepped | – | 2.229 | 28 | 83 | 0 | pass |
| out-cold-explosion | play | 363 | 833271 | stepped | – | 0.381 | 7 | 0 | 0 | pass |
| shop-stock | play | 232 | 693036 | stepped | – | 1.166 | 7 | 0 | 0 | pass |
| mission-cleanup | play | 424 | 886330 | stepped | – | 1.89 | 18 | 40 | 0 | pass |
| mission-taxi-guard | play | 393 | 838258 | stepped | – | 0.418 | 9 | 0 | 0 | pass |
| mission-m6_maproom-pass | play | 454 | 743837 | stepped | – | 0.334 | 8 | 0 | 0 | pass |
| mission-m7_ice-pass | play | 404 | 746419 | stepped | – | 0.341 | 8 | 0 | 0 | pass |
| driven-m6 | play | 535 | 1069836 | stepped | – | 2.446 | 37 | 133 | 0 | pass |
| driven-m7 | play | 533 | 1555735 | stepped | – | 2.247 | 24 | 144 | 0 | pass |
| side-dabba | play | 425 | 826227 | stepped | – | 0.747 | 8 | 0 | 0 | pass |
| side-sights | play | 439 | 1090981 | stepped | – | 0.968 | 8 | 0 | 0 | pass |
| side-launch | play | 424 | 930541 | stepped | – | 0.469 | 7 | 0 | 0 | pass |
| radio-stations | play | 251 | 425050 | stepped | – | 0.63 | 7 | 0 | 0 | pass |
| radio-picker | play | 287 | 1090333 | 120.5 | 16.4 | 1.644 | 29 | 147 | 0 | pass |
| indoor-ui | play | 403 | 878282 | stepped | – | 0.307 | 7 | 0 | 0 | pass |
| hud-names | play | 308 | 477201 | stepped | – | 0.264 | 8 | 0 | 0 | pass |
| r-dawn | render | 343 | 751443 | 122 | 16.3 | 2.222 | 39 | 109 | 0 | pass |
| r-morning | render | 381 | 1141353 | 65.4 | 16.4 | 3.844 | 70 | 148 | 0 | pass |
| r-noon | render | 319 | 1062202 | 123.5 | 16.1 | 3.76 | 70 | 177 | 0 | pass |
| r-noon-cst | render | 273 | 1114434 | 122 | 16.3 | 3.602 | 67 | 157 | 0 | pass |
| r-dusk | render | 233 | 805484 | 122 | 16.3 | 3.09 | 33 | 194 | 0 | pass |
| r-sea-night | render | 245 | 716203 | 122 | 16.3 | 2.963 | 37 | 198 | 0 | pass |
| r-rain-night | render | 384 | 973266 | 62.9 | 16.4 | 3.504 | 70 | 73 | 0 | pass |
| r-rain-drive | render | 315 | 1230552 | 62.5 | 22.9 | 3.828 | 70 | 118 | 0 | pass |
| r-storm-noon | render | 248 | 979521 | 62.5 | 16.6 | 2.897 | 46 | 110 | 0 | pass |
| r-foot-lamp | render | 319 | 1017277 | 65.4 | 16.4 | 3.488 | 70 | 186 | 0 | pass |
| r-drive-night | render | 341 | 967439 | 123.5 | 16.1 | 4.125 | 68 | 167 | 0 | pass |
| r-explosion | render | 330 | 679484 | stepped | – | 1.316 | 7 | 134 | 0 | pass |
| r-effects | render | 331 | 595196 | stepped | – | 1.652 | 7 | 120 | 0 | pass |
| r-wall | render | 188 | 699311 | stepped | – | 0.702 | 7 | 0 | 0 | pass |
| r-programs | render | 302 | 985396 | 62.5 | 23.1 | 3.156 | 70 | 104 | 0 | pass |
| r-storm-night | render | 246 | 963410 | stepped | – | 2.246 | 44 | 82 | 0 | pass |
| r-storm-sea | render | 330 | 877975 | stepped | – | 2.806 | 66 | 86 | 0 | pass |
| r-tracers | render | 271 | 893851 | stepped | – | 1.609 | 7 | 140 | 0 | pass |
| r-explosion-night | render | 333 | 668503 | stepped | – | 1.753 | 7 | 128 | 0 | pass |
| r-close-day | render | 234 | 334696 | stepped | – | 0.461 | 7 | 0 | 0 | pass |
| r-cars-street | render | 321 | 826848 | stepped | – | 0.371 | 8 | 0 | 0 | pass |
| boot-default | smoke | 336 | 1023357 | 111.1 | 16.4 | 4.021 | 70 | 205 | 0 | pass |
| seeded-url | smoke | 184 | 756795 | 64.5 | 16.2 | 1.86 | 18 | 88 | 0 | pass |
| manual-determinism | smoke | 274 | 1065663 | stepped | – | 2.96 | 70 | 160 | 0 | pass |
| input-path | smoke | 366 | 1169048 | 61.7 | 71.1 | 6.263 | 70 | 134 | 0 | pass |
| social-strips | social | 273 | 950922 | stepped | – | 1.365 | 7 | 0 | 0 | pass |
| social-feet | social | 232 | 392481 | stepped | – | 0.516 | 7 | 0 | 0 | pass |
| social-talk | social | 270 | 448556 | stepped | – | 0.248 | 7 | 1 | 0 | pass |
| social-threat | social | 270 | 500776 | stepped | – | 0.353 | 7 | 3 | 0 | pass |
| social-bribe | social | 270 | 431074 | stepped | – | 0.343 | 7 | 2 | 0 | pass |
| social-street | social | 307 | 1001394 | stepped | – | 0.911 | 7 | 201 | 0 | pass |
| sound-engines | sound | 235 | 391883 | stepped | – | 1.21 | 7 | 0 | 0 | pass |
| sound-levels | sound | 235 | 391883 | stepped | – | 1.223 | 7 | 0 | 0 | pass |
| sound-horns | sound | 235 | 391883 | stepped | – | 1.357 | 7 | 0 | 0 | pass |
| sound-unknown | sound | 235 | 391883 | stepped | – | 1.631 | 7 | 0 | 0 | pass |
| sound-driving | sound | 235 | 391883 | stepped | – | 1.289 | 7 | 0 | 0 | pass |
| sound-live | sound | 300 | 409424 | 128.2 | 15.7 | 0.571 | 7 | 0 | 0 | pass |
| sound-drive | sound | 387 | 951819 | 114.9 | 16.5 | 3.911 | 70 | 139 | 0 | pass |
| sound-events | sound | 291 | 467432 | 122 | 16.3 | 0.529 | 10 | 0 | 0 | pass |
| tr-local-ride | transit | 350 | 1157859 | stepped | – | 0.161 | 7 | 0 | 0 | pass |
| tr-local-jump | transit | 334 | 1035225 | stepped | – | 0.12 | 7 | 0 | 0 | pass |
| tr-metro-ride | transit | 206 | 728743 | stepped | – | 0.174 | 7 | 0 | 0 | pass |
| tr-metro-street-night | transit | 374 | 1045710 | stepped | – | 3.72 | 28 | 62 | 0 | pass |
| tr-cst-walk | transit | 239 | 865534 | stepped | – | 1.105 | 7 | 55 | 0 | pass |
| view-map-overview | views | 353 | 1306432 | 65.8 | 16.4 | 3.557 | 40 | 164 | 0 | pass |
| view-marine-drive-necklace | views | 351 | 702672 | 122 | 16.3 | 3.364 | 70 | 133 | 0 | pass |
| view-marine-drive-street | views | 333 | 1155409 | 123.5 | 16.1 | 5.027 | 70 | 193 | 0 | pass |
| view-marine-drive-rain | views | 379 | 970259 | 62.5 | 16.4 | 3.55 | 70 | 71 | 0 | pass |
| view-gateway | views | 229 | 805484 | 123.5 | 16.1 | 3.056 | 32 | 191 | 0 | pass |
| view-taj | views | 356 | 1207413 | 123.5 | 16.1 | 3.896 | 70 | 196 | 0 | pass |
| view-cst | views | 281 | 1131219 | 125 | 16 | 3.935 | 70 | 164 | 0 | pass |
| view-bmc | views | 349 | 1022438 | 123.5 | 16.1 | 3.803 | 70 | 173 | 0 | pass |
| view-flora | views | 375 | 1173522 | 64.1 | 16.1 | 3.774 | 70 | 154 | 0 | pass |
| view-rajabai | views | 276 | 939798 | 123.5 | 16.3 | 3.489 | 67 | 171 | 0 | pass |
| view-horniman | views | 214 | 944531 | 122 | 16.3 | 2.683 | 43 | 157 | 0 | pass |
| view-kala-ghoda | views | 303 | 1175209 | 64.5 | 16.5 | 3.559 | 70 | 104 | 0 | pass |
| view-churchgate | views | 249 | 1078163 | 65.4 | 16.4 | 3.963 | 70 | 157 | 0 | pass |
| view-crawford | views | 333 | 930399 | 114.9 | 16.4 | 3.221 | 46 | 148 | 0 | pass |
| view-causeway | views | 256 | 1198628 | 62.9 | 16.4 | 3.752 | 65 | 147 | 0 | pass |
| view-ballard | views | 364 | 1092553 | 62.9 | 16.3 | 3.853 | 70 | 154 | 0 | pass |
| view-chowpatty | views | 403 | 1110777 | 123.5 | 16.1 | 4.384 | 70 | 197 | 0 | pass |
| view-malabar-backdrop | views | 165 | 634868 | 122 | 16.3 | 3.044 | 64 | 110 | 0 | pass |
| w-causeway | world | 256 | 1207684 | 62.9 | 16.4 | 3.596 | 65 | 148 | 0 | pass |
| w-bmc | world | 340 | 1006958 | 122 | 16.3 | 3.763 | 70 | 176 | 0 | pass |
| w-storm | world | 397 | 999475 | 64.9 | 16.4 | 3.109 | 70 | 81 | 0 | pass |
| w-highcourt | world | 257 | 835715 | 125 | 16 | 3.026 | 39 | 199 | 0 | pass |
| w-docks | world | 106 | 390105 | 126.6 | 8.2 | 0.697 | 7 | 0 | 0 | pass |
| w-rail | world | 308 | 1062095 | 122 | 16.4 | 2.649 | 34 | 147 | 0 | pass |
| w-taj | world | 311 | 972776 | 122 | 16.5 | 3.84 | 70 | 197 | 0 | pass |
| w-gateway | world | 213 | 985633 | 65.4 | 16.1 | 2.979 | 31 | 185 | 0 | pass |
| w-play | world | 287 | 1152839 | 61.7 | 16.6 | 3.335 | 70 | 106 | 0 | pass |
| w-low | world | 245 | 944353 | 125 | 8.2 | 1.328 | 18 | 55 | 0 | pass |
| w-med | world | 396 | 1283139 | 122 | 16.4 | 3.51 | 61 | 190 | 0 | pass |
| c2-causeway-day | world | 246 | 1113533 | 123.5 | 16.1 | 3.222 | 51 | 139 | 0 | pass |
| c2-causeway-shop | world | 218 | 974729 | 122 | 16.4 | 2.437 | 36 | 141 | 0 | pass |
| c2-causeway-night | world | 250 | 1171578 | 64.9 | 16.5 | 3.282 | 48 | 145 | 0 | pass |
| c2-dn-road | world | 333 | 1186749 | 123.5 | 16 | 2.78 | 53 | 96 | 0 | pass |
| c2-fort-shop | world | 391 | 1220444 | 63.3 | 16.4 | 3.377 | 42 | 185 | 0 | pass |
| c2-marine | world | 417 | 1209099 | 123.5 | 16.3 | 3.317 | 70 | 125 | 0 | pass |
| c2-wankhede | world | 373 | 1190863 | 125 | 16 | 3.921 | 70 | 190 | 0 | pass |
| c2-oval | world | 370 | 984538 | 122 | 16.4 | 2.957 | 60 | 174 | 0 | pass |
| c2-churchgate-rail | world | 317 | 1071406 | 123.5 | 16.1 | 2.338 | 33 | 156 | 0 | pass |
| c2-cst-rail | world | 250 | 1162431 | 123.5 | 16 | 2.074 | 33 | 151 | 0 | pass |
| c2-docks | world | 102 | 375844 | 125 | 8.1 | 0.636 | 7 | 0 | 0 | pass |
| c2-regal | world | 453 | 1310634 | 122 | 16.4 | 3.625 | 70 | 163 | 0 | pass |
| c2-jetty | world | 185 | 835533 | 122 | 16.4 | 1.881 | 9 | 114 | 0 | pass |
| c2-chowpatty | world | 237 | 636818 | 122 | 16.3 | 1.572 | 7 | 94 | 0 | pass |
| c2-bazaar | world | 233 | 916958 | 66.2 | 16.1 | 3.313 | 58 | 105 | 0 | pass |
| c2-jetty-close | world | 110 | 532782 | 123.5 | 8.2 | 1.522 | 7 | 90 | 0 | pass |
| c2-wet | world | 330 | 803933 | 62.9 | 16.1 | 3.14 | 70 | 70 | 0 | pass |
| c2-sea | world | 109 | 441443 | 125 | 8.1 | 1.453 | 7 | 94 | 0 | pass |
| c2-vadapav | world | 217 | 1134341 | 123.5 | 16 | 2.917 | 42 | 97 | 0 | pass |
| c2-spawn | world | 243 | 1014026 | 62.9 | 16.1 | 3.241 | 46 | 158 | 0 | pass |
| c3-sea-top | world | 68 | 253553 | 123.5 | 8.2 | 3.087 | 68 | 102 | 0 | pass |
| c3-oval-top | world | 113 | 536114 | 125 | 8.2 | 4.312 | 68 | 190 | 0 | pass |
| c3-ballard | world | 337 | 1032507 | 122 | 16.3 | 2.423 | 38 | 131 | 0 | pass |
| c3-ships | world | 222 | 463874 | 125 | 8.2 | 0.432 | 7 | 0 | 0 | pass |
| c3-dock-night | world | 106 | 356820 | 123.5 | 8.2 | 0.635 | 7 | 0 | 0 | pass |
| c3-marine-lanes | world | 352 | 1050866 | 122 | 16.4 | 3.249 | 70 | 99 | 0 | pass |
| c3-causeway-night | world | 250 | 1171578 | 64.9 | 16.4 | 3.211 | 48 | 145 | 0 | pass |
| c4-overview | world | 338 | 1269495 | 122 | 16.4 | 2.624 | 28 | 170 | 0 | pass |
| c4-girgaon-top | world | 186 | 528620 | 123.5 | 16.2 | 2.999 | 70 | 67 | 0 | pass |
| c4-colaba-shore | world | 235 | 571241 | 125 | 16 | 0.951 | 7 | 0 | 0 | pass |
| c4-gateway-dusk | world | 267 | 1033578 | 68 | 16.1 | 2.912 | 30 | 188 | 0 | pass |
| c4-rail | world | 306 | 1166216 | 125 | 16 | 2.489 | 34 | 142 | 0 | pass |
| c4-junction | world | 286 | 1098193 | 65.8 | 16.4 | 4.326 | 69 | 201 | 0 | pass |
| c4-trees | world | 408 | 1193913 | 123.5 | 16.4 | 3.366 | 70 | 106 | 0 | pass |
| c4-forecourt | world | 358 | 1348058 | 122 | 16.3 | 3.333 | 57 | 152 | 0 | pass |
| c4-train-window-cut | world | 254 | 1094144 | 122 | 16.2 | 3.37 | 69 | 89 | 0 | pass |
| c4-train-window-flat | world | 302 | 1002544 | 122 | 16.4 | 3.073 | 44 | 150 | 0 | pass |
| c4-train-window-ramp | world | 277 | 704749 | 125 | 16 | 2.983 | 60 | 91 | 0 | pass |
| c5-marine-row | world | 254 | 697490 | 122 | 16.2 | 2.658 | 70 | 124 | 0 | pass |
| c5-azad | world | 231 | 920271 | 65.4 | 16.3 | 3.488 | 60 | 125 | 0 | pass |
| c5-shops-3am | world | 226 | 857525 | 122 | 16.3 | 1.44 | 19 | 56 | 0 | pass |
| in-cafe-noon | world | 28 | 164000 | 125 | 8.2 | 0.438 | 7 | 0 | 0 | pass |
| in-cafe-3am | world | 28 | 164000 | 123.5 | 8.2 | 0.433 | 7 | 0 | 0 | pass |
| in-cafe-storm | world | 28 | 164000 | 125 | 8.1 | 0.425 | 7 | 0 | 0 | pass |
| in-cafe-counter | world | 25 | 311378 | 126.6 | 8.1 | 0.46 | 7 | 0 | 0 | pass |
| in-cafe-tables | world | 29 | 169960 | 126.6 | 8.2 | 0.455 | 7 | 0 | 0 | pass |
| door-cafe | world | 324 | 1033634 | 122 | 16.4 | 1.732 | 28 | 61 | 0 | pass |
| in-library-noon | world | 28 | 150648 | 125 | 8.1 | 0.498 | 7 | 0 | 0 | pass |
| in-library-3am | world | 28 | 150648 | 125 | 8.2 | 0.511 | 7 | 0 | 0 | pass |
| in-library-storm | world | 28 | 150648 | 125 | 8.1 | 0.467 | 7 | 0 | 0 | pass |
| in-library-tables | world | 28 | 150648 | 125 | 8.1 | 0.476 | 7 | 0 | 0 | pass |
| door-library | world | 299 | 1034976 | 125 | 16 | 1.729 | 28 | 61 | 0 | pass |
| in-museum-noon | world | 16 | 77486 | 126.6 | 8.2 | 0.422 | 7 | 0 | 0 | pass |
| in-museum-3am | world | 16 | 77486 | 125 | 8.1 | 0.394 | 7 | 0 | 0 | pass |
| in-museum-storm | world | 16 | 77486 | 125 | 8.2 | 0.398 | 7 | 0 | 0 | pass |
| in-museum-hall | world | 16 | 77486 | 122 | 8.3 | 0.349 | 7 | 0 | 0 | pass |
| door-museum | world | 418 | 1213875 | 125 | 16 | 1.677 | 28 | 61 | 0 | pass |
| in-aquarium-noon | world | 35 | 153156 | 126.6 | 8.2 | 0.454 | 7 | 0 | 0 | pass |
| in-aquarium-3am | world | 35 | 153156 | 126.6 | 8.1 | 0.437 | 7 | 0 | 0 | pass |
| in-aquarium-hall | world | 34 | 118196 | 125 | 8.2 | 0.424 | 7 | 0 | 0 | pass |
| door-aquarium-street | world | 303 | 899335 | 122 | 16.4 | 1.741 | 28 | 61 | 0 | pass |
| in-aquarium-west | world | 34 | 170308 | 126.6 | 8.2 | 0.467 | 7 | 0 | 0 | pass |
| in-aquarium-east | world | 33 | 164348 | 125 | 8.1 | 0.407 | 7 | 0 | 0 | pass |
| in-aquarium-sea | world | 33 | 177672 | 125 | 8.1 | 0.446 | 7 | 0 | 0 | pass |
| door-aquarium-front | world | 282 | 749867 | 122 | 16.2 | 0.993 | 7 | 44 | 0 | pass |
| in-aquarium-fish-move | world | 35 | 153156 | 129.9 | 8.2 | 0.425 | 7 | 0 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 184 | seconds: 20; distanceM: 258.7; topKmh: 63.4; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.29; zeroTo100s: null |
| handling-auto | brake | 57 | seconds: 3.5; distanceM: 17.9; topKmh: 55; moved: true; modes: driving; fromKmh: 55; stopDistanceM: 17.2; stopSeconds: 2.23 |
| handling-auto | turn25 | 46 | seconds: 4.9; distanceM: 34; topKmh: 25.1; moved: true; modes: driving; yawRateDegS: 55.3; meanKmh: 24.9; radiusM: 7.2; maxRollDeg: 5.1 |
| handling-auto | slalom | 112 | seconds: 7; distanceM: 76.9; topKmh: 40.1; moved: true; modes: driving; maxRollDeg: 14.6; headingSwingDeg: 47.1; endKmh: 39.7 |
| handling-auto | full-lock | 73 | seconds: 4.5; distanceM: 66; topKmh: 58; moved: true; modes: driving; yawRateDegS: 25.3; meanKmh: 50.6; radiusM: 31.8; maxRollDeg: 14.5 |
| handling-auto | handbrake | 25 | seconds: 1.5; distanceM: 16.4; topKmh: 60; moved: true; modes: driving; yawRateDegS: 80.7; meanKmh: 13.1; radiusM: 2.6; maxRollDeg: 4.7 |
| handling-auto | liftoff-power | 20 | seconds: 1.2; distanceM: 20.4; topKmh: 65; moved: true; modes: driving; yawRateDegS: 28.4; meanKmh: 59.4; radiusM: 33.2; maxRollDeg: 17.1 |
| handling-auto | liftoff | 25 | seconds: 1.5; distanceM: 20.9; topKmh: 57.9; moved: true; modes: driving; yawRateDegS: 36.4; meanKmh: 43.6; radiusM: 19; maxRollDeg: 12.7 |
| handling-taxi | accel | 110 | seconds: 11.9; distanceM: 178.9; topKmh: 87.2; moved: true; modes: driving; zeroTo40s: 3.6; zeroTo60s: 5.98; zeroTo100s: null |
| handling-taxi | brake | 57 | seconds: 3.5; distanceM: 20.9; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 20.2; stopSeconds: 2.41 |
| handling-taxi | turn40 | 46 | seconds: 4.9; distanceM: 54.2; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 31.7; meanKmh: 39.7; radiusM: 19.9; maxRollDeg: 6.4 |
| handling-taxi | slalom | 112 | seconds: 7; distanceM: 88.1; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 9.7; headingSwingDeg: 50.9; endKmh: 45 |
| handling-taxi | handbrake | 24 | seconds: 1.4; distanceM: 18.6; topKmh: 60; moved: true; modes: driving; yawRateDegS: 138.6; meanKmh: 19.5; radiusM: 2.2; maxRollDeg: 7.4 |
| handling-taxi | liftoff-power | 20 | seconds: 1.2; distanceM: 21.3; topKmh: 65.7; moved: true; modes: driving; yawRateDegS: 29.8; meanKmh: 65.2; radiusM: 34.8; maxRollDeg: 8.1 |
| handling-taxi | liftoff | 25 | seconds: 1.5; distanceM: 23.6; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 32.5; meanKmh: 51.1; radiusM: 25; maxRollDeg: 7.2 |
| handling-bus | accel | 329 | seconds: 35.9; distanceM: 525; topKmh: 70.8; moved: true; modes: driving; zeroTo40s: 8.42; zeroTo60s: 16.97; zeroTo100s: null |
| handling-bus | brake | 56 | seconds: 3.5; distanceM: 26.4; topKmh: 55; moved: true; modes: driving; fromKmh: 55; stopDistanceM: 26.4; stopSeconds: 3.46 |
| handling-bus | turn40 | 46 | seconds: 4.9; distanceM: 53.6; topKmh: 40; moved: true; modes: driving; yawRateDegS: 16.2; meanKmh: 39; radiusM: 38.2; maxRollDeg: 4.2 |
| handling-bus | slalom | 113 | seconds: 7; distanceM: 86.6; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.7; headingSwingDeg: 27.9; endKmh: 45 |
| handling-bus | handbrake | 25 | seconds: 1.5; distanceM: 21.5; topKmh: 60; moved: true; modes: driving; yawRateDegS: 25.7; meanKmh: 46.8; radiusM: 28.9; maxRollDeg: 8.8 |
| handling-bus | liftoff-power | 20 | seconds: 1.2; distanceM: 20.5; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 17.5; meanKmh: 62.3; radiusM: 56.7; maxRollDeg: 7.1 |
| handling-bus | liftoff | 25 | seconds: 1.5; distanceM: 22.4; topKmh: 61.5; moved: true; modes: driving; yawRateDegS: 17; meanKmh: 49.7; radiusM: 46.4; maxRollDeg: 5.7 |
| handling-scooter | accel | 110 | seconds: 12; distanceM: 172.6; topKmh: 76.4; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 6.11; zeroTo100s: null |
| handling-scooter | brake | 57 | seconds: 3.5; distanceM: 17.7; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 16.5; stopSeconds: 2.03 |
| handling-scooter | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35.6; meanKmh: 39.9; radiusM: 17.8; maxRollDeg: 35.9 |
| handling-scooter | slalom | 112 | seconds: 6.9; distanceM: 86.9; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 39.3; headingSwingDeg: 45.4; endKmh: 45 |
| handling-scooter | handbrake | 24 | seconds: 1.5; distanceM: 17.1; topKmh: 60; moved: true; modes: driving; yawRateDegS: 81.9; meanKmh: 9.3; radiusM: 1.8; maxRollDeg: 30.3 |
| handling-scooter | liftoff-power | 20 | seconds: 1.2; distanceM: 21.5; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 21.1; meanKmh: 65.2; radiusM: 49.2; maxRollDeg: 39.6 |
| handling-scooter | liftoff | 25 | seconds: 1.5; distanceM: 23.7; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 30.5; meanKmh: 51.9; radiusM: 27.1; maxRollDeg: 42.3 |
| handling-bike | accel | 110 | seconds: 11.9; distanceM: 288.5; topKmh: 129.3; moved: true; modes: driving; zeroTo40s: 1.87; zeroTo60s: 2.91; zeroTo100s: 6.13 |
| handling-bike | brake | 57 | seconds: 3.5; distanceM: 15.7; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 13.5; stopSeconds: 1.6 |
| handling-bike | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 39.1; meanKmh: 40; radiusM: 16.3; maxRollDeg: 38.6 |
| handling-bike | slalom | 113 | seconds: 7; distanceM: 87.4; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 42.6; headingSwingDeg: 49.1; endKmh: 44.9 |
| handling-bike | handbrake | 25 | seconds: 1.5; distanceM: 16.3; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 79.8; meanKmh: 8.6; radiusM: 1.7; maxRollDeg: 33.5 |
| handling-bike | liftoff-power | 20 | seconds: 1.2; distanceM: 22.8; topKmh: 73.3; moved: true; modes: driving; yawRateDegS: 19.1; meanKmh: 70.6; radiusM: 58.9; maxRollDeg: 40.9 |
| handling-bike | liftoff | 25 | seconds: 1.5; distanceM: 27.4; topKmh: 73.7; moved: true; modes: driving; yawRateDegS: 29.9; meanKmh: 61; radiusM: 32.5; maxRollDeg: 46.3 |
| handling-hatch | accel | 110 | seconds: 11.9; distanceM: 210.2; topKmh: 106.8; moved: true; modes: driving; zeroTo40s: 3.28; zeroTo60s: 5.02; zeroTo100s: 10.48 |
| handling-hatch | brake | 57 | seconds: 3.5; distanceM: 18.3; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 15.3; stopSeconds: 1.8 |
| handling-hatch | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40; moved: true; modes: driving; yawRateDegS: 37.5; meanKmh: 39.9; radiusM: 16.9; maxRollDeg: 4.7 |
| handling-hatch | slalom | 113 | seconds: 7; distanceM: 87.3; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.4; headingSwingDeg: 44.4; endKmh: 44.9 |
| handling-hatch | handbrake | 25 | seconds: 1.5; distanceM: 17.3; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 132.8; meanKmh: 25; radiusM: 3; maxRollDeg: 3.6 |
| handling-hatch | liftoff-power | 20 | seconds: 1.2; distanceM: 21.9; topKmh: 69.7; moved: true; modes: driving; yawRateDegS: 21.3; meanKmh: 68.8; radiusM: 51.5; maxRollDeg: 4.7 |
| handling-hatch | liftoff | 25 | seconds: 1.5; distanceM: 25.4; topKmh: 69.7; moved: true; modes: driving; yawRateDegS: 40.5; meanKmh: 53.9; radiusM: 21.2; maxRollDeg: 4.8 |
| handling-sedan | accel | 110 | seconds: 12; distanceM: 229.9; topKmh: 122.6; moved: true; modes: driving; zeroTo40s: 3.23; zeroTo60s: 4.86; zeroTo100s: 8.74 |
| handling-sedan | brake | 57 | seconds: 3.5; distanceM: 18.3; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 14.5; stopSeconds: 1.68 |
| handling-sedan | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 33.9; meanKmh: 39.9; radiusM: 18.7; maxRollDeg: 3.8 |
| handling-sedan | slalom | 112 | seconds: 6.9; distanceM: 86.7; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 4.8; headingSwingDeg: 42.5; endKmh: 44.9 |
| handling-sedan | handbrake | 24 | seconds: 1.4; distanceM: 16.9; topKmh: 60; moved: true; modes: driving; yawRateDegS: 135.1; meanKmh: 22.6; radiusM: 2.7; maxRollDeg: 3.1 |
| handling-sedan | liftoff-power | 20 | seconds: 1.2; distanceM: 22.4; topKmh: 70.5; moved: true; modes: driving; yawRateDegS: 22.1; meanKmh: 69.8; radiusM: 50.3; maxRollDeg: 4.4 |
| handling-sedan | liftoff | 25 | seconds: 1.5; distanceM: 25.9; topKmh: 70.6; moved: true; modes: driving; yawRateDegS: 24.1; meanKmh: 57.9; radiusM: 38.1; maxRollDeg: 4.6 |
| handling-suv | accel | 110 | seconds: 11.9; distanceM: 226; topKmh: 111; moved: true; modes: driving; zeroTo40s: 2.84; zeroTo60s: 4.42; zeroTo100s: 9.63 |
| handling-suv | brake | 57 | seconds: 3.5; distanceM: 19.8; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 18; stopSeconds: 2.17 |
| handling-suv | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 28.2; meanKmh: 40; radiusM: 22.6; maxRollDeg: 4.9 |
| handling-suv | slalom | 113 | seconds: 7; distanceM: 87.6; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 7.3; headingSwingDeg: 39.8; endKmh: 45.1 |
| handling-suv | handbrake | 25 | seconds: 1.5; distanceM: 17.8; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 105.5; meanKmh: 11.6; radiusM: 1.8; maxRollDeg: 6.2 |
| handling-suv | liftoff-power | 20 | seconds: 1.2; distanceM: 22; topKmh: 69.9; moved: true; modes: driving; yawRateDegS: 17.7; meanKmh: 68.4; radiusM: 61.6; maxRollDeg: 6.7 |
| handling-suv | liftoff | 24 | seconds: 1.5; distanceM: 25.2; topKmh: 70.3; moved: true; modes: driving; yawRateDegS: 23.7; meanKmh: 57.6; radiusM: 38.8; maxRollDeg: 6.7 |
| handling-sports | accel | 110 | seconds: 11.9; distanceM: 399.5; topKmh: 196.4; moved: true; modes: driving; zeroTo40s: 1.68; zeroTo60s: 2.46; zeroTo100s: 4.22 |
| handling-sports | brake | 57 | seconds: 3.5; distanceM: 19; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 12; stopSeconds: 1.43 |
| handling-sports | turn40 | 46 | seconds: 4.9; distanceM: 54.9; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 44.2; meanKmh: 39.9; radiusM: 14.4; maxRollDeg: 2.1 |
| handling-sports | slalom | 113 | seconds: 7; distanceM: 90.3; topKmh: 45.7; moved: true; modes: driving; maxRollDeg: 2.8; headingSwingDeg: 69.4; endKmh: 44.8 |
| handling-sports | handbrake | 24 | seconds: 1.4; distanceM: 14.2; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 89.3; meanKmh: 15.4; radiusM: 2.7; maxRollDeg: 1.8 |
| handling-sports | liftoff-power | 20 | seconds: 1.2; distanceM: 23.7; topKmh: 76.5; moved: true; modes: driving; yawRateDegS: 45.9; meanKmh: 74.8; radiusM: 25.9; maxRollDeg: 2.1 |
| handling-sports | liftoff | 24 | seconds: 1.5; distanceM: 26.8; topKmh: 76.6; moved: true; modes: driving; yawRateDegS: 15.8; meanKmh: 51.5; radiusM: 51.7; maxRollDeg: 2.4 |
| handling-police | accel | 110 | seconds: 11.9; distanceM: 269.6; topKmh: 131.1; moved: true; modes: driving; zeroTo40s: 2.35; zeroTo60s: 3.5; zeroTo100s: 7.02 |
| handling-police | brake | 57 | seconds: 3.5; distanceM: 18.7; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 15.6; stopSeconds: 1.87 |
| handling-police | turn40 | 46 | seconds: 4.9; distanceM: 54.7; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 32.8; meanKmh: 40; radiusM: 19.5; maxRollDeg: 4.1 |
| handling-police | slalom | 112 | seconds: 6.9; distanceM: 87; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 5.6; headingSwingDeg: 42.8; endKmh: 44.9 |
| handling-police | handbrake | 25 | seconds: 1.5; distanceM: 17; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 105.9; meanKmh: 13.4; radiusM: 2; maxRollDeg: 3.8 |
| handling-police | liftoff-power | 20 | seconds: 1.2; distanceM: 22.7; topKmh: 74.8; moved: true; modes: driving; yawRateDegS: 17.5; meanKmh: 72.2; radiusM: 65.6; maxRollDeg: 5 |
| handling-police | liftoff | 24 | seconds: 1.5; distanceM: 27.3; topKmh: 75.5; moved: true; modes: driving; yawRateDegS: 26.5; meanKmh: 62.8; radiusM: 37.7; maxRollDeg: 5.5 |
| handling-van | accel | 184 | seconds: 20; distanceM: 384.1; topKmh: 103.1; moved: true; modes: driving; zeroTo40s: 3.98; zeroTo60s: 6.4; zeroTo100s: 17.99 |
| handling-van | brake | 57 | seconds: 3.5; distanceM: 21.3; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 20.7; stopSeconds: 2.49 |
| handling-van | turn40 | 46 | seconds: 4.9; distanceM: 54.6; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 26.8; meanKmh: 40; radiusM: 23.7; maxRollDeg: 5.4 |
| handling-van | slalom | 113 | seconds: 7; distanceM: 87.8; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.8; headingSwingDeg: 41.1; endKmh: 45 |
| handling-van | handbrake | 25 | seconds: 1.5; distanceM: 19.2; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 116.4; meanKmh: 15.3; radiusM: 2.1; maxRollDeg: 7.3 |
| handling-van | liftoff-power | 20 | seconds: 1.2; distanceM: 21.4; topKmh: 65.6; moved: true; modes: driving; yawRateDegS: 21.7; meanKmh: 65.2; radiusM: 47.8; maxRollDeg: 7.5 |
| handling-van | liftoff | 25 | seconds: 1.5; distanceM: 23.8; topKmh: 65.7; moved: true; modes: driving; yawRateDegS: 30.3; meanKmh: 52.4; radiusM: 27.5; maxRollDeg: 7.4 |
| handling-sedan2 | accel | 110 | seconds: 11.9; distanceM: 319.6; topKmh: 157.4; moved: true; modes: driving; zeroTo40s: 1.98; zeroTo60s: 3.06; zeroTo100s: 5.39 |
| handling-sedan2 | brake | 56 | seconds: 3.5; distanceM: 18.4; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 14.2; stopSeconds: 1.68 |
| handling-sedan2 | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 34; meanKmh: 39.9; radiusM: 18.7; maxRollDeg: 3.7 |
| handling-sedan2 | slalom | 113 | seconds: 7; distanceM: 88.2; topKmh: 45.5; moved: true; modes: driving; maxRollDeg: 5.1; headingSwingDeg: 50.4; endKmh: 44.8 |
| handling-sedan2 | handbrake | 25 | seconds: 1.5; distanceM: 16.4; topKmh: 60; moved: true; modes: driving; yawRateDegS: 99.4; meanKmh: 15.5; radiusM: 2.5; maxRollDeg: 3.5 |
| handling-sedan2 | liftoff-power | 20 | seconds: 1.2; distanceM: 24; topKmh: 78.8; moved: true; modes: driving; yawRateDegS: 34.4; meanKmh: 76.7; radiusM: 35.5; maxRollDeg: 3.4 |
| handling-sedan2 | liftoff | 25 | seconds: 1.5; distanceM: 29.4; topKmh: 79; moved: true; modes: driving; yawRateDegS: 18.2; meanKmh: 61; radiusM: 53.4; maxRollDeg: 4.2 |
| handling-sedan3 | accel | 110 | seconds: 11.9; distanceM: 190.6; topKmh: 100.7; moved: true; modes: driving; zeroTo40s: 3.79; zeroTo60s: 5.8; zeroTo100s: 11.75 |
| handling-sedan3 | brake | 56 | seconds: 3.4; distanceM: 18.6; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 16.5; stopSeconds: 1.94 |
| handling-sedan3 | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 33.7; meanKmh: 39.8; radiusM: 18.8; maxRollDeg: 5 |
| handling-sedan3 | slalom | 112 | seconds: 7; distanceM: 86.9; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 6.1; headingSwingDeg: 42.7; endKmh: 44.9 |
| handling-sedan3 | handbrake | 24 | seconds: 1.4; distanceM: 16.2; topKmh: 60; moved: true; modes: driving; yawRateDegS: 112.3; meanKmh: 17.4; radiusM: 2.5; maxRollDeg: 3.6 |
| handling-sedan3 | liftoff-power | 20 | seconds: 1.2; distanceM: 21.7; topKmh: 68.1; moved: true; modes: driving; yawRateDegS: 20.9; meanKmh: 67.7; radiusM: 51.5; maxRollDeg: 5.6 |
| handling-sedan3 | liftoff | 25 | seconds: 1.5; distanceM: 25.1; topKmh: 68; moved: true; modes: driving; yawRateDegS: 21.3; meanKmh: 55.2; radiusM: 41.2; maxRollDeg: 5.7 |
| handling-sports2 | accel | 110 | seconds: 11.9; distanceM: 330.1; topKmh: 173.1; moved: true; modes: driving; zeroTo40s: 2.13; zeroTo60s: 3.16; zeroTo100s: 5.38 |
| handling-sports2 | brake | 57 | seconds: 3.5; distanceM: 17.9; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 13; stopSeconds: 1.5 |
| handling-sports2 | turn40 | 46 | seconds: 4.9; distanceM: 54.9; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 35.9; meanKmh: 40; radiusM: 17.7; maxRollDeg: 2.3 |
| handling-sports2 | slalom | 113 | seconds: 7; distanceM: 88.9; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 3; headingSwingDeg: 59.2; endKmh: 44.9 |
| handling-sports2 | handbrake | 24 | seconds: 1.4; distanceM: 16.7; topKmh: 60; moved: true; modes: driving; yawRateDegS: 126.7; meanKmh: 23.2; radiusM: 2.9; maxRollDeg: 2.2 |
| handling-sports2 | liftoff-power | 20 | seconds: 1.2; distanceM: 24.1; topKmh: 81; moved: true; modes: driving; yawRateDegS: 24.9; meanKmh: 77.3; radiusM: 49.3; maxRollDeg: 2.5 |
| handling-sports2 | liftoff | 25 | seconds: 1.5; distanceM: 31.2; topKmh: 82; moved: true; modes: driving; yawRateDegS: 28.3; meanKmh: 70.5; radiusM: 39.7; maxRollDeg: 3 |
| handling-sports3 | accel | 110 | seconds: 11.9; distanceM: 342; topKmh: 164.3; moved: true; modes: driving; zeroTo40s: 1.82; zeroTo60s: 2.74; zeroTo100s: 4.86 |
| handling-sports3 | brake | 57 | seconds: 3.5; distanceM: 18.6; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 13.4; stopSeconds: 1.57 |
| handling-sports3 | turn40 | 46 | seconds: 4.9; distanceM: 57.8; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35; meanKmh: 39.9; radiusM: 18.2; maxRollDeg: 2.8 |
| handling-sports3 | slalom | 113 | seconds: 7; distanceM: 87.5; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 4.2; headingSwingDeg: 53.6; endKmh: 44.9 |
| handling-sports3 | handbrake | 25 | seconds: 1.5; distanceM: 16.9; topKmh: 60; moved: true; modes: driving; yawRateDegS: 126.1; meanKmh: 25.9; radiusM: 3.3; maxRollDeg: 2.7 |
| handling-sports3 | liftoff-power | 20 | seconds: 1.2; distanceM: 23.4; topKmh: 76.4; moved: true; modes: driving; yawRateDegS: 27.5; meanKmh: 74; radiusM: 42.8; maxRollDeg: 3.4 |
| handling-sports3 | liftoff | 25 | seconds: 1.5; distanceM: 28.1; topKmh: 77.1; moved: true; modes: driving; yawRateDegS: 42.6; meanKmh: 54.5; radiusM: 20.4; maxRollDeg: 3.4 |
| on-foot | run | 40 | seconds: 2.4; distanceM: 1.9; topKmh: 10.9; moved: true; modes: foot; meanSpeedMs: 0.79 |
| on-foot | sprint | 49 | seconds: 3; distanceM: 0; topKmh: 0; moved: false; modes: foot; meanSpeedMs: 0 |
| people-curves | walk | 34 | seconds: 2.5; distanceM: 3.2; topKmh: 5; moved: true; modes: foot; meanSpeedMs: 1.28 |
| people-curves | walk-stop | 13 | seconds: 0.9; distanceM: 0.1; topKmh: 5; moved: false; modes: foot; meanSpeedMs: 0.11 |
| people-curves | jog | 43 | seconds: 3; distanceM: 7.8; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.6 |
| people-curves | jog-stop | 17 | seconds: 1.2; distanceM: 0.6; topKmh: 11; moved: false; modes: foot; meanSpeedMs: 0.5 |
| people-curves | sprint | 49 | seconds: 3.5; distanceM: 19.5; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 5.57 |
| people-curves | sprint-stop | 22 | seconds: 1.5; distanceM: 2.4; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 1.6 |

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

*bat-hold* · 234 draw calls · 760252 triangles · clock 12.00 · clear

![bat-back](arms-melee/bat-back.png)

*bat-back* · 161 draw calls · 715051 triangles · clock 12.00 · clear

![bat-use](arms-melee/bat-use.png)

*bat-use* · 189 draw calls · 822379 triangles · clock 12.00 · clear

![lathi-hold](arms-melee/lathi-hold.png)

*lathi-hold* · 161 draw calls · 736571 triangles · clock 12.00 · clear

![lathi-back](arms-melee/lathi-back.png)

*lathi-back* · 161 draw calls · 736561 triangles · clock 12.00 · clear

![lathi-use](arms-melee/lathi-use.png)

*lathi-use* · 188 draw calls · 828631 triangles · clock 12.00 · clear

![knife-hold](arms-melee/knife-hold.png)

*knife-hold* · 161 draw calls · 748931 triangles · clock 12.00 · clear

![knife-back](arms-melee/knife-back.png)

*knife-back* · 161 draw calls · 748965 triangles · clock 12.00 · clear

![knife-use](arms-melee/knife-use.png)

*knife-use* · 188 draw calls · 834549 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: bat equipped, used by key, and it hurt
- ok: lathi equipped, used by key, and it hurt
- ok: knife equipped, used by key, and it hurt

### arms-guns-a

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![pistol-hold](arms-guns-a/pistol-hold.png)

*pistol-hold* · 233 draw calls · 756136 triangles · clock 12.00 · clear

![pistol-use](arms-guns-a/pistol-use.png)

*pistol-use* · 188 draw calls · 792287 triangles · clock 12.00 · clear

![katta-hold](arms-guns-a/katta-hold.png)

*katta-hold* · 160 draw calls · 706059 triangles · clock 12.00 · clear

![katta-use](arms-guns-a/katta-use.png)

*katta-use* · 188 draw calls · 791967 triangles · clock 12.00 · clear

![revolver-hold](arms-guns-a/revolver-hold.png)

*revolver-hold* · 160 draw calls · 709113 triangles · clock 12.00 · clear

![revolver-use](arms-guns-a/revolver-use.png)

*revolver-use* · 188 draw calls · 801489 triangles · clock 12.00 · clear

![shotgun-hold](arms-guns-a/shotgun-hold.png)

*shotgun-hold* · 161 draw calls · 716831 triangles · clock 12.00 · clear

![shotgun-use](arms-guns-a/shotgun-use.png)

*shotgun-use* · 188 draw calls · 774067 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: pistol equipped, used by key, and it hurt
- ok: katta equipped, used by key, and it hurt
- ok: revolver equipped, used by key, and it hurt
- ok: shotgun equipped, used by key, and it hurt

### arms-guns-b

Each weapon in the hand, used with the fire key on somebody in front.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![smg-hold](arms-guns-b/smg-hold.png)

*smg-hold* · 233 draw calls · 756196 triangles · clock 12.00 · clear

![smg-use](arms-guns-b/smg-use.png)

*smg-use* · 188 draw calls · 792347 triangles · clock 12.00 · clear

![rifle-hold](arms-guns-b/rifle-hold.png)

*rifle-hold* · 160 draw calls · 706435 triangles · clock 12.00 · clear

![rifle-use](arms-guns-b/rifle-use.png)

*rifle-use* · 188 draw calls · 792343 triangles · clock 12.00 · clear

![sniper-hold](arms-guns-b/sniper-hold.png)

*sniper-hold* · 160 draw calls · 709473 triangles · clock 12.00 · clear

![sniper-use](arms-guns-b/sniper-use.png)

*sniper-use* · 188 draw calls · 801849 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: smg equipped, used by key, and it hurt
- ok: rifle equipped, used by key, and it hurt
- ok: sniper equipped, used by key, and it hurt

### arms-petrol

Thrown with the key; burns for a while, hurts and scares.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![petrol-wind](arms-petrol/petrol-wind.png)

*petrol-wind* · 188 draw calls · 749467 triangles · clock 12.00 · clear

![petrol-throw](arms-petrol/petrol-throw.png)

*petrol-throw* · 161 draw calls · 663937 triangles · clock 12.00 · clear

![petrol-fire](arms-petrol/petrol-fire.png)

*petrol-fire* · 218 draw calls · 845371 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 86.56, wanted 2, on Dadabhai Naoroji Road.

- ok: a burning patch hurts one and scares another
- ok: it burns out

### arms-scope

Aiming the .303 looks down its scope.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![scope](arms-scope/scope.png)

*scope* · 170 draw calls · 623810 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: the lens narrows
- ok: and opens again

### arms-hidden

Every hidden thing can be stood on; one is taken with E and stays found after a save and load.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![hidden-bat](arms-hidden/hidden-bat.png)

*hidden-bat* · 180 draw calls · 547447 triangles · clock 12.00 · clear

Player at end: mode foot, (-222.05, -244.17), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: about a dozen places, all reachable ground
- ok: it is offered, not forced on you
- ok: taken with a key; still found and still owned after loading

### arms-drops

A man with a katta dies: gun and money lie there and both are collected on foot.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![death-mid](arms-drops/death-mid.png)

*death-mid* · 243 draw calls · 740231 triangles · clock 12.00 · clear

![drops](arms-drops/drops.png)

*drops* · 255 draw calls · 908016 triangles · clock 12.00 · clear

Player at end: mode foot, (115.31, -264.85), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: the gun and a fold of notes are on the ground, nothing arrived by itself
- ok: walked over the notes, took the gun with E

### arms-wounds

Head, leg and arm.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![leg-hit](arms-wounds/leg-hit.png)

*leg-hit* · 273 draw calls · 855624 triangles · clock 12.00 · clear

![limping](arms-wounds/limping.png)

*limping* · 222 draw calls · 853847 triangles · clock 12.00 · clear

![head-shot](arms-wounds/head-shot.png)

*head-shot* · 196 draw calls · 759054 triangles · clock 12.00 · clear

![thrown-back](arms-wounds/thrown-back.png)

*thrown-back* · 174 draw calls · 829906 triangles · clock 12.00 · clear

![dying](arms-wounds/dying.png)

*dying* · 266 draw calls · 1011420 triangles · clock 12.00 · clear

![still](arms-wounds/still.png)

*still* · 227 draw calls · 1052111 triangles · clock 12.00 · clear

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

*witness* · 279 draw calls · 851194 triangles · clock 12.00 · clear

Player at end: mode foot, (112.51, -260.97), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the call goes through and there is heat

### arms-food

Vada pav: paid for, eaten over two seconds, healed after; no cash no food.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![eating](arms-food/eating.png)

*eating* · 85 draw calls · 244513 triangles · clock 12.00 · clear

Player at end: mode foot, (-491.75, -230.1), 0 km/h, health 40, wanted 0, on Marine Drive.

- ok: standing there does nothing; the key pays and starts the meal
- ok: about two seconds, then +25 over the next few
- ok: broken off early gives less; without the money nothing

### arms-den

Men in a back lane mind their own business until touched; the collector carries the takings.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=1&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![den](arms-den/den.png)

*den* · 286 draw calls · 957393 triangles · clock 12.00 · clear

Player at end: mode foot, (360.47, -226.63), 0 km/h, health 89.2672147327768, wanted 1, on R. Kamani Marg.

- ok: armed, quiet, and one with the money
- ok: touch one and they all come

### arms-police

Officers never fire from a seat; the car stops, they get out, and then they do.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.4&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![police-out](arms-police/police-out.png)

*police-out* · 226 draw calls · 822365 triangles · clock 12.00 · clear

Player at end: mode driving, (-247.32, -84.68), 0 km/h, health 100, wanted 1, on Maharshi Karve Road.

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

*glint* · 205 draw calls · 773507 triangles · clock 13.05 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: metro on the map, one rumoured find, a prompt over the weapon

### beam-day

The objective's light column by day from 250 m.

URL: `/?manual=1&traffic=0&peds=0&time=13&pos=marine-drive&weather=clear&mute=1&nosave=1`

![beam](beam-day/beam.png)

*beam* · 247 draw calls · 419444 triangles · clock 13.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### sand-sedan

sedan: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sedan&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-sedan/on-sand.png)

*on-sand* · 117 draw calls · 315819 triangles · clock 16.57 · clear

Player at end: mode driving, (-630.01, -871.78), -20.2 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-scooter

scooter: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=scooter&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-scooter/on-sand.png)

*on-sand* · 89 draw calls · 248207 triangles · clock 16.57 · clear

Player at end: mode driving, (-630.14, -871.72), -5.4 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-bus

bus: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=bus&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-bus/on-sand.png)

*on-sand* · 90 draw calls · 292845 triangles · clock 16.60 · clear

Player at end: mode driving, (-629.92, -871.64), -10.1 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-super1

super1: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super1&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-super1/on-sand.png)

*on-sand* · 118 draw calls · 315205 triangles · clock 16.54 · clear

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

*driving* · 412 draw calls · 842814 triangles · clock 16.67 · clear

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

*driving* · 346 draw calls · 746221 triangles · clock 16.67 · clear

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

*driving* · 406 draw calls · 838650 triangles · clock 16.69 · clear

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

*driving* · 409 draw calls · 839018 triangles · clock 16.64 · clear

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

*driving* · 354 draw calls · 771474 triangles · clock 21.16 · clear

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

*driving* · 408 draw calls · 836626 triangles · clock 16.64 · clear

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

*street* · 286 draw calls · 834398 triangles · clock 22.00 · clear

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

*front* · 227 draw calls · 625445 triangles · clock 16.51 · clear

![rear](new-sports/rear.png)

*rear* · 396 draw calls · 828825 triangles · clock 16.51 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### new-supers

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![front](new-supers/front.png)

*front* · 227 draw calls · 624153 triangles · clock 16.51 · clear

![rear](new-supers/rear.png)

*rear* · 396 draw calls · 827595 triangles · clock 16.51 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### new-supers-night

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=21&weather=clear&manual=1&mute=1&nosave=1`

![front](new-supers-night/front.png)

*front* · 226 draw calls · 581149 triangles · clock 21.01 · clear

![rear](new-supers-night/rear.png)

*rear* · 390 draw calls · 802289 triangles · clock 21.01 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-day

The eleven round 1 types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 268 draw calls · 747558 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 365 draw calls · 830782 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-new

Round 2 bodies: two saloons, a grand tourer and a roadster, by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=10.5&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-new/front.png)

*front* · 226 draw calls · 607725 triangles · clock 10.50 · clear

![rear](garage-new/rear.png)

*rear* · 386 draw calls · 805757 triangles · clock 10.50 · clear

![side](garage-new/side.png)

*side* · 169 draw calls · 515677 triangles · clock 10.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: repair() and respray() restore the car
- ok: every type has a traffic weight

### closeups-cars

Each saloon, hatch, SUV and the police jeep from front, side and rear by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-cars/taxi-front.png)

*taxi-front* · 138 draw calls · 299112 triangles · clock 15.50 · clear

![taxi-side](closeups-cars/taxi-side.png)

*taxi-side* · 99 draw calls · 223951 triangles · clock 15.50 · clear

![taxi-rear](closeups-cars/taxi-rear.png)

*taxi-rear* · 300 draw calls · 597947 triangles · clock 15.50 · clear

![hatch-front](closeups-cars/hatch-front.png)

*hatch-front* · 146 draw calls · 279452 triangles · clock 15.50 · clear

![hatch-side](closeups-cars/hatch-side.png)

*hatch-side* · 96 draw calls · 213801 triangles · clock 15.50 · clear

![hatch-rear](closeups-cars/hatch-rear.png)

*hatch-rear* · 344 draw calls · 667687 triangles · clock 15.50 · clear

![sedan-front](closeups-cars/sedan-front.png)

*sedan-front* · 139 draw calls · 260752 triangles · clock 15.50 · clear

![sedan-side](closeups-cars/sedan-side.png)

*sedan-side* · 100 draw calls · 225233 triangles · clock 15.50 · clear

![sedan-rear](closeups-cars/sedan-rear.png)

*sedan-rear* · 300 draw calls · 617809 triangles · clock 15.50 · clear

![sedan2-front](closeups-cars/sedan2-front.png)

*sedan2-front* · 148 draw calls · 296803 triangles · clock 15.50 · clear

![sedan2-side](closeups-cars/sedan2-side.png)

*sedan2-side* · 97 draw calls · 213499 triangles · clock 15.50 · clear

![sedan2-rear](closeups-cars/sedan2-rear.png)

*sedan2-rear* · 344 draw calls · 670034 triangles · clock 15.50 · clear

![sedan3-front](closeups-cars/sedan3-front.png)

*sedan3-front* · 139 draw calls · 271291 triangles · clock 15.50 · clear

![sedan3-side](closeups-cars/sedan3-side.png)

*sedan3-side* · 99 draw calls · 223395 triangles · clock 15.50 · clear

![sedan3-rear](closeups-cars/sedan3-rear.png)

*sedan3-rear* · 300 draw calls · 624712 triangles · clock 15.50 · clear

![suv-front](closeups-cars/suv-front.png)

*suv-front* · 148 draw calls · 296207 triangles · clock 15.50 · clear

![suv-side](closeups-cars/suv-side.png)

*suv-side* · 97 draw calls · 214843 triangles · clock 15.50 · clear

![suv-rear](closeups-cars/suv-rear.png)

*suv-rear* · 344 draw calls · 679881 triangles · clock 15.50 · clear

![police-front](closeups-cars/police-front.png)

*police-front* · 138 draw calls · 278181 triangles · clock 15.50 · clear

![police-side](closeups-cars/police-side.png)

*police-side* · 100 draw calls · 226027 triangles · clock 15.50 · clear

![police-rear](closeups-cars/police-rear.png)

*police-rear* · 300 draw calls · 633421 triangles · clock 15.50 · clear

![van-front](closeups-cars/van-front.png)

*van-front* · 147 draw calls · 295009 triangles · clock 15.50 · clear

![van-side](closeups-cars/van-side.png)

*van-side* · 96 draw calls · 213555 triangles · clock 15.50 · clear

![van-rear](closeups-cars/van-rear.png)

*van-rear* · 343 draw calls · 678693 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-fast

Sports cars close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![sports-front](closeups-fast/sports-front.png)

*sports-front* · 138 draw calls · 298114 triangles · clock 15.50 · clear

![sports-side](closeups-fast/sports-side.png)

*sports-side* · 100 draw calls · 223069 triangles · clock 15.50 · clear

![sports-rear](closeups-fast/sports-rear.png)

*sports-rear* · 300 draw calls · 594409 triangles · clock 15.50 · clear

![sports2-front](closeups-fast/sports2-front.png)

*sports2-front* · 148 draw calls · 283792 triangles · clock 15.50 · clear

![sports2-side](closeups-fast/sports2-side.png)

*sports2-side* · 97 draw calls · 213275 triangles · clock 15.50 · clear

![sports2-rear](closeups-fast/sports2-rear.png)

*sports2-rear* · 344 draw calls · 664133 triangles · clock 15.50 · clear

![sports3-front](closeups-fast/sports3-front.png)

*sports3-front* · 136 draw calls · 253374 triangles · clock 15.50 · clear

![sports3-side](closeups-fast/sports3-side.png)

*sports3-side* · 99 draw calls · 222083 triangles · clock 15.50 · clear

![sports3-rear](closeups-fast/sports3-rear.png)

*sports3-rear* · 300 draw calls · 617421 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-odd

Auto, bus, scooter and motorbike close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![auto-front](closeups-odd/auto-front.png)

*auto-front* · 138 draw calls · 293042 triangles · clock 15.50 · clear

![auto-side](closeups-odd/auto-side.png)

*auto-side* · 99 draw calls · 216186 triangles · clock 15.50 · clear

![auto-rear](closeups-odd/auto-rear.png)

*auto-rear* · 300 draw calls · 595207 triangles · clock 15.50 · clear

![bus-front](closeups-odd/bus-front.png)

*bus-front* · 150 draw calls · 303666 triangles · clock 15.50 · clear

![bus-side](closeups-odd/bus-side.png)

*bus-side* · 109 draw calls · 241675 triangles · clock 15.50 · clear

![bus-rear](closeups-odd/bus-rear.png)

*bus-rear* · 348 draw calls · 668839 triangles · clock 15.50 · clear

![scooter-front](closeups-odd/scooter-front.png)

*scooter-front* · 136 draw calls · 254806 triangles · clock 15.50 · clear

![scooter-side](closeups-odd/scooter-side.png)

*scooter-side* · 98 draw calls · 214873 triangles · clock 15.50 · clear

![scooter-rear](closeups-odd/scooter-rear.png)

*scooter-rear* · 297 draw calls · 591230 triangles · clock 15.50 · clear

![bike-front](closeups-odd/bike-front.png)

*bike-front* · 145 draw calls · 280426 triangles · clock 15.50 · clear

![bike-side](closeups-odd/bike-side.png)

*bike-side* · 95 draw calls · 202601 triangles · clock 15.50 · clear

![bike-rear](closeups-odd/bike-rear.png)

*bike-rear* · 341 draw calls · 660005 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-night

Four types under street lamps with their lights on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-night/taxi-front.png)

*taxi-front* · 142 draw calls · 300976 triangles · clock 21.50 · clear

![taxi-side](closeups-night/taxi-side.png)

*taxi-side* · 107 draw calls · 226977 triangles · clock 21.50 · clear

![taxi-rear](closeups-night/taxi-rear.png)

*taxi-rear* · 305 draw calls · 604735 triangles · clock 21.50 · clear

![police-front](closeups-night/police-front.png)

*police-front* · 145 draw calls · 283670 triangles · clock 21.50 · clear

![police-side](closeups-night/police-side.png)

*police-side* · 102 draw calls · 218149 triangles · clock 21.50 · clear

![police-rear](closeups-night/police-rear.png)

*police-rear* · 356 draw calls · 680286 triangles · clock 21.50 · clear

![auto-front](closeups-night/auto-front.png)

*auto-front* · 140 draw calls · 248078 triangles · clock 21.50 · clear

![auto-side](closeups-night/auto-side.png)

*auto-side* · 107 draw calls · 219134 triangles · clock 21.50 · clear

![auto-rear](closeups-night/auto-rear.png)

*auto-rear* · 305 draw calls · 623277 triangles · clock 21.50 · clear

![sedan-front](closeups-night/sedan-front.png)

*sedan-front* · 145 draw calls · 293697 triangles · clock 21.50 · clear

![sedan-side](closeups-night/sedan-side.png)

*sedan-side* · 102 draw calls · 216427 triangles · clock 21.50 · clear

![sedan-rear](closeups-night/sedan-rear.png)

*sedan-rear* · 355 draw calls · 686211 triangles · clock 21.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### handling-auto

Handling test for the auto: 0-60, 60-0, turning circle, slalom, full lock at top speed (lifts a wheel, stays up), then a full-lock flick at 60 km/h that does put it over, and righting it.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 26 draw calls · 95463 triangles · clock 16.00 · clear

![lifted](handling-auto/lifted.png)

*lifted* · 27 draw calls · 95751 triangles · clock 16.00 · clear

![over](handling-auto/over.png)

*over* · 27 draw calls · 95645 triangles · clock 16.00 · clear

Player at end: mode driving, (5008.26, -9056.17), 11.6 km/h, health 100, wanted 0, on road.

- ok: slalom at 40 km/h: lifts a wheel, peak roll under 30 degrees
- ok: full lock at top speed lifts a wheel but does not roll it
- ok: thrown from lock to lock at top speed it goes over
- ok: the player rocks it back onto its wheels
- ok: drive systems healthy

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 27 draw calls · 103792 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.28, -9074.38), 50.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 27 draw calls · 108366 triangles · clock 16.00 · clear

Player at end: mode driving, (5010.23, -9079.41), 47.2 km/h, health 100, wanted 0, on road.

- ok: the bus gets to 70 km/h
- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 26 draw calls · 93232 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.56, -9074.63), 48.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 28 draw calls · 94790 triangles · clock 16.00 · clear

Player at end: mode driving, (5040.43, -9090.85), 69.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 25 draw calls · 100422 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.38, -9076.84), 55.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 26 draw calls · 103270 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.03, -9077.94), 56.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 27 draw calls · 105606 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.2, -9089.03), 64.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 28 draw calls · 102872 triangles · clock 16.00 · clear

Player at end: mode driving, (5058.97, -9062.15), 66.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 26 draw calls · 103738 triangles · clock 16.00 · clear

Player at end: mode driving, (5030.66, -9090.44), 68.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 27 draw calls · 104324 triangles · clock 16.00 · clear

Player at end: mode driving, (5023.84, -9079), 52.9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan2

Standard handling test for the sedan2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan2/slalom.png)

*slalom* · 26 draw calls · 102406 triangles · clock 16.00 · clear

Player at end: mode driving, (5043.19, -9087.23), 72.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan3

Standard handling test for the sedan3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan3/slalom.png)

*slalom* · 27 draw calls · 103490 triangles · clock 16.00 · clear

Player at end: mode driving, (5021.26, -9077.59), 53.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports2

Standard handling test for the sports2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports2/slalom.png)

*slalom* · 28 draw calls · 103982 triangles · clock 16.00 · clear

Player at end: mode driving, (5043.84, -9082.45), 70.4 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports3

Standard handling test for the sports3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports3/slalom.png)

*slalom* · 27 draw calls · 102078 triangles · clock 16.00 · clear

Player at end: mode driving, (5053.53, -9070.43), 67.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 259 draw calls · 445566 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 270 draw calls · 572798 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 237 draw calls · 507836 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 277 draw calls · 575172 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 240 draw calls · 533204 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 267 draw calls · 592621 triangles · clock 17.00 · clear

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

*reach* · 269 draw calls · 578506 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 225 draw calls · 493226 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 249 draw calls · 543740 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 247 draw calls · 538350 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 309 draw calls · 697079 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 276 draw calls · 608251 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.51, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 23 draw calls · 113350 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 23 draw calls · 121852 triangles · clock 17.00 · clear

Player at end: mode foot, (4880, 5.02), 0 km/h, health 100, wanted 0, on plaza.

- ok: still on foot
- ok: the mouse turns the camera

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 28 draw calls · 102264 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 28 draw calls · 102548 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 27 draw calls · 100718 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 22 draw calls · 105176 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 22 draw calls · 105176 triangles · clock 17.00 · clear

Player at end: mode foot, (4881.39, 9.88), 0 km/h, health 86.35428425367101, wanted 0, on plaza.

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

*lamp-falling* · 139 draw calls · 323927 triangles · clock 17.00 · clear

![lamp-down](street-smash/lamp-down.png)

*lamp-down* · 123 draw calls · 266771 triangles · clock 17.00 · clear

![stall-falling](street-smash/stall-falling.png)

*stall-falling* · 330 draw calls · 786439 triangles · clock 17.00 · clear

![stall-down](street-smash/stall-down.png)

*stall-down* · 297 draw calls · 725968 triangles · clock 17.00 · clear

![cart-falling](street-smash/cart-falling.png)

*cart-falling* · 282 draw calls · 786804 triangles · clock 17.00 · clear

![bench-falling](street-smash/bench-falling.png)

*bench-falling* · 117 draw calls · 297401 triangles · clock 17.00 · clear

![bin-falling](street-smash/bin-falling.png)

*bin-falling* · 205 draw calls · 517397 triangles · clock 17.00 · clear

Player at end: mode driving, (-416.83, -110.21), 47.6 km/h, health 98.01315529204354, wanted 0, on Veer Nariman Road.

- ok: each prop is struck, gone from the collision world and seen lying

### hits-to-destroy

Head-on crashes into a wall at 60, 120 km/h and top speed: damage per crash, stages, and how many it takes.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![after-2](hits-to-destroy/after-2.png)

*after-2* · 27 draw calls · 100986 triangles · clock 17.00 · clear

![after-4](hits-to-destroy/after-4.png)

*after-4* · 29 draw calls · 102642 triangles · clock 17.00 · clear

![after-5](hits-to-destroy/after-5.png)

*after-5* · 28 draw calls · 102634 triangles · clock 17.00 · clear

![engine-fire](hits-to-destroy/engine-fire.png)

*engine-fire* · 30 draw calls · 102866 triangles · clock 17.00 · clear

Player at end: mode foot, (4880, 6.9), 0 km/h, health 100, wanted 0, on plaza.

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

*chase-taxi* · 272 draw calls · 472884 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 318 draw calls · 617063 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 286 draw calls · 611596 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 286 draw calls · 588392 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 283 draw calls · 595918 triangles · clock 22.00 · rain

Player at end: mode driving, (-470.44, -138.27), 46.1 km/h, health 100, wanted 0, on Marine Drive.

### headlights-night

Dipped beams on the road at night: player car, traffic ahead braking and indicating.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![chase](headlights-night/chase.png)

*chase* · 277 draw calls · 474458 triangles · clock 21.50 · clear

![pools](headlights-night/pools.png)

*pools* · 264 draw calls · 551408 triangles · clock 21.50 · clear

![dusk](headlights-night/dusk.png)

*dusk* · 241 draw calls · 552783 triangles · clock 18.60 · clear

![noon](headlights-night/noon.png)

*noon* · 239 draw calls · 547811 triangles · clock 12.50 · clear

Player at end: mode driving, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

### boat-gateway

Boats at the moorings; a launch run out from the Gateway, then the yacht.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=174,522,90&time=9.5&weather=clear&manual=1&mute=1&nosave=1`

![moored](boat-gateway/moored.png)

*moored* · 420 draw calls · 930774 triangles · clock 9.50 · clear

![moored-yacht](boat-gateway/moored-yacht.png)

*moored-yacht* · 373 draw calls · 986887 triangles · clock 9.50 · clear

![launch-hump](boat-gateway/launch-hump.png)

*launch-hump* · 137 draw calls · 549225 triangles · clock 9.50 · clear

![launch-plane](boat-gateway/launch-plane.png)

*launch-plane* · 66 draw calls · 284915 triangles · clock 9.50 · clear

![launch-turn](boat-gateway/launch-turn.png)

*launch-turn* · 75 draw calls · 294030 triangles · clock 9.50 · clear

![wake](boat-gateway/wake.png)

*wake* · 67 draw calls · 280010 triangles · clock 9.50 · clear

![launch-coast](boat-gateway/launch-coast.png)

*launch-coast* · 48 draw calls · 211458 triangles · clock 9.50 · clear

![yacht](boat-gateway/yacht.png)

*yacht* · 41 draw calls · 139619 triangles · clock 9.50 · clear

![yacht-bow](boat-gateway/yacht-bow.png)

*yacht-bow* · 337 draw calls · 833162 triangles · clock 9.50 · clear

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

*fleet* · 22 draw calls · 106164 triangles · clock 20.00 · clear

Player at end: mode foot, (4880, 6.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls
- ok: under 200k vehicle triangles in the main pass (near, wheels and far)

- console warn: `VEHTRIS {"ok":true,"stub":false,"error":null,"ms":0.569,"live":35,"awake":28,"drawCalls":1,"drawn":0,"near":0,"mid":0,"cap":71,"tris":0,"spawned":35,"collisions":11,"crashes":4,"playerHits":0,"knocked":0,"explosions":0,"`

### fleet-28

28 vehicles in view, four abreast over 100 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet28](fleet-28/fleet28.png)

*fleet28* · 19 draw calls · 11221 triangles · clock 15.50 · clear

Player at end: mode foot, (4880, 6.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: 28 vehicles in view add under 250k triangles and 90 draw calls, shadows included

- console warn: `V28 {"tris":48,"calls":1,"live":35}`

### fleet-64

64 vehicles in view, four abreast over 150 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet64](fleet-64/fleet64.png)

*fleet64* · 19 draw calls · 11245 triangles · clock 15.50 · clear

Player at end: mode foot, (4880, 6.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: G.vehicleCap is 64 on top of the moored boats
- ok: 64 vehicles in view add under 210k triangles and 90 draw calls, shadows included (28 cost 208k in round 3)

- console warn: `V64 {"tris":72,"calls":1,"live":71,"ms":3.622,"programs":39}`
- console warn: `VEL {"updateMs":0.252,"frameMs":0.296}`

### coach-inside

A local's coach from the inside (doorway, window seat, end wall) by day and at night, and its closed side from the platform.

URL: `/?seed=1947&traffic=0.3&peds=0.4&hud=0&freeze=1&manual=1&pos=churchgate&time=12&weather=clear&mute=1&nosave=1`

![doorway](coach-inside/doorway.png)

*doorway* · 313 draw calls · 1123145 triangles · clock 12.00 · clear

![seat](coach-inside/seat.png)

*seat* · 266 draw calls · 1234191 triangles · clock 12.00 · clear

![length](coach-inside/length.png)

*length* · 299 draw calls · 1169049 triangles · clock 12.00 · clear

![window](coach-inside/window.png)

*window* · 362 draw calls · 1288341 triangles · clock 12.00 · clear

![length-night](coach-inside/length-night.png)

*length-night* · 371 draw calls · 1158692 triangles · clock 21.50 · clear

![side](coach-inside/side.png)

*side* · 200 draw calls · 1052279 triangles · clock 12.00 · clear

Player at end: mode train, (-305.98, -228.6), 0 km/h, health 100, wanted 0, on rail.

- ok: aboard
- ok: inside the budgets

### damage-look

Knocked cars close up: scraped paint, primer and steel at the chips, glass cracked from the point of impact; by day and under street light.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=15&weather=clear&manual=1&mute=1&nosave=1`

![row](damage-look/row.png)

*row* · 345 draw calls · 808678 triangles · clock 15.00 · clear

![taxi-rear](damage-look/taxi-rear.png)

*taxi-rear* · 400 draw calls · 844225 triangles · clock 15.00 · clear

![sedan-front](damage-look/sedan-front.png)

*sedan-front* · 354 draw calls · 829879 triangles · clock 15.00 · clear

![night](damage-look/night.png)

*night* · 352 draw calls · 817343 triangles · clock 20.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### lamp-out

A lamp post knocked down at night goes dark; nothing near the car can lose its collision and stay standing.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![before](lamp-out/before.png)

*before* · 218 draw calls · 454674 triangles · clock 21.50 · clear

![after](lamp-out/after.png)

*after* · 242 draw calls · 458592 triangles · clock 21.50 · clear

Player at end: mode driving, (90, 640), 0 km/h, health 100, wanted 0, on Mandlik Road.

- ok: the post fell and its glow went out

### fresh-start

A new game says where to go, how far, and shows the first keys.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&mute=1&nosave=1`

![start](fresh-start/start.png)

*start* · 279 draw calls · 494010 triangles · clock 20.00 · haze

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

*card* · 184 draw calls · 564733 triangles · clock 20.00 · haze

![first-drive](follow-the-line/first-drive.png)

*first-drive* · 297 draw calls · 862072 triangles · clock 20.00 · haze

Player at end: mode foot, (-298.03, -80.62), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: the route ends at Firoza and E starts the mission
- ok: the title card says who wants what, and the first step
- ok: driving keys, a labelled clock and a meter with a unit
- ok: out of the taxi, the line and the marker lead back to it

### lines-m1_delivery

Every step of m1_delivery has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m1_delivery/passed.png)

*passed* · 274 draw calls · 648555 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m2_chase

Every step of m2_chase has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m2_chase/passed.png)

*passed* · 297 draw calls · 728086 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m3_tail

Every step of m3_tail has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m3_tail/passed.png)

*passed* · 373 draw calls · 958477 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m4_heist

Every step of m4_heist has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m4_heist/passed.png)

*passed* · 413 draw calls · 974914 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m5_finale

Every step of m5_finale has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m5_finale/passed.png)

*passed* · 300 draw calls · 730002 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m6_maproom

Every step of m6_maproom has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m6_maproom/passed.png)

*passed* · 276 draw calls · 666958 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-m7_ice

Every step of m7_ice has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m7_ice/passed.png)

*passed* · 273 draw calls · 668214 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.96, -84.65), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, and one is up afterwards
- ok: the ticket points at what is next

### lines-j_dabba

Side job j_dabba: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_dabba/started.png)

*started* · 118 draw calls · 326848 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-j_sights

Side job j_sights: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_sights/started.png)

*started* · 118 draw calls · 326848 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-j_launch

Side job j_launch: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_launch/started.png)

*started* · 119 draw calls · 326854 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-s_yacht

Side job s_yacht: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-s_yacht/started.png)

*started* · 119 draw calls · 326854 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### tail-target

A moving target: its own blip, an arrow when it is behind, meters with units.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=cst&mute=1&nosave=1`

![tail](tail-target/tail.png)

*tail* · 337 draw calls · 889102 triangles · clock 20.00 · haze

![arrow](tail-target/arrow.png)

*arrow* · 329 draw calls · 664436 triangles · clock 20.00 · haze

Player at end: mode driving, (174.66, -558.12), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: moving marker, a route and a distance in metres
- ok: an arrow points to a target out of sight

### fail-retry

A failure says why, what to change, and E starts again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![failed](fail-retry/failed.png)

*failed* · 294 draw calls · 866446 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: reason, advice and the retry key
- ok: the line offers the retry
- ok: E restarts the mission

### armed-hints

The first gun brings its keys.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![armed](armed-hints/armed.png)

*armed* · 195 draw calls · 569240 triangles · clock 20.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: aim, fire, reload and cover

### missions-page

The pause menu lists every job and sets a route.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![missions](missions-page/missions.png)

*missions* · 194 draw calls · 568452 triangles · clock 20.00 · haze

![routed](missions-page/routed.png)

*routed* · 254 draw calls · 778138 triangles · clock 20.00 · haze

![map](missions-page/map.png)

*map* · 254 draw calls · 778138 triangles · clock 20.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: done, open and locked, with the way to unlock
- ok: the line and the route now lead to it
- ok: the legend fits and names every blip

### beacon-day

The light column from about 260 m.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![beacon](beacon-day/beacon.png)

*beacon* · 341 draw calls · 738241 triangles · clock 13.00 · haze

Player at end: mode foot, (-247.65, 189.12), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: the pointer is up

### beacon-night

The light column from about 260 m.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=1&mute=1&nosave=1`

![beacon](beacon-night/beacon.png)

*beacon* · 357 draw calls · 755510 triangles · clock 1.00 · haze

Player at end: mode foot, (-247.65, 189.12), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: the pointer is up

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 270 draw calls · 951575 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 279 draw calls · 1014940 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 312 draw calls · 1058622 triangles · clock 18.58 · clear

Player at end: mode foot, (-494, -282.5), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 327 draw calls · 1022106 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 313 draw calls · 973774 triangles · clock 21.18 · clear

Player at end: mode driving, (-488.36, -348.75), 4.3 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 301 draw calls · 1291948 triangles · clock 20.60 · rain

Player at end: mode driving, (2.64, -10.88), 11.1 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 302 draw calls · 936846 triangles · clock 22.05 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 304 draw calls · 927561 triangles · clock 22.07 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 243 draw calls · 944488 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-malabar-day

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-day/malabar.png)

*malabar* · 175 draw calls · 647328 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-night

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-night/malabar.png)

*malabar* · 193 draw calls · 724044 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-day

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-day/malabar-chowpatty.png)

*malabar-chowpatty* · 149 draw calls · 557981 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-night

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-night/malabar-chowpatty.png)

*malabar-chowpatty* · 159 draw calls · 583856 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-day

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-day/nariman.png)

*nariman* · 226 draw calls · 621507 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-night

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-night/nariman.png)

*nariman* · 232 draw calls · 680992 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-churchgate-day

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-day/churchgate.png)

*churchgate* · 378 draw calls · 1093946 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-churchgate-night

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-night/churchgate.png)

*churchgate* · 340 draw calls · 996780 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-kalaghoda-day

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=12&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-day/kalaghoda.png)

*kalaghoda* · 259 draw calls · 960416 triangles · clock 12.00 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-kalaghoda-night

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=20.5&weather=clear&cam=42,2.6,243,43,15,56&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-night/kalaghoda.png)

*kalaghoda* · 290 draw calls · 1088441 triangles · clock 20.50 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-flora-day

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-day/flora.png)

*flora* · 356 draw calls · 1066187 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-flora-night

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-night/flora.png)

*flora* · 322 draw calls · 1018541 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-day

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-day/wankhede.png)

*wankhede* · 249 draw calls · 760862 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-night

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-night/wankhede.png)

*wankhede* · 270 draw calls · 825014 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-day

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-day/university.png)

*university* · 247 draw calls · 924689 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-night

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-night/university.png)

*university* · 260 draw calls · 964977 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-day

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-day/horniman.png)

*horniman* · 188 draw calls · 839635 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-dusk

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-dusk/horniman.png)

*horniman* · 158 draw calls · 692698 triangles · clock 19.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-day

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-day/gateway.png)

*gateway* · 226 draw calls · 834023 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-gateway-night

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-night/gateway.png)

*gateway* · 232 draw calls · 862210 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-crawford-day

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=12&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-day/crawford.png)

*crawford* · 239 draw calls · 671234 triangles · clock 12.00 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-crawford-night

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=20.5&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-night/crawford.png)

*crawford* · 248 draw calls · 717936 triangles · clock 20.50 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-ballard-day

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-day/ballard.png)

*ballard* · 185 draw calls · 804366 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-ballard-night

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-night/ballard.png)

*ballard* · 185 draw calls · 806679 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-eros-day

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-day/eros.png)

*eros* · 198 draw calls · 885071 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-night

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-night/eros.png)

*eros* · 197 draw calls · 898649 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-day

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-day/cst.png)

*cst* · 257 draw calls · 1030290 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-cst-night

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20.5&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-night/cst.png)

*cst* · 272 draw calls · 1075037 triangles · clock 20.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-highcourt-day

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-day/highcourt.png)

*highcourt* · 214 draw calls · 810404 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-highcourt-night

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-night/highcourt.png)

*highcourt* · 259 draw calls · 879415 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-soona-day

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=12&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-day/soona.png)

*soona* · 363 draw calls · 1107064 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-soona-night

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-night/soona.png)

*soona* · 367 draw calls · 1139687 triangles · clock 20.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-wellington-day

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-day/wellington.png)

*wellington* · 343 draw calls · 1113286 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-wellington-night

Wellington Fountain in the middle of Regal circle.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-night/wellington.png)

*wellington* · 317 draw calls · 1019182 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-day

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-day/regal.png)

*regal* · 244 draw calls · 1040635 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-night

Regal cinema: stepped front, hoarding, the name against the sky.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=43.2,7,445.8,138,1.4,66&mute=1&nosave=1`

![regal](lm-regal-night/regal.png)

*regal* · 211 draw calls · 897845 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-nariman-near-day

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-day/nariman-near.png)

*nariman-near* · 191 draw calls · 703635 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-near-night

The white airline tower and its neighbours from the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,7,190,196,14,60&mute=1&nosave=1`

![nariman-near](lm-nariman-near-night/nariman-near.png)

*nariman-near* · 237 draw calls · 851057 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-gatehouse-day

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-day/gatehouse.png)

*gatehouse* · 165 draw calls · 609020 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-gatehouse-night

Ballard Bunder gatehouse at the pier end of the estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=400,4,-150,80,9,66&mute=1&nosave=1`

![gatehouse](lm-gatehouse-night/gatehouse.png)

*gatehouse* · 138 draw calls · 511447 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-taj-day

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=9&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-day/taj.png)

*taj* · 217 draw calls · 767372 triangles · clock 9.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-taj-night

Taj Mahal Palace from the harbour.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=220.2,12,608.5,280,1.6,58&mute=1&nosave=1`

![taj](lm-taj-night/taj.png)

*taj* · 263 draw calls · 902272 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-bmc-day

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-day/bmc.png)

*bmc* · 296 draw calls · 983203 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-bmc-night

BMC headquarters from the CST junction.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=200.9,8,-455.5,308,3.3,62&mute=1&nosave=1`

![bmc](lm-bmc-night/bmc.png)

*bmc* · 358 draw calls · 1167570 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-plaza-day

The Gateway from the plaza side.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=148.2,4.6,559.7,68,7,62&mute=1&nosave=1`

![gateway-plaza](lm-gateway-plaza-day/gateway-plaza.png)

*gateway-plaza* · 172 draw calls · 844727 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-dnroad-day

Two arcaded Gothic blocks facing each other across D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=54,3.2,-124,28,8,70&mute=1&nosave=1`

![dnroad](lm-dnroad-day/dnroad.png)

*dnroad* · 302 draw calls · 1033694 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-dnroad-night

Two arcaded Gothic blocks facing each other across D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=20.5&weather=clear&cam=54,3.2,-124,28,8,70&mute=1&nosave=1`

![dnroad](lm-dnroad-night/dnroad.png)

*dnroad* · 308 draw calls · 1051352 triangles · clock 20.50 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-causeway-day

The arcaded corner block on Colaba Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=44,3.4,546,204,10,70&mute=1&nosave=1`

![causeway](lm-causeway-day/causeway.png)

*causeway* · 246 draw calls · 1054380 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-causeway-night

The arcaded corner block on Colaba Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=44,3.4,546,204,10,70&mute=1&nosave=1`

![causeway](lm-causeway-night/causeway.png)

*causeway* · 251 draw calls · 1055994 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-chowpatty-day

The beach: statue, giant wheel and the hill behind.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,5,-868,262,4,62&mute=1&nosave=1`

![chowpatty](lm-chowpatty-day/chowpatty.png)

*chowpatty* · 128 draw calls · 525772 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-chowpatty-night

The beach: statue, giant wheel and the hill behind.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-640,5,-868,262,4,62&mute=1&nosave=1`

![chowpatty](lm-chowpatty-night/chowpatty.png)

*chowpatty* · 134 draw calls · 542438 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-townhall-lettering-day

The name on the front of townhall, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=231,5,12,90,5.1,58&mute=1&nosave=1`

![lettering](lm-townhall-lettering-day/lettering.png)

*lettering* · 133 draw calls · 623555 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-townhall-lettering-night

The name on the front of townhall, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=231,5,12,90,5.1,58&mute=1&nosave=1`

![lettering](lm-townhall-lettering-night/lettering.png)

*lettering* · 173 draw calls · 797096 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-lettering-day

The name on the front of cst, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=220.1,4,-414.2,35,7.4,60&mute=1&nosave=1`

![lettering](lm-cst-lettering-day/lettering.png)

*lettering* · 229 draw calls · 867316 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-lettering-night

The name on the front of cst, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=220.1,4,-414.2,35,7.4,60&mute=1&nosave=1`

![lettering](lm-cst-lettering-night/lettering.png)

*lettering* · 222 draw calls · 814835 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-churchgate-lettering-day

The name on the front of churchgate, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-302,4,-71,0,2.3,55&mute=1&nosave=1`

![lettering](lm-churchgate-lettering-day/lettering.png)

*lettering* · 372 draw calls · 1154971 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-bmc-lettering-day

The name on the front of bmc, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=179.7,3,-483,300,9.6,55&mute=1&nosave=1`

![lettering](lm-bmc-lettering-day/lettering.png)

*lettering* · 271 draw calls · 953272 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-crawford-lettering-day

The name on the front of crawford, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=121,3,-704.8,350,4.6,50&mute=1&nosave=1`

![lettering](lm-crawford-lettering-day/lettering.png)

*lettering* · 252 draw calls · 828345 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-highcourt-lettering-day

The name on the front of highcourt, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-140,3,62,90,10,55&mute=1&nosave=1`

![lettering](lm-highcourt-lettering-day/lettering.png)

*lettering* · 247 draw calls · 1080947 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-lettering-day

The name on the front of university, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-135.1,6,179.2,100,4.4,60&mute=1&nosave=1`

![lettering](lm-university-lettering-day/lettering.png)

*lettering* · 210 draw calls · 997179 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-lettering-day

The name on the front of gateway, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=245,3,538,270,11.4,50&mute=1&nosave=1`

![lettering](lm-gateway-lettering-day/lettering.png)

*lettering* · 211 draw calls · 760133 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-lettering-night

The name on the front of gateway, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=245,3,538,270,11.4,50&mute=1&nosave=1`

![lettering](lm-gateway-lettering-night/lettering.png)

*lettering* · 250 draw calls · 847914 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-museum-lettering-day

The name on the front of museum, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=36.2,3,311,78,6.5,55&mute=1&nosave=1`

![lettering](lm-museum-lettering-day/lettering.png)

*lettering* · 239 draw calls · 1108931 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-jehangir-lettering-day

The name on the front of jehangir, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=80,3,209,180,1.6,60&mute=1&nosave=1`

![lettering](lm-jehangir-lettering-day/lettering.png)

*lettering* · 237 draw calls · 958912 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-lettering-day

The name on the front of eros, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-222.5,4,-29.9,254,5.2,60&mute=1&nosave=1`

![lettering](lm-eros-lettering-day/lettering.png)

*lettering* · 201 draw calls · 986034 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-lettering-night

The name on the front of eros, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-222.5,4,-29.9,254,5.2,60&mute=1&nosave=1`

![lettering](lm-eros-lettering-night/lettering.png)

*lettering* · 216 draw calls · 1023402 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gpo-lettering-day

The name on the front of gpo, read from the street.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=318,3,-376,0,6.6,55&mute=1&nosave=1`

![lettering](lm-gpo-lettering-day/lettering.png)

*lettering* · 275 draw calls · 1007959 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### soak-marine-drive

Sixty simulated seconds of streets at marine-drive: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=marine-drive&time=18.2&mute=1&nosave=1`

![marine-drive](soak-marine-drive/marine-drive.png)

*marine-drive* · 372 draw calls · 1123700 triangles · clock 19.20 · haze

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

*cst* · 345 draw calls · 1328321 triangles · clock 20.00 · haze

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

*causeway* · 244 draw calls · 1029248 triangles · clock 19.60 · haze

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

*marine-vn* · 361 draw calls · 1092924 triangles · clock 20.00 · haze

Player at end: mode driving, (-479.89, -51.29), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: nobody within 150 m of the player sits still over 15 s other than at a red light
- ok: and the drive is busy and flowing

### soak-regal

Sixty simulated seconds of streets at regal: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=regal&time=12&mute=1&nosave=1`

![regal](soak-regal/regal.png)

*regal* · 455 draw calls · 1460038 triangles · clock 13.00 · haze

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

*noon-ballard* · 196 draw calls · 743713 triangles · clock 13.50 · haze

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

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
- ok: nobody lines up along the foot of a wall

- **GATE FAILED**: assert failed: nothing sticks beyond 8 s and no jam has to be cleared by force

### noon-cst

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=cst&time=12&weather=clear&freeze=1&hud=0&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![noon](noon-cst/noon.png)

*noon* · 214 draw calls · 873640 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-flora

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=flora&time=12&weather=clear&freeze=1&hud=0&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![noon](noon-flora/noon.png)

*noon* · 356 draw calls · 1071013 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-churchgate

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=churchgate&time=12&weather=clear&freeze=1&hud=0&cam=-252,5,-62,185,-4,66&mute=1&nosave=1`

![noon](noon-churchgate/noon.png)

*noon* · 260 draw calls · 1035363 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-chowpatty

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=chowpatty&time=12&weather=clear&freeze=1&hud=0&cam=-690,7,-871,110,-6,66&mute=1&nosave=1`

![noon](noon-chowpatty/noon.png)

*noon* · 381 draw calls · 997938 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building

### noon-marine-drive

What a player sees 1.5 s after loading at noon: the street is already alive. Counts are of what the camera has in frame.

URL: `/?pos=marine-drive&time=12&weather=clear&freeze=1&hud=0&cam=-484,3,60,30,0,62&mute=1&nosave=1`

![noon](noon-marine-drive/noon.png)

*noon* · 413 draw calls · 1225721 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 12 moving vehicles in the frame
- ok: and at least 8 of them not behind a building
- ok: at least 30 people in the frame, 24 of them not behind a building
- ok: autos are at most one vehicle in eight and far fewer than the taxis

### spawn-clearance

Nobody stands within 1.5 m of the player at boot, after a teleport or after a respawn, nor walks into them in the next two seconds.

URL: `/?manual=1&pos=marine-drive&time=12&mute=1&nosave=1`

![after-teleport](spawn-clearance/after-teleport.png)

*after-teleport* · 284 draw calls · 1548077 triangles · clock 13.23 · haze

Player at end: mode foot, (274.47, -613.31), 0 km/h, health 47.97204446036186, wanted 0, on plaza.

- ok: no pedestrian within 1.5 m at any spawn, respawn or teleport

### train-ride

Board a local at the western terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=churchgate&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride/platform.png)

*platform* · 353 draw calls · 1259478 triangles · clock 12.51 · clear

![inside](train-ride/inside.png)

*inside* · 331 draw calls · 1255971 triangles · clock 13.08 · clear

![north-edge](train-ride/north-edge.png)

*north-edge* · 318 draw calls · 1377732 triangles · clock 14.96 · clear

![back](train-ride/back.png)

*back* · 324 draw calls · 1327677 triangles · clock 16.97 · clear

Player at end: mode foot, (-304.7, -222.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### train-ride-cst

Board a local at the central terminus, ride to the north edge of the map and back, and get off on the platform.

URL: `/?manual=1&pos=cst&time=12.5&weather=clear&mute=1&nosave=1`

![platform](train-ride-cst/platform.png)

*platform* · 283 draw calls · 1378698 triangles · clock 12.51 · clear

![inside](train-ride-cst/inside.png)

*inside* · 222 draw calls · 1110226 triangles · clock 13.35 · clear

![north-edge](train-ride-cst/north-edge.png)

*north-edge* · 115 draw calls · 1237574 triangles · clock 13.40 · clear

![back](train-ride-cst/back.png)

*back* · 321 draw calls · 1501426 triangles · clock 14.13 · clear

Player at end: mode foot, (254.77, -572.64), 0 km/h, health 100, wanted 0, on plaza.

- ok: a train comes in and can be boarded from the platform
- ok: the player is aboard
- ok: the ride reaches the north edge, smoothly, and nobody can step out there
- ok: back at the terminus the player gets off onto the platform

### trains

Local trains come in, stand at the platforms for at least 20 s and leave, at both termini.

URL: `/?manual=1&pos=churchgate&time=12&weather=clear&cam=-299,2.9,-153,357,-2,66&mute=1&nosave=1`

![churchgate](trains/churchgate.png)

*churchgate* · 280 draw calls · 1004097 triangles · clock 15.33 · clear

![cab](trains/cab.png)

*cab* · 244 draw calls · 842453 triangles · clock 15.33 · clear

![cst](trains/cst.png)

*cst* · 296 draw calls · 853317 triangles · clock 15.34 · clear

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

*panic* · 187 draw calls · 836639 triangles · clock 17.61 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 1, on P. J. Ramchandani Marg.

- ok: people flee or cower
- ok: pigeons take off
- ok: shots fired in public bring a star

### traffic-gunfire

Shots in the street: drivers stop short, back away, or leave the car and run; nobody cruises past.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![street](traffic-gunfire/street.png)

*street* · 278 draw calls · 1115837 triangles · clock 17.28 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: nobody cruises within 40 m of the shots
- ok: some back away, some leave the car and run
- ok: and the street comes back to life

### ped-hurt

Hitting and killing a pedestrian: reactions and events; a driver dragged out of a car reacts.

URL: `/?manual=1&pos=causeway&time=17&mute=1&nosave=1`

Player at end: mode foot, (44, 560), 0 km/h, health 85.62955044023693, wanted 1, on Colaba Causeway.

- ok: hit, then killed, with events
- ok: a driver pulled out of a car gets up and reacts

### wanted-arrest

One star: constables on foot come and arrest a player who stands still.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![arrest](wanted-arrest/arrest.png)

*arrest* · 290 draw calls · 1313807 triangles · clock 17.32 · haze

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

*lethal-3* · 234 draw calls · 1134014 triangles · clock 13.40 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 3, on Veer Nariman Road.

- ok: dead within 40 s of the first shot

### wanted-lethal-4

Standing still at 4 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-4](wanted-lethal-4/lethal-4.png)

*lethal-4* · 292 draw calls · 1227359 triangles · clock 13.47 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 4, on Veer Nariman Road.

- ok: dead within 20 s of the first shot

### wanted-lethal-5

Standing still at 5 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-5](wanted-lethal-5/lethal-5.png)

*lethal-5* · 293 draw calls · 1257589 triangles · clock 13.31 · haze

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

*small-hours* · 274 draw calls · 514791 triangles · clock 3.17 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: few cars, few people, no cricket

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 288 draw calls · 1207845 triangles · clock 19.52 · haze

![chase-3](wanted-3/chase-3.png)

*chase-3* · 324 draw calls · 1160783 triangles · clock 20.31 · haze

Player at end: mode driving, (107.61, -255.4), 10.1 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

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

*stars-5* · 266 draw calls · 1181795 triangles · clock 19.52 · haze

![chase-5](wanted-5/chase-5.png)

*chase-5* · 364 draw calls · 1270419 triangles · clock 20.31 · haze

Player at end: mode driving, (36.37, -93.95), 61.2 km/h, health 100, wanted 5, on Dadabhai Naoroji Road.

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

*chase* · 256 draw calls · 1073617 triangles · clock 19.72 · haze

Player at end: mode driving, (102.17, -231.53), 1.8 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out
- FAILED: patrol cars ram

- **GATE FAILED**: assert failed: patrol cars ram

### cricket

Cricket on the Oval: bowler, batter and fielders play balls.

URL: `/?manual=1&pos=oval&time=16&cam=-120,3,150,290,-5,50&mute=1&nosave=1`

![oval](cricket/oval.png)

*oval* · 221 draw calls · 810582 triangles · clock 16.42 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: a match is being played

### gateway

The plaza, the boats and the launch.

URL: `/?manual=1&time=17.5&pos=gateway&cam=210,7,520,95,-8,60&mute=1&nosave=1`

![harbour](gateway/harbour.png)

*harbour* · 153 draw calls · 677415 triangles · clock 17.67 · haze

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

*marine-drive* · 298 draw calls · 887592 triangles · clock 12.67 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### density-flora

How many vehicles are within 100 m of the player at noon at flora, and what they cost to simulate.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![flora](density-flora/flora.png)

*flora* · 238 draw calls · 1084688 triangles · clock 12.67 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### density-cst

How many vehicles are within 100 m of the player at noon at cst, and what they cost to simulate.

URL: `/?manual=1&pos=cst&time=12&weather=clear&mute=1&nosave=1`

![cst](density-cst/cst.png)

*cst* · 221 draw calls · 1320886 triangles · clock 12.67 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: at least 40 vehicles are simulated around the player at noon
- ok: at least 30 vehicles in traffic within 100 m

### keep-clear

A mission asks for a circle in the nearside lane to stay empty: nothing parks, sells or stops in it, traffic finds its way round, and it fills again afterwards.

URL: `/?manual=1&pos=flora&time=12&weather=clear&mute=1&nosave=1`

![circle](keep-clear/circle.png)

*circle* · 319 draw calls · 1089428 triangles · clock 13.08 · clear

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

### people-lineup

Every outfit side by side on the promenade at noon, full figure, faces and backs.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![row-a](people-lineup/row-a.png)

*row-a* · 229 draw calls · 451980 triangles · clock 12.01 · clear

![row-b](people-lineup/row-b.png)

*row-b* · 257 draw calls · 906678 triangles · clock 12.02 · clear

![row-backs](people-lineup/row-backs.png)

*row-backs* · 230 draw calls · 881960 triangles · clock 12.02 · clear

![faces-a](people-lineup/faces-a.png)

*faces-a* · 188 draw calls · 461746 triangles · clock 12.03 · clear

![faces-b](people-lineup/faces-b.png)

*faces-b* · 209 draw calls · 495476 triangles · clock 12.04 · clear

![faces-c](people-lineup/faces-c.png)

*faces-c* · 188 draw calls · 476632 triangles · clock 12.05 · clear

![hand](people-lineup/hand.png)

*hand* · 162 draw calls · 459488 triangles · clock 12.06 · clear

![shoulder](people-lineup/shoulder.png)

*shoulder* · 193 draw calls · 422547 triangles · clock 12.07 · clear

![faces-close](people-lineup/faces-close.png)

*faces-close* · 209 draw calls · 511697 triangles · clock 12.07 · clear

![face-woman](people-lineup/face-woman.png)

*face-woman* · 186 draw calls · 409417 triangles · clock 12.08 · clear

![face-side](people-lineup/face-side.png)

*face-side* · 207 draw calls · 444655 triangles · clock 12.09 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-faces

Four faces from the front, three-quarter and side, then the hero, at arm's length.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![front](people-faces/front.png)

*front* · 207 draw calls · 403586 triangles · clock 12.00 · clear

![quarter](people-faces/quarter.png)

*quarter* · 235 draw calls · 636206 triangles · clock 12.00 · clear

![profile](people-faces/profile.png)

*profile* · 208 draw calls · 614266 triangles · clock 12.00 · clear

![hero](people-faces/hero.png)

*hero* · 181 draw calls · 407324 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-gaits

Walk, run, sprint and seated clips from the side.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![gaits](people-gaits/gaits.png)

*gaits* · 228 draw calls · 826818 triangles · clock 12.00 · clear

![seated](people-gaits/seated.png)

*seated* · 256 draw calls · 462800 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street

The player and pedestrians on the promenade as played, noon.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&mute=1&nosave=1`

![noon](people-street/noon.png)

*noon* · 314 draw calls · 1044497 triangles · clock 12.06 · clear

![noon-moving](people-street/noon-moving.png)

*noon-moving* · 293 draw calls · 951499 triangles · clock 12.10 · clear

Player at end: mode foot, (-494, -267.75), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-crowd

The instanced crowd beyond 47 m through a long lens: it should read as the same people as the full characters.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0.3&hud=0&mute=1&nosave=1`

![crowd-long-lens](people-crowd/crowd-long-lens.png)

*crowd-long-lens* · 201 draw calls · 1559218 triangles · clock 12.07 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street-night

The same at night under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&mute=1&nosave=1`

![night](people-street-night/night.png)

*night* · 321 draw calls · 1067262 triangles · clock 21.06 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-curves

Speed curves: walk, jog and sprint from rest and the stop after each.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&peds=0&traffic=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -294.4), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-sit

E sits on the sea wall; a movement key stands up again.

URL: `/?seed=1947&weather=clear&pos=promenade&time=18&traffic=0.5&mute=1&nosave=1`

![prompt](people-sit/prompt.png)

*prompt* · 131 draw calls · 636296 triangles · clock 18.05 · clear

![sitting](people-sit/sitting.png)

*sitting* · 113 draw calls · 585680 triangles · clock 18.10 · clear

![sitting-front](people-sit/sitting-front.png)

*sitting-front* · 287 draw calls · 1188049 triangles · clock 18.11 · clear

![stood-up](people-sit/stood-up.png)

*stood-up* · 115 draw calls · 613910 triangles · clock 18.14 · clear

Player at end: mode foot, (-498.77, -260.14), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: a movement key stands up on the footpath

### people-driver

The player at the wheel: side view, feet above the floor.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![driver-side](people-driver/driver-side.png)

*driver-side* · 64 draw calls · 229949 triangles · clock 12.04 · clear

![under-floor](people-driver/under-floor.png)

*under-floor* · 78 draw calls · 250305 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-respawn-camera

Camera after a real death and a real arrest, and in a narrow yard: full arm, clear of geometry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0.3&mute=1&nosave=1`

![respawn-hospital](people-respawn-camera/respawn-hospital.png)

*respawn-hospital* · 180 draw calls · 761481 triangles · clock 12.17 · clear

![respawn-police](people-respawn-camera/respawn-police.png)

*respawn-police* · 264 draw calls · 792185 triangles · clock 12.32 · clear

![narrow-yard](people-respawn-camera/narrow-yard.png)

*narrow-yard* · 226 draw calls · 849489 triangles · clock 12.34 · clear

Player at end: mode foot, (-240, -470), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: on foot on a footpath with a full camera arm after the hospital respawn
- ok: on foot on a footpath with a full camera arm after the police respawn
- ok: camera has room in a narrow yard

### people-boat

Boarding a moored boat from the jetty and stepping off again.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0.2&mute=1&nosave=1`

![aboard](people-boat/aboard.png)

*aboard* · 98 draw calls · 457213 triangles · clock 12.07 · clear

![ashore](people-boat/ashore.png)

*ashore* · 98 draw calls · 455410 triangles · clock 12.10 · clear

Player at end: mode foot, (226.91, 489.91), 0 km/h, health 100, wanted 1, on plaza.

- ok: F boards the boat
- ok: steps off on to land

### people-bust-camera

Arrested beside a car with constables close by, at night: the camera swings to an open view and people between are faded.

URL: `/?seed=1947&weather=haze&pos=ballard&time=20&traffic=0&peds=0.2&mute=1&nosave=1`

![bust](people-bust-camera/bust.png)

*bust* · 200 draw calls · 837527 triangles · clock 20.08 · haze

![respawn](people-bust-camera/respawn.png)

*respawn* · 179 draw calls · 710043 triangles · clock 20.17 · haze

Player at end: mode foot, (279.32, -339.2), 0 km/h, health 100, wanted 0, on Shahid Bhagat Singh Road.

- ok: the arrested player is in clear view
- ok: the player is in clear view after the respawn

### people-end-frames

The frame a mission ends on: at the wheel with traffic behind, just out of the car, and boxed in between parked cars.

URL: `/?seed=1947&weather=clear&pos=ballard&time=18&traffic=0&peds=0.2&veh=sedan&mute=1&nosave=1`

![inside-car](people-end-frames/inside-car.png)

*inside-car* · 285 draw calls · 899243 triangles · clock 18.06 · clear

![beside-car](people-end-frames/beside-car.png)

*beside-car* · 321 draw calls · 1026580 triangles · clock 18.10 · clear

![boxed-in](people-end-frames/boxed-in.png)

*boxed-in* · 285 draw calls · 908276 triangles · clock 18.13 · clear

Player at end: mode foot, (365.22, -240.2), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: own car in clear view with a van on the bumper
- ok: clear view beside the car
- ok: clear view with a car right behind

### people-in-crowd

The player in the middle of a tight crowd.

URL: `/?seed=1947&weather=clear&pos=promenade&time=17&traffic=0.3&peds=0.4&mute=1&nosave=1`

![crowd](people-in-crowd/crowd.png)

*crowd* · 308 draw calls · 1317298 triangles · clock 17.06 · clear

![crowd-moving](people-in-crowd/crowd-moving.png)

*crowd-moving* · 267 draw calls · 1089512 triangles · clock 17.08 · clear

Player at end: mode foot, (-494, -262.01), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the player can be seen through the crowd

### people-train

Board a local at a platform with E, ride in the doorway, sit by the window and look from outside with C, get off with E.

URL: `/?seed=1947&weather=clear&pos=churchgate&time=9&traffic=0.3&peds=0.4&mute=1&nosave=1`

![riding](people-train/riding.png)

*riding* · 263 draw calls · 1228827 triangles · clock 9.79 · clear

![seated](people-train/seated.png)

*seated* · 264 draw calls · 1229673 triangles · clock 9.81 · clear

![outside](people-train/outside.png)

*outside* · 152 draw calls · 806979 triangles · clock 9.84 · clear

![off](people-train/off.png)

*off* · 233 draw calls · 1549794 triangles · clock 10.26 · clear

Player at end: mode foot, (-304.7, -209), 0 km/h, health 100, wanted 0, on plaza.

- ok: the Board prompt is offered and E boards
- ok: E gets off at the stop

### people-bench

Sitting on a bench heals slowly.

URL: `/?seed=1947&weather=clear&pos=promenade&time=10&traffic=0.2&peds=0.2&mute=1&nosave=1`

![bench](people-bench/bench.png)

*bench* · 136 draw calls · 546410 triangles · clock 10.13 · clear

Player at end: mode foot, (-496.46, -270.05), 0 km/h, health 65, wanted 0, on Marine Drive.

- ok: seated on the bench and healing

### people-far-shore

Leaving a boat out at sea is refused.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0&mute=1&nosave=1`

![refused](people-far-shore/refused.png)

*refused* · 40 draw calls · 135551 triangles · clock 12.05 · clear

Player at end: mode driving, (279.29, 515.91), 0 km/h, health 100, wanted 0, on water.

- ok: stays aboard far from land

### people-closeup-night

Faces, hands and cloth at 1 m and 3 m under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![one-metre](people-closeup-night/one-metre.png)

*one-metre* · 219 draw calls · 405220 triangles · clock 21.01 · clear

![three-metres](people-closeup-night/three-metres.png)

*three-metres* · 275 draw calls · 695418 triangles · clock 21.02 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-cst-night

Pedestrians close to the camera outside CST at night, from before the close-up builds arrive until after: whole bodies in every frame.

URL: `/?seed=1947&weather=clear&pos=cst&time=21&cam=160,2.2,-378,42,-8,60&hud=0&mute=1&nosave=1`

![cst-0](people-cst-night/cst-0.png)

*cst-0* · 253 draw calls · 1142134 triangles · clock 21.06 · clear

![cst-1](people-cst-night/cst-1.png)

*cst-1* · 251 draw calls · 1114490 triangles · clock 21.13 · clear

![cst-2](people-cst-night/cst-2.png)

*cst-2* · 258 draw calls · 1144297 triangles · clock 21.24 · clear

![cst-3](people-cst-night/cst-3.png)

*cst-3* · 263 draw calls · 1223827 triangles · clock 21.31 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### people-aim

Both hands on the pistol, shotgun and carbine, over the shoulder and from the side; then the relaxed carry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=15&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![rifle-behind](people-aim/rifle-behind.png)

*rifle-behind* · 208 draw calls · 415749 triangles · clock 15.05 · clear

![rifle-side](people-aim/rifle-side.png)

*rifle-side* · 211 draw calls · 663862 triangles · clock 15.07 · clear

![shotgun-behind](people-aim/shotgun-behind.png)

*shotgun-behind* · 214 draw calls · 448247 triangles · clock 15.09 · clear

![shotgun-side](people-aim/shotgun-side.png)

*shotgun-side* · 241 draw calls · 715732 triangles · clock 15.10 · clear

![pistol-behind](people-aim/pistol-behind.png)

*pistol-behind* · 195 draw calls · 419423 triangles · clock 15.12 · clear

![pistol-side](people-aim/pistol-side.png)

*pistol-side* · 211 draw calls · 663742 triangles · clock 15.14 · clear

![grip](people-aim/grip.png)

*grip* · 204 draw calls · 570806 triangles · clock 15.15 · clear

![grip-right](people-aim/grip-right.png)

*grip-right* · 70 draw calls · 226347 triangles · clock 15.16 · clear

![relaxed](people-aim/relaxed.png)

*relaxed* · 209 draw calls · 607333 triangles · clock 15.19 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: rifle: the player's bounding box is at most a sixth of the frame
- ok: shotgun: the player's bounding box is at most a sixth of the frame
- ok: pistol: the player's bounding box is at most a sixth of the frame

### people-aim-night

Aiming at night: the player keeps a readable shape.

URL: `/?seed=1947&weather=clear&pos=ballard&time=22&traffic=0&peds=0&mute=1&nosave=1`

![aim-night](people-aim-night/aim-night.png)

*aim-night* · 216 draw calls · 614406 triangles · clock 22.05 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### people-helmet

Riding a scooter: the helmet goes on with the riding pose.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=scooter&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![behind](people-helmet/behind.png)

*behind* · 232 draw calls · 474257 triangles · clock 12.04 · clear

![front](people-helmet/front.png)

*front* · 243 draw calls · 669659 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the rider wears a helmet

### people-roadblock-camera

Stopped with a car against the back bumper and one across the front: the chase camera rises over the roof.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![blocked](people-roadblock-camera/blocked.png)

*blocked* · 232 draw calls · 523795 triangles · clock 12.06 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the chase camera is not inside or against any car

### people-canopy-camera

The chase camera with a stall canopy between it and the car on DN Road (round 4 wanted-chase framing): the car stays in view.

URL: `/?seed=1947&weather=clear&pos=flora&time=19&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![behind](people-canopy-camera/behind.png)

*behind* · 349 draw calls · 770150 triangles · clock 19.01 · clear

![close](people-canopy-camera/close.png)

*close* · 181 draw calls · 833962 triangles · clock 19.02 · clear

![along](people-canopy-camera/along.png)

*along* · 356 draw calls · 867577 triangles · clock 19.03 · clear

Player at end: mode driving, (100.22, -228.06), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: behind: no canopy between the camera and the car
- ok: close: no canopy between the camera and the car
- ok: along: no canopy between the camera and the car

### people-recoil

The same rifle hold before a shot, at the kick, and taking a bullet while aiming.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![kick-and-flinch](people-recoil/kick-and-flinch.png)

*kick-and-flinch* · 222 draw calls · 409390 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the gun kicks and a bullet rocks the body

### people-crowd-budget

Triangles the instanced crowd costs at Regal Circle, per build, beside what the full figure would cost for everyone.

URL: `/?seed=1947&weather=clear&pos=regal&time=18&hud=0&mute=1&nosave=1`

![regal](people-crowd-budget/regal.png)

*regal* · 208 draw calls · 969335 triangles · clock 18.12 · clear

Player at end: mode foot, (29.69, 370.66), 2.9 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: the crowd costs at most 110k triangles

### people-poses

Cover, a blow landing, going down, lying still, under arrest; then the real arrest with a constable.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![poses](people-poses/poses.png)

*poses* · 228 draw calls · 433306 triangles · clock 12.00 · clear

![arrest](people-poses/arrest.png)

*arrest* · 132 draw calls · 380678 triangles · clock 12.02 · clear

Player at end: mode busted, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: in cover the head stays below a car's roof
- ok: a constable holds the arrested player

### people-indoor

The camera inside a room: made-up bounds on the promenade, turned through a circle in a corner.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![corner](people-indoor/corner.png)

*corner* · 139 draw calls · 505035 triangles · clock 12.04 · clear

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

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 195 draw calls · 568732 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 363 draw calls · 827606 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 194 draw calls · 568444 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 297 draw calls · 727474 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 194 draw calls · 568444 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 367 draw calls · 1036231 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 196 draw calls · 569508 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 420 draw calls · 1173969 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 195 draw calls · 569688 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 300 draw calls · 730952 triangles · clock 20.00 · haze

Player at end: mode foot, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 360 draw calls · 1001375 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 367 draw calls · 831362 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 291 draw calls · 909683 triangles · clock 20.00 · haze

Player at end: mode driving, (179.69, -531.27), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 329 draw calls · 847491 triangles · clock 20.00 · haze

Player at end: mode foot, (74.45, 216.79), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 250 draw calls · 772904 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 224 draw calls · 733671 triangles · clock 19.50 · haze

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

*firing* · 182 draw calls · 620269 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 192 draw calls · 547933 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 90, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 172 draw calls · 523069 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 197 draw calls · 764661 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.45, 549.49), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 189 draw calls · 582142 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 122 draw calls · 471605 triangles · clock 20.00 · haze

Player at end: mode driving, (-42.51, 744.79), 0 km/h, health 100, wanted 0, on Colaba Market Road.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 150 draw calls · 622048 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 187 draw calls · 720419 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 417 draw calls · 1045834 triangles · clock 21.50 · haze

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

*wasted* · 310 draw calls · 591976 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 186 draw calls · 519240 triangles · clock 21.00 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 189 draw calls · 605799 triangles · clock 21.00 · haze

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

*hud-driving* · 242 draw calls · 1020043 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 297 draw calls · 1265690 triangles · clock 20.60 · clear

Player at end: mode driving, (0.11, -9.96), 9.4 km/h, health 72, wanted 0, on Mahatma Gandhi Road.

- ok: PLAY systems together cost under 1 ms per step

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 303 draw calls · 1025999 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 152 draw calls · 758594 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 187 draw calls · 881969 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 152 draw calls · 758594 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 186 draw calls · 881677 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 148 draw calls · 758781 triangles · clock 21.00 · haze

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

*title* · 328 draw calls · 983148 triangles · clock 19.40 · haze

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

*en-route-0* · 212 draw calls · 981014 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 342 draw calls · 1035404 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 342 draw calls · 1035404 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.69, -81.77), 6 km/h, health 66.1436512929726, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed7

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed7/en-route-0.png)

*en-route-0* · 235 draw calls · 989135 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed7/en-route-2.png)

*en-route-2* · 388 draw calls · 1153087 triangles · clock 20.00 · haze

![end](driven-m1-seed7/end.png)

*end* · 388 draw calls · 1153087 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.65, -81.67), 7.7 km/h, health 56.04996065340221, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m1-seed2026

Hot Tiffin driven start to finish with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1-seed2026/en-route-0.png)

*en-route-0* · 256 draw calls · 1080874 triangles · clock 20.00 · haze

![en-route-2](driven-m1-seed2026/en-route-2.png)

*en-route-2* · 340 draw calls · 1030980 triangles · clock 20.00 · haze

![end](driven-m1-seed2026/end.png)

*end* · 340 draw calls · 1030980 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.22, -81.71), 6.9 km/h, health 58.88914474579212, wanted 0, on Veer Nariman Road.

- ok: m1 is passed by driving, with no teleports

### driven-m2

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2/en-route-0.png)

*en-route-0* · 170 draw calls · 732676 triangles · clock 20.00 · haze

![en-route-2](driven-m2/en-route-2.png)

*en-route-2* · 255 draw calls · 923378 triangles · clock 20.00 · haze

![end](driven-m2/end.png)

*end* · 301 draw calls · 1205372 triangles · clock 20.00 · haze

Player at end: mode driving, (-313.01, -85.58), 5.1 km/h, health 69.06763508968831, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed7

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed7/en-route-0.png)

*en-route-0* · 190 draw calls · 731729 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed7/en-route-2.png)

*en-route-2* · 262 draw calls · 1097816 triangles · clock 20.00 · haze

![end](driven-m2-seed7/end.png)

*end* · 262 draw calls · 1097816 triangles · clock 20.00 · haze

Player at end: mode driving, (-313.24, -85.32), 7.8 km/h, health 58.42684079493968, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m2-seed2026

Sparrow chased, stopped and robbed of the lease with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m2-seed2026/en-route-0.png)

*en-route-0* · 443 draw calls · 1226863 triangles · clock 20.00 · haze

![en-route-2](driven-m2-seed2026/en-route-2.png)

*en-route-2* · 259 draw calls · 1027828 triangles · clock 20.00 · haze

![end](driven-m2-seed2026/end.png)

*end* · 343 draw calls · 1088947 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.91, -81.64), 5.5 km/h, health 28.271741410530982, wanted 0, on Veer Nariman Road.

- ok: m2 is passed by driving, with no teleports

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 312 draw calls · 1190218 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 269 draw calls · 1086707 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 269 draw calls · 1086707 triangles · clock 20.00 · haze

Player at end: mode driving, (38.87, 170.59), 6 km/h, health 50.27775451864974, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed7

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed7/en-route-0.png)

*en-route-0* · 329 draw calls · 1263533 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed7/en-route-2.png)

*en-route-2* · 261 draw calls · 1031208 triangles · clock 20.00 · haze

![end](driven-m3-seed7/end.png)

*end* · 261 draw calls · 1031208 triangles · clock 20.00 · haze

Player at end: mode driving, (38.9, 170.63), 5.5 km/h, health 64.35174936809658, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m3-seed2026

Three Cars Back tailed and finished with key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3-seed2026/en-route-0.png)

*en-route-0* · 363 draw calls · 1436804 triangles · clock 20.00 · haze

![en-route-2](driven-m3-seed2026/en-route-2.png)

*en-route-2* · 374 draw calls · 1393394 triangles · clock 20.00 · haze

![end](driven-m3-seed2026/end.png)

*end* · 209 draw calls · 867397 triangles · clock 20.00 · haze

Player at end: mode driving, (38.84, 170.43), 7.5 km/h, health 59.31916696461323, wanted 0, on Mahatma Gandhi Road.

- ok: m3 is passed by driving, with no teleports

### driven-m4

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4/en-route-0.png)

*en-route-0* · 156 draw calls · 843113 triangles · clock 20.00 · haze

![en-route-2](driven-m4/en-route-2.png)

*en-route-2* · 179 draw calls · 649905 triangles · clock 20.00 · haze

![end](driven-m4/end.png)

*end* · 179 draw calls · 649905 triangles · clock 20.00 · haze

Player at end: mode driving, (153.59, 696.3), 5.4 km/h, health 93.52085000000022, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m4-seed7

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed7/en-route-0.png)

*en-route-0* · 228 draw calls · 1224114 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed7/en-route-2.png)

*en-route-2* · 227 draw calls · 718895 triangles · clock 20.00 · haze

![end](driven-m4-seed7/end.png)

*end* · 222 draw calls · 966075 triangles · clock 20.00 · haze

Player at end: mode foot, (41.28, 682.57), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- FAILED: m4 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m4 is passed by driving, with no teleports

### driven-m4-seed2026

The heist: lock held open, three beacons, getaway, respray, safe house. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m4-seed2026/en-route-0.png)

*en-route-0* · 195 draw calls · 1140655 triangles · clock 20.00 · haze

![en-route-2](driven-m4-seed2026/en-route-2.png)

*en-route-2* · 218 draw calls · 745954 triangles · clock 20.00 · haze

![end](driven-m4-seed2026/end.png)

*end* · 218 draw calls · 745954 triangles · clock 20.00 · haze

Player at end: mode driving, (155.78, 692.78), 4.1 km/h, health 86.08963509735062, wanted 0, on P. J. Ramchandani Marg.

- ok: m4 is passed by driving, with no teleports

### driven-m5

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5/en-route-0.png)

*en-route-0* · 320 draw calls · 1228905 triangles · clock 20.00 · haze

![en-route-2](driven-m5/en-route-2.png)

*en-route-2* · 250 draw calls · 1070237 triangles · clock 20.00 · haze

![end](driven-m5/end.png)

*end* · 366 draw calls · 1127127 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.07, -81.54), 5.8 km/h, health 90.1637421448352, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed7

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 7.

URL: `/?seed=7&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed7/en-route-0.png)

*en-route-0* · 483 draw calls · 1548576 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed7/en-route-2.png)

*en-route-2* · 291 draw calls · 1056410 triangles · clock 20.00 · haze

![end](driven-m5-seed7/end.png)

*end* · 328 draw calls · 982696 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.24, -81.49), 5.9 km/h, health 61.79178438737305, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-m5-seed2026

The finale: shed, firefight, chase, launch, home. Key presses only, in live traffic. Seed 2026.

URL: `/?seed=2026&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m5-seed2026/en-route-0.png)

*en-route-0* · 473 draw calls · 1525616 triangles · clock 20.00 · haze

![en-route-2](driven-m5-seed2026/en-route-2.png)

*en-route-2* · 152 draw calls · 640824 triangles · clock 20.00 · haze

![end](driven-m5-seed2026/end.png)

*end* · 259 draw calls · 904161 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.46, -76.86), 3.7 km/h, health 74.44560000000001, wanted 0, on Veer Nariman Road.

- ok: m5 is passed by driving, with no teleports

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&traffic=0.3&peds=0.4&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 242 draw calls · 520541 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 385 draw calls · 913238 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 385 draw calls · 913238 triangles · clock 20.00 · haze

Player at end: mode foot, (447.18, -257.18), 0 km/h, health 100, wanted 2, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

### train-service

The passenger's side of the trains: ticket, prompt wording, arrival toast. Uses the real trains when present, else a stand-in that follows the contract in 13.1.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![platform](train-service/platform.png)

*platform* · 315 draw calls · 949223 triangles · clock 11.00 · clear

![arrived](train-service/arrived.png)

*arrived* · 277 draw calls · 986387 triangles · clock 11.00 · clear

Player at end: mode foot, (-300, -168), 0 km/h, health 100, wanted 0, on rail.

- ok: prompts name the line and the station
- ok: one ticket, ten rupees, charged once
- ok: arrival toasts at both ends

### sit-prompt

PEOPLE's prompt (sit, board) is drawn by the HUD, and a mission prompt still wins over it.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=18.5&weather=clear&pos=promenade&mute=1&nosave=1`

![sit-prompt](sit-prompt/sit-prompt.png)

*sit-prompt* · 108 draw calls · 263167 triangles · clock 18.50 · clear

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

*hud-1920x1080* · 293 draw calls · 1103439 triangles · clock 20.00 · haze

![hud-1280x720](responsive/hud-1280x720.png)

*hud-1280x720* · 247 draw calls · 992626 triangles · clock 20.00 · haze

![hud-1024x768](responsive/hud-1024x768.png)

*hud-1024x768* · 225 draw calls · 916378 triangles · clock 20.00 · haze

![hud-640x360](responsive/hud-640x360.png)

*hud-640x360* · 250 draw calls · 995880 triangles · clock 20.00 · haze

![hud-600x900](responsive/hud-600x900.png)

*hud-600x900* · 194 draw calls · 833779 triangles · clock 20.00 · haze

![pause-600x900](responsive/pause-600x900.png)

*pause-600x900* · 195 draw calls · 834065 triangles · clock 20.00 · haze

![pause-640x360](responsive/pause-640x360.png)

*pause-640x360* · 251 draw calls · 998096 triangles · clock 20.00 · haze

![map-640x360](responsive/map-640x360.png)

*map-640x360* · 294 draw calls · 1077793 triangles · clock 20.00 · haze

![map-1280x720](responsive/map-1280x720.png)

*map-1280x720* — station icons · 250 draw calls · 974706 triangles · clock 20.00 · haze

![ticket-640x360](responsive/ticket-640x360.png)

*ticket-640x360* · 249 draw calls · 1009718 triangles · clock 20.00 · haze

Player at end: mode driving, (-297.91, -81.71), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing off screen and nothing on top of anything else at any size

### train-ride

A real ride with key presses only: stand at an open doorway at Churchgate, press E, go out and back, press E.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![doorway](train-ride/doorway.png)

*doorway* · 247 draw calls · 699889 triangles · clock 11.00 · clear

![riding](train-ride/riding.png)

*riding* · 314 draw calls · 1067313 triangles · clock 11.00 · clear

![arrival](train-ride/arrival.png)

*arrival* · 255 draw calls · 1076084 triangles · clock 11.00 · clear

![got-off](train-ride/got-off.png)

*got-off* · 242 draw calls · 1009079 triangles · clock 11.00 · clear

Player at end: mode foot, (-304.7, -189.4), 0 km/h, health 100, wanted 0, on plaza.

- ok: aboard, the HUD names the train or its station, not a city district or road
- ok: E boards, the prompt names the fare, ten rupees are charged once
- ok: the arrival is announced and E gets off at the platform

### respawn-all

Every hospital and police station: respawn on a footpath, camera at full arm, street chip fresh.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![last-station](respawn-all/last-station.png)

*last-station* · 183 draw calls · 601782 triangles · clock 13.00 · haze

Player at end: mode foot, (160.76, -692.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all eight respawns stand on an open footpath
- ok: the camera has room behind the player
- ok: the street chip names the street the player is on

### vada-pav

Every vada pav stall sells: E, 20 rupees, +25 health.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&mute=1&nosave=1`

![stall](vada-pav/stall.png)

*stall* · 255 draw calls · 792895 triangles · clock 11.00 · clear

![map-icons](vada-pav/map-icons.png)

*map-icons* · 255 draw calls · 792887 triangles · clock 11.00 · clear

Player at end: mode foot, (-488.89, -40.39), 0 km/h, health 75.00000000000027, wanted 0, on Marine Drive.

- ok: at least eight stalls sell a vada pav for 20 rupees and +25 health

### combat-feel

Player hit feedback, recoil and the death sequence.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![player-hit](combat-feel/player-hit.png)

*player-hit* · 182 draw calls · 631465 triangles · clock 12.00 · clear

![death-1](combat-feel/death-1.png)

*death-1* · 189 draw calls · 651901 triangles · clock 12.00 · clear

![death-2](combat-feel/death-2.png)

*death-2* · 150 draw calls · 563805 triangles · clock 12.00 · clear

Player at end: mode dead, (-178, 120), 0 km/h, health 0, wanted 0, on grass.

- ok: recoil climbs and settles back

### combat-rifle

Aimed rifle fire at a hostile 12 m away: first round, hits to kill, recoil in degrees, stagger, hit marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![hit-marker](combat-rifle/hit-marker.png)

*hit-marker* · 185 draw calls · 652649 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 1, on grass.

- ok: the first aimed round lands at 12 m
- ok: the rifle kills in four hits or fewer
- ok: the sight climbs 2 to 5 degrees and comes back

### marker-near

Standing in, and 25 m from, the story marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&weather=clear&mute=1&nosave=1`

![in-ring](marker-near/in-ring.png)

*in-ring* · 217 draw calls · 611069 triangles · clock 20.00 · clear

![from-26m](marker-near/from-26m.png)

*from-26m* · 292 draw calls · 873713 triangles · clock 20.00 · clear

Player at end: mode foot, (-338.28, -78.95), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### combat-cover

Cover: crouch behind a parked car with Q, get shot at, lean out to aim, fire back.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![in-cover](combat-cover/in-cover.png)

*in-cover* · 176 draw calls · 733247 triangles · clock 16.00 · clear

![under-fire](combat-cover/under-fire.png)

*under-fire* · 175 draw calls · 775040 triangles · clock 16.00 · clear

![return-fire](combat-cover/return-fire.png)

*return-fire* · 180 draw calls · 801229 triangles · clock 16.00 · clear

Player at end: mode foot, (111.05, -261.66), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: Q takes cover behind the car

### combat-punch

Bare hands: the wind-up, the blow landing, the man going down.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=16&weather=clear&pos=churchgate&mute=1&nosave=1`

![wind-up](combat-punch/wind-up.png)

*wind-up* · 211 draw calls · 840832 triangles · clock 16.00 · clear

![contact](combat-punch/contact.png)

*contact* · 180 draw calls · 782514 triangles · clock 16.00 · clear

![down](combat-punch/down.png)

*down* · 185 draw calls · 750506 triangles · clock 16.00 · clear

Player at end: mode foot, (116.24, -268.04), 0 km/h, health 100, wanted 2, on Dadabhai Naoroji Road.

- ok: the punch lands

### play-stars-5

Five beacons on the HUD while the player is still on his feet.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.5&peds=0.4&time=21&weather=clear&pos=churchgate&mute=1&nosave=1`

![stars-5](play-stars-5/stars-5.png)

*stars-5* · 389 draw calls · 1082419 triangles · clock 21.00 · clear

Player at end: mode driving, (-268, -72), 0 km/h, health 100, wanted 5, on Veer Nariman Road.

- ok: five stars and still at large

### out-cold-explosion

Killed by an explosion: the Out cold screen is dark and readable from the first frame.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=churchgate&mute=1&nosave=1`

![blast](out-cold-explosion/blast.png)

*blast* · 363 draw calls · 833271 triangles · clock 12.00 · clear

![out-cold](out-cold-explosion/out-cold.png)

*out-cold* · 323 draw calls · 788964 triangles · clock 12.00 · clear

Player at end: mode dead, (-268, -72), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

### shop-stock

Counter goods of the three kinds of kiosk, close up.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&pos=churchgate&mute=1&nosave=1`

![food](shop-stock/food.png)

*food* · 198 draw calls · 583401 triangles · clock 11.00 · clear

![arms](shop-stock/arms.png)

*arms* · 232 draw calls · 693036 triangles · clock 11.00 · clear

![garage](shop-stock/garage.png)

*garage* · 123 draw calls · 340157 triangles · clock 11.00 · clear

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

*m6_maproom-start* · 195 draw calls · 568732 triangles · clock 20.00 · haze

![m6_maproom-passed](mission-m6_maproom-pass/m6_maproom-passed.png)

*m6_maproom-passed* · 310 draw calls · 743837 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m6_maproom reaches PASSED
- ok: the fee is paid

### mission-m7_ice-pass

Story mission Eleven Blocks of Ice from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m7_ice-start](mission-m7_ice-pass/m7_ice-start.png)

*m7_ice-start* · 194 draw calls · 568444 triangles · clock 20.00 · haze

![m7_ice-passed](mission-m7_ice-pass/m7_ice-passed.png)

*m7_ice-passed* · 306 draw calls · 746419 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.96, -84.65), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m7_ice reaches PASSED
- ok: the fee is paid

### driven-m6

m6_maproom driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m6/en-route-0.png)

*en-route-0* · 181 draw calls · 888514 triangles · clock 20.00 · haze

![en-route-2](driven-m6/en-route-2.png)

*en-route-2* · 342 draw calls · 1039029 triangles · clock 20.00 · haze

![end](driven-m6/end.png)

*end* · 345 draw calls · 1069836 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.48, -81.9), 5.5 km/h, health 81.46719999999996, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports

### driven-m7

m7_ice driven start to finish with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&time=20&pos=gateway&mute=1&nosave=1`

![en-route-0](driven-m7/en-route-0.png)

*en-route-0* · 486 draw calls · 1555735 triangles · clock 20.00 · haze

![en-route-2](driven-m7/en-route-2.png)

*en-route-2* · 288 draw calls · 979459 triangles · clock 20.00 · haze

![end](driven-m7/end.png)

*end* · 351 draw calls · 1102916 triangles · clock 20.00 · haze

Player at end: mode driving, (-310.87, -82.03), 0 km/h, health 86.61519999999997, wanted 0, on Veer Nariman Road.

- ok: the job is passed by driving, with no teleports

### side-dabba

Side job Dabba Dash: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![offer](side-dabba/offer.png)

*offer* · 249 draw calls · 510493 triangles · clock 20.00 · haze

![under-way](side-dabba/under-way.png)

*under-way* · 217 draw calls · 826227 triangles · clock 20.00 · haze

![paid](side-dabba/paid.png)

*paid* · 362 draw calls · 815255 triangles · clock 20.00 · haze

Player at end: mode driving, (-319.75, 313.44), 0 km/h, health 100, wanted 0, on Madame Cama Road.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### side-sights

Side job The Scenic Fare: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![offer](side-sights/offer.png)

*offer* · 361 draw calls · 786728 triangles · clock 20.00 · haze

![under-way](side-sights/under-way.png)

*under-way* · 398 draw calls · 1090981 triangles · clock 20.00 · haze

![paid](side-sights/paid.png)

*paid* · 291 draw calls · 564341 triangles · clock 20.00 · haze

Player at end: mode driving, (-468.33, -434.45), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: it has its own map marker and a prompt there
- ok: E takes the job
- ok: it is finished and paid
- ok: it can be taken again

### side-launch

Side job The Last Launch: taken at its marker, done, paid, and on offer again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![offer](side-launch/offer.png)

*offer* · 424 draw calls · 930541 triangles · clock 20.00 · haze

![under-way](side-launch/under-way.png)

*under-way* · 153 draw calls · 560019 triangles · clock 20.00 · haze

![paid](side-launch/paid.png)

*paid* · 367 draw calls · 907643 triangles · clock 20.00 · haze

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

*dial* · 228 draw calls · 945968 triangles · clock 20.00 · haze

![picker](radio-picker/picker.png)

*picker* · 275 draw calls · 1086964 triangles · clock 20.00 · haze

![radio-page](radio-picker/radio-page.png)

*radio-page* · 234 draw calls · 966781 triangles · clock 20.00 · haze

![people](radio-picker/people.png)

*people* · 275 draw calls · 1086693 triangles · clock 20.00 · haze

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

*plaque* · 200 draw calls · 570362 triangles · clock 20.00 · haze

![counter](indoor-ui/counter.png)

*counter* · 344 draw calls · 878282 triangles · clock 20.00 · haze

Player at end: mode foot, (-25, 1), 0 km/h, health 46.999999999999886, wanted 0, on Veer Nariman Road.

- ok: the room is named, the road is not, the plaque reads
- ok: the counter opens the food menu under the room’s name
- ok: food is sold, and outside the district is back

### hud-names

One name at a time: no road plate under a district of the same name, a small pay slip at the wheel, a title card when somebody first speaks.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=marine-drive&mute=1&nosave=1`

![marine-drive](hud-names/marine-drive.png)

*marine-drive* · 251 draw calls · 425050 triangles · clock 20.00 · haze

![slip](hud-names/slip.png)

*slip* · 236 draw calls · 477201 triangles · clock 20.00 · haze

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the road plate does not repeat the district
- ok: the slip covers under 9% of the screen and Savitri is introduced

### r-dawn

06:00 on the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=6&weather=clear&cam=-494,2.6,-180,2,2,60&mute=1&nosave=1`

![dawn](r-dawn/dawn.png)

*dawn* · 281 draw calls · 702736 triangles · clock 6.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-morning

09:00 at Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=9&weather=clear&cam=-34.4,5,49.1,35,-0.5,60&mute=1&nosave=1`

![morning](r-morning/morning.png)

*morning* · 364 draw calls · 1141353 triangles · clock 9.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-noon

12:30 on the promenade, on foot.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12.5&weather=clear&mute=1&nosave=1`

![noon](r-noon/noon.png)

*noon* · 282 draw calls · 990667 triangles · clock 12.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-noon-cst

Noon at CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![noon-cst](r-noon-cst/noon-cst.png)

*noon-cst* · 265 draw calls · 1114434 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### r-dusk

The sea at the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](r-dusk/gateway-dusk.png)

*gateway-dusk* · 228 draw calls · 805484 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-sea-night

The Gateway at night: floodlit arch, its plaza and the water.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=21&weather=clear&cam=295.6,7,521.5,260,2.8,55&mute=1&nosave=1`

![gateway-night](r-sea-night/gateway-night.png)

*gateway-night* · 187 draw calls · 628439 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-rain-night

Wet road with traffic at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](r-rain-night/rain-night.png)

*rain-night* · 383 draw calls · 973266 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-rain-drive

A sedan in rain at Flora.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](r-rain-drive/rain-drive.png)

*rain-drive* · 248 draw calls · 1082753 triangles · clock 20.50 · rain

Player at end: mode driving, (-18.8, -3.08), 20.1 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-noon

Storm at noon on the Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm-noon](r-storm-noon/storm-noon.png)

*storm-noon* · 196 draw calls · 826994 triangles · clock 12.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-foot-lamp

The player on foot at night under a street lamp.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22&weather=clear&mute=1&nosave=1`

![foot-lamp](r-foot-lamp/foot-lamp.png)

*foot-lamp* · 312 draw calls · 1017277 triangles · clock 22.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-drive-night

Headlights on a dry road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&veh=taxi&time=22&weather=clear&mute=1&nosave=1`

![drive-night](r-drive-night/drive-night.png)

*drive-night* · 330 draw calls · 967439 triangles · clock 22.00 · clear

Player at end: mode driving, (-480.13, -224.28), 25 km/h, health 100, wanted 0, on Marine Drive.

### r-explosion

An explosion at 0.1, 0.5 and 1.5 s, close up, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=17.6&weather=clear&manual=1&traffic=0&cam=-474,2.4,-60,0,2,60&mute=1&nosave=1`

![boom-early](r-explosion/boom-early.png)

*boom-early* · 264 draw calls · 576516 triangles · clock 17.60 · clear

![boom-mid](r-explosion/boom-mid.png)

*boom-mid* · 269 draw calls · 627536 triangles · clock 17.60 · clear

![boom-smoke](r-explosion/boom-smoke.png)

*boom-smoke* · 281 draw calls · 679484 triangles · clock 17.60 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-effects

Every small effect in a row: blood, dust, debris, sparks, fire, muzzle flash, decals.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&manual=1&traffic=0&cam=-474,1.4,-61,0,-6,60&mute=1&nosave=1`

![effects](r-effects/effects.png)

*effects* · 292 draw calls · 595196 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-wall

Bullet holes on a wall, 2.5 m from it, in daylight.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=11&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![wall](r-wall/wall.png)

*wall* · 160 draw calls · 699311 triangles · clock 11.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-programs

Every shader program alive, with the objects that use it.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=21&weather=rain&mute=1&nosave=1`

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-night

Storm at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-night/before.png)

*before* · 180 draw calls · 455373 triangles · clock 23.00 · storm

![flash](r-storm-night/flash.png)

*flash* · 242 draw calls · 957004 triangles · clock 23.00 · storm

![after](r-storm-night/after.png)

*after* · 243 draw calls · 963410 triangles · clock 23.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-storm-sea

Storm over the bay at night: before a lightning strike, at its peak and just after, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=23&weather=storm&manual=1&mute=1&nosave=1`

![before](r-storm-sea/before.png)

*before* · 263 draw calls · 556638 triangles · clock 23.00 · storm

![flash](r-storm-sea/flash.png)

*flash* · 302 draw calls · 872109 triangles · clock 23.00 · storm

![after](r-storm-sea/after.png)

*after* · 303 draw calls · 877975 triangles · clock 23.00 · storm

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-tracers

Rifle fire crossing in front of the camera and from beside it, at dusk, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=haze&manual=1&traffic=0&mute=1&nosave=1`

![tracers](r-tracers/tracers.png)

*tracers* · 225 draw calls · 893851 triangles · clock 19.50 · haze

![tracers-2](r-tracers/tracers-2.png)

*tracers-2* · 187 draw calls · 786318 triangles · clock 19.50 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-explosion-night

The same explosion at night, where exposure is highest.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&manual=1&traffic=0&cam=-474,2.4,-54,0,2,60&mute=1&nosave=1`

![night-flash](r-explosion-night/night-flash.png)

*night-flash* · 292 draw calls · 615589 triangles · clock 21.50 · clear

![night-early](r-explosion-night/night-early.png)

*night-early* · 295 draw calls · 654110 triangles · clock 21.50 · clear

![night-mid](r-explosion-night/night-mid.png)

*night-mid* · 299 draw calls · 668503 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-close-day

Player close up by day: skin, cloth, contact shade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=9.5&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![face](r-close-day/face.png)

*face* · 151 draw calls · 334696 triangles · clock 9.50 · clear

![back](r-close-day/back.png)

*back* · 122 draw calls · 307912 triangles · clock 9.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-cars-street

Paint and glass in a street by day: the reflected skyline.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=taxi&time=10&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![car](r-cars-street/car.png)

*car* · 321 draw calls · 826848 triangles · clock 10.00 · clear

Player at end: mode driving, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 270 draw calls · 951575 triangles · clock 18.31 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 184 draw calls · 748715 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 274 draw calls · 1065663 triangles · clock 19.17 · haze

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

*strip-walk* · 227 draw calls · 445590 triangles · clock 17.00 · clear

![strip-run](social-strips/strip-run.png)

*strip-run* · 273 draw calls · 950922 triangles · clock 17.00 · clear

![strip-old](social-strips/strip-old.png)

*strip-old* · 228 draw calls · 452822 triangles · clock 17.00 · clear

![strip-sari](social-strips/strip-sari.png)

*strip-sari* · 205 draw calls · 424536 triangles · clock 17.00 · clear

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

*talk-open* · 223 draw calls · 431984 triangles · clock 17.03 · clear

![talk-mid](social-talk/talk-mid.png)

*talk-mid* · 223 draw calls · 448556 triangles · clock 17.04 · clear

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

*threat* · 225 draw calls · 500776 triangles · clock 17.04 · clear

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

*chat* · 198 draw calls · 632429 triangles · clock 17.03 · clear

![rain](social-street/rain.png)

*rain* · 307 draw calls · 1001394 triangles · clock 17.17 · storm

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

Player at end: mode driving, (-472.22, -374.83), 0.5 km/h, health 100, wanted 0, on Marine Drive.

- ok: the sound ran all the way
- ok: the voice pool stays at six for the whole drive
- ok: the player's engine always has a voice
- ok: traffic is heard, three or more types, each with its own engine
- ok: the player's engine is always louder than any one in traffic
- ok: passing vehicles shift in pitch

### sound-events

Doors, walls, air brakes, fire: the right one-shot at the right moment.

URL: `/?seed=5&pos=marine_n&time=13&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-486.99, -246.48), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: door opens, door shuts, the engine is started
- ok: sliding along a wall grinds
- ok: the handbrake makes the tyres screech
- ok: the bus hisses: doors, then brakes when it stops
- ok: a burning car whistles and pings faster until it blows

### tr-local-ride

By keys: from the street through Churchgate's hall to the platform, in at a doorway, to Marine Lines, up the stairs and out.

URL: `/?manual=1&pos=churchgate&time=12&traffic=0&peds=0&weather=clear&mute=1&nosave=1`

![street](tr-local-ride/street.png)

*street* · 271 draw calls · 461812 triangles · clock 12.01 · clear

![concourse](tr-local-ride/concourse.png)

*concourse* · 230 draw calls · 694486 triangles · clock 12.15 · clear

![platform](tr-local-ride/platform.png)

*platform* · 298 draw calls · 1157859 triangles · clock 14.17 · clear

![riding](tr-local-ride/riding.png)

*riding* · 174 draw calls · 817262 triangles · clock 14.83 · clear

![marinelines-inside](tr-local-ride/marinelines-inside.png)

*marinelines-inside* · 139 draw calls · 1069343 triangles · clock 15.49 · clear

![marinelines-platform](tr-local-ride/marinelines-platform.png)

*marinelines-platform* · 159 draw calls · 1032299 triangles · clock 15.50 · clear

![marinelines-street](tr-local-ride/marinelines-street.png)

*marinelines-street* · 160 draw calls · 709683 triangles · clock 15.77 · clear

Player at end: mode foot, (-430.5, -661.55), 7.8 km/h, health 100, wanted 0, on Princess Street.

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

*entrance-day* · 147 draw calls · 334468 triangles · clock 12.01 · clear

![metro-concourse](tr-metro-ride/metro-concourse.png)

*metro-concourse* · 21 draw calls · 81095 triangles · clock 12.09 · clear

![metro-platform](tr-metro-ride/metro-platform.png)

*metro-platform* · 23 draw calls · 208892 triangles · clock 12.31 · clear

![metro-tunnel](tr-metro-ride/metro-tunnel.png)

*metro-tunnel* · 23 draw calls · 178762 triangles · clock 12.69 · clear

![metro-arrive](tr-metro-ride/metro-arrive.png)

*metro-arrive* · 23 draw calls · 207250 triangles · clock 12.98 · clear

![metro-street](tr-metro-ride/metro-street.png)

*metro-street* · 206 draw calls · 728743 triangles · clock 13.12 · clear

Player at end: mode foot, (16, 18), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: refused while wanted; E at the entrance goes down
- ok: the gate opens to a tap and a train comes
- ok: one stop, twenty rupees, up at that station's own entrance
- ok: events carry kind metro

### tr-metro-street-night

The five entrances: clear of the road, signs lit at night.

URL: `/?manual=1&pos=churchgate&time=21&traffic=0.3&peds=0.3&weather=clear&mute=1&nosave=1`

![night-cuffe](tr-metro-street-night/night-cuffe.png)

*night-cuffe* · 199 draw calls · 827169 triangles · clock 21.01 · clear

![night-vidhan](tr-metro-street-night/night-vidhan.png)

*night-vidhan* · 184 draw calls · 512184 triangles · clock 21.02 · clear

![night-churchgate](tr-metro-street-night/night-churchgate.png)

*night-churchgate* · 224 draw calls · 719937 triangles · clock 21.04 · clear

![night-hutatma](tr-metro-street-night/night-hutatma.png)

*night-hutatma* · 321 draw calls · 949604 triangles · clock 21.05 · clear

![night-csmt](tr-metro-street-night/night-csmt.png)

*night-csmt* · 374 draw calls · 1045710 triangles · clock 21.06 · clear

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

*cst-platform* · 239 draw calls · 865534 triangles · clock 17.01 · clear

Player at end: mode foot, (252.4, -506), 0 km/h, health 100, wanted 0, on plaza.

- ok: a walkable way from the street to the first CST platform

### view-map-overview

The whole map from above, north up.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=18&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![overview](view-map-overview/overview.png)

*overview* · 334 draw calls · 1260330 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 329 draw calls · 680868 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 297 draw calls · 1077893 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 379 draw calls · 970259 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 198 draw calls · 711842 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 356 draw calls · 1203832 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 226 draw calls · 970587 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 292 draw calls · 878478 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 371 draw calls · 1173522 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 269 draw calls · 939798 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 166 draw calls · 756386 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 254 draw calls · 1017861 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 241 draw calls · 1024875 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 277 draw calls · 819684 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 255 draw calls · 1198628 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 362 draw calls · 1092553 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 372 draw calls · 1046363 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-499,4.5,-330,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 137 draw calls · 590882 triangles · clock 22.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-causeway

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![w-causeway](w-causeway/w-causeway.png)

*w-causeway* · 254 draw calls · 1207684 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### w-bmc

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=19&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![w-bmc](w-bmc/w-bmc.png)

*w-bmc* · 287 draw calls · 868274 triangles · clock 19.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-storm

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=storm&cam=-476,2.2,60,352,2,62&mute=1&nosave=1`

![w-storm](w-storm/w-storm.png)

*w-storm* · 332 draw calls · 862809 triangles · clock 21.50 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-highcourt

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.6&weather=clear&cam=-178.9,6,77.3,82,4.8,62&mute=1&nosave=1`

![w-highcourt](w-highcourt/w-highcourt.png)

*w-highcourt* · 205 draw calls · 728884 triangles · clock 17.60 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.2&weather=clear&cam=438,34,-480,62,-12,62&mute=1&nosave=1`

![w-docks](w-docks/w-docks.png)

*w-docks* · 106 draw calls · 390105 triangles · clock 18.20 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=18.4&weather=clear&cam=-290,14,-150,350,-8,62&mute=1&nosave=1`

![w-rail](w-rail/w-rail.png)

*w-rail* · 274 draw calls · 941263 triangles · clock 18.40 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-taj

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=19.3&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![w-taj](w-taj/w-taj.png)

*w-taj* · 307 draw calls · 972776 triangles · clock 19.30 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-gateway

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.6&weather=clear&cam=142.1,3,522,105,8,62&mute=1&nosave=1`

![w-gateway](w-gateway/w-gateway.png)

*w-gateway* · 212 draw calls · 985633 triangles · clock 18.60 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-play

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=rain&mute=1&nosave=1`

![w-play](w-play/w-play.png)

*w-play* · 236 draw calls · 1007995 triangles · clock 19.50 · rain

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: spawn points, surfaces, edges and landmarks are registered

### w-low

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=27.8&weather=clear&q=low&mute=1&nosave=1`

![w-low](w-low/w-low.png)

*w-low* · 242 draw calls · 944353 triangles · clock 3.80 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-med

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.3&weather=clear&q=med&mute=1&nosave=1`

![w-med](w-med/w-med.png)

*w-med* · 352 draw calls · 1176558 triangles · clock 17.30 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-day](c2-causeway-day/c2-causeway-day.png)

*c2-causeway-day* · 241 draw calls · 1113533 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=39,1.7,540,270,3,60&mute=1&nosave=1`

![c2-causeway-shop](c2-causeway-shop/c2-causeway-shop.png)

*c2-causeway-shop* · 214 draw calls · 974729 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-night](c2-causeway-night/c2-causeway-night.png)

*c2-causeway-night* · 204 draw calls · 1010279 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-dn-road

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=62,1.75,-118,28,4,64&mute=1&nosave=1`

![c2-dn-road](c2-dn-road/c2-dn-road.png)

*c2-dn-road* · 331 draw calls · 1186749 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-fort-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-60,1.7,-14,350,4,62&mute=1&nosave=1`

![c2-fort-shop](c2-fort-shop/c2-fort-shop.png)

*c2-fort-shop* · 390 draw calls · 1220444 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-marine

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-484,3,60,30,6,62&mute=1&nosave=1`

![c2-marine](c2-marine/c2-marine.png)

*c2-marine* · 374 draw calls · 1097215 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-wankhede

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-500,4,-250,30,5,64&mute=1&nosave=1`

![c2-wankhede](c2-wankhede/c2-wankhede.png)

*c2-wankhede* · 332 draw calls · 1101330 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-oval

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=12&weather=clear&cam=-215,2.2,200,30,-2,64&mute=1&nosave=1`

![c2-oval](c2-oval/c2-oval.png)

*c2-oval* · 335 draw calls · 912048 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### c2-churchgate-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![c2-churchgate-rail](c2-churchgate-rail/c2-churchgate-rail.png)

*c2-churchgate-rail* · 311 draw calls · 1071406 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-cst-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=262,2.9,-505,0,-2,66&mute=1&nosave=1`

![c2-cst-rail](c2-cst-rail/c2-cst-rail.png)

*c2-cst-rail* · 216 draw calls · 958915 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c2-docks](c2-docks/c2-docks.png)

*c2-docks* · 83 draw calls · 267162 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c2-regal

URL: `/?seed=1947&freeze=1&hud=0&pos=regal&time=12&weather=clear&cam=32,7,440,0,-12,64&mute=1&nosave=1`

![c2-regal](c2-regal/c2-regal.png)

*c2-regal* · 452 draw calls · 1310618 triangles · clock 12.00 · clear

Player at end: mode foot, (29.5, 371.92), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### c2-jetty

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=206,4.5,496,60,-10,66&mute=1&nosave=1`

![c2-jetty](c2-jetty/c2-jetty.png)

*c2-jetty* · 159 draw calls · 699183 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-690,4,-862,200,-8,64&mute=1&nosave=1`

![c2-chowpatty](c2-chowpatty/c2-chowpatty.png)

*c2-chowpatty* · 236 draw calls · 636818 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-bazaar

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=16&weather=clear&cam=40.5,1.7,556,215,-4,64&mute=1&nosave=1`

![c2-bazaar](c2-bazaar/c2-bazaar.png)

*c2-bazaar* · 227 draw calls · 911415 triangles · clock 16.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-jetty-close

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=213,2.4,506,75,-10,64&mute=1&nosave=1`

![c2-jetty-close](c2-jetty-close/c2-jetty-close.png)

*c2-jetty-close* · 109 draw calls · 532782 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-wet

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=rain&cam=-489,2,-120,350,-4,62&mute=1&nosave=1`

![c2-wet](c2-wet/c2-wet.png)

*c2-wet* · 330 draw calls · 799545 triangles · clock 20.50 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-sea

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=216,9,520,95,-6,62&mute=1&nosave=1`

![c2-sea](c2-sea/c2-sea.png)

*c2-sea* · 108 draw calls · 441443 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-vadapav

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=45.6,1.75,-130.4,113,-6,58&mute=1&nosave=1`

![c2-vadapav](c2-vadapav/c2-vadapav.png)

*c2-vadapav* · 179 draw calls · 1006894 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-spawn

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&mute=1&nosave=1`

![c2-spawn](c2-spawn/c2-spawn.png)

*c2-spawn* · 238 draw calls · 1014026 triangles · clock 12.00 · clear

![c2-spawn-b](c2-spawn/c2-spawn-b.png)

*c2-spawn-b* · 191 draw calls · 852171 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c3-sea-top

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-900,320,-100,180,-60,60&mute=1&nosave=1`

![c3-sea-top](c3-sea-top/c3-sea-top.png)

*c3-sea-top* · 65 draw calls · 248665 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-oval-top

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-215,190,140,0,-75,60&mute=1&nosave=1`

![c3-oval-top](c3-oval-top/c3-oval-top.png)

*c3-oval-top* · 100 draw calls · 514574 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c3-ballard

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=362,14,-392,330,-14,64&mute=1&nosave=1`

![c3-ballard](c3-ballard/c3-ballard.png)

*c3-ballard* · 334 draw calls · 1032507 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-ships

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=640,14,-640,300,-3,62&mute=1&nosave=1`

![c3-ships](c3-ships/c3-ships.png)

*c3-ships* · 210 draw calls · 412662 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-dock-night

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=21&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c3-dock-night](c3-dock-night/c3-dock-night.png)

*c3-dock-night* · 106 draw calls · 356700 triangles · clock 21.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c3-marine-lanes

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-500,60,-60,20,-35,62&mute=1&nosave=1`

![c3-marine-lanes](c3-marine-lanes/c3-marine-lanes.png)

*c3-marine-lanes* · 349 draw calls · 1050866 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c3-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c3-causeway-night](c3-causeway-night/c3-causeway-night.png)

*c3-causeway-night* · 247 draw calls · 1171578 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c4-overview

The whole map by day: lane grid, varied blocks, natural shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![c4-overview](c4-overview/c4-overview.png)

*c4-overview* · 324 draw calls · 1236787 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-girgaon-top

Girgaon blocks from the air.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=10&weather=clear&cam=-330,200,-640,20,-45,60&mute=1&nosave=1`

![c4-girgaon-top](c4-girgaon-top/c4-girgaon-top.png)

*c4-girgaon-top* · 186 draw calls · 528620 triangles · clock 10.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c4-colaba-shore

Colaba west shore: rocks, mud and mangroves.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=15&weather=clear&cam=-420,120,760,60,-28,62&mute=1&nosave=1`

![c4-colaba-shore](c4-colaba-shore/c4-colaba-shore.png)

*c4-colaba-shore* · 234 draw calls · 571241 triangles · clock 15.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c4-gateway-dusk

Sea off the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320,9,517,280,0,55&mute=1&nosave=1`

![c4-gateway-dusk](c4-gateway-dusk/c4-gateway-dusk.png)

*c4-gateway-dusk* · 265 draw calls · 1033578 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c4-rail

Railway corridor from a bridge.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,7,-160,355,-8,62&mute=1&nosave=1`

![c4-rail](c4-rail/c4-rail.png)

*c4-rail* · 305 draw calls · 1166216 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-junction

Junction aprons and markings.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-262,17,-52,75,-34,62&mute=1&nosave=1`

![c4-junction](c4-junction/c4-junction.png)

*c4-junction* · 284 draw calls · 1098193 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-trees

Street trees and median planting at eye level.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine&time=12&weather=clear&cam=-479,2.4,-60,40,4,62&mute=1&nosave=1`

![c4-trees](c4-trees/c4-trees.png)

*c4-trees* · 407 draw calls · 1193913 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c4-forecourt

CST side forecourt that held a lone tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=13.5&weather=clear&cam=330,9,-395,200,-10,62&mute=1&nosave=1`

![c4-forecourt](c4-forecourt/c4-forecourt.png)

*c4-forecourt* · 356 draw calls · 1321042 triangles · clock 13.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c4-train-window-cut

Eye of a passenger in the cutting: banks and city, not a wall.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-414,-3.5,-694,61,6,62&mute=1&nosave=1`

![c4-train-window-cut](c4-train-window-cut/c4-train-window-cut.png)

*c4-train-window-cut* · 224 draw calls · 949864 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-train-window-flat

Passenger eye on the level, looking across the fence.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-300,2.5,-440,60,3,62&mute=1&nosave=1`

![c4-train-window-flat](c4-train-window-flat/c4-train-window-flat.png)

*c4-train-window-flat* · 300 draw calls · 1002544 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c4-train-window-ramp

Passenger eye where the line drops into the cutting.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-350,-2,-584,40,5,62&mute=1&nosave=1`

![c4-train-window-ramp](c4-train-window-ramp/c4-train-window-ramp.png)

*c4-train-window-ramp* · 270 draw calls · 704384 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c5-marine-row

No two alike: the Marine Drive frontage from the bay.

URL: `/?seed=1947&freeze=1&hud=0&cam=-640,34,-130,95,-8,55&time=16&mute=1&nosave=1`

![c5-marine-row](c5-marine-row/c5-marine-row.png)

*c5-marine-row* · 239 draw calls · 677536 triangles · clock 16.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### c5-azad

Azad Maidan at eye level: railings, trees, goal posts, varied fronts behind.

URL: `/?seed=1947&freeze=1&hud=0&cam=-60,3,-420,250,4,60&time=10&mute=1&nosave=1`

![c5-azad](c5-azad/c5-azad.png)

*c5-azad* · 227 draw calls · 920271 triangles · clock 10.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### c5-shops-3am

Causeway after closing time: a few lit shops only.

URL: `/?seed=1947&freeze=1&hud=0&cam=46,2.6,470,170,2,60&time=3&mute=1&nosave=1`

![c5-shops-3am](c5-shops-3am/c5-shops-3am.png)

*c5-shops-3am* · 181 draw calls · 688273 triangles · clock 3.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### in-cafe-noon

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&mute=1`

![in-cafe-noon](in-cafe-noon/in-cafe-noon.png)

*in-cafe-noon* · 28 draw calls · 164000 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-3am

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=3&weather=clear&nosave=1&mute=1`

![in-cafe-3am](in-cafe-3am/in-cafe-3am.png)

*in-cafe-3am* · 28 draw calls · 164000 triangles · clock 3.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-storm

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=14&weather=storm&nosave=1&mute=1`

![in-cafe-storm](in-cafe-storm/in-cafe-storm.png)

*in-cafe-storm* · 28 draw calls · 164000 triangles · clock 14.00 · storm

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-counter

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&cam=4001.5,1.75,1.5,285,-6,62&mute=1`

![in-cafe-counter](in-cafe-counter/in-cafe-counter.png)

*in-cafe-counter* · 25 draw calls · 311378 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-cafe-tables

Irani café, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=cafe&time=12&weather=clear&nosave=1&cam=3995,2.1,5.6,40,-10,65&mute=1`

![in-cafe-tables](in-cafe-tables/in-cafe-tables.png)

*in-cafe-tables* · 29 draw calls · 169960 triangles · clock 12.00 · clear

Player at end: mode foot, (3999.1, 2.9), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-cafe

Irani café: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-cafe-street](door-cafe/door-cafe-street.png)

*door-cafe-street* · 140 draw calls · 719615 triangles · clock 16.00 · clear

![door-cafe-walk](door-cafe/door-cafe-walk.png)

*door-cafe-walk* · 23 draw calls · 138992 triangles · clock 16.00 · clear

![door-cafe-out](door-cafe/door-cafe-out.png)

*door-cafe-out* · 312 draw calls · 1033634 triangles · clock 16.00 · clear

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

*in-library-noon* · 28 draw calls · 150648 triangles · clock 12.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-3am

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=3&weather=clear&nosave=1&mute=1`

![in-library-3am](in-library-3am/in-library-3am.png)

*in-library-3am* · 28 draw calls · 150648 triangles · clock 3.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-storm

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=14&weather=storm&nosave=1&mute=1`

![in-library-storm](in-library-storm/in-library-storm.png)

*in-library-storm* · 28 draw calls · 150648 triangles · clock 14.00 · storm

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-library-tables

Asiatic Library reading room, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=library&time=12&weather=clear&nosave=1&cam=4225,2.8,11.5,325,-6,65&mute=1`

![in-library-tables](in-library-tables/in-library-tables.png)

*in-library-tables* · 28 draw calls · 150648 triangles · clock 12.00 · clear

Player at end: mode foot, (4220, 9.2), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-library

Asiatic Library reading room: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-library-street](door-library/door-library-street.png)

*door-library-street* · 139 draw calls · 568205 triangles · clock 16.00 · clear

![door-library-walk](door-library/door-library-walk.png)

*door-library-walk* · 27 draw calls · 144688 triangles · clock 16.00 · clear

![door-library-out](door-library/door-library-out.png)

*door-library-out* · 215 draw calls · 890541 triangles · clock 16.00 · clear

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

*in-museum-noon* · 16 draw calls · 77486 triangles · clock 12.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-3am

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=3&weather=clear&nosave=1&mute=1`

![in-museum-3am](in-museum-3am/in-museum-3am.png)

*in-museum-3am* · 16 draw calls · 77486 triangles · clock 3.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-storm

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=14&weather=storm&nosave=1&mute=1`

![in-museum-storm](in-museum-storm/in-museum-storm.png)

*in-museum-storm* · 16 draw calls · 77486 triangles · clock 14.00 · storm

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-museum-hall

Museum hall, Kala Ghoda, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=museum&time=12&weather=clear&nosave=1&cam=4447,2.6,8.6,322,-6,68&mute=1`

![in-museum-hall](in-museum-hall/in-museum-hall.png)

*in-museum-hall* · 16 draw calls · 77486 triangles · clock 12.00 · clear

Player at end: mode foot, (4440, 6.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-museum

Museum hall, Kala Ghoda: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-museum-street](door-museum/door-museum-street.png)

*door-museum-street* · 140 draw calls · 709732 triangles · clock 16.00 · clear

![door-museum-walk](door-museum/door-museum-walk.png)

*door-museum-walk* · 16 draw calls · 77486 triangles · clock 16.00 · clear

![door-museum-out](door-museum/door-museum-out.png)

*door-museum-out* · 418 draw calls · 1213875 triangles · clock 16.00 · clear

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

*in-aquarium-noon* · 35 draw calls · 153156 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-3am

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=3&weather=clear&nosave=1&mute=1`

![in-aquarium-3am](in-aquarium-3am/in-aquarium-3am.png)

*in-aquarium-3am* · 35 draw calls · 153156 triangles · clock 3.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-hall

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4656,2.2,7,40,-5,68&mute=1`

![in-aquarium-hall](in-aquarium-hall/in-aquarium-hall.png)

*in-aquarium-hall* · 34 draw calls · 118196 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-aquarium-street

Marine Drive Aquarium: street door, prompt, in, walk, out again.

URL: `/?seed=1947&freeze=1&hud=1&time=16&weather=clear&traffic=0.3&peds=0.3&nosave=1&mute=1`

![door-aquarium-street](door-aquarium-street/door-aquarium-street.png)

*door-aquarium-street* · 267 draw calls · 899335 triangles · clock 16.00 · clear

![door-aquarium-walk](door-aquarium-street/door-aquarium-walk.png)

*door-aquarium-walk* · 35 draw calls · 205268 triangles · clock 16.00 · clear

![door-aquarium-out](door-aquarium-street/door-aquarium-out.png)

*door-aquarium-out* · 235 draw calls · 594652 triangles · clock 16.00 · clear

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

*in-aquarium-west* · 34 draw calls · 170308 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-east

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4658.5,1.7,2,85,-2,75&mute=1`

![in-aquarium-east](in-aquarium-east/in-aquarium-east.png)

*in-aquarium-east* · 33 draw calls · 164348 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### in-aquarium-sea

Marine Drive Aquarium, inside.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&cam=4660,1.7,-3.5,0,3,75&mute=1`

![in-aquarium-sea](in-aquarium-sea/in-aquarium-sea.png)

*in-aquarium-sea* · 33 draw calls · 177672 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, only the room is drawn

### door-aquarium-front

The aquarium door seen from the carriageway.

URL: `/?seed=1947&freeze=1&hud=0&time=19&weather=clear&traffic=0&peds=0.3&nosave=1&cam=-468,2.6,-560,78,3,60&mute=1`

![door-aquarium-front](door-aquarium-front/door-aquarium-front.png)

*door-aquarium-front* · 246 draw calls · 734109 triangles · clock 19.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the door stands on the land side pavement

### in-aquarium-fish-move

Marine Drive Aquarium: fish change place over two seconds and stay behind the glass.

URL: `/?seed=1947&freeze=1&hud=0&inside=aquarium&time=12&weather=clear&nosave=1&mute=1`

![in-aquarium-fish-a](in-aquarium-fish-move/in-aquarium-fish-a.png)

*in-aquarium-fish-a* · 35 draw calls · 153156 triangles · clock 12.00 · clear

![in-aquarium-fish-b](in-aquarium-fish-move/in-aquarium-fish-b.png)

*in-aquarium-fish-b* · 35 draw calls · 153156 triangles · clock 12.00 · clear

Player at end: mode foot, (4660, 9.6), 0 km/h, health 100, wanted 0, on plaza.

- ok: inside, with plaques and seats
- ok: every kind of fish has moved, and the swimmers by more than 15 cm
- ok: all of them inside a tank
- ok: no errors


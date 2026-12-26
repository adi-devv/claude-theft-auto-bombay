# Capture index — captures/round-2

- Captured: 2026-12-26T19:20:51.210Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 202, failed gates: 6
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| garage-day | drive | 556 | 1021088 | stepped | – | 0.543 | 18 | 0 | 0 | pass |
| garage-new | drive | 556 | 863464 | stepped | – | 0.401 | 11 | 0 | 0 | pass |
| handling-auto | drive | 552 | 85880 | 125 | 8.1 | 0.179 | 8 | 0 | 0 | pass |
| handling-taxi | drive | 552 | 102966 | 125 | 9 | 0.182 | 8 | 0 | 0 | pass |
| handling-bus | drive | 552 | 95406 | 125 | 8.1 | 0.131 | 8 | 0 | 0 | pass |
| handling-scooter | drive | 552 | 67708 | 125 | 8.1 | 0.151 | 8 | 0 | 0 | pass |
| handling-bike | drive | 552 | 69204 | 125 | 8.1 | 0.146 | 8 | 0 | 0 | pass |
| handling-hatch | drive | 552 | 99958 | 125 | 8.1 | 0.158 | 8 | 0 | 0 | pass |
| handling-sedan | drive | 552 | 100162 | 125 | 8.1 | 0.153 | 8 | 0 | 0 | pass |
| handling-suv | drive | 552 | 101190 | 125 | 8.1 | 0.153 | 8 | 0 | 0 | pass |
| handling-sports | drive | 552 | 83518 | 125 | 8.1 | 0.16 | 8 | 0 | 0 | pass |
| handling-police | drive | 552 | 101726 | 125 | 8.1 | 0.157 | 8 | 0 | 0 | pass |
| handling-van | drive | 552 | 95974 | 125 | 8.1 | 0.12 | 8 | 0 | 0 | pass |
| handling-sedan2 | drive | 552 | 102574 | 125 | 8.1 | 0.148 | 8 | 0 | 0 | pass |
| handling-sedan3 | drive | 552 | 100618 | 125 | 8.1 | 0.162 | 8 | 0 | 0 | pass |
| handling-sports2 | drive | 552 | 104428 | 125 | 8.1 | 0.159 | 8 | 0 | 0 | pass |
| handling-sports3 | drive | 552 | 99520 | 125 | 8.1 | 0.16 | 8 | 0 | 0 | pass |
| enter-exit | drive | 555 | 578737 | stepped | – | 0.098 | 8 | 0 | 0 | pass |
| pull-out | drive | 555 | 571765 | stepped | – | 0.196 | 8 | 2 | 0 | pass |
| bail-out | drive | 555 | 663696 | stepped | – | 0.196 | 8 | 0 | 0 | pass |
| on-foot | drive | 555 | 48454 | 125 | 8.1 | 0.214 | 7 | 0 | 0 | pass |
| crash-and-burn | drive | 555 | 98614 | stepped | – | 0.075 | 8 | 0 | 0 | pass |
| breakable | drive | 555 | 83534 | stepped | – | 0.18 | 8 | 0 | 0 | pass |
| chase-cams | drive | 556 | 622857 | stepped | – | 0.107 | 8 | 0 | 0 | pass |
| headlights-night | drive | 556 | 709905 | stepped | – | 0.387 | 12 | 0 | 0 | pass |
| boat-gateway | drive | 554 | 823270 | stepped | – | 0.15 | 8 | 0 | 0 | pass |
| fleet-perf | drive | 99 | 1224046 | 125 | 8.1 | 0.682 | 35 | 0 | 0 | pass |
| play-default-start | integ | 300 | 1330222 | 125 | 16 | 1.98 | 27 | 90 | 0 | pass |
| play-walk-promenade | integ | 555 | 1346511 | 125 | 16.1 | 1.726 | 27 | 90 | 0 | pass |
| play-drive-taxi-night | integ | 265 | 1313023 | 125 | 16 | 1.747 | 27 | 66 | 0 | pass |
| play-drive-rain | integ | 233 | 1233213 | 62.5 | 23.2 | 1.92 | 27 | 66 | 0 | pass |
| play-police-siren | integ | 565 | 1389942 | 125 | 16 | 1.649 | 24 | 85 | 0 | pass |
| play-storm-causeway | integ | 246 | 715667 | 64.5 | 16.1 | 1.364 | 19 | 45 | 0 | pass |
| lm-malabar-day | landmarks | 136 | 534758 | 123.5 | 24.6 | 2.25 | 23 | 67 | 0 | pass |
| lm-malabar-night | landmarks | 172 | 666246 | 125 | 32 | 2.448 | 27 | 89 | 0 | pass |
| lm-malabar-chowpatty-day | landmarks | 81 | 347812 | 125 | 16 | 1.971 | 16 | 63 | 0 | pass |
| lm-malabar-chowpatty-night | landmarks | 93 | 352414 | 125 | 16 | 2.277 | 18 | 59 | 0 | pass |
| lm-nariman-day | landmarks | 193 | 949819 | 123.5 | 24.3 | 1.906 | 27 | 64 | 0 | pass |
| lm-nariman-night | landmarks | 220 | 996549 | 125 | 24 | 2.623 | 27 | 90 | 0 | pass |
| lm-churchgate-day | landmarks | 314 | 941785 | 125 | 24 | 2.242 | 18 | 76 | 0 | pass |
| lm-churchgate-night | landmarks | 350 | 949677 | 125 | 23.9 | 2.214 | 18 | 64 | 0 | pass |
| lm-kalaghoda-day | landmarks | 263 | 921734 | 125 | 24.1 | 2.343 | 20 | 74 | 0 | pass |
| lm-kalaghoda-night | landmarks | 305 | 1010234 | 123.5 | 24.1 | 2.354 | 23 | 75 | 0 | pass |
| lm-regal-day | landmarks | 213 | 1090205 | 125 | 64.1 | 2.81 | 27 | 81 | 0 | pass |
| lm-regal-night | landmarks | 235 | 1144003 | 125 | 32 | 2.726 | 27 | 82 | 0 | pass |
| lm-flora-day | landmarks | 326 | 1313416 | 125 | 72.2 | 2.433 | 25 | 79 | 0 | pass |
| lm-flora-night | landmarks | 355 | 1450565 | 122 | 24.5 | 2.761 | 27 | 79 | 0 | pass |
| lm-wankhede-day | landmarks | 310 | 1557128 | 125 | 24 | 1.875 | 27 | 65 | 0 | pass |
| lm-wankhede-night | landmarks | 341 | 1678896 | 125 | 71.6 | 2.067 | 27 | 88 | 0 | pass |
| lm-university-day | landmarks | 232 | 754516 | 125 | 81.5 | 1.784 | 9 | 74 | 0 | pass |
| lm-university-night | landmarks | 250 | 712724 | 125 | 16.1 | 1.646 | 12 | 38 | 0 | pass |
| lm-horniman-day | landmarks | 153 | 644996 | 125 | 16.1 | 2.761 | 15 | 81 | 0 | pass |
| lm-horniman-dusk | landmarks | 199 | 815228 | 125 | 24.1 | 2.249 | 18 | 80 | 0 | pass |
| lm-gateway-day | landmarks | 261 | 1070766 | 125 | 16.1 | 2.174 | 16 | 65 | 0 | pass |
| lm-gateway-night | landmarks | 281 | 1092650 | 125 | 71.6 | 2.48 | 16 | 74 | 0 | pass |
| lm-crawford-day | landmarks | 255 | 706841 | 125 | 16.1 | 2.103 | 21 | 58 | 0 | pass |
| lm-crawford-night | landmarks | 285 | 801115 | 125 | 32 | 2.33 | 23 | 51 | 0 | pass |
| lm-ballard-day | landmarks | 169 | 765829 | 125 | 24.1 | 2.454 | 21 | 52 | 0 | pass |
| lm-ballard-night | landmarks | 182 | 788697 | 125 | 24 | 2.509 | 24 | 50 | 0 | pass |
| lm-eros-day | landmarks | 197 | 1313585 | 123.5 | 23.9 | 2.964 | 26 | 126 | 0 | pass |
| lm-eros-night | landmarks | 213 | 1220617 | 125 | 23.9 | 2.578 | 27 | 65 | 0 | pass |
| lm-cst-day | landmarks | 223 | 800072 | 125 | 31.9 | 2.322 | 20 | 75 | 0 | pass |
| lm-cst-night | landmarks | 246 | 968260 | 125 | 24.1 | 2.511 | 25 | 76 | 0 | pass |
| lm-highcourt-day | landmarks | 259 | 998011 | 125 | 16.4 | 2.683 | 16 | 127 | 0 | pass |
| lm-highcourt-night | landmarks | 265 | 933523 | 125 | 23.9 | 2.173 | 17 | 47 | 0 | pass |
| lm-soona-day | landmarks | 335 | 1067571 | 125 | 19.9 | 2.296 | 23 | 77 | 0 | pass |
| lm-soona-night | landmarks | 358 | 1104739 | 125 | 31.5 | 2.491 | 23 | 91 | 0 | pass |
| lm-wellington-day | landmarks | 319 | 1482398 | 123.5 | 32 | 2.464 | 27 | 90 | 0 | pass |
| soak-marine-drive | life | 558 | 1194860 | stepped | – | 1.273 | 27 | 86 | 0 | FAIL |
| soak-cst | life | 559 | 1281330 | stepped | – | 1.149 | 27 | 75 | 0 | FAIL |
| soak-causeway | life | 558 | 973231 | stepped | – | 1.139 | 26 | 69 | 0 | FAIL |
| soak-regal | life | 558 | 1573464 | stepped | – | 1.15 | 25 | 87 | 0 | FAIL |
| soak-noon-ballard | life | 555 | 985328 | stepped | – | 1.78 | 22 | 55 | 0 | pass |
| signals | life | 558 | 858820 | stepped | – | 1.016 | 26 | 79 | 0 | pass |
| roundabout | life | 558 | 1017630 | stepped | – | 1.11 | 25 | 89 | 0 | pass |
| peds-flee | life | 557 | 467420 | stepped | – | 1.512 | 13 | 110 | 0 | pass |
| ped-hurt | life | 557 | 1155591 | stepped | – | 1.62 | 27 | 75 | 0 | pass |
| wanted-arrest | life | 558 | 1488275 | stepped | – | 1.012 | 27 | 58 | 0 | pass |
| wanted-escape | life | 559 | 835280 | stepped | – | 0.907 | 22 | 74 | 0 | pass |
| wanted-lethal-3 | life | 558 | 1418512 | stepped | – | 1.722 | 27 | 103 | 0 | pass |
| wanted-lethal-4 | life | 558 | 1510316 | stepped | – | 2.099 | 27 | 100 | 0 | pass |
| wanted-lethal-5 | life | 558 | 1252697 | stepped | – | 1.933 | 27 | 96 | 0 | pass |
| wanted-2 | life | 558 | 1202986 | stepped | – | 1.385 | 27 | 97 | 0 | pass |
| small-hours | life | 559 | 475012 | stepped | – | 0.416 | 12 | 20 | 0 | pass |
| wanted-3 | life | 559 | 1567167 | stepped | – | 1.168 | 27 | 90 | 0 | pass |
| wanted-5 | life | 559 | 1347156 | stepped | – | 1.224 | 27 | 80 | 0 | pass |
| wanted-chase | life | 559 | 831394 | stepped | – | 1.58 | 27 | 80 | 0 | pass |
| cricket | life | 204 | 966460 | stepped | – | 0.878 | 17 | 115 | 0 | pass |
| gateway | life | 110 | 297514 | stepped | – | 1.058 | 12 | 67 | 0 | pass |
| trains | life | 270 | 714385 | stepped | – | 0.564 | 11 | 59 | 0 | pass |
| determinism-a | life | 556 | 1432919 | stepped | – | 1.321 | 27 | 90 | 0 | pass |
| determinism-b | life | 556 | 1432919 | stepped | – | 1.343 | 27 | 90 | 0 | pass |
| people-lineup | people | 552 | 581765 | stepped | – | 0.098 | 7 | 0 | 0 | pass |
| people-gaits | people | 552 | 485759 | stepped | – | 0.86 | 7 | 0 | 0 | pass |
| people-street | people | 263 | 1375362 | 125 | 16 | 1.813 | 27 | 84 | 0 | pass |
| people-crowd | people | 552 | 744487 | 125 | 16 | 1.101 | 13 | 72 | 0 | pass |
| people-street-night | people | 556 | 1492300 | 123.5 | 16.1 | 1.602 | 27 | 91 | 0 | pass |
| people-curves | people | 555 | 426053 | 126.6 | 8.1 | 0.213 | 7 | 0 | 0 | pass |
| people-sit | people | 555 | 1151994 | 125 | 8.1 | 1.407 | 19 | 89 | 0 | pass |
| people-driver | people | 558 | 309048 | 125 | 8.1 | 0.287 | 8 | 0 | 0 | pass |
| people-respawn-camera | people | 555 | 600284 | 125 | 8.1 | 0.39 | 7 | 16 | 0 | pass |
| people-boat | people | 557 | 171666 | 125 | 8.1 | 0.467 | 7 | 18 | 0 | pass |
| mission-m1_delivery-pass | play | 559 | 674167 | stepped | – | 0.201 | 8 | 0 | 0 | pass |
| mission-m2_chase-pass | play | 559 | 493384 | stepped | – | 0.19 | 7 | 0 | 0 | pass |
| mission-m3_tail-pass | play | 559 | 882579 | stepped | – | 0.153 | 8 | 0 | 0 | pass |
| mission-m4_heist-pass | play | 559 | 1040163 | stepped | – | 0.342 | 8 | 2 | 0 | pass |
| mission-m5_finale-pass | play | 559 | 491020 | stepped | – | 0.32 | 7 | 0 | 0 | pass |
| mission-m1_delivery-fail | play | 559 | 870502 | stepped | – | 0.083 | 8 | 0 | 0 | pass |
| mission-m2_chase-fail | play | 559 | 780578 | stepped | – | 0.212 | 7 | 0 | 0 | pass |
| mission-m3_tail-fail | play | 559 | 667572 | stepped | – | 0.195 | 9 | 0 | 0 | pass |
| mission-m4_heist-fail | play | 559 | 770591 | stepped | – | 0.486 | 9 | 1 | 0 | pass |
| mission-m5_finale-fail | play | 559 | 579468 | stepped | – | 0.27 | 7 | 0 | 0 | pass |
| combat-weapons | play | 560 | 725927 | stepped | – | 0.327 | 12 | 2 | 0 | pass |
| combat-shots-visual | play | 560 | 436875 | stepped | – | 0.451 | 7 | 0 | 0 | pass |
| pickups | play | 559 | 520727 | stepped | – | 0.363 | 7 | 0 | 0 | pass |
| shop-purchase | play | 556 | 503370 | stepped | – | 0.499 | 8 | 0 | 0 | pass |
| fare | play | 559 | 434231 | stepped | – | 0.342 | 8 | 1 | 0 | pass |
| race | play | 558 | 936241 | stepped | – | 0.188 | 8 | 0 | 0 | pass |
| races-routes | play | 559 | 350926 | stepped | – | 0.215 | 10 | 0 | 0 | pass |
| wasted | play | 559 | 626927 | stepped | – | 0.107 | 7 | 0 | 0 | pass |
| busted | play | 558 | 352595 | stepped | – | 0.191 | 7 | 0 | 0 | pass |
| save-load | play | 558 | 234909 | stepped | – | 0.998 | 7 | 0 | 0 | pass |
| hud-driving | play | 229 | 928210 | 123.5 | 16 | 1.906 | 27 | 83 | 0 | pass |
| hud-foot | play | 555 | 1543398 | 125 | 16.1 | 1.641 | 27 | 90 | 0 | pass |
| menus | play | 558 | 472516 | 125 | 8.1 | 1.431 | 12 | 89 | 0 | pass |
| title | play | 559 | 1453346 | 125 | 16.7 | 1.294 | 27 | 90 | 0 | pass |
| hud-hidden | play | 554 | 454485 | stepped | – | 1.326 | 12 | 88 | 0 | pass |
| audio-offline | play | 555 | 344648 | stepped | – | 0.367 | 7 | 0 | 0 | pass |
| driven-m1 | play | 559 | 1077226 | stepped | – | 0.837 | 24 | 35 | 0 | FAIL |
| driven-m3 | play | 559 | 708928 | stepped | – | 0.9 | 23 | 33 | 0 | FAIL |
| driven-yacht | play | 559 | 731445 | stepped | – | 0.962 | 10 | 9 | 0 | pass |
| respawn-all | play | 555 | 501892 | stepped | – | 0.073 | 7 | 0 | 0 | pass |
| vada-pav | play | 555 | 617795 | stepped | – | 0.884 | 7 | 0 | 0 | pass |
| combat-feel | play | 559 | 509453 | stepped | – | 0.089 | 7 | 0 | 0 | pass |
| marker-near | play | 556 | 637018 | stepped | – | 0.182 | 7 | 0 | 0 | pass |
| r-dawn | render | 304 | 977806 | 125 | 16 | 1.043 | 14 | 53 | 0 | pass |
| r-morning | render | 349 | 1437671 | 125 | 16.1 | 2.092 | 27 | 78 | 0 | pass |
| r-noon | render | 552 | 1469290 | 125 | 16 | 1.597 | 26 | 76 | 0 | pass |
| r-noon-cst | render | 237 | 799244 | 125 | 8.2 | 1.519 | 21 | 80 | 0 | pass |
| r-dusk | render | 259 | 951727 | 123.5 | 16.1 | 1.461 | 14 | 38 | 0 | pass |
| r-sea-night | render | 263 | 838447 | 123.5 | 16.1 | 1.339 | 11 | 64 | 0 | pass |
| r-rain-night | render | 330 | 1260101 | 65.4 | 16.1 | 1.568 | 26 | 60 | 0 | pass |
| r-rain-drive | render | 565 | 1160445 | 63.7 | 16.1 | 1.889 | 27 | 66 | 0 | pass |
| r-storm-noon | render | 556 | 955045 | 64.1 | 16.3 | 1.621 | 22 | 59 | 0 | pass |
| r-foot-lamp | render | 553 | 1454026 | 125 | 16 | 1.551 | 24 | 85 | 0 | pass |
| r-drive-night | render | 562 | 1362416 | 125 | 16 | 1.491 | 25 | 85 | 0 | pass |
| r-explosion | render | 292 | 712025 | stepped | – | 0.682 | 7 | 105 | 0 | pass |
| r-effects | render | 293 | 733799 | stepped | – | 1.552 | 7 | 90 | 0 | pass |
| r-wall | render | 554 | 389914 | stepped | – | 0.432 | 7 | 0 | 0 | pass |
| boot-default | smoke | 301 | 1542292 | 125 | 16 | 1.698 | 27 | 90 | 0 | pass |
| seeded-url | smoke | 557 | 343602 | 123.5 | 16.1 | 1.281 | 11 | 60 | 0 | pass |
| manual-determinism | smoke | 560 | 1360497 | stepped | – | 0.985 | 27 | 71 | 0 | pass |
| input-path | smoke | 559 | 907857 | 125 | 31.3 | 2.83 | 27 | 90 | 0 | pass |
| view-map-overview | views | 347 | 1964595 | 66.7 | 16.1 | 2.258 | 24 | 96 | 0 | pass |
| view-marine-drive-necklace | views | 313 | 867811 | 122 | 16.4 | 1.974 | 22 | 79 | 0 | pass |
| view-marine-drive-street | views | 270 | 1327142 | 125 | 16 | 1.771 | 27 | 86 | 0 | pass |
| view-marine-drive-rain | views | 301 | 1303841 | 63.7 | 16.2 | 1.766 | 25 | 60 | 0 | pass |
| view-gateway | views | 236 | 951727 | 125 | 16.1 | 1.392 | 12 | 38 | 0 | pass |
| view-taj | views | 323 | 1474428 | 125 | 16 | 2.019 | 27 | 90 | 0 | pass |
| view-cst | views | 222 | 912284 | 125 | 8.2 | 1.929 | 23 | 80 | 0 | pass |
| view-bmc | views | 265 | 1316541 | 125 | 16 | 2.007 | 27 | 71 | 0 | pass |
| view-flora | views | 306 | 1140662 | 125 | 16 | 2.158 | 27 | 77 | 0 | pass |
| view-rajabai | views | 232 | 1034572 | 125 | 15.9 | 1.87 | 20 | 117 | 0 | pass |
| view-horniman | views | 189 | 822349 | 125 | 16 | 1.612 | 22 | 83 | 0 | pass |
| view-kala-ghoda | views | 237 | 927481 | 65.8 | 16.1 | 1.614 | 15 | 60 | 0 | pass |
| view-churchgate | views | 207 | 1397231 | 125 | 16 | 1.955 | 27 | 75 | 0 | pass |
| view-crawford | views | 250 | 837850 | 125 | 15.9 | 2.075 | 25 | 67 | 0 | pass |
| view-causeway | views | 191 | 999132 | 125 | 16 | 1.863 | 21 | 75 | 0 | pass |
| view-ballard | views | 268 | 1047718 | 125 | 16.1 | 1.736 | 27 | 63 | 0 | pass |
| view-chowpatty | views | 378 | 1796230 | 125 | 16.1 | 2.668 | 27 | 85 | 0 | pass |
| view-malabar-backdrop | views | 112 | 569164 | 125 | 8.1 | 1.34 | 23 | 80 | 0 | pass |
| w-causeway | world | 191 | 999132 | 125 | 16 | 1.917 | 21 | 75 | 0 | pass |
| w-bmc | world | 259 | 1310005 | 125 | 15.9 | 1.924 | 27 | 70 | 0 | pass |
| w-storm | world | 301 | 1509015 | 64.1 | 16.1 | 2.02 | 27 | 73 | 0 | pass |
| w-highcourt | world | 214 | 791458 | 125 | 8.1 | 1.67 | 10 | 116 | 0 | pass |
| w-docks | world | 71 | 126857 | 126.6 | 8.1 | 0.822 | 7 | 0 | 0 | pass |
| w-rail | world | 243 | 844657 | 125 | 8.1 | 1.387 | 15 | 51 | 0 | pass |
| w-taj | world | 301 | 1461350 | 125 | 16 | 2.256 | 27 | 90 | 0 | pass |
| w-gateway | world | 178 | 626356 | 125 | 15.2 | 1.93 | 15 | 89 | 0 | pass |
| w-play | world | 230 | 1098438 | 63.7 | 23.1 | 1.887 | 27 | 63 | 0 | pass |
| w-low | world | 191 | 701564 | 125 | 8.2 | 1.022 | 13 | 36 | 0 | pass |
| w-med | world | 322 | 1201730 | 123.5 | 16.2 | 1.813 | 22 | 96 | 0 | pass |
| c2-causeway-day | world | 192 | 995469 | 125 | 16 | 1.84 | 18 | 72 | 0 | pass |
| c2-causeway-shop | world | 178 | 1090950 | 125 | 8.1 | 1.964 | 21 | 75 | 0 | pass |
| c2-causeway-night | world | 204 | 996763 | 123.5 | 16 | 1.815 | 18 | 71 | 0 | pass |
| c2-dn-road | world | 252 | 1051323 | 123.5 | 16 | 1.758 | 17 | 75 | 0 | pass |
| c2-fort-shop | world | 315 | 1433118 | 125 | 16.1 | 2.426 | 27 | 94 | 0 | pass |
| c2-marine | world | 343 | 1715578 | 125 | 16 | 1.86 | 27 | 90 | 0 | pass |
| c2-wankhede | world | 295 | 1464792 | 125 | 16 | 1.546 | 26 | 90 | 0 | pass |
| c2-oval | world | 319 | 1212323 | 125 | 16 | 2.031 | 17 | 121 | 0 | pass |
| c2-churchgate-rail | world | 248 | 902418 | 125 | 8.1 | 1.236 | 13 | 49 | 0 | pass |
| c2-cst-rail | world | 186 | 673653 | 125 | 8.1 | 1.321 | 16 | 34 | 0 | pass |
| c2-docks | world | 65 | 116422 | 126.6 | 8.1 | 0.779 | 7 | 0 | 0 | pass |
| c2-regal | world | 399 | 1301399 | 125 | 16 | 2.002 | 27 | 90 | 0 | pass |
| c2-jetty | world | 136 | 352222 | 125 | 8.1 | 1.374 | 10 | 51 | 0 | pass |
| c2-chowpatty | world | 174 | 490482 | 125 | 8.1 | 1.158 | 9 | 53 | 0 | pass |
| c2-bazaar | world | 199 | 1141625 | 125 | 16 | 2.193 | 24 | 68 | 0 | pass |
| c2-jetty-close | world | 79 | 235398 | 125 | 8.1 | 1.29 | 9 | 52 | 0 | pass |
| c2-wet | world | 263 | 1158885 | 65.4 | 16.3 | 1.843 | 20 | 73 | 0 | pass |
| c2-sea | world | 67 | 197020 | 125 | 8.1 | 1.367 | 11 | 54 | 0 | pass |
| c2-vadapav | world | 181 | 797306 | 125 | 8.2 | 1.934 | 18 | 74 | 0 | pass |
| c2-spawn | world | 192 | 969009 | 123.5 | 16.3 | 1.782 | 22 | 73 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 184 | seconds: 20; distanceM: 258.1; topKmh: 63.4; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.29; zeroTo100s: null |
| handling-auto | brake | 57 | seconds: 3.5; distanceM: 16.6; topKmh: 54.9; moved: true; modes: driving; fromKmh: 54.9; stopDistanceM: 15.7; stopSeconds: 2.1 |
| handling-auto | turn25 | 47 | seconds: 5; distanceM: 34.6; topKmh: 25.1; moved: true; modes: driving; yawRateDegS: 57.1; meanKmh: 24.9; radiusM: 6.9; maxRollDeg: 5.3 |
| handling-auto | slalom | 112 | seconds: 6.9; distanceM: 77; topKmh: 40.1; moved: true; modes: driving; maxRollDeg: 28.4; headingSwingDeg: 65.9; endKmh: 39.9 |
| handling-auto | provoked | 73 | seconds: 4.5; distanceM: 51; topKmh: 57.9; moved: true; modes: driving; yawRateDegS: 0.7; meanKmh: 24.8; radiusM: 549.3; maxRollDeg: 81.4 |
| handling-auto | handbrake | 25 | seconds: 1.5; distanceM: 18.5; topKmh: 59.3; moved: true; modes: driving; yawRateDegS: 130.6; meanKmh: 15.3; radiusM: 1.9; maxRollDeg: 5.8 |
| handling-auto | liftoff-power | 20 | seconds: 1.2; distanceM: 20.4; topKmh: 64.8; moved: true; modes: driving; yawRateDegS: 34.4; meanKmh: 58.3; radiusM: 27; maxRollDeg: 26.3 |
| handling-auto | liftoff | 25 | seconds: 1.5; distanceM: 21.7; topKmh: 55.8; moved: true; modes: driving; yawRateDegS: 11.5; meanKmh: 36.4; radiusM: 50.6; maxRollDeg: 81.4 |
| handling-taxi | accel | 110 | seconds: 11.9; distanceM: 178.9; topKmh: 87.2; moved: true; modes: driving; zeroTo40s: 3.6; zeroTo60s: 5.98; zeroTo100s: null |
| handling-taxi | brake | 56 | seconds: 3.4; distanceM: 19.8; topKmh: 59.1; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 18.8; stopSeconds: 2.25 |
| handling-taxi | turn40 | 46 | seconds: 4.9; distanceM: 54.3; topKmh: 40; moved: true; modes: driving; yawRateDegS: 35.9; meanKmh: 39.7; radiusM: 17.6; maxRollDeg: 7.2 |
| handling-taxi | slalom | 112 | seconds: 7; distanceM: 88.5; topKmh: 46; moved: true; modes: driving; maxRollDeg: 9.7; headingSwingDeg: 64.9; endKmh: 45 |
| handling-taxi | handbrake | 24 | seconds: 1.4; distanceM: 19.7; topKmh: 59.2; moved: true; modes: driving; yawRateDegS: 99.1; meanKmh: 26.8; radiusM: 4.3; maxRollDeg: 8.5 |
| handling-taxi | liftoff-power | 20 | seconds: 1.2; distanceM: 21.4; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 36; meanKmh: 62; radiusM: 27.5; maxRollDeg: 8.6 |
| handling-taxi | liftoff | 24 | seconds: 1.4; distanceM: 21.2; topKmh: 60.9; moved: true; modes: driving; yawRateDegS: 36.7; meanKmh: 44.5; radiusM: 19.3; maxRollDeg: 7.4 |
| handling-bus | accel | 183 | seconds: 19.9; distanceM: 202.3; topKmh: 58; moved: true; modes: driving; zeroTo40s: 9.58; zeroTo60s: null; zeroTo100s: null |
| handling-bus | brake | 57 | seconds: 3.5; distanceM: 27; topKmh: 54.6; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 27; stopSeconds: 3.5 |
| handling-bus | turn40 | 46 | seconds: 4.9; distanceM: 49.7; topKmh: 40; moved: true; modes: driving; yawRateDegS: 19; meanKmh: 33.8; radiusM: 28.3; maxRollDeg: 4.5 |
| handling-bus | slalom | 112 | seconds: 7; distanceM: 84.9; topKmh: 45; moved: true; modes: driving; maxRollDeg: 8.6; headingSwingDeg: 31.2; endKmh: 44.9 |
| handling-bus | handbrake | 24 | seconds: 1.5; distanceM: 21; topKmh: 59.3; moved: true; modes: driving; yawRateDegS: 20.4; meanKmh: 47.4; radiusM: 37; maxRollDeg: 7.8 |
| handling-bus | liftoff-power | 20 | seconds: 1.2; distanceM: 21.1; topKmh: 64.8; moved: true; modes: driving; yawRateDegS: 18.5; meanKmh: 62.4; radiusM: 53.7; maxRollDeg: 8.2 |
| handling-bus | liftoff | 25 | seconds: 1.5; distanceM: 22.7; topKmh: 61.5; moved: true; modes: driving; yawRateDegS: 18.9; meanKmh: 50.9; radiusM: 42.9; maxRollDeg: 6.5 |
| handling-scooter | accel | 110 | seconds: 12; distanceM: 173; topKmh: 76.5; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 6.11; zeroTo100s: null |
| handling-scooter | brake | 57 | seconds: 3.5; distanceM: 17; topKmh: 58.7; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.7; stopSeconds: 1.87 |
| handling-scooter | turn40 | 46 | seconds: 4.9; distanceM: 54.2; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 37.8; meanKmh: 40; radiusM: 16.8; maxRollDeg: 37.5 |
| handling-scooter | slalom | 113 | seconds: 7; distanceM: 87.1; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 40.5; headingSwingDeg: 47.6; endKmh: 44.9 |
| handling-scooter | handbrake | 25 | seconds: 1.5; distanceM: 19.5; topKmh: 59; moved: true; modes: driving; yawRateDegS: 77.9; meanKmh: 17.2; radiusM: 3.5; maxRollDeg: 33.9 |
| handling-scooter | liftoff-power | 20 | seconds: 1.2; distanceM: 21.1; topKmh: 65.1; moved: true; modes: driving; yawRateDegS: 21.1; meanKmh: 65; radiusM: 48.9; maxRollDeg: 42.2 |
| handling-scooter | liftoff | 25 | seconds: 1.5; distanceM: 23.7; topKmh: 65.2; moved: true; modes: driving; yawRateDegS: 31.9; meanKmh: 52; radiusM: 25.9; maxRollDeg: 43.8 |
| handling-bike | accel | 111 | seconds: 12; distanceM: 290.3; topKmh: 129.4; moved: true; modes: driving; zeroTo40s: 1.87; zeroTo60s: 2.91; zeroTo100s: 6.12 |
| handling-bike | brake | 57 | seconds: 3.5; distanceM: 15.6; topKmh: 59; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13.5; stopSeconds: 1.61 |
| handling-bike | turn40 | 47 | seconds: 5; distanceM: 55.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 44.2; meanKmh: 40; radiusM: 14.4; maxRollDeg: 42 |
| handling-bike | slalom | 113 | seconds: 7; distanceM: 87.4; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 44.8; headingSwingDeg: 54.9; endKmh: 45 |
| handling-bike | handbrake | 25 | seconds: 1.5; distanceM: 17.1; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 78; meanKmh: 11.4; radiusM: 2.3; maxRollDeg: 37.2 |
| handling-bike | liftoff-power | 20 | seconds: 1.2; distanceM: 22; topKmh: 72.4; moved: true; modes: driving; yawRateDegS: 22.7; meanKmh: 70; radiusM: 49.1; maxRollDeg: 45.2 |
| handling-bike | liftoff | 25 | seconds: 1.5; distanceM: 26.8; topKmh: 73; moved: true; modes: driving; yawRateDegS: 34.1; meanKmh: 60.3; radiusM: 28.1; maxRollDeg: 49.7 |
| handling-hatch | accel | 110 | seconds: 11.9; distanceM: 210.2; topKmh: 106.8; moved: true; modes: driving; zeroTo40s: 3.29; zeroTo60s: 5.03; zeroTo100s: 10.49 |
| handling-hatch | brake | 57 | seconds: 3.5; distanceM: 18.2; topKmh: 59.3; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 15.3; stopSeconds: 1.8 |
| handling-hatch | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40; moved: true; modes: driving; yawRateDegS: 43.2; meanKmh: 39.9; radiusM: 14.7; maxRollDeg: 4.9 |
| handling-hatch | slalom | 113 | seconds: 7; distanceM: 87.3; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.6; headingSwingDeg: 50; endKmh: 45 |
| handling-hatch | handbrake | 24 | seconds: 1.4; distanceM: 17.5; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 107.8; meanKmh: 15.1; radiusM: 2.2; maxRollDeg: 3.6 |
| handling-hatch | liftoff-power | 20 | seconds: 1.2; distanceM: 21.2; topKmh: 66.5; moved: true; modes: driving; yawRateDegS: 22.5; meanKmh: 65.7; radiusM: 46.5; maxRollDeg: 5.7 |
| handling-hatch | liftoff | 25 | seconds: 1.5; distanceM: 24.3; topKmh: 66.6; moved: true; modes: driving; yawRateDegS: 38.1; meanKmh: 53.6; radiusM: 22.4; maxRollDeg: 5.3 |
| handling-sedan | accel | 111 | seconds: 12; distanceM: 230.4; topKmh: 122.7; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 4.87; zeroTo100s: 8.75 |
| handling-sedan | brake | 56 | seconds: 3.4; distanceM: 18.2; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 14.7; stopSeconds: 1.75 |
| handling-sedan | turn40 | 46 | seconds: 4.9; distanceM: 54.7; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 41.5; meanKmh: 39.9; radiusM: 15.3; maxRollDeg: 4 |
| handling-sedan | slalom | 112 | seconds: 6.9; distanceM: 86.9; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 4.8; headingSwingDeg: 49.7; endKmh: 44.9 |
| handling-sedan | handbrake | 24 | seconds: 1.4; distanceM: 18.1; topKmh: 58.5; moved: true; modes: driving; yawRateDegS: 98.4; meanKmh: 21; radiusM: 3.4; maxRollDeg: 3.2 |
| handling-sedan | liftoff-power | 20 | seconds: 1.2; distanceM: 21.7; topKmh: 67; moved: true; modes: driving; yawRateDegS: 24.9; meanKmh: 66.4; radiusM: 42.5; maxRollDeg: 5 |
| handling-sedan | liftoff | 24 | seconds: 1.4; distanceM: 23.9; topKmh: 67.3; moved: true; modes: driving; yawRateDegS: 32.1; meanKmh: 55.6; radiusM: 27.6; maxRollDeg: 4.8 |
| handling-suv | accel | 110 | seconds: 11.9; distanceM: 225.5; topKmh: 111; moved: true; modes: driving; zeroTo40s: 2.83; zeroTo60s: 4.41; zeroTo100s: 9.62 |
| handling-suv | brake | 57 | seconds: 3.5; distanceM: 19.4; topKmh: 59.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 17.4; stopSeconds: 2.03 |
| handling-suv | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40.3; moved: true; modes: driving; yawRateDegS: 32.5; meanKmh: 40; radiusM: 19.6; maxRollDeg: 5.6 |
| handling-suv | slalom | 113 | seconds: 7; distanceM: 87.2; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 7.5; headingSwingDeg: 44.2; endKmh: 44.9 |
| handling-suv | handbrake | 25 | seconds: 1.5; distanceM: 20; topKmh: 59.4; moved: true; modes: driving; yawRateDegS: 78.2; meanKmh: 32.3; radiusM: 6.6; maxRollDeg: 7 |
| handling-suv | liftoff-power | 20 | seconds: 1.2; distanceM: 21.7; topKmh: 70.1; moved: true; modes: driving; yawRateDegS: 16.1; meanKmh: 68.3; radiusM: 67.4; maxRollDeg: 7.7 |
| handling-suv | liftoff | 25 | seconds: 1.5; distanceM: 26.1; topKmh: 70.5; moved: true; modes: driving; yawRateDegS: 29.8; meanKmh: 58.4; radiusM: 31.2; maxRollDeg: 7.7 |
| handling-sports | accel | 110 | seconds: 11.9; distanceM: 399.8; topKmh: 197; moved: true; modes: driving; zeroTo40s: 1.68; zeroTo60s: 2.46; zeroTo100s: 4.19 |
| handling-sports | brake | 57 | seconds: 3.5; distanceM: 18.9; topKmh: 58.5; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 11.9; stopSeconds: 1.43 |
| handling-sports | turn40 | 46 | seconds: 4.9; distanceM: 54.2; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 48.6; meanKmh: 40; radiusM: 13.1; maxRollDeg: 2.3 |
| handling-sports | slalom | 113 | seconds: 7; distanceM: 87.1; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 2.6; headingSwingDeg: 57; endKmh: 45 |
| handling-sports | handbrake | 25 | seconds: 1.5; distanceM: 17.2; topKmh: 59; moved: true; modes: driving; yawRateDegS: 115; meanKmh: 13; radiusM: 1.8; maxRollDeg: 1.9 |
| handling-sports | liftoff-power | 20 | seconds: 1.2; distanceM: 22.6; topKmh: 70.9; moved: true; modes: driving; yawRateDegS: 31.4; meanKmh: 70.1; radiusM: 35.5; maxRollDeg: 2.7 |
| handling-sports | liftoff | 25 | seconds: 1.5; distanceM: 25.9; topKmh: 71.1; moved: true; modes: driving; yawRateDegS: 46.1; meanKmh: 56; radiusM: 19.3; maxRollDeg: 2.8 |
| handling-police | accel | 110 | seconds: 11.9; distanceM: 267.8; topKmh: 130.9; moved: true; modes: driving; zeroTo40s: 2.35; zeroTo60s: 3.49; zeroTo100s: 7.02 |
| handling-police | brake | 57 | seconds: 3.5; distanceM: 18.7; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 15.6; stopSeconds: 1.86 |
| handling-police | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 38.5; meanKmh: 40; radiusM: 16.5; maxRollDeg: 4.8 |
| handling-police | slalom | 113 | seconds: 7; distanceM: 87.2; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 5.9; headingSwingDeg: 48.6; endKmh: 45.2 |
| handling-police | handbrake | 25 | seconds: 1.5; distanceM: 18.9; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 95.9; meanKmh: 21.5; radiusM: 3.6; maxRollDeg: 4.5 |
| handling-police | liftoff-power | 20 | seconds: 1.2; distanceM: 22.5; topKmh: 74.3; moved: true; modes: driving; yawRateDegS: 15.9; meanKmh: 71.5; radiusM: 71.8; maxRollDeg: 5.7 |
| handling-police | liftoff | 24 | seconds: 1.5; distanceM: 27.2; topKmh: 75; moved: true; modes: driving; yawRateDegS: 33.5; meanKmh: 62.4; radiusM: 29.7; maxRollDeg: 6.3 |
| handling-van | accel | 184 | seconds: 20; distanceM: 383.6; topKmh: 103.1; moved: true; modes: driving; zeroTo40s: 3.98; zeroTo60s: 6.4; zeroTo100s: 17.99 |
| handling-van | brake | 57 | seconds: 3.5; distanceM: 19.7; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 18.7; stopSeconds: 2.24 |
| handling-van | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 32.3; meanKmh: 39.9; radiusM: 19.7; maxRollDeg: 6.4 |
| handling-van | slalom | 113 | seconds: 7; distanceM: 87.2; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 9.1; headingSwingDeg: 45.1; endKmh: 45 |
| handling-van | handbrake | 25 | seconds: 1.5; distanceM: 20.4; topKmh: 59.2; moved: true; modes: driving; yawRateDegS: 85.6; meanKmh: 29.6; radiusM: 5.5; maxRollDeg: 8.3 |
| handling-van | liftoff-power | 20 | seconds: 1.2; distanceM: 21.2; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 23.9; meanKmh: 63.9; radiusM: 42.5; maxRollDeg: 8.7 |
| handling-van | liftoff | 25 | seconds: 1.5; distanceM: 23.6; topKmh: 64.2; moved: true; modes: driving; yawRateDegS: 38.1; meanKmh: 51.5; radiusM: 21.5; maxRollDeg: 8.4 |
| handling-sedan2 | accel | 111 | seconds: 12; distanceM: 323.3; topKmh: 157.9; moved: true; modes: driving; zeroTo40s: 1.99; zeroTo60s: 3.06; zeroTo100s: 5.39 |
| handling-sedan2 | brake | 57 | seconds: 3.5; distanceM: 18.5; topKmh: 59.3; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 14.2; stopSeconds: 1.66 |
| handling-sedan2 | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 39.6; meanKmh: 39.9; radiusM: 16.1; maxRollDeg: 3.4 |
| handling-sedan2 | slalom | 113 | seconds: 7; distanceM: 87.1; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 4.1; headingSwingDeg: 49.7; endKmh: 45.1 |
| handling-sedan2 | handbrake | 25 | seconds: 1.5; distanceM: 19.1; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 83.8; meanKmh: 28.4; radiusM: 5.4; maxRollDeg: 3.4 |
| handling-sedan2 | liftoff-power | 20 | seconds: 1.2; distanceM: 21.9; topKmh: 70.1; moved: true; modes: driving; yawRateDegS: 25.7; meanKmh: 68.9; radiusM: 42.6; maxRollDeg: 4.3 |
| handling-sedan2 | liftoff | 25 | seconds: 1.5; distanceM: 26.1; topKmh: 70.6; moved: true; modes: driving; yawRateDegS: 31.7; meanKmh: 59.1; radiusM: 29.7; maxRollDeg: 4.5 |
| handling-sedan3 | accel | 111 | seconds: 12; distanceM: 193; topKmh: 101.1; moved: true; modes: driving; zeroTo40s: 3.78; zeroTo60s: 5.8; zeroTo100s: 11.74 |
| handling-sedan3 | brake | 57 | seconds: 3.5; distanceM: 19; topKmh: 59.4; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 16.8; stopSeconds: 1.98 |
| handling-sedan3 | turn40 | 46 | seconds: 4.9; distanceM: 54.3; topKmh: 40; moved: true; modes: driving; yawRateDegS: 38.3; meanKmh: 39.9; radiusM: 16.5; maxRollDeg: 5.7 |
| handling-sedan3 | slalom | 112 | seconds: 7; distanceM: 86.9; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 6.6; headingSwingDeg: 46.8; endKmh: 44.9 |
| handling-sedan3 | handbrake | 24 | seconds: 1.4; distanceM: 18.4; topKmh: 58.9; moved: true; modes: driving; yawRateDegS: 98.6; meanKmh: 20.5; radiusM: 3.3; maxRollDeg: 4.8 |
| handling-sedan3 | liftoff-power | 20 | seconds: 1.2; distanceM: 21.4; topKmh: 65.1; moved: true; modes: driving; yawRateDegS: 20.2; meanKmh: 64.7; radiusM: 51.1; maxRollDeg: 6.5 |
| handling-sedan3 | liftoff | 25 | seconds: 1.5; distanceM: 23.9; topKmh: 65.3; moved: true; modes: driving; yawRateDegS: 30.6; meanKmh: 53.3; radiusM: 27.7; maxRollDeg: 6.8 |
| handling-sports2 | accel | 110 | seconds: 11.9; distanceM: 396.3; topKmh: 197.8; moved: true; modes: driving; zeroTo40s: 1.7; zeroTo60s: 2.45; zeroTo100s: 4.16 |
| handling-sports2 | brake | 57 | seconds: 3.5; distanceM: 18.9; topKmh: 58.8; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13; stopSeconds: 1.55 |
| handling-sports2 | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 45.6; meanKmh: 39.9; radiusM: 13.9; maxRollDeg: 2.9 |
| handling-sports2 | slalom | 113 | seconds: 6.9; distanceM: 86.9; topKmh: 45.6; moved: true; modes: driving; maxRollDeg: 3.2; headingSwingDeg: 54.8; endKmh: 44.9 |
| handling-sports2 | handbrake | 24 | seconds: 1.4; distanceM: 16.9; topKmh: 58.8; moved: true; modes: driving; yawRateDegS: 104.3; meanKmh: 12.8; radiusM: 1.9; maxRollDeg: 2.5 |
| handling-sports2 | liftoff-power | 20 | seconds: 1.2; distanceM: 22; topKmh: 70.3; moved: true; modes: driving; yawRateDegS: 28.4; meanKmh: 69.3; radiusM: 38.8; maxRollDeg: 3.4 |
| handling-sports2 | liftoff | 25 | seconds: 1.5; distanceM: 25.9; topKmh: 70.7; moved: true; modes: driving; yawRateDegS: 43.5; meanKmh: 56.3; radiusM: 20.6; maxRollDeg: 3.4 |
| handling-sports3 | accel | 111 | seconds: 12; distanceM: 345.8; topKmh: 164.8; moved: true; modes: driving; zeroTo40s: 1.82; zeroTo60s: 2.74; zeroTo100s: 4.86 |
| handling-sports3 | brake | 57 | seconds: 3.5; distanceM: 18.5; topKmh: 59.2; moved: true; modes: driving; fromKmh: 0; stopDistanceM: 13.4; stopSeconds: 1.62 |
| handling-sports3 | turn40 | 46 | seconds: 4.9; distanceM: 54.3; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 47.1; meanKmh: 39.9; radiusM: 13.5; maxRollDeg: 3.7 |
| handling-sports3 | slalom | 113 | seconds: 7; distanceM: 87; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 4.2; headingSwingDeg: 56.7; endKmh: 44.9 |
| handling-sports3 | handbrake | 25 | seconds: 1.5; distanceM: 17.3; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 116.2; meanKmh: 12.4; radiusM: 1.7; maxRollDeg: 3.2 |
| handling-sports3 | liftoff-power | 20 | seconds: 1.2; distanceM: 22.1; topKmh: 68.7; moved: true; modes: driving; yawRateDegS: 28.1; meanKmh: 67.9; radiusM: 38.4; maxRollDeg: 4.2 |
| handling-sports3 | liftoff | 25 | seconds: 1.5; distanceM: 24.4; topKmh: 68.7; moved: true; modes: driving; yawRateDegS: 54.9; meanKmh: 50.1; radiusM: 14.5; maxRollDeg: 4.1 |
| on-foot | run | 40 | seconds: 2.4; distanceM: 6.1; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.54 |
| on-foot | sprint | 49 | seconds: 3; distanceM: 15.8; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 5.27 |
| people-curves | walk | 36 | seconds: 2.4; distanceM: 3.1; topKmh: 5; moved: true; modes: foot; meanSpeedMs: 1.29 |
| people-curves | walk-stop | 14 | seconds: 0.9; distanceM: 0.1; topKmh: 4.6; moved: false; modes: foot; meanSpeedMs: 0.11 |
| people-curves | jog | 44 | seconds: 3; distanceM: 7.8; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.6 |
| people-curves | jog-stop | 18 | seconds: 1.2; distanceM: 0.6; topKmh: 10.5; moved: false; modes: foot; meanSpeedMs: 0.5 |
| people-curves | sprint | 53 | seconds: 3.5; distanceM: 16.6; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 4.74 |
| people-curves | sprint-stop | 22 | seconds: 1.5; distanceM: 1.7; topKmh: 20.2; moved: true; modes: foot; meanSpeedMs: 1.13 |

## Scenarios

### garage-day

The eleven round 1 types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 237 draw calls · 767284 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 319 draw calls · 1021088 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-new

Round 2 bodies: two saloons, a grand tourer and a roadster, by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=10.5&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-new/front.png)

*front* · 190 draw calls · 447346 triangles · clock 10.50 · clear

![rear](garage-new/rear.png)

*rear* · 329 draw calls · 863464 triangles · clock 10.50 · clear

![side](garage-new/side.png)

*side* · 147 draw calls · 656136 triangles · clock 10.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: repair() and respray() restore the car
- ok: every type has a traffic weight

### handling-auto

Standard handling test for the auto on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 29 draw calls · 85880 triangles · clock 16.00 · clear

Player at end: mode driving, (5013.9, -9041.27), 28.7 km/h, health 100, wanted 0, on road.

- ok: leans and lifts a wheel at 40 km/h but stays up
- ok: goes over at full lock near top speed
- ok: drive systems healthy

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 30 draw calls · 102966 triangles · clock 16.00 · clear

Player at end: mode driving, (5020.71, -9037.04), 37.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 27 draw calls · 95406 triangles · clock 16.00 · clear

Player at end: mode driving, (5016.28, -9041.38), 46.9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 24 draw calls · 64908 triangles · clock 16.00 · clear

Player at end: mode driving, (5024.65, -9036.09), 47.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 24 draw calls · 66404 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.28, -9038.21), 55.9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 26 draw calls · 80714 triangles · clock 16.00 · clear

Player at end: mode driving, (5024.88, -9036.74), 48 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 26 draw calls · 80850 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.18, -9036.67), 51.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 28 draw calls · 98390 triangles · clock 16.00 · clear

Player at end: mode driving, (5022.73, -9042.46), 53.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 26 draw calls · 80718 triangles · clock 16.00 · clear

Player at end: mode driving, (5029.35, -9035.06), 49 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 28 draw calls · 98926 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.65, -9042.49), 57.5 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 28 draw calls · 95974 triangles · clock 16.00 · clear

Player at end: mode driving, (5021.95, -9038.57), 45.7 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan2

Standard handling test for the sedan2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan2/slalom.png)

*slalom* · 28 draw calls · 99774 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.81, -9038.5), 54.9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sedan3

Standard handling test for the sedan3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan3/slalom.png)

*slalom* · 26 draw calls · 81154 triangles · clock 16.00 · clear

Player at end: mode driving, (5023.84, -9038.21), 48.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports2

Standard handling test for the sports2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports2/slalom.png)

*slalom* · 26 draw calls · 83694 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.93, -9036.17), 49.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-sports3

Standard handling test for the sports3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports3/slalom.png)

*slalom* · 28 draw calls · 96680 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.92, -9035.53), 39.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 206 draw calls · 457574 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 217 draw calls · 575369 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 189 draw calls · 513935 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 223 draw calls · 578737 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 192 draw calls · 517351 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 216 draw calls · 569931 triangles · clock 17.00 · clear

Player at end: mode foot, (-476.3, -134.07), 0 km/h, health 100, wanted 0, on Marine Drive.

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

*reach* · 214 draw calls · 571765 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 174 draw calls · 483047 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 198 draw calls · 536197 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 198 draw calls · 541665 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 257 draw calls · 663696 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 227 draw calls · 597380 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.39, -133.99), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 19 draw calls · 47638 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 19 draw calls · 48046 triangles · clock 17.00 · clear

Player at end: mode foot, (5000, -9036.83), 0 km/h, health 100, wanted 0, on road.

- ok: still on foot
- ok: the mouse turns the camera

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 29 draw calls · 98614 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 30 draw calls · 98492 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 28 draw calls · 81378 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 27 draw calls · 81518 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 27 draw calls · 82718 triangles · clock 17.00 · clear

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

*chase-taxi* · 214 draw calls · 465616 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 266 draw calls · 590421 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 233 draw calls · 622857 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 271 draw calls · 596701 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 236 draw calls · 595901 triangles · clock 22.00 · rain

Player at end: mode driving, (-470, -138.16), 45.5 km/h, health 100, wanted 0, on Marine Drive.

### headlights-night

Dipped beams on the road at night: player car, traffic ahead braking and indicating.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![chase](headlights-night/chase.png)

*chase* · 237 draw calls · 654204 triangles · clock 21.50 · clear

![pools](headlights-night/pools.png)

*pools* · 228 draw calls · 661011 triangles · clock 21.50 · clear

![dusk](headlights-night/dusk.png)

*dusk* · 199 draw calls · 709905 triangles · clock 18.60 · clear

![noon](headlights-night/noon.png)

*noon* · 198 draw calls · 624825 triangles · clock 12.50 · clear

Player at end: mode driving, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

### boat-gateway

Boats at the moorings; a launch run out from the Gateway, then the yacht.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=174,522,90&time=9.5&weather=clear&manual=1&mute=1&nosave=1`

![moored](boat-gateway/moored.png)

*moored* · 362 draw calls · 816657 triangles · clock 9.50 · clear

![moored-yacht](boat-gateway/moored-yacht.png)

*moored-yacht* · 321 draw calls · 823270 triangles · clock 9.50 · clear

![launch-hump](boat-gateway/launch-hump.png)

*launch-hump* · 114 draw calls · 250262 triangles · clock 9.50 · clear

![launch-plane](boat-gateway/launch-plane.png)

*launch-plane* · 51 draw calls · 121505 triangles · clock 9.50 · clear

![launch-turn](boat-gateway/launch-turn.png)

*launch-turn* · 65 draw calls · 126002 triangles · clock 9.50 · clear

![launch-coast](boat-gateway/launch-coast.png)

*launch-coast* · 39 draw calls · 74393 triangles · clock 9.50 · clear

![yacht](boat-gateway/yacht.png)

*yacht* · 62 draw calls · 127465 triangles · clock 9.50 · clear

![yacht-bow](boat-gateway/yacht-bow.png)

*yacht-bow* · 228 draw calls · 623387 triangles · clock 9.50 · clear

Player at end: mode driving, (335.63, 515.67), 22.7 km/h, health 100, wanted 0, on water.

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

*fleet* · 79 draw calls · 834654 triangles · clock 20.00 · clear

Player at end: mode foot, (5000, -9000), 0 km/h, health 100, wanted 0, on road.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls

### play-default-start

What a new player sees on opening the game: on foot on the Marine Drive promenade at dusk, HUD on.

URL: `/?seed=1947&mute=1&nosave=1`

![default-start](play-default-start/default-start.png)

*default-start* — Unmodified default boot, HUD visible. · 233 draw calls · 1169538 triangles · clock 18.31 · haze

Player at end: mode foot, (-493.87, -260.33), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: default start is on foot on a walkable surface

### play-walk-promenade

Walking north along the promenade past the people sitting on the sea wall.

URL: `/?seed=1947&pos=promenade&time=18.4&weather=clear&mute=1&nosave=1`

![walking](play-walk-promenade/walking.png)

*walking* — Mid-stride, third-person camera. · 262 draw calls · 1296612 triangles · clock 18.50 · clear

![stopped-by-sea-wall](play-walk-promenade/stopped-by-sea-wall.png)

*stopped-by-sea-wall* · 248 draw calls · 1346511 triangles · clock 18.58 · clear

Player at end: mode foot, (-494, -282.39), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-drive-taxi-night

Driving a kaali-peeli north on Marine Drive at night with traffic: chase camera, headlights, HUD.

URL: `/?seed=1947&pos=marine-drive&veh=taxi&time=21&weather=clear&mute=1&nosave=1`

![taxi-at-speed](play-drive-taxi-night/taxi-at-speed.png)

*taxi-at-speed* — About 5 s of full throttle from rest. · 265 draw calls · 1313023 triangles · clock 21.12 · clear

![taxi-after-lane-change](play-drive-taxi-night/taxi-after-lane-change.png)

*taxi-after-lane-change* · 190 draw calls · 1113561 triangles · clock 21.18 · clear

Player at end: mode driving, (-499.59, -380.77), 22.7 km/h, health 94.57535147725628, wanted 0, on Marine Drive.

### play-drive-rain

Driving a sedan through Flora Fountain in monsoon rain at night: wet-road reflections, wipers of light.

URL: `/?seed=1947&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![sedan-in-rain](play-drive-rain/sedan-in-rain.png)

*sedan-in-rain* · 190 draw calls · 884292 triangles · clock 20.59 · rain

Player at end: mode driving, (-6.51, -5.91), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### play-police-siren

Sitting in a police car at night with the siren on, camera close: light bar and ground glow.

URL: `/?seed=1947&pos=marine-drive&veh=police&time=22&weather=clear&mute=1&nosave=1`

![siren-a](play-police-siren/siren-a.png)

*siren-a* · 279 draw calls · 1389942 triangles · clock 22.05 · clear

![siren-b](play-police-siren/siren-b.png)

*siren-b* — A fraction later, to catch the other flash colour. · 247 draw calls · 1123278 triangles · clock 22.06 · clear

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### play-storm-causeway

On foot on Colaba Causeway in a thunderstorm at night.

URL: `/?seed=1947&pos=causeway&time=23&weather=storm&mute=1&nosave=1`

![storm-on-foot](play-storm-causeway/storm-on-foot.png)

*storm-on-foot* · 166 draw calls · 714339 triangles · clock 23.06 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-malabar-day

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-day/malabar.png)

*malabar* · 126 draw calls · 534758 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-night

Malabar Hill: the wooded headland closing Back Bay, joined to the shore at Chowpatty.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![malabar](lm-malabar-night/malabar.png)

*malabar* · 129 draw calls · 610573 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-day

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-660,7,-880,262,4,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-day/malabar-chowpatty.png)

*malabar-chowpatty* · 69 draw calls · 319678 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-malabar-chowpatty-night

The headland running out of the Chowpatty shore.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=20.5&weather=clear&cam=-660,7,-880,262,4,66&mute=1&nosave=1`

![malabar-chowpatty](lm-malabar-chowpatty-night/malabar-chowpatty.png)

*malabar-chowpatty* · 87 draw calls · 352414 triangles · clock 20.50 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-day

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-day/nariman.png)

*nariman* · 186 draw calls · 949819 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-nariman-night

Nariman Point cluster across the bay.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-500,8,-60,196,6,48&mute=1&nosave=1`

![nariman](lm-nariman-night/nariman.png)

*nariman* · 201 draw calls · 996549 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-churchgate-day

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-day/churchgate.png)

*churchgate* · 250 draw calls · 833343 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-churchgate-night

Churchgate station front.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-302,9,-80,0,-3.2,75&mute=1&nosave=1`

![churchgate](lm-churchgate-night/churchgate.png)

*churchgate* · 258 draw calls · 834281 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-kalaghoda-day

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=12&weather=clear&cam=42,2.6,243,43,9,50&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-day/kalaghoda.png)

*kalaghoda* · 199 draw calls · 753811 triangles · clock 12.00 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-kalaghoda-night

The black horse on its plinth.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=20.5&weather=clear&cam=42,2.6,243,43,9,50&mute=1&nosave=1`

![kalaghoda](lm-kalaghoda-night/kalaghoda.png)

*kalaghoda* · 221 draw calls · 831231 triangles · clock 20.50 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### lm-regal-day

Regal cinema and the Wellington Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=30.2,9,436.2,135,-0.8,60&mute=1&nosave=1`

![regal](lm-regal-day/regal.png)

*regal* · 207 draw calls · 1090205 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-regal-night

Regal cinema and the Wellington Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.5&weather=clear&cam=30.2,9,436.2,135,-0.8,60&mute=1&nosave=1`

![regal](lm-regal-night/regal.png)

*regal* · 174 draw calls · 882064 triangles · clock 20.50 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### lm-flora-day

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-day/flora.png)

*flora* · 279 draw calls · 1313416 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-flora-night

Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-8.2,5,22.6,20,-1.2,50&mute=1&nosave=1`

![flora](lm-flora-night/flora.png)

*flora* · 259 draw calls · 1176988 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-day

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-day/wankhede.png)

*wankhede* · 242 draw calls · 1251566 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-wankhede-night

Wankhede from the sea side.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-566,40,-330,90,-8.9,60&mute=1&nosave=1`

![wankhede](lm-wankhede-night/wankhede.png)

*wankhede* · 270 draw calls · 1678896 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-day

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-day/university.png)

*university* · 193 draw calls · 754516 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-university-night

Convocation hall beside the Rajabai Tower.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-168.6,8,198.3,85,1.7,62&mute=1&nosave=1`

![university](lm-university-night/university.png)

*university* · 200 draw calls · 712724 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-day

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-day/horniman.png)

*horniman* · 146 draw calls · 644996 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-horniman-dusk

Town Hall over the Horniman garden.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=clear&cam=151,30,12,90,-8.5,60&mute=1&nosave=1`

![horniman](lm-horniman-dusk/horniman.png)

*horniman* · 157 draw calls · 815228 triangles · clock 19.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-gateway-day

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-day/gateway.png)

*gateway* · 195 draw calls · 878099 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-gateway-night

Gateway of India.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=20.5&weather=clear&cam=264,8,538,270,3.4,55&mute=1&nosave=1`

![gateway](lm-gateway-night/gateway.png)

*gateway* · 231 draw calls · 1092650 triangles · clock 20.50 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### lm-crawford-day

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=12&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-day/crawford.png)

*crawford* · 207 draw calls · 706841 triangles · clock 12.00 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-crawford-night

Crawford Market.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=20.5&weather=clear&cam=152,9,-686.7,330,-1.3,60&mute=1&nosave=1`

![crawford](lm-crawford-night/crawford.png)

*crawford* · 229 draw calls · 801115 triangles · clock 20.50 · clear

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-ballard-day

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-day/ballard.png)

*ballard* · 131 draw calls · 601293 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-ballard-night

Ballard Estate.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=20.5&weather=clear&cam=290,5,-141,63,8,66&mute=1&nosave=1`

![ballard](lm-ballard-night/ballard.png)

*ballard* · 150 draw calls · 788697 triangles · clock 20.50 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### lm-eros-day

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-day/eros.png)

*eros* · 186 draw calls · 1313585 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-eros-night

Eros cinema.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-207.7,10,-32.7,255,-0.1,60&mute=1&nosave=1`

![eros](lm-eros-night/eros.png)

*eros* · 151 draw calls · 957963 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-cst-day

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-day/cst.png)

*cst* · 168 draw calls · 648374 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-cst-night

CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20.5&weather=clear&cam=172.8,12,-393.7,48,0.7,58&mute=1&nosave=1`

![cst](lm-cst-night/cst.png)

*cst* · 214 draw calls · 968260 triangles · clock 20.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### lm-highcourt-day

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-day/highcourt.png)

*highcourt* · 211 draw calls · 998011 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-highcourt-night

High Court across the Oval.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=20.5&weather=clear&cam=-179.7,10,69.7,86,2.8,66&mute=1&nosave=1`

![highcourt](lm-highcourt-night/highcourt.png)

*highcourt* · 209 draw calls · 933523 triangles · clock 20.50 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### lm-soona-day

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=12&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-day/soona.png)

*soona* · 258 draw calls · 936287 triangles · clock 12.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-soona-night

Soona Mahal, the yellow Art Deco corner.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=clear&cam=-478,5,-108,62,12,65&mute=1&nosave=1`

![soona](lm-soona-night/soona.png)

*soona* · 295 draw calls · 1104739 triangles · clock 20.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### lm-wellington-day

Regal circle and the Wellington Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=20,3,428,40,8,60&mute=1&nosave=1`

![wellington](lm-wellington-day/wellington.png)

*wellington* · 255 draw calls · 1174244 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### soak-marine-drive

Sixty simulated seconds of streets at marine-drive: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=marine-drive&time=18.2&mute=1&nosave=1`

![marine-drive](soak-marine-drive/marine-drive.png)

*marine-drive* · 282 draw calls · 1194860 triangles · clock 19.20 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- FAILED: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

- **GATE FAILED**: assert failed: nothing sticks beyond 8 s and no jam has to be cleared by force

### soak-cst

Sixty simulated seconds of streets at cst: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=cst&time=19&mute=1&nosave=1`

![cst](soak-cst/cst.png)

*cst* · 263 draw calls · 1281330 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- FAILED: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- ok: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- FAILED: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

- **GATE FAILED**: assert failed: over 80% of live vehicles are moving
- **GATE FAILED**: assert failed: traffic never hits anyone on foot

### soak-causeway

Sixty simulated seconds of streets at causeway: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=causeway&time=18.6&mute=1&nosave=1`

![causeway](soak-causeway/causeway.png)

*causeway* · 194 draw calls · 973231 triangles · clock 19.60 · haze

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- FAILED: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

- **GATE FAILED**: assert failed: nothing sticks beyond 8 s and no jam has to be cleared by force

### soak-regal

Sixty simulated seconds of streets at regal: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=regal&time=12&mute=1&nosave=1`

![regal](soak-regal/regal.png)

*regal* · 390 draw calls · 1573464 triangles · clock 13.00 · haze

Player at end: mode foot, (30, 372), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: over 80% of live vehicles are moving
- ok: the road around the player is busy
- ok: nobody off the road or on the wrong side
- FAILED: nothing sticks beyond 8 s and no jam has to be cleared by force
- ok: horns sound like a city, not an alarm
- ok: nobody runs a red light
- ok: traffic does not drive into itself
- ok: traffic never hits anyone on foot
- ok: vehicle and character budgets hold
- ok: people are about and off the carriageway
- ok: nobody is inside a wall

- **GATE FAILED**: assert failed: nothing sticks beyond 8 s and no jam has to be cleared by force

### soak-noon-ballard

Sixty simulated seconds of streets at ballard at noon: traffic flows, nobody leaves the road, nothing sticks, nobody stands in a wall.

URL: `/?manual=1&pos=ballard&time=12.5&mute=1&nosave=1`

![noon-ballard](soak-noon-ballard/noon-ballard.png)

*noon-ballard* · 152 draw calls · 985328 triangles · clock 13.50 · haze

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

### signals

At a signal junction vehicles stop for red and go on green.

URL: `/?manual=1&pos=cst&time=15&mute=1&nosave=1`

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: vehicles queue at red and cross on green
- ok: next to nobody enters against a red (late amber excepted)

### roundabout

Flora Fountain: traffic circulates clockwise and leaves again.

URL: `/?manual=1&pos=flora&time=16&mute=1&nosave=1`

Player at end: mode foot, (-30.03, 0.98), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: at least twenty vehicles went round in a minute
- ok: all of them clockwise

### peds-flee

Gunfire in a crowd: people run or cower, pigeons scatter, one star.

URL: `/?manual=1&pos=gateway&time=17.5&mute=1&nosave=1`

![panic](peds-flee/panic.png)

*panic* · 141 draw calls · 467420 triangles · clock 17.61 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 1, on P. J. Ramchandani Marg.

- ok: people flee or cower
- ok: pigeons take off
- ok: shots fired in public bring a star

### ped-hurt

Hitting and killing a pedestrian: reactions and events; a driver dragged out of a car reacts.

URL: `/?manual=1&pos=causeway&time=17&mute=1&nosave=1`

Player at end: mode busted, (44.35, 560.07), 0 km/h, health 93.72562967892736, wanted 1, on Colaba Causeway.

- ok: hit, then killed, with events
- ok: a driver pulled out of a car gets up and reacts

### wanted-arrest

One star: constables on foot come and arrest a player who stands still.

URL: `/?manual=1&pos=flora&time=17&mute=1&nosave=1`

![arrest](wanted-arrest/arrest.png)

*arrest* · 245 draw calls · 1488275 triangles · clock 17.32 · haze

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

*lethal-3* · 224 draw calls · 1418512 triangles · clock 13.27 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 3, on Veer Nariman Road.

- ok: dead within 40 s of the first shot

### wanted-lethal-4

Standing still at 4 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-4](wanted-lethal-4/lethal-4.png)

*lethal-4* · 281 draw calls · 1510316 triangles · clock 13.26 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 4, on Veer Nariman Road.

- ok: dead within 20 s of the first shot

### wanted-lethal-5

Standing still at 5 stars: how long until the police kill the player.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

![lethal-5](wanted-lethal-5/lethal-5.png)

*lethal-5* · 192 draw calls · 1252697 triangles · clock 13.24 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 5, on Veer Nariman Road.

- ok: dead within 8 s of the first shot

### wanted-2

Two stars: officers hold fire on an unarmed player who stands still, and shoot at one who is armed.

URL: `/?manual=1&pos=flora&time=13&mute=1&nosave=1`

Player at end: mode foot, (-29.9, 0.97), 0 km/h, health 100, wanted 2, on Veer Nariman Road.

- ok: fire only at an armed or fleeing player

### small-hours

Three in the morning: a quiet city.

URL: `/?manual=1&pos=marine-drive&time=3&mute=1&nosave=1`

![small-hours](small-hours/small-hours.png)

*small-hours* · 217 draw calls · 475012 triangles · clock 3.17 · haze

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: few cars, few people, no cricket

### wanted-3

Standing one's ground at 3 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-3](wanted-3/stars-3.png)

*stars-3* · 222 draw calls · 1567167 triangles · clock 19.52 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 40.720000000000006, wanted 3, on Veer Nariman Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds

### wanted-5

Standing one's ground at 5 stars: who comes, and that they shoot.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![stars-5](wanted-5/stars-5.png)

*stars-5* · 222 draw calls · 1347156 triangles · clock 19.52 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 11.680000000000028, wanted 5, on Veer Nariman Road.

- ok: patrol vehicles arrive
- ok: officers get out and shoot
- ok: the right units for the level
- ok: vehicle budget holds

### wanted-chase

Four stars at the wheel: pursuit, an armed van and a roadblock ahead.

URL: `/?manual=1&pos=flora&time=19&mute=1&nosave=1`

![chase](wanted-chase/chase.png)

*chase* · 251 draw calls · 831394 triangles · clock 19.72 · haze

Player at end: mode driving, (148.23, -337.92), 61.1 km/h, health 100, wanted 4, on Dadabhai Naoroji Road.

- ok: a roadblock is set up ahead
- ok: patrol cars close in and pursue
- ok: the armed van is out
- ok: patrol cars ram

### cricket

Cricket on the Oval: bowler, batter and fielders play balls.

URL: `/?manual=1&pos=oval&time=16&cam=-120,3,150,290,-5,50&mute=1&nosave=1`

![oval](cricket/oval.png)

*oval* · 204 draw calls · 966460 triangles · clock 16.42 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: a match is being played

### gateway

The plaza, the boats and the launch.

URL: `/?manual=1&time=17.5&pos=gateway&cam=210,7,520,95,-8,60&mute=1&nosave=1`

![harbour](gateway/harbour.png)

*harbour* · 110 draw calls · 297514 triangles · clock 17.67 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: boats off the Gateway

### trains

Local trains come in, wait and leave at both termini.

URL: `/?manual=1&pos=churchgate&time=17&cam=-275,9,-190,340,-14,60&mute=1&nosave=1`

![churchgate](trains/churchgate.png)

*churchgate* · 258 draw calls · 714385 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: trains arrive and depart

### determinism-a

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-29.94, 1.05), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

### determinism-b

The same seed gives the same streets: the hash must equal that of the twin scenario.

URL: `/?manual=1&pos=flora&time=17&seed=11&mute=1&nosave=1`

Player at end: mode foot, (-29.94, 1.05), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: streets are populated

### people-lineup

Every outfit side by side on the promenade at noon, full figure, faces and backs.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![row-a](people-lineup/row-a.png)

*row-a* · 182 draw calls · 365598 triangles · clock 12.01 · clear

![row-b](people-lineup/row-b.png)

*row-b* · 209 draw calls · 581765 triangles · clock 12.02 · clear

![row-backs](people-lineup/row-backs.png)

*row-backs* · 182 draw calls · 568471 triangles · clock 12.02 · clear

![faces-a](people-lineup/faces-a.png)

*faces-a* · 140 draw calls · 423367 triangles · clock 12.03 · clear

![faces-b](people-lineup/faces-b.png)

*faces-b* · 158 draw calls · 455989 triangles · clock 12.04 · clear

![faces-c](people-lineup/faces-c.png)

*faces-c* · 140 draw calls · 426679 triangles · clock 12.05 · clear

![hand](people-lineup/hand.png)

*hand* · 150 draw calls · 435729 triangles · clock 12.06 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-gaits

Walk, run, sprint and seated clips from the side.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0&hud=0&manual=1&mute=1&nosave=1`

![gaits](people-gaits/gaits.png)

*gaits* · 180 draw calls · 440262 triangles · clock 12.00 · clear

![seated](people-gaits/seated.png)

*seated* · 207 draw calls · 485759 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street

The player and pedestrians on the promenade as played, noon.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&mute=1&nosave=1`

![noon](people-street/noon.png)

*noon* · 238 draw calls · 1146842 triangles · clock 12.06 · clear

![noon-moving](people-street/noon-moving.png)

*noon-moving* · 235 draw calls · 1185818 triangles · clock 12.10 · clear

Player at end: mode foot, (-494, -267.7), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-crowd

The instanced crowd beyond 47 m through a long lens: it should read as the same people as the full characters.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0.3&hud=0&mute=1&nosave=1`

![crowd-long-lens](people-crowd/crowd-long-lens.png)

*crowd-long-lens* · 155 draw calls · 744487 triangles · clock 12.06 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-street-night

The same at night under the lamps.

URL: `/?seed=1947&weather=clear&pos=promenade&time=21&mute=1&nosave=1`

![night](people-street-night/night.png)

*night* · 271 draw calls · 1492300 triangles · clock 21.06 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-curves

Speed curves: walk, jog and sprint from rest and the stop after each.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&peds=0&traffic=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -290.66), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-sit

E sits on the sea wall; a movement key stands up again.

URL: `/?seed=1947&weather=clear&pos=promenade&time=18&traffic=0.5&mute=1&nosave=1`

![prompt](people-sit/prompt.png)

*prompt* · 96 draw calls · 517498 triangles · clock 18.04 · clear

![sitting](people-sit/sitting.png)

*sitting* · 117 draw calls · 590310 triangles · clock 18.09 · clear

![sitting-front](people-sit/sitting-front.png)

*sitting-front* · 291 draw calls · 1151994 triangles · clock 18.11 · clear

![stood-up](people-sit/stood-up.png)

*stood-up* · 132 draw calls · 574384 triangles · clock 18.14 · clear

Player at end: mode foot, (-498.77, -260.14), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: a movement key stands up on the footpath

### people-driver

The player at the wheel: side view, feet above the floor.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&veh=sedan&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![driver-side](people-driver/driver-side.png)

*driver-side* · 78 draw calls · 309048 triangles · clock 12.04 · clear

![under-floor](people-driver/under-floor.png)

*under-floor* · 78 draw calls · 308640 triangles · clock 12.05 · clear

Player at end: mode driving, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### people-respawn-camera

Camera after a real death and a real arrest, and in a narrow yard: full arm, clear of geometry.

URL: `/?seed=1947&weather=clear&pos=promenade&time=12&traffic=0&peds=0.3&mute=1&nosave=1`

![respawn-hospital](people-respawn-camera/respawn-hospital.png)

*respawn-hospital* · 197 draw calls · 518532 triangles · clock 12.17 · clear

![respawn-police](people-respawn-camera/respawn-police.png)

*respawn-police* · 132 draw calls · 413460 triangles · clock 12.33 · clear

![narrow-yard](people-respawn-camera/narrow-yard.png)

*narrow-yard* · 216 draw calls · 547802 triangles · clock 12.35 · clear

Player at end: mode foot, (-240, -470), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: on foot on a footpath with a full camera arm after the hospital respawn
- ok: on foot on a footpath with a full camera arm after the police respawn
- ok: camera has room in a narrow yard

### people-boat

Boarding a moored boat from the jetty and stepping off again.

URL: `/?seed=1947&weather=clear&pos=gateway&time=12&traffic=0&peds=0.2&mute=1&nosave=1`

![aboard](people-boat/aboard.png)

*aboard* · 68 draw calls · 171618 triangles · clock 12.07 · clear

![ashore](people-boat/ashore.png)

*ashore* · 69 draw calls · 171666 triangles · clock 12.11 · clear

Player at end: mode foot, (226.91, 489.91), 0 km/h, health 100, wanted 1, on plaza.

- ok: F boards the boat
- ok: steps off on to land

### mission-m1_delivery-pass

Story mission m1_delivery played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-start](mission-m1_delivery-pass/m1_delivery-start.png)

*m1_delivery-start* · 173 draw calls · 496970 triangles · clock 20.00 · haze

![m1_delivery-passed](mission-m1_delivery-pass/m1_delivery-passed.png)

*m1_delivery-passed* · 242 draw calls · 674167 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m1_delivery reaches PASSED
- ok: the fee of ₹3000 is paid and the next mission unlocks

### mission-m2_chase-pass

Story mission m2_chase played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-start](mission-m2_chase-pass/m2_chase-start.png)

*m2_chase-start* · 165 draw calls · 444454 triangles · clock 20.00 · haze

![m2_chase-passed](mission-m2_chase-pass/m2_chase-passed.png)

*m2_chase-passed* · 173 draw calls · 493384 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: m2_chase reaches PASSED
- ok: the fee of ₹8000 is paid and the next mission unlocks

### mission-m3_tail-pass

Story mission m3_tail played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-start](mission-m3_tail-pass/m3_tail-start.png)

*m3_tail-start* · 164 draw calls · 444448 triangles · clock 20.00 · haze

![m3_tail-passed](mission-m3_tail-pass/m3_tail-passed.png)

*m3_tail-passed* · 307 draw calls · 882579 triangles · clock 20.00 · haze

Player at end: mode driving, (39.25, 173.78), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m3_tail reaches PASSED
- ok: the fee of ₹15000 is paid and the next mission unlocks

### mission-m4_heist-pass

Story mission m4_heist played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-start](mission-m4_heist-pass/m4_heist-start.png)

*m4_heist-start* · 174 draw calls · 494024 triangles · clock 20.00 · haze

![m4_heist-passed](mission-m4_heist-pass/m4_heist-passed.png)

*m4_heist-passed* · 394 draw calls · 1040163 triangles · clock 20.00 · haze

Player at end: mode driving, (152.18, 699.15), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m4_heist reaches PASSED
- ok: the fee of ₹75000 is paid and the next mission unlocks

### mission-m5_finale-pass

Story mission m5_finale played from start to PASSED by an autopilot that satisfies each stage.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-start](mission-m5_finale-pass/m5_finale-start.png)

*m5_finale-start* · 166 draw calls · 444554 triangles · clock 20.00 · haze

![m5_finale-passed](mission-m5_finale-pass/m5_finale-passed.png)

*m5_finale-passed* · 175 draw calls · 491020 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 3, on Veer Nariman Road.

- ok: m5_finale reaches PASSED
- ok: the fee of ₹250000 is paid and the next mission unlocks

### mission-m1_delivery-fail

Story mission m1_delivery driven to FAILED: the clock runs out.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m1_delivery-failed](mission-m1_delivery-fail/m1_delivery-failed.png)

*m1_delivery-failed* · 303 draw calls · 870502 triangles · clock 20.00 · haze

Player at end: mode driving, (-0.59, 40.04), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: m1_delivery reaches FAILED (the clock runs out)
- ok: the mission can be started again

### mission-m2_chase-fail

Story mission m2_chase driven to FAILED: the courier escapes.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m2_chase-failed](mission-m2_chase-fail/m2_chase-failed.png)

*m2_chase-failed* · 317 draw calls · 780578 triangles · clock 20.00 · haze

Player at end: mode foot, (150, 700), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: m2_chase reaches FAILED (the courier escapes)
- ok: the mission can be started again

### mission-m3_tail-fail

Story mission m3_tail driven to FAILED: spotted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m3_tail-failed](mission-m3_tail-fail/m3_tail-failed.png)

*m3_tail-failed* · 261 draw calls · 667572 triangles · clock 20.00 · haze

Player at end: mode driving, (177.18, -545.3), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: m3_tail reaches FAILED (spotted)
- ok: the mission can be started again

### mission-m4_heist-fail

Story mission m4_heist driven to FAILED: police arrive before the lock is open.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m4_heist-failed](mission-m4_heist-fail/m4_heist-failed.png)

*m4_heist-failed* · 276 draw calls · 770591 triangles · clock 20.00 · haze

Player at end: mode foot, (72.49, 216.4), 0 km/h, health 100, wanted 2, on K. Dubash Marg.

- ok: m4_heist reaches FAILED (police arrive before the lock is open)
- ok: the mission can be started again

### mission-m5_finale-fail

Story mission m5_finale driven to FAILED: wasted.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![m5_finale-failed](mission-m5_finale-fail/m5_finale-failed.png)

*m5_finale-failed* · 229 draw calls · 579468 triangles · clock 20.00 · haze

Player at end: mode dead, (-30, 1), 0 km/h, health 0, wanted 0, on Veer Nariman Road.

- ok: m5_finale reaches FAILED (wasted)
- ok: the mission can be started again

### combat-weapons

Each weapon fired with the real trigger at a target 12 m ahead; damage, ammunition, reload, tracers.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=19.5&pos=-178,120,90&mute=1&nosave=1`

![after-explosion](combat-weapons/after-explosion.png)

*after-explosion* · 196 draw calls · 725927 triangles · clock 19.50 · haze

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

*firing* · 144 draw calls · 436875 triangles · clock 20.50 · haze

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### pickups

Cash, tiffin, vest and ammunition are collected by walking over them.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=oval&mute=1&nosave=1`

![pickups](pickups/pickups.png)

*pickups* · 166 draw calls · 451889 triangles · clock 18.25 · haze

Player at end: mode foot, (-169, 120), 0 km/h, health 92.39166666666654, wanted 0, on grass.

- ok: cash, health, armour, ammunition and a weapon were all picked up

### shop-purchase

Walk to an umbrella shop, press E, buy a pistol and a vest; then a garage respray.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=21&mute=1&nosave=1`

![shop-front](shop-purchase/shop-front.png)

*shop-front* · 154 draw calls · 421404 triangles · clock 21.00 · haze

![shop-panel](shop-purchase/shop-panel.png)

*shop-panel* · 169 draw calls · 503370 triangles · clock 21.00 · haze

Player at end: mode driving, (-100.45, 549.49), 0 km/h, health 100, wanted 0, on Wodehouse Road.

- ok: E opens the purchase panel and the world waits
- ok: the pistol and the vest are bought at the listed prices
- ok: a respray repairs the car and clears two beacons

### fare

A taxi fare: T, pick up, drop off, get paid.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=flora&time=20&mute=1&nosave=1`

![fare-riding](fare/fare-riding.png)

*fare-riding* · 164 draw calls · 434231 triangles · clock 20.00 · haze

![fare-paid](fare/fare-paid.png)

*fare-paid* · 90 draw calls · 247415 triangles · clock 20.00 · haze

Player at end: mode driving, (-42.51, 744.79), 0 km/h, health 100, wanted 0, on Colaba Market Road.

- ok: T puts the meter down and a passenger appears
- ok: the fare and tip are paid

### race

Fort Knot: countdown, checkpoints, rivals, first place.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=horniman&time=21.5&mute=1&nosave=1`

![race-count](race/race-count.png)

*race-count* · 121 draw calls · 445629 triangles · clock 21.50 · haze

![race-running](race/race-running.png)

*race-running* · 157 draw calls · 585148 triangles · clock 21.50 · haze

![race-won](race/race-won.png)

*race-won* · 364 draw calls · 936241 triangles · clock 21.50 · haze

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

*wasted* · 255 draw calls · 538993 triangles · clock 21.00 · haze

![hospital](wasted/hospital.png)

*hospital* · 269 draw calls · 626927 triangles · clock 21.00 · haze

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: respawned at a hospital with full health and a ₹1,000 bill

### busted

player:busted: the screen, the police station, weapons gone, a fine.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&pos=causeway&time=21&mute=1&nosave=1`

![nabbed](busted/nabbed.png)

*nabbed* · 158 draw calls · 352595 triangles · clock 21.00 · haze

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

*hud-driving* · 196 draw calls · 821132 triangles · clock 20.60 · clear

![hud-driving-2](hud-driving/hud-driving-2.png)

*hud-driving-2* · 187 draw calls · 833464 triangles · clock 20.60 · clear

Player at end: mode driving, (-1.48, -7.97), 8.5 km/h, health 72, wanted 3, on Mahatma Gandhi Road.

- ok: PLAY systems together cost under 1 ms per step

### hud-foot

HUD on foot on Marine Drive at dusk: district and street callouts, minimap.

URL: `/?seed=1947&freeze=1&pos=promenade&time=18&weather=clear&mute=1&nosave=1`

![hud-foot](hud-foot/hud-foot.png)

*hud-foot* · 239 draw calls · 1250986 triangles · clock 18.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### menus

Pause menu by Esc, its pages, the full map by M, a waypoint with a GPS route.

URL: `/?seed=1947&freeze=1&pos=gateway&time=21&mute=1&nosave=1`

![pause](menus/pause.png)

*pause* · 118 draw calls · 418886 triangles · clock 21.00 · haze

![pause-controls](menus/pause-controls.png)

*pause-controls* · 118 draw calls · 418886 triangles · clock 21.00 · haze

![pause-settings](menus/pause-settings.png)

*pause-settings* · 98 draw calls · 371651 triangles · clock 21.00 · haze

![full-map](menus/full-map.png)

*full-map* · 118 draw calls · 418892 triangles · clock 21.00 · haze

![route-on-minimap](menus/route-on-minimap.png)

*route-on-minimap* · 107 draw calls · 407837 triangles · clock 21.00 · haze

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

*title* · 265 draw calls · 1453346 triangles · clock 19.40 · haze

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

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.6&peds=0.4&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m1/en-route-0.png)

*en-route-0* · 211 draw calls · 734614 triangles · clock 20.00 · haze

![en-route-2](driven-m1/en-route-2.png)

*en-route-2* · 247 draw calls · 1077226 triangles · clock 20.00 · haze

![end](driven-m1/end.png)

*end* · 247 draw calls · 1077226 triangles · clock 20.00 · haze

Player at end: mode driving, (-9.24, 10.86), 14.7 km/h, health 62.74456359105419, wanted 0, on Mahatma Gandhi Road.

- FAILED: m1 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m1 is passed by driving, with no teleports

### driven-m3

Three Cars Back tailed and finished with key presses only, in live traffic.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.5&peds=0.4&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-m3/en-route-0.png)

*en-route-0* · 166 draw calls · 573241 triangles · clock 20.00 · haze

![en-route-2](driven-m3/en-route-2.png)

*en-route-2* · 218 draw calls · 708928 triangles · clock 20.00 · haze

![end](driven-m3/end.png)

*end* · 218 draw calls · 708928 triangles · clock 20.00 · haze

Player at end: mode busted, (364.28, -225.49), 0 km/h, health 59.270569389550005, wanted 2, on R. Kamani Marg.

- FAILED: m3 is passed by driving, with no teleports

- **GATE FAILED**: assert failed: m3 is passed by driving, with no teleports

### driven-yacht

The yacht job sailed with key presses; when boats are missing the job must refuse politely.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0.3&peds=0.4&time=20&pos=churchgate&mute=1&nosave=1`

![en-route-0](driven-yacht/en-route-0.png)

*en-route-0* · 196 draw calls · 449646 triangles · clock 20.00 · haze

![en-route-2](driven-yacht/en-route-2.png)

*en-route-2* · 259 draw calls · 731445 triangles · clock 20.00 · haze

![end](driven-yacht/end.png)

*end* · 259 draw calls · 731445 triangles · clock 20.00 · haze

Player at end: mode foot, (447.52, -249.13), 0 km/h, health 100, wanted 1, on Ballard Pier Road.

- ok: the yacht is delivered, or the job is not offered without boats
- ok: ashore after the sale

### respawn-all

Every hospital and police station: respawn on a footpath, camera at full arm, street chip fresh.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![last-station](respawn-all/last-station.png)

*last-station* · 161 draw calls · 501892 triangles · clock 13.00 · haze

Player at end: mode foot, (160.76, -692.14), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: all eight respawns stand on an open footpath
- ok: the camera has room behind the player
- ok: the street chip names the street the player is on

### vada-pav

Every vada pav stall sells: E, 20 rupees, +25 health.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=11&weather=clear&mute=1&nosave=1`

![stall](vada-pav/stall.png)

*stall* · 220 draw calls · 617795 triangles · clock 11.00 · clear

![map-icons](vada-pav/map-icons.png)

*map-icons* · 220 draw calls · 617795 triangles · clock 11.00 · clear

Player at end: mode foot, (-488.89, -40.39), 0 km/h, health 75, wanted 0, on Marine Drive.

- ok: at least eight stalls sell a vada pav for 20 rupees and +25 health

### combat-feel

Player hit feedback, recoil and the death sequence.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&pos=-178,120,90&weather=clear&mute=1&nosave=1`

![player-hit](combat-feel/player-hit.png)

*player-hit* · 144 draw calls · 470936 triangles · clock 12.00 · clear

![death-1](combat-feel/death-1.png)

*death-1* · 157 draw calls · 509453 triangles · clock 12.00 · clear

![death-2](combat-feel/death-2.png)

*death-2* · 134 draw calls · 452307 triangles · clock 12.00 · clear

Player at end: mode dead, (-178, 120), 0 km/h, health 0, wanted 0, on grass.

- ok: recoil climbs and settles back

### marker-near

Standing in, and 25 m from, the story marker.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&weather=clear&mute=1&nosave=1`

![in-ring](marker-near/in-ring.png)

*in-ring* · 200 draw calls · 548250 triangles · clock 20.00 · clear

![from-26m](marker-near/from-26m.png)

*from-26m* · 267 draw calls · 637018 triangles · clock 20.00 · clear

Player at end: mode foot, (-338.28, -78.95), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-dawn

06:00 on the promenade.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=6&weather=clear&cam=-494,2.6,-180,2,2,60&mute=1&nosave=1`

![dawn](r-dawn/dawn.png)

*dawn* · 235 draw calls · 834480 triangles · clock 6.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-morning

09:00 at Flora Fountain.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=9&weather=clear&cam=-34.4,5,49.1,35,-0.5,60&mute=1&nosave=1`

![morning](r-morning/morning.png)

*morning* · 293 draw calls · 1437671 triangles · clock 9.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-noon

12:30 on the promenade, on foot.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12.5&weather=clear&mute=1&nosave=1`

![noon](r-noon/noon.png)

*noon* · 263 draw calls · 1469290 triangles · clock 12.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-noon-cst

Noon at CST.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![noon-cst](r-noon-cst/noon-cst.png)

*noon-cst* · 211 draw calls · 799244 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### r-dusk

The sea at the Gateway at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](r-dusk/gateway-dusk.png)

*gateway-dusk* · 201 draw calls · 774604 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-sea-night

The Gateway at night: floodlit arch, its plaza and the water.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=21&weather=clear&cam=295.6,7,521.5,260,2.8,55&mute=1&nosave=1`

![gateway-night](r-sea-night/gateway-night.png)

*gateway-night* · 209 draw calls · 838447 triangles · clock 21.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### r-rain-night

Wet road with traffic at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](r-rain-night/rain-night.png)

*rain-night* · 303 draw calls · 1260101 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-rain-drive

A sedan in rain at Flora.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&veh=sedan&time=20.5&weather=rain&mute=1&nosave=1`

![rain-drive](r-rain-drive/rain-drive.png)

*rain-drive* · 200 draw calls · 940480 triangles · clock 20.50 · rain

Player at end: mode driving, (-19.1, -2.97), 20.1 km/h, health 100, wanted 0, on Veer Nariman Road.

### r-storm-noon

Storm at noon on the Causeway.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm-noon](r-storm-noon/storm-noon.png)

*storm-noon* · 163 draw calls · 753897 triangles · clock 12.00 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### r-foot-lamp

The player on foot at night under a street lamp.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22&weather=clear&mute=1&nosave=1`

![foot-lamp](r-foot-lamp/foot-lamp.png)

*foot-lamp* · 238 draw calls · 1192856 triangles · clock 22.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-drive-night

Headlights on a dry road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&veh=taxi&time=22&weather=clear&mute=1&nosave=1`

![drive-night](r-drive-night/drive-night.png)

*drive-night* · 240 draw calls · 1102236 triangles · clock 22.00 · clear

Player at end: mode driving, (-480, -224.21), 25.4 km/h, health 100, wanted 0, on Marine Drive.

### r-explosion

An explosion at 0.1, 0.5 and 1.5 s, close up, in stepped time.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=17.6&weather=clear&manual=1&traffic=0&cam=-474,2.4,-60,0,2,60&mute=1&nosave=1`

![boom-early](r-explosion/boom-early.png)

*boom-early* · 227 draw calls · 691243 triangles · clock 17.60 · clear

![boom-mid](r-explosion/boom-mid.png)

*boom-mid* · 228 draw calls · 712025 triangles · clock 17.60 · clear

![boom-smoke](r-explosion/boom-smoke.png)

*boom-smoke* · 225 draw calls · 704321 triangles · clock 17.60 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-effects

Every small effect in a row: blood, dust, debris, sparks, fire, muzzle flash, decals.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&manual=1&traffic=0&cam=-474,1.4,-61,0,-6,60&mute=1&nosave=1`

![effects](r-effects/effects.png)

*effects* · 250 draw calls · 733799 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### r-wall

Bullet holes on a wall, 2.5 m from it, in daylight.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=11&weather=clear&manual=1&traffic=0&peds=0&mute=1&nosave=1`

![wall](r-wall/wall.png)

*wall* · 121 draw calls · 389914 triangles · clock 11.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### boot-default

Default URL. Every system initialises, the loop runs, the budget holds.

URL: `/?mute=1&nosave=1`

![boot](boot-default/boot.png)

*boot* · 262 draw calls · 1426696 triangles · clock 18.31 · haze

Player at end: mode foot, (-493.87, -260.33), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: every system initialised
- ok: the simulation is stepping
- ok: the frame loop is running above 20 fps
- ok: the default start is on Marine Drive

### seeded-url

The seeded URL scheme reproduces a scene: place, time, weather and seed all take effect.

URL: `/?seed=42&pos=gateway&time=23:30&weather=storm&freeze=1&mute=1&nosave=1`

![gateway-storm](seeded-url/gateway-storm.png)

*gateway-storm* · 120 draw calls · 343596 triangles · clock 23.50 · storm

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: pos=gateway puts the player at the Gateway of India
- ok: time=23:30 with freeze=1 holds the clock at 23:30
- ok: weather=storm starts raining with wet roads
- ok: seed=42 is applied

### manual-determinism

manual=1: the harness owns time. 600 steps is exactly 10 simulated seconds and 10 game minutes.

URL: `/?seed=7&pos=flora&time=19&manual=1&mute=1&nosave=1`

![flora-manual](manual-determinism/flora-manual.png)

*flora-manual* · 215 draw calls · 1360497 triangles · clock 19.17 · haze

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

*overview* · 321 draw calls · 1613961 triangles · clock 18.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-marine-drive-necklace

Queen's Necklace: from above Nariman Point looking north along the curve of Marine Drive at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=nariman-point&time=21&weather=clear&cam=-640,70,330,22,-9,55&mute=1&nosave=1`

![necklace](view-marine-drive-necklace/necklace.png)

*necklace* · 288 draw calls · 812105 triangles · clock 21.00 · clear

Player at end: mode foot, (-590, 344), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-street

Street level on the Marine Drive promenade at dusk, looking north: sea wall, tetrapods, lamps, Art Deco frontage.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=18.4&weather=haze&cam=-494,2.2,-180,2,2,60&mute=1&nosave=1`

![promenade-dusk](view-marine-drive-street/promenade-dusk.png)

*promenade-dusk* · 240 draw calls · 1318416 triangles · clock 18.40 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-marine-drive-rain

Marine Drive carriageway in monsoon rain at night: wet reflective road.

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=22&weather=rain&cam=-474,1.6,-60,0,1,62&mute=1&nosave=1`

![rain-night](view-marine-drive-rain/rain-night.png)

*rain-night* · 301 draw calls · 1303841 triangles · clock 22.00 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-gateway

Gateway of India from the harbour side with the Taj behind it, at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.2&weather=clear&cam=320.2,9,517.2,260,1.3,55&mute=1&nosave=1`

![gateway-dusk](view-gateway/gateway-dusk.png)

*gateway-dusk* · 235 draw calls · 951727 triangles · clock 18.20 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-taj

Taj Mahal Palace seafront at night from across the road.

URL: `/?seed=1947&freeze=1&hud=0&pos=taj&time=20.5&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![taj-night](view-taj/taj-night.png)

*taj-night* · 323 draw calls · 1423822 triangles · clock 20.50 · clear

Player at end: mode foot, (160, 610), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### view-cst

CST's facade and dome from the junction, lit at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=20&weather=haze&cam=161.7,12,-383.7,48,0.6,55&mute=1&nosave=1`

![cst-night](view-cst/cst-night.png)

*cst-night* · 222 draw calls · 912284 triangles · clock 20.00 · haze

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-bmc

BMC headquarters tower seen from CST's forecourt at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.5&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![bmc-dusk](view-bmc/bmc-dusk.png)

*bmc-dusk* · 265 draw calls · 1316121 triangles · clock 18.50 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-flora

Flora Fountain junction looking up D. N. Road's arcades.

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19&weather=haze&cam=-34.4,7,49.1,35,-2.4,62&mute=1&nosave=1`

![flora-evening](view-flora/flora-evening.png)

*flora-evening* · 258 draw calls · 1140630 triangles · clock 19.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-rajabai

Rajabai Tower, the University and the High Court across the Oval Maidan at golden hour.

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=17.6&weather=clear&cam=-224.5,6,172.9,82,12.1,58&mute=1&nosave=1`

![rajabai-golden](view-rajabai/rajabai-golden.png)

*rajabai-golden* · 185 draw calls · 865092 triangles · clock 17.60 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### view-horniman

Horniman Circle and the Town Hall steps.

URL: `/?seed=1947&freeze=1&hud=0&pos=horniman&time=18.8&weather=clear&cam=166.1,8,16.2,88,0.9,58&mute=1&nosave=1`

![townhall](view-horniman/townhall.png)

*townhall* · 149 draw calls · 661776 triangles · clock 18.80 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-kala-ghoda

Kala Ghoda street level in the rain.

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=21.5&weather=rain&cam=36,1.7,150,172,2,62&mute=1&nosave=1`

![kala-ghoda-rain](view-kala-ghoda/kala-ghoda-rain.png)

*kala-ghoda-rain* · 237 draw calls · 927481 triangles · clock 21.50 · rain

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### view-churchgate

Churchgate: Eros corner, the station and the Western Railway headquarters.

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=19.5&weather=haze&cam=-193.2,12,-36.6,255,-1.3,60&mute=1&nosave=1`

![churchgate](view-churchgate/churchgate.png)

*churchgate* · 166 draw calls · 1088037 triangles · clock 19.50 · haze

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### view-crawford

Crawford Market and its clock tower from D. N. Road.

URL: `/?seed=1947&freeze=1&hud=0&pos=crawford&time=18.3&weather=haze&cam=162,9,-669.4,330,-1,58&mute=1&nosave=1`

![crawford](view-crawford/crawford.png)

*crawford* · 205 draw calls · 707058 triangles · clock 18.30 · haze

Player at end: mode foot, (156, -672), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### view-causeway

Colaba Causeway at street level at night: arcades, stalls, signage.

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![causeway-night](view-causeway/causeway-night.png)

*causeway-night* · 159 draw calls · 783236 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### view-ballard

Ballard Estate's Edwardian street grid at dusk.

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=18.6&weather=clear&cam=364,1.8,-170,358,3,60&mute=1&nosave=1`

![ballard](view-ballard/ballard.png)

*ballard* · 263 draw calls · 965774 triangles · clock 18.60 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### view-chowpatty

Girgaon Chowpatty beach looking back along the bay toward Nariman Point's towers, with Malabar Hill behind the camera.

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=19.2&weather=haze&cam=-700,5,-900,138,0,60&mute=1&nosave=1`

![chowpatty](view-chowpatty/chowpatty.png)

*chowpatty* · 350 draw calls · 1471348 triangles · clock 19.20 · haze

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### view-malabar-backdrop

Malabar Hill lit across the bay, seen from the Marine Drive promenade at night.

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=22.5&weather=clear&cam=-496,2.2,-300,300,2,50&mute=1&nosave=1`

![malabar](view-malabar-backdrop/malabar.png)

*malabar* · 93 draw calls · 518022 triangles · clock 22.50 · clear

Player at end: mode foot, (-493.97, -259.97), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-causeway

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=20.8&weather=clear&cam=42,1.7,500,176,1,62&mute=1&nosave=1`

![w-causeway](w-causeway/w-causeway.png)

*w-causeway* · 159 draw calls · 800932 triangles · clock 20.80 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### w-bmc

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=19&weather=clear&cam=204.8,12,-452.4,308,0.9,64&mute=1&nosave=1`

![w-bmc](w-bmc/w-bmc.png)

*w-bmc* · 259 draw calls · 1310005 triangles · clock 19.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-storm

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=storm&cam=-476,2.2,60,352,2,62&mute=1&nosave=1`

![w-storm](w-storm/w-storm.png)

*w-storm* · 300 draw calls · 1508945 triangles · clock 21.50 · storm

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### w-highcourt

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.6&weather=clear&cam=-178.9,6,77.3,82,4.8,62&mute=1&nosave=1`

![w-highcourt](w-highcourt/w-highcourt.png)

*w-highcourt* · 174 draw calls · 706327 triangles · clock 17.60 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=18.2&weather=clear&cam=438,34,-480,62,-12,62&mute=1&nosave=1`

![w-docks](w-docks/w-docks.png)

*w-docks* · 71 draw calls · 126857 triangles · clock 18.20 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### w-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=18.4&weather=clear&cam=-290,14,-150,350,-8,62&mute=1&nosave=1`

![w-rail](w-rail/w-rail.png)

*w-rail* · 238 draw calls · 844657 triangles · clock 18.40 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-taj

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=19.3&weather=clear&cam=196.7,6,625.5,292,5.3,60&mute=1&nosave=1`

![w-taj](w-taj/w-taj.png)

*w-taj* · 264 draw calls · 1160810 triangles · clock 19.30 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-gateway

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=18.6&weather=clear&cam=142.1,3,522,105,8,62&mute=1&nosave=1`

![w-gateway](w-gateway/w-gateway.png)

*w-gateway* · 178 draw calls · 626356 triangles · clock 18.60 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### w-play

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=19.5&weather=rain&mute=1&nosave=1`

![w-play](w-play/w-play.png)

*w-play* · 230 draw calls · 1098438 triangles · clock 19.50 · rain

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: spawn points, surfaces, edges and landmarks are registered

### w-low

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=27.8&weather=clear&q=low&mute=1&nosave=1`

![w-low](w-low/w-low.png)

*w-low* · 191 draw calls · 701560 triangles · clock 3.80 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### w-med

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=17.3&weather=clear&q=med&mute=1&nosave=1`

![w-med](w-med/w-med.png)

*w-med* · 320 draw calls · 1199446 triangles · clock 17.30 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-day](c2-causeway-day/c2-causeway-day.png)

*c2-causeway-day* · 162 draw calls · 792239 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&cam=39,1.7,540,270,3,60&mute=1&nosave=1`

![c2-causeway-shop](c2-causeway-shop/c2-causeway-shop.png)

*c2-causeway-shop* · 178 draw calls · 1090950 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-causeway-night

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=21&weather=clear&cam=38,1.75,520,200,2,64&mute=1&nosave=1`

![c2-causeway-night](c2-causeway-night/c2-causeway-night.png)

*c2-causeway-night* · 203 draw calls · 993965 triangles · clock 21.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-dn-road

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=62,1.75,-118,28,4,64&mute=1&nosave=1`

![c2-dn-road](c2-dn-road/c2-dn-road.png)

*c2-dn-road* · 248 draw calls · 1026581 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-fort-shop

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-60,1.7,-14,350,4,62&mute=1&nosave=1`

![c2-fort-shop](c2-fort-shop/c2-fort-shop.png)

*c2-fort-shop* · 281 draw calls · 1189006 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-marine

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-484,3,60,30,6,62&mute=1&nosave=1`

![c2-marine](c2-marine/c2-marine.png)

*c2-marine* · 310 draw calls · 1367304 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-wankhede

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=16&weather=clear&cam=-500,4,-250,30,5,64&mute=1&nosave=1`

![c2-wankhede](c2-wankhede/c2-wankhede.png)

*c2-wankhede* · 294 draw calls · 1464792 triangles · clock 16.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-oval

URL: `/?seed=1947&freeze=1&hud=0&pos=oval&time=12&weather=clear&cam=-215,2.2,200,30,-2,64&mute=1&nosave=1`

![c2-oval](c2-oval/c2-oval.png)

*c2-oval* · 319 draw calls · 1212323 triangles · clock 12.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### c2-churchgate-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=12&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![c2-churchgate-rail](c2-churchgate-rail/c2-churchgate-rail.png)

*c2-churchgate-rail* · 219 draw calls · 774326 triangles · clock 12.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### c2-cst-rail

URL: `/?seed=1947&freeze=1&hud=0&pos=cst&time=12&weather=clear&cam=262,2.9,-505,0,-2,66&mute=1&nosave=1`

![c2-cst-rail](c2-cst-rail/c2-cst-rail.png)

*c2-cst-rail* · 161 draw calls · 554135 triangles · clock 12.00 · clear

Player at end: mode foot, (176, -408), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-docks

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=12&weather=clear&cam=478,9,-560,40,-8,64&mute=1&nosave=1`

![c2-docks](c2-docks/c2-docks.png)

*c2-docks* · 65 draw calls · 116422 triangles · clock 12.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

### c2-regal

URL: `/?seed=1947&freeze=1&hud=0&pos=regal&time=12&weather=clear&cam=32,7,440,0,-12,64&mute=1&nosave=1`

![c2-regal](c2-regal/c2-regal.png)

*c2-regal* · 355 draw calls · 1301399 triangles · clock 12.00 · clear

Player at end: mode foot, (30, 372), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

### c2-jetty

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=206,4.5,496,60,-10,66&mute=1&nosave=1`

![c2-jetty](c2-jetty/c2-jetty.png)

*c2-jetty* · 136 draw calls · 352222 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-690,4,-862,200,-8,64&mute=1&nosave=1`

![c2-chowpatty](c2-chowpatty/c2-chowpatty.png)

*c2-chowpatty* · 174 draw calls · 490482 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-bazaar

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=16&weather=clear&cam=40.5,1.7,556,215,-4,64&mute=1&nosave=1`

![c2-bazaar](c2-bazaar/c2-bazaar.png)

*c2-bazaar* · 163 draw calls · 884317 triangles · clock 16.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

### c2-jetty-close

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=213,2.4,506,75,-10,64&mute=1&nosave=1`

![c2-jetty-close](c2-jetty-close/c2-jetty-close.png)

*c2-jetty-close* · 79 draw calls · 235398 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-wet

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=20.5&weather=rain&cam=-489,2,-120,350,-4,62&mute=1&nosave=1`

![c2-wet](c2-wet/c2-wet.png)

*c2-wet* · 263 draw calls · 1158885 triangles · clock 20.50 · rain

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### c2-sea

URL: `/?seed=1947&freeze=1&hud=0&pos=gateway&time=12&weather=clear&cam=216,9,520,95,-6,62&mute=1&nosave=1`

![c2-sea](c2-sea/c2-sea.png)

*c2-sea* · 58 draw calls · 175664 triangles · clock 12.00 · clear

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

### c2-vadapav

URL: `/?seed=1947&freeze=1&hud=0&pos=dn-road&time=12&weather=clear&cam=45.6,1.75,-130.4,113,-6,58&mute=1&nosave=1`

![c2-vadapav](c2-vadapav/c2-vadapav.png)

*c2-vadapav* · 179 draw calls · 797306 triangles · clock 12.00 · clear

Player at end: mode foot, (60, -128), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

### c2-spawn

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=12&weather=clear&mute=1&nosave=1`

![c2-spawn](c2-spawn/c2-spawn.png)

*c2-spawn* · 159 draw calls · 773825 triangles · clock 12.00 · clear

![c2-spawn-b](c2-spawn/c2-spawn-b.png)

*c2-spawn-b* · 159 draw calls · 767865 triangles · clock 12.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.


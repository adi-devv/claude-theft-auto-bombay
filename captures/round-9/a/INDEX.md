# Capture index — captures/round-9/a

- Captured: 2027-01-01T23:42:31.917Z
- Viewport: 960×540, device pixel ratio 1
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11)
- Scenarios: 204, failed gates: 6
- Budget: ≤ 600 draw calls per frame, zero console errors

Every screenshot below can be reproduced by opening its URL in the running game.

## Summary

| Scenario | Suite | Draw calls (peak) | Triangles | fps | Frame p95 ms | Sim step ms | Vehicles | Peds | Console errors | Gate |
|---|---|---|---|---|---|---|---|---|---|---|
| arms-new-game | arms | 218 | 693191 | stepped | – | 0.268 | 9 | 0 | 0 | pass |
| arms-melee | arms | 235 | 767551 | stepped | – | 0.74 | 13 | 2 | 0 | pass |
| arms-guns-a | arms | 233 | 754039 | stepped | – | 1.031 | 14 | 3 | 0 | pass |
| arms-guns-b | arms | 233 | 754099 | stepped | – | 1.034 | 13 | 3 | 0 | pass |
| arms-petrol | arms | 261 | 797648 | stepped | – | 1.136 | 17 | 8 | 0 | pass |
| arms-scope | arms | 229 | 589295 | stepped | – | 1.093 | 17 | 1 | 0 | pass |
| arms-hidden | arms | 224 | 682973 | stepped | – | 1.546 | 10 | 0 | 0 | pass |
| arms-drops | arms | 252 | 754160 | stepped | – | 2.089 | 18 | 5 | 0 | pass |
| arms-wounds | arms | 262 | 818800 | stepped | – | 1.367 | 15 | 8 | 0 | pass |
| arms-witness | arms | 260 | 769315 | stepped | – | 1.412 | 18 | 6 | 0 | pass |
| arms-food | arms | 247 | 317911 | stepped | – | 0.298 | 7 | 0 | 0 | pass |
| arms-den | arms | 315 | 925849 | stepped | – | 4.478 | 17 | 127 | 0 | pass |
| arms-police | arms | 0 | 0 | stepped | – | – | – | – | 0 | FAIL |
| retry-checkpoints | balance | 316 | 676123 | stepped | – | 1.232 | 18 | 18 | 0 | pass |
| retry-from-blown | balance | 242 | 589162 | stepped | – | 1.947 | 19 | 0 | 0 | pass |
| retry-race | balance | 294 | 749267 | stepped | – | 1.939 | 21 | 0 | 0 | pass |
| witness-pardon | balance | 251 | 726575 | stepped | – | 1.406 | 20 | 1 | 0 | pass |
| new-markers | balance | 226 | 694269 | stepped | – | 1.159 | 17 | 0 | 0 | pass |
| beam-day | balance | 153 | 485987 | stepped | – | 2.934 | 13 | 0 | 0 | pass |
| sand-sedan | cars | 182 | 452612 | stepped | – | 0.666 | 10 | 0 | 0 | pass |
| sand-scooter | cars | 161 | 401773 | stepped | – | 0.541 | 8 | 0 | 0 | pass |
| sand-bus | cars | 163 | 443836 | stepped | – | 0.549 | 8 | 0 | 0 | pass |
| sand-super1 | cars | 166 | 474614 | stepped | – | 0.884 | 10 | 0 | 0 | pass |
| shallows | cars | 167 | 411706 | stepped | – | 1.082 | 11 | 0 | 0 | pass |
| wedged | cars | 264 | 756409 | stepped | – | 0.971 | 13 | 0 | 0 | pass |
| reset-key | cars | 291 | 809520 | stepped | – | 0.852 | 11 | 1 | 0 | pass |
| drive-sports4 | cars | 280 | 784512 | stepped | – | 0.829 | 18 | 0 | 0 | pass |
| drive-sports5 | cars | 279 | 702610 | stepped | – | 0.697 | 18 | 0 | 0 | pass |
| drive-sports6 | cars | 277 | 777120 | stepped | – | 0.626 | 16 | 0 | 0 | pass |
| drive-super1 | cars | 282 | 815918 | stepped | – | 0.78 | 18 | 0 | 0 | pass |
| drive-super2 | cars | 268 | 717348 | stepped | – | 1.052 | 18 | 0 | 0 | pass |
| drive-super3 | cars | 281 | 811971 | stepped | – | 0.887 | 18 | 0 | 0 | pass |
| night-mix | cars | 281 | 705421 | stepped | – | 2.313 | 39 | 61 | 0 | pass |
| fixed-supercars | cars | 208 | 742396 | stepped | – | 3.088 | 65 | 0 | 0 | pass |
| new-sports | cars | 295 | 776072 | stepped | – | 3.403 | 20 | 0 | 0 | pass |
| new-supers | cars | 294 | 774986 | stepped | – | 4.104 | 20 | 0 | 0 | pass |
| new-supers-night | cars | 291 | 795359 | stepped | – | 3.898 | 20 | 0 | 0 | pass |
| cars9-front | cars9 | 29 | 74406 | stepped | – | 0.382 | 8 | 0 | 0 | pass |
| cars9-corner | cars9 | 31 | 75562 | stepped | – | 0.322 | 8 | 0 | 0 | pass |
| cars9-types | cars9 | 67 | 182593 | stepped | – | 1.704 | 20 | 0 | 0 | pass |
| cars9-lod-jump | cars9 | 259 | 623929 | stepped | – | 1.689 | 22 | 40 | 0 | pass |
| cars9-lod-drive | cars9 | 298 | 914307 | stepped | – | 3.78 | 66 | 75 | 0 | pass |
| cars9-lod-live | cars9 | 300 | 983511 | 41.5 | 48.1 | 6.156 | 70 | 61 | 0 | pass |
| cars9-lod-swap | cars9 | 260 | 696128 | stepped | – | 4.038 | 19 | 0 | 0 | pass |
| cars9-taxis | cars9 | 286 | 821903 | stepped | – | 1.182 | 22 | 0 | 0 | pass |
| cars9-taxi-street | cars9 | 189 | 699300 | stepped | – | 4.026 | 53 | 109 | 0 | pass |
| city8-ballard-day | city8 | 240 | 839469 | 41.8 | 56 | 6.587 | 70 | 141 | 0 | pass |
| city8-kala-day | city8 | 233 | 758002 | 41.7 | 40 | 6.289 | 59 | 147 | 0 | pass |
| city8-causeway-day | city8 | 218 | 899389 | 62.1 | 40.1 | 5.636 | 58 | 157 | 0 | pass |
| city8-horniman-top | city8 | 246 | 1410975 | 62.5 | 24.1 | 5.057 | 39 | 146 | 0 | pass |
| city8-trees | city8 | 239 | 686226 | 62.5 | 32.2 | 5.313 | 52 | 193 | 0 | pass |
| city8-chowpatty | city8 | 172 | 626156 | 62.5 | 31.9 | 4.156 | 30 | 199 | 0 | pass |
| city8-train | city8 | 268 | 851202 | 62.5 | 48 | 4.2 | 35 | 149 | 0 | pass |
| garage-day | drive | 300 | 763017 | stepped | – | 3.874 | 28 | 0 | 0 | pass |
| garage-new | drive | 281 | 777382 | stepped | – | 3.354 | 21 | 0 | 0 | pass |
| closeups-cars | drive | 249 | 653962 | stepped | – | 1.664 | 18 | 0 | 0 | pass |
| closeups-fast | drive | 247 | 618685 | stepped | – | 2.701 | 18 | 0 | 0 | pass |
| closeups-odd | drive | 246 | 627653 | stepped | – | 2.185 | 18 | 0 | 0 | pass |
| closeups-night | drive | 262 | 668650 | stepped | – | 2.219 | 18 | 0 | 0 | pass |
| handling-auto | drive | 195 | 67429 | 125 | 8.1 | 0.42 | 8 | 0 | 0 | pass |
| handling-taxi | drive | 195 | 73984 | 125 | 8.1 | 0.461 | 8 | 0 | 0 | pass |
| handling-bus | drive | 195 | 80044 | 125 | 8.3 | 0.437 | 8 | 0 | 0 | pass |
| handling-scooter | drive | 195 | 68612 | 125 | 8.1 | 0.465 | 8 | 0 | 0 | pass |
| handling-bike | drive | 195 | 67703 | 125 | 8.2 | 0.502 | 8 | 0 | 0 | pass |
| handling-hatch | drive | 195 | 74952 | 125 | 8.1 | 0.383 | 8 | 0 | 0 | pass |
| handling-sedan | drive | 195 | 75016 | 125 | 8.1 | 0.398 | 8 | 0 | 0 | pass |
| handling-suv | drive | 195 | 75560 | 125 | 8.2 | 0.45 | 8 | 0 | 0 | pass |
| handling-sports | drive | 195 | 74520 | 125 | 8.1 | 0.403 | 8 | 0 | 0 | pass |
| handling-police | drive | 195 | 78284 | 125 | 8.1 | 0.447 | 8 | 0 | 0 | pass |
| handling-van | drive | 195 | 76104 | 125 | 8.1 | 0.465 | 8 | 0 | 0 | pass |
| handling-sedan2 | drive | 195 | 75920 | 125 | 8.1 | 0.503 | 8 | 0 | 0 | pass |
| handling-sedan3 | drive | 195 | 73488 | 125 | 8.1 | 0.415 | 8 | 0 | 0 | pass |
| handling-sports2 | drive | 195 | 74136 | 125 | 8.1 | 0.388 | 8 | 0 | 0 | pass |
| handling-sports3 | drive | 195 | 72246 | 125 | 8.1 | 0.402 | 8 | 0 | 0 | pass |
| enter-exit | drive | 240 | 559122 | stepped | – | 1.188 | 18 | 0 | 0 | pass |
| pull-out | drive | 242 | 563378 | stepped | – | 1.393 | 18 | 3 | 0 | pass |
| bail-out | drive | 238 | 539594 | stepped | – | 1.278 | 18 | 0 | 0 | pass |
| on-foot | drive | 237 | 53182 | 125 | 8.1 | 0.521 | 7 | 0 | 0 | pass |
| crash-and-burn | drive | 28 | 74450 | stepped | – | 0.313 | 8 | 0 | 0 | pass |
| breakable | drive | 27 | 71480 | stepped | – | 0.392 | 8 | 0 | 0 | pass |
| street-smash | drive | 267 | 741756 | stepped | – | 0.934 | 18 | 0 | 0 | pass |
| hits-to-destroy | drive | 30 | 74740 | stepped | – | 0.305 | 8 | 0 | 0 | pass |
| street-props | drive | 28 | 74480 | stepped | – | 0.386 | 8 | 0 | 0 | pass |
| chase-cams | drive | 242 | 627506 | stepped | – | 1.149 | 18 | 0 | 0 | pass |
| headlights-night | drive | 236 | 596792 | stepped | – | 2.205 | 22 | 0 | 0 | pass |
| boat-gateway | drive | 286 | 929911 | stepped | – | 0.303 | 8 | 0 | 0 | pass |
| fleet-perf | drive | 95 | 231071 | 125 | 8.6 | 1.567 | 35 | 0 | 0 | pass |
| fleet-28 | drive | 76 | 124444 | stepped | – | 1.799 | 35 | 0 | 0 | pass |
| fleet-64 | drive | 96 | 207752 | stepped | – | 0.965 | 71 | 0 | 0 | pass |
| coach-inside | drive | 302 | 1203654 | stepped | – | 7.807 | 27 | 60 | 0 | pass |
| damage-look | drive | 278 | 778608 | stepped | – | 0.76 | 21 | 0 | 0 | pass |
| lamp-out | drive | 320 | 980699 | stepped | – | 4.729 | 18 | 0 | 0 | pass |
| fx9-dry | fx9 | 231 | 556450 | stepped | – | 0.658 | 8 | 0 | 0 | pass |
| fx9-handbrake | fx9 | 231 | 455161 | stepped | – | 0.264 | 8 | 0 | 0 | pass |
| fx9-brake-spin | fx9 | 250 | 545533 | stepped | – | 0.843 | 18 | 0 | 0 | pass |
| fx9-sand | fx9 | 258 | 649485 | stepped | – | 0.883 | 12 | 0 | 0 | pass |
| fx9-rain | fx9 | 235 | 616657 | stepped | – | 1.103 | 14 | 0 | 0 | pass |
| fx9-traffic | fx9 | 233 | 565025 | stepped | – | 0.831 | 9 | 0 | 0 | pass |
| fx9-cost | fx9 | 251 | 629891 | stepped | – | 0.957 | 16 | 0 | 0 | pass |
| fx9-auto-engine | fx9 | 175 | 700125 | stepped | – | 0 | 6 | 0 | 0 | pass |
| gait8-player | gait8 | 185 | 792389 | stepped | – | 2.957 | 14 | 0 | 0 | pass |
| gait8-people | gait8 | 185 | 571621 | stepped | – | 2.488 | 14 | 0 | 0 | pass |
| gait8-character | gait8 | 185 | 578661 | stepped | – | 3.488 | 14 | 0 | 0 | pass |
| gait8-measure | gait8 | 167 | 694619 | stepped | – | 0 | 6 | 0 | 0 | pass |
| gait8-changes | gait8 | 204 | 610896 | stepped | – | 1.189 | 13 | 0 | 0 | pass |
| gait8-street | gait8 | 222 | 656343 | stepped | – | 3.347 | 12 | 158 | 0 | pass |
| fresh-start | guide | 227 | 592098 | stepped | – | 0.29 | 7 | 0 | 0 | pass |
| follow-the-line | guide | 290 | 801566 | stepped | – | 0.692 | 14 | 0 | 0 | pass |
| lines-m1_delivery | guide | 287 | 698069 | stepped | – | 0.876 | 18 | 6 | 0 | pass |
| lines-m2_chase | guide | 318 | 637105 | stepped | – | 1.045 | 18 | 1 | 0 | pass |
| lines-m3_tail | guide | 302 | 1207231 | stepped | – | 0.286 | 7 | 2 | 0 | pass |
| lines-m4_heist | guide | 319 | 272137 | stepped | – | 0.925 | 14 | 4 | 0 | pass |
| lines-m5_finale | guide | 330 | 556335 | stepped | – | 0.646 | 18 | 0 | 0 | pass |
| lines-m6_maproom | guide | 334 | 658794 | stepped | – | 0.819 | 18 | 1 | 0 | pass |
| lines-m7_ice | guide | 312 | 635984 | stepped | – | 0.999 | 18 | 8 | 0 | pass |
| lines-j_dabba | guide | 105 | 390095 | stepped | – | 1.093 | 7 | 0 | 0 | pass |
| lines-j_sights | guide | 105 | 390095 | stepped | – | 1.336 | 7 | 0 | 0 | pass |
| lines-j_launch | guide | 106 | 395219 | stepped | – | 1.436 | 8 | 0 | 0 | pass |
| lines-s_yacht | guide | 106 | 399671 | stepped | – | 1.527 | 8 | 0 | 0 | pass |
| tail-target | guide | 299 | 748070 | stepped | – | 0.758 | 17 | 0 | 0 | pass |
| fail-retry | guide | 285 | 727190 | stepped | – | 1.397 | 19 | 0 | 0 | pass |
| armed-hints | guide | 254 | 623789 | stepped | – | 0.17 | 8 | 0 | 0 | pass |
| missions-page | guide | 253 | 719392 | stepped | – | 0.96 | 17 | 0 | 0 | pass |
| beacon-day | guide | 257 | 737525 | stepped | – | 0.478 | 12 | 0 | 0 | pass |
| beacon-night | guide | 276 | 756371 | stepped | – | 0.407 | 11 | 0 | 0 | pass |
| hill8-lanes | hill8 | 176 | 700512 | stepped | – | 0 | 9 | 0 | 0 | pass |
| hill8-drive-1 | hill8 | 0 | 0 | stepped | – | 0.186 | 8 | 0 | 0 | pass |
| hill8-drive-2 | hill8 | 0 | 0 | stepped | – | 0.18 | 8 | 0 | 0 | pass |
| hill8-drive-3 | hill8 | 0 | 0 | stepped | – | 0.197 | 8 | 0 | 0 | pass |
| hill8-drive-4 | hill8 | 0 | 0 | stepped | – | 0.198 | 8 | 0 | 0 | pass |
| hill8-climb | hill8 | 0 | 0 | stepped | – | 0.325 | 8 | 0 | 0 | pass |
| hill8-gates | hill8 | 163 | 708361 | stepped | – | 0 | 6 | 0 | 0 | pass |
| hill8-enter | hill8 | 129 | 404415 | 125 | 8.2 | 0.967 | 12 | 0 | 0 | pass |
| hill8-garden | hill8 | 258 | 734329 | 123.5 | 16.1 | 3.395 | 32 | 42 | 0 | pass |
| hill8-tower-gate-day | hill8 | 259 | 1029629 | 62.1 | 24.5 | 5.353 | 70 | 77 | 0 | pass |
| hill8-tower-gate-night | hill8 | 264 | 1026513 | 62.5 | 23.9 | 4.777 | 70 | 74 | 0 | pass |
| hill8-tower-near-night | hill8 | 194 | 768773 | 125 | 16.1 | 3.715 | 70 | 73 | 0 | pass |
| hill8-from-marine-day | hill8 | 113 | 299045 | 125 | 8.2 | 1.33 | 7 | 0 | 0 | pass |
| hill8-from-marine-night | hill8 | 180 | 586049 | 62.5 | 24.1 | 5.388 | 70 | 116 | 0 | pass |
| hill8-aerial | hill8 | 102 | 468565 | 125 | 8.6 | 1.762 | 22 | 17 | 0 | pass |
| hill8-road-up | hill8 | 170 | 630622 | 62.1 | 32 | 6.914 | 70 | 153 | 0 | pass |
| hill8-mansion_1 | hill8 | 164 | 689370 | 63.3 | 23.9 | 3.946 | 39 | 66 | 0 | pass |
| hill8-mansion_2 | hill8 | 145 | 611315 | 125 | 16.1 | 3.616 | 34 | 69 | 0 | pass |
| hill8-mansion_3 | hill8 | 136 | 581439 | 122 | 16.3 | 3.817 | 31 | 64 | 0 | pass |
| hill8-mansion_4 | hill8 | 206 | 1004976 | 62.5 | 17.3 | 4.829 | 69 | 78 | 0 | pass |
| hill8-mansion_5 | hill8 | 186 | 837045 | 62.9 | 16.1 | 4.788 | 70 | 80 | 0 | pass |
| hill8-mansion_6 | hill8 | 271 | 1011028 | 62.5 | 17.1 | 3.43 | 30 | 65 | 0 | pass |
| hill8-mansion_7 | hill8 | 235 | 844834 | 123.5 | 16.1 | 3.251 | 38 | 68 | 0 | pass |
| hill8-gate-street | hill8 | 149 | 612729 | 122 | 16.5 | 3.874 | 44 | 52 | 0 | pass |
| hill9-from-marine | hill9 | 158 | 502565 | 122 | 16.4 | 4.098 | 65 | 83 | 0 | pass |
| hill9-from-marine-night | hill9 | 184 | 564801 | 62.5 | 24 | 4.494 | 69 | 124 | 0 | pass |
| hill9-from-chowpatty | hill9 | 124 | 446289 | 123.5 | 17 | 3.143 | 17 | 174 | 0 | pass |
| hill9-from-sand | hill9 | 149 | 581513 | 122 | 16.5 | 3.276 | 38 | 191 | 0 | pass |
| hill9-aerial | hill9 | 101 | 468437 | 125 | 8.3 | 1.677 | 24 | 17 | 0 | pass |
| hill9-aerial-east | hill9 | 141 | 622942 | 125 | 8.1 | 1.35 | 7 | 106 | 0 | pass |
| hill9-aerial-south | hill9 | 82 | 306582 | 125 | 8.3 | 0.845 | 7 | 0 | 0 | pass |
| hill9-ridge-road | hill9 | 192 | 892467 | 62.5 | 24.1 | 4.207 | 53 | 69 | 0 | pass |
| hill9-ridge-road-west | hill9 | 287 | 1241914 | 62.5 | 31.5 | 5.396 | 70 | 78 | 0 | pass |
| hill9-pleasant-road | hill9 | 186 | 864409 | 62.9 | 16.4 | 3.51 | 43 | 70 | 0 | pass |
| hill9-pleasant-west | hill9 | 263 | 1212936 | 62.5 | 24.1 | 4.327 | 70 | 77 | 0 | pass |
| hill9-climb | hill9 | 159 | 671804 | 62.5 | 31.7 | 5.968 | 62 | 133 | 0 | pass |
| hill9-tower-gate | hill9 | 250 | 996524 | 62.5 | 16.7 | 4.571 | 70 | 77 | 0 | pass |
| hill9-tower-base | hill9 | 197 | 788564 | 125 | 16.1 | 4.335 | 70 | 69 | 0 | pass |
| hill9-tower-20m | hill9 | 131 | 637186 | 125 | 16.1 | 3.684 | 70 | 71 | 0 | pass |
| hill9-garden | hill9 | 278 | 887798 | 64.5 | 16.2 | 3.349 | 43 | 60 | 0 | pass |
| hill9-garden-down | hill9 | 234 | 695499 | 125 | 16.1 | 3.111 | 40 | 53 | 0 | pass |
| hill9-mansion-3 | hill9 | 202 | 928784 | 62.5 | 24.5 | 4.838 | 70 | 78 | 0 | pass |
| hill9-mansion-1-gate | hill9 | 260 | 976167 | 62.1 | 24.6 | 5.634 | 56 | 77 | 0 | pass |
| hill9-map | hill9 | 260 | 1439548 | 62.5 | 24.2 | 4.518 | 38 | 169 | 0 | pass |
| jack9-car | jack9 | 157 | 337234 | stepped | – | 1.226 | 18 | 3 | 0 | pass |
| jack9-taxi | jack9 | 157 | 336272 | stepped | – | 1.227 | 18 | 3 | 0 | pass |
| jack9-auto | jack9 | 156 | 330321 | stepped | – | 1.451 | 18 | 3 | 0 | pass |
| jack9-bike | jack9 | 273 | 553006 | stepped | – | 1.765 | 18 | 3 | 0 | pass |
| jack9-bus | jack9 | 210 | 542563 | stepped | – | 1.476 | 18 | 3 | 0 | pass |
| jack9-police | jack9 | 159 | 339340 | stepped | – | 1.279 | 18 | 3 | 0 | pass |
| jack9-rolling | jack9 | 154 | 333922 | stepped | – | 1.181 | 17 | 3 | 0 | pass |
| jack9-super | jack9 | 157 | 334556 | stepped | – | 1.242 | 18 | 3 | 0 | FAIL |
| jack9-glass | jack9 | 262 | 643901 | stepped | – | 2.482 | 23 | 0 | 0 | pass |
| jack9-leaves | jack9 | 152 | 318435 | stepped | – | 2.811 | 17 | 1 | 0 | pass |
| jack9-ordinary | jack9 | 246 | 556616 | stepped | – | 0.778 | 18 | 0 | 0 | pass |
| traffic9-marine-1947 | traffic9 | 362 | 1225699 | stepped | – | 5.764 | 70 | 147 | 0 | FAIL |
| traffic9-lines-noon-1947 | traffic9 | 349 | 1043896 | stepped | – | 3.37 | 70 | 110 | 0 | pass |
| traffic9-lines-evening-1947 | traffic9 | 353 | 1034955 | stepped | – | 5.924 | 70 | 146 | 0 | FAIL |
| traffic9-lines-night-1947 | traffic9 | 325 | 796415 | stepped | – | 0.575 | 19 | 26 | 0 | pass |
| traffic9-marine-7 | traffic9 | 363 | 1189367 | stepped | – | 4.979 | 70 | 146 | 0 | FAIL |
| traffic9-lines-noon-7 | traffic9 | 335 | 1037602 | stepped | – | 4.711 | 70 | 111 | 0 | pass |
| traffic9-lines-evening-7 | traffic9 | 324 | 1115809 | stepped | – | 4.897 | 70 | 146 | 0 | pass |
| traffic9-lines-night-7 | traffic9 | 313 | 784363 | stepped | – | 0.815 | 19 | 30 | 0 | FAIL |
| traffic9-marine-2026 | traffic9 | 366 | 1178904 | stepped | – | 3.336 | 70 | 140 | 0 | pass |
| traffic9-lines-noon-2026 | traffic9 | 337 | 1014178 | stepped | – | 4.044 | 70 | 112 | 0 | pass |
| traffic9-lines-evening-2026 | traffic9 | 323 | 1066739 | stepped | – | 4.15 | 70 | 143 | 0 | pass |
| traffic9-lines-night-2026 | traffic9 | 308 | 783201 | stepped | – | 0.751 | 19 | 26 | 0 | pass |
| ui9-menu | ui9 | 211 | 575901 | 125 | 8.1 | 0.102 | 13 | 41 | 0 | pass |
| ui9-hud | ui9 | 270 | 750833 | 125 | 8.1 | 0.148 | 11 | 34 | 0 | pass |
| ui9-more | ui9 | 233 | 629546 | 125 | 15.9 | 1.602 | 15 | 39 | 0 | pass |
| ui9-cost | ui9 | 263 | 690665 | 125 | 16.1 | 2.421 | 29 | 63 | 0 | pass |
| view9-foot | view9 | 258 | 596420 | stepped | – | 1.566 | 9 | 64 | 0 | pass |
| view9-wheel | view9 | 234 | 640893 | stepped | – | 1.278 | 14 | 20 | 0 | pass |
| view9-drive | view9 | 287 | 765447 | stepped | – | 3.418 | 43 | 46 | 0 | pass |
| view9-keeps | view9 | 267 | 761449 | stepped | – | 0.892 | 18 | 0 | 0 | pass |
| view9-train | view9 | 285 | 1098208 | stepped | – | 1.221 | 13 | 31 | 0 | pass |
| view9-seat | view9 | 304 | 577636 | stepped | – | 1.017 | 7 | 60 | 0 | pass |
| view9-smooth | view9 | 299 | 611312 | 125 | 8.4 | 1.464 | 13 | 47 | 0 | pass |
| view9-escape | view9 | 216 | 601166 | 122 | 8.3 | 1.347 | 13 | 63 | 0 | pass |

## Play traces

| Scenario | Trace | Samples | Metrics |
|---|---|---|---|
| handling-auto | accel | 179 | seconds: 19.9; distanceM: 257.8; topKmh: 63.4; moved: true; modes: driving; zeroTo40s: 5.57; zeroTo60s: 14.3; zeroTo100s: null |
| handling-auto | brake | 56 | seconds: 3.5; distanceM: 17.6; topKmh: 54.8; moved: true; modes: driving; fromKmh: 54.8; stopDistanceM: 16.9; stopSeconds: 2.22 |
| handling-auto | turn25 | 45 | seconds: 4.9; distanceM: 34.3; topKmh: 25.1; moved: true; modes: driving; yawRateDegS: 55.3; meanKmh: 24.9; radiusM: 7.2; maxRollDeg: 5.1 |
| handling-auto | slalom | 113 | seconds: 7; distanceM: 77.4; topKmh: 40.1; moved: true; modes: driving; maxRollDeg: 14.6; headingSwingDeg: 47.3; endKmh: 39.8 |
| handling-auto | full-lock | 72 | seconds: 4.5; distanceM: 65.7; topKmh: 58; moved: true; modes: driving; yawRateDegS: 25.2; meanKmh: 50.3; radiusM: 31.7; maxRollDeg: 14.6 |
| handling-auto | handbrake | 25 | seconds: 1.5; distanceM: 17.4; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 99.3; meanKmh: 19; radiusM: 3; maxRollDeg: 4.7 |
| handling-auto | liftoff-power | 20 | seconds: 1.2; distanceM: 20.5; topKmh: 65; moved: true; modes: driving; yawRateDegS: 25.7; meanKmh: 60; radiusM: 37.1; maxRollDeg: 17.3 |
| handling-auto | liftoff | 24 | seconds: 1.4; distanceM: 20.4; topKmh: 58.6; moved: true; modes: driving; yawRateDegS: 35.5; meanKmh: 45.6; radiusM: 20.4; maxRollDeg: 13.8 |
| handling-taxi | accel | 107 | seconds: 12; distanceM: 180.5; topKmh: 87.4; moved: true; modes: driving; zeroTo40s: 3.58; zeroTo60s: 5.96; zeroTo100s: null |
| handling-taxi | brake | 55 | seconds: 3.5; distanceM: 21; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 20.2; stopSeconds: 2.4 |
| handling-taxi | turn40 | 46 | seconds: 4.9; distanceM: 54.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 31.7; meanKmh: 39.6; radiusM: 19.9; maxRollDeg: 6.4 |
| handling-taxi | slalom | 113 | seconds: 7; distanceM: 88.3; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 9.7; headingSwingDeg: 50.6; endKmh: 44.9 |
| handling-taxi | handbrake | 24 | seconds: 1.5; distanceM: 18.3; topKmh: 59.5; moved: true; modes: driving; yawRateDegS: 130.4; meanKmh: 26; radiusM: 3.2; maxRollDeg: 4.8 |
| handling-taxi | liftoff-power | 20 | seconds: 1.2; distanceM: 21.6; topKmh: 65.7; moved: true; modes: driving; yawRateDegS: 27.9; meanKmh: 65.2; radiusM: 37.2; maxRollDeg: 8.1 |
| handling-taxi | liftoff | 24 | seconds: 1.4; distanceM: 23; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 34.1; meanKmh: 51.3; radiusM: 23.9; maxRollDeg: 7.2 |
| handling-bus | accel | 325 | seconds: 36; distanceM: 526.3; topKmh: 70.8; moved: true; modes: driving; zeroTo40s: 8.42; zeroTo60s: 16.96; zeroTo100s: null |
| handling-bus | brake | 56 | seconds: 3.4; distanceM: 26.4; topKmh: 55; moved: true; modes: driving; fromKmh: 55; stopDistanceM: 26.4; stopSeconds: 3.45 |
| handling-bus | turn40 | 45 | seconds: 5; distanceM: 54.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 16.2; meanKmh: 39; radiusM: 38.2; maxRollDeg: 4.2 |
| handling-bus | slalom | 113 | seconds: 7; distanceM: 87; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.7; headingSwingDeg: 27.8; endKmh: 45 |
| handling-bus | handbrake | 24 | seconds: 1.4; distanceM: 20.4; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 27; meanKmh: 46; radiusM: 27.1; maxRollDeg: 8.5 |
| handling-bus | liftoff-power | 19 | seconds: 1.2; distanceM: 20.8; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 17.2; meanKmh: 62.4; radiusM: 57.7; maxRollDeg: 7 |
| handling-bus | liftoff | 25 | seconds: 1.5; distanceM: 22.3; topKmh: 61.3; moved: true; modes: driving; yawRateDegS: 17; meanKmh: 49.5; radiusM: 46.2; maxRollDeg: 5.7 |
| handling-scooter | accel | 108 | seconds: 12; distanceM: 173; topKmh: 76.5; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 6.11; zeroTo100s: null |
| handling-scooter | brake | 57 | seconds: 3.5; distanceM: 18; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 16.8; stopSeconds: 2.05 |
| handling-scooter | turn40 | 46 | seconds: 5; distanceM: 55.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 35.6; meanKmh: 39.9; radiusM: 17.8; maxRollDeg: 35.9 |
| handling-scooter | slalom | 112 | seconds: 7; distanceM: 87.1; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 39.3; headingSwingDeg: 45.2; endKmh: 44.9 |
| handling-scooter | handbrake | 25 | seconds: 1.5; distanceM: 16.3; topKmh: 59.8; moved: true; modes: driving; yawRateDegS: 69; meanKmh: 6.8; radiusM: 1.6; maxRollDeg: 30.5 |
| handling-scooter | liftoff-power | 19 | seconds: 1.1; distanceM: 20.5; topKmh: 65.1; moved: true; modes: driving; yawRateDegS: 20.7; meanKmh: 65; radiusM: 49.9; maxRollDeg: 39.9 |
| handling-scooter | liftoff | 24 | seconds: 1.5; distanceM: 23.1; topKmh: 64.9; moved: true; modes: driving; yawRateDegS: 30.4; meanKmh: 51.7; radiusM: 27.1; maxRollDeg: 42.3 |
| handling-bike | accel | 106 | seconds: 12; distanceM: 289.7; topKmh: 129.4; moved: true; modes: driving; zeroTo40s: 1.87; zeroTo60s: 2.91; zeroTo100s: 6.12 |
| handling-bike | brake | 57 | seconds: 3.5; distanceM: 15.4; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 13.2; stopSeconds: 1.62 |
| handling-bike | turn40 | 46 | seconds: 5; distanceM: 55.4; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 39.2; meanKmh: 40; radiusM: 16.3; maxRollDeg: 38.5 |
| handling-bike | slalom | 111 | seconds: 6.9; distanceM: 86.8; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 42.6; headingSwingDeg: 48.9; endKmh: 44.9 |
| handling-bike | handbrake | 25 | seconds: 1.5; distanceM: 17.4; topKmh: 60; moved: true; modes: driving; yawRateDegS: 94.9; meanKmh: 13; radiusM: 2.2; maxRollDeg: 31.7 |
| handling-bike | liftoff-power | 20 | seconds: 1.2; distanceM: 23.2; topKmh: 76.9; moved: true; modes: driving; yawRateDegS: 18.8; meanKmh: 74.1; radiusM: 62.7; maxRollDeg: 38.1 |
| handling-bike | liftoff | 25 | seconds: 1.5; distanceM: 28.7; topKmh: 77.6; moved: true; modes: driving; yawRateDegS: 29; meanKmh: 64.5; radiusM: 35.4; maxRollDeg: 46.4 |
| handling-hatch | accel | 108 | seconds: 12; distanceM: 211.6; topKmh: 107; moved: true; modes: driving; zeroTo40s: 3.28; zeroTo60s: 5.03; zeroTo100s: 10.48 |
| handling-hatch | brake | 56 | seconds: 3.5; distanceM: 18.1; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 15.3; stopSeconds: 1.77 |
| handling-hatch | turn40 | 46 | seconds: 4.9; distanceM: 54.5; topKmh: 40; moved: true; modes: driving; yawRateDegS: 37.5; meanKmh: 39.9; radiusM: 16.9; maxRollDeg: 4.7 |
| handling-hatch | slalom | 112 | seconds: 7; distanceM: 87.3; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 5.4; headingSwingDeg: 44.3; endKmh: 44.9 |
| handling-hatch | handbrake | 24 | seconds: 1.4; distanceM: 16.8; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 137.4; meanKmh: 25.5; radiusM: 3; maxRollDeg: 3.7 |
| handling-hatch | liftoff-power | 20 | seconds: 1.2; distanceM: 22.2; topKmh: 69.7; moved: true; modes: driving; yawRateDegS: 21.1; meanKmh: 68.8; radiusM: 51.8; maxRollDeg: 4.7 |
| handling-hatch | liftoff | 25 | seconds: 1.5; distanceM: 25.5; topKmh: 69.9; moved: true; modes: driving; yawRateDegS: 40.5; meanKmh: 54.1; radiusM: 21.2; maxRollDeg: 4.8 |
| handling-sedan | accel | 108 | seconds: 11.9; distanceM: 227.6; topKmh: 122.2; moved: true; modes: driving; zeroTo40s: 3.24; zeroTo60s: 4.87; zeroTo100s: 8.75 |
| handling-sedan | brake | 56 | seconds: 3.4; distanceM: 18.4; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 14.8; stopSeconds: 1.7 |
| handling-sedan | turn40 | 46 | seconds: 4.9; distanceM: 54.9; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 33.8; meanKmh: 39.9; radiusM: 18.8; maxRollDeg: 3.8 |
| handling-sedan | slalom | 112 | seconds: 7; distanceM: 87.1; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 4.8; headingSwingDeg: 42.5; endKmh: 44.7 |
| handling-sedan | handbrake | 24 | seconds: 1.4; distanceM: 16.8; topKmh: 60; moved: true; modes: driving; yawRateDegS: 133.9; meanKmh: 24.3; radiusM: 2.9; maxRollDeg: 3.2 |
| handling-sedan | liftoff-power | 20 | seconds: 1.2; distanceM: 22.8; topKmh: 70.6; moved: true; modes: driving; yawRateDegS: 22.1; meanKmh: 69.8; radiusM: 50.3; maxRollDeg: 4.4 |
| handling-sedan | liftoff | 24 | seconds: 1.4; distanceM: 25.5; topKmh: 70.8; moved: true; modes: driving; yawRateDegS: 24.6; meanKmh: 58.3; radiusM: 37.8; maxRollDeg: 4.6 |
| handling-suv | accel | 106 | seconds: 11.9; distanceM: 225.5; topKmh: 111; moved: true; modes: driving; zeroTo40s: 2.83; zeroTo60s: 4.41; zeroTo100s: 9.62 |
| handling-suv | brake | 56 | seconds: 3.5; distanceM: 19.7; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 18; stopSeconds: 2.13 |
| handling-suv | turn40 | 46 | seconds: 4.9; distanceM: 55; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 28.2; meanKmh: 40; radiusM: 22.6; maxRollDeg: 4.9 |
| handling-suv | slalom | 110 | seconds: 6.9; distanceM: 86.8; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 7.3; headingSwingDeg: 39.8; endKmh: 45 |
| handling-suv | handbrake | 25 | seconds: 1.5; distanceM: 17.3; topKmh: 60; moved: true; modes: driving; yawRateDegS: 97.1; meanKmh: 13.5; radiusM: 2.2; maxRollDeg: 5.2 |
| handling-suv | liftoff-power | 20 | seconds: 1.2; distanceM: 22.4; topKmh: 71.5; moved: true; modes: driving; yawRateDegS: 17.2; meanKmh: 70.1; radiusM: 64.9; maxRollDeg: 6.5 |
| handling-suv | liftoff | 25 | seconds: 1.5; distanceM: 26.6; topKmh: 71.8; moved: true; modes: driving; yawRateDegS: 22.7; meanKmh: 58.7; radiusM: 41.2; maxRollDeg: 6.6 |
| handling-sports | accel | 108 | seconds: 12; distanceM: 403.1; topKmh: 196.8; moved: true; modes: driving; zeroTo40s: 1.68; zeroTo60s: 2.47; zeroTo100s: 4.23 |
| handling-sports | brake | 54 | seconds: 3.5; distanceM: 19; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 12; stopSeconds: 1.45 |
| handling-sports | turn40 | 45 | seconds: 4.9; distanceM: 54.8; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 44; meanKmh: 40; radiusM: 14.4; maxRollDeg: 2.1 |
| handling-sports | slalom | 111 | seconds: 7; distanceM: 90.2; topKmh: 45.6; moved: true; modes: driving; maxRollDeg: 2.8; headingSwingDeg: 69.4; endKmh: 44.7 |
| handling-sports | handbrake | 24 | seconds: 1.5; distanceM: 15.8; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 110.5; meanKmh: 22; radiusM: 3.2; maxRollDeg: 1.8 |
| handling-sports | liftoff-power | 20 | seconds: 1.2; distanceM: 23.7; topKmh: 76.7; moved: true; modes: driving; yawRateDegS: 46.3; meanKmh: 75.1; radiusM: 25.8; maxRollDeg: 2.1 |
| handling-sports | liftoff | 24 | seconds: 1.5; distanceM: 27.2; topKmh: 76.2; moved: true; modes: driving; yawRateDegS: 16.2; meanKmh: 51.3; radiusM: 50.5; maxRollDeg: 2.4 |
| handling-police | accel | 107 | seconds: 11.9; distanceM: 268.4; topKmh: 131; moved: true; modes: driving; zeroTo40s: 2.35; zeroTo60s: 3.49; zeroTo100s: 7.02 |
| handling-police | brake | 56 | seconds: 3.5; distanceM: 18.6; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 15.6; stopSeconds: 1.87 |
| handling-police | turn40 | 46 | seconds: 5; distanceM: 55.4; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 32.7; meanKmh: 40; radiusM: 19.5; maxRollDeg: 4.1 |
| handling-police | slalom | 110 | seconds: 7; distanceM: 87.6; topKmh: 45.3; moved: true; modes: driving; maxRollDeg: 5.6; headingSwingDeg: 42.6; endKmh: 45.2 |
| handling-police | handbrake | 24 | seconds: 1.4; distanceM: 17.2; topKmh: 60; moved: true; modes: driving; yawRateDegS: 122.9; meanKmh: 22; radiusM: 2.9; maxRollDeg: 3.6 |
| handling-police | liftoff-power | 20 | seconds: 1.2; distanceM: 23.3; topKmh: 76.7; moved: true; modes: driving; yawRateDegS: 16.9; meanKmh: 74.2; radiusM: 69.9; maxRollDeg: 4.7 |
| handling-police | liftoff | 24 | seconds: 1.5; distanceM: 28.4; topKmh: 76.9; moved: true; modes: driving; yawRateDegS: 25.3; meanKmh: 63.7; radiusM: 40.1; maxRollDeg: 5.5 |
| handling-van | accel | 178 | seconds: 19.9; distanceM: 381.7; topKmh: 103; moved: true; modes: driving; zeroTo40s: 3.96; zeroTo60s: 6.38; zeroTo100s: 17.98 |
| handling-van | brake | 48 | seconds: 3.5; distanceM: 20.9; topKmh: 59.6; moved: true; modes: driving; fromKmh: 59.6; stopDistanceM: 20.3; stopSeconds: 2.43 |
| handling-van | turn40 | 45 | seconds: 4.9; distanceM: 54.4; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 26.8; meanKmh: 40; radiusM: 23.7; maxRollDeg: 5.4 |
| handling-van | slalom | 109 | seconds: 7; distanceM: 87.5; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 8.8; headingSwingDeg: 41.1; endKmh: 45 |
| handling-van | handbrake | 24 | seconds: 1.5; distanceM: 17.4; topKmh: 59.7; moved: true; modes: driving; yawRateDegS: 92; meanKmh: 13.1; radiusM: 2.3; maxRollDeg: 4.6 |
| handling-van | liftoff-power | 19 | seconds: 1.2; distanceM: 21.1; topKmh: 65.4; moved: true; modes: driving; yawRateDegS: 22.5; meanKmh: 65.1; radiusM: 46; maxRollDeg: 7.4 |
| handling-van | liftoff | 24 | seconds: 1.5; distanceM: 23.4; topKmh: 65.4; moved: true; modes: driving; yawRateDegS: 30.2; meanKmh: 52; radiusM: 27.4; maxRollDeg: 7.4 |
| handling-sedan2 | accel | 106 | seconds: 12; distanceM: 322.5; topKmh: 157.8; moved: true; modes: driving; zeroTo40s: 1.99; zeroTo60s: 3.06; zeroTo100s: 5.39 |
| handling-sedan2 | brake | 55 | seconds: 3.5; distanceM: 18.2; topKmh: 59.8; moved: true; modes: driving; fromKmh: 59.8; stopDistanceM: 13.9; stopSeconds: 1.7 |
| handling-sedan2 | turn40 | 45 | seconds: 4.9; distanceM: 54.6; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 34; meanKmh: 39.9; radiusM: 18.7; maxRollDeg: 3.7 |
| handling-sedan2 | slalom | 111 | seconds: 7; distanceM: 88; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 5.1; headingSwingDeg: 49.9; endKmh: 44.9 |
| handling-sedan2 | handbrake | 23 | seconds: 1.4; distanceM: 15.7; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 101.6; meanKmh: 14.7; radiusM: 2.3; maxRollDeg: 3.4 |
| handling-sedan2 | liftoff-power | 18 | seconds: 1.1; distanceM: 23.3; topKmh: 78.6; moved: true; modes: driving; yawRateDegS: 34.7; meanKmh: 76.8; radiusM: 35.2; maxRollDeg: 3.4 |
| handling-sedan2 | liftoff | 25 | seconds: 1.5; distanceM: 29.3; topKmh: 78.7; moved: true; modes: driving; yawRateDegS: 17.3; meanKmh: 60.6; radiusM: 55.8; maxRollDeg: 4.2 |
| handling-sedan3 | accel | 106 | seconds: 11.9; distanceM: 190.6; topKmh: 100.7; moved: true; modes: driving; zeroTo40s: 3.78; zeroTo60s: 5.8; zeroTo100s: 11.75 |
| handling-sedan3 | brake | 57 | seconds: 3.5; distanceM: 19; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 16.8; stopSeconds: 1.95 |
| handling-sedan3 | turn40 | 43 | seconds: 5; distanceM: 55; topKmh: 40.1; moved: true; modes: driving; yawRateDegS: 33.7; meanKmh: 39.8; radiusM: 18.8; maxRollDeg: 5 |
| handling-sedan3 | slalom | 110 | seconds: 6.9; distanceM: 86.9; topKmh: 45.2; moved: true; modes: driving; maxRollDeg: 6.1; headingSwingDeg: 42.5; endKmh: 44.9 |
| handling-sedan3 | handbrake | 24 | seconds: 1.5; distanceM: 17.3; topKmh: 60; moved: true; modes: driving; yawRateDegS: 133.6; meanKmh: 25.2; radiusM: 3; maxRollDeg: 3.3 |
| handling-sedan3 | liftoff-power | 19 | seconds: 1.1; distanceM: 21.1; topKmh: 68; moved: true; modes: driving; yawRateDegS: 21.1; meanKmh: 67.7; radiusM: 50.9; maxRollDeg: 5.5 |
| handling-sedan3 | liftoff | 23 | seconds: 1.5; distanceM: 24.8; topKmh: 68; moved: true; modes: driving; yawRateDegS: 21.5; meanKmh: 55.1; radiusM: 40.7; maxRollDeg: 5.7 |
| handling-sports2 | accel | 105 | seconds: 12; distanceM: 334.1; topKmh: 173.7; moved: true; modes: driving; zeroTo40s: 2.14; zeroTo60s: 3.16; zeroTo100s: 5.39 |
| handling-sports2 | brake | 56 | seconds: 3.5; distanceM: 17.7; topKmh: 59.9; moved: true; modes: driving; fromKmh: 59.9; stopDistanceM: 13; stopSeconds: 1.51 |
| handling-sports2 | turn40 | 46 | seconds: 5; distanceM: 55.2; topKmh: 40.2; moved: true; modes: driving; yawRateDegS: 36.1; meanKmh: 40; radiusM: 17.7; maxRollDeg: 2.2 |
| handling-sports2 | slalom | 112 | seconds: 7; distanceM: 89.2; topKmh: 45.4; moved: true; modes: driving; maxRollDeg: 3; headingSwingDeg: 60.1; endKmh: 45 |
| handling-sports2 | handbrake | 24 | seconds: 1.4; distanceM: 16.6; topKmh: 59.7; moved: true; modes: driving; yawRateDegS: 122.4; meanKmh: 23.8; radiusM: 3.1; maxRollDeg: 2.2 |
| handling-sports2 | liftoff-power | 20 | seconds: 1.2; distanceM: 23.5; topKmh: 81.1; moved: true; modes: driving; yawRateDegS: 20.5; meanKmh: 77.4; radiusM: 60; maxRollDeg: 2.5 |
| handling-sports2 | liftoff | 24 | seconds: 1.4; distanceM: 29.9; topKmh: 82; moved: true; modes: driving; yawRateDegS: 28.9; meanKmh: 70.4; radiusM: 38.8; maxRollDeg: 3 |
| handling-sports3 | accel | 108 | seconds: 12; distanceM: 344.3; topKmh: 164.6; moved: true; modes: driving; zeroTo40s: 1.82; zeroTo60s: 2.74; zeroTo100s: 4.86 |
| handling-sports3 | brake | 50 | seconds: 3.5; distanceM: 18.6; topKmh: 60; moved: true; modes: driving; fromKmh: 60; stopDistanceM: 13.4; stopSeconds: 1.58 |
| handling-sports3 | turn40 | 46 | seconds: 5; distanceM: 58.4; topKmh: 40; moved: true; modes: driving; yawRateDegS: 34.9; meanKmh: 39.9; radiusM: 18.2; maxRollDeg: 2.8 |
| handling-sports3 | slalom | 111 | seconds: 7; distanceM: 87.3; topKmh: 45.1; moved: true; modes: driving; maxRollDeg: 4.2; headingSwingDeg: 53.5; endKmh: 44.8 |
| handling-sports3 | handbrake | 25 | seconds: 1.5; distanceM: 16.8; topKmh: 59.9; moved: true; modes: driving; yawRateDegS: 127; meanKmh: 25.7; radiusM: 3.2; maxRollDeg: 2.8 |
| handling-sports3 | liftoff-power | 19 | seconds: 1.2; distanceM: 23.3; topKmh: 76.2; moved: true; modes: driving; yawRateDegS: 28.1; meanKmh: 73.7; radiusM: 41.8; maxRollDeg: 3.4 |
| handling-sports3 | liftoff | 24 | seconds: 1.4; distanceM: 27; topKmh: 76.7; moved: true; modes: driving; yawRateDegS: 43.8; meanKmh: 54.7; radiusM: 19.9; maxRollDeg: 3.4 |
| on-foot | run | 40 | seconds: 2.5; distanceM: 6.1; topKmh: 11; moved: true; modes: foot; meanSpeedMs: 2.44 |
| on-foot | sprint | 48 | seconds: 3; distanceM: 18.9; topKmh: 25; moved: true; modes: foot; meanSpeedMs: 6.3 |
| hill8-enter | in | 23 | seconds: 2.5; distanceM: 9; topKmh: 22.8; moved: true; modes: driving; zeroTo40s: null; zeroTo60s: null; zeroTo100s: null |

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

*pistol-hold* · 233 draw calls · 754039 triangles · clock 12.00 · clear

![pistol-use](arms-guns-a/pistol-use.png)

*pistol-use* · 180 draw calls · 703618 triangles · clock 12.00 · clear

![katta-hold](arms-guns-a/katta-hold.png)

*katta-hold* · 158 draw calls · 666826 triangles · clock 12.00 · clear

![katta-use](arms-guns-a/katta-use.png)

*katta-use* · 181 draw calls · 704708 triangles · clock 12.00 · clear

![revolver-hold](arms-guns-a/revolver-hold.png)

*revolver-hold* · 158 draw calls · 693157 triangles · clock 12.00 · clear

![revolver-use](arms-guns-a/revolver-use.png)

*revolver-use* · 178 draw calls · 728345 triangles · clock 12.00 · clear

![shotgun-hold](arms-guns-a/shotgun-hold.png)

*shotgun-hold* · 161 draw calls · 696183 triangles · clock 12.00 · clear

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

*smg-hold* · 233 draw calls · 754099 triangles · clock 12.00 · clear

![smg-use](arms-guns-b/smg-use.png)

*smg-use* · 180 draw calls · 703678 triangles · clock 12.00 · clear

![rifle-hold](arms-guns-b/rifle-hold.png)

*rifle-hold* · 158 draw calls · 667202 triangles · clock 12.00 · clear

![rifle-use](arms-guns-b/rifle-use.png)

*rifle-use* · 181 draw calls · 705084 triangles · clock 12.00 · clear

![sniper-hold](arms-guns-b/sniper-hold.png)

*sniper-hold* · 158 draw calls · 693517 triangles · clock 12.00 · clear

![sniper-use](arms-guns-b/sniper-use.png)

*sniper-use* · 178 draw calls · 728705 triangles · clock 12.00 · clear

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

*death-mid* · 240 draw calls · 754160 triangles · clock 12.00 · clear

![drops](arms-drops/drops.png)

*drops* · 252 draw calls · 754107 triangles · clock 12.00 · clear

Player at end: mode foot, (115.31, -264.85), 0 km/h, health 100, wanted 1, on Dadabhai Naoroji Road.

- ok: the gun and a fold of notes are on the ground, nothing arrived by itself
- ok: walked over the notes, took the gun with E

### arms-wounds

Head, leg and arm.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=12&weather=clear&pos=flora&hud=1&mute=1&nosave=1`

![leg-hit](arms-wounds/leg-hit.png)

*leg-hit* · 262 draw calls · 771681 triangles · clock 12.00 · clear

![limping](arms-wounds/limping.png)

*limping* · 203 draw calls · 685352 triangles · clock 12.00 · clear

![head-shot](arms-wounds/head-shot.png)

*head-shot* · 187 draw calls · 709851 triangles · clock 12.00 · clear

![thrown-back](arms-wounds/thrown-back.png)

*thrown-back* · 171 draw calls · 725491 triangles · clock 12.00 · clear

![dying](arms-wounds/dying.png)

*dying* · 258 draw calls · 818800 triangles · clock 12.00 · clear

![still](arms-wounds/still.png)

*still* · 210 draw calls · 800127 triangles · clock 12.00 · clear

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

- ok: shots only from officers on their feet

- **GATE FAILED**: harness: Cannot read properties of undefined (reading 'pos')
eval (eval at <anonymous> (:1:33), <anonymous>:1:119)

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

*glint* · 191 draw calls · 694269 triangles · clock 13.05 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: metro on the map, one rumoured find, a prompt over the weapon

### beam-day

The objective's light column by day from 250 m.

URL: `/?manual=1&traffic=0&peds=0&time=13&pos=marine-drive&weather=clear&mute=1&nosave=1`

![beam](beam-day/beam.png)

*beam* · 153 draw calls · 485987 triangles · clock 13.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

### sand-sedan

sedan: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sedan&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-sedan/on-sand.png)

*on-sand* · 114 draw calls · 387841 triangles · clock 16.57 · clear

Player at end: mode driving, (-629.99, -871.8), -20.2 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-scooter

scooter: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=scooter&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-scooter/on-sand.png)

*on-sand* · 100 draw calls · 381962 triangles · clock 16.57 · clear

Player at end: mode driving, (-630.15, -871.75), -5.4 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-bus

bus: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=bus&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-bus/on-sand.png)

*on-sand* · 107 draw calls · 413420 triangles · clock 16.60 · clear

Player at end: mode driving, (-629.93, -871.64), -10.1 km/h, health 100, wanted 0, on Marine Drive.

- ok: starts on Marine Drive
- ok: reaches the sand
- ok: gets back to the road
- ok: and is not wrecked by it

### sand-super1

super1: from Marine Drive on to the Chowpatty sand and back to the road, by keys alone.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super1&pos=chowpatty&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![on-sand](sand-super1/on-sand.png)

*on-sand* · 157 draw calls · 451032 triangles · clock 16.54 · clear

Player at end: mode driving, (-630.01, -871.85), -25.9 km/h, health 100, wanted 0, on Marine Drive.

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

*driving* · 280 draw calls · 784512 triangles · clock 16.67 · clear

Player at end: mode driving, (-505.07, 210.98), 65.6 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 6.5 s
- ok: stops from 100 in under 45 m
- ok: without touching anything
- ok: turns, and does not spin

### drive-sports5

sports5: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=sports5&pos=marine-drive&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-sports5/driving.png)

*driving* · 208 draw calls · 702610 triangles · clock 16.67 · clear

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

*driving* · 274 draw calls · 777120 triangles · clock 16.69 · clear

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

*driving* · 282 draw calls · 815918 triangles · clock 16.64 · clear

Player at end: mode driving, (-501.19, 194.84), 105 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 4 s
- ok: stops from 100 in under 38 m
- ok: without touching anything
- ok: turns, and does not spin

### drive-super2

super2: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super2&pos=marine-drive&time=21&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-super2/driving.png)

*driving* · 214 draw calls · 717348 triangles · clock 21.16 · clear

Player at end: mode driving, (-502.87, 206.75), 75.9 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 4.5 s
- ok: stops from 100 in under 40 m
- ok: without touching anything
- ok: turns, and does not spin

### drive-super3

super3: 0–100, braking and a corner on Marine Drive, by keys.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&veh=super3&pos=marine-drive&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![driving](drive-super3/driving.png)

*driving* · 281 draw calls · 811971 triangles · clock 16.64 · clear

Player at end: mode driving, (-500.18, 190.69), 113.5 km/h, health 100, wanted 0, on Marine Drive.

- ok: spawned by veh=
- ok: 0–100 km/h in under 4 s
- ok: stops from 100 in under 38 m
- ok: without touching anything
- ok: turns, and does not spin

### night-mix

Sixty seconds of Marine Drive at night: plenty of fast cars, no crowd of autos.

URL: `/?seed=1947&traffic=1&peds=0.3&hud=0&pos=marine-drive&time=21&weather=clear&manual=1&mute=1&nosave=1`

![street](night-mix/street.png)

*street* · 184 draw calls · 705421 triangles · clock 22.00 · clear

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

*front* · 185 draw calls · 465304 triangles · clock 16.51 · clear

![rear](new-sports/rear.png)

*rear* · 295 draw calls · 776072 triangles · clock 16.51 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### new-supers

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=16.5&weather=clear&manual=1&mute=1&nosave=1`

![front](new-supers/front.png)

*front* · 185 draw calls · 464528 triangles · clock 16.51 · clear

![rear](new-supers/rear.png)

*rear* · 294 draw calls · 774986 triangles · clock 16.51 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### new-supers-night

New bodies, three-quarter front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&pos=oval&time=21&weather=clear&manual=1&mute=1&nosave=1`

![front](new-supers-night/front.png)

*front* · 183 draw calls · 459138 triangles · clock 21.01 · clear

![rear](new-supers-night/rear.png)

*rear* · 291 draw calls · 795359 triangles · clock 21.01 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### cars9-front

Head-on into a wall at 75 km/h: one, two and four times.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![chase-1](cars9-front/chase-1.png)

*chase-1* · 27 draw calls · 74162 triangles · clock 17.03 · clear

![front-1](cars9-front/front-1.png)

*front-1* · 28 draw calls · 72762 triangles · clock 17.03 · clear

![side-1](cars9-front/side-1.png)

*side-1* · 28 draw calls · 74406 triangles · clock 17.03 · clear

![chase-2](cars9-front/chase-2.png)

*chase-2* · 26 draw calls · 72376 triangles · clock 17.06 · clear

![front-2](cars9-front/front-2.png)

*front-2* · 28 draw calls · 74286 triangles · clock 17.06 · clear

![side-2](cars9-front/side-2.png)

*side-2* · 27 draw calls · 72630 triangles · clock 17.06 · clear

![chase-4](cars9-front/chase-4.png)

*chase-4* · 27 draw calls · 74032 triangles · clock 17.12 · clear

![front-4](cars9-front/front-4.png)

*front-4* · 27 draw calls · 72652 triangles · clock 17.12 · clear

![side-4](cars9-front/side-4.png)

*side-4* · 28 draw calls · 74298 triangles · clock 17.12 · clear

Player at end: mode driving, (5000, -9008.54), 0 km/h, health 100, wanted 0, on road.

- ok: one hard hit: no fire
- ok: two hard hits: no fire

### cars9-corner

The left front corner only; then rammed in the side and in the back by another car.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![chase-corner](cars9-corner/chase-corner.png)

*chase-corner* · 26 draw calls · 72458 triangles · clock 17.03 · clear

![front-corner](cars9-corner/front-corner.png)

*front-corner* · 28 draw calls · 72710 triangles · clock 17.03 · clear

![side-corner](cars9-corner/side-corner.png)

*side-corner* · 27 draw calls · 72702 triangles · clock 17.03 · clear

![rammed-side](cars9-corner/rammed-side.png)

*rammed-side* · 27 draw calls · 75492 triangles · clock 17.05 · clear

![chase-rear](cars9-corner/chase-rear.png)

*chase-rear* · 27 draw calls · 75562 triangles · clock 17.09 · clear

![rammed-rear](cars9-corner/rammed-rear.png)

*rammed-rear* · 28 draw calls · 75534 triangles · clock 17.09 · clear

Player at end: mode driving, (4992.05, -9026.8), 0 km/h, health 100, wanted 0, on road.

### cars9-types

The same damage on every kind of body.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![row-0](cars9-types/row-0.png)

*row-0* · 44 draw calls · 77852 triangles · clock 17.01 · clear

![row-1](cars9-types/row-1.png)

*row-1* · 67 draw calls · 182593 triangles · clock 17.01 · clear

![row-2](cars9-types/row-2.png)

*row-2* · 59 draw calls · 145324 triangles · clock 17.01 · clear

Player at end: mode foot, (5040, -9000), 0 km/h, health 100, wanted 0, on road.

### cars9-lod-jump

The critic's case: four seconds of driving between two drawn frames. Every vehicle in view inside 30 m must be in full detail.

URL: `/?manual=1&seed=1947&weather=clear&freeze=1&traffic=0.3&peds=0.3&time=22&pos=promenade&mute=1&nosave=1`

![jump](cars9-lod-jump/jump.png)

*jump* · 188 draw calls · 623929 triangles · clock 22.00 · clear

Player at end: mode driving, (-488.75, -347.15), 106.1 km/h, health 100, wanted 3, on Marine Drive.

- ok: nothing coarse in view inside 30 m

### cars9-lod-drive

Full traffic at six in the evening: Marine Drive at speed, then crowded streets on foot; every drawn frame is checked.

URL: `/?manual=1&seed=7&weather=clear&traffic=1&peds=0.3&time=18&pos=promenade&mute=1&nosave=1`

![marine](cars9-lod-drive/marine.png)

*marine* · 211 draw calls · 914307 triangles · clock 18.14 · clear

![causeway](cars9-lod-drive/causeway.png)

*causeway* · 223 draw calls · 884327 triangles · clock 18.30 · clear

![flora](cars9-lod-drive/flora.png)

*flora* · 213 draw calls · 819893 triangles · clock 18.46 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing coarse in view inside 30 m in any frame

### cars9-lod-live

The same question in real time, at the wheel.

URL: `/?seed=7&weather=clear&traffic=1&peds=0.3&time=18&pos=promenade&mute=1&nosave=1`

![live](cars9-lod-live/live.png)

*live* · 225 draw calls · 983511 triangles · clock 18.15 · clear

Player at end: mode driving, (-484.7, -294.31), 45.8 km/h, health 100, wanted 0, on Marine Drive.

- ok: nothing coarse in view inside 30 m in any live frame

### cars9-lod-swap

The same two cars from the same place, 11 m off, in the near level and then in the close one: the change must not show.

URL: `/?manual=1&pos=oval&time=15&weather=clear&traffic=0&peds=0&mute=1&nosave=1`

![near](cars9-lod-swap/near.png)

*near* · 260 draw calls · 696128 triangles · clock 15.00 · clear

![close](cars9-lod-swap/close.png)

*close* · 166 draw calls · 563097 triangles · clock 15.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: the second picture is the close level

### cars9-taxis

Every taxi is black under a yellow roof: spawned in any colour, resprayed, near, middle and far, by day and at night.

URL: `/?manual=1&pos=oval&time=12&weather=clear&traffic=0&peds=0&mute=1&nosave=1`

![noon](cars9-taxis/noon.png)

*noon* · 203 draw calls · 724609 triangles · clock 12.00 · clear

![night](cars9-taxis/night.png)

*night* · 286 draw calls · 821903 triangles · clock 21.03 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: every taxi has black paint

### cars9-taxi-street

The storm shot of the Causeway and its taxis.

URL: `/?manual=1&pos=causeway&time=12&weather=storm&mute=1&nosave=1`

![storm](cars9-taxi-street/storm.png)

*storm* · 189 draw calls · 699300 triangles · clock 12.08 · storm

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: every taxi in the street has black paint

### city8-ballard-day

URL: `/?seed=1947&freeze=1&hud=0&pos=ballard&time=10&weather=clear&mute=1&nosave=1`

![ballard](city8-ballard-day/ballard.png)

*ballard* · 214 draw calls · 837308 triangles · clock 10.00 · clear

Player at end: mode foot, (364, -240), 0 km/h, health 100, wanted 0, on R. Kamani Marg.

- ok: budgets hold

### city8-kala-day

URL: `/?seed=1947&freeze=1&hud=0&pos=kala-ghoda&time=15&weather=clear&mute=1&nosave=1`

![kala](city8-kala-day/kala.png)

*kala* · 197 draw calls · 748289 triangles · clock 15.00 · clear

Player at end: mode foot, (38, 190), 0 km/h, health 100, wanted 0, on Mahatma Gandhi Road.

- ok: budgets hold

### city8-causeway-day

URL: `/?seed=1947&freeze=1&hud=0&pos=causeway&time=10&weather=clear&mute=1&nosave=1`

![causeway](city8-causeway-day/causeway.png)

*causeway* · 204 draw calls · 899389 triangles · clock 10.00 · clear

Player at end: mode foot, (44, 560), 0 km/h, health 100, wanted 0, on Colaba Causeway.

- ok: budgets hold

### city8-horniman-top

URL: `/?seed=1947&freeze=1&hud=0&weather=clear&pos=horniman&time=14&cam=205,95,95,0,-48,60&mute=1&nosave=1`

![top](city8-horniman-top/top.png)

*top* · 212 draw calls · 1410975 triangles · clock 14.00 · clear

Player at end: mode foot, (150, 10), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: budgets hold

### city8-trees

URL: `/?seed=1947&freeze=1&hud=0&weather=clear&pos=oval&time=10&mute=1&nosave=1`

![trees](city8-trees/trees.png)

*trees* · 188 draw calls · 681330 triangles · clock 10.00 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: budgets hold

### city8-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&weather=clear&pos=chowpatty&time=16&mute=1&nosave=1`

![chowpatty](city8-chowpatty/chowpatty.png)

*chowpatty* · 158 draw calls · 626154 triangles · clock 16.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### city8-train

URL: `/?seed=1947&freeze=1&hud=0&pos=churchgate&time=9&weather=clear&cam=-291.2,2.9,-150,356,-2,66&mute=1&nosave=1`

![rail](city8-train/rail.png)

*rail* · 187 draw calls · 851202 triangles · clock 9.00 · clear

Player at end: mode foot, (-268, -72), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: budgets hold

### garage-day

The eleven round 1 types lined up, front and rear.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=17.4&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-day/front.png)

*front* · 222 draw calls · 549853 triangles · clock 17.40 · clear

![rear](garage-day/rear.png)

*rear* · 300 draw calls · 763017 triangles · clock 17.40 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### garage-new

Round 2 bodies: two saloons, a grand tourer and a roadster, by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=10.5&weather=clear&manual=1&mute=1&nosave=1`

![front](garage-new/front.png)

*front* · 180 draw calls · 465213 triangles · clock 10.50 · clear

![rear](garage-new/rear.png)

*rear* · 281 draw calls · 777382 triangles · clock 10.50 · clear

![side](garage-new/side.png)

*side* · 175 draw calls · 527345 triangles · clock 10.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

- ok: repair() and respray() restore the car
- ok: every type has a traffic weight

### closeups-cars

Each saloon, hatch, SUV and the police jeep from front, side and rear by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-cars/taxi-front.png)

*taxi-front* · 151 draw calls · 301552 triangles · clock 15.50 · clear

![taxi-side](closeups-cars/taxi-side.png)

*taxi-side* · 116 draw calls · 315402 triangles · clock 15.50 · clear

![taxi-rear](closeups-cars/taxi-rear.png)

*taxi-rear* · 190 draw calls · 550531 triangles · clock 15.50 · clear

![hatch-front](closeups-cars/hatch-front.png)

*hatch-front* · 161 draw calls · 302988 triangles · clock 15.50 · clear

![hatch-side](closeups-cars/hatch-side.png)

*hatch-side* · 103 draw calls · 285817 triangles · clock 15.50 · clear

![hatch-rear](closeups-cars/hatch-rear.png)

*hatch-rear* · 245 draw calls · 620421 triangles · clock 15.50 · clear

![sedan-front](closeups-cars/sedan-front.png)

*sedan-front* · 142 draw calls · 277664 triangles · clock 15.50 · clear

![sedan-side](closeups-cars/sedan-side.png)

*sedan-side* · 117 draw calls · 314728 triangles · clock 15.50 · clear

![sedan-rear](closeups-cars/sedan-rear.png)

*sedan-rear* · 190 draw calls · 547584 triangles · clock 15.50 · clear

![sedan2-front](closeups-cars/sedan2-front.png)

*sedan2-front* · 163 draw calls · 305714 triangles · clock 15.50 · clear

![sedan2-side](closeups-cars/sedan2-side.png)

*sedan2-side* · 105 draw calls · 286481 triangles · clock 15.50 · clear

![sedan2-rear](closeups-cars/sedan2-rear.png)

*sedan2-rear* · 246 draw calls · 641560 triangles · clock 15.50 · clear

![sedan3-front](closeups-cars/sedan3-front.png)

*sedan3-front* · 142 draw calls · 278160 triangles · clock 15.50 · clear

![sedan3-side](closeups-cars/sedan3-side.png)

*sedan3-side* · 116 draw calls · 311028 triangles · clock 15.50 · clear

![sedan3-rear](closeups-cars/sedan3-rear.png)

*sedan3-rear* · 193 draw calls · 577068 triangles · clock 15.50 · clear

![suv-front](closeups-cars/suv-front.png)

*suv-front* · 163 draw calls · 305046 triangles · clock 15.50 · clear

![suv-side](closeups-cars/suv-side.png)

*suv-side* · 107 draw calls · 287507 triangles · clock 15.50 · clear

![suv-rear](closeups-cars/suv-rear.png)

*suv-rear* · 249 draw calls · 647068 triangles · clock 15.50 · clear

![police-front](closeups-cars/police-front.png)

*police-front* · 143 draw calls · 297077 triangles · clock 15.50 · clear

![police-side](closeups-cars/police-side.png)

*police-side* · 119 draw calls · 318520 triangles · clock 15.50 · clear

![police-rear](closeups-cars/police-rear.png)

*police-rear* · 193 draw calls · 579964 triangles · clock 15.50 · clear

![van-front](closeups-cars/van-front.png)

*van-front* · 166 draw calls · 323095 triangles · clock 15.50 · clear

![van-side](closeups-cars/van-side.png)

*van-side* · 108 draw calls · 287960 triangles · clock 15.50 · clear

![van-rear](closeups-cars/van-rear.png)

*van-rear* · 248 draw calls · 653962 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-fast

Sports cars close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![sports-front](closeups-fast/sports-front.png)

*sports-front* · 153 draw calls · 302330 triangles · clock 15.50 · clear

![sports-side](closeups-fast/sports-side.png)

*sports-side* · 119 draw calls · 314832 triangles · clock 15.50 · clear

![sports-rear](closeups-fast/sports-rear.png)

*sports-rear* · 193 draw calls · 551327 triangles · clock 15.50 · clear

![sports2-front](closeups-fast/sports2-front.png)

*sports2-front* · 162 draw calls · 301356 triangles · clock 15.50 · clear

![sports2-side](closeups-fast/sports2-side.png)

*sports2-side* · 109 draw calls · 290491 triangles · clock 15.50 · clear

![sports2-rear](closeups-fast/sports2-rear.png)

*sports2-rear* · 247 draw calls · 618685 triangles · clock 15.50 · clear

![sports3-front](closeups-fast/sports3-front.png)

*sports3-front* · 141 draw calls · 273662 triangles · clock 15.50 · clear

![sports3-side](closeups-fast/sports3-side.png)

*sports3-side* · 114 draw calls · 310770 triangles · clock 15.50 · clear

![sports3-rear](closeups-fast/sports3-rear.png)

*sports3-rear* · 191 draw calls · 549622 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-odd

Auto, bus, scooter and motorbike close up by day.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![auto-front](closeups-odd/auto-front.png)

*auto-front* · 150 draw calls · 295147 triangles · clock 15.50 · clear

![auto-side](closeups-odd/auto-side.png)

*auto-side* · 116 draw calls · 306891 triangles · clock 15.50 · clear

![auto-rear](closeups-odd/auto-rear.png)

*auto-rear* · 191 draw calls · 543868 triangles · clock 15.50 · clear

![bus-front](closeups-odd/bus-front.png)

*bus-front* · 169 draw calls · 293820 triangles · clock 15.50 · clear

![bus-side](closeups-odd/bus-side.png)

*bus-side* · 116 draw calls · 296941 triangles · clock 15.50 · clear

![bus-rear](closeups-odd/bus-rear.png)

*bus-rear* · 246 draw calls · 602268 triangles · clock 15.50 · clear

![scooter-front](closeups-odd/scooter-front.png)

*scooter-front* · 143 draw calls · 270682 triangles · clock 15.50 · clear

![scooter-side](closeups-odd/scooter-side.png)

*scooter-side* · 115 draw calls · 305008 triangles · clock 15.50 · clear

![scooter-rear](closeups-odd/scooter-rear.png)

*scooter-rear* · 191 draw calls · 538189 triangles · clock 15.50 · clear

![bike-front](closeups-odd/bike-front.png)

*bike-front* · 163 draw calls · 297765 triangles · clock 15.50 · clear

![bike-side](closeups-odd/bike-side.png)

*bike-side* · 105 draw calls · 274182 triangles · clock 15.50 · clear

![bike-rear](closeups-odd/bike-rear.png)

*bike-rear* · 244 draw calls · 627653 triangles · clock 15.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### closeups-night

Four types under street lamps with their lights on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![taxi-front](closeups-night/taxi-front.png)

*taxi-front* · 158 draw calls · 306274 triangles · clock 21.50 · clear

![taxi-side](closeups-night/taxi-side.png)

*taxi-side* · 127 draw calls · 320502 triangles · clock 21.50 · clear

![taxi-rear](closeups-night/taxi-rear.png)

*taxi-rear* · 196 draw calls · 557313 triangles · clock 21.50 · clear

![police-front](closeups-night/police-front.png)

*police-front* · 160 draw calls · 299680 triangles · clock 21.50 · clear

![police-side](closeups-night/police-side.png)

*police-side* · 117 draw calls · 302915 triangles · clock 21.50 · clear

![police-rear](closeups-night/police-rear.png)

*police-rear* · 260 draw calls · 644127 triangles · clock 21.50 · clear

![auto-front](closeups-night/auto-front.png)

*auto-front* · 147 draw calls · 284511 triangles · clock 21.50 · clear

![auto-side](closeups-night/auto-side.png)

*auto-side* · 126 draw calls · 318351 triangles · clock 21.50 · clear

![auto-rear](closeups-night/auto-rear.png)

*auto-rear* · 197 draw calls · 559436 triangles · clock 21.50 · clear

![sedan-front](closeups-night/sedan-front.png)

*sedan-front* · 162 draw calls · 303042 triangles · clock 21.50 · clear

![sedan-side](closeups-night/sedan-side.png)

*sedan-side* · 114 draw calls · 292501 triangles · clock 21.50 · clear

![sedan-rear](closeups-night/sedan-rear.png)

*sedan-rear* · 262 draw calls · 668650 triangles · clock 21.50 · clear

Player at end: mode foot, (-440, -100), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

### handling-auto

Handling test for the auto: 0-60, 60-0, turning circle, slalom, full lock at top speed (lifts a wheel, stays up), then a full-lock flick at 60 km/h that does put it over, and righting it.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-auto/slalom.png)

*slalom* · 26 draw calls · 67141 triangles · clock 16.00 · clear

![lifted](handling-auto/lifted.png)

*lifted* · 27 draw calls · 67429 triangles · clock 16.00 · clear

![over](handling-auto/over.png)

*over* · 28 draw calls · 67217 triangles · clock 16.00 · clear

Player at end: mode driving, (5008.6, -9056.34), 11.7 km/h, health 100, wanted 0, on road.

- ok: slalom at 40 km/h: lifts a wheel, peak roll under 30 degrees
- ok: full lock at top speed lifts a wheel but does not roll it
- ok: thrown from lock to lock at top speed it goes over
- ok: the player rocks it back onto its wheels
- ok: drive systems healthy

### handling-taxi

Standard handling test for the taxi on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-taxi/slalom.png)

*slalom* · 27 draw calls · 73984 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.28, -9074.39), 50.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-bus

Standard handling test for the bus on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bus/slalom.png)

*slalom* · 26 draw calls · 75976 triangles · clock 16.00 · clear

Player at end: mode driving, (5010.27, -9079.62), 47.2 km/h, health 100, wanted 0, on road.

- ok: the bus gets to 70 km/h
- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-scooter

Standard handling test for the scooter on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-scooter/slalom.png)

*slalom* · 28 draw calls · 68612 triangles · clock 16.00 · clear

Player at end: mode driving, (5025.71, -9075.04), 48.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-bike

Standard handling test for the bike on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-bike/slalom.png)

*slalom* · 28 draw calls · 67703 triangles · clock 16.00 · clear

Player at end: mode driving, (5040.58, -9091.13), 69.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy

### handling-hatch

Standard handling test for the hatch on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-hatch/slalom.png)

*slalom* · 26 draw calls · 74952 triangles · clock 16.00 · clear

Player at end: mode driving, (5028.48, -9077.07), 55.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan

Standard handling test for the sedan on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan/slalom.png)

*slalom* · 27 draw calls · 75016 triangles · clock 16.00 · clear

Player at end: mode driving, (5027.13, -9078.18), 56.1 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-suv

Standard handling test for the suv on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-suv/slalom.png)

*slalom* · 27 draw calls · 75560 triangles · clock 16.00 · clear

Player at end: mode driving, (5026.37, -9089.6), 63.9 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports

Standard handling test for the sports on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports/slalom.png)

*slalom* · 27 draw calls · 72966 triangles · clock 16.00 · clear

Player at end: mode driving, (5059.68, -9062.73), 66.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-police

Standard handling test for the police on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-police/slalom.png)

*slalom* · 26 draw calls · 75872 triangles · clock 16.00 · clear

Player at end: mode driving, (5030.65, -9090.44), 68.2 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-van

Standard handling test for the van on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-van/slalom.png)

*slalom* · 28 draw calls · 76104 triangles · clock 16.00 · clear

Player at end: mode driving, (5023.96, -9079.22), 52.8 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 110 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan2

Standard handling test for the sedan2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan2/slalom.png)

*slalom* · 28 draw calls · 75920 triangles · clock 16.00 · clear

Player at end: mode driving, (5043.47, -9087.54), 72.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sedan3

Standard handling test for the sedan3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sedan3/slalom.png)

*slalom* · 27 draw calls · 73488 triangles · clock 16.00 · clear

Player at end: mode driving, (5021.39, -9078.05), 53.5 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports2

Standard handling test for the sports2 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports2/slalom.png)

*slalom* · 27 draw calls · 74136 triangles · clock 16.00 · clear

Player at end: mode driving, (5043.97, -9082.74), 70.3 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### handling-sports3

Standard handling test for the sports3 on a flat pad: 0-60 and top speed, 60-0, turning circle at 40 km/h, slalom, handbrake turn.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&time=16&weather=clear&mute=1&nosave=1`

![slalom](handling-sports3/slalom.png)

*slalom* · 26 draw calls · 72246 triangles · clock 16.00 · clear

Player at end: mode driving, (5053.53, -9070.43), 67.6 km/h, health 100, wanted 0, on road.

- ok: stays upright in the slalom
- ok: drive systems healthy
- ok: a 1.5 s handbrake turn from 60 km/h rotates the car 145 to 230 degrees
- ok: opposite lock catches the slide

### enter-exit

Walk to a parked car, open the door, sit, drive off, stop, get out.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![before](enter-exit/before.png)

*before* · 190 draw calls · 553083 triangles · clock 17.00 · clear

![door](enter-exit/door.png)

*door* · 191 draw calls · 556608 triangles · clock 17.00 · clear

![seated](enter-exit/seated.png)

*seated* · 172 draw calls · 529427 triangles · clock 17.00 · clear

![driving](enter-exit/driving.png)

*driving* · 193 draw calls · 559122 triangles · clock 17.00 · clear

![getting-out](enter-exit/getting-out.png)

*getting-out* · 205 draw calls · 535722 triangles · clock 17.00 · clear

![after](enter-exit/after.png)

*after* · 166 draw calls · 480987 triangles · clock 17.00 · clear

Player at end: mode foot, (-476.32, -134.08), 0 km/h, health 100, wanted 0, on Marine Drive.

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

*reach* · 192 draw calls · 562088 triangles · clock 17.00 · clear

![pull](pull-out/pull.png)

*pull* · 171 draw calls · 534480 triangles · clock 17.00 · clear

![pulled-out](pull-out/pulled-out.png)

*pulled-out* · 192 draw calls · 563378 triangles · clock 17.00 · clear

![seated](pull-out/seated.png)

*seated* · 175 draw calls · 540793 triangles · clock 17.00 · clear

Player at end: mode driving, (-476, -123), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: took the taxi
- ok: carjack events emitted

### bail-out

Leave a moving car: roll, get up, the car carries on.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![roll](bail-out/roll.png)

*roll* · 185 draw calls · 539594 triangles · clock 17.00 · clear

![up](bail-out/up.png)

*up* · 163 draw calls · 517294 triangles · clock 17.00 · clear

Player at end: mode foot, (-473.53, -134.09), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: bailing
- ok: back on foot
- ok: bail counted and survivable
- ok: the car rolled on

### on-foot

Run and sprint traces, jump.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=0&mute=1&nosave=1`

![sprint](on-foot/sprint.png)

*sprint* · 20 draw calls · 53182 triangles · clock 17.00 · clear

![jump](on-foot/jump.png)

*jump* · 20 draw calls · 53182 triangles · clock 17.00 · clear

Player at end: mode foot, (5000, -9045.41), 0 km/h, health 100, wanted 0, on road.

- ok: still on foot
- ok: the mouse turns the camera

### crash-and-burn

Head-on into a wall, then smoke, fire, explosion, wreck.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![impact](crash-and-burn/impact.png)

*impact* · 28 draw calls · 74166 triangles · clock 17.00 · clear

![crumpled](crash-and-burn/crumpled.png)

*crumpled* · 28 draw calls · 74450 triangles · clock 17.00 · clear

![fire](crash-and-burn/fire.png)

*fire* · 27 draw calls · 72612 triangles · clock 17.00 · clear

![explosion](crash-and-burn/explosion.png)

*explosion* · 26 draw calls · 73306 triangles · clock 17.00 · clear

![wreck](crash-and-burn/wreck.png)

*wreck* · 26 draw calls · 73374 triangles · clock 17.00 · clear

Player at end: mode foot, (5003.6, -9028.27), 0 km/h, health 43.01324340137809, wanted 0, on road.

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

*lamp-falling* · 141 draw calls · 325387 triangles · clock 17.00 · clear

![lamp-down](street-smash/lamp-down.png)

*lamp-down* · 106 draw calls · 243695 triangles · clock 17.00 · clear

![stall-falling](street-smash/stall-falling.png)

*stall-falling* · 144 draw calls · 401508 triangles · clock 17.00 · clear

![stall-down](street-smash/stall-down.png)

*stall-down* · 127 draw calls · 344290 triangles · clock 17.00 · clear

![cart-falling](street-smash/cart-falling.png)

*cart-falling* · 267 draw calls · 741756 triangles · clock 17.00 · clear

![bench-falling](street-smash/bench-falling.png)

*bench-falling* · 112 draw calls · 296755 triangles · clock 17.00 · clear

![bin-falling](street-smash/bin-falling.png)

*bin-falling* · 212 draw calls · 451613 triangles · clock 17.00 · clear

Player at end: mode driving, (-494.77, -185.11), 17.2 km/h, health 100, wanted 0, on Marine Drive.

- ok: each prop is struck, gone from the collision world and seen lying

### hits-to-destroy

Head-on crashes into a wall at 60, 120 km/h and top speed: damage per crash, stages, and how many it takes.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=17&weather=clear&manual=1&mute=1&nosave=1`

![after-2](hits-to-destroy/after-2.png)

*after-2* · 28 draw calls · 72866 triangles · clock 17.00 · clear

![after-4](hits-to-destroy/after-4.png)

*after-4* · 28 draw calls · 74498 triangles · clock 17.00 · clear

![after-5](hits-to-destroy/after-5.png)

*after-5* · 30 draw calls · 74504 triangles · clock 17.00 · clear

![engine-fire](hits-to-destroy/engine-fire.png)

*engine-fire* · 29 draw calls · 74740 triangles · clock 17.00 · clear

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

*chase-taxi* · 191 draw calls · 565223 triangles · clock 17.60 · clear

![chase-bike](chase-cams/chase-bike.png)

*chase-bike* · 242 draw calls · 627506 triangles · clock 18.20 · clear

![chase-bus](chase-cams/chase-bus.png)

*chase-bus* · 213 draw calls · 599359 triangles · clock 19.40 · clear

![chase-auto](chase-cams/chase-auto.png)

*chase-auto* · 208 draw calls · 594026 triangles · clock 21.00 · clear

![chase-sports](chase-cams/chase-sports.png)

*chase-sports* · 202 draw calls · 565390 triangles · clock 22.00 · rain

Player at end: mode driving, (-470.45, -138.27), 46.1 km/h, health 100, wanted 0, on Marine Drive.

### headlights-night

Dipped beams on the road at night: player car, traffic ahead braking and indicating.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-470,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![chase](headlights-night/chase.png)

*chase* · 211 draw calls · 596792 triangles · clock 21.50 · clear

![pools](headlights-night/pools.png)

*pools* · 236 draw calls · 593780 triangles · clock 21.50 · clear

![dusk](headlights-night/dusk.png)

*dusk* · 194 draw calls · 539567 triangles · clock 18.60 · clear

![noon](headlights-night/noon.png)

*noon* · 192 draw calls · 538695 triangles · clock 12.50 · clear

Player at end: mode driving, (-470, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

### boat-gateway

Boats at the moorings; a launch run out from the Gateway, then the yacht.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=174,522,90&time=9.5&weather=clear&manual=1&mute=1&nosave=1`

![moored](boat-gateway/moored.png)

*moored* · 286 draw calls · 900699 triangles · clock 9.50 · clear

![moored-yacht](boat-gateway/moored-yacht.png)

*moored-yacht* · 221 draw calls · 929911 triangles · clock 9.50 · clear

![launch-hump](boat-gateway/launch-hump.png)

*launch-hump* · 122 draw calls · 441628 triangles · clock 9.50 · clear

![launch-plane](boat-gateway/launch-plane.png)

*launch-plane* · 59 draw calls · 214135 triangles · clock 9.50 · clear

![launch-turn](boat-gateway/launch-turn.png)

*launch-turn* · 69 draw calls · 189311 triangles · clock 9.50 · clear

![wake](boat-gateway/wake.png)

*wake* · 62 draw calls · 216945 triangles · clock 9.50 · clear

![launch-coast](boat-gateway/launch-coast.png)

*launch-coast* · 43 draw calls · 115769 triangles · clock 9.50 · clear

![yacht](boat-gateway/yacht.png)

*yacht* · 41 draw calls · 114658 triangles · clock 9.50 · clear

![yacht-bow](boat-gateway/yacht-bow.png)

*yacht-bow* · 245 draw calls · 714615 triangles · clock 9.50 · clear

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

*fleet* · 73 draw calls · 202230 triangles · clock 20.00 · clear

Player at end: mode foot, (5000, -9000), 0 km/h, health 100, wanted 0, on road.

- ok: vehicles cost under 1.5 ms per step
- ok: at most 90 draw calls
- ok: under 200k vehicle triangles in the main pass (near, wheels and far)

- console warn: `VEHTRIS {"ok":true,"stub":false,"error":null,"ms":1.041,"live":35,"awake":28,"drawCalls":36,"drawn":26,"near":1,"mid":13,"cap":71,"tris":94276,"spawned":41,"collisions":15,"crashes":7,"playerHits":0,"knocked":0,"explosio`

### fleet-28

28 vehicles in view, four abreast over 100 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet28](fleet-28/fleet28.png)

*fleet28* · 76 draw calls · 124444 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: 28 vehicles in view add under 250k triangles and 90 draw calls, shadows included

- console warn: `V28 {"tris":107300,"calls":56,"live":35}`

### fleet-64

64 vehicles in view, four abreast over 150 m, by day: triangles and draw calls they add to the frame, shadows included.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=15.5&weather=clear&manual=1&mute=1&nosave=1`

![fleet64](fleet-64/fleet64.png)

*fleet64* · 88 draw calls · 177488 triangles · clock 15.50 · clear

Player at end: mode foot, (5000, -8990), 0 km/h, health 100, wanted 0, on road.

- ok: G.vehicleCap is 64 on top of the moored boats
- ok: 64 vehicles in view add under 210k triangles and 90 draw calls, shadows included (28 cost 208k in round 3)

- console warn: `V64 {"tris":160344,"calls":68,"live":71,"ms":5.015,"programs":37}`
- console warn: `VEL {"updateMs":0.859,"frameMs":0.769}`

### coach-inside

A local's coach from the inside (doorway, window seat, end wall) by day and at night, and its closed side from the platform.

URL: `/?seed=1947&traffic=0.3&peds=0.4&hud=0&freeze=1&manual=1&pos=churchgate&time=12&weather=clear&mute=1&nosave=1`

![doorway](coach-inside/doorway.png)

*doorway* · 278 draw calls · 954246 triangles · clock 12.00 · clear

![seat](coach-inside/seat.png)

*seat* · 298 draw calls · 1125436 triangles · clock 12.00 · clear

![length](coach-inside/length.png)

*length* · 220 draw calls · 1070163 triangles · clock 12.00 · clear

![window](coach-inside/window.png)

*window* · 284 draw calls · 1186327 triangles · clock 12.00 · clear

![length-night](coach-inside/length-night.png)

*length-night* · 302 draw calls · 1203654 triangles · clock 21.50 · clear

![side](coach-inside/side.png)

*side* · 207 draw calls · 892073 triangles · clock 12.00 · clear

Player at end: mode train, (-305.98, -228.6), 0 km/h, health 100, wanted 0, on rail.

- ok: aboard
- ok: inside the budgets

### damage-look

Knocked cars close up: scraped paint, primer and steel at the chips, glass cracked from the point of impact; by day and under street light.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=oval&time=15&weather=clear&manual=1&mute=1&nosave=1`

![row](damage-look/row.png)

*row* · 213 draw calls · 736305 triangles · clock 15.00 · clear

![taxi-rear](damage-look/taxi-rear.png)

*taxi-rear* · 278 draw calls · 778608 triangles · clock 15.00 · clear

![sedan-front](damage-look/sedan-front.png)

*sedan-front* · 213 draw calls · 721259 triangles · clock 15.00 · clear

![night](damage-look/night.png)

*night* · 226 draw calls · 739007 triangles · clock 20.50 · clear

Player at end: mode foot, (-178, 120), 0 km/h, health 100, wanted 0, on grass.

### lamp-out

A lamp post knocked down at night goes dark; nothing near the car can lose its collision and stay standing.

URL: `/?seed=1947&traffic=0&peds=0&hud=0&freeze=1&pos=-476,-120,0&time=21.5&weather=clear&manual=1&mute=1&nosave=1`

![before](lamp-out/before.png)

*before* · 173 draw calls · 470287 triangles · clock 21.50 · clear

![after](lamp-out/after.png)

*after* · 204 draw calls · 526830 triangles · clock 21.50 · clear

Player at end: mode driving, (90, 640), 0 km/h, health 100, wanted 0, on Mandlik Road.

- ok: the post fell and its glow went out

### fx9-dry

Steady driving on dry tarmac at 30, 80 and 140 km/h: nothing comes off the tyres.

URL: `/?pos=-476,-120,0&time=15.5&weather=clear&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![chase-30](fx9-dry/chase-30.png)

*chase-30* · 161 draw calls · 526043 triangles · clock 15.58 · clear

![chase-80](fx9-dry/chase-80.png)

*chase-80* · 161 draw calls · 533625 triangles · clock 15.67 · clear

![chase-140](fx9-dry/chase-140.png)

*chase-140* · 163 draw calls · 556450 triangles · clock 15.74 · clear

Player at end: mode driving, (-476.18, -146.15), 144 km/h, health 100, wanted 0, on Marine Drive.

- ok: 30 km/h: no particles and no marks
- ok: 80 km/h: no particles and no marks
- ok: 140 km/h: no particles and no marks

### fx9-handbrake

Handbrake turn from 75 km/h: smoke and black marks from the sliding wheels; both are gone later.

URL: `/?pos=-476,-120,0&time=15.5&weather=clear&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![chase](fx9-handbrake/chase.png)

*chase* · 141 draw calls · 396324 triangles · clock 15.58 · clear

![behind](fx9-handbrake/behind.png)

*behind* · 103 draw calls · 289946 triangles · clock 15.58 · clear

![above](fx9-handbrake/above.png)

*above* · 151 draw calls · 455161 triangles · clock 15.58 · clear

![stopped](fx9-handbrake/stopped.png)

*stopped* · 136 draw calls · 408480 triangles · clock 15.66 · clear

Player at end: mode driving, (-477.22, -161.18), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: smoke and skid marks
- ok: a mark ends under a tyre
- ok: four and a half seconds later the smoke has cleared and the marks remain
- ok: the marks have faded and cost no draw call

### fx9-brake-spin

Hard braking; a sports car lighting its tyres; an auto that cannot; a motorbike with its back wheel locked.

URL: `/?pos=-476,-120,0&time=15.5&weather=clear&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![brake](fx9-brake-spin/brake.png)

*brake* · 155 draw calls · 395517 triangles · clock 15.58 · clear

![launch](fx9-brake-spin/launch.png)

*launch* · 186 draw calls · 478253 triangles · clock 15.66 · clear

![bike](fx9-brake-spin/bike.png)

*bike* · 212 draw calls · 545533 triangles · clock 15.82 · clear

![auto](fx9-brake-spin/auto.png)

*auto* · 160 draw calls · 398417 triangles · clock 15.89 · clear

Player at end: mode driving, (-476.37, -124.99), 34.8 km/h, health 100, wanted 0, on Marine Drive.

- ok: hard braking smokes and marks
- ok: wheelspin from rest
- ok: an auto pulls away without smoke
- ok: the bike's locked wheel smokes

### fx9-sand

Chowpatty: a plume behind a moving car, sand kicked back pulling away.

URL: `/?pos=-476,-120,0&time=15.5&weather=clear&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![chase](fx9-sand/chase.png)

*chase* · 195 draw calls · 649485 triangles · clock 15.58 · clear

![side](fx9-sand/side.png)

*side* · 214 draw calls · 606782 triangles · clock 15.58 · clear

![start](fx9-sand/start.png)

*start* · 211 draw calls · 571812 triangles · clock 15.66 · clear

Player at end: mode driving, (-723.31, -845.6), 6.9 km/h, health 100, wanted 0, on sand.

- ok: dust, no rubber smoke and no black marks
- ok: sand is thrown back on acceleration

### fx9-rain

Monsoon: spray that grows with speed, and wet tracks.

URL: `/?pos=-476,-120,0&time=15.5&weather=rain&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![chase-30](fx9-rain/chase-30.png)

*chase-30* · 195 draw calls · 570273 triangles · clock 15.58 · rain

![chase-80](fx9-rain/chase-80.png)

*chase-80* · 167 draw calls · 542218 triangles · clock 15.66 · rain

![chase-140](fx9-rain/chase-140.png)

*chase-140* · 169 draw calls · 565183 triangles · clock 15.74 · rain

![side](fx9-rain/side.png)

*side* · 166 draw calls · 468931 triangles · clock 15.82 · rain

![tracks](fx9-rain/tracks.png)

*tracks* · 232 draw calls · 616657 triangles · clock 15.82 · rain

Player at end: mode driving, (-476.13, -138.21), 76.6 km/h, health 100, wanted 0, on Marine Drive.

- ok: spray grows with speed
- ok: wet tracks, no smoke

### fx9-traffic

Somebody else's car stamps on its brakes, then slides: it smokes too.

URL: `/?pos=-476,-120,0&time=15.5&weather=clear&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

![ai-brake](fx9-traffic/ai-brake.png)

*ai-brake* · 171 draw calls · 564887 triangles · clock 15.58 · clear

![ai-slide](fx9-traffic/ai-slide.png)

*ai-slide* · 171 draw calls · 565025 triangles · clock 15.59 · clear

Player at end: mode driving, (-476, -120), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: an emergency stop ahead smokes and marks
- ok: a sliding car ahead smokes

### fx9-cost

Nine cars sliding at once with the pool full: under 0.3 ms of processor time a frame.

URL: `/?pos=-476,-120,0&time=15.5&weather=clear&traffic=0&peds=0&manual=1&hud=0&mute=1&nosave=1`

Player at end: mode driving, (-464.8, -168.01), 42.1 km/h, health 100, wanted 0, on Marine Drive.

- ok: measured
- ok: under 0.3 ms a frame
- ok: the pool is capped

### fx9-auto-engine

The autorickshaw's engine measured at three rev levels against rounds 1 to 5 (the one the player liked) and round 8.

URL: `/?manual=1&traffic=0&peds=0&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: rendered
- ok: it pops as often as it did in round 5
- ok: as bright, and the pops as separate
- ok: as loud

### gait8-player

The player walking, jogging and sprinting; eight moments of one cycle.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=12&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![player-walk-side](gait8-player/player-walk-side.png)

*player-walk-side* · 145 draw calls · 745394 triangles · clock 12.00 · haze

![player-walk-behind](gait8-player/player-walk-behind.png)

*player-walk-behind* · 185 draw calls · 792389 triangles · clock 12.00 · haze

![player-run-side](gait8-player/player-run-side.png)

*player-run-side* · 145 draw calls · 745394 triangles · clock 12.00 · haze

![player-run-behind](gait8-player/player-run-behind.png)

*player-run-behind* · 132 draw calls · 725468 triangles · clock 12.00 · haze

![player-sprint-side](gait8-player/player-sprint-side.png)

*player-sprint-side* · 145 draw calls · 745394 triangles · clock 12.00 · haze

![player-sprint-behind](gait8-player/player-sprint-behind.png)

*player-sprint-behind* · 132 draw calls · 725468 triangles · clock 12.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### gait8-people

Three pedestrians at the same three gaits.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=12&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![stroll-walk-side](gait8-people/stroll-walk-side.png)

*stroll-walk-side* · 145 draw calls · 488050 triangles · clock 12.00 · haze

![stroll-walk-behind](gait8-people/stroll-walk-behind.png)

*stroll-walk-behind* · 185 draw calls · 571621 triangles · clock 12.00 · haze

![stroll-run-side](gait8-people/stroll-run-side.png)

*stroll-run-side* · 145 draw calls · 524626 triangles · clock 12.00 · haze

![stroll-run-behind](gait8-people/stroll-run-behind.png)

*stroll-run-behind* · 132 draw calls · 504700 triangles · clock 12.00 · haze

![stroll-sprint-side](gait8-people/stroll-sprint-side.png)

*stroll-sprint-side* · 145 draw calls · 524626 triangles · clock 12.00 · haze

![stroll-sprint-behind](gait8-people/stroll-sprint-behind.png)

*stroll-sprint-behind* · 132 draw calls · 504700 triangles · clock 12.00 · haze

![office-walk-side](gait8-people/office-walk-side.png)

*office-walk-side* · 146 draw calls · 521618 triangles · clock 12.00 · haze

![office-walk-behind](gait8-people/office-walk-behind.png)

*office-walk-behind* · 132 draw calls · 501692 triangles · clock 12.00 · haze

![office-run-side](gait8-people/office-run-side.png)

*office-run-side* · 142 draw calls · 514590 triangles · clock 12.00 · haze

![office-run-behind](gait8-people/office-run-behind.png)

*office-run-behind* · 129 draw calls · 494664 triangles · clock 12.00 · haze

![office-sprint-side](gait8-people/office-sprint-side.png)

*office-sprint-side* · 142 draw calls · 514590 triangles · clock 12.00 · haze

![office-sprint-behind](gait8-people/office-sprint-behind.png)

*office-sprint-behind* · 129 draw calls · 494664 triangles · clock 12.00 · haze

![sari-walk-side](gait8-people/sari-walk-side.png)

*sari-walk-side* · 142 draw calls · 525950 triangles · clock 12.00 · haze

![sari-walk-behind](gait8-people/sari-walk-behind.png)

*sari-walk-behind* · 130 draw calls · 506024 triangles · clock 12.00 · haze

![sari-run-side](gait8-people/sari-run-side.png)

*sari-run-side* · 142 draw calls · 525946 triangles · clock 12.00 · haze

![sari-run-behind](gait8-people/sari-run-behind.png)

*sari-run-behind* · 129 draw calls · 506008 triangles · clock 12.00 · haze

![sari-sprint-side](gait8-people/sari-sprint-side.png)

*sari-sprint-side* · 142 draw calls · 525932 triangles · clock 12.00 · haze

![sari-sprint-behind](gait8-people/sari-sprint-behind.png)

*sari-sprint-behind* · 129 draw calls · 506000 triangles · clock 12.00 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

### gait8-character

Gaits that must keep their character: heavy, elderly, loaded, hurried, fleeing, limping.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=12&manual=1&traffic=0&peds=0&hud=0&mute=1&nosave=1`

![heavy-walk-side](gait8-character/heavy-walk-side.png)

*heavy-walk-side* · 145 draw calls · 506866 triangles · clock 12.00 · haze

![elder-walk-side](gait8-character/elder-walk-side.png)

*elder-walk-side* · 185 draw calls · 578661 triangles · clock 12.00 · haze

![loaded-walk-side](gait8-character/loaded-walk-side.png)

*loaded-walk-side* · 145 draw calls · 531666 triangles · clock 12.00 · haze

![hurried-walk-side](gait8-character/hurried-walk-side.png)

*hurried-walk-side* · 132 draw calls · 512444 triangles · clock 12.00 · haze

![stroll-flee-side](gait8-character/stroll-flee-side.png)

*stroll-flee-side* · 145 draw calls · 524626 triangles · clock 12.00 · haze

![stroll-limp-side](gait8-character/stroll-limp-side.png)

*stroll-limp-side* · 133 draw calls · 504700 triangles · clock 12.00 · haze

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

*off* · 143 draw calls · 507215 triangles · clock 12.01 · haze

![jog](gait8-changes/jog.png)

*jog* · 139 draw calls · 487933 triangles · clock 12.04 · haze

![sprint](gait8-changes/sprint.png)

*sprint* · 141 draw calls · 490925 triangles · clock 12.06 · haze

![turn](gait8-changes/turn.png)

*turn* · 162 draw calls · 579038 triangles · clock 12.07 · haze

![stopping](gait8-changes/stopping.png)

*stopping* · 161 draw calls · 610896 triangles · clock 12.09 · haze

![stopped](gait8-changes/stopped.png)

*stopped* · 159 draw calls · 607862 triangles · clock 12.11 · haze

Player at end: mode foot, (-487.27, -278.8), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: no joint turns more than 22 degrees and the hips move under 3 cm in a frame, through every change of pace

- console warn: `[gait8] {"max":18.5,"at":220,"who":"shinL sprint","n":393,"clips":["idle","walk","run","sprint","run","walk","idle"],"drop":0.012224562466144562}`

### gait8-street

A street with its people: near ones in full, the far crowd by the shader, side on and going away.

URL: `/?params=%5Bobject%20Object%5D&pos=promenade&time=17&manual=1&traffic=0&hud=0&mute=1&nosave=1`

![street-0](gait8-street/street-0.png)

*street-0* · 166 draw calls · 641817 triangles · clock 17.08 · haze

![street-1](gait8-street/street-1.png)

*street-1* · 154 draw calls · 637265 triangles · clock 17.09 · haze

![street-2](gait8-street/street-2.png)

*street-2* · 169 draw calls · 656343 triangles · clock 17.09 · haze

![street-3](gait8-street/street-3.png)

*street-3* · 155 draw calls · 655612 triangles · clock 17.09 · haze

![far-0](gait8-street/far-0.png)

*far-0* · 98 draw calls · 416335 triangles · clock 17.09 · haze

![far-1](gait8-street/far-1.png)

*far-1* · 127 draw calls · 464910 triangles · clock 17.09 · haze

![far-2](gait8-street/far-2.png)

*far-2* · 97 draw calls · 416679 triangles · clock 17.10 · haze

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the crowd steps 1.3 to 2.2 times a second

- console warn: `[gait8] crowd steps/s 1.65 of 110`

### fresh-start

A new game says where to go, how far, and shows the first keys.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&mute=1&nosave=1`

![start](fresh-start/start.png)

*start* · 227 draw calls · 592098 triangles · clock 20.00 · haze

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

*card* · 169 draw calls · 552260 triangles · clock 20.00 · haze

![first-drive](follow-the-line/first-drive.png)

*first-drive* · 290 draw calls · 801566 triangles · clock 20.00 · haze

Player at end: mode foot, (-298.03, -80.62), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: no route or line leads to Firoza; at her marker E starts the mission
- ok: the title card says who wants what, and the first step
- ok: driving keys, a labelled clock and a meter with a unit
- ok: out of the taxi, the line and the marker lead back to it

### lines-m1_delivery

Every step of m1_delivery has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m1_delivery/passed.png)

*passed* · 219 draw calls · 698069 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m2_chase

Every step of m2_chase has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m2_chase/passed.png)

*passed* · 184 draw calls · 637105 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m3_tail

Every step of m3_tail has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m3_tail/passed.png)

*passed* · 188 draw calls · 1207231 triangles · clock 20.00 · haze

Player at end: mode foot, (-427.77, -690.25), 0 km/h, health 100, wanted 0, on plaza.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m4_heist

Every step of m4_heist has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m4_heist/passed.png)

*passed* · 112 draw calls · 272137 triangles · clock 20.00 · haze

Player at end: mode driving, (151.96, 699.1), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m5_finale

Every step of m5_finale has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m5_finale/passed.png)

*passed* · 175 draw calls · 556335 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m6_maproom

Every step of m6_maproom has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m6_maproom/passed.png)

*passed* · 190 draw calls · 658794 triangles · clock 20.00 · haze

Player at end: mode driving, (-310, -84.76), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-m7_ice

Every step of m7_ice has a line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![passed](lines-m7_ice/passed.png)

*passed* · 209 draw calls · 635984 triangles · clock 20.00 · haze

Player at end: mode driving, (-309.97, -84.61), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: every step was seen and none was without a line
- ok: every line is a sentence, no step went a second without a marker, and afterwards the guidance is gone
- ok: the ticket gives the result and no directions; the next giver has a marker and a blip

### lines-j_dabba

Side job j_dabba: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_dabba/started.png)

*started* · 105 draw calls · 390095 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-j_sights

Side job j_sights: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_sights/started.png)

*started* · 105 draw calls · 390095 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-j_launch

Side job j_launch: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-j_launch/started.png)

*started* · 106 draw calls · 395219 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### lines-s_yacht

Side job s_yacht: card and first line.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=gateway&mute=1&nosave=1`

![started](lines-s_yacht/started.png)

*started* · 106 draw calls · 399671 triangles · clock 20.00 · haze

Player at end: mode foot, (174, 522), 0 km/h, health 100, wanted 0, on P. J. Ramchandani Marg.

- ok: the job explains itself

### tail-target

A moving target: its own blip, an arrow when it is behind, meters with units.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=cst&mute=1&nosave=1`

![tail](tail-target/tail.png)

*tail* · 299 draw calls · 748070 triangles · clock 20.00 · haze

![arrow](tail-target/arrow.png)

*arrow* · 263 draw calls · 657511 triangles · clock 20.00 · haze

Player at end: mode driving, (174.6, -558.45), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: moving marker, a route and a distance in metres
- ok: an arrow points to a target out of sight

### fail-retry

A failure says why, what to change, and E starts again.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![failed](fail-retry/failed.png)

*failed* · 285 draw calls · 727190 triangles · clock 20.00 · haze

Player at end: mode foot, (-313.14, -72.3), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: reason, advice and the retry key
- ok: the offer is on the ticket, not on the line
- ok: E restarts the mission

### armed-hints

The first gun brings its keys.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![armed](armed-hints/armed.png)

*armed* · 156 draw calls · 623789 triangles · clock 20.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: nothing while idle; aim, fire, reload and cover once on the job

### missions-page

The pause menu lists every job and sets a route.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=20&pos=flora&mute=1&nosave=1`

![missions](missions-page/missions.png)

*missions* · 195 draw calls · 709846 triangles · clock 20.00 · haze

![routed](missions-page/routed.png)

*routed* · 253 draw calls · 719392 triangles · clock 20.00 · haze

![map](missions-page/map.png)

*map* · 253 draw calls · 719392 triangles · clock 20.00 · haze

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

- ok: done, open and locked, with the way to unlock
- ok: asked for on the missions page, a route is drawn to it; still no mission line
- ok: the legend fits and names every blip

### beacon-day

The light column from about 260 m.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=13&mute=1&nosave=1`

![beacon](beacon-day/beacon.png)

*beacon* · 257 draw calls · 737525 triangles · clock 13.00 · haze

Player at end: mode foot, (-247.44, 179.4), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: no pointer while idle; on the job it is up

### beacon-night

The light column from about 260 m.

URL: `/?seed=1947&freeze=1&manual=1&traffic=0&peds=0&time=1&mute=1&nosave=1`

![beacon](beacon-night/beacon.png)

*beacon* · 276 draw calls · 756371 triangles · clock 1.00 · haze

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

Player at end: mode dead, (377.44, -349.88), 0 km/h, health 0, wanted 0, on Walchand Hirachand Marg.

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

*inside* · 87 draw calls · 404415 triangles · clock 17.50 · clear

Player at end: mode driving, (-1041.37, -993.74), 0 km/h, health 100, wanted 0, on Ridge Road.

- ok: driven in through the open gate

### hill8-garden

URL: `/?seed=1947&freeze=1&hud=0&pos=mansion_6&time=16.5&weather=clear&traffic=0.5&peds=0.5&mute=1&nosave=1`

![garden](hill8-garden/garden.png)

*garden* · 189 draw calls · 678010 triangles · clock 16.50 · clear

Player at end: mode foot, (-1085.19, -803.59), 0 km/h, health 100, wanted 0, on Mount Pleasant Road.

- ok: the garden is walked, up on the hill
- ok: budgets hold

### hill8-tower-gate-day

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1132.3,19,-976.7,187.79999999999995,30,84&mute=1&nosave=1`

![view](hill8-tower-gate-day/view.png)

*view* · 249 draw calls · 1029629 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-tower-gate-night

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=21.5&weather=clear&cam=-1132.3,19,-976.7,187.79999999999995,30,84&mute=1&nosave=1`

![view](hill8-tower-gate-night/view.png)

*view* · 228 draw calls · 937322 triangles · clock 21.50 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-tower-near-night

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=21&weather=clear&cam=-1134.4,20,-961.9,187.79999999999995,4,66&mute=1&nosave=1`

![view](hill8-tower-near-night/view.png)

*view* · 169 draw calls · 696486 triangles · clock 21.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-from-marine-day

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=11&weather=clear&cam=-560,9,-560,305,3,50&mute=1&nosave=1`

![view](hill8-from-marine-day/view.png)

*view* · 69 draw calls · 281234 triangles · clock 11.00 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### hill8-from-marine-night

URL: `/?seed=1947&freeze=1&hud=0&pos=marine-drive&time=21.5&weather=clear&cam=-494,6,-480,302,3,55&mute=1&nosave=1`

![view](hill8-from-marine-night/view.png)

*view* · 156 draw calls · 586049 triangles · clock 21.50 · clear

Player at end: mode foot, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: budgets hold

### hill8-aerial

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&cam=-900,150,-660,315,-26,62&mute=1&nosave=1`

![view](hill8-aerial/view.png)

*view* · 82 draw calls · 427388 triangles · clock 10.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-road-up

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&cam=-790,9,-1018,268,2,62&mute=1&nosave=1`

![view](hill8-road-up/view.png)

*view* · 141 draw calls · 585239 triangles · clock 10.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_1

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1029.3,41,-966.2,321.6,-22,62&mute=1&nosave=1`

![view](hill8-mansion_1/view.png)

*view* · 137 draw calls · 618355 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_2

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=18.6&weather=clear&cam=-1108.3,41,-964.1,338.3,-22,62&mute=1&nosave=1`

![view](hill8-mansion_2/view.png)

*view* · 140 draw calls · 611315 triangles · clock 18.60 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_3

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1159.7,41,-972.1,308.4,-22,62&mute=1&nosave=1`

![view](hill8-mansion_3/view.png)

*view* · 113 draw calls · 518304 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_4

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=18.6&weather=clear&cam=-1240.3,41,-833.2,30.0,-22,62&mute=1&nosave=1`

![view](hill8-mansion_4/view.png)

*view* · 200 draw calls · 1004976 triangles · clock 18.60 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_5

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-999.3,41,-903.0,267.5,-22,62&mute=1&nosave=1`

![view](hill8-mansion_5/view.png)

*view* · 158 draw calls · 761996 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_6

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=18.6&weather=clear&cam=-1127.8,41,-831.4,142.8,-22,62&mute=1&nosave=1`

![view](hill8-mansion_6/view.png)

*view* · 271 draw calls · 1011028 triangles · clock 18.60 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-mansion_7

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1195.5,41,-837.0,160.2,-22,62&mute=1&nosave=1`

![view](hill8-mansion_7/view.png)

*view* · 210 draw calls · 788667 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill8-gate-street

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=19.5&weather=clear&cam=-1111.2,18.7,-973.4,6.300000000000011,0,62&mute=1&nosave=1`

![view](hill8-gate-street/view.png)

*view* · 115 draw calls · 539638 triangles · clock 19.50 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: budgets hold

### hill9-from-marine

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=12&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![view](hill9-from-marine/view.png)

*view* · 136 draw calls · 502565 triangles · clock 12.00 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-from-marine-night

URL: `/?seed=1947&freeze=1&hud=0&pos=promenade&time=20.5&weather=clear&cam=-497,6,-420,303,3,60&mute=1&nosave=1`

![view](hill9-from-marine-night/view.png)

*view* · 150 draw calls · 564801 triangles · clock 20.50 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-from-chowpatty

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=12&weather=clear&cam=-640,19,-868,262,-3,66&mute=1&nosave=1`

![view](hill9-from-chowpatty/view.png)

*view* · 113 draw calls · 446289 triangles · clock 12.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-from-sand

URL: `/?seed=1947&freeze=1&hud=0&pos=chowpatty&time=10&weather=clear&cam=-700,2.2,-905,275,4,62&mute=1&nosave=1`

![view](hill9-from-sand/view.png)

*view* · 133 draw calls · 552314 triangles · clock 10.00 · clear

Player at end: mode foot, (-622, -878), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-aerial

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&cam=-900,150,-660,315,-26,62&mute=1&nosave=1`

![view](hill9-aerial/view.png)

*view* · 82 draw calls · 427260 triangles · clock 10.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-aerial-east

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=15&weather=clear&cam=-690,120,-860,272,-16,62&mute=1&nosave=1`

![view](hill9-aerial-east/view.png)

*view* · 118 draw calls · 622942 triangles · clock 15.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-aerial-south

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&cam=-1060,170,-470,345,-22,66&mute=1&nosave=1`

![view](hill9-aerial-south/view.png)

*view* · 64 draw calls · 284501 triangles · clock 10.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-ridge-road

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1060,18.9,-968,275,3,66&mute=1&nosave=1`

![view](hill9-ridge-road/view.png)

*view* · 163 draw calls · 816114 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-ridge-road-west

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=15&weather=clear&cam=-1215,18.9,-945,110,3,66&mute=1&nosave=1`

![view](hill9-ridge-road-west/view.png)

*view* · 257 draw calls · 1156755 triangles · clock 15.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-pleasant-road

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&cam=-1040,18.9,-862,225,3,66&mute=1&nosave=1`

![view](hill9-pleasant-road/view.png)

*view* · 180 draw calls · 864409 triangles · clock 10.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-pleasant-west

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=16&weather=clear&cam=-1215,18.9,-841,80,4,66&mute=1&nosave=1`

![view](hill9-pleasant-west/view.png)

*view* · 231 draw calls · 1132945 triangles · clock 16.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-climb

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=10&weather=clear&cam=-850,8.2,-1021,272,4,66&mute=1&nosave=1`

![view](hill9-climb/view.png)

*view* · 143 draw calls · 652599 triangles · clock 10.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-tower-gate

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1132.3,19,-976.7,187.8,18,76&mute=1&nosave=1`

![view](hill9-tower-gate/view.png)

*view* · 224 draw calls · 930025 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-tower-base

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1126,18.9,-957,187.8,12,76&mute=1&nosave=1`

![view](hill9-tower-base/view.png)

*view* · 194 draw calls · 788564 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-tower-20m

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=15&weather=clear&cam=-1101,18.9,-953,222,14,70&mute=1&nosave=1`

![view](hill9-tower-20m/view.png)

*view* · 124 draw calls · 637186 triangles · clock 15.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-garden

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=16.5&weather=clear&cam=-1111.6,18.9,-809.6,110,-3,66&mute=1&nosave=1`

![view](hill9-garden/view.png)

*view* · 232 draw calls · 812245 triangles · clock 16.50 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-garden-down

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=12&weather=clear&cam=-1111.6,18.9,-809.6,130,-20,66&mute=1&nosave=1`

![view](hill9-garden-down/view.png)

*view* · 202 draw calls · 637906 triangles · clock 12.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-mansion-3

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1184,19,-978,206,4,66&mute=1&nosave=1`

![view](hill9-mansion-3/view.png)

*view* · 170 draw calls · 852775 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-mansion-1-gate

URL: `/?seed=1947&freeze=1&hud=0&pos=malabar-hill&time=11&weather=clear&cam=-1040,19,-975,169,3,66&mute=1&nosave=1`

![view](hill9-mansion-1-gate/view.png)

*view* · 252 draw calls · 976167 triangles · clock 11.00 · clear

Player at end: mode foot, (-950, -1003), 0 km/h, health 100, wanted 0, on Walkeshwar Road.

- ok: hill budget: 450 draw calls, 1.3 M triangles

### hill9-map

URL: `/?seed=1947&freeze=1&hud=0&pos=flora&time=12&weather=clear&cam=-170,1750,-110,0,-89.9,62&mute=1&nosave=1`

![view](hill9-map/view.png)

*view* · 224 draw calls · 1439544 triangles · clock 12.00 · clear

Player at end: mode foot, (-30, 1), 0 km/h, health 100, wanted 0, on Veer Nariman Road.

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

*9-after* · 102 draw calls · 336272 triangles · clock 17.11 · clear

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

*7-down* · 98 draw calls · 278134 triangles · clock 17.05 · clear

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

*8-seated* · 98 draw calls · 287161 triangles · clock 17.07 · clear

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

*2-door* · 95 draw calls · 275117 triangles · clock 17.03 · clear

![3-grab](jack9-super/3-grab.png)

*3-grab* · 97 draw calls · 280073 triangles · clock 17.04 · clear

![4-haul](jack9-super/4-haul.png)

*4-haul* · 96 draw calls · 280069 triangles · clock 17.04 · clear

![5-out](jack9-super/5-out.png)

*5-out* · 96 draw calls · 280797 triangles · clock 17.05 · clear

![6-thrown](jack9-super/6-thrown.png)

*6-thrown* · 99 draw calls · 282375 triangles · clock 17.05 · clear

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
- FAILED: both hands stay on the driver
- ok: on their feet and reacting

- **GATE FAILED**: assert failed: both hands stay on the driver

### jack9-glass

Six drivers as the cheap figures built into the vehicles, then the same six from close by as full characters: shirts and skin agree.

URL: `/?pos=-476,-120,0&time=17&weather=clear&traffic=0&peds=0&manual=1&mute=1&nosave=1`

![far](jack9-glass/far.png)

*far* · 205 draw calls · 552099 triangles · clock 17.00 · clear

![near-a](jack9-glass/near-a.png)

*near-a* · 262 draw calls · 643901 triangles · clock 17.01 · clear

![near-b](jack9-glass/near-b.png)

*near-b* · 219 draw calls · 575758 triangles · clock 17.01 · clear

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

### traffic9-marine-1947

Evening on Marine Drive, seed 1947: a minute at four places, from both footpaths and looking both ways. Both carriageways are busy in every frame.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![ncpa-city](traffic9-marine-1947/ncpa-city.png)

*ncpa-city* · 299 draw calls · 960772 triangles · clock 18.50 · clear

![ncpa-promenade](traffic9-marine-1947/ncpa-promenade.png)

*ncpa-promenade* · 152 draw calls · 524713 triangles · clock 18.50 · clear

![mid-city](traffic9-marine-1947/mid-city.png)

*mid-city* · 219 draw calls · 711051 triangles · clock 18.50 · clear

![mid-promenade](traffic9-marine-1947/mid-promenade.png)

*mid-promenade* · 248 draw calls · 1054352 triangles · clock 18.50 · clear

![vn-city](traffic9-marine-1947/vn-city.png)

*vn-city* · 239 draw calls · 895951 triangles · clock 18.50 · clear

![vn-promenade](traffic9-marine-1947/vn-promenade.png)

*vn-promenade* · 203 draw calls · 727486 triangles · clock 18.50 · clear

![north-city](traffic9-marine-1947/north-city.png)

*north-city* · 302 draw calls · 1225699 triangles · clock 18.50 · clear

![north-promenade](traffic9-marine-1947/north-promenade.png)

*north-promenade* · 164 draw calls · 714350 triangles · clock 18.50 · clear

![critic](traffic9-marine-1947/critic.png)

*critic* · 274 draw calls · 1066346 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- FAILED: never fewer than two vehicles in the picture in either carriageway (one at NCPA, where the road ends 50 m on)
- FAILED: usually five or more in the picture in each carriageway
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: never fewer than two vehicles in the picture in either carriageway (one at NCPA, where the road ends 50 m on)
- **GATE FAILED**: assert failed: usually five or more in the picture in each carriageway

### traffic9-lines-noon-1947

Vehicles past a line in a minute on six other main roads at 13 h, seed 1947.

URL: `/?manual=1&seed=1947&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-noon-1947/end.png)

*end* · 307 draw calls · 1043896 triangles · clock 13.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-evening-1947

Vehicles past a line in a minute on six other main roads at 18.5 h, seed 1947.

URL: `/?manual=1&seed=1947&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-evening-1947/end.png)

*end* · 269 draw calls · 1034955 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- FAILED: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: vehicles past a line in a minute: within 2 to 1 each way

### traffic9-lines-night-1947

Vehicles past a line in a minute on six other main roads at 3 h, seed 1947.

URL: `/?manual=1&seed=1947&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-night-1947/end.png)

*end* · 269 draw calls · 796415 triangles · clock 3.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-marine-7

Evening on Marine Drive, seed 7: a minute at four places, from both footpaths and looking both ways. Both carriageways are busy in every frame.

URL: `/?manual=1&seed=7&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![ncpa-city](traffic9-marine-7/ncpa-city.png)

*ncpa-city* · 318 draw calls · 1067522 triangles · clock 18.50 · clear

![ncpa-promenade](traffic9-marine-7/ncpa-promenade.png)

*ncpa-promenade* · 151 draw calls · 479547 triangles · clock 18.50 · clear

![mid-city](traffic9-marine-7/mid-city.png)

*mid-city* · 199 draw calls · 618548 triangles · clock 18.50 · clear

![mid-promenade](traffic9-marine-7/mid-promenade.png)

*mid-promenade* · 250 draw calls · 1031698 triangles · clock 18.50 · clear

![vn-city](traffic9-marine-7/vn-city.png)

*vn-city* · 234 draw calls · 931556 triangles · clock 18.50 · clear

![vn-promenade](traffic9-marine-7/vn-promenade.png)

*vn-promenade* · 213 draw calls · 780415 triangles · clock 18.50 · clear

![north-city](traffic9-marine-7/north-city.png)

*north-city* · 293 draw calls · 1189367 triangles · clock 18.50 · clear

![north-promenade](traffic9-marine-7/north-promenade.png)

*north-promenade* · 173 draw calls · 790218 triangles · clock 18.50 · clear

![critic](traffic9-marine-7/critic.png)

*critic* · 285 draw calls · 1060388 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- FAILED: vehicles past a line in a minute: within 2 to 1 each way
- ok: never fewer than two vehicles in the picture in either carriageway (one at NCPA, where the road ends 50 m on)
- ok: usually five or more in the picture in each carriageway
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: vehicles past a line in a minute: within 2 to 1 each way

### traffic9-lines-noon-7

Vehicles past a line in a minute on six other main roads at 13 h, seed 7.

URL: `/?manual=1&seed=7&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-noon-7/end.png)

*end* · 300 draw calls · 1037602 triangles · clock 13.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-evening-7

Vehicles past a line in a minute on six other main roads at 18.5 h, seed 7.

URL: `/?manual=1&seed=7&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-evening-7/end.png)

*end* · 284 draw calls · 1115809 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-night-7

Vehicles past a line in a minute on six other main roads at 3 h, seed 7.

URL: `/?manual=1&seed=7&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-night-7/end.png)

*end* · 264 draw calls · 784363 triangles · clock 3.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- FAILED: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

- **GATE FAILED**: assert failed: vehicles past a line in a minute: within 2 to 1 each way

### traffic9-marine-2026

Evening on Marine Drive, seed 2026: a minute at four places, from both footpaths and looking both ways. Both carriageways are busy in every frame.

URL: `/?manual=1&seed=2026&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![ncpa-city](traffic9-marine-2026/ncpa-city.png)

*ncpa-city* · 307 draw calls · 1038319 triangles · clock 18.50 · clear

![ncpa-promenade](traffic9-marine-2026/ncpa-promenade.png)

*ncpa-promenade* · 142 draw calls · 453810 triangles · clock 18.50 · clear

![mid-city](traffic9-marine-2026/mid-city.png)

*mid-city* · 225 draw calls · 746521 triangles · clock 18.50 · clear

![mid-promenade](traffic9-marine-2026/mid-promenade.png)

*mid-promenade* · 240 draw calls · 963347 triangles · clock 18.50 · clear

![vn-city](traffic9-marine-2026/vn-city.png)

*vn-city* · 219 draw calls · 863461 triangles · clock 18.50 · clear

![vn-promenade](traffic9-marine-2026/vn-promenade.png)

*vn-promenade* · 214 draw calls · 773653 triangles · clock 18.50 · clear

![north-city](traffic9-marine-2026/north-city.png)

*north-city* · 287 draw calls · 1178904 triangles · clock 18.50 · clear

![north-promenade](traffic9-marine-2026/north-promenade.png)

*north-promenade* · 172 draw calls · 782720 triangles · clock 18.50 · clear

![critic](traffic9-marine-2026/critic.png)

*critic* · 290 draw calls · 1047260 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: never fewer than two vehicles in the picture in either carriageway (one at NCPA, where the road ends 50 m on)
- ok: usually five or more in the picture in each carriageway
- ok: the vehicle cap holds

### traffic9-lines-noon-2026

Vehicles past a line in a minute on six other main roads at 13 h, seed 2026.

URL: `/?manual=1&seed=2026&pos=churchgate&time=13&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-noon-2026/end.png)

*end* · 292 draw calls · 1014178 triangles · clock 13.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-evening-2026

Vehicles past a line in a minute on six other main roads at 18.5 h, seed 2026.

URL: `/?manual=1&seed=2026&pos=churchgate&time=18.5&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-evening-2026/end.png)

*end* · 286 draw calls · 1066739 triangles · clock 18.50 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### traffic9-lines-night-2026

Vehicles past a line in a minute on six other main roads at 3 h, seed 2026.

URL: `/?manual=1&seed=2026&pos=churchgate&time=3&freeze=1&weather=clear&mute=1&nosave=1`

![end](traffic9-lines-night-2026/end.png)

*end* · 267 draw calls · 783201 triangles · clock 3.00 · clear

Player at end: mode foot, (-465.27, 91.83), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: vehicles past a line in a minute: within 2 to 1 each way
- ok: traffic passes both ways
- ok: the vehicle cap holds

### ui9-menu

Pause menu and map: fades, page change, quick toggling.

URL: `/?seed=1947&traffic=0&peds=0.2&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![map-zoom-040](ui9-menu/map-zoom-040.png)

*map-zoom-040* · 152 draw calls · 561998 triangles · clock 16.05 · clear

![map-zoom-end](ui9-menu/map-zoom-end.png)

*map-zoom-end* · 152 draw calls · 561998 triangles · clock 16.05 · clear

![pause-020](ui9-menu/pause-020.png)

*pause-020* · 159 draw calls · 575901 triangles · clock 16.09 · clear

![pause-060](ui9-menu/pause-060.png)

*pause-060* · 159 draw calls · 575901 triangles · clock 16.09 · clear

![pause-199](ui9-menu/pause-199.png)

*pause-199* · 159 draw calls · 575901 triangles · clock 16.09 · clear

![page-040](ui9-menu/page-040.png)

*page-040* · 159 draw calls · 575901 triangles · clock 16.09 · clear

![page-end](ui9-menu/page-end.png)

*page-end* · 159 draw calls · 575901 triangles · clock 16.09 · clear

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the pause menu fades in
- ok: a page crosses over
- ok: one page left
- ok: and fades out
- ok: gone from the layout
- ok: the map fades in
- ok: the zoom has come to rest on one picture
- ok: Escape twice in a tenth of a second: paused, then playing
- ok: twenty quick presses leave nothing half faded
- ok: no errors

### ui9-hud

Notices, objectives, cash, wanted lamps, the job card and the fade of a respawn.

URL: `/?seed=1947&traffic=0&peds=0.2&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![wanted](ui9-hud/wanted.png)

*wanted* · 139 draw calls · 561109 triangles · clock 16.19 · clear

![card-030](ui9-hud/card-030.png)

*card-030* · 139 draw calls · 560890 triangles · clock 16.22 · clear

![card-090](ui9-hud/card-090.png)

*card-090* · 152 draw calls · 580561 triangles · clock 16.22 · clear

![card-349](ui9-hud/card-349.png)

*card-349* · 138 draw calls · 561327 triangles · clock 16.23 · clear

![ticket-060](ui9-hud/ticket-060.png)

*ticket-060* · 149 draw calls · 545242 triangles · clock 16.38 · clear

![ticket-end](ui9-hud/ticket-end.png)

*ticket-end* · 149 draw calls · 548169 triangles · clock 16.40 · clear

![down](ui9-hud/down.png)

*down* · 136 draw calls · 537204 triangles · clock 16.56 · clear

Player at end: mode foot, (-252.12, -468.63), 0 km/h, health 100, wanted 0, on Maharshi Karve Road.

- ok: a notice fades in
- ok: and is gone
- ok: an objective goes out and the next comes in
- ok: old words out first
- ok: cash runs to its new value, quickly
- ok: the third lamp comes in
- ok: after the first two
- ok: and all go together
- ok: the card leaves
- ok: the ticket leaves
- ok: a respawn fades to black and back
- ok: a fade cut short lifts, and never stays black
- ok: no errors

### ui9-more

Captions, prompt, weapon, radio, shop: each changes by a short out and in, and nothing is left behind.

URL: `/?seed=1947&traffic=0&peds=0.2&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![gun](ui9-more/gun.png)

*gun* · 139 draw calls · 544825 triangles · clock 16.14 · clear

![dial-060](ui9-more/dial-060.png)

*dial-060* · 177 draw calls · 629546 triangles · clock 16.17 · clear

![dial](ui9-more/dial.png)

*dial* · 177 draw calls · 628648 triangles · clock 16.18 · clear

![shop](ui9-more/shop.png)

*shop* · 177 draw calls · 628648 triangles · clock 16.18 · clear

![shop-040](ui9-more/shop-040.png)

*shop-040* · 177 draw calls · 628648 triangles · clock 16.18 · clear

Player at end: mode driving, (-480, -209.79), -3.1 km/h, health 100, wanted 0, on Marine Drive.

- ok: a caption fades in, gives way to the next, and fades out
- ok: the pistol and its rounds
- ok: one weapon goes out and the next comes in
- ok: with its own rounds, though the number is the same
- ok: all at rest
- ok: no errors

### ui9-cost

HUD cost and writes per frame, standing still and driving; the price of one map picture.

URL: `/?seed=1947&traffic=0.3&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

Player at end: mode driving, (-481.84, -264.37), 59.5 km/h, health 100, wanted 0, on Marine Drive.

- ok: standing still: nothing written but the clock (and what people say), nothing measured
- ok: no errors

### view9-foot

First person on foot: eyes at the head, looking about, walking, sprinting, aiming; C goes round the views.

URL: `/?manual=1&seed=1947&traffic=0&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![idle](view9-foot/idle.png)

*idle* · 157 draw calls · 562804 triangles · clock 16.01 · clear

![down](view9-foot/down.png)

*down* · 113 draw calls · 461313 triangles · clock 16.06 · clear

![sprint](view9-foot/sprint.png)

*sprint* · 166 draw calls · 596420 triangles · clock 16.16 · clear

![aim](view9-foot/aim.png)

*aim* · 205 draw calls · 585230 triangles · clock 16.21 · clear

![third](view9-foot/third.png)

*third* · 153 draw calls · 567534 triangles · clock 16.24 · clear

Player at end: mode foot, (-494, -270.46), 0 km/h, health 100, wanted 1, on Marine Drive.

- ok: starts behind the player
- ok: C: the lens is at the eyes
- ok: at head height
- ok: turns with the hand
- ok: the body faces where one looks
- ok: looks down to the limit
- ok: and up to the limit
- ok: sprints
- ok: backs away without turning round
- ok: aims
- ok: fires
- ok: and back behind the player

### view9-wheel

First person at the wheel of each class of vehicle.

URL: `/?manual=1&seed=1947&traffic=0&peds=0.1&weather=clear&time=16&pos=marine-drive&cam=fp&hud=0&mute=1&nosave=1`

![sedan](view9-wheel/sedan.png)

*sedan* · 228 draw calls · 627173 triangles · clock 16.01 · clear

![taxi](view9-wheel/taxi.png)

*taxi* · 160 draw calls · 556258 triangles · clock 16.02 · clear

![auto](view9-wheel/auto.png)

*auto* · 161 draw calls · 545053 triangles · clock 16.04 · clear

![bike](view9-wheel/bike.png)

*bike* · 231 draw calls · 615300 triangles · clock 16.05 · clear

![scooter](view9-wheel/scooter.png)

*scooter* · 164 draw calls · 550908 triangles · clock 16.06 · clear

![bus](view9-wheel/bus.png)

*bus* · 163 draw calls · 554239 triangles · clock 16.07 · clear

![suv](view9-wheel/suv.png)

*suv* · 234 draw calls · 640893 triangles · clock 16.08 · clear

![police](view9-wheel/police.png)

*police* · 164 draw calls · 580546 triangles · clock 16.09 · clear

![van](view9-wheel/van.png)

*van* · 162 draw calls · 562588 triangles · clock 16.11 · clear

![sports](view9-wheel/sports.png)

*sports* · 232 draw calls · 638463 triangles · clock 16.12 · clear

![super1](view9-wheel/super1.png)

*super1* · 163 draw calls · 567626 triangles · clock 16.13 · clear

![boat](view9-wheel/boat.png)

*boat* · 161 draw calls · 554669 triangles · clock 16.14 · clear

![yacht](view9-wheel/yacht.png)

*yacht* · 232 draw calls · 634446 triangles · clock 16.15 · clear

Player at end: mode driving, (-480, -209.99), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: the lens is inside the sedan
- ok: the lens is inside the taxi
- ok: the lens is inside the auto
- ok: the lens is inside the bike
- ok: the lens is inside the scooter
- ok: the lens is inside the bus
- ok: the lens is inside the suv
- ok: the lens is inside the police
- ok: the lens is inside the van
- ok: the lens is inside the sports
- ok: the lens is inside the super1
- ok: the lens is inside the boat
- ok: the lens is inside the yacht

### view9-drive

Driving in first person: the view stays in the body, free look comes back to the road, and the cost of it.

URL: `/?manual=1&seed=1947&traffic=0.5&peds=0.3&weather=clear&time=16&pos=marine-drive&cam=fp&mute=1&nosave=1`

![fast](view9-drive/fast.png)

*fast* · 223 draw calls · 763436 triangles · clock 16.07 · clear

![side](view9-drive/side.png)

*side* · 287 draw calls · 765447 triangles · clock 16.07 · clear

![third](view9-drive/third.png)

*third* · 241 draw calls · 683670 triangles · clock 16.14 · clear

Player at end: mode driving, (-481.26, -316.78), 94.5 km/h, health 100, wanted 0, on Marine Drive.

- ok: at speed the lens is still in the cabin
- ok: looks out of the side
- ok: and back to the road by itself
- ok: C goes back behind the car

### view9-keeps

The view survives getting in and out, bailing, dying and waking, a room, and a save.

URL: `/?manual=1&seed=1947&traffic=0&peds=0&weather=clear&time=16&pos=promenade&cam=fp&mute=1&nosave=1`

![out](view9-keeps/out.png)

*out* · 192 draw calls · 593085 triangles · clock 16.05 · clear

![bail](view9-keeps/bail.png)

*bail* · 175 draw calls · 560283 triangles · clock 16.13 · clear

![dead](view9-keeps/dead.png)

*dead* · 167 draw calls · 548957 triangles · clock 16.19 · clear

![room](view9-keeps/room.png)

*room* · 27 draw calls · 135068 triangles · clock 16.28 · clear

Player at end: mode foot, (69.62, -123.5), 0 km/h, health 100, wanted 0, on Dadabhai Naoroji Road.

- ok: out on foot, still first person
- ok: in again, without a jump
- ok: bailed out
- ok: dying has its own camera
- ok: awake again in first person
- ok: in a room
- ok: and out of it
- ok: the save keeps the view

### view9-train

First person in a local's coach.

URL: `/?manual=1&seed=1947&traffic=0&peds=0.2&weather=clear&time=12&pos=churchgate&cam=fp&mute=1&nosave=1`

![door](view9-train/door.png)

*door* · 261 draw calls · 875074 triangles · clock 12.02 · clear

![inside](view9-train/inside.png)

*inside* · 195 draw calls · 941014 triangles · clock 12.05 · clear

Player at end: mode train, (-305.98, -228.6), 0 km/h, health 100, wanted 0, on rail.

- ok: aboard, at the eyes
- ok: the look is free
- ok: C goes round the coach's views

### view9-seat

Seated on the Marine Drive wall: the view turns by exactly what the mouse does, in both views, and a click does not stand the player up.

URL: `/?manual=1&seed=1947&traffic=0&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

![sea](view9-seat/sea.png)

*sea* · 84 draw calls · 295340 triangles · clock 16.35 · clear

![first](view9-seat/first.png)

*first* · 81 draw calls · 274472 triangles · clock 16.37 · clear

Player at end: mode foot, (-498.73, -261.41), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: E sits on the wall
- ok: still: the view turns by what the hand does and no more
- ok: right: the view turns by what the hand does and no more
- ok: up: the view turns by what the hand does and no more
- ok: down: the view turns by what the hand does and no more
- ok: flick: the view turns by what the hand does and no more
- ok: slant: the view turns by what the hand does and no more
- ok: the sea can be looked at
- ok: a click keeps the seat
- ok: first person, seated
- ok: first still: the view turns by what the hand does and no more
- ok: first right: the view turns by what the hand does and no more
- ok: first up: the view turns by what the hand does and no more
- ok: first down: the view turns by what the hand does and no more
- ok: first flick: the view turns by what the hand does and no more
- ok: first slant: the view turns by what the hand does and no more
- ok: a movement key stands up

### view9-smooth

Steady mouse, uneven frames, the real loop: every frame shows exactly the movement before it.

URL: `/?seed=1947&traffic=0&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

Player at end: mode driving, (-480, -210), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: foot: the same turn for the same movement in every frame, however long
- ok: footFirst: the same turn for the same movement in every frame, however long
- ok: seated: the same turn for the same movement in every frame, however long
- ok: seated
- ok: car: the same turn for the same movement in every frame, however long
- ok: carFirst: the same turn for the same movement in every frame, however long

### view9-escape

Escape pauses, Escape again plays on; from a page of the menu it goes back to the front of the menu first.

URL: `/?seed=1947&traffic=0&peds=0.3&weather=clear&time=16&pos=promenade&mute=1&nosave=1`

Player at end: mode foot, (-494, -260), 0 km/h, health 100, wanted 0, on Marine Drive.

- ok: Escape pauses
- ok: Escape again resumes
- ok: the city is running
- ok: held down it still pauses once
- ok: from a page: back to the front
- ok: then on with the game
- ok: from the map: back to the menu
- ok: and on


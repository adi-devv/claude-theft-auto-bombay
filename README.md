# SoBo Nights

An original open-world, third-person driving and crime-action game set only in South Bombay —
Marine Drive to the Gateway of India, Churchgate to Crawford Market — running entirely in the
browser on Three.js/WebGL. Every model, texture, sound and animation is generated in code;
nothing is downloaded at runtime.

> **Status: round 5.** The whole game is playable: the city and its landmarks, over twenty vehicle
> models including boats, on-foot movement and combat, dense traffic, pedestrians, vendors, police
> and a five-star wanted level, five story missions with armed pursuers, fares, races, shops,
> local trains you can ride, street props that break, crash damage that builds up, a full day
> and night with monsoon storms, HUD, minimap and full map, radio and saving. Known fault:
> northbound Marine Drive can jam near Veer Nariman Road. It is still far
> from the commercial bar it is judged against. Each round an independent critic scores it and
> the next round fixes that critic's list; scores and usage per round are in
> [ROUNDS.md](ROUNDS.md).

## Run it

```
node server.mjs
```

Then open <http://localhost:5173> in desktop Chrome or Edge. That is the whole setup: Node 18+
and no install step (three.js is vendored in `vendor/three`). `npm start` does the same thing.

## Reproduce any scene

Every scene is addressable by URL:

```
http://localhost:5173/?seed=1947&pos=gateway&time=19.5&weather=rain
```

| Param | Values |
|---|---|
| `seed` | any integer — city dressing, traffic, pedestrians, weather drift |
| `pos` | a place (`marine-drive`, `promenade`, `nariman-point`, `chowpatty`, `churchgate`, `oval`, `azad`, `flora`, `dn-road`, `horniman`, `kala-ghoda`, `ballard`, `cst`, `crawford`, `metro`, `regal`, `causeway`, `gateway`, `taj`) or `x,z[,headingDeg]` |
| `time` | `17`–`29` hours (29 = 05:00) or `HH:MM`; the cycle runs dusk to night |
| `weather` | `clear`, `haze`, `rain`, `storm` |

More (`veh`, `cam`, `freeze`, `wanted`, `mission`, `hud`, `q`, `manual`, `debug` …) in
[ARCHITECTURE.md](ARCHITECTURE.md#7-seeded-url-scheme).

## Controls

| | |
|---|---|
| Move / drive | `W A S D` or arrows |
| Sprint | `Shift` |
| Jump / handbrake | `Space` |
| Enter or exit a vehicle (bail out while moving) | `F` |
| Fire / punch, aim | left mouse, right mouse |
| Weapons | `1` `2` `3` `4`, reload `R` |
| Cover | `Q` |
| Interact (shops, missions) | `E` |
| Taxi / auto fares | `T` |
| Horn, headlights, radio | `H`, `L`, `R` (in a vehicle) |
| Camera, look back | `C`, `B` |
| Map, pause | `M`, `Esc` |

## Develop

```
npm install            # only for the harness (puppeteer-core) and to re-vendor three
npm run check          # map, road-network and collision checks in Node, no browser
npm run harness        # headless capture: screenshots, telemetry, traces → captures/latest/
npm run harness -- --suite smoke
npm run harness -- --round 3     # write the round's capture packet to captures/round-3/
```

The harness drives the installed Chrome or Edge headless with the GPU on (set `BROWSER_PATH`
to choose one). It fails if any scenario logs a console error or exceeds 600 draw calls.

- [ARCHITECTURE.md](ARCHITECTURE.md) — module boundaries, file ownership, the shared
  game-state contract, the performance budget, the URL scheme, the harness.
- [ROUNDS.md](ROUNDS.md) — what each round built, the critic's scores, usage, decisions.
- `captures/round-N/INDEX.md` — the screenshots and telemetry the critic judged in round N.

## Notes

"SoBo Nights" is a working title. This is an original game: it uses no name, character,
mission, interface or music from any existing game. Landmarks and roads carry their real
names; every business, person and radio station is fictional. three.js is MIT licensed
(`vendor/three/LICENSE`).

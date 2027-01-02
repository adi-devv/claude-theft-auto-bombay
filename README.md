# SoBo Nights

An original open-world, third-person driving and crime-action game set only in South Bombay —
Marine Drive to the Gateway of India, Churchgate to Crawford Market — running entirely in the
browser on Three.js/WebGL. Every model, texture, sound and animation is generated in code;
nothing is downloaded at runtime.

> **Status: round 8 (final).** The whole game is playable: the city and its landmarks, a
> drivable Malabar Hill with mansions and a tower, nearly thirty vehicle models including
> supercars and boats, each with its own engine sound, on-foot movement and combat with eight
> weapons, hidden stashes and loot, people you can talk to, traffic in both directions,
> vendors, police and a five-star wanted level, ten story missions with cutscenes, dialogue
> choices and set-pieces (safe-cracking, sneaking, a foot chase, a boat leg, a train leg), side
> jobs, fares, races, shops, rooms you can walk into, local trains and a metro you can ride,
> a full day and night, three seasons with monsoon storms, HUD, a plain square minimap and
> full map, ten radio stations and saving. Known faults: it does not hold 60 fps on integrated
> graphics (some frames run late) and takes 8 to 9 s to load; a few scripted mission runs
> fail; traffic is still lopsided on parts of Marine Drive. It is still far from the
> commercial bar it is judged against. Each round an independent critic scored it and the
> next round fixed that critic's list; scores and usage per round are in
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
| Interact: buy, eat, pick up, tickets, doors | `E` |
| Talk to someone nearby, choose a line | `G`, then `1`–`6` |
| Stuck in a vehicle: back to the road | hold `U` |
| On a train: window seat, jump off | `C`, `Space` |
| Taxi / auto fares | `T` |
| Horn, headlights | `H`, `L` |
| Radio: next, previous, all stations, off | `R` or `.`, `,`, `N`, `0` |
| View (behind → first person → far → close or bonnet), look back | `C`, `B` |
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

## Play online

https://sobo-nights.web.app (Firebase Hosting, project `sobo-nights`)

To update it from a checked build: `firebase deploy --only hosting`. `firebase.json` keeps everything but the game files (`index.html`, `src/`, `vendor/`) off the site.

A second copy is on GitHub Pages, https://adi-devv.github.io/claude-theft-auto-bombay/, from the `gh-pages` branch. Neither follows commits by itself.

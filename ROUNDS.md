# Rounds

The log of the gauntlet loop: what each round built, the critic's scores, usage, and the
design calls made without asking.

## Protocol (read this first when resuming)

- One round = build → integrate → capture → critique → commit → push → **stop and report**.
  The next round starts only when the user replies "next round".
- At most 4 builder subagents (Opus 5.6) and 1 critic subagent (Fable 5.2) per round. No
  subagent spawns subagents. After round 1, use only as many builders as the critic's list
  needs.
- The critic is fresh every round and sees only `captures/round-N/` plus the quality bar —
  never the source, the builders' reports, or this file. It scores graphics, driving feel,
  on-foot feel, city life, authenticity of South Bombay, performance and bugs out of 10 and
  lists the top 10 concrete defects. The next round is that list, worst first, nothing else.
- Never regress: `npm run check` and `npm run harness -- --suite smoke` pass before every
  commit. A feature is done only when the harness has seen it working in the browser.
- Screenshots are 960×540 and only for visual checks; everything else is judged by telemetry.
- Commit as `round N: …`, tag `round-N`, push to `origin main`
  (https://github.com/adi-devv/claude-theft-auto-bombay).
- The report after every round: what was built or fixed; critic scores next to last round's;
  usage (subagents, models, tokens each and total, running project total); top 3 for next round.

## Scores

| Round | Graphics | Driving | On-foot | City life | Authenticity | Performance | Bugs | Mean |
|---|---|---|---|---|---|---|---|---|
| 0 | – | – | – | – | – | – | – | – |

Round 0 has no game to judge, so no critic ran.

## Usage

| Round | Builders (Opus 5.6) | Critic (Fable 5.2) | Subagent tokens | Running total |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |

Subagent token counts are the figures each subagent run reports back. The orchestrator
(Fable 5.2) is not a subagent; its own spend is not metered per round by any tool it can
read, so it is reported separately in each round's notes as context size only.

---

## Round 0 — architecture and harness

**Built**

- `ARCHITECTURE.md`: module boundaries and file ownership for four builder areas (WORLD,
  DRIVE, LIFE, PLAY), the shared `G` game-state contract, cross-area service signatures,
  events, input map, the seeded URL scheme, a 600-draw-call performance budget broken down
  by category, and the harness and gauntlet procedure.
- The contract as running code (`src/core`, `src/world/mapdata.js`, `src/world/roadnet.js`):
  seeded RNG streams, event bus, URL parser, per-step input sampler, static collision world
  (boxes and circles in a spatial hash, push-out and raycast), the game state with every
  shared field, the fixed-step loop with a deterministic manual mode, and `window.__game`
  telemetry and debug hooks. Core measures draw calls itself.
- The map: a half-scale South Bombay with 41 junctions, 61 named road segments (11.8 km),
  35 landmarks with silhouette briefs, 14 ground zones, two rail lines, 19 named start
  places, hospitals and police stations. Left-hand traffic, clockwise roundabouts, a shared
  signal clock, lane geometry, junction paths and routing all come from one module.
- Placeholder entries for all ten systems so the build always boots; `world` and `camera`
  show a flat diagnostic view of the map contract. No game code.
- The harness (`harness/run.mjs`): drives the installed Edge/Chrome headless on the real
  GPU, plays scenario files (real key events, manual stepping, eval, screenshots, telemetry,
  timing windows, play traces with handling analysis, assertions), gates on console errors
  and the draw-call budget, and writes `INDEX.md` — the packet for the critic.
- `harness/check-map.mjs`: 7,762 Node-only checks of the map, lanes, junction paths, signal
  phases, routing, collision maths, RNG determinism and URL parsing.

**Seen working in the browser**: 22/22 scenarios pass on an AMD Radeon integrated GPU
(headless Edge, D3D11): 4 smoke scenarios (boot, seeded URL, manual determinism, real
keyboard input) and 18 fixed seeded viewpoints. Captures: `captures/round-0/INDEX.md`.
The placeholder scene runs at the display's 145 Hz, peak 137 draw calls.

**Critic**: not run — nothing to judge yet.

**Usage**: 0 subagents. Orchestrator context at the end of the round: about 270k tokens.

**Decisions made without asking**

1. Working title "SoBo Nights". Real names for landmarks and roads; fictional names for
   every business, person and radio station.
2. No build step and no runtime network: plain ES modules, three.js r188 vendored in
   `vendor/three`, served by a zero-dependency Node server. `node server.mjs` is the one
   command.
3. WebGL2 `WebGLRenderer`, not WebGPU: it is what headless capture and mid-range laptops
   run reliably.
4. No physics engine. The city is flat (roads at y = 0, kerbs at 0.15 m), so vehicles use a
   custom arcade model against a 2D collider world. Cheaper and easier to tune per vehicle.
5. Map compressed to about half real scale (1.3 × 1.9 km): real topology and road names,
   real road widths, shortened blocks. Origin at Flora Fountain.
6. The Western line drops into a walled cutting north of Churchgate so Princess Street and
   S.V.P. Road cross it on flat bridges — no elevated roads anywhere, which keeps vehicle
   physics two-dimensional.
7. The night cycle runs 17:00 → 05:00 and wraps (one game minute per real second), since
   the brief asks for dusk to night, not daytime.
8. Wet roads use the environment map, roughness and a streak term — no planar reflection
   pass, which would double the draw calls.
9. Street lamps and traffic headlights are emissive plus additive glow sprites; at most six
   real lights exist, and the count never changes at runtime.
10. The draw-call budget of 600 counts everything in a frame — shadow cascades and
    post-processing included — and core measures it, not the renderer's author.
11. Falling in the sea is a respawn at the nearest shore, not swimming.
12. The round's capture packet (`captures/round-N/`) is committed so each round's evidence
    stays with its commit; `captures/latest/` is scratch and ignored.
13. The stale repository was overwritten as instructed: `main` force-pushed and the four old
    `wip/*` branches deleted.

**Known warnings carried forward**: two acute junctions (Cooperage, and D. N. Road × P. M.
Road) produce tight left-turn paths (a 58° change between path samples). Real corners there
are acute too; traffic AI should slow for them.

**Next round (round 1) — first playable build**, four builders:

1. WORLD — renderer (PBR, cascaded shadows, sky, fog, bloom, tone mapping, rain, wet
   roads), road and footpath meshes, building blocks, all landmarks, props, sea, colliders.
2. DRIVE — vehicle models and handling for all types, damage and explosions, the character
   rig and animations, on-foot control, enter/exit/pull-out/bail, cameras.
3. LIFE — lane-following traffic with signals, roundabouts, honking and overtaking,
   pedestrians and crowds, vendors, cricket, boats, trains, police and the wanted system.
4. PLAY — weapons, cover and aiming, pickups, shops, respawns, five story missions, side
   jobs, HUD and minimap with road names, pause menu, save, audio and procedural radio.

# SoBo Nights — Architecture

An original open-world, third-person driving and crime-action game set only in South Bombay.
Runs entirely in the browser (Three.js r188 / WebGL2, desktop Chrome, 60 fps on a mid-range
laptop). Everything — models, textures, audio, animation — is generated in code. Nothing is
downloaded at runtime: three.js is vendored in `vendor/three`.

"SoBo Nights" is a working title. No name, character, mission, UI or music from any existing
game is used. Public landmarks and roads carry their real names; every business, person and
radio station in the game is fictional.

This document is the contract between the orchestrator and the builder subagents. If code
and this document disagree, fix one of them in the same commit.

---

## 1. Conventions (everyone must follow these)

| Thing | Rule |
|---|---|
| Units | metres, seconds, radians, kg. Speeds in m/s in code, km/h only in UI. |
| Axes | `+X` east, `+Z` south, `+Y` up. North is `−Z`. Ground at road level is `y = 0`. |
| Heading | radians, `0` = facing north (`−Z`), increasing clockwise seen from above (east = `+π/2`). Forward = `(sin h, 0, −cos h)`. Right = `(cos h, 0, sin h)`. For a mesh: `rotation.y = −heading`. |
| Model space | Models face `−Z`, right is `+X`. Right-hand drive: the driver sits at `+X`. |
| Traffic | Left-hand traffic. On a road from A to B the A→B lanes are left of the centreline. Roundabouts circulate clockwise. |
| Randomness | Simulation code never calls `Math.random()` or reads the wall clock. Use `G.rng.stream('name')`. Cosmetic-only effects (particles) may use `G.rng.fx`. |
| Time step | Fixed 60 Hz simulation step (`dt = 1/60`), up to 4 steps per rendered frame. |
| Modules | Plain ES modules, no bundler, no TypeScript. `import * as THREE from 'three'` and `three/addons/...` resolve through the import map in `index.html`. |
| Assets | Procedural only: geometry in code, `CanvasTexture`/`DataTexture`, WebAudio synthesis. No `fetch` of images, models, fonts or sounds. System font stack only. |
| Globals | None, except `window.__game` (debug + harness API, owned by core). |
| Errors | A system that throws in `init`/`update` is disabled and reported in telemetry; it must not blank the game. Zero console errors is a release gate. |

## 2. Repository layout and file ownership

```
index.html            boot page: import map, canvas, #ui overlay root          core
server.mjs            zero-dependency static server (npm start)                core
vendor/three/         vendored three.js build + addons                         core (npm run vendor)
src/main.js           boot sequence, system list and order                     core
src/core/             params, rng, events, state, loop, input, collision,      core
                      telemetry, math helpers
src/world/mapdata.js  the South Bombay map: nodes, roads, landmarks, zones     core
src/world/roadnet.js  derived road geometry, lanes, routing, surface queries   core
src/world/            terrain, roads, buildings, landmarks, props, sea         WORLD
src/render/           renderer, lighting, shadows, sky, weather, post          WORLD
src/vehicles/         vehicle types, models, handling, damage, wheels          DRIVE
src/player/           character rig + animation, on-foot control, enter/exit   DRIVE
src/camera/           chase / on-foot / aim / cinematic cameras                DRIVE
src/ai/               traffic, pedestrians, police, wanted, ambient life       LIFE
src/combat/           weapons, hit detection, cover, explosions, pickups       PLAY
src/missions/         story missions, side jobs, shops, respawn, save          PLAY
src/ui/               HUD, minimap, menus, toasts                              PLAY
src/audio/            engine/tyre/weapon/ambient synthesis, procedural radio   PLAY
harness/              headless capture + telemetry harness                     core
captures/round-N/     the capture packet of each round (committed)             core
captures/latest/      scratch harness output (git-ignored)                     core
ARCHITECTURE.md ROUNDS.md README.md                                           core
```

Owners: **core** = the orchestrator. **WORLD**, **DRIVE**, **LIFE**, **PLAY** = the four
builder areas (round 1 runs one builder per area; later rounds only the areas the critic's
list needs).

Ownership rules:

1. A builder edits files only inside its own directories. Each directory has an `index.js`
   entry that `src/main.js` already imports; builders add any number of files beside it.
   One exception: each area also owns `harness/scenarios/<area>.json` (suite name = area),
   for its own play tests.
2. `core` files are frozen while builders run. A builder that needs a core change does not
   make it; it works around it locally and lists the request under **REQUESTS** in its final
   report. The orchestrator applies requests between rounds.
3. Builders never import from another area's directory, with two exceptions that are stable
   APIs: `src/core/*` and `src/world/{mapdata,roadnet}.js`. Everything else crosses areas
   through `G` (section 4) or events (section 5).
4. Subagents never spawn subagents and never commit; the orchestrator integrates and commits.

## 3. Boot and frame

`src/main.js`:

1. `parseParams(location.search)` → `G.params` (section 7).
2. `createGameState(params)` → `G`; core creates `G.scene`, `G.camera`, `G.input`,
   `G.world.colliders`, `G.world.roadnet`.
3. Systems are created and initialised **in this order**; each `init` may be async:

   | # | Entry | Area | Provides on `G` |
   |---|---|---|---|
   | 1 | `src/render/index.js` | WORLD | `G.render` (renderer, env map, quality, `render()`) |
   | 2 | `src/world/index.js` | WORLD | static city, colliders filled, `G.world.*` queries |
   | 3 | `src/vehicles/index.js` | DRIVE | `G.vehicleSys` |
   | 4 | `src/player/index.js` | DRIVE | `G.playerSys`, `G.characters` |
   | 5 | `src/camera/index.js` | DRIVE | `G.cameraSys` |
   | 6 | `src/ai/index.js` | LIFE | `G.traffic`, `G.pedSys`, `G.police`, `G.wantedSys` |
   | 7 | `src/combat/index.js` | PLAY | `G.combat` |
   | 8 | `src/missions/index.js` | PLAY | `G.missions`, `G.shops`, `G.save` |
   | 9 | `src/audio/index.js` | PLAY | `G.audio` |
   | 10 | `src/ui/index.js` | PLAY | `G.ui` |

4. Per simulation step, `update(dt)` runs in this order: input sample → clock and weather
   (core) → missions → ai → player → vehicles → combat → world → camera → audio → ui →
   render. Then once per rendered frame: every system's optional `frame(alpha, frameDt)`,
   the seeded free camera override if one is set, and finally `G.render.render(frameDt)`.
   While `G.time.paused` is true only `audio` and `ui` update, and the clock stands still.
5. Core measures draw calls itself (it resets `renderer.info` before the render call and
   reads it after), so `G.render.render()` must issue every GL draw of the frame — shadow
   passes and post-processing included — on `G.render.renderer`.

System contract (the default export of every `index.js`):

```js
export default function create(G) {
  return {
    name: 'vehicles',
    async init() {},          // build meshes, register services on G
    update(dt) {},            // fixed step, deterministic
    frame(alpha, frameDt) {}, // optional, per rendered frame (visual smoothing only)
    telemetry() { return {}; }, // optional, merged into window.__game.telemetry()
    dispose() {},             // optional
  };
}
```

## 4. Shared game state — the `G` contract

One object, created in `src/core/state.js`, passed to every system. Fields marked *(owner)*
are written only by that owner; everyone may read everything.

```js
G = {
  params,                       // core — parsed URL (section 7)
  rng,                          // core — rng.stream(name) → { next(), range(a,b), int(a,b), pick(arr), chance(p) }
  events,                       // core — on(type, fn) → off, emit(type, payload)
  input,                        // core — section 6
  scene, camera,                // core creates; WORLD renders; DRIVE moves the camera

  time: {                       // core
    t, dt, frame, step,         // sim seconds, fixed dt, rendered frames, sim steps
    hours,                      // 17 .. 29, continuous through midnight (29 = 05:00), then wraps to 17
    clock,                      // hours % 24, for display; advances 1 game-minute per real second
    phase,                      // 'dusk' | 'blue' | 'night' | 'late'
    scale,                      // clock rate multiplier (0 freezes the clock)
    night,                      // 0 (17:00 golden hour) .. 1 (full night), derived
    paused,
  },
  weather: {                    // core — WORLD only reads these and draws them
    kind,                       // 'clear' | 'haze' | 'rain' | 'storm' (the target)
    rain, wetness, haze, wind,  // 0..1 each, smoothed by core; wetness lags rain and dries slowly
  },

  player: {                     // DRIVE writes pose/mode; PLAY writes health/cash/weapons; LIFE writes wanted
    mode,                       // 'foot' | 'entering' | 'driving' | 'exiting' | 'dead' | 'busted' | 'cutscene'
    pos: Vector3, heading, vel: Vector3, speed,
    vehicle,                    // Vehicle | null
    health, maxHealth, armour,  // 0..100
    cash,                       // rupees
    weapons: { fist, pistol, shotgun, rifle }, // each { owned, ammo, clip }
    weapon,                     // current weapon id
    aiming, inCover, sprinting,
    wanted,                     // 0..5 stars
    god,                        // debug invulnerability
    character,                  // Character (section 4.3)
  },

  vehicles: [],                 // DRIVE — every live Vehicle (parked, traffic, police, player's)
  peds: [],                     // LIFE  — every live Ped
  pickups: [],                  // PLAY
  markers: [],                  // PLAY  — { id, kind, x, z, y?, label, color, blip, radius } (world + minimap)

  world: {                      // core creates; WORLD extends
    map,                        // mapdata module
    roadnet,                    // section 4.1
    colliders,                  // section 4.2
    groundY(x, z, y),           // y (optional): on a bridge or under it; 0 on roads, kerb height on footpaths, etc.
    surface(x, z),              // 'road'|'footpath'|'plaza'|'grass'|'sand'|'rail'|'water'|'block'
                                //   ('block' = un-zoned land: building plots and their forecourts)
    bounds,                     // playable rectangle { minX, maxX, minZ, maxZ }
    landmark(id),               // → landmark record from mapdata
  },

  mission: { id, stage, objective, timer, state },   // PLAY
  stats: {},                    // PLAY — saved counters
  systems: {},                  // core — by name: { ok, stub, error, instance }
  errors: [],                   // core — everything that went wrong, surfaced in telemetry
  debugCam,                     // core — seeded free camera { x, y, z, yaw, pitch, fov } | null
}
```

### 4.1 Road network — `G.world.roadnet` (core)

Derived once from `mapdata.js`; the single source of truth for where roads, lanes and
junctions are. WORLD builds road meshes from it, LIFE drives traffic on it, PLAY draws the
minimap and GPS route from it. Nobody re-derives lane positions on their own.

```js
roadnet.nodes        // Map id → { id, x, z, kind, radius, name, links: [{ road, end }] }
roadnet.nodes        // Map id → { id, x, z, kind, radius, island, name, links: [{ road, end }], phases }
roadnet.roads        // [{ id, name, a, b, kind, lanes, speed (m/s), speedKmh, width, half, median,
                     //    footpath, footL, footR, arcade, seaSide, bridge,
                     //    pts: [{x,z,s,heading}], length, sA, sB }]
roadnet.road(id)                     // → road
roadnet.sample(road, s)              // → { x, z, heading } on the centreline (heading is A→B)
roadnet.lane(road, dir, lane, s)     // dir +1 (A→B) | −1 (B→A); lane 0 = kerbside. → { x, z, heading }
roadnet.laneOffset(road, dir, lane)  // signed lateral offset from the centreline (+ = right of A→B)
roadnet.offsetPoint(road, s, off)    // → { x, z, heading } at a lateral offset
roadnet.offsetLine(road, off, from = sA, to = sB, step = 6)  // polyline for kerbs, markings, lamp rows
roadnet.nearest(x, z, maxDist = 60)  // → { road, s, dist, side, x, z, heading } | null
roadnet.nodeAt(x, z, pad = 0)        // junction area containing the point, or null
roadnet.armHeading(node, link)       // heading pointing away from the node along a linked road
roadnet.exits(nodeId, fromRoad)      // → [{ road, dir, turn, angle }]; turn: 'left'|'straight'|'right'|'uturn'
roadnet.junctionPath(nodeId, fromRoad, fromDir, fromLane, toRoad, toDir, toLane)
                                     // → [{ x, z, heading, s }] through the junction; roundabouts go clockwise
roadnet.signal(nodeId, road, t)      // 'green' | 'amber' | 'red' for traffic arriving on `road` at sim time t.
                                     //   WORLD lights the signal heads from this, LIFE obeys it: one clock.
roadnet.route(x0, z0, x1, z1)        // → { roads: [{road, dir}], points: [{x,z}], length } shortest path
roadnet.surface(x, z)                // 'road' | 'footpath' | 'plaza' (roundabout island) | null
roadnet.randomLanePoint(rng, { x, z, min, max }?)  // → { road, dir, lane, s, x, z, heading } spawn helper
```

Lane width 3.3 m. Road half-width = lanes × 3.3 (+ 0.6 with a median). Footpaths sit
outside that, raised 0.15 m; `footL`/`footR` are their widths on the left and right of A→B
(the sea side of Marine Drive is a 9 m promenade). `sA`/`sB` are where the carriageway
meets the junction areas at its ends; between them the road is a clean ribbon, outside them
it is junction surface (a disc of `node.radius`; roundabouts have a central `island`).
The graph has 41 nodes, 61 road segments and 11.8 km of road; every node has at least two
links, so traffic never dead-ends.

### 4.2 Static collision — `G.world.colliders` (core)

2D shapes in the XZ plane with a vertical extent, in a 16 m spatial hash. WORLD adds every
building footprint, wall, tree trunk, lamp post and sea-wall segment. Everyone else queries.

```js
colliders.addBox(x, z, hx, hz, rot, { y0 = 0, y1 = 30, tag, low = false, breakable = false, ref }) → handle
                                             // rot is a heading; hx = half-width across it, hz = half-depth along it
colliders.addCircle(x, z, r, { ...same })                                                         → handle
colliders.remove(handle)
colliders.query(x, z, r, out = [])           // shapes overlapping a circle
colliders.resolveCircle(x, z, r, y = 0.5)    // → { x, z, hit, nx, nz, depth, shape } pushed out of statics
colliders.raycast(ox, oy, oz, dx, dy, dz, max, filter?) // → { dist, x, y, z, nx, nz, shape } | null
colliders.blocked(x, z, r)                   // boolean
```

`low: true` marks things a bullet passes over but a car hits and a person can take cover
behind (parapets, parked-car-height walls). `breakable` props (stalls, bins, signs) are
removed by DRIVE on impact via `ref.onBreak?.(vehicle)`.

Dynamic bodies are not in this structure: vehicle↔vehicle and vehicle↔ped contacts are
resolved by DRIVE from `G.vehicles` / `G.peds`.

### 4.3 Cross-area services

Builders code against these signatures even while the other side is still being written.

**DRIVE → everyone**

```js
G.vehicleSys.types                      // { auto, taxi, bus, scooter, bike, hatch, sedan, suv, sports, police, van }
                                        //   each: { id, name, length, width, height, mass, seats, topSpeed, wheels, twoWheeler }
G.vehicleSys.spawn(typeId, x, z, heading, { driver = null, color, parked = false, tags = [] }) → Vehicle
G.vehicleSys.despawn(vehicle)
G.vehicleSys.nearest(x, z, maxDist, filter?) → Vehicle | null

Vehicle = {
  id, type, spec, mesh,                 // mesh: Object3D already in G.scene
  pos: Vector3, heading, vel: Vector3,
  speed,                                // signed forward speed, m/s
  ctrl: { throttle, brake, steer, handbrake, horn, siren, lights },  // −1..1 / 0..1 / booleans — the DRIVER writes this
  driver,                               // null | 'player' | 'ai' | 'police'
  occupants,                            // number of people inside (for pull-out animation)
  health,                               // 1000 → 0. <350 smokes, <150 burns, 0 explodes
  destroyed, onFire, tipped,
  radius, hx, hz,                       // bounding circle and half-extents
  ai: {},                               // scratch space owned by LIFE
  tags: Set,                            // 'traffic' | 'parked' | 'police' | 'mission' | 'fare' ...
  damage(amount, { by, x, z, kind }),   // PLAY and LIFE call this
  seatWorld(i, out) → Vector3, doorWorld(i, out) → Vector3,
}

G.characters.create({ seed, role = 'civilian', build, palette }) → Character
Character = {
  root,                                 // Object3D (≤ 2 draw calls, shadow caster)
  play(name, { fade = 0.15, loop, speed }) , // 'idle','walk','run','sprint','jump','punch','hit','fall','dead',
                                        // 'aimPistol','aimLong','firePistol','fireLong','reload','cover','cower',
                                        // 'flee','handsUp','talk','sitCar','sitBike','sitBus','enterCar','exitCar',
                                        // 'pullOut','pulledOut','bail','bat','bowl','field','vend','phone'
  update(dt, speed),                    // advances the animation
  hand(side) → Object3D,                // attach point for weapons and props
  setPose(x, y, z, heading), dispose(),
}
G.playerSys.teleport(x, z, heading), .enterVehicle(v, instant = false), .exitVehicle(instant = false),
           .respawn(x, z, heading)
G.cameraSys.shake(amount), .setMode('chase'|'foot'|'aim'|'cinematic'|'free'), .aimRay(out) → { origin, dir }
```

**LIFE → everyone**

```js
G.pedSys.spawn(role, x, z, heading, opts) → Ped
Ped = { id, role, pos: Vector3, heading, vel, state, health, character, hostile, armed,
        damage(amount, { by, weapon, x, z, dirX, dirZ }), flee(fromX, fromZ), radius }
        // role: 'civilian'|'vendor'|'cricketer'|'cop'|'driver'|'thug'|'mission'
G.traffic.density, .setDensity(0..1), .clearAround(x, z, r)
G.wantedSys.add(heat, reason), .set(stars), .clear()      // also listens to 'crime' events
G.police.units                                            // live police vehicles and officers
```

**PLAY → everyone**

```js
G.combat.fire(shooter, weaponId, origin, dir) , .explode(x, y, z, radius, by) , .weapons,
        .damagePlayer(amount, { by, kind })
G.missions.start(id), .active, .list       // 'm1_delivery','m2_chase','m3_tail','m4_heist','m5_finale'
G.shops.list                               // [{ id, kind: 'arms'|'food'|'garage', x, z, name }]
G.save.save(), .load(), .reset()
G.audio.play(name, { x, z, gain, pitch }), .radio.next(), .radio.off()
G.ui.toast(text, kind), .objective(text), .subtitle(speaker, text), .setHudVisible(bool)
```

**WORLD → everyone**

```js
G.render.renderer, .quality ('low'|'med'|'high'), .envMap, .info() → { calls, triangles, ... }
G.render.addGlow(x, y, z, color, size) → handle   // pooled additive sprites: lamps, headlight pools, muzzle flash
G.render.particles.emit(kind, x, y, z, opts)      // 'smoke','fire','sparks','dust','spray','debris','blood','rain-splash'
G.render.decal(kind, x, z, rot, size)             // skid marks, scorch, bullet holes (pooled, capped)
G.world.landmarks                                 // built landmark records with world-space anchors
G.world.spawnPoints                               // { hospitals: [], policeStations: [], shops: [], parking: [], vendors: [], cricket: [], boats: [], rail: [] }
```

### 4.4 Seams — who does what where two areas meet

Every cross-area call is written defensively (`G.pedSys?.spawn?.(...)`) and has a fallback,
because areas are built in parallel and any one of them may be a stub or disabled.

| Seam | Rule |
|---|---|
| Player damage | Everyone calls `G.combat.damagePlayer(amount, { by, kind })` (PLAY). Fallback if absent: subtract from `G.player.health`. PLAY ignores it when `G.player.god`. `kind`: `bullet, melee, crash, runover, fire, explosion, fall`. |
| Wasted | PLAY emits `player:wasted` at health ≤ 0. DRIVE listens: ejects the player, sets `mode = 'dead'`, plays `dead`. After its fade PLAY calls `G.playerSys.respawn(x, z, heading)` (DRIVE: back to `mode = 'foot'`, standing) at the nearest hospital and restores health. |
| Busted | LIFE decides and emits `player:busted`. DRIVE sets `mode = 'busted'` and plays `handsUp`. PLAY fades, takes weapons and a fine, and calls `G.playerSys.respawn` at the nearest police station. LIFE clears the wanted level on `player:respawn`. |
| Aim, fire, punch | DRIVE owns the pose: it sets `G.player.aiming` (aim held, a gun selected, on foot), `G.player.inCover` (cover key beside a `low` collider) and plays the aim / fire / punch / reload animations. PLAY owns the effect: weapon selection, ammo, the shot itself via `G.cameraSys.aimRay()`, melee hits, damage. PLAY builds the weapon meshes and parents the current one to `G.player.character.hand('right')`. |
| Hit detection | PLAY resolves shots against `G.peds` (upright capsule, `ped.radius` × 1.8 m), `G.vehicles` (box `hx × hz × spec.height` at `heading`), the player, and `G.world.colliders.raycast`. It then calls `ped.damage`, `vehicle.damage` or `damagePlayer`. Armed peds and police shoot by calling `G.combat.fire(ped, weaponId, origin, dir)`. |
| AI driving | LIFE writes `vehicle.ctrl` each step for vehicles whose `driver` is `'ai'` or `'police'`; DRIVE integrates every vehicle. When the player takes a vehicle DRIVE sets `driver = 'player'` and LIFE must let go. LIFE honks by setting `ctrl.horn` and emitting `vehicle:horn`. |
| Pulling a driver out | DRIVE plays `pullOut` on the player, then calls `G.pedSys.spawn('driver', x, z, heading, { state: 'pulledOut' })` beside the door and emits `vehicle:stolen` and `crime { type: 'carjack' }`. LIFE owns that ped from then on (flee or fight back). Drivers seen through the glass are part of the vehicle's own mesh. |
| Running people over | DRIVE detects vehicle↔ped contact, calls `ped.damage(amount, { by, weapon: 'vehicle', ... })` and emits `ped:runover`. LIFE reacts (fall, die, crowd flees, crime). |
| Exploding vehicles | DRIVE sets `destroyed`, swaps to the wreck look and calls `G.combat.explode(x, y, z, radius, by)`; PLAY applies blast damage and asks WORLD for fire, smoke and a scorch decal. Fallback: DRIVE emits `explosion` itself. |
| Characters | DRIVE's `G.characters.create()` builds every person: the player, pedestrians, police, drivers. LIFE falls back to a simple capsule figure if it is absent. Beyond 40 m LIFE draws pedestrians as one `InstancedMesh` crowd. |
| Parked cars, vendors, cricket, boats, trains | WORLD publishes positions in `G.world.spawnPoints` (`parking`, `vendors`, `cricket`, `boats`, `rail`: each `{ x, z, heading, ... }`) and builds the static parts (bays, stalls, pitches, jetties, track, platforms). LIFE populates them: parked vehicles (tag `parked`), vendor and cricketer peds, moving boats, trains. LIFE derives its own points from `mapdata` if a list is empty. |
| Markers and shops | PLAY writes `G.markers` and draws them in the world and on the minimap. PLAY places shops on footpaths with `roadnet` and builds their signs. |
| Effects | Anyone may call `G.render.particles.emit`, `G.render.addGlow`, `G.render.decal` (WORLD). All are no-ops in the stub. |
| Engine audio | DRIVE exposes `vehicle.rpm` (0..1), `vehicle.gear`, `vehicle.slip` (0..1 tyre slip) and `vehicle.roll` (radians); PLAY's audio reads them. |
| Pause | PLAY toggles `G.time.paused` on the `pause` action and owns the menu. |
| Pointer lock | DRIVE's camera requests it on canvas click while unpaused; PLAY releases it when a menu opens. Cameras must also work unlocked (auto-follow) — the harness has no pointer lock. |

## 5. Events

`G.events.emit(type, payload)`; listeners are synchronous. Listed with their emitter.

| Event | Payload | Emitter |
|---|---|---|
| `player:enterVehicle`, `player:exitVehicle` | `{ vehicle, bailed }` | DRIVE |
| `player:damaged` / `player:wasted` / `player:busted` / `player:respawn` | `{ amount, by }` / `{}` / `{}` / `{ x, z, kind }` | PLAY (health), LIFE (busted) |
| `vehicle:spawn` / `vehicle:despawn` | `{ vehicle }` | DRIVE |
| `vehicle:collision` | `{ a, b, impulse, x, z }` (`b` null for statics) | DRIVE |
| `vehicle:destroyed` | `{ vehicle, by }` | DRIVE |
| `vehicle:stolen` | `{ vehicle, victim }` | DRIVE |
| `vehicle:horn` | `{ vehicle }` | LIFE (AI), DRIVE (player) |
| `ped:hit` / `ped:killed` / `ped:runover` | `{ ped, by, weapon, amount }` | LIFE, DRIVE (runover) |
| `weapon:fired` / `weapon:impact` | `{ by, weapon, x, y, z, dir }` / `{ x, y, z, surface }` | PLAY |
| `explosion` | `{ x, y, z, radius, by }` | PLAY |
| `crime` | `{ type, severity, x, z, by }` — `hitPed, killPed, carjack, gunfire, hitCop, killCop, ramCop, explosion, theft` | whoever detects it |
| `wanted:changed` | `{ stars, prev }` | LIFE |
| `cash:changed` | `{ cash, delta, reason }` | PLAY |
| `mission:started` / `mission:stage` / `mission:passed` / `mission:failed` | `{ id, stage, reward, reason }` | PLAY |
| `time:phase` | `{ phase }` — `dusk, blue, night, late` | core |
| `weather:changed` | `{ kind }` | core |
| `game:paused` / `game:resumed` / `game:saved` / `game:loaded` | `{}` | core, PLAY |

## 6. Input (core, `src/core/input.js`)

Keyboard + mouse with pointer lock, sampled once per simulation step so every system sees
the same edges. The harness injects through the same path.

```js
G.input.down(action)      // held
G.input.pressed(action)   // went down this step
G.input.released(action)
G.input.axis('moveX'|'moveY'|'steer'|'throttle')   // −1..1
G.input.look              // { dx, dy } mouse delta this step (pointer-locked)
G.input.inject(action, isDown)                     // harness / touch / tests
```

| Action | Keys | Action | Keys |
|---|---|---|---|
| forward / back | W / S, ↑ / ↓ | fire / punch | left mouse, Ctrl |
| left / right | A / D, ← / → | aim | right mouse |
| sprint | Shift | reload / radio | R |
| jump / handbrake | Space | weapon 1–4 | 1 2 3 4, wheel |
| enterExit | F | cover | Q |
| interact | E | horn | H |
| sideJob | T | camera | C |
| lookBack | B | map | M |
| pause | Esc, P | headlights | L |

## 7. Seeded URL scheme

Any scene can be reproduced from its URL. `G.params` holds the parsed result.

```
/?seed=1947&pos=gateway&time=19.5&weather=rain
```

| Param | Values | Default | Meaning |
|---|---|---|---|
| `seed` | integer | `1947` | Seeds every RNG stream: city dressing, traffic, pedestrians, weather drift. |
| `pos` | `x,z` or `x,z,headingDeg` or a place id from `mapdata.PLACES` (`gateway`, `marine-drive`, `cst`, `flora`, `churchgate`, …) | `marine-drive` | Player start. |
| `time` | hours `17`–`29` (29 = 05:00), or `HH:MM` | `18.25` | Game clock at start. The cycle runs 17:00 → 05:00 and wraps. |
| `weather` | `clear` `haze` `rain` `storm` | `haze` | Starting weather; pinned unless `drift=1`. `storm` is the severe one: `G.weather.severe` (0..1) is how far past ordinary rain it is. |
| `flood` | `0`–`1` | `0` | How full the low-lying spots are at the start (`G.weather.flood`). They fill in 80 s of severe storm and drain in 240 s. `G.world.floodDepth(x, z)` = metres of water over the ground, `vehicle.flood` the same at a vehicle, `G.world.floodSpots` the places; `G.world.potholes.at(x, z)` = depth of a pothole. Events: `vehicle:pothole` `{v, hard, x, z}`, `vehicle:stall` `{v}`. |
| `veh` | a vehicle type id | — | Start seated in this vehicle. |
| `cam` | `x,y,z,yawDeg,pitchDeg[,fov]` | — | Free camera for landmark and beauty shots; the player is still simulated. |
| `cam` | `fp` `far` `close` | — | The player's view to start in (`fp` = first person; `C` changes it, the save keeps it). |
| `freeze` | `1` | `0` | Clock and weather do not advance (`time.scale = 0`). |
| `traffic`, `peds` | `0`–`1` | `1` | Density multipliers. |
| `wanted` | `0`–`5` | `0` | Starting wanted level. |
| `mission` | mission id | — | Start this mission immediately. |
| `hud` | `0`/`1` | `1` | Hide the HUD for beauty shots. |
| `q` | `low` `med` `high` | `high` | Render quality preset. |
| `manual` | `1` | `0` | No rAF loop: the harness advances time with `__game.step(n)`. Fully deterministic. |
| `mute` | `1` | `0` | No audio context (the harness always sets it). |
| `nosave` | `1` | `0` | Ignore and do not write localStorage (the harness always sets it). |
| `debug` | `1` | `0` | On-screen stats and collider/lane overlays. |

Determinism: with the same URL and `manual=1`, the same sequence of `step`/input calls
produces the same world state. Without `manual`, the scene is the same but timing follows
the display.

## 8. Performance budget

Target: 60 fps at 1280×720 (device pixel ratio capped at 1.5) on a mid-range laptop with an
integrated GPU. Measured by the harness at every seeded viewpoint, in every round.

| Metric | Budget | Notes |
|---|---|---|
| Draw calls per frame, **total** | **≤ 600** | `renderer.info.render.calls` summed over the whole frame: main pass + all shadow cascades + post. |
| — static city, main pass | ≤ 150 | Buildings merged per 128 m chunk per material; one shared facade atlas; distant chunks swap to a single low-LOD mesh. |
| — landmarks | ≤ 40 | Each landmark ≤ 4 materials; far LOD ≤ 1. |
| — props (lamps, trees, stalls, tetrapods, signs) | ≤ 40 | `InstancedMesh` only, one per prop kind. |
| — vehicles | ≤ 90 | ≤ 3 calls per vehicle (body, glass, lights); all wheels in one `InstancedMesh`; ≤ 28 live vehicles. |
| — characters | ≤ 60 | ≤ 2 calls per near character; beyond 40 m an instanced impostor crowd. |
| — sea, sky, rain, particles, glows, decals | ≤ 25 | Pooled and instanced; one call per effect kind. |
| — shadow passes | ≤ 150 | 3 cascades; only cascade 0 renders characters and props; far cascade is static city only. |
| — post-processing | ≤ 25 | Bloom mip chain + composite + tone map/output. |
| — headroom | 20 | |
| Triangles per frame | ≤ 1.5 M | Including shadow passes. |
| Real lights | ≤ 6, constant count | 1 sun/moon (shadowed) + hemisphere + ≤ 4 pooled spot/point lights. Street lamps and other headlights are emissive + additive glow sprites. Light count never changes at runtime (no shader recompiles). |
| Shader programs | ≤ 40 | Share materials; no per-object material clones. |
| Textures | ≤ 96 MB GPU | Canvas atlases ≤ 2048². |
| Simulation step (CPU) | ≤ 4 ms | All systems, 28 vehicles + 60 pedestrians. |
| Frame time | p50 ≤ 12 ms, p95 ≤ 16.6 ms | On a real GPU. The harness reports the GL renderer string so software rendering is never mistaken for the target. |
| JS heap | ≤ 400 MB | No per-frame allocations in hot loops; pool vectors. |
| Load to first playable frame | ≤ 8 s | City generation is chunked across frames with a loading bar. |

Rules that make the budget hold: no per-object materials, no real light per street lamp, no
`Reflector`/planar reflection pass (wet roads use the environment map, roughness and a
streak term in the road shader), nothing transparent that needs sorting except glass,
particles and rain, and every repeated object goes through `InstancedMesh` or a merged
chunk.

A round fails its gate if any seeded viewpoint exceeds 600 draw calls or any scenario logs a
console error.

## 9. The map

`src/world/mapdata.js` is a compressed (about 0.5×) but topologically faithful South Bombay,
roughly 1.3 km east–west by 1.9 km north–south, origin at Flora Fountain. Roads keep their
real names and real connections; block depths are shortened, road widths are not.

- **West — Back Bay**: Marine Drive (Netaji Subhash Chandra Bose Road) from NCPA at Nariman
  Point, north past the Veer Nariman Road and Princess Street junctions, curving north-west
  to Girgaon Chowpatty. Sea wall with tetrapods, promenade, Queen's Necklace lamps, Art Deco
  frontage. Malabar Hill is a lit, unreachable backdrop across the bay.
- **Churchgate**: Churchgate station (Western line terminus, trains run north beside
  Maharshi Karve Road), Eros corner, Oval Maidan with the High Court, University and Rajabai
  Tower along its east side, Cross Maidan and Azad Maidan to the north.
- **Fort**: Flora Fountain (Hutatma Chowk) as the hub — Veer Nariman Road west and east,
  Mahatma Gandhi Road north and south, Dadabhai Naoroji Road with its arcades north-east to
  CST; Horniman Circle and the Town Hall; Kala Ghoda; Ballard Estate's grid by the docks.
- **North edge**: Chhatrapati Shivaji Terminus, the BMC building opposite, Mahapalika Marg to
  Metro junction, Crawford Market and the Police Headquarters. Nothing beyond.
- **South**: Regal Circle, Colaba Causeway, the Gateway of India and the Taj seafront along
  P. J. Ramchandani Marg, ending at Arthur Bunder Road.
- **East**: the harbour — naval dockyard wall, Ballard Pier, boats off Apollo Bunder.

Edges of the world are closed by things that are really there: the sea, the dockyard wall,
rail yards, and dense city blocks with barricaded lanes at the north edge.

## 10. Harness

`harness/run.mjs` starts the static server, launches the installed Chrome/Edge headless with
the GPU enabled, and plays scenario files from `harness/scenarios/*.json`.

```
npm run harness                       # all scenarios → captures/latest/
npm run harness -- --suite smoke      # one suite
npm run harness -- --only gateway-dusk --out captures/round-1
npm run check                         # map-data sanity checks (Node only, no browser)
```

A scenario is a seeded URL plus steps: `wait`, `step` (manual frames), `key`/`down`/`up`/`hold`
(real keyboard events), `mouse`, `eval` (calls into `window.__game.debug`), `shot`,
`telemetry`, `perf` (a clean timing window), `trace` (sample telemetry at a fixed rate while
keys are held, then `analyze` it as `accel`, `brake`, `turn`, `slalom` or `walk`), `assert`.
A `look` block (landmark, bearing, distance, height) is expanded into an explicit `cam=`.

Suites: `smoke` (must pass before every commit), `views` (18 fixed seeded viewpoints, the
same in every round), and from round 1 `play` (driving, on-foot, combat, wanted and mission
traces).

Outputs per scenario: `*.png` at 960×540, `telemetry.json`, `trace.json`, `console.json`
(errors, warnings, failed requests, page crashes); per run: `summary.json` and `INDEX.md`
(the packet handed to the critic: every shot with its URL, a telemetry table, budget
pass/fail, and the handling numbers).

`window.__game` (core, `src/core/telemetry.js`):

```js
__game.ready                  // true after every system's init has finished
__game.telemetry()            // { fps, frameMs:{p50,p95,max}, stepMs, draw:{calls,triangles,geometries,textures,programs},
                              //   gl:{renderer,vendor}, player:{mode,x,z,heading,speed,health,cash,wanted,vehicle,weapon},
                              //   counts:{vehicles,peds,police,pickups}, time:{clock,night}, weather, mission,
                              //   systems:{name:{ok,error,ms,...}}, errors:[] }
__game.step(n = 1)            // manual mode: run n fixed steps and render one frame
__game.debug.teleport(x, z, headingDeg), .place(id), .spawnVehicle(type, enter), .setTime(h),
             .setWeather(kind), .setWanted(n), .giveAll(), .god(bool), .startMission(id),
             .cam(x,y,z,yawDeg,pitchDeg,fov), .lookAt(landmarkId, bearingDeg, dist, height, fov),
             .input(action, down), .pause(bool)
```

Standard handling test (run per vehicle type, reported as numbers, not screenshots):
0→60 km/h time, top speed, 60→0 braking distance, steady-state turning radius at 40 km/h,
handbrake-turn yaw rate, and roll angle in a slalom (autos must tip, buses must wallow).

## 11. Gauntlet loop

1. **Round 0** — this document, the core contracts, the harness. No game code.
2. **Build** — the orchestrator splits the round's work across at most four builder
   subagents (Opus 5.6), one per area, each given this document, its area's directories and
   its task list. Builders do not grade their own work.
3. **Integrate** — the orchestrator merges, runs `npm run check` and the harness, and fixes
   integration breaks only.
4. **Capture** — seeded screenshots and play traces into `captures/round-N/`.
5. **Critique** — one fresh critic subagent (Fable 5.2) receives only `captures/round-N/`
   and the quality bar. It scores graphics, driving feel, on-foot feel, city life,
   authenticity of South Bombay, performance and bugs out of 10, and lists the top 10
   concrete defects. It never sees the source or the builders' reports.
6. **Plan** — the next round is the critic's list, worst first, and nothing else.
7. **Commit** — `round N: …`, tagged `round-N`, pushed. A working build at every commit:
   the smoke suite must pass (no console errors, budget met) before committing.
8. **Stop and report** — scores next to last round's, usage per subagent, top 3 for next
   round. Wait for "next round".

A feature counts as done only when the harness has seen it working in the browser. A
screenshot that looks wrong is re-captured with `manual=1` before it is called a defect.

---

## 12. Round 2 addendum (supersedes earlier sections where they differ)

### 12.1 Ownership in round 2 (seven builders; nobody edits another builder's files)

| Builder | Owns | Scenario file |
|---|---|---|
| RENDER | `src/render/*`, `src/combat/fx.js` | `harness/scenarios/render.json` |
| CITY | `src/world/*` except `landmarks*.js`, `mapdata.js`, `roadnet.js` | `harness/scenarios/world.json` |
| LANDMARKS | `src/world/landmarks*.js` (may add `src/world/lm-*.js`) | `harness/scenarios/landmarks.json` |
| PEOPLE | `src/player/*`, `src/camera/*`, `src/ai/crowd.js` | `harness/scenarios/people.json` |
| VEHICLES | `src/vehicles/*` | `harness/scenarios/drive.json` |
| LIFE | `src/ai/*` except `crowd.js` | `harness/scenarios/life.json` |
| PLAY | `src/combat/*` except `fx.js`, `src/missions/*`, `src/ui/*`, `src/audio/*` | `harness/scenarios/play.json` |

Core (orchestrator) still owns `src/main.js`, `src/core/*`, `mapdata.js`, `roadnet.js`,
`harness/*` except the scenario files above, `views.json`, `integ.json`, `smoke.json`, docs.
A file's exported API may not change shape without the other side being told in your report.

### 12.2 The clock is now a full day

- `G.time.hours` runs **5 → 29** (05:00 to 05:00; 24–29 are 00:00–05:00) and wraps 29 → 5.
  `G.time.clock = hours % 24`. `?time=` accepts 0–24 or `HH:MM`.
- `G.time.night`: 1 at night, 0 by day; falls 05:15–06:45 (sunrise ≈ 06:15), rises
  17:30–20:00 (sunset ≈ 18:45). Use it for lamps, window lights and headlights.
- `G.time.phase`: `dawn` (< 06:45), `day` (< 16:45), `dusk`, `blue`, `night`, `late`.
- Nothing may assume `hours >= 17`. Day must look as finished as night: sun arc east
  (harbour side, +X) to west (Marine Drive sea, −X), crisp shadows that shorten at noon.
- Weather (`clear|haze|rain|storm`) applies at any hour.

### 12.3 New content and its seams

- **Boats** (VEHICLES): new types `boat` (small motor launch) and `yacht`, `spec.water = true`.
  They move only where `G.world.surface(x, z) === 'water'`; land and jetties stop them.
  VEHICLES spawns one at each `G.world.spawnPoints.moorings[i]` (`{x, z, heading, shoreX,
  shoreZ}`, provided by CITY: at least 4 by the Gateway / Apollo Bunder steps and 2 at
  Chowpatty, each with a walkable jetty or steps reaching within 3 m of the boat).
  Entering works like any vehicle (walk up, `F`); PEOPLE allows a 5 m reach for
  `spec.water` and skips the door animation. Exiting a boat puts the player on the nearest
  walkable point within 8 m (`shoreX/shoreZ` when moored), otherwise it is refused with
  `G.ui.toast('Too far from shore')`. LIFE keeps ambient boats clear of moorings.
  PLAY adds a yacht-theft job (`s_yacht`) that uses them and police response on water is
  simply the wanted level (no police boats this round).
- **Vada pav** (CITY draws, PLAY sells): CITY builds a recognisable vada pav stall prop with
  a readable sign and lists every stall in `G.world.spawnPoints.stalls` (`{x, z, heading,
  kind: 'vadapav' | 'chai' | 'bhel' | ...}`, at least 8 `vadapav`: promenade, Chowpatty,
  Churchgate, CST, Flora, Causeway, Gateway, Crawford). PLAY turns each into a shop
  (`E`: vada pav ₹20, +25 health; plays the `eat` clip if PEOPLE provides one).
- **More cars** (VEHICLES): at least two more sedan and two more sports-car body styles with
  their own silhouettes and specs (new type ids, e.g. `sedan2`, `sports2`). Every type gets
  `spec.traffic` (relative weight in ambient traffic, 0 = never). LIFE reads
  `G.vehicleSys.types[id].traffic` for its mix; autorickshaws and taxis dominate.
- **Rideable trains** are planned for round 3, after CITY builds platforms and stations.
- `v.repair()` and `v.respray(color)` (VEHICLES) replace PLAY poking damage fields.
- Respawns (PLAY): the player must land on a footpath (`G.world.surface === 'footpath'`)
  facing the street, never inside a block.

### 12.4 Working rules this round

- Read `captures/round-1/CRITIC.md` first. Your task list names the items that are yours.
- Keep every exported API that other areas call. Guard every cross-area call
  (`G.x?.y?.()`): the other side may not have landed its half yet.
- Seven builders share one integrated GPU. Run only your own scenarios, with `--only` where
  you can, and never trust frame-rate numbers from your runs; the orchestrator measures
  performance on an idle machine afterwards. Draw-call, triangle and program counts are
  trustworthy at any time.
- Budgets still hold: ≤ 600 draw calls a frame, ≤ 40 shader programs, ≤ 1.5 M triangles,
  load ≤ 8 s. Do not add a shader program without removing one.

### 12.5 Added after the user's road and sitting requests (same day)

- **Roads are wider.** Marine Drive is four lanes each way (`lanes: 4`, half-width 13.8 m);
  Ballard Estate's Walchand Hirachand Marg, Shoorji Vallabhdas Marg and Ballard Pier Road are
  two each way. The west coast moved 3.4 m seaward to keep the promenade. Everything derived
  from `roadnet` follows automatically; anything that hard-coded the old widths must not.
- **Sitting** (CITY tags, PEOPLE acts): CITY tags the Marine Drive and Apollo Bunder sea-wall
  colliders `tag: 'parapet'` and bench colliders `tag: 'bench'` (each with `y1` = seat
  height). On foot within 1.3 m of one, PEOPLE shows `E  Sit`; sitting faces the sea (or
  away from the bench back), sets `G.player.sitting = true`, uses a relaxed sit clip and a
  wider, lower camera; any movement key stands the player up. Health regenerates slowly
  while seated.

---

## 13. Round 3 brief (ownership as in 12.1; every builder reads this and `captures/round-2/CRITIC.md`)

Round 2's critic scored the game 3.9/10 (graphics 3, driving 4, on-foot 3, city life 3,
authenticity 5, performance 5, bugs 4). The numbered items below are that critic's defects.
Work your list top to bottom. Look at the screenshots the critic cites under
`captures/round-2/` before you start (PNGs of the `drive`, `life`, `play`, `world` and
`people` suites exist on disk even though git ignores them).

### 13.1 Tasks by builder

**LIFE** (`src/ai/*` except `crowd.js`; `life.json`)
1. Critic #1, empty city. Populate from the first frame: prewarm traffic and pedestrians
   during `init()` and after any teleport, and centre the population on the *viewer* (the
   active camera, including `G.debugCam` when set), not only the player. Any daytime frame at
   a landmark must hold at least 12 moving vehicles and 30 pedestrians; Chowpatty beach and
   the maidans need people by day. Marine Drive's eight lanes must look busy. Use instanced
   far traffic beyond the 28 live vehicles.
2. Critic #5: zero pedestrians run over by traffic in every soak (11 at CST), nothing stuck
   beyond 8 s, over 80% moving. All four soaks must pass their asserts as written.
3. Critic #8: no pedestrian within 1.5 m of the player at spawn, respawn or teleport.
4. Rideable local trains (user request). Trains run Churchgate ↔ the north edge and CST ↔ the
   north edge on `G.world.spawnPoints.rail`, stop at the platforms for 20 s with doors open.
   Expose `G.trains = { list, nearestBoardable(x, z), board(train), alight() }`; while aboard
   the player rides inside (`G.player.mode = 'train'`, position follows the coach). If the
   train model is drawn in your files, make it a proper Mumbai local (cream and maroon or
   white and purple livery, doors, window bands, pantographs), not a flat box (critic #9).

**CITY** (`src/world/*` except landmarks, `lm-*`, mapdata, roadnet; `world.json`)
1. Critic #3: giant polygonal asphalt cracks with lane-width cells at every junction. Replace
   with fine wear (centimetre cracks, patches, oil, tyre polish) unreadable beyond 10 m.
2. Critic #2: bare slabs. No un-propped paving wider than about 15 m anywhere: dress every
   plaza, forecourt, platform and dock apron (bollards, railings, trees, planters, kiosks,
   hoardings, parked two-wheelers, bus stops, signal boxes, handcarts), including the ground
   around BMC, Churchgate, Ballard Estate and the landmarks' forecourts.
3. Markings and widths: Indian road markings (white broken lane lines, no US double yellow,
   zebra crossings, stop lines, black-and-yellow kerbs); Marine Drive must visibly read as
   four lanes each side; Colaba Causeway must feel narrow and crowded with stalls.
4. Critic #10 (yours): the sea and the maidan grass tile visibly from above; fix both.
5. Docks (not recognisable): varied sheds, real gantry cranes, ships at berth.
6. Budgets: 11 scenarios exceed 1.5 M triangles (max 1.96 M in `view-map-overview`); add LOD
   or culling. Frame spikes of 72–82 ms at `lm-flora-day` and `lm-university-day`.
7. Small: lighting seam across the CST plaza; a palm grows through the Regal fountain; a
   lamp pole stands in front of the Kala Ghoda statue; vehicles park on the Eros plaza.
   Train model if it is drawn in your files (see LIFE 4).

**LANDMARKS** (`src/world/landmarks*.js`, `lm-*.js`; `landmarks.json`)
1. Gateway of India is recognisable only with its label: wings too wide, dome too big. Fix
   the proportions (central arch about 26 m high, four turrets, small central dome, side
   halls).
2. Wellington Fountain is a generic domed pavilion; Flora Fountain, Regal, Churchgate, Kala
   Ghoda (unlit and invisible at night), Ballard Estate and Nariman Point are label-only.
   Make each recognisable from silhouette.
3. Fountain jets are solid white bars (critic #10): use `G.render.particles.emit` water
   kinds or thin translucent arcs.
4. Every scenario in `landmarks.json` must wait before its shot so the city is populated
   (add `{ "wait": 1500 }` first; the harness will also wait for frozen scenarios).

**PEOPLE** (`src/player/*`, `src/camera/*`, `src/ai/crowd.js`; `people.json`)
1. Critic #4: painted faces, mitten hands, pixelated hair, a jacket that reads as bare skin.
   An over-the-shoulder close-up must show separate fingers, a hairline, and cloth clearly
   distinct from skin; poses must not be stiff.
2. Critic #7: the camera loses the player (inside a car roof, behind NPCs) at mission ends,
   busts and respawns. The player must be unobstructed in every such frame: collide against
   vehicles and characters too, fade anything between camera and player.
3. Trains: `E  Board` when `G.trains?.nearestBoardable` returns one within 3 m at a platform,
   a seated or standing ride pose, an interior or over-the-coach camera, `E  Get off` at a
   stop (see LIFE 4).
4. Leftovers: sari drape clipping, bench sitting and seated healing, the "too far from
   shore" refusal.

**VEHICLES** (`src/vehicles/*`; `drive.json`)
1. Critic #9: under-modelled vehicles. The police jeep is a white box; paint is noisy; seams
   are painted. Every type needs modelled doors, windows, lamps, wheel arches, mirrors and
   bumpers that hold up from the chase camera.
2. The autorickshaw still reaches 81° of roll (`handling-auto`): cap it so it leans and
   lifts a wheel but only goes over when provoked hard, and can be righted. The bus cannot
   reach 60 km/h: give it a 70 km/h top speed.
3. The player's headlights white out their own cabin; a taxi straddles the median after a
   lane change (`play-drive-taxi-night`); a floating yellow bar appears in `pull-out`.
4. Boat wake reads as popcorn: a trailing V-wake and soft spray.

**RENDER** (`src/render/*`, `src/combat/fx.js`; `render.json`)
1. Critic #10: tracers are screen-wide glowing bars (thin, short, fast); the explosion is
   blown out to white (keep detail in the fireball); lightning renders as flat daylight
   (a brief directional flash with shadows).
2. Shader programs are 46 against a budget of 40: find them all and merge.
3. Rain drops the frame rate to about 63 fps (p95 23 ms): make the wet-road path cheaper.
4. Characters and cars read as last-generation: improve material response (skin, cloth,
   car paint clear-coat, glass) and ambient occlusion where it is cheap.

**PLAY** (`src/combat/*` except `fx.js`, `src/missions/*`, `src/ui/*`, `src/audio/*`; `play.json`)
1. Critic #6: story missions fail when actually driven (`driven-m1` rear-ends a taxi and is
   failed; `driven-m3` runs someone over and is busted). Make the missions fair for a human
   (tolerances, timers, routes, fail states) and the scripted driver competent; add driven
   versions of m2, m4 and m5; all five must pass three runs in a row.
2. Trains: fare, prompt text, map icons for stations, a toast on arrival (see LIFE 4).
3. Show `G.playerSys.prompt` in the HUD. Thunder positioned by the `lightning` event.
4. Anything else in the critic's "smaller real bugs" list that is yours.

### 13.2 Rules this round

- Scratch files: use your own folder `<scratchpad>/<BUILDER>/`; two files were overwritten
  between builders last round.
- Token budget about 250k each. Report in at most 300 words: fixed and seen working, not
  done, API changes, requests.
- Everything in 12.4 still holds.

## 14. Round 4 brief (every builder reads this and `captures/round-3/CRITIC.md`)

Round 3 scored 4 / 5 / 4 / 6 / 6 / 6 / 5 (mean 5.1). Round 4 is driven only by that critic's
list, worst first. Six builders. Ownership is 12.1 with one change: **LOOK** owns what RENDER
and LANDMARKS owned (`src/render/*`, `src/combat/fx.js`, `src/world/landmarks*.js`,
`src/world/lm-*.js`, `render.json`, `landmarks.json`).

### 14.1 Tasks by builder (numbers are the critic's defect numbers)

**PLAY** (`src/combat/*` except fx.js, `src/missions/*`, `src/ui/*`, `src/audio/*`, `play.json`)
1. (1) Mission 1 can never soft-lock: the mission taxi always exists and is reachable, traffic
   and parked cars are kept out of the pickup ring (call `G.traffic?.keepClear?.(id, x, z, r)`
   and `G.traffic?.release?.(id)`; LIFE builds them this round; also do your own check and
   respawn the taxi if it is missing or blocked). Apply the same guard to every mission vehicle.
2. (2) No arrest at a stand-still while a mission firefight is on or the car is pinned by
   traffic; the finale passes on every seed. Use `G.wanted` hooks; ask LIFE through a guarded
   call `G.police?.setArrestRule?.({ pinnedGraceS, missionCombat })` if you need one.
3. All fifteen `driven-*` runs pass on seeds 1, 7 and 2026, three runs in a row. `F` prefers
   the mission vehicle when one is within reach.
4. HUD: "Nabbed" must not overprint the district label; at most one banner at the top-left
   while driving; full map gets district and landmark labels that icons do not cover; the
   "Out cold" screen is not white after an explosion.
5. Shops: stock that reads as goods, not grey cubes (`wasted/hospital.png`, shop shots).
6. Capture faults: `wanted-5` shot must show five stars; add `combat-cover` and `combat-punch`
   scenarios that show cover and a punch landing (ask PEOPLE for poses through guarded calls).
7. A helmet on mission riders if it is yours to give (else request PEOPLE).

**PEOPLE** (`src/player/*`, `src/camera/*`, `src/ai/crowd.js`, `people.json`)
1. (3) Characters at 1 m: modelled nose, brow, lips and ears rather than painted features; clean
   hair and beard edges; no moiré or dotted banding on skin or cloth; arms bent in a real
   two-handed or one-handed hold; fingers wrap the grip. The guns themselves need recognisable
   pistol, shotgun and rifle silhouettes (if the gun mesh lives in `src/combat`, build the mesh
   in your files and hand PLAY a guarded hook; say so in your report).
2. (8) Aim camera: over-the-shoulder, player takes no more than a sixth of the frame, never an
   unlit black figure (ask LOOK only if it is a lighting fault; try a rim/fill term in your
   material first). Chase camera never buries itself in the bonnet at a roadblock or wall.
3. (7) Train ride camera: inside the coach looking out of the open doorway or window with the
   city passing; seated and hanging poses; never a view of the trench wall.
4. Bust camera shows the arresting constable. Helmets for scooter and motorbike riders.
5. Scenario framing: `people-lineup` without stray gun props on the pavement.

**VEHICLES** (`src/vehicles/*`, `drive.json`)
1. (4) Bodies close up: smooth shading with crisp crease lines (no flat-faceted panels),
   modelled head and tail lamps, grille, bumpers, door seams, mirrors, round tyres with
   rims and tread, a dashboard, steering wheel and seats visible through the glass. Taxi,
   hatchback, sedan, sports car, scooter and autorickshaw first. Keep the LOD scheme: the near
   model may cost more only within about 25 m.
2. (6) Raise the live-vehicle hard cap from 28 to 64 and export it (`G.vehicleCap`), with a
   cheap far LOD so 60 vehicles cost no more triangles than 27 do now. LIFE fills it.
   Moored boats must not use live-vehicle slots.
3. (9) Boat wake: a fading foam V, not three straight stripes.
4. Handbrake: a sedan must not pivot inside a 3.4 m radius; handbrake turns slide wide.
5. Taxi roof sign no longer glares white. Train coach has a roof seen from inside if the
   coach mesh is yours (else say so; LIFE owns `src/ai/trains.js`).

**CITY** (`src/world/*` except landmarks/lm-*/mapdata/roadnet, `world.json`)
1. (5) Filler blocks: buildings aligned to their street frontage, with lanes, courtyards and
   compound walls between them; no carpet of identical boxes at random angles. Vary height,
   footprint and roof (water tanks, tiled, terraces). Must read as a city from
   `c3-oval-top` and `view-map-overview`.
2. (5) Coastline: no ruler-straight rectangles; curved bays, rocks, a beach at Chowpatty.
3. (9) Sea: no tiled cellular pattern at dusk (`view-gateway/gateway-dusk.png`).
4. (10) Trees with real foliage silhouettes; median planters that are not stumps; shopfronts
   that differ along a street; junction aprons marked (stop lines, zebras, box junctions,
   arrows); no lone tower in a bare plaza.
5. (7) Rail corridor: ballast, sleepers, fencing, overhead masts; no bare asphalt.
6. Leftovers: palm through the Chowpatty statue plinth; lamps at (221,−21) and (52,418) that
   sit in the driving line; street furniture in front of Wellington Fountain, Kala Ghoda and
   Churchgate; props always set `instanceColor`; open sea behind Horniman Circle hidden by
   buildings; dock cranes not looming beside the Gateway.

**LIFE** (`src/ai/*` except crowd.js, `life.json`)
1. (6) Traffic three to four times denser near the player: read `G.vehicleCap` (fallback 28)
   and fill to about 60 by day; queues at signals; nothing stopped skewed in a junction.
   Simulate far vehicles cheaply. Soaks still pass (no run-overs, nothing stuck over 8 s).
2. (1)(2) `G.traffic.keepClear(id, x, z, r)` / `release(id)`: no traffic, parked car or vendor
   inside the zone. `G.police.setArrestRule(...)`: no arrest while the player's car is pinned
   by traffic or within a few seconds of gunfire; an arrest needs a constable at the door.
3. Traffic must not hit a player standing still on the promenade (`soak-marine-drive` lost 26
   health); pedestrians must not line up against a wall (`soak-noon-ballard`); none on the
   road near the GPO (290,−408).
4. (7) Train coach: a roof and interior seen from inside, a horn, doors open at platforms.
5. Regal roundabout queues; seeds that stick over 8 s (causeway seed 4).

**LOOK** (`src/render/*`, `src/combat/fx.js`, landmark files, `render.json`, `landmarks.json`)
1. (9) Rain and wet-road reflections smooth, not stair-stepped blocks; Flora Fountain and
   headlights keep detail at night (no blow-out to white); tracers visible in `r-tracers`.
2. (3)(8) No moiré on skin; the player is lit when aiming at night (a small fill or rim term).
3. Landmarks the critic could name only from a label, in this order: High Court (the red
   pyramid roof is wrong), Rajabai tower (squat; make it tall and slender), Gateway of India
   (central dome must read), Nariman Point towers, Churchgate station, Ballard Estate, DN Road
   arcades, Colaba Causeway, Chowpatty. Each must be recognisable from silhouette.
4. First boot loads within 8 s (it took 14 s). Fix the `f_cLine` shader warning.
5. Scenario framing: no stall roof or pillar filling the frame in `lm-gateway-plaza-day`,
   `view-malabar-backdrop`; Kala Ghoda horse readable at night. (`views.json` is the
   orchestrator's: send the new camera line in your report.)

### 14.2 Rules this round

- Everything in 12.4 and 13.2 holds: your own scratch folder `<scratchpad>/<BUILDER>/`, your
  own `--out tmp-<builder>` capture folder, only your own scenarios, guarded cross-area calls,
  never trust frame rates from your runs, do not commit, do not spawn subagents.
- Budgets: ≤ 600 draw calls, ≤ 1.5 M triangles (round 3 peaked at 1.45 M: anything you add
  must be paid for with LOD or removal), ≤ 40 shader programs, load ≤ 8 s.
- Token budget about 250k each; stop and report when you reach it. Report in at most 300
  words: fixed and seen working (name the screenshot), not done, API changes, requests.
- A fix counts only when you have seen it in a screenshot or telemetry from the running game.
- Never regress: rerun your own suite before reporting and say how many scenarios pass.

## 15. Round 5 brief (every builder reads this and `captures/round-4/CRITIC.md`)

Round 4 scored 4 / 4 / 4 / 5 / 6 / 6 / 6 (mean 5.0; round 3 was 5.1). The mean did not rise.
Round 5 is driven only by the round 4 critic's list, worst first. Six builders, ownership as
in 14. The critic judges 960×540 screenshots and telemetry against a shipped AAA open-world
game: **work on what a screenshot or a telemetry figure will show.** Look at the critic's
named screenshots in `captures/round-4/` before you start, and re-shoot the same scenario to
prove each fix.

### 15.1 Tasks by builder (numbers are the critic's defect numbers; do them in this order)

**PEOPLE** (`src/player/*`, `src/camera/*`, `src/ai/crowd.js`, `people.json`)
1. (1) Characters stop reading as mannequins. In order of visibility: walkers' arms hang at the
   sides and swing from the shoulder (no arms held out; `people-crowd/crowd-long-lens.png`);
   nobody barefoot unless meant (sandals, chappals, shoes with soles); hands with a thumb and
   finger grooves that close round a grip or a handlebar (`closeups-odd/bike-side.png`); eyes
   with lids, iris and a highlight rather than a painted dot; skin and cloth shaded with soft
   form (normal variation, cloth folds at elbow, knee and waist, collar and hem geometry),
   not one flat tone. Three or four gaits (brisk, stroll, heavy, elderly) and body builds.
   Proof: `people-lineup/faces-close.png`, `people-closeup-night/one-metre.png`,
   `people-crowd/crowd-long-lens.png`.
2. (4) Chase camera never lets a prop hide the player's car: sweep the camera arm against
   props and canopies as well as buildings and pull in or rise, or fade whatever still sits
   between camera and car (do the test against what `W` already gives; if a prop type is not
   collidable, list it in your report). Proof: re-shoot `wanted-chase/chase.png` framing with
   the car in view (the scenario is LIFE's: add your own `people-*` scenario at the same spot).
3. On-foot feel: sprint about 24–26 km/h; a visible recoil kick and flinch on hit (pose side;
   PLAY owns the numbers).
4. Leftovers: trigger finger, scooter hands on the bars, `adoptWeapons` removal, `setFill` not
   too bright at night, the `f_cLine` shader warning in `detail.js`.

**LOOK** (`src/render/*`, `src/combat/fx.js`, landmark files, `render.json`, `landmarks.json`)
1. (2) Lighting that grounds things: screen-space ambient occlusion or an equally visible
   contact-shadow term under cars, people, props and at wall bases (it must show in
   `closeups-cars/taxi-front.png` and `lm-regal-day/regal.png`), within the frame budget (the
   dynamic-resolution governor in `src/render/index.js` stays; rain must not get worse than
   6% late frames). The sky environment map already exists (`G.scene.environment`): make sure
   it is sharp enough for car paint and glass to show a horizon and sky gradient, and tell
   VEHICLES and CITY in your report what `envMapIntensity` range works by day and night.
2. (10) Effects: an explosion with a bright core, rolling dark smoke, flying debris, sparks, a
   light flash on surroundings and a scorch mark (`r-explosion/boom-mid.png`,
   `r-explosion-night/night-early.png`); a muzzle flash smaller than a hand, one or two
   frames, with a brief light; rain as thin, semi-transparent, slightly slanted streaks with
   splashes on the road, and forked, glowing lightning (`w-storm.png`).
3. Landmarks the critic marked "no" or "partly", in this order: Ballard Estate (a uniform grey
   canyon: give it Edwardian stone fronts, corner turrets and the war memorial), Colaba
   Causeway (arcade, awnings, hawker stalls), Churchgate (the station front), High Court
   (lighter stone, the two octagonal towers), BMC (body), Nariman Point (distinct towers),
   Gateway (dome smaller). Cloned Malabar towers get varied heights and crowns.
4. Shader warm-up must not add to load: measure your share of load and report it.

**CITY** (`src/world/*` except landmarks/lm-*/mapdata/roadnet, `world.json`)
1. **Load and triangles first:** your `blocks` stage went from 0.4 s to 1.8 s and total load
   from 6.5 s to 8.5 s; get the world build back under 1 s (cache or merge geometry, avoid
   per-building canvas work) and report stage times. `soak-regal` is at 1.63 M triangles and
   `arrest-mission` 1.52 M: the Regal/Causeway area must peak under 1.35 M so the work
   below fits in 1.5 M.
2. (3) No copy-paste city: a varied building kit (at least a dozen distinct fronts across Art
   Deco, Gothic revival, Edwardian stone, chawl, 1970s concrete office, bazaar shop-house),
   never two identical neighbours, never a row of five clones on Marine Drive
   (`lm-wankhede-day/wankhede.png`), varied heights and setbacks, no squared-off map edge in
   `c4-overview.png` or `c4-colaba-shore.png`. Then street clutter that makes it Bombay:
   hoardings and shop signs, overhead wires and poles, window AC units and grilles, water
   stains and grime on walls, parked scooters and handcarts, bus stops, post boxes, tarpaulin
   awnings. Instanced and LOD'd.
3. (2) Stone and plaster that vary across a wall (several tints, courses, weathering), and
   trees with a rounded, leafy silhouette and soft alpha edges that hold up at 5 m
   (`lm-churchgate-day/churchgate.png`).
4. Small: shopfronts dark after midnight except a few; Cross and Azad maidans readable at
   street level (railings, goal posts, paths, trees).

**VEHICLES** (`src/vehicles/*`, `drive.json`)
1. (7) Handling with a breakaway: a tyre model where grip falls off past a slip angle, so a
   car pushed hard understeers or steps out; lift-off and power oversteer on the rear-drive
   sports car; a handbrake turn that rotates a sedan about 180° in 1.5 s from 60 km/h and a
   sports car a little more, and can be caught with opposite lock; body roll to about 4° in a
   family car at the limit, more in the bus and SUV. Lateral grip about 0.75 g for ordinary
   cars, 0.9–1.0 g only for sports. Each model has its own character: `sports` and `sports2`
   must differ in top speed, acceleration and balance; taxi soft and slow to turn in; auto
   tippy. Scripted driven missions (`driven-*`, PLAY's) must still pass: keep the car easy at
   moderate inputs and tell PLAY in your report what changed. Record in telemetry and print
   per model: peak lateral g, drift angle, handbrake yaw in 1.5 s.
2. (2) Paint and glass that reflect: clearcoat-like paint (low roughness, an environment
   reflection that shows the sky), glass with a visible sky reflection and tint, chrome trim,
   matt rubber. `G.scene.environment` exists already. Proof: `closeups-cars/taxi-front.png`,
   `garage-day/front.png`.
3. Collision events: one `crash` event per real impact (the crash sound fired 74–76 times in
   a run with two collisions; if the event is not yours say whose it is).
4. Leftovers: autorickshaw seat and paint line; wake blobs far astern; train coach closed
   sides if the coach mesh is yours.

**LIFE** (`src/ai/*` except crowd.js, `life.json`)
1. (5) Police that are a threat: `rams` is zero in every scenario and `wanted-chase` fails, a
   regression from round 3 (find the cause first; the 64-vehicle cap, keep-clear zones and the
   arrest rule all landed last round). Patrol cars pursue, ram, box in and PIT from two stars
   up, with more force each star; a one-star escape takes about 40 s, not 18. `wanted-chase`
   passes and `rams` is above zero in `wanted-3` and `wanted-5`.
2. (5) The world reacts to violence: within about 40 m of gunfire or an explosion, drivers
   brake and stop, reverse away, or abandon the car and run; nobody cruises between a firing
   officer and the player (`wanted-3/stars-3.png`). Pedestrians already flee: keep that.
3. (8) Pedestrians keep personal space: no single file of evenly spaced walkers
   (`wanted-5/stars-5.png`), no interpenetrating clump at a shelter
   (`c2-causeway-shop.png`), no eight people at one coordinate (290,−408 in `soak-cst`). Spawn
   staggered across the pavement width, in ones, pairs and small groups, with a separation
   force; waiting people stand in a loose queue.
4. (9) Junction deadlocks: zero force-clears and nothing stationary over 8 s in a ten-minute
   soak at Regal, CST and Causeway; `soak-regal` passes, with the soak thresholds restored to
   the stricter earlier form where you can (report both figures). `small-hours` passes (at
   most 20 vehicles at 3 am).
5. Train coach closed sides seen from inside if the coach mesh is yours.

**PLAY** (`src/combat/*` except fx.js, `src/missions/*`, `src/ui/*`, `src/audio/*`, `play.json`)
1. (6) Missions with stages and pressure. Each of the five gets at least three distinct
   stages and a real way to fail: a timer, a tail that can spot you, pursuers that shoot and
   ram, an escort that can die, a getaway at three or more stars. Opposition uses cover, aims
   in bursts and takes the player to below half health on an average run. Mission 1 is no
   longer a slow delivery. Target 4–8 minutes each. All fifteen `driven-*` runs must still
   pass: extend the scripted drivers as needed and say what you changed. VEHICLES is changing
   handling this round (cars will slide when pushed): keep the scripted driver's inputs
   moderate and expect to retune at integration.
2. Gunplay feedback: hit markers, a visible recoil kick (about 2–4° for the rifle,
   recovering), blood or dust puffs at the hit point (guarded calls into LOOK's `fx`),
   enemies stagger; a rifle kills in three or four hits at 12 m, and the first aimed shot
   lands.
3. Bugs: wanted level flickering 0→1 about ten times in 7 s in the finale; mission end
   markers on the carriageway, not on the kerb by a tree; the red chevron floating over the
   road in `play-drive-taxi-night`; speedometer clear of the minimap at 640×360; the doubled
   job ticket in `responsive`; eight BiquadFilter clamp warnings; `standDown()` leaving
   `mayShoot` set; the `crash` sound limited to real impacts (with VEHICLES).
4. Capture faults: `wanted-5/stars-5.png` must be taken alive at five stars; driven runs
   should use default traffic and pedestrian density where they still pass.

### 15.2 Rules this round

- Everything in 12.4, 13.2 and 14.2 holds: your own scratch folder
  `<scratchpad>/R5/<BUILDER>/`, your own `--out captures/tmp-<builder>` capture folder, only
  your own files and scenarios, guarded cross-area calls (`G.x?.y?.()`), never trust frame
  rates from your runs (other builders load the machine), do not commit, do not spawn
  subagents.
- Budgets: ≤ 600 draw calls, ≤ 1.5 M triangles, ≤ 40 shader programs (35 used), load ≤ 8 s
  (now 8.5 s: nobody may add load time; say what your change costs).
- Token budget about 250k each; stop and report when you reach it. Report in at most 300
  words: fixed and seen working (name the screenshot or figure), not done, API changes,
  requests to other builders.
- A fix counts only when you have seen it in a screenshot or telemetry from the running game.
- Never regress: rerun your own suite before reporting and say how many scenarios pass.

## 16. Round 6 brief

Round 5 scored 3/4/3/5/5/5/4 = 4.1 (round 4: 5.0). The mean FELL. Two causes were ours:
northbound Marine Drive gridlocks near the Veer Nariman Road junction (mission 2 fails for the
scripted driver on two of three seeds), and frames lean harder on resolution scaling. Read
`captures/round-5/CRITIC.md` (the whole report) and `captures/round-5/NOTES.md` before you
start, and open the screenshots it names for your area. This round is very likely the last:
leave nothing half-wired. A smaller thing finished and seen working beats a larger thing
that is not.

### 16.1 Tasks, worst first within each builder

Ownership is as in §14/§15 with ONE change for this round: `src/ai/trains.js` belongs to
VEHICLES, not LIFE.

**LIFE** (`src/ai/*` except `crowd.js` and `trains.js`; `harness/scenarios/life.json`)
1. Gridlock. Reproduce the Marine Drive jam (`driven-m2/en-route-2.png`, `driven-m2/end.png`,
   `driven-m2-seed7/end.png`: all four northbound lanes stopped near the Veer Nariman Road
   junction for minutes, mission seeds 1 and 7, time 20, about 170 s and 480 s into the
   mission). Fix the cause, then add a safety net: no vehicle within 150 m of the player sits
   still longer than 15 s unless at a red signal (off-camera ones may be removed; on-camera
   ones change lane, reverse out or reroute). Add a `soak-marine-vn` scenario that gates it.
   `soak-regal` must pass (nothing waits over 8 s).
2. After a scare the street comes back: `traffic-gunfire` passes (over 40% moving at 25 s);
   abandoned cars are re-entered or cleared off-camera.
3. Five stars must look like five stars (`wanted-5/stars-5.png`, `chase-5.png`,
   `wanted-lethal-5/lethal-5.png`): marked police cars with lit beacons and a visible
   roadblock in frame, not civilian-looking vans.
4. Autorickshaws stay (the user asked for them) but become a clearly smaller share of
   traffic than kaali-peeli taxis: at most one vehicle in eight.
5. Simulation cost: `noon-cst` spends 32.7 ms CPU at p95. Find the cost and cut it.
Do not loosen any existing assertion.

**VEHICLES** (`src/vehicles/*`, `src/ai/trains.js` this round; `drive.json`)
1. Local trains (critic defect 6): coaches get closed sides with windows and open doorways,
   and a modelled interior (bench seats, grab handles, ceiling fans, floor texture); the
   seated and standing rider views (`people-train/riding.png`, `seated.png`) must look like
   a Bombay local. Keep rides working (`trains`, `people-train`, `c4-train-window-*`).
2. Headlights bleach 30 m of road to white at night (`driven-m3/en-route-0.png`,
   `lm-ballard-night/ballard.png`): headlight pools with falloff. Agree nothing with LOOK:
   you fix what the vehicle lights emit; LOOK fixes exposure.
3. Damage reads as dark scribbles (`driven-m1/en-route-2.png`, `wanted-3/chase-3.png`):
   dents, scuffed paint, cracked glass that look like metal and glass.
4. Felled lamps stop glowing; props that lose collision also disappear or fall (ask CITY/LOOK
   only through your report: do it with what `G.vehicleSys.street` already controls).
5. Braking distance differs by class; the `fromKmh: 0` brake trace is fixed; parked
   two-wheelers near the camera are real models, not boxes, if they are yours.

**LOOK** (`src/render/*`, `src/combat/fx.js`, `src/world/landmarks*.js`, `src/world/lm-*.js`;
`render.json`, `landmarks.json`)
1. Night exposure (critic defect 4): no bleached road, no blown-out lamp rectangles, no
   pure-white unshaded strips (`play-police-siren/siren-a.png`, `driven-yacht/en-route-2.png`),
   maidan grass not pitch black (`lm-university-night/university.png`).
2. USER REQUEST: iconic buildings carry the lettering the real ones carry, modelled or
   drawn on the facade where the real one has it and readable from the street: the Town
   Hall / Asiatic Society library, the terminus name on CST, Churchgate station, the
   municipal corporation building, Crawford Market, the High Court, the University, the
   Gateway's inscription panel, the art-deco cinemas' vertical signs, the museum and the
   gallery at Kala Ghoda. Public landmark names are fine; every business stays fictional.
3. The Queen's Necklace reads as a bright, evenly spaced lamp chain reflected in the bay
   (`view-marine-drive-necklace/necklace.png`).
4. Ballard stone at the right texel scale (`view-ballard/ballard.png`); Town Hall roof;
   `landmarks: no plot for causeway_block` fixed; softer explosion and visible tracers.
5. Render headroom: `play-drive-rain` should hold scale 0.9 or better.
6. Indoors (see 16.2): when `G.world.interiors?.inside` is set, no rain, lightning, fog or
   sea haze is drawn, and exposure suits a lit room at any hour.

**CITY** (`src/world/*` except landmarks/lm-*/mapdata/roadnet; `world.json`)
1. USER REQUEST: walk-in interiors (contract in 16.2). Four rooms, in this order: an Irani
   café (fictional name; bentwood chairs, marble tables, mirrors, glass jars, a counter),
   the Asiatic Library reading room (long tables, shelves, busts, tall windows), the museum
   at Kala Ghoda (plinths, cases, a few exhibits with plaques), the aquarium on Marine Drive
   (tanks with fish that move). Finish and verify one before starting the next. The zoo is
   outside the map; the aquarium stands in for it.
2. Trees and grass (critic defect 5): leaf canopies that take scene lighting, no
   cross-hatching or neon green; grass that does not shimmer (`c5-azad`, `view-flora`,
   `c2-oval`).
3. Filler buildings at night (`c5-shops-3am`, `small-hours`): windows that are not blurry
   paint, no blank grey walls; the near-black slab across the paving at the Flora Fountain
   spawn (`r-tracers/tracers.png`) removed; rail corridor dressed (`w-rail`).
4. If budget remains: the straight north and south map edges.

**PEOPLE** (`src/player/*`, `src/camera/*`, `src/ai/crowd.js`; `people.json`)
1. Faces and hands at close range (critic defect 2: `people-lineup/face-woman.png`,
   `faces-close.png`, `hand.png`, `r-close-day/face.png`): clean, symmetric face shape,
   eyes that look forward, separate fingers that can close round a grip.
2. Combat and arrest (critic defect 7): cover is a crouch below the roofline; both hands
   grip the weapon; a punched or shot person reacts and falls loosely; the arrest pose is
   hands on head or behind the back with an officer beside (`combat-cover/*`,
   `combat-punch/contact.png`, `people-aim/rifle-side.png`, `busted/nabbed.png`).
3. Indoors (see 16.2): while `G.world.interiors?.inside` is set the camera stays inside
   its bounds (closer, slightly higher, no clipping through walls); seated patrons at
   `inside.seats` if the room supplies them.

**PLAY** (`src/combat/*` except fx.js, `src/missions/*`, `src/ui/*`, `src/audio/*`;
`play.json`)
1. Do not make any existing mission harder. All 15 `driven-*` runs must pass once LIFE's
   jam is fixed; if a seed fails for a reason of yours, cut opposition.
2. USER REQUEST: a character story. Exactly ONE playable main character (the existing
   taxi driver; keep his name). Named supporting cast with a line of biography each, shown
   on a "People" page in the pause menu and introduced by short title cards. The story is
   original and about Bombay: no character, mission or line from any existing game or film.
   Add at least two new main missions that continue the story after mission 5, built from
   the stage machinery that already works, each with a `mission-` scenario and one
   `driven-` seed that passes.
3. USER REQUEST: more side missions: at least three new kinds beyond fares and races (for
   example a tiffin round against the clock, a sightseeing fare that names landmarks as you
   pass them, a night ferry run), startable from markers on the map.
4. USER REQUEST: music with plenty of options: at least eight procedural radio stations of
   clearly different genres (all generated in code, original; no existing tune), a station
   picker, next/previous keys, an off position, the station name on the HUD.
5. Indoors (see 16.2): on `interior:enter` show the room's name, hide the road name, quieten
   street sound; show `inside.plaques` text when the player stands at one; sell food at
   `inside.counter` with the existing shop UI.
6. HUD bugs from the critic's smaller list (road name three times, wrong district on a
   train, "Job done" ticket covering a third of the screen while driving).

### 16.2 Interiors contract (CITY owns it; everyone else only reads it)

- `G.world.interiors = { list, inside, enter(id), exit() }`.
- `list`: `[{ id, name, door: {x, z, heading}, kind }]` (doors are on the real buildings).
- `inside`: `null` on the street, otherwise `{ id, name, bounds: {minX, maxX, minZ, maxZ,
  floorY, ceilY}, counter?: {x, z}, plaques?: [{x, z, title, text}], seats?: [{x, y, z,
  heading}] }`.
- Events: `interior:enter` and `interior:exit` with `{ id, name }`.
- CITY makes the rooms work with NO help from anyone: its own lighting that looks right at
  any hour and in rain, its own door prompt and fade, colliders, and exit. Entry is refused
  with a toast while the player is wanted. Rooms may sit anywhere out of sight (for example
  far below the map) as long as nothing of the street shows through.
- Every reader guards with `G.world.interiors?.inside` and must work when it is absent.
- URL parameter `inside=<id>` starts the player in that room (CITY implements; harness
  scenarios use it).

### 16.3 Rules (unchanged from §15.2 except the numbers)

- Edit only your own files. Anything you need from another builder goes in your report.
- Scratch folder: `C:/Users/aadit/AppData/Local/Temp/claude/s/070319333733/scratchpad/R6/<BUILDER>/`. Harness output: `--out captures/tmp-<builder>6`
  (path relative to the project root; never `cd` into it; never run `run.mjs --help`).
- Six builders share one laptop. Run only your own suite, and prefer `--only <substring>`
  for the scenarios you are working on. Runs use the GTX 1650 by default.
- A feature counts only when you have seen it working in a harness screenshot that you
  opened and looked at (960×540). Add scenarios with assertions for everything new.
- Never loosen an existing assertion. Budgets: 600 draw calls, 1.5 M triangles, 40 shader
  programs, load 8 s, zero console errors.
- No commits, no pushes, no subagents, no downloads. Everything generated in code.
- HARD token budget: 230,000. There is NO second pass this round. At 190,000 stop adding,
  make sure your suite passes and the game boots, and report.
- Report in at most 250 words: what is done and seen working (name the screenshots), what
  is not done, suite pass count, new API, requests for other builders.

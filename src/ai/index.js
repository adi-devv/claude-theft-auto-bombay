// LIFE entry point: traffic, pedestrians, wanted level, police and ambient life.
// Contract: ARCHITECTURE.md sections 3, 4.3 and 4.4.
import { createNav } from './nav.js';
import { createFallbackVehicles } from './bodies.js';
import { createTraffic } from './traffic.js';
import { createConvoy } from './convoy.js';
import { createPeds } from './peds.js';
import { createPolice } from './police.js';
import { createAmbient } from './ambient.js';
import { createCyclists } from './cyclists.js';

export default function create(G) {
  let convoy, VS, traffic, peds, police, ambient, cyclists;
  const ms = { traffic: 0, peds: 0, police: 0, ambient: 0, cyclists: 0 };
  const timed = (name, fn) => { const t = performance.now(); fn(); ms[name] += (performance.now() - t - ms[name]) * 0.03; };
  return {
    name: 'ai',
    async init() {
      const nav = createNav(G);
      VS = G.vehicleSys && G.vehicleSys.spawn ? G.vehicleSys : createFallbackVehicles(G);
      traffic = createTraffic(G, nav, VS);
      traffic.init();
      G.traffic = traffic;
      peds = createPeds(G, nav, traffic);
      peds.init();
      G.pedSys = peds;
      police = createPolice(G, nav, traffic, peds, VS);
      G.police = police;
      G.wantedSys = police.wanted;
      ambient = createAmbient(G, traffic, peds);
      G.cyclists = cyclists = createCyclists(G, traffic, peds);
      G.convoy = convoy = createConvoy(G, nav, traffic);
      // The first frame already shows a living street.
      traffic.prewarm(); peds.prewarm?.();
    },
    update(dt) {
      timed('traffic', () => { convoy.update(dt); traffic.update(dt); });
      timed('peds', () => peds.update(dt));
      timed('police', () => police.update(dt));
      timed('ambient', () => ambient.update(dt));
      timed('cyclists', () => cyclists.update(dt));
      if (VS.fallback) VS.update(dt);
    },
    frame(a) { ambient.ease(G.params.manual ? 1 : a); traffic.frame(); peds.frame(); ambient.frame(); cyclists.frame(); ambient.rest(); },
    telemetry() {
      return {
        stepParts: Object.fromEntries(Object.entries(ms).map(([k, v]) => [k, +v.toFixed(3)])),
        traffic: traffic?.telemetry(), peds: peds?.telemetry(), police: police?.telemetry(), ambient: ambient?.telemetry(), cyclists: cyclists?.telemetry(), convoy: convoy?.telemetry(),
      };
    },
  };
}

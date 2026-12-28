// Builds the close-up bodies off the main thread (see body.js).
import { outfitData } from './shape.js';

onmessage = (e) => {
  // The talking-distance builds first: they are quick, and the ones most needed.
  for (const low of [3, false]) for (const name of e.data) { const data = outfitData(name, low); postMessage({ name, low, data }, Object.values(data).filter((v) => v.buffer).map((v) => v.buffer)); }
  postMessage({});
};

// Builds the close-up bodies off the main thread (see body.js).
import { outfitData } from './shape.js';

onmessage = (e) => {
  for (const name of e.data) { const data = outfitData(name); postMessage({ name, data }, Object.values(data).filter((v) => v.buffer).map((v) => v.buffer)); }
  postMessage({});
};

// Builds the close-up bodies off the main thread (see body.js).
import { outfitData } from './shape.js';

onmessage = (e) => {
  // What the game needs to start comes first, then talking distance, then close up.
  const jobs = [2, 'hero', true, 3, false].flatMap((low) => (low === 'hero' ? [['hero', false]] : e.data.filter((n) => low !== false || n !== 'hero').map((n) => [n, low])));
  for (const [name, low] of jobs) { const data = outfitData(name, low); postMessage({ name, low, data }, Object.values(data).filter((v) => v.buffer).map((v) => v.buffer)); }
  postMessage({});
};

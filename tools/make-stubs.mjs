// Writes the round-0 placeholder entry for each builder area that has no code yet.
// Never overwrites an existing file. Run once: node tools/make-stubs.mjs
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const AREAS = {
  vehicles: 'DRIVE', player: 'DRIVE', ai: 'LIFE', combat: 'PLAY', missions: 'PLAY', audio: 'PLAY', ui: 'PLAY',
};
for (const [name, area] of Object.entries(AREAS)) {
  const file = join(root, 'src', name, 'index.js');
  if (existsSync(file)) continue;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `// ROUND-0 STUB. The ${area} builder replaces this file in round 1.
// Contract: ARCHITECTURE.md sections 3 and 4.
export default function create(G) {
  return {
    name: '${name}',
    stub: true,
    async init() {},
    update(dt) {},
  };
}
`);
  console.log('stub', file);
}

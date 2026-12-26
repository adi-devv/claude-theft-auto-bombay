// Copies the parts of three.js the game uses from node_modules into vendor/three,
// so the game runs from a plain static server with no install step and no network.
// Run: npm run vendor   (only needed when upgrading three)
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules', 'three');
const dst = join(root, 'vendor', 'three');

const ADDON_DIRS = [
  'postprocessing', 'shaders', 'csm', 'objects', 'utils', 'math', 'environments',
  'lines', 'geometries', 'curves', 'misc', 'modifiers', 'controls', 'lights', 'helpers', 'textures',
];

rmSync(dst, { recursive: true, force: true });
mkdirSync(join(dst, 'build'), { recursive: true });
for (const f of ['three.module.js', 'three.core.js']) {
  cpSync(join(src, 'build', f), join(dst, 'build', f));
}
for (const d of ADDON_DIRS) {
  cpSync(join(src, 'examples', 'jsm', d), join(dst, 'addons', d), { recursive: true });
}
cpSync(join(src, 'LICENSE'), join(dst, 'LICENSE'));
const version = JSON.parse(readFileSync(join(src, 'package.json'), 'utf8')).version;
writeFileSync(join(dst, 'VERSION'), version + '\n');
console.log(`vendored three@${version} -> vendor/three (${ADDON_DIRS.length} addon dirs)`);

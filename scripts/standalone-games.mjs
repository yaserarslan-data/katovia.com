import { readdir, mkdir, copyFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { standaloneGames } from '../src/catalog/standalone-games.js';
import { safePath } from './files.mjs';
import { repoRoot, distRoot } from './paths.mjs';

export const standaloneGameFiles = [{ source: 'src/standalone-games/shared/site.css', path: 'game-assets/shared/site.css' }];
for (const game of standaloneGames) {
  const source = `src/standalone-games/${game.id}`;
  for (const [locale, route] of [['en', game.route], ['tr', game.trRoute]]) {
    standaloneGameFiles.push({ source: `${source}/${locale}.html`, path: `${route.slice(1)}index.html` });
  }
  for (const entry of await readdir(safePath(repoRoot, `${source}/assets`), { withFileTypes: true })) {
    if (!entry.isFile() || !/^[a-z0-9-]+\.(?:js|css|png)$/.test(entry.name)) throw new Error(`Unexpected game asset: ${game.id}/${entry.name}`);
    standaloneGameFiles.push({ source: `${source}/assets/${entry.name}`, path: `game-assets/${game.id}/${entry.name}` });
  }
}
if (new Set(standaloneGameFiles.map(file => file.path)).size !== standaloneGameFiles.length) throw new Error('Duplicate standalone game output');
export async function copyStandaloneGames() {
  for (const file of standaloneGameFiles) {
    const output = safePath(distRoot, file.path);
    await mkdir(dirname(output), { recursive: true });
    await copyFile(safePath(repoRoot, file.source), output);
  }
}

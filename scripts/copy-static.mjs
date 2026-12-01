import { copyStandaloneGames } from './standalone-games.mjs';
import { copyFile } from 'node:fs/promises';
import { safePath } from './files.mjs';
import { repoRoot, siteRoot, distRoot } from './paths.mjs';
import { copyGameBuilds } from './game-builds.mjs';
for (const name of ['CNAME', 'app-ads.txt']) await copyFile(safePath(repoRoot, name), safePath(distRoot, name));
for (const name of ['sitemap.xml', 'robots.txt']) await copyFile(safePath(siteRoot, name), safePath(distRoot, name));
await copyFile(new URL('../src/build/vite-runtime-license.txt', import.meta.url), safePath(distRoot, 'katovia-assets/vite-runtime-LICENSE.txt'));
await copyFile(new URL('../src/build/favicon.ico', import.meta.url), safePath(distRoot, 'favicon.ico'));
await copyGameBuilds();

await copyStandaloneGames();

import { standaloneGameFiles } from './standalone-games.mjs';
import { standaloneGames } from '../src/catalog/standalone-games.js';
import { hostedGames } from '../src/catalog/games.js';
import { gameBuildFiles, checkGameBuilds } from './game-builds.mjs';
import { creations } from '../src/catalog/creations.js';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { sections } from '../src/catalog/registry.js';
import { personalPages } from '../src/catalog/personal.js';
import { experiences } from '../src/catalog/experiences.js';
import { distRoot } from './paths.mjs';

export async function artifactFiles(root = distRoot, prefix = '') {
  const result = [];
  for (const entry of await readdir(resolve(root, prefix), { withFileTypes: true })) {
    const name = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) result.push(...await artifactFiles(root, name));
    else if (entry.isFile()) result.push(name);
    else throw new Error(`Unexpected artifact entry: ${name}`);
  }
  return result;
}
export async function checkArtifact() {
  await checkGameBuilds(distRoot);
  const htmlEntries = [...standaloneGameFiles.filter(file=>file.path.endsWith('.html')).map(file=>file.path), 'index.html', ...sections.map((item) => `${item.id}/index.html`), ...[...experiences,...hostedGames,...personalPages,...creations].map((entry) => `${entry.route.slice(1)}index.html`), '404.html'];
  const allowed = new Set([...standaloneGameFiles.map(file=>file.path), 'CNAME', 'app-ads.txt', ...gameBuildFiles.map(file=>file.path), ...htmlEntries, 'sitemap.xml','robots.txt','favicon.ico','katovia-assets/vite-runtime-LICENSE.txt']);
  for (const name of await artifactFiles()) {
    if (!allowed.has(name) && !/^katovia-assets\/[a-zA-Z0-9_-]+\.(js|css|svg)$/.test(name)) throw new Error(`Unexpected file leaked into artifact: ${name}`);
  }
  for (const name of htmlEntries) {
    const html = await readFile(resolve(distRoot, name), 'utf8');
    for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
      if (/^(?:https?:|mailto:|tel:|data:)/.test(match[1]) || match[1] === '/') continue;
      const target = match[1].split(/[?#]/)[0];
      const path = target.startsWith('/') ? resolve(distRoot, `.${target}`) : resolve(distRoot, name, '..', target);
      await readFile(target.endsWith('/') ? resolve(path, 'index.html') : path);
    }
  }
  return { pages: htmlEntries.length, games: hostedGames.length + standaloneGames.length };
}
if (process.argv[1]?.endsWith('check-artifact.mjs')) console.log('Artifact outputs, local links and publication allowlist verified:', await checkArtifact());

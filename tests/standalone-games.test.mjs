import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { standaloneGames } from '../src/catalog/standalone-games.js';
import { standaloneGameFiles } from '../scripts/standalone-games.mjs';

test('all ten desktop games have distinct bilingual public routes, original runtime assets and sitemap entries', async () => {
  assert.equal(standaloneGames.length, 10);
  assert.equal(new Set(standaloneGameFiles.map(file=>file.path)).size, standaloneGameFiles.length);
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const shelf = await readFile('dist/play/index.html', 'utf8');
  for (const game of standaloneGames) {
    assert.ok(shelf.includes(`data-localized-game="${game.route}"`));
    for (const [locale, route] of [['en',game.route],['tr',game.trRoute]]) {
      const html = await readFile(`dist${route}index.html`, 'utf8');
      assert.ok(html.includes(`<html lang="${locale}"`));
      assert.ok(html.includes(`rel="canonical" href="https://katovia.com${route}"`));
      assert.ok(html.includes(`hreflang="${locale}" href="https://katovia.com${route}"`));
      assert.ok(sitemap.includes(`<loc>https://katovia.com${route}</loc>`));
      assert.match(html, /property="og:image" content="https:\/\/katovia.com\/game-assets\//);
      assert.doesNotMatch(html, /\uFFFD/);
    }
  }
  for (const file of standaloneGameFiles) assert.deepEqual(await readFile(`dist/${file.path}`), await readFile(file.source), file.path);
});

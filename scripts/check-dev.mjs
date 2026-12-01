import { standaloneGameFiles } from './standalone-games.mjs';
import { standaloneGames } from '../src/catalog/standalone-games.js';
import { createServer } from 'vite';
import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { repoRoot } from './paths.mjs';
import { sections } from '../src/catalog/registry.js';
import { creations } from '../src/catalog/creations.js';

const server = await createServer({ configFile: resolve(repoRoot, 'vite.config.js'), server: { port: 0, host: '127.0.0.1' } });
let browser;
try {
  await server.listen();
  const base = `http://127.0.0.1:${server.httpServer.address().port}`;
  for (const route of ['/', ...sections.map(section => section.route), ...creations.map(entry => entry.route), '/game-builds/approve-or-deny/1.1/', ...standaloneGames.flatMap(game=>[game.route,game.trRoute]), ...standaloneGameFiles.filter(file=>!file.path.endsWith('.html')).map(file=>'/'+file.path)]) {
    const response = await fetch(base + route);
    if (response.status !== 200) throw new Error(`Dev ${route}: ${response.status}`);
    if (route === '/' && !(await response.text()).includes('data-card-id')) throw new Error('Dev root shell missing');
  }
  if ((await fetch(base + '/v2/missing/')).status !== 404) throw new Error('Dev unexpectedly used SPA fallback');
  browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(base + '/');
  await page.waitForSelector('html.js', { timeout: 10000 });
  await page.locator('[data-menu-toggle]').click();
  await page.locator('[data-navigation]').getByRole('link', { name: 'All Games', exact: true }).click();
  await page.waitForURL('**/play/');
  if (errors.length) throw new Error(errors.join('\n'));
  await page.goto(base + '/create/language-forge/');
  await page.waitForSelector('[data-forge][data-ready="true"]');
  await page.locator('[data-forge-submit]').click();
  await page.waitForSelector('[data-forge-result]:not([hidden])');
  if(await page.locator('[data-forge-entry]').count()!==64||await page.locator('[data-forge-sentence]').count()!==12)throw new Error('Dev Forge result mismatch');
  const language=await page.locator('[data-forge-name]').textContent();
  await page.locator('[data-locale="tr"]').click();
  if(await page.locator('[data-forge-name]').textContent()!==language)throw new Error('Dev Forge locale changed identity');
  if(errors.length)throw new Error(errors.join('\n'));
  console.log('Dev smoke passed: root shell, game/Forge routes, true 404, source modules, mobile navigation and Forge locale preservation.');
} finally {
  await browser?.close();
  await server.close();
}

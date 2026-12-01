import { games } from '../../src/catalog/library.js';
import { test, expect } from '@playwright/test';
import { standaloneGames } from '../../src/catalog/standalone-games.js';

for (const game of standaloneGames) {
  test(`${game.id}: English/Turkish, rendering, controls, PNG and responsive layout`, async ({page}, info) => {
    const errors=[], failures=[], external=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400)failures.push(`${r.status()} ${r.url()}`);});
    page.on('request',r=>{if(new URL(r.url()).hostname!=='127.0.0.1')external.push(r.url());});
    for (const [locale,route] of [['en',game.route],['tr',game.trRoute]]) {
      expect((await page.goto(route)).status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang',locale);
      await expect(page.locator('h1')).toHaveCount(1);
      const canvas=page.locator('canvas').first();
      await expect(canvas).toBeVisible();
      await expect.poll(()=>canvas.evaluate(c=>c.width>0&&c.height>0)).toBe(true);
      await canvas.focus();await page.keyboard.press('ArrowRight');await page.keyboard.press('Space');await page.keyboard.press('Enter');
      const pause=page.locator('#pause');
      if(await pause.count()) { await pause.click();await expect(pause).toHaveAttribute('aria-pressed','true');await pause.click();await expect(pause).toHaveAttribute('aria-pressed','false'); }
      for(const width of [390,1440]) {
        await page.setViewportSize({width,height:900});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
        await canvas.scrollIntoViewIfNeeded();
        const box=await canvas.boundingBox();
        await page.mouse.move(box.x+box.width*.4,box.y+box.height*.4);await page.mouse.down();await page.mouse.move(box.x+box.width*.6,box.y+box.height*.6,{steps:6});await page.mouse.up();
      }
      await expect(page.locator(`[data-locale="${locale==='en'?'tr':'en'}"]`)).toHaveAttribute('data-locale-href',locale==='en'?game.trRoute:game.route);
      if(locale==='en') {
        const downloadPromise=page.waitForEvent('download');await page.locator('#save, #export').click();const download=await downloadPromise;expect(download.suggestedFilename()).toMatch(/\.png$/);expect(await download.failure()).toBeNull();
        if(['bubble-pop','zen-garden','liquid-colors'].includes(game.id))await page.screenshot({path:info.outputPath(`${game.id}.png`),fullPage:true});
      }
    }
    expect(errors).toEqual([]);expect(failures).toEqual([]);expect(external).toEqual([]);
  });
}

test('all new games are discoverable and follow the shell language selection', async({page})=>{
  await page.goto('/play/');
  await expect(page.locator('[data-localized-game]')).toHaveCount(games.length);
  await page.locator('[data-locale=tr]').click();
  for(const game of standaloneGames)await expect(page.locator(`[data-localized-game="${game.route}"]`)).toHaveAttribute('href',game.trRoute);
  await page.locator('[data-card-id="bubble-pop"]').click();await expect(page).toHaveURL(/\/tr\/play\/bubble-pop\/$/);
  await page.locator('.breadcrumb').click();await expect(page).toHaveURL(/\/tr\/play\/$/);
});

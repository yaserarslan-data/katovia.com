import {test,expect} from '@playwright/test';
import {games} from '../../src/catalog/library.js';
for(const game of games.filter(game=>game.kind==='hosted'))test(`${game.id}: embedded runtime, existing intro, controls and assets`,async({page})=>{
 await page.setViewportSize({width:1366,height:900});const errors=[],failures=[];page.on('pageerror',error=>errors.push(error.message));page.on('response',response=>{if(response.status()>=400)failures.push(response.status()+' '+response.url());});
 await page.goto(game.route);const frame=page.frameLocator('[data-hosted-game]');await expect(frame.locator('body')).toBeVisible();await page.locator('[data-hosted-game]').scrollIntoViewIfNeeded();
 const skip=frame.getByRole('button',{name:/skip intro/i});if(await skip.count()&&await skip.first().isVisible())await skip.first().click();
 await expect.poll(()=>frame.locator('h1:visible,h2:visible,canvas:visible').count()).toBeGreaterThan(0);
 await expect(page.locator('[data-fullscreen]')).toBeVisible();await expect(page.locator('.game-information')).toBeVisible();expect(errors).toEqual([]);expect(failures).toEqual([]);
});

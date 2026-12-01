import {games} from '../../src/catalog/library.js';
import {test,expect} from '@playwright/test';
const sizes=[[390,2],[768,3],[1024,4],[1366,5],[1600,6]];
for(const [width,columns] of sizes)test(`home: ${columns} columns, first-screen games and accessible menu at ${width}px`,async({page},info)=>{
 await page.setViewportSize({width,height:900});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');await expect(page.locator('html')).toHaveAttribute('lang','en');
 await expect(page.locator('h1')).toHaveCount(1);expect(await page.locator('.game-grid').first().evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(columns);expect(await page.locator('.game-card').first().evaluate(el=>el.getBoundingClientRect().bottom<innerHeight)).toBe(true);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await expect(page.locator('main [data-forge]')).toHaveCount(0);
 await page.keyboard.press('Tab');await expect(page.locator('.skip-link')).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('main')).toBeFocused();
 const toggle=page.locator('[data-menu-toggle]');if(width<768){await toggle.click();await expect(page.locator('[data-navigation]')).toBeVisible();await page.keyboard.press('Escape');await expect(toggle).toHaveAttribute('aria-expanded','false');await expect(toggle).toBeFocused();}else await expect(page.locator('[data-navigation]')).toBeVisible();
 expect(errors).toEqual([]);if(width===390||width===1600)await page.screenshot({path:info.outputPath(`home-${width}.png`),fullPage:true});
});
test('library search, category, sort, query links, reset and language navigation',async({page})=>{
 await page.goto('/play/');await expect(page.locator('[data-library-grid] .game-card:visible')).toHaveCount(games.length);await page.locator('[data-game-search]').fill('koi');await expect(page.locator('[data-library-grid] .game-card:visible')).toHaveCount(1);await expect(page).toHaveURL(/q=koi/);
 await page.reload();await expect(page.locator('[data-game-search]')).toHaveValue('koi');await page.locator('[data-game-search]').fill('not-a-real-title');await expect(page.locator('[data-library-empty]')).toBeVisible();await page.locator('[data-clear-filters]').click();await expect(page.locator('[data-library-grid] .game-card:visible')).toHaveCount(games.length);
 await page.locator('[data-sort-games]').selectOption('popular');await expect(page.locator('[data-library-grid] .game-card:visible').first()).toHaveAttribute('data-card-id','koi-pond');await page.locator('[data-category-filter]').selectOption('mobile');await expect(page.locator('[data-library-grid] .game-card:visible')).toHaveCount(games.filter(game=>game.mobile).length);await page.locator('[data-sort-games]').selectOption('newest');await expect(page).toHaveURL(/sort=newest/);
 await page.locator('[data-locale=tr]').click();await expect(page).toHaveURL(/\/tr\/play\//);await expect(page.locator('html')).toHaveAttribute('lang','tr');await expect(page.locator('[data-library-grid] .game-card:visible')).toHaveCount(games.length);
});
test('header search and random game reach playable pages; category pages work without JavaScript',async({page,browser})=>{
 await page.goto('/');await page.locator('#header-game-search').fill('typing');await page.locator('.header-search button').click();await expect(page).toHaveURL(/\/play\/\?q=typing/);await expect(page.locator('[data-library-grid] .game-card:visible')).toHaveCount(1);
 await page.goto('/');await page.locator('.hero-actions [data-random-game]').click();await expect(page.locator('[data-game-player]')).toBeVisible();
 await page.goto('/play/koi-pond/');await page.locator('[data-locale=tr]').click();await expect(page).toHaveURL(/\/tr\/play\/koi-pond\/$/);await page.locator('.header-actions [data-random-game]').click();await expect(page).toHaveURL(/\/tr\/(?:play\/[^/]+|challenge)\/$/);await expect(page.locator('html')).toHaveAttribute('lang','tr');
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const plain=await context.newPage();await plain.goto('http://127.0.0.1:4173/games/story/');await expect(plain.locator('[data-navigation]')).toBeVisible();await expect(plain.locator('[data-library-grid] .game-card:visible')).toHaveCount(2);await context.close();
});
test('hosted games play inside the shared shell; all pages have the same brand',async({page})=>{
 await page.goto('/play/approve-or-deny/');await expect(page.locator('.site-header .wordmark')).toContainText('KATOVIA GAMES');await expect(page.locator('iframe[data-hosted-game]')).toHaveAttribute('src','/game-builds/approve-or-deny/1.1/');await expect(page.locator('[data-fullscreen]')).toBeVisible();expect((await page.goto('/not-a-page/')).status()).toBe(404);
});

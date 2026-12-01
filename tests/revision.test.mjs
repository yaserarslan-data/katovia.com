import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile,access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { games,categories,selectGames,validateCatalog } from '../src/catalog/library.js';
import { pageDefinitions } from '../scripts/routes.mjs';
import { documentPage } from '../scripts/render-site.mjs';

const baseline=JSON.parse(await readFile('docs/revision-baseline.json','utf8'));
test('all previous public pages and canonical identities survive the redesign',async()=>{
 for(const page of baseline.pages){const html=await readFile(`dist/${page.path}`,'utf8');if(page.canonical)assert.ok(html.includes(`rel="canonical" href="${page.canonical}"`),page.path);}
 for(const id of ['koi-pond','pixel-piano','particle-universe']){const page=baseline.pages.find(page=>page.path===`play/${id}/index.html`);const html=await readFile(`dist/${page.path}`,'utf8');assert.ok(html.includes(`<title>${page.title}</title>`),`Organic title preserved: ${id}`);}
});
test('existing game mechanics, daily storage and Language Forge sources remain byte-identical',async()=>{
 for(const [path,digest] of Object.entries(baseline.protectedHashes))assert.equal(createHash('sha256').update(await readFile(path)).digest('hex'),digest,path);
});
test('every game has unique bilingual SEO, indexable language alternates and first-party covers',async()=>{
 assert.ok(games.length>=23);assert.equal(validateCatalog(),true);
 for(const locale of ['en','tr'])assert.equal(new Set(games.map(game=>game.seo[locale].title)).size,games.length);
 const sitemap=await readFile('dist/sitemap.xml','utf8');
 for(const game of games){
  const art=await readFile(`src/covers/${game.id}.svg`,'utf8');assert.match(art,/viewBox="0 0 1200 675"/);assert.doesNotMatch(art,/<image|https?:\/\/(?!www.w3.org)/);
  for(const size of [320,640]){const image=await readFile(`dist${game.cover}-${size}.webp`);assert.equal(image.toString('ascii',8,12),'WEBP');assert.ok(image.length<60*1024);}
  for(const [locale,route] of [['en',game.route],['tr',game.trRoute]]){const html=await readFile(`dist${route}index.html`,'utf8');assert.match(html,new RegExp(`<html lang="${locale}">`));assert.ok(html.includes(`rel="canonical" href="https://katovia.com${route}"`));assert.ok(html.includes(`hreflang="en" href="https://katovia.com${game.route}"`));assert.ok(html.includes(`hreflang="tr" href="https://katovia.com${game.trRoute}"`));assert.ok(sitemap.includes(`<loc>https://katovia.com${route}</loc>`));assert.doesNotMatch(html,/name="keywords"|aggregateRating|ratingValue|\uFFFD/);assert.match(html,/<h1[^>]*>/);assert.match(html,/game-information/);assert.match(html,/application\/ld\+json/);}
 }
});
test('catalog search, classification and new-game rendering do not depend on page-specific design edits',async()=>{
 assert.equal(selectGames({query:'koi'}).some(game=>game.id==='koi-pond'),true);
 assert.equal(selectGames({query:'kum'}).some(game=>game.id==='sand-box'),true);
 assert.ok(selectGames({category:'mobile'}).every(game=>game.mobile));
 for(const category of categories)assert.ok(selectGames({category:category.id}).length>0,category.id);
 const example={...games.find(game=>game.kind==='hosted'),id:'future-game',route:'/play/future-game/',trRoute:'/tr/play/future-game/',names:{en:'Future Game',tr:'Yeni Oyun'}};
 assert.equal(validateCatalog([...games,example]),true);
 const html=await documentPage({kind:'game',id:example.id,game:example,locale:'en',route:example.route});assert.ok(html.includes('Future Game'));assert.ok(html.includes(`src="${example.runtime}"`));assert.match(html,/game-player/);
});
test('Language Forge is retained and omitted from the home game showcase; private links stay noindex',async()=>{
 const home=await readFile('dist/index.html','utf8');const main=home.match(/<main[\s\S]+?<\/main>/)[0];assert.doesNotMatch(main,/Language Forge|data-forge|data-daily-mount/);assert.doesNotMatch(home,/intro-overlay|intro-screen/);
 await access('dist/create/language-forge/index.html');
 for(const page of pageDefinitions.filter(page=>page.noindex)){const html=await readFile(`dist${page.route}index.html`,'utf8');assert.match(html,/noindex, follow/);assert.ok(!(await readFile('dist/sitemap.xml','utf8')).includes(`<loc>https://katovia.com${page.route}</loc>`));}
});

import { standaloneGames } from '../src/catalog/standalone-games.js';
import { hostedGames } from '../src/catalog/games.js';
import {creations} from '../src/catalog/creations.js';
import {forgeMarkup} from '../src/language-forge/ui/markup.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, posix } from 'node:path';
import { sections } from '../src/catalog/registry.js';
import { siteRoot } from './paths.mjs';
import { gameMarkup } from '../src/games/stop-at-five/markup.js';
import { markup as memoryMarkup } from '../src/games/memory-grid/mount.js';
import { markup as reactionMarkup } from '../src/games/reaction/mount.js';
import { translate } from '../src/i18n/index.js';
import { personalPages } from '../src/catalog/personal.js';
import { duelMarkup } from '../src/features/duel.js';
import { experiences } from '../src/catalog/experiences.js';
import { experienceMarkup } from '../src/features/activities.js';

const escape = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const hrefFrom = (from, to) => {
  const relative = posix.relative(from, to);
  return relative ? relative + (to.endsWith('/') ? '/' : '') : './';
};
const txt = (key, tag = 'span', attrs = '') => `<${tag} data-i18n="${key}" ${attrs}>${escape(translate('en', key))}</${tag}>`;

function card(entry, route, heading = 'h3') {
  return `<a class="section-card" data-card-id="${entry.id}"${entry.id==='language-forge'?' data-forge-card':''} href="${hrefFrom(route, entry.route)}"${entry.standalone?` data-localized-game="${entry.route}"`:""}>
        ${entry.image?`<img class="game-thumbnail" src="${entry.image}" alt="" width="1200" height="630" loading="lazy" decoding="async">`:""}
        ${entry.activity?`<div class="code-art code-art-${entry.id}" aria-hidden="true"></div>`:''}
        <div class="section-card-top">${txt(`common.${entry.type}`, 'span', 'class="eyebrow"')}<span class="card-arrow" aria-hidden="true">↗</span></div>
        ${txt(entry.titleKey || `entry.${entry.id}.title`, heading)}${txt(entry.descriptionKey || `entry.${entry.id}.description`, 'p')}
      </a>`;
}

function daily(route, isHome = false) {
  return gameMarkup();
}

const forgeProduct = {...creations[0], titleKey:'forge.title'};
function continuation(key, href, attrs='') {return txt(key,'a',`class="button collection-link" href="${href}" ${attrs}`);}
function collection(id, key, list, route, link='') {
  return `<section class="catalog-group" aria-labelledby="${id}"><div class="section-heading">${txt(key,'h2',`id="${id}"`)}</div><div class="section-grid">${list.map(entry=>card(entry,route)).join('\n')}</div>${link}</section>`;
}
function home(route) {
  return `<main id="main-content" class="container has-daily" tabindex="-1">
    <section class="hero" aria-labelledby="home-title"><div class="hero-top">${txt('home.eyebrow','p','class="eyebrow"')}<span class="pill">${txt('home.preview')}</span></div>
      <h1 id="home-title">${txt('home.play')}<br>${txt('home.something')}</h1>
      <div class="hero-bottom">${txt('home.description','p')}${txt('common.motto','span','class="index-label"')}</div>${continuation('home.start','#home-daily')}
    </section>
    <section aria-labelledby="home-daily"><div class="section-heading">${txt('nav.today','h2','id="home-daily"')}${txt('home.dailyHint','span','class="eyebrow"')}</div>${daily(route,true)}<div class="daily-links">${continuation('memory.title','/today/#memory-grid')}${continuation('reaction.title','/today/#reaction')}${continuation('home.allDaily','/today/')}</div></section>
    <section aria-labelledby="home-create"><div class="section-heading">${txt('home.create','h2','id="home-create"')}</div>${txt('home.createCopy','p')}<div class="section-grid home-create-grid">${card(forgeProduct,route)}</div>${continuation('home.allCreate','/create/')}</section>
    ${collection('home-new-games','gameShelf.new',standaloneGames.slice(0,3),route,continuation('home.allPlay','/play/'))}
    ${collection('home-play','home.playNow',experiences.filter(entry=>entry.id!=='koi-pond'),route,continuation('home.allPlay','/play/'))}
    <section class="home-cta" aria-labelledby="home-challenge">${txt('home.challenge','h2','id="home-challenge"')}${txt('home.challengeCopy','p')}${continuation('duel.own','/challenge/')}</section>
  </main>`;
}
function sectionPage(section) {
  const owner=section.id==='d'?'challenge':section.owner || (section.activity?'play':section.id);
  const detail=section.activity || section.personal || section.creation || section.game;
  let body='';
  if(section.creation) body=forgeMarkup();
  else if(section.id==='d') body=duelMarkup('play');
  else if(section.id==='create') body=collection('create-products','nav.create',[forgeProduct],section.route);
  else if(section.id==='challenge') body=duelMarkup()+`<details class="experience-help"><summary>${txt('challenge.heading')}</summary>${txt('challenge.guide','p')}</details>${continuation('challenge.train','/today/#reaction')}`;
  else if(section.activity) body=experienceMarkup(section)+txt(`play.${section.id}.about`,'p','class="experience-guide"');
  else if(section.id==='today') body=daily(section.route)+`<div id="memory-grid">${memoryMarkup()}</div><div id="reaction">${reactionMarkup()}</div>`;
  else if(section.id==='play') body=collection('new-games','gameShelf.new',standaloneGames,section.route)+collection('collection-title','play.collection',experiences,section.route)+collection('game-shelf','gameShelf.heading',hostedGames,section.route);
  else if(section.game) body=`<section class="activity-panel"><p>${txt('gameShelf.language')} · ${txt('gameShelf.'+section.input)} · ${escape(section.version)}</p>${txt('gameShelf.launch','a',`class="button button-accent collection-link" data-game-launch href="${section.runtime}"`)} ${continuation('gameShelf.back','/play/')}</section>`;
  if(section.activity) body+=collection('collection-title','play.collection',experiences.filter(entry=>entry.id!==section.id),section.route,continuation('home.allPlay','/play/'));
  return `<main id="main-content" class="container section-page${section.id==='today'?' daily-page':''}" tabindex="-1"><header class="section-intro"><p class="eyebrow">${section.creation?'LANGUAGE FORGE':`KATOVIA / ${txt(`nav.${owner}`)}`}</p>${txt(detail?section.titleKey:`section.${section.id}.label`,'h1')}${txt(detail?section.descriptionKey:`section.${section.id}.description`,'p')}</header>${body}</main>`;
}

function documentPage(section) {
  const route = section?.route || '/';
  const titleKey = section?.activity || section?.personal || section?.creation || section?.game ? section.seoTitleKey || section.titleKey : section ? `page.${section.id}.title` : 'home.title';
  const descriptionKey = section?.activity || section?.personal || section?.creation || section?.game ? section.metaKey || section.descriptionKey : section ? `section.${section.id}.description` : 'home.meta';
  // Paths below are relative to the source HTML, so Vite can resolve out-of-root modules.
  const sourceScript = '../'.repeat(route.split('/').filter(Boolean).length + 1) + 'src/shell/main.js';
  const schema=section?.activity||section?.creation?JSON.stringify({'@context':'https://schema.org','@type':section.creation?'WebApplication':'SoftwareApplication',name:translate('en',section.creation?'forge.title':section.titleKey),description:translate('en',descriptionKey),url:`https://katovia.com${route}`,applicationCategory:section.creation?'DesignApplication':'EntertainmentApplication',operatingSystem:'Web browser',isAccessibleForFree:true,inLanguage:['en','tr']}).replace(/</g,'\\u003c'):null;
  return `<!doctype html>
<!-- Generated from src/catalog/registry.js by scripts/generate-pages.mjs. -->
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title data-i18n="${titleKey}">${escape(translate('en', titleKey))}</title><meta name="description" data-i18n-content="${descriptionKey}" content="${escape(translate('en', descriptionKey))}">
  <link rel="canonical" href="https://katovia.com${route}"><meta name="robots" content="${section?.personal ? 'noindex, follow' : 'index, follow'}"><meta name="theme-color" content="#0c0e10">
  <meta property="og:type" content="website"><meta property="og:title" data-i18n-content="${titleKey}" content="${escape(translate('en', titleKey))}"><meta property="og:description" data-i18n-content="${descriptionKey}" content="${escape(translate('en', descriptionKey))}"><meta property="og:url" content="https://katovia.com${route}"><meta property="og:site_name" content="Katovia"><meta property="og:locale" data-i18n-content="seo.locale" content="en_US"><meta name="twitter:card" content="summary">
  ${schema?`<script type="application/ld+json">${schema}</script>`:''}
  <script type="module" src="${sourceScript}"></script>
</head>
<body data-page="${section?.id || 'home'}">
  ${txt('common.skip', 'a', 'class="skip-link" href="#main-content"')}
  <header class="site-header"><div class="container header-inner">
    <a class="wordmark" href="${hrefFrom(route, '/')}" data-i18n-label="common.homeLabel" aria-label="Katovia homepage"><svg class="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 3v18M8 12l11-9M8 12l11 9" stroke="currentColor" stroke-width="3.5"/></svg>KATOVIA</a>
    <div class="language-control" role="group" data-i18n-label="common.language" aria-label="Language selection"><button type="button" data-locale="tr" data-i18n-label="common.tr" aria-label="Switch language to Turkish" aria-pressed="false" lang="tr">TR</button><button type="button" data-locale="en" data-i18n-label="common.en" aria-label="Switch language to English" aria-pressed="true" lang="en">EN</button></div>
    <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="primary-navigation" aria-expanded="false" data-menu-toggle>${txt('common.menu')} <span aria-hidden="true">☰</span></button>
    <nav id="primary-navigation" class="navigation" data-i18n-label="common.navigation" aria-label="Main navigation" data-navigation>${sections.map((item) => `<a class="nav-link" data-i18n="nav.${item.id}" href="${hrefFrom(route, item.route)}"${(section?.owner || (section?.activity?'play':section?.creation?'create':section?.id)) === item.id ? ' aria-current="page"' : ''}>${escape(translate('en', `nav.${item.id}`))}</a>`).join('')}</nav>
  </div></header>
  ${section ? sectionPage(section) : home(route)}
  <footer class="site-footer"><div class="container footer-inner"><p class="eyebrow">KATOVIA / ${txt('common.motto')}</p><a class="footer-link" href="${hrefFrom(route, '/')}">${txt('common.homeLabel')} <span aria-hidden="true">&nbsp;↗</span></a></div></footer>
</body>
</html>
`;
}

const notFound = `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 — Katovia</title><style>html{color-scheme:dark;background:#0c0e10;color:#f0f2ec;font:18px/1.6 system-ui}body{max-width:40rem;margin:12vh auto;padding:24px}p{color:#acb4b4}a{display:inline-flex;align-items:center;min-height:44px;color:#cdfc7b}a:focus-visible{outline:3px solid #cdfc7b;outline-offset:5px}h1{font-size:3rem}</style></head><body><main><p>404 / KATOVIA</p><h1>Bu köşe henüz yok.</h1><p>Bağlantıyı kontrol et veya ana sayfaya dön.</p><a href="/">Katovia ana sayfa</a></main></body></html>
`;
const indexable = [...standaloneGames.flatMap(game=>[game.route,game.trRoute]), '/', ...sections.map(entry=>entry.route), ...experiences.map(entry=>entry.route),...hostedGames.map(entry=>entry.route),...creations.map(entry=>entry.route)];
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map(route=>`  <url><loc>https://katovia.com${route}</loc></url>`).join('\n')}\n</urlset>\n`;
const robots='User-agent: *\nAllow: /\n# Personal player pages use HTML noindex and are excluded from the sitemap.\nSitemap: https://katovia.com/sitemap.xml\n';
const pages = [{path:'sitemap.xml',html:sitemap},{path:'robots.txt',html:robots},{ path: 'index.html', html: documentPage() }, ...sections.map((section) => ({ path: `${section.id}/index.html`, html: documentPage(section) })), ...[...experiences,...hostedGames,...personalPages,...creations].map((entry) => ({ path:`${entry.route.slice(1)}index.html`, html:documentPage(entry) })), { path: '404.html', html: notFound }];
for (const page of pages) {
  const path = `${siteRoot}/${page.path}`;
  const html=page.html.replace(/[ \t]+$/gm,'');
  if (process.argv.includes('--check')) {
    if (await readFile(path, 'utf8') !== html) throw new Error(`Generated page out of date: ${page.path}`);
  } else {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, html);
  }
}
console.log(`${process.argv.includes('--check') ? 'Checked' : 'Generated'} ${pages.length} static HTML entries.`);

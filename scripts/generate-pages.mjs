import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { pageDefinitions } from './routes.mjs';
import { documentPage, notFound } from './render-site.mjs';
import { siteRoot } from './paths.mjs';
async function writeGenerated(path,content){for(let attempt=0;attempt<5;attempt++){try{await writeFile(path,content);return;}catch(error){if(!['UNKNOWN','EBUSY','EPERM','EACCES'].includes(error.code)||attempt===4)throw error;await new Promise(done=>setTimeout(done,100*(attempt+1)));}}}
const indexable=pageDefinitions.filter(page=>!page.noindex);
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${indexable.map(page=>{const counterpart=indexable.find(other=>other.kind===page.kind&&other.id===page.id&&other.locale!==page.locale);const en=page.locale==='en'?page.route:counterpart?.route,tr=page.locale==='tr'?page.route:counterpart?.route;return `  <url><loc>https://katovia.com${page.route}</loc>${en?`<xhtml:link rel="alternate" hreflang="en" href="https://katovia.com${en}"/><xhtml:link rel="alternate" hreflang="tr" href="https://katovia.com${tr}"/>`:''}</url>`;}).join('\n')}\n</urlset>\n`;
const pages=[...await Promise.all(pageDefinitions.map(async page=>({path:`${page.route.slice(1)}index.html`,html:await documentPage(page)}))),{path:'404.html',html:notFound},{path:'sitemap.xml',html:sitemap},{path:'robots.txt',html:'User-agent: *\nAllow: /\nSitemap: https://katovia.com/sitemap.xml\n'}];
for(const page of pages){const path=`${siteRoot}/${page.path}`;if(process.argv.includes('--check')){if(await readFile(path,'utf8')!==page.html)throw new Error('Generated page out of date: '+page.path);}else{await mkdir(dirname(path),{recursive:true});const previous=await readFile(path,'utf8').catch(()=>null);if(previous!==page.html)await writeGenerated(path,page.html);}}
console.log(`${process.argv.includes('--check')?'Checked':'Generated'} ${pages.length} catalog-driven pages and SEO files.`);

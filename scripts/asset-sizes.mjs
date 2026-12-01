import { readFile,writeFile,mkdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { resolve,posix } from 'node:path';
import { artifactFiles } from './check-artifact.mjs';
import { distRoot } from './paths.mjs';
const files=await artifactFiles();
const totals={js:0,css:0,coverWebp:0};
for(const file of files){const data=await readFile(resolve(distRoot,file));if(file.startsWith('katovia-assets/')){const type=file.split('.').at(-1);if(type in totals)totals[type]+=gzipSync(data).length;}if(file.startsWith('covers/')&&file.endsWith('.webp'))totals.coverWebp+=data.length;}
const html=await readFile(resolve(distRoot,'index.html'),'utf8'),initialFiles=new Set([...html.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))"/g)].map(match=>match[1].replace(/^\.\//,'')));
async function imports(file){if(!file.endsWith('.js'))return;const text=await readFile(resolve(distRoot,file),'utf8');for(const match of text.matchAll(/(?:from|import)\s*["']([^"']+)["']/g)){if(!match[1].startsWith('.'))continue;const target=posix.normalize(posix.join(posix.dirname(file),match[1]));if(!initialFiles.has(target)){initialFiles.add(target);await imports(target);}}}
for(const file of [...initialFiles])await imports(file);
const initial={jsGzip:0,cssGzip:0};for(const file of initialFiles){const data=await readFile(resolve(distRoot,file));initial[file.endsWith('.js')?'jsGzip':'cssGzip']+=gzipSync(data).length;}
if(initial.jsGzip>80*1024||initial.cssGzip>25*1024)throw new Error('Initial-page asset budget exceeded');
const result={initial,allGameBundlesGzip:totals,initialFiles:[...initialFiles]};
await mkdir('.cache/qa',{recursive:true});await writeFile('.cache/qa/asset-sizes.json',JSON.stringify(result,null,2));
console.log('Homepage assets (gzip):',initial,'; optimized game-cover variants (raw):',totals.coverWebp,'bytes');

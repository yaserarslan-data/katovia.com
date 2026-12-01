import { publicAssetFiles } from './standalone-games.mjs';
import { gameBuildFiles,checkGameBuilds } from './game-builds.mjs';
import { htmlEntries } from './routes.mjs';
import { games } from '../src/catalog/library.js';
import { readFile,readdir } from 'node:fs/promises';
import { resolve,relative } from 'node:path';
import { distRoot } from './paths.mjs';
export async function artifactFiles(root=distRoot,prefix=''){const result=[];for(const entry of await readdir(resolve(root,prefix),{withFileTypes:true})){const name=prefix?`${prefix}/${entry.name}`:entry.name;if(entry.isDirectory())result.push(...await artifactFiles(root,name));else if(entry.isFile())result.push(name);else throw new Error('Unexpected output: '+name);}return result;}
export async function checkArtifact(){
 await checkGameBuilds(distRoot);
 const allowed=new Set([...publicAssetFiles.map(file=>file.path),...gameBuildFiles.map(file=>file.path),...htmlEntries,'CNAME','app-ads.txt','sitemap.xml','robots.txt','favicon.ico','katovia-assets/vite-runtime-LICENSE.txt']);
 for(const name of await artifactFiles())if(!allowed.has(name)&&!/^katovia-assets\/[a-zA-Z0-9_-]+\.(?:js|css|svg|webp|png)$/.test(name))throw new Error('Unexpected file leaked into artifact: '+name);
 for(const name of htmlEntries){const html=await readFile(resolve(distRoot,name),'utf8');for(const match of html.matchAll(/(?:href|src|content)="([^"#]+)"/g)){let target=match[1];if(target.startsWith('https://katovia.com/'))target=target.slice('https://katovia.com'.length);else if(/^(?:[a-z]+:|#)/i.test(target))continue;if(!target.startsWith('/')&&!/\.(?:js|css|png|webp|ico|html)(?:[?#]|$)/.test(target))continue;target=target.split(/[?#]/)[0];const path=target.startsWith('/')?resolve(distRoot,'.'+target):resolve(distRoot,name,'..',target);if(relative(distRoot,path).startsWith('..'))throw new Error('Link escapes output: '+name);await readFile(target.endsWith('/')?resolve(path,'index.html'):path);}}
 return {pages:htmlEntries.length,games:games.length};
}
if(process.argv[1]?.endsWith('check-artifact.mjs'))console.log('Artifact, all local links and allowlist verified:',await checkArtifact());

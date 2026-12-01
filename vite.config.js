import { publicAssetFiles } from './scripts/standalone-games.mjs';
import { gameBuildFiles } from './scripts/game-builds.mjs';
import { htmlEntries } from './scripts/routes.mjs';
import { defineConfig } from 'vite';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { safePath } from './scripts/files.mjs';
import { repoRoot, siteRoot, distRoot } from './scripts/paths.mjs';
import { mimeTypes } from './scripts/server.mjs';
function gameDevFiles(){const allowed=new Map([...gameBuildFiles.map(file=>[`/${file.path}`,file.path]),...publicAssetFiles.map(file=>[`/${file.path}`,file.source])]);return {name:'explicit-game-assets',configureServer(server){server.middlewares.use(async(req,res,next)=>{const pathname=new URL(req.url,'http://localhost').pathname,path=pathname.endsWith('/')?pathname+'index.html':pathname;if(!allowed.has(path))return next();try{res.setHeader('Content-Type',mimeTypes[path.split('.').at(-1)]||'application/octet-stream');res.end(await readFile(safePath(repoRoot,allowed.get(path))));}catch(error){next(error);}});}};}
export default defineConfig({root:siteRoot,publicDir:false,appType:'mpa',base:'./',resolve:{alias:{'/src':resolve(repoRoot,'src')}},plugins:[gameDevFiles()],server:{host:'127.0.0.1',fs:{allow:[repoRoot]}},build:{modulePreload:{polyfill:false},outDir:distRoot,emptyOutDir:true,assetsDir:'katovia-assets',target:['es2022','safari16'],rolldownOptions:{output:{postBanner:'/*! Vite preload helper: Copyright (c) 2019-present VoidZero Inc. and Vite contributors. MIT; license: /katovia-assets/vite-runtime-LICENSE.txt */'},input:htmlEntries.map(name=>resolve(siteRoot,name))}}});

import { readdir, mkdir, copyFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { games } from '../src/catalog/library.js';
import { safePath } from './files.mjs';
import { repoRoot, distRoot } from './paths.mjs';

// Keep previously published asset URLs working; HTML now comes from the shared renderer.
export const standaloneGameFiles=[{source:'src/standalone-games/shared/site.css',path:'game-assets/shared/site.css'}];
for(const game of games.filter(game=>game.kind==='standalone')){
  for(const entry of await readdir(safePath(repoRoot,`${game.source}/assets`),{withFileTypes:true})){
    if(!entry.isFile()||!/^[-a-z0-9]+\.(?:js|css|png|webp)$/.test(entry.name))throw new Error('Unexpected game asset: '+entry.name);
    standaloneGameFiles.push({source:`${game.source}/assets/${entry.name}`,path:`game-assets/${game.id}/${entry.name}`});
  }
}
export const coverFiles=(await readdir(safePath(repoRoot,'src/covers'))).filter(name=>/^[a-z0-9-]+\.(?:png|webp)$/.test(name)).map(name=>({source:`src/covers/${name}`,path:`covers/${name}`}));
export const publicAssetFiles=[...standaloneGameFiles,...coverFiles];
if(new Set(publicAssetFiles.map(file=>file.path)).size!==publicAssetFiles.length)throw new Error('Duplicate public asset');
export async function copyStandaloneGames(){for(const file of publicAssetFiles){const output=safePath(distRoot,file.path);await mkdir(dirname(output),{recursive:true});await copyFile(safePath(repoRoot,file.source),output);}}

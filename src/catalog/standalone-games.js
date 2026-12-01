import { games } from './library.js';
export const standaloneGames = Object.freeze(games.filter(game=>game.kind==='standalone').map(game=>({...game,standalone:true,type:'play',titles:game.names,descriptions:{en:game.seo.en.description,tr:game.seo.tr.description},image:`${game.cover}-640.webp`,titleKey:`newGame.${game.id}.title`,descriptionKey:`newGame.${game.id}.description`})));
export const standaloneGameMessages={en:{},tr:{}};
for(const game of standaloneGames)for(const locale of ['en','tr']){standaloneGameMessages[locale][game.titleKey]=game.names[locale];standaloneGameMessages[locale][game.descriptionKey]=game.seo[locale].description;}

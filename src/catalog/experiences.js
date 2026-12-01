import { games } from './library.js';
export const experiences=Object.freeze(games.filter(game=>game.kind==='activity').map(game=>({...game,activity:true,type:'play',slug:game.id,titles:game.names,titleKey:`play.${game.id}.title`,descriptionKey:`play.${game.id}.description`,seoTitleKey:`play.${game.id}.seoTitle`,status:'available'})));
export const playBacklog=Object.freeze(['fluid','sand','gravity','neon-trails','rain-room','grow','destroy-this-page']);
export const socialToyBacklog=Object.freeze(['kinetic-sand','magnetic-particles','liquid-metal','soft-body','bouncing-glass','domino','falling-neon-blocks','rain-room']);

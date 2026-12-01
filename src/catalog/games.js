import { games } from './library.js';
export const hostedGames = Object.freeze(games.filter(game=>game.kind==='hosted').map(game=>({...game,game:true,type:'play',owner:'play',title:game.names.en,titleKey:`gameShelf.${game.id}.title`,descriptionKey:`gameShelf.${game.id}.description`,seoTitleKey:`gameShelf.${game.id}.seoTitle`,input:game.id==='how-fast-can-you-type'||game.id==='i-was-born-to-be-great'?'keyboard':'desktop'})));
export const gameShelfMessages = {
  en:{'gameShelf.heading':'Games','gameShelf.launch':'Play game','gameShelf.back':'All games and experiences','gameShelf.language':'Game language: English','gameShelf.desktop':'Desktop recommended','gameShelf.keyboard':'Physical keyboard required','gameShelf.prototype':'Prototype'},
  tr:{'gameShelf.heading':'Oyunlar','gameShelf.launch':'Oyna','gameShelf.back':'Tüm oyunlar ve deneyimler','gameShelf.language':'Oyun dili: İngilizce','gameShelf.desktop':'Masaüstü önerilir','gameShelf.keyboard':'Fiziksel klavye gerekir','gameShelf.prototype':'Prototip'},
};
for(const game of hostedGames)for(const locale of ['en','tr']) { gameShelfMessages[locale][game.titleKey]=game.names[locale];gameShelfMessages[locale][game.descriptionKey]=game.seo[locale].description;gameShelfMessages[locale][game.seoTitleKey]=game.seo[locale].title; }

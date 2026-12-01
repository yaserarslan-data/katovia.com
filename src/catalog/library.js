import entries from './library.json' with { type: 'json' };

export const categories = Object.freeze([
  {id:'relaxing', names:{en:'Relaxing',tr:'Rahatlatıcı'}, titles:{en:'Free Relaxing Games – Play & Unwind | Katovia Games',tr:'Ücretsiz Rahatlatıcı Oyunlar | Katovia Games'}, descriptions:{en:'Slow down with peaceful browser games. Explore koi ponds, rain, Zen gardens and calming simulations with no download required.',tr:'Huzurlu tarayıcı oyunlarıyla dinlen. İndirme gerektirmeden koi göletlerini, yağmuru, Zen bahçelerini ve sakin simülasyonları keşfet.'}},
  {id:'creative',names:{en:'Creative',tr:'Yaratıcı'},titles:{en:'Free Creative Games & Interactive Art | Katovia Games',tr:'Yaratıcı Oyunlar ve İnteraktif Sanat | Katovia Games'},descriptions:{en:'Make music, mix colors and build your own constellations. Play free creative games and interactive art experiences in your browser.',tr:'Müzik yap, renkleri karıştır ve kendi takımyıldızlarını oluştur. Ücretsiz yaratıcı oyunları ve interaktif sanatı tarayıcında keşfet.'}},
  {id:'puzzle',names:{en:'Puzzle & Logic',tr:'Bulmaca ve Mantık'},titles:{en:'Free Online Puzzle & Logic Games | Katovia Games',tr:'Ücretsiz Bulmaca ve Mantık Oyunları | Katovia Games'},descriptions:{en:'Put memory, attention and decision making to the test. Play visual memory challenges, inspection games and logic puzzles online.',tr:'Hafızanı, dikkatini ve karar verme becerini dene. Görsel hafıza, belge kontrolü ve mantık oyunlarını ücretsiz olarak tarayıcında oyna.'}},
  {id:'simulation',names:{en:'Physics & Simulation',tr:'Fizik ve Simülasyon'},titles:{en:'Free Physics & Simulation Games | Katovia Games',tr:'Ücretsiz Fizik ve Simülasyon Oyunları | Katovia Games'},descriptions:{en:'Experiment with falling sand, flowing particles and virtual worlds. Explore free browser physics games and interactive simulations.',tr:'Düşen kum, akan parçacıklar ve sanal dünyalarla deneyler yap. Ücretsiz tarayıcı fiziği oyunlarını ve interaktif simülasyonları keşfet.'}},
  {id:'skill',names:{en:'Skill & Reflex',tr:'Beceri ve Refleks'},titles:{en:'Free Skill & Reflex Games – Play Online | Katovia Games',tr:'Ücretsiz Beceri ve Refleks Oyunları | Katovia Games'},descriptions:{en:'Test your timing, typing and reaction speed. Try free browser skill games and daily reflex challenges with no download required.',tr:'Zamanlamanı, yazma hızını ve tepki süreni test et. İndirme gerektirmeden ücretsiz beceri oyunlarını ve günlük refleks görevlerini dene.'}},
  {id:'story',names:{en:'Story & Adventure',tr:'Hikâye ve Macera'},titles:{en:'Free Story & Adventure Games Online | Katovia Games',tr:'Ücretsiz Hikâye ve Macera Oyunları | Katovia Games'},descriptions:{en:'Follow cinematic stories and face an eerie night shift. Explore original browser adventures, narrative games and observation horror.',tr:'Sinematik hikâyelere katıl ve ürpertici bir gece vardiyasını üstlen. Özgün tarayıcı maceralarını, hikâye ve gözlem oyunlarını keşfet.'}},
  {id:'daily',names:{en:'Daily Challenges',tr:'Günlük Meydan Okumalar'},titles:{en:'Daily Brain & Reflex Challenges | Katovia Games',tr:'Günlük Zihin ve Refleks Oyunları | Katovia Games'},descriptions:{en:'Return for timing, visual memory and reaction challenges. Keep your daily results in this browser and send a reflex target to a friend.',tr:'Zamanlama, görsel hafıza ve refleks görevlerine her gün dön. Günlük sonuçlarını tarayıcında sakla ve arkadaşına refleks hedefi gönder.'}},
  {id:'mobile',names:{en:'Mobile Games',tr:'Mobil Oyunlar'},titles:{en:'Mobile Browser Games – No Download | Katovia Games',tr:'Katovia Mobil Oyunları – İndirmeden Oyna'},descriptions:{en:'Tap, draw and play on your phone. Discover free mobile browser games with touch controls, from relaxing worlds to daily skill challenges.',tr:'Telefonunda dokun, çiz ve oyna. Huzurlu dünyalardan günlük beceri görevlerine, dokunmatik kontrollü ücretsiz mobil tarayıcı oyunlarını keşfet.'}},
]);
export const games = Object.freeze(entries.map(game=>Object.freeze(game)));
export const gameById = id => games.find(game=>game.id===id);
export const categoryById = id => categories.find(category=>category.id===id);
export const gameRoute = (game, locale='en') => locale==='tr'?game.trRoute:game.route;
export const categoryRoute = (id, locale='en') => id==='daily'?(locale==='tr'?'/tr/today/':'/today/'):`${locale==='tr'?'/tr':''}/games/${id}/`;
export function inCategory(game,id) { return id==='mobile'?game.mobile:id==='daily'?game.daily:game.categories.includes(id); }
export function selectGames({category='',query='',sort='featured'}={},list=games,locale='en') {
  const normalize=text=>text.toLocaleLowerCase(locale).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const needle=normalize(query.trim());
  return list.filter(game=>(!category||inCategory(game,category))&&(!needle||normalize([game.names.en,game.names.tr,...game.seo.en.keywords,...game.seo.tr.keywords].join(' ')).includes(needle)))
    .sort((a,b)=>sort==='popular'?(a.popularRank??1000+a.featuredRank)-(b.popularRank??1000+b.featuredRank):sort==='newest'?b.added.localeCompare(a.added)||a.featuredRank-b.featuredRank:sort==='az'?a.names[locale].localeCompare(b.names[locale],locale):a.featuredRank-b.featuredRank);
}
export function validateCatalog(list=games) {
  const ids=new Set(),routes=new Set();
  for(const game of list) {
    if(!/^[a-z0-9-]+$/.test(game.id)||ids.has(game.id))throw new Error(`Invalid or duplicate game id: ${game.id}`);
    ids.add(game.id);
    if(!['standalone','activity','hosted','daily','duel'].includes(game.kind))throw new Error(`Unknown runtime kind: ${game.id}`);
    for(const route of [game.route,game.trRoute]) {if(!/^\/(?:[a-z0-9-]+\/)+$/.test(route)||routes.has(route))throw new Error(`Invalid or duplicate game route: ${route}`);routes.add(route);}
    if(!game.categories.length||game.categories.some(id=>!categories.some(category=>category.id===id)))throw new Error(`Unknown category: ${game.id}`);
    for(const locale of ['en','tr'])for(const value of [game.names[locale],game.seo[locale].title,game.seo[locale].description,game.cta[locale],game.instructions[locale]])if(typeof value!=='string'||!value.trim())throw new Error(`Missing localized content: ${game.id}/${locale}`);
    if(game.kind==='standalone'&&!game.source)throw new Error(`Missing runtime source: ${game.id}`);
    if(game.kind==='hosted'&&!game.runtime)throw new Error(`Missing runtime URL: ${game.id}`);
  }
  return true;
}
validateCatalog();

export const libraryMessages={en:{},tr:{}};
for(const game of games)for(const locale of ["en","tr"]){for(const [field,value] of Object.entries({title:game.names[locale],description:game.seo[locale].description,instructions:game.instructions[locale],cta:game.cta[locale]}))libraryMessages[locale][`catalogGame.${game.id}.${field}`]=value;}
for(const category of categories)for(const locale of ["en","tr"])libraryMessages[locale][`category.${category.id}`]=category.names[locale];

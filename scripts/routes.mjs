import { games, categories, categoryRoute } from '../src/catalog/library.js';

export const locales=['en','tr'];
export const localized=(route,locale)=>locale==='tr'?`/tr${route}`:route;
export const pageDefinitions=locales.flatMap(locale=>[
  {kind:'home',id:'home',route:localized('/',locale),locale},
  {kind:'library',id:'play',route:localized('/play/',locale),locale},
  {kind:'today',id:'today',route:localized('/today/',locale),locale},
  {kind:'create',id:'create',route:localized('/create/',locale),locale},
  {kind:'forge',id:'language-forge',route:localized('/create/language-forge/',locale),locale},
  {kind:'personal',id:'d',route:localized('/d/',locale),locale,noindex:true},
  ...games.map(game=>({kind:'game',id:game.id,route:locale==='tr'?game.trRoute:game.route,locale,game})),
  ...categories.filter(category=>category.id!=='daily').map(category=>({kind:'category',id:category.id,route:categoryRoute(category.id,locale),locale,category})),
]);
export const htmlEntries=[...pageDefinitions.map(page=>`${page.route.slice(1)}index.html`),'404.html'];
if(new Set(htmlEntries).size!==htmlEntries.length)throw new Error('Duplicate generated page route');

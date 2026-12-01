import { i18n, applyTranslations } from '../i18n/index.js';
import { messages } from '../i18n/messages.js';
import { storage } from '../core/storage.js';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/shell.css';
import { mountNavigation } from './navigation.js';
import { track } from '../core/analytics.js';
import { mountDaily } from '../features/today.js';
import { mountDuel } from '../features/duel.js';
import { mountPageShares } from '../features/share-page.js';
import { mountActivities } from '../features/activities.js';
import { mountForge } from '../features/language-forge.js';
import { mountLibrary, mountPlatformActions } from '../features/library.js';

const body=document.body,pageLocale=body.dataset.pageLocale||'en',preserveState=body.dataset.preserveState==='true';
const saved=storage.get('locale');
if(pageLocale==='en'&&saved==='tr'&&['home','library','category'].includes(body.dataset.pageKind))location.replace('/tr'+location.pathname+location.search+location.hash);
i18n.setLocale(pageLocale==='tr'?'tr':preserveState&&['en','tr'].includes(saved)?saved:'en',{persist:false});
document.documentElement.classList.add('js');
applyTranslations();
let currentLocale=pageLocale;
function updateStaticCopy(locale) {
  const dictionary=new Map();
  for(const [key,value] of Object.entries(messages[currentLocale]||{})){const target=messages[locale]?.[key];if(target&&typeof value==='string'&&!value.includes('{'))dictionary.set(value,target);}
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:node=>node.parentElement?.closest('script,style,textarea,input')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let node;
  while((node=walker.nextNode())){const value=node.nodeValue.trim();if(dictionary.has(value))node.nodeValue=node.nodeValue.replace(value,dictionary.get(value));}
  document.querySelectorAll('input[type=search]').forEach(input=>input.placeholder=i18n.t('platform.searchPlaceholder'));
  const metadata=document.getElementById('page-locales');
  if(metadata){try{const data=JSON.parse(metadata.textContent)[locale];if(data){document.title=data.title;for(const selector of ['meta[name=description]','meta[property="og:description"]'])document.querySelector(selector)?.setAttribute('content',data.description);document.querySelector('meta[property="og:title"]')?.setAttribute('content',data.title);}}catch{}}
  const localPath=path=>locale==='tr'?(path.startsWith('/tr/')?path:'/tr'+path):path.replace(/^\/tr(?=\/)/,'');
  for(const link of document.querySelectorAll('a[href^="/"]')){const path=link.getAttribute('href');if(!path.startsWith('/game-builds/')&&!path.startsWith('/game-assets/')&&!path.startsWith('/covers/'))link.setAttribute('href',localPath(path));}
  document.querySelectorAll('form.header-search').forEach(form=>form.setAttribute('action',localPath(form.getAttribute('action'))));
  try{body.dataset.randomPool=JSON.stringify(JSON.parse(body.dataset.randomPool).map(localPath));}catch{}
  document.querySelector('[data-navigation]')?.setAttribute('aria-label',i18n.t('common.navigation'));
  body.dataset.pageLocale=locale;
  currentLocale=locale;
}
if(i18n.locale!==pageLocale)updateStaticCopy(i18n.locale);
i18n.subscribe(locale=>{updateStaticCopy(locale);applyTranslations();});
document.querySelectorAll('[data-locale]').forEach(button=>button.addEventListener('click',()=>{
  const locale=button.dataset.locale;
  if(preserveState){i18n.setLocale(locale);const href=button.dataset.localeHref;if(href){const next=href+location.search+location.hash;history.replaceState(null,'',next);document.querySelector('link[rel=canonical]')?.setAttribute('href','https://katovia.com'+href);document.querySelector('meta[property="og:url"]')?.setAttribute('content','https://katovia.com'+href);document.querySelector('meta[property="og:locale"]')?.setAttribute('content',locale==='en'?'en_US':'tr_TR');}}
  else {storage.set('locale',locale);location.assign(button.dataset.localeHref||'/');}
}));
let disposeNav=mountNavigation(),disposeShares=mountPageShares(),disposeLibrary=mountLibrary(),disposeActions=mountPlatformActions(),daily=mountDaily();
let duel,activity,forge,activityController;
function mountAsync(){const controller=new AbortController();activityController=controller;for(const [mount,assign] of [[mountDuel,value=>{duel=value;}],[mountActivities,value=>{activity=value;}],[mountForge,value=>{forge=value;}]])void mount(document,{signal:controller.signal}).then(value=>{if(!controller.signal.aborted)assign(value);else value?.dispose();}).catch(()=>{if(controller.signal.aborted)return;const host=document.querySelector('[data-forge-status]')||document.querySelector('[data-experience]');if(host){const message=document.createElement('p');message.textContent=i18n.t('error.retry');host.append(message);}});}
mountAsync();
track(body.dataset.page==='home'?'home_view':'page_view',{route_key:body.dataset.page,app_version:'1_0_0'});
window.addEventListener('pagehide',()=>{activityController.abort();forge?.dispose();duel?.dispose();activity?.dispose();daily?.dispose();disposeNav();disposeShares();disposeLibrary();disposeActions();});
window.addEventListener('pageshow',event=>{if(event.persisted){disposeNav=mountNavigation();disposeShares=mountPageShares();disposeLibrary=mountLibrary();disposeActions=mountPlatformActions();daily=mountDaily();mountAsync();}});

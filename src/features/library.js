import { i18n } from '../i18n/index.js';

const normalize=(value,locale)=>value.toLocaleLowerCase(locale).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export function mountLibrary(root=document) {
  const host=root.querySelector('[data-library]');if(!host)return ()=>{};
  const input=host.querySelector('[data-game-search]'),category=host.querySelector('[data-category-filter]'),sort=host.querySelector('[data-sort-games]'),grid=host.querySelector('[data-library-grid]'),count=host.querySelector('[data-result-count]'),empty=host.querySelector('[data-library-empty]');
  const cards=[...grid.querySelectorAll('[data-card-id]')],params=new URL(location.href).searchParams;
  input.value=params.get('q')?.slice(0,100)||'';
  if(params.has('category')&&[...category.options].some(option=>option.value===params.get('category')))category.value=params.get('category');
  if([...sort.options].some(option=>option.value===params.get('sort')))sort.value=params.get('sort');
  const render=(updateUrl=true)=>{
    const locale=i18n.locale,query=normalize(input.value.trim(),locale);let visible=0;
    const sorted=[...cards].sort((a,b)=>sort.value==='popular'?Number(a.dataset.popularRank)-Number(b.dataset.popularRank):sort.value==='newest'?b.dataset.added.localeCompare(a.dataset.added)||Number(a.dataset.rank)-Number(b.dataset.rank):sort.value==='az'?a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent,locale):Number(a.dataset.rank)-Number(b.dataset.rank));
    for(const card of sorted){const show=(!category.value||card.dataset.categories.split(' ').includes(category.value))&&(!query||normalize(card.dataset.search,locale).includes(query));card.hidden=!show;if(show)visible++;grid.append(card);}
    count.textContent=i18n.t('platform.results',{count:visible});empty.hidden=visible>0;
    if(updateUrl){const url=new URL(location.href);for(const [key,value] of [['q',input.value.trim()],['category',category.value],['sort',sort.value==='featured'?'':sort.value]]){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);}history.replaceState(null,'',url);}
  };
  const onInput=()=>render(),onSubmit=event=>{event.preventDefault();render();},onReset=()=>{input.value='';category.value='';sort.value='featured';render();input.focus();};
  input.addEventListener('input',onInput);category.addEventListener('change',onInput);sort.addEventListener('change',onInput);host.querySelector('form').addEventListener('submit',onSubmit);host.querySelector('[data-clear-filters]').addEventListener('click',onReset);
  const unsubscribe=i18n.subscribe(()=>render(false));render(false);
  return ()=>{input.removeEventListener('input',onInput);category.removeEventListener('change',onInput);sort.removeEventListener('change',onInput);host.querySelector('form').removeEventListener('submit',onSubmit);host.querySelector('[data-clear-filters]').removeEventListener('click',onReset);unsubscribe();};
}
export function mountPlatformActions(root=document) {
  const removers=[];
  let routes=[];try{routes=JSON.parse(root.body.dataset.randomPool||'[]');}catch{}
  for(const link of root.querySelectorAll('[data-random-game]')){const onClick=()=>{const candidates=routes.filter(route=>route!==location.pathname);const target=candidates[Math.floor(Math.random()*candidates.length)];if(target)link.href=target;};link.addEventListener('click',onClick);removers.push(()=>link.removeEventListener('click',onClick));}
  const player=root.querySelector('[data-game-player]'),button=root.querySelector('[data-fullscreen]');
  if(player&&button){const onClick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await player.requestFullscreen();}catch{const status=root.querySelector('[data-player-status]');if(status)status.textContent=i18n.t('platform.feedbackFullscreen');}};button.addEventListener('click',onClick);removers.push(()=>button.removeEventListener('click',onClick));}
  return ()=>removers.forEach(remove=>remove());
}

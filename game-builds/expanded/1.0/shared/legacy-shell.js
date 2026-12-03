(function(){
'use strict';
const lang=document.documentElement.lang==='tr'?'tr':'en',T=(en,tr)=>lang==='tr'?tr:en;
const id=document.documentElement.dataset.expandedId,prefix='katovia.expanded.slots.'+id;
const storage=Storage.prototype,rawSet=storage.setItem,rawGet=storage.getItem;
let failed=false,restoring=false,status,slots=[];const memory=new Map();
function report(en,tr){if(status)status.textContent=T(en,tr)}
function read(key,fallback){try{return JSON.parse(rawGet.call(localStorage,key))??fallback}catch{failed=true;return fallback}}
slots=read(prefix,[]);if(!Array.isArray(slots))slots=[];
const supported={ 'box-puzzle':['katovia.boxpuzzle.v1'],'bridges-puzzle':['katovia.bridges.v1'],'laser-reflection-puzzle':['katovia.laser-reflection.v1'],'lighthouse-rescue':['katovia.lighthouse.watch.v2','katovia.lighthouse.night'],'loop-puzzle':['katovia.loop.v1'],'minesweeper':['katovia.minefield.v1'],'nonogram':['kng-state','kng-gallery'],'number-merge':['katovia.numbermerge.v1'],'sliding-puzzle':['katovia.sliding.v1'],'sudoku':['katovia.sudoku.state.v1','katovia.sudoku.stats.v1'],'word-search':['katovia-ws-game-en','katovia-ws-game-tr']};
const keys=supported[id]||[];
const identity=v=>JSON.stringify([v.game?.initial??v.game?.seed??v.g?.seed??v.p?.seed??v.seed??v.state?.initial??v.puzzle??v.active?.seed??v.active?.level??null,v.game?.n??v.n??v.state?.n??v.g?.w,v.day??v.game?.date??v.g?.day??v.state?.day]);
function snapshot(){const data={};for(const key of keys){let value=memory.get(key)??null;try{value=rawGet.call(localStorage,key)??value}catch{}if(value!==null)data[key]=JSON.parse(value)}return {...data,...window.KatoviaLegacy?.exportData?.()}}
function remember(data,label){if(!Object.keys(data).length)return;slots.unshift({time:new Date().toISOString(),label,data});slots=slots.slice(0,16);rawSet.call(localStorage,prefix,JSON.stringify(slots));refreshSlots()}
storage.setItem=function(key,value){
 memory.set(key,String(value));
 try{if(!restoring&&keys.includes(key)){const old=rawGet.call(this,key);if(old){const before=JSON.parse(old),after=JSON.parse(value);if(identity(before)!==identity(after))remember({...snapshot(),[key]:before},T('Previous board','Önceki tahta'))}}return rawSet.call(this,key,value)}
 catch(e){failed=true;report('Storage is unavailable. Keep this tab open and export a backup.','Depolama kullanılamıyor. Sekmeyi açık tut ve yedek dışa aktar.');throw e}
};
let slotSelect;
function refreshSlots(){if(!slotSelect)return;const selected=slotSelect.value;slotSelect.replaceChildren(new Option(T('Saved sessions','Kayıtlı oturumlar'),''));slots.forEach((s,i)=>slotSelect.add(new Option(s.label+' · '+new Date(s.time).toLocaleString(lang),String(i))));slotSelect.value=selected}
function restore(data){
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('data');
 const entries=Object.entries(data);if(!entries.length||entries.some(([k,v])=>!keys.includes(k)||JSON.stringify(v).length>1500000))throw Error('keys');
 // Validate bounds and avoid replacing a known save with a different structural type.
 for(const [key,value] of entries){const previous=read(key,null);if(previous!==null&&(typeof previous!==typeof value||Array.isArray(previous)!==Array.isArray(value)))throw Error('type');if(value&&typeof value==='object'&&Object.keys(value).length>10000)throw Error('size')}
 remember(snapshot(),T('Before restore','Geri yükleme öncesi'));restoring=true;for(const [k,v]of entries)rawSet.call(localStorage,k,JSON.stringify(v));location.reload();
}
function button(en,tr,fn){const b=document.createElement('button');b.type='button';b.textContent=T(en,tr);b.addEventListener('click',fn);return b}
function download(){try{const contents={schema:2,game:id,time:new Date().toISOString(),data:snapshot(),slots};const url=URL.createObjectURL(new Blob([JSON.stringify(contents,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=id+'-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);report('Backup exported.','Yedek dışa aktarıldı.')}catch{report('Backup could not be read.','Yedek okunamadı.')}}
document.addEventListener('DOMContentLoaded',()=>{
 document.addEventListener('click',e=>{if(window.parent===window||!e.target.closest('#lang'))return;e.preventDefault();e.stopImmediatePropagation();try{for(const[k,v]of Object.entries(snapshot()))rawSet.call(localStorage,k,JSON.stringify(v))}catch{}window.parent.postMessage({type:'katovia-expanded-locale',locale:document.documentElement.lang==='tr'?'en':'tr'},location.origin)},true);
 const bar=document.createElement('section');bar.className='katovia-session';bar.setAttribute('aria-label',T('Session and board controls','Oturum ve tahta kontrolleri'));
 status=document.createElement('p');status.setAttribute('role','status');status.id='session-status';status.textContent=T('Autosave · Daily boards use UTC · The last 16 sessions are kept.','Otomatik kayıt · Günlük tahtalar UTC kullanır · Son 16 oturum saklanır.');
 slotSelect=document.createElement('select');slotSelect.setAttribute('aria-label',T('Saved session','Kayıtlı oturum'));refreshSlots();
 const input=document.createElement('input');input.type='file';input.accept='application/json';input.hidden=true;input.addEventListener('change',async()=>{try{const file=input.files[0];if(!file||file.size>3000000)throw Error('size');const v=JSON.parse(await file.text());if(v.schema!==2||v.game!==id)throw Error('game');restore(v.data)}catch{report('This backup is invalid or belongs to another game.','Bu yedek geçersiz veya başka bir oyuna ait.')}input.value=''});
 bar.append(button('Save session','Oturumu kaydet',()=>{try{remember(snapshot(),T('Manual save','Elle kayıt'));report('Session saved.','Oturum kaydedildi.')}catch{report('Storage is unavailable; export instead.','Depolama kullanılamıyor; dışa aktar.')}}),slotSelect,button('Restore','Geri yükle',()=>{const s=slots[Number(slotSelect.value)];if(slotSelect.value!==''&&s&&confirm(T('Restore this session? Current progress will also be backed up.','Bu oturum yüklensin mi? Mevcut ilerleme de yedeklenecek.')))try{restore(s.data)}catch{report('Restore failed.','Geri yükleme başarısız.')}}),button('Export save','Kaydı dışa aktar',download),button('Import save','Kaydı içe aktar',()=>input.click()),input);
 const board=document.getElementById('board');
 if(board&&!['lighthouse-rescue','number-merge','box-puzzle','sliding-puzzle'].includes(id)){
  let parent=board.parentElement;const pan=document.createElement('div');pan.className='katovia-board-pan';parent.insertBefore(pan,board);pan.append(board);
  const zoom=document.createElement('select');zoom.setAttribute('aria-label',T('Board scale','Tahta ölçeği'));for(const [v,en,tr]of [['fit','Fit board','Tahtayı sığdır'],['touch','Large touch cells','Büyük dokunma hücreleri'],['large','Extra large cells','Çok büyük hücreler']])zoom.add(new Option(T(en,tr),v));zoom.value=innerWidth<700?'touch':'fit';
  const apply=()=>{pan.dataset.zoom=zoom.value;board.style.setProperty('--touch-size',zoom.value==='large'?'48px':'38px');if(window.KatoviaLegacy?.scale)window.KatoviaLegacy.scale(zoom.value);};zoom.addEventListener('change',apply);bar.append(zoom);apply();
  let lastDimension='';new MutationObserver(()=>{const state=window.KatoviaLegacy?.getState?.(),dimension=JSON.stringify([state?.n,state?.w,state?.game?.n,state?.p?.n]);if(dimension!==lastDimension){lastDimension=dimension;apply()}}).observe(board,{childList:true});
  if(['nonogram','minesweeper','word-search'].includes(id)){const move=button('Pan board','Tahtayı kaydır',()=>{const on=pan.classList.toggle('pan-mode');move.setAttribute('aria-pressed',String(on));move.textContent=on?T('Play board','Tahtada oyna'):T('Pan board','Tahtayı kaydır')});move.setAttribute('aria-pressed','false');bar.append(move)}
 }
 bar.append(status);const main=document.querySelector('main')||document.body;main.prepend(bar);
 if(failed)report('Storage is unavailable. Export a backup before closing.','Depolama kullanılamıyor. Kapatmadan önce yedek dışa aktar.');
 let timer;const post=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(parent!==window)parent.postMessage({type:'katovia:expanded-height',height:document.documentElement.scrollHeight},location.origin)},80)};new ResizeObserver(post).observe(document.body);post();
 const target=new URL(document.referrer||location.href);document.querySelectorAll('a[href="/"]').forEach(a=>a.href=target.origin+(lang==='tr'?'/tr/play/':'/play/'));
});
})();

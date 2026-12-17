// Original Katovia browser-local football economy. Credits have no cash value.
export const SAVE_KEY='katovia.sixside-club.v1';
export const ROLES={GK:{en:'Goalkeeper',tr:'Kaleci',short:'GK',color:'#e9bc5c'},DF:{en:'Defender',tr:'Defans',short:'DEF',color:'#6cb9d3'},MF:{en:'Midfielder',tr:'Orta Saha',short:'MID',color:'#8ecb9b'},FW:{en:'Forward',tr:'Forvet',short:'FWD',color:'#e8917f'}};
const powers={GK:[1,3,7,15,30],DF:[1,2,3,4,6,9,13,19,27,40],MF:[1,2,3,4,5,6,7,8,10,12,14,17,20,24,28,33,39,46,54,64],FW:[1,2,3,4,5,7,9,12,16,21,27,35,45,58,75]};
export const CARDS=Object.entries(powers).flatMap(([role,list])=>list.map((power,i)=>({id:role.toLowerCase()+'-'+(i+1),role,power,rank:i+1,tier:power>=30?4:power>=12?3:power>=5?2:power>=2?1:0,price:Math.round((18+16*power**1.22)*(role==='GK'?1.12:1)/5)*5})));
export const card=id=>CARDS.find(c=>c.id===id);
export const SLOTS=['GK','DF','DF','MF','MF','FW'];
export const DEFAULT_FORMATION=[{x:85,y:310},{x:245,y:185},{x:245,y:435},{x:415,y:190},{x:415,y:430},{x:575,y:310}];
export const clone=x=>JSON.parse(JSON.stringify(x));
export const rating=p=>p.lineup.reduce((s,id)=>s+card(id).power,0)/6;
export const quality=power=>Math.log2(power+1);
export function freshCareer(){return{version:1,coins:0,owned:{'gk-1':1,'df-1':2,'mf-1':2,'fw-1':1},lineup:['gk-1','df-1','df-1','mf-1','mf-1','fw-1'],formation:clone(DEFAULT_FORMATION),matches:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,results:[],pending:null,sound:true};}
const integer=(v,max=1e8)=>Number.isInteger(v)&&v>=0&&v<=max;
export function validateCareer(raw){
 if(raw?.version!==1||!integer(raw.coins)||!raw.owned||typeof raw.owned!=='object'||!Array.isArray(raw.lineup)||raw.lineup.length!==6)throw Error('save');
 const p=freshCareer();p.coins=raw.coins;p.owned={};for(const c of CARDS){if(raw.owned[c.id]!==undefined){if(!integer(raw.owned[c.id],2)||raw.owned[c.id]===0)throw Error('owned');p.owned[c.id]=raw.owned[c.id]}}
 const used={};p.lineup=raw.lineup.map((id,i)=>{const c=card(id);used[id]=(used[id]||0)+1;if(!c||c.role!==SLOTS[i]||used[id]>(p.owned[id]||0))throw Error('lineup');return id});
 if(Array.isArray(raw.formation)&&raw.formation.length===6)p.formation=raw.formation.map((v,i)=>{if(!Number.isFinite(v.x)||!Number.isFinite(v.y)||v.x<55||v.x>(i===0?160:610)||v.y<85||v.y>535)throw Error('formation');return{x:v.x,y:v.y}});
 for(const k of ['matches','wins','draws','losses','goalsFor','goalsAgainst']){if(!integer(raw[k]))throw Error('stats');p[k]=raw[k]}
 if(p.wins+p.draws+p.losses!==p.matches)throw Error('totals');
 p.results=Array.isArray(raw.results)?raw.results.slice(-60).filter(r=>typeof r.id==='string'&&r.id.length<100&&Number.isFinite(Date.parse(r.at))&&integer(r.home,99)&&integer(r.away,99)&&integer(r.reward,10000)).map(r=>({id:r.id,at:r.at,home:r.home,away:r.away,reward:r.reward})):[];
 p.sound=raw.sound!==false;
 if(raw.pending){const m=raw.pending;if(typeof m.id!=='string'||m.id.length>100||!integer(m.seed,4294967295)||!Array.isArray(m.opponent)||m.opponent.length!==6||m.opponent.some((v,i)=>v.role!==SLOTS[i]||!integer(v.power,75)||v.power<1)||!integer(m.level,1000))throw Error('pending');p.pending={id:m.id,seed:m.seed,level:m.level,opponent:m.opponent.map(v=>({role:v.role,power:v.power})),at:typeof m.at==='string'?m.at:new Date().toISOString()};}
 return p;
}
export function buy(p,id){if(p.pending)return{ok:false,reason:'pending'};const c=card(id);if(!c)return{ok:false,reason:'card'};if(p.owned[id])return{ok:false,reason:'owned'};if(p.coins<c.price)return{ok:false,reason:'coins'};
 p.coins-=c.price;p.owned[id]=1;const slots=SLOTS.map((role,i)=>role===c.role?i:-1).filter(i=>i>=0),weak=slots.reduce((a,b)=>card(p.lineup[a]).power<=card(p.lineup[b]).power?a:b);if(c.power>card(p.lineup[weak]).power)p.lineup[weak]=id;return{ok:true};
}
export function equip(p,id,slot){const c=card(id);if(p.pending||!c||SLOTS[slot]!==c.role||!p.owned[id])return false;if(p.lineup[slot]===id)return true;const other=p.lineup.filter((v,i)=>i!==slot&&v===id).length;if(other>=p.owned[id])return false;p.lineup[slot]=id;return true;}
export function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
export function fixture(p,seed,id){const random=rng(seed),level=1+Math.floor(p.wins/6),base=Math.min(48,1+Math.floor((level-1)*1.2));return{id,seed:seed>>>0,level,at:new Date().toISOString(),opponent:SLOTS.map(role=>({role,power:Math.max(1,Math.min(role==='GK'?30:75,base+(base===1?0:Math.floor(random()*Math.max(2,base*.4)))-Math.floor(base*.14)))}))};}
export function finishMatch(p,id,home,away){if(!p.pending||typeof id!=='string'||p.pending.id!==id||!integer(home,99)||!integer(away,99)||p.results.some(r=>r.id===id))return null;const level=p.pending.level,win=home>away,draw=home===away,reward=win?60+8*(level-1):draw?18+3*(level-1):6+level-1;
 p.coins=Math.min(1e8,p.coins+reward);p.matches++;p[win?'wins':draw?'draws':'losses']++;p.goalsFor+=home;p.goalsAgainst+=away;const result={id,at:new Date().toISOString(),home,away,reward};p.results.push(result);p.results=p.results.slice(-60);p.pending=null;return result;
}

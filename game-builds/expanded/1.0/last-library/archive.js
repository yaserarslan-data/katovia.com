import {clone,rng,finite} from '../shared/model.js';
import {works} from './content/works.js';
export {works};
export function fresh(){return{schema:2,money:160,day:1,rooms:1,owned:{},read:[],links:[],requests:[],daily:'',energy:5,notes:{},bookmarks:[],history:[]};}
export const restored=s=>Object.values(s.owned).filter(v=>v===3).length;
export const unlocked=(s,region)=>region===0||restored(s)>=region*5||s.links.some(edge=>{const id=typeof edge==='string'?+edge.split(':')[1]:edge;return works[id]?.region===region;})||Object.keys(s.owned).some(id=>works[id]?.region===region);
export function search(s,region,seed=Date.now()){if(!unlocked(s,region)||s.energy<1||s.money<10)return null;const pool=works.filter(b=>b.region===region&&!Object.hasOwn(s.owned,b.id));if(!pool.length)return null;const b=pool[Math.floor(rng(seed)()*pool.length)];s.energy--;s.money-=10;s.owned[b.id]=0;s.history.unshift({day:s.day,action:'recover',id:b.id});s.history=s.history.slice(0,100);return b.id;}
export function restore(s,id){if(!Object.hasOwn(s.owned,id)||s.owned[id]>=3)return false;const cost=[5,8,12][s.owned[id]];if(s.money<cost)return false;s.money-=cost;s.owned[id]++;if(s.owned[id]===3)s.money+=20+Math.floor(id/20)*5;return true;}
export function read(s,id){if(s.owned[id]!==3)return false;if(!s.read.includes(id)){s.read.push(id);s.money+=12;}return true;}
export function connect(s,from,to){const edge=from+':'+to;if(!s.read.includes(from)||s.links.includes(edge)||!works[from]?.links.some(link=>link.id===to))return false;s.links.push(edge);s.money+=15;return true;}
export function request(s,id,target){if(s.requests.includes(id)||!s.read.includes(id)||!s.read.includes(target)||!works[id]?.links.some(l=>l.id===target))return false;s.requests.push(id);s.money+=35+Math.floor(id/20)*15;return true;}
export function nextDay(s){s.day++;s.energy=5+s.rooms;s.money+=20+s.rooms*5;return s;}
export function upgrade(s){const cost=s.rooms*65;if(s.rooms>=8||s.money<cost||restored(s)<s.rooms*3)return false;s.money-=cost;s.rooms++;return true;}
export function daily(s,day){if(s.daily===day)return false;s.daily=day;s.money+=40;return true;}
export function migrate(old){if(old?.schema===2)return old;const s=fresh();if(!old)return s;for(const k of ['money','day','rooms','owned','read','links','requests','daily','energy'])if(old[k]!==undefined)s[k]=clone(old[k]);s.legacy=clone(old);return s;}
export function validate(s){return s?.schema===2&&finite(s.money,0,1e9)&&finite(s.day,1,1e8)&&finite(s.rooms,1,8)&&finite(s.energy,0,100)&&s.owned&&Object.entries(s.owned).every(([id,v])=>Number.isInteger(+id)&&+id>=0&&+id<100&&[0,1,2,3].includes(v))&&Array.isArray(s.read)&&s.read.every(id=>Number.isInteger(id)&&id>=0&&id<100)&&Array.isArray(s.links)&&Array.isArray(s.requests);}

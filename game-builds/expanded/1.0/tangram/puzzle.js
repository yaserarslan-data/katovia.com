import {clone,utcDay,hash,finite} from '../shared/model.js';
import {parts,targets} from './shapes.js';
import {transform,coverage,nearestVertexSnap,polygonArea,intersection} from '../shared/geometry.js';
export {parts,targets};
export const tray=[[2.4,12.5],[7,12.5],[10.2,12.3],[1.8,15.4],[4.3,15.4],[7.2,15.4],[10.2,15.4]];
export const shape=pose=>({x:pose[0],y:pose[1],rotation:pose[2],flip:pose[3]});
export const targetPolygons=level=>parts.map((p,i)=>transform(p,shape(targets[level][i])));
export const piecePolygons=state=>parts.map((p,i)=>transform(p,state[i]));
export function check(level,state){return coverage(piecePolygons(state),targetPolygons(level));}
export function targetIntegrity(){return targets.every((_,level)=>{const polygons=targetPolygons(level);for(let i=0;i<7;i++)for(let j=0;j<i;j++)if(polygonArea(intersection(polygons[i],polygons[j]))>1e-5)return false;return true;});}
export function fresh(){return{schema:2,level:0,daily:false,day:null,mode:'guide',games:{},done:{},active:createGame(0)};}
export function createGame(level){return{pieces:tray.map(([x,y],i)=>({x,y,rotation:(i+level)%4*90,flip:false})),elapsed:0,hints:0,finished:false};}
export const key=s=>s.daily?'daily:'+s.day:'level:'+s.level;
export function switchGame(s,level,daily=false,day=utcDay()){s.games[key(s)]=clone(s.active);s.daily=daily;s.day=daily?day:null;s.level=daily?hash(day)%targets.length:(level+targets.length)%targets.length;s.active=s.games[key(s)]?clone(s.games[key(s)]):createGame(s.level);return s;}
export function move(s,id,pose,{snap=true}={}){if(!Number.isInteger(id)||id<0||id>=7||!finite(pose.x,-3,15)||!finite(pose.y,-3,20)||!finite(pose.rotation,-1080,1080))return false;s.active.pieces[id]={x:pose.x,y:pose.y,rotation:(pose.rotation+3600)%360,flip:!!pose.flip};if(snap){const p=s.active.pieces[id],offset=nearestVertexSnap(transform(parts[id],p),targetPolygons(s.level));if(offset){p.x+=offset.dx;p.y+=offset.dy;}}const result=check(s.level,s.active.pieces);s.active.finished=result.valid;if(result.valid){s.done[key(s)]={elapsed:s.active.elapsed,hints:s.active.hints,pieces:clone(s.active.pieces)};}return result;}
export function migrate(old){if(old?.schema===2)return old;const s=fresh();if(!old)return s;s.mode=old.mode||'guide';s.level=old.last?.level||0;s.daily=!!old.last?.daily;s.day=s.daily?utcDay():null;s.done=clone(old.done||{});for(const[id,game]of Object.entries(old.games||{})){if(game.state?.length!==7)continue;s.games[id]={pieces:game.state.map(p=>shape(p)),elapsed:game.elapsed||0,hints:game.hints||0,finished:!!game.finished};}s.active=s.games[key(s)]?clone(s.games[key(s)]):createGame(s.level);s.legacy=clone(old);return s;}
export function validate(s){return s?.schema===2&&Number.isInteger(s.level)&&s.level>=0&&s.level<16&&Array.isArray(s.active?.pieces)&&s.active.pieces.length===7&&s.active.pieces.every(p=>finite(p.x,-3,15)&&finite(p.y,-3,20)&&finite(p.rotation,0,360)&&typeof p.flip==='boolean')&&finite(s.active.elapsed,0,1e9)&&s.games&&typeof s.games==='object';}

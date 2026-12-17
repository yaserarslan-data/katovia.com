// All creatures, scenery and effects are original procedural Katovia artwork.
import {TYPES,TERRAIN,W,H} from './model.js';
export const COLORS=[{ink:'#153e43',shell:'#81c5af',light:'#c1f7cc',metal:'#c3a775',dark:'#285860'},{ink:'#743b30',shell:'#ecaa76',light:'#ffe7a6',metal:'#a2784f',dark:'#9d5540'}];
const ellipse=(c,x,y,rx,ry,color)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);c.fillStyle=color;c.fill()};
const line=(c,points,color,width=2)=>{c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke()};
const shape=(c,points,fill,stroke)=>{c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}};
function bolt(c,x,y,r=2){ellipse(c,x,y,r,r,'#c6a369');line(c,[[x-r*.5,y],[x+r*.5,y]],'#694c36',.8)}
export function creature(c,u,time=0,{idle=false,selected=false}={}){
 const p=COLORS[u.team],phase=time*(u.moving?12:3)+(u.phase||u.x*.02),breathe=Math.sin(phase)*.9,flying=TYPES[u.type].flying,hop=u.moving?Math.abs(Math.sin(phase))*2:0;
 c.save();c.globalAlpha=u.dead?Math.max(0,1-(time-(u.fall||0))/1):1;
 ellipse(c,0,12+(flying?12:0),u.r*.9,5,'#17363c28');if(selected){c.setLineDash([4,4]);c.strokeStyle=p.dark;c.lineWidth=2;c.beginPath();c.ellipse(0,7,u.r+9,u.r*.55+5,0,0,Math.PI*2);c.stroke();c.setLineDash([])}
 c.translate(0,breathe-hop-(flying?9+Math.sin(phase*1.7)*3:0));
 if(u.dead){c.rotate(.9);c.scale(.8,.8)}
 const facing=Math.cos(u.angle||0)>=0?1:-1;c.scale(facing,1);
 // Independent articulated legs, antennae and crank move around the body.
 if(!flying){for(const side of [-1,1])for(let i=0;i<2;i++){const x=-12+i*21,y=8,wave=Math.sin(phase+i*2+side)* (u.moving?6:1);line(c,[[x,y],[x+side*7+wave,17],[x+side*12+wave,20]],p.ink,4);ellipse(c,x+side*12+wave,20,5,2.5,p.metal);}}
 const crank=Math.sin(phase*.6)*4;line(c,[[-17,-5],[-27,-5],[-27,-14+crank],[-32,-14+crank]],p.metal,3);ellipse(c,-32,-14+crank,3,3,p.ink);
 if(u.type==='keeper'){
  const g=c.createLinearGradient(0,-23,0,16);g.addColorStop(0,p.light);g.addColorStop(.5,p.shell);g.addColorStop(1,p.dark);ellipse(c,-2,-2,26,22,g);shape(c,[[-25,-10],[-18,-25],[10,-26],[22,-11]],'#98774f',p.ink);for(let i=-15;i<17;i+=8)line(c,[[i,-23],[i-4,-11]],'#d7bf85',1.5);
  ellipse(c,8,0,11,12,p.ink);ellipse(c,11,-2,8,8,'#f5e6c4');ellipse(c,14,-3,2.3,3,p.dark);shape(c,[[20,1],[34,5],[28,11],[18,10]],p.metal,p.ink);line(c,[[-10,-12],[-11,13]],'#e1d5a3',2);bolt(c,-17,1);bolt(c,0,-18);
 }else if(u.type==='strider'){
  ellipse(c,-2,0,19,13,p.ink);ellipse(c,0,-3,15,10,p.shell);shape(c,[[-10,-10],[-14,-26],[-3,-21],[0,-12]],'#72976b',p.ink);shape(c,[[0,-11],[7,-30],[15,-24],[9,-9]],p.light,p.ink);ellipse(c,15,0,9,9,'#e8d6ae');ellipse(c,19,-2,2.5,3,p.dark);line(c,[[15,7],[26,12],[36,3-(u.recoil||0)*25]],p.metal,4);shape(c,[[34,4],[41,-9],[43,7]],'#deead8',p.ink);bolt(c,-7,0);
 }else if(u.type==='moth'){
  const flap=.35+.65*Math.abs(Math.sin(phase*2.4));for(const side of [-1,1]){c.save();c.rotate(side*.15);ellipse(c,-4,side*14,26,6+flap*10,'#f1ecc0a8');line(c,[[-20,side*17],[7,side*6]],p.metal,1.5);line(c,[[-14,side*9],[-3,side*21]],p.metal,1);c.restore()}
  ellipse(c,2,0,19,10,p.ink);ellipse(c,-3,0,11,8,p.light);c.shadowBlur=12;c.shadowColor=p.light;ellipse(c,-3,0,5,5,'#fff6bf');c.shadowBlur=0;ellipse(c,17,0,8,8,p.shell);ellipse(c,21,-2,2.5,2.5,p.ink);for(const s of [-1,1])line(c,[[18,-5],[23+s*6,-17],[27+s*6,-15]],p.metal,1.5);
 }else if(u.type==='reed'){
  ellipse(c,-4,2,18,14,p.dark);ellipse(c,-6,-2,15,12,p.shell);for(let i=-15;i<9;i+=6)line(c,[[i,-8],[i+5,9]],p.metal,1.5);ellipse(c,12,-2,10,10,'#e8d7b3');ellipse(c,16,-4,3,3,p.ink);line(c,[[7,5],[22,6],[40,-9]],p.ink,5);line(c,[[26,-2],[43,-12]],p.metal,3);shape(c,[[37,-17],[46,-16],[43,-8]],p.light,p.ink);line(c,[[-10,-13],[-10,-27],[-2,-31],[1,-24]],p.metal,2);bolt(c,-6,1);
 }else if(u.type==='bell'){
  shape(c,[[-26,12],[-20,-15],[0,-30],[20,-15],[27,12]],p.ink);const g=c.createLinearGradient(-20,0,22,0);g.addColorStop(0,'#94734c');g.addColorStop(.45,'#ecd79a');g.addColorStop(1,'#a27b4e');shape(c,[[-22,9],[-16,-14],[0,-25],[17,-13],[23,9]],g);line(c,[[-23,9],[24,9]],p.dark,5);ellipse(c,1,-1,10,12,p.shell);ellipse(c,6,-3,3,3,p.ink);ellipse(c,0,-29,6,4,p.metal);bolt(c,-12,-6);bolt(c,14,3);
 }else{
  for(const s of [-1,1]){line(c,[[-10,0],[-19,s*12],[-30,s*(12+Math.sin(phase*2)*4)]],p.metal,2);ellipse(c,-30,s*13,7,3,'#e6edb0b0')}
  ellipse(c,0,0,16,13,p.ink);ellipse(c,0,-2,13,11,'#eee6ce');line(c,[[-7,-8],[5,4]],p.shell,3);line(c,[[6,-8],[-5,4]],p.shell,3);ellipse(c,11,-3,5,6,p.shell);ellipse(c,13,-4,2,2,p.ink);line(c,[[6,8],[24,14],[29,7]],p.metal,2);ellipse(c,28,5,3,3,p.light);
 }
 if(u.hit>0){c.globalCompositeOperation='screen';ellipse(c,0,-2,u.r*.7,u.r*.6,'#fff6cb99')}
 c.restore();
 if(!idle&&!u.dead&&u.hp<u.maxHP){const width=u.r*1.7;c.fillStyle='#213c3e';c.beginPath();c.roundRect(-width/2,-u.r-17,width,4,2);c.fill();c.fillStyle=u.hp/u.maxHP<.3?'#e48667':p.shell;c.beginPath();c.roundRect(-width/2,-u.r-17,width*u.hp/u.maxHP,4,2);c.fill()}
}
export function terrain(c,t,time){const p=TERRAIN[t.type];c.save();c.translate(t.x,t.y);ellipse(c,0,14,p.r*1.1,p.r*.42,'#294c4928');
 if(t.type==='rock'){shape(c,[[-42,8],[-31,-26],[-7,-38],[26,-22],[42,12],[13,32],[-22,27]],'#8baba5','#607f7a');shape(c,[[-31,-26],[-7,-38],[7,-6],[-19,9],[-42,8]],'#b6ccc0');shape(c,[[7,-6],[26,-22],[42,12],[13,32]],'#78988f');line(c,[[-20,-14],[-10,-20],[1,-11]],'#d5e1c5',2);ellipse(c,-17,20,15,4,'#8b9a5c');}
 if(t.type==='hedge'){for(let i=-2;i<=2;i++){const x=i*13;line(c,[[x-5,23],[x+6,0],[x-3,-29]],'#755e42',9);line(c,[[x+6,0],[x+18,-14]],'#a18753',4);ellipse(c,x-5,-23,13,6,'#668772');ellipse(c,x+11,-9,11,5,'#a6bc83')}line(c,[[-37,22],[37,22]],'#b69b6c',3);}
 if(t.type==='spring'){const g=c.createRadialGradient(0,0,4,0,0,p.r);g.addColorStop(0,'#d8f3c966');g.addColorStop(1,'#86c6bb00');ellipse(c,0,0,p.r,p.r*.7,g);for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,-i*7,20+i*12,6+i*4,Math.sin(time*.6+i)*.2,0,Math.PI*1.7);c.strokeStyle='#74b4a280';c.lineWidth=2;c.stroke()}shape(c,[[-8,12],[-6,-13],[1,-25],[9,-9],[8,13]],'#c8dbc2','#789c8d');}
 c.restore();}
export function ground(c,time,mode){
 const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#dbe9df');sky.addColorStop(1,'#f4e9cf');c.fillStyle=sky;c.fillRect(0,0,W,H);
 for(let i=0;i<9;i++){const x=(i*173+time*2)%1450-100,y=70+i%3*230;c.fillStyle='#ffffff3b';c.beginPath();c.ellipse(x,y,140,23,0,0,Math.PI*2);c.fill()}
 // A cutaway floating workshop island, with a warm paper play surface.
 c.save();c.beginPath();c.roundRect(39,59,W-78,H-110,70);c.shadowColor='#31565132';c.shadowBlur=35;c.shadowOffsetY=20;c.fillStyle='#7d9d8d';c.fill();c.shadowBlur=0;c.shadowOffsetY=0;c.beginPath();c.roundRect(35,44,W-70,H-110,68);const g=c.createLinearGradient(0,50,0,H);g.addColorStop(0,'#f8f0d8');g.addColorStop(1,'#dddfb8');c.fillStyle=g;c.fill();c.strokeStyle='#b9c8a4';c.lineWidth=3;c.stroke();c.clip();
 c.strokeStyle='#b3b78e22';c.lineWidth=1;for(let x=50;x<W;x+=50)line(c,[[x,40],[x,H-30]],'#9caa9120',1);for(let y=50;y<H;y+=50)line(c,[[30,y],[W-30,y]],'#9caa9120',1);
 for(let i=0;i<160;i++){const x=55+(i*179.7)%(W-110),y=65+(i*91.31)%(H-130);ellipse(c,x,y,1+(i%3),.7,'#8b936b20')}
 if(mode==='build'){c.setLineDash([7,10]);line(c,[[600,80],[600,720]],'#668d7d45',2);c.setLineDash([])}
 for(let i=0;i<32;i++){const x=55+(i*137)%(W-110),y=i%2?66:H-89;line(c,[[x,y+7],[x-3,y-4],[x+2,y+2],[x+6,y-8]],'#9da66c',2)}c.restore();
 for(const[x,y]of [[70,70],[W-70,70],[70,H-100],[W-70,H-100]]){ellipse(c,x,y,7,7,'#b7a177');bolt(c,x,y,4)}
}
export function paint(c,scene,battle,time,{selected,selection,mode='build',sx=1,sy=1,ghost}={}){
 ground(c,time,mode);for(const t of scene.terrain)terrain(c,t,time);
 const list=battle?battle.units.filter(u=>!u.dead||time-u.fall<1):scene.units.map((u,i)=>({...u,...TYPES[u.type],id:i,phase:i*2.39}));
 for(const u of [...list].sort((a,b)=>a.y-b.y)){c.save();c.translate(u.x,u.y);const k=Math.max(.58,Math.min(sx,sy));c.scale(k/sx,k/sy);creature(c,u,time,{idle:!battle,selected:selection?.kind==='unit'&&selection.index===u.id});c.restore()}
 if(selection?.kind==='terrain'&&scene.terrain[selection.index]){const t=scene.terrain[selection.index];c.strokeStyle='#365c56';c.setLineDash([5,6]);c.beginPath();c.arc(t.x,t.y,TERRAIN[t.type].r+10,0,Math.PI*2);c.stroke();c.setLineDash([])}
 if(battle){for(const p of battle.shots){const color=COLORS[p.team].dark;c.save();c.translate(p.x,p.y);c.shadowBlur=12;c.shadowColor=COLORS[p.team].light;if(p.splash){ellipse(c,0,0,7,7,'#d1b676');line(c,[[-5,-2],[5,2]],color,2)}else{ellipse(c,0,0,4,4,COLORS[p.team].light);c.strokeStyle=color;c.stroke()}c.restore()}
  for(const e of battle.effects){const age=1-e.life/e.max,p=COLORS[e.team];c.save();c.globalAlpha=1-age;c.translate(e.x,e.y);if(e.kind==='ring'){c.strokeStyle=p.dark;c.lineWidth=5*(1-age);c.beginPath();c.arc(0,0,age*76,0,Math.PI*2);c.stroke()}else if(e.kind==='heal'){line(c,[[-7,-16-age*20],[7,-16-age*20]],'#50998b',4);line(c,[[0,-23-age*20],[0,-9-age*20]],'#50998b',4)}else for(let i=0;i<7;i++){const a=i*Math.PI*2/7,r=age*(e.kind==='burst'?42:22);ellipse(c,Math.cos(a)*r,Math.sin(a)*r-age*10,4*(1-age)+1,3,p.metal)}c.restore()}}
 if(ghost){c.save();c.globalAlpha=.4;c.translate(ghost.x,ghost.y);if(TYPES[ghost.type]){const k=Math.max(.58,Math.min(sx,sy));c.scale(k/sx,k/sy);creature(c,{...ghost,...TYPES[ghost.type]},time,{idle:true})}c.restore()}
}
export function icon(canvas,type,team=0){const c=canvas.getContext('2d');c.clearRect(0,0,96,76);c.save();c.translate(48,39);c.scale(1.05,1.05);if(TYPES[type])creature(c,{type,team,...TYPES[type],x:0,angle:0},0,{idle:true});else{c.scale(.7,.7);terrain(c,{type,x:0,y:0},0)}c.restore();}

// Original Katovia simulation. World coordinates are independent of the viewport.
export const W=1200,H=800,LIMIT=80;
export const TYPES={
 strider:{en:'Sprig Strider',tr:'Filiz Koşucu',role:['Fast melee','Çevik yakın dövüş'],cost:2,hp:78,speed:80,range:37,damage:14,cool:.7,r:17},
 keeper:{en:'Acorn Keeper',tr:'Palamut Bekçi',role:['Armoured guardian','Zırhlı koruyucu'],cost:4,hp:245,speed:35,range:43,damage:24,cool:1.3,r:25,armor:.3},
 moth:{en:'Lantern Moth',tr:'Fener Güvesi',role:['Flying light bolts','Uçan ışık atışları'],cost:3,hp:65,speed:65,range:180,damage:12,cool:1.1,r:19,flying:true},
 reed:{en:'Reed Weaver',tr:'Kamış Dokuyucu',role:['Long-range needles','Uzun menzilli iğneler'],cost:3,hp:64,speed:43,range:240,damage:21,cool:1.65,r:19},
 bell:{en:'Bellback',tr:'Çan Sırtlı',role:['Area shockwaves','Alan etkili şok dalgası'],cost:5,hp:135,speed:30,range:195,damage:25,cool:2.5,r:25,splash:70},
 stitch:{en:'Stitch Sprite',tr:'Dikiş Perisi',role:['Repairs nearby allies','Yakın dostlarını onarır'],cost:3,hp:75,speed:57,range:120,damage:7,cool:1.1,r:17,flying:true,heal:17}
};
export const TERRAIN={rock:{en:'Boulder',tr:'Kaya',r:42,solid:true},hedge:{en:'Root wall',tr:'Kök siperi',r:35,solid:true},spring:{en:'Windwell',tr:'Rüzgâr kuyusu',r:65,solid:false}};
export const clone=x=>JSON.parse(JSON.stringify(x));
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function validScene(raw){
 if(raw?.version!==1||!Array.isArray(raw.units)||!Array.isArray(raw.terrain)||raw.units.length>LIMIT||raw.terrain.length>26)throw Error('scene');
 const position=p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=55&&p.x<=W-55&&p.y>=65&&p.y<=H-65;
 const units=raw.units.map(u=>{if(!TYPES[u.type]||![0,1].includes(u.team)||!position(u))throw Error('unit');return{type:u.type,team:u.team,x:u.x,y:u.y,angle:Number.isFinite(u.angle)?u.angle:0}});
 const terrain=raw.terrain.map(t=>{if(!TERRAIN[t.type]||!position(t))throw Error('terrain');return{type:t.type,x:t.x,y:t.y}});
 return{version:1,units,terrain};
}
const unit=(type,team,x,y)=>({type,team,x,y,angle:team?Math.PI:0});
const stone=(x,y,type='rock')=>({type,x,y});
export function starter(){return{version:1,units:[unit('keeper',0,260,350),unit('strider',0,210,440),unit('moth',0,180,280),unit('keeper',1,940,350),unit('strider',1,990,440),unit('reed',1,1010,280)],terrain:[stone(580,275),stone(620,520),stone(600,390,'spring')]};}
export const MISSIONS=[
 {en:'The first crossing',tr:'İlk geçit',hint:['Protect ranged units with a guardian.','Menzilli canlıları bir bekçiyle koru.'],budget:10,enemy:[unit('strider',1,920,290),unit('strider',1,950,390),unit('keeper',1,870,485)],terrain:[stone(600,230),stone(600,565)]},
 {en:'Needles in the reeds',tr:'Kamıştaki iğneler',hint:['Flying units can cross root walls.','Uçan canlılar kök siperlerini aşar.'],budget:13,enemy:[unit('reed',1,930,270),unit('reed',1,930,450),unit('keeper',1,800,360)],terrain:[stone(660,250,'hedge'),stone(660,340,'hedge'),stone(660,430,'hedge'),stone(660,520,'hedge')]},
 {en:'The repair circle',tr:'Onarım çemberi',hint:['A sprite can keep your front line alive.','Bir peri ön saflarını ayakta tutabilir.'],budget:15,enemy:[unit('keeper',1,850,300),unit('keeper',1,850,470),unit('reed',1,1030,390)],terrain:[stone(550,185),stone(620,620),stone(600,400,'spring')]},
 {en:'Lantern weather',tr:'Fener havası',hint:['Spread out against area attacks.','Alan saldırılarına karşı dağınık yerleş.'],budget:17,enemy:[unit('bell',1,920,300),unit('bell',1,920,510),unit('strider',1,810,400),unit('moth',1,1030,400)],terrain:[stone(500,270),stone(710,510)]},
 {en:'The brass orchard',tr:'Pirinç koruluk',hint:['Combine speed, armour and repairs.','Hız, zırh ve onarımı birleştir.'],budget:21,enemy:[unit('keeper',1,820,300),unit('keeper',1,820,500),unit('stitch',1,1000,400),unit('reed',1,1020,260),unit('moth',1,1020,540)],terrain:[stone(570,240),stone(630,570),stone(600,400,'spring')]},
 {en:'Keep the wind alive',tr:'Rüzgârı yaşat',hint:['Build a formation that works around the central wall.','Ortadaki siperi hesaba katarak düzen kur.'],budget:26,enemy:[unit('keeper',1,820,270),unit('strider',1,850,530),unit('strider',1,920,550),unit('bell',1,1000,220),unit('reed',1,1010,440),unit('stitch',1,1050,330),unit('moth',1,970,600)],terrain:[stone(600,310,'hedge'),stone(600,400,'hedge'),stone(600,490,'hedge'),stone(450,170,'spring'),stone(750,630,'spring')]}
];
export function missionScene(index){const m=MISSIONS[index];return{version:1,units:clone(m.enemy),terrain:clone(m.terrain)}}
export function blocked(scene,x,y,r=20){return scene.terrain.some(t=>TERRAIN[t.type].solid&&Math.hypot(x-t.x,y-t.y)<TERRAIN[t.type].r+r)}
export function canPlace(scene,p,type,isTerrain=false,ignore=-1){if(p.x<55||p.x>W-55||p.y<65||p.y>H-65)return false;const def=isTerrain?TERRAIN[type]:TYPES[type];if(!def)return false;
 if(isTerrain)return !scene.terrain.some((t,i)=>i!==ignore&&dist(t,p)<TERRAIN[t.type].r+def.r+12)&&(!def.solid||!scene.units.some(u=>dist(u,p)<def.r+TYPES[u.type].r+8));
 return (def.flying||!blocked(scene,p.x,p.y,def.r+6))&&!scene.units.some((u,i)=>i!==ignore&&dist(u,p)<(TYPES[u.type].r+def.r)*.95);
}
export class Battle{
 constructor(scene){this.scene=clone(scene);this.time=0;this.ended=false;this.winner=null;this.effects=[];this.shots=[];this.events=[];this.units=scene.units.map((u,i)=>({...u,id:i,...TYPES[u.type],maxHP:TYPES[u.type].hp,cd:(i%5)*.11,phase:i*2.39,hit:0,dead:false,path:[],pathTimer:0,kills:0}));}
 living(team){return this.units.filter(u=>!u.dead&&(team===undefined||u.team===team));}
 // A small navigation grid lets ground creatures route around obstacles.
 path(from,to){const size=40,cols=30,rows=20,cell=(x,y)=>clamp(Math.floor(y/size),1,rows-2)*cols+clamp(Math.floor(x/size),1,cols-2),start=cell(from.x,from.y),goal=cell(to.x,to.y),open=[start],prev=new Map(),g=new Map([[start,0]]),seen=new Set();
  let best=start,bestD=Infinity;for(let guard=0;open.length&&guard<580;guard++){let index=0,score=Infinity;for(let i=0;i<open.length;i++){const n=open[i],h=Math.abs(n%cols-goal%cols)+Math.abs(Math.floor(n/cols)-Math.floor(goal/cols)),f=g.get(n)+h;if(f<score){score=f;index=i}}const n=open.splice(index,1)[0];if(seen.has(n))continue;seen.add(n);const d=Math.abs(n%cols-goal%cols)+Math.abs(Math.floor(n/cols)-Math.floor(goal/cols));if(d<bestD){bestD=d;best=n}if(n===goal)break;
   for(const[dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const x=n%cols+dx,y=Math.floor(n/cols)+dy;if(x<1||x>cols-2||y<2||y>rows-3)continue;const next=y*cols+x;if(seen.has(next)||blocked(this.scene,x*size+20,y*size+20,from.r+5))continue;const cost=g.get(n)+1;if(cost<(g.get(next)??Infinity)){g.set(next,cost);prev.set(next,n);open.push(next)}}}
  const route=[];let n=best;for(let guard=0;n!==start&&prev.has(n)&&guard<580;guard++){route.unshift({x:n%cols*size+20,y:Math.floor(n/cols)*size+20});n=prev.get(n)}return route;
 }
 line(a,b){const n=Math.ceil(dist(a,b)/22);for(let i=1;i<n;i++)if(blocked(this.scene,a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,2))return false;return true;}
 hurt(u,amount,attacker){if(u.dead)return;u.hp-=amount*(1-(u.armor||0));u.hit=.2;if(u.hp<=0){u.hp=0;u.dead=true;u.fall=this.time;attacker.kills++;this.effects.push({kind:'burst',x:u.x,y:u.y,team:u.team,life:.75,max:.75});this.events.push({kind:'down',x:u.x,y:u.y});}}
 step(dt){if(this.ended)return;dt=clamp(dt,0,.04);this.time+=dt;this.events=[];this.effects=this.effects.filter(e=>(e.life-=dt)>0);
  for(const p of this.shots){p.age+=dt;const target=this.units[p.target];const dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy);if(d<p.speed*dt+target.r*.5||p.age>2.5){p.done=true;if(!target.dead){if(p.splash){for(const u of this.living(1-p.team))if(dist(u,target)<p.splash)this.hurt(u,p.damage,p.owner);this.effects.push({kind:'ring',x:target.x,y:target.y,team:p.team,life:.55,max:.55});}else this.hurt(target,p.damage,p.owner);this.events.push({kind:'hit',x:target.x,y:target.y,type:p.type});}}else{p.x+=dx/d*p.speed*dt;p.y+=dy/d*p.speed*dt;}}
  this.shots=this.shots.filter(p=>!p.done);
  for(const u of this.living()){u.cd-=dt;u.hit=Math.max(0,u.hit-dt);u.pathTimer-=dt;const enemies=this.living(1-u.team);if(!enemies.length)break;
   let target=enemies.reduce((a,b)=>dist(u,a)<dist(u,b)?a:b),healing=false;
   if(u.heal){const injured=this.living(u.team).filter(a=>a!==u&&a.hp<a.maxHP*.88&&dist(u,a)<250);if(injured.length){target=injured.reduce((a,b)=>a.hp/a.maxHP<b.hp/b.maxHP?a:b);healing=true;}}
   let d=dist(u,target),sight=u.flying||target.flying||this.line(u,target);const reach=healing?u.range:u.range+target.r*.4;
   if(d<=reach&&sight){u.angle=Math.atan2(target.y-u.y,target.x-u.x);u.moving=false;if(u.cd<=0){u.cd=u.cool;u.recoil=.22;if(healing){target.hp=Math.min(target.maxHP,target.hp+u.heal);this.effects.push({kind:'heal',x:target.x,y:target.y,team:u.team,life:.8,max:.8});this.events.push({kind:'heal'});}else if(u.range<60){this.hurt(target,u.damage,u);this.effects.push({kind:'slash',x:target.x,y:target.y,team:u.team,life:.25,max:.25});this.events.push({kind:'hit',type:u.type});}else{this.shots.push({x:u.x,y:u.y,target:target.id,team:u.team,damage:u.damage,splash:u.splash,speed:u.splash?270:460,age:0,owner:u,type:u.type});this.events.push({kind:'shot',type:u.type});}}}
   else{let aim=target;if(!u.flying){if(u.pathTimer<=0){u.path=this.path(u,target);u.pathTimer=.65+(u.id%4)*.07;}while(u.path.length&&dist(u,u.path[0])<23)u.path.shift();if(u.path.length)aim=u.path[0];}
    const a=Math.atan2(aim.y-u.y,aim.x-u.x),bonus=this.scene.terrain.some(t=>t.type==='spring'&&dist(t,u)<TERRAIN.spring.r)?1.4:1;let vx=Math.cos(a)*u.speed*bonus,vy=Math.sin(a)*u.speed*bonus;
    for(const other of this.living()){if(other===u||other.flying!==u.flying)continue;const dd=dist(u,other),min=(u.r+other.r)*.86;if(dd<min&&dd>.1){vx+=(u.x-other.x)/dd*(min-dd)*4;vy+=(u.y-other.y)/dd*(min-dd)*4}}
    const x=clamp(u.x+vx*dt,55,W-55),y=clamp(u.y+vy*dt,65,H-65);if(u.flying||!blocked(this.scene,x,u.y,u.r*.8))u.x=x;if(u.flying||!blocked(this.scene,u.x,y,u.r*.8))u.y=y;u.angle=a;u.moving=true;
   }u.recoil=Math.max(0,(u.recoil||0)-dt);
  }
  const a=this.living(0),b=this.living(1);if(!a.length||!b.length||this.time>=120){this.ended=true;this.winner=!a.length&&!b.length||this.time>=120?null:a.length?0:1;}
 }
}

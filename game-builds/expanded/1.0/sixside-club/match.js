import {quality,rng,clone,DEFAULT_FORMATION} from './career.js';
export const WIDTH=1000,HEIGHT=620,DURATION=60;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const normalize=(x,y)=>{const d=Math.hypot(x,y)||1;return{x:x/d,y:y/d}};
function segmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)}
export class Match{
 constructor(home,formation,opponent,seed){this.random=rng(seed);this.time=0;this.score=[0,0];this.half=1;this.freeze=0;this.finished=false;this.events=[];this.feed=[];this.goalFlash=0;this.stats={passes:[0,0],shots:[0,0],saves:[0,0],possession:[0,0]};this.players=[];
  for(let team=0;team<2;team++)for(let i=0;i<6;i++){const c=(team?opponent:home)[i],base=clone((team?DEFAULT_FORMATION:formation)[i]);if(team)base.x=WIDTH-base.x;this.players.push({id:team*6+i,slot:i,team,role:c.role,power:c.power,q:quality(c.power),base,x:base.x,y:base.y,vx:0,vy:0,angle:team?Math.PI:0,energy:1,decision:0,tackle:0,anim:i*.8});}
  this.ball={x:500,y:310,vx:0,vy:0,owner:null,lastTeam:0,kicker:-1,flight:0,shot:false};this.kickoff(0);
 }
 direction(team){return(team===0?1:-1)*(this.half===1?1:-1)}
 anchor(p){return this.half===1?p.base:{x:WIDTH-p.base.x,y:HEIGHT-p.base.y}}
 owner(){return this.ball.owner===null?null:this.players[this.ball.owner]}
 teammates(team){return this.players.filter(p=>p.team===team)}
 opponents(team){return this.players.filter(p=>p.team!==team)}
 announce(kind,team){this.events.push({kind,team});this.feed.push({kind,team,time:this.time});this.feed=this.feed.slice(-6)}
 kickoff(team){for(const p of this.players){const a=this.anchor(p);p.x=a.x;p.y=a.y;p.vx=p.vy=0;p.decision=.35+this.random()*.4;p.tackle=.4}const striker=this.players[team*6+5],mid=this.players[team*6+3];striker.x=500-this.direction(team)*18;striker.y=310;mid.x=500-this.direction(team)*90;mid.y=355;this.ball={x:striker.x,y:striker.y,vx:0,vy:0,owner:striker.id,lastTeam:team,kicker:-1,flight:0,shot:false};}
 take(p){this.ball.owner=p.id;this.ball.vx=this.ball.vy=0;this.ball.lastTeam=p.team;p.decision=.65+this.random()*.5;this.ball.shot=false;}
 pass(p,target){const error=Math.max(4,22-p.q*2.4),aim={x:target.x+target.vx*.15+(this.random()-.5)*error,y:target.y+target.vy*.15+(this.random()-.5)*error};this.kick(p,aim,330+p.q*18,false);this.stats.passes[p.team]++;this.events.push({kind:'pass',team:p.team});}
 kick(p,target,speed,shot){const n=normalize(target.x-p.x,target.y-p.y);this.ball.x=p.x+n.x*21;this.ball.y=p.y+n.y*21;this.ball.vx=n.x*speed;this.ball.vy=n.y*speed;this.ball.owner=null;this.ball.kicker=p.id;this.ball.lastTeam=p.team;this.ball.flight=0;this.ball.shot=shot;p.decision=.65;}
 shoot(p){const goalX=this.direction(p.team)>0?970:30,d=distance(p,{x:goalX,y:310}),pressure=this.opponents(p.team).filter(o=>distance(o,p)<65).length,error=Math.max(32,105-p.q*10)+(p.role==='FW'?-20:p.role==='DF'?30:0)+pressure*15+d*.045;
  this.kick(p,{x:goalX+this.direction(p.team)*45,y:310+(this.random()-.5)*error*2},500+p.q*25,true);this.stats.shots[p.team]++;this.announce('shot',p.team);
 }
 decide(p){const dir=this.direction(p.team),goal={x:dir>0?970:30,y:310},d=distance(p,goal),nearest=Math.min(...this.opponents(p.team).map(o=>distance(p,o)));
  if(p.role!=='GK'&&d<(p.role==='FW'?410:310)&&p.x*dir>500*dir&&(this.random()<.72||d<190)){this.shoot(p);return}
  const options=this.teammates(p.team).filter(a=>a!==p&&distance(a,p)>55).map(a=>{const progress=(a.x-p.x)*dir,lane=Math.min(...this.opponents(p.team).map(o=>segmentDistance(o,p,a))),space=Math.min(...this.opponents(p.team).map(o=>distance(o,a)));return{p:a,score:progress*.5+Math.min(lane,100)*1.2+space*.25-distance(a,p)*.13+(a.role==='GK'?-120:a.role==='FW'?45:0)+this.random()*28}}).sort((a,b)=>b.score-a.score);
  if(options.length&&(p.role==='GK'||nearest<55&&this.random()<.55||options[0].score>115&&this.random()<.55)){this.pass(p,options[0].p);return}p.decision=.5+this.random()*.55;
 }
 restart(team,kind='restart'){const gk=this.players[team*6];this.take(gk);this.ball.x=gk.x;this.ball.y=gk.y;this.freeze=.35;this.announce(kind,team);}
 step(dt){if(this.finished)return;dt=clamp(dt,0,.025);this.events=[];this.goalFlash=Math.max(0,this.goalFlash-dt);if(this.freeze>0){this.freeze-=dt;return}
  const was=this.time;this.time+=dt;if(was<DURATION/2&&this.time>=DURATION/2){this.half=2;this.freeze=1.6;for(const p of this.players)p.energy=Math.min(1,p.energy+.25);this.kickoff(1);this.announce('half',1);return}
  if(this.time>=DURATION){this.time=DURATION;this.finished=true;this.announce('full',0);return}
  let owner=this.owner();if(owner)this.stats.possession[owner.team]+=dt;
  for(const p of this.players){p.decision-=dt;p.tackle-=dt;p.anim+=dt;const dir=this.direction(p.team),a=this.anchor(p);let target={...a};owner=this.owner();const possession=owner?.team===p.team;
   if(p.role==='GK'){target.x=dir>0?78:922;target.y=clamp(310+(this.ball.y-310)*.45,210,410);if(!owner&&distance(p,this.ball)<120)target={x:this.ball.x,y:this.ball.y};}
   else if(owner?.id===p.id){const near=this.opponents(p.team).filter(o=>distance(p,o)<95);let avoid=0;for(const o of near)avoid+=(p.y-o.y)/(distance(p,o)||1)*75;target={x:p.x+dir*140,y:clamp(p.y+(310-p.y)*.18+avoid+Math.sin(p.anim*1.4+p.id)*12,90,530)};if(p.decision<=0)this.decide(p);}
   else if(possession){const shift=clamp((this.ball.x-500)*.35,-130,130);target.x=clamp(a.x+shift+dir*(p.role==='FW'?100:p.role==='MF'?55:10),110,890);target.y=clamp(a.y+Math.sin(p.anim*.8+p.slot)*24,90,530);if(distance(p,owner)<100)target.y=clamp(target.y+(p.y<owner.y?-65:65),90,530);}
   else{const nearest=this.teammates(p.team).filter(o=>o.role!=='GK').sort((x,y)=>distance(x,this.ball)-distance(y,this.ball));if(nearest.slice(0,2).includes(p))target={x:this.ball.x,y:this.ball.y};else{target.x=clamp(a.x+(this.ball.x-500)*.28-dir*25,110,890);const threat=this.opponents(p.team).filter(o=>o.role!=='GK').sort((x,y)=>distance(p,x)-distance(p,y))[0];if(threat&&distance(p,threat)<180)target={x:threat.x-dir*32,y:threat.y};}}
   const n=normalize(target.x-p.x,target.y-p.y),speed=(p.role==='GK'?67:82+(p.role==='FW'?10:0)+Math.min(p.q,6)*7)*(.8+p.energy*.2),d=distance(p,target);p.vx=d>5?n.x*speed:0;p.vy=d>5?n.y*speed:0;
   if(owner?.id===p.id&&p.role==='GK'){p.vx*=.15;p.vy*=.15;if(p.decision<=0)this.decide(p)}
   for(const other of this.players){if(other===p)continue;const dd=distance(p,other);if(dd<27&&dd>0.1){p.vx+=(p.x-other.x)/dd*(27-dd)*4;p.vy+=(p.y-other.y)/dd*(27-dd)*4}}
   p.x=clamp(p.x+p.vx*dt,50,950);p.y=clamp(p.y+p.vy*dt,70,550);if(Math.hypot(p.vx,p.vy)>10)p.angle=Math.atan2(p.vy,p.vx);p.energy=clamp(p.energy-(Math.hypot(p.vx,p.vy)>30?.0008: -.0003)*dt,.45,1);
   owner=this.owner();if(owner&&owner.team!==p.team&&p.role!=='GK'&&distance(p,owner)<34&&p.tackle<=0){p.tackle=1.3;if(this.random()<clamp(.23+(p.q-owner.q)*.055,.12,.7)){this.take(p);this.announce('tackle',p.team)}}
  }
  owner=this.owner();if(owner){const n=normalize(Math.cos(owner.angle),Math.sin(owner.angle));this.ball.x=owner.x+n.x*17;this.ball.y=owner.y+n.y*17;}
  else{this.ball.flight+=dt;this.ball.x+=this.ball.vx*dt;this.ball.y+=this.ball.vy*dt;const damping=Math.exp(-.23*dt);this.ball.vx*=damping;this.ball.vy*=damping;
   // Contact-based saves/interceptions: scoring follows the moving ball.
   for(const p of this.players){if(p.id===this.ball.kicker&&this.ball.flight<.35)continue;const radius=p.role==='GK'?26:17;if(distance(p,this.ball)>radius)continue;const kicker=this.players[this.ball.kicker],relative=p.q-(kicker?.q||1),fast=Math.hypot(this.ball.vx,this.ball.vy)>390;
    if(p.role==='GK'&&this.ball.shot&&p.team!==this.ball.lastTeam){if(this.random()<clamp(.75+relative*.045-(fast?.06:0),.3,.94)){this.stats.saves[p.team]++;this.take(p);this.announce('save',p.team);break}else{this.ball.vx*=.88;this.ball.y+=(this.random()-.5)*22;continue}}
    if(!this.ball.shot||p.team!==this.ball.lastTeam){this.take(p);if(p.team!==kicker?.team)this.announce('intercept',p.team);break}
   }
   if(this.ball.owner===null){const b=this.ball;if((b.x<30||b.x>970)&&Math.abs(b.y-310)<67){const scoring=b.x>970?(this.half===1?0:1):(this.half===1?1:0);this.score[scoring]++;this.goalFlash=1.8;this.announce('goal',scoring);this.kickoff(1-scoring);this.freeze=1.8;}
    else if(b.x<35||b.x>965){const defending=b.x<35?(this.half===1?0:1):(this.half===1?1:0);this.restart(defending)}
    else if(b.y<65||b.y>555){const team=1-b.lastTeam,receiver=this.teammates(team).filter(p=>p.role!=='GK').sort((a,c)=>distance(a,b)-distance(c,b))[0];receiver.x=clamp(b.x,70,930);receiver.y=clamp(b.y,80,540);this.take(receiver);this.freeze=.25;this.announce('throw',team)}
    else if(Math.hypot(b.vx,b.vy)<32){const nearest=[...this.players].sort((a,c)=>distance(a,b)-distance(c,b))[0];if(distance(nearest,b)<29)this.take(nearest);}
   }
  }
 }
}

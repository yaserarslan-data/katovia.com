/* Original Katovia solvers. Classic-script export also supports the imported games. */
(function(root){
'use strict';
const delay=()=>new Promise(r=>setTimeout(r,0));
async function boxRoute(game,state,{limit=18000,timeBudget=1500}={}){
 const n=game.n,walls=new Set(game.walls),goals=new Set(game.goals),d=[-n,1,n,-1];
 const next=(p,k)=>{const q=p+d[k];return q>=0&&q<n*n&&(k%2===0||Math.floor(p/n)===Math.floor(q/n))&&!walls.has(q)?q:-1};
 const dead=b=>!goals.has(b)&&[0,2].some(v=>next(b,v)<0)&&[1,3].some(h=>next(b,h)<0);
 function walk(p,boxes){const paths=new Map([[p,[]]]),q=[p];for(let i=0;i<q.length;i++)for(let k=0;k<4;k++){let v=next(q[i],k);if(v>=0&&!boxes.has(v)&&!paths.has(v)){paths.set(v,[...paths.get(q[i]),k]);q.push(v)}}return paths}
 // Static reverse-push distances discard unreachable crate squares and guide A*.
 const distances=[...goals].map(goal=>{const map=new Map([[goal,0]]),q=[goal];for(let i=0;i<q.length;i++)for(let k=0;k<4;k++){const b=next(q[i],k),behind=b<0?-1:next(b,k);if(b>=0&&behind>=0&&!map.has(b)){map.set(b,map.get(q[i])+1);q.push(b)}}return map}),hCache=new Map();
 function estimate(boxes){const key=boxes.join(',');if(hCache.has(key))return hCache.get(key);const memo=new Map();function assign(i,mask){if(i===boxes.length)return 0;const key=i+':'+mask;if(memo.has(key))return memo.get(key);let best=Infinity;for(let j=0;j<distances.length;j++)if(!(mask&(1<<j))){const d=distances[j].get(boxes[i]);if(d!==undefined)best=Math.min(best,d+assign(i+1,mask|(1<<j)))}memo.set(key,best);return best}const value=assign(0,0);hCache.set(key,value);return value}
 const initial={p:state.p,boxes:[...state.boxes].sort((a,b)=>a-b),prev:null,moves:[],cost:0},queue=[],seen=new Map();
 function push(node){node.h=estimate(node.boxes);if(!Number.isFinite(node.h))return;node.priority=node.cost+node.h*1.0001;queue.push(node);let i=queue.length-1;while(i){const p=(i-1)>>1;if(queue[p].priority<=node.priority)break;queue[i]=queue[p];i=p}queue[i]=node}
 function pop(){const first=queue[0],last=queue.pop();if(queue.length){let i=0;while(i*2+1<queue.length){let c=i*2+1;if(c+1<queue.length&&queue[c+1].priority<queue[c].priority)c++;if(queue[c].priority>=last.priority)break;queue[i]=queue[c];i=c}queue[i]=last}return first}
 push(initial);let count=0;const started=Date.now();
 while(queue.length&&count<limit&&queue.length<70000&&Date.now()-started<timeBudget){const s=pop();count++;const boxes=new Set(s.boxes),reach=walk(s.p,boxes),key=s.boxes.join(',')+':'+Math.min(...reach.keys());if(seen.has(key)&&seen.get(key)<=s.cost)continue;seen.set(key,s.cost);
  if(s.boxes.every(b=>goals.has(b))){const chunks=[];for(let v=s;v.prev;v=v.prev)chunks.push(v.moves);return {status:'solved',route:chunks.reverse().flat(),visited:count}}
  for(const b of s.boxes)for(let k=0;k<4;k++){const from=next(b,(k+2)%4),to=next(b,k);if(!reach.has(from)||to<0||boxes.has(to)||dead(to))continue;push({p:b,boxes:s.boxes.map(x=>x===b?to:x).sort((a,b)=>a-b),prev:s,moves:[...reach.get(from),k],cost:s.cost+1})}
  if(count%350===0)await delay();
 }
 return {status:count>=limit||queue.length>=70000||Date.now()-started>=timeBudget?'limit':'impossible',route:[],visited:count};
}
function loopCompletion(model,clues,input,{budget=120000}={}){
 let visits=0,limited=false;const count=model.edges.length;
 const validLoop=a=>{const active=a.map((v,i)=>v===1?i:-1).filter(i=>i>=0);if(!active.length)return false;const seen=new Set(),q=[active[0]];for(let j=0;j<q.length;j++){let e=q[j];if(seen.has(e))continue;seen.add(e);for(let v of model.edges[e])for(let f of model.verts[v])if(a[f]===1&&!seen.has(f))q.push(f)}return seen.size===active.length};
 function propagate(a){let change=true;while(change){change=false;for(const [edges,target] of [...model.cells.map((e,i)=>[e,clues[i]]),...model.verts.map(e=>[e,-1])]){const on=edges.filter(e=>a[e]===1).length,unknown=edges.filter(e=>a[e]===-1);let fill=null;if(target>=0){if(on>target||on+unknown.length<target)return false;if(on===target)fill=0;else if(on+unknown.length===target)fill=1}else{if(on>2||on===1&&!unknown.length)return false;if(on===2)fill=0;else if(on===1&&unknown.length===1)fill=1;else if(on===0&&unknown.length===1)fill=0}if(fill!==null)for(let e of unknown){a[e]=fill;change=true}}
  // A closed component cannot be extended into another disconnected loop.
  const active=a.map((v,i)=>v===1?i:-1).filter(i=>i>=0),seen=new Set();for(const first of active){if(seen.has(first))continue;const q=[first],component=new Set();let closed=true;for(let j=0;j<q.length;j++){const e=q[j];if(component.has(e))continue;component.add(e);seen.add(e);for(const v of model.edges[e]){const es=model.verts[v].filter(f=>a[f]===1);if(es.length!==2)closed=false;for(let f of es)if(!component.has(f))q.push(f)}}if(closed){if(component.size!==active.length)return false;for(let i=0;i<count;i++)if(a[i]===-1){a[i]=0;change=true}}}
 }return true}
 function dfs(a){if(++visits>budget){limited=true;return null}if(!propagate(a))return null;let k=-1,score=-1;for(let i=0;i<count;i++)if(a[i]===-1){let s=model.edges[i].reduce((n,v)=>n+model.verts[v].filter(e=>a[e]!==-1).length,0);if(s>score){score=s;k=i}}if(k<0)return validLoop(a)?a:null;for(let v of [1,0]){let b=a.slice();b[k]=v;let result=dfs(b);if(result)return result;if(limited)return null}return null}
 const solution=dfs(input.map(v=>v===1?1:v===2?0:-1));return {solution,visits,limited};
}
const groups=Array.from({length:27},(_,g)=>Array.from({length:9},(_,k)=>g<9?g*9+k:g<18?k*9+g-9:Math.floor((g-18)/3)*27+((g-18)%3)*3+Math.floor(k/3)*9+k%3));
const peers=Array.from({length:81},(_,i)=>[...new Set(groups.filter(g=>g.includes(i)).flat())].filter(j=>i!==j));
function sudokuGrade(puzzle){
 const a=puzzle.slice(),c=a.map((v,i)=>v?new Set():new Set(Array.from({length:9},(_,k)=>k+1).filter(d=>!peers[i].some(j=>a[j]===d))));let hardest=0,steps=0,pairs=0,locked=0;
 const place=(i,d)=>{a[i]=d;c[i].clear();for(const j of peers[i])c[j].delete(d);steps++};
 for(let turn=0;turn<1000;turn++){
  if(a.every(Boolean))return {rank:hardest,steps,pairs,locked,remaining:0};
  if(c.some((s,i)=>!a[i]&&!s.size))return {rank:5,invalid:true,remaining:a.filter(v=>!v).length};
  let i=c.findIndex((s,i)=>!a[i]&&s.size===1);if(i>=0){place(i,[...c[i]][0]);continue}
  let found=false;for(const g of groups){for(let d=1;d<=9;d++){const slots=g.filter(i=>c[i].has(d));if(slots.length===1){place(slots[0],d);hardest=Math.max(hardest,1);found=true;break}}if(found)break}if(found)continue;
  for(const g of groups){for(const i of g){if(c[i].size!==2)continue;const match=g.filter(j=>c[j].size===2&&[...c[i]].every(d=>c[j].has(d)));if(match.length!==2)continue;for(const j of g.filter(j=>!match.includes(j)))for(const d of c[i])if(c[j].delete(d))found=true;if(found){pairs++;hardest=Math.max(hardest,3);break}}if(found)break}if(found)continue;
  for(const g of groups){for(let d=1;d<=9;d++){const slots=g.filter(i=>c[i].has(d));if(slots.length<2)continue;for(const h of groups){if(h===g||!slots.every(i=>h.includes(i)))continue;for(const i of h.filter(i=>!g.includes(i)))if(c[i].delete(d))found=true;if(found)break}if(found){locked++;hardest=Math.max(hardest,2);break}}if(found)break}if(found)continue;
  return {rank:4,steps,pairs,locked,remaining:a.filter(v=>!v).length};
 }return {rank:4,steps,pairs,locked,remaining:a.filter(v=>!v).length};
}
root.KatoviaPuzzleTools={boxRoute,loopCompletion,sudokuGrade};
})(globalThis);

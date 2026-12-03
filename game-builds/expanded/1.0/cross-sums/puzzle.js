import {rng,shuffle,assert,clone} from '../shared/model.js';
const digits=[1,2,3,4,5,6,7,8,9];
export function runsFor(mask,n){const runs=[],byCell=Array.from({length:n*n},()=>[]);for(const direction of ['across','down'])for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=y*n+x;if(!mask[k]||(direction==='across'?x>0&&mask[k-1]:y>0&&mask[k-n]))continue;const cells=[];let xx=x,yy=y;while(xx<n&&yy<n&&mask[yy*n+xx]){cells.push(yy*n+xx);if(direction==='across')xx++;else yy++;}const id=runs.length;for(const c of cells)byCell[c].push(id);runs.push({id,direction,cells,clue:direction==='across'?k-1:k-n,sum:0});}return{runs,byCell};}
export function connected(mask,n){const first=mask.indexOf(1);if(first<0)return false;const queue=[first],seen=new Set(queue);for(let i=0;i<queue.length;i++)for(const q of [queue[i]-n,queue[i]+n,...(queue[i]%n?[queue[i]-1]:[]),...(queue[i]%n<n-1?[queue[i]+1]:[])])if(mask[q]&&!seen.has(q)){seen.add(q);queue.push(q);}return seen.size===mask.filter(Boolean).length;}
function makeMask(n,random){
 for(let attempt=0;attempt<160;attempt++){const mask=Array(n*n).fill(0);for(let y=1;y<n;y++)for(let x=1;x<n;x++)mask[y*n+x]=random()>.15?1:0;
  // Internal black cells split long runs; removing singletons preserves true cross sums.
  for(let pass=0;pass<10;pass++){let changed=false;for(const run of runsFor(mask,n).runs){if(run.cells.length===1){mask[run.cells[0]]=0;changed=true;}else if(run.cells.length>9){mask[run.cells[Math.floor(run.cells.length/2)]]=0;changed=true;}}if(!changed)break;}
  const structure=runsFor(mask,n);if(mask.filter(Boolean).length>=n*n*.38&&connected(mask,n)&&structure.runs.every(r=>r.cells.length>=2&&r.cells.length<=9)&&new Set(structure.runs.map(r=>r.cells.length)).size>=2)return mask;
 }throw Error('Unable to create connected cross-sum mask');
}
const combinations=new Map();for(let mask=1;mask<1024;mask++){if(mask&1)continue;const values=digits.filter(d=>mask&(1<<d)),key=values.length+':'+values.reduce((a,b)=>a+b,0);if(!combinations.has(key))combinations.set(key,[]);combinations.get(key).push(mask);}
function candidates(run,values,index){let sum=0,used=0,empty=0;for(const c of run.cells){if(c===index||!values[c])empty++;else{sum+=values[c];used|=1<<values[c];}}let possible=0;for(const mask of combinations.get(empty+':'+(run.sum-sum))||[])if(!(mask&used))possible|=mask;return digits.filter(d=>possible&(1<<d));}
export function solve(puzzle,input=puzzle.givens,{limit=2,nodeLimit=300000}={}){const values=[...input],solutions=[];let nodes=0,exhausted=false;const{runs,byCell}=puzzle;for(const run of runs){const seen=new Set();let sum=0,full=true;for(const c of run.cells){const v=values[c];if(!v){full=false;continue;}if(v<1||v>9||seen.has(v))return{solutions:[],nodes,exhausted};seen.add(v);sum+=v;}if(sum>run.sum||full&&sum!==run.sum)return{solutions:[],nodes,exhausted};}
 function visit(){if(++nodes>nodeLimit){exhausted=true;return;}let best=-1,possible=null;for(let i=0;i<values.length;i++){if(!puzzle.mask[i]||values[i])continue;let list=digits;for(const r of byCell[i]){const allowed=candidates(runs[r],values,i);list=list.filter(v=>allowed.includes(v));}if(!list.length)return;if(!possible||list.length<possible.length){best=i;possible=list;if(list.length===1)break;}}
  if(best<0){solutions.push([...values]);return;}for(const v of possible){values[best]=v;visit();if(solutions.length>=limit||exhausted)break;}values[best]=0;}
 visit();return{solutions,nodes,exhausted};
}
export function generate(n=6,seed=1,difficulty='balanced'){
 const random=rng(seed),mask=makeMask(n,random),{runs,byCell}=runsFor(mask,n);const rows=shuffle(digits,random),cols=shuffle(digits,random),mapping=shuffle(digits,random);
 // A Latin assignment gives non-repeating digits in every crossing run.
 const solution=mask.map((on,k)=>on?mapping[(rows[(Math.floor(k/n)-1)%9]+cols[(k%n-1)%9])%9]:0);for(const run of runs)run.sum=run.cells.reduce((a,c)=>a+solution[c],0);
 const puzzle={format:'katovia-cross-sums-v2',n,seed,difficulty,mask,runs,byCell,solution,givens:Array(n*n).fill(0),anchors:0};let result=solve(puzzle,puzzle.givens,{nodeLimit:12000});
 // Add transparent fixed anchor digits only where two solutions differ (or a bounded
 // search needs a foothold). The connected graph and varied run lengths are retained.
 const order=shuffle(mask.flatMap((v,i)=>v?[i]:[]),random);
 for(let attempts=0;attempts<order.length&&(result.exhausted||result.solutions.length!==1);attempts++){const different=result.solutions.length>1?order.filter(i=>result.solutions[0][i]!==result.solutions[1][i]&&!puzzle.givens[i]):[];const cell=different[0]??order.find(i=>!puzzle.givens[i]);puzzle.givens[cell]=solution[cell];puzzle.anchors++;result=solve(puzzle,puzzle.givens,{nodeLimit:20000});}
 assert(result.solutions.length===1&&!result.exhausted,'Puzzle must have exactly one solution');
 if(difficulty==='gentle'){for(const cell of order.slice(0,Math.ceil(mask.filter(Boolean).length*.10)))puzzle.givens[cell]=solution[cell];}
 puzzle.anchors=puzzle.givens.filter(Boolean).length;puzzle.rating={searchNodes:result.nodes,runLengths:[...new Set(runs.map(r=>r.cells.length))].sort(),anchors:puzzle.anchors};return puzzle;
}
export function valid(puzzle,values){return puzzle.runs.every(r=>r.cells.every(c=>values[c]>=1&&values[c]<=9)&&new Set(r.cells.map(c=>values[c])).size===r.cells.length&&r.cells.reduce((a,c)=>a+values[c],0)===r.sum)&&puzzle.givens.every((v,i)=>!v||values[i]===v);}
export function currentHint(puzzle,values){const clean=values.map((v,i)=>puzzle.givens[i]||v),result=solve(puzzle,clean,{limit:1,nodeLimit:100000});if(!result.solutions.length){const bad=values.findIndex((v,i)=>v&&v!==puzzle.solution[i]&&!puzzle.givens[i]);return bad<0?null:{cell:bad,value:0,reason:'conflict'};}const cell=puzzle.mask.findIndex((v,i)=>v&&!values[i]);return cell<0?null:{cell,value:result.solutions[0][cell],reason:'crossing'};}
export const snapshot=puzzle=>clone(puzzle);
export function validatePuzzle(p){
 try{if(p?.format!=='katovia-cross-sums-v2'||![6,9,12].includes(p.n)||!['mask','givens','solution','byCell'].every(k=>Array.isArray(p[k])&&p[k].length===p.n*p.n)||!p.mask.every(v=>v===0||v===1)||!connected(p.mask,p.n))return false;const expected=runsFor(p.mask,p.n);if(!Array.isArray(p.runs)||expected.runs.length!==p.runs.length||JSON.stringify(p.byCell)!==JSON.stringify(expected.byCell))return false;for(let i=0;i<p.runs.length;i++){const a=p.runs[i],b=expected.runs[i];if(a.id!==b.id||a.direction!==b.direction||a.clue!==b.clue||JSON.stringify(a.cells)!==JSON.stringify(b.cells)||b.cells.length<2||b.cells.length>9||!Number.isInteger(a.sum)||a.sum<3||a.sum>45)return false}return p.solution.every((v,i)=>Number.isInteger(v)&&(p.mask[i]?v>=1&&v<=9:v===0))&&p.givens.every((v,i)=>Number.isInteger(v)&&(v===0||v===p.solution[i]))&&valid(p,p.solution);
 }catch{return false}
}

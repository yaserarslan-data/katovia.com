export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const clone=value=>JSON.parse(JSON.stringify(value));
export function rng(seed=1){let n=seed>>>0;const next=()=>{n=(n+0x6d2b79f5)>>>0;let t=n;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};next.state=()=>n;return next;}
export const hash=text=>{let n=2166136261;for(const c of String(text))n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;};
export const utcDay=(date=new Date())=>date.toISOString().slice(0,10);
export const shuffle=(items,random=Math.random)=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export const assert=(condition,message='Invalid project')=>{if(!condition)throw new Error(message);};
export const finite=(x,min=-1e9,max=1e9)=>Number.isFinite(x)&&x>=min&&x<=max;
export const choose=(locale,en,tr)=>locale==='tr'?tr:en;
export const safeName=(name,fallback='Katovia')=>String(name||fallback).replace(/[<>\u0000-\u001f]/g,'').slice(0,70);
export function findPath(grid,start,end,passable=cell=>cell!==null){const w=grid[0].length,h=grid.length,key=([x,y])=>y*w+x,queue=[start],seen=new Map([[key(start),null]]);for(let i=0;i<queue.length;i++){const p=queue[i];if(key(p)===key(end)){const path=[];let k=key(p);while(k!==null){path.unshift([k%w,Math.floor(k/w)]);k=seen.get(k);}return path;}for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=[p[0]+dx,p[1]+dy],k=key(q);if(q[0]<0||q[1]<0||q[0]>=w||q[1]>=h||seen.has(k)||!passable(grid[q[1]][q[0]],q))continue;seen.set(k,key(p));queue.push(q);}}return[];}

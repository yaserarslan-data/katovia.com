export const polygonArea=poly=>Math.abs(poly.reduce((a,p,i)=>{const q=poly[(i+1)%poly.length];return a+p[0]*q[1]-q[0]*p[1];},0)/2);
const signedArea=poly=>poly.reduce((a,p,i)=>{const q=poly[(i+1)%poly.length];return a+p[0]*q[1]-q[0]*p[1];},0)/2;
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
export function transform(poly,{x=0,y=0,rotation=0,flip=false}={}){const a=rotation*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return poly.map(([px,py])=>{const xx=flip?-px:px;return[x+xx*c-py*s,y+xx*s+py*c];});}
export function intersection(subject,clip){let output=subject.map(p=>[...p]);if(signedArea(clip)<0)clip=[...clip].reverse();for(let i=0;i<clip.length&&output.length;i++){const a=clip[i],b=clip[(i+1)%clip.length],input=output;output=[];let prev=input.at(-1),prevIn=cross(a,b,prev)>=-1e-9;for(const current of input){const inside=cross(a,b,current)>=-1e-9;if(inside!==prevIn){const cp=cross(a,b,prev),cq=cross(a,b,current),t=cp/(cp-cq);output.push([prev[0]+(current[0]-prev[0])*t,prev[1]+(current[1]-prev[1])*t]);}if(inside)output.push(current);prev=current;prevIn=inside;}}return output;}
export function coverage(pieces,target,{tolerance=.004}={}){
 const total=target.reduce((a,p)=>a+polygonArea(p),0);let outside=0,overlap=0,covered=0;const errors=[];
 for(let i=0;i<pieces.length;i++){const p=pieces[i],area=polygonArea(p),inside=target.reduce((a,t)=>a+polygonArea(intersection(p,t)),0),out=Math.max(0,area-inside);outside+=out;covered+=Math.min(area,inside);if(out>total*tolerance)errors.push(i);for(let j=0;j<i;j++)overlap+=polygonArea(intersection(p,pieces[j]));}
 const gap=Math.max(0,total-covered+overlap),equal=Math.abs(pieces.reduce((a,p)=>a+polygonArea(p),0)-total)<total*tolerance;
 return{total,outside,overlap,gap,ratio:Math.max(0,Math.min(1,(covered-overlap)/total)),valid:equal&&outside<=total*tolerance&&overlap<=total*tolerance&&gap<=total*tolerance,errors};
}
export function nearestVertexSnap(poly,target,maxDistance=.26){let best=null;for(const p of poly)for(const t of target.flat()){const d=Math.hypot(p[0]-t[0],p[1]-t[1]);if(d<maxDistance&&(!best||d<best.d))best={dx:t[0]-p[0],dy:t[1]-p[1],d};}return best;}

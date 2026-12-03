import {levels} from './levels.js';
import {generate,moveState,solved,hash} from './engine.js';
export function settings(level){const tier=level<=10?0:level<=25?1:level<=50?2:level<=75?3:4;const ranges=[[1,2],[3,4],[4,6],[6,8],[8,12]],range=ranges[tier];return{n:Math.min(15,7+tier*2),k:range[0]+(level-1)%(range[1]-range[0]+1),pulls:8+tier*10+level%9,blocks:2+tier*3+level%5};}
export function campaignLevel(level){if(levels[level-1])return structuredClone(levels[level-1]);const config=settings(level);for(let attempt=0;attempt<40;attempt++){try{const g=generate(Math.min(2,Math.floor((level-1)/25)),hash('katovia-box-campaign-v3:'+level+':'+attempt),config);let s={p:g.p,boxes:g.boxes};for(const d of g.solution){s=moveState(s,d,g.n,g.walls);if(!s)throw Error('Invalid reference')}if(!solved(s,g.goals))throw Error('Unsolved reference');return{...g,campaignLevel:level,referenceMoves:g.solution.length}}catch{}}throw Error('Unable to prepare level '+level);}
export const campaignCount=100;

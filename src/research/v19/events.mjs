// Independent policy comparison; does not identify original internal capture.
import {reduce as prior,initial as base,engaged} from '../v18/events.mjs';
export {engaged};
export const initial=(width=920,policy='revealStart')=>({...base(width),policy,initialWidth:width});
export function reduce(s,e){if(e.type==='policy')return s.phase==='idle'&&['initialization','revealStart','settlement'].includes(e.policy)?{...s,policy:e.policy}:s;if(e.type==='reset')return {...initial(s.width,s.policy),auto:false,generation:s.generation+1};const n=prior(s,e);if(s.phase==='idle'&&n.phase!=='idle'){return {...n,persistent:s.policy==='initialization'?s.initialWidth<680:s.policy==='settlement'&&n.phase==='running'?false:s.width<680}}if(s.phase==='running'&&n.phase==='settled'&&s.policy==='settlement')return {...n,persistent:s.width<680};return n;}
export function expectedZ(policy,initialWidth,startWidth,endWidth){const w=({initialization:initialWidth,revealStart:startWidth,settlement:endWidth})[policy];if(!Number.isFinite(w))throw new RangeError('capture');return w<680?6:3;}
export function overlap(a,b){return Math.max(a[0],b[0])<Math.min(a[1],b[1]);}

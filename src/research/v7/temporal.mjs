// Independent arithmetic oracle. Velocity is a supplied hypothesis, never an inferred original default.
import {resolvedPhase,periodColumn} from '../v6/phase.mjs';
export const widths=Object.freeze([360,700,790,850,970,990,994,1025,1441]);
export function profile(width){const p=resolvedPhase(width);return {...p,period:21*(p.card+p.gap),classification:'V7_FROZEN_GEOMETRY_CANDIDATE'};}
export function wrap(value,period){if(!Number.isFinite(value)||!Number.isFinite(period)||period<=0)throw new RangeError('phase');return ((value%period)+period)%period;}
export function phaseAt({initial=0,elapsed=0,velocity=0,scrollDelta=0,scrollGain=0,period}){if(![initial,elapsed,velocity,scrollDelta,scrollGain].every(Number.isFinite)||elapsed<0)throw new RangeError('temporal inputs');return wrap(initial+elapsed*velocity/1000+scrollDelta*scrollGain,period);}
export function shortestDelta(a,b,period){return wrap(b-a+period/2,period)-period/2;}
export function estimateVelocity(samples,period){if(samples.length<2)throw new RangeError('samples');let travel=0;for(let i=1;i<samples.length;i++){if(!(samples[i].ms>samples[i-1].ms))throw new RangeError('time order');travel+=shortestDelta(samples[i-1].phase,samples[i].phase,period);}return travel/((samples.at(-1).ms-samples[0].ms)/1000);}
export function tiles(width,phase=0){const p=profile(width),shift=wrap(phase,p.period);return Array.from({length:63},(_,i)=>{const c=periodColumn(p,i);return {...c,x:c.x-p.period+shift};}).filter(c=>c.x+c.width>0&&c.x<width);}

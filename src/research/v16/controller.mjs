// Local one-shot lifecycle policy; not original scheduler.
export const initial=()=>({phase:'idle',generation:0});
export function advance(s,event){switch(event.type){case 'reset':return {phase:'idle',generation:s.generation+1};case 'enter':case 'play':return s.phase==='idle'?{phase:event.reduced?'settled':'running',generation:s.generation}:s;case 'finish':return s.phase==='running'&&event.generation===s.generation?{...s,phase:'settled'}:s;case 'exit':return s;default:throw new RangeError('event');}}
export function visibleRatio(rect,viewport){if(![rect.x,rect.y,rect.width,rect.height,viewport.width,viewport.height].every(Number.isFinite)||rect.width<=0||rect.height<=0||viewport.width<=0||viewport.height<=0)return 0;return Math.max(0,Math.min(rect.x+rect.width,viewport.width)-Math.max(rect.x,0))*Math.max(0,Math.min(rect.y+rect.height,viewport.height)-Math.max(rect.y,0))/(rect.width*rect.height);}
export function isEngaged(s){return s.phase==='settled'&&(s.hover||s.focus||s.touch);}

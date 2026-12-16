// Independent candidate models, not original source.
export const widths=Object.freeze([390,768,1024,1440]);
export function fanProfile(width,mode='proportional'){
 if(!Number.isFinite(width)||width<320||width>2560||!['fixed','proportional'].includes(mode))throw new RangeError('profile');
 const factor=mode==='fixed'?1:width/850;
 return {width,mode,step:157.2*factor,y:39.6*factor,classification:'FROZEN_CANDIDATE'};
}
export function cardTransform(profile,index){if(!Number.isInteger(index)||index<0||index>4)throw new RangeError('index');return {x:(2-index)*profile.step,y:profile.y,angle:index%2===0?2:-2};}
export function decompose(matrix){if(!Array.isArray(matrix)||matrix.length!==6||!matrix.every(Number.isFinite))throw new RangeError('matrix');const [a,b,c,d,x,y]=matrix;return {x,y,angle:Math.atan2(b,a)*180/Math.PI,scaleX:Math.hypot(a,b),scaleY:Math.hypot(c,d),det:a*d-b*c};}
export function lifecycle({readyState,paused,currentTime,error=false}){if(!Number.isInteger(readyState)||readyState<0||readyState>4||!Number.isFinite(currentTime)||currentTime<0)throw new RangeError('media');if(error)return 'ERROR';if(readyState===0)return 'UNLOADED';if(readyState===1)return 'METADATA';if(readyState<3)return 'BUFFERING_OR_CURRENT_DATA';return paused?'READY_PAUSED':'PLAYBACK_CANDIDATE';}
export function nextIndex(index,delta){if(!Number.isInteger(index)||index<0||index>4||!Number.isInteger(delta))throw new RangeError('selection');return ((index+delta)%5+5)%5;}

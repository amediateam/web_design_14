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

// Post-holdout sampled state model. Unmeasured widths are local interpolation only.
const observed=Object.freeze([{width:390,step:130.9,y:40.68,cardWidth:238,cardHeight:339},{width:768,step:145.6,y:37.08,cardWidth:221,cardHeight:309},{width:1024,step:192,y:47.16,cardWidth:291,cardHeight:393},{width:1440,step:254.56,y:56.04,cardWidth:344,cardHeight:467}]);
export function observedFan(width){if(!Number.isFinite(width)||width<320||width>2560)throw new RangeError('width');const exact=observed.find(p=>p.width===width);if(exact)return {...exact,mode:'observed',classification:'OBSERVED_SAMPLE'};const lo=observed.findLast(p=>p.width<width),hi=observed.find(p=>p.width>width);if(!lo||!hi)return {...(lo??hi),width,mode:'observed',classification:'CLAMPED_LOCAL_HYPOTHESIS'};const t=(width-lo.width)/(hi.width-lo.width),p={width,mode:'observed',classification:'INTERPOLATED_LOCAL_HYPOTHESIS'};for(const k of ['step','y','cardWidth','cardHeight'])p[k]=lo[k]+t*(hi[k]-lo[k]);return p;}
export const transition=Object.freeze({ms:600,easing:'cubic-bezier(0.2, 0.7, 0.2, 1)'});
export function stateCard(p,index,state='spread',engaged=false){
 if(!['stacked','spread'].includes(state)||!Number.isInteger(index)||index<0||index>4)throw new RangeError('state');
 if(state==='stacked'){const t=cardTransform(p,index);return{...t,baseX:-t.x,cardWidth:p.cardWidth,cardHeight:p.cardHeight};}
 const y=[-.06,.15,-.11,.13,-.07][index]*p.cardHeight,angle=[6,-8,-3.5,6.5,3][index],f=p.width/1024;
 return {baseX:(index-2)*p.step,x:engaged?[-49.0681,-69.2726,0,69.2726,49.0681][index]*f:0,y:y+(engaged?[11.6979,11.6979,27.295,11.6979,11.6979][index]*f:0),angle:angle+(engaged?[2.97656,-2.97657,3.47265,2.97654,2.97654][index]:0),cardWidth:p.cardWidth,cardHeight:p.cardHeight};
}

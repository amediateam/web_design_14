// Independent numeric oracle. Interpolation and timing model are hypotheses.
import {observedFan,stateCard} from '../v8/fan.mjs';
export const widths=Object.freeze([430,700,900,1100,1280,1600]);
export function easing(progress){if(!Number.isFinite(progress))throw new RangeError('progress');const x=Math.min(1,Math.max(0,progress)),bez=(t,a,b)=>3*(1-t)**2*t*a+3*(1-t)*t*t*b+t**3;let lo=0,hi=1;for(let i=0;i<40;i++){const m=(lo+hi)/2;if(bez(m,.2,.2)<x)lo=m;else hi=m;}return x===0||x===1?x:bez((lo+hi)/2,.7,1);}
export function sample(width,index,phase='spread',elapsed=600){if(!['stacked','spread','reveal','engage','leave'].includes(phase)||!Number.isFinite(elapsed)||elapsed<0)throw new RangeError('state');const p=observedFan(width),a=stateCard(p,index,'spread',false),b=stateCard(p,index,'spread',true),s=stateCard(p,index,'stacked'),t=easing(elapsed/600);let from=a,to=a;if(phase==='stacked')from=to=s;if(phase==='reveal')from=s;if(phase==='engage')to=b;if(phase==='leave')from=b;const v=k=>from[k]+(to[k]-from[k])*t;return {x:v('baseX')+v('x'),y:v('y'),angle:v('angle'),width:p.cardWidth,height:p.cardHeight,origin:[p.cardWidth/2,p.cardHeight/2],z:index===2&&phase==='engage'?6:index+1,classification:'LOCAL_TIMELINE_HYPOTHESIS'};}
export function aabb(c){const a=c.angle*Math.PI/180,w=Math.abs(Math.cos(a))*c.width+Math.abs(Math.sin(a))*c.height,h=Math.abs(Math.sin(a))*c.width+Math.abs(Math.cos(a))*c.height;return {x:c.x-w/2,y:c.y-h/2,w,h};}
export function overlap(a,b){return Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));}

// Post-observation calibration ONLY. The responsive interpolation and clock are not validated.
export function endpointFit(width,index,engaged=false){
 const p=width===900?{w:253.328,h:348,step:167.2}:width===1280?{w:311.344,h:428,step:230.40625}:null;
 if(!p)return null;if(!Number.isInteger(index)||index<0||index>4)throw new RangeError('index');
 return {x:(index-2)*p.step+(engaged?[-.17,-.24,0,.24,.17][index]*p.w:0),y:(engaged?[-.03,.18,-.04,.16,-.04]:[-.06,.15,-.11,.13,-.07])[index]*p.h,angle:(engaged?[9,-11,0,9.5,6]:[6,-8,-3.5,6.5,3])[index],width:p.w,height:p.h,origin:[p.w/2,p.h/2],z:engaged&&index===2?6:index+1,classification:'CONDITIONAL_ENDPOINT_CALIBRATION'};
}
export function calibratedSample(width,index,phase='spread',elapsed=600){
 const a=endpointFit(width,index,false),b=endpointFit(width,index,true);
 if(!a||!b||!['spread','engage','leave'].includes(phase))return sample(width,index,phase,elapsed);
 if(!Number.isFinite(elapsed)||elapsed<0)throw new RangeError('elapsed');
 const t=easing(elapsed/600),from=phase==='leave'?b:a,to=phase==='engage'?b:a;
 const lerp=k=>from[k]+(to[k]-from[k])*t;
 return {...a,x:lerp('x'),y:lerp('y'),angle:lerp('angle'),z:phase==='engage'?b.z:a.z,classification:'CALIBRATED_ENDPOINTS_LOCAL_TIME_HYPOTHESIS'};
}

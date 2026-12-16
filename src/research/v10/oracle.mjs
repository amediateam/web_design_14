// Independent frozen empirical candidate. No original code or assets.
import {easing} from '../v9/transition.mjs';
export const widths=Object.freeze([
  500,
  820,
  980,
  1200,
  1360,
  1500
]);
const anchors=[[430,265,371,145.875],[700,200,284,132],[900,253,348,167.203125],[1100,280,390,207.21875],[1280,311,428,230.40625],[1600,344,467,254.40625]];
export function geometry(width){if(!Number.isFinite(width)||width<320||width>2560)throw new RangeError('width');const a=anchors.findLast(x=>x[0]<=width)??anchors[0],b=anchors.find(x=>x[0]>=width)??anchors.at(-1),t=a===b?0:(width-a[0])/(b[0]-a[0]);return {width,cardWidth:a[1]+t*(b[1]-a[1]),cardHeight:a[2]+t*(b[2]-a[2]),pitch:a[3]+t*(b[3]-a[3]),classification:'FROZEN_PIECEWISE_CANDIDATE'};}
export function endpoint(cardWidth,cardHeight,index,engaged=false){if(![cardWidth,cardHeight].every(v=>Number.isFinite(v)&&v>0)||!Number.isInteger(index)||index<0||index>4)throw new RangeError('card');return{x:engaged?[-.17,-.24,0,.24,.17][index]*cardWidth:0,y:(engaged?[-.03,.18,-.04,.16,-.04]:[-.06,.15,-.11,.13,-.07])[index]*cardHeight,angle:(engaged?[9,-11,0,9.5,6]:[6,-8,-3.5,6.5,3])[index],z:engaged&&index===2?6:index+1};}
export function progress(ms,delay=0,duration=600){if(![ms,delay,duration].every(Number.isFinite)||duration<=0||delay<0)throw new RangeError('clock');return easing((ms-delay)/duration);}
export function revealDelay(index){if(!Number.isInteger(index)||index<0||index>4)throw new RangeError('index');return Math.abs(index-2)*70;}
export function frame(p,index,mode,ms){if(!['engage','leave','reveal'].includes(mode))throw new RangeError('mode');const neutral=endpoint(p.cardWidth,p.cardHeight,index),engaged=endpoint(p.cardWidth,p.cardHeight,index,true),stack={x:(2-index)*p.pitch,y:p.cardHeight*.12,angle:index%2===0?2:-2,z:index+1};const a=mode==='engage'?neutral:mode==='leave'?engaged:stack,b=mode==='engage'?engaged:neutral,t=progress(ms,mode==='reveal'?revealDelay(index):0);return {x:(index-2)*p.pitch+a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,angle:a.angle+(b.angle-a.angle)*t,z:mode==='engage'?b.z:mode==='leave'&&t<1?a.z:b.z};}

// Post-holdout exact-width samples. Never overwrite the rejected frozen geometry() candidate.
const measured=new Map([[500,{"cardWidth":312.797,"cardHeight":425.812,"pitch":172.04687243652342,"neutralConfirmed":false}],[820,{"cardWidth":229.078,"cardHeight":318.859,"pitch":151.20312309265137,"neutralConfirmed":true}],[980,{"cardWidth":277.562,"cardHeight":376.812,"pitch":183.18749809265137,"neutralConfirmed":true}],[1200,{"cardWidth":289.719,"cardHeight":402.016,"pitch":214.40625381469727,"neutralConfirmed":true}],[1360,{"cardWidth":332.969,"cardHeight":453.719,"pitch":246.40625953674316,"neutralConfirmed":true}],[1500,{"cardWidth":343.781,"cardHeight":466.516,"pitch":254.40624618530273,"neutralConfirmed":true}]]);
export function sampledGeometry(width){const p=geometry(width),m=measured.get(width);return m?{...p,...m,classification:'OBSERVED_V10_SIZE_PROFILE'}:{...p,classification:'REJECTED_FROZEN_UNVALIDATED_WIDTH'};}
export function sampledFrame(p,index,mode,ms){return frame({...p,cardHeight:Math.round(p.cardHeight)},index,mode,ms);}

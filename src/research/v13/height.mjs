import {observedLayout} from '../v12/layout.mjs';
export const widths=Object.freeze([360,460,660,690,800,835,955,1055,1075,1190,1210,1380,1700]);
export function composition(cardWidth,tier){if(!Number.isFinite(cardWidth)||cardWidth<=64||![0,1,2].includes(tier))throw new RangeError('card');const p=tier===1?20:32,logo=Math.min(tier===0?40:48,.14*cardWidth),media=(cardWidth-2*p)*19/18,label=19.2,gaps=tier===1?28:40,cardHeight=2*p+logo+media+label+gaps;return{p,logo,media,label,gaps,cardHeight,stageHeight:cardHeight+(tier===0?104:136)};}
export function profile(w){const p=observedLayout(w);return {...p,...composition(p.cardWidth,p.tier),classification:'V13_FROZEN_HEIGHT_CANDIDATE'};}
export function bracket(times,values,epsilon=.05){if(times.length!==values.length||times.length<2||!times.every(Number.isFinite)||!values.every(Number.isFinite)||!Number.isFinite(epsilon)||epsilon<0||times.some((t,i)=>i>0&&t<=times[i-1]))throw new RangeError('trace');const i=values.findIndex(v=>Math.abs(v-values[0])>epsilon);return i<1?null:[times[i-1],times[i]];}

// Post-holdout mobile logo correction. Frozen composition() and profile() stay unchanged.
export function refinedComposition(cardWidth,tier){const p=composition(cardWidth,tier),logo=tier===0?Math.min(40,.135*cardWidth):p.logo,d=logo-p.logo;return{...p,logo,cardHeight:p.cardHeight+d,stageHeight:p.stageHeight+d};}
export function refinedProfile(w){const p=profile(w);return{...p,...refinedComposition(p.cardWidth,p.tier),classification:'V13_MOBILE_LOGO_RECALIBRATED'};}

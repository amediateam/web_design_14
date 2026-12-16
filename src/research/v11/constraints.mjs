// Independent empirical models, not original implementation.
export const widths=Object.freeze([550,750,875,1050,1320,1550]);
export function pitchRatio(w){if(!Number.isFinite(w)||w<=0)throw new RangeError('viewport');return w<600?.55:w<1024?.66:.74;}
export function conditionalPitch(viewport,cardWidth){if(!Number.isFinite(cardWidth)||cardWidth<=0)throw new RangeError('card width');return pitchRatio(viewport)*cardWidth;}
export function springResidual(ms,{delay=0,omega=10,zeta=1}={}){if(![ms,delay,omega,zeta].every(Number.isFinite)||delay<0||omega<=0||zeta<0)throw new RangeError('spring');const t=Math.max(0,(ms-delay)/1000);if(Math.abs(zeta-1)<1e-6)return Math.exp(-omega*t)*(1+omega*t);if(zeta<1){const q=Math.sqrt(1-zeta*zeta);return Math.exp(-zeta*omega*t)*(Math.cos(omega*q*t)+zeta/q*Math.sin(omega*q*t));}const q=Math.sqrt(zeta*zeta-1),r1=-omega*(zeta-q),r2=-omega*(zeta+q);return (r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r2-r1);}
export const calibrated=Object.freeze({outer:Object.freeze({delay:209.275,omega:29.865095,zeta:2.939472}),inner:Object.freeze({delay:97.69745,omega:11.463964,zeta:1.312621})});
export function revealResidual(index,ms){if(!Number.isInteger(index)||index<0||index>4)throw new RangeError('index');return index===2?0:springResidual(ms,index===0||index===4?calibrated.outer:calibrated.inner);}
export function quantize(ms,step,origin=0){if(![ms,step,origin].every(Number.isFinite)||step<=0)throw new RangeError('clock');return origin+Math.floor((ms-origin)/step)*step;}

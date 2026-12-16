// V5 frozen candidate. Empirical model, NOT original source.
export const holdoutWidths=Object.freeze([375,600,809,900,1000,1199,1280,1600]);
export function predict(width){
 if(!Number.isFinite(width)||width<320||width>2560)throw new RangeError('supported range 320–2560');
 const columns=width<810?2:width<1000?3:4;
 const gap=width<810?16:24,card=(width-(columns-1)*gap)/columns,video=card*57/64,image=2*video+gap;
 const tier=width<810?0:width<1200?1:2;
 return {width,home:[44,72,97][tier],cases:[36,52,72][tier],columns,gap,card,video,image,wall:image+width*.088,navWidth:tier===0?width-32:tier===1?width-40:1012,navHeight:tier===2?68:60,navY:tier===0?16:30,classification:'FROZEN_CANDIDATE'};
}
export function heading(width,kind){if(kind!=='home'&&kind!=='cases')throw new RangeError('unknown heading');const size=predict(width)[kind];return {size,lineHeight:size*(kind==='home'?.91:1.01),spacing:size*(kind==='home'?-.03:-.01)};}
// Invert cubic-bezier x by bisection. Independent numerical implementation.
export function ctaScale(ms){if(ms<=0)return 1;if(ms>=500)return 1.04;const x=ms/500;const bez=(t,a,b)=>3*(1-t)**2*t*a+3*(1-t)*t*t*b+t**3;let lo=0,hi=1;for(let i=0;i<40;i++){const t=(lo+hi)/2;if(bez(t,.18,.4)<x)lo=t;else hi=t;}return 1+.04*bez((lo+hi)/2,1.9,1);}
export function wallColumns(width,count=9){const p=predict(width);if(!Number.isInteger(count)||count<1||count>100)throw new RangeError('column count');return Array.from({length:count},(_,i)=>{const pair=i%2===1,offset=pair?(i%4===1?0:width*.088):width*.044;return {x:(i-(count-1)/2)*(p.card+p.gap)+(width-p.card)/2,y:offset,width:p.card,height:pair?p.video:p.image,pair};});}

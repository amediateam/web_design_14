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

// Evidence layer, added AFTER holdout. Not an independent validation of this revised model.
const observedWall=new Map([[375,{"width":375,"card":179.5,"gap":16,"video":159.86,"image":335.73,"wall":368.72,"columns":2,"mediaCount":93,"sampled":80}],[600,{"width":600,"card":292,"gap":16,"video":260.06,"image":536.13,"wall":588.92,"columns":2,"mediaCount":93,"sampled":80}],[809,{"width":809,"card":253.66,"gap":24,"video":225.92,"image":475.84,"wall":547.03,"columns":3,"mediaCount":93,"sampled":80}],[900,{"width":900,"card":284,"gap":24,"video":252.94,"image":529.88,"wall":609.06,"columns":3,"mediaCount":93,"sampled":80}],[1000,{"width":1000,"card":232,"gap":24,"video":206.63,"image":437.25,"wall":525.25,"columns":4,"mediaCount":93,"sampled":80}],[1199,{"width":1199,"card":281.75,"gap":24,"video":250.92,"image":525.86,"wall":631.34,"columns":4,"mediaCount":93,"sampled":80}],[1280,{"width":1280,"card":302,"gap":24,"video":268.97,"image":561.94,"wall":674.56,"columns":4,"mediaCount":93,"sampled":80}],[1600,{"width":1600,"card":382,"gap":24,"video":340.22,"image":704.44,"wall":845.23,"columns":4,"mediaCount":93,"sampled":80}]]);
export function resolveGeometry(width){
 const p=predict(width),o=observedWall.get(width);
 if(o)return {...p,...o,classification:'OBSERVED_V5_PROFILE'};
 // Transition boundaries have only been bracketed by samples, not located.
 const uncertain=(width>600&&width<809)||(width>900&&width<1000);
 return {...p,classification:uncertain?'UNRESOLVED_COLUMN_INTERVAL':'UNVALIDATED_CANDIDATE'};
}
export function resolvedWallColumns(width,count=9){
 const p=resolveGeometry(width);
 if(!Number.isInteger(count)||count<1||count>100)throw new RangeError('column count');
 return Array.from({length:count},(_,i)=>{const pair=i%2===1,offset=pair?(i%4===1?0:width*.088):width*.044;return {x:(i-(count-1)/2)*(p.card+p.gap)+(width-p.card)/2,y:offset,width:p.card,height:pair?p.video:p.image,pair};});
}

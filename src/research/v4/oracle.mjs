import profiles from './profiles.json' with {type:'json'};
export const calibration=Object.freeze(profiles.map(p=>Object.freeze({...p})));
export function resolveProfile(width){
 if(!Number.isFinite(width)||width<=0)throw new RangeError('positive finite width required');
 const exact=calibration.find(p=>p.width===width);if(exact)return {...exact,classification:[810,1200].includes(width)?'V4_OBSERVED':'V3_CALIBRATION'};
 const lo=calibration.findLast(p=>p.width<width),hi=calibration.find(p=>p.width>width);
 if(!lo||!hi){const p=lo??hi;return {...p,width,classification:'CLAMPED_HYPOTHESIS'};}
 const f=(width-lo.width)/(hi.width-lo.width);const out={width,classification:'INTERPOLATED_HYPOTHESIS'};
 for(const k of Object.keys(lo)){if(k!=='width')out[k]=lo[k]+(hi[k]-lo[k])*f;}return out;
}
export function typography(profile,kind){if(!['home','cases'].includes(kind))throw new RangeError('unknown heading');const size=profile[kind+'Size'];return {size,lineHeight:size*(kind==='home'?.91:1.01),letterSpacing:size*(kind==='home'?-.03:-.01),weight:700};}

// Frozen independent candidate; not original source.
export const widths=Object.freeze([640,720,767,768,800,920,959,960,980,1100,1366]);
export function candidate(w){if(!Number.isFinite(w)||w<320||w>2560)throw new RangeError('width');const columns=w<768?2:w<960?3:4,gap=columns===2?16:24,card=(w-(columns-1)*gap)/columns,video=card*57/64,image=2*video+gap;return{width:w,columns,gap,card,video,image,wall:image+w*.088,firstX:(w-card)/2-10*(card+gap)-gap/2,classification:'FROZEN_V6_CANDIDATE'};}
export function columnAt(p,i){if(!Number.isInteger(i)||i<0||i>100)throw new RangeError('index');const paired=i%2===1;return{x:p.firstX+i*(p.card+p.gap),y:paired?(i%4===1?0:p.width*.088):p.width*.044,width:p.card,height:paired?p.video:p.image,paired};}
export function stagger(index,base=0){if(!Number.isInteger(index)||index<0||!Number.isFinite(base))throw new RangeError('stagger');return base+70*index;}
export function delayCandidate(delay){if(!Number.isFinite(delay))return [];return [0,250,460].map(base=>({base,index:Math.round((delay-base)/70)})).filter(x=>x.index>=0&&Math.abs(stagger(x.index,x.base)-delay)<.001);}

// Historical 21-column candidate. Retain columnAt() as the rejected four-column experiment.
export function periodColumn(p,i){if(!Number.isInteger(i)||i<0||i>100)throw new RangeError('index');const k=i%21,paired=k%2===1;return{x:p.firstX+i*(p.card+p.gap),y:paired?(k%6===3?p.width*.088:0):p.width*.044,width:p.card,height:paired?p.video:p.image,paired};}

// Refined after discovery. No claim of independent validation of corrected threshold.
export function resolvedPhase(w){const p=candidate(w),columns=w<768?2:w<992?3:4,gap=columns===2?16:24,card=(w-(columns-1)*gap)/columns,video=card*57/64,image=2*video+gap;return{...p,columns,gap,card,video,image,wall:image+w*.088,firstX:(w-card)/2-10*(card+gap)-gap/2,classification:'DISCOVERY_FITTED_MODEL'};}

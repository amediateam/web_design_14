export const widths:readonly number[];export function easing(p:number):number;export function sample(w:number,i:number,phase?:'stacked'|'spread'|'reveal'|'engage'|'leave',elapsed?:number):{x:number;y:number;angle:number;width:number;height:number;origin:number[];z:number;classification:string};export function aabb(c:ReturnType<typeof sample>):{x:number;y:number;w:number;h:number};export function overlap(a:ReturnType<typeof aabb>,b:ReturnType<typeof aabb>):number;

export function endpointFit(w:number,i:number,engaged?:boolean):ReturnType<typeof sample>|null;
export function calibratedSample(w:number,i:number,phase?:'stacked'|'spread'|'reveal'|'engage'|'leave',elapsed?:number):ReturnType<typeof sample>;

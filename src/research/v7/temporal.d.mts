export const widths:readonly number[];
export function profile(width:number):{width:number;columns:number;gap:number;card:number;video:number;image:number;wall:number;firstX:number;period:number;classification:string};
export function wrap(value:number,period:number):number;
export function phaseAt(input:{initial?:number;elapsed?:number;velocity?:number;scrollDelta?:number;scrollGain?:number;period:number}):number;
export function shortestDelta(a:number,b:number,period:number):number;
export function estimateVelocity(samples:{ms:number;phase:number}[],period:number):number;
export function tiles(width:number,phase?:number):{x:number;y:number;width:number;height:number;paired:boolean}[];

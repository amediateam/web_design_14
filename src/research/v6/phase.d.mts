export const widths:readonly number[];
export function candidate(w:number):{width:number;columns:number;gap:number;card:number;video:number;image:number;wall:number;firstX:number;classification:string};
export function columnAt(p:ReturnType<typeof candidate>,i:number):{x:number;y:number;width:number;height:number;paired:boolean};
export function stagger(index:number,base?:number):number;
export function delayCandidate(delay:number):{base:number;index:number}[];

export function periodColumn(p:ReturnType<typeof candidate>,i:number):ReturnType<typeof columnAt>;

export function resolvedPhase(w:number):ReturnType<typeof candidate>;

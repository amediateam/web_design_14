export const widths:readonly number[];
export function fanProfile(width:number,mode?:'fixed'|'proportional'):{width:number;mode:string;step:number;y:number;classification:string};
export function cardTransform(profile:ReturnType<typeof fanProfile>,index:number):{x:number;y:number;angle:number};
export function decompose(matrix:number[]):{x:number;y:number;angle:number;scaleX:number;scaleY:number;det:number};
export function lifecycle(input:{readyState:number;paused:boolean;currentTime:number;error?:boolean}):string;
export function nextIndex(index:number,delta:number):number;

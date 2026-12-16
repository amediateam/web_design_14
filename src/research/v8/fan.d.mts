export const widths:readonly number[];
export function fanProfile(width:number,mode?:'fixed'|'proportional'):{width:number;mode:string;step:number;y:number;classification:string};
export function cardTransform(profile:ReturnType<typeof fanProfile>,index:number):{x:number;y:number;angle:number};
export function decompose(matrix:number[]):{x:number;y:number;angle:number;scaleX:number;scaleY:number;det:number};
export function lifecycle(input:{readyState:number;paused:boolean;currentTime:number;error?:boolean}):string;
export function nextIndex(index:number,delta:number):number;

export function observedFan(width:number):{width:number;mode:string;classification:string;step:number;y:number;cardWidth:number;cardHeight:number};
export const transition:Readonly<{ms:number;easing:string}>;
export function stateCard(p:ReturnType<typeof observedFan>,index:number,state?:'stacked'|'spread',engaged?:boolean):{baseX:number;x:number;y:number;angle:number;cardWidth:number;cardHeight:number};

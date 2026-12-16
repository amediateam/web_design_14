export const holdoutWidths:readonly number[];
export function predict(width:number):{width:number;home:number;cases:number;columns:number;gap:number;card:number;video:number;image:number;wall:number;navWidth:number;navHeight:number;navY:number;classification:string};
export function heading(width:number,kind:'home'|'cases'):{size:number;lineHeight:number;spacing:number};
export function ctaScale(ms:number):number;
export function wallColumns(width:number,count?:number):{x:number;y:number;width:number;height:number;pair:boolean}[];

export function resolveGeometry(width:number):ReturnType<typeof predict>;
export function resolvedWallColumns(width:number,count?:number):ReturnType<typeof wallColumns>;

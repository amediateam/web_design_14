export interface Profile {width:number;homeSize:number;casesSize:number;homeWidth:number;casesWidth:number;wallHeight:number;navWidth:number;navHeight:number;navY:number;classification:string}
export const calibration:ReadonlyArray<Readonly<Omit<Profile,'classification'>>>;
export function resolveProfile(width:number):Profile;
export function typography(profile:Profile,kind:'home'|'cases'):{size:number;lineHeight:number;letterSpacing:number;weight:number};

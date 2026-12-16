// Public UI observation only: no source extraction, screenshots, login, submissions or access bypass.
import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const host='https://hashtagpaid.com';
const allowed=new Set(['hashtagpaid.com','www.hashtagpaid.com','framerusercontent.com']);
const output={version:1,method:'bounded public browser observation',records:[],stopped:null,requestCounts:{allowed:0,blocked:0},failures:[]};
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'no-preference',serviceWorkers:'block'});
let restricted=false;
await context.route('**/*',async route=>{const req=route.request();let permitted=false;try{const u=new URL(req.url());permitted=u.protocol==='https:'&&allowed.has(u.hostname)&&['GET','HEAD'].includes(req.method())&&!u.username&&!u.password;}catch{}if(!permitted||restricted||output.requestCounts.allowed>=250){output.requestCounts.blocked++;await route.abort();return;}output.requestCounts.allowed++;await route.continue();});
const page=await context.newPage();
page.on('response',r=>{if([401,403,429].includes(r.status())){restricted=true;output.stopped='HTTP_'+r.status();}});
async function snapshot(label){return page.evaluate(label=>{
 const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'};
 const round=n=>Math.round(n*100)/100;
 const props=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return{tag:e.tagName.toLowerCase(),rect:[r.x,r.y,r.width,r.height].map(round),fontFamily:s.fontFamily,fontSize:s.fontSize,fontWeight:s.fontWeight,lineHeight:s.lineHeight,letterSpacing:s.letterSpacing,color:s.color,background:s.backgroundColor,display:s.display,gap:s.gap,padding:s.padding,borderRadius:s.borderRadius,transitionDuration:s.transitionDuration,animationDuration:s.animationDuration,transform:s.transform,opacity:s.opacity}};
 const groups={};for(const [key,selector] of Object.entries({h1:'h1',h2:'h2',nav:'nav',footer:'footer',links:'a[href]',buttons:'button,[role=button]'})){const els=[...document.querySelectorAll(selector)].filter(visible);groups[key]={visibleCount:els.length,samples:els.slice(0,key==='links'?4:3).map(props)};}
 const named={};for(const name of ['PhotoWall','CaseCardFan','LogoSwap','RollButton']){const normalize=v=>v.toLowerCase().replace(/[^a-z]/g,'');const els=[...document.querySelectorAll('[data-framer-name]')].filter(e=>normalize(e.getAttribute('data-framer-name')??'')===normalize(name));named[name]={count:els.length,visible:els.filter(visible).slice(0,4).map(props)};}
 const animations=document.getAnimations().slice(0,60).map(a=>{const timing=a.effect?.getTiming(),target=a.effect?.target;return {tag:target?.tagName?.toLowerCase()??null,playState:a.playState,duration:typeof timing?.duration==='number'?timing.duration:null,delay:timing?.delay??null,iterations:Number.isFinite(timing?.iterations)?timing.iterations:null};});
 return {label,viewport:[innerWidth,innerHeight],scroll:[scrollX,scrollY],scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,fonts:document.fonts.status,groups,named,animations};
 },label);}
try{
 for(const path of ['/','/case-studies']){if(restricted)break;const row={path,samples:[],interactions:[]};output.records.push(row);
 try{const response=await page.goto(host+path,{waitUntil:'domcontentloaded',timeout:30000});row.status=response?.status()??null;if(!response?.ok()||restricted)break;
 await page.waitForTimeout(1000);
 for(const width of [1440,1024,390]){if(restricted)break;await page.setViewportSize({width,height:900});await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(450);if(restricted)break;row.samples.push(await snapshot('top-'+width));await page.evaluate(()=>window.scrollTo(0,Math.min(700,document.documentElement.scrollHeight-innerHeight)));await page.waitForTimeout(350);if(restricted)break;row.samples.push(await snapshot('scroll-'+width));}
 if(restricted)break;
 await page.setViewportSize({width:1440,height:900});await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(350);
 const cta=page.getByRole('link',{name:'Get started',exact:true}).first();if(await cta.count()&&await cta.isVisible()){await cta.scrollIntoViewIfNeeded();const read=()=>cta.evaluate(e=>{const s=getComputedStyle(e);return{transform:s.transform,background:s.backgroundColor,color:s.color,transition:s.transitionDuration,descendants:[...e.querySelectorAll('span,div')].slice(0,12).map(x=>({transform:getComputedStyle(x).transform,opacity:getComputedStyle(x).opacity}))}});const before=await read();await cta.hover({timeout:3000});await page.waitForTimeout(250);row.interactions.push({kind:'cta-hover',before,after:await read()});await page.mouse.move(0,0);}
 }catch(e){row.error=String(e.name);if(restricted)break;}
 }
}finally{await browser.close();await mkdir('audit-output',{recursive:true});await writeFile('audit-output/public-observation.json',JSON.stringify(output,null,2));console.log(JSON.stringify({records:output.records.map(r=>({path:r.path,status:r.status,samples:r.samples.length,interactions:r.interactions.length,error:r.error})),stopped:output.stopped,requests:output.requestCounts}));}

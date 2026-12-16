// Public browser geometry only. No media/source retention, credentialed actions or bypass.
import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const result={version:4,scope:'public DOM geometry, no screenshots',requests:{allowed:0,blocked:0},stopped:null,pages:[]};
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:900},serviceWorkers:'block'});
const hosts=new Set(['hashtagpaid.com','www.hashtagpaid.com','framerusercontent.com']);
let restricted=false;
await context.route('**/*',async route=>{let ok=false;try{const req=route.request(),u=new URL(req.url());ok=u.protocol==='https:'&&hosts.has(u.hostname)&&['GET','HEAD'].includes(req.method())&&!u.username&&!u.password;}catch{}if(!ok||restricted||result.requests.allowed>=250){result.requests.blocked++;await route.abort();return;}result.requests.allowed++;await route.continue();});
const page=await context.newPage();
page.on('response',r=>{if([401,403,429].includes(r.status())){restricted=true;result.stopped='HTTP_'+r.status();}});
async function sample(label){return page.evaluate(label=>{
 const round=n=>Math.round(n*100)/100;
 const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(round)};
 const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'};
 const id=e=>{if(!e)return null;const a=[];for(let n=e;n&&n!==document.documentElement&&a.length<24;n=n.parentElement){a.unshift(n.tagName.toLowerCase()+':'+(n.parentElement?[...n.parentElement.children].indexOf(n):0))}return a.join('/')};
 const metric=e=>{const s=getComputedStyle(e);return {id:id(e),tag:e.tagName.toLowerCase(),rect:rect(e),position:s.position,top:s.top,overflow:s.overflow,transform:s.transform,opacity:s.opacity,display:s.display,objectFit:s.objectFit,borderRadius:s.borderRadius,fontSize:s.fontSize,fontWeight:s.fontWeight,lineHeight:s.lineHeight,letterSpacing:s.letterSpacing,fontFamily:s.fontFamily,transition:s.transitionDuration}};
 const nav=[...document.querySelectorAll('nav')].filter(visible).slice(0,2).map(e=>{const chain=[];for(let p=e;p&&chain.length<9;p=p.parentElement)chain.push(metric(p));return chain});
 const names=['PhotoWall','CaseCardFan','LogoSwap','RollButton'];const normalize=s=>s.toLowerCase().replace(/[^a-z]/g,'');
 const named={};for(const name of names){const all=[...document.querySelectorAll('[data-framer-name]')].filter(e=>normalize(e.getAttribute('data-framer-name')??'')===normalize(name));named[name]={count:all.length,visible:all.filter(visible).slice(0,3).map(metric)};}
 const wall=[...document.querySelectorAll('[data-framer-name]')].find(e=>normalize(e.getAttribute('data-framer-name')??'')==='photowall'&&visible(e));let wallDetail=null;
 if(wall){const wr=rect(wall);const nodes=[...wall.querySelectorAll('*')].filter(visible);const relative=e=>{const m=metric(e);m.relative=[round(m.rect[0]-wr[0]),round(m.rect[1]-wr[1]),m.rect[2],m.rect[3]];return m};wallDetail={outer:metric(wall),direct:[...wall.children].filter(visible).slice(0,30).map(relative),visibleDescendants:nodes.length,media:nodes.filter(e=>['IMG','VIDEO','CANVAS','SVG'].includes(e.tagName.toUpperCase())).slice(0,40).map(relative)};}
 const anim=document.getAnimations().slice(0,80).map(a=>{const t=a.effect?.target,tm=a.effect?.getTiming(),ct=a.currentTime;return {id:t instanceof Element?id(t):null,tag:t?.tagName?.toLowerCase()??null,insideWall:!!(wall&&t instanceof Element&&wall.contains(t)),duration:typeof tm?.duration==='number'?tm.duration:null,delay:tm?.delay??null,currentTime:typeof ct==='number'?round(ct):null,playState:a.playState,transform:t instanceof Element?getComputedStyle(t).transform:null}});
 const ctas=[...document.querySelectorAll('a,button')].filter(e=>visible(e)&&e.textContent?.trim().toLowerCase()==='get started').slice(0,3).map(metric);
 return {label,viewport:[innerWidth,innerHeight],scroll:[scrollX,scrollY],fonts:document.fonts.status,h1:[...document.querySelectorAll('h1')].filter(visible).slice(0,2).map(metric),nav,named,wallDetail,animations:anim,ctaCandidates:ctas};
},label);}
async function wait(ms){await page.waitForTimeout(ms);return !restricted;}
try{for(const path of ['/','/case-studies']){if(restricted||result.requests.allowed>=250)break;const row={path,status:null,samples:[],hover:[]};result.pages.push(row);try{
 const response=await page.goto('https://hashtagpaid.com'+path,{waitUntil:'domcontentloaded',timeout:30000});row.status=response?.status()??null;if(!response?.ok()||!(await wait(900)))break;
 for(const width of [1440,1200,810,390]){if(restricted)break;await page.setViewportSize({width,height:900});await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));if(!(await wait(400)))break;row.samples.push(await sample('top-'+width));
 if(path==='/'){const y=await page.evaluate(()=>{const e=[...document.querySelectorAll('[data-framer-name]')].find(e=>(e.getAttribute('data-framer-name')??'').toLowerCase().replace(/[^a-z]/g,'')==='photowall'&&e.getBoundingClientRect().width>0);return e?Math.max(0,Math.round(e.getBoundingClientRect().top+scrollY-150)):700;});await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);if(!(await wait(150)))break;row.samples.push(await sample('wall-150-'+width));if(!(await wait(450)))break;row.samples.push(await sample('wall-600-'+width));}
 else {await page.evaluate(()=>window.scrollTo({top:700,behavior:'instant'}));if(!(await wait(350)))break;row.samples.push(await sample('scroll700-'+width));}
 }
 if(!restricted){await page.setViewportSize({width:1440,height:900});await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await wait(300);const cta=page.getByRole('link',{name:'Get started',exact:true}).first();if(await cta.count()&&await cta.isVisible()){const read=()=>cta.evaluate(e=>{const s=getComputedStyle(e);return {transform:s.transform,background:s.backgroundColor,duration:s.transitionDuration,easing:s.transitionTimingFunction}});row.hover.push({phase:'before',style:await read()});await cta.hover({timeout:3000});let previous=0;for(const ms of [100,250,500,750]){if(!(await wait(ms-previous)))break;previous=ms;row.hover.push({phase:'hover',nominalMs:ms,style:await read()});}await page.mouse.move(0,0);}}
 }catch(e){row.error=String(e.name);if(restricted)break;}}}finally{await browser.close();await mkdir('audit-output',{recursive:true});await writeFile('audit-output/v4-observation.json',JSON.stringify(result,null,2));console.log(JSON.stringify({pages:result.pages.map(p=>({path:p.path,status:p.status,samples:p.samples.length,hover:p.hover.length,error:p.error})),requests:result.requests,stopped:result.stopped}));}
